export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '32px 0',
      marginTop: '80px',
      background: 'var(--bg-dark)',
    }}>
      <div className="container flex-between">
        <div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            © 2025 Pixel Pattern Customizer — ออกแบบด้วยความรักต่อผ้าไทย 🧵
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            ชุมชนบ้านนาหว้า · แม่แจ่ม · สุรินทร์ · ลำพูน
          </p>
        </div>
        <div className="flex gap-3">
          {['ชุมชน', 'เกี่ยวกับ', 'API Docs'].map(label => (
            <button key={label} className="btn btn-ghost btn-sm" style={{ fontSize: '0.78rem' }}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
