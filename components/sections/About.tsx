"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { Brain, Users, Globe, Rocket, Sparkles, Target } from "lucide-react";
import React from "react";

const achievements = [
  {
    icon: Brain,
    title: "Proyectos de IA",
    value: "45+",
    description: "Implementaciones exitosas"
  },
  {
    icon: Users,
    title: "Creadores",
    value: "500+",
    description: "Mentoreados"
  },
  {
    icon: Globe,
    title: "Países",
    value: "12+",
    description: "Alcance global"
  }
];

const highlights = [
  {
    title: "Innovación Tecnológica",
    description: "Líder en implementación de soluciones de IA y transformación digital para empresas y organizaciones. Especializado en desarrollar estrategias que combinan tecnología de vanguardia con objetivos de negocio.",
    image: "https://static.misionesonline.news/wp-content/uploads/2023/07/Sebastian-Chuffer-en-el-Incade.jpeg",
    stats: {
      label: "Proyectos Exitosos",
      value: "45+"
    }
  },
  {
    title: "Mentoría de Creadores",
    description: "Desarrollo de metodologías únicas para el crecimiento sostenible de creadores digitales. Enfoque en monetización, escalabilidad y construcción de marca personal.",
    image: "https://sebachuffer.com/material/seba-foto7.jpg",
    stats: {
      label: "Creadores Impactados",
      value: "500+"
    }
  },
  {
    title: "Speaker Internacional",
    description: "Conferenciante en eventos globales sobre IA, innovación y el futuro del trabajo digital. Compartiendo conocimiento y experiencias en escenarios internacionales.",
    image: "https://sebachuffer.com/material/seba-foto6.jpg",
    stats: {
      label: "Conferencias",
      value: "20+"
    }
  }
];

const experiences = [
  {
    year: "2023",
    title: "Keynote Speaker en Corea",
    description: "Presentación sobre el futuro de la IA y la innovación digital"
  },
  {
    year: "2022",
    title: "Premio en Salzburgo",
    description: "Reconocimiento internacional por contribuciones a la innovación"
  },
  {
    year: "2021",
    title: "Lanzamiento Creator Academy",
    description: "Programa de mentoría para creadores digitales"
  }
];

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="sobre-mi" className="relative py-32 overflow-hidden bg-black">
      {/* Fondo con gradiente y efecto de grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-black to-black" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(white,transparent_85%)]" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          ref={ref}
          className="space-y-24"
        >
          {/* Encabezado */}
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-300">
                Innovación & Tecnología
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Transformando el Futuro Digital
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Combino tecnología de vanguardia con estrategias creativas para 
              impulsar la innovación y el crecimiento en la era digital.
            </motion.p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mb-4">
                    {React.createElement(stat.icon, { 
                      className: "w-6 h-6 text-white" 
                    })}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-4xl font-bold text-white">
                      {stat.value}
                    </h3>
                    <p className="text-lg text-purple-300">
                      {stat.title}
                    </p>
                    <p className="text-gray-400">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Highlights */}
          <div className="space-y-24">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.2, duration: 0.8 }}
                className={`flex flex-col md:flex-row gap-12 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1 space-y-6">
                  <h3 className="text-3xl font-bold text-white">
                    {highlight.title}
                  </h3>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    {highlight.description}
                  </p>
                  <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 inline-block">
                    <p className="text-sm text-purple-300">
                      {highlight.stats.label}
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {highlight.stats.value}
                    </p>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="relative aspect-video rounded-2xl overflow-hidden group">
                    <Image
                      src={highlight.image}
                      alt={highlight.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Timeline */}
          <div className="max-w-3xl mx-auto">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-3xl font-bold text-white text-center mb-12"
            >
              Hitos Destacados
            </motion.h3>

            <div className="space-y-8">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.8 }}
                  className="relative pl-8 pb-8 border-l-2 border-purple-500/30 last:pb-0"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500" />
                  <span className="text-sm text-purple-400">
                    {experience.year}
                  </span>
                  <h4 className="text-xl font-bold text-white mt-1 mb-2">
                    {experience.title}
                  </h4>
                  <p className="text-gray-400">
                    {experience.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Final */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-center"
          >
            <p className="text-2xl text-gray-300 max-w-2xl mx-auto">
              Combinando innovación tecnológica con estrategia creativa para impulsar 
              el futuro digital de empresas y creadores.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}