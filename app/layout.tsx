import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import 'mapbox-gl/dist/mapbox-gl.css'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: 'POI Scout Tokyo',
  description: 'Discover places in Tokyo powered by Mapbox',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="h-full bg-zinc-950 text-zinc-100 font-sans">{children}</body>
    </html>
  )
}
