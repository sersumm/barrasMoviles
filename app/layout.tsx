import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "BOSTON | Barras Moviles",
  description:
    "Boston Barras Moviles: servicio de cocteleria profesional, bartenders especializados y barras de diseno para eventos corporativos, casamientos, cumpleanos y fiestas en Olavarria y alrededores.",
  keywords:
    "barras moviles, cocteleria para eventos, bartenders Olavarria, barra de tragos, evento corporativo, casamiento, cumpleanos, bar movil, cocteleria de autor, Boston barras",
  authors: [{ name: "Boston Barras Moviles" }],
  robots: "index, follow",
  openGraph: {
    title: "BOSTON | Barras Moviles - Cocteleria para Eventos",
    description:
      "Cocteleria de calidad y bartenders especializados para tu evento. Servicio profesional en Olavarria y alrededores.",
    type: "website",
    locale: "es_AR",
    siteName: "Boston Barras Moviles",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e1e1e",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-bg text-text">
        {children}
        {/* Google Analytics 4 - replace G-XXXXXXXXXX with your measurement ID */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('consent', 'default', {
              'analytics_storage': 'granted'
            });
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </body>
    </html>
  )
}
