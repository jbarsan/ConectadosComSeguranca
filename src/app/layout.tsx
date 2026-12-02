import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { projectData } from "@/data/projectData";

// Carrega a fonte Nunito (arredondada, acolhedora e altamente legível) via Google Fonts
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

// Metadados de SEO e OpenGraph otimizados para pré-visualização no WhatsApp
export const metadata: Metadata = {
  title: projectData.seo.title,
  description: projectData.seo.description,
  openGraph: {
    title: projectData.seo.title,
    description: projectData.seo.description,
    url: projectData.seo.siteUrl,
    siteName: projectData.institution.projectTitle,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: projectData.seo.title,
    description: projectData.seo.description,
  },
};

/**
 * Layout raiz da aplicação.
 * Envolve todas as páginas com a barra de navegação, conteúdo principal e rodapé institucional.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={nunito.variable}>
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-800 antialiased">
        {/* Link de salto para acessibilidade via teclado */}
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-sky-700 focus:px-4 focus:py-2 focus:font-bold focus:text-white"
        >
          Ir para o conteúdo principal
        </a>

        <Navbar />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
