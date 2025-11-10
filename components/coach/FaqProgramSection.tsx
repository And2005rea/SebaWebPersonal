// components/coach/FaqProgramSection.tsx
"use client"

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "¿Cómo son las clases y el seguimiento?",
    answer: "Las clases son en vivo por Zoom, 1 veces por semana. Además, tendrás acceso a mentoría personalizada y un grupo exclusivo de WhatsApp para resolver dudas en cualquier momento.",
  },
  {
    question: "¿Cuánto tiempo necesito dedicarle al programa?",
    answer: "Recomendamos un mínimo de 5-7 horas semanales, incluyendo las clases en vivo, ejercicios prácticos y la implementación de las estrategias.",
  },
  {
    question: "¿Qué sucede si no puedo asistir a una clase en vivo?",
    answer: "Todas las clases quedan grabadas y disponibles en nuestra plataforma. Además, puedes enviar tus dudas previamente para que sean respondidas durante la clase.",
  },
  {
    question: "¿El programa incluye feedback personalizado?",
    answer: "Sí, tendrás sesiones de feedback personalizado sobre tu contenido, estrategia y progreso. También revisamos tus implementaciones en las sesiones grupales.",
  },
  {
    question: "¿Cuánto tiempo tengo acceso al material?",
    answer: "Tienes acceso de por vida a todo el material del programa, incluyendo futuras actualizaciones. Las grabaciones de las clases están disponibles por 12 meses.",
  }
];

export function FaqProgramSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-32 overflow-hidden" id="faq">
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
              Preguntas Frecuentes
            </h2>
            <p className="text-xl text-gray-300">
              Todo lo que necesitas saber sobre el programa de Coach de Creadores
            </p>
          </div>

          {/* FAQs */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-medium text-lg text-white">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  )}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <p className="p-6 pt-0 text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.6 }}
            className="mt-12 text-center"
          >
            <p className="text-gray-400 mb-6">
              ¿Tienes más preguntas? No dudes en contactarme
            </p>
            <a
              href="https://wa.me/tunumero"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500 hover:bg-green-600 text-white font-medium transition-colors transform hover:scale-105 duration-300"
            >
              <svg 
                viewBox="0 0 24 24" 
                className="w-5 h-5 fill-current"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Consultar por WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}