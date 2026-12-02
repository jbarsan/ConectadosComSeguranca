import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { AboutAudience } from "@/components/AboutAudience";
import { HowItWorks } from "@/components/HowItWorks";
import { ChartsSection } from "@/components/ChartsSection";
import { BookletSection } from "@/components/BookletSection";
import { FormsSection } from "@/components/FormsSection";

/**
 * Página inicial única (One-Page) do portal Conectados com Segurança.
 * Organizada em seções navegáveis com foco em leitura clara no celular e acessibilidade.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutAudience />
      <HowItWorks />
      <ChartsSection />
      <BookletSection />
      <FormsSection />
    </>
  );
}
