'use client'

import { motion } from 'framer-motion'

type Cell = '✓' | '✗' | '~'

const rows: {
  label: string
  forja: Cell
  agencia: Cell
  saas: Cell
  inhouse: Cell
  detail?: string
}[] = [
  {
    label: 'Tiempo a producción',
    forja: '✓',
    agencia: '✗',
    saas: '~',
    inhouse: '✗',
    detail: '4–8 semanas vs 6+ meses',
  },
  {
    label: 'Modelado de tu proceso real',
    forja: '✓',
    agencia: '~',
    saas: '✗',
    inhouse: '✓',
  },
  {
    label: 'Costo menor a un dev senior',
    forja: '✓',
    agencia: '✗',
    saas: '~',
    inhouse: '✗',
  },
  {
    label: 'Código y datos a tu nombre',
    forja: '✓',
    agencia: '~',
    saas: '✗',
    inhouse: '✓',
  },
  {
    label: 'Sin lock-in al proveedor',
    forja: '✓',
    agencia: '~',
    saas: '✗',
    inhouse: '✓',
  },
  {
    label: 'Sin tarifa por usuario',
    forja: '✓',
    agencia: '✓',
    saas: '✗',
    inhouse: '✓',
  },
  {
    label: 'Mantenimiento liviano opcional',
    forja: '✓',
    agencia: '✗',
    saas: '~',
    inhouse: '~',
  },
  {
    label: 'No requiere equipo TI interno',
    forja: '✓',
    agencia: '✓',
    saas: '✓',
    inhouse: '✗',
  },
]

type ColKey = 'forja' | 'agencia' | 'saas' | 'inhouse'
const columns: { key: ColKey; label: string; highlight?: boolean }[] = [
  { key: 'forja', label: 'Forja', highlight: true },
  { key: 'agencia', label: 'Agencia tradicional' },
  { key: 'saas', label: 'SaaS genérico' },
  { key: 'inhouse', label: 'Equipo interno' },
]

function Mark({ value }: { value: Cell }) {
  if (value === '✓')
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ember-500/15 text-ember-400">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </span>
    )
  if (value === '✗')
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink-800 text-ink-500">
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </span>
    )
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink-800 text-ink-300">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      >
        <path d="M5 12h14" />
      </svg>
    </span>
  )
}

export function Comparativa() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="mb-12 max-w-2xl">
          <div className="section-eyebrow mb-3">Comparativa</div>
          <h2 className="h2 text-balance">
            Forja vs el resto del{' '}
            <span className="text-gradient-forge">mercado</span>.
          </h2>
          <p className="mt-4 text-ink-200 text-pretty">
            Cuándo Forja gana, cuándo no. Si tu caso encaja mejor con un SaaS
            genérico o con armar equipo interno, te lo decimos.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="overflow-x-auto rounded-2xl border border-ink-700 bg-ink-900/40"
        >
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-ink-700">
                <th className="px-6 py-5 text-xs font-mono uppercase tracking-widest text-ink-400">
                  Criterio
                </th>
                {columns.map((c) => (
                  <th
                    key={c.key}
                    className={[
                      'px-6 py-5 text-center text-sm font-semibold',
                      c.highlight ? 'text-ember-400' : 'text-ink-300',
                    ].join(' ')}
                  >
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.label}
                  className={
                    i % 2 === 0 ? 'bg-transparent' : 'bg-ink-900/40'
                  }
                >
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-white">
                      {r.label}
                    </div>
                    {r.detail && (
                      <div className="mt-0.5 text-xs text-ink-400">
                        {r.detail}
                      </div>
                    )}
                  </td>
                  {columns.map((c) => (
                    <td
                      key={c.key}
                      className={[
                        'px-6 py-4 text-center',
                        c.highlight ? 'bg-ember-500/[0.03]' : '',
                      ].join(' ')}
                    >
                      <Mark value={r[c.key]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <p className="mt-6 text-center text-xs text-ink-400">
          ✓ Sí · ~ Parcial · ✗ No
        </p>
      </div>
    </section>
  )
}
