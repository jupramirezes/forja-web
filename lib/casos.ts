export type Caso = {
  slug: string
  sector: string
  zona: string
  status: 'Producción' | 'En entrega' | 'Activo'
  headline: string
  shortHeadline: string
  metricKey: string
  metricLabel: string
  context: string
  pains: string[]
  solution: string[]
  modules?: { name: string; state: 'live' | 'soon' }[]
  stack: string[]
  results: { value: string; label: string; verified?: boolean }[]
  quote?: { text: string; author: string }
  tags: string[]
}

export const casos: Caso[] = [
  {
    slug: 'fabricante-metalmecanico',
    sector: 'Manufactura',
    zona: 'Antioquia',
    status: 'Producción',
    headline:
      'CRM + sistema de cotización para un fabricante con 30 líneas configurables.',
    shortHeadline: 'Cotización 2 días → 20 minutos',
    metricKey: '86×',
    metricLabel: 'Más rápido cotizando',
    context:
      'Fabricante con 30+ líneas de producto, cada una con 10 a 20 variables (medidas, acabados, materiales, accesorios). El equipo comercial cotizaba en Excels heredados y validaba precios por WhatsApp. La gerencia no tenía visibilidad consolidada del pipeline.',
    pains: [
      'Cotización entre 1 y 2 días por proyecto.',
      'Múltiples versiones del mismo Excel circulando — nadie sabía cuál era la oficial.',
      'Errores de APU detectados ya en planta o montaje: costos no recuperables.',
      'Imposibilidad de responder rápido «¿cuánto vale esto con estas variables?».',
      'Conocimiento crítico en la cabeza de pocas personas.',
      'Sin trazabilidad de cambios de precio ni de versiones de cotización.',
    ],
    solution: [
      'Catálogo configurable con variables y reglas de cada producto.',
      'Motor de cotización con APUs por componente y márgenes parametrizables.',
      'APUs versionados: cada cambio de precio queda con autor y fecha.',
      'Generación automática de PDF firmable, con plantilla corporativa.',
      'CRM unificado: empresa → contacto → oportunidad → cotización → archivos.',
      'Dashboards de gerencia con cotizaciones por estado, monto y comercial.',
      'Roles y permisos por equipo (comercial, planta, dirección).',
    ],
    modules: [
      { name: 'CRM operacional', state: 'live' },
      { name: 'Motor CPQ + APUs', state: 'live' },
      { name: 'PDF firmable', state: 'live' },
      { name: 'Dashboards gerenciales', state: 'live' },
      { name: 'Módulo de producción', state: 'soon' },
      { name: 'App móvil para comerciales', state: 'soon' },
      { name: 'Sugerencia de precio con IA', state: 'soon' },
    ],
    stack: ['Next.js', 'React', 'Supabase', 'Vercel', 'Sentry', 'GitHub', 'IA'],
    results: [
      { value: '20 min', label: 'Cotización (antes: 2 días)', verified: true },
      { value: '−90%', label: 'Errores de APU detectados en planta', verified: true },
      { value: '1', label: 'Fuente oficial (antes: hasta 6 versiones)', verified: true },
      { value: '100%', label: 'Cambios con autor y fecha' },
      { value: '+35%', label: 'Capacidad comercial proyectada' },
      { value: '−75%', label: 'Tiempo de respuesta a cliente' },
    ],
    quote: {
      text: 'Antes éramos buenos fabricantes; ahora también somos rápidos cotizando.',
      author: 'Gerencia comercial',
    },
    tags: ['CRM', 'CPQ', 'APU', 'Manufactura', 'Configurables'],
  },
  {
    slug: 'inmobiliaria-boutique',
    sector: 'Bienes Raíces',
    zona: 'Medellín',
    status: 'En entrega',
    headline:
      'Sitio inmobiliario propio + captura de leads, en lugar de pagarle a portales.',
    shortHeadline: 'Inmobiliaria propia, lista en 3 semanas',
    metricKey: '1/10',
    metricLabel: 'Del costo de una agencia',
    context:
      'Inmobiliaria boutique especializada en arriendo y venta en zonas seleccionadas. Pagaba comisiones altas a portales externos y operaba con un sitio plantilla genérico, indistinguible de la competencia. Los leads llegaban por WhatsApp y se perdían en la conversación.',
    pains: [
      'Comisiones altas a portales por visibilidad.',
      'Sitio plantilla, sin identidad de marca.',
      'Leads dispersos entre WhatsApp, llamadas y formularios sueltos.',
      'Sin buscador propio: el visitante se iba a otro sitio.',
      'Tiempo alto para publicar una propiedad nueva.',
      'Sin medición de qué fuente trae mejor lead.',
    ],
    solution: [
      'Sitio propio con identidad de marca y diseño moderno.',
      'Buscador con filtros (tipo, zona, precio, habitaciones).',
      'Mapa interactivo de propiedades.',
      'Ficha individual con galería, datos clave y CTA a WhatsApp.',
      'Blog y páginas de zona para SEO local.',
      'CMS interno para publicar propiedades en minutos.',
      'Captura de leads centralizada con etiquetado de origen.',
    ],
    modules: [
      { name: 'Sitio público', state: 'live' },
      { name: 'Buscador con filtros', state: 'live' },
      { name: 'Mapa interactivo', state: 'live' },
      { name: 'CMS de propiedades', state: 'live' },
      { name: 'CRM lite de leads', state: 'soon' },
      { name: 'Integración WhatsApp Business', state: 'soon' },
      { name: 'Panel para propietarios', state: 'soon' },
    ],
    stack: ['Next.js', 'CMS', 'Mapa interactivo', 'SEO técnico'],
    results: [
      { value: '3 sem', label: 'De primera reunión a producción', verified: true },
      { value: '1/10', label: 'Costo vs agencia tradicional', verified: true },
      { value: '100%', label: 'Identidad propia, no plantilla', verified: true },
      { value: 'Sí', label: 'Auto-gestión sin depender de dev' },
      { value: '−50%', label: 'Dependencia de portales proyectada' },
      { value: '+200%', label: 'Tiempo del usuario en sitio (vs plantilla)' },
    ],
    quote: {
      text: 'Por fin tenemos un sitio que se siente nuestro y que podemos manejar nosotros.',
      author: 'Dirección',
    },
    tags: ['Sitio web', 'CMS', 'Inmobiliaria', 'SEO'],
  },
  {
    slug: 'retail-marca-propia',
    sector: 'Retail / Moda',
    zona: 'Medellín',
    status: 'En entrega',
    headline:
      'Sistema de retail integrado para una marca propia: stock + ventas + WhatsApp.',
    shortHeadline: 'Retail integrado sin SaaS de US$200/mes',
    metricKey: 'US$0',
    metricLabel: 'En SaaS de retail integrado',
    context:
      'Marca de ropa propia con operación multicanal: tienda física, Shopify y atención por WhatsApp. Las alternativas SaaS integradas (Cin7, Lightspeed) cuestan cientos de dólares al mes y aún así requieren adaptación al proceso del negocio.',
    pains: [
      'Inventario en Excel desincronizado de Shopify.',
      'Preguntas repetidas por WhatsApp (talla, color, disponibilidad, precio).',
      'Sin visibilidad de qué se vende y qué rotación tiene cada referencia.',
      'Costo prohibitivo de SaaS de retail integrado.',
      'Sin automatización del onboarding al cliente nuevo.',
    ],
    solution: [
      'Sistema de gestión propio: catálogo, stock, ventas, clientes.',
      'Sincronización en dos vías con Shopify (catálogo, precios, stock).',
      'Agentes en n8n para responder WhatsApp con catálogo dinámico.',
      'Dashboard de ventas y rotación por SKU.',
      'Flujos de re-engagement automático para carrito abandonado.',
    ],
    modules: [
      { name: 'Catálogo y stock', state: 'live' },
      { name: 'Sync Shopify ↔ inventario', state: 'live' },
      { name: 'Agentes WhatsApp', state: 'live' },
      { name: 'Dashboard de ventas', state: 'soon' },
      { name: 'Predicción de rotación con IA', state: 'soon' },
    ],
    stack: ['Next.js', 'Supabase', 'n8n', 'Shopify API', 'IA'],
    results: [
      { value: 'US$0', label: 'Pago mensual a SaaS de retail', verified: true },
      { value: '100%', label: 'Stock sincronizado entre canales' },
      { value: '24/7', label: 'Respuestas automáticas en WhatsApp' },
      { value: '−30%', label: 'Tiempo operativo manual proyectado' },
    ],
    tags: ['Retail', 'E-commerce', 'Automatización', 'Shopify'],
  },
  {
    slug: 'bots-telegram-pyme',
    sector: 'Capacidad transversal',
    zona: 'Multi-cliente',
    status: 'Activo',
    headline:
      'Bots a medida para tareas repetitivas: transcribir, registrar gastos, agendar.',
    shortHeadline: 'Bots Telegram a medida en 1–2 semanas',
    metricKey: '1–2',
    metricLabel: 'Semanas por bot funcional',
    context:
      'Cuando el dolor del cliente es agudo pero acotado, un CRM completo es exceso. Un bot bien diseñado resuelve una tarea repetitiva en una a dos semanas, conectado al stack que ya usa la empresa.',
    pains: [
      'Transcripción manual de audios largos.',
      'Registro de gastos personales y empresariales sin método.',
      'Recordatorios manuales que se olvidan.',
      'Tareas repetitivas que consumen tiempo del equipo.',
    ],
    solution: [
      'Bot de transcripción: audio → texto listo para usar o resumir.',
      'Bot financiero: registra ingresos y gastos por chat, categoriza, reporta mensual.',
      'Bots de recordatorios cruzados con calendarios y CRMs.',
      'Conexión con tu hoja de cálculo, base de datos o ERP existente.',
    ],
    modules: [
      { name: 'Transcripción de audio', state: 'live' },
      { name: 'Registro financiero', state: 'live' },
      { name: 'Recordatorios y notificaciones', state: 'live' },
    ],
    stack: ['Python / Node', 'Telegram Bot API', 'OpenAI / Anthropic', 'n8n'],
    results: [
      { value: '1–2 sem', label: 'Por bot funcional', verified: true },
      { value: 'API', label: 'Integrable con tu stack actual' },
      { value: '24/7', label: 'Disponibilidad' },
    ],
    tags: ['Bots', 'Automatización', 'IA', 'Telegram'],
  },
]

export function getCasoBySlug(slug: string): Caso | undefined {
  return casos.find((c) => c.slug === slug)
}
