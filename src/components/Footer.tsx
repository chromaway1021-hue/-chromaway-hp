import { footer } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white py-10">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-main text-xs font-bold text-white">C</span>
            <span className="font-bold text-ink">{footer.company}</span>
          </div>
          <div className="flex gap-5">
            {footer.links.map((l) => (
              <a key={l.label} href={l.href} className="text-xs text-sub hover:text-ink transition">
                {l.label}
              </a>
            ))}
          </div>
          <p className="text-xs text-sub">{footer.copy}</p>
        </div>
      </div>
    </footer>
  )
}
