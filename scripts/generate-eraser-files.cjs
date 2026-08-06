const fs = require('fs');
const path = require('path');
const https = require('https');

const eraserDir = path.join(__dirname, '..', 'assets', 'eraser');
if (!fs.existsSync(eraserDir)) {
  fs.mkdirSync(eraserDir, { recursive: true });
}

// 1. Generate Eraser JSON format for Direct Eraser Canvas Import
const archJson = {
  theme: "dark",
  elements: [
    {
      type: "diagram",
      diagramType: "freeform-diagram",
      freeformElements: [
        { id: "c1", tag: "Container", x: 50, y: 50, width: 900, height: 160, label: "Client Applications Tier" },
        { id: "f1", tag: "Shape", x: 80, y: 90, width: 240, height: 80, texts: [{ text: "Flutter Client App\n(artisansApp_frontend)" }], icon: "flutter" },
        { id: "e1", tag: "Shape", x: 380, y: 90, width: 240, height: 80, texts: [{ text: "Expo Mobile App\n(CraftMatchExpo)" }], icon: "react" },
        { id: "v1", tag: "Shape", x: 680, y: 90, width: 240, height: 80, texts: [{ text: "Verification Portal\n(CraftMatch_Verification_Portal)" }], icon: "layout" },

        { id: "c2", tag: "Container", x: 50, y: 270, width: 900, height: 160, label: "API Gateway Tier" },
        { id: "a1", tag: "Shape", x: 80, y: 310, width: 240, height: 80, texts: [{ text: "Express.js API Gateway\n(artisansApp_backend)" }], icon: "nodejs" },
        { id: "auth1", tag: "Shape", x: 380, y: 310, width: 240, height: 80, texts: [{ text: "Supabase Auth & RBAC" }], icon: "lock" },
        { id: "ai1", tag: "Shape", x: 680, y: 310, width: 240, height: 80, texts: [{ text: "Gemini 3.5 Flash AI Engine" }], icon: "cpu" },

        { id: "c3", tag: "Container", x: 50, y: 490, width: 900, height: 160, label: "Data & Storage Tier" },
        { id: "db1", tag: "Shape", x: 80, y: 530, width: 240, height: 80, texts: [{ text: "Supabase PostgreSQL 14.5" }], icon: "postgresql" },
        { id: "st1", tag: "Shape", x: 380, y: 530, width: 240, height: 80, texts: [{ text: "Supabase Object Storage" }], icon: "folder" },
        { id: "fcm1", tag: "Shape", x: 680, y: 530, width: 240, height: 80, texts: [{ text: "Firebase Cloud Messaging" }], icon: "bell" },

        { id: "r1", tag: "Relationship", from: "f1", to: "a1", label: "REST & Realtime" },
        { id: "r2", tag: "Relationship", from: "e1", to: "a1", label: "REST API" },
        { id: "r3", tag: "Relationship", from: "v1", to: "a1", label: "Handoff Exchange" },
        { id: "r4", tag: "Relationship", from: "a1", to: "db1", label: "RLS & Prisma" },
        { id: "r5", tag: "Relationship", from: "a1", to: "fcm1", label: "Push Alerts" }
      ]
    }
  ]
};

fs.writeFileSync(path.join(eraserDir, 'system_architecture.eraser.json'), JSON.stringify(archJson, null, 2));
console.log('Generated system_architecture.eraser.json');

// 2. Generate Markdown files with ```eraser blocks
const archMarkdown = `# CraftMatch System Architecture

\`\`\`eraser
Clients [icon: monitor] {
  FlutterApp [label: "Flutter Client App (artisansApp_frontend)"]
  ExpoApp [label: "Expo Mobile App (CraftMatchExpo)"]
  VerificationPortal [label: "Verification Portal (CraftMatch_Verification_Portal)"]
}
BackendGateway [icon: server] {
  ExpressAPI [label: "Express.js API Gateway (artisansApp_backend)"]
  JWTAuth [label: "Supabase Auth & RBAC Middleware"]
  GeminiAI [label: "Gemini 3.5 Flash AI Engine"]
}
DataInfrastructure [icon: database] {
  PostgreSQL [label: "Supabase PostgreSQL 14.5"]
  SupabaseStorage [label: "Supabase Object Storage (verification-docs)"]
  FirebaseFCM [label: "Firebase Cloud Messaging"]
}
FlutterApp > ExpressAPI
ExpoApp > ExpressAPI
VerificationPortal > ExpressAPI
ExpressAPI > PostgreSQL
ExpressAPI > FirebaseFCM
\`\`\`
`;

fs.writeFileSync(path.join(eraserDir, 'system_architecture.eraser.md'), archMarkdown);
console.log('Generated system_architecture.eraser.md');

const verificationMarkdown = `# CraftMatch Artisan Verification Flow

\`\`\`eraser
sequenceDiagram
Artisan > ExpressAPI: 1. POST /api/verification/handoff
ExpressAPI > Artisan: 2. Return Crypto Handoff Token (5-min TTL)
Artisan > VerificationPortal: 3. Navigate with Token
VerificationPortal > ExpressAPI: 4. POST /api/verification/handoff/exchange
VerificationPortal > VerificationPortal: 5. Upload Ghana Card & References
VerificationPortal > ExpressAPI: 6. POST /api/verification/me/application
Admin > VerificationPortal: 7. Review Identity & Approve
ExpressAPI > PostgresDB: 8. Update role = 'worker', is_verified = true
ExpressAPI > Artisan: 9. Send Push Notification
\`\`\`
`;

fs.writeFileSync(path.join(eraserDir, 'artisan_verification.eraser.md'), verificationMarkdown);
console.log('Generated artisan_verification.eraser.md');

const bookingMarkdown = `# CraftMatch Customer Booking Lifecycle

\`\`\`eraser
Draft [label: "1. Customer Starts Wizard"]
Open [label: "2. Job Posted with Idempotency Key"]
Matched [label: "3. Quote Accepted (20% Escrow Deposit)"]
InProgress [label: "4. Work Active (GPS Tracking)"]
WorkDonePending [label: "5. Work Proof Uploaded"]
Completed [label: "6. Customer Approves Completion"]
Paid [label: "7. Escrow Released (90% Artisan, 10% Take Rate)"]

Draft > Open > Matched > InProgress > WorkDonePending > Completed > Paid
\`\`\`
`;

fs.writeFileSync(path.join(eraserDir, 'customer_booking.eraser.md'), bookingMarkdown);
console.log('Generated customer_booking.eraser.md');
