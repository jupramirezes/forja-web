'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    n: '01',
    title: 'Entendemos tu proceso',
    body:
      'Una reunión con quien vive el día a día del negocio. Preguntamos más de lo que hablamos. Queremos entender la tarea que más tiempo te quita, qué pasaría si alguien clave faltara, y cuánto te cuestan de verdad los errores de hoy. Sin compromiso.',
    deliverable: 'Una conversación clara y un primer diagnóstico.',
  },
  {
    n: '02',
    title: 'Definimos el alcance juntos',
    body:
      'Convertimos lo que hablamos en un plan corto y entendible: qué se construye, cómo se conecta con lo que ya usas y qué queda por fuera. El alcance y la inversión los definimos juntos en esa reunión, sin compromiso. Si algo no queda claro, lo reescribimos hasta que sí. Cuando lo apruebas, arrancamos.',
    deliverable: 'Un plan de alcance claro, acordado contigo.',
  },
  {
    n: '03',
    title: 'Construimos a la vista',
    body:
      'Te mostramos avances seguido, no te dejamos esperando hasta el final. Usamos IA para construir y revisar más rápido, pero ninguna decisión del negocio se la dejamos a la IA: eso lo definimos contigo. Cada cambio queda registrado con autor y fecha.',
    deliverable: 'Avances que puedes ver y probar, no solo promesas.',
  },
  {
    n: '04',
    title: 'Probamos con tus datos',
    body:
      'Probamos con tu información real antes de salir en vivo. Si algo falla, lo ves en las pruebas y no frente a tu cliente. Y una vez en marcha, vigilamos que todo siga funcionando bien.',
    deliverable: 'Pruebas con casos reales y los últimos ajustes.',
  },
  {
    n: '05',
    title: 'Entregamos y queda tuyo',
    body:
      'El sistema, los datos y todo lo construido quedan a tu nombre y bajo tu control. Documentación completa para que cualquiera lo entienda. Si algún día quieres trabajar con otro equipo, puede tomar el proyecto sin enredos. Soporte continuo opcional, si lo quieres.',
    deliverable: 'Todo a tu nombre, documentado y con soporte opcional.',
  },
]

export function StepsList() {
  return (
    <div className="space-y-6">
      {steps.map((s, i) => (
        <motion.div
          key={s.n}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: i * 0.05, ease: 'easeOut' }}
          className="grid gap-6 rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur transition-all hover:border-ember-300 hover:shadow-xl hover:shadow-ember-500/10 sm:grid-cols-[110px_1fr] sm:gap-8 sm:p-8"
        >
          <div className="font-mono text-5xl font-bold text-gradient-forge">
            {s.n}
          </div>
          <div className="border-slate-200 sm:border-l sm:pl-8">
            <h2 className="text-2xl font-bold text-slate-900">{s.title}</h2>
            <p className="mt-4 text-pretty leading-relaxed text-slate-600">
              {s.body}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-ember-200 bg-ember-50 px-3 py-1 text-xs text-ember-700">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M9 12l2 2 4-4" />
                <circle cx="12" cy="12" r="10" />
              </svg>
              Entregable: {s.deliverable}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
