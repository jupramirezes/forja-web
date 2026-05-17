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
  Producción: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  'En entrega': 'bg-ember-500/10 text-ember-300 border-ember-500/30',
  Activo: 'bg-spark-400/10 text-spark-400 border-spark-400/20',
}

export default function CasoDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const caso = getCasoBySlug(params.slug)
  if (!caso) return notFound()

  return (
    <article>
      <header className="relative overflow-hidden border-b border-ink-800 pb-16 pt-36">
        <div className="absolute inset-0 -z-10 grid-bg mask-fade-b opacity-50" />
        <div className="absolute left-1/3 top-12 -z-10 h-72 w-72 rounded-full bg-ember-500/10 blur-3xl" />

        <div className="container-x">
          <Link
            href="/casos"
            className="font-mono text-xs uppercase tracking-widest text-ink-400 hover:text-ember-400"
          >
            ← Todos los casos
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <span className="chip">{caso.sector}</span>
            <span className="text-ink-400">·</span>
            <span className="text-ink-300">{caso.zona}</span>
            <span className="text-ink-400">·</span>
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

          <h1 className="h1 mt-8 max-w-4xl text-balance">{caso.headline}</h1>

          <div className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span className="text-7xl font-bold leading-none text-gradient-forge sm:text-8xl">
              {caso.metricKey}
            </span>
            <span className="text-base text-ink-300">{caso.metricLabel}</span>
          </div>
        </div>
      </header>

      <div className="section">
        <div className="container-x grid gap-16 lg:grid-cols-[2fr_1fr]">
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
                      className="mt-1.5 flex-shrink-0 text-ember-400"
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
                      className="flex items-center justify-between gap-3 rounded-xl border border-ink-700 bg-ink-900/40 p-4"
                    >
                      <span className="text-sm font-medium text-white">
                        {m.name}
                      </span>
                      {m.state === 'live' ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-ember-500/30 bg-ember-500/10 px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-ember-300">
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
                    className="relative overflow-hidden rounded-2xl border border-ink-700 bg-ink-900/60 p-5"
                  >
                    {r.verified && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 text-[9px] font-mono uppercase tracking-widest text-emerald-300">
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
                    <div className="font-mono text-3xl font-bold text-white">
                      {r.value}
                    </div>
                    <div className="mt-1 text-sm text-ink-300">{r.label}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-ink-400">
                Resultados sin marca «Verificado» son proyecciones del TO-BE
                con base en módulos en entrega. Los confirmamos contigo bajo
                NDA.
              </p>
            </Block>

            {caso.quote && (
              <figure className="rounded-2xl border-l-4 border-ember-500 bg-ink-900/40 p-8">
                <blockquote className="text-xl font-medium leading-relaxed text-white text-balance">
                  «{caso.quote.text}»
                </blockquote>
                <figcaption className="mt-4 text-sm text-ink-300">
                  — {caso.quote.author}
                </figcaption>
              </figure>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ember-400">
                Stack
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {caso.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-ink-700 bg-ink-800/60 px-3 py-1 text-xs text-white"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ember-400">
                ¿Tu caso es parecido?
              </div>
              <p className="mt-3 text-sm text-ink-200 text-pretty">
                Si reconoces alguno de los dolores de arriba, agendemos
                45 min. Sin venta, solo entender.
              </p>
              <Link
                href="/agendar"
                className="btn-primary mt-5 w-full justify-center"
              >
                Agendar reunión
              </Link>
            </div>

            <div className="card p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ember-400">
                Cómo trabajamos
              </div>
              <p className="mt-3 text-sm text-ink-200">
                Descubrimos → especificamos → construimos → probamos →
                entregamos.
              </p>
              <Link
                href="/como-trabajamos"
                className="mt-4 inline-flex text-sm font-semibold text-ember-400 hover:text-ember-300"
              >
                Ver detalle →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </article>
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
      <div className="font-mono text-[10px] uppercase tracking-widest text-ember-400">
        {title}
      </div>
      <div className="mt-4 text-base leading-relaxed text-ink-200">
        {children}
      </div>
    </section>
  )
}
