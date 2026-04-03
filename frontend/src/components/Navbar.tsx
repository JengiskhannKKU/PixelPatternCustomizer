'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const steps = [
    { href: '/mix-match', label: 'Mix & Match', step: 1 },
    { href: '/color-remap', label: 'ปรับสี', step: 2 },
    { href: '/export', label: 'Export', step: 3 },
  ];

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(10, 8, 20, 0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      height: '64px',
    }}>
      <div className="container flex-between" style={{ height: '100%' }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div className="flex gap-2" style={{ alignItems: 'center' }}>
            <div style={{
              width: 32, height: 32,
              background: 'linear-gradient(135deg, #7c3aed, #f0c040)',
              borderRadius: '8px',
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: '2px',
              padding: '4px',
            }}>
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} style={{
                  borderRadius: '1px',
                  background: i % 3 === 0 ? '#f0c040' : i % 3 === 1 ? '#a855f7' : '#7c3aed',
                  opacity: 0.8 + (i * 0.02),
                }} />
              ))}
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
              Pixel<span className="gradient-text">Pattern</span>
            </span>
          </div>
        </Link>

        {/* Step Nav */}
        <div className="flex gap-2" style={{ alignItems: 'center' }}>
          {steps.map((s, i) => {
            const isActive = pathname === s.href;
            const isDone = steps.findIndex(x => x.href === pathname) > i;
            return (
              <Link key={s.href} href={s.href} style={{ textDecoration: 'none' }}>
                <div className="flex gap-2" style={{ alignItems: 'center' }}>
                  <div className={`step-num ${isActive ? 'active' : isDone ? 'done' : ''}`}>
                    {isDone ? '✓' : s.step}
                  </div>
                  <span className={`step-label ${isActive ? 'active' : isDone ? 'done' : ''}`}
                    style={{ display: 'none' }}
                  >{s.label}</span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <Link href="/mix-match" className="btn btn-gold btn-sm">
          เริ่มออกแบบ →
        </Link>
      </div>
    </nav>
  );
}
