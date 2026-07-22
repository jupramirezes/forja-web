import type { Metadata } from 'next'
import Link from 'next/link'
import { StepsList } from './steps-list'

export const metadata: Metadata = {
  title: 'Cómo trabajamos',
  description:
    'Cinco pasos para pasar de tu proceso real a un sistema funcionando. Sin sorpresas y con tu información siempre en tu poder.',
}

export default function ComoTrabajamosPage() {
  return (
    <main className="relative overflow-hidden bg-[#FBF7F2] text-slate-900">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-ember-400/25 blur-3xl animate-spark-float" />
        <div className="absolute -right-16 top-1/3 h-96 w-96 rounded-full bg-spark-400/20 blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-32 left-1/4 h-72 w-72 rounded-full bg-ember-300/20 blur-3xl animate-spark-float" />
      </div>

      <section className="relative z-10 mx-auto w-full max-w-3xl px-6 pb-12 pt-32 sm:pt-40">
        <span className="inline-flex items-center gap-2 rounded-full border border-ember-200 bg-white/70 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ember-700 backdrop-blur">
          Cómo trabajamos
        </span>
        <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
          Cinco pasos. <span className="text-gradient-forge">Sin sorpresas.</span>
        </h1>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-slate-600">
          Es el mismo camino con el que construimos el CRM y el cotizador de un
          fabricante y la plataforma de una inmobiliaria. Si la primera reunión
          sale bien, tienes una propuesta clara muy pronto. Y si no avanzamos, al
          menos ya nos conocemos.
        </p>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-20 pt-8">
        <StepsList />
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-28">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ember-500 to-spark-500 p-10 shadow-2xl shadow-ember-500/30 sm:p-14">
          <div className="relative max-w-2xl">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Si nos vamos, tu negocio sigue.
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-white/90">
              Todo queda a tu nombre desde el primer día: el sistema, tus datos,
              tus archivos y la página publicada. Tu información queda en tu poder,
              no en el nuestro. Si algún día quieres trabajar con otro equipo, le
              pasas los accesos y todo sigue. Sin migraciones raras y sin quedar
              amarrado a nadie.
            </p>
            <Link
              href="/agendar"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-ember-700 shadow-lg transition-transform hover:scale-[1.03]"
            >
              Conversemos
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
