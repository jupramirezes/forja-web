'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CpqDemo } from './cpq-demo'

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg mask-fade-b" />
        <div className="absolute inset-0 bg-forge-radial" />
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-ember-500/10 blur-[120px]" />
      </div>

      <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ember-500" />
            </span>
            Disponible para nuevos proyectos
          </motion.div>

          <h1 className="h1 text-balance">
            <FadeWords
              text="Convertimos tu proceso real"
              delay={0}
            />
            <br />
            <FadeWords
              text="en"
              delay={0.4}
            />{' '}
            <span className="text-gradient-forge">
              <FadeWords text="sistema." delay={0.55} />
            </span>
            <br />
            <FadeWords text="En semanas, no años." delay={0.85} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200 text-pretty"
          >
            CRMs, sistemas de cotización, sitios y automatizaciones a medida.
            Construidos con IA, validados con datos reales, entregados a tu
            nombre. Para pymes que ya no caben en el Excel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.35 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="/agendar" className="btn-primary btn-lg">
              Agendar reunión de descubrimiento
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/#casos" className="btn-ghost btn-lg">
              Ver casos
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4"
          >
            <Stat value="20 min" label="Cotización (antes: 2 días)" />
            <Stat value="3 sem" label="Sitio en producción" />
            <Stat value="1/10" label="Costo vs agencia" />
            <Stat value="0" label="Lock-in con el proveedor" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative"
        >
          <CpqDemo />
        </motion.div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-l border-ink-700 pl-4">
      <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {value}
      </div>
      <div className="mt-1 text-xs text-ink-300">{label}</div>
    </div>
  )
}

function FadeWords({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(' ')
  return (
    <span className="inline-block">
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: delay + i * 0.06 }}
          className="inline-block"
        >
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </span>
  )
}
