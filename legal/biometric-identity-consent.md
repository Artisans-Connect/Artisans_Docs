# CraftMatch Biometric & Identity Verification Consent (Ghana 2026)

**Effective Date:** 15 September 2026  
**Jurisdiction:** Republic of Ghana  
**Governing Laws:**  
- Data Protection Act, 2012 (Act 843) — Sections 17–18 (Processing of Sensitive Personal Data & Biometrics)  
- National Identity Register Act, 2008 (Act 750) & National Identity Register Regulations, 2012 (L.I. 2111)  
- Data Protection Regulations, 2024 (L.I. 2523) — Strict Prohibition on Physical ID Card Scanning & Unlicensed Storage  

---

## 1. Scope & Applicability

This Biometric & Identity Verification Consent ("Biometric Consent") governs the collection, processing, verification, and purging of biometric and identity verification data for individuals applying for or operating as **Artisans / Service Providers** on CraftMatch.

By capturing a live selfie, submitting a Ghana Card Personal Identification Number (PIN), or initiating identity verification within the CraftMatch Mobile Application or Verification Portal, you provide explicit, informed consent under Section 20 of Act 843.

---

## 2. Categories of Identity & Biometric Data Collected

To maintain platform safety, prevent fraud, and verify legal authorization to work in Ghana, CraftMatch collects and processes:

1. **National Identity Data:** Ghana Card PIN (e.g., `GHA-000000000-0`), full legal name, date of birth, gender, and citizenship status.
2. **Live Facial Portrait (Selfie):** Real-time photographic capture acquired via front camera with active liveness prompts (e.g., blink, head turn).
3. **Facial Vector Embeddings:** Temporary mathematical representation of facial geometry generated strictly for 1:1 similarity matching against the NIA/Smile ID database.
4. **Professional References & Qualification Certificates:** Trade certifications, apprenticeship letters, and reference phone numbers.

> [!IMPORTANT]
> **L.I. 2523 Zero-Scan Protocol:** CraftMatch **NEVER** requests, captures, uploads, or stores physical scans, photocopies, or file attachments of your physical Ghana Card. Verification is conducted purely via encrypted API PIN matching with the National Identification Authority (NIA) database.

---

## 3. Purpose of Processing

Your biometric and identity data is processed strictly for the following purposes:
- Verifying that the applicant presenting themselves on the platform is the lawful holder of the submitted Ghana Card.
- Preventing impersonation, fake accounts, account trading, and banned user re-registration.
- Fulfilling statutory due diligence obligations under Ghana's Cybercrime & Cybersecurity Act, 2020 (Act 1038).
- Ensuring client home and site safety before dispatching artisans into private residences.

---

## 4. Transmission, Verification & Third-Party Processors

1. **Encrypted Transmission:** All identity data and live facial captures are transmitted over TLS 1.3 encrypted sockets to our licensed verification partner (Smile ID / NIA Gateway).
2. **Authorized Data Processors:** Your data is processed by DPC-registered data processors acting strictly on behalf of CraftMatch under binding Data Processing Agreements (DPAs).
3. **No Third-Party Sale or Commercialization:** Your identity and biometric data will **NEVER** be sold, rented, monetized, or shared with credit bureaus, advertisers, or unauthorized third parties.

---

## 5. Non-Retention & Biometric Purge Schedule

CraftMatch adheres strictly to the principle of data minimization under Section 18 of Act 843:

- **Raw Facial Portraits:** Purged from active cache within 72 hours of successful verification.
- **Biometric Vector Embeddings:** Permanently deleted immediately upon completion of the 1:1 comparison match. CraftMatch **does not maintain** a permanent biometric template database.
- **Verification Audit Record:** A cryptographically signed token containing verification status (`VERIFIED` / `REJECTED`), timestamp, and NIA transaction reference ID is retained in your account record for statutory compliance (GRA / Police evidence requirement).

---

## 6. Manual Review & Due Process for Failed Verification

If automated facial liveness or Ghana Card PIN verification fails:
1. **Automated Notification:** You will receive a clear reason (e.g., poor lighting, mismatched name spelling, invalid PIN format).
2. **Re-attempt Allowance:** You may attempt verification up to 3 times within 24 hours.
3. **Human Review Escalation:** If automated checks fail repeatedly, your application moves to a human reviewer on the CraftMatch Verification Portal. You may be requested to present yourself for manual video verification or physically at a CraftMatch regional center.

---

## 7. Consent Withdrawal & Consequences

- You have the legal right under Act 843 to withdraw this consent at any time by submitting an email to `dpo@craftmatch.gh`.
- **Consequences of Withdrawal / Refusal:** Identity verification is a mandatory condition for worker account activation. Withdrawing consent or refusing biometric verification will result in the immediate revocation of your Artisan status and inability to accept client job requests.

---

## 8. Contact & Data Protection Officer (DPO)

For inquiries regarding identity verification, biometric data rights, or DPC compliance:
- **Data Protection Officer:** `dpo@craftmatch.gh` / `+233 (0) 30 200 0000`
- **DPC Registration No:** `DPC/REG/2026/CM-8843`
