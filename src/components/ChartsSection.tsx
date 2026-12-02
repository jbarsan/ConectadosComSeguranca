import React from "react";
import { BarChart3, Info } from "lucide-react";
import { projectData } from "@/data/projectData";

/**
 * Seção de Gráficos do Diagnóstico.
 * Exibe os resultados consolidados dos questionários (Google Forms) usando barras
 * acessíveis, sem dependências pesadas, e com explicações em linguagem simples.
 */
export function ChartsSection() {
  const { charts } = projectData;

  return (
    <section
      id="diagnostico"
      aria-labelledby="titulo-diagnostico"
      className="bg-white px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho da seção */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-bold text-emerald-800">
            {charts.sectionLabel}
          </span>
          <h2
            id="titulo-diagnostico"
            className="mt-3 text-2xl font-extrabold text-slate-800 sm:text-3xl lg:text-4xl"
          >
            {charts.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {charts.description}
          </p>
        </div>

        {/* Grade com os gráficos de barras responsivos */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {charts.items.map((chart) => (
            <article
              key={chart.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm sm:p-8"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                    <BarChart3 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-800">
                      {chart.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500">
                      {chart.sourceLabel}
                    </p>
                  </div>
                </div>

                {/* Lista de barras horizontais com leitura fácil no celular */}
                <div className="mt-6 space-y-5">
                  {chart.bars.map((bar) => (
                    <div key={bar.label}>
                      <div className="mb-1.5 flex items-baseline justify-between gap-3">
                        <span className="text-base font-semibold text-slate-700">
                          {bar.label}
                        </span>
                        <span className="shrink-0 text-base font-extrabold text-slate-800">
                          {bar.percentage}%
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label={bar.label}
                        aria-valuenow={bar.percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-4 w-full overflow-hidden rounded-full bg-slate-200"
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${bar.colorClass}`}
                          style={{ width: `${bar.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Explicação simples para o usuário final */}
              <div className="mt-6 rounded-2xl border border-sky-100 bg-white p-4">
                <p className="text-base leading-relaxed text-slate-700">
                  <strong className="font-bold text-sky-700">
                    O que isso mostra:{" "}
                  </strong>
                  {chart.simpleExplanation}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Aviso transparente sobre os dados exibidos */}
        <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm font-medium text-slate-500">
          <Info className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
          <span>{charts.disclaimer}</span>
        </p>
      </div>
    </section>
  );
}
