'use client'

import { useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DurataDemo } from './durata-demo'
import { ZarDemo, BotDemo, NeuAutosDemo, OrvannDemo } from './phone-demos'

type Solution = {
  id: string
  sector: string
  titulo: string
  resuelve: string
  reto: string
  pasos: string[]
  aplica: string
  icon: string
  render: () => ReactNode
}

const SOLUTIONS: Solution[] = [
  {
    id: 'fabricacion',
    sector: 'Fabricación a medida',
    titulo: 'Cotiza productos a medida sin pelear con Excel',
    resuelve:
      'En fábricas que hacen productos a la medida, cada cotización es distinta y se arma a mano. Aquí el sistema la genera solo —sin errores— y la planta sigue cada pedido hasta entregarlo.',
    reto:
      'No es un cotizador genérico: modelamos las reglas reales de la fábrica —sus materiales, medidas, márgenes y excepciones— para que cada cotización salga exacta, como la haría su mejor experto, pero en segundos.',
    pasos: [
      'Eliges el producto y sus medidas',
      'El sistema arma la cotización lista para enviar',
      'La planta sigue la fabricación por etapas hasta la entrega',
    ],
    aplica: 'Metalmecánica, muebles a medida, vidrio, carpintería, estructuras…',
    icon: 'M3 21h18M5 21V10l5-3v3l5-3v3l4-2v13',
    render: () => <DurataDemo />,
  },
  {
    id: 'inmobiliario',
    sector: 'Inmobiliario y arriendos',
    titulo: 'Toda tu cartera y propiedades, al día y en un lugar',
    resuelve:
      'Quién pagó, quién está en mora, qué seguro vence y qué propiedad está libre — claro y al día, sin cruzar Excels a mano.',
    reto:
      'Cada inmobiliaria cobra, asegura y reporta a su manera. Tomamos su forma real de operar y la volvimos un tablero que cruza todo solo, sin cambiarles la forma de trabajar.',
    pasos: [
      'El sistema reúne pagos, contratos y propiedades',
      'Cruza la información y marca mora, seguros y disponibles',
      'Ves todo al día y actúas a tiempo',
    ],
    aplica: 'Inmobiliarias, administración de propiedades, fincas de descanso…',
    icon: 'M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6',
    render: () => <ZarDemo />,
  },
  {
    id: 'whatsapp',
    sector: 'Atención por WhatsApp',
    titulo: 'Un asistente que responde y registra por ti',
    resuelve:
      'Atiende, responde y anota por WhatsApp de forma automática — finanzas, pedidos, inventario o lo que el negocio necesite, a cualquier hora.',
    reto:
      'No es un bot de respuestas fijas: lo entrenamos con la información del propio negocio, para que conteste como lo haría alguien del equipo y deje todo registrado.',
    pasos: [
      'Tu cliente (o tú) escribe por WhatsApp como siempre',
      'El asistente entiende y responde al instante',
      'Y deja todo registrado, sin que nadie esté pendiente',
    ],
    aplica: 'Cualquier negocio: tiendas, servicios, finanzas personales…',
    icon: 'M4 4h16v12H7l-3 3V4Z',
    render: () => <BotDemo />,
  },
  {
    id: 'comercio',
    sector: 'Compraventa e inventario',
    titulo: 'Publica en todos lados sin repetir el trabajo',
    resuelve:
      'Cargas un producto una vez y queda publicado en todos tus canales, con el inventario siempre cuadrado.',
    reto:
      'Conectamos sus canales y su inventario reales, para que publicar y vender deje de ser trabajo doble y nada se venda dos veces.',
    pasos: [
      'Registras el producto una sola vez',
      'Se publica en todos los portales a la vez',
      'El inventario se actualiza solo con cada venta',
    ],
    aplica: 'Concesionarios, comercio, distribución, marketplaces…',
    icon: 'M5 16v-3l2-5h10l2 5v3M7 16h10M6 19v-3m12 3v-3',
    render: () => <NeuAutosDemo />,
  },
  {
    id: 'retail',
    sector: 'Retail y tienda propia',
    titulo: 'Tu tienda en tiempo real, de la bodega al cliente',
    resuelve:
      'Ventas, stock y pedidos en tiempo real: sabes qué se vende, qué reponer y qué despachar, sin sustos.',
    reto:
      'Unimos su punto de venta, su bodega y sus pedidos en una sola vista, hecha para cómo opera la marca — no una plantilla genérica.',
    pasos: [
      'Cada venta descuenta el stock al instante',
      'El sistema avisa qué reponer y qué despachar',
      'Tú decides con datos al día',
    ],
    aplica: 'Moda, tiendas físicas y en línea, marcas propias…',
    icon: 'M6 7l-2 3v10h16V10l-2-3M6 7l2-3h8l2 3M6 7h12',
    render: () => <OrvannDemo />,
  },
]

export function Showcase() {
  const [active, setActive] = useState(SOLUTIONS[0].id)
  const sol = SOLUTIONS.find((s) => s.id === active)!

  return (
    <div>
      <div className="-mx-2 mb-10 flex gap-2 overflow-x-auto px-2 pb-2">
        {SOLUTIONS.map((s) => {
          const on = s.id === active
          return (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all ${
                on
                  ? 'border-transparent bg-ember-500 text-white shadow-lg shadow-ember-500/25'
                  : 'border-slate-200 bg-white/70 text-slate-600 backdrop-blur hover:border-ember-300 hover:text-slate-900'
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d={s.icon} />
              </svg>
              {s.sector}
            </button>
          )
        })}
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col items-center gap-3 lg:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={sol.id}
              initial={{ opacity: 0, y: 20, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <PhoneFrame>{sol.render()}</PhoneFrame>
            </motion.div>
          </AnimatePresence>
          <p className="flex items-center gap-1.5 text-[13px] text-slate-400">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><path d="M9 11l3 3 8-8M5 12l3 3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Tócalo — es de verdad: navega, mueve y prueba
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={sol.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.35 }}
            className="lg:order-1"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ember-600">{sol.sector}</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{sol.titulo}</h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{sol.resuelve}</p>

            <div className="mt-5 rounded-2xl border border-ember-200 bg-ember-50/70 p-4">
              <p className="flex items-center gap-2 text-[13px] font-semibold text-ember-700">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d="M5 3v4M3 5h4M6 17v4m-2-2h4M13 3l2.5 6.5L22 12l-6.5 2.5L13 21l-2.5-6.5L4 12l6.5-2.5Z" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Hecho a la medida
              </p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700">{sol.reto}</p>
            </div>

            <div className="mt-5 space-y-3">
              {sol.pasos.map((paso, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ember-100 text-[12px] font-bold text-ember-700">
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-snug text-slate-700">{paso}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-white/60 p-3.5 backdrop-blur">
              <span className="text-[13px] text-slate-500">Y aplica también a: </span>
              <span className="text-[13px] font-medium text-slate-700">{sol.aplica}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-full bg-ember-400/20 blur-3xl" />
      <div className="rounded-[2.6rem] border border-white/60 bg-slate-900 p-2.5 shadow-2xl shadow-ember-900/20">
        <div className="flex flex-col overflow-hidden rounded-[2.1rem] bg-white" style={{ width: 286, height: 588 }}>
          <div className="flex items-center justify-between bg-slate-900 px-5 py-1.5 text-[10px] font-medium text-white">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M2 17h2v3H2zm5-3h2v6H7zm5-4h2v10h-2zm5-4h2v14h-2z" /></svg>
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M12 4C7 4 3 8 2 10c1 2 5 6 10 6s9-4 10-6c-1-2-5-6-10-6Zm0 9a3 3 0 110-6 3 3 0 010 6Z" /></svg>
              <span>100%</span>
            </span>
          </div>
          <div className="min-h-0 flex-1">{children}</div>
        </div>
      </div>
    </div>
  )
}
