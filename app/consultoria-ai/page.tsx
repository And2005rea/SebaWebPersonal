// app/consultoria-ai/page.tsx
"use client";

import { useState } from "react"; // Añadir esta importación

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useModal } from "@/lib/hooks/useModal";
import Image from "next/image";
import {
  Brain, 
  Robot,
  Code, 
  Target, 
  Users,
  Database,
  ChartBar,
  Lightbulb,
  Star,
  Layers,
  BarChart,
  Workflow,
  MessageSquare,
  Settings,
  Zap
} from "lucide-react";


const modules = [
  {
    title: "Diagnóstico y Estrategia",
    description: [
      "Evaluación de necesidades y oportunidades",
      "Definición de objetivos y KPIs",
      "Roadmap de implementación personalizado"
    ],
    icon: Target,
    duration: "Fase 1"
  },
  {
    title: "Arquitectura de Soluciones",
    description: [
      "Diseño de infraestructura AI",
      "Selección de tecnologías óptimas",
      "Planificación de integración"
    ],
    icon: Layers,
    duration: "Fase 2"
  },
  {
    title: "Desarrollo e Implementación",
    description: [
      "Construcción de soluciones IA",
      "Integración con sistemas existentes",
      "Testing y optimización"
    ],
    icon: Code,
    duration: "Fase 3"
  },
  {
    title: "Automatización y Workflows",
    description: [
      "Optimización de procesos",
      "Automatización de tareas",
      "Flujos de trabajo IA"
    ],
    icon: Workflow,
    duration: "Fase 4"
  },
  {
    title: "Analytics y Métricas",
    description: [
      "Monitoreo de rendimiento",
      "Análisis de resultados",
      "Optimización continua"
    ],
    icon: BarChart,
    duration: "Fase 5"
  },
  {
    title: "Capacitación y Soporte",
    description: [
      "Entrenamiento de equipos",
      "Documentación detallada",
      "Soporte continuo"
    ],
    icon: Users,
    duration: "Fase 6"
  }
];

const benefits = [
  {
    title: "Consultoría Personalizada",
    description: "Soluciones adaptadas específicamente a las necesidades de tu empresa",
    icon: MessageSquare
  },
  {
    title: "Implementación Ágil",
    description: "Resultados tangibles en semanas, no meses",
    icon: Zap
  },
  {
    title: "Tecnología de Punta",
    description: "Acceso a las últimas innovaciones en IA",
    icon: Circuit
  },
  {
    title: "Equipo Experto",
    description: "Profesionales con experiencia internacional",
    icon: Users
  }
];

const caseStudies = [
  {
    title: "Automatización Comercial",
    industry: "Retail",
    results: {
      "Reducción de Costos": "45%",
      "Aumento en Ventas": "75%",
      "ROI": "300%"
    },
    description: "Implementación de sistema predictivo para optimización de inventario y forecast de ventas",
    image: "/cases/retail-ai.jpg"
  },
  {
    title: "Atención al Cliente IA",
    industry: "Servicios Financieros",
    results: {
      "Satisfacción Cliente": "92%",
      "Tiempo Respuesta": "-65%",
      "Costos Operativos": "-40%"
    },
    description: "Chatbot avanzado con procesamiento de lenguaje natural para atención 24/7",
    image: "/cases/fintech-ai.jpg"
  },
  {
    title: "Análisis Predictivo",
    industry: "Manufactura",
    results: {
      "Eficiencia": "+60%",
      "Mantenimiento": "-35%",
      "Productividad": "+45%"
    },
    description: "Sistema de mantenimiento predictivo y optimización de producción",
    image: "/cases/manufacturing-ai.jpg"
  }
];

const testimonials = [
  {
    name: "Juan Pérez",
    role: "CTO, Empresa Líder en Retail",
    quote: "La implementación de IA transformó completamente nuestros procesos de negocio...",
    image: "/testimonials/juan.jpg",
    stats: {
      efficiency: "+45%",
      revenue: "+60%"
    }
  },
  // ... más testimonios
];

const technologies = [
  {
    category: "Machine Learning",
    items: [
      {
        name: "TensorFlow",
        logo: "/tech/tensorflow.svg",
        description: "Desarrollo de modelos personalizados"
      },
      {
        name: "PyTorch",
        logo: "/tech/pytorch.svg",
        description: "Soluciones de deep learning"
      },
      {
        name: "OpenAI",
        logo: "/tech/openai.svg",
        description: "Integración de modelos avanzados"
      }
    ]
  },
  {
    category: "Cloud & Infrastructure",
    items: [
      {
        name: "AWS",
        logo: "/tech/aws.svg",
        description: "Infraestructura escalable"
      },
      {
        name: "Google Cloud",
        logo: "/tech/gcp.svg",
        description: "Soluciones empresariales"
      },
      {
        name: "Azure",
        logo: "/tech/azure.svg",
        description: "Servicios cognitivos"
      }
    ]
  }
];

const faqs = [
  {
    question: "¿Qué tipo de empresas pueden beneficiarse de la consultoría en IA?",
    answer: "Cualquier empresa que busque optimizar procesos, reducir costos o mejorar la toma de decisiones. Trabajamos con empresas de todos los tamaños y sectores, adaptando las soluciones a sus necesidades específicas."
  },
  {
    question: "¿Cuánto tiempo toma implementar una solución de IA?",
    answer: "El tiempo varía según el proyecto, pero generalmente podemos mostrar resultados iniciales en 4-6 semanas. Los proyectos completos suelen tomar entre 2-6 meses, dependiendo de su complejidad."
  },
  {
    question: "¿Qué retorno de inversión puedo esperar?",
    answer: "Nuestros clientes típicamente ven un ROI de 200-300% en el primer año. El impacto exacto dependerá de tu caso específico, que analizaremos durante la consulta inicial."
  },
  {
    question: "¿Necesito conocimientos técnicos previos?",
    answer: "No. Nos encargamos de toda la parte técnica y además capacitamos a tu equipo para aprovechar al máximo las soluciones implementadas."
  },
  {
    question: "¿Cómo se integra la IA con mis sistemas actuales?",
    answer: "Diseñamos soluciones que se integran perfectamente con tu infraestructura existente. Realizamos un análisis detallado de compatibilidad y aseguramos una transición suave."
  }
];

const pricingPlans = [
  {
    name: "Diagnóstico",
    price: "Gratuito",
    duration: "1 sesión",
    features: [
      "Evaluación inicial",
      "Identificación de oportunidades",
      "Recomendaciones preliminares",
      "Estimación de ROI"
    ],
    cta: "Agendar Diagnóstico",
    highlighted: false
  },
  {
    name: "Proyecto Piloto",
    price: "Consultar",
    duration: "2-3 meses",
    features: [
      "Implementación de caso de uso específico",
      "Prueba de concepto",
      "Medición de resultados",
      "Capacitación básica"
    ],
    cta: "Solicitar Propuesta",
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "Personalizado",
    duration: "6+ meses",
    features: [
      "Transformación digital completa",
      "Múltiples casos de uso",
      "Soporte dedicado 24/7",
      "Capacitación avanzada"
    ],
    cta: "Contactar",
    highlighted: false
  }
];

export default function ConsultoriaAIPage() {
  const { openModal } = useModal();
  const [activeSection, setActiveSection] = useState("overview");

  const handleConsultaClick = () => {
    openModal("calendly", {
      title: "Agenda una Consulta de IA",
      description: "Descubre cómo la IA puede transformar tu negocio"
    });
  };

  // ... Hero Section (como se mostró antes)

  return (
    <main className="bg-black">
      {/* Hero Section (código anterior) */}

      {/* Módulos */}
      <section className="py-24 bg-gradient-to-b from-black via-purple-900/20 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
              Metodología Probada
            </h2>
            <p className="text-xl text-gray-300">
              Transformamos tu empresa con un proceso estructurado y eficiente
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    <module.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{module.title}</h3>
                    <p className="text-sm text-purple-400">{module.duration}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {module.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

{/* Casos de Éxito */}
      <section className="py-24 bg-gradient-to-b from-black via-purple-900/20 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
              Casos de Éxito
            </h2>
            <p className="text-xl text-gray-300">
              Resultados reales en empresas como la tuya
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((caseStudy, index) => (
              <motion.div
                key={caseStudy.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="relative h-48">
                  <Image
                    src={caseStudy.image}
                    alt={caseStudy.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                </div>

                <div className="p-6">
                  <span className="inline-block px-3 py-1 rounded-full text-sm bg-purple-500/20 text-purple-400 mb-4">
                    {caseStudy.industry}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {caseStudy.title}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {caseStudy.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4">
                    {Object.entries(caseStudy.results).map(([key, value]) => (
                      <div key={key} className="text-center p-2 bg-white/5 rounded-lg">
                        <div className="text-xl font-bold text-purple-400">
                          {value}
                        </div>
                        <div className="text-xs text-gray-500">
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              onClick={handleConsultaClick}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
            >
              Agenda una Consulta Gratuita
            </Button>
          </div>
        </div>
      </section>

      {/* Tecnologías y Partners */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
              Stack Tecnológico
            </h2>
            <p className="text-xl text-gray-300">
              Trabajamos con tecnologías líderes en el mercado
            </p>
          </div>

          {technologies.map((tech, index) => (
            <div key={tech.category} className="mb-16 last:mb-0">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">
                {tech.category}
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                {tech.items.map((item) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300"
                  >
                    <div className="h-16 relative mb-4">
                      <Image
                        src={item.logo}
                        alt={item.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">
                      {item.name}
                    </h4>
                    <p className="text-gray-400">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-gradient-to-b from-black via-purple-900/20 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
              Planes de Consultoría
            </h2>
            <p className="text-xl text-gray-300">
              Soluciones adaptadas a tus necesidades
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "bg-white/5 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300",
                  plan.highlighted
                    ? "border-purple-500 scale-105 md:scale-110"
                    : "border-white/10 hover:border-purple-500/50"
                )}
              >
                <h3 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <div className="text-3xl font-bold text-purple-400 mb-2">
                  {plan.price}
                </div>
                <p className="text-gray-400 mb-6">
                  {plan.duration}
                </p>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-purple-400" />
                      </span>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  size="lg"
                  onClick={handleConsultaClick}
                  className={cn(
                    "w-full",
                    plan.highlighted
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  )}
                >
                  {plan.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
              Preguntas Frecuentes
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-400">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-gradient-to-b from-black via-purple-900/20 to-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
            ¿Listo para Transformar tu Empresa?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Agenda una consulta gratuita y descubre cómo la IA puede revolucionar tu negocio
          </p>
          <Button
            size="lg"
            onClick={handleConsultaClick}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg rounded-full"
          >
            Agenda tu Consulta Ahora
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </main>
  );
}