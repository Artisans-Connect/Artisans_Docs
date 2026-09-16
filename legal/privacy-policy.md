# CraftMatch Privacy & Data Protection Policy (Ghana 2026)

**Effective Date:** 15 September 2026  
**Data Controller:** CraftMatch Ghana Ltd.  
**Supervisory Authority:** Data Protection Commission (DPC), Ghana  
**Governing Statutory Framework:**
- Data Protection Act, 2012 (Act 843)
- National Identity Register (Amendment) Regulations, 2026 (L.I. 2523)
- Cybersecurity Act, 2020 (Act 1038)
- Electronic Transactions Act, 2008 (Act 772)

---

## 1. Introduction & Scope

CraftMatch (“we”, “us”, “our”, or “Company”) is committed to protecting the privacy, confidentiality, and data sovereignty of all individuals who access our services. This Privacy and Personal Data Protection Policy (“Policy”) explains how we collect, process, store, disclose, and safeguard personal data collected through the CraftMatch mobile applications (`artisansApp_frontend`), verification portals (`CraftMatch_Verification_Portal`), and backend systems (`artisansApp_backend`).

This Policy applies to all registered Clients, Artisans/Workers, administrative reviewers, and general visitors across the Republic of Ghana.

---

## 2. Statutory Data Controller & Data Protection Officer (DPO)

### 2.1 Data Controller
CraftMatch Ghana Ltd. is registered as a statutory **Data Controller** with the **Data Protection Commission (DPC) of Ghana** pursuant to Section 27 of the **Data Protection Act, 2012 (Act 843)**.

### 2.2 Data Protection Officer (DPO)
We have appointed a designated Data Protection Officer responsible for overseeing regulatory compliance, data privacy impact assessments (DPIAs), and user rights fulfillment:
- **Email:** `dpo@craftmatch.com` / `privacy@craftmatch.com`
- **Postal/Office:** CraftMatch Privacy & Compliance Office, Kumasi / Accra, Republic of Ghana.

---

## 3. Categories of Personal Data Collected

We strictly adhere to the principle of **Data Minimization** under Section 17 of Act 843, collecting only data that is adequate, relevant, and strictly necessary for marketplace matching and safety.

### 3.1 Data Provided Directly by Users
1. **Clients / Customers:**
   - Account Details: Full name, verified mobile phone number (+233), email address.
   - Job & Address Information: Worksite address, Ghana Post GPS digital address code, landmark description, job requirements, voice/text descriptions, and photos of items requiring repair.
2. **Artisans / Skilled Trades Workers:**
   - Profile & Trade Information: Full legal name, contact phone number, trade category (e.g., plumbing, electrical, carpentry), years of experience, skill certifications (NVTI/TVET diplomas), references, and prior work portfolio images.
   - Payout Details: Registered Mobile Money (MTN MoMo, Telecel Cash, AT Money) phone number and account name.

### 3.2 Identity Verification & Ghana Card L.I. 2523 Compliance
- **Zero Document Retention for Physical ID Scans:** In strict accordance with **L.I. 2523 (2026)**, CraftMatch **never** scans, captures, photocopies, or archives physical image copies of the Ghana Card.
- **PIN Verification:** Artisans provide their National ID PIN (`GHA-XXXXXXXXX-X`) for validation.
- **Live Biometric Matching:** A live portrait (liveness selfie) is captured through authorized biometric verification infrastructure (Smile ID / NIA authorized gateways) to perform instant biometric matching without retaining physical card images.

### 3.3 Geolocation Data & Active-Job Lifecycle Tracking
- We collect precise GPS location coordinates from Artisans **only during active job execution stages** (`on_the_way` and `in_progress`) to provide clients with real-time arrival estimates and safety tracking.
- Location tracking is automatically deactivated when an artisan goes off-duty or completes a job. Continuous background tracking outside active jobs is strictly prohibited.

### 3.4 Transaction & Usage Logs
- Payment transaction identifiers, timestamped quote histories, in-app messaging logs, device tokens for push notifications, and IP/diagnostic headers.

---

## 4. Lawful Bases for Data Processing (Act 843, Section 18)

We process your personal data only where a statutory lawful basis exists under Section 18 of the Data Protection Act:
1. **Performance of a Contract (Section 18(1)(a)):** Necessary to create your account, match clients with artisans, calculate distances, facilitate communications, and route payments via licensed PSPs.
2. **Statutory & Legal Compliance (Section 18(1)(b)):** Compliance with tax records (GRA), anti-fraud monitoring, National Identity regulations, and lawful law enforcement requests.
3. **Legitimate Interests (Section 18(1)(c)):** Improving matching algorithms, platform safety auditing, fraud prevention, and resolving disputes.
4. **Explicit Consent (Section 18(1)(d)):** For processing optional profile enhancements, marketing communications, or precise real-time location sharing.

---

## 5. Disclosure & Sharing of Personal Data

We do **not** sell, rent, or trade your personal data to third parties for commercial advertising. Data is shared strictly on a need-to-know basis with:
1. **Between Matched Clients and Artisans:** Necessary contact name, phone number, and site address are revealed only after a mutual match and quote acceptance.
2. **Licensed Payment Service Providers (PSPs):** Payment transaction data and mobile money settlement handles are transmitted securely to Bank of Ghana-licensed payment gateways (e.g., Paystack Ghana) to process deposits and disbursements.
3. **Authorized Biometric Verification Partners:** National ID PIN and live selfie data are transmitted to authorized verification providers for real-time validation.
4. **Cloud & Infrastructure Sub-processors:** Secure hosting and database infrastructure (Supabase, Firebase Cloud Messaging, Google Maps API) configured with Row Level Security (RLS) and end-to-end transport encryption.
5. **Law Enforcement & Statutory Bodies:** When compelled by a valid court order, subpoena, or statutory directive from the Ghana Police Service or Cyber Security Authority (CSA).

---

## 6. Security Safeguards (Cybersecurity Act, 2020 - Act 1038)

Pursuant to Section 20 of Act 843 and the standards of the **Cybersecurity Act, 2020 (Act 1038)**, CraftMatch implements rigorous technical and organizational measures:
- **Encryption:** All data in transit is encrypted using TLS 1.3 / HTTPS. Sensitive database columns and authentication tokens are encrypted at rest using AES-256.
- **Granular Row Level Security (RLS):** Database queries are isolated at the database engine level so that worker payout handles and verification data are accessible only by the authenticated owner and authorized administrative staff.
- **Ephemeral Verification Tokens:** Admin portal handoffs use cryptographic tokens that expire after five (5) minutes and can only be consumed once.
- **Breach Notification:** In the unlikely event of a personal data breach, CraftMatch will notify the Data Protection Commission and affected data subjects within seventy-two (72) hours in accordance with Act 843.

---

## 7. Data Retention & Erasure Schedule

1. **Active Account Data:** Retained for the duration of your active account lifecycle.
2. **Financial & Transaction Records:** Retained for six (6) years to comply with statutory accounting and Ghana Revenue Authority (GRA) tax audit requirements.
3. **Dispute & Chat Logs:** Retained for twelve (12) months following job completion to resolve workmanship or warranty claims.
4. **Account Erasure:** Upon account deletion, personal profile identifiers are permanently purged or anonymized, except where statutory retention is mandated by law.

---

## 8. Data Subject Rights Under Act 843

Under Sections 32 to 43 of the **Data Protection Act, 2012 (Act 843)**, you have specific enforceable statutory rights:
1. **Right of Access (Section 32):** You have the right to request a copy of all personal data CraftMatch holds about you.
2. **Right to Rectification (Section 33):** You have the right to correct inaccurate, outdated, or incomplete data directly in the app or via support.
3. **Right to Object to Processing (Section 34):** You may object to data processing based on legitimate interests or direct marketing at any time.
4. **Right to Erasure / Deletion (Section 35):** You may request the permanent deletion of your personal data when it is no longer necessary for the purposes for which it was collected.
5. **Right to Data Portability:** You may request an export of your account and job history in a structured, machine-readable JSON/CSV format.
6. **Right to Lodge a Complaint:** If you believe your data protection rights have been violated, you have the statutory right to lodge a formal complaint with the **Data Protection Commission of Ghana** (`www.dataprotection.org.gh`).

---

## 9. Exercising Your Rights & Contact Information

To exercise any of your data protection rights, request data exports, or submit privacy inquiries:
- **DPO Email:** `privacy@craftmatch.com` / `dpo@craftmatch.com`
- **Support Email:** `support@craftmatch.com`
- **Response Time:** We acknowledge and resolve data subject requests within fourteen (14) business days.
