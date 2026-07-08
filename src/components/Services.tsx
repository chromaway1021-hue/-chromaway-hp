import { services } from '../data/content'
import { Icon } from '../Icons'

const R = "'M PLUS Rounded 1c',sans-serif"
const MS = "'Montserrat',sans-serif"

export default function Services() {
  return (
    <section id="service" style={{ background:'#fff', padding:'clamp(60px,8vw,100px) 22px' }}>
      <div style={{ maxWidth:1140, margin:'0 auto' }}>
        <p style={{ textAlign:'center', fontFamily:MS, fontWeight:800, letterSpacing:'0.14em', color:'#4CAF7A', margin:'0 0 10px' }}>SERVICE</p>
        <h2 style={{ textAlign:'center', fontFamily:R, fontWeight:900, fontSize:'clamp(27px,4.2vw,50px)', margin:'0 0 14px', color:'#1b2a23', lineHeight:1.25 }}>
          月額 <span style={{ display:'inline-block', fontFamily:MS, color:'#E8621F', fontSize:'1.28em', transformOrigin:'center', animation:'pricePulse 1.8s ease-in-out infinite' }}>¥39,800</span> で、<br />ここまで対応。
        </h2>
        <p style={{ textAlign:'center', color:'#667', margin:'0 auto 50px', fontWeight:500 }}>店舗のデジタルに必要なものを、5つの領域でまるごとカバー。</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:20 }}>
          {services.map(s => (
            <div key={s.num} className="lift lift-border" style={{ position:'relative', background:'#fff', border:'1px solid #e8efeb', borderRadius:18, padding:'32px 28px', boxShadow:'0 4px 16px rgba(0,0,0,0.03)', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:0, left:0, right:0, height:5, background:'linear-gradient(90deg,#2E7D5B,#4CAF7A)' }} />
              <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:18 }}>
                <span style={{ width:54, height:54, borderRadius:14, background:'linear-gradient(135deg,#EAF4EF,#dcefe6)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon name={s.icon} color="#2E7D5B" size={26} />
                </span>
                <div>
                  <div style={{ fontFamily:MS, fontWeight:800, fontSize:13, color:'#b7c7c0' }}>SERVICE {s.num}</div>
                  <h3 style={{ fontFamily:R, fontWeight:900, fontSize:20, margin:'2px 0 0', color:'#1b2a23' }}>{s.title}</h3>
                </div>
              </div>
              <ul style={{ listStyle:'none', margin:0, padding:0, display:'flex', flexDirection:'column', gap:10 }}>
                {s.items.map(it => (
                  <li key={it} style={{ display:'flex', gap:10, alignItems:'flex-start', fontSize:15, color:'#5a675f', fontWeight:500 }}>
                    <span style={{ color:'#F5871F', fontWeight:900, flex:'none' }}>✓</span>{it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
