'use client';
import { useState, useEffect, useRef } from 'react';

const PARALLELS = [
  { balen: 'Mayor of Kathmandu (2022)', bukele: 'Mayor of San Salvador (2015)', icon: '🏛' },
  { balen: 'Won as total outsider — no party machine', bukele: 'Broke from FMLN, ran his own party', icon: '⚡' },
  { balen: 'Beat 4x PM Oli 68k–18k in his own seat', bukele: 'Won presidency with 53% first round', icon: '🗳' },
  { balen: 'RSP crypto policy + digital economy manifesto', bukele: 'Bitcoin legal tender — first country ever', icon: '₿' },
  { balen: 'Rapper with 1M+ IG followers', bukele: 'Meme king, TikTok/Twitter native', icon: '🎤' },
  { balen: 'Tore down encroachments, cleaned KTM streets', bukele: 'Mega-prison. 95% homicide drop. Zero tolerance.', icon: '💪' },
];

const POLICIES = [
  {
    id: 'anticorrupt',
    bukele: 'Arrested 40+ gang leaders, seized assets',
    nepal: 'Probe all political assets since 1990, seize illegally acquired wealth',
    impact: '+28 Bukele points | Corruption Index jumps 30 pts | Trust in govt 2x',
    icon: '⚖️',
  },
  {
    id: 'crypto',
    bukele: 'Bitcoin legal tender. Chivo wallet. BTC bonds.',
    nepal: 'Hydro-powered crypto mining reserve. Digital rupee. PayPal/Stripe integration.',
    impact: '+25 Bukele points | +$2B FDI projected | Nepal = crypto hub of South Asia',
    icon: '₿',
  },
  {
    id: 'prison',
    bukele: 'CECOT mega-prison. Mass arrests. Crime ↓95%.',
    nepal: 'Special anti-corruption court. Zero tolerance for repeat offenders.',
    impact: '+18 Bukele points | Homicide rate already low — target economic crime',
    icon: '🏗',
  },
  {
    id: 'digital',
    bukele: 'City-state vision. Digital government. Volcano energy.',
    nepal: 'Digital transparency dashboard. E-gov. Hydropower surplus exports.',
    impact: '+20 Bukele points | Govt efficiency +40% | Citizen trust milestone',
    icon: '🌐',
  },
];

const METER_DATA = [
  { category: 'Youth Populism', score: 85, description: 'Ex-rapper, 35yo, crushed 4x ex-PM' },
  { category: 'Anti-Establishment', score: 72, description: 'Supermajority, no dynasty, no machine' },
  { category: 'Infrastructure', score: 70, description: 'Transformed Kathmandu, scaling nationally' },
  { category: 'Anti-Corruption', score: 60, description: 'Asset probes + encroachment removals as mayor' },
  { category: 'Social Media', score: 65, description: '1M+ IG, direct-to-citizen, meme-native' },
  { category: 'Crypto & Digital', score: 55, description: 'RSP manifesto: national crypto + digital economy' },
  { category: 'Decisive Action', score: 30, description: 'Not yet in office — watch Day 1 moves' },
];

export default function Home() {
  const [petitionCount, setPetitionCount] = useState(4823);
  const [petitionForm, setPetitionForm]   = useState({ name: '', email: '', country: 'Nepal' });
  const [petitionDone, setPetitionDone]   = useState(false);
  const [petitionLoading, setPetitionLoading] = useState(false);
  const [activePolicyId, setActivePolicyId]   = useState<string | null>(null);
  const [timelineYear, setTimelineYear]        = useState(2026);
  const [meterVisible, setMeterVisible]        = useState(false);
  const meterRef = useRef<HTMLDivElement>(null);

  const overallScore = Math.round(
    METER_DATA.reduce((s, m) => s + m.score, 0) / METER_DATA.length
  );

  useEffect(() => {
    fetch('/api/petition').then(r => r.json()).then(d => {
      if (d.count > 0) setPetitionCount(4823 + d.count);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setMeterVisible(true); }, { threshold: 0.2 });
    if (meterRef.current) obs.observe(meterRef.current);
    return () => obs.disconnect();
  }, []);

  const submitPetition = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!petitionForm.email) return;
    setPetitionLoading(true);
    try {
      const res = await fetch('/api/petition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(petitionForm),
      });
      const data = await res.json();
      setPetitionCount(4823 + (data.count || 1));
      setPetitionDone(true);
    } catch {
      setPetitionDone(true);
    } finally {
      setPetitionLoading(false);
    }
  };

  const timelineEvents: Record<number, { balen: string; bukele: string }> = {
    2018: { bukele: 'Bukele elected Mayor of San Salvador (2015). Transforms city.', balen: 'Balen Shah: active rapper, building following, civil engineer.' },
    2019: { bukele: 'Bukele wins presidency with 53%. Shocks establishment.', balen: 'Kathmandu youth politics heating up. Old parties in crisis.' },
    2021: { bukele: 'Bitcoin becomes legal tender in El Salvador. World watches.', balen: 'Balen announces Kathmandu mayoral run as independent.' },
    2022: { bukele: 'CECOT mega-prison opens. Homicide rate craters 95%.', balen: 'Balen WINS Kathmandu mayoralty. Encroachment removals begin immediately.' },
    2024: { bukele: 'Re-elected president with 83%. Untouchable.', balen: 'RSP sweeps local elections. National surge begins. Gen Z protests topple old guard.' },
    2025: { bukele: 'El Salvador: crime capital → safest country in hemisphere.', balen: 'Gen Z revolution. Old parties collapse. RSP supermajority incoming.' },
    2026: { bukele: 'Template for the world. Every reformer studies El Salvador.', balen: 'March 5: RSP supermajority. Beat Oli 68k–18k in his own seat. Bukele Mode: loading.' },
  };

  const years = Object.keys(timelineEvents).map(Number).sort();

  return (
    <main style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>

      {/* ── HERO ───────────────────────────── */}
      <section style={{ background: 'linear-gradient(180deg, #0f0a00 0%, #0a0a0a 100%)', padding: '80px 24px 60px', textAlign: 'center' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div className="fade-up fade-up-1" style={{ display: 'inline-block', background: '#D4AF3720', border: '1px solid #D4AF3740', borderRadius: 999, padding: '6px 16px', fontSize: 12, color: '#D4AF37', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 24 }}>
            🇳🇵 Fan Movement · Not Official
          </div>
          
          {/* Split-screen */}
          <div className="fade-up fade-up-2" style={{ display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'stretch', marginBottom: 32, borderRadius: 16, overflow: 'hidden', border: '1px solid #D4AF3740' }}>
            <div style={{ flex: 1, background: '#150800', padding: '28px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: '#888', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>El Salvador 🇸🇻</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(22px, 4vw, 36px)', fontWeight: 800, color: '#D4AF37' }}>BUKELE</div>
              <div style={{ fontSize: 13, color: '#aaa', marginTop: 4 }}>The OG. Score: 100/100</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 8px', color: '#D4AF37', fontFamily: 'Syne', fontWeight: 800, fontSize: 24 }}>=</div>
            <div style={{ flex: 1, background: '#001508', padding: '28px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: '#888', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>Nepal 🇳🇵</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(22px, 4vw, 36px)', fontWeight: 800, color: '#22c55e' }}>BALEN</div>
              <div style={{ fontSize: 13, color: '#aaa', marginTop: 4 }}>PM-elect. Score: {overallScore}/100</div>
            </div>
          </div>

          <h1 className="fade-up fade-up-3" style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px, 6vw, 60px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
            Nepal just got<br />
            <span style={{ color: '#D4AF37' }}>its Bukele.</span>
          </h1>
          <p className="fade-up fade-up-4" style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: '#aaa', lineHeight: 1.6, marginBottom: 32, maxWidth: 560, margin: '0 auto 32px' }}>
            March 5, 2026. Balen Shah crushed a 4-time ex-PM in his own constituency — 68k vs 18k. 
            Ex-rapper. Ex-mayor. Anti-corruption crusader. Crypto policy in the manifesto. 
            The template exists. The iron is hot.
          </p>
          <div className="fade-up fade-up-5" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#petition" style={{ background: '#C41E3A', color: 'white', padding: '14px 28px', borderRadius: 8, fontFamily: 'Syne', fontWeight: 700, fontSize: 15, textDecoration: 'none', display: 'inline-block' }}>
              Sign the Petition →
            </a>
            <a href="#meter" style={{ background: '#D4AF3720', border: '1px solid #D4AF3740', color: '#D4AF37', padding: '14px 28px', borderRadius: 8, fontFamily: 'Syne', fontWeight: 700, fontSize: 15, textDecoration: 'none', display: 'inline-block' }}>
              Bukele Meter ⚡
            </a>
            <a href="/meme" style={{ background: '#22c55e20', border: '1px solid #22c55e40', color: '#22c55e', padding: '14px 28px', borderRadius: 8, fontFamily: 'Syne', fontWeight: 700, fontSize: 15, textDecoration: 'none', display: 'inline-block' }}>
              🔥 Meme Generator
            </a>
          </div>
        </div>
      </section>

      {/* ── BUKELE SIMILARITY METER ─────────── */}
      <section id="meter" ref={meterRef} style={{ padding: '80px 24px', background: '#0d0d0d' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontSize: 11, color: '#888', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>Live Tracker</div>
            <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 800 }}>
              Bukele Similarity<br /><span style={{ color: '#D4AF37' }}>Meter™</span>
            </h2>
          </div>

          {/* Big score dial */}
          <div className="meter-glow" style={{ background: 'linear-gradient(135deg, #1a1200, #0a1a00)', border: '2px solid #D4AF3740', borderRadius: 20, padding: '40px 24px', textAlign: 'center', marginBottom: 40, position: 'relative' }}>
            <div style={{ fontSize: 'clamp(64px, 12vw, 100px)', fontFamily: 'Syne', fontWeight: 800, lineHeight: 1, color: '#D4AF37' }}>{overallScore}</div>
            <div style={{ fontSize: 18, color: '#aaa', marginTop: 4 }}>/ 100</div>
            <div style={{ fontSize: 14, color: '#888', marginTop: 8 }}>Updated: March 11, 2026 · Pre-inauguration</div>
            <div style={{ marginTop: 20, height: 8, background: '#1a1a1a', borderRadius: 999, overflow: 'hidden' }}>
              {meterVisible && (
                <div className="meter-bar" style={{ 
                  '--target-width': `${overallScore}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #D4AF37, #22c55e)',
                  borderRadius: 999,
                  width: 0,
                } as React.CSSProperties} />
              )}
            </div>
          </div>

          {/* Breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {METER_DATA.map((m, i) => (
              <div key={m.category} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 140, fontSize: 13, color: '#ccc', flexShrink: 0 }}>{m.category}</div>
                <div style={{ flex: 1, height: 6, background: '#1a1a1a', borderRadius: 999, overflow: 'hidden' }}>
                  {meterVisible && (
                    <div className="meter-bar" style={{
                      '--target-width': `${m.score}%`,
                      height: '100%',
                      background: m.score >= 70 ? '#22c55e' : m.score >= 50 ? '#D4AF37' : '#C41E3A',
                      borderRadius: 999,
                      width: 0,
                      animationDelay: `${i * 0.1}s`,
                    } as React.CSSProperties} />
                  )}
                </div>
                <div style={{ width: 36, textAlign: 'right', fontSize: 13, fontWeight: 700, color: m.score >= 70 ? '#22c55e' : m.score >= 50 ? '#D4AF37' : '#C41E3A', flexShrink: 0 }}>{m.score}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24, padding: 16, background: '#0a0a0a', borderRadius: 10, border: '1px solid #2a2a2a', fontSize: 13, color: '#888', textAlign: 'center' }}>
            Score updates weekly based on Balen's policy moves. Watch Day 1.
          </div>
        </div>
      </section>

      {/* ── PARALLELS ───────────────────────── */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(24px, 4vw, 42px)', fontWeight: 800 }}>
              The Parallels Are<br /><span style={{ color: '#C41E3A' }}>Undeniable</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {PARALLELS.map((p, i) => (
              <div key={i} className="card" style={{ transition: 'border-color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = '#D4AF3760')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}>
                <div style={{ fontSize: 28, marginBottom: 16 }}>{p.icon}</div>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Balen 🇳🇵</div>
                  <div style={{ fontSize: 14, color: '#22c55e', fontWeight: 500 }}>{p.balen}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Bukele 🇸🇻</div>
                  <div style={{ fontSize: 14, color: '#D4AF37', fontWeight: 500 }}>{p.bukele}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE TIMELINE ─────────────── */}
      <section style={{ padding: '80px 24px', background: '#0d0d0d' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(24px, 4vw, 42px)', fontWeight: 800 }}>
              Parallel <span style={{ color: '#D4AF37' }}>Timeline</span>
            </h2>
            <p style={{ color: '#888', marginTop: 8 }}>Drag to explore their journeys side by side</p>
          </div>

          {/* Year slider */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              {years.map(y => (
                <span key={y} style={{ fontSize: 12, color: y === timelineYear ? '#D4AF37' : '#555', fontWeight: y === timelineYear ? 700 : 400, cursor: 'pointer' }}
                  onClick={() => setTimelineYear(y)}>{y}</span>
              ))}
            </div>
            <input type="range" min={years[0]} max={years[years.length - 1]} value={timelineYear}
              onChange={e => setTimelineYear(Number(e.target.value))}
              step={1}
              style={{ width: '100%', accentColor: '#D4AF37', cursor: 'pointer' }} />
          </div>

          {timelineEvents[timelineYear] && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="card" style={{ borderColor: '#D4AF3740', background: '#150800' }}>
                <div style={{ fontSize: 11, color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Bukele 🇸🇻 · {timelineYear}</div>
                <p style={{ fontSize: 14, color: '#ddd', lineHeight: 1.6 }}>{timelineEvents[timelineYear].bukele}</p>
              </div>
              <div className="card" style={{ borderColor: '#22c55e40', background: '#001508' }}>
                <div style={{ fontSize: 11, color: '#22c55e', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Balen 🇳🇵 · {timelineYear}</div>
                <p style={{ fontSize: 14, color: '#ddd', lineHeight: 1.6 }}>{timelineEvents[timelineYear].balen}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── POLICY SIMULATOR ─────────────────── */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(24px, 4vw, 42px)', fontWeight: 800 }}>
              Policy <span style={{ color: '#C41E3A' }}>Simulator</span>
            </h2>
            <p style={{ color: '#888', marginTop: 8 }}>Click a Bukele policy — see Nepal's projected outcome</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {POLICIES.map(p => (
              <div key={p.id} onClick={() => setActivePolicyId(activePolicyId === p.id ? null : p.id)}
                style={{ background: activePolicyId === p.id ? '#1a0d00' : '#111', border: `1px solid ${activePolicyId === p.id ? '#D4AF3780' : '#2a2a2a'}`, borderRadius: 12, padding: '20px 24px', cursor: 'pointer', transition: 'all 0.2s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span style={{ fontSize: 24 }}>{p.icon}</span>
                    <div>
                      <div style={{ fontSize: 11, color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 2 }}>Bukele did it</div>
                      <div style={{ fontSize: 14, color: '#ddd' }}>{p.bukele}</div>
                    </div>
                  </div>
                  <span style={{ color: '#555', fontSize: 20, flexShrink: 0 }}>{activePolicyId === p.id ? '▲' : '▼'}</span>
                </div>
                {activePolicyId === p.id && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #2a2a2a' }}>
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontSize: 11, color: '#22c55e', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Nepal equivalent</div>
                      <div style={{ fontSize: 14, color: '#aaa' }}>{p.nepal}</div>
                    </div>
                    <div style={{ background: '#D4AF3715', border: '1px solid #D4AF3730', borderRadius: 8, padding: '12px 16px', fontSize: 13, color: '#D4AF37' }}>
                      🎯 Projected Impact: {p.impact}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERBOARD ──────────────────────── */}
      <section style={{ padding: '80px 24px', background: '#0d0d0d' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(24px, 4vw, 42px)', fontWeight: 800 }}>
              World's <span style={{ color: '#D4AF37' }}>Bukele-Inspired</span><br />Leaders
            </h2>
          </div>
          {[
            { rank: 1, name: 'Balen Shah', country: 'Nepal 🇳🇵', role: 'PM-elect', score: overallScore, note: 'Supermajority. Crypto policy. Ex-rapper. Bukele Mode: loading...', color: '#22c55e' },
            { rank: 2, name: 'Nayib Bukele', country: 'El Salvador 🇸🇻', role: 'President', score: 100, note: 'The OG. Bitcoin legal tender. 95% homicide drop.', color: '#D4AF37' },
            { rank: 3, name: 'Javier Milei', country: 'Argentina 🇦🇷', role: 'President', score: 72, note: 'Chainsaw. Anti-establishment. Missing the crypto full send.', color: '#aaa' },
            { rank: 4, name: 'Bobi Wine', country: 'Uganda 🇺🇬', role: 'Opposition', score: 35, note: 'Musician → politician archetype. Needs the win.', color: '#555' },
          ].map((l) => (
            <div key={l.rank} className="card" style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 20, border: l.rank === 1 ? '1px solid #22c55e40' : '1px solid #2a2a2a', background: l.rank === 1 ? '#001508' : '#111' }}>
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 28, color: l.color, width: 40, textAlign: 'center', flexShrink: 0 }}>#{l.rank}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 2 }}>
                  <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 16 }}>{l.name}</span>
                  <span style={{ fontSize: 12, color: '#888' }}>{l.country} · {l.role}</span>
                </div>
                <div style={{ fontSize: 13, color: '#aaa' }}>{l.note}</div>
              </div>
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 22, color: l.color, flexShrink: 0 }}>{l.score}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PETITION ─────────────────────────── */}
      <section id="petition" style={{ padding: '80px 24px', background: 'linear-gradient(180deg, #0a0a0a, #0f0800)' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: '#C41E3A', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 16 }}>🔥 100K Signatures Goal</div>
          <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(24px, 5vw, 48px)', fontWeight: 800, marginBottom: 16 }}>
            Balen — Activate<br /><span style={{ color: '#D4AF37' }}>Full Bukele Mode</span>
          </h2>
          <p style={{ color: '#888', marginBottom: 32, lineHeight: 1.6 }}>
            Pass an anti-corruption task force. Nationalize illegally acquired assets. Launch a crypto bill. 
            Build a digital transparency dashboard. Do it in 100 days. The world is watching.
          </p>

          {/* Progress bar */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13 }}>
              <span style={{ color: '#D4AF37', fontWeight: 700 }}>{petitionCount.toLocaleString()} signed</span>
              <span style={{ color: '#555' }}>Goal: 100,000</span>
            </div>
            <div style={{ height: 8, background: '#1a1a1a', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${Math.min((petitionCount / 100000) * 100, 100)}%`, background: 'linear-gradient(90deg, #C41E3A, #D4AF37)', borderRadius: 999, transition: 'width 0.6s ease' }} />
            </div>
          </div>

          {petitionDone ? (
            <div style={{ background: '#001508', border: '1px solid #22c55e40', borderRadius: 12, padding: 32 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>✅</div>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 20, color: '#22c55e' }}>You're on the wall.</div>
              <div style={{ color: '#aaa', marginTop: 8 }}>Share this with everyone. Nepal's Bukele era starts now.</div>
              <div style={{ marginTop: 20, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                {['#BalenBukele', '#NepalsBukele', '#BukeleModeNepal'].map(tag => (
                  <span key={tag} style={{ background: '#D4AF3720', border: '1px solid #D4AF3740', color: '#D4AF37', padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600 }}>{tag}</span>
                ))}
              </div>
            </div>
          ) : (
            <form onSubmit={submitPetition} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input type="text" placeholder="Your name (optional)" value={petitionForm.name}
                onChange={e => setPetitionForm(f => ({ ...f, name: e.target.value }))}
                style={{ background: '#111', border: '1px solid #2a2a2a', borderRadius: 8, padding: '12px 16px', color: '#f5f5f5', fontSize: 15, fontFamily: 'Inter Tight, sans-serif' }} />
              <input type="email" placeholder="Email address *" required value={petitionForm.email}
                onChange={e => setPetitionForm(f => ({ ...f, email: e.target.value }))}
                style={{ background: '#111', border: '1px solid #2a2a2a', borderRadius: 8, padding: '12px 16px', color: '#f5f5f5', fontSize: 15, fontFamily: 'Inter Tight, sans-serif' }} />
              <select value={petitionForm.country} onChange={e => setPetitionForm(f => ({ ...f, country: e.target.value }))}
                style={{ background: '#111', border: '1px solid #2a2a2a', borderRadius: 8, padding: '12px 16px', color: '#f5f5f5', fontSize: 15, fontFamily: 'Inter Tight, sans-serif' }}>
                {['Nepal', 'India', 'USA', 'UK', 'Australia', 'Canada', 'Germany', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button type="submit" disabled={petitionLoading}
                style={{ background: petitionLoading ? '#555' : '#C41E3A', color: 'white', padding: '14px 28px', borderRadius: 8, fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, border: 'none', cursor: petitionLoading ? 'not-allowed' : 'pointer', transition: 'background 0.2s' }}>
                {petitionLoading ? 'Signing...' : '🔥 Sign — Demand Bukele Mode'}
              </button>
              <p style={{ fontSize: 12, color: '#555' }}>No spam. Email used only to prevent duplicate signatures.</p>
            </form>
          )}
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────── */}
      <footer style={{ padding: '40px 24px', borderTop: '1px solid #1a1a1a', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 20, color: '#D4AF37', marginBottom: 8 }}>BALENBUKELE.COM</div>
        <p style={{ color: '#555', fontSize: 13, marginBottom: 16 }}>Fan movement · Not affiliated with Balen Shah or any political party · Results over red tape</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
          <a href="/meme" style={{ background: '#22c55e20', border: '1px solid #22c55e40', color: '#22c55e', padding: '8px 20px', borderRadius: 999, fontFamily: 'Syne', fontWeight: 700, fontSize: 13, textDecoration: 'none' }}>🔥 Meme Generator</a>
          <a href="#meter" style={{ color: '#D4AF37', fontSize: 13, textDecoration: 'none' }}>Bukele Meter</a>
          <a href="#petition" style={{ color: '#C41E3A', fontSize: 13, textDecoration: 'none' }}>Sign Petition</a>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          {['@BalenBukele', '#NepalsBukele', '#BukeleModeNepal', '#CleanNepal2026', '#HimalayanBukele'].map(tag => (
            <span key={tag} style={{ fontSize: 12, color: '#444' }}>{tag}</span>
          ))}
        </div>
      </footer>

    </main>
  );
}
