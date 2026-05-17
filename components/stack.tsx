'use client'

import { motion } from 'framer-motion'

const tools = [
  { name: 'Next.js', desc: 'Frontend moderno' },
  { name: 'React', desc: 'UI declarativa' },
  { name: 'Supabase', desc: 'Datos y archivos' },
  { name: 'Vercel', desc: 'Publicación' },
  { name: 'Sentry', desc: 'Monitoreo' },
  { name: 'GitHub', desc: 'Código e historial' },
  { name: 'Claude', desc: 'IA aplicada' },
  { name: 'n8n', desc: 'Automatización' },
]

const pillars = [
  {
    title: 'Tu negocio, no una plantilla',
    body:
      'No te adaptamos a una caja. Modelamos tus reglas reales: APUs, márgenes, ciclos, exclusiones, lo que sea.',
  },
  {
    title: 'Tu código y tus datos',
    body:
      'GitHub, Supabase y Vercel quedan a tu nombre desde el día uno. Si nos vamos, otro equipo lo continúa.',
  },
  {
    title: 'Velocidad con criterio',
    body:
      'IA acelera la construcción, pero las decisiones de negocio las toma alguien que entiende tu proceso.',
  },
]

export function Stack() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            <div className="section-eyebrow mb-3">Stack</div>
            <h2 className="h2 text-balance">
              Herramientas que <span className="text-gradient-forge">no atan</span>.
            </h2>
            <p className="mt-4 max-w-md text-ink-200 text-pretty">
              Estándar de la industria, todo abierto o multi-proveedor. El día
              que quieras irte, tu equipo puede tomar el control sin migrar
              nada raro.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {tools.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className="card p-4"
                >
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-ink-300">
                    {t.desc}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="card p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-ember-500/10 text-ember-400">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M9 12l2 2 4-4" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-300">
                      {p.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
