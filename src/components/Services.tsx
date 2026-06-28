import { services } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{services.label}</p>
        <h2 className="section-title mb-12 text-center">{services.title}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, i) => (
            <div key={item.title} className={`card group transition hover:shadow-md ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-pale text-2xl">
                  {item.icon}
                </span>
                <h3 className="font-bold text-ink">{item.title}</h3>
              </div>
              <ul className="space-y-2">
                {item.items.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-sub">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-pale text-[10px] text-green-main">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
