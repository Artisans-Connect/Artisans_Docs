# CraftMatch Diagram Generation & Visual Architecture Guide

**Document Purpose:** Master guide for working with the **Editorial `diagram-design` Suite** (standalone HTML/SVG diagrams) and the native **Eraser.io** assets (`.eraser.json`, `.eraser.md`, live canvas links).

---

## 1. Editorial `diagram-design` Suite (Publication-Grade HTML & SVG)

The platform includes a collection of 6 editorial-grade, brand-aligned diagrams stored in [`CraftMatch_Docs/assets/editorial-diagrams/`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams):

| Diagram Title | HTML Canvas (Interactive View) | Standalone SVG (Embedding) | Visual Type |
|---|---|---|---|
| **System Architecture Topology** | [`system_architecture.html`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/system_architecture.html) | [`svg/system_architecture.svg`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/svg/system_architecture.svg) | Architecture / Layered Gateway |
| **13-State Job & Escrow Lifecycle** | [`customer_booking_lifecycle.html`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/customer_booking_lifecycle.html) | [`svg/customer_booking_lifecycle.svg`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/svg/customer_booking_lifecycle.svg) | State Machine / Flowchart |
| **Ghana Card Verification Sequence** | [`artisan_verification_sequence.html`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/artisan_verification_sequence.html) | [`svg/artisan_verification_sequence.svg`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/svg/artisan_verification_sequence.svg) | Sequence / Token Handoff |
| **Protected In-App Bargaining** | [`negotiation_and_settlement.html`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/negotiation_and_settlement.html) | [`svg/negotiation_and_settlement.svg`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/svg/negotiation_and_settlement.svg) | Sequence / Anti-Circumvention |
| **Concentric Dispatch & Fairness** | [`spatial_dispatch_ladder.html`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/spatial_dispatch_ladder.html) | [`svg/spatial_dispatch_ladder.svg`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/svg/spatial_dispatch_ladder.svg) | Spatial Concentric Ladder |
| **Supabase PostgreSQL Schema** | [`database_erd.html`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/database_erd.html) | [`svg/database_erd.svg`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/editorial-diagrams/svg/database_erd.svg) | Entity Relationship (14 Tables) |

### Design Tokens & Aesthetics:
- **Brand Palette:** Terracotta (`#C15A3D`), Kente Gold (`#E6A017`), Dark Brown (`#2C2418`), Warm Off-White (`#FFF8F0`), Success Green (`#00875A`), Link Blue (`#2E5AA8`).
- **Typography:** `Instrument Serif` (Headings), `Geist` (Sans-serif nodes), `Geist Mono` (Ports, commands, table keys).
- **Format:** Zero external runtime dependencies, 100% self-contained inline SVG and CSS.

---

## 2. Generated Native Eraser.io Files

Native Eraser.io canvas JSON and Markdown files are stored in [`CraftMatch_Docs/assets/eraser/`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser):

| File Name | File Format | How to Use in Eraser.io | Path |
| --- | --- | --- | --- |
| **`system_architecture.eraser.json`** | Eraser Canvas Element JSON | Open Eraser canvas $\rightarrow$ `...` menu $\rightarrow$ Paste JSON or Import Canvas. | [`system_architecture.eraser.json`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser/system_architecture.eraser.json) |
| **`system_architecture.eraser.md`** | Eraser Markdown Document | Paste directly into an Eraser document note or sync via GitHub integration. | [`system_architecture.eraser.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser/system_architecture.eraser.md) |
| **`artisan_verification.eraser.md`** | Eraser Sequence Markdown | Paste into Eraser notes to render live sequence diagram widget. | [`artisan_verification.eraser.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser/artisan_verification.eraser.md) |
| **`customer_booking.eraser.md`** | Eraser Flowchart Markdown | Paste into Eraser notes to render live flowchart diagram widget. | [`customer_booking.eraser.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser/customer_booking.eraser.md) |

---

## 3. One-Click Live Editable Canvas Links

Click any of these links to instantly spawn a live, editable canvas document in your [Eraser.io](https://app.eraser.io) account:

1. **System Architecture Canvas:** [Open Live Editable Canvas in Eraser.io](https://app.eraser.io/new?requestId=qpgZC9yI1L17FERnjuXQ&state=ONeQQq6PnHvrW98UR7Bbo)
2. **Artisan Verification Sequence Canvas:** [Open Live Editable Canvas in Eraser.io](https://app.eraser.io/new?requestId=u0U5ngr4seDoZe8JVVGm&state=U_F_EiedQghtPLMphSZfY)
3. **Customer Booking Flowchart Canvas:** [Open Live Editable Canvas in Eraser.io](https://app.eraser.io/new?requestId=y5ZZwdnwMW2WG1tFx5FW&state=iV6bSDbIgQGYWGQXt8C8E)

---

## 4. Official Eraser Remote MCP Configuration

To query and modify Eraser canvas documents automatically via AI, ensure the server entry is present in your `.gemini/config/mcp_config.json`:

```json
{
  "mcpServers": {
    "eraser": {
      "type": "http",
      "url": "https://app.eraser.io/api/mcp"
    }
  }
}
```
