import { NextResponse } from 'next/server';
import { auditStorefront } from '@/lib/auditor/engine';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 4096) {
      return NextResponse.json({ error: 'Payload too large.' }, { status: 413 });
    }
    const body = JSON.parse(raw) as { url?: string };
    const target = String(body?.url || '').trim();
    if (!target) {
      return NextResponse.json({ error: 'Please provide a store domain or URL.' }, { status: 400 });
    }

    const report = await auditStorefront(target);
    return NextResponse.json({ ok: true, report });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to audit storefront.';
    const isClientError =
      msg.includes('Blocked non-public') ||
      msg.includes('Invalid URL') ||
      msg.includes('Only http') ||
      msg.includes('Please enter');
    return NextResponse.json({ error: msg }, { status: isClientError ? 400 : 422 });
  }
}
