// components/shared/Footer.tsx
import Link from "next/link"
import { Linkedin, Instagram, Youtube, Twitter, Globe, BookOpen, Newspaper, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-background/50 backdrop-blur-lg">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Servicios */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">Servicios</h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="/servicios#ai-consulting"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Consultoría en IA
              </Link>
              <Link
                href="/servicios#speaker"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Speaker & Conferencias
              </Link>
              <Link
                href="/servicios#creator-coaching"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Coach de Creadores
              </Link>
            </nav>
          </div>

          {/* Contenidos */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">Contenidos</h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="/contenido"
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Artículos
              </Link>
              <Link
                href="/prensa"
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
              >
                <Newspaper className="w-4 h-4" />
                Prensa
              </Link>
              <Link
                href="#newsletter"
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Newsletter
              </Link>
            </nav>
          </div>

          {/* Sígueme para más contenido */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">Sígueme para más contenido</h4>
            <div className="flex flex-col gap-4">
              <Link
                href="https://linkedin.com/in/sebachuffer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-3"
              >
                <Linkedin className="h-5 w-5" />
                <span>LinkedIn</span>
              </Link>
              <Link
                href="https://instagram.com/sebachuffer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-3"
              >
                <Instagram className="h-5 w-5" />
                <span>Instagram</span>
              </Link>
              <Link
                href="https://youtube.com/@sebachuffer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-3"
              >
                <Youtube className="h-5 w-5" />
                <span>YouTube</span>
              </Link>
              <Link
                href="https://twitter.com/sebachuffer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-3"
              >
                <Twitter className="h-5 w-5" />
                <span>X (Twitter)</span>
              </Link>
            </div>
          </div>

          {/* Recursos y Enlaces Útiles */}
          <div>
            <h4 className="font-bold text-white text-lg mb-6">Recursos</h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="/#guias-descargables"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Guías Gratuitas
              </Link>
              <Link
                href="/#expertise"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Áreas de Expertise
              </Link>
              <Link
                href="/#sobre-mi"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Sobre Mí
              </Link>
              <Link
                href="/#contacto"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Contacto
              </Link>
            </nav>
          </div>

          {/* Sebastian Chuffer - Descripción */}
          <div className="lg:col-span-1">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-sm border border-white/10">
              <div className="mb-4">
                <Globe className="w-8 h-8 text-purple-400 mb-3" />
                <h4 className="font-bold text-white text-xl mb-2">Sebastian Chuffer</h4>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Emprendedor, consultor en IA y coach de creadores. 
                Ayudo a empresas y profesionales a transformarse con inteligencia artificial.
              </p>
              <div className="text-xs text-gray-500">
                <div className="flex items-center gap-2 mb-1">
                  <span>🌍</span>
                  <span>Consultoría Internacional</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🚀</span>
                  <span>+500 creadores formados</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Separador y derechos reservados */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} Sebastian Chuffer. Todos los derechos reservados.
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-500 text-xs">
                Transformando empresas con IA práctica desde 2019
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}