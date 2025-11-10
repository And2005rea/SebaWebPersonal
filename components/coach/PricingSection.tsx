"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const features = [
  "4 meses de programa intensivo",
  "Mentoría personalizada one-on-one",
  "Acceso a comunidad exclusiva",
  "Recursos y templates premium",
  "Seguimiento y feedback constante",
  "Acceso de por vida al contenido",
  "Soporte prioritario",
  "Bonus: Toolkit de Productividad con IA"
];

export function PricingSection({ onReservar }: { onReservar: () => void }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-32 overflow-hidden" id="pricing">
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.h2
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Invierte en tu Futuro
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Una inversión en tu crecimiento como creador y profesional
            </motion.p>
          </div>

          {/* Pricing Card */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : undefined}
            transition={{ delay: 0.4 }}
            className="relative p-8 md:p-12 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10"
          >
            {/* Popular Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm">
                Plazas Limitadas
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Left Column: Features */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  Todo lo que Incluye
                </h3>
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : undefined}
                      transition={{ delay: index * 0.1 + 0.5 }}
                      className="flex items-start gap-3"
                    >
                      <Check className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Pricing */}
              <div className="space-y-8">
                <div className="text-center">
                  <div className="text-gray-400 mb-2">Inversión de</div>
                  <div className="text-5xl font-bold text-white mb-2">$997 USD</div>
                  <div className="text-gray-400">por mes</div>
                </div>

                <Button
                  size="lg"
                  onClick={onReservar}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-6 text-lg group"
                >
                  Reservar mi Lugar
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <div className="text-center">
                  <p className="text-sm text-gray-400">
                    30 días de garantía de satisfacción
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}