# Adversarial IC Red-Team Critique — V-003: CartSpec

**Date:** `2026-12-05`  
**Reviewer Lens:** Skeptical YC Partner · Shopify DTC CFO · Growth Operator (`ic-red-team` skill)

---

## 1. Three Adversarial Personas
1. **Skeptical YC Partner:**
   - *Attack:* "Couldn't this just be a one-time audit tool with 20% monthly churn? Once a store fixes its `JSON-LD` snippet and uploads a CSV, why keep paying `$29–$79/mo`?"
   - *Mitigation:* A static one-time audit *would* churn. Stage 2 pairs initial remediation with **continuous Shopify webhook sync** (auto-enriching every newly launched product & seasonal collection), **weekly live AI shopping visibility regression monitoring**, and **automated `UCP` / `ACP` spec updates** as OpenAI, Google, and Shopify mutate protocol fields every quarter.
2. **Target DTC Merchant / CFO:**
   - *Attack:* "Shopify just launched native Agentic Storefronts, and apps like Index AI (`$9.99–$49.99/mo`) and AEO: AI Catalog Optimizer (`$29/mo`) already exist on the App Store. Why should I pay a new standalone domain vendor?"
   - *Mitigation:* Shopify handles transport (`Agentic Storefronts`), not missing structured SKU attributes (`dimensions`, `materials`, `GTIN`, return/shipping policy JSON-LD). Existing early App Store entrants launched mid-2026 with thin AI-rewritten text descriptions rather than **deterministic protocol-level auditing** (`UCP /.well-known/ucp`, `OAI-SearchBot` `robots.txt` rules, Schema.org `MerchantReturnPolicy` / `OfferShippingDetails`, and per-SKU bulk CSV metafield generation). Even better: every visitor gets **verifiable, non-fake telemetry on their own store in 5 seconds free** before paying `$1`.
3. **Growth / Distribution Operator:**
   - *Attack:* "Outside the Shopify App Store, cold merchants ignore unknown emails, and `Shopify Partner` app review takes weeks."
   - *Mitigation:* Launch the **standalone real-data Live Storefront Auditor (`cartspec.vespori.com`) in 48 hours** to test genuine merchant pull *before* investing weeks in OAuth/App Store review. Seed shareable `?store=` teardown reports for real `$1M–$20M` Shopify brands where gaps are objectively verifiable.

---

## 2. Pre-Flight Invariant Audit (`INV-01` – `INV-13`)
- **`INV-03` (Pain Today):** Merchants already get Shopify Admin prompts (`Sales Channels > Agentic`) and read BFCM AI-shopping conversion reports this quarter.
- **`INV-04 v2` (Free Native Overlap):** Shopify gives `Shop MCP` connectivity free, NOT automated catalog metafield extraction, schema return/shipping policy validation, or bot-firewall auditing.
- **`INV-08` (Real Product Edge & Engine Feasibility):** Ships a working deterministic multi-layer parser + SSRF-safe live crawler + real Shopify Metafield CSV & Liquid JSON-LD patch generator in Commit #1 (`zero mock scores`).
- **`INV-10 v2` & `INV-13` (Zero Spend & Brand Isolation):** Lives exclusively on `cartspec.vespori.com` (`$0.00`), completely isolated from `democi` and personal accounts.

---

## 3. Six-Month Pre-Mortem (How CartSpec Fails at `< $2k MRR`)
- Failure mode #1: Building only a pretty diagnostic score without delivering an instant fix -> fixed by shipping **real downloadable Shopify Metafield CSVs + Liquid snippets** in Week 1 and live Admin GraphQL 1-click write in Stage 2.
- Failure mode #2: Relying purely on cold outbound instead of **Shopify App Store organic search** + **public `?store=` grader virality**.

---

## 4. Benchmark Stress Test & Stage-1 Kill Criteria (`7-Day Validation Gate: 2026-12-12`)
- **Assumptions vs. Benchmarks:**
  - Free-to-paid PLG target: `2%–5%`
  - SMB monthly churn budget: `4%–6%` (mitigated via continuous new-SKU sync)
  - Acquisition CAC target: `< 2 months` payback via free auditor -> App Store & direct `cartspec.vespori.com` founding tier
- **Hard Pass Criteria (by `2026-12-12`):** `>= 25` external real-store audits run + `>= 5` qualified merchant Founding requests or Shopify connect intents (or first `$29–$79/mo` pre-order/trial).
- **Kill Criterion:** `< 10` external audits and `0` merchant Founding requests after auditing/sharing 30 real DTC brands -> pause immediately at `$0.00` spent.
