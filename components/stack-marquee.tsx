'use client'

import { motion } from 'framer-motion'

const tools = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind',
  'Supabase',
  'PostgreSQL',
  'Vercel',
  'Sentry',
  'GitHub',
  'Claude',
  'OpenAI',
  'n8n',
  'Shopify',
  'Telegram',
  'WhatsApp',
  'Framer Motion',
  'Stripe',
  'Wompi',
  'Resend',
  'Cal.com',
]

const speeds = [42, 56]

export function StackMarquee() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="mb-10 max-w-2xl">
          <div className="section-eyebrow mb-3">Stack</div>
          <h2 className="h2 text-balance">
            Estándar de la industria.{' '}
            <span className="text-gradient-forge">Cero magia propietaria</span>.
          </h2>
          <p className="mt-4 text-ink-200 text-pretty">
            Todo lo que usamos es abierto o multi-proveedor. El día que
            quieras moverte, no tienes que reescribir nada raro.
          </p>
        </div>
      </div>

      <div className="space-y-4 overflow-hidden">
        {speeds.map((duration, row) => (
          <div key={row} className="relative mask-fade-r overflow-hidden">
            <motion.div
              className="flex gap-3 whitespace-nowrap"
              animate={{ x: row % 2 === 0 ? ['0%', '-50%'] : ['-50%', '0%'] }}
              transition={{
                duration,
                ease: 'linear',
                repeat: Infinity,
              }}
            >
              {[...tools, ...tools].map((t, i) => (
                <span
                  key={`${row}-${i}`}
                  className="group relative flex items-center gap-2 rounded-2xl border border-ink-700 bg-ink-900/60 px-5 py-3 text-sm font-medium text-ink-100 backdrop-blur transition-colors hover:border-ember-500/40 hover:text-white"
                >
                  <span className="inline-block h-2 w-2 rounded-full bg-ember-500/60 group-hover:bg-ember-400" />
                  {t}
                </span>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}
