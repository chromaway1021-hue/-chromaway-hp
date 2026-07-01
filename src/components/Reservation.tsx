import { useState, useEffect } from 'react'
import { reservationFeatures } from '../data/content'

export default function Reservation() {
  const [shot, setShot] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setShot(s => (s + 1) % 4), 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="feature" style={{ background:'#F7F8F8', padding:'clamp(64px,9vw,108px) 24px' }}>
      <div style={{ maxWidth:1120, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))', gap:'clamp(36px,5vw,64px)', alignItems:'center' }}>
        {/* iPhone mockup */}
        <div style={{ order:2, display:'flex', justifyContent:'center' }}>
          <div style={{ width:'clamp(248px,76%,300px)' }}>
            <div style={{ position:'relative', background:'#0d0d0f', borderRadius:46, padding:11, boxShadow:'0 36px 70px rgba(13,31,24,0.26),0 6px 16px rgba(0,0,0,0.16)' }}>
              {/* Notch */}
              <div style={{ position:'absolute', top:21, left:'50%', transform:'translateX(-50%)', width:92, height:25, background:'#0d0d0f', borderRadius:14, zIndex:8 }} />
              {/* Screen */}
              <div style={{ position:'relative', borderRadius:36, overflow:'hidden', background:'#FAF4EC', aspectRatio:'9 / 17.4' }}>
                {[1,2,3,4].map(n => (
                  <img key={n} src={`/assets/booking-${n}.jpg`} alt={`予約ステップ${n}`}
                    style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'contain', objectPosition:'center', transition:'opacity .65s ease', opacity: shot === n-1 ? 1 : 0 }} />
                ))}
                {/* Tap ripple */}
                <div style={{ position:'absolute', left:'50%', bottom:'8.5%', width:62, height:62, marginLeft:-31, borderRadius:'50%', border:'2px solid rgba(123,30,54,0.5)', animation:'tapRipple 2.2s ease-out infinite', pointerEvents:'none' }} />
                <div style={{ position:'absolute', left:'50%', bottom:'11.2%', width:16, height:16, marginLeft:-8, borderRadius:'50%', background:'rgba(123,30,54,0.85)', boxShadow:'0 2px 8px rgba(0,0,0,0.3)', animation:'tapDot 2.2s ease-in-out infinite', pointerEvents:'none' }} />
              </div>
            </div>
            {/* Dots */}
            <div style={{ display:'flex', justifyContent:'center', gap:8, marginTop:20 }}>
              {[0,1,2,3].map(i => (
                <span key={i} style={{ height:7, borderRadius:999, transition:'all .45s ease', width: i===shot ? 22 : 7, background: i===shot ? '#2E7D5B' : '#cfd6d3', display:'inline-block' }} />
              ))}
            </div>
            <p style={{ textAlign:'center', color:'#999', fontSize:12.5, margin:'12px 0 0' }}>スマホで完結する、5ステップの予約フロー</p>
          </div>
        </div>

        {/* Text */}
        <div>
          <p style={{ color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>RESERVATION</p>
          <h2 style={{ fontSize:'clamp(26px,3.4vw,36px)', fontWeight:900, margin:'0 0 20px', letterSpacing:'-0.01em', lineHeight:1.3 }}>
            お店に合わせて使える、<br />予約管理。
          </h2>
          <ul style={{ listStyle:'none', margin:'0 0 18px', padding:0, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:10 }}>
            {reservationFeatures.map(r => (
              <li key={r} style={{ display:'flex', gap:9, alignItems:'flex-start', fontSize:14.5, color:'#444' }}>
                <span style={{ color:'#2E7D5B', fontWeight:900, flex:'none' }}>✓</span>{r}
              </li>
            ))}
          </ul>
          <p style={{ color:'#777', fontSize:13.5, margin:0, background:'#fff', border:'1px solid #ececec', borderRadius:10, padding:'12px 16px' }}>
            決済はSquareなど、既存サービスとの併用も可能です。
          </p>
        </div>
      </div>
    </section>
  )
}
