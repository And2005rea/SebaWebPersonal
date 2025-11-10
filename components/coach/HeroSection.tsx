"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Star, Users, Target } from "lucide-react";

export default function HeroSection() {
  const controls = useAnimation();
  
  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    });
  }, [controls]);

  const handleAplicarClick = () => {
    window.scrollTo({ 
      top: document.getElementById('pricing')?.offsetTop || 0, 
      behavior: 'smooth' 
    });
  };

  const handleMasInfoClick = () => {
    window.scrollTo({ 
      top: document.getElementById('benefits')?.offsetTop || 0, 
      behavior: 'smooth' 
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Imagen de fondo */}
      <div className="absolute inset-0 w-full h-full">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full"
          style={{
            backgroundImage: "url('/heroFondos/coach.jpg')",
            filter: "brightness(0.3)",
            maskImage: "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)"
          }}
        />
        
        {/* Overlay gradiente */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-transparent" />
      </div>

      {/* Contenido principal */}
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          className="max-w-5xl mx-auto text-center"
        >
          {/* Badge superior */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
          >
            <Target className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">
              Programa Intensivo de 4 Meses
            </span>
          </motion.div>

          {/* Título principal */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 leading-tight"
          >
            Transforma tu Talento en una{" "}
            <span className="block">Marca Personal Rentable</span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed max-w-4xl mx-auto"
          >
            Coaching intensivo para <span className="text-white font-semibold">creadores</span>, 
            <span className="text-white font-semibold"> profesionales</span> y 
            <span className="text-white font-semibold"> emprendedores</span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}