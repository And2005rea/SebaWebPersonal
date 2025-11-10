"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { Building2, Trophy, Globe, Users, Rocket, Lightbulb } from "lucide-react";
import React, { useRef } from "react";

const timeline = [
  {
    year: "2023",
    title: "Conferencia Internacional en Corea",
    description: "Keynote speaker sobre IA y el futuro del trabajo digital",
    icon: Globe,
    image: "https://i.ytimg.com/vi/qGJ5yutqum8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD3zSrIXq8vKaOr2FshIDUx4I3Edw",
    highlights: [
      "Audiencia de más de 1000 líderes empresariales",
      "Tendencias globales en IA y automatización",
      "Networking internacional"
    ]
  },
  {
    year: "2022",
    title: "Expansión de Servicios de Consultoría",
    description: "Desarrollo de metodologías innovadoras para implementación de IA",
    icon: Building2,
    image: "https://static.misionesonline.news/wp-content/uploads/2023/07/Sebastian-Chuffer.1.jpg",
    highlights: [
      "Framework propio de consultoría",
      "Más de 45 empresas transformadas",
      "Resultados medibles y escalables"
    ]
  },
  {
    year: "2021",
    title: "Lanzamiento de Creator Academy",
    description: "Programa de mentoría para creadores digitales",
    icon: Users,
    image: "https://static.misionesonline.news/wp-content/uploads/2023/07/Sebastian-Chuffer.jpg",
    highlights: [
      "500+ creadores capacitados",
      "Metodología única de crecimiento",
      "Comunidad activa de alumni"
    ]
  },
  {
    year: "2020",
    title: "Primeros Proyectos de IA",
    description: "Inicio en consultoría especializada en Inteligencia Artificial",
    icon: Rocket,
    image: "https://i.ytimg.com/vi/KYuviEt78P4/maxresdefault.jpg",
    highlights: [
      "Desarrollo de soluciones personalizadas",
      "Implementación de casos de uso innovadores",
      "Resultados transformadores"
    ]
  }
];

export default function Timeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      ref={containerRef}
      id="trayectoria"
      className="relative py-32 overflow-hidden bg-black"
    >
      {/* Fondo animado */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-b from-violet-900/20 via-black to-black"
      />
      
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(white,transparent_85%)]" />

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
              Mi Trayectoria
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-400 leading-relaxed"
            >
              Un recorrido de innovación, aprendizaje y crecimiento constante
            </motion.p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Línea central */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-purple-500 via-blue-500 to-transparent" />

            {/* Eventos */}
            {timeline.map((event, index) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : undefined}
                transition={{ delay: index * 0.2 }}
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 ${
                  index % 2 === 0 ? 'md:text-right' : 'md:flex-row-reverse'
                }`}
              >
                {/* Contenido */}
                <div className={`space-y-4 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:col-start-2'}`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                      {React.createElement(event.icon, { className: "w-8 h-8 text-white" })}
                    </div>
                    <div>
                      <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                        {event.year}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white">{event.title}</h3>
                  <p className="text-gray-400">{event.description}</p>
                  
                  <ul className="space-y-2">
                    {event.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-300">
                        <Lightbulb className="w-4 h-4 text-purple-400 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Imagen */}
                <div className={`relative h-64 md:h-auto overflow-hidden rounded-2xl ${
                  index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1'
                }`}>
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}