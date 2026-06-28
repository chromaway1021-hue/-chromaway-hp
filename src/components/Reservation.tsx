import { reservation } from '../data/content'

export default function Reservation() {
  return (
    <section id="reservation" className="bg-bg-base py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{reservation.label}</p>
        <h2 className="section-title mb-6 text-center">{reservation.title}</h2>
        <p className="mx-auto mb-12 max-w-xl text-center text-sm leading-relaxed text-sub">{reservation.body}</p>

        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Mockup */}
          <div className="mx-auto w-64">
            <div className="overflow-hidden rounded-3xl border-4 border-ink bg-white shadow-2xl">
              {/* Status bar */}
              <div className="flex items-center justify-between bg-ink px-4 py-2">
                <span className="text-[10px] text-white">9:41</span>
                <span className="text-[10px] text-white">●●●</span>
              </div>
              {/* App header */}
              <div className="border-b border-gray-100 px-4 py-3">
                <p className="text-xs font-medium text-ink">予約する</p>
                <p className="text-[10px] text-sub">ChromaWay Salon</p>
              </div>
              {/* Menu list */}
              <div className="p-3 space-y-2">
                {['フェイシャル 60分', 'シミケア 90分', 'リラクゼーション 45分'].map((m) => (
                  <div key={m} className="flex items-center justify-between rounded-xl bg-bg-base p-3 text-[10px]">
                    <span className="text-ink">{m}</span>
                    <span className="font-bold text-green-main">選択</span>
                  </div>
                ))}
              </div>
              {/* Calendar */}
              <div className="border-t border-gray-100 p-3">
                <p className="mb-2 text-[10px] font-medium text-ink">日付を選択</p>
                <div className="grid grid-cols-7 gap-1">
                  {['日','月','火','水','木','金','土'].map((d) => (
                    <div key={d} className="text-center text-[8px] text-sub">{d}</div>
                  ))}
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className={`flex h-6 items-center justify-center rounded-full text-[10px] ${i === 3 ? 'bg-green-main text-white font-bold' : 'text-ink'}`}>
                      {i + 15}
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-3">
                <div className="rounded-full bg-green-main py-2 text-center text-[10px] font-bold text-white">
                  予約を確定する
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div>
            <ul className="space-y-4">
              {reservation.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-pale text-green-main text-sm">✓</span>
                  <span className="text-ink">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
