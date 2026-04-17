import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Gabriel Digital | Webdesign für lokale Fachleute',
  description: 'Professionelle Webseiten für Gärtner, Praxen und Beratungsbüros — klar, schnell und ohne Agentur-Aufpreis. Webdesign aus Oldenburg.',
  keywords: ['Webdesign', 'Oldenburg', 'Freelancer', 'Website', 'Gärtner', 'Physiotherapie', 'Steuerberater', 'Arzt', 'Anwalt'],
}

export const viewport = {
  themeColor: '#1C5C38',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${playfairDisplay.variable} ${dmSans.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
