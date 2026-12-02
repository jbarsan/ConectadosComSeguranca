// Arquivo centralizado com todos os textos, links, dados dos gráficos e informações da equipe.
// Esta estrutura facilita futuras atualizações pelos alunos do curso de TADS do IFPI.

export interface NavItem {
  label: string;
  href: string;
}

export interface AudienceCardData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  accentColor: "sky" | "emerald";
}

export interface StepItemData {
  stepNumber: string;
  title: string;
  description: string;
  badge: string;
  color: "sky" | "amber" | "emerald";
}

export interface ChartBarItem {
  label: string;
  percentage: number;
  colorClass: string;
}

export interface ChartCardData {
  id: string;
  title: string;
  simpleExplanation: string;
  sourceLabel: string;
  bars: ChartBarItem[];
}

export interface FormCardData {
  id: string;
  audience: string;
  title: string;
  description: string;
  buttonText: string;
  // Substitua pelo link real do Google Forms correspondente
  formUrl: string;
  accentColor: "sky" | "emerald";
}

export interface TeamMember {
  name: string;
  role: string;
}

export const projectData = {
  // Informações institucionais e identificação do projeto
  institution: {
    name: "Instituto Federal do Piauí (IFPI) — Campus Teresina Central",
    course: "Curso de Tecnologia em Análise e Desenvolvimento de Sistemas (TADS)",
    shortSeal: "IFPI — Campus Teresina Central | TADS",
    projectTitle: "Conectados com Segurança",
    projectSubtitle:
      "Uso consciente e seguro da tecnologia por crianças e adolescentes",
    extensionLabel: "Projeto de Extensão Universitária",
  },

  // Metadados para SEO e compartilhamento em aplicativos como o WhatsApp (OpenGraph)
  seo: {
    title: "Conectados com Segurança | IFPI — Campus Teresina Central",
    description:
      "Orientações simples, acolhedoras e baseadas em evidências para ajudar famílias e escolas a cuidar do uso de telas e internet por crianças e adolescentes.",
    siteUrl: "https://conectados-com-seguranca.vercel.app",
  },

  // Itens de navegação da barra superior
  navigation: [
    { label: "Sobre", href: "#sobre" },
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Diagnóstico", href: "#diagnostico" },
    { label: "Cartilha", href: "#cartilha" },
    { label: "Questionários", href: "#formularios" },
  ] as NavItem[],

  // Conteúdo da primeira dobra (Hero)
  hero: {
    title: "Tecnologia com mais cuidado, diálogo e segurança no dia a dia",
    description:
      "Um projeto de extensão do IFPI feito para caminhar junto com pais, mães, responsáveis e professores. Ajudamos você a entender o mundo digital das crianças e adolescentes com informação clara e sem julgamentos.",
    primaryCta: {
      label: "Acessar Cartilha Gratuita",
      href: "#cartilha",
    },
    secondaryCta: {
      label: "Participar da Pesquisa",
      href: "#formularios",
    },
    trustNote:
      "Conteúdo gratuito, linguagem simples e pensado para leitura rápida no celular.",
  },

  // Seção "O que é e para quem é"
  about: {
    sectionLabel: "Sobre o Projeto",
    title: "Por que falar sobre segurança digital em família e na escola?",
    description:
      "Celulares, tablets e computadores já fazem parte da rotina de crianças e jovens. Nosso objetivo não é proibir a tecnologia, mas oferecer caminhos práticos e acolhedores para que ela seja usada com equilíbrio, proteção e aprendizado.",
    cards: [
      {
        id: "pais",
        title: "Para Pais, Mães e Responsáveis",
        subtitle: "Cuidado dentro de casa",
        description:
          "Dicas práticas para conversar sobre internet sem brigas, combinar horários saudáveis de tela e proteger a privacidade dos filhos.",
        highlights: [
          "Como criar combinados de uso de telas em família",
          "Sinais de atenção sobre jogos, vídeos e redes sociais",
          "Passos simples para ativar controles de proteção no celular",
        ],
        accentColor: "sky",
      },
      {
        id: "professores",
        title: "Para Professores e Profissionais da Educação",
        subtitle: "Apoio no ambiente escolar",
        description:
          "Materiais de apoio para trabalhar cidadania digital em sala de aula, prevenir situações de risco online e fortalecer a parceria entre escola e família.",
        highlights: [
          "Como abordar o uso saudável da internet com os alunos",
          "Orientações sobre respeito e convivência nos grupos escolares",
          "Apoio para identificar e lidar com casos de desconforto online",
        ],
        accentColor: "emerald",
      },
    ] as AudienceCardData[],
  },

  // Seção "Como Funciona" (Ciclo de 3 etapas)
  howItWorks: {
    sectionLabel: "Nossa Metodologia",
    title: "Como construímos este trabalho com a comunidade",
    description:
      "Nosso projeto funciona em três etapas contínuas, unindo a escuta da comunidade ao conhecimento acadêmico do IFPI.",
    steps: [
      {
        stepNumber: "01",
        badge: "Escuta Ativa",
        title: "Diagnóstico com a Comunidade",
        description:
          "Ouvimos famílias e educadores por meio de questionários rápidos e anônimos para entender as principais dúvidas, hábitos e desafios com as telas.",
        color: "sky",
      },
      {
        stepNumber: "02",
        badge: "Cuidado e Clareza",
        title: "Tradução Científica",
        description:
          "Estudamos pesquisas atuais sobre infância, saúde e segurança digital e transformamos esses conhecimentos em orientações fáceis de aplicar.",
        color: "amber",
      },
      {
        stepNumber: "03",
        badge: "Acesso Aberto",
        title: "Entrega à Comunidade",
        description:
          "Compartilhamos gratuitamente nossa Cartilha Digital e os resultados do diagnóstico para apoiar casas e escolas em Teresina e em todo o Brasil.",
        color: "emerald",
      },
    ] as StepItemData[],
  },

  // Seção de Gráficos do Diagnóstico (dados ilustrativos iniciais — substituir pelos resultados reais do Google Forms)
  charts: {
    sectionLabel: "Retrato da Comunidade",
    title: "O que já observamos em nosso diagnóstico",
    description:
      "Abaixo estão exemplos de como apresentamos as respostas dos questionários de forma visual e direta. Os valores podem ser atualizados a qualquer momento conforme novas respostas chegam.",
    disclaimer:
      "Dados ilustrativos iniciais de demonstração. Atualize os percentuais em src/data/projectData.ts com os resultados consolidados do Google Forms.",
    items: [
      {
        id: "tempo-tela",
        title: "Tempo diário de uso de telas fora da escola",
        simpleExplanation:
          "A maioria das crianças e adolescentes passa mais de 2 horas por dia conectada em momentos de lazer, o que reforça a importância de combinar pausas e horários.",
        sourceLabel: "Baseado nas respostas de famílias participantes",
        bars: [
          {
            label: "Até 1 hora por dia",
            percentage: 18,
            colorClass: "bg-emerald-500",
          },
          {
            label: "Entre 1 e 2 horas por dia",
            percentage: 34,
            colorClass: "bg-sky-500",
          },
          {
            label: "Mais de 2 horas por dia",
            percentage: 48,
            colorClass: "bg-amber-500",
          },
        ],
      },
      {
        id: "dialogo-seguranca",
        title: "Dúvidas mais frequentes de pais e educadores",
        simpleExplanation:
          "Muitos adultos querem ajudar, mas não sabem por onde começar. Por isso nossa cartilha foca em passos práticos e conversas tranquilas.",
        sourceLabel: "Levantamento inicial com responsáveis e docentes",
        bars: [
          {
            label: "Como configurar controle parental no celular",
            percentage: 76,
            colorClass: "bg-sky-600",
          },
          {
            label: "Como conversar sobre riscos sem assustar",
            percentage: 68,
            colorClass: "bg-emerald-500",
          },
          {
            label: "Quais jogos e aplicativos são adequados à idade",
            percentage: 61,
            colorClass: "bg-amber-500",
          },
        ],
      },
    ] as ChartCardData[],
  },

  // Seção da Cartilha Digital (PDF no Google Drive) e compartilhamento via WhatsApp
  booklet: {
    sectionLabel: "Material Gratuito",
    title: "Cartilha Digital: Conectados com Segurança",
    description:
      "Preparamos um guia ilustrado, leve e direto ao ponto para você ler no celular, salvar ou enviar no grupo da família e da escola.",
    highlights: [
      "Leitura rápida em formato PDF (abre direto no celular)",
      "Dicas práticas de diálogo, privacidade e tempo de tela",
      "100% gratuita e livre para compartilhar com outros pais e professores",
    ],
    // Substitua pelo link real de compartilhamento da Cartilha no Google Drive
    driveUrl: "https://drive.google.com/drive/folders/1VJjkpZKew4GF-Qj90VGmwsy-FEO_EhJc?usp=sharing",
    downloadButtonLabel: "Abrir Cartilha em PDF",
    whatsappButtonLabel: "Compartilhar no WhatsApp",
    whatsappShareMessage:
      "Olá! Conheça a Cartilha Digital gratuita 'Conectados com Segurança', um projeto do IFPI (Campus Teresina Central) com dicas simples para cuidar do uso de internet por crianças e adolescentes:",
  },

  // Seção de Integração com os Google Forms (únicos canais de participação externa)
  forms: {
    sectionLabel: "Participe da Pesquisa",
    title: "Sua opinião ajuda a melhorar nossas orientações",
    description:
      "A participação leva menos de 3 minutos e é totalmente anônima. Escolha o questionário que corresponde ao seu perfil:",
    cards: [
      {
        id: "form-pais",
        audience: "Famílias",
        title: "Questionário para Pais, Mães e Responsáveis",
        description:
          "Conte como é a rotina de uso de celulares, tablets e internet em casa e quais temas você gostaria de ver explicados na cartilha.",
        buttonText: "Responder como Responsável",
        // Link do Google Forms para Pais/Responsáveis
        formUrl: "https://forms.gle/q6aqTMJbXRJzxFdd6",
        accentColor: "sky",
      },
      {
        id: "form-professores",
        audience: "Educação",
        title: "Questionário para Professores e Educadores",
        description:
          "Compartilhe sua percepção sobre o uso da tecnologia pelos estudantes e como a escola pode apoiar as famílias nesse tema.",
        buttonText: "Responder como Educador(a)",
        // Link do Google Forms para Professores/Educadores
        formUrl: "https://forms.gle/WiuvFa7cCCtAMVBd6",
        accentColor: "emerald",
      },
    ] as FormCardData[],
  },

  // Créditos institucionais e equipe do projeto (sem dados de contato externos)
  footer: {
    coordinator: {
      name: "Prof. Aislan Rafael R. de Sousa",
      role: "Prof. da Disciplina de Extensão — IFPI Campus Teresina Central",
    },
    studentsTitle: "Estudantes Extensionistas (TADS)",
    students: [
      { name: "Irene Maria L. Costa", role: "Líder do Projeto" },
      { name: "João Carlos B. dos Santos", role: "Desenvolvimento" },
      { name: "Jorge C. B. R. Filho", role: "Pesquisa e Desenvolvimento" },
      { name: "Alexandre M. R. Coelhor", role: "Gestão de equipe e suporte" },
      { name: "Kaio Vinícius O. dos Santos", role: "Pesquisas" },
    ] as TeamMember[],
    copyrightNote:
      "Projeto de Extensão Curricular sem fins lucrativos. Instituto Federal do Piauí (IFPI) — Campus Teresina Central.",
  },
};
