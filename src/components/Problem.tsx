import { pains } from '../data/content'
import { Icon } from '../Icons'

const PG = '#6b7d76'

export default function Problem() {
  return (
    <section style={{ background:'#fff', padding:'clamp(64px,9vw,108px) 24px' }}>
      <div style={{ maxWidth:1120, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(310px,1fr))', gap:'clamp(36px,5vw,64px)', alignItems:'center' }}>
        {/* Image */}
        <div>
          <div style={{ borderRadius:22, overflow:'hidden', border:'1px solid #e9e9e9', boxShadow:'0 28px 56px rgba(13,31,24,0.16)' }}>
            <img src="/assets/cause.png" alt="デジタル管理に悩む店舗オーナー" style={{ width:'100%', height:'clamp(360px,46vw,520px)', objectFit:'cover', display:'block' }} />
          </div>
        </div>
        {/* Text */}
        <div>
          <p style={{ color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>PROBLEM</p>
          <h2 style={{ fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 14px', letterSpacing:'-0.01em', lineHeight:1.3 }}>
            こんなお悩み、<br />ありませんか？
          </h2>
          <p style={{ color:'#777', margin:'0 0 26px', maxWidth:'30em' }}>予約型ビジネスのオーナーから、毎日のように届く声です。</p>
          <div style={{ display:'flex', flexDirection:'column' }}>
            {pains.map(p => (
              <div key={p.no} style={{ display:'flex', gap:16, alignItems:'center', padding:'15px 4px', borderTop:'1px solid #f0f1f0' }}>
                <span style={{ flex:'none', fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:15, color:'#cfd9d4', width:26 }}>{p.no}</span>
                <span style={{ flex:'none', width:34, height:34, borderRadius:9, background:'#F4F6F5', border:'1px solid #eaecec', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon name={p.icon} color={PG} size={20} />
                </span>
                <p style={{ margin:0, fontSize:15.5, fontWeight:500, color:'#333', lineHeight:1.6 }}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
