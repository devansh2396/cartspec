# CartSpec — Product Hunt Launch Kit (`2026-12-08 12:01 AM PT` / `13:31 IST`)

**Scheduled Listing:** https://www.producthunt.com/products/cartspec?launch=cartspec  
**Maker Account:** `@futurewealth1` (`Devansh • ShipCraft Labs` / `futurewealth.ailab@gmail.com`)

---

## 1. Maker First Comment (Post Right at `12:01 AM PT` on `2026-12-08`)

Hey Product Hunt — Devansh from ShipCraft Labs here 👋

We built **CartSpec** (`https://cartspec.vespori.com`) after auditing **52 live DTC storefronts** (`45` on Shopify) and realizing why even `$100M+` stores get filtered out by Google Merchant Center, ChatGPT Shopping, and Perplexity:

- **83%** omit `MerchantReturnPolicy` in Product JSON-LD (even when offering 30-day free returns in the footer)
- **88%** omit `OfferShippingDetails` handling & transit SLAs
- **87%** of sampled Shopify catalogs omit variant GTIN barcodes
- Plus stale theme templates still output `schema.org/InStock` when every `/products.json` variant is sold out

What you can run right now with **$0 / no signup**:
1. **5-Second Live Auditor:** Paste any storefront URL at `https://cartspec.vespori.com` to inspect 7 AI crawlers (`robots.txt`), rendered `Offer` availability/price parity vs `/products.json`, and download a ready-to-import Shopify Metafield CSV + Liquid JSON-LD snippet.
2. **MIT CLI, AI Agent Skill & GitHub Action (`v0.1.2`):** Run `npx cartspec audit allbirds.com --min-score 80` in CI to fail builds on broken schema, drop `skills/cartspec-shopify-audit/SKILL.md` into Claude Code / Cursor / Codex, or gate theme PRs via `devansh2396/cartspec@v0.1.2`.
3. **1-Click Shopify OAuth Enrichment + Rollback:** Connects via Shopify Admin GraphQL `2025-10` (`expiring=1` tokens), extracts strictly verifiable product attributes into isolated `cartspec.*` metafields, and supports 1-click full rollback (`metafieldsDelete`).

Live 52-brand leaderboard: `https://cartspec.vespori.com/benchmark`
2-minute full walkthrough: `https://www.youtube.com/watch?v=2KWYHt1HDRM`

Would love any blunt feedback from Shopify founders, technical SEOs, and agencies — and happy to audit your live store right here in the comments!

---

## 2. X (`@shipcraftlabs`) Launch-Day Post (`12:01 AM PT` -> Pre-Linted `0` URLs in Body)

**Main Post (`278/280` weighted chars):**
```text
We audited 52 DTC stores (45 on Shopify) for ChatGPT Shopping, Perplexity & Merchant Center readiness.

83% omitted MerchantReturnPolicy JSON-LD.
88% missed OfferShippingDetails.
87% skipped variant GTINs.

We launched CartSpec on Product Hunt today: audit any store in 5s free.
```

**Reply #1 (`@shipcraftlabs`):**
```text
Live on Product Hunt (plus our open 52-brand leaderboard & zero-signup auditor): https://www.producthunt.com/products/cartspec?launch=cartspec
Try directly: https://cartspec.vespori.com
```

---

## 3. LinkedIn (`ShipCraft Labs`, `actorCompanyId=145544195`) Launch-Day Post (`0` URLs in Body)

**Main Post:**
```text
Today we launched CartSpec on Product Hunt after auditing 52 live DTC storefronts (45 on Shopify).

Most brands spend weeks tuning homepage hero copy while machine-readable catalog signals quietly fail:
• 83% omit MerchantReturnPolicy JSON-LD
• 88% omit OfferShippingDetails handling and transit windows
• 87% of sampled Shopify catalogs miss variant GTIN barcodes
• Stale Liquid templates still mark sold-out SKUs as InStock, triggering Merchant Center mismatches

CartSpec checks any public storefront in 5 seconds (zero signup), exports a Shopify Metafield CSV + Liquid patch, runs in CI via our MIT CLI / GitHub Marketplace Action, and connects directly to Shopify Admin GraphQL with isolated cartspec.* metafields and 1-click rollback.

Audit any brand or share your store below for a live breakdown — links in the first comment.
```

**First Comment (`ShipCraft Labs`, `145544195`):**
```text
Product Hunt launch -> https://www.producthunt.com/products/cartspec?launch=cartspec
Free 5-second storefront auditor & 52-brand benchmark -> https://cartspec.vespori.com
```
