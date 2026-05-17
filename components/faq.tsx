'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const items = [
  {
    q: '¿Qué pasa con mi información si dejamos de trabajar juntos?',
    a: 'Tus cuentas están a tu nombre desde el día uno: GitHub, Supabase, Vercel, Sentry. Si dejamos de trabajar juntos, mantienes acceso completo a código, datos, archivos y publicación. Otro equipo puede tomar el proyecto sin migración.',
  },
  {
    q: '¿La IA va a reemplazar a mi equipo?',
    a: 'No. La IA es una herramienta de construcción para acelerar el desarrollo. No toma decisiones de negocio. Las reglas de tu operación se validan con tu equipo y con tus datos reales — la IA solo ejecuta lo acordado.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende del alcance. Un sitio web a medida arranca en 2.5 MM COP. Un CRM personalizado, desde 18 MM. Un sistema de cotización (CPQ), desde 30 MM. En la reunión de descubrimiento te damos rangos, y la propuesta formal en 3–5 días hábiles tiene precio cerrado.',
  },
  {
    q: '¿Cuánto tiempo toma?',
    a: 'V1 en producción entre 4 y 8 semanas, dependiendo del alcance. La especificación toma 1–2 semanas; la construcción, 3–6 semanas. Cada viernes ves demo de avance, no esperas al final.',
  },
  {
    q: '¿Por qué no usar un SaaS genérico (HubSpot, Monday, Odoo)?',
    a: 'Son buenas opciones cuando tu proceso encaja con la caja. No lo son cuando tu negocio tiene reglas específicas (APUs, configuradores, márgenes por canal, integraciones particulares). En esos casos, adaptarte al SaaS termina costando más que construir lo tuyo.',
  },
  {
    q: '¿Cómo se valida que un cambio no rompió nada?',
    a: 'Revisión humana, pruebas automáticas, build de producción, prueba con casos reales del cliente, y monitoreo con Sentry. La IA dice que algo está bien, pero el sistema lo demuestra.',
  },
  {
    q: '¿Trabajan solo en Medellín?',
    a: 'No. La mayoría del trabajo es remoto. Si necesitas presencia física para la reunión de descubrimiento o sesiones de validación, podemos ir o hacerla por video.',
  },
  {
    q: '¿Atienden empresas grandes o solo pymes?',
    a: 'Optimizamos para pymes y equipos de operación que ya no caben en Excel. Para grandes corporativos con áreas de TI internas hay propuesta de valor distinta — conviene la reunión para evaluar encaje.',
  },
]

export function FAQ() {
  return (
    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <div className="section-eyebrow mb-3">Preguntas frecuentes</div>
          <h2 className="h2 text-balance">
            Las que casi siempre nos{' '}
            <span className="text-gradient-forge">hacen</span>.
          </h2>
          <p className="mt-4 max-w-md text-ink-200 text-pretty">
            Si la tuya no está acá, llévala a la reunión. Pregunta directa
            recibe respuesta directa.
          </p>
        </div>

        <div className="divide-y divide-ink-800 rounded-2xl border border-ink-700 bg-ink-900/40">
          {items.map((it, i) => (
            <FAQItem key={i} q={it.q} a={it.a} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-ink-800/30"
      >
        <span className="text-base font-medium text-white">{q}</span>
        <span
          className={[
            'grid h-7 w-7 flex-shrink-0 place-items-center rounded-full border transition-all duration-300',
            open
              ? 'rotate-45 border-ember-500/60 bg-ember-500/10 text-ember-400'
              : 'border-ink-600 text-ink-300',
          ].join(' ')}
          aria-hidden="true"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-sm leading-relaxed text-ink-300 text-pretty">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
