import { improveItems } from '../data/content'

export default function WebsiteSection() {
  return (
    <section style={{ background:'#F7F8F8', padding:'clamp(64px,9vw,108px) 24px' }}>
      <div style={{ maxWidth:980, margin:'0 auto', textAlign:'center' }}>
        <p style={{ color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>WEBSITE</p>
        <h2 style={{ fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 16px', letterSpacing:'-0.01em' }}>作って終わりではなく、毎月改善。</h2>
        <p style={{ color:'#555', fontSize:'clamp(16px,1.7vw,18px)', margin:'0 auto 40px', maxWidth:'30em' }}>
          店舗は日々変わります。ホームページも、変わり続けるべきです。
        </p>
        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:10 }}>
          {improveItems.map(i => (
            <span key={i} style={{ background:'#fff', border:'1px solid #e6e6e6', borderRadius:999, padding:'11px 20px', fontSize:14, fontWeight:600, color:'#333' }}>{i}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
