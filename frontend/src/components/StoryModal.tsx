'use client';
import { Pattern } from '@/types';

interface StoryModalProps {
  pattern: Pattern;
  onClose: () => void;
}

export default function StoryModal({ pattern, onClose }: StoryModalProps) {
  const { story, community, name, name_en, tags, colors_natural } = pattern;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{
          padding: '28px 32px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(240,192,64,0.08))',
        }}>
          <div className="flex-between" style={{ marginBottom: '12px' }}>
            <span className="badge">{community}</span>
            <button onClick={onClose} className="btn btn-ghost btn-sm" style={{ padding: '6px 10px' }}>✕</button>
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{name}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{name_en}</p>
          <div className="flex gap-2" style={{ marginTop: '12px', flexWrap: 'wrap' }}>
            {tags.map(tag => (
              <span key={tag} className="badge badge-purple">#{tag}</span>
            ))}
          </div>
        </div>

        {/* Color strip */}
        <div style={{ padding: '16px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px' }}>สีธรรมชาติดั้งเดิม</p>
          <div className="flex gap-2" style={{ alignItems: 'center' }}>
            <div className="palette-strip">
              {colors_natural.map((c, i) => (
                <div key={i} className="palette-segment" style={{ background: c }} />
              ))}
            </div>
          </div>
        </div>

        {/* Story sections */}
        <div style={{ padding: '24px 32px' }}>
          {/* History */}
          <div style={{ marginBottom: '24px' }}>
            <div className="flex gap-2" style={{ alignItems: 'center', marginBottom: '10px' }}>
              <div style={{
                width: 32, height: 32, borderRadius: '8px',
                background: 'var(--gold-dim)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px', flexShrink: 0,
              }}>📜</div>
              <h3 style={{ fontSize: '1rem', color: 'var(--gold)' }}>ประวัติความเป็นมา</h3>
            </div>
            <p className="thai" style={{ fontSize: '0.92rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
              {story.history}
            </p>
          </div>

          {/* Weaving method */}
          <div style={{ marginBottom: '24px' }}>
            <div className="flex gap-2" style={{ alignItems: 'center', marginBottom: '10px' }}>
              <div style={{
                width: 32, height: 32, borderRadius: '8px',
                background: 'rgba(124,58,237,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px', flexShrink: 0,
              }}>🧵</div>
              <h3 style={{ fontSize: '1rem', color: 'var(--primary-light)' }}>เทคนิคการทอ</h3>
            </div>
            <p className="thai" style={{ fontSize: '0.92rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
              {story.weaving_method}
            </p>
          </div>

          {/* Weaver profile */}
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '12px',
            padding: '16px 20px',
          }}>
            <div className="flex gap-3" style={{ alignItems: 'center' }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary), var(--gold))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '24px', flexShrink: 0,
              }}>
                {story.weaver.avatar}
              </div>
              <div>
                <div className="flex gap-2" style={{ alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 700, fontSize: '1rem' }}>{story.weaver.name}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>อายุ {story.weaver.age} ปี</span>
                  <span className="badge badge-green">ช่างทอจริง</span>
                </div>
                <p className="thai" style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  {story.weaver.experience}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div style={{
          padding: '16px 32px 24px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', gap: '12px', justifyContent: 'flex-end',
        }}>
          <button onClick={onClose} className="btn btn-ghost btn-sm">ปิด</button>
          <button className="btn btn-gold btn-sm">เลือกลายนี้ →</button>
        </div>
      </div>
    </div>
  );
}
