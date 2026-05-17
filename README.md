# Forja — Sitio

Sitio público de **Forja**, marca de consultoría enfocada en pymes que
ya no caben en Excel + WhatsApp. Inspiración visual: n8n.io. Tono propio.

La marca **no menciona personas**: el sitio habla de lo que Forja hace,
no de quién lo construye. Esa regla es estratégica, no estética.

## Stack
- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3
- Framer Motion 11
- TypeScript

## Desarrollo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

> ⚠️ **No correr `next build` con `next dev` arriba** — el build pisa
> `.next` y el dev queda con chunks rotos.

## Estructura

```
app/
├── layout.tsx              Layout global + nav + footer
├── page.tsx                Home
├── casos/
│   ├── page.tsx            Lista de casos
│   └── [slug]/page.tsx     Caso individual (generateStaticParams)
├── como-trabajamos/        Página de proceso (5 pasos)
├── capacidades/            Catálogo de servicios + precios
├── agendar/                CTA principal
└── globals.css             Tokens + utilidades

components/
├── nav.tsx                 Header con scroll + móvil
├── footer.tsx
├── logo.tsx                Logo SVG + LogoMark
├── hero.tsx                Hero con animaciones
├── cpq-demo.tsx            Demo animado del CPQ
├── trust-strip.tsx         Marquee sectores
├── casos-grid.tsx          Grid de casos en home
├── workflow-canvas.tsx     Visualización pipeline
├── para-quien.tsx          6 perfiles dolor/después
├── comparativa.tsx         Tabla Forja vs alternativas
├── manifiesto.tsx          3 principios
├── stack-marquee.tsx       Marquee de tech
├── faq.tsx                 Accordion
└── cta-final.tsx           CTA antes del footer

lib/
└── casos.ts                Source of truth de los casos
```

## Cambios típicos

- **Editar/agregar caso**: `lib/casos.ts`. Cada caso es un objeto en el
  array. La página detalle se genera automáticamente vía
  `generateStaticParams`.
- **Cambiar paleta**: `tailwind.config.ts` → `colors.ember` (acento principal).
- **Cambiar copy del hero**: `components/hero.tsx`.
- **Cambiar texto de los 5 pasos**: `components/como-funciona.tsx` y
  `app/como-trabajamos/page.tsx`.

## Reglas duras (no romper sin acordar con JP)

1. **Cero menciones a personas** en el código del sitio.
2. **Cero datos inventados**: resultados sin `verified: true` van con
   disclaimer TO-BE.
3. **Casos viven en `lib/casos.ts`** — no inventar contenido suelto en
   páginas.
4. **Trabajar siempre en `main`**: sin feature branches.

## Despliegue

Repo: https://github.com/jupramirezes/forja-web.
Producción: https://forja-xi.vercel.app.

Una vez conectado Vercel ↔ GitHub (paso pendiente en Vercel dashboard),
cada `git push origin main` dispara deploy auto. Detalle completo en
[`DEPLOY.md`](./DEPLOY.md).

## Pendientes (priorizados por conversión, no por esfuerzo)

Ver `CLAUDE.md` → **Tensiones conocidas** para el contexto detrás de
cada uno. No son bugs, son decisiones abiertas.

**Alta — bloquean conversión**
- Reemplazar el link `cal.com` en `/agendar` por formulario real
  (3 campos) o embed configurado.
- Bajar la home de 10 a 5-6 secciones (decidir qué cortar:
  WorkflowCanvas y StackMarquee son los candidatos obvios).
- Decidir postura sobre testimoniales / equipo: o firma genérica del
  fundador, o testimoniales más específicos (iniciales + cargo + ciudad).
- Corregir `metadataBase` (hoy apunta a `forja.digital`, dominio no
  comprado) — pasar a `forja-xi.vercel.app` mientras no esté el dominio.
- Limpiar FAQ y copy de cosas que aún no están montadas (Sentry,
  repo público para el cliente).

**Media — credibilidad**
- Caso de uso negativo ("Cuándo Forja no es para vos").
- Logo wall en silueta (aunque sea iniciales).
- Página legal mínima (Habeas Data + términos básicos).
- Slider antes/después drag (sitio inmobiliario).
- Calculadora "¿cuánto te ahorrarías?".

**Baja — features y polish**
- Sentry + Plausible reales.
- Embed Cal.com/Calendly cuando se elija calendario.
- Más capturas anónimas en páginas de caso.
- Dominio propio.

## Notas de marca

- Nombre: **Forja**
- Tagline: "Convertimos tu proceso real en sistema. En semanas, no años."
- Paleta: acento ember (#FF4D2E → #FFB347), fondo ink-950 (#08080A).
- Tipografía: Inter (UI) + JetBrains Mono (acentos técnicos).
- Tono: directo, técnico-cercano, sin marketing genérico.
