"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Check, X, Target, Users, Zap, Brain } from "lucide-react";

const forYou = [
  {
    icon: Users,
    text: "Eres profesional o emprendedor con expertise valiosa"
  },
  {
    icon: Target,
    text: "Quieres construir autoridad en tu sector"
  },
  {
    icon: Zap,
    text: "Buscas monetizar tu conocimiento de forma escalable"
  },
  {
    icon: Brain,
    text: "Estás cansado de improvisar tu presencia digital"
  },
  {
    icon: Check,
    text: "Quieres resultados reales, no solo seguidores vanity"
  }
];

const notForYou = [
  "Buscas fórmulas mágicas o crecimiento fake",
  "No tienes constancia ni disciplina",
  "Solo quieres ser 'influencer' sin propósito",
  "No estás dispuesto a invertir tiempo y esfuerzo"
];

export function WhoIsForSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-32 overflow-hidden" id="quien">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/20 to-black" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(white,transparent_85%)]" />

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
              ¿Es Para Ti?
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Este programa está diseñado para profesionales serios que buscan resultados reales
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* SÍ ES PARA TI */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  SÍ ES PARA TI SI:
                </h3>
              </div>

              <div className="space-y-4">
                {forYou.map((item, index) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : undefined}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="group"
                  >
                    <div className="flex items-start gap-4 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-green-500/50 transition-all duration-300">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-300 group-hover:text-white transition-colors">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* NO ES PARA TI */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 0.6 }}
              className="space-y-6"
            >
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                    <X className="w-5 h-5 text-white" />
                  </div>
                  NO ES PARA TI SI:
                </h3>
              </div>

              <div className="space-y-4">
                {notForYou.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : undefined}
                    transition={{ delay: index * 0.1 + 0.7 }}
                    className="group"
                  >
                    <div className="flex items-start gap-4 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-red-500/50 transition-all duration-300">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-pink-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <X className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-300 group-hover:text-white transition-colors">
                          {item}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Si te reconoces en el primer grupo, estás listo para dar el siguiente paso en tu carrera como creador profesional.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}