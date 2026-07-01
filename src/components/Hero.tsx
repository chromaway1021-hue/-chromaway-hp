export default function Hero() {
  return (
    <section style={{ position:'relative', background:'linear-gradient(180deg,#F7F8F8 0%,#FFFFFF 100%)', padding:'clamp(56px,9vw,104px) 24px', overflow:'hidden' }}>
      <a id="top" />
      {/* Dot grid */}
      <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(#d2e2da 1.2px,transparent 1.2px)', backgroundSize:'22px 22px', opacity:0.6, maskImage:'radial-gradient(120% 80% at 50% 20%,#000,transparent 75%)', WebkitMaskImage:'radial-gradient(120% 80% at 50% 20%,#000,transparent 75%)', pointerEvents:'none' }} />
      {/* Glow circles */}
      <div style={{ position:'absolute', top:-160, right:-120, width:420, height:420, borderRadius:'50%', background:'radial-gradient(circle,rgba(76,175,122,0.16),transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:-40, left:-110, width:360, height:360, borderRadius:'50%', background:'radial-gradient(circle,rgba(46,125,91,0.12),transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:34, right:'18%', width:64, height:64, borderRadius:18, background:'linear-gradient(135deg,rgba(76,175,122,0.18),rgba(46,125,91,0.08))', transform:'rotate(14deg)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:120, left:'8%', width:14, height:14, borderRadius:'50%', background:'rgba(255,180,0,0.5)', pointerEvents:'none' }} />

      <div style={{ position:'relative', maxWidth:1120, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(330px,1fr))', gap:'clamp(36px,5vw,72px)', alignItems:'center' }}>
        {/* Left */}
        <div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#EAF4EF', color:'#2E7D5B', fontSize:13, fontWeight:700, padding:'7px 14px', borderRadius:999, marginBottom:24 }}>
            <span style={{ width:7, height:7, borderRadius:'50%', background:'#2E7D5B', display:'inline-block' }} />
            店舗のデジタル担当
          </div>
          <h1 style={{ fontSize:'clamp(34px,5.2vw,54px)', lineHeight:1.25, fontWeight:900, letterSpacing:'-0.01em', margin:'0 0 22px' }}>
            店舗運営を、<br />もっと<span style={{ color:'#2E7D5B' }}>シンプル</span>に。
          </h1>
          <p style={{ fontSize:'clamp(16px,1.7vw,19px)', color:'#555', margin:'0 0 14px', maxWidth:'30em' }}>
            ホームページ・LINE・予約管理・保守まで。<br />デジタルのことは、すべてChromaWayにお任せください。
          </p>
          <p style={{ fontSize:15, color:'#777', margin:'0 0 34px' }}>
            月額<span style={{ fontFamily:'Montserrat,sans-serif', fontWeight:700, color:'#222', fontSize:18, margin:'0 2px' }}>39,800</span>円で、店舗のデジタル担当に。
          </p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:14 }}>
            <a href="#contact" style={{ display:'inline-flex', alignItems:'center', justifyContent:'space-between', gap:14, background:'#FFB400', color:'#222', fontWeight:700, fontSize:16, padding:'16px 26px', borderRadius:12, textDecoration:'none', boxShadow:'0 8px 22px rgba(255,180,0,0.28)', minWidth:188 }}>
              無料相談する<span style={{ color:'#222', fontSize:15, fontWeight:700 }}>›</span>
            </a>
            <a href="#service" style={{ display:'inline-flex', alignItems:'center', justifyContent:'space-between', gap:14, background:'#fff', color:'#222', fontWeight:700, fontSize:16, padding:'16px 24px', borderRadius:12, textDecoration:'none', border:'1px solid #dcdcdc', minWidth:188 }}>
              サービス資料を見る<span style={{ color:'#888', fontSize:15, fontWeight:700 }}>›</span>
            </a>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:24, marginTop:34 }}>
            {['窓口はひとつだけ','毎月改善','IT知識ゼロでもOK'].map(b => (
              <div key={b} style={{ display:'flex', alignItems:'center', gap:9, color:'#666', fontSize:13.5, fontWeight:500 }}>
                <span style={{ color:'#2E7D5B', fontWeight:900 }}>✓</span>{b}
              </div>
            ))}
          </div>
        </div>

        {/* Right – hero image */}
        <div style={{ position:'relative' }}>
          <div style={{ height:'clamp(360px,44vw,540px)', borderRadius:20, overflow:'hidden', boxShadow:'0 30px 60px rgba(46,125,91,0.14)', border:'1px solid #e7e7e7' }}>
            <img src="/assets/hero.png" alt="店舗で接客するオーナー" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
          </div>
          {/* Floating card */}
          <div style={{ position:'absolute', bottom:-20, left:-16, background:'#fff', borderRadius:14, boxShadow:'0 18px 40px rgba(0,0,0,0.12)', padding:'13px 18px', display:'flex', alignItems:'center', gap:12, border:'1px solid #f0f0f0' }}>
            <span style={{ width:40, height:40, borderRadius:11, background:'#06C755', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:800, fontFamily:'Montserrat,sans-serif', letterSpacing:'0.02em' }}>LINE</span>
            <div>
              <div style={{ fontSize:12, color:'#999' }}>LINEで簡単予約</div>
              <div style={{ fontWeight:700, fontSize:14 }}>本日 <span style={{ fontFamily:'Montserrat,sans-serif' }}>3</span>件 入りました</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
