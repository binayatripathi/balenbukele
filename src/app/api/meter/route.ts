import { NextResponse } from 'next/server';
import sql from '@/lib/db';

export async function GET() {
  try {
    const rows = await sql`
      SELECT category, score, description, updated_at
      FROM bukele_meter
      ORDER BY category ASC
    `;
    const total = rows.reduce((sum, r) => sum + Number(r.score), 0);
    const avg = rows.length ? Math.round(total / rows.length) : 47;
    return NextResponse.json({ score: avg, breakdown: rows });
  } catch {
    // Return seed data if DB not ready
    return NextResponse.json({
      score: 47,
      breakdown: [
        { category: 'Anti-Corruption', score: 60, description: 'Asset probe orders + encroachment removals as mayor' },
        { category: 'Crypto & Digital Economy', score: 55, description: 'RSP manifesto includes national crypto policy + digital-first economy' },
        { category: 'Youth Populism', score: 85, description: 'Ex-rapper, 35yo, crushed 4x ex-PM in his own constituency' },
        { category: 'Infrastructure', score: 70, description: 'Transformed Kathmandu streets — now scaling nationally' },
        { category: 'Anti-Establishment', score: 72, description: 'Independent → national supermajority. No dynasty, no party machine' },
        { category: 'Social Media Mastery', score: 65, description: '1M+ IG, direct-to-citizen, meme-native communication style' },
        { category: 'Decisive Action', score: 30, description: 'Not yet in office — watch Day 1 moves' },
      ]
    });
  }
}

export async function PUT(req: Request) {
  try {
    const { category, score, description } = await req.json();
    await sql`
      INSERT INTO bukele_meter (category, score, description, updated_at)
      VALUES (${category}, ${score}, ${description}, now())
      ON CONFLICT (category) DO UPDATE SET score = ${score}, description = ${description}, updated_at = now()
    `;
    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
