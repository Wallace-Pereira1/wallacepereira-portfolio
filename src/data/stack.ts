// Stack em ordem de importância para quem contrata: as mais pedidas
// pelas empresas vêm primeiro e ficam visíveis, o resto abre no
// Ver mais. O campo icone aponta para um ícone do pacote simple-icons
// ou para um símbolo próprio em components/IconeStack.tsx.
// Só entra stack confirmada do Wallace.
export type ItemStack = {
  nome: string;
  icone: string;
  destaque?: boolean;
};

export const stack: ItemStack[] = [
  { nome: "React", icone: "siReact", destaque: true },
  { nome: "TypeScript", icone: "siTypescript", destaque: true },
  { nome: "JavaScript", icone: "siJavascript", destaque: true },
  { nome: "Node.js", icone: "siNodedotjs", destaque: true },
  { nome: "Angular", icone: "siAngular", destaque: true },
  { nome: "Next.js", icone: "siNextdotjs", destaque: true },
  { nome: "PostgreSQL", icone: "siPostgresql", destaque: true },
  { nome: "MySQL", icone: "siMysql", destaque: true },
  { nome: "APIs REST", icone: "simbolo-api", destaque: true },
  { nome: "Tailwind CSS", icone: "siTailwindcss", destaque: true },
  { nome: "Python", icone: "siPython", destaque: true },
  { nome: "n8n", icone: "siN8n", destaque: true },
  { nome: "Agentes de IA", icone: "simbolo-agente", destaque: true },
  { nome: "WhatsApp API", icone: "siWhatsapp", destaque: true },
  { nome: "Make", icone: "siMake", destaque: true },
  { nome: "Git", icone: "siGit", destaque: true },
  { nome: "GitHub", icone: "siGithub", destaque: true },
  { nome: "Supabase", icone: "siSupabase", destaque: true },
  { nome: "Claude Code", icone: "siClaudecode", destaque: true },
  { nome: "Cursor", icone: "siCursor", destaque: true },
  { nome: "RAG", icone: "simbolo-rag" },
  { nome: "Webhooks", icone: "simbolo-webhook" },
  { nome: "Integrações CRM e ERP", icone: "simbolo-integracao" },
  { nome: "Claude", icone: "siClaude" },
  { nome: "Codex", icone: "simbolo-codex" },
  { nome: "Higgsfield", icone: "simbolo-higgsfield" },
  { nome: "Vercel", icone: "siVercel" },
  { nome: "Cloudflare", icone: "siCloudflare" },
];
