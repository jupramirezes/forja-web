import type { Metadata } from 'next'
import Link from 'next/link'
import { casos } from '@/lib/casos'

export const metadata: Metadata = {
  title: 'Casos',
  description:
    'Sistemas en producción para fabricantes, inmobiliarias, retail y automatizaciones a medida.',
}

const statusStyles: Record<string, string> = {
  Producción: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  'En entrega': 'bg-ember-500/10 text-ember-300 border-ember-500/30',
  Activo: 'bg-spark-400/10 text-spark-400 border-spark-400/20',
}

export default function CasosIndexPage() {
  return (
    <section className="section pt-36">
      <div className="container-x">
        <div className="mb-12 max-w-2xl">
          <div className="section-eyebrow mb-3">Casos</div>
          <h1 className="h1 text-balance">
            Todo lo que estamos{' '}
            <span className="text-gradient-forge">forjando</span>.
          </h1>
          <p className="mt-5 text-lg text-ink-200 text-pretty">
            Cada caso es un sistema en producción o en entrega activa. Los
            nombres se omiten por acuerdo con cada cliente; los números son
            verificables bajo NDA.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {casos.map((c) => (
            <Link
              key={c.slug}
              href={`/casos/${c.slug}`}
              className="group card card-hover block overflow-hidden p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="chip">{c.sector}</span>
                  <span className="text-ink-400">·</span>
                  <span className="text-ink-300">{c.zona}</span>
                </div>
                <span
                  className={[
                    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest',
                    statusStyles[c.status],
                  ].join(' ')}
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                  </span>
                  {c.status}
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-5xl font-bold leading-none text-gradient-forge">
                  {c.metricKey}
                </span>
                <span className="text-xs text-ink-300">{c.metricLabel}</span>
              </div>

              <h2 className="mt-6 text-xl font-semibold leading-snug text-white text-balance">
                {c.headline}
              </h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-ink-800 px-2 py-0.5 text-[10px] uppercase tracking-wider text-ink-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-ember-400">
                Ver caso completo
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
