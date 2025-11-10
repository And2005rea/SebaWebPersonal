"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { Play, Quote, Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "María González",
    role: "Creadora de Contenido Digital",
    image: "/testimonials/maria.jpg",
    videoThumbnail: "/images/video-testimonial-1.jpg",
    videoUrl: "https://youtu.be/jSzq_cp1Cmw?si=i45mQBZ7rD6mqE1k",
    quote: "El programa transformó mi forma de crear contenido. Pasé de 1,000 a 100,000 seguidores en 6 meses.",
    stats: {
      followers: "+100K",
      engagement: "+280%"
    }
  },
  {
    name: "Carlos Rodríguez",
    role: "Coach de Negocios",
    image: "/testimonials/carlos.jpg",
    videoThumbnail: "/images/video-testimonial-2.jpg",
    videoUrl: "https://youtu.be/jSzq_cp1Cmw?si=i45mQBZ7rD6mqE1k",
    quote: "Gracias al programa, pude monetizar mi audiencia y crear un negocio sostenible.",
    stats: {
      revenue: "+300%",
      clients: "+150%"
    }
    },
      {
    name: "Ernesto Davila",
    role: "Empresario",
    image: "/testimonials/carlos.jpg",
    videoThumbnail: "/images/video-testimonial-3.jpg",
    videoUrl: "https://youtu.be/jSzq_cp1Cmw?si=i45mQBZ7rD6mqE1k",
    quote: "Gracias al programa, pude monetizar mi audiencia y crear un negocio sostenible.",
    stats: {
      revenue: "+300%",
      clients: "+150%"
    }
  },
  // Puedes agregar más testimonios aquí
];

export function VideoTestimonialsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  return (
    <section className="relative py-32 overflow-hidden" id="testimonios">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/20 to-black" />
      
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
              Historias de Éxito
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Descubre cómo otros creadores han transformado su presencia digital
            </motion.p>
          </div>

          {/* Video Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.2 + 0.4 }}
                className="group"
              >
                <div className="relative bg-black/50 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-500">
                  {/* Video Thumbnail */}
                  <div 
                    className="relative aspect-video cursor-pointer"
                    onClick={() => setActiveVideo(index)}
                  >
                    <Image
                      src={testimonial.videoThumbnail}
                      alt={`Testimonio de ${testimonial.name}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-white fill-current" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {testimonial.name}
                        </h3>
                        <p className="text-sm text-gray-400">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>

                    <blockquote className="text-gray-300 italic">
                      <Quote className="w-4 h-4 text-purple-400 inline-block mr-2" />
                      {testimonial.quote}
                    </blockquote>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                      {Object.entries(testimonial.stats).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-2xl font-bold text-white mb-1">
                            {value}
                          </div>
                          <div className="text-sm text-gray-400 capitalize">
                            {key}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      {activeVideo !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
          onClick={() => setActiveVideo(null)}
        >
          <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden">
            <iframe
              src={testimonials[activeVideo].videoUrl}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </motion.div>
      )}
    </section>
  );
}