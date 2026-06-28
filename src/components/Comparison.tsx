import { comparison } from '../data/content'

export default function Comparison() {
  return (
    <section className="bg-bg-base py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{comparison.label}</p>
        <h2 className="section-title mb-12 text-center">{comparison.title}</h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] rounded-2xl overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-ink text-white">
                <th className="px-4 py-4 text-left text-sm font-medium">サービス</th>
                {comparison.others.map((o) => (
                  <th key={o} className="px-4 py-4 text-center text-sm font-medium text-gray-400">{o}</th>
                ))}
                <th className="bg-green-main px-4 py-4 text-center text-sm font-bold">ChromaWay</th>
              </tr>
            </thead>
            <tbody>
              {comparison.features.map((f, i) => (
                <tr key={f} className={i % 2 === 0 ? 'bg-white' : 'bg-bg-base'}>
                  <td className="px-4 py-3 text-sm text-ink">{f}</td>
                  {comparison.others.map((o) => (
                    <td key={o} className="px-4 py-3 text-center text-gray-300">✕</td>
                  ))}
                  <td className="bg-green-pale px-4 py-3 text-center text-green-main font-bold">✓</td>
                </tr>
              ))}
              <tr className="bg-white">
                <td className="px-4 py-3 text-sm font-bold text-ink">相談窓口</td>
                {comparison.others.map((_, i) => (
                  <td key={i} className="px-4 py-3 text-center text-xs text-sub">各社バラバラ</td>
                ))}
                <td className="bg-green-pale px-4 py-3 text-center text-sm font-bold text-green-main">一つだけ</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
