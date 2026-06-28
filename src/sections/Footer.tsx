export default function Footer() {
  return (
    <footer
      className="relative py-16 px-8 text-center"
      style={{
        background: 'var(--velvet)',
        borderTop: '1px solid rgba(201,169,110,0.15)',
      }}
    >
      {/* Top gold rule */}
      <div style={{ width: '40px', height: '1px', background: 'var(--gold)', margin: '0 auto 2rem', opacity: 0.5 }} />

      <div className="font-display font-black" style={{ fontSize: '2.8rem', color: 'var(--champagne)' }}>
        ملك
      </div>
      <div className="font-script mt-2" style={{ fontSize: '1.3rem', color: 'var(--gold)' }}>
        صُنع بكل حب من معاذ، خصيصاً ليكِ
      </div>

      <div style={{ width: '40px', height: '1px', background: 'var(--gold)', margin: '2rem auto 0', opacity: 0.3 }} />

      <div className="mt-6 font-body" style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--text-soft)' }}>
        ◆ &nbsp; Forever &nbsp; ◆
      </div>
    </footer>
  );
}
