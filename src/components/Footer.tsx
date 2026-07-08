const R = "'M PLUS Rounded 1c',sans-serif"

export default function Footer() {
  return (
    <footer style={{ background:'#EAF7F0', color:'#5a675f', padding:'46px 22px', borderTop:'1px solid #dbe9e2' }}>
      <div style={{ maxWidth:1140, margin:'0 auto', display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:9, color:'#1b2a23' }}>
          <span style={{ width:26, height:26, borderRadius:7, background:'linear-gradient(135deg,#2E7D5B,#4CAF7A)', display:'inline-block' }} />
          <span style={{ fontFamily:R, fontWeight:900, fontSize:18 }}>ChromaWay</span>
        </div>
        <p style={{ margin:0, fontSize:13, fontWeight:500 }}>店舗のデジタル担当｜HP・LINE・予約管理を月額サポート</p>
        <p style={{ margin:0, fontSize:12, color:'#9aa8a1' }}>© 2026 ChromaWay. All rights reserved.</p>
      </div>
    </footer>
  )
}
