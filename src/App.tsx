import Header from './components/Header'
import Hero from './components/Hero'
import Targets from './components/Targets'
import Worries from './components/Worries'
import Solution from './components/Solution'
import Reasons from './components/Reasons'
import Funnel from './components/Funnel'
import Services from './components/Services'
import Reservation from './components/Reservation'
import LineSection from './components/LineSection'
import Pricing from './components/Pricing'
import Steps from './components/Steps'
import Voices from './components/Voices'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import MobileCTA from './components/MobileCTA'

export default function App() {
  return (
    <div style={{ fontFamily:"'Noto Sans JP',sans-serif", color:'#243430', background:'#fff', lineHeight:1.8, overflowX:'hidden' }}>
      <a id="top" />
      <Header />
      <main>
        <Hero />
        <Targets />
        <Worries />
        <Solution />
        <Reasons />
        <Funnel />
        <Services />
        <Reservation />
        <LineSection />
        <Pricing />
        <Steps />
        <Voices />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  )
}
