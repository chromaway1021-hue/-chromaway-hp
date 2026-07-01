import { services } from '../data/content'
import { Icon } from '../Icons'

export default function Services() {
  return (
    <section id="service" style={{ background:'#fff', padding:'clamp(64px,9vw,112px) 24px' }}>
      <div style={{ maxWidth:1120, margin:'0 auto' }}>
        <p style={{ textAlign:'center', color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>SERVICE</p>
        <h2 style={{ textAlign:'center', fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 14px', letterSpacing:'-0.01em' }}>
          月額<span style={{ fontFamily:'Montserrat,sans-serif' }}>39,800</span>円で、<br />ここまで対応。
        </h2>
        <p style={{ textAlign:'center', color:'#777', margin:'0 auto 36px', maxWidth:'34em' }}>
          店舗のデジタルに必要なものを、5つの領域でまるごとカバーします。
        </p>

        {/* Salon banner image */}
        <div style={{ position:'relative', borderRadius:22, overflow:'hidden', margin:'0 0 40px', boxShadow:'0 24px 50px rgba(13,31,24,0.14)' }}>
          <img src="/assets/salon.png" alt="清潔感のあるサロン内観" style={{ width:'100%', height:'clamp(200px,30vw,340px)', objectFit:'cover', display:'block' }} />
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(90deg,rgba(13,31,24,0.55),rgba(13,31,24,0.05) 55%,transparent)' }} />
          <div style={{ position:'absolute', left:'clamp(22px,4vw,44px)', bottom:'clamp(20px,3vw,34px)', color:'#fff', maxWidth:'24em' }}>
            <p style={{ margin:'0 0 6px', fontSize:'clamp(18px,2.4vw,26px)', fontWeight:900, lineHeight:1.35, textShadow:'0 2px 12px rgba(0,0,0,0.3)' }}>
              あなたのお店の世界観に、デジタルを合わせる。
            </p>
            <p style={{ margin:0, fontSize:13.5, opacity:0.92, textShadow:'0 1px 8px rgba(0,0,0,0.3)' }}>
              HP・LINE・予約まで、店舗らしさを保ったまま整えます。
            </p>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:20 }}>
          {services.map(s => (
            <div key={s.title} className="service-card" style={{ position:'relative', background:'#fff', border:'1px solid #ececec', borderRadius:18, padding:'30px 26px', boxShadow:'0 2px 14px rgba(0,0,0,0.03)', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:'linear-gradient(90deg,#2E7D5B,#4CAF7A)' }} />
              <div style={{ display:'flex', alignItems:'center', gap:13, marginBottom:18 }}>
                <span style={{ width:46, height:46, borderRadius:12, background:'#EAF4EF', color:'#2E7D5B', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon name={s.icon} color="#2E7D5B" size={24} />
                </span>
                <h3 style={{ margin:0, fontSize:18, fontWeight:700 }}>{s.title}</h3>
              </div>
              <ul style={{ listStyle:'none', margin:0, padding:0, display:'flex', flexDirection:'column', gap:9 }}>
                {s.items.map(it => (
                  <li key={it} style={{ display:'flex', gap:9, alignItems:'flex-start', fontSize:14.5, color:'#555' }}>
                    <span style={{ color:'#4CAF7A', fontWeight:900, flex:'none' }}>✓</span>{it}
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
