'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    n: '01',
    title: 'Descubrimos',
    body:
      'Una reunión real con quien vive el proceso. No demos genéricas — entendemos tu negocio antes de tocar código.',
  },
  {
    n: '02',
    title: 'Especificamos',
    body:
      'Convertimos lo conversado en un plan claro: alcance, tiempos, riesgos. Tú lo apruebas antes de construir.',
  },
  {
    n: '03',
    title: 'Construimos',
    body:
      'IA como acelerador, criterio humano para decidir. Sprints semanales con demos para que veas avance, no humo.',
  },
  {
    n: '04',
    title: 'Probamos',
    body:
      'Con tus datos reales, no con casos de prueba inventados. Lo que pase en producción ya lo vimos antes.',
  },
  {
    n: '05',
    title: 'Entregamos',
    body:
      'Código, datos y publicación a tu nombre. Sin lock-in. Si quieres mantenimiento, sigues; si no, queda andando.',
  },
]

export function ComoFunciona() {
  return (
    <section className="section bg-ink-900/40">
      <div className="container-x">
        <div className="mb-16 max-w-2xl">
          <div className="section-eyebrow mb-3">Cómo trabajamos</div>
          <h2 className="h2 text-balance">
            Cinco pasos. <span className="text-gradient-forge">Sin sorpresas.</span>
          </h2>
          <p className="mt-4 text-ink-200 text-pretty">
            El mismo flujo con el que entregamos el CRM y el CPQ de un
            fabricante metalmecánico, y el sitio de una inmobiliaria
            boutique. Repetible porque funciona.
          </p>
        </div>

        <div className="relative grid gap-px overflow-hidden rounded-2xl border border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative bg-ink-950 p-7 transition-colors hover:bg-ink-900"
            >
              <div className="font-mono text-xs text-ember-400">{s.n}</div>
              <h3 className="mt-3 text-lg font-bold text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">
                {s.body}
              </p>

              {i < steps.length - 1 && (
                <div className="absolute right-0 top-1/2 hidden h-px w-6 -translate-y-1/2 translate-x-3 bg-gradient-to-r from-ember-500/40 to-transparent lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
