import Header from './components/Header'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Cause from './components/Cause'
import Solution from './components/Solution'
import Flow from './components/Flow'
import Services from './components/Services'
import Reservation from './components/Reservation'
import LineSection from './components/LineSection'
import WebsiteSection from './components/WebsiteSection'
import Voices from './components/Voices'
import Comparison from './components/Comparison'
import Pricing from './components/Pricing'
import Steps from './components/Steps'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import { industries, LINE_URL } from './data/content'

export default function App() {
  return (
    <div style={{ fontFamily:"'Noto Sans JP',sans-serif", color:'#222222', background:'#FFFFFF', lineHeight:1.85, overflowX:'hidden' }}>
      <Header />
      <main>
        <Hero />

        {/* 対応業種バンド */}
        <section style={{ background:'#fff', borderBottom:'1px solid #f0f2f1', padding:'30px 24px' }}>
          <div style={{ maxWidth:1120, margin:'0 auto' }}>
            <p style={{ textAlign:'center', color:'#9aa6a1', fontSize:12.5, fontWeight:700, letterSpacing:'0.1em', margin:'0 0 18px' }}>
              予約型ビジネスのための、店舗デジタル支援
            </p>
            <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:10 }}>
              {industries.map(ind => (
                <span key={ind} style={{ display:'inline-flex', alignItems:'center', gap:7, background:'#F7F8F8', border:'1px solid #ebeeed', borderRadius:999, padding:'9px 16px', fontSize:13.5, fontWeight:600, color:'#4a564f' }}>
                  <span style={{ width:6, height:6, borderRadius:'50%', background:'#4CAF7A', display:'inline-block' }} />{ind}
                </span>
              ))}
            </div>
          </div>
        </section>

        <Problem />
        <Cause />
        <Solution />
        <Flow />
        <Services />
        <Reservation />
        <LineSection />
        <WebsiteSection />
        <Comparison />
        <Voices />
        <Pricing />
        <Steps />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />

      {/* スマホ固定CTAバー */}
      <div className="mob-cta" style={{ display:'none', position:'fixed', bottom:0, left:0, right:0, zIndex:60, background:'rgba(255,255,255,0.94)', backdropFilter:'blur(12px)', borderTop:'1px solid #e6e6e6', padding:'10px 14px', paddingBottom:'calc(10px + env(safe-area-inset-bottom))', gap:10 }}>
        <a href="#contact" style={{ flex:2, textAlign:'center', background:'#FFB400', color:'#222', fontWeight:700, fontSize:15, padding:14, borderRadius:11, textDecoration:'none' }}>無料相談する</a>
        <a href={LINE_URL} target="_blank" rel="noopener noreferrer" style={{ flex:1, textAlign:'center', background:'#06C755', color:'#fff', fontWeight:700, fontSize:15, padding:14, borderRadius:11, textDecoration:'none' }}>LINE</a>
      </div>
    </div>
  )
}
