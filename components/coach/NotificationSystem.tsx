// components/coach/NotificationSystem.tsx
"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NotificationSystem() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para guardar el email
    setIsSubscribed(true)
    setTimeout(() => setIsVisible(false), 3000)
  }

  if (!isVisible) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed bottom-4 right-4 max-w-sm w-full bg-white/10 backdrop-blur-lg rounded-2xl border border-purple-500/20 p-6 shadow-2xl"
    >
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {!isSubscribed ? (
        <>
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
              <Bell className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-1">
                ¿Te interesa el programa?
              </h4>
              <p className="text-gray-400 text-sm">
                Recibe notificaciones cuando abramos nuevas cohortes y contenido exclusivo.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Tu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-black/50 border border-purple-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              required
            />
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600"
            >
              Notificarme
            </Button>
          </form>
        </>
      ) : (
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
            <Check className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <p className="text-white font-medium">¡Listo! Te avisaremos cuando abramos nuevas cohortes.</p>
          </div>
        </div>
      )}
    </motion.div>
  )
}