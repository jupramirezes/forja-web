'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const items = [
  {
    q: '¿Qué pasa con mi información si dejamos de trabajar juntos?',
    a: 'Todo queda a tu nombre desde el primer día: el sistema, tus datos, tus archivos y la página publicada. Tu información queda en tu poder, no en el nuestro. Si dejamos de trabajar juntos, conservas el acceso completo y otro equipo puede tomar el proyecto sin enredos.',
  },
  {
    q: '¿La IA va a reemplazar a mi equipo?',
    a: 'No. La IA nos sirve para construir más rápido, pero no toma decisiones del negocio. Las reglas de tu operación las definimos contigo y las probamos con tus datos reales. La IA solo ejecuta lo que ya acordamos.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende de lo que necesites. No vendemos paquetes con precio de lista. El alcance y la inversión los definimos juntos en una primera reunión, sin compromiso: ahí entendemos tu proceso y te damos una propuesta clara, sin sorpresas después.',
  },
  {
    q: '¿Cuánto tiempo toma?',
    a: 'Menos de lo que imaginas. Como usamos IA para acelerar la construcción, los tiempos son mucho más cortos que con desarrollo tradicional. Lo bueno es que no esperas hasta el final: te vamos mostrando avances que puedes ver y probar.',
  },
  {
    q: '¿Por qué no usar un programa genérico que ya existe?',
    a: 'Son buena opción cuando tu proceso encaja justo en lo que el programa ofrece. Dejan de serlo cuando tu negocio tiene reglas propias: configuradores, márgenes según el canal, formas de cotizar particulares. Ahí, acomodar tu negocio al programa termina costando más que tener algo hecho a tu medida.',
  },
  {
    q: '¿Cómo se valida que un cambio no rompió nada?',
    a: 'Con revisión humana, pruebas y una prueba final con casos reales tuyos antes de salir en vivo. Y una vez funcionando, vigilamos que todo siga bien. La IA puede decir que algo está bien; nosotros lo comprobamos.',
  },
  {
    q: '¿Trabajan solo en Medellín?',
    a: 'No. La mayor parte del trabajo es remota, así que podemos atenderte estés donde estés. Si necesitas que estemos en persona para alguna reunión, lo coordinamos; y si prefieres, la hacemos por video.',
  },
  {
    q: '¿Atienden empresas grandes o solo pymes?',
    a: 'Nos enfocamos en pymes y equipos cuya operación ya no cabe en hojas de cálculo y WhatsApp. Para empresas muy grandes con área de tecnología propia la conversación es distinta, pero vale la pena reunirnos para ver si encajamos.',
  },
]

export function FAQ() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-200 bg-white/70 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ember-700 backdrop-blur">
            Preguntas frecuentes
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Las que casi siempre nos{' '}
            <span className="text-gradient-forge">hacen</span>.
          </h2>
          <p className="mt-4 max-w-md text-pretty text-slate-600">
            Si la tuya no está acá, llévala a la reunión. Pregunta directa recibe
            respuesta directa.
          </p>
        </div>

        <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white/70 backdrop-blur">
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
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-ember-50/60"
      >
        <span className="text-base font-medium text-slate-900">{q}</span>
        <span
          className={[
            'grid h-7 w-7 flex-shrink-0 place-items-center rounded-full border transition-all duration-300',
            open
              ? 'rotate-45 border-ember-300 bg-ember-50 text-ember-600'
              : 'border-slate-300 text-slate-400',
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
            <div className="px-6 pb-6 text-pretty text-sm leading-relaxed text-slate-600">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
