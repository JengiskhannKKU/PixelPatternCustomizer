'use client';
import { useState, useEffect } from 'react';
import { Pattern, Palette } from '@/types';
import { fetchPalettes } from '@/lib/api';
import PixelCanvas from '@/components/PixelCanvas';
import Link from 'next/link';

// Fallback mock patterns for when backend is offline
const MOCK_PATTERNS: Pattern[] = [
  {
    id: 'pat1', name: 'ลายขิดนาคสะดุ้ง', name_en: 'Nak Sadung Pattern',
    community_id: 'c1', community: 'ชุมชนทอผ้าบ้านนาหว้า',
    tags: ['นาคสะดุ้ง', 'ขิด'], pixelGrid: 'geometric',
    colors_natural: ['#8B4513','#D2691E','#F4A460','#FFF8DC','#2F4F4F'],
    story: { history: '', weaving_method: '', weaver: { name: '', age: 0, experience: '', avatar: '' } },
  },
];

const MOCK_PALETTES: Palette[] = [
  { id: 'p1', name: 'Earth Minimal', colors: ['#F5F0E8','#C9B99A','#8B7355','#5C4A32','#2C2416'], description: 'โทนดินเผา' },
  { id: 'p2', name: 'Neon Lanna', colors: ['#FF006E','#FB5607','#FFBE0B','#3A86FF','#8338EC'], description: 'นีออนสดใส', ai_recommended: true },
  { id: 'p3', name: 'Muted Forest', colors: ['#8FBC8F','#6B8F71','#4A7C59','#2E5B3E','#1A3A27'], description: 'เขียวป่า' },
  { id: 'p4', name: 'Royal Gold', colors: ['#FFF8E7','#F0D060','#D4A017','#A07010','#6B4A0A'], description: 'ทองคำหลวง', ai_recommended: true },
  { id: 'p5', name: 'Cyber Indigo', colors: ['#E8E0FF','#9B72CF','#6A3DE8','#3D0099','#1A0044'], description: 'ม่วงครามดิจิทัล' },
  { id: 'p6', name: 'Sakura Bloom', colors: ['#FFF0F3','#FFCCD5','#FF85A1','#E05080','#8B1E3F'], description: 'ชมพูซากุระ' },
];

export default function ColorRemapPage() {
  const [pattern, setPattern] = useState<Pattern | null>(null);
  const [palettes, setPalettes] = useState<Palette[]>([]);
  const [selectedPalette, setSelectedPalette] = useState<Palette | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load pattern from previous step
    const stored = sessionStorage.getItem('selectedPattern');
    const p: Pattern = stored ? JSON.parse(stored) : MOCK_PATTERNS[0];
    setPattern(p);

    fetchPalettes(p.id).then((res) => {
      const data = res.data || MOCK_PALETTES;
      setPalettes(data);
      setLoading(false);
    }).catch(() => {
      setPalettes(MOCK_PALETTES);
      setLoading(false);
    });
  }, []);

  const handleSelectPalette = (pal: Palette) => {
    setSelectedPalette(pal);
    if (pattern) {
      const updated = { ...pattern, colors_natural: pal.colors };
      sessionStorage.setItem('selectedPattern', JSON.stringify(updated));
      sessionStorage.setItem('selectedPalette', JSON.stringify(pal));
    }
  };

  const activeColors = selectedPalette?.colors || pattern?.colors_natural || [];

  return (
    <div className="container section">
      {/* Step indicator */}
      <div className="step-bar" style={{ marginBottom: '40px', maxWidth: '480px' }}>
        <div className="step-item">
          <div className="step-num done">✓</div>
          <span className="step-label done">Mix & Match</span>
        </div>
        <div className="step-connector done" />
        <div className="step-item">
          <div className="step-num active">2</div>
          <span className="step-label active">ปรับสี</span>
        </div>
        <div className="step-connector" />
        <div className="step-item">
          <div className="step-num">3</div>
          <span className="step-label">Export</span>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>🌈 ปรับ Color Palette</h1>
        <p className="thai">เลือก palette สมัยใหม่ หรือใช้ที่ AI แนะนำ</p>
      </div>

      <div className="grid-2" style={{ gap: '32px', alignItems: 'start' }}>
        {/* Left: Pattern preview */}
        <div>
          <div className="card" style={{ padding: '28px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Preview แบบ Real-time
            </p>
            {pattern && (
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                <PixelCanvas
                  pixelGrid={pattern.pixelGrid}
                  colors={activeColors}
                  size={280}
                />
              </div>
            )}
            {pattern && (
              <>
                <h3 style={{ marginBottom: '6px' }}>{pattern.name}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{pattern.community}</p>
              </>
            )}
            {/* Current palette strip */}
            {activeColors.length > 0 && (
              <div style={{ marginTop: '16px' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                  {selectedPalette ? `"${selectedPalette.name}"` : 'สีธรรมชาติดั้งเดิม'}
                </p>
                <div className="palette-strip" style={{ height: '28px', borderRadius: '6px' }}>
                  {activeColors.map((c, i) => (
                    <div key={i} style={{ flex: 1, background: c }} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Palette picker */}
        <div>
          <div className="flex gap-2" style={{ alignItems: 'center', marginBottom: '16px' }}>
            <h3>Color Palettes</h3>
            <span className="ai-chip">AI แนะนำ</span>
          </div>

          {loading ? (
            <div className="flex-col gap-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton" style={{ height: '72px', borderRadius: '12px' }} />
              ))}
            </div>
          ) : (
            <div className="flex-col gap-3">
              {palettes.map(pal => (
                <div
                  key={pal.id}
                  onClick={() => handleSelectPalette(pal)}
                  style={{
                    background: selectedPalette?.id === pal.id
                      ? 'rgba(240,192,64,0.08)'
                      : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${selectedPalette?.id === pal.id ? 'var(--gold)' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: '12px',
                    padding: '14px 16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  <div className="flex-between" style={{ marginBottom: '8px' }}>
                    <div className="flex gap-2" style={{ alignItems: 'center' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{pal.name}</span>
                      {pal.ai_recommended && <span className="ai-chip">✦ AI Pick</span>}
                      {selectedPalette?.id === pal.id && <span className="badge">✓ เลือก</span>}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{pal.description}</span>
                  </div>
                  <div className="flex gap-2" style={{ alignItems: 'center' }}>
                    <div className="palette-strip" style={{ height: '24px', borderRadius: '4px' }}>
                      {pal.colors.map((c, i) => (
                        <div key={i} style={{ flex: 1, background: c }} />
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Reset to original */}
              <button
                className="btn btn-ghost btn-sm"
                style={{ width: '100%', marginTop: '4px' }}
                onClick={() => setSelectedPalette(null)}
              >
                ↩ กลับใช้สีธรรมชาติดั้งเดิม
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Continue CTA */}
      <div style={{
        position: 'sticky', bottom: '24px', marginTop: '32px',
        background: 'rgba(16,13,32,0.95)',
        backdropFilter: 'blur(16px)',
        border: '1px solid var(--border-hover)',
        borderRadius: '16px',
        padding: '16px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px',
        boxShadow: 'var(--shadow-gold)',
      }}>
        <div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2px' }}>
            Palette ที่เลือก:
          </p>
          <strong>{selectedPalette ? selectedPalette.name : 'สีธรรมชาติดั้งเดิม'}</strong>
        </div>
        <div className="flex gap-3">
          <Link href="/mix-match" className="btn btn-ghost">← ย้อนกลับ</Link>
          <Link href="/export" className="btn btn-gold">ขั้นต่อไป: Export →</Link>
        </div>
      </div>
    </div>
  );
}
