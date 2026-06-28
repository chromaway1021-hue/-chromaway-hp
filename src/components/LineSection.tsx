import { lineSection } from '../data/content'

export default function LineSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="section-label mb-3 text-center">{lineSection.label}</p>
        <h2 className="section-title mb-6 text-center">{lineSection.title}</h2>
        <p className="mx-auto mb-12 max-w-xl text-center text-sm leading-relaxed text-sub">{lineSection.body}</p>

        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Features */}
          <div className="grid grid-cols-2 gap-4">
            {lineSection.features.map((f) => (
              <div key={f} className="rounded-2xl border border-gray-100 bg-bg-base p-4">
                <p className="text-sm font-medium text-ink">{f}</p>
              </div>
            ))}
          </div>

          {/* LINE mockup */}
          <div className="mx-auto w-64">
            <div className="overflow-hidden rounded-3xl border-4 border-ink bg-[#06C755] shadow-2xl">
              <div className="flex items-center justify-between px-4 py-2 bg-ink">
                <span className="text-[10px] text-white">9:41</span>
              </div>
              {/* Header */}
              <div className="bg-[#06C755] px-4 py-3 flex items-center gap-2">
                <span className="text-white font-bold text-sm">ChromaWay サロン</span>
              </div>
              {/* Messages */}
              <div className="bg-[#87CEAB]/20 p-3 space-y-2 min-h-40">
                <div className="flex justify-start">
                  <div className="rounded-2xl bg-white p-2 text-[10px] text-ink max-w-[75%] shadow-sm">
                    ご来店ありがとうございました😊<br/>次回ご予約はこちらから↓
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="rounded-2xl bg-[#06C755] p-2 text-[10px] text-white max-w-[75%]">
                    ありがとうございます！
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="rounded-2xl bg-white p-2 text-[10px] text-ink max-w-[75%] shadow-sm">
                    🎁 次回10%OFFクーポン<br/>プレゼント中！
                  </div>
                </div>
              </div>
              {/* Rich menu */}
              <div className="grid grid-cols-3 gap-px bg-gray-200">
                {['予約する', 'クーポン', 'メニュー'].map((m) => (
                  <div key={m} className="bg-white py-3 text-center text-[9px] font-medium text-ink">
                    {m}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
