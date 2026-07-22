import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { casos, getCasoBySlug } from '@/lib/casos'

export function generateStaticParams() {
  return casos.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const caso = getCasoBySlug(params.slug)
  if (!caso) return {}
  return {
    title: caso.shortHeadline,
    description: caso.headline,
  }
}

const statusStyles: Record<string, string> = {
  Producción: 'border-emerald-300 bg-emerald-50 text-emerald-600',
  'En entrega': 'border-ember-300 bg-ember-50 text-ember-600',
  Activo: 'border-spark-400/40 bg-spark-400/10 text-spark-500',
}

export default function CasoDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const caso = getCasoBySlug(params.slug)
  if (!caso) return notFound()

  return (
    <main className="relative overflow-hidden bg-[#FBF7F2] text-slate-900">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-ember-400/25 blur-3xl animate-spark-float" />
        <div className="absolute -right-16 top-1/4 h-96 w-96 rounded-full bg-spark-400/20 blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 left-1/3 h-72 w-72 rounded-full bg-ember-300/20 blur-3xl animate-spark-float" />
      </div>

      <article className="relative z-10">
        <header className="mx-auto w-full max-w-6xl px-6 pb-12 pt-32 sm:pt-40">
          <Link
            href="/casos"
            className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 transition-colors hover:text-ember-600"
          >
            ← Todos los casos
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur">
              {caso.sector}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-500">{caso.zona}</span>
            <span className="text-slate-400">·</span>
            <span
              className={[
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest',
                statusStyles[caso.status],
              ].join(' ')}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
              </span>
              {caso.status}
            </span>
          </div>

          <h1 className="mt-8 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
            {caso.headline}
          </h1>

          <div className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span className="text-7xl font-bold leading-none text-gradient-forge sm:text-8xl">
              {caso.metricKey}
            </span>
            <span className="text-base text-slate-500">{caso.metricLabel}</span>
          </div>
        </header>

        <div className="mx-auto w-full max-w-6xl px-6 pb-28">
          <div className="grid gap-16 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-14">
              <Block title="Contexto">
                <p className="text-pretty">{caso.context}</p>
              </Block>

              <Block title="El dolor antes">
                <ul className="space-y-3">
                  {caso.pains.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ember-500" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              <Block title="Lo que construimos">
                <ul className="space-y-3">
                  {caso.solution.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="mt-1.5 flex-shrink-0 text-ember-600"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              {caso.modules && caso.modules.length > 0 && (
                <Block title="Módulos">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {caso.modules.map((m) => (
                      <div
                        key={m.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/70 p-4 backdrop-blur"
                      >
                        <span className="text-sm font-medium text-slate-900">
                          {m.name}
                        </span>
                        {m.state === 'live' ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-emerald-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-ember-300 bg-ember-50 px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-ember-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
                            Próximo
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </Block>
              )}

              <Block title="Resultados">
                <div className="grid gap-4 sm:grid-cols-2">
                  {caso.results.map((r) => (
                    <div
                      key={r.label}
                      className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur"
                    >
                      {r.verified && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 text-[9px] font-mono uppercase tracking-widest text-emerald-600">
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Verificado
                        </span>
                      )}
                      <div className="font-mono text-3xl font-bold text-slate-900">
                        {r.value}
                      </div>
                      <div className="mt-1 text-sm text-slate-500">{r.label}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  Los resultados sin marca «Verificado» son lo que esperamos
                  lograr con los módulos que aún están en entrega. Los repasamos
                  contigo, con números a la mano y en confianza.
                </p>
              </Block>

              {caso.quote && (
                <figure className="rounded-2xl border border-slate-200 border-l-4 border-l-ember-500 bg-white/70 p-8 backdrop-blur">
                  <blockquote className="text-balance text-xl font-medium leading-relaxed text-slate-900">
                    «{caso.quote.text}»
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-slate-500">
                    — {caso.quote.author}
                  </figcaption>
                </figure>
              )}
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ember-600">
                  Qué incluye
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {caso.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-slate-200 bg-white/60 px-3 py-1 text-xs text-slate-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ember-600">
                  ¿Te suena parecido?
                </div>
                <p className="mt-3 text-pretty text-sm text-slate-600">
                  Si reconoces alguno de estos problemas en tu negocio,
                  conversemos. Sin venta y sin compromiso: primero entender tu
                  proceso.
                </p>
                <Link
                  href="/agendar"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-ember-500/20 transition-all hover:bg-ember-400 hover:shadow-ember-500/40"
                >
                  Agendar reunión
                </Link>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ember-600">
                  Cómo trabajamos
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Entendemos tu proceso, definimos el alcance, construimos
                  mostrándote avances, probamos con tus datos y te lo entregamos.
                </p>
                <Link
                  href="/como-trabajamos"
                  className="mt-4 inline-flex text-sm font-semibold text-ember-600 transition-colors hover:text-ember-700"
                >
                  Ver detalle →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </main>
  )
}

function Block({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ember-600">
        {title}
      </div>
      <div className="mt-4 text-base leading-relaxed text-slate-600">
        {children}
      </div>
    </section>
  )
}
