import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { savePrivateRecord } from '@/lib/blob-store';

export const runtime = 'nodejs';

function extractSignatures(headerValue: string | null): string[] {
  if (!headerValue) return [];
  const trimmed = headerValue.trim();
  const h1Matches = [...trimmed.matchAll(/(?:^|[;,\s])h1=([a-f0-9]{64})/gi)].map((m) => m[1].toLowerCase());
  if (h1Matches.length > 0) return h1Matches;
  const v1Matches = [...trimmed.matchAll(/(?:^|[;,\s])(?:v1|sha256)=([a-f0-9]{64})/gi)].map((m) => m[1].toLowerCase());
  if (v1Matches.length > 0) return v1Matches;
  if (/^[a-f0-9]{64}$/i.test(trimmed)) return [trimmed.toLowerCase()];
  return [];
}

function verifyHmacSignature(rawBody: string, headerValue: string | null, secret: string, requireTs = false): boolean {
  if (!headerValue) return false;
  const tsMatch = headerValue.match(/(?:^|[;,\s])ts=(\d+)/);
  if (requireTs && !tsMatch) return false;
  if (tsMatch) {
    const tsSeconds = Number(tsMatch[1]);
    if (!Number.isFinite(tsSeconds) || Math.abs(Math.floor(Date.now() / 1000) - tsSeconds) > 300) {
      return false;
    }
  }
  const signedPayload = tsMatch ? `${tsMatch[1]}:${rawBody}` : rawBody;
  const expectedBuf = Buffer.from(crypto.createHmac('sha256', secret).update(signedPayload, 'utf8').digest('hex'), 'hex');
  return extractSignatures(headerValue).some((hex) => {
    const providedBuf = Buffer.from(hex, 'hex');
    return providedBuf.length === expectedBuf.length && crypto.timingSafeEqual(providedBuf, expectedBuf);
  });
}

export async function POST(request: Request) {
  const secret = process.env.PAYMENT_WEBHOOK_SECRET || 'cartspec-unconfigured-fail-closed';
  const rawBody = await request.text();
  const paddleSig = request.headers.get('paddle-signature');
  const sigHeader = paddleSig || request.headers.get('webhook-signature') || request.headers.get('x-webhook-signature');

  if (!verifyHmacSignature(rawBody, sigHeader, secret, Boolean(paddleSig))) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
  }

  try {
    const parsed = JSON.parse(rawBody) as {
      event_id?: string;
      event_type?: string;
      occurred_at?: string;
      data?: {
        id?: string;
        customer_id?: string;
        subscription_id?: string;
        status?: string;
        custom_data?: Record<string, unknown>;
      };
    };
    const eventId = typeof parsed.event_id === 'string' && parsed.event_id.trim() ? parsed.event_id.trim() : undefined;
    const eventSummary = {
      event_id: eventId ?? null,
      event_type: parsed.event_type ?? null,
      occurred_at: parsed.occurred_at ?? null,
      customer_id: parsed.data?.customer_id ?? null,
      subscription_id: parsed.data?.subscription_id ?? parsed.data?.id ?? null,
      status: parsed.data?.status ?? null,
      custom_data: parsed.data?.custom_data ?? null,
    };
    await savePrivateRecord('cartspec-payments', eventSummary, eventId);
  } catch {
    // Signature verified; non-JSON or storage errors must still return 200 to prevent endless Paddle retries
  }

  return NextResponse.json({ ok: true });
}
