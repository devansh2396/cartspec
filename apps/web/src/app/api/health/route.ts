import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export function GET() {
  return NextResponse.json({
    ok: true,
    service: 'cartspec-web',
    blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    paddleConfigured: Boolean(
      process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN &&
        process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID &&
        process.env.NEXT_PUBLIC_PADDLE_SCALE_PRICE_ID,
    ),
    shopifyConfigured: Boolean(process.env.SHOPIFY_API_KEY && process.env.SHOPIFY_API_SECRET),
    timestamp: new Date().toISOString(),
  });
}
