"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { ExternalLink, Play, Newspaper, Radio, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import React, { useRef } from "react";

const pressItems = [
  {
    type: "video",
    icon: Play,
    title: "El Futuro del Trabajo Digital",
    media: "Tech Conference Korea 2023",
    description: "Keynote sobre el impacto de la IA en el futuro del trabajo",
    image: "/Medios/Videos/InteligenciaArtificialyElFuturoDelTrabajo.jpg",
    link: "https://youtube.com/watch?v=..."
  },
  {
    type: "article",
    icon: Newspaper,
    title: "IA y Transformación Digital",
    media: "Digital Business Magazine",
    description: "Entrevista sobre innovación y tecnología emergente",
    image: "/Medios/Articulos/los10.png",
    link: "https://magazine.com/article..."
  },
  {
    type: "podcast",
    icon: Radio,
    title: "Creadores en la Era de la IA",
    media: "Tech & Business Podcast",
    description: "Debate sobre el futuro del contenido digital",
    image: "/Medios/Videos/CreatividaddigitalYNuevasHerramientas.jpg",
    link: "https://spotify.com/episode..."
  }
];

// Componentes de iconos de redes sociales
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const featuredLinks = [
  {
    title: "LinkedIn",
    followers: "15K+",
    icon: LinkedInIcon,
    link: "https://linkedin.com/in/sebachuffer",
    hoverColor: "hover:text-blue-400",
    bgColor: "hover:bg-blue-500/10"
  },
  {
    title: "Twitter",
    followers: "10K+",
    icon: TwitterIcon,
    link: "https://twitter.com/sebachuffer",
    hoverColor: "hover:text-gray-100",
    bgColor: "hover:bg-gray-500/10"
  },
  {
    title: "Instagram",
    followers: "20K+",
    icon: InstagramIcon,
    link: "https://instagram.com/sebachuffer",
    hoverColor: "hover:text-pink-400",
    bgColor: "hover:bg-pink-500/10"
  },
  {
    title: "YouTube",
    followers: "5K+",
    icon: YouTubeIcon,
    link: "https://www.youtube.com/@SebastianChuffer",
    hoverColor: "hover:text-red-400",
    bgColor: "hover:bg-red-500/10"
  }
];

export default function Press() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      ref={containerRef}
      id="prensa"
      className="relative py-32 overflow-hidden"
    >
      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-20"
        >
          {/* Encabezado */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Medios & Prensa
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-400 leading-relaxed"
            >
              Compartiendo experiencias y conocimiento en diferentes plataformas
            </motion.p>
          </div>

          {/* Grid de items */}
          <div className="grid md:grid-cols-3 gap-8">
            {pressItems.map((item, index) => (
              <motion.a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.2 }}
                className="group relative block"
              >
                <div className="relative aspect-video overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Icono flotante */}
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    {React.createElement(item.icon, { className: "w-6 h-6 text-white" })}
                  </div>

                  {/* Contenido */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-sm font-medium text-purple-400 mb-2 block">
                        {item.media}
                      </span>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {item.description}
                      </p>
                      <span className="inline-flex items-center text-purple-400 text-sm font-medium">
                        Ver más
                        <ArrowUpRight className="ml-2 w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Enlaces destacados con logos */}
          <div className="mt-20">
            <motion.h3
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.4 }}
              className="text-2xl font-bold text-white text-center mb-10"
            >
              Sígueme en las Redes
            </motion.h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {featuredLinks.map((link, index) => (
                <motion.a
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={link.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className={`group flex flex-col items-center justify-center p-6 rounded-xl bg-white/5 ${link.bgColor} transition-all duration-300 hover:scale-105`}
                >
                  <div className={`w-12 h-12 mb-4 text-gray-400 ${link.hoverColor} transition-colors duration-300`}>
                    <link.icon className="w-full h-full" />
                  </div>
                  <div className="text-center">
                    <span className="text-white font-semibold block">{link.title}</span>
                    <span className="text-gray-400 text-sm">{link.followers}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-purple-400 transform opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 mt-2" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}