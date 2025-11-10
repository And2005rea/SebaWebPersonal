"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowLeft, ArrowRight, Quote, Star, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    text: "Seba nos ayudó a aterrizar la IA con una claridad que transformó nuestra estrategia empresarial",
    author: "María González",
    company: "Startup Fintech",
    role: "CEO",
    gradient: "from-blue-500/80 via-cyan-500/70 to-teal-500/80",
    accent: "border-cyan-400/50",
    hover: "group-hover:border-cyan-300/70"
  },
  {
    text: "Combina visión estratégica y herramientas concretas, sin humo ni tecnicismos innecesarios",
    author: "Carlos Mendoza",
    company: "Multinacional",
    role: "Director de Innovación",
    gradient: "from-purple-500/80 via-violet-500/70 to-indigo-500/80",
    accent: "border-purple-400/50",
    hover: "group-hover:border-purple-300/70"
  },
  {
    text: "Después de trabajar con él, cambiamos nuestra forma de pensar y operar",
    author: "Ana Rodriguez",
    company: "Agencia Digital",
    role: "Founder & CEO",
    gradient: "from-emerald-500/80 via-green-500/70 to-teal-500/80",
    accent: "border-emerald-400/50",
    hover: "group-hover:border-emerald-300/70"
  },
  {
    text: "Una charla que no solo inspira: cambia la forma de pensar. Seba logró que equipos técnicos y creativos encontraran puntos en común",
    author: "Roberto Silva",
    company: "Conferencia Internacional Tech",
    role: "Event Director",
    gradient: "from-orange-500/80 via-amber-500/70 to-yellow-500/80",
    accent: "border-orange-400/50",
    hover: "group-hover:border-orange-300/70"
  },
  {
    text: "De 1K a 100K seguidores en 6 meses aplicando su metodología. El ROI se pagó solo",
    author: "Lucia Morales",
    company: "Marca Personal",
    role: "Content Creator",
    gradient: "from-pink-500/80 via-rose-500/70 to-red-500/80",
    accent: "border-pink-400/50",
    hover: "group-hover:border-pink-300/70"
  },
  {
    text: "Seba me ayudó a encontrar mi voz auténtica y crear sistemas que me permiten ser consistente sin agotarme",
    author: "Diego Fernández",
    company: "EdTech Startup",
    role: "Founder & CEO",
    gradient: "from-blue-600/80 via-indigo-500/70 to-purple-500/80",
    accent: "border-indigo-400/50",
    hover: "group-hover:border-indigo-300/70"
  },
  {
    text: "Su capacidad para explicar conceptos complejos de forma simple es extraordinaria. Nuestro equipo ahora habla el mismo idioma",
    author: "Patricia Ruiz",
    company: "Consultora Tech",
    role: "Managing Partner",
    gradient: "from-teal-500/80 via-cyan-500/70 to-blue-500/80",
    accent: "border-teal-400/50",
    hover: "group-hover:border-teal-300/70"
  },
  {
    text: "En 3 meses logramos lo que no pudimos en 2 años. Su metodología de implementación es brutalmente efectiva",
    author: "Alejandro Castro",
    company: "E-commerce",
    role: "CTO",
    gradient: "from-violet-500/80 via-purple-500/70 to-fuchsia-500/80",
    accent: "border-violet-400/50",
    hover: "group-hover:border-violet-300/70"
  },
  {
    text: "No es solo un consultor, es un catalizador de transformación. Cambió la mentalidad de toda la organización",
    author: "Gabriela Herrera",
    company: "ONG Internacional",
    role: "Directora Ejecutiva",
    gradient: "from-green-500/80 via-emerald-500/70 to-cyan-500/80",
    accent: "border-green-400/50",
    hover: "group-hover:border-green-300/70"
  }
];

export default function TestimonialsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialsPerView = 3;
  const totalPages = Math.ceil(testimonials.length / testimonialsPerView);

  const nextTestimonials = () => {
    setCurrentIndex((prev) => {
      const currentPage = Math.floor(prev / testimonialsPerView);
      const nextPage = (currentPage + 1) % totalPages;
      return nextPage * testimonialsPerView;
    });
  };

  const prevTestimonials = () => {
    setCurrentIndex((prev) => {
      const currentPage = Math.floor(prev / testimonialsPerView);
      const prevPage = currentPage === 0 ? totalPages - 1 : currentPage - 1;
      return prevPage * testimonialsPerView;
    });
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + testimonialsPerView);

  return (
    <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Fondo animado con partículas de color */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: "2s"}}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-gradient-to-r from-emerald-500/30 to-teal-500/30 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: "4s"}}></div>
      </div>

      <div className="container relative z-10 px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-12 md:space-y-16"
        >
          {/* Header - SIN ESTRELLAS SPARKLES */}
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="mb-4 md:mb-6"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent">
                Testimonios
              </h2>
            </motion.div>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed px-4"
            >
              Historias reales de transformación y crecimiento
            </motion.p>
          </div>

          {/* Testimonials Grid */}
          <div className="relative">
            <motion.div 
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {visibleTestimonials.map((testimonial, index) => (
                <motion.div
                  key={`${currentIndex}-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ delay: index * 0.1 + 0.4 }}
                  className="group relative"
                >
                  {/* Halo de color */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-all duration-500 transform group-hover:scale-110`}></div>
                  
                  {/* Burbuja de mensaje */}
                  <div className={`relative bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-md border ${testimonial.accent} ${testimonial.hover} rounded-2xl rounded-br-sm p-6 md:p-8 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-current/20 group-hover:transform group-hover:-translate-y-2`}>
                    
                    {/* Cola del mensaje con gradiente */}
                    <div className={`absolute -bottom-1 right-6 w-4 h-4 bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-r border-b ${testimonial.accent} ${testimonial.hover} transform rotate-45 rounded-sm transition-all duration-500`}></div>
                    
                    {/* Icono de comillas animado */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={inView ? { scale: 1, rotate: 0 } : undefined}
                      transition={{ delay: index * 0.1 + 0.6, type: "spring", stiffness: 200 }}
                      className={`absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Quote className="w-4 h-4 text-white" />
                    </motion.div>
                    
                    {/* Contenido del testimonio */}
                    <div className="relative z-10 space-y-4 md:space-y-6">
                      <blockquote className="text-gray-100 text-base md:text-lg lg:text-xl leading-relaxed group-hover:text-white transition-colors font-normal italic pt-4">
                        {testimonial.text}
                      </blockquote>

                      {/* Información del cliente */}
                      <div className={`pt-4 border-t ${testimonial.accent}`}>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={inView ? { opacity: 1, scale: 1 } : undefined}
                              transition={{ delay: index * 0.1 + 0.8 + i * 0.1 }}
                            >
                              <Star className="w-3 h-3 md:w-4 md:h-4 text-yellow-400 fill-current" />
                            </motion.div>
                          ))}
                        </div>
                        <h4 className="text-white font-bold text-base md:text-lg mb-1">
                          {testimonial.author}
                        </h4>
                        <p className="text-slate-200 text-sm md:text-base font-medium mb-1">
                          {testimonial.role}
                        </p>
                        <p className="text-slate-300 text-xs md:text-sm">
                          {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Navigation mejorada */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : undefined}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-center gap-3 md:gap-4 mt-8 md:mt-12"
            >
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonials}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-slate-700/80 to-slate-800/80 border-cyan-400/50 hover:border-cyan-300/70 text-white hover:from-cyan-600/80 hover:to-blue-600/80 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-110"
              >
                <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
              </Button>

              <div className="flex gap-2">
                {Array.from({ length: Math.ceil(testimonials.length / testimonialsPerView) }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index * testimonialsPerView)}
                    className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                      Math.floor(currentIndex / testimonialsPerView) === index
                        ? "bg-gradient-to-r from-cyan-400 to-blue-400 shadow-lg shadow-cyan-500/50 scale-125"
                        : "bg-slate-600/50 hover:bg-gradient-to-r hover:from-purple-400/50 hover:to-pink-400/50 hover:scale-110"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonials}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-slate-700/80 to-slate-800/80 border-cyan-400/50 hover:border-cyan-300/70 text-white hover:from-cyan-600/80 hover:to-blue-600/80 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-110"
              >
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </motion.div>
          </div>

          {/* Stats and CTA mejorado */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1 }}
            className="text-center space-y-6 md:space-y-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8 max-w-3xl mx-auto">
              {[
                { value: "98%", label: "Satisfacción", gradient: "from-green-400 to-emerald-400" },
                { value: "300%", label: "ROI Promedio", gradient: "from-blue-400 to-cyan-400" },
                { value: "30 días", label: "Primeros resultados", gradient: "from-purple-400 to-pink-400" },
                { value: "+50", label: "Proyectos exitosos", gradient: "from-orange-400 to-yellow-400" }
              ].map((stat, index) => (
                <motion.div 
                  key={stat.label} 
                  className="text-center group cursor-default"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : undefined}
                  transition={{ delay: 1.2 + index * 0.1 }}
                >
                  <div className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1 group-hover:scale-110 transition-transform duration-300`}>
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-xs md:text-sm group-hover:text-gray-300 transition-colors">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="max-w-2xl mx-auto px-4">
              <p className="text-base md:text-lg text-gray-300 mb-6">
                Únete a empresarios y creadores que ya están transformando 
                sus negocios con inteligencia artificial.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="relative bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 hover:from-cyan-500 hover:via-blue-500 hover:to-purple-500 text-white px-6 py-5 md:px-8 md:py-6 text-base md:text-lg rounded-full transition-all duration-500 border border-cyan-400/50 hover:border-cyan-300/70 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/25 overflow-hidden group w-full sm:w-auto"
                  onClick={() => {
                    const element = document.getElementById("contacto");
                    element?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {/* Efecto de brillo animado */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Comenzar mi transformación
                    <Sparkles className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
                  </span>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}