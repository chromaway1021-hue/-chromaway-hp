import { steps } from '../data/content'

export default function Steps() {
  return (
    <section id="flow" style={{ background:'#F7F8F8', padding:'clamp(64px,9vw,108px) 24px' }}>
      <div style={{ maxWidth:1120, margin:'0 auto' }}>
        <p style={{ textAlign:'center', color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>STEPS</p>
        <h2 style={{ textAlign:'center', fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 14px', letterSpacing:'-0.01em' }}>導入までの流れ。</h2>
        <p style={{ textAlign:'center', color:'#777', margin:'0 auto 36px', maxWidth:'30em' }}>まずは無料相談から。最短で、お店のデジタルが動き出します。</p>

        {/* Meeting image */}
        <div style={{ position:'relative', borderRadius:22, overflow:'hidden', margin:'0 0 40px', boxShadow:'0 24px 50px rgba(13,31,24,0.14)' }}>
          <img src="/assets/meeting.png" alt="無料相談の打ち合わせ風景" style={{ width:'100%', height:'clamp(200px,28vw,320px)', objectFit:'cover', objectPosition:'center 30%', display:'block' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(90deg,transparent,rgba(13,31,24,0.05) 45%,rgba(13,31,24,0.55))' }} />
          <div style={{ position:'absolute', right:'clamp(22px,4vw,44px)', bottom:'clamp(20px,3vw,34px)', color:'#fff', maxWidth:'22em', textAlign:'right' }}>
            <p style={{ margin:'0 0 6px', fontSize:'clamp(18px,2.4vw,26px)', fontWeight:900, lineHeight:1.35, textShadow:'0 2px 12px rgba(0,0,0,0.3)' }}>
              対面でもオンラインでも、まずは相談から。
            </p>
            <p style={{ margin:0, fontSize:13.5, opacity:0.92, textShadow:'0 1px 8px rgba(0,0,0,0.3)' }}>
              現状をうかがい、最適な導線をご提案します。
            </p>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:16 }}>
          {steps.map(st => (
            <div key={st.n} className="step-card" style={{ background:'#fff', border:'1px solid #ececec', borderRadius:16, padding:'24px 20px' }}>
              <div style={{ fontFamily:'Montserrat,sans-serif', fontWeight:800, fontSize:15, color:'#fff', background:'linear-gradient(135deg,#2E7D5B,#4CAF7A)', width:38, height:38, borderRadius:11, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16, boxShadow:'0 6px 14px rgba(46,125,91,0.25)' }}>
                {st.n}
              </div>
              <div style={{ fontWeight:700, fontSize:15.5, color:'#222' }}>{st.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
