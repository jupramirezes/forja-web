import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Capacidades',
  description:
    'CRMs, sistemas de cotización, sitios web, bots y automatizaciones a medida.',
}

const capacidades = [
  {
    icon: 'crm',
    title: 'CRM a medida',
    body:
      'No te adaptamos a HubSpot. Modelamos tu pipeline real, tus etapas, tus campos. Conectamos con tu sitio, tu WhatsApp y tus correos.',
    bullets: [
      'Cliente · oportunidad · cotización · documentos',
      'Roles y permisos por equipo',
      'Dashboards de gerencia y de comercial',
      'Integración con WhatsApp / email',
    ],
    ticketHint: 'Desde 18 MM COP',
  },
  {
    icon: 'cpq',
    title: 'Sistema de cotización (CPQ)',
    body:
      'Para fabricantes con productos configurables. Catálogo con variables, motor de precios, APUs versionados, PDF listo para firma.',
    bullets: [
      'Catálogo configurable con reglas de negocio',
      'Motor de precios con APUs por componente',
      'Versionado: cada cambio con autor y fecha',
      'Generación automática de PDF firmable',
    ],
    ticketHint: 'Desde 30 MM COP',
  },
  {
    icon: 'web',
    title: 'Sitios web a medida',
    body:
      'Sitios que no parecen plantilla. Buscadores propios, fichas detalladas, mapa, CMS para que tú publiques sin depender de un dev.',
    bullets: [
      'Next.js + SEO técnico',
      'CMS para auto-gestión',
      'Mapa interactivo / buscador por filtros',
      'Versión móvil completa',
    ],
    ticketHint: 'Desde 2.5 MM COP',
  },
  {
    icon: 'bot',
    title: 'Bots y automatizaciones',
    body:
      'Cuando el dolor es agudo pero acotado. Un bot puede registrar gastos, transcribir audios, responder preguntas frecuentes o disparar recordatorios.',
    bullets: [
      'WhatsApp / Telegram',
      'Conexión con tu CRM, hoja de cálculo o ERP',
      'IA opcional para tareas que requieren criterio',
      'Despliegue rápido (1–2 semanas)',
    ],
    ticketHint: 'Desde 3 MM COP',
  },
  {
    icon: 'retail',
    title: 'Operación retail / e-commerce',
    body:
      'Stock + ventas + WhatsApp + Shopify, todo conectado. Sin pagar SaaS de US$200 al mes para tener lo básico bien.',
    bullets: [
      'Sincronización Shopify ↔ inventario propio',
      'Agentes de respuesta automatizada',
      'Dashboard de ventas y rotación',
      'Catálogo configurable',
    ],
    ticketHint: 'Desde 8 MM COP',
  },
  {
    icon: 'audit',
    title: 'Diagnóstico operativo',
    body:
      'Si no sabes por dónde empezar, hacemos un diagnóstico corto. Revisamos tus procesos, te entregamos 3–5 oportunidades priorizadas con estimación de impacto.',
    bullets: [
      'Entrevistas con tu equipo clave',
      'Mapa de procesos actuales',
      'Oportunidades priorizadas (impacto × esfuerzo)',
      'Recomendación: construir, comprar o no hacer',
    ],
    ticketHint: '1–2 MM COP',
  },
]

export default function CapacidadesPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-36">
        <div className="absolute inset-0 -z-10 grid-bg mask-fade-b opacity-40" />
        <div className="container-x max-w-3xl">
          <div className="section-eyebrow mb-3">Capacidades</div>
          <h1 className="h1 text-balance">
            Lo que <span className="text-gradient-forge">forjamos</span>.
          </h1>
          <p className="mt-6 text-lg text-ink-200 text-pretty">
            No vendemos paquetes cerrados. Combinamos estas capacidades
            según lo que tu operación realmente necesite.
          </p>
        </div>
      </section>

      <section className="section pt-16">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2">
            {capacidades.map((c) => (
              <div key={c.title} className="card card-hover p-7">
                <div className="flex items-start justify-between gap-4">
                  <CapIcon name={c.icon} />
                  <span className="rounded-full border border-ember-500/30 bg-ember-500/5 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-ember-300">
                    {c.ticketHint}
                  </span>
                </div>
                <h2 className="mt-6 text-xl font-bold text-white">
                  {c.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-300 text-pretty">
                  {c.body}
                </p>
                <ul className="mt-5 space-y-2">
                  {c.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-sm text-ink-200"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="mt-1 flex-shrink-0 text-ember-400"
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

          <div className="mt-12 text-center text-sm text-ink-300">
            ¿No estás seguro de qué necesitas?{' '}
            <Link
              href="/agendar"
              className="font-semibold text-ember-400 hover:text-ember-300"
            >
              Empecemos por una reunión.
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function CapIcon({ name }: { name: string }) {
  const common = 'h-10 w-10 rounded-xl bg-ember-500/10 p-2.5 text-ember-400'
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
