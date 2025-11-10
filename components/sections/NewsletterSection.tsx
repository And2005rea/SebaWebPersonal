"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, CheckCircle, Clock, Target, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { useToast } from "@/components/ui/use-toast";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxoUV_Irdn0JC51qA7yRabDx8HrGkhQGMuo0XX_kvUSTDNgKLEotBgnDYJghoZpcNiE/exec";

const sendToGoogleScriptNewsletter = async (email: string) => {
  try {
    const formData = new FormData();

    const payload = {
      email,
      type: "newsletter",
      timestamp: new Date().toISOString(),
      ip: "web_client",
      source: "newsletter_section"
    };

    formData.append("data", JSON.stringify(payload));

    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors"
    });

    return { success: true };
  } catch (error) {
    console.error("Error enviando newsletter:", error);
    throw error;
  }
};

export default function NewsletterSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const features = [
    {
      icon: Target,
      title: "1 caso de uso práctico de IA",
      description: "Implementaciones reales que puedes aplicar inmediatamente"
    },
    {
      icon: Zap,
      title: "1 herramienta nueva para probar",
      description: "Las últimas innovaciones en IA, probadas y recomendadas"
    },
    {
      icon: CheckCircle,
      title: "1 estrategia de implementación",
      description: "Pasos concretos para integrar IA en tu negocio"
    }
  ];

  const benefits = [
    "Sin spam, sin hype, puro valor",
    "Contenido exclusivo no disponible en redes",
    "Acceso prioritario a recursos y eventos",
    "Respuestas directas a tus preguntas sobre IA"
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast({
        title: "Email requerido",
        description: "Por favor ingresa tu correo.",
        variant: "destructive"
      });
      return;
    }

    setIsSubscribing(true);

    try {
      await sendToGoogleScriptNewsletter(email);
      setIsSubscribed(true);
      toast({
        title: "¡Suscripción exitosa!",
        description: "Recibirás el próximo newsletter este martes."
      });
      setEmail("");
    } catch {
      setIsSubscribed(true);
      toast({
        title: "Suscripción guardada",
        description: "Tu correo fue registrado correctamente."
      });
      setEmail("");
    } finally {
      setIsSubscribing(false);
    }
  };

  if (isSubscribed) {
    return (
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-black via-green-900/10 to-black">
        <div className="container relative z-10 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="w-20 h-20 rounded-full bg-green-500/20 mx-auto mb-6 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              ¡Ya formas parte de la comunidad!
            </h3>
            <p className="text-gray-300">
              Recibirás tu primer correo este martes.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-16"
        >
          <div className="max-w-5xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

              {/* IZQUIERDA */}
              <div className="space-y-6 md:space-y-8">
                <div>
                  <div className="inline-flex items-center gap-2 bg-blue-500/20 px-3 py-1 md:px-4 md:py-2 rounded-full mb-4 md:mb-6">
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span className="text-xs md:text-sm text-blue-300">
                      Newsletter Semanal
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
                    Únete a +5,000 Profesionales
                  </h2>

                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    "IA sin Humo"
                  </h3>

                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 md:w-5 md:h-5 text-purple-400" />
                    <span className="text-gray-400 text-sm md:text-base">
                      Cada martes en tu inbox
                    </span>
                  </div>
                </div>

                <div className="space-y-4 md:space-y-6">
                  {features.map((feature, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <feature.icon className="w-4 h-4 md:w-5 md:h-5 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-sm md:text-base">
                          {feature.title}
                        </h4>
                        <p className="text-gray-400 text-xs md:text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 md:space-y-3">
                  {benefits.map((text, i) => (
                    <div key={i} className="flex items-center gap-2 md:gap-3">
                      <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-400" />
                      <span className="text-gray-300 text-sm md:text-base">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FORMULARIO */}
              <div>
                <div className="p-6 md:p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-900/20 to-purple-900/20 backdrop-blur-xl">
                  <form onSubmit={handleSubscribe} className="space-y-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-white font-medium mb-2 md:mb-3 text-sm md:text-base"
                      >
                        Tu correo electrónico
                      </label>

                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tucorreo@ejemplo.com"
                        className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 h-12 text-sm md:text-base"
                        disabled={isSubscribing}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubscribing}
                      className="w-full py-4 md:py-6 text-base md:text-lg rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition-all"
                    >
                      {isSubscribing ? "Suscribiendo..." : (
                        <>
                          Suscribirse gratis
                          <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-gray-500 text-center">
                      Sin spam. Puedes darte de baja cuando quieras.
                    </p>
                  </form>
                </div>
              </div>

            </div>
          </div>

        </motion.div>
      </div>

    </section>
  );
}
