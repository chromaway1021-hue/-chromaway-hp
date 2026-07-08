import { LINE_URL } from '../data/content'

const R = "'M PLUS Rounded 1c',sans-serif"

export default function MobileCTA() {
  return (
    <div className="mob-cta" style={{ display:'none', position:'fixed', bottom:0, left:0, right:0, zIndex:60, background:'rgba(255,255,255,0.95)', backdropFilter:'blur(12px)', borderTop:'1px solid #e6e6e6', padding:'10px 14px calc(10px + env(safe-area-inset-bottom))', gap:10 }}>
      <a href="#contact" style={{ flex:2, textAlign:'center', background:'linear-gradient(135deg,#FFB400,#FF8A00)', color:'#3a2a00', fontFamily:R, fontWeight:900, fontSize:15, padding:15, borderRadius:12, textDecoration:'none' }}>無料相談する</a>
      <a href={LINE_URL} target="_blank" rel="noopener noreferrer" style={{ flex:1, textAlign:'center', background:'#06C755', color:'#fff', fontFamily:R, fontWeight:900, fontSize:15, padding:15, borderRadius:12, textDecoration:'none' }}>LINE</a>
    </div>
  )
}
