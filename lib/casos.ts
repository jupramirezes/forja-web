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
      'CRM y cotizador a la medida para un fabricante con decenas de productos configurables.',
    shortHeadline: 'De días cotizando a minutos',
    metricKey: 'Minutos',
    metricLabel: 'Lo que antes tomaba días',
    context:
      'Un fabricante con decenas de líneas de producto, cada una con muchas variables: medidas, acabados, materiales y accesorios. El equipo comercial cotizaba en hojas de cálculo heredadas y confirmaba precios por WhatsApp. La gerencia no tenía una foto clara de cuántas oportunidades había ni en qué estado estaban.',
    pains: [
      'Cada cotización tomaba días de trabajo.',
      'Varias versiones del mismo archivo dando vueltas: nadie sabía cuál era la buena.',
      'Errores de precio que se descubrían recién en planta o en el montaje, cuando ya no se podían recuperar.',
      'Difícil responder rápido cuánto vale un producto con tales o cuales variables.',
      'El conocimiento clave vivía en la cabeza de pocas personas.',
      'Cero rastro de quién cambió un precio o qué versión de la cotización era la final.',
    ],
    solution: [
      'Catálogo configurable que modela las variables y las reglas reales de cada producto.',
      'Motor de cotización que arma el precio pieza por pieza, con los márgenes del negocio.',
      'Cada cambio de precio queda registrado con autor y fecha, sin rastros perdidos.',
      'Cotización en PDF lista para firmar, con la imagen de la empresa.',
      'Un solo lugar para todo: empresa, contacto, oportunidad, cotización y archivos.',
      'Tableros para gerencia con las cotizaciones por estado, monto y comercial.',
      'Accesos por equipo, cada quien ve lo que le corresponde (comercial, planta, dirección).',
    ],
    modules: [
      { name: 'CRM de operación', state: 'live' },
      { name: 'Motor de cotización', state: 'live' },
      { name: 'Cotización en PDF firmable', state: 'live' },
      { name: 'Tableros de gerencia', state: 'live' },
      { name: 'Módulo de producción', state: 'soon' },
      { name: 'App móvil para comerciales', state: 'soon' },
      { name: 'Sugerencia de precio con IA', state: 'soon' },
    ],
    stack: ['CRM a la medida', 'Cotizador configurable', 'PDF firmable', 'Tableros', 'Con IA'],
    results: [
      { value: 'Minutos', label: 'Cotizar un proyecto (antes: días)', verified: true },
      { value: 'Casi cero', label: 'Errores de precio que llegan a planta', verified: true },
      { value: '1', label: 'Versión oficial (antes había varias)', verified: true },
      { value: '100%', label: 'Cambios de precio con autor y fecha' },
      { value: 'Más', label: 'Capacidad de cotizar sin contratar gente' },
      { value: 'Mucho menor', label: 'Tiempo de respuesta al cliente' },
    ],
    quote: {
      text: 'Antes éramos buenos fabricantes; ahora además respondemos rápido cuando un cliente pide precio.',
      author: 'Gerencia comercial',
    },
    tags: ['CRM', 'Cotizador', 'Manufactura', 'Configurables'],
  },
  {
    slug: 'inmobiliaria-boutique',
    sector: 'Bienes Raíces',
    zona: 'Medellín',
    status: 'En entrega',
    headline:
      'Su propia plataforma inmobiliaria para captar clientes, en vez de seguir pagándole a los portales.',
    shortHeadline: 'Su propia inmobiliaria en línea, rápido',
    metricKey: 'Propia',
    metricLabel: 'Plataforma con su marca',
    context:
      'Una inmobiliaria boutique de arriendo y venta en zonas seleccionadas. Pagaba comisiones altas a portales externos y trabajaba con un sitio de plantilla, igual al de toda la competencia. Los interesados escribían por WhatsApp y muchos se perdían en medio de la conversación.',
    pains: [
      'Comisiones altas a los portales solo para que la vieran.',
      'Un sitio de plantilla, sin nada que se sintiera suyo.',
      'Interesados regados entre WhatsApp, llamadas y formularios sueltos.',
      'Sin buscador propio: el visitante terminaba yéndose a otra página.',
      'Publicar una propiedad nueva tomaba demasiado.',
      'Ninguna forma de saber qué canal traía los mejores clientes.',
    ],
    solution: [
      'Plataforma propia con su marca y un diseño que se siente suyo.',
      'Buscador con filtros por tipo, zona, precio y habitaciones.',
      'Mapa para explorar las propiedades por ubicación.',
      'Ficha de cada propiedad con galería, datos clave y contacto directo por WhatsApp.',
      'Contenido y páginas por zona para que los encuentren en Google.',
      'Panel propio para publicar y editar propiedades en minutos, sin depender de nadie.',
      'Todos los interesados en un solo lugar, sabiendo de qué canal llegó cada uno.',
    ],
    modules: [
      { name: 'Plataforma pública', state: 'live' },
      { name: 'Buscador con filtros', state: 'live' },
      { name: 'Mapa de propiedades', state: 'live' },
      { name: 'Panel para publicar propiedades', state: 'live' },
      { name: 'Gestión de interesados', state: 'soon' },
      { name: 'Conexión con WhatsApp', state: 'soon' },
      { name: 'Panel para propietarios', state: 'soon' },
    ],
    stack: ['Plataforma a la medida', 'Buscador propio', 'Mapa', 'Visible en Google'],
    results: [
      { value: 'Rápido', label: 'De la primera reunión a estar en línea', verified: true },
      { value: 'Suya', label: 'Identidad propia, no una plantilla', verified: true },
      { value: '100%', label: 'La administran ellos, sin depender de nadie', verified: true },
      { value: 'Menos', label: 'Dependencia de los portales pagos' },
      { value: 'Más', label: 'Tiempo que la gente pasa en el sitio' },
    ],
    quote: {
      text: 'Por fin tenemos una plataforma que se siente nuestra y que podemos manejar nosotros.',
      author: 'Dirección',
    },
    tags: ['Plataforma web', 'Inmobiliaria', 'Captación de clientes'],
  },
  {
    slug: 'mayorista-de-accesorios',
    sector: 'Comercio mayorista',
    zona: 'Medellín centro',
    status: 'En entrega',
    headline:
      'Un asistente que reconoce el producto por la foto y responde el precio al instante — y de ahí, el sistema de toda la operación.',
    shortHeadline: 'Le mandan una foto y responde con el precio exacto',
    metricKey: 'Foto',
    metricLabel: 'Así preguntan sus clientes; así responde el asistente',
    context:
      'Un mayorista de accesorios con varios locales, bodega y miles de referencias. Sus clientes preguntan por WhatsApp mandando la foto del producto, y el equipo respondía uno por uno, cuando alcanzaba. Adentro, cada venta maneja tres precios distintos (detal, por mayor y bodega) y el inventario vive regado entre sedes.',
    pains: [
      'Un flujo alto de chats diarios preguntando precios, muchos con solo una foto.',
      'Clientes que se enfriaban esperando una respuesta humana.',
      'Tres precios por producto: las vendedoras los cambiaban a mano en cada venta.',
      'Inventario descuadrado entre locales y bodega, sin foto en tiempo real.',
      'Cargar las compras nuevas al sistema, referencia por referencia, a mano.',
    ],
    solution: [
      'Asistente de WhatsApp que identifica el producto en la foto y responde con nombre y precio exactos.',
      'Si no está seguro, no inventa: pasa la conversación a un asesor.',
      'En construcción: inventario unificado entre locales y bodega, en tiempo real.',
      'En construcción: punto de venta que trae el precio correcto según el tipo de cliente, sin digitar.',
      'En construcción: carga de compras leyendo la factura del proveedor con IA.',
    ],
    modules: [
      { name: 'Asistente que cotiza por foto', state: 'live' },
      { name: 'Inventario unificado multi-sede', state: 'soon' },
      { name: 'Punto de venta con el precio correcto', state: 'soon' },
      { name: 'Carga de compras con IA', state: 'soon' },
    ],
    stack: ['Asistente de WhatsApp', 'Reconoce por foto', 'Sistema a la medida', 'Con IA'],
    results: [
      { value: 'Al instante', label: 'Identifica el producto por la foto y da el precio', verified: true },
      { value: '24/7', label: 'Responde aunque el local esté cerrado' },
      { value: '3 precios', label: 'Detal, mayor y bodega, sin cambios a mano' },
    ],
    tags: ['WhatsApp', 'IA', 'Mayoristas', 'Inventario'],
  },
  {
    slug: 'compraventa-de-vehiculos',
    sector: 'Automotor',
    zona: 'Medellín',
    status: 'En entrega',
    headline:
      'El inventario de vehículos se carga una sola vez — no portal por portal.',
    shortHeadline: 'Cargar el carro una vez, no en cada plataforma',
    metricKey: '1 vez',
    metricLabel: 'Se carga el vehículo; el sistema hace el resto',
    context:
      'Una compraventa de vehículos que publica su inventario en varios portales a la vez. Cada carro había que subirlo, ajustarlo y bajarlo plataforma por plataforma, y los vencimientos de papeles se llevaban de memoria.',
    pains: [
      'Subir el mismo carro a cada portal, uno por uno.',
      'Bajó el precio: tocaba repetir el cambio en todas las plataformas.',
      'Carros ya vendidos que seguían publicados.',
      'SOAT y tecnomecánica llevados de memoria, con sustos de vencimiento.',
      'Sin una foto clara de qué rota rápido y qué se queda quieto.',
    ],
    solution: [
      'Inventario central: cada vehículo con su ficha, fotos, papeles y estado.',
      'Alertas automáticas de vencimientos (SOAT, tecnomecánica).',
      'En construcción: publicar y despublicar en los portales desde un solo lugar.',
      'En construcción: indicadores de rotación para comprar y vender mejor.',
    ],
    modules: [
      { name: 'Inventario central de vehículos', state: 'live' },
      { name: 'Alertas de vencimientos', state: 'live' },
      { name: 'Publicación en portales', state: 'soon' },
      { name: 'Indicadores de rotación', state: 'soon' },
    ],
    stack: ['Plataforma a la medida', 'Conecta con portales', 'Alertas automáticas'],
    results: [
      { value: '1 lugar', label: 'Todo el inventario con su ficha completa', verified: true },
      { value: '0', label: 'Papeles vencidos por olvido' },
      { value: 'Menos', label: 'Horas publicando y despublicando a mano' },
    ],
    tags: ['Automotor', 'Inventario', 'Publicación multicanal'],
  },
  {
    slug: 'bots-telegram-pyme',
    sector: 'Para cualquier sector',
    zona: 'Varios clientes',
    status: 'Activo',
    headline:
      'Asistentes a la medida para las tareas repetitivas: transcribir, registrar gastos, recordar.',
    shortHeadline: 'Asistentes a la medida, listos rápido',
    metricKey: 'A la medida',
    metricLabel: 'Para una tarea puntual del día a día',
    context:
      'Cuando el problema es concreto y acotado, montar un sistema completo es demasiado. Un asistente bien pensado resuelve esa tarea repetitiva en poco tiempo y se conecta con las herramientas que la empresa ya usa.',
    pains: [
      'Transcribir audios largos a mano.',
      'Registrar gastos personales y del negocio sin ningún método.',
      'Recordatorios que se hacen a mano y se terminan olvidando.',
      'Tareas repetitivas que se comen el tiempo del equipo.',
    ],
    solution: [
      'Asistente que convierte tus audios en texto listo para usar o resumir.',
      'Asistente financiero: registras ingresos y gastos por chat, los ordena y te arma el reporte del mes.',
      'Recordatorios conectados con tu calendario y tus sistemas.',
      'Conexión con la hoja de cálculo o el sistema que ya tengas.',
    ],
    modules: [
      { name: 'Transcripción de audio', state: 'live' },
      { name: 'Registro de gastos', state: 'live' },
      { name: 'Recordatorios y avisos', state: 'live' },
    ],
    stack: ['Asistentes a la medida', 'Por WhatsApp o chat', 'Con IA', 'Conecta con lo que ya usas'],
    results: [
      { value: 'Rápido', label: 'De la idea al asistente funcionando', verified: true },
      { value: 'Se conecta', label: 'Con las herramientas que ya usas' },
      { value: '24/7', label: 'Siempre disponible' },
    ],
    tags: ['Asistentes', 'Automatización', 'IA', 'WhatsApp'],
  },
]

export function getCasoBySlug(slug: string): Caso | undefined {
  return casos.find((c) => c.slug === slug)
}
