import { hero } from '../data/content'

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-white pt-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        {/* Left */}
        <div className="order-2 md:order-1">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-green-main">ChromaWay ONE</p>
          <h1 className="mb-6 whitespace-pre-line text-4xl font-bold leading-tight text-ink sm:text-5xl md:text-[3.5rem]">
            {hero.catch}
          </h1>
          <p className="mb-4 whitespace-pre-line text-base leading-relaxed text-sub">
            {hero.sub}
          </p>
          <p className="mb-8 inline-block rounded-full border border-green-main/30 bg-green-pale px-4 py-1.5 text-sm font-medium text-green-main">
            {hero.note}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#contact"
              className="flex items-center justify-center gap-2 rounded-full bg-green-main px-7 py-3.5 font-medium text-white shadow-lg shadow-green-main/25 transition hover:bg-green-light">
              💬 {hero.cta1}
            </a>
            <a href="#services"
              className="flex items-center justify-center gap-2 rounded-full border border-green-main px-7 py-3.5 font-medium text-green-main transition hover:bg-green-pale">
              📄 {hero.cta2}
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {hero.badges.map((b) => (
              <span key={b} className="flex items-center gap-1.5 text-xs text-sub">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-main text-[10px] text-white">✓</span>
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Right – image area */}
        <div className="order-1 relative md:order-2">
          <div className="relative mx-auto max-w-sm md:max-w-none">
            {/* Hero image */}
            <div className="overflow-hidden rounded-3xl bg-green-pale">
              <img
                src="/assets/hero-owner.jpg"
                alt="店舗オーナー"
                className="h-80 w-full object-cover md:h-96"
                onError={(e) => {
                  const t = e.currentTarget
                  t.style.display = 'none'
                  t.parentElement!.classList.add('flex', 'items-center', 'justify-center')
                  t.parentElement!.innerHTML = '<span class="text-6xl">🏪</span>'
                }}
              />
            </div>

            {/* Floating card 1 */}
            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white p-4 shadow-xl">
              <p className="text-xs text-sub">{hero.card1.label}</p>
              <p className="font-num text-2xl font-bold text-green-main">{hero.card1.value}</p>
              <p className="text-xs text-sub">{hero.card1.sub}</p>
            </div>

            {/* Floating card 2 */}
            <div className="absolute -top-4 -right-4 rounded-2xl bg-white p-3 shadow-xl">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06C755] text-white text-xs font-bold">L</span>
                <div>
                  <p className="text-xs font-medium text-ink">{hero.card2.label}</p>
                  <p className="text-[10px] text-sub">{hero.card2.sub}</p>
                </div>
              </div>
              <svg className="mt-2 h-8 w-full" viewBox="0 0 100 32">
                <polyline points="0,28 20,22 40,18 60,12 80,8 100,4" fill="none" stroke="#2E7D5B" strokeWidth="2" />
              </svg>
            </div>

            {/* Floating card 3 */}
            <div className="absolute right-4 bottom-12 rounded-2xl bg-white p-3 shadow-xl">
              <div className="flex items-center gap-2">
                <span className="text-lg">🌐</span>
                <div>
                  <p className="text-xs font-medium text-ink">{hero.card3.label}</p>
                  <p className="text-[10px] text-sub">{hero.card3.sub}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="border-t border-gray-100 bg-bg-base">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 py-8 sm:grid-cols-4">
          {[
            { num: '100+', label: 'サポート店舗数' },
            { num: '300+', label: '制作・運用実績' },
            { num: '95%', label: '継続率' },
            { num: '96%', label: 'お客様満足度' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-num text-3xl font-bold text-green-main">{s.num}</p>
              <p className="mt-1 text-xs text-sub">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
