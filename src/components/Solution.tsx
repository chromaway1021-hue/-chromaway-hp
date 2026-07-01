export default function Solution() {
  return (
    <>
      {/* Solution */}
      <section style={{ background:'#fff', padding:'clamp(64px,9vw,112px) 24px' }}>
        <div style={{ maxWidth:980, margin:'0 auto', textAlign:'center' }}>
          <p style={{ color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 14px' }}>SOLUTION</p>
          <h2 style={{ fontSize:'clamp(28px,4vw,44px)', fontWeight:900, margin:'0 0 22px', letterSpacing:'-0.01em' }}>
            ChromaWayなら、<br />窓口は一つだけ。
          </h2>
          <p style={{ color:'#555', fontSize:'clamp(16px,1.7vw,18px)', margin:'0 auto 40px', maxWidth:'32em' }}>
            ホームページ、LINE、LP、<br />予約管理、保守まで。店舗の<br />デジタル周りを、まとめて一括サポートします。
          </p>
          <div style={{ position:'relative', display:'inline-block', borderRadius:20, overflow:'hidden', boxShadow:'0 24px 50px rgba(46,125,91,0.22)', maxWidth:640 }}>
            <img src="/assets/hero.png" alt="" aria-hidden style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:0.28, mixBlendMode:'luminosity' }} />
            <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(46,125,91,0.92),rgba(76,175,122,0.88))' }} />
            <div style={{ position:'relative', color:'#fff', padding:'clamp(30px,4vw,46px) clamp(28px,5vw,60px)' }}>
              <p style={{ margin:'0 0 8px', fontSize:15, opacity:0.92 }}>私たちは、ホームページ制作会社ではありません。</p>
              <p style={{ margin:0, fontSize:'clamp(22px,3vw,30px)', fontWeight:900, lineHeight:1.4 }}>
                私たちは、<br />あなたのお店の<br />「デジタル担当」です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner */}
      <section style={{ background:'#fff', padding:'0 24px clamp(56px,8vw,96px)' }}>
        <div style={{ maxWidth:1120, margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))', gap:'clamp(36px,5vw,64px)', alignItems:'center' }}>
          <div style={{ borderRadius:20, overflow:'hidden', border:'1px solid #e6e6e6', boxShadow:'0 24px 50px rgba(13,31,24,0.12)' }}>
            <img src="/assets/support.png" alt="ChromaWayの担当者" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
          </div>
          <div>
            <p style={{ color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>PARTNER</p>
            <h2 style={{ fontSize:'clamp(24px,3.2vw,34px)', fontWeight:900, margin:'0 0 18px', letterSpacing:'-0.01em', lineHeight:1.35 }}>
              「誰に聞けばいい？」が、<br />なくなります。
            </h2>
            <p style={{ color:'#555', fontSize:16, margin:'0 0 24px', maxWidth:'30em' }}>
              専任の担当者が、あなたのお店の状況を理解したうえで伴走。困ったときの相談先は、いつもひとつです。
            </p>
            {['店舗のことを分かった専任担当がつく','相談・修正の窓口はいつでも一つ','公開して終わりではなく、毎月の改善まで伴走'].map(t => (
              <div key={t} style={{ display:'flex', gap:12, alignItems:'flex-start', marginBottom:12 }}>
                <span style={{ flex:'none', width:24, height:24, borderRadius:'50%', background:'#EAF4EF', color:'#2E7D5B', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:900, fontSize:13 }}>✓</span>
                <span style={{ fontSize:15, color:'#333', fontWeight:500 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
