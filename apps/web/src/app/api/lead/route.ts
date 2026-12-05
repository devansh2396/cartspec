import { NextResponse } from 'next/server';
import { CONTACT_EMAIL } from '@/lib/site';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (raw.length > 8192) {
      return NextResponse.json({ error: 'Request payload exceeds 8 KB cap.' }, { status: 413 });
    }
    const body = JSON.parse(raw) as {
      email?: string;
      storeUrl?: string;
      plan?: string;
      skuCount?: string;
      companyWebsite?: string;
    };

    if (body.companyWebsite && String(body.companyWebsite).trim().length > 0) {
      return NextResponse.json({ ok: true, message: 'Request received cleanly.' });
    }

    const email = String(body.email || '').trim().toLowerCase();
    const storeUrl = String(body.storeUrl || '').trim().slice(0, 200);
    const plan = String(body.plan || 'pro').trim().slice(0, 40);
    const skuCount = String(body.skuCount || '').trim().slice(0, 40);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid work or store email.' }, { status: 400 });
    }

    const record = {
      id: `lead_${Date.now()}`,
      email,
      storeUrl,
      plan,
      skuCount,
      createdAt: new Date().toISOString(),
    };

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      await fetch(`https://blob.vercel-storage.com/cartspec-leads/${record.id}.json`, {
        method: 'PUT',
        headers: {
          authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`,
          'content-type': 'application/json',
          'x-api-version': '7',
        },
        body: JSON.stringify(record),
      }).catch(() => {});
    }

    console.info('[cartspec-lead]', JSON.stringify(record));

    return NextResponse.json({
      ok: true,
      message: `Founding ${plan.toUpperCase()} onboarding request recorded for ${email}. We will send your full catalog enrichment diff from ${CONTACT_EMAIL}.`,
    });
  } catch {
    return NextResponse.json({ error: 'Could not process request.' }, { status: 400 });
  }
}
