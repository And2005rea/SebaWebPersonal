"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Globe } from "lucide-react";
import { useModal } from "@/lib/hooks/useModal";

export default function Hero() {
  const { openModal } = useModal();
  const videoRef = useRef<HTMLVideoElement>(null);
  const controls = useAnimation();
  
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8;
    }
    
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    });
  }, [controls]);

    const handleConsultaClick = () => {
      openModal("calendly", {
        title: "Agenda una Consulta",
        description: "Selecciona el horario que mejor te convenga"
      });
    };

  const handleServiciosClick = () => {
    const element = document.getElementById("servicios");
    if (element) {
      const offset = element.offsetTop - 80;
      window.scrollTo({
        top: offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video de fondo */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="object-cover w-full h-full"
          style={{ filter: "brightness(0.4)" }}
        >
          <source src="https://sebachuffer.com/material/seba-corea.mp4" type="video/mp4" />
        </video>
        {/* Overlay gradiente */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Contenido principal */}
      <div className="container relative z-10 mx-auto px-4 py-20 md:py-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge animado */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-4 md:mb-6 group hover:bg-white/20 transition-all duration-300"
          >
            <Globe className="w-3 h-3 md:w-4 md:h-4 text-blue-400 group-hover:text-blue-300 transition-colors" />
            <span className="text-xs md:text-sm font-medium text-blue-200 group-hover:text-blue-100 transition-colors">
              Consultor Internacional en IA y Tecnología
            </span>
          </motion.div>

          {/* Título principal */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 md:mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 leading-tight px-4"
          >
            Lidera el Futuro con 
            <span className="block mt-2 pb-1">Inteligencia Artificial</span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto px-4"
          >
            Ayudo a Empresas y Creadores a transformarse, innovar y liderar el futuro
            potenciados por Inteligencia Artificial.
          </motion.p>

          {/* Botones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center px-4"
          >
            <Button
              size="lg"
              onClick={handleConsultaClick}
              className="group relative overflow-hidden bg-white text-black hover:text-white px-6 py-5 md:px-8 md:py-6 text-base md:text-lg font-medium rounded-full transform hover:scale-105 transition-all duration-300 w-full sm:w-auto"
            >
              <span className="relative z-10">Agenda una Consulta</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <Sparkles className="ml-2 h-4 w-4 md:h-5 md:w-5 inline-block group-hover:rotate-12 transition-transform" />
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              onClick={handleServiciosClick}
              className="px-6 py-5 md:px-8 md:py-6 text-base md:text-lg border-white/30 hover:bg-white/10 backdrop-blur-sm rounded-full transform hover:scale-105 transition-all duration-300 w-full sm:w-auto"
            >
              Descubre mis Servicios
              <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Estadísticas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mt-10 md:mt-16 max-w-3xl mx-auto px-4"
          >
            {[
              { label: "Proyectos Exitosos", value: "150+" },
              { label: "Empresas Transformadas", value: "45+" },
              { label: "Alcance Digital", value: "10M+", mobileHidden: true }
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                className={`text-center px-2 md:px-4 group hover:transform hover:scale-105 transition-all duration-300 ${
                  stat.mobileHidden ? 'hidden md:block' : ''
                }`}
                whileHover={{ y: -5 }}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 transition-all">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}