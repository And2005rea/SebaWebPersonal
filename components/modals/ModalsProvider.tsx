// components/modals/ModalsProvider.tsx
"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { useModal } from "@/lib/hooks/useModal";
import { LoadingSpinner } from "@/components/ui/loading";

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 20
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: {
      duration: 0.2,
      ease: "easeIn"
    }
  }
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 }
};

function CalendlyEmbed({ onLoad, isCompact = false }: { onLoad: () => void; isCompact?: boolean }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = () => {
      onLoad();
      // Asegurarse de que el widget está renderizado
      const checkWidget = setInterval(() => {
        if (document.querySelector('.calendly-inline-widget iframe')) {
          clearInterval(checkWidget);
          onLoad();
        }
      }, 100);
      setTimeout(() => clearInterval(checkWidget), 5000); // Timeout después de 5s
    };
    script.onerror = () => setHasError(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [onLoad]);

  if (hasError) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-500 mb-4">Error al cargar el calendario.</p>
        <Button 
          onClick={() => window.location.reload()}
          variant="outline"
          className="text-white border-white/20 hover:bg-white/10"
        >
          Intentar nuevamente
        </Button>
      </div>
    );
  }

  return (
    <div
      className="calendly-inline-widget"
      data-url="https://calendly.com/sebachuffer/reunion?hide_event_type_details=1&hide_gdpr_banner=1"
      style={{ minWidth: '320px', height: isCompact ? '600px' : '700px' }}
    />
  );
}

export function ModalsProvider({ children }: { children: React.ReactNode }) {
  const { isOpen, type, data, closeModal, openModal } = useModal();
  const [isCalendlyLoading, setIsCalendlyLoading] = useState(true);

  const handleCalendlyLoad = () => {
    setIsCalendlyLoading(false);
  };

  useEffect(() => {
    if (!isOpen) {
      setIsCalendlyLoading(true);
    }
    // Bloquear el scroll cuando el modal está abierto
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Manejar la tecla Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, closeModal]);

  const renderModalContent = () => {
    switch (type) {
      case "calendly":
        // Modal compacto de Calendly
        return (
          <div className="bg-black/90 backdrop-blur-xl rounded-3xl overflow-hidden w-full max-w-3xl mx-auto">
            <div className="relative">
              {/* Header compacto */}
              <div className="p-5 border-b border-white/10 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {data?.title || "Agenda una Consulta"}
                  </h2>
                  <p className="text-gray-400 text-sm mt-1">
                    {data?.description || "Selecciona el horario que mejor te convenga"}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10 transition-colors duration-200"
                  onClick={closeModal}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Content */}
              <div className="relative">
                {isCalendlyLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-black/95 to-black/90 backdrop-blur-lg"
                  >
                    {/* Contenedor principal con borde */}
                    <div className="p-12 rounded-3xl bg-black/50 backdrop-blur-md border border-white/10">
                      <LoadingSpinner />
                    </div>
                  </motion.div>
                )}
                <CalendlyEmbed onLoad={handleCalendlyLoad} isCompact={true} />
              </div>
            </div>
          </div>
        );

      case "service":
        return (
          <div className="bg-black/90 backdrop-blur-xl rounded-3xl overflow-hidden w-full max-w-4xl mx-auto transform-gpu">
            <div className="relative">
              {/* Header con imagen de fondo */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={data?.image || "/placeholder.jpg"}
                  alt={data?.title || "Servicio"}
                  fill
                  priority
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.jpg"
                  }}
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black" />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-4 text-white hover:bg-white/10 transition-all duration-200"
                  onClick={closeModal}
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>

              {/* Contenido */}
              <div className="p-8">
                <h2 className="text-3xl font-bold text-white mb-4">
                  {data?.title}
                </h2>
                <p className="text-gray-300 text-lg mb-8">
                  {data?.description}
                </p>

                {/* Características */}
                {data?.features && (
                  <div className="space-y-6 mb-8">
                    <h3 className="text-xl font-semibold text-white">
                      Características Principales
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {data.features.map((feature: string, index: number) => (
                        <motion.li 
                          key={index} 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-3 text-gray-300 group hover:transform hover:translate-x-2 transition-all duration-300"
                        >
                          <Sparkles className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1 group-hover:rotate-12 transition-transform" />
                          <span className="group-hover:text-white transition-colors">
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-6 text-lg transform hover:scale-[1.02] transition-all duration-300"
                  onClick={() => {
                    closeModal();
                    setTimeout(() => {
                      openModal("calendly", {
                        title: "Agenda una Consulta",
                        description: "Selecciona el horario que mejor te convenga"
                      });
                    }, 300);
                  }}
                >
                  Agendar Consulta Gratuita
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {children}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8 overflow-y-auto">
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={closeModal}
            />
            
            <motion.div
              className="relative z-10 w-full"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {renderModalContent()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}