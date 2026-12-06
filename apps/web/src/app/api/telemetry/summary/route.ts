import { list } from '@vercel/blob';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

interface PrefixStats {
  count: number;
  latestAt: string | null;
}

async function countBlobPrefix(prefix: string): Promise<PrefixStats> {
  const normalizedPrefix = `${prefix.replace(/\/+$/, '')}/`;
  let count = 0;
  let latestMs = 0;
  let cursor: string | undefined;
  let pages = 0;

  do {
    const page = await list({
      prefix: normalizedPrefix,
      cursor,
      limit: 1000,
    });
    for (const blob of page.blobs) {
      count += 1;
      const ms = blob.uploadedAt ? blob.uploadedAt.getTime() : 0;
      if (ms > latestMs) latestMs = ms;
    }
    cursor = page.hasMore ? page.cursor : undefined;
    pages += 1;
  } while (cursor && pages < 5);

  return {
    count,
    latestAt: latestMs > 0 ? new Date(latestMs).toISOString() : null,
  };
}

export async function GET() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      {
        ok: true,
        blobConfigured: false,
        externalAudits: 0,
        externalLeads: 0,
        payments: 0,
        latestAuditAt: null,
        latestLeadAt: null,
        latestPaymentAt: null,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
        },
      },
    );
  }

  try {
    const [audits, leads, payments] = await Promise.all([
      countBlobPrefix('cartspec-audits/external'),
      countBlobPrefix('cartspec-leads/external'),
      countBlobPrefix('cartspec-payments'),
    ]);

    return NextResponse.json(
      {
        ok: true,
        blobConfigured: true,
        externalAudits: audits.count,
        externalLeads: leads.count,
        payments: payments.count,
        latestAuditAt: audits.latestAt,
        latestLeadAt: leads.latestAt,
        latestPaymentAt: payments.latestAt,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
        },
      },
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        blobConfigured: true,
        error: err instanceof Error ? err.message : 'telemetry_summary_failed',
      },
      { status: 500 },
    );
  }
}
