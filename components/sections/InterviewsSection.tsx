"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play, ArrowUpRight, Youtube, Newspaper, X } from "lucide-react";
import React, { useState } from "react";
import Image from "next/image";

const interviews = [
  {
    title: "Inteligencia Artificial y el Futuro del Trabajo",
    description: "Conversación profunda sobre cómo la IA transformará las profesiones del mañana",
    icon: Play,
    platform: "YouTube",
    country: "📺",
    videoId: "cylB9uGr8R4",
    image: "/Medios/Videos/InteligenciaArtificialyElFuturoDelTrabajo.jpg"
  },
  {
    title: "Creatividad Digital y Nuevas Tecnologías",
    description: "Charla sobre la intersección entre creatividad, educación y tecnología",
    icon: Play,
    platform: "YouTube",
    country: "📺",
    videoId: "mIK63lIa5yE",
    image: "/Medios/Videos/CreatividaddigitalYNuevasHerramientas.jpg"
  },
  {
    title: "Emprendimiento e Innovación Tecnológica",
    description: "Experiencias y lecciones sobre crear empresas tech en Latinoamérica",
    icon: Play,
    platform: "YouTube", 
    country: "📺",
    videoId: "S0GgVpnzjsM",
    image: "/Medios/Videos/EmprendimientoEinovacionTegnologica.jpg"
  }
];

export default function InterviewsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const openModal = (videoId: string) => {
    setSelectedVideo(videoId);
    // Prevenir scroll del body cuando el modal está abierto
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedVideo(null);
    // Restaurar scroll del body
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      <section className="relative py-24 overflow-hidden" id="entrevistas">
        <div className="container relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : undefined}
            transition={{ duration: 1 }}
            className="space-y-16"
          >
            {/* Header */}
            <div className="text-center">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : undefined}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500/20 to-pink-500/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 mb-8"
              >
                <Youtube className="w-5 h-5 text-red-400" />
                <span className="text-lg font-semibold text-white">ENTREVISTAS</span>
              </motion.div>
            </div>

            {/* Grid de entrevistas */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {interviews.map((item, index) => (
                <motion.button
                  key={index}
                  onClick={() => openModal(item.videoId)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ delay: index * 0.1 + 0.4 }}
                  className="group block overflow-hidden rounded-2xl bg-black/50 backdrop-blur-xl border border-white/10 hover:border-red-500/50 transition-all duration-300 hover:scale-105 text-left w-full"
                >
                  {/* Imagen de la entrevista */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Overlay con gradiente */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Icono de play prominente */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-red-600/80 backdrop-blur-sm flex items-center justify-center group-hover:bg-red-600/90 transition-colors shadow-lg">
                        <Play className="w-6 h-6 text-white ml-1" fill="white" />
                      </div>
                    </div>

                    {/* País y plataforma en la imagen */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <span className="text-2xl">{item.country}</span>
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-pink-600 flex items-center justify-center">
                        <Youtube className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Contenido de la tarjeta */}
                  <div className="p-6 space-y-4">
                    {/* Header */}
                    <h3 className="font-bold text-red-400 text-sm uppercase tracking-wide">
                      {item.platform}
                    </h3>
                    
                    {/* Título */}
                    <h4 className="text-white font-bold text-lg leading-tight group-hover:text-red-300 transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                    
                    {/* Descripción */}
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                    {/* Footer con CTA */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <span className="text-red-400 text-sm font-medium">
                        Ver entrevista
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-red-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Botón Ver Todas las Entrevistas -> /prensa */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.8 }}
              className="text-center"
            >
              <a
                href="/prensa"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold rounded-full transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-red-500/25"
              >
                <Newspaper className="w-5 h-5" />
                Ver Todas las Entrevistas
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Modal de Video */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Botón de cerrar */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center transition-colors group"
              >
                <X className="w-5 h-5 text-white group-hover:text-red-400 transition-colors" />
              </button>

              {/* Video de YouTube */}
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}