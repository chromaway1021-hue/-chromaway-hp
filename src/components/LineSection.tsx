import { lineUses } from '../data/content'
import lineImg from '../assets/line.png'

const R = "'M PLUS Rounded 1c',sans-serif"

export default function LineSection() {
  return (
    <section style={{ background:'#fff', padding:'clamp(60px,8vw,100px) 22px' }}>
      <div className="hero-grid" style={{ maxWidth:1140, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(28px,4vw,60px)', alignItems:'center' }}>
        <div className="line-text">
          <div style={{ display:'inline-block', background:'#06C755', color:'#fff', fontFamily:R, fontWeight:800, fontSize:15, padding:'8px 18px', borderRadius:10, marginBottom:18 }}>LINE</div>
          <h2 style={{ fontFamily:R, fontWeight:900, fontSize:'clamp(26px,3.6vw,42px)', margin:'0 0 20px', color:'#1b2a23', lineHeight:1.25 }}>
            LINEは<span style={{ display:'inline-block', color:'#06C755', fontSize:'1.22em', transformOrigin:'center', animation:'pricePulse 1.8s ease-in-out infinite' }}>リピーター</span>を<br />育てる場所。
          </h2>
          <p style={{ color:'#556', fontSize:16, margin:'0 0 24px', maxWidth:'28em', fontWeight:500 }}>一度来てくれたお客様と、つながり続ける仕組みを作ります。</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:10 }}>
            {lineUses.map(l => (
              <div key={l} style={{ background:'#F4FAF6', border:'1px solid #e2ece7', borderRadius:12, padding:'14px 16px', fontSize:14, fontWeight:700, color:'#33413b', display:'flex', alignItems:'center', gap:8, whiteSpace:'pre-line' }}>
                <span style={{ color:'#06C755' }}>✓</span>{l}
              </div>
            ))}
          </div>
        </div>
        <div className="flip" style={{ order:-1, display:'flex', justifyContent:'center' }}>
          <img src={lineImg} alt="公式LINE リッチメニュー" style={{ width:'clamp(240px,72%,300px)', height:'auto', borderRadius:20, filter:'drop-shadow(0 28px 50px rgba(13,31,24,0.2))' }} />
        </div>
      </div>
    </section>
  )
}
