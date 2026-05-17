'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { casos } from '@/lib/casos'

const statusStyles: Record<string, string> = {
  Producción: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  'En entrega': 'bg-ember-500/10 text-ember-300 border-ember-500/30',
  Activo: 'bg-spark-400/10 text-spark-400 border-spark-400/20',
}

export function CasosGrid() {
  return (
    <section id="casos" className="section">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="section-eyebrow mb-3">Casos en construcción</div>
            <h2 className="h2 text-balance">
              Sistemas reales.{' '}
              <span className="text-gradient-forge">Números verificables</span>.
            </h2>
            <p className="mt-4 text-ink-200 text-pretty">
              Cada caso es un sistema en producción o en entrega activa. Los
              nombres se omiten por acuerdo con cada cliente; los números son
              verificables bajo NDA.
            </p>
          </div>
          <Link
            href="/casos"
            className="text-sm font-semibold text-ember-400 hover:text-ember-300"
          >
            Ver todos los casos →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {casos.slice(0, 3).map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <Link href={`/casos/${c.slug}`} className="group block h-full">
                <article className="card card-hover relative h-full overflow-hidden p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-xs">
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
                    <span className="text-xs text-ink-300">
                      {c.metricLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold leading-snug text-white text-balance">
                    {c.shortHeadline}
                  </h3>

                  <ul className="mt-5 space-y-2 text-sm text-ink-200">
                    {c.results.slice(0, 3).map((r) => (
                      <li key={r.label} className="flex items-start gap-3">
                        <Check />
                        <span>
                          <span className="font-mono text-white">{r.value}</span>
                          <span className="ml-2 text-ink-300">{r.label}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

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

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ember-500/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Check() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      className="mt-0.5 flex-shrink-0 text-ember-400"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}
