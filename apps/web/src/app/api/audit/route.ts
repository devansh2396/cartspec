import { NextResponse } from 'next/server';
import { auditStorefront } from '@/lib/auditor/engine';
import { savePrivateRecord } from '@/lib/blob-store';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 4096) {
      return NextResponse.json({ error: 'Payload too large.' }, { status: 413 });
    }
    const body = JSON.parse(raw) as { url?: string; internal?: boolean };
    const target = String(body?.url || '').trim();
    if (!target) {
      return NextResponse.json({ error: 'Please provide a store domain or URL.' }, { status: 400 });
    }

    const isInternal = Boolean(body?.internal) || request.headers.get('x-cartspec-internal') === '1';
    const report = await auditStorefront(target);

    try {
      const prefix = isInternal ? 'cartspec-audits/internal' : 'cartspec-audits/external';
      await savePrivateRecord(prefix, {
        domain: report.domain,
        platform: report.platform,
        score: report.score,
        grade: report.grade,
        criticalIssuesCount: report.prioritizedFixes.filter((f) => f.severity === 'critical').length,
        durationMs: report.durationMs,
        internal: isInternal,
      });
    } catch {
      // Telemetry failures must never block live user audit responses
    }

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
