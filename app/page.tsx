"use client";

import Hero from "@/components/sections/Hero";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import Services from "@/components/sections/Services";
import BioSection from "@/components/sections/BioSection";
import PartnersSection from "@/components/sections/PartnersSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import NewsletterSection from "@/components/sections/NewsletterSection";
import Press from "@/components/sections/Press";
import Contact from "@/components/sections/Contact";
import PressMediaSection from "@/components/sections/PressMediASection";
import InterviewsSection from "@/components/sections/InterviewsSection";
import BlogSection from "@/components/sections/BlogSection";


export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />

      <AchievementsSection />

      <PartnersSection />   {/* ✅ id va dentro del componente */}
      
      <ExpertiseSection />

      <BioSection />        {/* ✅ id adentro */}

      <Services />          {/* ✅ id adentro */}

      <PressMediaSection />

      <InterviewsSection />

      <TestimonialsSection />

      <NewsletterSection />

      <Contact />           {/* ✅ id adentro */}
    </main>
  );
}
