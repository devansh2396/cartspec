import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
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
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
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
              fontSize: '24px',
              fontWeight: 800,
            }}
          >
            CS
          </div>
          <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>CartSpec</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '56px', fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
            Agentic Storefront Protocol Auditor
          </div>
          <div style={{ fontSize: '26px', color: '#A1A1AA', maxWidth: '940px', lineHeight: 1.35 }}>
            Audit AI shopping bot access, Schema.org return/shipping policies, and Shopify SKU metafields for ChatGPT Shopping, Perplexity &amp; UCP in 5 seconds.
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '20px', color: '#34D399' }}>
          <span>Free Live Store Audit &bull; Metafield CSV &amp; Liquid JSON-LD Patch</span>
          <span>cartspec.vespori.com</span>
        </div>
      </div>
    ),
    size,
  );
}
