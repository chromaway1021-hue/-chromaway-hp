import { cause } from '../data/content'

export default function Cause() {
  return (
    <section className="bg-bg-base py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{cause.label}</p>
        <h2 className="section-title mb-6 text-center">{cause.title}</h2>
        <p className="mx-auto mb-12 max-w-xl whitespace-pre-line text-center text-sm leading-relaxed text-sub">
          {cause.body}
        </p>

        {/* Diagram */}
        <div className="relative mx-auto max-w-2xl">
          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
            {/* Center */}
            <div className="flex justify-center mb-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-sm font-bold text-red-500 shadow-inner">
                {cause.center}
              </div>
            </div>
            {/* Surrounding */}
            <div className="grid grid-cols-3 gap-3">
              {cause.nodes.map((n) => (
                <div key={n} className="relative flex flex-col items-center gap-2">
                  <div className="flex h-12 w-full items-center justify-center rounded-xl border border-gray-200 bg-bg-base text-xs text-sub">
                    {n}
                  </div>
                  <div className="h-6 w-px border-l-2 border-dashed border-gray-300" />
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-sub">↑ オーナーが全部管理している状態</p>
          </div>
        </div>
      </div>
    </section>
  )
}
