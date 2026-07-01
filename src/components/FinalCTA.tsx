import { LINE_URL } from '../data/content'

export default function FinalCTA() {
  return (
    <section id="contact" style={{ position:'relative', background:'linear-gradient(135deg,#2E7D5B,#236047)', color:'#fff', padding:'clamp(72px,10vw,120px) 24px', overflow:'hidden' }}>
      <img src="/assets/hero.png" alt="" aria-hidden style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:0.18, mixBlendMode:'luminosity' }} />
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(46,125,91,0.82),rgba(35,96,71,0.9))' }} />
      <div style={{ position:'relative', maxWidth:760, margin:'0 auto', textAlign:'center' }}>
        <h2 style={{ fontSize:'clamp(28px,4.4vw,46px)', fontWeight:900, margin:'0 0 22px', letterSpacing:'-0.01em', lineHeight:1.3 }}>
          あなたは、<br />お店に集中してください。
        </h2>
        <p style={{ fontSize:'clamp(16px,1.8vw,18px)', color:'#d4e8de', margin:'0 auto 40px', maxWidth:'30em' }}>
          ホームページ、LINE、予約、保守。<br />デジタルのことは、すべてChromaWayが担当します。
        </p>
        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:14 }}>
          <a href="mailto:chromaway.1021@gmail.com" style={{ background:'#FFB400', color:'#222', fontWeight:700, fontSize:16, padding:'17px 34px', borderRadius:12, textDecoration:'none', boxShadow:'0 12px 30px rgba(0,0,0,0.2)' }}>
            無料相談する
          </a>
          <a href="#service" style={{ background:'rgba(255,255,255,0.12)', color:'#fff', fontWeight:700, fontSize:16, padding:'17px 32px', borderRadius:12, textDecoration:'none', border:'1px solid rgba(255,255,255,0.3)' }}>
            サービス資料を見る
          </a>
          <a href={LINE_URL} target="_blank" rel="noopener noreferrer" style={{ background:'#06C755', color:'#fff', fontWeight:700, fontSize:16, padding:'17px 32px', borderRadius:12, textDecoration:'none' }}>
            LINEで相談する
          </a>
        </div>
      </div>
    </section>
  )
}
