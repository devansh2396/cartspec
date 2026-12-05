import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { decryptSessionCookie, fetchShopifyAdminCatalog, getShopifyConfig } from '@/lib/shopify/auth';

export async function GET() {
  const { apiSecret } = getShopifyConfig();
  if (!apiSecret) {
    return NextResponse.json({ error: 'Shopify OAuth credentials are not configured.' }, { status: 503 });
  }

  const cookieStore = await cookies();
  const session = decryptSessionCookie(cookieStore.get('cartspec_shopify_session')?.value, apiSecret);
  if (!session) {
    return NextResponse.json({ error: 'Shopify Admin session is missing or expired. Reconnect store.' }, { status: 401 });
  }

  try {
    const catalog = await fetchShopifyAdminCatalog(session.shop, session.accessToken);
    return NextResponse.json({ ok: true, ...catalog });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to fetch Shopify Admin GraphQL catalog.';
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
