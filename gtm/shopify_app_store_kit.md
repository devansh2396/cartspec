# CartSpec — Shopify App Store Submission Kit

Ready for upload in **Shopify Partners** (`Org ID: 5376751` -> **CartSpec**, `App ID: 456281980929`, `Client ID: 55d0e9b7a19f9c0e09499ea34073d921`) once you submit the public App Store listing review.

---

## 1. Important Shopify Billing Policy Note *(Read Before Submitting)*
Shopify App Store review rejects public apps that advertise or redirect merchants to an **external off-platform billing checkout** (like Stripe or Paddle) inside the Shopify App Store listing or embedded Admin flow.
- **Recommended Phase-1 Listing Pricing:** Submit the initial Shopify App Store listing as **100% Free** (`Free to install` — instant storefront schema diagnostics, AI crawler audit, isolated `cartspec.*` metafield preview/writeback, and 1-click rollback via `agentic_policy_schema` Theme App Embed).
- Keep Paddle checkout strictly for **standalone web / CLI / CI agency & Pro self-serve users** on `https://cartspec.vespori.com`, then add native Shopify Billing API (`appSubscriptionCreate`) inside Shopify Admin once organic App Store installs prove pull.

---

## 2. Listing Copy (Checked Against Shopify Character Caps)

- **App Name (`16/30` chars):** `CartSpec AI Sync`
- **Subtitle (`53/62` chars):** `Audit AI shopping readiness & sync Shopify metafields`
- **Primary Category:** `SEO` (Secondary: `Store design` / `Catalog management`)
- **Key Benefits (`<= 80` chars each):**
  1. `Fix missing MerchantReturnPolicy, OfferShippingDetails & Offer parity.` *(70 chars)*
  2. `Enrich products safely in isolated cartspec.* metafields, zero lock-in.` *(71 chars)*
  3. `1-click rollback via metafieldsDelete plus Theme App Embed support.` *(67 chars)*

### Full App Store Description (Copy-Paste)
Make your Shopify catalog machine-readable for Google Merchant Center, ChatGPT Shopping, and Perplexity in minutes—without modifying core theme templates.

Most stores publish return windows, shipping SLAs, and material details inside unstructured HTML, while omitting structured JSON-LD and variant identifiers required by shopping crawlers.

**What CartSpec AI Sync Does**
- **5-Second AI Storefront Audit:** Inspects `robots.txt` rules for 7 AI shopping crawlers, parses JSON-LD (`Product`, `Offer`, `MerchantReturnPolicy`, `OfferShippingDetails`), checks sold-out/price parity against `/products.json`, and scores catalog GTIN coverage.
- **Isolated `cartspec.*` Metafield Writeback:** Connects via Shopify Admin GraphQL (`expiring=1` OAuth) and writes structured product metadata only into the dedicated `cartspec` namespace via `metafieldsSet`.
- **1-Click Complete Rollback:** Cleanly removes all `cartspec.*` metafields at any time via `metafieldsDelete` without leaving orphan theme code behind.
- **Theme App Extension (`agentic-schema-embed`):** Lightweight Shopify App Embed block for policy schema without editing `theme.liquid`.
- **Zero Customer PII Stored:** Audited strictly on public catalog metadata (`customers/data_request`, `customers/redact`, and `shop/redact` GDPR webhooks live and HMAC-verified).

---

## 3. Staged Media Assets & URLs

All assets live in `ventures/cartspec/gtm/shopify_assets/`:
1. **`01-live-storefront-audit-1600x900.png`** (`1600×900`): Live storefront readiness score (`76/100`), category breakdown, and prioritized Schema.org fixes.
2. **`02-benchmark-leaderboard-1600x900.png`** (`1600×900`): Empirical 52-brand DTC benchmark dataset highlighting common JSON-LD & GTIN gaps.
3. **`03-shopify-oauth-metafields-1600x900.png`** (`1600×900`): Scoped Shopify Admin GraphQL OAuth panel with isolated `cartspec.*` metafield enrichment and 1-click rollback.
4. **`04-cartspec-icon-1200x1200.png`** (`1200×1200`): App Store Icon (`PNG`, dark slate `#0A0F0D` + emerald `#10B981` matching CartSpec brand).

- **Screencast / Demo Video URL:** `https://www.youtube.com/watch?v=2KWYHt1HDRM`
- **Privacy Policy URL:** `https://cartspec.vespori.com/privacy`
- **Support Email:** `devansh@vespori.com`

---

## 4. Technical Configuration & App Reviewer Test Guide

- **App URL:** `https://cartspec.vespori.com`
- **Allowed Redirection URL(s):** `https://cartspec.vespori.com/api/shopify/callback`
- **Install Route:** `https://cartspec.vespori.com/api/shopify/install?shop=<shop>.myshopify.com`
- **Mandatory Compliance Webhooks (HMAC-SHA256 Verified):**
  - `customers/data_request` -> `https://cartspec.vespori.com/api/shopify/webhooks`
  - `customers/redact` -> `https://cartspec.vespori.com/api/shopify/webhooks`
  - `shop/redact` -> `https://cartspec.vespori.com/api/shopify/webhooks`
  - `app/uninstalled` -> `https://cartspec.vespori.com/api/shopify/webhooks`
- **Theme Extension:** `ventures/cartspec/extensions/agentic-schema-embed/` (`shopify.extension.toml` + `blocks/agentic_policy_schema.liquid`)
- **Verified Dev Test Store:** `cartspec-dev.myshopify.com` (`Store ID: 105035235693`)

**Reviewer Instructions (Copy-Paste):**
1. Install CartSpec on your development store (or test via `https://cartspec.vespori.com/api/shopify/install?shop=YOUR-STORE.myshopify.com`).
2. Approve the requested scoped catalog permissions (no customer PII or order data is accessed or stored).
3. After OAuth callback redirect, click **Load Live Admin Catalog** to preview product metafield gaps, trigger enrichment on a test SKU (`cartspec.*` namespace), verify in Shopify Admin, and test **Rollback** (`metafieldsDelete`) to confirm clean removal.
4. *(Optional)* Toggle **CartSpec Agentic Policy Schema** inside Theme Editor -> App Embeds.
