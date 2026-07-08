import { voices } from '../data/content'
import voice1 from '../assets/voice-1.png'
import voice2 from '../assets/voice-2.png'
import voice3 from '../assets/voice-3.png'

const R = "'M PLUS Rounded 1c',sans-serif"
const MS = "'Montserrat',sans-serif"
const IMGS = [voice1, voice2, voice3]

export default function Voices() {
  return (
    <section style={{ background:'#F4FAF6', padding:'clamp(60px,8vw,100px) 22px' }}>
      <div style={{ maxWidth:1140, margin:'0 auto' }}>
        <p style={{ textAlign:'center', fontFamily:MS, fontWeight:800, letterSpacing:'0.14em', color:'#4CAF7A', margin:'0 0 10px' }}>VOICE</p>
        <h2 style={{ textAlign:'center', fontFamily:R, fontWeight:900, fontSize:'clamp(27px,4.2vw,50px)', margin:'0 0 50px', color:'#1b2a23' }}>
          導入した店舗オーナーの<span style={{ color:'#E8621F' }}>声</span>
        </h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:22 }}>
          {voices.map((v, i) => (
            <div key={v.name} className="lift" style={{ position:'relative', background:'#fff', borderRadius:20, padding:'36px 30px 30px', boxShadow:'0 8px 22px rgba(46,125,91,0.07)' }}>
              <div style={{ fontFamily:'Georgia,serif', fontSize:56, lineHeight:1, color:'#F5A623', height:30 }}>“</div>
              <p style={{ margin:'0 0 24px', fontSize:15.5, color:'#33413b', lineHeight:1.85, fontWeight:500 }}>{v.quote}</p>
              <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                <img src={IMGS[i]} alt={v.name} style={{ width:52, height:52, borderRadius:'50%', objectFit:'cover', objectPosition:'center top' }} />
                <div>
                  <div style={{ fontFamily:R, fontWeight:800, fontSize:15 }}>{v.name}</div>
                  <div style={{ fontSize:12.5, color:'#889' }}>{v.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
