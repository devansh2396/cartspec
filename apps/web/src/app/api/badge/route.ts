import benchmarkData from '@/data/benchmark_2026_12.json';
import { auditStorefront, normalizeStoreUrl } from '@/lib/auditor/engine';
import { createSlidingWindowLimiter, createTtlCache, extractClientIp } from '@/lib/request-guard';
import { SITE_URL } from '@/lib/site';

export const runtime = 'nodejs';
export const maxDuration = 30;

const badgeLiveLimiter = createSlidingWindowLimiter({ maxRequests: 30, windowMs: 60_000 });
const badgeScoreCache = createTtlCache<{ score: number; grade: string }>({ ttlMs: 10 * 60_000, maxEntries: 200 });

function escapeXml(str: string): string {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function renderBadgeSvg(label: string, value: string, colorHex: string): string {
  const safeLabel = escapeXml(label);
  const safeValue = escapeXml(value);
  const labelWidth = Math.max(96, Math.round(safeLabel.length * 6.8 + 18));
  const valueWidth = Math.max(76, Math.round(safeValue.length * 6.8 + 20));
  const totalWidth = labelWidth + valueWidth;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="22" role="img" aria-label="${safeLabel}: ${safeValue}">
  <linearGradient id="s" x2="0" y2="100%">
    <stop offset="0" stop-color="#fff" stop-opacity=".12"/>
    <stop offset="1" stop-opacity=".18"/>
  </linearGradient>
  <clipPath id="r">
    <rect width="${totalWidth}" height="22" rx="4" fill="#fff"/>
  </clipPath>
  <g clip-path="url(#r)">
    <rect width="${labelWidth}" height="22" fill="#18181b"/>
    <rect x="${labelWidth}" width="${valueWidth}" height="22" fill="${colorHex}"/>
    <rect width="${totalWidth}" height="22" fill="url(#s)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="DejaVu Sans,Verdana,Geneva,sans-serif" font-size="11">
    <text x="${labelWidth / 2}" y="15" fill="#09090b" fill-opacity=".4">${safeLabel}</text>
    <text x="${labelWidth / 2}" y="14">${safeLabel}</text>
    <text x="${labelWidth + valueWidth / 2}" y="15" fill="#09090b" fill-opacity=".4">${safeValue}</text>
    <text x="${labelWidth + valueWidth / 2}" y="14" font-weight="bold">${safeValue}</text>
  </g>
</svg>`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawStore = (searchParams.get('store') || '').trim();
  const forceLive = searchParams.get('live') === '1';

  const headers = {
    'Content-Type': 'image/svg+xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    'X-Content-Type-Options': 'nosniff',
  };

  if (!rawStore) {
    const fallback = renderBadgeSvg('CartSpec', 'Audit Storefront', '#10b981');
    return new Response(fallback, { status: 200, headers });
  }

  let domain = '';
  try {
    domain = normalizeStoreUrl(rawStore).hostname;
  } catch {
    const invalidSvg = renderBadgeSvg('CartSpec', 'Invalid Domain', '#71717a');
    return new Response(invalidSvg, { status: 200, headers });
  }

  let score: number | null = null;
  let grade = '';

  if (!forceLive) {
    const cached = benchmarkData.brands.find(
      (b) => b.domain.toLowerCase() === domain || b.domain.toLowerCase() === domain.replace(/^www\./, ''),
    );
    if (cached) {
      score = cached.score;
      grade = cached.grade;
    }
  }

  if (score === null && !forceLive) {
    const ttlHit = badgeScoreCache.get(domain);
    if (ttlHit) {
      score = ttlHit.score;
      grade = ttlHit.grade;
    }
  }

  if (score === null) {
    const rateCheck = badgeLiveLimiter.check(extractClientIp(request));
    if (!rateCheck.allowed) {
      const limitedSvg = renderBadgeSvg('CartSpec Score', 'Rate Limited', '#71717a');
      return new Response(limitedSvg, {
        status: 200,
        headers: { ...headers, 'Cache-Control': 'no-store' },
      });
    }
    try {
      const report = await auditStorefront(domain);
      score = report.score;
      grade = report.grade;
      badgeScoreCache.set(domain, { score, grade });
    } catch {
      const errSvg = renderBadgeSvg('CartSpec Score', 'Unreachable', '#71717a');
      return new Response(errSvg, {
        status: 200,
        headers: { ...headers, 'Link': `<${SITE_URL}/?store=${encodeURIComponent(domain)}>; rel="canonical"` },
      });
    }
  }

  const color = score >= 70 ? '#059669' : score >= 55 ? '#d97706' : '#dc2626';
  const svg = renderBadgeSvg('CartSpec Score', `${score}/100 (${grade})`, color);
  return new Response(svg, { status: 200, headers });
}
