"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Palette, GraduationCap, Building2, Play, BookOpen, Clock, ArrowUpRight, Search, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import Image from "next/image";
import NewsletterSection from "@/components/sections/NewsletterSection";

const categories = [
  { id: 'ia', name: 'Inteligencia Artificial', icon: Brain, color: 'purple' },
  { id: 'creatividad', name: 'Creatividad & Contenido', icon: Palette, color: 'pink' },
  { id: 'educacion', name: 'Educación & Futuro', icon: GraduationCap, color: 'blue' },
  { id: 'innovacion', name: 'Innovación Empresarial', icon: Building2, color: 'cyan' }
];

const contentIA = [
  {
    type: 'article',
    title: 'Las 10 claves del super ciclo de cambio que aceleró en 2025',
    description: 'Análisis profundo sobre transformación digital y tendencias tecnológicas',
    readTime: '8 min',
    link: 'https://www.lanacion.com.ar/economia/las-10-claves-para-entender-el-super-ciclo-de-cambio-que-acelero-en-2025-nid23032025/',
    tags: ['transformación digital', 'tendencias', 'tecnología', 'empresas'],
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'article',
    title: '¿Qué es y cómo funciona el Metaverso?',
    description: 'Explicación técnica sobre realidades inmersivas y tecnologías del futuro',
    readTime: '6 min',
    link: 'https://www.c5n.com/tecnologia/que-es-y-como-funciona-el-metaverso-n16341',
    tags: ['metaverso', 'realidad virtual', 'tecnología', 'futuro'],
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'article',
    title: 'El metaverso y su potencialidad para el desarrollo económico',
    description: 'Paper académico sobre realidades inmersivas y oportunidades económicas',
    readTime: '12 min',
    link: 'https://www.ubp.edu.ar/tecnologia/el-metaverso-y-su-potencialidad-para-el-desarrollo-economico/',
    tags: ['metaverso', 'economía', 'desarrollo', 'académico'],
    image: 'https://images.unsplash.com/photo-1676299081847-824916de030a?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Inteligencia Artificial y el Futuro del Trabajo',
    description: 'Entrevista sobre cómo la IA está transformando industrias y profesiones',
    readTime: '35 min',
    link: 'https://www.youtube.com/watch?v=cylB9uGr8R4',
    tags: ['IA', 'futuro del trabajo', 'transformación', 'entrevista'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Tendencias en IA para 2025',
    description: 'Análisis de las tecnologías emergentes y su impacto en los negocios',
    readTime: '28 min',
    link: 'https://www.youtube.com/watch?v=ePezTukCm5U',
    tags: ['tendencias', 'IA', '2025', 'tecnología'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop&auto=format&q=80'
  }
];

const contentCreatividad = [
  {
    type: 'article',
    title: 'Borré las redes y desaparecí: esto aprendí',
    description: 'Reflexión personal sobre el detox digital y sus impactos en la productividad',
    readTime: '7 min',
    link: 'https://sebachuffer.substack.com/p/borre-las-redes-y-desapareci-esto',
    tags: ['detox digital', 'productividad', 'redes sociales', 'reflexión'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'article',
    title: 'La validez del punto de vista religioso',
    description: 'Análisis sobre espiritualidad, tecnología y perspectivas de vida',
    readTime: '11 min',
    link: 'https://sebachuffer.substack.com/p/la-validez-del-punto-de-vista-religioso',
    tags: ['espiritualidad', 'filosofía', 'tecnología', 'perspectivas'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'article',
    title: 'Navegando entre el orden y el caos',
    description: 'Reflexiones sobre encontrar equilibrio en un mundo acelerado',
    readTime: '9 min',
    link: 'https://sebachuffer.substack.com/p/navegando-entre-el-orden-y-el-caos',
    tags: ['equilibrio', 'orden', 'caos', 'reflexión'],
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Creatividad Digital y Nuevas Herramientas',
    description: 'Conversación sobre el impacto de la tecnología en procesos creativos',
    readTime: '30 min',
    link: 'https://www.youtube.com/watch?v=mIK63lIa5yE',
    tags: ['creatividad', 'herramientas', 'digital', 'procesos'],
    image: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Monetización para Creadores Digitales',
    description: 'Estrategias efectivas para construir negocios sostenibles',
    readTime: '32 min',
    link: 'https://www.youtube.com/watch?v=bAV4KvLoNEk',
    tags: ['monetización', 'creadores', 'negocios', 'estrategias'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=200&fit=crop&auto=format&q=80'
  }
];

const contentEducacion = [
  {
    type: 'article',
    title: 'Cineastas del Futuro: niños que hacen cine',
    description: 'Reportaje sobre educación creativa y nueva generación de realizadores',
    readTime: '8 min',
    link: 'https://www.clarin.com/entremujeres/hogar-y-familia/pelicula-cine-cineastas-ninos_0_oNVfRTLvl.html',
    tags: ['educación', 'cine', 'creatividad', 'niños'],
    image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'article',
    title: 'De Bogotá a Buenos Aires: compartiendo experiencias educativas',
    description: 'Innovación en educación y nuevas metodologías de aprendizaje',
    readTime: '7 min',
    link: 'https://www.sobretiza.com.ar/2022/03/08/de-bogota-a-buenos-aires-compartiendo-experiencias-educativas/',
    tags: ['educación', 'innovación', 'metodologías', 'latinoamérica'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'article',
    title: '¿Cómo se forman los cineastas del futuro?',
    description: 'Metodologías innovadoras para educación audiovisual',
    readTime: '9 min',
    link: 'https://ridyn.com/como-se-forman-los-cineastas-del-futuro/',
    tags: ['formación', 'cine', 'metodologías', 'futuro'],
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'article',
    title: 'Cineastas del Futuro: Future Filmmakers',
    description: 'Proyecto destacado en plataforma global de innovación educativa',
    readTime: '10 min',
    link: 'https://atlasofthefuture.org/es/project/cineastas-del-futuro-future-filmmakers/',
    tags: ['proyecto', 'innovación', 'global', 'educación'],
    image: 'https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Educación y Transformación Digital',
    description: 'El futuro del aprendizaje y las nuevas competencias del siglo XXI',
    readTime: '38 min',
    link: 'https://www.youtube.com/watch?v=eklSn9VE_zg',
    tags: ['educación', 'transformación digital', 'futuro', 'competencias'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Young Cultural Innovators Video Series',
    description: 'Innovación cultural y educativa en Latinoamérica',
    readTime: '25 min',
    link: 'https://www.salzburgglobal.org/news/publications/article/young-cultural-innovators-share-their-passions-in-video-series?type=0',
    tags: ['innovación cultural', 'educación', 'latinoamérica', 'jóvenes'],
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=200&fit=crop&auto=format&q=80'
  }
];

const contentInnovacion = [
  {
    type: 'article',
    title: 'Proyectos tecnológicos solidarios durante la pandemia',
    description: 'Cobertura del Proyecto Respirar y tecnología médica de bajo costo',
    readTime: '8 min',
    link: 'https://www.iprofesional.com/tecnologia/312089-respiradores-hay-proyectos-para-producir-en-fabricas-y-plantas-automotrices',
    tags: ['tecnología solidaria', 'pandemia', 'proyecto respirar', 'innovación'],
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'article',
    title: 'Solidaridad en tiempos de coronavirus',
    description: 'Proyectos tecnológicos con impacto social durante la pandemia',
    readTime: '6 min',
    link: 'http://anccom.sociales.uba.ar/2020/04/08/solidaridad-en-tiempos-de-coronavirus/',
    tags: ['solidaridad', 'covid', 'tecnología', 'impacto social'],
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'article',
    title: 'Brasil y Argentina diseñan respiradores de bajo coste',
    description: 'Cobertura internacional del Proyecto Respirar',
    readTime: '7 min',
    link: 'https://dirigentesdigital.com/mercados/latam/covid19-brasil-y-argentina-disenan-respiradores-de-bajo-coste',
    tags: ['proyecto respirar', 'internacional', 'brasil', 'argentina'],
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Emprendimiento e Innovación Tecnológica',
    description: 'Estrategias para construir startups exitosas en la era digital',
    readTime: '42 min',
    link: 'https://www.youtube.com/watch?v=S0GgVpnzjsM',
    tags: ['emprendimiento', 'startups', 'innovación', 'estrategias'],
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Metaverso y Realidades Inmersivas',
    description: 'Explorando las oportunidades del metaverso para empresas',
    readTime: '33 min',
    link: 'https://www.youtube.com/watch?v=ifTK-jndzEY',
    tags: ['metaverso', 'realidades inmersivas', 'empresas', 'oportunidades'],
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Liderazgo en la Era Digital',
    description: 'Habilidades esenciales para liderar equipos en transformación',
    readTime: '36 min',
    link: 'https://www.youtube.com/watch?v=Lkg2WoR9iBE',
    tags: ['liderazgo', 'equipos', 'transformación digital', 'habilidades'],
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'video',
    title: 'Proyecto Respirar: Tecnología con Propósito',
    description: 'La historia detrás del desarrollo de respiradores de bajo costo',
    readTime: '29 min',
    link: 'https://www.youtube.com/watch?v=_HNTH6qhcsM',
    tags: ['proyecto respirar', 'propósito', 'tecnología', 'historia'],
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400&h=200&fit=crop&auto=format&q=80'
  },
  {
    type: 'podcast',
    title: 'Innovación y Emprendimiento con IA',
    description: 'Conversación sobre el futuro del trabajo creativo',
    readTime: '45 min',
    link: 'https://emprende365.com/e061/',
    tags: ['podcast', 'innovación', 'emprendimiento', 'IA'],
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=200&fit=crop&auto=format&q=80'
  }
];

export default function ContenidosPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeCategory, setActiveCategory] = useState('ia');
  const [searchTerm, setSearchTerm] = useState('');

  const normalizeText = (text: string) => {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  const searchContent = (content: any[], searchTerm: string) => {
    if (!searchTerm.trim()) return content;
    
    const normalizedSearch = normalizeText(searchTerm);
    const searchWords = normalizedSearch.split(" ").filter(word => word.length > 0);
    
    return content.filter(item => {
      const searchableText = [
        item.title,
        item.description,
        item.type === 'video' ? 'video' : item.type === 'podcast' ? 'podcast' : 'articulo',
        ...(item.tags || [])
      ].join(" ");
      
      const normalizedContent = normalizeText(searchableText);
      
      return searchWords.every(word => 
        normalizedContent.includes(word)
      );
    });
  };

  const getContentByCategory = (categoryId: string) => {
    switch (categoryId) {
      case 'ia': return contentIA;
      case 'creatividad': return contentCreatividad;
      case 'educacion': return contentEducacion;
      case 'innovacion': return contentInnovacion;
      default: return contentIA;
    }
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'video': return Play;
      case 'podcast': return Radio;
      default: return BookOpen;
    }
  };

  const getColorForCategory = (categoryId: string) => {
    switch (categoryId) {
      case 'ia': return 'purple';
      case 'creatividad': return 'pink';
      case 'educacion': return 'blue';
      case 'innovacion': return 'cyan';
      default: return 'purple';
    }
  };

  const categoryContent = getContentByCategory(activeCategory);
  const filteredContent = searchContent(categoryContent, searchTerm);

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <main className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 w-full h-full">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full"
            style={{
              backgroundImage: "url('/heroFondos/Contenidos.jpeg')",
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
              className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">Mis Contenidos</span>
            </motion.div>

            <motion.h1
              initial={{ y: 20 }}
              animate={heroInView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Contenido Educativo sobre IA, Creatividad e Innovación
            </motion.h1>

            <motion.p
              initial={{ y: 20 }}
              animate={heroInView ? { y: 0 } : undefined}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 leading-relaxed mb-8"
            >
              Artículos, videos y recursos creados por mí para profesionales que quieren aprender y aplicar.
              Todo el conocimiento que comparto públicamente.
            </motion.p>

            <motion.div
              initial={{ y: 20 }}
              animate={heroInView ? { y: 0 } : undefined}
              transition={{ delay: 0.5 }}
              className="relative max-w-md mx-auto"
            >
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Busca por tema, keyword o formato..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder:text-gray-500"
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              )}
            </motion.div>

            {searchTerm && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-center"
              >
                <span className="text-gray-400 text-sm">
                  {filteredContent.length > 0 
                    ? `${filteredContent.length} resultado${filteredContent.length !== 1 ? 's' : ''} encontrado${filteredContent.length !== 1 ? 's' : ''} para "${searchTerm}"`
                    : `No se encontraron resultados para "${searchTerm}"`
                  }
                </span>
                {filteredContent.length === 0 && (
                  <div className="mt-2">
                    <button
                      onClick={clearSearch}
                      className="text-purple-400 hover:text-purple-300 text-sm underline"
                    >
                      Limpiar búsqueda
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Categorías */}
      <section className="relative py-8">
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                variant={activeCategory === category.id ? "default" : "outline"}
                className={`${
                  activeCategory === category.id
                    ? `bg-gradient-to-r ${
                        category.color === 'purple' ? 'from-purple-600 to-purple-700' :
                        category.color === 'pink' ? 'from-pink-600 to-pink-700' :
                        category.color === 'blue' ? 'from-blue-600 to-blue-700' :
                        'from-cyan-600 to-cyan-700'
                      } text-white`
                    : 'border-white/30 hover:bg-white/10'
                }`}
              >
                <category.icon className="mr-2 w-4 h-4" />
                {category.name}
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contenido Filtrado */}
      <section className="relative py-8">
        <div className="container relative z-10">
          {filteredContent.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {filteredContent.map((content, index) => {
                const IconComponent = getIconForType(content.type);
                const color = getColorForCategory(activeCategory);
                
                return (
                  <motion.a
                    key={content.title}
                    href={content.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group block overflow-hidden rounded-2xl bg-black/50 backdrop-blur-xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={content.image}
                        alt={content.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      
                      <div className="absolute top-4 right-4">
                        <div className={`px-3 py-1 rounded-full text-xs font-medium bg-${color}-500/20 text-${color}-300 backdrop-blur-sm`}>
                          {content.type === 'video' ? 'Video' : 
                           content.type === 'podcast' ? 'Podcast' : 'Artículo'}
                        </div>
                      </div>

                      {content.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                            <Play className="w-6 h-6 text-white ml-1" fill="white" />
                          </div>
                        </div>
                      )}

                      <div className="absolute bottom-4 left-4 flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-white text-xs">
                          <Clock className="w-3 h-3" />
                          <span>{content.readTime}</span>
                        </div>
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br from-${color}-600 to-${color}-700 flex items-center justify-center`}>
                          <IconComponent className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <h3 className={`text-white font-bold text-lg leading-tight group-hover:text-${color}-300 transition-colors line-clamp-2`}>
                        {content.title}
                      </h3>
                      
                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                        {content.description}
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <span className={`text-${color}-400 text-sm font-medium`}>
                          {content.type === 'video' ? 'Ver video' : 
                           content.type === 'podcast' ? 'Escuchar' : 'Leer artículo'}
                        </span>
                        <ArrowUpRight className={`w-4 h-4 text-${color}-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform`} />
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          ) : searchTerm ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="max-w-md mx-auto">
                <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  No se encontraron resultados
                </h3>
                <p className="text-gray-400 mb-6">
                  No encontramos contenido que coincida con "{searchTerm}". 
                  Intenta con otros términos o navega por categorías.
                </p>
                <button
                  onClick={clearSearch}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                >
                  Limpiar búsqueda
                </button>
              </div>
            </motion.div>
          ) : null}
        </div>
      </section>

      <NewsletterSection />
    </main>
  );
}