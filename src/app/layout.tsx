import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mi App con Supabase',
  description: 'Aplicación Next.js con Supabase configurado',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
