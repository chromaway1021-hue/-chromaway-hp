import { useState } from 'react'
import { nav } from '../data/content'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-main text-sm font-bold text-white">C</span>
          <span className="font-bold text-ink">{nav.logo}</span>
        </a>

        {/* PC nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-sub transition hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="hidden rounded-full bg-green-main px-5 py-2 text-sm font-medium text-white transition hover:bg-green-light md:inline-flex">
          {nav.cta}
        </a>

        {/* Hamburger */}
        <button className="flex flex-col gap-1.5 p-1 md:hidden" onClick={() => setOpen(!open)} aria-label="メニュー">
          <span className={`block h-0.5 w-6 bg-ink transition-all ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-all ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-gray-100 bg-white px-5 py-4 md:hidden">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block py-3 text-sm text-ink border-b border-gray-50 last:border-0">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            className="mt-4 block w-full rounded-full bg-green-main py-3 text-center text-sm font-medium text-white">
            {nav.cta}
          </a>
        </div>
      )}
    </header>
  )
}
