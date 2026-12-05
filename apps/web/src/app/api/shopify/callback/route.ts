import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  encryptSessionCookie,
  exchangeCodeForToken,
  getShopifyConfig,
  normalizeShopDomain,
  verifyShopifyHmac,
  verifySignedOAuthState,
} from '@/lib/shopify/auth';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const shop = normalizeShopDomain(url.searchParams.get('shop'));
  const code = (url.searchParams.get('code') || '').trim();
  const state = url.searchParams.get('state');

  if (!shop || !code) {
    return NextResponse.json({ error: 'Missing required Shopify OAuth shop or code.' }, { status: 400 });
  }

  const { apiKey, apiSecret, appUrl } = getShopifyConfig();
  if (!apiKey || !apiSecret) {
    return NextResponse.json({ error: 'Shopify OAuth credentials are not configured.' }, { status: 503 });
  }

  const cookieStore = await cookies();
  const storedState = cookieStore.get('cartspec_shopify_state')?.value || null;
  if (!storedState || storedState !== state || !verifySignedOAuthState(shop, state, apiSecret)) {
    return NextResponse.json({ error: 'Invalid or expired OAuth state parameter.' }, { status: 401 });
  }

  if (!verifyShopifyHmac(url.searchParams, apiSecret)) {
    return NextResponse.json({ error: 'Invalid Shopify HMAC signature.' }, { status: 401 });
  }

  try {
    const token = await exchangeCodeForToken(shop, code);
    const sealed = encryptSessionCookie(
      {
        shop,
        accessToken: token.accessToken,
        refreshToken: token.refreshToken,
        expiresAt: token.expiresAt,
        scope: token.scope,
        connectedAt: Date.now(),
      },
      apiSecret,
    );

    const response = NextResponse.redirect(`${appUrl}/?shopify_connected=${encodeURIComponent(shop)}#shopify-admin`, 307);
    response.cookies.delete('cartspec_shopify_state');
    response.cookies.set('cartspec_shopify_session', sealed, {
      httpOnly: true,
      secure: appUrl.startsWith('https://'),
      sameSite: 'lax',
      path: '/',
      maxAge: 28800,
    });
    return response;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to exchange Shopify OAuth code.';
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
