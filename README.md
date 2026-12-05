# CartSpec

**Agentic Storefront Protocol Auditor & Catalog Optimizer** for Shopify and modern e-commerce storefronts (`https://cartspec.vespori.com`).

Built by [ShipCraft Labs](https://vespori.com) (`hello@vespori.com`), CartSpec audits live stores deterministically for compatibility with AI shopping agents (ChatGPT Shopping / `OAI-SearchBot`, Perplexity / `PerplexityBot`, Google AI Mode / UCP, Shop MCP, ClaudeBot) and applies 1-click reversible Shopify Admin GraphQL metafields.

## Quickstart (`npx` CLI)

```bash
npx cartspec audit allbirds.com
npx cartspec audit tecovas.com --json
```

## Live 52-Brand DTC Benchmark & Playbooks

- Interactive 52-Brand Benchmark Study: https://cartspec.vespori.com/benchmark
- Canonical Medium Write-Up: https://medium.com/@futurewealth.ailab/we-audited-52-live-dtc-storefronts-for-ai-shopping-agent-readiness-here-is-what-broke-023d0775c5a1
- Public Storefront Auditor & 1-Click Shopify OAuth Sync: https://cartspec.vespori.com
- Engineering Guides: https://cartspec.vespori.com/guides

## GitHub Action (`CartSpec Storefront Audit`)

- **GitHub Marketplace:** https://github.com/marketplace/actions/cartspec-agentic-storefront-audit

Prevent theme changes or CDN rules from breaking AI shopping crawlers or Product JSON-LD:

```yaml
name: Storefront AI Readiness Check
on: [pull_request]
jobs:
  cartspec:
    runs-on: ubuntu-latest
    steps:
      - uses: devansh2396/cartspec@v0.1.0
        with:
          store: allbirds.com
          min_score: 70
```

## Architecture

- [`packages/auditor`](packages/auditor) — Zero-dependency deterministic Node.js CLI & SDK (`cartspec` on npm).
- [`apps/web`](apps/web) — Next.js 15 storefront workbench, 52 SSR `/audit/[slug]` brand pages, Shopify OAuth 2.0 (`expiring=1` + refresh rotation), `metafieldsSet`/`metafieldsDelete` 1-click write-back & rollback, GDPR/product webhooks, and Paddle Checkout.
- [`extensions/agentic-schema-embed`](extensions/agentic-schema-embed) — 1-toggle Shopify Theme App Embed for `MerchantReturnPolicy` and `OfferShippingDetails` JSON-LD.
