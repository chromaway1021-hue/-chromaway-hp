import { included } from '../data/content'

const R = "'M PLUS Rounded 1c',sans-serif"
const MS = "'Montserrat',sans-serif"

export default function Pricing() {
  return (
    <section id="price" style={{ position:'relative', background:'linear-gradient(160deg,#EAF7F0,#F4FAF6)', color:'#1b2a23', padding:'clamp(60px,8vw,100px) 22px', overflow:'hidden' }}>
      <div style={{ position:'absolute', bottom:-140, left:-100, width:420, height:420, borderRadius:'50%', background:'radial-gradient(circle,rgba(76,175,122,0.16),transparent 70%)' }} />
      <div style={{ position:'relative', maxWidth:720, margin:'0 auto', textAlign:'center' }}>
        <p style={{ fontFamily:MS, fontWeight:800, letterSpacing:'0.14em', color:'#4CAF7A', margin:'0 0 10px' }}>PRICE</p>
        <h2 style={{ fontFamily:R, fontWeight:900, fontSize:'clamp(28px,4.4vw,52px)', margin:'0 0 12px', color:'#1b2a23' }}>料金は、シンプル。</h2>
        <p style={{ color:'#5a675f', margin:'0 0 40px', fontWeight:500 }}>必要なものは、すべて月額の中に含まれています。</p>
        <div style={{ background:'#fff', color:'#1b2a23', borderRadius:26, padding:'clamp(34px,5vw,52px)', boxShadow:'0 24px 56px rgba(46,125,91,0.14)', border:'1px solid #e6ece9' }}>
          <div style={{ display:'inline-flex', gap:8, background:'#EAF4EF', color:'#2E7D5B', fontFamily:R, fontWeight:800, fontSize:15, padding:'8px 20px', borderRadius:999, marginBottom:24 }}>店舗のデジタル担当プラン</div>
          <div style={{ display:'flex', flexWrap:'wrap', alignItems:'baseline', justifyContent:'center', gap:8, marginBottom:8 }}>
            <span style={{ fontFamily:R, fontWeight:800, fontSize:22, color:'#667' }}>月額</span>
            <span style={{ fontFamily:MS, fontWeight:800, fontSize:'clamp(52px,10vw,80px)', color:'#2E7D5B', lineHeight:1 }}>39,800</span>
            <span style={{ fontSize:22, color:'#667', fontWeight:700 }}>円</span>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:10, marginBottom:32 }}>
            <span style={{ background:'#FFEFD1', color:'#B26A00', fontFamily:R, fontWeight:900, fontSize:15, padding:'8px 18px', borderRadius:999 }}>初期費用 0円</span>
            <span style={{ background:'#FFEFD1', color:'#B26A00', fontFamily:R, fontWeight:900, fontSize:15, padding:'8px 18px', borderRadius:999 }}>継続の縛りなし</span>
          </div>
          <div className="incl-grid" style={{ borderTop:'1px dashed #d5e0db', paddingTop:28, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:12, textAlign:'left', marginBottom:30 }}>
            {included.map(inc => (
              <div key={inc} style={{ display:'flex', gap:10, alignItems:'flex-start', fontSize:15, color:'#44514a', fontWeight:600 }}>
                <span style={{ color:'#2E7D5B', fontWeight:900, flex:'none' }}>✓</span>{inc}
              </div>
            ))}
          </div>
          <a href="#contact" style={{ display:'block', background:'linear-gradient(135deg,#FFB400,#FF8A00)', color:'#3a2a00', fontFamily:R, fontWeight:900, fontSize:19, padding:19, borderRadius:14, textDecoration:'none', boxShadow:'0 12px 26px rgba(255,138,0,0.34)' }}>まずは無料相談する ►</a>
          <p style={{ color:'#999', fontSize:12, margin:'16px 0 0' }}>※ 決済手数料、広告費、外部サービス利用料は別途です。</p>
        </div>
      </div>
    </section>
  )
}
