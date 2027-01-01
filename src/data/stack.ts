// Stack agrupada por frente. O campo icone aponta para um ícone do
// pacote simple-icons ou para um símbolo próprio em
// components/IconeStack.tsx. Só entra stack confirmada do Wallace.
export type Frente = {
  id: string;
  nome: string;
  itens: { nome: string; icone: string }[];
};

export const frentes: Frente[] = [
  {
    id: "frontend",
    nome: "Front-end",
    itens: [
      { nome: "React", icone: "siReact" },
      { nome: "Angular", icone: "siAngular" },
      { nome: "Next.js", icone: "siNextdotjs" },
      { nome: "TypeScript", icone: "siTypescript" },
      { nome: "Tailwind CSS", icone: "siTailwindcss" },
    ],
  },
  {
    id: "backend",
    nome: "Back-end e dados",
    itens: [
      { nome: "Node.js", icone: "siNodedotjs" },
      { nome: "PostgreSQL", icone: "siPostgresql" },
      { nome: "Supabase", icone: "siSupabase" },
      { nome: "Python", icone: "siPython" },
      { nome: "APIs REST", icone: "simbolo-api" },
    ],
  },
  {
    id: "automacao",
    nome: "Automação e IA",
    itens: [
      { nome: "n8n", icone: "siN8n" },
      { nome: "Agentes de IA", icone: "simbolo-agente" },
      { nome: "RAG", icone: "simbolo-rag" },
      { nome: "Webhooks", icone: "simbolo-webhook" },
      { nome: "Integrações CRM e ERP", icone: "simbolo-integracao" },
    ],
  },
  {
    id: "entrega",
    nome: "Entrega e ferramentas",
    itens: [
      { nome: "Git", icone: "siGit" },
      { nome: "GitHub", icone: "siGithub" },
      { nome: "Claude", icone: "siClaude" },
      { nome: "Claude Code", icone: "siClaudecode" },
      { nome: "Codex", icone: "simbolo-codex" },
      { nome: "Cursor", icone: "siCursor" },
      { nome: "Higgsfield", icone: "simbolo-higgsfield" },
      { nome: "Vercel", icone: "siVercel" },
      { nome: "Cloudflare", icone: "siCloudflare" },
    ],
  },
];
