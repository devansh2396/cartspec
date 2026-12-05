import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getShopifyConfig, normalizeShopDomain, signOAuthState } from '@/lib/shopify/auth';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const shop = normalizeShopDomain(url.searchParams.get('shop'));
  if (!shop) {
    return NextResponse.json(
      { error: 'Provide a valid myshopify.com domain (for example cartspec-dev.myshopify.com).' },
      { status: 400 },
    );
  }

  const { apiKey, apiSecret, scopes, appUrl } = getShopifyConfig();
  if (!apiKey || !apiSecret) {
    return NextResponse.json(
      { error: 'Shopify OAuth credentials are not configured yet on CartSpec.' },
      { status: 503 },
    );
  }

  const nonce = crypto.randomBytes(16).toString('hex');
  const state = signOAuthState(shop, nonce, apiSecret);
  const redirectUri = `${appUrl}/api/shopify/callback`;

  const authUrl = new URL(`https://${shop}/admin/oauth/authorize`);
  authUrl.searchParams.set('client_id', apiKey);
  authUrl.searchParams.set('scope', scopes);
  authUrl.searchParams.set('redirect_uri', redirectUri);
  authUrl.searchParams.set('state', state);

  const response = NextResponse.redirect(authUrl.toString(), 307);
  response.cookies.set('cartspec_shopify_state', state, {
    httpOnly: true,
    secure: appUrl.startsWith('https://'),
    sameSite: 'lax',
    path: '/',
    maxAge: 600,
  });
  return response;
}
