const fs = require('fs');
const path = require('path');
const https = require('https');

const diagramsDir = path.join(__dirname, '..', 'assets', 'diagrams');
if (!fs.existsSync(diagramsDir)) {
  fs.mkdirSync(diagramsDir, { recursive: true });
}

const diagrams = [
  {
    fileName: 'eraser_system_architecture.png',
    diagramType: 'cloud-architecture-diagram',
    code: `Clients [icon: monitor] {
  FlutterApp [label: "Flutter Client App"]
  ExpoApp [label: "Expo Mobile App"]
  VerificationPortal [label: "Verification Portal"]
}
BackendGateway [icon: server] {
  ExpressAPI [label: "Express.js API Gateway"]
  JWTAuth [label: "Supabase Auth & RBAC"]
  GeminiAI [label: "Gemini 3.5 Flash AI Engine"]
}
DataInfrastructure [icon: database] {
  PostgreSQL [label: "Supabase PostgreSQL 14.5"]
  SupabaseStorage [label: "Supabase Storage"]
  FirebaseFCM [label: "Firebase Cloud Messaging"]
}
FlutterApp > ExpressAPI
ExpoApp > ExpressAPI
VerificationPortal > ExpressAPI
ExpressAPI > PostgreSQL
ExpressAPI > FirebaseFCM`
  },
  {
    fileName: 'eraser_artisan_verification.png',
    diagramType: 'sequence-diagram',
    code: `sequenceDiagram
Artisan > ExpressAPI: 1. POST /api/verification/handoff
ExpressAPI > Artisan: 2. Return Crypto Handoff Token (5-min TTL)
Artisan > VerificationPortal: 3. Navigate with Token
VerificationPortal > ExpressAPI: 4. POST /api/verification/handoff/exchange
VerificationPortal > VerificationPortal: 5. Upload Ghana Card & References
VerificationPortal > ExpressAPI: 6. POST /api/verification/me/application
Admin > VerificationPortal: 7. Review Identity & Approve
ExpressAPI > PostgresDB: 8. Update role = 'worker', is_verified = true
ExpressAPI > Artisan: 9. Send Push Notification`
  },
  {
    fileName: 'eraser_customer_booking.png',
    diagramType: 'flowchart-diagram',
    code: `Draft [label: "1. Customer Starts Wizard"]
Open [label: "2. Job Posted with Idempotency Key"]
Matched [label: "3. Quote Accepted (20% Escrow Deposit)"]
InProgress [label: "4. Work Active (GPS Tracking)"]
WorkDonePending [label: "5. Work Proof Uploaded"]
Completed [label: "6. Customer Approves Completion"]
Paid [label: "7. Escrow Released (90% Artisan, 10% Take Rate)"]

Draft > Open > Matched > InProgress > WorkDonePending > Completed > Paid`
  }
];

function renderAndDownload(item) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      elements: [
        {
          type: "diagram",
          id: item.fileName.replace('.png', ''),
          code: item.code,
          diagramType: item.diagramType
        }
      ],
      scale: 2,
      theme: "dark",
      background: true
    });

    const req = https.request('https://app.eraser.io/api/render/elements', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Skill-Source': 'gemini',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            const parsed = JSON.parse(data);
            if (parsed.imageUrl) {
              const imgReq = https.get(parsed.imageUrl, (imgRes) => {
                const filePath = path.join(diagramsDir, item.fileName);
                const fileStream = fs.createWriteStream(filePath);
                imgRes.pipe(fileStream);
                fileStream.on('finish', () => {
                  fileStream.close();
                  console.log(`Rendered & saved ${item.fileName} from Eraser API`);
                  console.log(`Live Eraser Editor URL: ${parsed.createEraserFileUrl}`);
                  resolve(parsed);
                });
              });
              imgReq.on('error', reject);
            } else {
              reject(new Error("No imageUrl in response"));
            }
          } catch (err) {
            reject(err);
          }
        } else {
          reject(new Error(`Eraser API error ${res.statusCode}: ${data}`));
        }
      });
    });

    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function main() {
  for (const item of diagrams) {
    try {
      await renderAndDownload(item);
    } catch (err) {
      console.error(`Failed ${item.fileName}:`, err.message);
    }
  }
}

main();
