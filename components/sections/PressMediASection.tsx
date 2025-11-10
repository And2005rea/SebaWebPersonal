"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Play, Newspaper, Radio, ArrowUpRight, Tv, GraduationCap } from "lucide-react";
import React from "react";
import Image from "next/image";

const pressItems = [
  {
    outlet: "C5N",
    title: "¿Qué es y cómo funciona el Metaverso?",
    description: "Explicación técnica sobre realidades inmersivas y tecnologías del futuro",
    icon: Newspaper,
    type: "article",
    country: "🇦🇷",
    link: "https://www.c5n.com/tecnologia/que-es-y-como-funciona-el-metaverso-n16341",
    image: "/Medios/Articulos/Que es y como funciona el metaverso.png"
  },
  {
    outlet: "Clarín",
    title: "Cineastas del Futuro: niños que hacen cine",
    description: "Reportaje sobre educación creativa y nuevas generaciones de realizadores",
    icon: Newspaper,
    type: "article",
    country: "🇦🇷",
    link: "https://www.clarin.com/entremujeres/hogar-y-familia/pelicula-cine-cineastas-ninos_0_oNVfRTLvl.html",
    image: "/Medios/Articulos/Cineastadelfuturo.png"
  },
  {
    outlet: "La Nación",
    title: "Las 10 claves del super ciclo de cambio que aceleró en 2025",
    description: "Análisis sobre transformación digital y tendencias tecnológicas",
    icon: Newspaper,
    type: "article",
    country: "🇦🇷",
    link: "https://www.lanacion.com.ar/economia/las-10-claves-para-entender-el-super-ciclo-de-cambio-que-acelero-en-2025-nid23032025/",
    image: "/Medios/Articulos/los10.png"
  },
  {
    outlet: "Dirigentes Digital",
    title: "Brasil y Argentina diseñan respiradores de bajo coste",
    description: "Cobertura internacional del Proyecto Respirar",
    icon: Newspaper,
    type: "article",
    country: "🇪🇸",
    link: "https://dirigentesdigital.com/mercados/latam/covid19-brasil-y-argentina-disenan-respiradores-de-bajo-coste",
    image: "/Medios/Articulos/BrasilyArgentina.png"
  },
  {
    outlet: "Salzburg Global Seminar",
    title: "Young Cultural Innovators Video Series",
    description: "Innovación cultural y educativa en Latinoamérica",
    icon: Newspaper,
    type: "article",
    country: "🇦🇹",
    link: "https://www.salzburgglobal.org/news/publications/article/young-cultural-innovators-share-their-passions-in-video-series?type=0",
    image: "/Medios/Articulos/youncultural.png"
  },
  {
    outlet: "Atlas of the Future",
    title: "Cineastas del Futuro: Future Filmmakers",
    description: "Proyecto destacado en plataforma global de innovación",
    icon: Newspaper,
    type: "article",
    country: "🌍",
    link: "https://atlasofthefuture.org/es/project/cineastas-del-futuro-future-filmmakers/",
    image: "/Medios/Articulos/Cineastasdelfuturofuture.png"
  }
];

// Componente para icono dinámico
const getIconComponent = (type: string) => {
  switch (type) {
    case "video": return Play;
    case "podcast": return Radio;
    case "academic": return GraduationCap;
    case "tv": return Tv;
    default: return Newspaper;
  }
};

export default function PressMediaSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-24 overflow-hidden" id="prensa-medios">
      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="text-center max-w-4xl mx-auto">
            <motion.h2
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-5xl font-black mb-6 text-white"
            >
              PRENSA Y MEDIOS
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-400 leading-relaxed mb-8"
            >
              Apariciones, entrevistas y colaboraciones en medios nacionales e internacionales
            </motion.p>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : undefined}
              transition={{ delay: 0.6 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10"
            >
              <Newspaper className="w-5 h-5 text-purple-400" />
              <span className="text-lg font-semibold text-white">PRENSA</span>
            </motion.div>
          </div>

          {/* Grid de apariciones */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pressItems.map((item, index) => {
              const IconComponent = getIconComponent(item.type);
              
              return (
                <motion.a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ delay: index * 0.1 + 0.8 }}
                  className="group block overflow-hidden rounded-2xl bg-black/50 backdrop-blur-xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
                >
                  {/* Imagen del artículo */}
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

                    {/* Icono de play para videos */}
                    {item.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                          <Play className="w-6 h-6 text-white ml-1" fill="white" />
                        </div>
                      </div>
                    )}

                    {/* País y outlet en la imagen */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <span className="text-2xl">{item.country}</span>
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                        <IconComponent className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Contenido de la tarjeta */}
                  <div className="p-6 space-y-4">
                    {/* Header */}
                    <h3 className="font-bold text-purple-400 text-sm uppercase tracking-wide">
                      {item.outlet}
                    </h3>
                    
                    {/* Título */}
                    <h4 className="text-white font-bold text-lg leading-tight group-hover:text-purple-300 transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                    
                    {/* Descripción */}
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                    {/* Footer con CTA */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <span className="text-purple-400 text-sm font-medium">
                        Leer artículo
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* Botón Ver Todas las Apariciones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.4 }}
            className="text-center"
          >
            <a
              href="/prensa"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-full transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-purple-500/25"
            >
              <Newspaper className="w-5 h-5" />
              Ver Todas las Apariciones
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}