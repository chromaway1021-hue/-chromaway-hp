import { useState } from 'react'
import { faqs } from '../data/content'

const R = "'M PLUS Rounded 1c',sans-serif"
const MS = "'Montserrat',sans-serif"

export default function FAQ() {
  const [open, setOpen] = useState(-1)
  return (
    <section id="faq" style={{ background:'#fff', padding:'clamp(60px,8vw,100px) 22px' }}>
      <div style={{ maxWidth:800, margin:'0 auto' }}>
        <p style={{ textAlign:'center', fontFamily:MS, fontWeight:800, letterSpacing:'0.14em', color:'#4CAF7A', margin:'0 0 10px' }}>FAQ</p>
        <h2 style={{ textAlign:'center', fontFamily:R, fontWeight:900, fontSize:'clamp(27px,4.2vw,50px)', margin:'0 0 44px', color:'#1b2a23' }}>よくある質問</h2>
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {faqs.map((f, i) => (
            <div key={f.q} style={{ background:'#fff', border:'1px solid #e8efeb', borderRadius:14, overflow:'hidden' }}>
              <button onClick={() => setOpen(o => (o === i ? -1 : i))} style={{ width:'100%', background:'none', border:'none', cursor:'pointer', textAlign:'left', padding:'20px 22px', display:'flex', alignItems:'center', gap:16, fontFamily:'inherit' }}>
                <span style={{ flex:'none', fontFamily:R, fontWeight:900, fontSize:22, color:'#F5871F' }}>Q</span>
                <span style={{ flex:1, fontFamily:R, fontSize:16, fontWeight:800, color:'#1b2a23', lineHeight:1.55 }}>{f.q}</span>
                <span style={{ flex:'none', width:28, height:28, borderRadius:'50%', background:'#F4FAF6', color:'#2E7D5B', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, fontWeight:700, transition:'transform .25s', transform:`rotate(${open === i ? '45deg' : '0deg'})` }}>+</span>
              </button>
              {open === i && (
                <div style={{ padding:'0 22px 22px 56px', fontSize:14.5, color:'#556', lineHeight:1.85, fontWeight:500 }}>{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
