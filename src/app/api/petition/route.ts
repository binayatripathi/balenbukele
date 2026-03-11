import { NextResponse } from 'next/server';
import sql from '@/lib/db';

export async function GET() {
  try {
    const [row] = await sql`SELECT COUNT(*)::int AS count FROM petition_signatures`;
    return NextResponse.json({ count: row.count });
  } catch {
    return NextResponse.json({ count: 0 });
  }
}

export async function POST(req: Request) {
  try {
    const { name, email, country } = await req.json();
    if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 });

    // Upsert to avoid duplicates
    await sql`
      INSERT INTO petition_signatures (name, email, country)
      VALUES (${name || 'Anonymous'}, ${email}, ${country || 'Nepal'})
      ON CONFLICT (email) DO NOTHING
    `;
    const [row] = await sql`SELECT COUNT(*)::int AS count FROM petition_signatures`;
    return NextResponse.json({ success: true, count: row.count });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
