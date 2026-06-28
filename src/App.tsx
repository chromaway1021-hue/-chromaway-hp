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

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Cause />
        <Solution />
        <Flow />
        <Services />
        <Reservation />
        <LineSection />
        <WebsiteSection />
        <Voices />
        <Comparison />
        <Pricing />
        <Steps />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />

      {/* 固定ボトムCTA（スマホのみ） */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-100 bg-white/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
        <a
          href="#contact"
          className="block w-full rounded-full bg-green-main py-3.5 text-center font-bold text-white shadow-lg"
        >
          💬 無料相談する
        </a>
      </div>
    </>
  )
}
