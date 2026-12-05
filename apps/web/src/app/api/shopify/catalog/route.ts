import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  decryptSessionCookie,
  encryptSessionCookie,
  fetchShopifyAdminCatalog,
  getShopifyConfig,
  refreshShopifyToken,
} from '@/lib/shopify/auth';

export async function GET() {
  const { apiSecret, appUrl } = getShopifyConfig();
  if (!apiSecret) {
    return NextResponse.json({ error: 'Shopify OAuth credentials are not configured.' }, { status: 503 });
  }

  const cookieStore = await cookies();
  let session = decryptSessionCookie(cookieStore.get('cartspec_shopify_session')?.value, apiSecret);
  if (!session) {
    return NextResponse.json({ error: 'Shopify Admin session is missing or expired. Reconnect store.' }, { status: 401 });
  }

  let refreshed = false;
  if (session.refreshToken && session.expiresAt && Date.now() >= session.expiresAt - 60_000) {
    try {
      const next = await refreshShopifyToken(session.shop, session.refreshToken);
      session = {
        ...session,
        accessToken: next.accessToken,
        refreshToken: next.refreshToken || session.refreshToken,
        expiresAt: next.expiresAt,
        scope: next.scope || session.scope,
      };
      refreshed = true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to refresh Shopify OAuth session.';
      return NextResponse.json({ error: msg }, { status: 401 });
    }
  }

  try {
    const catalog = await fetchShopifyAdminCatalog(session.shop, session.accessToken);
    const response = NextResponse.json({ ok: true, ...catalog });
    if (refreshed) {
      response.cookies.set('cartspec_shopify_session', encryptSessionCookie(session, apiSecret), {
        httpOnly: true,
        secure: appUrl.startsWith('https://'),
        sameSite: 'lax',
        path: '/',
        maxAge: 28800,
      });
    }
    return response;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to fetch Shopify Admin GraphQL catalog.';
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
