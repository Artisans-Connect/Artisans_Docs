# Admin Automation, Automated Verification & AI Copilot Architecture

> **Core Purpose:** Transform the CraftMatch admin and verification operations from a slow, manual review bottleneck into a high-velocity, automated operating engine. By integrating automated verification engines (such as JEV, Prembly/Smile ID, and open-source AI microservices), we can reduce artisan onboarding time from 48 hours to under 60 seconds while drastically cutting administrative overhead.

---

## 1. The Operational Bottleneck vs The Automated Future

```
+------------------------------------------------------------------------------------------------+
|                                    OPERATIONAL EVOLUTION                                       |
+------------------------------------------------------------------------------------------------+
|  MANUAL WORKFLOW (Slow & Expensive)         |  AUTOMATED & AI-ASSISTED PIPELINE (Instant & Free)  |
|  - Admin reads Ghana Card manually (5 min)  |  - Auto-OCR extracts PIN & Name (< 1 sec)         |
|  - Admin compares selfie by eye (3 min)     |  - Biometric face-matching score (> 95% = Pass)   |
|  - Admin dials 2 references on phone (15 min)| - WhatsApp/SMS automated reference ping (Instant)|
|  - Admin manually checks for duplicate IDs   | - Perceptual hashing (pHash) duplicate detector   |
|  - Admin reads long dispute chat logs       | - AI Dispute Copilot summarizes & suggests payout |
|  ⏱️ Total Time: 24–48 hours per artisan      |  ⏱️ Total Time: 30 seconds (Auto) / 2 min (Review) |
+------------------------------------------------------------------------------------------------+
```

---

## 2. Automated Verification Architecture Pipeline

```mermaid
flowchart TD
    subgraph "Artisan Application Ingestion"
    A1["Artisan Uploads Ghana Card"]
    A2["Artisan Takes Live Liveness Selfie"]
    A3["Submits 2 Guarantor/Reference Contacts"]
    A4["Uploads Trade Portfolio Photos"]
    end

    subgraph "Automated Verification Engine (Tier 1)"
    B1["OCR & Data Extraction Engine"]
    B2["Biometric Facial Verification Engine"]
    B3["Duplicate & Reverse-Image Fraud Scrubber"]
    B4["Conversational Reference Verification Bot"]
    end

    subgraph "Risk Scoring & Decision Engine"
    C1{"Risk Score Assessment"}
    C2["🟢 Low Risk (Score > 90%) -> Auto-Approve"]
    C3["🟡 Medium Risk -> Queue for Admin AI Copilot"]
    C4["🔴 High Risk -> Auto-Flag & Request Re-upload"]
    end

    subgraph "Admin AI Copilot Interface"
    D1["1-Click Summary & Diff Card"]
    D2["Anomaly Highlights (e.g. Name Mismatch: 82%)"]
    D3["Admin 1-Click Approval / Fast Rejection"]
    end

    A1 --> B1
    A2 --> B2
    A4 --> B3
    A3 --> B4

    B1 & B2 & B3 & B4 --> C1
    C1 -->|High Confidence| C2
    C1 -->|Borderline / Anomaly| C3
    C1 -->|Fraud Detected| C4

    C3 --> D1 --> D2 --> D3
```

---

## 3. Key Automated Capabilities

### 1. Document OCR & Name Fuzzy Match
* **What it does:** Extracts full name, Ghana Card PIN (`GHA-XXXXXXXXX-X`), birth date, and expiry date.
* **Fuzzy Match Engine:** Computes Levenshtein / Jaro-Winkler string similarity between the registered profile name and the OCR-extracted ID name (accounting for Ghanaian naming variations, e.g. "Kofi Mensah" vs "Mensah Kofi").
* **Validity Checks:** Validates standard Ghana Card checksum algorithms and flags expired documents.

### 2. Biometric Facial Liveness & Match Score
* **What it does:** Calculates embedding distance between the live camera selfie and the portrait photo on the Ghana Card.
* **Fraud Detection:** Detects static photo-of-a-screen, printed photograph scans, masks, or extreme lighting manipulation.
* **Thresholds:**
  * Confidence $\ge 90\%$: Auto-verified.
  * Confidence $70\% - 89\%$: Sent to admin queue with visual difference heatmap.
  * Confidence $< 70\%$: Immediate prompt to retake photo with better lighting.

### 3. Duplicate ID & Stock Photo Scrubber
* **Perceptual Hashing (pHash):** Converts every uploaded ID and portfolio photo into a compact hash.
* **Cross-Account Check:** Instantly detects if a banned or previously registered artisan is re-registering under a new phone number using the same card image.
* **Reverse Image Match:** Detects if an artisan downloaded generic stock photos from Google or Pinterest to fake their trade portfolio.

### 4. Automated Conversational Reference & Guarantor Triage
* Instead of requiring an admin to place phone calls:
  1. System sends an automated WhatsApp / SMS verification message to the 2 listed references:
     > *"Hello Mr. Addo, Kwame Mensah has applied as an Electrician on CraftMatch and listed you as a trade reference. Please click here to confirm his trade experience: [verify.craftmatch.app/ref/xyz]"*
  2. The reference taps 3 quick confirmations (Known duration, Trade quality rating, Character confirmation).
  3. Response is logged with timestamp, IP, and GPS location into the application audit trail.

### 5. AI Dispute Resolution Copilot
* For disputed jobs in the admin portal:
  * Ingests: Customer complaint, artisan response, job timeline check-ins, before-and-after photos, and in-app chat transcript.
  * Generates:
    * **Executive Summary:** 3-bullet breakdown of facts.
    * **Root Disagreement:** (e.g., "Dispute over unquoted GH₵ 40 PVC elbow fitting").
    * **Recommended Settlement:** Suggested escrow split based on milestone completion percentage and platform policy.

---

## 4. Dual-Track Integration Strategy: Free/Open-Source vs Commercial

To ensure scalability from zero budget today to enterprise scale tomorrow, we structure the verification layer into two pluggable tracks:

| Verification Layer | 🆓 Free & Open-Source Tier (Launch / Zero-Cost) | 🚀 Commercial / Managed Tier (Scale / Funded) |
|---|---|---|
| **Document OCR** | **Tesseract.js / PaddleOCR** (Client-side WASM or lightweight Node/Python container) | **JEV / Prembly (Identitypass) / Smile ID** (Direct Ghana NIA database verification) |
| **Facial Match** | **Face-API.js / InsightFace ONNX** (Local neural network embedding model) | **Smile ID Biometric KYC / AWS Rekognition** |
| **Reference Bot** | **Twilio Free Trial / Meta WhatsApp Cloud API** (Direct webhook triggers) | **Infobip / Hubtel WhatsApp Verified Business API** |
| **Duplicate Image Scan** | **`sharp` + `blockhash-js` (Local pHash indexing in PostgreSQL)** | **Cloudinary / AWS Image Moderation AI** |
| **Admin AI Copilot** | **Gemini 1.5 Flash Free Tier / Ollama DeepSeek local instance** | **Anthropic Claude / OpenAI GPT-4o Enterprise Agent** |

---

## 5. Architectural Implementation in `CraftMatch_Verification_Portal`

### A. Pluggable Verification Adapter Interface (`IVerificationProvider.ts`)
```typescript
export interface VerificationResult {
  ocrSuccess: boolean;
  extractedPin?: string;
  extractedName?: string;
  nameSimilarityScore: number; // 0.0 to 1.0
  faceMatchScore: number;       // 0.0 to 1.0
  isDuplicateDocument: boolean;
  confidenceScore: number;     // 0 to 100
  riskFlags: string[];
  recommendation: 'AUTO_APPROVE' | 'MANUAL_REVIEW' | 'AUTO_REJECT';
}

export interface IVerificationProvider {
  analyzeApplication(
    idImageUri: string, 
    selfieImageUri: string, 
    portfolioUris: string[]
  ): Promise<VerificationResult>;
}
```

### B. Admin UI "Copilot Card"
In `pages/admin/ApplicationDetail.tsx`, admins will see an automated AI recommendation bar:
* **Confidence Gauge:** Visual 0–100% dial.
* **Automated Green Badges:** `[ID Validated]` `[Face Match 96%]` `[2 References Confirmed]` `[No Duplicate Found]`.
* **Quick Action:** `[⚡ 1-Click Fast Approve]` button that auto-approves, updates Supabase `workers.is_verified = true`, and triggers worker onboarding push notification.

---

## 6. Actionable Rollout Plan

1. **Phase 1 (Immediate / Free):**
   * Embed client-side image hashing (pHash) to stop duplicate document uploads.
   * Add automated WhatsApp/SMS reference verification webhook.
   * Add Gemini/DeepSeek dispute and application summarizer in the admin portal.
2. **Phase 2 (Open-Source Neural Models):**
   * Integrate `PaddleOCR` and `InsightFace` on the backend for automated Ghana Card parsing and selfie comparison.
3. **Phase 3 (Enterprise / JEV / Prembly API):**
   * Connect official Ghana Card NIA (National Identification Authority) database lookup via JEV / Prembly when commercial funding or BoG partner integration is activated.
