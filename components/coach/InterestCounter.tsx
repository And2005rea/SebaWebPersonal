// components/coach/InterestCounter.tsx
"use client"

import React, { useState, useEffect } from 'react'
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Users, Star, TrendingUp } from "lucide-react"

const stats = [
  {
    label: "Interesados",
    value: 0,
    icon: Users,
    increment: 127,
    suffix: "+"
  },
  {
    label: "Calificación",
    value: 4.9,
    icon: Star,
    increment: 4.9,
    decimals: 1
  },
  {
    label: "Crecimiento Promedio",
    value: 0,
    icon: TrendingUp,
    increment: 312,
    suffix: "%"
  }
]

export function InterestCounter() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [counts, setCounts] = useState(stats.map(stat => 0))

  useEffect(() => {
    if (inView) {
      stats.forEach((stat, index) => {
        const duration = 2000 // 2 segundos para la animación
        const steps = 60 // 60 pasos (30fps * 2 segundos)
        const increment = stat.increment / steps
        let current = 0
        let step = 0

        const interval = setInterval(() => {
          if (step < steps) {
            current += increment
            setCounts(prev => {
              const newCounts = [...prev]
              newCounts[index] = stat.decimals ? 
                Number(current.toFixed(stat.decimals)) : 
                Math.floor(current)
              return newCounts
            })
            step++
          } else {
            clearInterval(interval)
          }
        }, duration / steps)

        return () => clearInterval(interval)
      })
    }
  }, [inView])

  return (
    <section className="py-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="text-center p-6 bg-white/5 rounded-2xl border border-purple-500/20 backdrop-blur-sm hover:border-purple-500/40 transition-colors group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-purple-500/20 group-hover:bg-purple-500/30 transition-colors">
                <stat.icon className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">
                {counts[index]}{stat.suffix}
              </div>
              <div className="text-gray-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}