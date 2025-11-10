"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { 
  Brain, 
  Users, 
  Mic,
  ArrowRight, 
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import React, { useRef } from "react";
import Image from "next/image";

interface Service {
  icon: any;
  title: string;
  description: string;
  benefits: string[];
  image: string;
  serviceType: 'ai-consulting' | 'creator-coaching' | 'speaker';
}

const services: Service[] = [
  {
    icon: Brain,
    title: "Consultoría en IA",
    description:
      "Transformo empresas a través de la Inteligencia Artificial, diseñando e implementando soluciones que multiplican resultados.",
    benefits: [
      "Análisis profundo de necesidades y oportunidades",
      "Estrategia personalizada de implementación de IA",
      "Automatización inteligente de procesos",
      "Optimización de costos y recursos",
      "Capacitación especializada para equipos",
    ],
    image: "/ai-consulting.jpg",
    serviceType: "ai-consulting"
  },
  {
    icon: Mic,
    title: "Speaker & Conferencias",
    description:
      "Keynotes y workshops sobre IA, creatividad e innovación que no solo inspiran: transforman la forma de pensar y trabajar de tu audiencia.",
    benefits: [
      "Experiencia en +30 eventos internacionales",
      "Contenido adaptado a tu audiencia",
      "Formatos presenciales y virtuales",
      "Materiales y seguimiento incluidos",
      "Transformación real del mindset empresarial",
    ],
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2012&q=80",
    serviceType: "speaker"
  },
  {
    icon: Users,
    title: "Coach de Creadores",
    description:
      "Potencio creadores digitales para construir marcas sólidas y monetizar su talento de forma sostenible.",
    benefits: [
      "Estrategia de contenido data-driven",
      "Sistemas de monetización múltiple",
      "Personal branding estratégico",
      "Optimización de canales digitales",
      "Growth hacking personalizado",
    ],
    image: "/creator-coaching.jpg",
    serviceType: "creator-coaching"
  }
];

export default function Services() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleExplorarServicio = (service: Service) => {
    const phoneNumber = "+5491135618553"; // Reemplazar con tu número real
    
    let message = "";
    
    switch(service.serviceType) {
      case "ai-consulting":
        message = encodeURIComponent("Hola! Estoy interesado en el servicio de Consultoría en IA. Me gustaría conocer más sobre cómo pueden ayudarme a transformar mi empresa con Inteligencia Artificial.");
        break;
      case "speaker":
        message = encodeURIComponent("Hola! Estoy interesado en solicitar a Sebastián como speaker para mi evento. Me gustaría conocer más detalles sobre disponibilidad y propuesta.");
        break;
      case "creator-coaching":
        message = encodeURIComponent("Hola! Estoy interesado en el servicio de Coach de Creadores. Me gustaría saber cómo pueden ayudarme a potenciar mi marca personal y monetizar mi contenido.");
        break;
      default:
        message = encodeURIComponent("Hola! Estoy interesado en conocer más sobre los servicios de Sebastián Chuffer.");
    }
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section
      ref={containerRef}
      id="servicios"
      className="relative py-24"
      aria-labelledby="services-title"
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
          <div className="text-center max-w-3xl mx-auto">
            <motion.h2 
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              id="services-title" 
              className="text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Servicios de Alto Impacto
            </motion.h2>
            <motion.p 
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-400 leading-relaxed"
            >
              Combino tecnología de vanguardia con estrategias creativas para 
              impulsar el crecimiento exponencial de empresas y creadores
            </motion.p>
          </div>

          {/* Tarjetas de servicios */}
          <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ y: 50, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : undefined}
                transition={{ 
                  delay: index * 0.2 + 0.6,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
                className="group"
              >
                <Card className="h-full bg-black/50 backdrop-blur-xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 overflow-hidden flex flex-col">
                  <CardHeader className="relative flex-shrink-0 overflow-hidden">
                    {/* Imagen de fondo con overlay mejorado */}
                    <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                      />
                      {/* Degradado sutil desde el fondo de la card */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/90"></div>
                      {/* Degradado adicional que combina con el fondo de la card */}
                      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50"></div>
                    </div>
                    
                    {/* Contenido */}
                    <div className="relative z-10">
                      <div
                        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500"
                        aria-hidden="true"
                      >
                        {React.createElement(service.icon, { 
                          className: "w-8 h-8 text-white" 
                        })}
                      </div>

                      <CardTitle className="text-3xl mb-4 text-white">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-lg text-gray-300">
                        {service.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-8 flex-grow flex flex-col">
                    {/* Beneficios */}
                    <ul className="space-y-3 flex-grow">
                      {service.benefits.map((benefit, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-3 text-gray-300 group-hover:text-white transition-colors"
                        >
                          <Sparkles className="w-5 h-5 text-purple-400" />
                          {benefit}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Button
                      size="lg"
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-xl group-hover:scale-105 transition-all duration-300 rounded-xl mt-auto"
                      onClick={() => handleExplorarServicio(service)}
                    >
                      Consultar por WhatsApp
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Sección CTA final */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.2 }}
            className="text-center space-y-6 mt-20"
          >
            <div className="max-w-2xl mx-auto">
              <p className="text-lg text-gray-300 mb-6">
                Únete a empresarios y creadores que ya están transformando 
                sus negocios con inteligencia artificial.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg rounded-full transform hover:scale-105 transition-all duration-300"
                onClick={() => {
                  const element = document.getElementById("contacto");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Comenzar mi transformación
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}