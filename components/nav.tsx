'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { LogoMark } from './logo'

const links = [
  { href: '/#casos', label: 'Casos' },
  { href: '/como-trabajamos', label: 'Cómo trabajamos' },
  { href: '/capacidades', label: 'Capacidades' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const lightRoutes = ['/', '/demos', '/casos', '/como-trabajamos', '/capacidades']
  const isLight = lightRoutes.some((r) => (r === '/' ? pathname === '/' : pathname?.startsWith(r)))
  const solid = scrolled || isLight

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        solid
          ? 'border-b border-ink-800 bg-ink-950/80 backdrop-blur-md'
          : 'bg-transparent',
      ].join(' ')}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="group">
          <LogoMark />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-ink-200 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/agendar" className="btn-primary hidden sm:inline-flex">
            Agendar reunión
          </Link>

          <button
            type="button"
            aria-label="Abrir menú"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink-700 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink-800 bg-ink-950 md:hidden">
          <div className="container-x flex flex-col gap-1 py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-ink-200"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/agendar"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              Agendar reunión
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
