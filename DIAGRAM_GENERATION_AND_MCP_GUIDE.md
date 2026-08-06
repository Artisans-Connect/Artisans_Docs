# Eraser.io Native Files & Diagram Integration Guide

**Document Purpose:** Master guide for working with generated native **Eraser.io** files (`.eraser.json`, `.eraser.md`), live editable canvas links, and connecting the official Eraser Model Context Protocol (MCP) server.

---

## 1. Generated Native Eraser.io Files

The following native Eraser.io canvas JSON and Markdown files have been generated and stored in [`CraftMatch_Docs/assets/eraser/`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser):

| File Name | File Format | How to Use in Eraser.io | Path |
| --- | --- | --- | --- |
| **`system_architecture.eraser.json`** | Eraser Canvas Element JSON | Open Eraser canvas $\rightarrow$ `...` menu $\rightarrow$ Paste JSON or Import Canvas. | [`system_architecture.eraser.json`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser/system_architecture.eraser.json) |
| **`system_architecture.eraser.md`** | Eraser Markdown Document | Paste directly into an Eraser document note or sync via GitHub integration. | [`system_architecture.eraser.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser/system_architecture.eraser.md) |
| **`artisan_verification.eraser.md`** | Eraser Sequence Markdown | Paste into Eraser notes to render live sequence diagram widget. | [`artisan_verification.eraser.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser/artisan_verification.eraser.md) |
| **`customer_booking.eraser.md`** | Eraser Flowchart Markdown | Paste into Eraser notes to render live flowchart diagram widget. | [`customer_booking.eraser.md`](file:///C:/Users/user/Downloads/FinalYearProject/CraftMatch_Docs/assets/eraser/customer_booking.eraser.md) |

---

## 2. One-Click Live Editable Canvas Links

Click any of these links to instantly spawn a live, editable canvas document in your [Eraser.io](https://app.eraser.io) account:

1. **System Architecture Canvas:** [Open Live Editable Canvas in Eraser.io](https://app.eraser.io/new?requestId=qpgZC9yI1L17FERnjuXQ&state=ONeQQq6PnHvrW98UR7Bbo)
2. **Artisan Verification Sequence Canvas:** [Open Live Editable Canvas in Eraser.io](https://app.eraser.io/new?requestId=u0U5ngr4seDoZe8JVVGm&state=U_F_EiedQghtPLMphSZfY)
3. **Customer Booking Flowchart Canvas:** [Open Live Editable Canvas in Eraser.io](https://app.eraser.io/new?requestId=y5ZZwdnwMW2WG1tFx5FW&state=iV6bSDbIgQGYWGQXt8C8E)

---

## 3. Official Eraser Remote MCP Configuration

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

---

## 4. Re-generating Eraser Files

Run the automated script anytime to regenerate all native `.eraser.json` and `.eraser.md` files:

```bash
node CraftMatch_Docs/scripts/generate-eraser-files.cjs
```
