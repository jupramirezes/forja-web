'use client'

import { useEffect, useState } from 'react'

// Demo de "fabricación a medida" (cotizador + producción).
// Marca genérica de ejemplo (no se nombra ningún cliente real). Datos ilustrativos.

type Tab = 'dashboard' | 'pipeline' | 'cotizador' | 'produccion'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Tablero', icon: 'M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z' },
  { id: 'pipeline', label: 'Pipeline', icon: 'M4 5h16M4 12h16M4 19h10' },
  { id: 'cotizador', label: 'Cotizador', icon: 'M9 7h6m-6 4h6m-6 4h4M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3Z' },
  { id: 'produccion', label: 'Planta', icon: 'M3 21h18M5 21V10l5-3v3l5-3v3l4-2v13' },
]

export function DurataDemo() {
  const [tab, setTab] = useState<Tab>('cotizador')

  return (
    <div className="flex h-full flex-col bg-slate-100 text-slate-800">
      <div className="flex items-center gap-2 bg-slate-900 px-3 py-2 text-white">
        <div className="flex h-6 w-6 items-center justify-center rounded bg-orange-500 text-[11px] font-bold">A</div>
        <span className="text-[13px] font-semibold tracking-tight">Aceros del Valle</span>
        <span className="ml-auto text-[10px] text-slate-400">demo</span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === 'dashboard' && <Dashboard />}
        {tab === 'pipeline' && <Pipeline />}
        {tab === 'cotizador' && <Cotizador />}
        {tab === 'produccion' && <Produccion />}
      </div>

      <div className="flex border-t border-slate-200 bg-white">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex flex-1 flex-col items-center gap-1 py-2 text-[9px] font-medium transition-colors ${
              tab === t.id ? 'text-orange-600' : 'text-slate-400'
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d={t.icon} />
            </svg>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-2.5">
      <div className="text-[9px] uppercase tracking-wide text-slate-400">{label}</div>
      <div className="mt-0.5 text-lg font-semibold text-slate-800">{value}</div>
    </div>
  )
}

function Dashboard() {
  const bars = [40, 65, 52, 80, 72, 95]
  const meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun']
  return (
    <div className="space-y-3 p-3">
      <div className="text-[13px] font-semibold text-slate-700">Tablero comercial</div>
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Cotizaciones del mes" value="47" />
        <Stat label="Adjudicadas" value="12" />
        <Stat label="En proceso" value="8" />
        <Stat label="Productos" value="50+" />
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <div className="mb-2 text-[10px] font-medium text-slate-500">Cotizaciones por mes</div>
        <div className="flex h-24 items-end gap-2">
          {bars.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div className="w-full rounded-t bg-orange-400" style={{ height: `${h}%` }} />
              <span className="text-[8px] text-slate-400">{meses[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center text-[9px] text-slate-400">Datos de ejemplo.</div>
    </div>
  )
}

const PIPE = [
  { etapa: 'Nuevo lead', color: 'bg-slate-400', items: [{ n: 'Hotel Brisa Marina', d: 'Campanas de cocina' }, { n: 'Panadería La Espiga', d: 'Mesón de trabajo' }] },
  { etapa: 'En cotización', color: 'bg-blue-400', items: [{ n: 'Restaurante El Fogón', d: 'Cocina completa' }, { n: 'Hospital San Rafael', d: 'Lavaollas' }] },
  { etapa: 'Enviada', color: 'bg-violet-400', items: [{ n: 'Clínica Vida Sana', d: 'Mesones y lavamanos' }] },
  { etapa: 'Adjudicada', color: 'bg-emerald-500', items: [{ n: 'Alimentos del Valle', d: 'Línea de mesas' }] },
]

function Pipeline() {
  return (
    <div className="space-y-2.5 p-3">
      <div className="text-[13px] font-semibold text-slate-700">Pipeline</div>
      {PIPE.map((col) => (
        <div key={col.etapa}>
          <div className="mb-1 flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${col.color}`} />
            <span className="text-[10px] font-medium text-slate-500">{col.etapa}</span>
            <span className="text-[9px] text-slate-400">· {col.items.length}</span>
          </div>
          <div className="space-y-1.5">
            {col.items.map((it) => (
              <div key={it.n} className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5">
                <div className="text-[11px] font-medium text-slate-700">{it.n}</div>
                <div className="text-[10px] text-slate-400">{it.d}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function Cotizador() {
  const [largo, setLargo] = useState(2.0)
  const [ancho, setAncho] = useState(0.7)
  const [calibre, setCalibre] = useState('18')
  const [poliza, setPoliza] = useState(false)
  const [pdf, setPdf] = useState(false)

  const area = largo * ancho
  const calFactor = calibre === '14' ? 1.28 : calibre === '16' ? 1.12 : 1
  const precio = Math.round((area * 1_180_000 + largo * 240_000) * calFactor * (poliza ? 1.02 : 1) / 1000) * 1000
  const cop = (n: number) => '$' + n.toLocaleString('es-CO')
  const [pulse, setPulse] = useState(false)
  useEffect(() => {
    setPulse(true)
    const t = setTimeout(() => setPulse(false), 250)
    return () => clearTimeout(t)
  }, [precio])

  return (
    <div className="relative space-y-3 p-3">
      <div className="text-[13px] font-semibold text-slate-700">Cotizador · mesa en acero</div>

      <div className="space-y-2.5 rounded-lg border border-slate-200 bg-white p-3">
        <Slider label="Largo" value={largo} min={0.6} max={4} step={0.1} unit="m" onChange={setLargo} />
        <Slider label="Ancho" value={ancho} min={0.4} max={1.2} step={0.1} unit="m" onChange={setAncho} />
        <div>
          <div className="mb-1 text-[10px] text-slate-500">Grosor del acero</div>
          <div className="flex gap-1.5">
            {['18', '16', '14'].map((c) => (
              <button
                key={c}
                onClick={() => setCalibre(c)}
                className={`flex-1 rounded-md border py-1 text-[11px] font-medium transition-colors ${
                  calibre === c ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-200 text-slate-500'
                }`}
              >
                {c === '18' ? 'Estándar' : c === '16' ? 'Reforzado' : 'Industrial'}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-2 text-[11px] text-slate-600">
          <input type="checkbox" checked={poliza} onChange={(e) => setPoliza(e.target.checked)} className="accent-orange-500" />
          Incluir garantía extendida
        </label>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <div className="text-[9px] uppercase tracking-wide text-slate-400">Estimado automático · ejemplo</div>
        <div className={`text-2xl font-semibold tabular-nums transition-colors duration-150 ${pulse ? 'text-orange-500' : 'text-slate-800'}`}>{cop(precio)}</div>
        <div className="mt-2 flex gap-2">
          <button onClick={() => setPdf(true)} className="flex-1 rounded-md bg-orange-500 py-2 text-[11px] font-semibold text-white">
            Generar cotización
          </button>
          <button className="flex-1 rounded-md border border-slate-200 py-2 text-[11px] font-medium text-slate-500">
            Exportar
          </button>
        </div>
      </div>

      <div className="text-center text-[9px] text-slate-400">Se calcula solo mientras configuras — sin armar un Excel.</div>

      {pdf && <PdfPreview precio={cop(precio)} largo={largo} ancho={ancho} onClose={() => setPdf(false)} />}
    </div>
  )
}

function Slider({ label, value, min, max, step, unit, onChange }: { label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="mb-0.5 flex justify-between text-[10px]">
        <span className="text-slate-500">{label}</span>
        <span className="font-medium text-slate-700">{value.toFixed(1)} {unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} className="w-full accent-orange-500" />
    </div>
  )
}

function PdfPreview({ precio, largo, ancho, onClose }: { precio: string; largo: number; ancho: number; onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-900/50 p-3" onClick={onClose}>
      <div className="w-full overflow-hidden rounded-lg bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-900 px-3 py-2 text-white">
          <div className="flex h-5 w-5 items-center justify-center rounded bg-orange-500 text-[10px] font-bold">A</div>
          <span className="text-[11px] font-semibold">Cotización · Aceros del Valle</span>
          <button onClick={onClose} className="ml-auto text-slate-400" aria-label="Cerrar">✕</button>
        </div>
        <div className="space-y-2 p-3 text-[10px] text-slate-600">
          <div className="text-[9px] italic text-slate-400">Documento generado automáticamente · ejemplo.</div>
          <div className="font-medium text-slate-700">Mesa en acero inoxidable</div>
          <p className="leading-snug">
            Mesa en acero inoxidable de {largo.toFixed(1)} m de largo x {ancho.toFixed(1)} m de ancho, con acabado de
            alta calidad y lista para instalar.
          </p>
          <div className="flex justify-between border-t border-slate-200 pt-2">
            <span>Total estimado</span>
            <span className="text-sm font-semibold text-slate-800">{precio}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const FRENTES = [
  { f: 'Diseño', color: 'bg-blue-400', items: ['Mesones Clínica Vida Sana', 'Campana Hotel Brisa'] },
  { f: 'Compras', color: 'bg-amber-400', items: ['Lámina para Alimentos del Valle'] },
  { f: 'Planta', color: 'bg-orange-400', items: ['Línea de mesas — Alimentos del Valle', 'Lavaollas Hospital'] },
  { f: 'Entrega', color: 'bg-emerald-500', items: ['Autoservicio Casino del Norte'] },
]

function Produccion() {
  return (
    <div className="space-y-2.5 p-3">
      <div className="text-[13px] font-semibold text-slate-700">Producción de planta</div>
      <div className="text-[9px] text-slate-400">Cada pedido se sigue por etapas, del diseño a la entrega.</div>
      {FRENTES.map((fr) => (
        <div key={fr.f}>
          <div className="mb-1 flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${fr.color}`} />
            <span className="text-[10px] font-medium text-slate-500">{fr.f}</span>
          </div>
          <div className="space-y-1.5">
            {fr.items.map((it) => (
              <div key={it} className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] text-slate-700">
                {it}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
