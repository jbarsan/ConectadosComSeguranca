import React from "react";
import { ProjectLogo } from "./ProjectLogo";
import { projectData } from "@/data/projectData";

/**
 * Rodapé institucional do projeto.
 * Exibe apenas os créditos institucionais (IFPI/TADS), coordenação e equipe de alunos,
 * sem formulários próprios, e-mails, telefones ou links de redes sociais.
 */
export function Footer() {
  const { institution, footer } = projectData;

  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Identificação institucional */}
          <div className="md:col-span-5">
            <ProjectLogo compact />
            <p className="mt-4 text-base font-semibold text-slate-700">
              {institution.name}
            </p>
            <p className="mt-1 text-base text-slate-600">
              {institution.course}
            </p>
          </div>

          {/* Coordenação */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
              Coordenação
            </h2>
            <p className="mt-3 text-base font-bold text-slate-800">
              {footer.coordinator.name}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {footer.coordinator.role}
            </p>
          </div>

          {/* Equipe de alunos */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
              {footer.studentsTitle}
            </h2>
            <ul className="mt-3 space-y-2">
              {footer.students.map((student) => (
                <li key={student.name} className="text-base text-slate-700">
                  <span className="font-bold text-slate-800">
                    {student.name}
                  </span>{" "}
                  <span className="text-sm text-slate-500">
                    — {student.role}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">
          <p>{footer.copyrightNote}</p>
        </div>
      </div>
    </footer>
  );
}
