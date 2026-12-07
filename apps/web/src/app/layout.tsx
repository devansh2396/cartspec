import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
import Script from 'next/script';
import { PostHogProvider } from '@/components/PostHogProvider';
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'CartSpec — Agentic Storefront Protocol Auditor & Catalog Optimizer',
    template: '%s | CartSpec',
  },
  description:
    'Audit any Shopify or DTC storefront in 5 seconds for ChatGPT Shopping, Perplexity, Google AI Mode, Shop MCP, UCP, and ACP readiness. Export missing Shopify Metafield CSVs & JSON-LD patches free.',
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'CartSpec',
    title: 'CartSpec — Is Your Store Invisible to AI Shopping Agents?',
    description:
      'Live deterministic audit of AI shopping bot access, Schema.org return/shipping policies, and Shopify catalog metafields.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CartSpec — Agentic Storefront Protocol Auditor',
    description:
      'Audit AI shopping crawlers, Schema.org Product/GTIN/ReturnPolicy schema, and Shopify metafields in 5 seconds.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'CartSpec',
        url: SITE_URL,
        email: CONTACT_EMAIL,
        description: 'Agentic Storefront Protocol Auditor and Shopify catalog enrichment platform.',
      },
      {
        '@type': 'SoftwareApplication',
        name: 'CartSpec',
        softwareVersion: '0.1.3',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Shopify, CLI',
        url: SITE_URL,
        offers: [
          { '@type': 'Offer', price: '0', priceCurrency: 'USD', name: 'Free Public Storefront Auditor' },
          { '@type': 'Offer', price: '29', priceCurrency: 'USD', name: 'Founding Pro (up to 500 SKUs, 14-day free trial)' },
          { '@type': 'Offer', price: '79', priceCurrency: 'USD', name: 'Founding Scale (up to 5,000 SKUs)' },
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-obsidian font-sans text-zinc-100 antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-obsidian/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
            <Link href="/" className="flex items-center gap-2.5 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 font-mono text-xs font-extrabold text-emerald-950">
                CS
              </span>
              <span className="text-base font-bold tracking-tight">CartSpec</span>
              <span className="hidden rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 sm:inline-block">
                UCP / ACP Ready
              </span>
            </Link>
            <nav className="flex items-center gap-4 text-xs font-medium text-zinc-400 sm:gap-5">
              <a href="/#auditor" className="transition hover:text-white">
                Live Auditor
              </a>
              <Link href="/benchmark" className="transition hover:text-white">
                Benchmark
              </Link>
              <Link href="/guides" className="hidden transition hover:text-white sm:inline">
                Guides
              </Link>
              <a href="/#pricing" className="hidden transition hover:text-white sm:inline">
                Pricing
              </a>
              <a
                href="/#shopify-admin"
                className="rounded-lg bg-emerald-500 px-3 py-1.5 font-semibold text-emerald-950 transition hover:bg-emerald-400"
              >
                Connect Shopify
              </a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t border-zinc-800/80 bg-surface py-10 text-xs text-zinc-400">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <div className="flex items-center gap-2 font-semibold text-white">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-zinc-950 border border-zinc-700">
                  <svg viewBox="0 0 120 120" width="13" height="13" fill="none" aria-hidden="true">
                    <path d="M99 14 L42 14 L18 38 L18 47 L40 69 L44 69 L62 51 L49 51 L39.5 41.5 L49 32 L81 32 Z" fill="#10B981" />
                    <path d="M21 106 L78 106 L102 82 L102 73 L80 51 L76 51 L58 69 L71 69 L80.5 78.5 L71 88 L39 88 Z" fill="#F8FAFC" />
                  </svg>
                </span>
                <span>CartSpec by ShipCraft Labs &bull; Agentic Commerce Readiness</span>
              </div>
              <p className="mt-1 text-zinc-500">
                Inspects public robots.txt, JSON-LD schema, Shopify /products.json catalogs, and UCP discovery endpoints.
              </p>
              <p className="mt-1 font-mono text-emerald-400">{CONTACT_EMAIL}</p>
            </div>
            <div className="flex flex-wrap gap-5">
              <Link href="/benchmark" className="hover:text-white">
                Benchmark
              </Link>
              <Link href="/compare" className="hover:text-white">
                Compare
              </Link>
              <Link href="/guides" className="hover:text-white">
                Guides
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>
              <Link href="/refund" className="hover:text-white">
                30-Day Refund
              </Link>
            </div>
          </div>
        </footer>
        <Script src="https://cdn.paddle.com/paddle/v2/paddle.js" strategy="afterInteractive" />
        <PostHogProvider />
      </body>
    </html>
  );
}
