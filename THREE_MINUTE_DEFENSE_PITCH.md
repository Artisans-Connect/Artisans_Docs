# CraftMatch: 3-Minute Showstopper Presentation & "Cloud 9" CS Speech Script

**Document Purpose:** Actionable, second-by-second execution playbook and high-density Computer Science speech script for the compressed 3-minute KNUST final year project defense.  
**Objective:** Capture the panel's attention instantly, show off only the most technically advanced features, and establish immediate academic dominance using precise, high-level computer science terminology.

---

## Part 1: The 3-Minute Showstopper Demo Timeline

With only 180 seconds, **do not waste time demonstrating email login, OTP screens, or standard profile editing**. The panel has seen a hundred registration forms. Start directly with the live matching and algorithm.

![The 3-Minute Showstopper Defense Timeline](assets/editorial-diagrams/svg/defense_timeline.svg)

### Second-by-Second Playbook

#### 0:00 – 0:30 | The Hook: Problem & Live Map Discovery
*   **What to show:** Open the Flutter app on the Map Screen centered on the KNUST campus. Point out the custom Kente-themed UI and the active artisan pins.
*   **What to say:** *"Good day, Panel. We are presenting CraftMatch, an accountable, managed home services marketplace for informal economies. Rather than building a passive directory that enables platform circumvention, we have engineered a decoupled, transaction-locked ecosystem."*
*   **Action:** Tap the "Post a Job" wizard and fill in a plumbing request in Ayigya.

#### 0:30 – 1:15 | The Heuristic: Concentric Spatial Dispatch
*   **What to show:** Trigger the job posting. Show the console log or the UI state transitioning to `searching`.
*   **What to say:** *"Behind this search is our custom Concentric Spatial Dispatch Engine. It executes a multi-factor search ladder in expanding rings from 5 to 35 kilometers. Instead of a naive nearest-neighbor match, it ranks candidate artisans using an in-memory heuristic that normalizes Haversine distance, historical response rate, and cancellation reliability. Crucially, we inject a designated fairness slot in the top-3 cohort for new artisans to prevent workload concentration, balancing Gini inequality with matching speed."*

#### 1:15 – 2:00 | The Trust Layer: Cryptographic Handoff & Bargaining
*   **What to show:** Toggle to the React Admin Portal. Show a pending artisan profile.
*   **What to say:** *"To establish trust without mobile form friction, we designed a Web-Mobile Cryptographic Handoff Protocol. The mobile app requests a 32-byte secure token with a 5-minute Time-To-Live. Exchanging this token in the React Admin Portal pre-populates the registration context. Once the administrator approves the Ghana Card audit log, the database executes an atomic transaction elevating the profile role. During price bargaining, customer contact details are strictly masked until a quote is accepted."*

#### 2:00 – 2:45 | The Cash Flow: Escrow Ledger & Additive Charges
*   **What to show:** Accept a quote in the app. Show the status change to `matched` and the locked escrow balance. Show the worker proposing an on-site extra charge.
*   **What to say:** *"To stop transaction leakage, quote acceptance locks a 20% deposit in a ring-fenced escrow ledger. If unexpected parts are needed on-site, the artisan proposes an additive extra charge that updates the settlement total upon 1-tap client approval. Payout is split 90/10 between the worker's wallet and the platform, backed by a background cron scheduler that executes a 24-hour auto-release if the client is unresponsive."*

#### 2:45 – 3:00 | The Punchline: Empirical Benchmarks
*   **What to show:** Point to the thesis slide containing the simulation metrics from `RESULTS.md`.
*   **What to say:** *"We validated our engine via a discrete-event simulation over Greater Kumasi coordinates. Our scoring engine handles 5,000 candidates in a median of 46.77 milliseconds, achieves a 17.2% reduction in wasted push alerts, and operates within 1.91% of the globally optimal Hungarian assignment algorithm. CraftMatch is fully tested with 28 automated integration test suites and ready for production deployment. Thank you."*

---

## Part 2: The "Cloud 9" CS Speech Script

*This script is written to be spoken confidently, with natural pauses. Every bolded term is a high-level, mathematically sound Computer Science or Software Engineering concept.*

> "Good day, members of the panel. 
> 
> We present **CraftMatch**, a **decoupled, multi-surface, event-driven architecture** engineered to solve transaction leakage, trust deficits, and coordination latencies in informal service economies.
> 
> At the core of our platform is a **heuristic multi-criteria spatial matching engine**. Rather than utilizing resource-heavy geospatial queries or naive nearest-neighbor lookups, we execute a **concentric, multi-round dispatch ladder** from 5 to 35 kilometers. Candidates are scored in real-time by an in-memory ranking algorithm that performs a **dynamic min-max normalization of Haversine distance** over the active candidate pool, combined with historical response rates and cancellation reliability metrics. 
> 
> To evaluate the societal impact of our algorithm, we modeled the supply-demand trajectories using a **discrete-event simulation**. We discovered that optimizing strictly for artisan responsiveness increases workload concentration, yielding a **Gini coefficient** of 0.779. To mitigate this inequality, we engineered an algorithmic **cold-start fairness slot** that reserves exposure for new artisans, successfully distributing opportunities. The greedy online heuristic we deployed runs in a **median latency of 46.77 milliseconds for 5,000 candidates** and operates within a **1.91% optimality gap of the global Hungarian assignment solution**.
> 
> To ensure network and transactional integrity:
> 
> First, our client-side wizard executes **idempotent requests** guarded by an Express gateway middleware and a PostgreSQL **UUID deduplication table**. 
> 
> Second, job assignments enforce **strict database concurrency controls** via atomic transactions and unique index constraints, preventing race conditions such as double-booking.
> 
> Third, our **cryptographic handoff protocol** generates a secure, **32-byte base64url token with a 5-minute Time-To-Live**, allowing artisans to complete complex Ghana Card verification on our React admin web portal before the database elevates their role.
> 
> Finally, we protect transaction revenue using an **in-app bargaining protocol with masked contact coordinates** and a **double-entry escrow ledger** supporting **additive, on-site extra charges** and a **24-hour auto-release cron scheduler**.
> 
> Verified by **28 automated integration and unit tests**, CraftMatch demonstrates how advanced software engineering can formalize and scale informal marketplaces. We are ready for your questions."

---

## Part 3: Cheat Sheet for Panel Q&A

Be prepared to answer these technical questions instantly using your codebase facts:

1.  **"How do you handle concurrency if two clients try to book the same artisan at the exact same time?"**
    *   *Answer:* "We enforce concurrency control at the database level. The database executes an atomic transaction during quote acceptance. The table has a unique index constraint `one_active_worker_job_per_worker` on the worker’s ID for jobs in active statuses. The first transaction commits and locks the worker's state to busy, causing the second concurrent transaction to instantly fail and rollback."
2.  **"Why did you use a greedy matching heuristic instead of the Hungarian Algorithm in production?"**
    *   *Answer:* "The Hungarian algorithm requires global batch information and has a cubic time complexity ($O(N^3)$), which introduces significant processing latency in real-time, on-demand dispatching. Our greedy online heuristic evaluates candidates sequentially in $O(N)$ time. Our discrete-event simulation proved that the greedy heuristic is within a 1.91% optimality gap of the Hungarian batch solution while maintaining a sub-50ms execution speed."
3.  **"How does your app work if there is no internet in parts of Kumasi?"**
    *   *Answer:* "We designed the client app with an offline-first cache and queue architecture. Basic read states (profiles, catalogs, active jobs) are cached locally using a Hive NoSQL database. For writes, if a user posts a job offline, the request is stored in a persistent `JobPostQueue` along with an idempotency key. The app monitors network connectivity and automatically flushes the queue to replay the request when signal returns, preventing duplicates."
