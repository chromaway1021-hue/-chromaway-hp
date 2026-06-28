import { solution } from '../data/content'

export default function Solution() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{solution.label}</p>
        <h2 className="section-title mb-6 text-center">{solution.title}</h2>
        <p className="mx-auto mb-12 max-w-xl whitespace-pre-line text-center text-sm leading-relaxed text-sub">
          {solution.body}
        </p>

        {/* Center diagram */}
        <div className="mx-auto mb-12 max-w-xl">
          <div className="relative flex items-center justify-center">
            {/* Hub */}
            <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-green-main shadow-xl shadow-green-main/30">
              <span className="text-sm font-bold text-white leading-tight text-center">Chroma<br/>Way</span>
            </div>
            {/* Surrounding nodes */}
            {solution.services.map((s, i) => {
              const angle = (i / solution.services.length) * 2 * Math.PI - Math.PI / 2
              const r = 120
              const x = 50 + (r / 2.2) * Math.cos(angle)
              const y = 50 + (r / 2.2) * Math.sin(angle)
              return (
                <div
                  key={s}
                  className="absolute flex items-center justify-center rounded-xl border border-green-light/30 bg-green-pale px-3 py-1.5 text-xs font-medium text-green-main shadow-sm"
                  style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  {s}
                </div>
              )
            })}
          </div>
          <div className="mt-4 h-44" />
        </div>

        {/* Strong copy */}
        <div className="mx-auto max-w-2xl rounded-3xl bg-green-main p-8 text-center text-white">
          <p className="whitespace-pre-line text-lg font-bold leading-relaxed">
            {solution.strong}
          </p>
        </div>
      </div>
    </section>
  )
}
