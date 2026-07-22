import Link from 'next/link'

const HACEMOS = [
  { icon: 'M9 7h6m-6 4h6m-6 4h4M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3Z', t: 'Cotizadores que venden por ti', d: 'Arman la cotización sola, sin errores y en tu propio formato.' },
  { icon: 'M3 13h8V3H3v10Zm10 8h8V11h-8v10ZM3 21h8v-6H3v6Zm10-18v6h8V3h-8Z', t: 'Sistemas de gestión a tu medida', d: 'Clientes, cartera, inventario o producción — como funciona tu negocio.' },
  { icon: 'M4 4h16v12H7l-3 3V4Z', t: 'Asistentes por WhatsApp', d: 'Atienden, responden y registran solos, con IA entrenada con tu información.' },
  { icon: 'M3 9l9-6 9 6v11a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1Z', t: 'Sitios y tiendas en línea', d: 'Tu negocio en internet, conectado a lo que ya tienes.' },
]

const PORQUE = [
  { icon: 'M5 3v4M3 5h4M13 3l2.5 6.5L22 12l-6.5 2.5L13 21l-2.5-6.5L4 12l6.5-2.5Z', t: 'A tu medida, no una plantilla', d: 'Modelamos cómo trabajas tú. El sistema se adapta a tu negocio, no al revés.' },
  { icon: 'M12 3a4 4 0 014 4c0 2-1 3-2 4M12 3a4 4 0 00-4 4c0 2 1 3 2 4M9 16h6M10 20h4', t: 'IA para construir, criterio para decidir', d: 'La IA nos hace rápidos; la experiencia decide qué vale la pena construir.' },
  { icon: 'M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4Z', t: 'Tu información, en tu poder', d: 'El sistema y los datos quedan a tu nombre. Sin quedar atado a nadie.' },
]

const PASOS = [
  'Entendemos cómo funciona tu negocio hoy',
  'Definimos juntos qué construir, sin compromiso',
  'Lo construimos con IA, mostrándote avances',
  'Te lo entregamos andando y te acompañamos',
]

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-[#FBF7F2] text-slate-900">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-ember-400/25 blur-3xl animate-spark-float" />
        <div className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-spark-400/20 blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-40 left-1/3 h-72 w-72 rounded-full bg-ember-300/20 blur-3xl animate-spark-float" />
      </div>

      <section className="relative z-10 px-6 pb-12 pt-32 text-center sm:pt-44">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-200 bg-white/70 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ember-700 backdrop-blur">
            Software a la medida · con IA
          </span>
          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
            Convertimos tu proceso real en un <span className="text-gradient-forge">sistema a tu medida</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600">
            Cotizadores, gestión, asistentes por WhatsApp, tiendas… Entendemos cómo trabaja tu empresa y lo volvemos un
            sistema que te ahorra tiempo. Hecho con IA, pensado para pymes que ya no caben en el Excel.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/demos" className="inline-flex items-center gap-2 rounded-full bg-ember-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-ember-500/25 transition-transform hover:scale-[1.03]">
              Ver los demos en vivo
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href="/agendar" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-7 py-3.5 text-base font-semibold text-slate-700 backdrop-blur transition-colors hover:border-slate-400">
              Agendar reunión
            </Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HACEMOS.map((h) => (
            <div key={h.t} className="group rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-ember-300 hover:shadow-xl hover:shadow-ember-500/10">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember-100 text-ember-600 transition-colors group-hover:bg-ember-500 group-hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d={h.icon} /></svg>
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{h.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{h.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-5xl px-6 py-12">
        <div className="overflow-hidden rounded-3xl border border-ember-200 bg-white/70 p-8 backdrop-blur sm:p-12">
          <div className="grid items-center gap-8 sm:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ember-600">Catálogo interactivo</p>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">No te lo contamos: te lo mostramos</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Recorre sistemas reales que ya construimos —un cotizador, un asistente de WhatsApp, gestión inmobiliaria
                y más— como si los tuvieras en el celular. Y lo tuyo, a tu medida.
              </p>
              <Link href="/demos" className="mt-6 inline-flex items-center gap-2 rounded-full bg-ember-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-ember-500/25 transition-transform hover:scale-[1.03]">
                Abrir los demos
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </div>
            <div className="hidden justify-center sm:flex">
              <div className="rounded-[2rem] border border-slate-300 bg-slate-900 p-2 shadow-2xl">
                <div className="flex h-44 w-32 flex-col overflow-hidden rounded-[1.6rem] bg-white">
                  <div className="bg-slate-900 px-3 py-1 text-[8px] text-white">9:41</div>
                  <div className="bg-orange-500 px-2 py-1.5 text-[9px] font-semibold text-white">Cotizador</div>
                  <div className="flex-1 space-y-1.5 p-2">
                    <div className="h-1.5 w-3/4 rounded bg-slate-200" />
                    <div className="h-1.5 w-1/2 rounded bg-slate-200" />
                    <div className="mt-2 text-[12px] font-bold text-slate-800">$2.074.000</div>
                    <div className="rounded bg-orange-500 py-1 text-center text-[8px] font-semibold text-white">Generar</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Por qué nos eligen</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {PORQUE.map((p) => (
            <div key={p.t} className="rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember-100 text-ember-600">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d={p.icon} /></svg>
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{p.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-4xl px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Cómo trabajamos</h2>
          <p className="mt-4 text-lg text-slate-600">Simple, claro y sin sorpresas.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {PASOS.map((paso, i) => (
            <div key={i} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ember-500 text-sm font-bold text-white">{i + 1}</span>
              <span className="pt-1 text-[15px] leading-snug text-slate-700">{paso}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-6 pb-28 pt-8">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-gradient-to-br from-ember-500 to-spark-500 p-10 text-center shadow-2xl shadow-ember-500/30 sm:p-14">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">¿Tienes un proceso que te quita tiempo?</h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-white/90">
            Cuéntanos cómo trabajas hoy y te mostramos cómo se vería hecho sistema. El alcance lo definimos juntos, sin
            compromiso.
          </p>
          <Link href="/agendar" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-ember-700 shadow-lg transition-transform hover:scale-[1.03]">
            Hablemos de tu caso
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>
      </section>
    </main>
  )
}
