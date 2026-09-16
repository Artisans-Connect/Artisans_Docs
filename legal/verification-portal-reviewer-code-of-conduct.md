# CraftMatch Verification Portal Reviewer Code of Conduct (Ghana 2026)

**Effective Date:** 15 September 2026  
**Jurisdiction:** Republic of Ghana  
**Target Audience:** All Internal Staff, Verification Officers, System Administrators, and Support Personnel accessing the `CraftMatch_Verification_Portal`  
**Governing Laws:**  
- Data Protection Act, 2012 (Act 843) — Section 43 (Unlawful Disclosure of Personal Data) & Section 88 (Offenses by Staff)  
- Labor Act, 2003 (Act 651) — Employee Duty of Confidentiality & Fidelity  
- Cybersecurity Act, 2020 (Act 1038) — Unauthorized Access to Protected Systems  

---

## 1. Purpose & Administrative Scope

The `CraftMatch_Verification_Portal` grants designated personnel administrative access to sensitive artisan applicant data, including Ghana Card PINs, live facial portraits, personal phone numbers, and professional references. This Code of Conduct governs the ethical, legal, and operational responsibilities of all portal reviewers.

---

## 2. Core Mandatory Conduct Rules

```mermaid
mindmap
  root((Reviewer Code of Conduct))
    Confidentiality
      Zero Screenshots or Downloads
      No Off-System Sharing
      Clean Desk & Screen Policy
    Access Security
      Mandatory Hardware MFA
      No Shared Accounts
      Auto-Lock Idle Timers
    Objectivity
      Conflict of Interest Recusal
      Zero Bias & Non-Discrimination
      Standardized Verification Rules
    Audit & Compliance
      Immutable Logging Active
      DPC Section 43 Criminal Liability
      Immediate Breach Reporting
```

---

## 3. Specific Prohibitions & Data Protection Rules

1. **Zero Unapproved Data Extraction:**  
   Reviewers are strictly forbidden from taking screenshots, screen recordings, mobile phone photos, or physical notes of applicant personal data displayed on the Verification Portal.
2. **No Off-Platform Contact:**  
   Reviewers must **never** contact an applicant using personal channels (personal phone, private WhatsApp, social media). All communication must occur through official platform channels.
3. **Strict Confidentiality & Non-Disclosure:**  
   Applicant data viewed during verification must remain strictly confidential and may not be discussed with external parties, family members, or unauthorized internal staff.
4. **Conflict of Interest Recusal:**  
   Reviewers **must immediately recuse themselves** from processing any application submitted by a relative, friend, business partner, or personal acquaintance. The application must be reassigned to an independent reviewer.

---

## 4. Access Security & Technical Safeguards

- **Mandatory MFA:** Multi-Factor Authentication (TOTP / WebAuthn hardware key) is strictly required for every portal login.
- **Session Timeout:** Verification sessions automatically lock after **5 minutes of inactivity**.
- **No Account Sharing:** Sharing admin login credentials or leaving an unlocked portal screen unattended is grounds for immediate summary dismissal.
- **VPN / IP Restriction:** Portal access is restricted to authorized IP addresses and secure VPN connections.

---

## 5. Immutable Audit Trail & System Monitoring

> [!IMPORTANT]
> **100% Audit Logging:**  
> Every action taken within the Verification Portal — including opening an application, viewing a selfie portrait, verifying a Ghana Card PIN, approving/rejecting a worker, or adding internal notes — is recorded in an **immutable, append-only security audit log** capturing:
> - Reviewer User ID & Full Legal Name
> - Precise UTC Timestamp
> - IP Address & Geolocation
> - Action Type & Target Applicant ID

---

## 6. Disciplinary & Legal Sanctions

Any violation of this Code of Conduct constitutes gross misconduct under Section 15 of Labour Act 651 and a criminal breach under Act 843. Consequences include:

1. **Immediate Summary Dismissal:** Instant termination of employment/contract without notice or severance.
2. **DPC Referral:** Formal report to the Data Protection Commission (DPC) for personal statutory prosecution under Section 43 of Act 843 (up to 2,500 penalty units or 10 years imprisonment).
3. **Police Investigation:** Escalation to the Ghana Police Service Cybercrime Unit for unauthorized data exfiltration under Act 1038.
4. **Civil Liability:** Full civil litigation for damages incurred by CraftMatch or affected data subjects.
