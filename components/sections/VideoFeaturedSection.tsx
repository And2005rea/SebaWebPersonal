"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play, Award, Globe, Users, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";

export default function VideoFeaturedSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(null);

  const handleVideoPlay = () => {
    if (videoElement) {
      if (isVideoPlaying) {
        videoElement.pause();
      } else {
        videoElement.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const videoStats = [
    {
      icon: Globe,
      value: "500+",
      label: "Asistentes internacionales"
    },
    {
      icon: Users,
      value: "30",
      label: "Países representados"
    },
    {
      icon: Award,
      value: "Top 3",
      label: "Charlas mejor evaluadas"
    }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-black to-black" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(white,transparent_85%)] opacity-20" />

      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Award className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-300">
                Conferencia Internacional Destacada
              </span>
            </motion.div>

            <motion.h2
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Video Destacado
            </motion.h2>
            
            <motion.div
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              <h3 className="text-2xl font-bold text-white">
                Better Together Challenge - Corea del Sur
              </h3>
              <p className="text-lg text-gray-400">
                "Creatividad, tecnología y el futuro de la educación"
              </p>
            </motion.div>
          </div>

          {/* Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.6 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer"
                 onClick={handleVideoPlay}>
              
              {/* Video */}
              <video
                ref={setVideoElement}
                className="w-full h-full object-cover"
                poster="https://static.misionesonline.news/wp-content/uploads/2023/07/Sebastian-Chuffer.1.jpg"
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
                onEnded={() => setIsVideoPlaying(false)}
              >
                <source src="https://sebachuffer.com/material/seba-corea.mp4" type="video/mp4" />
              </video>

              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${
                isVideoPlaying ? 'opacity-0' : 'opacity-100'
              }`} />

              {/* Play button */}
              {!isVideoPlaying && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-2xl group-hover:bg-white transition-colors">
                    <Play className="w-8 h-8 text-black ml-1" fill="currentColor" />
                  </div>
                </motion.div>
              )}

              {/* Video info overlay */}
              <div className={`absolute bottom-0 left-0 right-0 p-6 transition-opacity duration-300 ${
                isVideoPlaying ? 'opacity-0' : 'opacity-100'
              }`}>
                <div className="flex items-end justify-between">
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">
                      Keynote Internacional
                    </h4>
                    <p className="text-gray-300 text-sm">
                      Seúl, Corea del Sur • 45 minutos
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                  >
                    Ver completo
                    <ArrowUpRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Video controls info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : undefined}
              transition={{ delay: 0.8 }}
              className="mt-4 text-center"
            >
              <p className="text-gray-500 text-sm">
                Haz clic en el video para reproducir • Duración: 45 minutos
              </p>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            {videoStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: 1.1 + index * 0.1 }}
                className="text-center group"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-500/30 transition-colors">
                  <stat.icon className="w-6 h-6 text-purple-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Impact section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.3 }}
            className="max-w-3xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-white/10"
          >
            <h4 className="text-xl font-bold text-white mb-4">
              Impacto de la Conferencia
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">15 nuevas colaboraciones</p>
                  <p className="text-gray-400 text-sm">Proyectos internacionales iniciados</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Network global expandido</p>
                  <p className="text-gray-400 text-sm">Conexiones en 30+ países</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}