'use client';
import { useState, useRef, useEffect, useCallback } from 'react';

const TEMPLATES = [
  {
    id: 'side-by-side',
    label: 'Side by Side',
    description: 'Bukele vs Balen split screen',
    render: (ctx: CanvasRenderingContext2D, top: string, bottom: string) => {
      const w = ctx.canvas.width, h = ctx.canvas.height;
      // Left side - Bukele gold
      const leftGrad = ctx.createLinearGradient(0, 0, w/2, h);
      leftGrad.addColorStop(0, '#150800');
      leftGrad.addColorStop(1, '#0a0500');
      ctx.fillStyle = leftGrad;
      ctx.fillRect(0, 0, w/2, h);
      // Right side - Balen green
      const rightGrad = ctx.createLinearGradient(w/2, 0, w, h);
      rightGrad.addColorStop(0, '#001508');
      rightGrad.addColorStop(1, '#000a03');
      ctx.fillStyle = rightGrad;
      ctx.fillRect(w/2, 0, w/2, h);
      // Center divider
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(w/2, 0); ctx.lineTo(w/2, h); ctx.stroke();
      // Labels
      ctx.font = 'bold 28px sans-serif';
      ctx.fillStyle = '#D4AF37';
      ctx.textAlign = 'center';
      ctx.fillText('🇸🇻 BUKELE', w/4, 60);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('🇳🇵 BALEN', 3*w/4, 60);
      // Scores
      ctx.font = 'bold 72px sans-serif';
      ctx.fillStyle = '#D4AF37';
      ctx.fillText('100', w/4, h/2 - 20);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('47', 3*w/4, h/2 - 20);
      ctx.font = '18px sans-serif';
      ctx.fillStyle = '#888';
      ctx.fillText('/ 100', w/4, h/2 + 20);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('& rising ↑', 3*w/4, h/2 + 20);
      // Top text
      if (top) {
        ctx.font = 'bold 22px sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        wrapText(ctx, top, w/2, 110, w - 60, 28);
      }
      // Bottom text
      if (bottom) {
        ctx.font = 'bold 22px sans-serif';
        ctx.fillStyle = '#D4AF37';
        wrapText(ctx, bottom, w/2, h - 60, w - 60, 28);
      }
    },
  },
  {
    id: 'bukele-mode',
    label: 'Bukele Mode: LOADING',
    description: 'Classic activation meme',
    render: (ctx: CanvasRenderingContext2D, top: string, bottom: string) => {
      const w = ctx.canvas.width, h = ctx.canvas.height;
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#0f0a00');
      grad.addColorStop(1, '#001508');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      // Grid lines
      ctx.strokeStyle = '#D4AF3715';
      ctx.lineWidth = 1;
      for (let i = 0; i < w; i += 40) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke(); }
      for (let i = 0; i < h; i += 40) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke(); }
      // Flag
      ctx.font = '64px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🇳🇵', w/2, h/2 - 80);
      // Main text
      ctx.font = 'bold 48px sans-serif';
      ctx.fillStyle = '#22c55e';
      ctx.fillText('BALEN SHAH', w/2, h/2);
      ctx.font = 'bold 32px sans-serif';
      ctx.fillStyle = '#D4AF37';
      ctx.fillText('BUKELE MODE:', w/2, h/2 + 50);
      // Loading bar
      const barW = w * 0.6, barX = (w - barW) / 2, barY = h/2 + 80;
      ctx.fillStyle = '#1a1a1a';
      ctx.beginPath(); ctx.roundRect(barX, barY, barW, 20, 10); ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.roundRect(barX, barY, barW * 0.47, 20, 10); ctx.fill();
      ctx.font = 'bold 16px sans-serif';
      ctx.fillStyle = '#22c55e';
      ctx.fillText('47% LOADED...', w/2, barY + 40);
      if (top) {
        ctx.font = 'bold 22px sans-serif';
        ctx.fillStyle = '#fff';
        wrapText(ctx, top, w/2, 60, w - 60, 28);
      }
      if (bottom) {
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#D4AF37';
        wrapText(ctx, bottom, w/2, h - 40, w - 60, 26);
      }
    },
  },
  {
    id: 'policy-drop',
    label: 'Policy Drop',
    description: 'Announce a bold policy',
    render: (ctx: CanvasRenderingContext2D, top: string, bottom: string) => {
      const w = ctx.canvas.width, h = ctx.canvas.height;
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, w, h);
      // Red accent bar top
      ctx.fillStyle = '#C41E3A';
      ctx.fillRect(0, 0, w, 8);
      // Gold accent bar bottom
      ctx.fillStyle = '#D4AF37';
      ctx.fillRect(0, h - 8, w, 8);
      // Breaking label
      ctx.fillStyle = '#C41E3A';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ BREAKING POLICY ⚡', w/2, 40);
      // Top text (headline)
      ctx.font = 'bold 36px sans-serif';
      ctx.fillStyle = '#ffffff';
      if (top) wrapText(ctx, top, w/2, 100, w - 80, 44);
      else {
        ctx.fillText('Nepal Announces', w/2, 100);
        ctx.fillText('Bitcoin Mining Reserve', w/2, 148);
      }
      // Divider
      ctx.strokeStyle = '#D4AF3740';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(80, h/2); ctx.lineTo(w-80, h/2); ctx.stroke();
      // Impact metrics
      const metrics = [['4×', 'Revenue vs exports'], ['$10B', 'Remittance savings'], ['83K MW', 'Hydro potential']];
      metrics.forEach(([val, label], i) => {
        const x = w/6 + (i * w/3);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = '#D4AF37';
        ctx.textAlign = 'center';
        ctx.fillText(val, x, h/2 + 50);
        ctx.font = '13px sans-serif';
        ctx.fillStyle = '#888';
        ctx.fillText(label, x, h/2 + 72);
      });
      // Bottom text
      if (bottom) {
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#22c55e';
        wrapText(ctx, bottom, w/2, h - 30, w - 80, 26);
      } else {
        ctx.font = '16px sans-serif';
        ctx.fillStyle = '#555';
        ctx.fillText('#BalenBukele #NepalBitcoin', w/2, h - 20);
      }
    },
  },
  {
    id: 'him-or-him',
    label: 'Him or Him',
    description: 'The choice is clear',
    render: (ctx: CanvasRenderingContext2D, top: string, bottom: string) => {
      const w = ctx.canvas.width, h = ctx.canvas.height;
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, w, h);
      ctx.font = 'bold 26px sans-serif';
      ctx.fillStyle = '#aaa';
      ctx.textAlign = 'center';
      ctx.fillText(top || 'Nepal needs a leader who will:', w/2, 50);
      // Two columns
      const items = [
        ['Bitcoin reserve', '₿ Mining hydro surplus', '⚡ Zero corrupt officials', '🎯 100-day action plan', '🌐 Digital economy now'],
        ['Accept IMF conditions', '🏦 Devalue the rupee', '🤝 Coalition dealmaking', '📋 5-year plan PDFs', '😴 Business as usual'],
      ];
      const colors = ['#22c55e', '#C41E3A'];
      const labels = ['✅ BALEN', '❌ OLD NEPAL'];
      items.forEach((col, ci) => {
        const xStart = ci === 0 ? 40 : w/2 + 20;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillStyle = colors[ci];
        ctx.textAlign = 'left';
        ctx.fillText(labels[ci], xStart, 100);
        ctx.font = '15px sans-serif';
        ctx.fillStyle = ci === 0 ? '#ccc' : '#666';
        col.forEach((item, ii) => ctx.fillText(item, xStart, 135 + ii * 30));
      });
      // Divider
      ctx.strokeStyle = '#2a2a2a';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(w/2, 85); ctx.lineTo(w/2, h - 60); ctx.stroke();
      if (bottom) {
        ctx.font = 'bold 18px sans-serif';
        ctx.fillStyle = '#D4AF37';
        ctx.textAlign = 'center';
        wrapText(ctx, bottom, w/2, h - 20, w - 60, 24);
      } else {
        ctx.font = '14px sans-serif';
        ctx.fillStyle = '#555';
        ctx.textAlign = 'center';
        ctx.fillText('#BalenBukele · balenbukele.com', w/2, h - 20);
      }
    },
  },
  {
    id: 'stat-card',
    label: 'Stat Card',
    description: 'Drop a powerful number',
    render: (ctx: CanvasRenderingContext2D, top: string, bottom: string) => {
      const w = ctx.canvas.width, h = ctx.canvas.height;
      const grad = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w/2);
      grad.addColorStop(0, '#1a0d00');
      grad.addColorStop(1, '#050500');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      // Glow circle
      const glow = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, 200);
      glow.addColorStop(0, '#D4AF3720');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      // Label
      ctx.font = 'bold 14px sans-serif';
      ctx.fillStyle = '#888';
      ctx.textAlign = 'center';
      ctx.fillText(top || 'Nepal Hydropower Potential', w/2, 60);
      // Big number
      ctx.font = 'bold 90px sans-serif';
      ctx.fillStyle = '#D4AF37';
      ctx.textAlign = 'center';
      ctx.fillText('83K', w/2, h/2 + 20);
      ctx.font = 'bold 28px sans-serif';
      ctx.fillStyle = '#aaa';
      ctx.fillText('MEGAWATTS', w/2, h/2 + 60);
      // Bottom context
      ctx.font = '16px sans-serif';
      ctx.fillStyle = '#22c55e';
      ctx.fillText(bottom || '5–8× Bhutan. All going to waste. Until now.', w/2, h - 40);
      ctx.font = '12px sans-serif';
      ctx.fillStyle = '#444';
      ctx.fillText('#BalenBukele · mining.buildersacademy.ai', w/2, h - 16);
    },
  },
];

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, currentY);
}

export default function MemePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    selectedTemplate.render(ctx, topText, bottomText);
  }, [selectedTemplate, topText, bottomText]);

  useEffect(() => { draw(); }, [draw]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `balenbukele-${selectedTemplate.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  const copyToClipboard = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      } catch {
        // fallback — just download
        download();
      }
    });
  };

  const SHARE_TAGS = '#BalenBukele #NepalsBukele #BukeleModeNepal';

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0a', color: '#f5f5f5' }}>

      {/* NAV */}
      <div style={{ background: '#0f0f0f', borderBottom: '1px solid #1a1a1a', padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="/" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#D4AF37', textDecoration: 'none', fontSize: 18 }}>
          ← BALEN BUKELE
        </a>
        <div style={{ fontSize: 13, color: '#555' }}>Meme Generator</div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>

        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ display: 'inline-block', background: '#D4AF3720', border: '1px solid #D4AF3740', borderRadius: 999, padding: '6px 16px', fontSize: 12, color: '#D4AF37', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>
            🔥 Spread the Word
          </div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 800, marginBottom: 12 }}>
            Meme <span style={{ color: '#D4AF37' }}>Generator</span>
          </h1>
          <p style={{ color: '#888', fontSize: 15 }}>Pick a template. Add your text. Drop it on every feed.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 32, alignItems: 'start' }}>

          {/* LEFT — Controls */}
          <div>
            {/* Template picker */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>Template</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {TEMPLATES.map(t => (
                  <button key={t.id} onClick={() => setSelectedTemplate(t)}
                    style={{
                      background: selectedTemplate.id === t.id ? '#1a0d00' : '#111',
                      border: `1px solid ${selectedTemplate.id === t.id ? '#D4AF37' : '#2a2a2a'}`,
                      borderRadius: 8,
                      padding: '10px 14px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.15s',
                    }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: selectedTemplate.id === t.id ? '#D4AF37' : '#ddd' }}>{t.label}</div>
                    <div style={{ fontSize: 12, color: '#666', marginTop: 2 }}>{t.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Text inputs */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>Customize Text</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div>
                  <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 4 }}>Top text</label>
                  <input
                    type="text"
                    value={topText}
                    onChange={e => setTopText(e.target.value)}
                    placeholder="Leave blank for default..."
                    style={{ width: '100%', background: '#111', border: '1px solid #2a2a2a', borderRadius: 6, padding: '10px 12px', color: '#f5f5f5', fontSize: 14, fontFamily: 'inherit' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 4 }}>Bottom text</label>
                  <input
                    type="text"
                    value={bottomText}
                    onChange={e => setBottomText(e.target.value)}
                    placeholder="Leave blank for default..."
                    style={{ width: '100%', background: '#111', border: '1px solid #2a2a2a', borderRadius: 6, padding: '10px 12px', color: '#f5f5f5', fontSize: 14, fontFamily: 'inherit' }}
                  />
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button onClick={download}
                style={{ background: '#C41E3A', color: 'white', border: 'none', borderRadius: 8, padding: '14px', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', transition: 'opacity 0.15s' }}>
                {downloaded ? '✅ Downloaded!' : '⬇️ Download PNG'}
              </button>
              <button onClick={copyToClipboard}
                style={{ background: '#1a1a1a', color: '#ddd', border: '1px solid #2a2a2a', borderRadius: 8, padding: '14px', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>
                📋 Copy to Clipboard
              </button>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('Nepal just got its Bukele. 🇳🇵⚡ ' + SHARE_TAGS + ' balenbukele.com')}`}
                target="_blank" rel="noopener noreferrer"
                style={{ background: '#000', color: '#fff', border: '1px solid #333', borderRadius: 8, padding: '14px', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, cursor: 'pointer', textDecoration: 'none', textAlign: 'center', display: 'block' }}>
                𝕏 Share on X/Twitter
              </a>
            </div>

            {/* Hashtag chips */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 11, color: '#555', marginBottom: 8 }}>Copy these tags:</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['#BalenBukele', '#NepalsBukele', '#BukeleModeNepal', '#NepalBitcoin', '#CleanNepal'].map(tag => (
                  <span key={tag}
                    onClick={() => navigator.clipboard?.writeText(tag)}
                    style={{ background: '#D4AF3715', border: '1px solid #D4AF3730', color: '#D4AF37', padding: '4px 10px', borderRadius: 999, fontSize: 12, cursor: 'pointer' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Canvas preview */}
          <div>
            <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>Preview</div>
            <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid #2a2a2a', position: 'relative' }}>
              <canvas
                ref={canvasRef}
                width={600}
                height={400}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <div style={{ marginTop: 10, fontSize: 12, color: '#444', textAlign: 'center' }}>
              600×400px · PNG · Free to share
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
