import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getShopifyConfig } from '@/lib/shopify/auth';

function verifyShopifyWebhookHmac(rawBody: string, hmacHeader: string | null, secret: string): boolean {
  if (!hmacHeader || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest('base64');
  const a = Buffer.from(hmacHeader.trim(), 'utf8');
  const b = Buffer.from(expected, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const { apiSecret } = getShopifyConfig();
  if (!apiSecret) {
    return NextResponse.json({ error: 'Shopify webhook secret not configured.' }, { status: 401 });
  }

  const rawBody = await request.text();
  const hmacHeader = request.headers.get('x-shopify-hmac-sha256');
  const topic = (request.headers.get('x-shopify-topic') || '').toLowerCase();
  const shopDomain = (request.headers.get('x-shopify-shop-domain') || '').toLowerCase();

  if (!verifyShopifyWebhookHmac(rawBody, hmacHeader, apiSecret)) {
    return NextResponse.json({ error: 'Invalid Shopify webhook HMAC signature.' }, { status: 401 });
  }

  // Mandatory Shopify GDPR compliance webhooks: CartSpec stores zero customer PII and only encrypted session cookies
  if (topic === 'customers/data_request' || topic === 'customers/redact' || topic === 'shop/redact') {
    return NextResponse.json({
      ok: true,
      topic,
      shop: shopDomain,
      piiStored: false,
      status: 'acknowledged_zero_customer_pii',
    });
  }

  if (topic === 'app/uninstalled') {
    return NextResponse.json({ ok: true, topic, shop: shopDomain, status: 'uninstalled' });
  }

  if (topic === 'products/create' || topic === 'products/update') {
    let payload: { id?: number; title?: string; body_html?: string; variants?: Array<{ barcode?: string; sku?: string }> } = {};
    try {
      payload = JSON.parse(rawBody) as typeof payload;
    } catch {
      payload = {};
    }
    const variants = Array.isArray(payload.variants) ? payload.variants : [];
    const missingBarcodes = variants.filter((v) => !(v.barcode || '').trim()).length;
    const missingSkus = variants.filter((v) => !(v.sku || '').trim()).length;

    return NextResponse.json({
      ok: true,
      topic,
      shop: shopDomain,
      productId: payload.id || null,
      diagnostics: {
        variantCount: variants.length,
        missingBarcodes,
        missingSkus,
        thinDescription: (payload.body_html || '').replace(/<[^>]+>/g, '').trim().length < 120,
      },
    });
  }

  return NextResponse.json({ ok: true, topic: topic || 'unknown', shop: shopDomain });
}
