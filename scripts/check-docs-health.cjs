#!/usr/bin/env node

const https = require("node:https");

const owner = process.env.DOCS_ORG || process.env.GITHUB_REPOSITORY_OWNER;
const currentRepo = (process.env.GITHUB_REPOSITORY || `${owner}/CraftMatch_Docs`).split("/")[1];
const token = process.env.DOCS_HEALTH_TOKEN || process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const repos = (process.env.DOCS_PROJECT_REPOS || [
  "artisansApp_backend",
  "artisansApp_frontend",
  "CraftMatch_Verification_Portal",
].join(","))
  .split(",")
  .map((repo) => repo.trim())
  .filter(Boolean);

const requiredFiles = [
  "documentation/README.md",
];

const openWikiLeftovers = [
  ".openwikiignore",
  "openwiki/INSTRUCTIONS.md",
  "scripts/openwiki-runner.cjs",
  ".github/workflows/openwiki-update.yml",
];

const issueTitle = "docs: repository documentation health check needs attention";

if (!owner) {
  console.error("Missing DOCS_ORG or GITHUB_REPOSITORY_OWNER.");
  process.exit(1);
}

if (!token) {
  console.error("Missing DOCS_HEALTH_TOKEN, GH_TOKEN, or GITHUB_TOKEN.");
  process.exit(1);
}

function request(method, path, body) {
  const payload = body ? JSON.stringify(body) : undefined;

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "api.github.com",
        method,
        path,
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "User-Agent": "craftmatch-docs-health",
          "X-GitHub-Api-Version": "2022-11-28",
          ...(payload ? { "Content-Length": Buffer.byteLength(payload) } : {}),
        },
      },
      (res) => {
        let data = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          const parsed = data ? JSON.parse(data) : null;
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(parsed);
            return;
          }
          const message = parsed && parsed.message ? parsed.message : data;
          const error = new Error(`${method} ${path} failed: ${res.statusCode} ${message}`);
          error.statusCode = res.statusCode;
          reject(error);
        });
      },
    );

    req.on("error", reject);
    if (payload) {
      req.write(payload);
    }
    req.end();
  });
}

async function fileExists(repo, path) {
  try {
    await request("GET", `/repos/${owner}/${repo}/contents/${encodeURIComponentPath(path)}`);
    return true;
  } catch (error) {
    if (error.statusCode === 404) {
      return false;
    }
    throw error;
  }
}

async function getJsonFile(repo, path) {
  const response = await request("GET", `/repos/${owner}/${repo}/contents/${encodeURIComponentPath(path)}`);
  const raw = Buffer.from(response.content || "", "base64").toString("utf8");
  return JSON.parse(raw);
}

function encodeURIComponentPath(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

async function getLatestDocCommit(repo) {
  try {
    const commits = await request("GET", `/repos/${owner}/${repo}/commits?path=documentation/README.md&per_page=1`);
    return Array.isArray(commits) && commits.length > 0 ? commits[0] : null;
  } catch (error) {
    if (error.statusCode === 409 || error.statusCode === 404) {
      return null;
    }
    throw error;
  }
}

function daysSince(dateString) {
  const then = new Date(dateString).getTime();
  return Math.floor((Date.now() - then) / (1000 * 60 * 60 * 24));
}

async function inspectRepo(repo) {
  const problems = [];
  const warnings = [];

  for (const path of requiredFiles) {
    if (!(await fileExists(repo, path))) {
      problems.push(`Missing \`${path}\`.`);
    }
  }

  for (const path of openWikiLeftovers) {
    if (await fileExists(repo, path)) {
      problems.push(`Leftover OpenWiki file found: \`${path}\`. Please delete it.`);
    }
  }

  try {
    const packageJson = await getJsonFile(repo, "package.json");
    const scripts = packageJson.scripts || {};
    const devDependencies = packageJson.devDependencies || {};
    if (scripts["docs:wiki:init"] || scripts["docs:wiki:update"]) {
      problems.push("Leftover OpenWiki scripts in `package.json`.");
    }
    if (devDependencies.openwiki) {
      problems.push("Leftover `openwiki` dev dependency in `package.json`.");
    }
  } catch (error) {
    problems.push(`Could not inspect \`package.json\`: ${error.message}`);
  }

  const latestCommit = await getLatestDocCommit(repo);
  if (!latestCommit) {
    warnings.push("No commit history found for `documentation/README.md` yet.");
  } else {
    const committedAt = latestCommit.commit && latestCommit.commit.committer && latestCommit.commit.committer.date;
    if (committedAt && daysSince(committedAt) > 45) {
      warnings.push(`\`documentation/README.md\` has not changed in ${daysSince(committedAt)} days.`);
    }
  }

  return { repo, problems, warnings };
}

function renderReport(results) {
  const lines = [
    "# Documentation Health Report",
    "",
    `Checked organization: \`${owner}\``,
    "",
    "| Repo | Status | Notes |",
    "| --- | --- | --- |",
  ];

  for (const result of results) {
    const status = result.problems.length > 0 ? "Needs attention" : "OK";
    const notes = [...result.problems, ...result.warnings].join("<br>") || "Documentation setup found.";
    lines.push(`| \`${result.repo}\` | ${status} | ${notes} |`);
  }

  lines.push("");
  lines.push("This issue is maintained automatically by `.github/workflows/docs-health.yml`.");
  return lines.join("\n");
}

async function findOpenHealthIssue() {
  const issues = await request("GET", `/repos/${owner}/${currentRepo}/issues?state=open&per_page=100`);
  return issues.find((issue) => issue.title === issueTitle && !issue.pull_request);
}

async function upsertIssue(body) {
  const existing = await findOpenHealthIssue();
  if (existing) {
    await request("PATCH", `/repos/${owner}/${currentRepo}/issues/${existing.number}`, { body });
    return existing.html_url;
  }

  const created = await request("POST", `/repos/${owner}/${currentRepo}/issues`, {
    title: issueTitle,
    body,
    labels: ["documentation", "automated"],
  }).catch((error) => {
    if (error.statusCode !== 422) {
      throw error;
    }
    return request("POST", `/repos/${owner}/${currentRepo}/issues`, {
      title: issueTitle,
      body,
    });
  });
  return created.html_url;
}

async function closeIssueIfHealthy() {
  const existing = await findOpenHealthIssue();
  if (existing) {
    await request("PATCH", `/repos/${owner}/${currentRepo}/issues/${existing.number}`, {
      state: "closed",
      state_reason: "completed",
      body: `${existing.body || ""}\n\nAll documentation health checks are now passing.`,
    });
  }
}

async function main() {
  const results = [];
  for (const repo of repos) {
    results.push(await inspectRepo(repo));
  }

  const hasProblems = results.some((result) => result.problems.length > 0);
  const report = renderReport(results);
  console.log(report);

  if (hasProblems) {
    const issueUrl = await upsertIssue(report);
    console.log(`Documentation health issue: ${issueUrl}`);
    if (process.env.DOCS_HEALTH_FAIL_ON_PROBLEMS === "true") {
      process.exit(1);
    }
    return;
  }

  await closeIssueIfHealthy();
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
