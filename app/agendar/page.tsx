import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Agendar reunión de descubrimiento',
  description:
    '45 minutos para entender tu proceso y ver si lo que hacemos te sirve. Sin venta.',
}

export default function AgendarPage() {
  return (
    <section className="relative overflow-hidden pb-24 pt-36">
      <div className="absolute inset-0 -z-10 grid-bg mask-fade-b opacity-40" />
      <div className="absolute left-1/2 top-20 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-ember-500/15 blur-3xl" />

      <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="section-eyebrow mb-3">Agendar</div>
          <h1 className="h1 text-balance">
            Reunión de{' '}
            <span className="text-gradient-forge">descubrimiento</span>.
          </h1>
          <p className="mt-5 text-lg text-ink-200 text-pretty">
            45 minutos. Sin propuesta, sin venta. Solo entender tu proceso
            y ver si lo que hacemos te sirve.
          </p>

          <div className="mt-10 space-y-5">
            <Bullet
              title="Vienes con un dolor concreto"
              body="Tarea que come tiempo, error recurrente, dependencia de una persona, etc."
            />
            <Bullet
              title="Hacemos preguntas y dibujamos juntos"
              body="No abrimos demos genéricas hasta entender bien qué pasa."
            />
            <Bullet
              title="Te decimos si encajamos"
              body="Si vemos cómo ayudarte, te mandamos propuesta. Si no, te diremos qué creemos que sí te sirve."
            />
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a
              href="https://cal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-lg"
            >
              Reservar en calendario
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="https://wa.me/573105047543?text=Hola%20Forja%2C%20quiero%20agendar%20una%20reuni%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost btn-lg"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Prefiero WhatsApp
            </a>
          </div>

          <p className="mt-6 text-xs text-ink-400">
            Tip: el embed de Cal.com / Calendly va aquí cuando lo tengas
            configurado. Por ahora el botón lleva al sitio externo.
          </p>
        </div>

        <aside className="space-y-4">
          <div className="card p-6">
            <div className="font-mono text-[10px] uppercase tracking-widest text-ember-400">
              Preparación recomendada
            </div>
            <p className="mt-3 text-sm text-ink-200">
              No necesitas presentación ni documentos. Lleva claro:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-200">
              <Li>Qué hace tu empresa y desde cuándo.</Li>
              <Li>Cuál es la tarea que más tiempo te quita.</Li>
              <Li>Qué herramientas usan hoy (Excel, WhatsApp, SaaS).</Li>
              <Li>Quién decide la inversión en herramientas.</Li>
            </ul>
          </div>

          <div className="card p-6">
            <div className="font-mono text-[10px] uppercase tracking-widest text-ember-400">
              Qué NO es esta reunión
            </div>
            <ul className="mt-3 space-y-2 text-sm text-ink-300">
              <Li>Un pitch comercial cerrado.</Li>
              <Li>Una demo genérica de software.</Li>
              <Li>Una cotización al vuelo.</Li>
              <Li>Un compromiso de compra.</Li>
            </ul>
          </div>

          <div className="card p-6">
            <div className="font-mono text-[10px] uppercase tracking-widest text-ember-400">
              ¿Y después?
            </div>
            <p className="mt-3 text-sm text-ink-200 text-pretty">
              Si tiene sentido, en 3–5 días hábiles recibes propuesta formal
              con alcance, tiempo, precio y forma de pago. Si no encajamos,
              te lo decimos en la misma reunión.
            </p>
            <Link
              href="/como-trabajamos"
              className="mt-4 inline-flex text-sm font-semibold text-ember-400 hover:text-ember-300"
            >
              Ver el proceso completo →
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}

function Bullet({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1 grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-ember-500/15 text-ember-400">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </div>
      <div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm text-ink-300">{body}</p>
      </div>
    </div>
  )
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-ember-500" />
      <span>{children}</span>
    </li>
  )
}
