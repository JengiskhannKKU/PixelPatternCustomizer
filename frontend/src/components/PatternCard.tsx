'use client';
import { useState } from 'react';
import { Pattern } from '@/types';
import PixelCanvas from './PixelCanvas';
import StoryModal from './StoryModal';

interface PatternCardProps {
  pattern: Pattern;
  selected?: boolean;
  onSelect?: (p: Pattern) => void;
  activeColors?: string[];
}

export default function PatternCard({ pattern, selected, onSelect, activeColors }: PatternCardProps) {
  const [showStory, setShowStory] = useState(false);

  const displayColors = activeColors || pattern.colors_natural;

  return (
    <>
      <div
        className={`card animate-fadein`}
        style={{
          padding: '0',
          cursor: 'pointer',
          overflow: 'hidden',
          border: selected
            ? '2px solid var(--gold)'
            : '1px solid var(--border)',
          boxShadow: selected ? 'var(--shadow-gold)' : 'var(--shadow-card)',
        }}
        onClick={() => onSelect?.(pattern)}
      >
        {/* Pixel art preview */}
        <div style={{
          padding: '20px 20px 16px',
          display: 'flex',
          justifyContent: 'center',
          background: 'rgba(0,0,0,0.2)',
        }}>
          <PixelCanvas
            pixelGrid={pattern.pixelGrid}
            colors={displayColors}
            size={180}
          />
        </div>

        {/* Info */}
        <div style={{ padding: '14px 18px 16px' }}>
          <div className="flex-between" style={{ marginBottom: '6px' }}>
            <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{pattern.name}</span>
            {selected && (
              <span className="badge">✓ เลือก</span>
            )}
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
            {pattern.community}
          </p>

          {/* Color swatches */}
          <div className="flex gap-2" style={{ marginBottom: '12px', flexWrap: 'wrap' }}>
            {displayColors.map((c, i) => (
              <div key={i} className={`color-swatch`} style={{ background: c, width: 20, height: 20 }} />
            ))}
          </div>

          {/* Tags */}
          <div className="flex gap-2" style={{ flexWrap: 'wrap', marginBottom: '12px' }}>
            {pattern.tags.slice(0, 2).map(t => (
              <span key={t} className="badge badge-purple" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                {t}
              </span>
            ))}
          </div>

          {/* Story button */}
          <button
            className="btn btn-ghost btn-sm"
            style={{ width: '100%', fontSize: '0.8rem' }}
            onClick={(e) => { e.stopPropagation(); setShowStory(true); }}
          >
            📖 ดูเรื่องราวชุมชน
          </button>
        </div>
      </div>

      {showStory && (
        <StoryModal pattern={pattern} onClose={() => setShowStory(false)} />
      )}
    </>
  );
}
