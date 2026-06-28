import { finalCta } from '../data/content'

export default function FinalCTA() {
  return (
    <section id="contact" className="bg-green-main py-24 text-white">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <h2 className="mb-6 font-bold text-3xl leading-snug sm:text-4xl">{finalCta.title}</h2>
        <p className="mb-10 whitespace-pre-line text-base leading-relaxed opacity-80">{finalCta.body}</p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a href="mailto:chromaway.1021@gmail.com"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-green-main shadow-lg transition hover:bg-green-pale sm:w-auto">
            💬 {finalCta.cta1}
          </a>
          <a href="#services"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-8 py-4 font-medium text-white backdrop-blur transition hover:bg-white/10 sm:w-auto">
            📄 {finalCta.cta2}
          </a>
        </div>
        <a href="#"
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#06C755]/60 bg-[#06C755]/20 px-8 py-3 text-sm font-medium text-white transition hover:bg-[#06C755]/30">
          <span className="text-[#06C755]">LINE</span>{finalCta.cta3}
        </a>
      </div>
    </section>
  )
}
