import { included } from '../data/content'

export default function Pricing() {
  return (
    <section id="price" style={{ background:'#fff', padding:'clamp(64px,9vw,112px) 24px' }}>
      <div style={{ maxWidth:680, margin:'0 auto', textAlign:'center' }}>
        <p style={{ color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>PRICE</p>
        <h2 style={{ fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 14px', letterSpacing:'-0.01em' }}>料金は、シンプルです。</h2>
        <p style={{ color:'#777', margin:'0 0 40px' }}>必要なものは、すべて月額の中に含まれています。</p>
        <div style={{ background:'linear-gradient(180deg,#fff,#F9FBFA)', border:'1px solid #e6ece9', borderRadius:24, padding:'clamp(32px,5vw,48px)', boxShadow:'0 24px 60px rgba(46,125,91,0.1)' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#EAF4EF', color:'#2E7D5B', fontSize:13, fontWeight:700, padding:'6px 14px', borderRadius:999, marginBottom:26 }}>
            店舗のデジタル担当プラン
          </div>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'center', gap:6, marginBottom:6 }}>
            <span style={{ fontSize:16, color:'#777' }}>月額</span>
            <span style={{ fontFamily:'Montserrat,sans-serif', fontWeight:800, fontSize:'clamp(48px,9vw,68px)', color:'#222', lineHeight:1 }}>39,800</span>
            <span style={{ fontSize:18, color:'#777' }}>円</span>
          </div>
          <p style={{ color:'#777', fontSize:14, margin:'0 0 28px' }}>
            初期費用 <span style={{ fontFamily:'Montserrat,sans-serif', fontWeight:700, color:'#2E7D5B' }}>0</span>円・継続縛りなし
          </p>
          <div style={{ borderTop:'1px solid #eef0ef', paddingTop:24, textAlign:'left', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:10, marginBottom:28 }}>
            {included.map(inc => (
              <div key={inc} style={{ display:'flex', gap:9, alignItems:'flex-start', fontSize:14.5, color:'#444' }}>
                <span style={{ color:'#2E7D5B', fontWeight:900, flex:'none' }}>✓</span>{inc}
              </div>
            ))}
          </div>
          <a href="#contact" style={{ display:'block', background:'#FFB400', color:'#222', fontWeight:700, fontSize:17, padding:17, borderRadius:13, textDecoration:'none', boxShadow:'0 10px 24px rgba(255,180,0,0.3)' }}>
            無料相談する
          </a>
          <p style={{ color:'#999', fontSize:12, margin:'16px 0 0' }}>※ 決済手数料、広告費、外部サービス利用料は別途です。</p>
        </div>
      </div>
    </section>
  )
}
