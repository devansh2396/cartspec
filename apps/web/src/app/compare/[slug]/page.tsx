import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, Minus } from 'lucide-react';
import { COMPARISONS } from '@/lib/comparisons';
import { SITE_URL } from '@/lib/site';

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = COMPARISONS.find((c) => c.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `${SITE_URL}/compare/${item.slug}` },
  };
}

export default async function CompareDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = COMPARISONS.find((c) => c.slug === slug);
  if (!item) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Compare', item: `${SITE_URL}/compare` },
          { '@type': 'ListItem', position: 3, name: `CartSpec vs. ${item.competitorName}`, item: `${SITE_URL}/compare/${item.slug}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: item.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-emerald-400">
        <Link href="/compare" className="hover:underline">
          Compare
        </Link>
        <span className="text-zinc-600">/</span>
        <span>CartSpec vs. {item.competitorName}</span>
        <span className="text-zinc-600">&bull;</span>
        <span className="text-zinc-500">Pricing verified {item.verifiedDate}</span>
      </div>

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{item.title}</h1>
      <p className="mt-3 text-base leading-relaxed text-zinc-400">{item.summary}</p>

      {/* Pricing Summary */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-5">
          <div className="font-mono text-xs font-bold uppercase text-emerald-300">CartSpec Pricing</div>
          <p className="mt-2 text-xs leading-relaxed text-zinc-200">{item.cartspecPricing}</p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-surface p-5">
          <div className="font-mono text-xs font-bold uppercase text-zinc-400">
            {item.competitorName} Verified Pricing
          </div>
          <p className="mt-2 text-xs leading-relaxed text-zinc-300">{item.competitorPricingVerified}</p>
        </div>
      </div>

      {/* Capability Comparison Table */}
      <div className="mt-8 overflow-x-auto rounded-2xl border border-zinc-800 bg-surface p-6">
        <h2 className="text-lg font-bold text-white">Capability Comparison</h2>
        <table className="mt-4 w-full text-left text-xs">
          <thead className="border-b border-zinc-800 text-zinc-400">
            <tr>
              <th className="py-2.5 pr-4">Capability</th>
              <th className="py-2.5 pr-4 text-emerald-300">CartSpec</th>
              <th className="py-2.5">{item.competitorName}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {item.tableRows.map((row) => (
              <tr key={row.capability}>
                <td className="py-3 pr-4 font-semibold text-white">{row.capability}</td>
                <td className="py-3 pr-4 text-emerald-100">{row.cartspec}</td>
                <td className="py-3 text-zinc-300">{row.competitor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Honest Fit Analysis */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-500/40 bg-surface p-6">
          <h2 className="text-base font-bold text-white">When CartSpec Fits Best</h2>
          <ul className="mt-4 space-y-2.5 text-xs text-zinc-300">
            {item.whenCartSpecWins.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-surface p-6">
          <h2 className="text-base font-bold text-white">When {item.competitorName} Wins</h2>
          <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
            {item.whenCompetitorWins.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* FAQs */}
      <section className="mt-8 rounded-2xl border border-zinc-800 bg-surface p-6">
        <h2 className="text-lg font-bold text-white">Frequently Asked Questions</h2>
        <div className="mt-4 space-y-4">
          {item.faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="text-sm font-semibold text-white">{faq.q}</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6">
        <div>
          <div className="text-sm font-bold text-white">Test Your Live Shopify Store Free in 5 Seconds</div>
          <p className="mt-1 text-xs text-zinc-300">
            No credit card or sales call — inspect bots, return/shipping schema parity, and export a Shopify Metafield CSV right now.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/benchmark"
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white hover:border-emerald-500/60"
          >
            52-Brand Benchmark
          </Link>
          <Link
            href="/"
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-emerald-950 hover:bg-emerald-400"
          >
            Run Free Store Audit -&gt;
          </Link>
        </div>
      </div>
    </article>
  );
}
