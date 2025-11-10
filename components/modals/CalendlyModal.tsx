"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/loading";

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CalendlyModal({ isOpen, onClose }: CalendlyModalProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Cargamos el script de Calendly
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Reset loading state when modal opens
  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
    }
  }, [isOpen]);

  return (
    <div className="bg-black/90 backdrop-blur-xl rounded-3xl overflow-hidden w-full max-w-4xl">
      <div className="relative">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <h2 className="text-2xl font-bold text-white">
            Agenda una Consulta
          </h2>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10"
            onClick={onClose}
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Content */}
        <div className="relative">
          {isLoading && <LoadingSpinner />}
          
          <div 
            className={`transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
          >
            <div
              className="calendly-inline-widget"
              data-url="https://calendly.com/sebachuffer/reunion?hide_event_type_details=1&hide_gdpr_banner=1"
              style={{
                minWidth: "320px",
                height: "700px"
              }}
              onLoad={() => setIsLoading(false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}