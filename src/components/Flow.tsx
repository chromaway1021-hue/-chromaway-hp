import { flow } from '../data/content'

export default function Flow() {
  return (
    <section className="bg-bg-base py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{flow.label}</p>
        <h2 className="section-title mb-12 text-center">{flow.title}</h2>

        {/* Mobile: vertical */}
        <div className="flex flex-col items-center gap-0 md:hidden">
          {flow.steps.map((s, i) => (
            <div key={s.label} className="flex flex-col items-center">
              <div className="flex h-16 w-64 items-center gap-4 rounded-2xl bg-white px-5 shadow-sm">
                <span className="text-2xl">{s.icon}</span>
                <span className="font-medium text-ink">{s.label}</span>
              </div>
              {i < flow.steps.length - 1 && (
                <div className="flex h-8 flex-col items-center justify-center">
                  <div className="h-6 w-px border-l-2 border-dashed border-green-light" />
                  <span className="text-green-main text-xs">↓</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop: horizontal scroll */}
        <div className="hidden md:flex items-center gap-0 overflow-x-auto pb-4">
          {flow.steps.map((s, i) => (
            <div key={s.label} className="flex items-center shrink-0">
              <div className="flex flex-col items-center gap-2 rounded-2xl bg-white p-5 shadow-sm w-32">
                <span className="text-3xl">{s.icon}</span>
                <span className="text-center text-xs font-medium text-ink">{s.label}</span>
              </div>
              {i < flow.steps.length - 1 && (
                <div className="flex items-center px-2">
                  <div className="h-px w-6 border-t-2 border-dashed border-green-light" />
                  <span className="text-green-main text-xs">›</span>
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-sub">すべてのステップを ChromaWay がサポートします</p>
      </div>
    </section>
  )
}
