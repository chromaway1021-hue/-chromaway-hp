import { funnel } from '../data/content'
import { Icon } from '../Icons'

const FG = '#2E7D5B'

export default function Flow() {
  return (
    <section style={{ position:'relative', background:'linear-gradient(180deg,#F4FAF6 0%,#E9F4EE 100%)', color:'#1b2a23', padding:'clamp(64px,9vw,112px) 24px', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:-120, right:-120, width:360, height:360, borderRadius:'50%', background:'radial-gradient(circle,rgba(76,175,122,0.16),transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:-140, left:-100, width:320, height:320, borderRadius:'50%', background:'radial-gradient(circle,rgba(46,125,91,0.12),transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'relative', maxWidth:1120, margin:'0 auto' }}>
        <p style={{ textAlign:'center', color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>FLOW</p>
        <h2 style={{ textAlign:'center', fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 14px', letterSpacing:'-0.01em' }}>集客からリピートまで、<br />一つの仕組みに。</h2>
        <p style={{ textAlign:'center', color:'#5c6b64', margin:'0 auto 56px', maxWidth:'36em' }}>単体のツールではなく、売上につながる一本の「導線」として設計します。</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(108px,1fr))', gap:10, maxWidth:760, margin:'0 auto' }}>
          {funnel.map(f => (
            <div key={f.num} style={{ position:'relative', background:'#fff', border:'1px solid #e2ece7', borderRadius:16, padding:'20px 12px 16px', textAlign:'center', boxShadow:'0 6px 18px rgba(46,125,91,0.07)' }}>
              <div style={{ position:'absolute', top:10, left:12, fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:11, color:'#bcd3c8' }}>{f.num}</div>
              <div style={{ width:46, height:46, margin:'0 auto 10px', borderRadius:14, background:'#EAF4EF', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name={f.icon} color={FG} size={24} />
              </div>
              <div style={{ fontSize:13, fontWeight:700, color:'#2c3a33' }}>{f.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
