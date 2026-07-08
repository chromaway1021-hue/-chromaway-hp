import { points } from '../data/content'
import { Icon } from '../Icons'

const R = "'M PLUS Rounded 1c',sans-serif"
const MS = "'Montserrat',sans-serif"

export default function Reasons() {
  return (
    <section id="reason" style={{ background:'#F4FAF6', padding:'clamp(60px,8vw,100px) 22px' }}>
      <div style={{ maxWidth:1140, margin:'0 auto' }}>
        <p style={{ textAlign:'center', fontFamily:MS, fontWeight:800, letterSpacing:'0.14em', color:'#4CAF7A', margin:'0 0 10px' }}>REASON</p>
        <h2 style={{ textAlign:'center', fontFamily:R, fontWeight:900, fontSize:'clamp(28px,4.4vw,52px)', margin:'0 0 50px', color:'#1b2a23', lineHeight:1.25 }}>
          ChromaWayが <span style={{ color:'#E8621F' }}>選ばれる</span><br />6つの理由
        </h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))', gap:22 }}>
          {points.map(p => (
            <div key={p.num} className="lift" style={{ position:'relative', background:'#fff', borderRadius:18, padding:'34px 30px', boxShadow:'0 8px 22px rgba(46,125,91,0.07)', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:0, left:0, borderWidth:'0 0 42px 42px', borderStyle:'solid', borderColor:'transparent transparent transparent #F5871F', opacity:0.9 }} />
              <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:16 }}>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'center', lineHeight:1 }}>
                  <span style={{ fontFamily:MS, fontWeight:800, fontSize:40, color:'#2E7D5B' }}>{p.num}</span>
                  <span style={{ fontFamily:MS, fontWeight:800, fontSize:12, letterSpacing:'0.14em', color:'#b7c7c0' }}>POINT</span>
                </div>
                <span style={{ width:56, height:56, borderRadius:14, background:'#EAF4EF', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon name={p.icon} color="#2E7D5B" size={28} />
                </span>
              </div>
              <h3 style={{ fontFamily:R, fontWeight:900, fontSize:'clamp(19px,2.2vw,24px)', margin:'0 0 10px', color:'#1b2a23', lineHeight:1.35 }}>{p.title}</h3>
              <p style={{ margin:0, fontSize:15, color:'#5a675f', fontWeight:500, lineHeight:1.75 }}>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
