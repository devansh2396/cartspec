import { CONTACT_EMAIL } from '@/lib/site';

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-sm leading-relaxed text-zinc-300">
      <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
      <p className="mt-2 text-xs text-zinc-500">Effective: December 5, 2026</p>
      <div className="mt-8 space-y-5">
        <p>
          CartSpec inspects only publicly accessible storefront resources submitted by visitors (`robots.txt`, `sitemap.xml`, `llms.txt`, `products.json`, `.well-known/ucp.json`, and HTML Schema.org JSON-LD). We do not scrape private customer records, bypass authentication, or sell storefront scan telemetry.
        </p>
        <p>
          When you request an export pack or early billing access, we store only the work email, storefront URL, SKU tier, and selected plan to fulfill your request. Billing and tax invoicing are processed by our Merchant of Record (Paddle) once enabled.
        </p>
        <p>
          You can request deletion or export of any submitted lead record at any time by writing to <code>{CONTACT_EMAIL}</code>.
        </p>
      </div>
    </div>
  );
}
