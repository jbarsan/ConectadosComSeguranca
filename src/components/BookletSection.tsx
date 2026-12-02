import React from "react";
import {
  FileText,
  ExternalLink,
  Share2,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { projectData } from "@/data/projectData";

/**
 * Seção de destaque da Cartilha Digital (PDF hospedado no Google Drive).
 * Inclui botão para leitura/download e botão direto de compartilhamento no WhatsApp.
 */
export function BookletSection() {
  const { booklet } = projectData;

  // Monta o link de compartilhamento rápido pelo WhatsApp com mensagem acolhedora
  const whatsappText = encodeURIComponent(
    `${booklet.whatsappShareMessage} ${booklet.driveUrl}`
  );
  const whatsappUrl = `https://wa.me/?text=${whatsappText}`;

  return (
    <section
      id="cartilha"
      aria-labelledby="titulo-cartilha"
      className="bg-gradient-to-br from-sky-600 via-sky-700 to-sky-800 px-4 py-14 text-white sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 rounded-3xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-sm sm:p-10 lg:grid-cols-12">
          {/* Informações da Cartilha */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-amber-400 px-4 py-1.5 text-sm font-extrabold text-slate-900">
              {booklet.sectionLabel}
            </span>

            <h2
              id="titulo-cartilha"
              className="mt-4 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl"
            >
              {booklet.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-sky-50 sm:text-lg">
              {booklet.description}
            </p>

            <ul className="mt-6 space-y-3">
              {booklet.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
                    aria-hidden="true"
                  />
                  <span className="text-base font-medium text-white">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Botões de acesso ao PDF e compartilhamento via WhatsApp */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={booklet.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir Cartilha Digital em PDF no Google Drive em nova aba"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-amber-400 px-6 py-3.5 text-base font-extrabold text-slate-900 shadow-md transition-colors hover:bg-amber-300 sm:text-lg"
              >
                <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{booklet.downloadButtonLabel}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Compartilhar link da cartilha no WhatsApp em nova aba"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-emerald-500 px-6 py-3.5 text-base font-extrabold text-white shadow-md transition-colors hover:bg-emerald-400 sm:text-lg"
              >
                <Share2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{booklet.whatsappButtonLabel}</span>
              </a>
            </div>
          </div>

          {/* Cartão visual representando a capa da Cartilha */}
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-slate-800 shadow-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-sky-800">
                  Guia Digital PDF
                </span>
                <BookOpen
                  className="h-6 w-6 text-sky-600"
                  aria-hidden="true"
                />
              </div>

              <div className="my-6 rounded-2xl bg-sky-50 p-5 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                  IFPI • Campus Teresina Central
                </p>
                <h3 className="mt-2 text-2xl font-extrabold text-slate-800">
                  Conectados com Segurança
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-600">
                  Orientações práticas para famílias e escolas
                </p>
              </div>

              <p className="text-center text-sm font-semibold text-slate-500">
                Disponível gratuitamente pelo Google Drive
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
