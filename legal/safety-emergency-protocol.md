# CraftMatch Safety & Emergency Response Protocol (Ghana 2026)

**Effective Date:** 15 September 2026  
**Jurisdiction:** Republic of Ghana  
**Governing Laws:**  
- Cybersecurity Act, 2020 (Act 1038) — Critical Information Infrastructure & Emergency Incident Response  
- Criminal Offences Act, 1960 (Act 29) — Public Safety & Police Notification Obligations  
- Labour Act, 2003 (Act 651) — Occupational Safety & Safe Working Environment  

---

## 1. Protocol Purpose

The physical safety of Clients, Artisans, and the public is CraftMatch's highest operational priority. This Safety & Emergency Response Protocol establishes automated and human procedures when an active job safety incident or emergency occurs.

---

## 2. In-App Emergency Response System

Integrated directly into the CraftMatch Mobile Application (via the **Safety Help Center** on live job screens), users have immediate access to emergency protocols:

```mermaid
flowchart TD
    A[Safety Hazard or Emergency Occurs] --> B{Is there Immediate Danger to Life or Safety?}
    B -- YES --> C[Tap 'Call Ghana Emergency 112' in App]
    C --> D[Direct Cellular Dial to Police/Ambulance/Fire]
    C --> E[App Triggers High-Priority Safety Alert to CraftMatch Operational Command]
    B -- NO --> F[Submit In-App Incident Report]
    E --> G[GPS Coordinates & User Audit Log Frozen for Evidence]
    E --> H[Job Suspended & MoMo Payout Held]
    G --> I[Incident Review & Ghana Police Service Escalation]
```

---

## 3. Ghana National Emergency Services Integration

> [!IMPORTANT]
> **Dialing 112:**  
> The CraftMatch app provides direct single-tap dialing to Ghana's National Emergency Services (**112** for Ghana Police Service, Ghana National Fire Service, and National Ambulance Service). In any situation involving physical violence, assault, illegal entry, or fire hazard, users must call **112 immediately**. CraftMatch is a digital platform and does not maintain a private armed security response force.

---

## 4. Immediate Platform Protective Actions

When a high-severity report (`Violence`, `Safety Concern`, `Property Damage`) is triggered during an active job:

1. **Instant Account Freeze:** The reported user's account is placed on an immediate 72-hour emergency freeze, preventing further job dispatch or acceptance.
2. **Financial Hold:** Settlement funds for the active booking are locked in protected storage pending investigation.
3. **GPS Location Preservation:** The real-time Haversine GPS trail leading up to the incident is cryptographically snapshot and preserved under Section 24 of Act 1038.
4. **Emergency Contact Notification:** Upon user request, designated emergency contacts registered in profile settings receive an automated SMS alert.

---

## 5. Law Enforcement Cooperation & Subpoena Protocol

CraftMatch strictly complies with Section 28 of Ghana's Cybersecurity Act, 2020 (Act 1038) and lawful orders issued by courts of competent jurisdiction:

- **Data Furnishing:** Upon receipt of an official request from the Ghana Police Service (GPS) or Cyber Security Authority (CSA), CraftMatch will furnish:
  - Ghana Card verification details and legal name of the account holder.
  - Recorded GPS coordinates and timestamp logs of the job site.
  - Complete, unedited in-app chat transcripts and call logs.
  - Payment transaction hashes and settlement MoMo details.
- **Evidence Integrity:** All digital logs are timestamped and signed to maintain chain of custody for court admissibility.

---

## 6. Post-Incident Assistance & Support Limits

While CraftMatch provides robust digital evidence, mediation, and platform sanctions:
- CraftMatch does **not** act as legal counsel, court arbitrator, or primary insurance underwriter.
- CraftMatch assists affected parties by providing formal incident documentation to support police reports and insurance claims.
- Artisans and Clients are encouraged to maintain individual personal accident and third-party liability insurance.
