We audited **52 live consumer DTC storefronts** (`45` on Shopify) to measure how well modern brands expose machine-readable protocol signals to autonomous AI shopping agents like **ChatGPT Shopping (`OAI-SearchBot`)**, **Perplexity (`PerplexityBot`)**, **Shop MCP**, and **Google AI Mode (UCP)**.

Human shoppers browse hero banners and click footer "Returns & Exchanges" links. AI shopping agents cannot — when a buyer asks for *"100% merino sneakers under $140 with 30-day free returns delivering this week"*, retrieval pipelines evaluate structured HTML JSON-LD, `robots.txt` directives, discovery endpoints, and SKU catalog identifiers.

### The Empirical Findings (52 Live Stores, Dec 2026)

Every metric below was collected via deterministic HTTP/HTML/JSON-LD inspection (`zero mocked data`) and is reproducible live at [cartspec.vespori.com/benchmark](https://cartspec.vespori.com/benchmark):

- **Average Readiness Score:** `64 / 100`
- **Missing `MerchantReturnPolicy` JSON-LD:** `83%` of stores
- **Missing `OfferShippingDetails` JSON-LD:** `88%` of stores
- **Missing Variant GTIN/UPC Barcodes (Shopify `/products.json`):** `87%` of sampled catalogs
- **Missing `/llms.txt`:** `25%`
- **Blocking >=1 AI Shopping Crawler in `robots.txt`:** `2%`

Top performers like **Tecovas (`86/100`, Grade A)** ([live breakdown](https://cartspec.vespori.com/audit/tecovas.com)) and **Faherty (`85/100`, Grade A)** embed complete `MerchantReturnPolicy` and `OfferShippingDetails` blocks right inside product HTML, whereas several `$100M+` DTC brands score `44–55/100` purely on missing policy JSON-LD and SKU identifiers.

---

### Two Engineering Gotchas We Hit Building Shopify OAuth & Admin Sync

If you are building Shopify integrations in late 2026, two non-obvious implementation details came straight out of our live end-to-end test on a Shopify dev store:

#### 1. Shopify Now Rejects Legacy Non-Expiring Offline Access Tokens (`HTTP 403`)
Calling Shopify Admin GraphQL (`2025-10`) with a standard offline authorization-code exchange token now fails immediately with:

> `[API] Non-expiring access tokens are no longer accepted for the Admin API. Start using expiring offline tokens`

The clean fix is passing `expiring=1` (`application/x-www-form-urlencoded`) during `/admin/oauth/access_token` code exchange so Shopify returns a `3600s` `access_token` alongside a rotating `refresh_token`, and refreshing proactively inside an encrypted `HttpOnly` cookie session before `expires_in` lapses.

#### 2. Never Overwrite Merchant Copy With Hallucinated LLM Fields
Merchants rightfully distrust AI apps that invent warranties, materials, or fabric blends. Instead of rewriting storefront descriptions blindly, CartSpec:
1. Extracts **only verifiable tokens** already present in the SKU's title, description, tags, and variants (`cartspec.agent_summary`, `cartspec.detected_materials`, `cartspec.use_cases`, `cartspec.readiness_flags`).
2. Shows a **Before -> Proposed Diff Preview** per product.
3. Writes strictly inside the isolated `cartspec` namespace using `metafieldsSet` — and supports 1-click `metafieldsDelete` rollback anytime.

---

### Try the Open-Source CLI (`cartspec`) or Live Workbench

Run any store locally with zero signup:

```bash
npx cartspec audit allbirds.com
npx cartspec audit tecovas.com --json
```

Or add it to your theme/storefront CI pipeline via GitHub Actions:

```yaml
- uses: devansh2396/cartspec@v0.1.0
  with:
    store: yourbrand.com
    min_score: 70
```

Interactive 52-brand leaderboard, `/audit/<domain>` reports, and 1-click Shopify sync are live at **[cartspec.vespori.com](https://cartspec.vespori.com)**.
