// app/layout.tsx
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { cn } from "@/lib/utils"
import { Providers } from "./providers"
import { Header } from "@/components/shared/Header"
import { Footer } from "@/components/shared/Footer"
import { Toaster } from "@/components/ui/toaster"
import { WhatsAppButton } from "@/components/shared/WhatsAppButton"
import { ModalsProvider } from "@/components/modals/ModalsProvider"
import DynamicWaveBackground from "../components/shared/DynamicWaveBackground"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL('https://sebachuffer.com'),
  // ✅ AGREGADO: Meta viewport tag para responsividad
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  title: {
    default: "Seba Chuffer | AI Consultant & Creator Coach",
    template: "%s | Seba Chuffer",
  },
  description: "Emprendedor, consultor en Inteligencia Artificial y Coach de Creadores. Ayudando a organizaciones y personas a impulsar sus proyectos con tecnología y creatividad.",
  keywords: [
    "Inteligencia Artificial",
    "Consultoría IA",
    "Coaching Creadores",
    "Emprendimiento Digital",
    "Tecnología",
    "Innovación",
    "AI Consultant",
    "Creator Coach",
    "Growth Hacking",
    "Digital Strategy"
  ],
  authors: [
    {
      name: "Seba Chuffer",
      url: "https://sebachuffer.com",
    },
  ],
  creator: "Seba Chuffer",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://sebachuffer.com",
    title: "Seba Chuffer | AI Consultant & Creator Coach",
    description: "Emprendedor, consultor en Inteligencia Artificial y Coach de Creadores",
    siteName: "Seba Chuffer",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Seba Chuffer - AI Consultant & Creator Coach",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seba Chuffer | AI Consultant & Creator Coach",
    description: "Emprendedor, consultor en Inteligencia Artificial y Coach de Creadores",
    creator: "@sebachuffer",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "google-site-verification-code", // Reemplazar con tu código real
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased overflow-x-hidden",
        inter.className
      )}
        suppressHydrationWarning
      >
        {/* Fondo dinámico - Se coloca aquí para cubrir toda la aplicación */}
        <DynamicWaveBackground />
        
        <Providers>
          <ModalsProvider>
            <div className="relative flex min-h-screen flex-col overflow-x-hidden">
              <Header />
              <main className="flex-1 overflow-x-hidden">
                {children}
              </main>
              <Footer />
              <Toaster />
              <WhatsAppButton />
            </div>
          </ModalsProvider>
        </Providers>
      </body>
    </html>
  )
}