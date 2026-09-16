# CraftMatch Statutory Compliance & Business Firm Obligations Matrix (Ghana 2026)

**Effective Date:** 15 September 2026  
**Applicability:** CraftMatch Corporate Entity, Platform Operators, Technical Architecture, and Legal Affairs  
**Status:** Statutory Audit & Operational Compliance Reference  

---

## 1. Statutory Governance Overview

Operating a digital marketplace in the Republic of Ghana requires strict adherence to multiple intersecting statutory regimes spanning financial regulation, data protection, national identity, labor classification, cybersecurity, taxation, and corporate governance.

This document synthesizes CraftMatch’s legal obligations as a Ghanaian commercial enterprise and defines the precise architectural and operational mechanisms implemented to maintain full compliance.

---

## 2. Comprehensive Statutory Compliance Matrix

| Statutory Instrument | Regulatory Authority | Core Mandate & Requirements | CraftMatch Architectural & Operational Compliance |
|---|---|---|---|
| **Payment Systems and Services Act, 2019 (Act 987)** | Bank of Ghana (BoG) - FinTech and Innovation Office | Prohibits advertising or operating unlicensed escrow or depository services. Regulates payment aggregation, mobile payments, and electronic money. | - Implements non-custodial **"Protected Booking Deposits"** routed directly via BoG-licensed PSPs (Paystack Ghana / MNO EMIs).<br>- CraftMatch operates strictly as an authorized merchant of record for matchmaking; does not hold unlicensed banking deposits.<br>- Authoritative financial calculations performed in integer Pesewas on backend. |
| **Data Protection Act, 2012 (Act 843)** | Data Protection Commission (DPC), Ghana | Requires statutory registration of Data Controllers and Processors, appointment of DPO, purpose specification, data minimization, and 2-year audit cycle. | - Registered with DPC Ghana as a Data Controller.<br>- Appointed designated DPO (`dpo@craftmatch.com`).<br>- Granular Supabase Row Level Security (RLS) restricting access to personal identifiers.<br>- 14-day SLA for fulfilling statutory Data Subject Access Requests (DSARs). |
| **National Identity Register Regulations, 2026 (L.I. 2523)** | National Identification Authority (NIA) / Ministry of Interior | **Strictly prohibits** commercial platforms from scanning, photographing, uploading, or archiving physical copies of the Ghana Card. | - Complete zero-scan policy: eliminated ID card image upload requirement from `ApplyPage.tsx`.<br>- Validates National ID PIN (`GHA-XXXXXXXXX-X`) format via regex.<br>- Direct live biometric selfie verification via authorized NIA/Smile ID gateway without storing card scans. |
| **Cybersecurity Act, 2020 (Act 1038)** | Cyber Security Authority (CSA) | Mandates technical safeguards for digital platforms, vulnerability disclosure, and 24-72 hour mandatory reporting of critical cyber incidents. | - TLS 1.3 encryption in transit, AES-256 at rest.<br>- Ephemeral 5-minute single-use admin portal handoff tokens.<br>- Automated vulnerability scanning and dependency audit pipeline.<br>- Documented Security Incident Response Plan with direct escalation to CSA Ghana. |
| **Labour Act, 2003 (Act 651)** | Ministry of Employment and Labour Relations / Labour Commission | Regulates contracts of employment, independent contractors, occupational safety, and fair dispute mechanisms. | - Express contractual classification of artisans as **independent self-employed contractors**.<br>- Full pricing and scheduling sovereignty for artisans.<br>- Binding [Artisan Fair Work Charter](artisan-fair-work-charter.md) guaranteeing safe working conditions, PPE rules, and anti-harassment safeguards. |
| **Companies Act, 2019 (Act 992)** | Office of the Registrar of Companies (ORC) | Requires formal company registration, annual returns filing, beneficial ownership disclosure, and maintenance of statutory registers. | - Corporate registration with ORC Ghana.<br>- Maintained annual return filing calendar and corporate board authorizations.<br>- Registered office and principal place of business maintained in Ghana. |
| **Value Added Tax Act, 2013 (Act 870 as amended 2026) & GRA Tax Codes** | Ghana Revenue Authority (GRA) | Governs VAT on digital services, corporate income tax, Withholding Tax (WHT) on contractual services, and electronic financial transaction reporting. | - Transparent itemized VAT reporting on platform commission revenues.<br>- Maintenance of 6-year financial and transaction records for GRA audit.<br>- Clear tax separation between platform matching fees and third-party artisan gross labor. |
| **Electronic Transactions Act, 2008 (Act 772)** | Ministry of Communications and Digitalisation | Validates electronic contracts, digital signatures, electronic records admissibility, and consumer disclosure obligations for online services. | - Legally binding clickwrap electronic agreements in `artisansApp_frontend` and `CraftMatch_Verification_Portal`.<br>- Comprehensive transaction audit trail with cryptographic timestamps.<br>- Full consumer disclosures regarding pricing, dispute remedies, and identity details. |
| **Standards Authority Act, 2022 (Act 1079)** | Ghana Standards Authority (GSA) | Establishes quality standards, conformity assessment, and consumer protection benchmarks for services and products. | - Implementation of minimum trade competency checks (NVTI/TVET review).<br>- Mandatory 24-hour workmanship inspection window for clients.<br>- Dedicated consumer redress desk for defective installations. |
| **Alternative Dispute Resolution Act, 2010 (Act 798)** | High Court of Ghana / ADR Centres | Provides statutory framework for commercial mediation, conciliation, and binding expedited arbitration outside formal litigation. | - 48-hour tier-1 in-app conciliation for artisan-client disputes.<br>- Formal arbitration escalation under Act 798 seated in Kumasi or Accra, Ghana. |

---

## 3. Business Firm Operational Commitments

### 3.1 Financial Integrity & Reconciliation
1. **Integer Pesewa Precision:** All backend financial calculations (`artisansApp_backend`) are processed using integer minor units (Pesewas) to eliminate floating-point rounding errors.
2. **Daily Provider Reconciliation:** Automated daily settlement reconciliation runs between the licensed PSP gateway and internal platform ledgers to ensure zero accounting variance.
3. **Maker-Checker Payout Approval:** High-value or anomalous artisan payout disbursement requests require administrative dual-authorization (maker-checker) to prevent unauthorized fund movements.

### 3.2 Data Protection & Privacy Governance
1. **Data Protection Impact Assessment (DPIA):** Conducted prior to deploying any new biometric matching, location tracking, or financial data processing pipeline.
2. **Staff Compliance Training:** All verification portal reviewers and customer support concierges complete mandatory annual training on Ghana Data Protection Act (Act 843) compliance and customer confidentiality.
3. **Data Retention Lifecycle:** Automated database purging policies remove inactive temporary verification tokens and expired chat attachments according to statutory retention schedules.

### 3.3 Consumer & Worker Protection Desk
1. **Staffed Operations Line:** Operating a reachable, staffed local Ghana support concierge for real-time safety, dispatch, and billing inquiries.
2. **Human-in-the-Loop Dispute Review:** All contested deactivations, review removal requests, and workmanship claims are evaluated by human compliance officers rather than automated algorithms.
