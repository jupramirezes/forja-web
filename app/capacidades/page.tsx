import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Capacidades',
  description:
    'CRMs, cotizadores, plataformas web, asistentes y automatizaciones hechos a la medida de tu negocio, con IA.',
}

const capacidades = [
  {
    icon: 'crm',
    title: 'CRM a la medida',
    body:
      'No te metemos a la fuerza en un programa genérico. Modelamos tu proceso real, tus etapas y tus campos, tal como trabajas hoy. Y lo conectamos con tu página, tu WhatsApp y tus correos.',
    bullets: [
      'Tus clientes, oportunidades, cotizaciones y documentos en un solo lugar',
      'Cada quien ve lo que le corresponde, por equipo',
      'Tableros para gerencia y para el área comercial',
      'Conectado con WhatsApp y correo',
    ],
    ticketHint: 'Hecho a tu medida',
  },
  {
    icon: 'cpq',
    title: 'Cotizador a la medida',
    body:
      'Para negocios con productos configurables, donde el precio depende de muchas variables. Catálogo con tus reglas, cálculo automático del precio y cotización en PDF lista para firmar.',
    bullets: [
      'Catálogo que modela las reglas reales de tu negocio',
      'Arma el precio automáticamente, pieza por pieza',
      'Cada cambio de precio queda con autor y fecha',
      'Cotización en PDF lista para firmar',
    ],
    ticketHint: 'Adiós a las hojas de cálculo',
  },
  {
    icon: 'web',
    title: 'Plataformas web a la medida',
    body:
      'Páginas que no parecen plantilla. Buscadores propios, fichas detalladas, mapas y un panel para que publiques y edites tú mismo, sin depender de nadie.',
    bullets: [
      'Diseño propio y fácil de encontrar en Google',
      'Panel para administrar el contenido tú mismo',
      'Mapa y buscador por filtros',
      'Se ve perfecto también en el celular',
    ],
    ticketHint: 'Con tu propia marca',
  },
  {
    icon: 'bot',
    title: 'Asistentes y automatizaciones',
    body:
      'Cuando el problema es concreto y acotado. Un asistente puede registrar gastos, transcribir audios, responder las preguntas de siempre o enviar recordatorios, conectado con lo que ya usas.',
    bullets: [
      'Por WhatsApp o el chat que prefieras',
      'Conectado con tu CRM, hoja de cálculo o sistema actual',
      'Con IA para las tareas que necesitan criterio',
      'Listo en poco tiempo',
    ],
    ticketHint: 'Listo rápido',
  },
  {
    icon: 'retail',
    title: 'Operación de retail y tienda en línea',
    body:
      'Inventario, ventas, WhatsApp y tu tienda en línea, todo conectado. Sin pagar mensualidades caras solo para tener lo básico funcionando bien.',
    bullets: [
      'Inventario siempre al día entre todos tus canales',
      'Asistente que responde a tus clientes solo',
      'Tablero de ventas para ver qué se mueve y qué no',
      'Catálogo a la medida de tu marca',
    ],
    ticketHint: 'Sin mensualidades caras',
  },
  {
    icon: 'audit',
    title: 'Diagnóstico de tu operación',
    body:
      'Si no sabes por dónde empezar, hacemos un diagnóstico corto. Revisamos cómo trabajas hoy y te entregamos las oportunidades más importantes, priorizadas por el impacto que tendrían.',
    bullets: [
      'Conversaciones con tu equipo clave',
      'Un mapa claro de cómo funciona tu operación hoy',
      'Las oportunidades ordenadas por lo que más te conviene',
      'Una recomendación honesta: construir, comprar o ni hacerlo',
    ],
    ticketHint: 'Un buen punto de partida',
  },
]

export default function CapacidadesPage() {
  return (
    <main className="relative overflow-hidden bg-[#FBF7F2] text-slate-900">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-ember-400/25 blur-3xl animate-spark-float" />
        <div className="absolute -right-16 top-1/3 h-96 w-96 rounded-full bg-spark-400/20 blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-32 left-1/4 h-72 w-72 rounded-full bg-ember-300/20 blur-3xl animate-spark-float" />
      </div>

      <section className="relative z-10 mx-auto w-full max-w-3xl px-6 pb-12 pt-32 sm:pt-40">
        <span className="inline-flex items-center gap-2 rounded-full border border-ember-200 bg-white/70 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ember-700 backdrop-blur">
          Capacidades
        </span>
        <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
          Lo que <span className="text-gradient-forge">construimos</span>
        </h1>
        <p className="mt-6 text-pretty text-lg leading-relaxed text-slate-600">
          No vendemos paquetes cerrados ni software genérico. Entendemos cómo
          funciona tu negocio y combinamos estas capacidades a tu medida, según lo
          que tu operación de verdad necesite. Sirve para muchos sectores
          distintos.
        </p>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-28 pt-8">
        <div className="grid gap-5 md:grid-cols-2">
          {capacidades.map((c) => (
            <div
              key={c.title}
              className="group rounded-2xl border border-slate-200 bg-white/70 p-7 backdrop-blur transition-all hover:-translate-y-1 hover:border-ember-300 hover:shadow-xl hover:shadow-ember-500/10"
            >
              <div className="flex items-start justify-between gap-4">
                <CapIcon name={c.icon} />
                <span className="rounded-full border border-ember-200 bg-ember-50 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-ember-600">
                  {c.ticketHint}
                </span>
              </div>
              <h2 className="mt-6 text-xl font-bold text-slate-900">{c.title}</h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-600">
                {c.body}
              </p>
              <ul className="mt-5 space-y-2">
                {c.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="mt-1 flex-shrink-0 text-ember-600"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-slate-600">
          ¿No tienes claro qué necesitas? Lo descubrimos juntos.{' '}
          <Link
            href="/agendar"
            className="font-semibold text-ember-600 transition-colors hover:text-ember-700"
          >
            Hablemos en una reunión, sin compromiso.
          </Link>
        </div>
      </section>
    </main>
  )
}

function CapIcon({ name }: { name: string }) {
  const common =
    'flex h-11 w-11 items-center justify-center rounded-xl bg-ember-100 p-2.5 text-ember-600 transition-colors group-hover:bg-ember-500 group-hover:text-white'
  switch (name) {
    case 'crm':
      return (
        <div className={common}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 7h18M3 12h18M3 17h12" />
          </svg>
        </div>
      )
    case 'cpq':
      return (
        <div className={common}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M9 9h6M9 13h6M9 17h3" />
          </svg>
        </div>
      )
    case 'web':
      return (
        <div className={common}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="14" rx="2" />
            <path d="M3 8h18M8 21h8M12 18v3" />
          </svg>
        </div>
      )
    case 'bot':
      return (
        <div className={common}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="7" width="16" height="12" rx="3" />
            <path d="M9 12v.01M15 12v.01M12 3v4M8 19l-2 2M16 19l2 2" />
          </svg>
        </div>
      )
    case 'retail':
      return (
        <div className={common}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9h18l-1.5 11a2 2 0 01-2 1.7H6.5a2 2 0 01-2-1.7L3 9z" />
            <path d="M8 9V6a4 4 0 018 0v3" />
          </svg>
        </div>
      )
    case 'audit':
      return (
        <div className={common}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.5-4.5" />
          </svg>
        </div>
      )
    default:
      return <div className={common} />
  }
}
