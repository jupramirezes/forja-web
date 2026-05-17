# Forja — Sitio

Sitio público de Forja. Inspirado en n8n.io, en tono propio. La marca no
menciona personas: el sitio habla de lo que Forja hace, no de quién lo
construye.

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

Abre [http://localhost:3000](http://localhost:3000).

## Estructura

```
app/
├── layout.tsx              Layout global + nav + footer
├── page.tsx                Home
├── casos/
│   ├── page.tsx            Lista de casos
│   └── [slug]/page.tsx     Caso individual
├── como-trabajamos/        Página de proceso
├── capacidades/            Catálogo de servicios
├── agendar/                CTA principal
└── globals.css             Tokens + utilidades

components/
├── nav.tsx                 Header con scroll + móvil
├── footer.tsx
├── logo.tsx                Logo SVG + LogoMark
├── hero.tsx                Hero con animaciones
├── cpq-demo.tsx            Demo animado del CPQ
├── casos-grid.tsx          Grid de casos en home
├── como-funciona.tsx       Bloque de 5 pasos
├── stack.tsx               Stack + pilares
└── cta-final.tsx           CTA antes del footer

lib/
└── casos.ts                Datos de casos (anonimizados)
```

## Cambios típicos

- **Editar/agregar caso**: `lib/casos.ts`. Cada caso es un objeto en el array. La página detalle se genera automáticamente via `generateStaticParams`.
- **Cambiar paleta**: `tailwind.config.ts` → `colors.ember` (acento principal).
- **Cambiar copy del hero**: `components/hero.tsx`.
- **Cambiar texto de los 5 pasos**: `components/como-funciona.tsx` y `app/como-trabajamos/page.tsx`.

## Por hacer (V2)

- Integrar Cal.com / Calendly real en `/agendar`.
- Slider antes/después con drag (sitio inmobiliario antes vs después).
- Calculadora "cuánto te ahorrarías".
- Páginas legales (privacidad, términos) cuando la empresa esté constituida.
- Sentry + Plausible.

## Despliegue

Conectar el repo a Vercel. `next build` y listo. Sin variables de entorno
por ahora.

## Notas de marca

- Nombre: **Forja**
- Tagline: "Convertimos tu proceso real en sistema. En semanas, no años."
- Paleta: acento ember (#FF4D2E → #FFB347), fondo ink-950 (#08080A).
- Tipografía: Inter (UI) + JetBrains Mono (acentos técnicos).
- Tono: directo, técnico-cercano, sin marketing genérico.
