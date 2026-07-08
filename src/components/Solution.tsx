import meeting from '../assets/meeting.png'

const R = "'M PLUS Rounded 1c',sans-serif"
const MS = "'Montserrat',sans-serif"

export default function Solution() {
  return (
    <section style={{ position:'relative', background:'#fff', padding:'clamp(56px,7vw,96px) 22px', textAlign:'center', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, fontFamily:MS, fontWeight:800, fontSize:'clamp(120px,22vw,300px)', color:'#F4FAF6', display:'flex', alignItems:'center', justifyContent:'center', pointerEvents:'none', letterSpacing:'0.05em' }}>SOLUTION</div>
      <div style={{ position:'relative', maxWidth:960, margin:'0 auto' }}>
        <div style={{ position:'relative', display:'inline-block', marginBottom:26 }}>
          <div style={{ background:'#2E7D5B', color:'#fff', fontFamily:R, fontWeight:800, fontSize:'clamp(17px,2.2vw,24px)', padding:'10px 28px', borderRadius:12 }}>その悩み、ぜんぶ</div>
          <div style={{ position:'absolute', bottom:-7, left:'50%', marginLeft:-9, width:18, height:18, background:'#2E7D5B', transform:'rotate(45deg)' }} />
        </div>
        <h2 style={{ fontFamily:R, fontWeight:900, fontSize:'clamp(30px,5.2vw,60px)', lineHeight:1.22, margin:'0 0 36px', color:'#1b2a23' }}>
          <span style={{ background:'linear-gradient(180deg,#F5A623,#E8621F)', WebkitBackgroundClip:'text', backgroundClip:'text', color:'transparent' }}>ChromaWay</span> が<br />まるごと解決します！
        </h2>
        <div style={{ borderRadius:22, overflow:'hidden', boxShadow:'0 26px 54px rgba(46,125,91,0.18)', border:'5px solid #fff', maxWidth:820, margin:'0 auto' }}>
          <img src={meeting} alt="専任担当がお店に伴走" style={{ width:'100%', height:'clamp(260px,34vw,420px)', objectFit:'cover', display:'block' }} />
        </div>
        <p style={{ fontFamily:R, fontWeight:800, fontSize:'clamp(18px,2.4vw,26px)', color:'#33413b', margin:'32px 0 0' }}>
          私たちは制作会社ではなく、<span style={{ color:'#2E7D5B' }}>あなたのお店の「デジタル担当」</span>です。
        </p>
      </div>
    </section>
  )
}
