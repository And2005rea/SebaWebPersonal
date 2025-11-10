"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, Menu, X } from "lucide-react"
import { siteConfig } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { useModal } from "@/lib/hooks/useModal"

// ✅ Links corregidos para navegación interna por ID
const navigationLinks = [
  { href: "/", title: "Inicio" },
  { href: "/#servicios", title: "Servicios" },
  { href: "/#sobre-mi", title: "Sobre Mí" },
  { href: "/prensa", title: "Prensa" },   // 👈 este se queda igual como pediste
  { href: "/#contacto", title: "Contacto" }
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { openModal } = useModal()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleCalendlyClick = () => {
    setIsMobileMenuOpen(false);
    openModal("calendly", {
      title: "Agenda una Consulta",
      description: "Selecciona el horario que mejor te convenga"
    });
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">
            {siteConfig.name}
          </Link>

          {/* ✅ Desktop Navigation corregida */}
          <nav className="hidden md:flex items-center gap-6">
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button
              onClick={handleCalendlyClick}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-6 py-2 rounded-full shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Agendar Consulta
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:bg-white/10 p-2 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* ✅ Mobile Menu corregido */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4">
            <nav className="flex flex-col gap-4">
              {navigationLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors font-medium"
                  onClick={handleNavClick}
                >
                  {item.title}
                </Link>
              ))}

              <Button
                onClick={handleCalendlyClick}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold px-6 py-2 rounded-full shadow-lg hover:shadow-purple-500/25 transition-all duration-300 w-fit"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Agendar Consulta
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
