# System Overview & Platform Architecture

CraftMatch is a multi-repository, production-grade home services marketplace designed for Kumasi (KNUST & Surroundings), Ghana. The architecture unites **multi-platform client frontends**, an **administrative verification portal**, a **high-throughput Express/TypeScript API**, and **Supabase (PostgreSQL + Auth + Storage)**.

```mermaid
graph TD
    subgraph Client Layer
        A[Flutter App / Web<br/>artisansApp_frontend]
        B[Expo Mobile App<br/>CraftMatchExpo]
        C[Verification Portal<br/>CraftMatch_Verification_Portal]
    end

    subgraph API & Backend Gateway
        D[Express.js / TypeScript API<br/>artisansApp_backend]
        E[Swagger OpenAPI Docs]
        F[Rate Limiter & Auth Middleware]
    end

    subgraph Data & Services Layer
        G[(Supabase PostgreSQL)]
        H[Supabase Auth / JWT]
        I[Supabase Storage Buckets]
        J[Firebase Cloud Messaging]
        K[Paystack Payment Gateway]
    end

    A -->|REST API / JWT| D
    B -->|REST API / JWT| D
    C -->|Handoff / Admin API| D
    D --> F
    F --> E
    D -->|Prisma / Supabase Admin| G
    D -->|Verify JWT| H
    C -->|Upload Identity Docs| I
    D -->|Push Notifications| J
    D -->|Mobile Money / Cards| K
```

## Core Subsystems & Technical Architecture

| Surface | Tech Stack & Core Libraries | Primary Technical Responsibility | Codebase Location |
| --- | --- | --- | --- |
| **Backend API** | Node.js 22+, Express, TypeScript, Zod, Swagger UI, Axios, Supabase Admin Client | REST API gateway, spatial dispatch matching engine, atomic job state locks, FCM notification dispatch, Paystack integration, rate limiting. | [`artisansApp_backend`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_backend) |
| **Client Frontend** | Flutter 3.22 (Dart 3.4+), `supabase_flutter`, `google_maps_flutter`, `mapbox_maps_flutter`, `geolocator`, `hive` (offline cache), `firebase_messaging` | Multi-platform customer and artisan client app. 5-step job creation wizard, real-time map tracking, quote negotiation, in-app chat, receipts. | [`artisansApp_frontend`](file:///C:/Users/user/Downloads/FinalYearProject/artisansApp_frontend) |
| **Verification Portal** | React 18, Vite, TypeScript, Tailwind CSS, Lucide Icons, Supabase JS Client | Administrative governance portal. Ghana Card ID inspection, reference phone verification, audit log tracing, service catalog maintenance. | [`CraftMatch_Verification_Portal`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Verification_Portal) |
| **Mobile App (Expo)** | React Native, Expo SDK, TypeScript, React Navigation | Native mobile app migration track. | [`CraftMatchExpo`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatchExpo) |
| **Shared Docs** | Markdown, GFM, Mermaid.js, Node.js health scripts | Product-wide architecture, sequence diagrams, API contracts, and supervisor presentation guide. | [`CraftMatch_Docs`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs) |

## Algorithmic & Gateway Highlights

### 1. Spatial Matching & Recommendation Engine (`recommendationEngine.ts`)
Calculates candidate suitability using weighted factors:
$$\text{Score} = 0.2730 \cdot \text{DistanceScore} + 0.2947 \cdot \text{ResponseRate} + 0.2823 \cdot \text{RatingScore} + 0.1500 \cdot \text{Reliability}$$
- **Radius Steps (`RADIUS_STEPS_KM`):** Iterative expansion across `[5, 10, 15, 25]` km radii.
- **Fairness Slot:** Guarantees new artisans ($\text{total\_jobs} < 5$) are injected into the top candidate pool to eliminate entry barriers.

### 2. Pricing & Settlement Model (`pricingService.ts`, `workerQuoteService.ts` & `settlementService.ts`)
- **Detailed Specification:** See **[Pricing Intelligence & Engine Specification](pricing-intelligence-and-engine-specification.md)** for complete V1–V5 roadmap, Kumasi transport econometric data, and mobilization formulas.
- **Base Fee Floor:** Minimum `GH₵ 40.00`; default `GH₵ 60.00` if category fee omitted.
- **Travel Logistics (V1):** Base Mobilization fee (GH₵12 covering first 2 km) + GH₵3.50/km with Kumasi road correction ($\times 1.35$).
- **Urgency Premium:** +20% for ASAP jobs (`URGENCY_PREMIUM_PERCENT = 0.20`) applied to service labor only.
- **Commission Policy:** Platform fee (10%) is levied exclusively on service labor and extra labor charges; **0% commission on travel compensation or material costs**.
- **Paystack Deposit:** 20% deposit collected upon quote acceptance (`amount = Number(app.total_quote) * 0.20`).

### 3. Quality & Health Verification Status
- **Backend API**: 100% test pass rate (`28/28` integration and unit tests passing).
- **Verification Portal**: 0 TypeScript compilation errors (`tsc --noEmit`), Vite production build clean.
- **Frontend App**: Flutter widget & integration test suite passing.

