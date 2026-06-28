import { useState } from 'react'
import { faq } from '../data/content'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-5">
        <p className="section-label mb-3 text-center">{faq.label}</p>
        <h2 className="section-title mb-12 text-center">{faq.title}</h2>
        <div className="space-y-3">
          {faq.items.map((item, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-gray-100 bg-bg-base">
              <button
                className="flex w-full items-start justify-between gap-4 p-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-sm font-medium text-ink">{item.q}</span>
                <span className={`shrink-0 text-green-main transition-transform ${open === i ? 'rotate-180' : ''}`}>
                  ▾
                </span>
              </button>
              {open === i && (
                <div className="border-t border-gray-100 px-5 pb-5 pt-4">
                  <p className="text-sm leading-relaxed text-sub">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
