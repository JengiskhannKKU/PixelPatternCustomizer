import Link from 'next/link';

export default function HomePage() {
  const features = [
    { icon: '🎨', title: 'Mix & Match', desc: 'ผสมลวดลายจากหลายชุมชน หรือพิมพ์ prompt เพื่อ Generate ลายใหม่' },
    { icon: '🌈', title: 'Color Remapping', desc: 'แปลงสีธรรมชาติเป็น palette สมัยใหม่ ด้วย AI แนะนำสีให้อัตโนมัติ' },
    { icon: '📤', title: 'Export & Design', desc: 'ส่งออกไฟล์ PDF / SVG ให้ Designer นำไปใช้งานได้เลย' },
    { icon: '📖', title: 'Community Stories', desc: 'ทุก pattern มีเรื่องราวชุมชน วิธีทอ และช่างทอตัวจริง' },
  ];

  const communities = [
    { name: 'บ้านนาหว้า', province: 'นครพนม', type: 'ขิดมัดหมี่', color: '#8B4513', emoji: '🐉' },
    { name: 'แม่แจ่ม', province: 'เชียงใหม่', type: 'ตีนจก', color: '#4B0082', emoji: '💜' },
    { name: 'สุรินทร์', province: 'สุรินทร์', type: 'ผ้าไหมโฮล', color: '#8B0000', emoji: '🔴' },
    { name: 'ลำพูน', province: 'ลำพูน', type: 'ยกดอก', color: '#DAA520', emoji: '✨' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--grad-hero)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background pixel grid decoration */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(124,58,237,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(240,192,64,0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
        }} />

        {/* Floating pixel decorations */}
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: 8 + (i % 3) * 6,
            height: 8 + (i % 3) * 6,
            background: i % 2 === 0 ? 'rgba(240,192,64,0.15)' : 'rgba(124,58,237,0.15)',
            borderRadius: '2px',
            top: `${5 + (i * 4.5) % 90}%`,
            left: `${(i * 6.5) % 95}%`,
            animation: `pulse-gold ${2 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`,
          }} />
        ))}

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '80px', paddingBottom: '80px' }}>
          <div style={{ maxWidth: '720px' }}>
            <div className="flex gap-2" style={{ alignItems: 'center', marginBottom: '24px' }}>
              <span className="badge">🇹🇭 ผ้าไทยร่วมสมัย</span>
              <span className="badge badge-purple">✦ AI-Powered</span>
            </div>

            <h1 style={{ marginBottom: '20px', lineHeight: '1.15' }}>
              ออกแบบ<span className="gradient-text"> Pixel Pattern </span>
              <br />จากผ้าไทยสู่โลกสมัยใหม่
            </h1>

            <p className="thai" style={{
              fontSize: '1.15rem', lineHeight: '1.9', marginBottom: '36px',
              color: 'var(--text-secondary)', maxWidth: '540px',
            }}>
              Mix & Match ลวดลายผ้าไทยจากหลายชุมชน ปรับ palette สีให้ทันสมัย
              แล้ว Export เป็นไฟล์สำหรับ Designer ได้เลย
            </p>

            <div className="flex gap-3" style={{ flexWrap: 'wrap' }}>
              <Link href="/mix-match" className="btn btn-gold btn-lg">
                🎨 เริ่มออกแบบเลย
              </Link>
              <Link href="/mix-match" className="btn btn-outline btn-lg">
                ดูตัวอย่าง Pattern →
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-6" style={{ marginTop: '48px', flexWrap: 'wrap' }}>
              {[
                { num: '4', label: 'ชุมชน' },
                { num: '6+', label: 'ลวดลาย' },
                { num: '6', label: 'Color Palettes' },
                { num: '2', label: 'Export Format' },
              ].map(s => (
                <div key={s.label}>
                  <div className="gradient-text" style={{ fontSize: '1.75rem', fontWeight: 800 }}>{s.num}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2>ทุกขั้นตอน <span className="gradient-text">ในที่เดียว</span></h2>
            <p className="thai" style={{ marginTop: '12px' }}>จาก concept สู่ไฟล์พร้อม production</p>
          </div>
          <div className="grid-2" style={{ gap: '24px' }}>
            {features.map((f, i) => (
              <div key={i} className="card animate-fadein" style={{ padding: '28px 32px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '14px' }}>{f.icon}</div>
                <h3 style={{ marginBottom: '8px', color: 'var(--gold)' }}>{f.title}</h3>
                <p className="thai" style={{ fontSize: '0.92rem', lineHeight: '1.8' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-divider" style={{ margin: '0 auto', maxWidth: '1200px' }} />

      {/* Communities */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2>ชุมชนที่ร่วมโครงการ</h2>
            <p className="thai" style={{ marginTop: '12px' }}>ลวดลายทุกชิ้นมีต้นกำเนิดและเรื่องราว</p>
          </div>
          <div className="grid-2" style={{ gap: '20px' }}>
            {communities.map((c, i) => (
              <div key={i} className="card animate-fadein" style={{
                padding: '24px 28px',
                borderLeft: `3px solid ${c.color}`,
                display: 'flex', alignItems: 'center', gap: '20px',
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '12px', flexShrink: 0,
                  background: `${c.color}22`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '28px',
                }}>{c.emoji}</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>กลุ่มทอผ้า{c.name}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '6px' }}>จ.{c.province}</p>
                  <span className="badge" style={{ fontSize: '0.72rem' }}>{c.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(240,192,64,0.15))',
            border: '1px solid rgba(240,192,64,0.25)',
            borderRadius: '24px',
            padding: '56px 48px',
            textAlign: 'center',
          }}>
            <h2 style={{ marginBottom: '16px' }}>
              พร้อม<span className="gradient-text">สร้างสรรค์</span>แล้วหรือยัง?
            </h2>
            <p className="thai" style={{ marginBottom: '32px', fontSize: '1.05rem' }}>
              เริ่มต้น Mix & Match ลายผ้าไทยได้เลยทันที ไม่ต้องลงทะเบียน
            </p>
            <Link href="/mix-match" className="btn btn-gold btn-lg">
              🚀 เริ่มออกแบบ Pattern →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
