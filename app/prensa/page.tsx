"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Play, Newspaper, Radio, ArrowUpRight, Tv, GraduationCap, Mic, X } from "lucide-react";
import React, { useState } from "react";
import Image from "next/image";

const pressItems = [
  {
    outlet: "La Nación",
    title: "Las 10 claves del super ciclo de cambio que aceleró en 2025",
    description: "Análisis profundo sobre transformación digital y las tendencias tecnológicas que están redefiniendo el panorama empresarial",
    icon: Newspaper,
    type: "article",
    country: "🇦🇷",
    link: "https://www.lanacion.com.ar/economia/las-10-claves-para-entender-el-super-ciclo-de-cambio-que-acelero-en-2025-nid23032025/",
    image: "/Medios/Articulos/los10.png"
  },
  {
    outlet: "C5N",
    title: "¿Qué es y cómo funciona el Metaverso?",
    description: "Explicación técnica sobre realidades inmersivas y las tecnologías que están construyendo el futuro digital",
    icon: Tv,
    type: "video",
    country: "🇦🇷",
    link: "https://www.c5n.com/tecnologia/que-es-y-como-funciona-el-metaverso-n16341",
    image: "/Medios/Articulos/Que es y como funciona el metaverso.png"
  },
  {
    outlet: "Clarín",
    title: "Cineastas del Futuro: niños que hacen cine",
    description: "Reportaje sobre educación creativa y la nueva generación de realizadores audiovisuales",
    icon: Newspaper,
    type: "article",
    country: "🇦🇷",
    link: "https://www.clarin.com/entremujeres/hogar-y-familia/pelicula-cine-cineastas-ninos_0_oNVfRTLvl.html",
    image: "/Medios/Articulos/Cineastadelfuturo.png"
  },
  {
    outlet: "iProfesional",
    title: "Proyectos tecnológicos solidarios durante la pandemia",
    description: "Cobertura sobre el Proyecto Respirar y el desarrollo de tecnología médica de bajo costo",
    icon: Newspaper,
    type: "article",
    country: "🇦🇷",
    link: "https://www.iprofesional.com/tecnologia/312089-respiradores-hay-proyectos-para-producir-en-fabricas-y-plantas-automotrices",
    image: "/Medios/Articulos/ProyectosTecnologicosSolidarios.png"
  },
  {
    outlet: "Sobre Tiza",
    title: "De Bogotá a Buenos Aires: compartiendo experiencias educativas",
    description: "Innovación en educación y el impacto de nuevas metodologías de aprendizaje",
    icon: Newspaper,
    type: "article",
    country: "🇦🇷",
    link: "https://www.sobretiza.com.ar/2022/03/08/de-bogota-a-buenos-aires-compartiendo-experiencias-educativas/",
    image: "/Medios/Articulos/DeBogotaaBuenosAires.png"
  },
  {
    outlet: "UBA",
    title: "Solidaridad en tiempos de coronavirus",
    description: "Proyectos tecnológicos con impacto social durante la pandemia",
    icon: Newspaper,
    type: "article",
    country: "🇦🇷",
    link: "http://anccom.sociales.uba.ar/2020/04/08/solidaridad-en-tiempos-de-coronavirus/",
    image: "/Medios/Articulos/SolidaridadEnTiempodeCoronavirus.png"
  },
  {
    outlet: "Ridyn",
    title: "¿Cómo se forman los cineastas del futuro?",
    description: "Metodologías innovadoras para la educación audiovisual de nuevas generaciones",
    icon: Newspaper,
    type: "article",
    country: "🇦🇷",
    link: "https://ridyn.com/como-se-forman-los-cineastas-del-futuro/",
    image: "/Medios/Articulos/ComoseFormanLosCineastasDelFuturo.png"
  },
  {
    outlet: "Dirigentes Digital",
    title: "Brasil y Argentina diseñan respiradores de bajo coste",
    description: "Cobertura internacional del Proyecto Respirar y su impacto en la región",
    icon: Newspaper,
    type: "article",
    country: "🇪🇸",
    link: "https://dirigentesdigital.com/mercados/latam/covid19-brasil-y-argentina-disenan-respiradores-de-bajo-coste",
    image: "/Medios/Articulos/BrasilyArgentina.png"
  },
  {
    outlet: "Salzburg Global Seminar",
    title: "Young Cultural Innovators Video Series",
    description: "Innovación cultural y educativa destacada en programa internacional",
    icon: Play,
    type: "video",
    country: "🇦🇹",
    link: "https://www.salzburgglobal.org/news/publications/article/young-cultural-innovators-share-their-passions-in-video-series?type=0",
    image: "/Medios/Articulos/youncultural.png"
  },
  {
    outlet: "Atlas of the Future",
    title: "Cineastas del Futuro: Future Filmmakers",
    description: "Proyecto destacado en plataforma global de innovación educativa",
    icon: Newspaper,
    type: "article",
    country: "🌍",
    link: "https://atlasofthefuture.org/es/project/cineastas-del-futuro-future-filmmakers/",
    image: "/Medios/Articulos/Cineastasdelfuturofuture.png"
  },
  {
    outlet: "UBP Córdoba",
    title: "El metaverso y su potencialidad para el desarrollo económico",
    description: "Paper académico sobre realidades inmersivas y oportunidades económicas",
    icon: GraduationCap,
    type: "academic",
    country: "🇦🇷",
    link: "https://www.ubp.edu.ar/tecnologia/el-metaverso-y-su-potencialidad-para-el-desarrollo-economico/",
    image: "/Medios/Articulos/ElMetaversoYSuPotenciaParaElDesarrolloEconomico.png"
  },
  {
    outlet: "Emprende365 Podcast",
    title: "Innovación y Emprendimiento con IA",
    description: "Conversación sobre el futuro del trabajo creativo y la inteligencia artificial",
    icon: Radio,
    type: "podcast",
    country: "🎙️",
    link: "https://emprende365.com/e061/",
    image: "/Medios/Articulos/emprende_360.jpeg"
  }
];

const videoInterviews = [
  {
    title: "Inteligencia Artificial y el Futuro del Trabajo",
    description: "Entrevista profunda sobre cómo la IA está transformando industrias y profesiones",
    videoId: "cylB9uGr8R4",
    thumbnail: "/Medios/Videos/InteligenciaArtificialyElFuturoDelTrabajo.jpg"
  },
  {
    title: "Creatividad Digital y Nuevas Herramientas",
    description: "Conversación sobre el impacto de la tecnología en procesos creativos",
    videoId: "mIK63lIa5yE",
    thumbnail: "/Medios/Videos/CreatividaddigitalYNuevasHerramientas.jpg"
  },
  {
    title: "Emprendimiento e Innovación Tecnológica",
    description: "Estrategias para construir startups exitosas en la era digital",
    videoId: "S0GgVpnzjsM",
    thumbnail: "/Medios/Videos/EmprendimientoEinovacionTegnologica.jpg"
  },
  {
    title: "Educación y Transformación Digital",
    description: "El futuro del aprendizaje y las nuevas competencias del siglo XXI",
    videoId: "eklSn9VE_zg",
    thumbnail: "/Medios/Videos/EducaciónYTransformacionDigital.jpg"
  },
  {
    title: "Metaverso y Realidades Inmersivas",
    description: "Explorando las oportunidades del metaverso para empresas y creadores",
    videoId: "ifTK-jndzEY",
    thumbnail: "/Medios/Videos/MetaversoYrealidades.jpg"
  },
  {
    title: "Tendencias en IA para 2025",
    description: "Análisis de las tecnologías emergentes y su impacto en los negocios",
    videoId: "VIDEO_ID_6",
    thumbnail: "/Medios/Videos/TendenciaEnIA2025.jpg"
  },
  {
    title: "Liderazgo en la Era Digital",
    description: "Competencias y habilidades necesarias para liderar equipos en el siglo XXI",
    videoId: "VIDEO_ID_7",
    thumbnail: "/Medios/Videos/LiderazgoEnLaEraDigital.jpg"
  },
  {
    title: "Monetización de Contenido Digital",
    description: "Estrategias para creadores de contenido en plataformas digitales",
    videoId: "VIDEO_ID_8",
    thumbnail: "/Medios/Videos/Monetizacion.jpg"
  },
  {
    title: "Proyecto Respirar: Tecnología Solidaria",
    description: "Historia del desarrollo de tecnología médica durante la pandemia",
    videoId: "VIDEO_ID_9",
    thumbnail: "/Medios/Videos/ProyectoRespira.jpg"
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

export default function PrensaPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [pressRef, pressInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [videoRef, videoInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const openModal = (videoId: string) => {
    setSelectedVideo(videoId);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedVideo(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <main className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 w-full h-full">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full"
            style={{
              backgroundImage: "url('/heroFondos/Prensa.jpeg')",
              filter: "brightness(0.4)",
              maskImage: "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 60%, transparent 100%)"
            }}
          />
          
          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/30 to-transparent" />
        </div>

        <div className="container relative z-10">
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : undefined}
            transition={{ duration: 1 }}
            className="text-center max-w-4xl mx-auto mb-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Newspaper className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-300">Prensa y Medios</span>
            </motion.div>

            <motion.h1
              initial={{ y: 20 }}
              animate={heroInView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Presencia en Medios y Colaboraciones
            </motion.h1>

            <motion.p
              initial={{ y: 20 }}
              animate={heroInView ? { y: 0 } : undefined}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 leading-relaxed mb-8"
            >
              Entrevistas, artículos y apariciones donde comparto estrategias de IA, creatividad e innovación.
              Mi trabajo destacado en medios nacionales e internacionales.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Artículos y Apariciones */}
      <section className="relative py-24" id="articulos">
        <div className="container relative z-10">
          <motion.div
            ref={pressRef}
            initial={{ opacity: 0 }}
            animate={pressInView ? { opacity: 1 } : undefined}
            transition={{ duration: 1 }}
          >
            <motion.h2
              initial={{ y: 20 }}
              animate={pressInView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-black text-white text-center mb-16"
            >
              Artículos y Apariciones
            </motion.h2>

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
                    animate={pressInView ? { opacity: 1, y: 0 } : undefined}
                    transition={{ delay: index * 0.1 }}
                    className="group block overflow-hidden rounded-2xl bg-black/50 backdrop-blur-xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                            <Play className="w-6 h-6 text-white ml-1" fill="white" />
                          </div>
                        </div>
                      )}

                      <div className="absolute bottom-4 left-4 flex items-center gap-2">
                        <span className="text-2xl">{item.country}</span>
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                          <IconComponent className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <h3 className="font-bold text-purple-400 text-sm uppercase tracking-wide">
                        {item.outlet}
                      </h3>
                      
                      <h4 className="text-white font-bold text-lg leading-tight group-hover:text-purple-300 transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      
                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                        {item.description}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <span className="text-purple-400 text-sm font-medium">
                          {item.type === 'video' ? 'Ver video' : item.type === 'podcast' ? 'Escuchar' : 'Leer artículo'}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Entrevistas en Video */}
      <section className="relative py-24 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent">
        <div className="container relative z-10">
          <motion.div
            ref={videoRef}
            initial={{ opacity: 0 }}
            animate={videoInView ? { opacity: 1 } : undefined}
            transition={{ duration: 1 }}
          >
            <motion.h2
              initial={{ y: 20 }}
              animate={videoInView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-black text-white text-center mb-4"
            >
              Entrevistas en Video
            </motion.h2>
            
            <motion.p
              initial={{ y: 20 }}
              animate={videoInView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-400 text-center mb-16 max-w-3xl mx-auto"
            >
              Conversaciones profundas sobre tecnología, innovación y el futuro del trabajo
            </motion.p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoInterviews.map((video, index) => (
                <motion.button
                  key={index}
                  onClick={() => openModal(video.videoId)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={videoInView ? { opacity: 1, scale: 1 } : undefined}
                  transition={{ delay: index * 0.1 }}
                  className="group block overflow-hidden rounded-2xl bg-gradient-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-xl border border-white/10 hover:border-pink-500/50 transition-all duration-300 text-left w-full"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-red-600/80 backdrop-blur-sm flex items-center justify-center group-hover:bg-red-600 transition-all duration-300 group-hover:scale-110">
                        <Play className="w-10 h-10 text-white ml-2" fill="white" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-pink-300 transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                    
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                      {video.description}
                    </p>

                    <div className="flex items-center text-pink-400 text-sm font-medium pt-2">
                      <Play className="w-4 h-4 mr-2" />
                      Ver entrevista completa
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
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
    </main>
  );
}