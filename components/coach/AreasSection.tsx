"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import React from "react";
import { 
  PenTool, 
  Bot, 
  Video, 
  Zap, 
  DollarSign,
  FileText,
  Sparkles,
  Users,
  Target,
  TrendingUp
} from "lucide-react";

const workAreas = [
  {
    icon: PenTool,
    title: "Estrategia de Contenido",
    description: "Fundamentos sólidos para contenido que conecta y convierte",
    features: [
      "Content pillars y narrativa consistente",
      "Repurposing inteligente cross-platform",
      "Editorial calendar automatizado",
      "Storytelling estratégico"
    ],
    color: "from-blue-500 to-cyan-500",
    accent: "blue"
  },
  {
    icon: Bot,
    title: "IA para Creadores",
    description: "Tecnología que potencia tu creatividad sin perder autenticidad",
    features: [
      "GPT customizado para tu brand voice",
      "Automatización de research y ideación",
      "Tools para optimización y distribución",
      "Workflows inteligentes de producción"
    ],
    color: "from-purple-500 to-pink-500",
    accent: "purple"
  },
  {
    icon: Video,
    title: "Producción Optimizada",
    description: "Sistemas eficientes para crear más contenido de calidad",
    features: [
      "Técnicas de grabación sin complicaciones",
      "Edición eficiente con herramientas IA",
      "Workflows para crear más en menos tiempo",
      "Setup profesional pero simple"
    ],
    color: "from-green-500 to-emerald-500",
    accent: "green"
  },
  {
    icon: Zap,
    title: "Sistemas de Alto Rendimiento",
    description: "Hábitos y estructuras para mantener la consistencia",
    features: [
      "Hábitos de creación sostenibles",
      "Accountability structures que funcionan",
      "Time management para creadores",
      "Optimización de energía y foco"
    ],
    color: "from-yellow-500 to-orange-500",
    accent: "yellow"
  },
  {
    icon: DollarSign,
    title: "Monetización Inteligente",
    description: "Modelos de ingreso que escalan con tu audiencia",
    features: [
      "Modelos de ingreso progresivos",
      "Community building y audience nurturing",
      "Funnels de conversión optimizados",
      "Diversificación de revenue streams"
    ],
    color: "from-emerald-500 to-teal-500",
    accent: "emerald"
  }
];

const outcomes = [
  {
    icon: Target,
    label: "Clarity Total",
    description: "Propósito claro y mensaje único"
  },
  {
    icon: TrendingUp,
    label: "Crecimiento Sostenible",
    description: "Sistemas que escalan automáticamente"
  },
  {
    icon: Users,
    label: "Audiencia Comprometida",
    description: "Comunidad real que se convierte"
  },
  {
    icon: Sparkles,
    label: "Autoridad Reconocida",
    description: "Posicionamiento como líder en tu sector"
  }
];

export function AreasSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-32 overflow-hidden" id="areas">
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-20"
        >
          {/* Header */}
          <div className="text-center max-w-4xl mx-auto">
            <motion.h2
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Áreas que Trabajamos
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Desarrollo integral que abarca desde la estrategia inicial hasta la monetización escalable
            </motion.p>
          </div>

          {/* Areas Grid */}
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {workAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.1 + 0.4 }}
                className="group"
              >
                <div className="relative h-full p-8 bg-black/50 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500">
                  {/* Background glow */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${area.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`} />
                  
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${area.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    {React.createElement(area.icon, { 
                      className: "w-8 h-8 text-white" 
                    })}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {area.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {area.description}
                  </p>
                  
                  {/* Features */}
                  <ul className="space-y-3">
                    {area.features.map((feature, i) => (
                      <li 
                        key={i}
                        className="flex items-start gap-3 text-gray-300 group-hover:text-white transition-colors"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${area.color} mt-2 flex-shrink-0`} />
                        <span className="text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Outcomes Section */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.8 }}
              className="text-center"
            >
              <h3 className="text-3xl font-bold text-white mb-4">
                Resultados que Obtienes
              </h3>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Al finalizar el programa, habrás construido una máquina de contenido que funciona 24/7
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {outcomes.map((outcome, index) => (
                <motion.div
                  key={outcome.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : undefined}
                  transition={{ delay: index * 0.1 + 0.9 }}
                  className="group text-center"
                >
                  <div className="relative p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500">
                      {React.createElement(outcome.icon, { 
                        className: "w-6 h-6 text-white" 
                      })}
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">
                      {outcome.label}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {outcome.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.1 }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/20 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">
                Desarrollo Integral en 16 Semanas
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Cada área se desarrolla progresivamente, asegurando que tengas las bases sólidas 
                antes de avanzar al siguiente nivel. No hay atajos, pero sí hay métodos probados.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}