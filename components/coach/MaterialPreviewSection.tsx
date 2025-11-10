// components/coach/MaterialPreviewSection.tsx
"use client";

import React from 'react';
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { 
  FileText, 
  Book, 
  Wrench, 
  Layout,
  Check,
  Download,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const resources = [
  {
    title: "Templates de Contenido",
    description: "Plantillas optimizadas para diferentes plataformas y formatos",
    icon: Layout,
    preview: "/program/resources/template-1.png",
    items: [
      "Template de guiones para video",
      "Estructura de posts virales",
      "Calendario editorial",
      "Plan de monetización"
    ]
  },
  {
    title: "Guías Prácticas",
    description: "Documentos paso a paso para implementar estrategias probadas",
    icon: Book,
    preview: "/program/resources/template-2.png",
    items: [
      "Growth Hacking Guide",
      "Manual de Personal Branding",
      "Estrategia de Monetización",
      "Optimización de Perfiles"
    ]
  },
  {
    title: "Herramientas Premium",
    description: "Acceso a software y recursos exclusivos",
    icon: Wrench,
    preview: "/program/resources/tools.png",
    items: [
      "Suite de edición de video",
      "Herramientas de analytics",
      "Templates de diseño",
      "Recursos de productividad"
    ]
  }
];

const previewModules = [
  {
    title: "Módulo 1: Fundamentos",
    preview: "/program/preview-1.jpg",
    description: "Introducción a la creación de contenido estratégico",
    duration: "2 semanas",
    completed: "4 horas de video",
    resources: "12 recursos descargables"
  },
  {
    title: "Módulo 2: Estrategia",
    preview: "/program/preview-2.jpg",
    description: "Desarrollo de tu plan de contenido personalizado",
    duration: "2 semanas",
    completed: "5 horas de video",
    resources: "15 recursos descargables"
  }
];

export function MaterialPreviewSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-32 overflow-hidden" id="material">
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
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : undefined}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full mb-6"
            >
              <FileText className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-200">
                Recursos Premium
              </span>
            </motion.div>

            <motion.h2
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Material Exclusivo
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Accede a recursos premium y herramientas diseñadas para optimizar tu crecimiento
            </motion.p>
          </div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.2 + 0.5 }}
                className="group"
              >
                <div className="h-full bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 overflow-hidden">
                  {/* Preview Image */}
                  <div className="relative aspect-video">
                    <Image
                      src={resource.preview}
                      alt={resource.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <resource.icon className="w-6 h-6 text-purple-400" />
                      <h3 className="text-xl font-bold text-white">
                        {resource.title}
                      </h3>
                    </div>

                    <p className="text-gray-400 mb-6">
                      {resource.description}
                    </p>

                    <ul className="space-y-3">
                      {resource.items.map((item, i) => (
                        <li 
                          key={i}
                          className="flex items-center gap-3 text-gray-300"
                        >
                          <Check className="w-5 h-5 text-purple-400 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Preview Modules */}
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">
                Vista Previa de Módulos
              </h3>
              <p className="text-gray-400">
                Explora el contenido del programa
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {previewModules.map((module, index) => (
                <motion.div
                  key={module.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : undefined}
                  transition={{ delay: index * 0.2 + 0.7 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                  
                  <div className="relative bg-black/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 overflow-hidden">
                    <div className="relative aspect-video">
                      <Image
                        src={module.preview}
                        alt={module.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                      
                      <div className="absolute bottom-4 left-4 right-4">
                        <h4 className="text-xl font-bold text-white mb-2">
                          {module.title}
                        </h4>
                        <p className="text-gray-300">
                          {module.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-sm text-gray-400">Duración</p>
                          <p className="text-white font-medium">{module.duration}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Video</p>
                          <p className="text-white font-medium">{module.completed}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-400">Recursos</p>
                          <p className="text-white font-medium">{module.resources}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.9 }}
              className="text-center mt-12"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg rounded-full group"
                onClick={() => window.location.href = "#pricing"}
              >
                Accede a Todo el Material
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}