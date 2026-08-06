const fs = require('fs');
const path = require('path');
const https = require('https');

const diagramsDir = path.join(__dirname, '..', 'assets', 'diagrams');
if (!fs.existsSync(diagramsDir)) {
  fs.mkdirSync(diagramsDir, { recursive: true });
}

const diagrams = [
  {
    name: 'system_architecture.svg',
    source: `graph TB
    Client[Client Layer Flutter Expo React] --> API[Express API Gateway]
    API --> Auth[Supabase JWT Auth]
    API --> AI[Gemini 3.5 Flash Engine]
    API --> DB[(Supabase Postgres 14.5)]
    API --> FCM[Firebase Push Service]
    API --> Pay[Paystack Mobile Money]`
  },
  {
    name: 'artisan_verification_flow.svg',
    source: `sequenceDiagram
    autonumber
    participant A as Artisan (Flutter Client)
    participant B as Express API Gateway
    participant DB as Supabase Postgres
    participant VP as Verification Portal

    A->>B: POST /api/verification/handoff
    B-->>A: Crypto Token (32-byte, 5-min TTL)
    A->>VP: Navigate with Handoff Token
    VP->>B: POST /api/verification/handoff/exchange
    B-->>VP: Prefilled Identity Context
    VP->>VP: Upload Ghana Card, Selfies, Trade & References
    VP->>B: POST /api/verification/me/application
    B->>DB: Store record (status: pending)
    VP->>B: PATCH /api/verification/admin/applications/:id/status (approved)
    B->>DB: Role updated to worker, is_verified = true
    B->>A: Push Notification Delivered`
  },
  {
    name: 'customer_booking_lifecycle.svg',
    source: `stateDiagram-v2
    [*] --> Draft: Customer starts wizard
    Draft --> Open: Job posted
    Open --> Matched: Worker quotes submitted
    Matched --> InProgress: Customer accepts quote
    InProgress --> WorkDonePending: Worker submits work proof
    WorkDonePending --> Completed: Customer approves completion
    Completed --> Paid: Escrow released (90% MoMo Payout, 10% Take Rate)
    Paid --> [*]`
  }
];

function fetchMermaidSvg(diagram) {
  return new Promise((resolve, reject) => {
    const base64 = Buffer.from(diagram.source).toString('base64');
    const url = `https://mermaid.ink/svg/${base64}`;

    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          const filePath = path.join(diagramsDir, diagram.name);
          fs.writeFileSync(filePath, data, 'utf8');
          console.log(`Successfully generated ${diagram.name}`);
          resolve();
        } else {
          reject(new Error(`mermaid.ink returned ${res.statusCode}: ${data}`));
        }
      });
    }).on('error', reject);
  });
}

async function main() {
  for (const d of diagrams) {
    try {
      await fetchMermaidSvg(d);
    } catch (err) {
      console.error(`Failed ${d.name}:`, err.message);
    }
  }
}

main();
