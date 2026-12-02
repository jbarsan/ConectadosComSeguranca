import React from "react";
import { MessageSquareHeart, BookOpenCheck, Share2 } from "lucide-react";
import { projectData } from "@/data/projectData";

/**
 * Seção "Como Funciona".
 * Explica em 3 etapas simples o ciclo do projeto de extensão:
 * 1. Diagnóstico com a comunidade, 2. Tradução científica e 3. Entrega à comunidade.
 */
export function HowItWorks() {
  const { howItWorks } = projectData;

  // Mapeia cores e ícones de acordo com cada etapa definida em projectData.ts
  const styleByColor = {
    sky: {
      cardBg: "bg-white border-sky-100",
      badgeBg: "bg-sky-100 text-sky-800",
      iconBg: "bg-sky-600 text-white",
      Icon: MessageSquareHeart,
    },
    amber: {
      cardBg: "bg-white border-amber-100",
      badgeBg: "bg-amber-100 text-amber-800",
      iconBg: "bg-amber-500 text-white",
      Icon: BookOpenCheck,
    },
    emerald: {
      cardBg: "bg-white border-emerald-100",
      badgeBg: "bg-emerald-100 text-emerald-800",
      iconBg: "bg-emerald-500 text-white",
      Icon: Share2,
    },
  };

  return (
    <section
      id="como-funciona"
      aria-labelledby="titulo-como-funciona"
      className="bg-slate-50 px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho da seção */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-bold text-amber-800">
            {howItWorks.sectionLabel}
          </span>
          <h2
            id="titulo-como-funciona"
            className="mt-3 text-2xl font-extrabold text-slate-800 sm:text-3xl lg:text-4xl"
          >
            {howItWorks.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {howItWorks.description}
          </p>
        </div>

        {/* Cartões das 3 etapas */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {howItWorks.steps.map((step) => {
            const theme = styleByColor[step.color];
            const StepIcon = theme.Icon;

            return (
              <article
                key={step.stepNumber}
                className={`relative flex flex-col rounded-3xl border p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7 ${theme.cardBg}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${theme.iconBg}`}
                  >
                    <StepIcon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${theme.badgeBg}`}
                  >
                    {step.badge}
                  </span>
                </div>

                <p className="mt-5 text-sm font-extrabold text-slate-400">
                  Etapa {step.stepNumber}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-800">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
