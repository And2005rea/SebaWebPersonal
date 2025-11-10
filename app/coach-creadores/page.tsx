"use client";

import React from "react";
import { motion } from "framer-motion";
import { useModal } from "@/lib/hooks/useModal";

// Importar los componentes mejorados
import HeroSection from "@/components/coach/HeroSection";
import { BenefitsSection } from "@/components/coach/BenefitsSection";
import { ModulesSection } from "@/components/coach/ModulesSection";
import { AreasSection } from "@/components/coach/AreasSection";
import { PricingSection } from "@/components/coach/PricingSection";
import { FaqProgramSection } from "@/components/coach/FaqProgramSection";
import { InterestCounter } from "@/components/coach/InterestCounter";
import NewsletterSection from "@/components/sections/NewsletterSection";

export default function CoachPage() {
  const { openModal } = useModal();

  const handleReservarClick = () => {
    openModal("calendly", {
      title: "Aplicar al Programa Coach de Creadores",
      description: "Agenda una llamada para conocer si el programa es ideal para ti"
    });
  };

  return (
    <main className="relative">
      {/* Hero Section */}
      <HeroSection />

      {/* Qué Hace Único Mi Programa */}
      <BenefitsSection />

      {/* The Creator Framework */}
      <ModulesSection />

      {/* Áreas que Trabajamos */}
      <AreasSection />

      {/* Contador de Interés */}
      <InterestCounter />



      {/* Countdown Section */}
      <CountdownSection />

      {/* Pricing */}
      <PricingSection onReservar={handleReservarClick} />

      {/* FAQ */}
      <FaqProgramSection />

      {/* Newsletter */}
      <NewsletterSection />
    </main>
  );
}