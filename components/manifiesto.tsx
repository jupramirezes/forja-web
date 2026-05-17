'use client'

import { motion } from 'framer-motion'

const principios = [
  {
    n: '01',
    title: 'Construye rápido. Sin romper nada.',
    body:
      'IA acelera la construcción; criterio humano decide qué se construye. Cada cambio se prueba con datos reales antes de soltar a producción.',
  },
  {
    n: '02',
    title: 'Tu proceso, no una plantilla.',
    body:
      'No te adaptamos a una caja. Modelamos APUs, márgenes, ciclos, exclusiones, integraciones — lo que sea que define tu operación.',
  },
  {
    n: '03',
    title: 'Tuyo desde el día uno.',
    body:
      'Código en tu GitHub. Datos en tu Supabase. App en tu Vercel. Sin lock-in, sin extorsión técnica.',
  },
]

export function Manifiesto() {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 -z-10 grid-bg opacity-40" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember-500/10 blur-[120px]" />

      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <div className="section-eyebrow mb-4 inline-flex">Manifiesto</div>
          <h2 className="h2 text-balance">
            Tres reglas que{' '}
            <span className="text-gradient-forge">no rompemos</span>.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {principios.map((p, i) => (
            <motion.article
              key={p.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="card relative overflow-hidden p-8"
            >
              <div className="font-mono text-5xl font-bold text-gradient-forge">
                {p.n}
              </div>
              <h3 className="mt-6 text-xl font-bold leading-tight text-white">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">
                {p.body}
              </p>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ember-500/40 to-transparent" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
