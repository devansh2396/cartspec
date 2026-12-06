import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuditWorkbench } from '@/components/AuditWorkbench';
import { SITE_URL } from '@/lib/site';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ store?: string; domain?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const rawStore = String(params?.store || params?.domain || '').trim();
  const cleanStore = rawStore
    .toLowerCase()
    .replace(/^https?:\/\//i, '')
    .split('/')[0]
    .replace(/[^a-z0-9.-]/g, '')
    .slice(0, 60);

  if (!cleanStore) return {};

  const ogUrl = `${SITE_URL}/api/og?store=${encodeURIComponent(cleanStore)}`;
  const title = `${cleanStore} AI Shopping Readiness Audit`;
  const description = `Live ChatGPT Shopping, Perplexity & Shopify schema readiness audit for ${cleanStore}. Export missing Metafield CSVs & Liquid JSON-LD patches.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/?store=${encodeURIComponent(cleanStore)}`,
      images: [{ url: ogUrl, width: 1200, height: 630, alt: `${cleanStore} CartSpec Audit` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogUrl],
    },
  };
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-24 text-center text-sm text-zinc-400">
          Loading CartSpec Agentic Storefront Auditor...
        </div>
      }
    >
      <AuditWorkbench />
    </Suspense>
  );
}
