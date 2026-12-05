import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GUIDES } from '@/lib/guides';
import { SITE_URL } from '@/lib/site';

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `${SITE_URL}/guides/${guide.slug}` },
  };
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.summary,
        datePublished: guide.updatedAt,
        dateModified: guide.updatedAt,
        author: { '@type': 'Organization', name: 'CartSpec' },
        mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex items-center gap-3 font-mono text-xs text-emerald-400">
        <Link href="/guides" className="hover:underline">
          Guides
        </Link>
        <span className="text-zinc-600">/</span>
        <span>{guide.category}</span>
        <span className="text-zinc-600">&bull;</span>
        <span className="text-zinc-500">{guide.readTime}</span>
      </div>

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{guide.title}</h1>
      <p className="mt-3 text-base leading-relaxed text-zinc-400">{guide.summary}</p>

      <div className="mt-10 space-y-10">
        {guide.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-xl font-bold text-white">{section.heading}</h2>
            {section.body.map((para) => (
              <p key={para} className="text-sm leading-relaxed text-zinc-300">
                {para}
              </p>
            ))}
            {section.code && (
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                {section.codeTitle && (
                  <div className="border-b border-zinc-800 px-4 py-2 font-mono text-[11px] text-emerald-300">
                    {section.codeTitle}
                  </div>
                )}
                <pre className="overflow-x-auto p-4 font-mono text-xs text-zinc-200">{section.code}</pre>
              </div>
            )}
          </section>
        ))}

        <section className="rounded-2xl border border-zinc-800 bg-surface p-6">
          <h2 className="text-lg font-bold text-white">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4">
            {guide.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="text-sm font-semibold text-white">{faq.q}</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6">
          <div>
            <div className="text-sm font-bold text-white">Verify Your Live Storefront in 5 Seconds</div>
            <div className="mt-1 text-xs text-zinc-300">
              Inspect robots.txt, JSON-LD return/shipping schema, and export a Shopify Metafield CSV free.
            </div>
          </div>
          <Link
            href="/"
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-emerald-950 hover:bg-emerald-400"
          >
            Audit Store Free -&gt;
          </Link>
        </div>
      </div>
    </article>
  );
}
