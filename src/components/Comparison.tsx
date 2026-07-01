import { compareRows } from '../data/content'

export default function Comparison() {
  const YES = { v: '✓', c: '#2E7D5B' }
  const NO  = { v: '—', c: '#c4c4c4' }

  return (
    <section style={{ background:'#fff', padding:'clamp(64px,9vw,108px) 24px' }}>
      <div style={{ maxWidth:1120, margin:'0 auto' }}>
        <p style={{ textAlign:'center', color:'#2E7D5B', fontWeight:700, fontSize:14, letterSpacing:'0.08em', margin:'0 0 12px' }}>COMPARE</p>
        <h2 style={{ textAlign:'center', fontSize:'clamp(26px,3.6vw,38px)', fontWeight:900, margin:'0 0 14px', letterSpacing:'-0.01em' }}>別々に頼むより、まとめた方がシンプル。</h2>
        <p style={{ textAlign:'center', color:'#777', margin:'0 auto 44px', maxWidth:'34em' }}>同じ範囲を別々の業者に頼むと、窓口も費用も分散します。</p>
        <div style={{ overflowX:'auto', WebkitOverflowScrolling:'touch' as any }}>
          <table style={{ width:'100%', borderCollapse:'separate', borderSpacing:0, minWidth:640 }}>
            <thead>
              <tr>
                <th style={{ textAlign:'left', padding:'16px 18px', fontSize:14, color:'#777', fontWeight:600, width:'30%' }}></th>
                {['制作会社','予約システム','LINE運用会社'].map(h => (
                  <th key={h} style={{ padding:'16px 12px', fontSize:13.5, color:'#888', fontWeight:600 }}>{h}</th>
                ))}
                <th style={{ padding:'16px 12px', background:'#2E7D5B', color:'#fff', fontSize:14, fontWeight:800, borderRadius:'12px 12px 0 0' }}>ChromaWay</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map(row => {
                const vals = [
                  row.a ? YES : NO,
                  row.b ? YES : NO,
                  row.c ? YES : NO,
                ]
                return (
                  <tr key={row.label}>
                    <td style={{ padding:'15px 18px', fontSize:14.5, fontWeight:600, color:'#333', borderTop:'1px solid #f0f0f0' }}>{row.label}</td>
                    {vals.map((v, i) => (
                      <td key={i} style={{ textAlign:'center', padding:'15px 12px', borderTop:'1px solid #f0f0f0', fontSize:16, color:v.c }}>{v.v}</td>
                    ))}
                    <td style={{ textAlign:'center', padding:'15px 12px', background:'#EAF4EF', borderTop:'1px solid #dceae3', fontSize:17, color:'#2E7D5B', fontWeight:900 }}>✓</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
