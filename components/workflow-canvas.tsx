'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

type Node = {
  id: string
  label: string
  sub: string
  x: number
  y: number
  variant: 'input' | 'process' | 'output' | 'check'
}

const nodes: Node[] = [
  { id: 'a', label: 'Dolor real', sub: 'Reunión 45min', x: 8, y: 50, variant: 'input' },
  { id: 'b', label: 'Especificación', sub: 'Alcance + precio', x: 28, y: 28, variant: 'process' },
  { id: 'c', label: 'Construcción', sub: 'Sprints semanales', x: 52, y: 50, variant: 'process' },
  { id: 'd', label: 'Pruebas con datos reales', sub: 'Sentry + QA', x: 76, y: 28, variant: 'check' },
  { id: 'e', label: 'Sistema en producción', sub: 'A tu nombre', x: 92, y: 50, variant: 'output' },
]

const edges: [string, string][] = [
  ['a', 'b'],
  ['b', 'c'],
  ['c', 'd'],
  ['d', 'e'],
]

function getPos(id: string) {
  const n = nodes.find((n) => n.id === id)!
  return { x: n.x, y: n.y }
}

export function WorkflowCanvas() {
  const [highlight, setHighlight] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setHighlight((h) => (h + 1) % nodes.length)
    }, 1800)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="section">
      <div className="container-x">
        <div className="mb-12 max-w-2xl">
          <div className="section-eyebrow mb-3">El pipeline</div>
          <h2 className="h2 text-balance">
            Tu proceso real, en un{' '}
            <span className="text-gradient-forge">solo flujo</span>.
          </h2>
          <p className="mt-4 text-ink-200 text-pretty">
            Así se conectan los pasos desde el primer dolor hasta el sistema
            corriendo en producción. Sin saltos, sin entregables sueltos.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-ink-700 bg-ink-900/60 p-6 sm:p-10">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute -top-12 left-1/3 h-48 w-48 rounded-full bg-ember-500/15 blur-3xl" />

          <div className="relative aspect-[16/7] w-full">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="edge-grad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#FF4D2E" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#FFB347" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {edges.map(([from, to], i) => {
                const a = getPos(from)
                const b = getPos(to)
                const midX = (a.x + b.x) / 2
                const path = `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`
                const active = highlight >= i
                return (
                  <g key={`${from}-${to}`}>
                    <path
                      d={path}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="0.4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <motion.path
                      d={path}
                      fill="none"
                      stroke="url(#edge-grad)"
                      strokeWidth="0.5"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: active ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: 'easeInOut' }}
                    />
                    {active && (
                      <motion.circle
                        r="0.8"
                        fill="#FF9100"
                        vectorEffect="non-scaling-stroke"
                        initial={{ offsetDistance: '0%' }}
                        animate={{ offsetDistance: '100%' }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        style={{
                          offsetPath: `path('${path}')`,
                        }}
                      />
                    )}
                  </g>
                )
              })}
            </svg>

            {nodes.map((n, i) => {
              const active = i === highlight
              return (
                <motion.div
                  key={n.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  animate={{
                    scale: active ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.35 }}
                >
                  <div
                    className={[
                      'flex min-w-[140px] flex-col rounded-2xl border bg-ink-950/90 px-4 py-3 text-left shadow-xl backdrop-blur transition-all duration-300 sm:min-w-[180px]',
                      active
                        ? 'border-ember-500/60 shadow-ember-500/20'
                        : 'border-ink-700 shadow-black/40',
                    ].join(' ')}
                  >
                    <div className="flex items-center gap-2">
                      <NodeDot variant={n.variant} active={active} />
                      <span
                        className={[
                          'font-mono text-[9px] uppercase tracking-widest',
                          active ? 'text-ember-400' : 'text-ink-400',
                        ].join(' ')}
                      >
                        Step 0{i + 1}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-white">
                      {n.label}
                    </div>
                    <div className="text-[11px] text-ink-300">{n.sub}</div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function NodeDot({
  variant,
  active,
}: {
  variant: Node['variant']
  active: boolean
}) {
  const color =
    variant === 'input'
      ? 'bg-ember-500'
      : variant === 'output'
      ? 'bg-spark-400'
      : variant === 'check'
      ? 'bg-emerald-400'
      : 'bg-ink-300'
  return (
    <span className="relative inline-flex h-2 w-2">
      {active && (
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full ${color} opacity-70`}
        />
      )}
      <span className={`relative inline-flex h-2 w-2 rounded-full ${color}`} />
    </span>
  )
}
