import { useState } from 'react'

const R = "'M PLUS Rounded 1c',sans-serif"

const NAV: [string, string][] = [
  ['選ばれる理由', '#reason'],
  ['サービス', '#service'],
  ['料金', '#price'],
  ['よくある質問', '#faq'],
]

export default function Header() {
  const [menu, setMenu] = useState(false)
  return (
    <header style={{ position:'sticky', top:0, zIndex:50, background:'rgba(255,255,255,0.92)', backdropFilter:'saturate(180%) blur(12px)', borderBottom:'1px solid #eef0ef' }}>
      <div style={{ maxWidth:1140, margin:'0 auto', padding:'0 22px', height:66, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <a href="#top" style={{ display:'flex', alignItems:'center', gap:9, textDecoration:'none', color:'#1b2a23' }}>
          <span style={{ width:28, height:28, borderRadius:8, background:'linear-gradient(135deg,#2E7D5B,#4CAF7A)', display:'inline-block' }} />
          <span style={{ fontFamily:R, fontWeight:900, fontSize:21, letterSpacing:'0.01em' }}>ChromaWay</span>
        </a>
        <nav className="desk-cta" style={{ display:'flex', alignItems:'center', gap:24 }}>
          {NAV.map(([label, href]) => (
            <a key={href} href={href} style={{ textDecoration:'none', color:'#4a564f', fontSize:14, fontWeight:700 }}>{label}</a>
          ))}
          <a href="#contact" style={{ textDecoration:'none', background:'linear-gradient(135deg,#FFB400,#FF9A00)', color:'#3a2a00', fontSize:14, fontWeight:900, padding:'11px 22px', borderRadius:999, boxShadow:'0 6px 16px rgba(255,154,0,0.3)' }}>無料相談する</a>
        </nav>
        <button className="mob-menu" onClick={() => setMenu(m => !m)} style={{ display:'none', background:'none', border:'none', cursor:'pointer', width:44, height:44, borderRadius:10, alignItems:'center', justifyContent:'center', flexDirection:'column', gap:5, padding:0 }} aria-label="メニュー">
          <span style={{ display:'block', width:24, height:3, background:'#2E7D5B', borderRadius:3 }} />
          <span style={{ display:'block', width:24, height:3, background:'#2E7D5B', borderRadius:3 }} />
          <span style={{ display:'block', width:24, height:3, background:'#2E7D5B', borderRadius:3 }} />
        </button>
      </div>
      {menu && (
        <div style={{ borderTop:'1px solid #eef0ef', background:'#fff', padding:'8px 16px 18px', display:'flex', flexDirection:'column', gap:2 }}>
          {NAV.map(([label, href], i) => (
            <a key={href} href={href} onClick={() => setMenu(false)} style={{ textDecoration:'none', color:'#333', fontSize:15, fontWeight:700, padding:'13px 8px', borderBottom: i < NAV.length - 1 ? '1px solid #f3f3f3' : 'none' }}>{label}</a>
          ))}
          <a href="#contact" onClick={() => setMenu(false)} style={{ textDecoration:'none', background:'linear-gradient(135deg,#FFB400,#FF9A00)', color:'#3a2a00', fontSize:15, fontWeight:900, padding:14, borderRadius:12, textAlign:'center', marginTop:10 }}>無料相談する</a>
        </div>
      )}
    </header>
  )
}
