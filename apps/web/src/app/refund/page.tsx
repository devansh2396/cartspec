import { CONTACT_EMAIL } from '@/lib/site';

export default function RefundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-sm leading-relaxed text-zinc-300">
      <h1 className="text-3xl font-bold text-white">30-Day Refund &amp; Cancellation Policy</h1>
      <p className="mt-2 text-xs text-zinc-500">Effective: December 5, 2026</p>
      <div className="mt-8 space-y-5">
        <p>
          Every paid CartSpec Pro and Scale subscription includes a 14-day free trial ($0 due at signup) followed by an unconditional <strong>30-day full money-back guarantee</strong> on paid charges. Cancel anytime before renewal or email <code>{CONTACT_EMAIL}</code> for an immediate refund.
        </p>
        <p>
          Any Shopify Metafield CSV exports and Liquid JSON-LD snippets already generated for your catalog remain yours permanently with zero lock-in.
        </p>
      </div>
    </div>
  );
}
