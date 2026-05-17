'use client'

import { motion } from 'framer-motion'

const sectores = [
  'Manufactura',
  'Bienes Raíces',
  'Retail / Moda',
  'Servicios profesionales',
  'Distribución',
  'Construcción',
  'Hotelería',
  'Agroindustria',
]

export function TrustStrip() {
  return (
    <section className="relative border-y border-ink-800 bg-ink-900/40 py-10">
      <div className="container-x">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
          <div className="text-center lg:text-left">
            <div className="font-mono text-[10px] uppercase tracking-widest text-ember-400">
              Hablamos el idioma de
            </div>
            <p className="mt-2 text-sm text-ink-200">
              Sectores donde ya entregamos sistemas o capacidades equivalentes.
            </p>
          </div>

          <div className="relative w-full max-w-3xl overflow-hidden mask-fade-r">
            <motion.div
              className="flex gap-3 whitespace-nowrap"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                duration: 30,
                ease: 'linear',
                repeat: Infinity,
              }}
            >
              {[...sectores, ...sectores].map((s, i) => (
                <span
                  key={i}
                  className="rounded-full border border-ink-700 bg-ink-800/60 px-4 py-1.5 text-xs font-medium text-ink-100"
                >
                  {s}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
