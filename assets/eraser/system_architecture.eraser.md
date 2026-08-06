# CraftMatch System Architecture

```eraser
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
```
