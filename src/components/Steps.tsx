import { steps } from '../data/content'

export default function Steps() {
  return (
    <section id="steps" className="bg-bg-base py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{steps.label}</p>
        <h2 className="section-title mb-12 text-center">{steps.title}</h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.items.map((s, i) => (
            <div key={s.step} className="relative card">
              {i < steps.items.length - 1 && (
                <div className="absolute -right-2.5 top-1/2 hidden -translate-y-1/2 text-gray-300 lg:block">›</div>
              )}
              <div className="mb-3 flex items-center gap-3">
                <span className="font-num text-3xl font-bold text-green-main/20">{s.step}</span>
                <div className="h-px flex-1 bg-green-pale" />
              </div>
              <h3 className="mb-2 font-bold text-ink">{s.title}</h3>
              <p className="text-sm text-sub">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
