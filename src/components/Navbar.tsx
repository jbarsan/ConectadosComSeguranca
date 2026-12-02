"use client";

import React, { useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";
import { ProjectLogo } from "./ProjectLogo";
import { projectData } from "@/data/projectData";

/**
 * Barra de navegação fixa no topo da página.
 * Possui menu responsivo para celulares (mobile-first) e atalho rápido para a cartilha.
 */
export function Navbar() {
  // Controla a abertura e o fechamento do menu em telas pequenas
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleCloseMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Link do logotipo que retorna ao início da página */}
        <a
          href="#inicio"
          aria-label="Voltar ao início da página Conectados com Segurança"
          className="rounded-lg focus-visible:outline-none"
          onClick={handleCloseMenu}
        >
          <ProjectLogo compact />
        </a>

        {/* Navegação para telas médias e grandes */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 md:flex"
        >
          {projectData.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-base font-semibold text-slate-700 transition-colors hover:text-sky-600"
            >
              {item.label}
            </a>
          ))}

          {/* Botão de acesso rápido à Cartilha Digital */}
          <a
            href="#cartilha"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-sky-600 px-5 py-2.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-sky-700"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Ver Cartilha</span>
          </a>
        </nav>

        {/* Botão de menu para dispositivos móveis */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="menu-movel"
          aria-label={isMenuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-700 md:hidden"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Gaveta de navegação móvel com botões grandes para toque */}
      {isMenuOpen && (
        <nav
          id="menu-movel"
          aria-label="Navegação móvel"
          className="border-t border-sky-100 bg-white px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {projectData.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleCloseMenu}
                  className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-semibold text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-700"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#formularios"
                onClick={handleCloseMenu}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 text-base font-bold text-white shadow-sm transition-colors hover:bg-sky-700"
              >
                Participar da Pesquisa
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
