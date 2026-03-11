import { NextResponse } from 'next/server';

// Static leaderboard — "World's Bukele-Inspired Leaders"
const leaders = [
  { rank: 1, name: 'Balen Shah', country: 'Nepal 🇳🇵', role: 'PM-elect', score: 47, trend: '↑', note: 'Supermajority. Crypto policy. Ex-rapper. Bukele Mode: loading...' },
  { rank: 2, name: 'Nayib Bukele', country: 'El Salvador 🇸🇻', role: 'President', score: 100, trend: '—', note: 'The OG. Bitcoin legal tender. 95% homicide drop. The template.' },
  { rank: 3, name: 'Javier Milei', country: 'Argentina 🇦🇷', role: 'President', score: 72, trend: '↓', note: 'Chainsaw. Libertarian. Anti-establishment. Missing the crypto full send.' },
  { rank: 4, name: 'Patrick Zaki', country: 'Egypt 🇪🇬', role: 'Activist', score: 28, trend: '—', note: 'Youth energy, wrong system.' },
  { rank: 5, name: 'Bobi Wine', country: 'Uganda 🇺🇬', role: 'Opposition', score: 35, trend: '↑', note: 'Musician → politician. Exact archetype. Needs the win.' },
];

export async function GET() {
  return NextResponse.json({ leaders });
}
