'use client';
import { useState, useEffect } from 'react';
import { Pattern, Community } from '@/types';
import { fetchPatterns, fetchCommunities, generatePattern } from '@/lib/api';
import PatternCard from '@/components/PatternCard';
import Link from 'next/link';

export default function MixMatchPage() {
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [selectedPattern, setSelectedPattern] = useState<Pattern | null>(null);
  const [selectedCommunity, setSelectedCommunity] = useState<string>('');
  const [prompt, setPrompt] = useState('');
  const [generating, setGenerating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchPatterns(), fetchCommunities()]).then(([p, c]) => {
      setPatterns(p.data || []);
      setCommunities(c.data || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleCommunityFilter = async (id: string) => {
    setSelectedCommunity(id);
    setLoading(true);
    const result = await fetchPatterns(id || undefined);
    setPatterns(result.data || []);
    setLoading(false);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setGenerating(true);
    const result = await generatePattern(prompt, selectedCommunity ? [selectedCommunity] : []);
    if (result.data) {
      setPatterns(prev => [result.data, ...prev]);
      setSelectedPattern(result.data);
    }
    setGenerating(false);
  };

  // Save selected pattern to sessionStorage for next page
  const handleContinue = () => {
    if (selectedPattern) {
      sessionStorage.setItem('selectedPattern', JSON.stringify(selectedPattern));
    }
  };

  return (
    <div className="container section">
      {/* Step indicator */}
      <div className="step-bar" style={{ marginBottom: '40px', maxWidth: '480px' }}>
        <div className="step-item">
          <div className="step-num active">1</div>
          <span className="step-label active">Mix & Match</span>
        </div>
        <div className="step-connector" />
        <div className="step-item">
          <div className="step-num">2</div>
          <span className="step-label">ปรับสี</span>
        </div>
        <div className="step-connector" />
        <div className="step-item">
          <div className="step-num">3</div>
          <span className="step-label">Export</span>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>
          🎨 Mix & Match ลวดลาย
        </h1>
        <p className="thai">เลือก pattern ที่ชอบ หรือพิมพ์ prompt เพื่อ Generate ลายใหม่</p>
      </div>

      {/* AI Prompt */}
      <div className="card" style={{ padding: '24px', marginBottom: '32px' }}>
        <div className="flex gap-2" style={{ alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '1.2rem' }}>✨</span>
          <h3 style={{ fontSize: '1rem' }}>Generate ลายด้วย AI</h3>
          <span className="ai-chip">AI</span>
        </div>
        <div className="flex gap-3">
          <input
            className="input"
            placeholder="เช่น: ลายนาคผสมดอกไม้ สไตล์โมเดิร์น หรือ geometric elephant with lotus"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
          <button
            className="btn btn-primary"
            onClick={handleGenerate}
            disabled={generating || !prompt.trim()}
            style={{ minWidth: '120px', opacity: generating ? 0.7 : 1 }}
          >
            {generating ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span>
                Generating...
              </span>
            ) : '✨ Generate'}
          </button>
        </div>
      </div>

      {/* Community filter */}
      <div className="flex gap-2" style={{ marginBottom: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>กรองตามชุมชน:</span>
        <button
          className={`btn btn-sm ${selectedCommunity === '' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => handleCommunityFilter('')}
        >ทั้งหมด</button>
        {communities.map(c => (
          <button
            key={c.id}
            className={`btn btn-sm ${selectedCommunity === c.id ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => handleCommunityFilter(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Pattern grid */}
      {loading ? (
        <div className="grid-auto">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: '320px', borderRadius: '16px' }} />
          ))}
        </div>
      ) : (
        <div className="grid-auto">
          {patterns.map(p => (
            <PatternCard
              key={p.id}
              pattern={p}
              selected={selectedPattern?.id === p.id}
              onSelect={setSelectedPattern}
            />
          ))}
        </div>
      )}

      {/* Selected summary + CTA */}
      {selectedPattern && (
        <div style={{
          position: 'sticky', bottom: '24px', marginTop: '32px',
          background: 'rgba(16, 13, 32, 0.95)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--border-hover)',
          borderRadius: '16px',
          padding: '16px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: 'var(--shadow-gold)',
          gap: '16px',
          flexWrap: 'wrap',
        }}>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2px' }}>เลือกแล้ว:</p>
            <strong>{selectedPattern.name}</strong>
            <span style={{ marginLeft: '10px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              — {selectedPattern.community}
            </span>
          </div>
          <Link href="/color-remap" className="btn btn-gold" onClick={handleContinue}>
            ขั้นต่อไป: ปรับสี →
          </Link>
        </div>
      )}
    </div>
  );
}
