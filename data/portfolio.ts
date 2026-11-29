// Conteúdo do portfólio. Repositórios reais de github.com/edu-vini;
// estrelas, commits, métricas e contatos são fictícios (demonstração).

export type Lang = "Java" | "PHP" | "JavaScript" | "TypeScript" | "Dart";

export interface Project {
  name: string;
  lang: Lang;
  description: string;
  tags: string[];
  stars: number;
  commits: number;
  featured?: boolean;
  url?: string;
  urlLabel?: string;
}

export const GITHUB_USER = "edu-vini";

export const LANG_COLORS: Record<Lang, string> = {
  Java: "#B07219",
  PHP: "#4F5D95",
  JavaScript: "#D4B21C",
  TypeScript: "#3178C6",
  Dart: "#00B4AB",
};

export const projects: Project[] = [
  {
    name: "viaecommerce",
    lang: "JavaScript",
    featured: true,
    description: "Solução completa de comércio eletrônico multi-inquilino (Multi-Tenancy) para hospedar e gerenciar múltiplas lojas.",
    tags: ["Multi-Tenancy", "E-commerce", "Web"],
    stars: 0,
    commits: 0,
    url: "https://ecommerce.viasolutions.com.br",
    urlLabel: "Acessar sistema ↗",
  },
  {
    name: "viatube",
    lang: "JavaScript",
    featured: true,
    description: "Plataforma self-hosted para assistir a vídeos sincronizados em tempo real com amigos.",
    tags: ["Tempo real", "Self-hosted", "Web"],
    stars: 0,
    commits: 0,
    url: "https://tube.viasolutions.com.br",
    urlLabel: "Acessar sistema ↗",
  },
  {
    name: "viamessaging",
    lang: "TypeScript",
    description: "API moderna e autônoma baseada no protocolo WhatsApp Web (Multi-Device via Baileys) para automação e mensageria.",
    tags: ["WhatsApp API", "Baileys", "TypeScript"],
    stars: 0,
    commits: 0,
    url: "https://github.com/edu-vini/viamessaging",
    urlLabel: "Abrir repo ↗",
  },
  {
    name: "viafoodly",
    lang: "Dart",
    description: "Aplicação voltada ao setor de alimentação e delivery integrada ao ecossistema Via Solutions.",
    tags: ["Dart", "Mobile", "Food"],
    stars: 0,
    commits: 0,
    url: "https://foodly.viasolutions.com.br",
    urlLabel: "Acessar sistema ↗",
  },
  {
    name: "viaontime",
    lang: "PHP",
    description: "Sistema de controle de ponto eletrônico e gestão de horários com registro digital eficiente para empresas.",
    tags: ["PHP", "Ponto eletrônico", "SaaS"],
    stars: 0,
    commits: 0,
    url: "https://ontime.viasolutions.com.br",
    urlLabel: "Acessar sistema ↗",
  },
  {
    name: "viadocs",
    lang: "JavaScript",
    description: "Automação de consulta e gestão de documentos fiscais eletrônicos (NF-e / NFC-e) destinados ao CNPJ.",
    tags: ["NF-e / NFC-e", "Fiscal", "Automação"],
    stars: 0,
    commits: 0,
  },
];

export interface StackKey {
  name: string;
  category: string;
  level: number; // 0–10
  detail: string;
}

export const stack: StackKey[] = [
  { name: "Next.js", category: "Front-end", level: 8, detail: "App Router, Server Components e rotas de API. Este portfólio roda nele." },
  { name: "TypeScript", category: "Front-end", level: 9, detail: "Tipagem de ponta a ponta, do contrato da API ao componente." },
  { name: "PHP", category: "Back-end", level: 10, detail: "Laravel em APIs, Adianti nos ERPs migrados do Fivewin." },
  { name: "Java", category: "Back-end", level: 9, detail: "Spring Boot para APIs REST e serviços de impressão direta." },
  { name: "Oracle", category: "Dados", level: 8, detail: "Functions, procedures e packages com regra de negócio contábil." },
  { name: "MySQL", category: "Dados", level: 9, detail: "Views analíticas e consultas de apuração de ponto e vendas." },
  { name: "NFC-e", category: "Fiscal", level: 9, detail: "Emissão de cupom fiscal eletrônico com cálculo de ICMS, FCP e ST." },
  { name: "TEF", category: "Pagamento", level: 8, detail: "Transações de cartão integradas ao PDV via GetCard." },
  { name: "ESC/POS", category: "Hardware", level: 9, detail: "Comandos para impressoras térmicas de bobina, via USB ou Bluetooth." },
  { name: "Docker", category: "Infra", level: 7, detail: "Ambientes de homologação idênticos à produção." },
  { name: "Actions", category: "Infra", level: 7, detail: "CI/CD com lint, testes, build de imagem e deploy." },
  { name: "Laravel", category: "Back-end", level: 8, detail: "Rotas, filas e Eloquent em sistemas de gestão." },
];

export const stats = [
  { value: "32", unit: "", label: "repositórios entre projetos e orgs" },
  { value: "8", unit: "", label: "sistemas na Via Solutions PB" },
  { value: "6", unit: "+", label: "linguagens em produção" },
  { value: "5", unit: "+ anos", label: "em sistemas fiscais e ERPs" },
];

export const timeline = [
  { period: "2025 → hoje", role: "Desenvolvedor Full Stack & Backend", org: "Via Solutions PB", text: "Arquitetura e desenvolvimento do ecossistema Via Solutions: ViaERP, ViaOnTime (ponto eletrônico), ViaDocs (consulta de NF-e/NFC-e), ViaEcommerce (multi-tenant), ViaFoodly (Dart/mobile), ViaFit, além de DirectPrint e integrações TEF.", status: "Em aberto", open: true },
  { period: "2021 → hoje", role: "Desenvolvedor Web", org: "Inteligence Gestão Empresarial", text: "Desenvolvimento e manutenção de módulos de ERP e PDV (InteligenceERP / OrganizeWeb). Atuação com migração de sistemas legados em xBase/Fivewin para PHP/Adianti, controle de acesso por perfil e emissão fiscal automatizada.", status: "Em aberto", open: true },
  { period: "2022 → 2024", role: "Graduação em Sistemas para Internet", org: "Estácio", text: "Base em arquitetura web, bancos de dados relacionais e engenharia de software.", status: "Concluído", open: false },
  { period: "2018 → 2021", role: "Técnico em Eletrotécnica", org: "IFPB", text: "De onde vem a intimidade com impressoras térmicas, leitores e qualquer coisa ligada numa porta serial.", status: "Concluído", open: false },
];

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
  actionLabel: string;
  external?: boolean;
}

export const WHATSAPP_NUMBER = "5583981345092";
export const WHATSAPP_DEFAULT_TEXT = "Olá, Vinicius! Vi seu portfólio e gostaria de conversar sobre um projeto.";

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const contacts: ContactChannel[] = [
  {
    label: "E-mail",
    value: "vinyeduardo95@gmail.com",
    href: "mailto:vinyeduardo95@gmail.com",
    actionLabel: "Enviar e-mail ↗",
  },
  {
    label: "WhatsApp",
    value: "+55 83 98134-5092",
    href: buildWhatsAppUrl(WHATSAPP_DEFAULT_TEXT),
    actionLabel: "Conversar ↗",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/eduvini/",
    href: "https://www.linkedin.com/in/eduvini/",
    actionLabel: "Abrir perfil ↗",
    external: true,
  },
];
