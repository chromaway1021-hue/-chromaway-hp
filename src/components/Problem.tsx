import { problems } from '../data/content'

export default function Problem() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{problems.label}</p>
        <h2 className="section-title mb-3 text-center">{problems.title}</h2>
        <p className="mb-12 text-center text-sm text-sub">{problems.sub}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.items.map((item) => (
            <div key={item.text} className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-bg-base p-5 transition hover:border-green-light/40 hover:shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                {item.icon}
              </span>
              <p className="text-sm leading-relaxed text-ink">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
