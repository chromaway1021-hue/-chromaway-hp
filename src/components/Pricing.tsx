import { pricing } from '../data/content'

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{pricing.label}</p>
        <h2 className="section-title mb-12 text-center">{pricing.title}</h2>

        <div className="mx-auto max-w-2xl">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            {/* Header */}
            <div className="grid grid-cols-2">
              <div className="bg-bg-base p-8 text-center">
                <p className="text-sm text-sub">{pricing.initial.label}</p>
                <p className="font-num mt-2 text-4xl font-bold text-ink">
                  ¥{parseInt(pricing.initial.value).toLocaleString()}
                </p>
                <p className="text-xs text-sub">{pricing.initial.unit}（税込）</p>
              </div>
              <div className="bg-green-main p-8 text-center text-white">
                <p className="text-sm opacity-80">{pricing.monthly.label}</p>
                <p className="font-num mt-2 text-5xl font-bold">
                  ¥{parseInt(pricing.monthly.value).toLocaleString()}
                </p>
                <p className="text-xs opacity-70">/{pricing.monthly.unit}（税込）</p>
              </div>
            </div>

            {/* Includes */}
            <div className="bg-white p-8">
              <p className="mb-4 text-sm font-bold text-ink">月額に含まれるもの</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {pricing.includes.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-pale text-green-main text-[10px]">✓</span>
                    <span className="text-ink">{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs text-sub">{pricing.note}</p>
              <a href="#contact"
                className="mt-6 block w-full rounded-full bg-green-main py-4 text-center font-bold text-white shadow-lg shadow-green-main/25 transition hover:bg-green-light">
                無料相談する →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
