"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FileText, ArrowUpRight, BookOpen } from "lucide-react";
import React from "react";

const articles = [
  {
    title: "Borré las redes y desaparecí: esto aprendí",
    description: "Reflexión personal sobre el detox digital y sus impactos en la productividad",
    icon: FileText,
    platform: "Substack",
    country: "✍️",
    link: "https://sebachuffer.substack.com/p/borre-las-redes-y-desapareci-esto",
    category: "Artículo"
  },
  {
    title: "La validez del punto de vista religioso",
    description: "Análisis sobre espiritualidad, tecnología y perspectivas de vida",
    icon: FileText,
    platform: "Substack",
    country: "✍️",
    link: "https://sebachuffer.substack.com/p/la-validez-del-punto-de-vista-religioso",
    category: "Artículo"
  },
  {
    title: "Navegando entre el orden y el caos",
    description: "Reflexiones sobre encontrar equilibrio en un mundo acelerado",
    icon: FileText,
    platform: "Substack",
    country: "✍️", 
    link: "https://sebachuffer.substack.com/p/navegando-entre-el-orden-y-el-caos",
    category: "Artículo"
  }
];

export default function ArticlesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-24 overflow-hidden" id="articulos">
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
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 mb-8"
            >
              <BookOpen className="w-5 h-5 text-blue-400" />
              <span className="text-lg font-semibold text-white">ARTÍCULOS SEBA</span>
            </motion.div>
          </div>

          {/* Grid de artículos */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.1 + 0.4 }}
                className="group block p-6 rounded-2xl bg-black/50 backdrop-blur-xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <FileText className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-2xl">{item.country}</span>
                    </div>
                    <div className="px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-400/30 text-blue-300">
                      {item.category}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-bold text-blue-400 text-sm uppercase tracking-wide">
                      {item.platform}
                    </h3>
                    <h4 className="text-white font-bold text-lg leading-tight group-hover:text-blue-300 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <span className="text-blue-400 text-sm font-medium">
                      Leer artículo
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Botón Ver Todo el Contenido -> /contenido */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <a
              href="/contenido"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-semibold rounded-full transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-blue-500/25"
            >
              <BookOpen className="w-5 h-5" />
              Ver Todo el Contenido
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}