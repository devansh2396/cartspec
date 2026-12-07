# CartSpec — Stage 1 Live Scorecard & Dec 12 Validation Gate

**Updated:** `2026-12-07T04:34:30Z`  
**Stage:** `$0` Pre-Launch & Validation Sprint (`ShipCraft Labs • devansh@vespori.com`)

| Real-Outcome Metric | Dec 12 Gate Target | Current Verified | Status |
| :--- | :---: | :---: | :--- |
| Live Storefront Auditor + Paddle Checkout | `HTTP 200` + fail-closed webhook | `https://cartspec.vespori.com/` · 10-min cache + IP rate limits · `?ref=hn` + dynamic OG `/api/og` · fail-closed `/api/admin/leads` · `85` built routes | Live |
| Shopify Merchant & App Capabilities | Verified Admin GraphQL write-back | `cartspec-dev.myshopify.com` OAuth (`expiring=1`), `cartspec.*` metafields, Liquid patch & Parity check (`$19` App Store registration deferred until Stage-1 pull) | Verified |
| npm CLI, SKILL.md & GitHub Action | Distributed & live npm `latest` | `cartspec@0.1.2` (`--min-score`, web link, bundled `SKILL.md`; **`451` 7d npm downloads**) · `v0.1.2` Release · `14` GitHub topics · Marketplace `v0.1.2` | Live |
| Live External Funnel (`Blob Telemetry`) | `>= 15` audits / `>= 1` lead | **`2` external audits** (`allbirds.com` + live funnel tracking, latest `2026-12-06T14:27:53Z`) · `0` external leads · `0` payments | Tracking |
| Outbound Verified Builder/Agency Queue | `30` contacted across Waves 1–4 | **`16/30` sent** (`5/5` Wave-1 + `5/5` Wave-2 + `6/10` Wave-4 via `devansh@vespori.com`) · `4` Wave-4 + `10` Wave-3 Shopify Plus/Agency buyers queued (`1` Agensi partner lead replied + `1` Medium engineering response shipped) | Active |
| Directories, Awesome-Lists & Social | Multi-channel pull live | PH `2026-12-08 13:35 IST` · `Show HN` `2026-12-09 20:30 IST` · SaaSHub · AlternativeTo · DevHunt · `2` Medium guides · `3` YouTube videos · **`4` awesome PRs** | Live |
| Capital Spent (`$150` Studio Survival Cap) | `$0` until revenue | **`$0.00` spent on CartSpec** (`$121.01` remaining of `$150` studio cap) | Compliant |

---

## Explicit Dec 12 Validation Gate Rules (`2026-12-12`)
- **PASS (Scale to Stage 2):** `>= 1` paying customer (`$29+` Founding Pro or `$79+` Agency Scale) **OR** `>= 15` external storefront audits **+** `>= 3` qualified Shopify merchant/agency conversations.
- **PIVOT (Single Wedge Iteration):** `>= 5` external audits **OR** `>= 2` qualified replies requesting a sharper adjacent pain point (e.g., agency bulk client monitoring or theme CI guardrails).
- **KILL (Stop & Redeploy Studio Effort):** `< 5` external audits **AND** `0` qualified replies **AND** `$0` MRR after the Dec 8 Product Hunt launch and all `20` targeted Wave 1–3 outreach sends.
