import { funnel } from '../data/content'
import { Icon } from '../Icons'

const R = "'M PLUS Rounded 1c',sans-serif"
const MS = "'Montserrat',sans-serif"

export default function Funnel() {
  return (
    <section style={{ position:'relative', background:'linear-gradient(160deg,#EAF7F0,#F4FAF6)', color:'#1b2a23', padding:'clamp(58px,7vw,96px) 22px', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:-120, right:-100, width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(76,175,122,0.16),transparent 70%)' }} />
      <div style={{ position:'relative', maxWidth:1140, margin:'0 auto' }}>
        <h2 style={{ textAlign:'center', fontFamily:R, fontWeight:900, fontSize:'clamp(26px,4vw,46px)', margin:'0 0 12px', color:'#1b2a23' }}>
          集客からリピートまで、<br /><span style={{ color:'#2E7D5B' }}>一本の導線</span>に。
        </h2>
        <p style={{ textAlign:'center', color:'#5a675f', margin:'0 auto 52px', fontWeight:500 }}>単体のツールではなく、売上につながる仕組みとして設計します。</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(120px,max-content))', justifyContent:'center', alignItems:'stretch', gap:12, maxWidth:900, margin:'0 auto' }}>
          {funnel.map(f => (
            <div key={f.num} style={{ display:'flex', alignItems:'center', gap:12 }}>
              <div style={{ background:'#fff', border:'1px solid #e2ece7', borderRadius:15, padding:'18px 14px', minWidth:112, textAlign:'center', boxShadow:'0 6px 16px rgba(46,125,91,0.07)' }}>
                <div style={{ fontFamily:MS, fontWeight:800, fontSize:13, color:'#b7c7c0', marginBottom:8 }}>{f.num}</div>
                <div style={{ width:46, height:46, margin:'0 auto 8px', borderRadius:12, background:'#EAF4EF', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon name={f.icon} color="#2E7D5B" size={22} />
                </div>
                <div style={{ fontFamily:R, fontWeight:800, fontSize:14, color:'#243430' }}>{f.label}</div>
              </div>
              {f.arrow && <span style={{ color:'#4CAF7A', fontSize:20, fontWeight:900 }}>→</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
