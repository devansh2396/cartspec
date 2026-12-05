import { CONTACT_EMAIL } from '@/lib/site';

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-sm leading-relaxed text-zinc-300">
      <h1 className="text-3xl font-bold text-white">Terms of Service</h1>
      <p className="mt-2 text-xs text-zinc-500">Effective: December 5, 2026</p>
      <div className="mt-8 space-y-5">
        <p>
          CartSpec provides automated technical readiness diagnostics for public e-commerce storefronts and structured catalog export utilities. Paid plans (`Founding Pro` at $29/month and `Founding Scale` at $79/month, 14-day free trial) will bill via our Merchant of Record (Paddle), keeping continuous founding discounts active while subscribed.
        </p>
        <p>
          The public auditor inspects only publicly accessible storefront endpoints (`robots.txt`, `sitemap.xml`, `llms.txt`, `products.json`, HTML Schema.org JSON-LD, and `.well-known` discovery files) at explicit merchant or visitor request. Contact: <code>{CONTACT_EMAIL}</code>.
        </p>
      </div>
    </div>
  );
}
