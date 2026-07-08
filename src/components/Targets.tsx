import { targets } from '../data/content'

const R = "'M PLUS Rounded 1c',sans-serif"

export default function Targets() {
  return (
    <section style={{ background:'linear-gradient(160deg,#EAF7F0,#F4FAF6)', color:'#1b2a23', padding:'clamp(52px,7vw,80px) 22px' }}>
      <div style={{ maxWidth:1000, margin:'0 auto' }}>
        <p style={{ textAlign:'center', fontFamily:R, fontWeight:900, fontSize:'clamp(26px,3.6vw,40px)', margin:'0 0 40px', color:'#1b2a23' }}>
          <span style={{ color:'#4CAF7A' }}>＼</span> こんな店舗に <span style={{ background:'linear-gradient(180deg,#F5A623,#E8621F)', WebkitBackgroundClip:'text', backgroundClip:'text', color:'transparent' }}>ぴったり</span> です！ <span style={{ color:'#4CAF7A' }}>／</span>
        </p>
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {targets.map(t => (
            <div key={t} style={{ display:'flex', alignItems:'center', gap:18, background:'#fff', borderRadius:14, padding:'18px 24px', boxShadow:'0 6px 16px rgba(46,125,91,0.07)' }}>
              <span style={{ flex:'none', width:38, height:38, borderRadius:8, background:'#F5871F', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:900, fontSize:24 }}>✓</span>
              <span style={{ fontFamily:R, fontWeight:800, fontSize:'clamp(18px,2.4vw,27px)', color:'#243430' }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
