import { voices } from '../data/content'

export default function Voices() {
  return (
    <section style={{ background:'#F7F8F8', padding:'clamp(64px,9vw,108px) 24px' }}>
      <div style={{ maxWidth:1120, margin:'0 auto' }}>
        <p style={{ textAlign:'center', color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>VOICE</p>
        <h2 style={{ textAlign:'center', fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 50px', letterSpacing:'-0.01em' }}>導入した店舗オーナーの声。</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:20 }}>
          {voices.map(v => (
            <div key={v.name} className="voice-card" style={{ position:'relative', background:'#fff', border:'1px solid #ececec', borderRadius:18, padding:'34px 28px 30px', boxShadow:'0 2px 14px rgba(0,0,0,0.03)' }}>
              <div style={{ fontFamily:'Georgia,serif', fontSize:46, lineHeight:1, color:'#cfe6da', margin:'0 0 6px', height:26 }}>"</div>
              <p style={{ margin:'0 0 22px', fontSize:15.5, color:'#333', lineHeight:1.85 }}>"{v.quote}"</p>
              <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                <img src={v.img} alt={v.name} style={{ width:48, height:48, borderRadius:'50%', objectFit:'cover', objectPosition:'center top', flex:'none', border:'1px solid #e2e2e2' }}
                  onError={e => { e.currentTarget.style.display='none' }} />
                <div>
                  <div style={{ fontWeight:700, fontSize:14.5 }}>{v.name}</div>
                  <div style={{ fontSize:12.5, color:'#888' }}>{v.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
