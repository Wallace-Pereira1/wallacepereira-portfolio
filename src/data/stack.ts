// Stack agrupada por frente. O campo icone aponta para um ícone do
// pacote simple-icons ou para um símbolo próprio em components/Stack.tsx.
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
      { nome: "Python", icone: "siPython" },
      { nome: "Supabase", icone: "siSupabase" },
      { nome: "APIs REST", icone: "simbolo-api" },
    ],
  },
  {
    id: "automacao",
    nome: "Automação e IA",
    itens: [
      { nome: "n8n", icone: "siN8n" },
      { nome: "Agentes de IA", icone: "simbolo-agente" },
      { nome: "Webhooks", icone: "simbolo-webhook" },
      { nome: "Integrações CRM e ERP", icone: "simbolo-integracao" },
    ],
  },
  {
    id: "entrega",
    nome: "Entrega",
    itens: [
      { nome: "Git", icone: "siGit" },
      { nome: "Vercel", icone: "siVercel" },
      { nome: "Cloudflare", icone: "siCloudflare" },
    ],
  },
];
