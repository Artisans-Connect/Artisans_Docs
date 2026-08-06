# CraftMatch Artisan Verification Flow

```eraser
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
```
