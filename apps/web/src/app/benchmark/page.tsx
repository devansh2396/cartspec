import Link from 'next/link';
import benchmarkData from '@/data/benchmark_2026_12.json';
import { BenchmarkTable } from '@/components/BenchmarkTable';
import { SITE_URL } from '@/lib/site';

export const metadata = {
  title: '2026–2027 Shopify & DTC Agentic Commerce Benchmark Study',
  description:
    'Empirical live protocol study of top DTC storefronts: ChatGPT Shopping crawler access, Schema.org MerchantReturnPolicy & shipping coverage, and Shopify SKU GTIN readiness.',
  alternates: { canonical: `${SITE_URL}/benchmark` },
};

export default function BenchmarkPage() {
  const { summary, categories, brands, generatedAt, methodology } = benchmarkData;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'CartSpec DTC Agentic Storefront Readiness Benchmark (December 2026)',
    description: methodology,
    url: `${SITE_URL}/benchmark`,
    creator: { '@type': 'Organization', name: 'CartSpec' },
    dateModified: generatedAt,
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Empirical Benchmark &bull; {summary.totalBrands} Live Storefronts Audited
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          How Ready Are Top Shopify &amp; DTC Brands for AI Shopping Agents?
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          We ran deterministic live protocol inspections across <strong className="text-white">{summary.totalBrands}</strong> real consumer storefronts ({summary.shopifyCount} on Shopify) checking{' '}
          <code className="text-zinc-200">robots.txt</code> crawler allowances, Schema.org <code className="text-zinc-200">MerchantReturnPolicy</code> &amp; <code className="text-zinc-200">OfferShippingDetails</code>, discovery endpoints, and sampled Shopify SKUs. Every score below is reproducible live.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-zinc-800 bg-surface p-5">
          <div className="text-xs text-zinc-400">Average Readiness Score</div>
          <div className="mt-1 text-3xl font-extrabold text-white">{summary.avgScore} / 100</div>
          <div className="mt-1 text-[11px] text-zinc-500">Across {summary.totalBrands} live DTC brands</div>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-surface p-5">
          <div className="text-xs text-zinc-400">Missing Return Policy JSON-LD</div>
          <div className="mt-1 text-3xl font-extrabold text-amber-300">{summary.missingReturnPolicyPct}%</div>
          <div className="mt-1 text-[11px] text-zinc-500">Lack Schema.org MerchantReturnPolicy</div>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-surface p-5">
          <div className="text-xs text-zinc-400">Missing Shipping SLA JSON-LD</div>
          <div className="mt-1 text-3xl font-extrabold text-amber-300">{summary.missingShippingDetailsPct}%</div>
          <div className="mt-1 text-[11px] text-zinc-500">Lack OfferShippingDetails metadata</div>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-surface p-5">
          <div className="text-xs text-zinc-400">Missing Sampled Variant GTIN</div>
          <div className="mt-1 text-3xl font-extrabold text-red-300">{summary.missingBarcodePct}%</div>
          <div className="mt-1 text-[11px] text-zinc-500">Of sampled Shopify storefront catalogs</div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((cat) => (
          <div key={cat.category} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-xs">
            <div className="font-semibold text-white">{cat.category}</div>
            <div className="mt-1 font-mono text-emerald-300">Avg {cat.avgScore}/100</div>
            <div className="mt-1 text-[11px] text-zinc-500">
              {cat.brandsCount} brands &middot; {cat.missingReturnPolicyPct}% lack return schema
            </div>
          </div>
        ))}
      </div>

      <BenchmarkTable brands={brands} />

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6">
        <div>
          <h2 className="text-base font-bold text-white">Want to See How Your Store Compares?</h2>
          <p className="mt-1 text-xs text-zinc-300">
            Run a live audit in 5 seconds or connect Shopify OAuth to fix missing metafields safely in 1 click.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-emerald-950 hover:bg-emerald-400"
        >
          Audit Your Store Free -&gt;
        </Link>
      </div>
    </div>
  );
}
