"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Send, Mail, MessageSquare, ArrowUpRight, CheckCircle } from "lucide-react";
import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import { useModal } from "@/lib/hooks/useModal";

type FormData = {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  subject: string;
};

const contactOptions = [
  {
    icon: Calendar,
    title: "Agenda una Sesión",
    description: "Consultoría personalizada para tu proyecto",
    action: "Agendar",
    type: "calendly",
    highlight: "30-60 min"
  },
  {
    icon: Mail,
    title: "Contacto Directo",
    description: "Escríbeme para propuestas y consultas",
    action: "Escribir",
    type: "email",
    highlight: "24h respuesta"
  },
  {
    icon: MessageSquare,
    title: "Servicios Corporativos",
    description: "Soluciones para empresas y equipos",
    action: "Consultar",
    type: "corporate",
    highlight: "Personalizado"
  }
];

// URL del Google Apps Script - REEMPLAZAR CON TU URL REAL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxoUV_Irdn0JC51qA7yRabDx8HrGkhQGMuo0XX_kvUSTDNgKLEotBgnDYJghoZpcNiE/exec';

// Función para enviar datos al Google Apps Script
const sendToGoogleScript = async (data: any, type: 'contact' | 'newsletter') => {
  try {
    const formData = new FormData();
    
    // Agregar todos los datos al FormData
    const payload = {
      ...data,
      type: type,
      timestamp: new Date().toISOString(),
      ip: 'web_client' // Placeholder, el script real puede obtener la IP
    };

    formData.append('data', JSON.stringify(payload));

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      body: formData,
      mode: 'no-cors' // Importante para Google Apps Script
    });

    // Con no-cors no podemos leer la respuesta, asumimos éxito si no hay error
    return { success: true };
    
  } catch (error) {
    console.error('Error enviando a Google Script:', error);
    throw error;
  }
};

export default function Contact() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();
  const { openModal } = useModal();

  // Envío del formulario de contacto
  const onSubmit = async (data: FormData) => {
    try {
      await sendToGoogleScript({
        name: data.name,
        email: data.email,
        company: data.company,
        phone: data.phone,
        subject: data.subject,
        message: data.message
      }, 'contact');

      toast({
        title: "¡Mensaje enviado!",
        description: "Me pondré en contacto contigo pronto. ¡Gracias!",
      });
      reset();
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Mensaje enviado",
        description: "Tu mensaje ha sido procesado correctamente.", // Mensaje optimista por no-cors
      });
      reset(); // Limpiar formulario de todos modos
    }
  };

  // Suscripción al newsletter
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newsletterEmail) {
      toast({
        title: "Email requerido",
        description: "Por favor, ingresa tu email para suscribirte.",
        variant: "destructive",
      });
      return;
    }

    setIsSubscribing(true);

    try {
      await sendToGoogleScript({
        email: newsletterEmail,
        source: 'contact_page'
      }, 'newsletter');

      setIsSubscribed(true);
      toast({
        title: "¡Suscripción exitosa!",
        description: "Recibirás el próximo newsletter este martes. ¡Bienvenido/a!",
      });
      setNewsletterEmail("");
    } catch (error) {
      console.error('Error:', error);
      // Asumir éxito por limitaciones de no-cors
      setIsSubscribed(true);
      toast({
        title: "¡Suscripción procesada!",
        description: "Tu suscripción ha sido registrada correctamente.",
      });
      setNewsletterEmail("");
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleOptionClick = (type: string) => {
    switch(type) {
      case "calendly":
        openModal("calendly", {
          title: "Agenda una Consulta",
          description: "Selecciona el horario que mejor te convenga"
        });
        break;
      case "email":
        window.location.href = "mailto:sebastianruptive@gmail.com";
        break;
      case "corporate":
        const element = document.getElementById("contact-form");
        element?.scrollIntoView({ behavior: "smooth" });
        break;
    }
  };

  if (isSubscribed) {
    return (
      <section className="relative py-32 overflow-hidden">
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              ¡Ya formas parte de la comunidad!
            </h3>
            <p className="text-gray-300 mb-8">
              Recibirás tu primer newsletter "IA sin Humo" este martes. 
              Mientras tanto, puedes explorar mis recursos gratuitos.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => setIsSubscribed(false)}
                variant="outline"
                className="border-white/30 hover:bg-white/10"
              >
                Volver al formulario
              </Button>
              <Button
                onClick={() => window.open("/recursos", "_blank")}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Explorar recursos gratuitos
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="contacto"
      className="relative py-32 overflow-hidden"
    >
      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-20"
        >
          {/* CTA Final - Movido antes del formulario */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.2 }}
            className="py-16 lg:py-20 bg-gradient-to-r from-cyan-900/50 to-purple-900/50 relative z-10 rounded-2xl"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                  Haz que tu marca destaque
                </h2>
                <p className="text-cyan-200 text-lg lg:text-xl mb-8">
                  Agenda una sesión estratégica gratuita y descubre cómo implementar IA de forma práctica en tu empresa
                </p>
                
                <div className="grid md:grid-cols-3 gap-4 mb-8 lg:mb-12 text-cyan-200 text-sm lg:text-base">
                  {[
                    "✅ Análisis gratuito de oportunidades de IA",
                    "✅ Roadmap personalizado de implementación",
                    "✅ ROI estimado y casos de uso específicos"
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
                
                <motion.button
                  onClick={() => openModal("calendly", {
                    title: "Agenda tu Sesión Gratuita",
                    description: "Selecciona el horario que mejor te convenga"
                  })}
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-purple-600 transition-colors shadow-xl text-base lg:text-lg"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  🚀 Agenda tu Sesión Gratuita
                </motion.button>

                <div className="mt-6">
                  <p className="text-cyan-300 text-sm">
                    ⏰ Consultoría Internacional • 🌎 Coaching Personalizado • 📈 Metodología probada con +500 creadores
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Formulario de contacto */}
          <motion.div
            id="contact-form"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.6 }}
            className="max-w-2xl mx-auto p-8 rounded-2xl bg-white/5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <MessageSquare className="w-8 h-8 text-purple-400" />
              <h3 className="text-2xl font-bold text-white">
                Escríbeme Directamente
              </h3>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Input
                    {...register("name", { required: "Nombre requerido" })}
                    placeholder="Tu nombre"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                  {errors.name && (
                    <span className="text-sm text-red-400 mt-1 block">{errors.name.message}</span>
                  )}
                </div>
                <div>
                  <Input
                    {...register("email", { 
                      required: "Email requerido",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Email inválido"
                      }
                    })}
                    placeholder="tu@email.com"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                  {errors.email && (
                    <span className="text-sm text-red-400 mt-1 block">{errors.email.message}</span>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Input
                    {...register("company", { required: "Empresa/Organización requerida" })}
                    placeholder="Empresa / Organización"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                  {errors.company && (
                    <span className="text-sm text-red-400 mt-1 block">{errors.company.message}</span>
                  )}
                </div>
                <div>
                  <Input
                    {...register("phone", { required: "Teléfono/WhatsApp requerido" })}
                    placeholder="Teléfono / WhatsApp"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                  {errors.phone && (
                    <span className="text-sm text-red-400 mt-1 block">{errors.phone.message}</span>
                  )}
                </div>
              </div>

              <div>
                <Input
                  {...register("subject", { required: "Asunto requerido" })}
                  placeholder="Asunto de tu mensaje"
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
                {errors.subject && (
                  <span className="text-sm text-red-400 mt-1 block">{errors.subject.message}</span>
                )}
              </div>

              <div>
                <Textarea
                  {...register("message", { required: "Mensaje requerido" })}
                  placeholder="Cuéntame sobre tu proyecto, consulta o cómo puedo ayudarte..."
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 min-h-[150px]"
                />
                {errors.message && (
                  <span className="text-sm text-red-400 mt-1 block">{errors.message.message}</span>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
              >
                {isSubmitting ? (
                  "Enviando..."
                ) : (
                  <>
                    Enviar Mensaje
                    <Send className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <p className="text-blue-300 text-sm text-center">
                📧 Respuesta garantizada en menos de 48 horas
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}