import { Showcase } from '@/components/showcase/showcase'

export const metadata = {
  title: 'Lo que construye Forja · Demos',
  description:
    'Recorré soluciones reales que Forja ha construido — cotizadores, gestión, asistentes por WhatsApp y más — en un catálogo interactivo. Y lo tuyo, a la medida.',
}

const MORE = [
  { icon: 'M3 21h18M5 21V8l7-5 7 5v13', t: 'Inventario y pedidos por WhatsApp', d: 'Ferreterías y distribuidoras que venden y despachan sin perder el hilo.' },
  { icon: 'M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1Z', t: 'Agenda y turnos', d: 'Clínicas y consultorios con citas, recordatorios y menos llamadas.' },
  { icon: 'M3 6h18M3 12h18M3 18h12', t: 'Cruces y conciliación bancaria', d: 'Que el sistema cuadre pagos y cartera, no una persona a mano.' },
  { icon: 'M4 5h16v14H4zM4 9h16M9 9v10', t: 'Panel para restaurantes', d: 'Ventas, insumos y domicilios en una sola pantalla.' },
  { icon: 'M9 7h6m-6 4h6m-6 4h4M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2Z', t: 'Facturación y reportes automáticos', d: 'Documentos y números al día, sin armarlos a mano cada mes.' },
  { icon: 'M3 9l9-6 9 6v11a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1Z', t: 'Catálogo digital y tienda en línea', d: 'Tu negocio vendiendo en internet, conectado a tu inventario.' },
  { icon: 'M12 2a10 10 0 100 20 10 10 0 000-20Zm0 5v5l3 3', t: 'Seguimiento de producción y entregas', d: 'De la orden a la puerta del cliente, sin sorpresas.' },
  { icon: 'M12 3a4 4 0 014 4c0 2-1 3-2 4M12 3a4 4 0 00-4 4c0 2 1 3 2 4M9 16h6M10 20h4', t: 'Asistentes con IA a tu medida', d: 'Entrenados con tu información para responder y ayudar.' },
  { icon: 'M5 3h14v18l-7-4-7 4Z', t: 'Reservas y pagos en línea', d: 'Que tus clientes reserven y paguen solos, a cualquier hora.' },
]

export default function DemosPage() {
  return (
    <main className="relative overflow-hidden bg-[#FBF7F2] text-slate-900">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-ember-400/25 blur-3xl animate-spark-float" />
        <div className="absolute -right-16 top-1/4 h-96 w-96 rounded-full bg-spark-400/20 blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-32 left-1/3 h-72 w-72 rounded-full bg-ember-300/20 blur-3xl animate-spark-float" />
      </div>

      <section className="relative z-10 px-6 pb-10 pt-32 text-center sm:pt-40">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-200 bg-white/70 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ember-700 backdrop-blur">
            Catálogo interactivo
          </span>
          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
            Lo que construimos, <span className="text-gradient-forge">en tus manos</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600">
            Soluciones reales, hechas a la medida para empresas como la tuya. Toca cada una y recórrela como si la
            tuvieras en el celular. Y si lo tuyo no está aquí, también lo construimos.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <Showcase />
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Si tu negocio tiene un proceso, Forja lo puede volver sistema
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Estos son apenas algunos ejemplos. No importa el sector: lo tuyo se construye a tu medida.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MORE.map((m) => (
            <div
              key={m.t}
              className="group rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-ember-300 hover:shadow-xl hover:shadow-ember-500/10"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember-100 text-ember-600 transition-colors group-hover:bg-ember-500 group-hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d={m.icon} />
                </svg>
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{m.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{m.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-6 pb-28 pt-8">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-gradient-to-br from-ember-500 to-spark-500 p-10 text-center shadow-2xl shadow-ember-500/30 sm:p-14">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            ¿Tienes un proceso que te quita tiempo?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-white/90">
            Cuéntanos cómo trabajas hoy y te mostramos cómo se vería hecho sistema. El alcance y la inversión los
            definimos juntos en una reunión, sin compromiso.
          </p>
          <a
            href="/agendar"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-ember-700 shadow-lg transition-transform hover:scale-[1.03]"
          >
            Hablemos de tu caso
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </section>
    </main>
  )
}
