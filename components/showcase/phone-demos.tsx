'use client'

import { useState } from 'react'

// Demos secundarios del showcase, navegables por pestañas. Datos ilustrativos, sin valores ni nombres reales.

function BottomNav({ tabs, active, onChange }: { tabs: { id: string; label: string; icon: string }[]; active: string; onChange: (id: string) => void }) {
  return (
    <div className="flex border-t border-slate-200 bg-white">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`flex flex-1 flex-col items-center gap-1 py-2 text-[9px] font-medium transition-colors ${active === t.id ? 'text-slate-900' : 'text-slate-400'}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            <path d={t.icon} />
          </svg>
          {t.label}
        </button>
      ))}
    </div>
  )
}

function Row({ label, value, tone = 'slate' }: { label: string; value: string; tone?: 'slate' | 'emerald' | 'red' | 'amber' }) {
  const colors = { slate: 'text-slate-600', emerald: 'text-emerald-600', red: 'text-red-500', amber: 'text-amber-600' }
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-2 text-[11px]">
      <span className="text-slate-500">{label}</span>
      <span className={`font-semibold ${colors[tone]}`}>{value}</span>
    </div>
  )
}

export function ZarDemo() {
  const [tab, setTab] = useState('cartera')
  return (
    <div className="flex h-full flex-col bg-slate-50 text-slate-800">
      <div className="bg-sky-800 px-3 py-2 text-white">
        <div className="text-[13px] font-semibold">Gestión inmobiliaria</div>
        <div className="text-[9px] text-sky-200">Cartera, cruces y aseguradoras</div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {tab === 'cartera' ? (
          <div className="space-y-3">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="mb-1 text-[10px] font-medium text-slate-500">Estado de la cartera</div>
              <Row label="Arriendos al día" value="142" tone="emerald" />
              <Row label="En mora" value="7" tone="red" />
              <Row label="Seguros por vencer" value="3" tone="amber" />
              <Row label="Propiedades disponibles" value="9" />
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-[11px] text-slate-600">
              El sistema cruza pagos, contratos y seguros automáticamente y te avisa qué necesita atención.
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {[
              { t: 'Apartamento · El Poblado', s: 'Arrendado · al día', tone: 'text-emerald-600' },
              { t: 'Local comercial · Laureles', s: 'Disponible', tone: 'text-slate-400' },
              { t: 'Casa · Envigado', s: 'En mora · 2 meses', tone: 'text-red-500' },
              { t: 'Oficina · Centro', s: 'Arrendado · seguro por vencer', tone: 'text-amber-600' },
            ].map((p) => (
              <div key={p.t} className="rounded-md border border-slate-200 bg-white px-2.5 py-2">
                <div className="text-[11px] font-medium text-slate-700">{p.t}</div>
                <div className={`text-[10px] ${p.tone}`}>{p.s}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNav active={tab} onChange={setTab} tabs={[
        { id: 'cartera', label: 'Cartera', icon: 'M3 6h18M3 12h18M3 18h12' },
        { id: 'props', label: 'Propiedades', icon: 'M3 21h18M5 21V7l7-4 7 4v14' },
      ]} />
    </div>
  )
}

const QA = [
  { q: '¿Cómo voy de gastos este mes?', a: 'Vas bien: llevas un poco más de la mitad del presupuesto, sobre todo en mercado y transporte.' },
  { q: 'Recuérdame pagar el arriendo', a: 'Listo. Te aviso el día 5 a las 9 a.m.' },
  { q: '¿En qué se me va la plata?', a: 'Tus mayores gastos son mercado, transporte y servicios. Te paso el detalle si quieres.' },
]

export function BotDemo() {
  const [msgs, setMsgs] = useState<{ from: 'me' | 'bot'; text: string }[]>([
    { from: 'me', text: QA[0].q },
    { from: 'bot', text: QA[0].a },
  ])
  const [used, setUsed] = useState<number[]>([0])
  const [typing, setTyping] = useState(false)

  const ask = (i: number) => {
    setMsgs((m) => [...m, { from: 'me', text: QA[i].q }])
    setUsed((u) => [...u, i])
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setMsgs((m) => [...m, { from: 'bot', text: QA[i].a }])
    }, 900)
  }
  const left = QA.map((_, i) => i).filter((i) => !used.includes(i))

  return (
    <div className="flex h-full flex-col" style={{ background: '#ECE5DD' }}>
      <div className="flex items-center gap-2 px-3 py-2 text-white" style={{ background: '#075E54' }}>
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-[11px]">F</div>
        <div>
          <div className="text-[12px] font-semibold leading-tight">Asistente Forja</div>
          <div className="text-[9px] text-emerald-100">en línea</div>
        </div>
      </div>
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[82%] rounded-lg px-2.5 py-1.5 text-[11px] leading-snug ${m.from === 'me' ? 'text-slate-800' : 'bg-white text-slate-700'}`}
              style={m.from === 'me' ? { background: '#DCF8C6' } : undefined}
            >
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="flex gap-1 rounded-lg bg-white px-3 py-2.5">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '0ms' }} />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '150ms' }} />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>
      <div className="space-y-1.5 p-2">
        {left.length > 0 ? (
          left.map((i) => (
            <button key={i} onClick={() => ask(i)} className="w-full rounded-full border border-slate-300 bg-white px-3 py-1.5 text-left text-[10px] text-slate-600">
              {QA[i].q}
            </button>
          ))
        ) : (
          <div className="text-center text-[9px] text-slate-500">Le preguntas lo que sea — y responde al instante.</div>
        )}
      </div>
    </div>
  )
}

export function NeuAutosDemo() {
  const [tab, setTab] = useState('inventario')
  const portales = ['MercadoLibre', 'Marketplace', 'TuCarro', 'OLX']
  return (
    <div className="flex h-full flex-col bg-slate-50 text-slate-800">
      <div className="bg-indigo-700 px-3 py-2 text-white">
        <div className="text-[13px] font-semibold">Compraventa e inventario</div>
        <div className="text-[9px] text-indigo-200">Publica una vez, en todos lados</div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {tab === 'inventario' ? (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="text-[9px] uppercase text-slate-400">En inventario</div>
                <div className="text-lg font-semibold">18</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="text-[9px] uppercase text-slate-400">Publicados</div>
                <div className="text-lg font-semibold">12</div>
              </div>
            </div>
            {[
              { t: 'Mazda 3 · 2021', s: 'Publicado en 3 portales', tone: 'text-emerald-600' },
              { t: 'Renault Duster · 2019', s: 'En inventario', tone: 'text-slate-400' },
              { t: 'Chevrolet Onix · 2022', s: 'Reservado', tone: 'text-amber-600' },
            ].map((c) => (
              <div key={c.t} className="rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="text-[11px] font-medium text-slate-700">{c.t}</div>
                <div className={`text-[10px] ${c.tone}`}>{c.s}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="rounded-lg border border-slate-200 bg-white p-2.5">
              <div className="text-[11px] font-medium text-slate-700">Mazda 3 · 2021</div>
              <div className="text-[10px] text-slate-400">Se publica en:</div>
            </div>
            {portales.map((p, i) => (
              <div key={p} className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-2.5 py-2 text-[11px]">
                <span className="text-slate-700">{p}</span>
                <span className={i < 3 ? 'text-emerald-600' : 'text-slate-300'}>{i < 3 ? 'activo' : 'añadir'}</span>
              </div>
            ))}
            <button className="w-full rounded-md bg-indigo-600 py-2 text-[11px] font-semibold text-white">Publicar en todos</button>
          </div>
        )}
      </div>
      <BottomNav active={tab} onChange={setTab} tabs={[
        { id: 'inventario', label: 'Inventario', icon: 'M3 7l9-4 9 4-9 4-9-4Zm0 5l9 4 9-4M3 17l9 4 9-4' },
        { id: 'publicar', label: 'Publicar', icon: 'M12 19V5M5 12l7-7 7 7' },
      ]} />
    </div>
  )
}

export function OrvannDemo() {
  const [tab, setTab] = useState('ventas')
  return (
    <div className="flex h-full flex-col bg-slate-50 text-slate-800">
      <div className="px-3 py-2 text-white" style={{ background: '#9d174d' }}>
        <div className="text-[13px] font-semibold">Retail y tienda propia</div>
        <div className="text-[9px] text-pink-200">Ventas y stock en tiempo real</div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {tab === 'ventas' ? (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="text-[9px] uppercase text-slate-400">Pedidos hoy</div>
                <div className="text-lg font-semibold">24</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                <div className="text-[9px] uppercase text-slate-400">Por despachar</div>
                <div className="text-lg font-semibold">11</div>
              </div>
            </div>
            <div className="text-[10px] font-medium text-slate-500">Más vendidos</div>
            {[
              { t: 'Camiseta oversize negra', s: '23 vendidas esta semana' },
              { t: 'Hoodie beige', s: '17 vendidas esta semana' },
            ].map((p) => (
              <div key={p.t} className="rounded-md border border-slate-200 bg-white px-2.5 py-2">
                <div className="text-[11px] font-medium text-slate-700">{p.t}</div>
                <div className="text-[10px] text-slate-400">{p.s}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {[
              { t: 'Camiseta oversize negra', s: 'En stock', tone: 'text-emerald-600' },
              { t: 'Hoodie beige', s: 'En stock', tone: 'text-emerald-600' },
              { t: 'Gorra con logo', s: 'Stock bajo · reponer', tone: 'text-amber-600' },
              { t: 'Jean recto', s: 'Agotado', tone: 'text-red-500' },
            ].map((p) => (
              <div key={p.t} className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-2.5 py-2">
                <div className="text-[11px] font-medium text-slate-700">{p.t}</div>
                <span className={`text-[10px] ${p.tone}`}>{p.s}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNav active={tab} onChange={setTab} tabs={[
        { id: 'ventas', label: 'Ventas', icon: 'M4 19V5m0 14h16M8 15l3-4 3 2 4-6' },
        { id: 'stock', label: 'Stock', icon: 'M3 7l9-4 9 4v10l-9 4-9-4Z' },
      ]} />
    </div>
  )
}
