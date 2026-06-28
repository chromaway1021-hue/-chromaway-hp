import { voices } from '../data/content'

export default function Voices() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{voices.label}</p>
        <h2 className="section-title mb-12 text-center">{voices.title}</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {voices.items.map((v) => (
            <div key={v.name} className="card flex flex-col gap-4">
              <p className="text-2xl text-green-main">"</p>
              <p className="flex-1 text-sm leading-relaxed text-ink">"{v.text}"</p>
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                <div className="h-12 w-12 overflow-hidden rounded-full bg-green-pale">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                      e.currentTarget.parentElement!.innerHTML = '<span class="flex h-full w-full items-center justify-center text-xl">👤</span>'
                    }}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{v.name}</p>
                  <p className="text-xs text-sub">{v.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
