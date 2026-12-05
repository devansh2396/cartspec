import Link from 'next/link';
import { COMPARISONS } from '@/lib/comparisons';
import { SITE_URL } from '@/lib/site';

export const metadata = {
  title: 'Compare CartSpec vs. Schema App, DataFeedWatch & Screaming Frog',
  description:
    'Honest, verified 2026 comparisons of CartSpec against Schema App, DataFeedWatch, and Screaming Frog SEO Spider for Shopify structured data, Merchant Center parity, and AI shopping readiness.',
  alternates: { canonical: `${SITE_URL}/compare` },
};

export default function CompareIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Verified Tool Comparisons &bull; Dec 2026
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          How CartSpec Compares — Including When Competitors Win
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Side-by-side tradeoffs against Schema App, DataFeedWatch, and Screaming Frog SEO Spider with verified public pricing and zero fabricated claims.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {COMPARISONS.map((item) => (
          <Link
            key={item.slug}
            href={`/compare/${item.slug}`}
            className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-surface p-6 transition hover:border-emerald-500/50"
          >
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                CartSpec vs. {item.competitorName}
              </div>
              <h2 className="mt-3 text-base font-bold text-white">{item.headline}</h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.summary}</p>
            </div>
            <span className="mt-6 font-mono text-xs font-semibold text-emerald-300">
              Read full breakdown -&gt;
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
