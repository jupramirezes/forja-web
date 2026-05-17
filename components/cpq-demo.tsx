'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Step = {
  label: string
  badge: string
  body: React.ReactNode
}

const steps: Step[] = [
  {
    label: 'Solicitud',
    badge: '01 · INPUT',
    body: (
      <>
        <Row label="Cliente" value="—" mono />
        <Row label="Producto" value="Mesa industrial" />
        <Row label="Ancho" value="180 cm" />
        <Row label="Material" value="Lámina CR" />
        <Row label="Acabado" value="Pintura electrostática" />
        <Row label="Cantidad" value="6" />
      </>
    ),
  },
  {
    label: 'APU',
    badge: '02 · CÁLCULO',
    body: (
      <>
        <Row label="Materia prima" value="$ 1.240.000" mono />
        <Row label="Mano de obra" value="$ 480.000" mono />
        <Row label="Insumos" value="$ 92.000" mono />
        <Row label="Margen" value="32%" mono />
        <Row label="Versión APU" value="v3.2 · firmada" mono accent />
      </>
    ),
  },
  {
    label: 'Cotización',
    badge: '03 · OUTPUT',
    body: (
      <>
        <Row label="Cotización" value="COT-2026-485" mono />
        <Row label="Valor unitario" value="$ 2.420.000" mono />
        <Row label="Total" value="$ 14.520.000" mono accent />
        <Row label="Validez" value="15 días" />
        <Row label="PDF" value="Listo para envío" mono accent />
      </>
    ),
  },
]

export function CpqDemo() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setActive((s) => (s + 1) % steps.length)
    }, 3200)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative">
      <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-ember-500/40 via-transparent to-transparent opacity-60 blur-2xl" />

      <div className="relative overflow-hidden rounded-3xl border border-ink-700 bg-ink-900/80 shadow-2xl shadow-black/50 backdrop-blur">
        <div className="flex items-center justify-between border-b border-ink-700 px-5 py-3">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-ink-600" />
            <div className="h-2.5 w-2.5 rounded-full bg-ink-600" />
            <div className="h-2.5 w-2.5 rounded-full bg-ink-600" />
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-ink-300">
            CPQ · DEMO
          </div>
          <div className="h-2 w-2 rounded-full bg-ember-500 shadow-[0_0_12px] shadow-ember-500/80" />
        </div>

        <div className="flex border-b border-ink-700">
          {steps.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setActive(i)}
              className={[
                'relative flex-1 px-3 py-3 text-left transition-colors',
                i === active
                  ? 'bg-ink-800/50 text-white'
                  : 'text-ink-300 hover:bg-ink-800/30',
              ].join(' ')}
            >
              <div className="font-mono text-[9px] uppercase tracking-widest text-ember-400">
                {s.badge}
              </div>
              <div className="mt-1 text-xs font-semibold sm:text-sm">
                {s.label}
              </div>
              {i === active && (
                <motion.div
                  layoutId="cpq-underline"
                  className="absolute inset-x-2 -bottom-px h-0.5 bg-forge-gradient"
                />
              )}
            </button>
          ))}
        </div>

        <div className="relative h-[280px] px-5 py-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col gap-2"
            >
              {steps[active].body}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between border-t border-ink-700 px-5 py-3">
          <div className="flex items-center gap-2 text-[11px] text-ink-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ember-500" />
            </span>
            <span className="font-mono">
              Procesado en{' '}
              <span className="text-white">~20 min</span>
            </span>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-ink-400">
            Antes: 2 días
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20">
        <Sparks />
      </div>
    </div>
  )
}

function Row({
  label,
  value,
  mono = false,
  accent = false,
}: {
  label: string
  value: string
  mono?: boolean
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between border-b border-ink-800 py-2 last:border-0">
      <span className="text-xs text-ink-300">{label}</span>
      <span
        className={[
          'text-sm',
          mono ? 'font-mono text-[13px]' : '',
          accent ? 'text-ember-400 font-semibold' : 'text-white',
        ].join(' ')}
      >
        {value}
      </span>
    </div>
  )
}

function Sparks() {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
      {[...Array(6)].map((_, i) => (
        <motion.circle
          key={i}
          cx={40 + Math.cos((i / 6) * Math.PI * 2) * 16}
          cy={40 + Math.sin((i / 6) * Math.PI * 2) * 16}
          r="2"
          fill="#FF9100"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.6, 1.2, 0.6],
          }}
          transition={{
            duration: 2,
            delay: i * 0.25,
            repeat: Infinity,
          }}
        />
      ))}
    </svg>
  )
}
