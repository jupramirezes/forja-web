'use client'

import { motion } from 'framer-motion'

const perfiles = [
  {
    rol: 'Dueño de fábrica',
    dolor:
      'Cotizar productos configurables le toma días al equipo comercial. Errores de APU descubiertos en planta cuestan plata real.',
    salida:
      'CRM + CPQ con APUs versionados. Cotizar pasa de 2 días a 20 minutos.',
    icon: 'factory',
  },
  {
    rol: 'Gerente comercial',
    dolor:
      'No ve el pipeline. Los Excels van y vienen, los WhatsApp se pierden, y la dirección le pregunta cifras que no tiene.',
    salida:
      'Dashboard en vivo de oportunidades por estado, monto y comercial. Reportes que no toca armar a mano.',
    icon: 'chart',
  },
  {
    rol: 'Inmobiliaria pequeña',
    dolor:
      'Paga comisiones altas a portales. Su sitio parece de 2010. Los leads llegan por WhatsApp y se pierden en la conversación.',
    salida:
      'Sitio propio con buscador, mapa, CMS y CRM lite. Auto-gestión sin depender de un dev.',
    icon: 'building',
  },
  {
    rol: 'Marca retail',
    dolor:
      'Excel desincronizado de Shopify. Preguntas repetidas en WhatsApp. SaaS de retail cuesta US$200/mes.',
    salida:
      'Sistema propio con stock + ventas + agentes WhatsApp + Shopify. Sin pago mensual a SaaS de caja.',
    icon: 'bag',
  },
  {
    rol: 'Equipo ya cargado',
    dolor:
      'Sabe lo que necesita pero su equipo de TI está saturado o no existe. La consultora tradicional cotiza 6 meses.',
    salida:
      'Sprints de 4–8 semanas con demo cada viernes. IA acelera, criterio humano decide.',
    icon: 'speed',
  },
  {
    rol: 'Operación que crece',
    dolor:
      'Los procesos se siguen sosteniendo con la cabeza de pocas personas. Si alguien clave se va, se rompe.',
    salida:
      'Procesos volcados en sistema, con trazabilidad. Continuidad asegurada.',
    icon: 'shield',
  },
]

export function ParaQuien() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <div className="section-eyebrow mb-3">Para quién</div>
          <h2 className="h2 text-balance">
            Si te suena alguno de estos,{' '}
            <span className="text-gradient-forge">hablemos</span>.
          </h2>
          <p className="mt-4 text-ink-200 text-pretty">
            No vendemos al que ya tiene todo resuelto. Vendemos al que está
            sosteniendo su negocio con Excel y WhatsApp y sabe que ya no
            escala.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {perfiles.map((p, i) => (
            <motion.article
              key={p.rol}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="card card-hover relative overflow-hidden p-6"
            >
              <PerfilIcon name={p.icon} />
              <h3 className="mt-5 text-base font-bold text-white">{p.rol}</h3>
              <div className="mt-4 border-l-2 border-ink-700 pl-3">
                <div className="font-mono text-[9px] uppercase tracking-widest text-ink-400">
                  Hoy
                </div>
                <p className="mt-1 text-sm text-ink-300">{p.dolor}</p>
              </div>
              <div className="mt-3 border-l-2 border-ember-500 pl-3">
                <div className="font-mono text-[9px] uppercase tracking-widest text-ember-400">
                  Después
                </div>
                <p className="mt-1 text-sm text-ink-100">{p.salida}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PerfilIcon({ name }: { name: string }) {
  const wrap =
    'grid h-10 w-10 place-items-center rounded-xl bg-ember-500/10 text-ember-400'
  const base = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
  }
  switch (name) {
    case 'factory':
      return (
        <div className={wrap}>
          <svg width="20" height="20" viewBox="0 0 24 24" {...base}>
            <path d="M3 21V11l5 3V11l5 3V7l8 4v10z" />
            <path d="M7 17h2M11 17h2M15 17h2" />
          </svg>
        </div>
      )
    case 'chart':
      return (
        <div className={wrap}>
          <svg width="20" height="20" viewBox="0 0 24 24" {...base}>
            <path d="M3 3v18h18" />
            <path d="M7 15l3-3 3 3 5-7" />
          </svg>
        </div>
      )
    case 'building':
      return (
        <div className={wrap}>
          <svg width="20" height="20" viewBox="0 0 24 24" {...base}>
            <rect x="4" y="3" width="16" height="18" rx="1" />
            <path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M11 21v-4h2v4" />
          </svg>
        </div>
      )
    case 'bag':
      return (
        <div className={wrap}>
          <svg width="20" height="20" viewBox="0 0 24 24" {...base}>
            <path d="M5 8h14l-1.5 12.3a1 1 0 01-1 .7H7.5a1 1 0 01-1-.7L5 8z" />
            <path d="M9 8V5a3 3 0 016 0v3" />
          </svg>
        </div>
      )
    case 'speed':
      return (
        <div className={wrap}>
          <svg width="20" height="20" viewBox="0 0 24 24" {...base}>
            <path d="M12 22a10 10 0 110-20 10 10 0 010 20z" />
            <path d="M12 12l5-3" strokeLinecap="round" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
          </svg>
        </div>
      )
    case 'shield':
      return (
        <div className={wrap}>
          <svg width="20" height="20" viewBox="0 0 24 24" {...base}>
            <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </div>
      )
    default:
      return <div className={wrap} />
  }
}
