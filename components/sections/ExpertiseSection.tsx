"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Palette, GraduationCap, Building, Rocket, Heart, Sparkles, Zap, Star } from "lucide-react";
import React from "react";

interface FloatingIconProps {
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  className?: string;
  delay?: number;
}

interface ExpertiseTopic {
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  stats: string;
  gradient: string;
  borderGradient: string;
  iconColor: string;
  hoverColor: string;
}

const expertiseTopics: ExpertiseTopic[] = [
  {
    title: "Inteligencia Artificial Empresarial",
    description: "Implementación estratégica de IA en organizaciones, automatización de procesos y transformación digital con enfoque en ROI medible.",
    icon: Brain,
    stats: "15+ implementaciones exitosas",
    gradient: "from-slate-800/40 via-blue-900/30 to-slate-800/40",
    borderGradient: "from-blue-600/80 via-slate-500/60 to-blue-600/80",
    iconColor: "text-blue-400",
    hoverColor: "group-hover:text-blue-300"
  },
  {
    title: "Innovación y Creatividad Digital", 
    description: "Intersección entre tecnología y creatividad, nuevas herramientas para la economía creativa y futuro del trabajo digital.",
    icon: Palette,
    stats: "5+ años formando creadores",
    gradient: "from-slate-800/40 via-purple-900/30 to-slate-800/40",
    borderGradient: "from-purple-600/80 via-slate-500/60 to-purple-600/80",
    iconColor: "text-purple-400",
    hoverColor: "group-hover:text-purple-300"
  },
  {
    title: "Educación y Futuro del Trabajo",
    description: "Transformación educativa con tecnología, preparación para empleos emergentes y desarrollo de habilidades del siglo XXI.",
    icon: GraduationCap,
    stats: "1000+ estudiantes impactados",
    gradient: "from-slate-800/40 via-emerald-900/30 to-slate-800/40",
    borderGradient: "from-emerald-600/80 via-slate-500/60 to-emerald-600/80",
    iconColor: "text-emerald-400",
    hoverColor: "group-hover:text-emerald-300"
  },
  {
    title: "Transformación Digital Corporativa",
    description: "Change management, adopción tecnológica organizacional y liderazgo en procesos de innovación empresarial.",
    icon: Building,
    stats: "50+ empresas asesoradas",
    gradient: "from-slate-800/40 via-indigo-900/30 to-slate-800/40",
    borderGradient: "from-indigo-600/80 via-slate-500/60 to-indigo-600/80",
    iconColor: "text-indigo-400",
    hoverColor: "group-hover:text-indigo-300"
  },
  {
    title: "Emprendimiento e Innovación Tech",
    description: "Ecosistemas de innovación, estrategias de crecimiento tecnológico y desarrollo de productos digitales disruptivos.",
    icon: Rocket,
    stats: "10+ startups aceleradas",
    gradient: "from-slate-800/40 via-amber-900/30 to-slate-800/40",
    borderGradient: "from-amber-600/80 via-slate-500/60 to-amber-600/80",
    iconColor: "text-amber-400",
    hoverColor: "group-hover:text-amber-300"
  },
  {
    title: "Tecnología con Propósito Social",
    description: "Proyectos que combinan innovación tecnológica con impacto social positivo, desarrollo de soluciones para retos humanitarios y sostenibilidad ambiental, como el caso de Proyecto Respirar.",
    icon: Heart,
    stats: "Impacto en 3 países",
    gradient: "from-slate-800/40 via-rose-900/30 to-slate-800/40",
    borderGradient: "from-rose-600/80 via-slate-500/60 to-rose-600/80",
    iconColor: "text-rose-400",
    hoverColor: "group-hover:text-rose-300"
  }
];

const FloatingIcon: React.FC<FloatingIconProps> = ({ Icon, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: [0, 1, 0],
      scale: [0, 1, 0],
      y: [-20, -40, -60]
    }}
    transition={{
      duration: 2,
      delay,
      repeat: Infinity,
      repeatDelay: 3
    }}
    className={`absolute ${className}`}
  >
    <Icon className="w-4 h-4 text-white/30" />
  </motion.div>
);

export default function ExpertiseSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-20" id="expertise">
      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl font-bold text-white mb-4"
            >
              Áreas de Expertise
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-400 max-w-3xl mx-auto"
            >
              Disponible para entrevistas, paneles y colaboraciones en medios especializados
            </motion.p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            {expertiseTopics.map((topic, index) => {
              const IconComponent = topic.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{ delay: index * 0.1 + 0.6 }}
                  whileHover={{ 
                    y: -8,
                    transition: { duration: 0.3, ease: "easeOut" }
                  }}
                  className="group relative overflow-hidden h-full"
                >
                  {/* Floating icons animation */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <FloatingIcon Icon={Sparkles} className="top-4 right-4" delay={index * 0.2} />
                    <FloatingIcon Icon={Zap} className="top-8 left-4" delay={index * 0.2 + 0.5} />
                    <FloatingIcon Icon={Star} className="bottom-8 right-8" delay={index * 0.2 + 1} />
                  </div>

                  {/* Card with gradient background */}
                  <div className={`relative h-full p-6 rounded-xl bg-gradient-to-br ${topic.gradient} backdrop-blur-sm border border-gray-700/50 transition-all duration-500 group-hover:border-transparent overflow-hidden flex flex-col`}>
                    
                    {/* Animated gradient border on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${topic.borderGradient} opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-xl`}>
                      <div className="absolute inset-[1px] bg-gray-900/80 rounded-xl" />
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex items-start gap-4 mb-4">
                        <motion.div 
                          className="flex-shrink-0"
                          whileHover={{ scale: 1.2, rotate: 15 }}
                          transition={{ duration: 0.3 }}
                        >
                          <IconComponent className={`w-8 h-8 ${topic.iconColor} ${topic.hoverColor} transition-all duration-300 group-hover:drop-shadow-lg`} />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-gray-100 transition-colors leading-tight">
                            {topic.title}
                          </h3>
                          <motion.span 
                            className={`inline-block text-xs font-medium px-3 py-1 rounded-full bg-gradient-to-r ${topic.borderGradient} text-white shadow-lg group-hover:shadow-xl transition-all duration-300`}
                          >
                            {topic.stats}
                          </motion.span>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 text-sm leading-relaxed group-hover:text-white transition-colors duration-300 flex-grow">
                        {topic.description}
                      </p>

                      {/* Hover effect overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${topic.gradient} opacity-0 group-hover:opacity-20 transition-all duration-500 rounded-xl`} />
                      
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/3 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}