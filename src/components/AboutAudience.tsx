import React from "react";
import { HeartHandshake, School, CheckCircle2 } from "lucide-react";
import { projectData } from "@/data/projectData";

/**
 * Seção "O que é e para quem é".
 * Apresenta o propósito do projeto em linguagem acolhedora e destaca os dois públicos principais:
 * pais/responsáveis e professores/profissionais da educação.
 */
export function AboutAudience() {
  const { about } = projectData;

  return (
    <section
      id="sobre"
      aria-labelledby="titulo-sobre"
      className="bg-white px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho da seção */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-sky-100 px-4 py-1.5 text-sm font-bold text-sky-800">
            {about.sectionLabel}
          </span>
          <h2
            id="titulo-sobre"
            className="mt-3 text-2xl font-extrabold text-slate-800 sm:text-3xl lg:text-4xl"
          >
            {about.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {about.description}
          </p>
        </div>

        {/* Grade com os cartões de público-alvo */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {about.cards.map((card) => {
            const isSky = card.accentColor === "sky";

            return (
              <article
                key={card.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8 ${
                  isSky
                    ? "border-sky-100 bg-sky-50/40"
                    : "border-emerald-100 bg-emerald-50/40"
                }`}
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                        isSky
                          ? "bg-sky-100 text-sky-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {isSky ? (
                        <HeartHandshake
                          className="h-7 w-7"
                          aria-hidden="true"
                        />
                      ) : (
                        <School className="h-7 w-7" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <span
                        className={`text-sm font-bold uppercase tracking-wide ${
                          isSky ? "text-sky-700" : "text-emerald-700"
                        }`}
                      >
                        {card.subtitle}
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
                        {card.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    {card.description}
                  </p>

                  {/* Lista de pontos práticos */}
                  <ul className="mt-6 space-y-3">
                    {card.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2
                          className={`mt-0.5 h-5 w-5 shrink-0 ${
                            isSky ? "text-sky-600" : "text-emerald-600"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-base font-medium text-slate-700">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
