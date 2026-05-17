import Link from 'next/link'
import { LogoMark } from './logo'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <div className="container-x py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <LogoMark />
            <p className="mt-4 max-w-sm text-sm text-ink-300">
              Forjamos sistemas a medida con IA para pymes que ya no caben en
              el Excel.
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink-400">
              Sitio
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/#casos"
                  className="text-ink-200 hover:text-white"
                >
                  Casos
                </Link>
              </li>
              <li>
                <Link
                  href="/como-trabajamos"
                  className="text-ink-200 hover:text-white"
                >
                  Cómo trabajamos
                </Link>
              </li>
              <li>
                <Link
                  href="/capacidades"
                  className="text-ink-200 hover:text-white"
                >
                  Capacidades
                </Link>
              </li>
              <li>
                <Link
                  href="/agendar"
                  className="text-ink-200 hover:text-white"
                >
                  Agendar reunión
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink-400">
              Contacto
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="https://wa.me/573105047543"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-200 hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="mailto:hola@forja.digital"
                  className="text-ink-200 hover:text-white"
                >
                  hola@forja.digital
                </a>
              </li>
              <li className="text-ink-300">Medellín, Colombia</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ink-800 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center">
          <div>© {year} Forja · Soluciones digitales a medida</div>
          <div className="font-mono">v1 · Forjado con cuidado</div>
        </div>
      </div>
    </footer>
  )
}
