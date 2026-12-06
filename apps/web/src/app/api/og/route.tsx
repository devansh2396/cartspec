import { ImageResponse } from 'next/og';
import benchmarkData from '@/data/benchmark_2026_12.json';

export const runtime = 'nodejs';

function sanitizeStoreDomain(raw: string | null): string {
  if (!raw) return '';
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//i, '')
    .split('/')[0]
    .replace(/[^a-z0-9.-]/g, '')
    .slice(0, 60);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const storeDomain = sanitizeStoreDomain(searchParams.get('store') || searchParams.get('domain'));
  const match = storeDomain
    ? benchmarkData.brands.find(
        (b) => b.domain.toLowerCase() === storeDomain || b.domain.toLowerCase() === storeDomain.replace(/^www\./, ''),
      )
    : undefined;

  const rawScore = Number(searchParams.get('score'));
  const score = match ? match.score : Number.isFinite(rawScore) && rawScore >= 0 && rawScore <= 100 ? Math.round(rawScore) : null;
  const grade = match ? match.grade : (searchParams.get('grade') || '').trim().toUpperCase().slice(0, 2);
  const platform = match ? match.platform : (searchParams.get('platform') || '').trim().slice(0, 30);
  const titleText = match ? `${match.brand} (${match.domain})` : storeDomain || 'CartSpec Storefront Audit';

  const scoreColor = score === null ? '#34D399' : score >= 70 ? '#34D399' : score >= 55 ? '#FBBF24' : '#F87171';
  const statusLine = match
    ? `MerchantReturnPolicy: ${match.hasReturnPolicy ? 'PASS' : 'MISSING'}  |  OfferShippingDetails: ${match.hasShippingDetails ? 'PASS' : 'MISSING'}`
    : 'Live 5-Second AI Storefront Audit for ChatGPT Shopping, Perplexity & UCP';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#09090B',
          color: '#F4F4F5',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#10B981',
                color: '#052E16',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                fontWeight: 800,
              }}
            >
              CS
            </div>
            <span style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.02em' }}>CartSpec</span>
          </div>
          {platform ? (
            <div
              style={{
                display: 'flex',
                fontSize: '18px',
                color: '#A1A1AA',
                border: '1px solid #27272A',
                borderRadius: '999px',
                padding: '8px 18px',
              }}
            >
              {platform}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: score !== null ? '760px' : '960px' }}>
            <div style={{ display: 'flex', fontSize: '20px', color: '#34D399', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              AI Shopping Readiness Scorecard
            </div>
            <div style={{ display: 'flex', fontSize: '52px', fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
              {titleText}
            </div>
            <div style={{ display: 'flex', fontSize: '23px', color: '#A1A1AA', lineHeight: 1.35 }}>
              {statusLine}
            </div>
          </div>

          {score !== null ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: '230px',
                height: '230px',
                borderRadius: '28px',
                backgroundColor: '#111815',
                border: `2px solid ${scoreColor}`,
              }}
            >
              <div style={{ display: 'flex', fontSize: '74px', fontWeight: 800, color: scoreColor, lineHeight: 1 }}>
                {`${score}`}
              </div>
              <div style={{ display: 'flex', fontSize: '20px', color: '#D4D4D8', marginTop: '6px' }}>out of 100</div>
              {grade ? (
                <div style={{ display: 'flex', fontSize: '18px', fontWeight: 700, color: scoreColor, marginTop: '8px' }}>
                  {`GRADE ${grade}`}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '20px', color: '#34D399' }}>
          <span>{`Run live storefront audit • Metafield CSV & Liquid JSON-LD patch`}</span>
          <span>cartspec.vespori.com</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
      },
    },
  );
}
