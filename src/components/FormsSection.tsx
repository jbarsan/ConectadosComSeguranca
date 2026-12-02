import React from "react";
import { Users, GraduationCap, ExternalLink, ClipboardCheck } from "lucide-react";
import { projectData } from "@/data/projectData";

/**
 * Seção de integração com os formulários do Google Forms.
 * Oferece caminhos separados e claros para Pais/Responsáveis e Professores/Educadores.
 */
export function FormsSection() {
  const { forms } = projectData;

  return (
    <section
      id="formularios"
      aria-labelledby="titulo-formularios"
      className="bg-slate-50 px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho da seção */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-sky-100 px-4 py-1.5 text-sm font-bold text-sky-800">
            {forms.sectionLabel}
          </span>
          <h2
            id="titulo-formularios"
            className="mt-3 text-2xl font-extrabold text-slate-800 sm:text-3xl lg:text-4xl"
          >
            {forms.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {forms.description}
          </p>
        </div>

        {/* Cartões dos Google Forms */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {forms.cards.map((form) => {
            const isSky = form.accentColor === "sky";

            return (
              <article
                key={form.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                        isSky
                          ? "bg-sky-100 text-sky-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {isSky ? (
                        <Users className="h-6 w-6" aria-hidden="true" />
                      ) : (
                        <GraduationCap className="h-6 w-6" aria-hidden="true" />
                      )}
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                        isSky
                          ? "bg-sky-100 text-sky-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {form.audience}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-slate-800 sm:text-2xl">
                    {form.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {form.description}
                  </p>
                </div>

                {/* Botão grande e acessível para abrir o Google Forms */}
                <div className="mt-7">
                  <a
                    href={form.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${form.buttonText} no Google Forms em nova aba`}
                    className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors ${
                      isSky
                        ? "bg-sky-600 hover:bg-sky-700"
                        : "bg-emerald-600 hover:bg-emerald-700"
                    }`}
                  >
                    <ClipboardCheck
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{form.buttonText}</span>
                    <ExternalLink
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
