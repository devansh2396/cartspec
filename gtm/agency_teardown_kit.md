# CartSpec — External Buyer & Shopify Agency Teardown Kit

**Channel Rules (`INV-01` & `INV-02`):**
- Never send cold commercial emails from consumer webmail (`@gmail.com`) or generic role prefixes (`info@`, `hello@`, `support@`, `sales@`, `contact@`, `security@`).
- Send exclusively via verified `vespori.com` Migadu DKIM/SPF/DMARC (`hello@vespori.com` or `devansh@vespori.com` once added to `~/.config/incubator-studio/smtp.env` via `studio/scripts/send_branded_smtp.mjs`).
- Target only verified named Shopify/CRO agency founders, e-commerce heads, or Storefront engineering leads with real reproducible `?store=` teardown links.

---

## 1. Real Verified Empirical Proof Hooks (`benchmark_2026_12.json`)
Every number below comes directly from our reproducible live crawl of **52 DTC brands (`45` Shopify)**:
- **`64 / 100`** average score across top consumer stores
- **`83%`** lack `Schema.org MerchantReturnPolicy` JSON-LD
- **`88%`** lack `OfferShippingDetails` JSON-LD
- **`87%`** of sampled Shopify catalogs lack variant GTIN barcodes
- **Category spread:** e.g. **`Tecovas` (`86/100`)** and **`Faherty` (`85/100`)** expose clean return & shipping schema, whereas **`Gymshark` (`55/100`)**, **`Brooklinen` (`53/100`)**, **`Allbirds` (`76/100`, 25/25 sampled products missing barcodes)**, and **`Hismile` (`44/100`)** leave structured agent signals incomplete.

---

## 2. Human-First Cold Outreach Template — Shopify Plus & CRO Agencies (4–5 Sentences)
**Subject:** `Quick AI shopping audit benchmark for <AgencyName> clients`

> Hi `<FirstName>`, loved your recent Shopify rebuild work for `<ClientOrPortfolio>`.
>
> We just ran a live protocol study across 52 top Shopify & DTC brands for ChatGPT Shopping / Perplexity / UCP readiness and found 83% lack `MerchantReturnPolicy` JSON-LD and 87% omit variant GTINs, even on `$100M+` stores. I put your public client example `<Domain>` through our 5-second scanner (`https://cartspec.vespori.com/?store=<Domain>`) so you can inspect the exact missing fields and Shopify Metafield CSV free.
>
> Thought it might be a useful sales wedge for your next audit call. If AI shopping readiness isn't a focus for your clients right now, just say skip and I won't follow up.
>
> Devansh (`CartSpec`, `hello@vespori.com`)

---

## 3. Human-First Cold Outreach Template — Direct DTC Store E-Commerce Lead
**Subject:** `Spotted a quick structured-data gap on <Brand>`

> Hi `<FirstName>`, big fan of what your team built on `<Brand>` (`<SpecificStrengthObserved>`, e.g. clean `robots.txt` access and well-categorized collections).
>
> While benchmarking 52 Shopify and DTC stores this week, I ran `<Domain>` (`https://cartspec.vespori.com/?store=<Domain>`) and noticed your storefront returns `<SpecificGap>` (e.g. no `MerchantReturnPolicy` JSON-LD or missing variant barcodes across sampled SKUs), which can cause ChatGPT Shopping and Perplexity filters to skip otherwise eligible SKUs. You can copy the ready-to-paste Liquid schema snippet and sample Shopify Metafield CSV right from that link with zero signup.
>
> No pitch — just wanted to share something actionable, and if this isn't on your Q1 roadmap just say skip.
>
> Devansh (`hello@vespori.com`)
