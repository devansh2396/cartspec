import dns from 'node:dns/promises';
import net from 'node:net';

const BLOCKED_HOSTNAMES = new Set([
  'localhost',
  'localhost.localdomain',
  'ip6-localhost',
  'ip6-loopback',
  'metadata.google.internal',
  '169.254.169.254',
]);

/**
 * Determine whether an IPv4 or IPv6 literal belongs to loopback, link-local, RFC1918, or reserved ranges.
 */
export function isPrivateOrReservedIp(ipRaw) {
  const ip = String(ipRaw || '').trim().toLowerCase();
  const ver = net.isIP(ip);
  if (ver === 4) {
    const parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    if (a >= 224) return true; // multicast/reserved
    return false;
  }
  if (ver === 6) {
    if (ip === '::' || ip === '::1') return true;
    if (ip.startsWith('fe80:') || ip.startsWith('fc') || ip.startsWith('fd')) return true;
    if (ip.startsWith('::ffff:')) return isPrivateOrReservedIp(ip.slice(7));
    return false;
  }
  return true;
}

/**
 * Normalize a store domain or URL strictly into an HTTPS origin/URL, blocking non-public hostnames and IP literals.
 */
export function normalizeStoreUrl(rawInput) {
  let candidate = String(rawInput || '').trim();
  if (!candidate) throw new Error('Please enter a store domain or URL (for example, allbirds.com).');
  if (!/^https?:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }
  const parsed = new URL(candidate);
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error('Only http and https storefront URLs are supported.');
  }
  const hostname = parsed.hostname.toLowerCase();
  if (
    !hostname ||
    BLOCKED_HOSTNAMES.has(hostname) ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname.endsWith('.localhost') ||
    !hostname.includes('.') ||
    net.isIP(hostname) !== 0
  ) {
    throw new Error(`Blocked non-public or IP-literal target host "${hostname}".`);
  }
  return new URL(`https://${hostname}${parsed.port ? `:${parsed.port}` : ''}`);
}

/**
 * Resolve DNS for hostname and reject if any resolved address falls inside private/reserved ranges.
 */
export async function assertPublicHostname(hostname) {
  const records = await dns.lookup(hostname, { all: true, verbatim: true });
  if (!records || records.length === 0) {
    throw new Error(`Could not resolve DNS for "${hostname}".`);
  }
  for (const rec of records) {
    if (isPrivateOrReservedIp(rec.address)) {
      throw new Error(`Resolved address "${rec.address}" for "${hostname}" is not publicly routable.`);
    }
  }
}

/**
 * Fetch a URL cleanly with SSRF redirect guards, per-request timeout, and byte-size cap.
 */
export async function safeFetchText(targetUrl, { timeoutMs = 8000, maxBytes = 1024 * 1024, accept = '*/*' } = {}) {
  let current = new URL(targetUrl);
  for (let hop = 0; hop <= 4; hop += 1) {
    const cleanOrigin = normalizeStoreUrl(current.toString());
    await assertPublicHostname(cleanOrigin.hostname);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let res;
    try {
      res = await fetch(current.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'CartSpec-AgenticAuditor/0.1 (+https://cartspec.vespori.com)',
          Accept: accept,
        },
      });
    } finally {
      clearTimeout(timer);
    }

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('location');
      if (!location) {
        return { ok: false, status: res.status, url: current.toString(), text: '' };
      }
      current = new URL(location, current);
      continue;
    }

    const reader = res.body?.getReader();
    if (!reader) {
      const text = await res.text();
      return { ok: res.ok, status: res.status, url: current.toString(), text: text.slice(0, maxBytes) };
    }

    const chunks = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        const remaining = value.subarray(0, Math.max(0, value.byteLength - (total - maxBytes)));
        if (remaining.byteLength > 0) chunks.push(remaining);
        await reader.cancel().catch(() => {});
        break;
      }
      chunks.push(value);
    }
    const text = Buffer.concat(chunks.map((c) => Buffer.from(c))).toString('utf8');
    return { ok: res.ok, status: res.status, url: current.toString(), text };
  }
  throw new Error('Too many redirects while inspecting storefront URL.');
}
