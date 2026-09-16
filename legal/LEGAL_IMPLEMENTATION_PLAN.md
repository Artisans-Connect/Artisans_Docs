# CraftMatch Central Legal Suite & Policy Surfacing Strategy (Ghana 2026)

**Effective Date:** 15 September 2026  
**Jurisdiction:** Republic of Ghana  
**Governing Statutory Framework:**  
- Payment Systems and Services Act, 2019 (Act 987) — Bank of Ghana PSP Compliance & Settlement  
- Data Protection Act, 2012 (Act 843) & L.I. 2523 — Data Protection Commission (DPC) Compliance  
- Labour Act, 2003 (Act 651) — Informal Sector Worker Rights & Fair Hearing Due Process  
- Consumer Protection & Fair Trading Framework — Protection against Unfair Contract Terms  
- Cybersecurity Act, 2020 (Act 1038) — Critical Infrastructure & Evidence Preservation  
- Electronic Transactions Act, 2008 (Act 772) — E-Commerce & Electronic Contracts  
- Companies Act, 2019 (Act 992) — Office of the Registrar of Companies (ORC) Compliance  

---

## 1. Executive Summary

CraftMatch operates a tripartite digital marketplace matching Clients with verified independent Artisans in Ghana. To ensure total compliance with Ghanaian statutory law as at 2026, protect worker and client rights, and safeguard business operations against liability, CraftMatch maintains an 18-document central legal suite in `CraftMatch_Docs/legal/`.

This document serves as the **master reference and policy surfacing architecture** for the platform.

---

## 2. Complete 18-Document Legal Registry

All 18 legal documents are fully written, centrally managed, and linked below:

| # | Document Name | File Path | Primary Audience | Statutory Anchor |
|---|---|---|---|---|
| 1 | **Master Terms of Service** | [`terms-of-service.md`](terms-of-service.md) | All Users | Act 772, Act 987, Act 651 |
| 2 | **Privacy & Data Protection Policy** | [`privacy-policy.md`](privacy-policy.md) | All Users | Act 843, L.I. 2523 |
| 3 | **Artisan Fair Work Charter & Worker Rights** | [`artisan-fair-work-charter.md`](artisan-fair-work-charter.md) | Artisans | Act 651 (Part XV) |
| 4 | **Client & Consumer Protection Standard** | [`client-consumer-protection.md`](client-consumer-protection.md) | Clients | Consumer Standards |
| 5 | **Statutory Compliance & Obligations Matrix** | [`statutory-compliance-ghana-2026.md`](statutory-compliance-ghana-2026.md) | Internal / Regulators | Act 987, Act 843, Act 1038, GRA, ORC |
| 6 | **Independent Contractor Agreement** | [`independent-contractor-agreement.md`](independent-contractor-agreement.md) | Artisans | Act 651, GRA Tax |
| 7 | **Payment Protection & Settlement Terms** | [`payment-protection-settlement-terms.md`](payment-protection-settlement-terms.md) | All Users | Act 987, MoMo Rules |
| 8 | **Cancellation, Refund & Fee Schedule** | [`cancellation-refund-fee-schedule.md`](cancellation-refund-fee-schedule.md) | All Users | Act 987, Act 772 |
| 9 | **Property Access, Liability & Indemnity Waiver** | [`property-access-liability-waiver.md`](property-access-liability-waiver.md) | All Users | Criminal Offences Act 29 |
| 10 | **Location Tracking Consent** | [`location-tracking-consent.md`](location-tracking-consent.md) | All Users | Act 843 (Sec 17-18) |
| 11 | **Biometric & Identity Verification Consent** | [`biometric-identity-consent.md`](biometric-identity-consent.md) | Artisans | Act 843, L.I. 2523 |
| 12 | **Community Guidelines & Acceptable Use** | [`community-guidelines.md`](community-guidelines.md) | All Users | Act 1038, Act 772, Act 29 |
| 13 | **Review & Rating Fairness Policy** | [`review-rating-fairness-policy.md`](review-rating-fairness-policy.md) | All Users | Act 651, Act 843 |
| 14 | **Safety & Emergency Response Protocol** | [`safety-emergency-protocol.md`](safety-emergency-protocol.md) | All Users | Act 1038, 112 National Police |
| 15 | **Communication & Marketing Consent** | [`communication-notification-consent.md`](communication-notification-consent.md) | All Users | Act 843 (Sec 41), NCA |
| 16 | **Account Deletion & Data Portability** | [`account-deletion-data-portability.md`](account-deletion-data-portability.md) | All Users | Act 843 (Sec 33-34), App Stores |
| 17 | **Verification Portal Reviewer Code of Conduct** | [`verification-portal-reviewer-code-of-conduct.md`](verification-portal-reviewer-code-of-conduct.md) | Internal Staff | Act 843 (Sec 43), Act 1038 |
| 18 | **Third-Party Attributions & Licenses** | [`third-party-attributions.md`](third-party-attributions.md) | All Users | Act 690, MIT/BSD Open-Source |

---

## 3. Policy Surfacing & User Availability Architecture

To ensure users **cannot claim ignorance or lack of notice** regarding platform rules, CraftMatch implements a **Multi-Point Surfacing Architecture** across all client, artisan, and web interfaces:

```mermaid
flowchart TD
    subgraph Registration & Onboarding
        A[User Sign-up Screen] -->|Clickable Hyperlink Checkbox| B[Terms of Service & Privacy Policy]
        C[Artisan Role Upgrade] -->|Mandatory Acceptance Modal| D[Independent Contractor Agreement & Fair Work Charter]
        E[Selfie / Verification Step] -->|Explicit Toggle| F[Biometric & Identity Consent]
    end

    subgraph Booking & Payment Flows
        G[Booking Checkout Summary] -->|Pre-Pay Disclaimer| H[Payment Protection & Fee Schedule]
        I[Artisan Dispatch Confirmation] -->|Job Accept Modal| J[Property Access & Safety Protocol]
        K[Cancellation Dialog] -->|Tiered Fee Notice| L[Cancellation & Refund Schedule]
    end

    subgraph Permanent App Access
        M[App Settings / Help Center] -->|Persistent Legal Hub| N[Full 18-Document Legal Suite]
        O[App Footer & Website] -->|Public Web Links| P[Static Markdown / HTML Pages]
    end
```

### Specific Surfacing Touchpoints in Code

1. **User Sign-Up & Login:**
   - Pre-selected checkboxes are prohibited. Sign-up buttons state: *"By tapping Register, you agree to our [Terms of Service](terms-of-service.md) and [Privacy Policy](privacy-policy.md)."*
2. **Artisan Role Promotion (`ApplyPage.tsx` / Worker Onboarding):**
   - Artisans must review and scroll through the [Independent Contractor Agreement](independent-contractor-agreement.md) and tap *"I Accept Contractor Terms"* before verification approval.
   - Live selfie capture modal explicitly presents [Biometric & Identity Consent](biometric-identity-consent.md).
3. **Booking Summary & Payment Sheet (`booking_summary_sheet.dart`):**
   - Above the "Pay & Book Artisan" button: *"Payment is held securely by our BoG-licensed PSP under our [Payment Protection Terms](payment-protection-settlement-terms.md) and [Cancellation Fee Schedule](cancellation-refund-fee-schedule.md)."*
4. **Cancellation Dialogs (`cancel_job_dialog.dart`):**
   - Dialog displays exact cancellation tier and transit fee breakdown before user confirms cancellation.
5. **Trust & Safety / Report Sheet (`safety_help_bottom_sheet.dart`):**
   - Direct link to [Safety & Emergency Protocol](safety-emergency-protocol.md) and [Community Guidelines](community-guidelines.md).
6. **Account Settings (`settings_screen.dart`):**
   - Permanent "Legal & Compliance" menu listing all user-facing policy documents.
   - "Delete Account" option linking to [Account Deletion & Data Portability Procedure](account-deletion-data-portability.md).

---

## 4. Maintenance & Audit Protocol

1. **Annual Review:** The legal suite is reviewed annually in Q3 by Ghanaian legal counsel to reflect new statutory instruments, BoG circulars, and DPC regulations.
2. **Version Control:** All modifications are version-tracked in Git with explicit commit messages referencing statutory changes.
3. **User Notification of Material Changes:** Users receive a mandatory 14-day in-app and email notice prior to any material update to the Terms of Service or Payment Protection Terms.
