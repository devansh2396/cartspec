# CartSpec

**Agentic Storefront Protocol Auditor & Catalog Optimizer** for Shopify and modern e-commerce storefronts (`https://cartspec.vespori.com`).

Built by [ShipCraft Labs](https://vespori.com) (`hello@vespori.com`), CartSpec audits real storefronts in real time for compatibility with AI shopping agents (ChatGPT Shopping / `OAI-SearchBot`, Perplexity / `PerplexityBot`, Google Shopping / UCP, Claude / `ClaudeBot`) and generates deterministic fixes for catalog gaps.

## What CartSpec Checks

1. **AI Crawler Access (`robots.txt`)**: Verifies directive rules for `OAI-SearchBot`, `GPTBot`, `PerplexityBot`, `Google-Extended`, `ClaudeBot`, `Anthropic-AI`, and wildcard `*`.
2. **Protocol & Schema Coverage**: Extracts real JSON-LD blocks (`Product`, `Offer`, `MerchantReturnPolicy`, `OfferShippingDetails`, `Organization`) plus `/llms.txt` and `sitemap.xml` discovery endpoints.
3. **Catalog Field Completeness**: Samples up to 25 live Shopify `/products.json` SKUs and scores GTIN/barcode (`variants[].barcode`), SKU, weight/shipping dimensions, variant pricing, inventory availability, image presence, and body descriptions.
4. **Deterministic Remediation Outputs**:
   - **Shopify Bulk Metafields CSV** targeting missing GTIN/brand/specs fields.
   - **Liquid JSON-LD Schema Patch** for missing `MerchantReturnPolicy` and `OfferShippingDetails` declarations.
   - **`robots.txt` Allowance Patch** unblocking commercial shopping crawlers without exposing `/cart`, `/checkout`, or `/account`.

## Structure

- `packages/auditor` — Zero-dependency deterministic Node.js CLI & library (`@shipcraftlabs/cartspec`).
- `apps/web` — Next.js 15 web workbench, live SSR/API auditor (`/api/audit`), lead capture (`/api/lead`), IndexNow support, and fail-closed payment webhook handler (`/api/webhooks/payments`).

## Quick CLI Usage

```bash
node packages/auditor/bin/cartspec.mjs audit allbirds.com
```
