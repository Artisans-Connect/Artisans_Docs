# Beyond MVP — Future Architecture & Deferred Implementations

> This document captures features and systems identified as critical for a production CraftMatch deployment but outside the scope of the final year project. Each section explains **what** the feature is, **why** it matters, and **what exists today** that it would build on.

---

## 1. Job Classification System

### Why It Matters
The current system treats every job identically — a 30-minute tap repair and a 45-day fence construction project go through the same lifecycle. In reality, these are fundamentally different products.

### What Exists Today
- Three job modes: `ASAP`, `Scheduled`, `Flexible`
- Single linear lifecycle: searching → matching → arrived → in progress → completed
- One-shot completion: worker submits, client approves, done

### What's Needed
Three distinct job types, each with its own lifecycle:

| Job Type | Duration | Billing | Examples |
|---|---|---|---|
| **Instant** | Minutes to hours | Fixed price or hourly | Fix tap, repair socket, change lock |
| **Project** | Days to months | Milestone, daily, or total | Painting, tiling, fence building, cabinets |
| **Retainer** | Weeks to months | Recurring (weekly/monthly) | Hotel plumber, estate electrician, office cleaner |

The current system already handles **Instant Jobs** well. **Project** and **Retainer** jobs require different completion flows, billing logic, and UI.

---

## 2. Trade-Specific Workflow Extensions

### Why It Matters
A plumber and a tailor have completely different work patterns. Forcing both into the same flow creates friction for everyone.

### What Exists Today
- 9 categories with 60+ subcategories (Ghana-specific catalog)
- Categories only affect search/matching, not the actual job workflow

### What's Needed
Each trade needs configurable workflow flags:

| Trade | Instant Jobs? | Project Jobs? | Materials? | Emergency? | Default Billing |
|---|---|---|---|---|---|
| Electrician | ✅ | ✅ | Sometimes | ✅ | Per job / hourly |
| Mason | ❌ | ✅ | ✅ | ❌ | Daily / milestone |
| Painter | ❌ | ✅ | ✅ | ❌ | Per room / project |
| Tailor | ❌ | ✅ | Customer fabric | ❌ | Per item |
| Plumber | ✅ | ✅ | Sometimes | ✅ | Per fix |
| Mechanic | ✅ | ✅ | ✅ | ❌ | Per repair |
| Caterer | ❌ | ✅ | ✅ | ❌ | Per event |

A configuration layer per trade would allow the platform to dynamically adjust the booking flow, required fields, and billing options.

---

## 3. Milestone-Based Project Management

### Why It Matters
A client hiring a mason to build a fence needs to pay in phases, verify each phase before releasing payment, and track progress with photos. The current single-completion model cannot support this.

### What Exists Today
- Single completion call with optional hours, amount, and photos
- Single client approval step
- No concept of partial completion or phases

### What's Needed
- Milestone creation at job start (agreed between client and worker)
- Per-milestone submission with photo evidence
- Per-milestone client approval before payment release
- Change request system for scope adjustments during work
- Timeline tracker UI showing progress across all milestones

---

## 4. Escrow & Payment Processing

### Why It Matters
Currently, CraftMatch shows prices but doesn't process payments. Money changes hands off-platform (cash or mobile money). This means no payment guarantees, no platform revenue, and no financial protection for either party.

### What Exists Today
- Pricing engine calculating fees (base + distance + urgency) in GHS
- Worker quote system with transparent breakdowns
- Budget fields on jobs (fixed, range, negotiable)
- **No payment gateway, no transaction recording, no escrow**

### What's Needed
- **Payment gateway**: Paystack or Hubtel for Ghana (Mobile Money: MTN MoMo, Vodafone Cash, AirtelTigo Money + cards)
- **Escrow flow**: Client authorizes hold → funds held → worker completes → client approves → platform deducts commission → worker receives payout
- **Transaction ledger**: Full record of holds, releases, refunds, and fees
- **Worker payout system**: Automated mobile money disbursements
- **Regulatory**: Bank of Ghana EMI compliance

---

## 5. Contract Management

### Why It Matters
For project and retainer jobs, both parties need a written agreement on scope, timeline, payment terms, and responsibilities before work begins. Without this, disputes are unresolvable.

### What Exists Today
- Free-form job description text field
- No structured scope agreement or terms acceptance

### What's Needed
- Structured scope document (deliverables, exclusions, timeline)
- Payment schedule agreement (upfront, milestone, weekly, on completion)
- Material responsibility assignment (who buys what)
- Cancellation terms
- Digital acceptance by both parties before work begins
- Optional warranty terms

---

## 6. Anti-Disintermediation Strategies

### Why It Matters
Once a client meets an artisan, both have incentive to bypass the platform — the client avoids fees, the artisan keeps full payment. This "leakage" kills marketplace businesses.

### What Already Provides Retention
| Strategy | Status |
|---|---|
| Reputation (reviews tied to on-platform jobs) | ✅ Built |
| Discovery (matching engine finds workers you wouldn't find otherwise) | ✅ Built |
| Trust (verification badges) | ✅ Built |
| Communication (in-app chat) | ✅ Built |
| Transparency (live GPS tracking) | ✅ Built |
| Engagement (push notifications) | ✅ Built |

### What's Needed to Strengthen Retention
| Strategy | Description |
|---|---|
| **Escrow protection** | Money held safely; released on verified completion |
| **Dispute resolution** | Platform mediates when things go wrong — off-platform, you're on your own |
| **Warranty on platform work** | 30-day workmanship guarantee, only for platform bookings |
| **Payment convenience** | Installments, invoices, digital receipts — easier than cash |
| **Project management value** | Timeline, milestones, progress photos — leaving means losing this tooling |
| **Phone number masking** | Parties communicate without exchanging real numbers |
| **Loyalty incentives** | Discounts for repeat platform use, artisan tier badges |

> The core strategy: make staying on the platform **more convenient** than leaving, rather than trying to **prevent** leaving.

---

## 7. Dispute Resolution System

### Why It Matters
Without escrow and dispute resolution, the platform can't protect either party when things go wrong.

### What Exists Today
- Job termination request flow with staged cancellation fees
- **No formal dispute filing, evidence collection, arbitration, or refund processing**

### What's Needed
- Dispute filing by either party with reason categorization and photo evidence
- Admin review queue with investigation tools
- Resolution outcomes (refund, partial refund, penalty, dismissal)
- Immutable resolution audit trail

---

## 8. Insurance & Warranty Framework

### Why It Matters
"What if the electrician's wiring causes a fire next week?" A warranty tied to platform bookings is a powerful retention tool and trust builder.

### What's Needed
- Auto-generated warranty on completed jobs (configurable duration per trade)
- Warranty claim filing with evidence
- Claim review and resolution by platform admins
- Warranty status visible to both parties post-completion

---

## 9. Retainer & Recurring Engagement Model

### Why It Matters
A hotel hiring a plumber for 6 months or an office needing a cleaner three times a week — these recurring engagements need a fundamentally different model than one-off bookings.

### What Exists Today
- `scheduled` job mode supports single future dates only
- No recurring job or payment concept

### What's Needed
- Retainer agreement setup (frequency, working days, rate per period)
- Attendance/check-in tracking per visit
- Recurring payment processing (weekly/monthly)
- Pause, renewal, and termination flows

---

## 10. Advanced Billing Models

### Why It Matters
The current system only supports fixed price, price range, or negotiable. Real artisan work needs more.

| Model | Use Case | Example |
|---|---|---|
| **Hourly** | Short unpredictable jobs | Electrician debugging wiring |
| **Daily** | Construction labour | Mason: GH₵ 150/day |
| **Per item** | Tailoring, craft | Tailor: GH₵ 200/dress |
| **Per unit** | Measured work | Tiler: GH₵ 45/m² |
| **Milestone** | Phased projects | 30% deposit → 30% at roof → 40% at finish |
| **Weekly/Monthly** | Retainer | Gardener: GH₵ 400/month |
| **Cost-plus** | Materials + labour | Parts at cost + GH₵ 80/hour labour |

---

## 11. Platform Fee & Revenue Model

### Why It Matters
The platform needs revenue to be sustainable. Currently there is no mechanism to collect fees.

| Fee Type | Amount | When |
|---|---|---|
| Service commission | 10–15% of job total | On job completion |
| Booking fee | Fixed GH₵ 5–10 | On job creation |
| Premium listing | GH₵ 20–50/month | Worker subscription for visibility boost |
| Urgent dispatch fee | GH₵ 10–20 | ASAP jobs |

---

## 12. Additional Deferred Features

| Feature | Description |
|---|---|
| **Material Procurement Tracking** | Track what materials are needed per job/milestone, separate material costs from labour, require receipt photos for transparency |
| **Multi-Trade Job Orchestration** | A home renovation involves multiple trades in sequence (demolition → plumbing → electrical → tiling → painting). The platform should coordinate multiple artisans under one project with dependency management |
| **Quality Assurance & Inspections** | Third-party inspection before milestone approval for high-value projects |
| **Client Financing** | Partner with Ghanaian microfinance/fintech to offer in-app financing for large projects — impossible off-platform |

---

## 13. Phased Artisan Vertical Expansion

### Recommended Rollout Order

| Phase | Trades | Rationale | Current System Fit |
|---|---|---|---|
| **Phase 1** (Current MVP) | Electricians, Plumbers, Handymen | Short service-call jobs, fits instant booking perfectly | ✅ Works as-is |
| **Phase 2** | Painters, Carpenters, AC Technicians | Medium-duration projects, need milestone support | ⚠️ Needs milestones |
| **Phase 3** | Masons, Tilers, Roofers, Welders | Long-term construction, full project management needed | ❌ Needs major extensions |
| **Phase 4** | Tailors, Mechanics, Caterers | Unique per-trade workflows, different location models | ❌ Needs trade-specific flows |
| **Phase 5** | Beauty, Events, Arts & Craft | Seasonal, event-driven, portfolio-heavy | ❌ Needs different discovery model |

> Phase 1 is well served by the current system. Each subsequent phase requires features documented above to be progressively implemented.

---

## Priority Matrix

| Feature | Business Impact | Effort | Priority |
|---|---|---|---|
| Job classification (instant/project) | 🔴 Critical | Medium | **P0** |
| Escrow & payments | 🔴 Critical | Very High | **P0** |
| Milestone system | 🔴 Critical | High | **P1** |
| Platform fee collection | 🔴 Critical | Low | **P1** |
| Contract management | 🟡 Important | Medium | **P2** |
| Dispute resolution | 🟡 Important | Medium | **P2** |
| Anti-disintermediation features | 🟡 Important | Varies | **P2** |
| Trade-specific workflows | 🟡 Important | High | **P2** |
| Advanced billing models | 🟡 Important | Medium | **P2** |
| Warranty system | 🟢 Nice-to-have | Low | **P3** |
| Retainer model | 🟢 Nice-to-have | Medium | **P3** |
| Material tracking | 🟢 Nice-to-have | Low | **P3** |
| Multi-trade orchestration | 🟢 Nice-to-have | High | **P4** |
| Client financing | 🔵 Future | Very High | **P5** |
| Inspection system | 🔵 Future | Medium | **P5** |

---

> *This document represents the architectural vision for CraftMatch's evolution from an MVP marketplace into a full-service artisan platform. Each feature was identified through product analysis and user workflow mapping during the development of the final year project.*
