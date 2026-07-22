import type { Metadata } from 'next'
import Link from 'next/link'
import { casos } from '@/lib/casos'

export const metadata: Metadata = {
  title: 'Casos',
  description:
    'Sistemas reales hechos a la medida: un fabricante, una inmobiliaria, una marca de retail y asistentes con IA para tareas del día a día.',
}

const statusStyles: Record<string, string> = {
  Producción: 'border-emerald-300 bg-emerald-50 text-emerald-600',
  'En entrega': 'border-ember-300 bg-ember-50 text-ember-600',
  Activo: 'border-spark-400/40 bg-spark-400/10 text-spark-500',
}

export default function CasosIndexPage() {
  return (
    <main className="relative overflow-hidden bg-[#FBF7F2] text-slate-900">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-ember-400/25 blur-3xl animate-spark-float" />
        <div className="absolute -right-16 top-1/3 h-96 w-96 rounded-full bg-spark-400/20 blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-40 left-1/4 h-72 w-72 rounded-full bg-ember-300/20 blur-3xl animate-spark-float" />
      </div>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 pt-32 sm:pt-40">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-200 bg-white/70 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ember-700 backdrop-blur">
            Casos
          </span>
          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
            Lo que ya <span className="text-gradient-forge">construimos</span>
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-600">
            Cada caso es un sistema real, en uso o en entrega. Sectores muy
            distintos, una misma idea: entender el proceso de cada negocio y
            volverlo un sistema hecho a su medida. Los nombres los reservamos por
            acuerdo con cada cliente.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-28">
        <div className="grid gap-6 md:grid-cols-2">
          {casos.map((c) => (
            <Link
              key={c.slug}
              href={`/casos/${c.slug}`}
              className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white/70 p-7 backdrop-blur transition-all hover:-translate-y-1 hover:border-ember-300 hover:shadow-xl hover:shadow-ember-500/10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur">
                    {c.sector}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-500">{c.zona}</span>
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
                <span className="text-xs text-slate-500">{c.metricLabel}</span>
              </div>

              <h2 className="mt-6 text-balance text-xl font-semibold leading-snug text-slate-900">
                {c.headline}
              </h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] uppercase tracking-wider text-slate-500"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-ember-600">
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
      </section>
    </main>
  )
}
