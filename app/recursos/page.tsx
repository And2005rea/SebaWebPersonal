"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Download, Calculator, Target, FileText, Play, Users, CheckCircle, Star, ArrowUpRight, BookOpen, Wrench, X, Search, BarChart3, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useModal } from "@/lib/hooks/useModal";
import React, { useState } from "react";

// Datos de las guías
const guiasDescargables = [
  {
    title: "IA para Empresarios: Guía Práctica de Implementación",
    pages: "40 páginas",
    downloads: "+10,000",
    features: [
      "Framework de evaluación de oportunidades",
      "25 casos de uso listos para implementar",
      "Checklist de herramientas por área",
      "ROI calculator incluido",
      "Templates de evaluación"
    ],
    icon: Target,
    color: "purple"
  },
  {
    title: "The Creator Playbook: Marca Personal con IA",
    pages: "60 páginas",
    downloads: "+5,000",
    features: [
      "Estrategia de contenido de 90 días",
      "50+ templates de posts optimizados",
      "Workflows de creación con IA",
      "Content calendar automatizado",
      "Monetization roadmap"
    ],
    icon: Users,
    color: "pink"
  },
  {
    title: "Automatización sin Drama: 25 Procesos Listos",
    pages: "35 páginas",
    downloads: "+8,000",
    features: [
      "25 procesos automatizables inmediatamente",
      "Tools recomendadas por categoría",
      "Templates de implementación",
      "Cálculos de ahorro de tiempo/dinero",
      "Troubleshooting común"
    ],
    icon: Wrench,
    color: "blue"
  }
];

// Assessment Modal Component
const AssessmentModal = ({ onClose }: { onClose: () => void }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const assessmentQuestions = [
    {
      question: "¿Cuál es el nivel de madurez digital de tu empresa?",
      options: ["Muy básico", "Intermedio", "Avanzado", "Líder digital"]
    },
    {
      question: "¿Tu empresa tiene una estrategia de datos definida?",
      options: ["No tenemos", "En desarrollo", "Parcialmente implementada", "Completamente implementada"]
    },
    {
      question: "¿Qué herramientas de IA utilizan actualmente?",
      options: ["Ninguna", "Herramientas básicas", "Varias herramientas", "Stack completo de IA"]
    },
    {
      question: "¿Cómo es la cultura organizacional hacia la innovación?",
      options: ["Resistente al cambio", "Cautelosa", "Abierta", "Muy innovadora"]
    },
    {
      question: "¿Tienen presupuesto dedicado a IA?",
      options: ["No hay presupuesto", "Presupuesto limitado", "Presupuesto moderado", "Presupuesto amplio"]
    }
  ];

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);
    
    if (currentQuestion < assessmentQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateResults = () => {
    const totalScore = answers.reduce((sum, answer) => sum + answer, 0);
    const maxScore = assessmentQuestions.length * 3;
    const percentage = Math.round((totalScore / maxScore) * 100);
    
    if (percentage >= 80) {
      return {
        level: "Avanzado",
        message: "¡Excelente! Tu empresa está muy preparada para IA. Puedes implementar soluciones complejas.",
        color: "text-green-400"
      };
    } else if (percentage >= 60) {
      return {
        level: "Intermedio", 
        message: "Buen nivel. Tienes bases sólidas pero hay áreas de mejora importantes.",
        color: "text-yellow-400"
      };
    } else if (percentage >= 40) {
      return {
        level: "Básico",
        message: "Estás empezando. Necesitas fortalecer las bases antes de implementar IA.",
        color: "text-orange-400"
      };
    } else {
      return {
        level: "Inicial",
        message: "Mucho trabajo por hacer. Te recomiendo empezar con capacitación y estrategia.",
        color: "text-red-400"
      };
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl max-w-2xl w-full p-6 lg:p-8 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-300 z-10"
          >
            <X size={20} />
          </button>

          {!showResults ? (
            <>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl lg:text-2xl font-bold text-white">
                    Assessment de IA
                  </h3>
                  <span className="text-cyan-400 font-semibold">
                    {currentQuestion + 1}/{assessmentQuestions.length}
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
                  <div 
                    className="bg-cyan-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / assessmentQuestions.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-lg lg:text-xl text-white mb-6">
                  {assessmentQuestions[currentQuestion].question}
                </h4>
                
                <div className="space-y-3">
                  {assessmentQuestions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      className="w-full p-4 text-left bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg text-white transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                ¡Resultados de tu Assessment!
              </h3>
              
              {(() => {
                const results = calculateResults();
                return (
                  <>
                    <div className="mb-6">
                      <div className={`text-3xl font-bold mb-2 ${results.color}`}>
                        {results.level}
                      </div>
                      <p className="text-gray-300 text-lg px-4">
                        {results.message}
                      </p>
                    </div>
                    
                    <div className="bg-gray-800 rounded-lg p-6 mb-6">
                      <h4 className="text-lg font-semibold text-white mb-4">
                        Próximos Pasos Recomendados:
                      </h4>
                      <div className="space-y-2 text-gray-300 text-left">
                        {[
                          '• Descarga la guía "IA para Empresarios"',
                          '• Agenda una consulta estratégica',
                          '• Comienza con automatización básica',
                          '• Desarrolla un roadmap de implementación'
                        ].map((step, index) => (
                          <div key={index}>{step}</div>
                        ))}
                      </div>
                    </div>
                  </>
                );
              })()}
              
              <motion.button
                onClick={onClose}
                className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-purple-600 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Cerrar
              </motion.button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ROI Calculator Modal
const ROICalculatorModal = ({ onClose }: { onClose: () => void }) => {
  const [formData, setFormData] = useState({
    employees: '',
    avgSalary: '',
    hoursPerWeek: '',
    automationPercentage: ''
  });
  const [results, setResults] = useState<any>(null);

  const calculateROI = () => {
    const employees = parseInt(formData.employees) || 0;
    const avgSalary = parseInt(formData.avgSalary) || 0;
    const hoursPerWeek = parseInt(formData.hoursPerWeek) || 0;
    const automationPercentage = parseInt(formData.automationPercentage) || 0;
    
    const hourlyCost = avgSalary / (52 * 40);
    const weeklyTimeSaved = hoursPerWeek * (automationPercentage / 100);
    const yearlySavings = weeklyTimeSaved * 52 * hourlyCost * employees;
    const monthlyRevenue = yearlySavings / 12;
    
    setResults({
      yearlySavings: Math.round(yearlySavings),
      monthlyRevenue: Math.round(monthlyRevenue),
      weeklyHours: Math.round(weeklyTimeSaved * employees),
      roiPercentage: Math.round((yearlySavings / 50000) * 100)
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl max-w-2xl w-full p-6 lg:p-8 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-300 z-10"
          >
            <X size={20} />
          </button>

          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calculator className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Calculadora de ROI de IA
            </h3>
          </div>

          {!results ? (
            <div className="space-y-6">
              <div>
                <label className="block text-white font-semibold mb-2">
                  Número de empleados
                </label>
                <input
                  type="number"
                  value={formData.employees}
                  onChange={(e) => setFormData({...formData, employees: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white"
                  placeholder="50"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  Salario promedio anual (USD)
                </label>
                <input
                  type="number"
                  value={formData.avgSalary}
                  onChange={(e) => setFormData({...formData, avgSalary: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white"
                  placeholder="60000"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  Horas de trabajo manual/semana
                </label>
                <input
                  type="number"
                  value={formData.hoursPerWeek}
                  onChange={(e) => setFormData({...formData, hoursPerWeek: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white"
                  placeholder="10"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  Porcentaje a automatizar (%)
                </label>
                <input
                  type="number"
                  value={formData.automationPercentage}
                  onChange={(e) => setFormData({...formData, automationPercentage: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white"
                  placeholder="70"
                />
              </div>

              <motion.button
                onClick={calculateROI}
                className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-teal-600 transition-colors"
                whileHover={{ scale: 1.02 }}
              >
                Calcular ROI
              </motion.button>
            </div>
          ) : (
            <div className="text-center">
              <h4 className="text-xl font-bold text-white mb-6">
                Resultados de ROI
              </h4>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-800 rounded-lg p-6">
                  <div className="text-2xl font-bold text-green-400 mb-2">
                    ${results.yearlySavings.toLocaleString()}
                  </div>
                  <div className="text-gray-400 text-sm">
                    Ahorro anual
                  </div>
                </div>
                
                <div className="bg-gray-800 rounded-lg p-6">
                  <div className="text-2xl font-bold text-cyan-400 mb-2">
                    ${results.monthlyRevenue.toLocaleString()}
                  </div>
                  <div className="text-gray-400 text-sm">
                    Beneficio mensual
                  </div>
                </div>
                
                <div className="bg-gray-800 rounded-lg p-6">
                  <div className="text-2xl font-bold text-purple-400 mb-2">
                    {results.weeklyHours}h
                  </div>
                  <div className="text-gray-400 text-sm">
                    Horas ahorradas/semana
                  </div>
                </div>
                
                <div className="bg-gray-800 rounded-lg p-6">
                  <div className="text-2xl font-bold text-orange-400 mb-2">
                    {results.roiPercentage}%
                  </div>
                  <div className="text-gray-400 text-sm">
                    ROI estimado
                  </div>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <motion.button
                  onClick={() => setResults(null)}
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-cyan-600 hover:to-purple-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  Calcular de nuevo
                </motion.button>
                
                <motion.button
                  onClick={onClose}
                  className="bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  Cerrar
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Opportunity Finder Modal
const OpportunityFinderModal = ({ onClose }: { onClose: () => void }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{[key: number]: number}>({});
  const [results, setResults] = useState<any>(null);

  const opportunityQuestions = [
    {
      question: "¿Cuál es tu industria principal?",
      options: ["E-commerce", "Servicios financieros", "Manufactura", "SaaS/Tecnología", "Salud", "Educación", "Marketing", "Otro"]
    },
    {
      question: "¿Cuáles son tus mayores desafíos operativos?",
      options: ["Procesos manuales", "Gestión de datos", "Atención al cliente", "Marketing y ventas", "Análisis y reportes", "Calidad y control"]
    },
    {
      question: "¿Qué área consume más tiempo de tu equipo?",
      options: ["Tareas administrativas", "Análisis de datos", "Comunicación con clientes", "Creación de contenido", "Reportes", "Gestión de inventario"]
    }
  ];

  const handleAnswer = (questionIndex: number, answerIndex: number) => {
    const newAnswers = { ...answers, [questionIndex]: answerIndex };
    setAnswers(newAnswers);
    
    if (currentStep < opportunityQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      generateResults(newAnswers);
    }
  };

  const generateResults = (finalAnswers: {[key: number]: number}) => {
    const opportunities = [
      {
        title: "Automatización de Atención al Cliente",
        impact: "Alto",
        effort: "Medio",
        description: "Implementar chatbots y respuestas automatizadas",
        tools: ["ChatGPT API", "Intercom", "Zendesk AI"]
      },
      {
        title: "Análisis Predictivo de Ventas", 
        impact: "Alto",
        effort: "Alto",
        description: "Predecir tendencias y optimizar inventario",
        tools: ["Prophet", "TensorFlow", "Google Analytics Intelligence"]
      },
      {
        title: "Automatización de Reportes",
        impact: "Medio", 
        effort: "Bajo",
        description: "Generar reportes automáticos con insights",
        tools: ["Power BI", "Tableau", "Google Data Studio"]
      }
    ];
    
    setResults(opportunities);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl max-w-2xl w-full p-6 lg:p-8 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-300 z-10"
          >
            <X size={20} />
          </button>

          {!results ? (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  AI Opportunity Finder
                </h3>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-purple-400 font-semibold">
                    {currentStep + 1}/{opportunityQuestions.length}
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
                  <div 
                    className="bg-purple-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / opportunityQuestions.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xl text-white mb-6">
                  {opportunityQuestions[currentStep].question}
                </h4>
                
                <div className="space-y-3">
                  {opportunityQuestions[currentStep].options.map((option, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleAnswer(currentStep, index)}
                      className="w-full p-4 text-left bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg text-white transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center">
              <h4 className="text-xl font-bold text-white mb-6">
                Oportunidades Identificadas
              </h4>
              
              <div className="space-y-6 mb-8">
                {results.map((opportunity: any, index: number) => (
                  <div key={index} className="bg-gray-800 rounded-lg p-6 text-left">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="text-lg font-semibold text-white">{opportunity.title}</h5>
                      <div className="flex gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          opportunity.impact === 'Alto' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          Impacto: {opportunity.impact}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          opportunity.effort === 'Bajo'
                            ? 'bg-green-500/20 text-green-400'
                            : opportunity.effort === 'Medio'
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-red-500/20 text-red-400'
                        }`}>
                          Esfuerzo: {opportunity.effort}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-300 mb-4">{opportunity.description}</p>
                    <div>
                      <h6 className="text-sm font-semibold text-cyan-400 mb-2">
                        Herramientas recomendadas:
                      </h6>
                      <div className="flex flex-wrap gap-2">
                        {opportunity.tools.map((tool: string, toolIndex: number) => (
                          <span key={toolIndex} className="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded text-xs">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <motion.button
                onClick={onClose}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Cerrar
              </motion.button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default function RecursosPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const { openModal } = useModal();

  const handleServiceClick = (serviceType: string) => {
    openModal("service", {
      title: serviceType === "ai-consulting" 
        ? "Consultoría en IA" 
        : serviceType === "workshop" 
        ? "Workshop para tu equipo" 
        : "Coaching personalizado",
      description: serviceType === "ai-consulting"
        ? "Transformo empresas a través de la Inteligencia Artificial, diseñando e implementando soluciones que multiplican resultados."
        : serviceType === "workshop"
        ? "Capacitación especializada para equipos que quieren dominar la IA aplicada."
        : "Potencio creadores digitales para construir marcas sólidas y monetizar su talento de forma sostenible.",
      features: serviceType === "ai-consulting"
        ? [
            "Análisis profundo de necesidades y oportunidades",
            "Estrategia personalizada de implementación de IA",
            "Automatización inteligente de procesos",
            "Optimización de costos y recursos",
            "Capacitación especializada para equipos"
          ]
        : serviceType === "workshop"
        ? [
            "Workshops prácticos para equipos",
            "Casos de uso específicos de tu industria",
            "Hands-on training con herramientas de IA",
            "Material de seguimiento incluido",
            "Sesiones de Q&A personalizadas"
          ]
        : [
            "Estrategia de contenido data-driven",
            "Sistemas de monetización múltiple",
            "Personal branding estratégico",
            "Optimización de canales digitales",
            "Growth hacking personalizado"
          ],
      serviceType: serviceType,
      image: "/ai-consulting.jpg"
    });
  };

  const handleCalendlyClick = () => {
    openModal("calendly", {
      title: "Agenda una Llamada Estratégica",
      description: "Conversemos sobre cómo llevar tu empresa al siguiente nivel con IA"
    });
  };

  return (
    <main className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 w-full h-full">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full"
            style={{
              backgroundImage: "url('/heroFondos/Recursos.jpeg')",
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
              className="inline-flex items-center gap-2 bg-green-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Download className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-green-300">Recursos Gratuitos</span>
            </motion.div>

            <motion.h1
              initial={{ y: 20 }}
              animate={heroInView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Recursos Gratuitos para Acelerar con IA
            </motion.h1>

            <motion.p
              initial={{ y: 20 }}
              animate={heroInView ? { y: 0 } : undefined}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 leading-relaxed mb-8"
            >
              Herramientas, templates y contenido descargable para empresarios y profesionales.
              Todo lo que necesitas para empezar hoy mismo.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Guías Descargables */}
      <section className="relative py-20">
        <div className="container relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white text-center mb-12"
          >
            Guías Descargables
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {guiasDescargables.map((guia, index) => (
              <motion.div
                key={guia.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-${guia.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                    <guia.icon className={`w-6 h-6 text-${guia.color}-400`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-300">
                        {guia.downloads} descargas
                      </span>
                      <span className="text-xs text-gray-500">{guia.pages}</span>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors leading-tight">
                  {guia.title}
                </h3>

                <ul className="space-y-2 mb-6">
                  {guia.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                  <Download className="mr-2 w-4 h-4" />
                  Descargar gratis
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Herramientas Interactivas */}
      <section className="relative py-20">
        <div className="container relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white text-center mb-12"
          >
            Herramientas Interactivas
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Assessment Tool */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-white/10 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
              onClick={() => setActiveModal('assessment')}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-300">
                  +15,000 completados
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                Assessment: ¿Qué tan preparada está tu empresa para IA?
              </h3>

              <p className="text-gray-400 text-sm mb-4">Test de 20 preguntas con reporte personalizado</p>

              <ul className="space-y-1 mb-6">
                {[
                  "Evaluación de madurez digital",
                  "Identificación de oportunidades inmediatas",
                  "Roadmap recomendado según resultados",
                  "Benchmarking vs otras empresas"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-400 text-xs">
                    <CheckCircle className="w-3 h-3 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center text-blue-400 text-sm font-medium">
                Usar herramienta
                <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </motion.div>

            {/* ROI Calculator */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-white/10 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
              onClick={() => setActiveModal('roi')}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <Calculator className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-300">
                  +12,000 completados
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                Calculadora de ROI de IA
              </h3>

              <p className="text-gray-400 text-sm mb-4">Estima el retorno de inversión real</p>

              <ul className="space-y-1 mb-6">
                {[
                  "Input de datos de tu empresa",
                  "Cálculo de ahorro en horas/costos",
                  "Proyección de revenue incremental",
                  "Timeline de recuperación de inversión"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-400 text-xs">
                    <CheckCircle className="w-3 h-3 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center text-blue-400 text-sm font-medium">
                Usar herramienta
                <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </motion.div>

            {/* Opportunity Finder */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-white/10 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
              onClick={() => setActiveModal('opportunity')}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-purple-400" />
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-300">
                  Nuevo
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                AI Opportunity Finder
              </h3>

              <p className="text-gray-400 text-sm mb-4">Identifica mejores casos de uso para tu negocio</p>

              <ul className="space-y-1 mb-6">
                {[
                  "Cuestionario sobre procesos actuales",
                  "Ranking de oportunidades por impacto/esfuerzo",
                  "Recomendaciones de herramientas específicas",
                  "Plan de implementación sugerido"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-400 text-xs">
                    <CheckCircle className="w-3 h-3 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center text-blue-400 text-sm font-medium">
                Usar herramienta
                <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="relative py-20">
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10"
          >
            <h3 className="text-3xl font-bold text-white mb-4">¿Quieres ir más profundo?</h3>
            <p className="text-gray-300 mb-8">
              Los recursos gratuitos son el punto de partida. Para implementación personalizada:
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <Button 
                variant="outline" 
                className="border-white/30 hover:bg-white/10"
                onClick={() => handleServiceClick("ai-consulting")}
              >
                Consultoría en IA
              </Button>
              <Button 
                variant="outline" 
                className="border-white/30 hover:bg-white/10"
                onClick={() => handleServiceClick("workshop")}
              >
                Workshop para tu equipo
              </Button>
              <Button 
                variant="outline" 
                className="border-white/30 hover:bg-white/10"
                onClick={() => handleServiceClick("creator-coaching")}
              >
                Coaching personalizado
              </Button>
            </div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
              onClick={handleCalendlyClick}
            >
              Agenda llamada estratégica gratuita
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Modales */}
      {activeModal === 'assessment' && (
        <AssessmentModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'roi' && (
        <ROICalculatorModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'opportunity' && (
        <OpportunityFinderModal onClose={() => setActiveModal(null)} />
      )}
    </main>
  );
}