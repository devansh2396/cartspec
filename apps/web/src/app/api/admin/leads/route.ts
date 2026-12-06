import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { listPrivateRecords } from '@/lib/blob-store';

export const runtime = 'nodejs';

function constantTimeEquals(a: string, b: string): boolean {
  const aBuf = Buffer.from(a, 'utf8');
  const bBuf = Buffer.from(b, 'utf8');
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}

/**
 * Authenticated admin endpoint returning external leads, external web audits,
 * and verified payments stored privately in Vercel Blob (INV-05).
 */
export async function GET(request: Request) {
  const expectedKey = process.env.ADMIN_API_KEY;
  if (!expectedKey) {
    return NextResponse.json({ error: 'Admin API key is not configured.' }, { status: 503 });
  }

  const authHeader = request.headers.get('authorization') || '';
  const bearerToken = authHeader.toLowerCase().startsWith('bearer ')
    ? authHeader.slice(7).trim()
    : '';
  const providedKey = bearerToken || (request.headers.get('x-admin-key') || '').trim();

  if (!providedKey || !constantTimeEquals(providedKey, expectedKey)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const [externalLeads, externalAudits, payments] = await Promise.all([
    listPrivateRecords('cartspec-leads/external', 100),
    listPrivateRecords('cartspec-audits/external', 100),
    listPrivateRecords('cartspec-payments', 100),
  ]);

  return NextResponse.json({
    ok: true,
    storageConfigured: externalLeads.configured,
    counts: {
      externalLeads: externalLeads.totalCount,
      externalAudits: externalAudits.totalCount,
      payments: payments.totalCount,
    },
    externalLeads: externalLeads.records,
    externalAudits: externalAudits.records,
    payments: payments.records,
  });
}
