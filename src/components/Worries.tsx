import { worries } from '../data/content'

const R = "'M PLUS Rounded 1c',sans-serif"

export default function Worries() {
  return (
    <section style={{ position:'relative', background:'#F4FAF6', padding:'clamp(60px,8vw,100px) 22px', overflow:'hidden' }}>
      <div style={{ maxWidth:1040, margin:'0 auto' }}>
        <h2 style={{ textAlign:'center', fontFamily:R, fontWeight:900, fontSize:'clamp(28px,4.4vw,52px)', margin:'0 0 12px', color:'#1b2a23', lineHeight:1.25 }}>
          こんな <span style={{ color:'#2E7D5B' }}>お悩み</span><br />ありませんか？
        </h2>
        <p style={{ textAlign:'center', color:'#667', margin:'0 auto 48px', fontWeight:500 }}>予約型ビジネスのオーナー様から、毎日のように届く声です。</p>
        <div style={{ display:'flex', flexDirection:'column', gap:16, maxWidth:880, margin:'0 auto' }}>
          {worries.map(w => (
            <div key={w} className="slide-row" style={{ background:'#fff', borderRadius:16, padding:'22px 26px', boxShadow:'0 6px 18px rgba(46,125,91,0.06)', display:'flex', alignItems:'center', gap:18 }}>
              <span style={{ flex:'none', width:34, height:34, border:'2px solid #2E7D5B', borderRadius:7, display:'flex', alignItems:'center', justifyContent:'center', color:'#2E7D5B', fontWeight:900, fontSize:20 }}>✓</span>
              <p style={{ margin:0, fontSize:'clamp(16px,2vw,21px)', fontWeight:700, color:'#33413b' }}>{w}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
