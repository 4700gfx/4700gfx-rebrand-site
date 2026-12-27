// Receives the site's forms and passes them to Formspree, which emails them to 4700 GFX.
// Uses FORMSPREE_FORM_ID from Vercel when set; otherwise the 4700 GFX site form (mldrwalo, sent by Shekelton Dec 27).
import { NextResponse } from 'next/server';
import { cleanLead } from '../../lib/lead';

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: 'bad_json' }, { status: 400 }); }
  const lead = cleanLead(body);
  if (!lead.ok) return NextResponse.json({ ok: false, error: lead.error }, { status: lead.status });
  if (lead.spam) return NextResponse.json({ ok: true }); // quietly drop bot submissions

  const id = process.env.FORMSPREE_FORM_ID || 'mldrwalo';
  if (!id) return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });

  const r = await fetch(`https://formspree.io/f/${encodeURIComponent(id)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(lead.payload),
  });
  if (!r.ok) return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
