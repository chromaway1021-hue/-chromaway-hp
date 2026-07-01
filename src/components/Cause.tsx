import { scattered } from '../data/content'
import { Icon } from '../Icons'

const SG = '#8a948f'

export default function Cause() {
  return (
    <section style={{ background:'#F7F8F8', padding:'clamp(64px,9vw,108px) 24px' }}>
      <div style={{ maxWidth:1120, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))', gap:'clamp(36px,5vw,64px)', alignItems:'center' }}>
        <div>
          <p style={{ color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>CAUSE</p>
          <h2 style={{ fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 20px', letterSpacing:'-0.01em', lineHeight:1.3 }}>
            原因は、デジタル管理が<br />バラバラだから。
          </h2>
          <p style={{ color:'#555', fontSize:16, margin:'0 0 16px', maxWidth:'30em' }}>
            ホームページは制作会社。LINEは自分で管理。予約は別システム。サーバーやドメインはよく分からない。
          </p>
          <p style={{ color:'#555', fontSize:16, margin:0, maxWidth:'30em' }}>
            結果として、<strong style={{ color:'#222', fontWeight:700 }}>オーナー自身がすべてを管理する</strong>状態になっています。
          </p>
        </div>
        <div style={{ position:'relative', background:'#fff', borderRadius:20, border:'1px solid #ececec', padding:'30px 24px', boxShadow:'0 14px 36px rgba(13,31,24,0.06)' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
            {scattered.map(s => (
              <div key={s.label} style={{ background:'#F7F8F8', border:'1px dashed #d6dbd9', borderRadius:11, padding:'16px 8px', textAlign:'center', transform:`rotate(${s.rot})` }}>
                <div style={{ display:'flex', justifyContent:'center', marginBottom:6 }}>
                  <Icon name={s.icon} color={SG} size={20} />
                </div>
                <div style={{ fontSize:12, color:'#666', fontWeight:600 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign:'center', marginTop:20, color:'#b94a48', fontSize:13, fontWeight:700 }}>↑ 全部バラバラで、つながっていない</div>
        </div>
      </div>
    </section>
  )
}
