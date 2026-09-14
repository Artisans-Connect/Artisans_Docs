# Ghanaian Legal & Statutory Compliance Architecture (2025–2026)

This document specifies the statutory standards governing CraftMatch operations in Ghana across identity verification, digital payments, worker protection, and cybersecurity.

---

## 1. National Identity Register Regulations (L.I. 2523)

### Statutory Requirement
Under the **National Identity Register (Amendment) Regulations, 2026 (L.I. 2523)**, commercial entities, digital platforms, and private organizations are **strictly prohibited** from demanding, scanning, photocopying, uploading, or archiving physical or digital image copies of the **Ghana Card**. Violations carry administrative penalties of up to GH₵ 24,000 and individual criminal liability.

### Platform Implementation
- **Zero Document Retention for ID Cards**: CraftMatch_Verification_Portal eliminates id_front and id_back image upload requirements from the onboarding flow (ApplyPage.tsx).
- **PIN Format Verification**: Applicants supply their National ID PIN formatted as GHA-XXXXXXXXX-X (regex /^GHA-\d{9}-\d$/), stored securely as worker_verifications.ghana_card_pin.
- **Biometric Liveness Verification**: Identity matching is validated through live portrait selfie capture (selfie) for direct biometric comparison against NIA / Smile ID verification services without retaining ID photocopies.
- **Trade Proof Retention**: Trade certificates (NVTI, technical diplomas) and portfolio proof remain legal and encouraged for confidence scoring.

---

## 2. Bank of Ghana Payment Systems and Services Act (Act 987)

### Statutory Requirement
Under Section 22 and Section 48 of **Act 987**, advertising or operating an "escrow" service without a dedicated Payment Service Provider (PSP) or Electronic Money Issuer (EMI) license from the Bank of Ghana is strictly prohibited. Unlicensed platforms holding customer deposits face immediate cessation orders and criminal prosecution.

### Platform Implementation
- **Payment Protection Terminology**: All client checkout flows and UI widgets (payment_checkout_screen.dart, settlement_details_card.dart, AppToast) use **"Protected Booking Deposit"** and **"Payment Protection"** rather than "Escrow".
- **Licensed Settlement**: All payment collection and worker disbursements route through authorized Bank of Ghana-licensed payment gateways (Paystack / Mobile Money aggregators). CraftMatch operates purely as an authorized merchant of record for matching, not a depository institution.

---

## 3. Data Protection Act, 2012 (Act 843)

### Statutory Requirement
Mandates strict confidentiality of personal financial data, purpose limitation, and role-based data minimization for stored sensitive identifiers.

### Platform Implementation
- **Worker MoMo Protection**: Migration 20260914100000_legal_compliance_li2523_act987.sql revoked the permissive public SELECT policy on worker_payout_details, restricting access exclusively to the authenticated worker (id = auth.uid()) and authorized portal admins (dmin_users).
- **Geolocation Transparency**: Background artisan GPS location tracking is restricted to active jobs (on_the_way, in_progress) with explicit customer consent prompts.

---

## 4. Cybersecurity Act, 2020 (Act 1038) & BoG CISD Directives

- **Encrypted In-Transit & At-Rest**: All Supabase database tables use Row Level Security (RLS).
- **Short-Lived Ephemeral Handoffs**: Verification portal handoff tokens (erification_handoffs) expire after 5 minutes and are single-use (consumed_at timestamp).
