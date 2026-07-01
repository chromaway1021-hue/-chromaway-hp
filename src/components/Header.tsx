import { useState } from 'react'

export default function Header() {
  const [menu, setMenu] = useState(false)

  return (
    <header style={{ position:'sticky', top:0, zIndex:50, background:'rgba(255,255,255,0.82)', backdropFilter:'saturate(180%) blur(14px)', borderBottom:'1px solid #ececec' }}>
      <div style={{ maxWidth:1120, margin:'0 auto', padding:'0 24px', height:64, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <a href="#top" style={{ display:'flex', alignItems:'center', gap:9, textDecoration:'none', color:'#222' }}>
          <span style={{ width:26, height:26, borderRadius:7, background:'linear-gradient(135deg,#2E7D5B,#4CAF7A)', display:'inline-block' }} />
          <span style={{ fontWeight:900, fontSize:19, letterSpacing:'0.01em' }}>ChromaWay</span>
        </a>

        {/* Desktop nav */}
        <nav style={{ display:'flex', alignItems:'center', gap:26 }} className="desk-cta">
          {[['サービス','#service'],['機能','#feature'],['料金','#price'],['導入の流れ','#flow'],['よくある質問','#faq']].map(([label, href]) => (
            <a key={href} href={href} style={{ textDecoration:'none', color:'#555', fontSize:14, fontWeight:500 }}>{label}</a>
          ))}
          <a href="#service" style={{ textDecoration:'none', background:'#fff', color:'#222', fontSize:14, fontWeight:700, padding:'9px 18px', borderRadius:10, border:'1px solid #dcdcdc', marginLeft:6 }}>サービス資料を見る</a>
          <a href="#contact" style={{ textDecoration:'none', background:'#FFB400', color:'#222', fontSize:14, fontWeight:700, padding:'10px 19px', borderRadius:10 }}>無料相談する</a>
        </nav>

        {/* Hamburger */}
        <button className="mob-menu" onClick={() => setMenu(!menu)} style={{ display:'none', background:'none', border:'none', cursor:'pointer', width:42, height:42, borderRadius:10, alignItems:'center', justifyContent:'center', flexDirection:'column', gap:5, padding:0 }}>
          <span style={{ display:'block', width:22, height:2, background:'#222', borderRadius:2 }} />
          <span style={{ display:'block', width:22, height:2, background:'#222', borderRadius:2 }} />
          <span style={{ display:'block', width:22, height:2, background:'#222', borderRadius:2 }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menu && (
        <div style={{ borderTop:'1px solid #ececec', background:'#fff', padding:'8px 16px 18px', display:'flex', flexDirection:'column', gap:2 }}>
          {[['サービス','#service'],['機能','#feature'],['料金','#price'],['導入の流れ','#flow'],['よくある質問','#faq']].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)} style={{ textDecoration:'none', color:'#333', fontSize:15, fontWeight:600, padding:'13px 8px', borderBottom:'1px solid #f3f3f3' }}>{label}</a>
          ))}
          <a href="#contact" onClick={() => setMenu(false)} style={{ textDecoration:'none', background:'#FFB400', color:'#222', fontSize:15, fontWeight:700, padding:14, borderRadius:11, textAlign:'center', marginTop:10 }}>無料相談する</a>
        </div>
      )}
    </header>
  )
}
