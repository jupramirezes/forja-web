import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cómo trabajamos',
  description:
    'Cinco pasos desde el dolor real hasta el sistema en producción. Sin sorpresas, sin lock-in.',
}

const steps = [
  {
    n: '01',
    title: 'Descubrimos',
    body:
      'Una reunión de 45 minutos con quien vive el proceso. Preguntamos más que hablamos. Buscamos entender la tarea que más tiempo te quita, el miedo a continuidad si alguien clave se va, y el costo real de los errores actuales.',
    deliverable: 'Notas + diagnóstico inicial.',
  },
  {
    n: '02',
    title: 'Especificamos',
    body:
      'Convertimos lo conversado en un documento corto: qué se construye, cómo se integra, qué queda fuera, cuándo se entrega, cuánto cuesta. Si algo no se entiende, lo reescribimos hasta que sí. Aprobado por ti, arrancamos.',
    deliverable: 'Documento de alcance + cronograma + precio fijo.',
  },
  {
    n: '03',
    title: 'Construimos',
    body:
      'Sprints semanales con demo. Tú ves avance cada semana, no a los tres meses. Usamos IA como acelerador de construcción y revisión, pero ningún criterio de negocio se delega a la IA. Cada cambio queda con autor y fecha.',
    deliverable: 'Demos semanales + ambiente de pruebas + repo público para ti.',
  },
  {
    n: '04',
    title: 'Probamos',
    body:
      'Con tus datos reales antes de soltar a producción. Si hay errores, se ven en pruebas, no con tu cliente. Sentry queda monitoreando todo lo que pasa en vivo.',
    deliverable: 'Plan de pruebas + monitoreo activado + ajustes finales.',
  },
  {
    n: '05',
    title: 'Entregamos',
    body:
      'Código en tu GitHub, datos en tu Supabase, app publicada en tu Vercel. Documentación completa. Soporte mensual opcional. Si quieres irte un día, otro equipo puede tomar el proyecto sin migración rara.',
    deliverable: 'Acceso completo + documentación + soporte opcional.',
  },
]

export default function ComoTrabajamosPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-36">
        <div className="absolute inset-0 -z-10 grid-bg mask-fade-b opacity-40" />
        <div className="container-x max-w-3xl">
          <div className="section-eyebrow mb-3">Cómo trabajamos</div>
          <h1 className="h1 text-balance">
            Cinco pasos.{' '}
            <span className="text-gradient-forge">Sin sorpresas.</span>
          </h1>
          <p className="mt-6 text-lg text-ink-200 text-pretty">
            El mismo flujo con el que entregamos el CRM y el CPQ de un
            fabricante metalmecánico, y el sitio de una inmobiliaria boutique.
            Si la primera reunión sale bien, en menos de una semana tienes
            propuesta cerrada. Si no, igual quedamos conocidos.
          </p>
        </div>
      </section>

      <section className="section pt-16">
        <div className="container-x max-w-4xl space-y-16">
          {steps.map((s) => (
            <div
              key={s.n}
              className="grid gap-8 sm:grid-cols-[120px_1fr] sm:gap-12"
            >
              <div>
                <div className="font-mono text-5xl font-bold text-gradient-forge">
                  {s.n}
                </div>
              </div>
              <div className="border-l border-ink-700 pl-8">
                <h2 className="text-2xl font-bold text-white">{s.title}</h2>
                <p className="mt-4 leading-relaxed text-ink-200 text-pretty">
                  {s.body}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/5 px-3 py-1 text-xs text-ember-300">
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
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="card relative overflow-hidden p-8 sm:p-12">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-ember-500/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <h2 className="h3 text-balance">
                Si nos vamos, el negocio sigue.
              </h2>
              <p className="mt-4 text-ink-200 text-pretty">
                Tus cuentas son tuyas desde el día uno: GitHub (código),
                Supabase (datos y archivos), Vercel (publicación), Sentry
                (monitoreo). Si en algún momento quieres trabajar con otro
                equipo, le entregas accesos y sigue. Sin migración. Sin
                vendor lock-in. Sin extorsión técnica.
              </p>
              <Link href="/agendar" className="btn-primary mt-7">
                Conversemos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
