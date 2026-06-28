import { website } from '../data/content'

export default function WebsiteSection() {
  return (
    <section className="bg-bg-base py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{website.label}</p>
        <h2 className="section-title mb-6 text-center">{website.title}</h2>
        <p className="mx-auto mb-12 max-w-xl text-center text-sm leading-relaxed text-sub">{website.body}</p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {website.items.map((item, i) => (
            <div key={item} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-pale font-num text-sm font-bold text-green-main">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-sm font-medium text-ink">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
