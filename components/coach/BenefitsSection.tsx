"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import React from "react";
import { Dumbbell, Bot, Cog, Target } from "lucide-react";

const uniqueFeatures = [
  {
    icon: Dumbbell,
    title: "Como un Personal Trainer Creativo",
    description: "Sin excusas, con foco, planificación y acción estructurada. Te acompaño paso a paso para que ejecutes con consistencia y profesionalismo.",
    gradient: "from-orange-500 to-red-500"
  },
  {
    icon: Bot,
    title: "IA Integrada en Cada Proceso",
    description: "Herramientas y workflows que potencian tu creatividad sin perder tu voz auténtica. Automatización inteligente para escalar tu contenido.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Cog,
    title: "Sistema, No Curso",
    description: "Proceso diseñado para acompañarte a ejecutar con consistencia y profesionalismo. Metodología probada y replicable.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Target,
    title: "Enfoque en Resultados",
    description: "Métricas que importan: engagement real, leads calificados, ingresos generados. ROI medible desde el primer mes.",
    gradient: "from-green-500 to-emerald-500"
  }
];

export function BenefitsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-32 overflow-hidden" id="benefits">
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
            <motion.h2
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Qué Hace Único Mi Programa
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Un enfoque revolucionario que combina disciplina, tecnología y estrategia personalizada
            </motion.p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {uniqueFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.1 + 0.4 }}
                className="group"
              >
                <div className="relative p-8 bg-black/50 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 h-full">
                  {/* Background glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`} />
                  
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500`}>
                    {React.createElement(feature.icon, { 
                      className: "w-8 h-8 text-white" 
                    })}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Decorative element */}
                  <div className={`absolute top-4 right-4 w-2 h-2 rounded-full bg-gradient-to-r ${feature.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-300`} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          >
            {[
              { label: "Tasa de Éxito", value: "94%", desc: "Creadores que logran sus objetivos" },
              { label: "Crecimiento Promedio", value: "+312%", desc: "En engagement y monetización" },
              { label: "ROI Promedio", value: "450%", desc: "Retorno de inversión en 6 meses" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : undefined}
                transition={{ delay: index * 0.1 + 0.9 }}
                className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
              >
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-lg text-purple-300 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-400">
                  {stat.desc}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}