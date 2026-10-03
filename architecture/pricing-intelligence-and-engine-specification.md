# CraftMatch Market-Adaptive Pricing Intelligence & Pricing Engine Specification

> **Document Version:** 1.0.0  
> **Status:** Architecture & Research Specification (V1 Baseline → V5 Adaptive Roadmap)  
> **Primary Context:** Kumasi (KNUST Beachhead) scaling across the Ashanti Region & Ghana nationwide  
> **Target Subsystems:** `artisansApp_backend` (Pricing Engine & Settlement), `artisansApp_frontend` (Quote & Negotiation UX), Supabase DB  
> **Theoretical & Empirical Basis:** Kumasi paratransit spatial fare studies, Ghanaian fare-setting econometric reviews, fuel indexation models, informal labour negotiations, sharing economy multi-sided pricing theory.

---

## 1. Executive Summary & Core Philosophy

CraftMatch operates in an informal, relationship-driven, and highly spatial urban economy (starting in Kumasi/KNUST). Unlike standard ride-hailing services (e.g., Uber or Bolt) where the commodity (moving person A to B in a vehicle) is homogeneous, **artisan services represent an asymmetric, multi-parameter service market**:
1. **Diverse Trades & Tooling:** An electrician repairing a fuse box carries lightweight hand tools; a plumber carrying pipes, drills, and welding equipment faces substantial transit costs, tool-loading friction, and distinct modal requirements (cannot easily board tro-tros with heavy buckets/pipes).
2. **Spatial Fare Realities in Kumasi:** Research on Kumasi urban routes (*Dumedah et al., 2025*) reveals that transport charges do not follow a simple linear Euclidean distance model. Fares exhibit spatial variation, pseudo-distance stepping, and modal divergences (drop-in taxis charge ~3.5× per km and 2.2× per minute compared to tro-tros). Straight-line (Haversine) calculations underestimate road distances by 30% to 50%.
3. **The Travel Tax Problem:** When a platform levies a universal percentage commission on the gross transaction without separating logistics, the artisan pays a platform commission on their out-of-pocket transportation fuel/fare. On long-distance dispatches, artisans subsidize travel at a personal loss.
4. **Governed, Explainable Evolution (V1 → V5):** Dynamic pricing in an informal market must not become an opaque "black-box surge algorithm." CraftMatch builds a **market-adaptive pricing infrastructure** that begins with a deterministic, fully explainable rules engine (V1), collects structured operational telemetry, and progressively calibrates into statistical (V2), predictive (V3), marketplace-balancing (V4), and bounded adaptive (V5) models.

```mermaid
graph TD
    subgraph V1_Baseline ["V1: Deterministic Engine (Active Now)"]
        R1[Configurable Service Base Fees]
        R2[Mobilization + Road-Corrected Travel]
        R3[Urgency Surcharges]
        R4[Commission on Work Only 0% Travel Tax]
    end

    subgraph V2_Calibration ["V2: Statistical Calibration (After 500 Jobs)"]
        C1[Empirical Travel Cache & Ratios]
        C2[Actual vs Estimated Duration Correction]
        C3[Fuel Index Loading Factor]
    end

    subgraph V3_Prediction ["V3: Predictive & Suburb Models (1,500+ Jobs)"]
        P1[Neighborhood-Level Travel Densities]
        P2[Duration & Scope Estimators]
        P3[Willingness-to-Pay / Conversion Modeling]
    end

    subgraph V4_Marketplace ["V4: Supply-Demand Balancing"]
        M1[Active Requests vs Available Artisans]
        M2[Wait-Time Minimization Premiums]
        M3[Dispatcher Fairness & Allocation]
    end

    subgraph V5_Adaptive ["V5: Bounded Dynamic Pricing"]
        A1[Macro Inflation / CPI Indexation]
        A2[Hardcoded Safety Bounds ±15% to ±20%]
        A3[Public Explainability & Fair Trading Compliance]
    end

    V1_Baseline --> V2_Calibration --> V3_Prediction --> V4_Marketplace --> V5_Adaptive
```

---

## 2. Literature & Empirical Evidence Matrix

This architecture synthesizes empirical studies on Ghanaian urban transport economics and dynamic marketplace pricing:

| Study & Year | Focus & Scope | Key Empirical Findings | CraftMatch Strategic Implication | Target Data Fields & Telemetry |
|---|---|---|---|---|
| **Dumedah et al. (2025)** | Spatial disparities of urban public transport fares in Kumasi across 48 routes (tro-tros vs. shared taxis) | Fares vary between 1–8 GH₵/km and 1–6 GH₵/min. Drop-in taxis charge ~3.5× per km and 2.2× per min compared to tro-tros. Peri-urban and disadvantaged areas face higher effective travel costs. Rates are non-linear and spatially segmented. | **Differentiate distance from travel time.** Avoid single flat GH₵/km rates. Establish a mobilization floor covering the first 2 km, followed by distance tiers. Account for peri-urban routing. | `haversine_distance`, `estimated_road_distance`, `estimated_travel_time`, `origin_neighborhood`, `destination_neighborhood`. |
| **Ocansey & Adams (2026)** | Systematic PRISMA review of 88 Ghanaian transport fare-setting studies | Conventional technical cost models (fuel + depreciation) fail when informal governance, operator negotiations, and transparency are neglected. A persistent gap exists between technical tariffs and negotiated implementations. | **Embed transparent bargaining.** CraftMatch cannot enforce an immutable fiat price. The platform provides an explainable starting quote, but preserves in-app negotiation (`negotiations`, `negotiation_rounds`) and extra charges. | `initial_quote`, `counter_rate`, `agreed_amount`, `negotiation_rounds_count`, `negotiated_extra_charges`. |
| **Poku-Boansi & Asibey (2022)** | Socio-spatial & political economy of urban transport pricing in Ghana | Pricing is contested between state regulators, private operator unions (GPRTU, PROTOA), and local drivers. Informal fare setting relies on consensus and public expectation. | **Transparent pricing governance.** Fares and platform service fees must be clearly itemized on screen to prevent user attrition and operator rebellion. | `quote_breakdown`: `service_base`, `estimated_labor`, `travel_fee`, `urgency_premium`. |
| **Andoh & Quaye (2015)** | Fuel price indexation and mathematical adjustments in Ghana transport | Formulates an automated mathematical loading factor linking national pump prices (petrol/diesel) to transport fare adjustments, eliminating arbitrary jumps and under/overcharging. | **External Cost Indexation.** Instead of hardcoding travel rates permanently, configure a `fuel_loading_factor` in backend configs that scales travel rates when NPA updates pump prices. | `fuel_index_baseline`, `fuel_price_current`, `travel_rate_per_km`. |
| **Adom-Asamoah, Asibey & Nyarko (2021)** | Public transport efficiency and affordability in Kumasi (400 passengers) | Availability, arrival predictability, and convenience strongly dominate choices over pure low fares. Customers tolerate higher prices if availability and prompt response are guaranteed. | **ASAP & Priority Matching Viability.** Validates charging an explicit ASAP urgency surcharge (+20%) and prioritizing rapid matching, as speed and reliability outweigh marginal price sensitivity. | `job_mode` (`asap` vs `scheduled`), `match_latency_seconds`, `customer_acceptance_rate`. |
| **Amoako, Dinye & Otchere (2025)** | Floating/unregulated drivers along the Ejisu-Kumasi corridor | Floating drivers operate on ad-hoc, negotiable, door-to-door terms. Frequently used for courier/cargo runs and moving heavy equipment, demanding per-trip flexibility. | **Artisan Travel ≠ Passenger Travel.** Artisans transporting plumbing coils, ladders, and tools cannot be modeled as tro-tro passengers. Travel allowances must cover dedicated private transport (okada/taxi). | `travel_mode`, `equipment_tier`, `cargo_handling_allowance`. |
| **Kopalle et al. (2023) / Shah (2025)** | Dynamic pricing dimensions and AI-driven price discrimination | Dynamic pricing spans People (who), Product (what), Period (when), and Place (where). Recommends strong governance, explainability, safety bounds, and transparency to maintain consumer trust. | **Controlled Adaptation with Safety Bounds.** Reject unconstrained "black-box" surge. Implement dynamic adjustments with hard percentage boundaries (e.g., max ±15% from base) and explicit on-screen explanations. | `pricing_safety_cap`, `dynamic_demand_factor`, `price_variance_reason`. |
| **Yang & Xia (2021)** | Multi-sided sharing economy pricing review (158 papers) | Highlights multi-objective optimization: balancing customer affordability, worker net take-home earnings, and platform commission sustainability. | **Zero Commission on Travel.** To ensure artisan retention, platform commission (10%) must only apply to the service labor component, leaving the travel compensation 100% intact for the artisan. | `gross_amount`, `service_cost`, `travel_cost`, `platform_fee`, `artisan_payout`. |

---

## 3. Gap Analysis: Current System vs Target Pricing Architecture

An audit of the active `artisansApp_backend` codebase and Supabase database reveals the current state vs required additions:

| Architectural Component | Current Implementation | Target V1 Specification | Gap / Action Required |
|---|---|---|---|
| **Base Service Fee** | `categories.base_fee` (GH₵40–80) with subcategory overrides. Fallback defaults: GH₵60 in `pricingService.ts`, but GH₵80 in `jobsService.ts`. | Single centralized configuration store (`pricing_config`). Unified category and trade fallbacks. | **Fix Inconsistency:** Eliminate hardcoded `80` fallback in `jobsService.ts`. Centralize to a single config source. |
| **Distance Measurement** | Pure Haversine formula in `haversine.ts` (straight-line Euclidean distance). | Haversine augmented by an empirical Kumasi Road-Distance Correction Factor ($d_{\text{driving}} = d_{\text{haversine}} \times 1.35$) with fallback to cached API routes. | **Augment Distance Engine:** Add correction multiplier and route cache table (`travel_routes_cache`). |
| **Travel Pricing Formula** | Flat GH₵3.00/km with no minimum charge ($3.0 \times d_{\text{haversine}}$). A 1 km trip generates only GH₵3.00. | Tiered Mobilization Model: Base Mobilization Fee ($M$) covers the first $k$ km, plus per-km rate thereafter. | **Implement Mobilization:** Formula: $M + \max(0, d_{\text{road}} - k) \times \text{rate}$. Initial Kumasi baseline: GH₵12 base (first 2 km) + GH₵3.50/km. |
| **Client Estimate Distance** | Hardcoded to `0` in `pricingService.ts` at job post time. Summary screen shows GH₵0 distance. | Summary estimate shows **"Estimated Starting Range"** with a clear explanation that travel is finalized upon artisan match. | **UX Polish:** Maintain GH₵0 distance upfront, but clarify travel range in UI breakdown to avoid client sticker shock. |
| **Commission Deductions** | `settlementService.ts` deducts 10% from the **gross total**, which includes distance cost and extra charges. | Platform commission is computed **strictly on service/labor value** (`ServiceCost`). Artisan receives 100% of travel compensation. | **Fix Settlement Math:** Update `platformFee = round((finalAmount - distanceCost) * 0.10, 2)`. |
| **Urgency Premium** | +20% surcharge on subtotal if `job_mode === 'asap'`. | +20% surcharge on `ServiceCost` only (prevent inflating travel fees due to urgency). | **Refine Base:** Shift urgency calculation to apply to service labor rather than travel costs. |
| **Materials Cost** | Stored free-form in `job_completion_details.materials_used` and negotiated via `job_extra_charges`. | Explicit separation of `materials_cost` from labor in completion and settlement details. | **Schema & API Update:** Add explicit numeric columns for material expenses to ensure commission is not charged on materials. |
| **Telemetry & Analytics** | Basic dispatch status tracking in `job_dispatches` and reviews in `reviews`. | End-to-end pricing telemetry: quote acceptance rates, travel distances, travel durations, and negotiated price drift. | **Instrumentation:** Add structured event logging for pricing quote generation, acceptance, and settlement variance. |

---

## 4. V1 Pricing Specification (Deterministic, Explainable & Configurable)

### 4.1 Master Mathematical Formula

For any job request $J$ matched with artisan $W$:

$$\text{Final Quote} = \text{ServiceCost} + \text{TravelCost} + \text{UrgencyPremium} + \text{MaterialCost}$$

#### Component 1: Service Labor Cost ($\text{ServiceCost}$)
$$\text{ServiceCost} = \text{BaseFee}_{\text{trade}} + (\text{HourlyRate}_{\text{trade}} \times \text{EstimatedHours})$$
* If the trade is fixed-price (call-out diagnostics/standard service), $\text{EstimatedHours} = 0$, and $\text{ServiceCost} = \text{BaseFee}$.
* `BaseFee` is resolved hierarchically:
  1. `subcategories.base_fee` (if configured and $> 0$)
  2. `categories.base_fee` (if configured and $> 0$)
  3. Global fallback (`PricingConfig.default_base_fee = GH₵60.00`)

#### Component 2: Artisan Travel Logistics Cost ($\text{TravelCost}$)
$$\text{DrivingDistance} (d_D) = \text{haversine}(Lat_J, Lng_J, Lat_W, Lng_W) \times \gamma_{\text{road}}$$
$$\text{TravelCost} = \text{BaseMobilizationFee} + \max(0, d_D - d_{\text{included}}) \times R_{\text{km}}$$
* $\gamma_{\text{road}}$: Kumasi urban road-correction factor (Default: `1.35`).
* $\text{BaseMobilizationFee}$: Minimum travel compensation (Default: `GH₵12.00`).
* $d_{\text{included}}$: Distance covered by mobilization base (Default: `2.0 km`).
* $R_{\text{km}}$: Marginal per-kilometer travel rate beyond $d_{\text{included}}$ (Default: `GH₵3.50/km`).

#### Component 3: Urgency Surcharge ($\text{UrgencyPremium}$)
$$\text{UrgencyPremium} = \begin{cases} \text{round}(\text{ServiceCost} \times \alpha_{\text{asap}}, 2) & \text{if } \text{job\_mode} = \text{'asap'} \\ 0 & \text{otherwise} \end{cases}$$
* $\alpha_{\text{asap}}$: Urgency multiplier (Default: `0.20` or $+20\%$).
* **Critical Rule:** Urgency is assessed on the service labor cost, not on the artisan's travel reimbursement.

#### Component 4: Platform Commission & Payout Logic
$$\text{CommissionableGross} = \text{ServiceCost} + \text{UrgencyPremium} + \text{LaborExtraCharges}$$
$$\text{PlatformCommission} = \text{round}(\text{CommissionableGross} \times 0.10, 2)$$
$$\text{ArtisanPayout} = \text{GrossTotal} - \text{PlatformCommission}$$
* Where $\text{GrossTotal} = \text{CommissionableGross} + \text{TravelCost} + \text{MaterialCost}$.
* The platform takes **GH₵0 (0%) commission on travel reimbursement and material expenses**.

---

### 4.2 Benchmark Scenarios (KNUST Beachhead to Kumasi Metros)

Evaluating a 2-hour standard electrical repair ($\text{BaseFee} = \text{GH₵30}$, $\text{HourlyRate} = \text{GH₵40}$, $\text{ServiceCost} = 30 + 40 \times 2 = \text{GH₵110}$):

| Trip Origin $\rightarrow$ Destination | Haversine Distance | Est. Road Distance ($\times 1.35$) | Travel Cost Calculation | Net Travel Fee | Final Quote (Non-Urgent) | Platform Fee (10% on Service) | Artisan Take-Home |
|---|---|---|---|---|---|---|---|
| **KNUST $\rightarrow$ Ayigya / Tech** | 1.4 km | 1.89 km | Within 2 km mobilization threshold | **GH₵12.00** | **GH₵122.00** | GH₵11.00 | **GH₵111.00** |
| **KNUST $\rightarrow$ Asokwa / Stadium** | 4.2 km | 5.67 km | $12 + (5.67 - 2.0) \times 3.50$ | **GH₵24.85** | **GH₵134.85** | GH₵11.00 | **GH₵123.85** |
| **KNUST $\rightarrow$ Adum Central** | 6.8 km | 9.18 km | $12 + (9.18 - 2.0) \times 3.50$ | **GH₵37.13** | **GH₵147.13** | GH₵11.00 | **GH₵136.13** |
| **KNUST $\rightarrow$ Suame Magazine** | 8.5 km | 11.48 km | $12 + (11.48 - 2.0) \times 3.50$ | **GH₵45.18** | **GH₵155.18** | GH₵11.00 | **GH₵144.18** |
| **KNUST $\rightarrow$ Bantama / Kwadaso** | 10.2 km | 13.77 km | $12 + (13.77 - 2.0) \times 3.50$ | **GH₵53.20** | **GH₵163.20** | GH₵11.00 | **GH₵152.20** |

*Analysis:* Under the legacy system ($d_{\text{haversine}} \times 3.0$), an Ayigya trip paid only GH₵4.20, and the platform deducted GH₵11.42 from gross, meaning the artisan netted less than GH₵103. Under V1, the artisan receives full baseline travel compensation and keeps 100% of their logistics expenses.

---

## 5. Distance & Travel Validation Plan (Kumasi Field Study)

To replace the preliminary $1.35\times$ road multiplier with statistically robust coefficients, the engineering team will execute a validation protocol:

```mermaid
sequenceDiagram
    participant Script as Spatial Sampling Script
    participant Router as OSRM / Google Routes API
    participant Cache as Supabase travel_routes_cache
    participant Analyst as Regression Analysis

    Script->>Script: Generate 300 O/D Coordinates (KNUST, Ayigya, Adum, Suame, Asokwa)
    loop For each Pair
        Script->>Cache: Check if route cached
        alt Not in cache
            Script->>Router: Query driving distance & duration
            Router-->>Script: Return road_distance_km & duration_min
            Script->>Cache: Upsert route metrics
        else In cache
            Cache-->>Script: Return cached metrics
        end
    end
    Script->>Analyst: Export Dataset (haversine_km vs road_km)
    Analyst->>Analyst: Stratify by distance tiers (0-3km, 3-8km, 8-15km)
    Analyst-->>Script: Produce Calibrated gamma_road and travel_duration_weights
```

### Validation Sampling Protocol:
1. **Sample Coordinates:** Select 25 high-density artisan clusters and residential hubs in Kumasi:
   * *Institutional/East:* KNUST Campus, Ayigya, Kentinkrono, Oforikrom, Emena, Boadi.
   * *Central/Commercial:* Adum, Roman Hill, Kejetia, Asafo, Fante New Town.
   * *Industrial/Trades:* Suame Magazine (Auto/Welding hub), Tafo, Asokwa Industrial Area.
   * *Residential Corridors:* Bantama, Kwadaso, Ahodwo, Nhyiaeso, Tanoso.
2. **Matrix Generation:** Generate 300 representative origin-destination pairs spanning:
   * Short journeys ($< 3\text{ km}$)
   * Medium cross-town journeys ($3\text{ to } 8\text{ km}$)
   * Long suburban/peri-urban journeys ($> 8\text{ km}$)
3. **Routing Execution:** Run queries against OSRM (Open Source Routing Machine) or Google Distance Matrix API (with traffic off-peak vs. peak) to extract:
   $$\text{Ratio} = \frac{\text{Actual Road Driving Distance}}{\text{Straight-Line Haversine Distance}}$$
4. **Bucket Stratification:** Determine whether $\gamma_{\text{road}}$ varies by trip length:
   * Short trips often have higher ratios due to dead-ends, compound access roads, and grid detours ($\approx 1.45\times$).
   * Highway and arterial trips (e.g., Kumasi-Accra road corridor) yield lower ratios ($\approx 1.20\times$).

---

## 6. Instrumentation, Telemetry & Data Contract

To power future versions (V2–V5), the platform must capture operational pricing telemetry from every job lifecycle stage:

### 6.1 Telemetry Event Lifecycle

```
[Job Requested] ──> [Quote Generated] ──> [Negotiation Round] ──> [Quote Accepted] ──> [Job Started] ──> [Job Completed]
       │                    │                      │                     │                   │                  │
  Log Location        Log Breakdown          Log Counter &         Log Agreed          Log Started        Log Final Hours,
  & Job Mode          & Base Rates            Actor Role             Quote               Timestamp         Materials & Dispute
```

### 6.2 Data Model Migrations & Table Schemas

#### 1. Configuration Store (`pricing_config`)
```sql
CREATE TABLE IF NOT EXISTS public.pricing_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb NOT NULL,
  description text,
  updated_at timestamptz DEFAULT now()
);

-- Seed initial Kumasi V1 parameters
INSERT INTO public.pricing_config (key, value, description) VALUES
('travel_pricing', '{
  "base_mobilization_fee": 12.00,
  "included_distance_km": 2.0,
  "per_km_rate": 3.50,
  "road_correction_factor": 1.35
}'::jsonb, 'Kumasi urban travel pricing parameters'),
('commission_rules', '{
  "rate": 0.10,
  "basis": "service_only",
  "exempt_travel": true,
  "exempt_materials": true
}'::jsonb, 'Platform commission calculation policy'),
('urgency_rules', '{
  "asap_multiplier": 0.20,
  "apply_to": "service_only"
}'::jsonb, 'ASAP job urgency surcharge settings')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
```

#### 2. Route Cache (`travel_routes_cache`)
```sql
CREATE TABLE IF NOT EXISTS public.travel_routes_cache (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  origin_lat numeric(9,6) NOT NULL,
  origin_lng numeric(9,6) NOT NULL,
  dest_lat numeric(9,6) NOT NULL,
  dest_lng numeric(9,6) NOT NULL,
  haversine_distance_km numeric(8,2) NOT NULL,
  driving_distance_km numeric(8,2) NOT NULL,
  estimated_duration_minutes integer,
  routing_provider text DEFAULT 'osrm',
  created_at timestamptz DEFAULT now(),
  CONSTRAINT uq_route_pair UNIQUE (origin_lat, origin_lng, dest_lat, dest_lng)
);

CREATE INDEX IF NOT EXISTS idx_travel_routes_lookup 
  ON public.travel_routes_cache(origin_lat, origin_lng, dest_lat, dest_lng);
```

#### 3. Job Telemetry Enhancements (`jobs` & `job_completion_details`)
```sql
-- Track explicit cost components on jobs
ALTER TABLE public.jobs
  ADD COLUMN IF NOT EXISTS estimated_materials_cost numeric(10,2) DEFAULT 0.00,
  ADD COLUMN IF NOT EXISTS service_base_quote numeric(10,2),
  ADD COLUMN IF NOT EXISTS travel_base_quote numeric(10,2);

-- Track explicit settlement components on completion
ALTER TABLE public.job_completion_details
  ADD COLUMN IF NOT EXISTS materials_cost numeric(10,2) DEFAULT 0.00,
  ADD COLUMN IF NOT EXISTS actual_travel_distance_km numeric(8,2),
  ADD COLUMN IF NOT EXISTS actual_travel_time_minutes integer;
```

---

## 7. Phased Implementation Roadmap (V1 $\rightarrow$ V5)

### Phase V1: Configurable Baseline & 0% Travel Tax (Current Milestone)
* **Goal:** Launch explainable, rule-based pricing in Kumasi with zero technical debt.
* **Deliverables:**
  * Centralize pricing parameters into `pricing_config` (eliminating code-level hardcoding).
  * Unify the base fee fallback to GH₵60.00 across `pricingService.ts`, `workerQuoteService.ts`, and `jobsService.ts`.
  * Update `workerQuoteService.ts` with the Mobilization formula ($12 + \max(0, d_D - 2.0) \times 3.50$).
  * Fix `settlementService.ts` and `jobsService.ts` to exclude travel cost from the 10% platform commission base.
  * Update frontend `settlement_details_card.dart` to display itemized Service, Urgency, Extra Charges, and 100% pass-through Travel reimbursement.

### Phase V2: Empirical Calibration (Target: Post 500 Completed Jobs)
* **Goal:** Tune coefficients based on empirical Kumasi marketplace data.
* **Deliverables:**
  * Analyze actual vs. Haversine distance ratios from the 300-point validation dataset and real job GPS trails.
  * Calibrate subcategory-specific base fees using actual hours spent logged in `job_completion_details`.
  * Implement an automated pump-price indexation rule linking National Petroleum Authority (NPA) fuel price movements to the `per_km_rate`.

### Phase V3: Suburb-Level Models & Duration Predictors (Target: Post 1,500 Jobs)
* **Goal:** Account for micro-neighborhood friction and project scope complexity.
* **Deliverables:**
  * Suburb-specific location factors (e.g., Ahodwo vs. Suame Magazine accessibility adjustments).
  * Machine-assisted duration recommendations presented to clients during wizard creation based on historical completion hours for identical subcategories.

### Phase V4: Dynamic Marketplace Balancing
* **Goal:** Mitigate matching bottlenecks during high-demand or bad-weather periods.
* **Deliverables:**
  * Liquidity tracking: dynamically measure available active artisans vs. open requests per trade cluster.
  * Introduce controlled availability incentives during peak shortages with strict upper bounds.

### Phase V5: Fully Governed Adaptive Pricing
* **Goal:** Autonomous market adaptation with full statutory compliance and consumer protection.
* **Deliverables:**
  * Continuous model learning incorporating macroeconomic indices (Ghana Statistical Service CPI & PBCI).
  * Hard safety guardrails enforcing maximum price deviations ($\le \pm 20\%$) to comply with Ghanaian Consumer Protection standards and prevent algorithmic price gouging.

---

## 8. Handoff & Actionable Manual Runbook

The following action items guide team members in executing the immediate next steps:

### A. Operations & Field Research (Non-Code)
1. **Artisan Spot Interviews (Kumasi/KNUST):**
   * Conduct informal 10-minute surveys with 15–20 active artisans around Ayigya, Tech, and Adum.
   * *Core Questions:* How much do you spend on okada/taxi when called for a small repair? Do you charge a flat inspection/transport fee upfront? What is the lowest fee you accept to step out of your shop?
2. **Regulatory & Association Review:**
   * Review informal artisan trade association conventions (e.g., Ghana National Association of Garages in Suame, Electrical Contractors Association) to ensure platform pricing aligns with local guild norms.

### B. Engineering Team Execution Tasks
1. **Run Database Migrations:** Apply `pricing_config`, `travel_routes_cache`, and `job_completion_details` column additions.
2. **Execute Distance Calibration Script:** Run the 300-pair coordinate script across Kumasi clusters to establish the baseline road multiplier $\gamma_{\text{road}}$.
3. **Backend Service Refactor:**
   * Centralize fallback constants.
   * Apply mobilization formula in `workerQuoteService.ts`.
   * Update commission base in `settlementService.ts` to exclude travel costs.
4. **Frontend UI Sync:** Verify that the settlement and booking review screens clearly explain:
   * Starting service estimate
   * Exact distance logistics compensation
   * 100% pass-through travel allowance (Zero platform travel tax)
