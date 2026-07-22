import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://forja-xi.vercel.app'),
  title: {
    default: 'Forja · Software a la medida para tu empresa',
    template: '%s · Forja',
  },
  description:
    'Construimos software a la medida con IA para pymes: cotizadores, gestión, asistentes por WhatsApp, tiendas y más. Entendemos tu proceso real y lo volvemos un sistema que te ahorra tiempo.',
  openGraph: {
    title: 'Forja · Soluciones digitales a medida',
    description:
      'Software a la medida para tu empresa. Mira en vivo lo que construimos y cómo se vería para tu negocio.',
    type: 'website',
    locale: 'es_CO',
    siteName: 'Forja',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Forja · Soluciones digitales a medida',
    description:
      'Software a la medida para tu empresa. Mira en vivo lo que construimos y cómo se vería para tu negocio.',
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='40' y2='40'%3E%3Cstop offset='0%25' stop-color='%23FF4D2E'/%3E%3Cstop offset='55%25' stop-color='%23FF7733'/%3E%3Cstop offset='100%25' stop-color='%23FFB347'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='40' height='40' rx='10' fill='url(%23g)'/%3E%3Cpath d='M12 28 L12 12 L24 12 L24 18 L17 18 L17 20 L22 20 L22 24 L17 24 L17 28 Z' fill='%2308080A'/%3E%3Ccircle cx='29' cy='13' r='2' fill='%2308080A'/%3E%3C/svg%3E",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="es-CO"
      className={`${inter.variable} ${jetbrains.variable}`}
    >
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
