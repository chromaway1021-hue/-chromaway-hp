import { steps } from '../data/content'

const R = "'M PLUS Rounded 1c',sans-serif"
const MS = "'Montserrat',sans-serif"

export default function Steps() {
  return (
    <section id="flow" style={{ background:'#fff', padding:'clamp(60px,8vw,100px) 22px' }}>
      <div style={{ maxWidth:900, margin:'0 auto' }}>
        <p style={{ textAlign:'center', fontFamily:MS, fontWeight:800, letterSpacing:'0.14em', color:'#4CAF7A', margin:'0 0 10px' }}>STEPS</p>
        <h2 style={{ textAlign:'center', fontFamily:R, fontWeight:900, fontSize:'clamp(27px,4.2vw,50px)', margin:'0 0 50px', color:'#1b2a23' }}>
          導入までの<span style={{ color:'#E8621F' }}>流れ</span>
        </h2>
        <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
          {steps.map(st => (
            <div key={st.n} style={{ display:'flex', gap:22, alignItems:'stretch' }}>
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', flex:'none' }}>
                <div style={{ width:64, height:64, borderRadius:'50%', background:'linear-gradient(135deg,#F5A623,#E8621F)', color:'#fff', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', lineHeight:1, boxShadow:'0 8px 18px rgba(232,98,31,0.3)' }}>
                  <span style={{ fontFamily:MS, fontWeight:800, fontSize:12 }}>STEP</span>
                  <span style={{ fontFamily:MS, fontWeight:800, fontSize:24 }}>{st.n}</span>
                </div>
                {st.line && <div style={{ width:3, flex:1, background:'#e8efeb', minHeight:22 }} />}
              </div>
              <div style={{ flex:1, background:'#F4FAF6', borderRadius:16, padding:'22px 26px', marginBottom:16 }}>
                <h3 style={{ fontFamily:R, fontWeight:900, fontSize:'clamp(18px,2.2vw,23px)', margin:'0 0 6px', color:'#1b2a23' }}>{st.title}</h3>
                <p style={{ margin:0, fontSize:14.5, color:'#5a675f', fontWeight:500 }}>{st.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
