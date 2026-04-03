'use client';
import { useState, useEffect } from 'react';
import { Pattern, Palette } from '@/types';
import { exportPattern } from '@/lib/api';
import PixelCanvas from '@/components/PixelCanvas';
import Link from 'next/link';

interface Toast { message: string; type: 'success' | 'error'; }

export default function ExportPage() {
  const [pattern, setPattern] = useState<Pattern | null>(null);
  const [palette, setPalette] = useState<Palette | null>(null);
  const [exporting, setExporting] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    const sp = sessionStorage.getItem('selectedPattern');
    const sPal = sessionStorage.getItem('selectedPalette');
    if (sp) setPattern(JSON.parse(sp));
    if (sPal) setPalette(JSON.parse(sPal));
  }, []);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleExport = async (format: 'pdf' | 'svg') => {
    if (!pattern) return;
    setExporting(format);
    try {
      const result = await exportPattern(format, pattern.id, palette?.id || 'natural');
      if (result.success) {
        showToast(`✅ Export ${format.toUpperCase()} สำเร็จ! ไฟล์พร้อม Download`);
      }
    } catch {
      showToast('❌ Export ไม่สำเร็จ กรุณาลองใหม่', 'error');
    } finally {
      setExporting(null);
    }
  };

  const activeColors = palette?.colors || pattern?.colors_natural || ['#8B4513','#D2691E','#F4A460','#FFF8DC','#2F4F4F'];

  return (
    <div className="container section">
      {/* Step indicator */}
      <div className="step-bar" style={{ marginBottom: '40px', maxWidth: '480px' }}>
        {[
          { label: 'Mix & Match' }, { label: 'ปรับสี' }, { label: 'Export' }
        ].map((s, i) => (
          <>
            <div key={s.label} className="step-item">
              <div className={`step-num ${i < 2 ? 'done' : 'active'}`}>{i < 2 ? '✓' : 3}</div>
              <span className={`step-label ${i < 2 ? 'done' : 'active'}`}>{s.label}</span>
            </div>
            {i < 2 && <div key={`c${i}`} className="step-connector done" />}
          </>
        ))}
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>📤 Export ไฟล์</h1>
        <p className="thai">ดาวน์โหลด Pattern สำหรับ Designer</p>
      </div>

      <div className="grid-2" style={{ gap: '32px', alignItems: 'start' }}>
        {/* Preview */}
        <div>
          <div className="card" style={{ padding: '32px', textAlign: 'center' }}>
            {/* Mock artboard frame */}
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: '24px',
              display: 'inline-block',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              marginBottom: '20px',
            }}>
              <PixelCanvas
                pixelGrid={pattern?.pixelGrid || 'geometric'}
                colors={activeColors}
                size={260}
              />
            </div>

            <h3 style={{ marginBottom: '4px' }}>{pattern?.name || 'Pattern ตัวอย่าง'}</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
              {pattern?.community || '—'}
            </p>

            {palette && (
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                  Palette: <strong style={{ color: 'var(--gold)' }}>{palette.name}</strong>
                </p>
                <div className="palette-strip" style={{ height: '20px', borderRadius: '4px', maxWidth: '280px', margin: '0 auto' }}>
                  {palette.colors.map((c, i) => (
                    <div key={i} style={{ flex: 1, background: c }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Spec tags */}
          <div className="card" style={{ padding: '20px 24px', marginTop: '16px' }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '12px' }}>ข้อมูลไฟล์</p>
            {[
              { label: 'ขนาด', value: '2048 × 2048 px' },
              { label: 'ความละเอียด', value: '300 DPI' },
              { label: 'Color Mode', value: 'CMYK + RGB' },
              { label: 'รวม Layers', value: 'Pattern + Palette + Metadata' },
            ].map(item => (
              <div key={item.label} className="flex-between" style={{
                padding: '8px 0',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                fontSize: '0.85rem',
              }}>
                <span style={{ color: 'var(--text-muted)' }}>{item.label}</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Export options */}
        <div>
          <h3 style={{ marginBottom: '20px' }}>เลือกรูปแบบ Export</h3>

          {/* SVG Card */}
          <div className="card" style={{ padding: '28px', marginBottom: '16px' }}>
            <div className="flex gap-3" style={{ alignItems: 'flex-start', marginBottom: '20px' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '12px', flexShrink: 0,
                background: 'rgba(124,58,237,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '22px',
              }}>📐</div>
              <div>
                <h3 style={{ marginBottom: '4px' }}>SVG Vector</h3>
                <p className="thai" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  ไฟล์ Vector ปรับขนาดได้ไม่จำกัด เหมาะสำหรับ Illustrator, Figma
                </p>
              </div>
            </div>
            <div className="flex gap-2" style={{ flexWrap: 'wrap', marginBottom: '16px' }}>
              {['Infinite Scale', 'Editable Paths', 'Layer Export', 'Light File'].map(tag => (
                <span key={tag} className="badge badge-purple" style={{ fontSize: '0.7rem' }}>{tag}</span>
              ))}
            </div>
            <button
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => handleExport('svg')}
              disabled={exporting === 'svg'}
            >
              {exporting === 'svg' ? (
                <span className="flex gap-2" style={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                  <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span>
                  กำลัง Export...
                </span>
              ) : '↓ Download SVG'}
            </button>
          </div>

          {/* PDF Card */}
          <div className="card" style={{ padding: '28px', marginBottom: '16px' }}>
            <div className="flex gap-3" style={{ alignItems: 'flex-start', marginBottom: '20px' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '12px', flexShrink: 0,
                background: 'var(--gold-dim)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '22px',
              }}>📄</div>
              <div>
                <h3 style={{ marginBottom: '4px' }}>PDF Printable</h3>
                <p className="thai" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  ไฟล์ PDF พร้อม Bleed Mark สำหรับโรงพิมพ์ หรือนำเสนองาน
                </p>
              </div>
            </div>
            <div className="flex gap-2" style={{ flexWrap: 'wrap', marginBottom: '16px' }}>
              {['Print Ready', 'Bleed Marks', 'Crop Marks', 'Embed Fonts'].map(tag => (
                <span key={tag} className="badge" style={{ fontSize: '0.7rem' }}>{tag}</span>
              ))}
            </div>
            <button
              className="btn btn-gold"
              style={{ width: '100%' }}
              onClick={() => handleExport('pdf')}
              disabled={exporting === 'pdf'}
            >
              {exporting === 'pdf' ? (
                <span className="flex gap-2" style={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                  <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span>
                  กำลัง Export...
                </span>
              ) : '↓ Download PDF'}
            </button>
          </div>

          {/* Community attribution */}
          <div style={{
            background: 'rgba(240,192,64,0.06)',
            border: '1px solid rgba(240,192,64,0.2)',
            borderRadius: '12px',
            padding: '16px 18px',
          }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--gold)', marginBottom: '4px' }}>
              📜 ข้อมูลลิขสิทธิ์ฝังอัตโนมัติ
            </p>
            <p className="thai" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
              ไฟล์จะมีข้อมูลที่มาของลายและชุมชนฝังอยู่ เพื่อเครดิตช่างทอในทุกการใช้งาน
            </p>
          </div>

          {/* Nav */}
          <Link href="/color-remap" className="btn btn-ghost" style={{ marginTop: '16px', width: '100%' }}>
            ← กลับไปปรับสี
          </Link>
        </div>
      </div>

      {/* Toast notification */}
      {toast && (
        <div className="toast" style={{
          borderColor: toast.type === 'success' ? 'var(--gold)' : 'var(--error)',
        }}>
          <p style={{ fontWeight: 600, fontSize: '0.9rem', color: toast.type === 'success' ? 'var(--gold)' : 'var(--error)' }}>
            {toast.message}
          </p>
        </div>
      )}
    </div>
  );
}
