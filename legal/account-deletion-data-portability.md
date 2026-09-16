# CraftMatch Account Deletion & Data Portability Procedure (Ghana 2026)

**Effective Date:** 15 September 2026  
**Jurisdiction:** Republic of Ghana  
**Governing Laws:**  
- Data Protection Act, 2012 (Act 843) — Section 33 (Right to Erasure) & Section 34 (Data Portability)  
- Income Tax Act, 2015 (Act 896) — Statutory Financial Record Retention (6 Years)  
- Apple App Store & Google Play Store Mandatory Account Deletion Directives (2026)  

---

## 1. Overview & User Rights

CraftMatch respects your right to control your personal data. Under Ghana's Data Protection Act, 2012 (Act 843), you have the legal right to request the permanent deletion of your account and to export a portable copy of your personal data.

---

## 2. Pre-Conditions for Account Deletion

To prevent fraud, unpaid fees, and abandoned active jobs, account deletion can only be initiated when:
1. **No Active Bookings:** All current jobs (`matched`, `on_the_way`, `in_progress`) are fully completed or formally cancelled.
2. **Zero Pending Balance:** All client invoices are settled, and artisan payout wallets have no negative balance or unverified dispute holds.
3. **No Active Security Investigation:** The account is not currently under investigation for fraud, violence, or severe policy violations.

---

## 3. Step-by-Step Deletion Process

```mermaid
sequenceDiagram
    autonumber
    actor User as User (Client / Artisan)
    participant App as CraftMatch App / Web
    participant Server as Backend API
    participant DB as Secure Storage

    User->>App: Navigates to Settings -> Security -> Delete Account
    App->>User: Displays Data Loss Warning & Retention Notice
    User->>App: Confirms with OTP / Re-Authentication
    App->>Server: Submits Account Deletion Request
    Server->>Server: Validates Pre-Conditions (No Active Jobs, Zero Balance)
    Server->>DB: Marks Account as "PENDING_DELETION" (14-Day Grace Period)
    Note over Server,DB: User signed out. 14 days to cancel deletion.
    Server->>DB: Day 15: Permanent Erasure & Data Anonymization Executed
```

---

## 4. Data Erasure vs. Statutory Retention Schedule

Upon expiration of the 14-day grace period, personal data is processed according to the table below:

| Category of Data | Post-Deletion Action | Legal Rationale & Retention Window |
|---|---|---|
| **Identity Details** (Name, Email, Phone) | **Permanently Erased** | Act 843 Right to Erasure — Immediately purged |
| **Ghana Card PIN & Selfies** | **Permanently Erased** | L.I. 2523 Zero-Scan Rule — Immediately purged |
| **Real-time GPS Logs** | **Permanently Erased** | Purged from all servers |
| **In-App Chat Transcripts** | **Permanently Erased** | Purged from messaging database |
| **Financial & Tax Invoices** | **Retained (Anonymized)** | Act 896 Tax Compliance — Mandatory **6-Year** retention for GRA audit |
| **Dispute & Fraud Audit Logs** | **Retained (Encrypted)** | Act 1038 Cybersecurity Compliance — 3-Year retention for police evidence |
| **Public Reviews & Ratings** | **Anonymized** | Author shown as *"Deactivated User"*; review text retained for platform integrity |

---

## 5. Data Portability Request Procedure

Under Section 34 of Act 843, you may request a machine-readable copy of your personal data before deleting your account:

1. **How to Request:** Go to **App Settings → Privacy & Data → Export My Data**, or email `dpo@craftmatch.gh` with the subject *"Data Portability Request"*.
2. **Format Provided:** Data is delivered via an encrypted download link in **JSON** or **CSV** format within **7 business days**.
3. **Contents Included:** Profile history, booking history, submitted reviews, wallet transaction ledgers, and chat transcripts.

---

## 6. Account Reactivation / Cancellation of Deletion

If you log back into your account during the **14-day grace period**, you will be prompted to cancel the deletion request and restore full account access. After Day 14, erasure is irreversible and a new account must be created.
