"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription 
} from "@/components/ui/card";
import { Target, Brain, Video, BarChart3 } from "lucide-react";

const frameworkModules = [
  {
    icon: Target,
    title: "Visión & Propósito",
    duration: "Semana 1-2",
    description: [
      "Clarificamos tu 'por qué' y message único",
      "Definimos audiencia objetivo y propuesta de valor",
      "Estrategia de posicionamiento y diferenciación",
      "Análisis competitivo y oportunidades de mercado"
    ],
    color: "from-blue-500 to-cyan-500",
    accent: "border-blue-500/50"
  },
  {
    icon: Brain,
    title: "Estrategia & Narrativa",
    duration: "Semana 3-6",
    description: [
      "Diseñamos tu calendario editorial de 90 días",
      "Creamos templates y frameworks de contenido",
      "Definimos tu signature method o metodología",
      "Desarrollo de content pillars estratégicos"
    ],
    color: "from-purple-500 to-pink-500",
    accent: "border-purple-500/50"
  },
  {
    icon: Video,
    title: "Producción & Ejecución",
    duration: "Semana 7-12",
    description: [
      "Setup de grabación optimizado y simple",
      "Workflows de edición y distribución con IA",
      "Sistemas de trabajo sostenibles y escalables",
      "Automatización de procesos repetitivos"
    ],
    color: "from-green-500 to-emerald-500",
    accent: "border-green-500/50"
  },
  {
    icon: BarChart3,
    title: "Análisis & Escalabilidad",
    duration: "Semana 13-16",
    description: [
      "Métricas que importan y cómo interpretarlas",
      "Optimización continua basada en data",
      "Estrategias de monetización y growth",
      "Sistemas de escalamiento sostenible"
    ],
    color: "from-orange-500 to-red-500",
    accent: "border-orange-500/50"
  }
];

export function ModulesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-32 overflow-hidden" id="modules">
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-20"
        >
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : undefined}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full mb-6"
            >
              <Brain className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-200">
                Metodología Probada
              </span>
            </motion.div>

            <motion.h2
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              The Creator Framework
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Sistema estructurado de 4 meses que te lleva desde la visión hasta la monetización sostenible
            </motion.p>
          </div>

          {/* Modules */}
          <div className="grid md:grid-cols-2 gap-8">
            {frameworkModules.map((module, index) => (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.1 + 0.4 }}
                className="group"
              >
                <Card className={`h-full bg-black/50 backdrop-blur-xl border border-white/10 hover:${module.accent} transition-all duration-500 overflow-hidden`}>
                  <CardHeader className="relative">
                    {/* Background gradient subtle */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${module.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}>
                          {React.createElement(module.icon, { 
                            className: "w-7 h-7 text-white" 
                          })}
                        </div>
                        <span className="text-sm text-purple-400 font-medium">
                          {module.duration}
                        </span>
                      </div>
                      <CardTitle className="text-2xl text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                        {module.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <ul className="space-y-4">
                      {module.description.map((item, i) => (
                        <li 
                          key={i}
                          className="flex items-start gap-3 text-gray-300 group-hover:text-white transition-colors"
                        >
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${module.color} mt-2 flex-shrink-0 group-hover:shadow-lg group-hover:shadow-current transition-all duration-300`} />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Progress indicator */}
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <div className="flex justify-between items-center text-sm text-gray-400">
                        <span>Módulo {index + 1} de 4</span>
                        <div className="flex gap-1">
                          {[...Array(4)].map((_, i) => (
                            <div 
                              key={i}
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                i <= index 
                                  ? `bg-gradient-to-r ${module.color}` 
                                  : 'bg-white/20'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">
                Acompañamiento Completo
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Cada módulo incluye sesiones de mentoría 1:1, workshops grupales, 
                feedback personalizado y acceso a recursos premium. No estás solo en este journey.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {[
                  { label: "Sesiones 1:1", value: "8" },
                  { label: "Workshops", value: "16" },
                  { label: "Recursos", value: "50+" },
                  { label: "Soporte", value: "24/7" }
                ].map((stat, i) => (
                  <div key={stat.label} className="space-y-1">
                    <div className="text-2xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}