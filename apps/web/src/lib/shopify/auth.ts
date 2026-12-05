import crypto from 'node:crypto';

export interface ShopifySessionPayload {
  shop: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
  scope: string;
  connectedAt: number;
}

export interface ShopifyAdminVariant {
  id: string;
  sku: string;
  barcode: string;
  price: string;
  inventoryQuantity: number | null;
}

export interface ProposedCartSpecMetafield {
  namespace: 'cartspec';
  key: 'agent_summary' | 'detected_materials' | 'use_cases' | 'readiness_flags';
  type: 'single_line_text_field';
  value: string;
}

export interface ExistingCartSpecMetafield {
  namespace: string;
  key: string;
  value: string;
}

export interface ShopifyAdminProductGap {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  productType: string;
  status: string;
  descriptionChars: number;
  metafieldCount: number;
  metafieldKeys: string[];
  cartspecMetafields: ExistingCartSpecMetafield[];
  proposedMetafields: ProposedCartSpecMetafield[];
  variantCount: number;
  missingBarcodeVariants: number;
  missingSkuVariants: number;
  completenessPct: number;
  missingFields: string[];
}

export interface ShopifyAdminCatalogReport {
  shop: string;
  auditedAt: string;
  sampledProducts: number;
  summary: {
    activeCount: number;
    draftOrArchivedCount: number;
    missingBarcodeProducts: number;
    missingSkuProducts: number;
    thinDescriptions: number;
    zeroMetafieldsProducts: number;
    cartspecEnrichedProducts: number;
    pendingDiffProducts: number;
    averageAttributeScore: number;
  };
  products: ShopifyAdminProductGap[];
}

export function getShopifyConfig() {
  const apiKey = (process.env.SHOPIFY_API_KEY || '').trim();
  const apiSecret = (process.env.SHOPIFY_API_SECRET || '').trim();
  const scopes = (
    process.env.SHOPIFY_SCOPES ||
    'read_products,write_products,read_themes,read_metaobject_definitions,write_metaobject_definitions,read_metaobjects,write_metaobjects'
  ).trim();
  const appUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'https://cartspec.vespori.com')
  ).replace(/\/+$/, '');
  return { apiKey, apiSecret, scopes, appUrl };
}

export function normalizeShopDomain(rawInput: string | null | undefined): string | null {
  if (!rawInput) return null;
  let value = rawInput.trim().toLowerCase();
  value = value.replace(/^https?:\/\//, '').split('/')[0].split('?')[0].split('#')[0];
  if (!value.includes('.') && /^[a-z0-9][a-z0-9-]{1,60}$/.test(value)) {
    value = `${value}.myshopify.com`;
  }
  if (!/^[a-z0-9][a-z0-9-]{0,61}\.myshopify\.com$/.test(value)) {
    return null;
  }
  return value;
}

export function verifyShopifyHmac(searchParams: URLSearchParams, secret: string): boolean {
  const hmac = (searchParams.get('hmac') || '').trim().toLowerCase();
  if (!secret || !/^[a-f0-9]{64}$/.test(hmac)) return false;

  const entries: Array<[string, string]> = [];
  for (const [key, val] of searchParams.entries()) {
    if (key === 'hmac' || key === 'signature') continue;
    entries.push([key, val]);
  }
  entries.sort(([a], [b]) => a.localeCompare(b));
  const message = entries.map(([k, v]) => `${k}=${v}`).join('&');

  const expectedHex = crypto.createHmac('sha256', secret).update(message, 'utf8').digest('hex');
  const providedBuf = Buffer.from(hmac, 'hex');
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  return providedBuf.length === expectedBuf.length && crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export function signOAuthState(shop: string, nonce: string, secret: string): string {
  const payload = `${shop}:${nonce}`;
  const sig = crypto.createHmac('sha256', secret).update(payload, 'utf8').digest('hex');
  return `${nonce}.${sig}`;
}

export function verifySignedOAuthState(shop: string, stateValue: string | null, secret: string): boolean {
  if (!stateValue || !secret) return false;
  const parts = stateValue.split('.');
  if (parts.length !== 2) return false;
  const [nonce, sigHex] = parts;
  if (!nonce || !/^[a-f0-9]{64}$/.test(sigHex)) return false;
  const expectedHex = crypto.createHmac('sha256', secret).update(`${shop}:${nonce}`, 'utf8').digest('hex');
  const a = Buffer.from(sigHex, 'hex');
  const b = Buffer.from(expectedHex, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function deriveAesKey(secret: string): Buffer {
  return crypto.createHash('sha256').update(secret, 'utf8').digest();
}

export function encryptSessionCookie(payload: ShopifySessionPayload, secret: string): string {
  const iv = crypto.randomBytes(12);
  const key = deriveAesKey(secret);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const plaintext = JSON.stringify(payload);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [iv.toString('base64url'), tag.toString('base64url'), encrypted.toString('base64url')].join('.');
}

export function decryptSessionCookie(token: string | undefined, secret: string): ShopifySessionPayload | null {
  if (!token || !secret) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const iv = Buffer.from(parts[0], 'base64url');
    const tag = Buffer.from(parts[1], 'base64url');
    const ciphertext = Buffer.from(parts[2], 'base64url');
    const decipher = crypto.createDecipheriv('aes-256-gcm', deriveAesKey(secret), iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString('utf8');
    const parsed = JSON.parse(decrypted) as ShopifySessionPayload;
    if (!parsed.shop || !parsed.accessToken) return null;
    return parsed;
  } catch {
    return null;
  }
}

export interface ShopifyTokenResult {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
  scope: string;
}

export async function exchangeCodeForToken(shop: string, code: string): Promise<ShopifyTokenResult> {
  const { apiKey, apiSecret } = getShopifyConfig();
  if (!apiKey || !apiSecret) {
    throw new Error('Shopify API credentials are not configured on the server.');
  }

  const form = new URLSearchParams({
    client_id: apiKey,
    client_secret: apiSecret,
    code,
    expiring: '1',
  });

  const res = await fetch(`https://${shop}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: form.toString(),
    cache: 'no-store',
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Shopify token exchange failed (${res.status}): ${body.slice(0, 160)}`);
  }

  const json = (await res.json()) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    scope?: string;
  };
  if (!json.access_token) {
    throw new Error('Shopify did not return an access_token.');
  }
  return {
    accessToken: json.access_token,
    refreshToken: json.refresh_token,
    expiresAt: typeof json.expires_in === 'number' ? Date.now() + json.expires_in * 1000 : undefined,
    scope: json.scope || '',
  };
}

export async function refreshShopifyToken(shop: string, refreshToken: string): Promise<ShopifyTokenResult> {
  const { apiKey, apiSecret } = getShopifyConfig();
  if (!apiKey || !apiSecret) {
    throw new Error('Shopify API credentials are not configured on the server.');
  }

  const form = new URLSearchParams({
    grant_type: 'refresh_token',
    client_id: apiKey,
    client_secret: apiSecret,
    refresh_token: refreshToken,
  });

  const res = await fetch(`https://${shop}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: form.toString(),
    cache: 'no-store',
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Shopify token refresh failed (${res.status}): ${body.slice(0, 160)}`);
  }

  const json = (await res.json()) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    scope?: string;
  };
  if (!json.access_token) {
    throw new Error('Shopify did not return a refreshed access_token.');
  }
  return {
    accessToken: json.access_token,
    refreshToken: json.refresh_token,
    expiresAt: typeof json.expires_in === 'number' ? Date.now() + json.expires_in * 1000 : undefined,
    scope: json.scope || '',
  };
}

const MATERIAL_TOKENS = [
  'merino wool',
  'wool',
  'organic cotton',
  'cotton',
  'leather',
  'stainless steel',
  'aluminum',
  'titanium',
  'silicone',
  'linen',
  'cashmere',
  'nylon',
  'polyester',
  'bamboo',
  'canvas',
  'ceramic',
  'glass',
  'wood',
  'fiberglass',
  'polycarbonate',
  'wax',
];

const USE_CASE_TOKENS = [
  'running',
  'hiking',
  'travel',
  'commute',
  'everyday',
  'office',
  'outdoor',
  'winter',
  'summer',
  'waterproof',
  'breathable',
  'snowboarding',
  'skiing',
  'gift',
  'portable',
];

function buildDeterministicEnrichment(node: {
  title: string;
  vendor: string;
  productType: string;
  description: string;
  tags: string[];
  variants: ShopifyAdminVariant[];
}): ProposedCartSpecMetafield[] {
  const combined = `${node.title} ${node.productType} ${node.tags.join(' ')} ${node.description}`.toLowerCase();
  const materials = MATERIAL_TOKENS.filter((t) => combined.includes(t));
  const useCases = USE_CASE_TOKENS.filter((t) => combined.includes(t));

  const cleanDesc = (node.description || '').replace(/\s+/g, ' ').trim();
  const baseSummary = cleanDesc
    ? cleanDesc.slice(0, 210)
    : `${node.title}${node.vendor ? ` by ${node.vendor}` : ''}${node.productType ? ` (${node.productType})` : ''}${
        node.tags.length ? ` — ${node.tags.slice(0, 4).join(', ')}` : ''
      }`;

  const missingBarcode = node.variants.some((v) => !(v.barcode || '').trim());
  const missingSku = node.variants.some((v) => !(v.sku || '').trim());
  const flags: string[] = [];
  if (missingBarcode) flags.push('missing_gtin_barcode');
  if (missingSku) flags.push('missing_sku');
  if (!cleanDesc) flags.push('thin_description');
  if (flags.length === 0) flags.push('agent_ready');

  const proposed: ProposedCartSpecMetafield[] = [
    {
      namespace: 'cartspec',
      key: 'agent_summary',
      type: 'single_line_text_field',
      value: baseSummary.slice(0, 240),
    },
    {
      namespace: 'cartspec',
      key: 'readiness_flags',
      type: 'single_line_text_field',
      value: flags.join(', '),
    },
  ];

  if (materials.length > 0) {
    proposed.push({
      namespace: 'cartspec',
      key: 'detected_materials',
      type: 'single_line_text_field',
      value: materials.slice(0, 6).join(', '),
    });
  }
  if (useCases.length > 0) {
    proposed.push({
      namespace: 'cartspec',
      key: 'use_cases',
      type: 'single_line_text_field',
      value: useCases.slice(0, 6).join(', '),
    });
  }

  return proposed;
}

const ADMIN_PRODUCTS_QUERY = `#graphql
query CartSpecAdminCatalog($first: Int!) {
  products(first: $first, sortKey: UPDATED_AT, reverse: true) {
    nodes {
      id
      handle
      title
      vendor
      productType
      status
      description
      tags
      metafields(first: 15) {
        nodes {
          namespace
          key
          value
          type
        }
      }
      variants(first: 10) {
        nodes {
          id
          sku
          barcode
          price
          inventoryQuantity
        }
      }
    }
  }
}
`;

export async function fetchShopifyAdminCatalog(shop: string, accessToken: string): Promise<ShopifyAdminCatalogReport> {
  const res = await fetch(`https://${shop}/admin/api/2025-10/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Access-Token': accessToken,
    },
    body: JSON.stringify({
      query: ADMIN_PRODUCTS_QUERY,
      variables: { first: 25 },
    }),
    cache: 'no-store',
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Shopify Admin GraphQL error (${res.status}): ${txt.slice(0, 200)}`);
  }

  const payload = (await res.json()) as {
    errors?: Array<{ message: string }>;
    data?: {
      products?: {
        nodes?: Array<{
          id: string;
          handle: string;
          title: string;
          vendor: string;
          productType: string;
          status: string;
          description: string;
          tags?: string[];
          metafields?: { nodes?: Array<{ namespace: string; key: string; value?: string; type?: string }> };
          variants?: { nodes?: Array<ShopifyAdminVariant> };
        }>;
      };
    };
  };

  if (payload.errors?.length) {
    throw new Error(payload.errors.map((e) => e.message).join('; '));
  }

  const nodes = payload.data?.products?.nodes || [];
  let activeCount = 0;
  let draftOrArchivedCount = 0;
  let missingBarcodeProducts = 0;
  let missingSkuProducts = 0;
  let thinDescriptions = 0;
  let zeroMetafieldsProducts = 0;
  let cartspecEnrichedProducts = 0;
  let pendingDiffProducts = 0;
  let scoreTotal = 0;

  const products: ShopifyAdminProductGap[] = nodes.map((node) => {
    if (node.status === 'ACTIVE') activeCount += 1;
    else draftOrArchivedCount += 1;

    const descChars = (node.description || '').trim().length;
    const metafieldNodes = node.metafields?.nodes || [];
    const cartspecMetafields: ExistingCartSpecMetafield[] = metafieldNodes
      .filter((m) => m.namespace === 'cartspec')
      .map((m) => ({
        namespace: m.namespace,
        key: m.key,
        value: m.value || '',
      }));

    if (cartspecMetafields.length > 0) cartspecEnrichedProducts += 1;

    const variants = node.variants?.nodes || [];
    const missingBarcodeVariants = variants.filter((v) => !(v.barcode || '').trim()).length;
    const missingSkuVariants = variants.filter((v) => !(v.sku || '').trim()).length;

    const proposedMetafields = buildDeterministicEnrichment({
      title: node.title,
      vendor: node.vendor || '',
      productType: node.productType || '',
      description: node.description || '',
      tags: node.tags || [],
      variants,
    });

    const hasPendingDiff = proposedMetafields.some(
      (pm) => !cartspecMetafields.some((em) => em.key === pm.key && em.value === pm.value),
    );
    if (hasPendingDiff) pendingDiffProducts += 1;

    const missingFields: string[] = [];
    if (descChars < 120) {
      thinDescriptions += 1;
      missingFields.push('rich_description');
    }
    if (!node.productType?.trim()) missingFields.push('product_type');
    if (variants.length > 0 && missingBarcodeVariants > 0) {
      missingBarcodeProducts += 1;
      missingFields.push('gtin_barcode');
    }
    if (variants.length > 0 && missingSkuVariants > 0) {
      missingSkuProducts += 1;
      missingFields.push('sku');
    }
    if (metafieldNodes.length === 0) {
      zeroMetafieldsProducts += 1;
      missingFields.push('metafields');
    }

    const checks = [
      descChars >= 120,
      Boolean(node.productType?.trim()),
      Boolean(node.vendor?.trim()),
      variants.length === 0 || missingBarcodeVariants === 0,
      variants.length === 0 || missingSkuVariants === 0,
      metafieldNodes.length > 0,
    ];
    const completenessPct = Math.round((checks.filter(Boolean).length / checks.length) * 100);
    scoreTotal += completenessPct;

    return {
      id: node.id,
      handle: node.handle,
      title: node.title,
      vendor: node.vendor || '',
      productType: node.productType || '',
      status: node.status,
      descriptionChars: descChars,
      metafieldCount: metafieldNodes.length,
      metafieldKeys: metafieldNodes.map((m) => `${m.namespace}.${m.key}`),
      cartspecMetafields,
      proposedMetafields,
      variantCount: variants.length,
      missingBarcodeVariants,
      missingSkuVariants,
      completenessPct,
      missingFields,
    };
  });

  return {
    shop,
    auditedAt: new Date().toISOString(),
    sampledProducts: products.length,
    summary: {
      activeCount,
      draftOrArchivedCount,
      missingBarcodeProducts,
      missingSkuProducts,
      thinDescriptions,
      zeroMetafieldsProducts,
      cartspecEnrichedProducts,
      pendingDiffProducts,
      averageAttributeScore: products.length ? Math.round(scoreTotal / products.length) : 0,
    },
    products,
  };
}

const METAFIELDS_SET_MUTATION = `#graphql
mutation CartSpecSetMetafields($metafields: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $metafields) {
    metafields {
      id
      namespace
      key
    }
    userErrors {
      field
      message
      code
    }
  }
}
`;

const METAFIELDS_DELETE_MUTATION = `#graphql
mutation CartSpecDeleteMetafields($metafields: [MetafieldIdentifierInput!]!) {
  metafieldsDelete(metafields: $metafields) {
    deletedMetafields {
      ownerId
      namespace
      key
    }
    userErrors {
      field
      message
    }
  }
}
`;

export async function applyShopifyMetafields(
  shop: string,
  accessToken: string,
  inputs: Array<{ ownerId: string; namespace: 'cartspec'; key: string; type: string; value: string }>,
): Promise<{ writtenCount: number; userErrors: string[] }> {
  let writtenCount = 0;
  const userErrors: string[] = [];

  for (let i = 0; i < inputs.length; i += 25) {
    const batch = inputs.slice(i, i + 25);
    const res = await fetch(`https://${shop}/admin/api/2025-10/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': accessToken,
      },
      body: JSON.stringify({
        query: METAFIELDS_SET_MUTATION,
        variables: { metafields: batch },
      }),
      cache: 'no-store',
    });

    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error(`Shopify metafieldsSet error (${res.status}): ${txt.slice(0, 180)}`);
    }

    const json = (await res.json()) as {
      errors?: Array<{ message: string }>;
      data?: {
        metafieldsSet?: {
          metafields?: Array<{ id: string }>;
          userErrors?: Array<{ message: string }>;
        };
      };
    };

    if (json.errors?.length) {
      userErrors.push(...json.errors.map((e) => e.message));
    }
    if (json.data?.metafieldsSet?.userErrors?.length) {
      userErrors.push(...json.data.metafieldsSet.userErrors.map((e) => e.message));
    }
    writtenCount += json.data?.metafieldsSet?.metafields?.length || 0;
  }

  return { writtenCount, userErrors };
}

export async function rollbackShopifyMetafields(
  shop: string,
  accessToken: string,
  identifiers: Array<{ ownerId: string; namespace: 'cartspec'; key: string }>,
): Promise<{ deletedCount: number; userErrors: string[] }> {
  let deletedCount = 0;
  const userErrors: string[] = [];

  for (let i = 0; i < identifiers.length; i += 25) {
    const batch = identifiers.slice(i, i + 25);
    const res = await fetch(`https://${shop}/admin/api/2025-10/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': accessToken,
      },
      body: JSON.stringify({
        query: METAFIELDS_DELETE_MUTATION,
        variables: { metafields: batch },
      }),
      cache: 'no-store',
    });

    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error(`Shopify metafieldsDelete error (${res.status}): ${txt.slice(0, 180)}`);
    }

    const json = (await res.json()) as {
      errors?: Array<{ message: string }>;
      data?: {
        metafieldsDelete?: {
          deletedMetafields?: Array<{ key: string } | null>;
          userErrors?: Array<{ message: string }>;
        };
      };
    };

    if (json.errors?.length) {
      userErrors.push(...json.errors.map((e) => e.message));
    }
    if (json.data?.metafieldsDelete?.userErrors?.length) {
      userErrors.push(...json.data.metafieldsDelete.userErrors.map((e) => e.message));
    }
    deletedCount += (json.data?.metafieldsDelete?.deletedMetafields || []).filter(Boolean).length;
  }

  return { deletedCount, userErrors };
}
