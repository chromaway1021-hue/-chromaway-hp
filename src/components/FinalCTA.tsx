import { LINE_URL, MAIL_TO } from '../data/content'
import hero from '../assets/hero.png'

const R = "'M PLUS Rounded 1c',sans-serif"

export default function FinalCTA() {
  return (
    <section id="contact" style={{ position:'relative', background:'linear-gradient(135deg,#2E7D5B,#236047)', color:'#fff', padding:'clamp(66px,9vw,116px) 22px', overflow:'hidden' }}>
      <img src={hero} alt="" aria-hidden="true" style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:0.16, mixBlendMode:'luminosity' }} />
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(46,125,91,0.86),rgba(35,96,71,0.92))' }} />
      <div style={{ position:'relative', maxWidth:780, margin:'0 auto', textAlign:'center' }}>
        <h2 style={{ fontFamily:R, fontWeight:900, fontSize:'clamp(30px,5vw,58px)', lineHeight:1.22, margin:'0 0 24px' }}>
          あなたは、<br />お店に集中してください。
        </h2>
        <p style={{ fontSize:'clamp(16px,1.9vw,19px)', color:'#d4e8de', margin:'0 auto 44px', maxWidth:'28em', fontWeight:500 }}>
          ホームページもLINEも予約も保守も。デジタルのことは、すべてChromaWayが担当します。
        </p>
        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:14 }}>
          <a href={MAIL_TO} style={{ background:'linear-gradient(135deg,#FFB400,#FF8A00)', color:'#3a2a00', fontFamily:R, fontWeight:900, fontSize:'clamp(17px,2vw,20px)', padding:'19px 40px', borderRadius:14, textDecoration:'none', boxShadow:'0 14px 32px rgba(0,0,0,0.24)' }}>まずは無料相談する ►</a>
          <a href={LINE_URL} target="_blank" rel="noopener noreferrer" style={{ background:'#06C755', color:'#fff', fontFamily:R, fontWeight:900, fontSize:'clamp(16px,1.9vw,19px)', padding:'19px 34px', borderRadius:14, textDecoration:'none' }}>LINEで相談する</a>
        </div>
      </div>
    </section>
  )
}
