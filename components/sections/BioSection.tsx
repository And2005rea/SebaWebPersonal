"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Play } from "lucide-react";
import React, { useState } from "react";

export default function BioSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section id="sobre-mi" className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-12 md:space-y-16"
        >
          {/* Header centrado */}
          <div className="text-center max-w-4xl mx-auto mb-8 md:mb-12 lg:mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6"
            >
              Sobre Mí
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.4 }}
              className="text-base md:text-lg leading-relaxed text-gray-300 px-4"
            >
              Como <span className="text-white font-semibold">emprendedor</span>, <span className="text-white font-semibold">consultor en IA</span> y <span className="text-white font-semibold">coach de creadores</span>, me especializo en conectar los mundos de la Educación, la Inteligencia Artificial y las Tecnologías Inmersivas para dar forma al futuro del trabajo y la creatividad.
            </motion.p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-start max-w-7xl mx-auto">
            
            {/* Left Side - Bio Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 0.6 }}
              className="space-y-4 md:space-y-5"
            >
              <div className="space-y-4 md:space-y-5 text-gray-300 text-base md:text-lg leading-relaxed">
                <p>
                  Soy Sebastián Chuffer, y mi obsesión es hacer que la inteligencia 
                  artificial sea accesible y rentable para cualquier persona u organización.
                </p>
                
                <p>
                  Fundé mi primera empresa en México a los 22 años (con exit exitoso), 
                  desde entonces he liderado proyectos de transformación digital en más 
                  de 10 países. También fundé{" "}
                  <span className="text-cyan-400 font-semibold">Cineastas del Futuro</span>{" "}
                  y{" "}
                  <span className="text-cyan-400 font-semibold">Ruptive</span>.
                </p>
                
                <p>
                  Durante la pandemia, co-lideré{" "}
                  <span className="text-green-400 font-semibold">Proyecto Respirar</span>: 
                  desarrollo de respiradores artificiales que ayudaron a hospitales en Latinoamérica.
                </p>
                
                <div className="pt-3 md:pt-4">
                  <h4 className="text-white font-bold mb-2 md:mb-3 text-base md:text-lg">Reconocimientos:</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm md:text-base">
                      <span className="text-yellow-400 text-lg md:text-xl">🏆</span>
                      <span>Better Together Challenge - Corea del Sur</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm md:text-base">
                      <span className="text-yellow-400 text-lg md:text-xl">🥇</span>
                      <span>Salzburg Global Seminar - Austria</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm md:text-base">
                      <span className="text-yellow-400 text-lg md:text-xl">🌎</span>
                      <span>Alumni Global Shapers (Foro Económico Mundial)</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Featured Video */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 0.8 }}
              className="relative"
            >
              <div className="relative p-4 md:p-6 rounded-2xl md:rounded-3xl bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl border border-white/10">
                {/* Video Badge */}
                <div className="flex items-center gap-2 mb-3 md:mb-4">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Play className="w-3 h-3 md:w-4 md:h-4 text-purple-400" />
                  </div>
                  <span className="text-white font-semibold text-sm md:text-base">Video Destacado</span>
                </div>

                {/* Video Player */}
                <div className="relative aspect-video rounded-xl md:rounded-2xl overflow-hidden group cursor-pointer"
                     onClick={() => setIsVideoModalOpen(true)}>
                  
                  <img
                    src="/imagenQuienSoy.jpg"
                    alt="Conferencia en Corea del Sur"
                    className="w-full h-full object-cover"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Play button */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-2xl group-hover:bg-white transition-colors">
                      <Play className="w-6 h-6 md:w-8 md:h-8 text-black ml-1" fill="currentColor" />
                    </div>
                  </motion.div>

                  {/* Video info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                    <div className="space-y-1 md:space-y-2">
                      <h4 className="text-white font-bold text-sm md:text-base lg:text-lg">
                        Conferencia en Corea del Sur - Better Together Challenge
                      </h4>
                      <p className="text-gray-300 text-xs md:text-sm">
                        "Creatividad, tecnología y el futuro de la educación"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl">
            {/* Close button */}
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute -top-12 md:-top-16 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Video container */}
            <div className="relative aspect-video rounded-xl md:rounded-2xl overflow-hidden">
              <video
                className="w-full h-full"
                controls
                autoPlay
                poster="/imagenQuienSoy.jpg"
              >
                <source src="https://sebachuffer.com/material/seba-corea.mp4" type="video/mp4" />
              </video>
            </div>
            
            {/* Video info */}
            <div className="mt-4 md:mt-6 text-center px-4">
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-white mb-2">
                Conferencia en Corea del Sur - Better Together Challenge
              </h3>
              <p className="text-gray-300 text-sm md:text-base">
                "Creatividad, tecnología y el futuro de la educación"
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}