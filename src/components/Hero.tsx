import hero from '../assets/hero.png'

const R = "'M PLUS Rounded 1c',sans-serif"
const MS = "'Montserrat',sans-serif"

export default function Hero() {
  return (
    <section style={{ position:'relative', background:'linear-gradient(160deg,#F0F8F3 0%,#FFFFFF 55%)', padding:'clamp(44px,6vw,72px) 22px clamp(56px,7vw,88px)', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:-140, right:-120, width:440, height:440, borderRadius:'50%', background:'radial-gradient(circle,rgba(76,175,122,0.16),transparent 70%)', pointerEvents:'none' }} />
      <div className="hero-grid" style={{ position:'relative', maxWidth:1140, margin:'0 auto', display:'grid', gridTemplateColumns:'1.02fr 0.98fr', gridTemplateAreas:"'head media' 'body media'", gap:'clamp(20px,3vw,56px) clamp(28px,4vw,56px)', alignItems:'center' }}>
        <div style={{ gridArea:'head' }}>
          {/* 吹き出し */}
          <div style={{ position:'relative', display:'inline-block', marginBottom:22 }}>
            <div style={{ background:'#E8621F', color:'#fff', fontFamily:R, fontWeight:800, fontSize:'clamp(18px,2.4vw,24px)', padding:'11px 26px', borderRadius:12, letterSpacing:'0.02em' }}>こんな店舗にぴったり！</div>
            <div style={{ position:'absolute', bottom:-7, left:38, width:18, height:18, background:'#E8621F', transform:'rotate(45deg)' }} />
          </div>
          <h1 style={{ fontFamily:R, fontWeight:900, fontSize:'clamp(38px,6vw,68px)', lineHeight:1.16, letterSpacing:'-0.01em', margin:0, color:'#1b2a23' }}>
            デジタルのすべて<br />
            <span style={{ background:'linear-gradient(180deg,#F5A623,#E8621F)', WebkitBackgroundClip:'text', backgroundClip:'text', color:'transparent' }}>まるっと</span>お任せ
          </h1>
        </div>
        <div style={{ gridArea:'body' }}>
          <div style={{ display:'flex', flexWrap:'nowrap', gap:8, alignItems:'center', marginBottom:24 }}>
            <span style={{ background:'#2E7D5B', color:'#fff', fontFamily:R, fontWeight:800, fontSize:'clamp(16px,2.6vw,30px)', padding:'6px 14px', borderRadius:10, whiteSpace:'nowrap' }}>HP・LINE・予約管理</span>
            <span style={{ fontFamily:R, fontWeight:900, fontSize:'clamp(15px,2.6vw,32px)', color:'#1b2a23', whiteSpace:'nowrap' }}>を月額まるごと代行。</span>
          </div>
          <p style={{ fontSize:'clamp(15px,1.7vw,18px)', color:'#556', margin:'0 0 28px', maxWidth:'28em', fontWeight:500 }}>
            「更新できない」「相談先がない」をぜんぶ解決。<strong style={{ color:'#2E7D5B' }}>あなたのお店のデジタル担当</strong>として、私たちが継続サポートします。
          </p>
          <div style={{ display:'flex', flexWrap:'nowrap', gap:12, marginBottom:22 }}>
            <a href="#contact" style={{ flex:1, display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8, background:'linear-gradient(135deg,#FFB400,#FF8A00)', color:'#3a2a00', fontFamily:R, fontWeight:900, fontSize:'clamp(15px,2vw,20px)', padding:'18px 20px', borderRadius:14, textDecoration:'none', boxShadow:'0 12px 26px rgba(255,138,0,0.32)', whiteSpace:'nowrap' }}>まずは無料相談 <span style={{ fontSize:18 }}>►</span></a>
            <a href="#service" style={{ flex:1, display:'inline-flex', alignItems:'center', justifyContent:'center', gap:10, background:'#fff', color:'#2E7D5B', fontFamily:R, fontWeight:800, fontSize:'clamp(14px,1.9vw,19px)', padding:'18px 18px', borderRadius:14, textDecoration:'none', border:'2px solid #2E7D5B', whiteSpace:'nowrap' }}>サービスを見る</a>
          </div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:14, background:'#fff', border:'1px solid #e3ece8', borderRadius:14, padding:'12px 20px', boxShadow:'0 6px 18px rgba(46,125,91,0.06)' }}>
            <span style={{ fontFamily:R, fontWeight:800, fontSize:15, color:'#556' }}>月額</span>
            <span style={{ fontFamily:MS, fontWeight:800, fontSize:'clamp(28px,4vw,40px)', color:'#2E7D5B', lineHeight:1 }}>¥39,800</span>
            <span style={{ background:'#FFEFD1', color:'#B26A00', fontWeight:900, fontSize:13, padding:'5px 12px', borderRadius:999 }}>初期費用0円・縛りなし</span>
          </div>
        </div>
        <div style={{ gridArea:'media', position:'relative' }}>
          <div style={{ borderRadius:22, overflow:'hidden', boxShadow:'0 30px 60px rgba(46,125,91,0.18)', border:'5px solid #fff', height:'clamp(300px,44vw,520px)' }}>
            <img src={hero} alt="店舗で接客するオーナー" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'70% 30%', display:'block' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
