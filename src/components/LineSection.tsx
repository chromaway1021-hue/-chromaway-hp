import { lineUses } from '../data/content'

export default function LineSection() {
  return (
    <section style={{ background:'#fff', padding:'clamp(64px,9vw,108px) 24px' }}>
      <div style={{ maxWidth:1120, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))', gap:'clamp(36px,5vw,64px)', alignItems:'center' }}>
        <div>
          <p style={{ color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>LINE</p>
          <h2 style={{ fontSize:'clamp(26px,3.4vw,36px)', fontWeight:900, margin:'0 0 20px', letterSpacing:'-0.01em', lineHeight:1.3 }}>
            LINEは、<br />リピーターを育てる場所。
          </h2>
          <p style={{ color:'#555', fontSize:16, margin:'0 0 22px', maxWidth:'30em' }}>
            一度来てくれたお客様と、つながり続ける仕組みを作ります。
          </p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))', gap:10 }}>
            {lineUses.map(l => (
              <div key={l} style={{ background:'#F7F8F8', border:'1px solid #eef0ef', borderRadius:11, padding:'14px 16px', fontSize:14, fontWeight:600, color:'#333', display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ color:'#06C755' }}>●</span>{l}
              </div>
            ))}
          </div>
        </div>
        <div style={{ order:-1, display:'flex', justifyContent:'center' }}>
          <img src="/assets/line.png" alt="LINE リッチメニュー" style={{ width:'clamp(240px,72%,300px)', height:'auto', borderRadius:18, filter:'drop-shadow(0 28px 50px rgba(13,31,24,0.18))' }} />
        </div>
      </div>
    </section>
  )
}
