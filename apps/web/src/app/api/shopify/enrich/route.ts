import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  applyShopifyMetafields,
  decryptSessionCookie,
  encryptSessionCookie,
  fetchShopifyAdminCatalog,
  getShopifyConfig,
  refreshShopifyToken,
  rollbackShopifyMetafields,
} from '@/lib/shopify/auth';

export async function POST(request: Request) {
  const { apiSecret, appUrl } = getShopifyConfig();
  if (!apiSecret) {
    return NextResponse.json({ error: 'Shopify OAuth credentials are not configured.' }, { status: 503 });
  }

  let body: { action?: string; productIds?: string[] } = {};
  try {
    body = (await request.json()) as { action?: string; productIds?: string[] };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const action = body.action === 'rollback' ? 'rollback' : body.action === 'apply' ? 'apply' : null;
  if (!action) {
    return NextResponse.json({ error: 'Specify action: "apply" or "rollback".' }, { status: 400 });
  }

  const cookieStore = await cookies();
  let session = decryptSessionCookie(cookieStore.get('cartspec_shopify_session')?.value, apiSecret);
  if (!session) {
    return NextResponse.json({ error: 'Shopify Admin session missing or expired. Reconnect store.' }, { status: 401 });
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
      const msg = err instanceof Error ? err.message : 'Failed to refresh Shopify session.';
      return NextResponse.json({ error: msg }, { status: 401 });
    }
  }

  try {
    const before = await fetchShopifyAdminCatalog(session.shop, session.accessToken);
    const idFilter = Array.isArray(body.productIds) && body.productIds.length > 0 ? new Set(body.productIds) : null;

    if (action === 'apply') {
      const targetProducts = before.products
        .filter((p) => (!idFilter || idFilter.has(p.id)) && p.proposedMetafields.length > 0)
        .slice(0, 12);

      const metafieldInputs = targetProducts.flatMap((p) =>
        p.proposedMetafields.map((pm) => ({
          ownerId: p.id,
          namespace: pm.namespace,
          key: pm.key,
          type: pm.type,
          value: pm.value,
        })),
      );

      if (metafieldInputs.length === 0) {
        return NextResponse.json({ ok: true, action, writtenCount: 0, userErrors: [], catalog: before });
      }

      const writeRes = await applyShopifyMetafields(session.shop, session.accessToken, metafieldInputs);
      const after = await fetchShopifyAdminCatalog(session.shop, session.accessToken);

      const response = NextResponse.json({
        ok: true,
        action,
        writtenCount: writeRes.writtenCount,
        userErrors: writeRes.userErrors,
        catalog: after,
      });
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
    }

    const identifiers = before.products
      .filter((p) => !idFilter || idFilter.has(p.id))
      .flatMap((p) =>
        p.cartspecMetafields.map((em) => ({
          ownerId: p.id,
          namespace: 'cartspec' as const,
          key: em.key,
        })),
      );

    if (identifiers.length === 0) {
      return NextResponse.json({ ok: true, action, deletedCount: 0, userErrors: [], catalog: before });
    }

    const delRes = await rollbackShopifyMetafields(session.shop, session.accessToken, identifiers);
    const after = await fetchShopifyAdminCatalog(session.shop, session.accessToken);

    const response = NextResponse.json({
      ok: true,
      action,
      deletedCount: delRes.deletedCount,
      userErrors: delRes.userErrors,
      catalog: after,
    });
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
    const msg = err instanceof Error ? err.message : 'Failed to apply Shopify Admin metafield update.';
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
