import { useState } from 'react'
import { faqs } from '../data/content'

export default function FAQ() {
  const [open, setOpen] = useState(-1)

  return (
    <section id="faq" style={{ background:'#fff', padding:'clamp(64px,9vw,108px) 24px' }}>
      <div style={{ maxWidth:780, margin:'0 auto' }}>
        <p style={{ textAlign:'center', color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>FAQ</p>
        <h2 style={{ textAlign:'center', fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 44px', letterSpacing:'-0.01em' }}>よくある質問。</h2>
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {faqs.map((f, i) => (
            <div key={i} style={{ background:'#fff', border:'1px solid #ececec', borderRadius:14, overflow:'hidden' }}>
              <button onClick={() => setOpen(open === i ? -1 : i)}
                style={{ width:'100%', background:'none', border:'none', cursor:'pointer', textAlign:'left', padding:'20px 22px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, fontFamily:'inherit' }}>
                <span style={{ fontSize:15.5, fontWeight:700, color:'#222', lineHeight:1.6 }}>{f.q}</span>
                <span style={{ flex:'none', width:26, height:26, borderRadius:'50%', background:'#F7F8F8', color:'#2E7D5B', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, fontWeight:700, transition:'transform .25s', transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
              </button>
              {open === i && (
                <div style={{ padding:'0 22px 22px', fontSize:14.5, color:'#555', lineHeight:1.85 }}>{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
