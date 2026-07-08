import { useEffect, useState } from 'react'
import { reservation } from '../data/content'
import booking1 from '../assets/booking-1.jpg'
import booking2 from '../assets/booking-2.jpg'
import booking3 from '../assets/booking-3.jpg'
import booking4 from '../assets/booking-4.jpg'

const R = "'M PLUS Rounded 1c',sans-serif"
const SHOTS = [
  { src: booking1, alt: 'メニューを選ぶ' },
  { src: booking2, alt: '担当を選ぶ' },
  { src: booking3, alt: '日時を選ぶ' },
  { src: booking4, alt: 'お客様情報' },
]

export default function Reservation() {
  const [shot, setShot] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setShot(s => (s + 1) % SHOTS.length), 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <section style={{ background:'#F4FAF6', padding:'clamp(60px,8vw,100px) 22px' }}>
      <div className="hero-grid" style={{ maxWidth:1140, margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(28px,4vw,60px)', alignItems:'center' }}>
        <div className="flip" style={{ order:2, display:'flex', justifyContent:'center' }}>
          <div style={{ width:'clamp(240px,72%,296px)' }}>
            <div style={{ position:'relative', background:'#0d0d0f', borderRadius:46, padding:11, boxShadow:'0 36px 70px rgba(13,31,24,0.26),0 6px 16px rgba(0,0,0,0.16)' }}>
              <div style={{ position:'absolute', top:21, left:'50%', transform:'translateX(-50%)', width:92, height:25, background:'#0d0d0f', borderRadius:14, zIndex:8 }} />
              <div style={{ position:'relative', borderRadius:36, overflow:'hidden', background:'#FAF4EC', aspectRatio:'9 / 17.4' }}>
                {SHOTS.map((s, i) => (
                  <img key={s.src} src={s.src} alt={s.alt} style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'contain', transition:'opacity .65s ease', opacity: shot === i ? 1 : 0 }} />
                ))}
                <div style={{ position:'absolute', left:'50%', bottom:'8.5%', width:62, height:62, marginLeft:-31, borderRadius:'50%', border:'2px solid rgba(123,30,54,0.5)', animation:'tapRipple 2.2s ease-out infinite', pointerEvents:'none' }} />
                <div style={{ position:'absolute', left:'50%', bottom:'11.2%', width:16, height:16, marginLeft:-8, borderRadius:'50%', background:'rgba(123,30,54,0.85)', boxShadow:'0 2px 8px rgba(0,0,0,0.3)', animation:'tapDot 2.2s ease-in-out infinite', pointerEvents:'none' }} />
              </div>
            </div>
            <div style={{ display:'flex', justifyContent:'center', gap:8, marginTop:18 }}>
              {SHOTS.map((_, i) => (
                <span key={i} style={{ height:7, borderRadius:999, transition:'all .45s ease', width: shot === i ? 22 : 7, background: shot === i ? '#2E7D5B' : '#cdd8d3' }} />
              ))}
            </div>
          </div>
        </div>
        <div className="rsv-text">
          <div style={{ position:'relative', display:'inline-block', marginBottom:18 }}>
            <div style={{ background:'#F5871F', color:'#fff', fontFamily:R, fontWeight:800, fontSize:15, padding:'8px 18px', borderRadius:10 }}>RESERVATION</div>
          </div>
          <h2 style={{ fontFamily:R, fontWeight:900, fontSize:'clamp(26px,3.6vw,42px)', margin:'0 0 22px', color:'#1b2a23', lineHeight:1.25 }}>
            スマホで完結。<br /><span style={{ color:'#2E7D5B' }}>5ステップ</span>の予約フロー。
          </h2>
          <ul style={{ listStyle:'none', margin:'0 0 20px', padding:0, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))', gap:12 }}>
            {reservation.map(r => (
              <li key={r} style={{ display:'flex', gap:10, alignItems:'flex-start', fontSize:15, color:'#44514a', fontWeight:600 }}>
                <span style={{ color:'#2E7D5B', fontWeight:900, flex:'none' }}>✓</span>{r}
              </li>
            ))}
          </ul>
          <p style={{ color:'#667', fontSize:13.5, margin:0, background:'#fff', border:'1px solid #e8efeb', borderRadius:12, padding:'14px 18px', fontWeight:500 }}>決済はSquareなど、既存サービスとの併用が可能です。</p>
        </div>
      </div>
    </section>
  )
}
