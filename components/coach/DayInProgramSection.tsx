// components/coach/DayInProgramSection.tsx
"use client"

import React from 'react'
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Clock, Brain, Users, MessageCircle, Check } from "lucide-react"

interface ScheduleItem {
  time: string
  activity: string
  description: string
  icon: any
  color?: string
}

interface Props {
  schedule: ScheduleItem[]
}

export function DayInProgramSection({ schedule }: Props) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const defaultSchedule = [
    {
      time: "09:00 AM",
      activity: "Sesión de Mentoría Grupal",
      description: "Revisión de objetivos y contenido semanal",
      icon: Users,
      color: "purple"
    },
    {
      time: "11:00 AM",
      activity: "Workshop Práctico",
      description: "Implementación de estrategias y feedback en vivo",
      icon: Brain,
      color: "blue"
    },
    {
      time: "03:00 PM",
      activity: "Sesión de Q&A",
      description: "Resolución de dudas y casos específicos",
      icon: MessageCircle,
      color: "pink"
    },
    {
      time: "05:00 PM",
      activity: "Revisión de Contenido",
      description: "Feedback personalizado sobre implementaciones",
      icon: Check,
      color: "green"
    }
  ]

  const items = schedule || defaultSchedule

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/20 to-black" />
      
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Un Día en el Programa
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Estructura diseñada para maximizar tu aprendizaje y progreso
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Línea de tiempo vertical */}
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500/50 via-blue-500/50 to-green-500/50" />

            {/* Items */}
            <div className="space-y-16">
              {items.map((item, index) => (
                <motion.div
                  key={item.time}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : undefined}
                  transition={{ delay: index * 0.2 }}
                  className={`relative flex ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  }`}
                >
                  {/* Contenido */}
                  <div className="w-[calc(50%-2rem)] bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                    <div className="flex items-start gap-4">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span>{item.time}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-white mt-4 mb-2">
                      {item.activity}
                    </h3>
                    <p className="text-gray-400">
                      {item.description}
                    </p>
                  </div>

                  {/* Icono central */}
                  <div 
                    className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/4 w-12 h-12 rounded-full bg-${item.color}-500 flex items-center justify-center`}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}