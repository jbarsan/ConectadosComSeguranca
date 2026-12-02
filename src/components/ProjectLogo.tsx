import React from "react";

interface ProjectLogoProps {
  // Permite ajustar o tamanho do logotipo conforme o local de uso (ex: cabeçalho ou rodapé)
  compact?: boolean;
}

/**
 * Logotipo vetorial (SVG) do projeto Conectados com Segurança.
 * Combina um escudo acolhedor com elementos lúdicos (sorriso e blocos coloridos)
 * para transmitir proteção digital, infância e confiança.
 */
export function ProjectLogo({ compact = false }: ProjectLogoProps) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Ícone vetorial leve e amigável */}
      <svg
        width={compact ? 40 : 48}
        height={compact ? 40 : 48}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Fundo circular suave azul-céu */}
        <circle cx="32" cy="32" r="30" fill="#E0F2FE" />

        {/* Escudo protetor arredondado em azul principal */}
        <path
          d="M32 10C22.5 14 15 15.2 15 15.2V31.5C15 43.2 22.4 51.6 32 55C41.6 51.6 49 43.2 49 31.5V15.2C49 15.2 41.5 14 32 10Z"
          fill="#0284C7"
        />

        {/* Tela interna acolhedora em branco */}
        <rect x="21" y="21" width="22" height="17" rx="5" fill="#FFFFFF" />

        {/* Olhos alegres e sorriso amigável representando a infância */}
        <circle cx="27.5" cy="28" r="2" fill="#0284C7" />
        <circle cx="36.5" cy="28" r="2" fill="#0284C7" />
        <path
          d="M27.5 32.5C28.8 34.4 35.2 34.4 36.5 32.5"
          stroke="#F59E0B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Detalhes lúdicos: estrela/ponto solar e folha/ponto esmeralda */}
        <circle cx="48" cy="15" r="5" fill="#F59E0B" />
        <circle cx="16" cy="46" r="4" fill="#10B981" />
      </svg>

      {/* Tipografia arredondada com o nome do projeto */}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-extrabold tracking-tight text-slate-800 ${
            compact ? "text-lg" : "text-xl sm:text-2xl"
          }`}
        >
          Conectados{" "}
          <span className="text-sky-600">com Segurança</span>
        </span>
        {!compact && (
          <span className="text-xs font-semibold text-slate-500">
            IFPI • Campus Teresina Central
          </span>
        )}
      </div>
    </div>
  );
}
