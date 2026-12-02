# Conectados com Segurança

Landing page institucional do projeto de extensão **Conectados com Segurança: Uso consciente e seguro da tecnologia por crianças e adolescentes**, desenvolvido no **Instituto Federal de Educação, Ciência e Tecnologia do Piauí (IFPI) — Campus Teresina Central**, no curso de **Tecnologia em Análise e Desenvolvimento de Sistemas (TADS)**.

---

## Sobre o Projeto

O portal tem como objetivo oferecer à comunidade externa (pais, mães, responsáveis, professores e profissionais da educação) um espaço leve, acessível e acolhedor com:

- **Apresentação do projeto** e orientações direcionadas a famílias e escolas;
- **Ciclo metodológico** em 3 etapas (Diagnóstico com a Comunidade, Tradução Científica e Entrega à Comunidade);
- **Gráficos do diagnóstico** com explicações simples e sem jargões técnicos;
- **Cartilha Digital gratuita (PDF via Google Drive)** com botão de compartilhamento rápido pelo WhatsApp;
- **Questionários anônimos (Google Forms)** para responsáveis e educadores.

> **Escopo e privacidade:** O projeto não utiliza formulários próprios de contato, e-mails, telefones ou links de redes sociais. Os únicos canais externos são os formulários do Google Forms e o link da Nuvem Digital.

---

## Tecnologias Utilizadas

- **Next.js** (App Router)
- **React** e **TypeScript**
- **Tailwind CSS** (v4)
- **Lucide React** (ícones)
- **Hospedagem sugerida:** Vercel

---

## Estrutura de Pastas

```text
src/
├── app/
│   ├── layout.tsx          # Fonte Nunito, metadados SEO/OpenGraph, Navbar e Footer
│   ├── page.tsx            # Página única (One-Page) com as seções navegáveis
│   └── globals.css         # Estilos globais, acessibilidade e rolagem suave
├── components/
│   ├── Navbar.tsx          # Barra de navegação fixa e responsiva (mobile-first)
│   ├── ProjectLogo.tsx     # Logotipo vetorial SVG do projeto
│   ├── HeroSection.tsx     # Primeira dobra com selo IFPI/TADS e botões principais
│   ├── AboutAudience.tsx   # Seção "Sobre o Projeto" para famílias e educadores
│   ├── HowItWorks.tsx      # Ciclo de 3 etapas do projeto de extensão
│   ├── ChartsSection.tsx   # Gráficos do diagnóstico em linguagem acessível
│   ├── BookletSection.tsx  # Destaque da Cartilha Digital + compartilhamento no WhatsApp
│   ├── FormsSection.tsx    # Acesso aos Google Forms (Pais e Professores)
│   └── Footer.tsx          # Créditos institucionais, coordenação e equipe de alunos
└── data/
    └── projectData.ts      # Arquivo centralizado de textos, links, gráficos e equipe
```

---

## Pré-requisitos

- **Node.js** (versão 20 ou superior recomendada)
- **npm** (incluso no Node.js)

---

## Como Executar Localmente

1. **Instale as dependências** (caso ainda não tenha instalado):
   ```bash
   npm install
   ```

2. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Acesse no navegador:**
   Abra [http://localhost:3000](http://localhost:3000) para visualizar a aplicação.

### Outros comandos úteis

- **Gerar build de produção:**
  ```bash
  npm run build
  ```
- **Executar a versão de produção localmente (após o build):**
  ```bash
  npm run start
  ```
- **Verificar linting:**
  ```bash
  npm run lint
  ```
- **Verificar tipagem TypeScript:**
  ```bash
  npx tsc --noEmit
  ```

---

## Como Atualizar Conteúdos, Links e Dados

Todos os textos, links e dados exibidos na página ficam centralizados em `src/data/projectData.ts`:

- **Links dos Google Forms:** atualize `forms.cards[].formUrl`
- **Link da Cartilha Digital (Google Drive):** atualize `booklet.driveUrl`
- **Dados dos gráficos do diagnóstico:** atualize `charts.items`
- **Equipe (coordenação e estudantes):** atualize `footer.coordinator` e `footer.students`
- **URL de produção (SEO/OpenGraph):** atualize `seo.siteUrl`

Não é necessário criar arquivo `.env` para o funcionamento atual do projeto.

---

## Instituição

**Instituto Federal do Piauí (IFPI) — Campus Teresina Central**  
Curso de Tecnologia em Análise e Desenvolvimento de Sistemas (TADS)
