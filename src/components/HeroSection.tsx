import React from "react";
import {
  BookOpen,
  ClipboardList,
  ShieldCheck,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { projectData } from "@/data/projectData";

/**
 * Seção inicial (primeira dobra) da página.
 * Apresenta o selo institucional do IFPI/TADS, o benefício principal do projeto
 * e botões grandes de ação pensados para navegação no celular.
 */
export function HeroSection() {
  const { institution, hero } = projectData;

  return (
    <section
      id="inicio"
      aria-labelledby="titulo-principal"
      className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-slate-50 px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20"
    >
      {/* Elementos visuais decorativos suaves ao fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-amber-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-16 h-64 w-64 rounded-full bg-emerald-100/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Coluna principal de texto e ações */}
          <div className="lg:col-span-7">
            <h1
              id="titulo-principal"
              className="text-3xl leading-tight font-extrabold tracking-tight text-slate-800 sm:text-4xl lg:text-5xl"
            >
              {hero.title}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              {hero.description}
            </p>

            {/* Botões de ação com área de toque ampla para celular */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={hero.primaryCta.href}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-sky-600 px-7 py-3.5 text-base font-bold text-white shadow-md transition-all hover:bg-sky-700 hover:shadow-lg sm:text-lg"
              >
                <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{hero.primaryCta.label}</span>
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border-2 border-emerald-500 bg-white px-7 py-3.5 text-base font-bold text-emerald-700 transition-colors hover:bg-emerald-50 sm:text-lg"
              >
                <ClipboardList className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-600 sm:text-base">
              <Sparkles
                className="h-4 w-4 shrink-0 text-amber-500"
                aria-hidden="true"
              />
              <span>{hero.trustNote}</span>
            </p>
          </div>

          {/* Cartão ilustrativo acolhedor de destaque */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-lg sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                  <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-amber-800">
                    {institution.extensionLabel}
                  </span>
                  <h2 className="mt-1 text-xl font-extrabold text-slate-800">
                    {institution.projectTitle}
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-base text-slate-600">
                {institution.projectSubtitle}.
              </p>

              {/* Resumo visual rápido do que o visitante encontra na página */}
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3 rounded-2xl bg-sky-50/70 p-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
                    1
                  </span>
                  <span className="text-base font-medium text-slate-700">
                    Orientações acolhedoras para famílias e escolas
                  </span>
                </li>
                <li className="flex items-start gap-3 rounded-2xl bg-amber-50/80 p-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                    2
                  </span>
                  <span className="text-base font-medium text-slate-700">
                    Cartilha Digital gratuita pronta para enviar no WhatsApp
                  </span>
                </li>
                <li className="flex items-start gap-3 rounded-2xl bg-emerald-50/80 p-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                    3
                  </span>
                  <span className="text-base font-medium text-slate-700">
                    Pesquisa rápida e anônima para construir soluções juntos
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
