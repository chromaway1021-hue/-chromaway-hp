export default function Footer() {
  return (
    <footer style={{ background:'#0E1F18', color:'#9fb0a8', padding:'48px 24px' }}>
      <div style={{ maxWidth:1120, margin:'0 auto', display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:9, color:'#fff' }}>
          <span style={{ width:24, height:24, borderRadius:7, background:'linear-gradient(135deg,#2E7D5B,#4CAF7A)', display:'inline-block' }} />
          <span style={{ fontWeight:900, fontSize:17 }}>ChromaWay</span>
        </div>
        <p style={{ margin:0, fontSize:13 }}>店舗のデジタル担当｜HP・LINE・予約管理を月額サポート</p>
        <p style={{ margin:0, fontSize:12, color:'#6f817a' }}>© 2026 ChromaWay. All rights reserved.</p>
      </div>
    </footer>
  )
}
