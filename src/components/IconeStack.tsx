"use client";

import {
  siAngular,
  siClaude,
  siClaudecode,
  siCloudflare,
  siCursor,
  siGit,
  siGithub,
  siJavascript,
  siMake,
  siMysql,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siWhatsapp,
} from "simple-icons";

// Ícones de marca do pacote simple-icons (licença CC0 1.0, sem crédito
// exigido), na cor oficial de cada marca. Marcas quase pretas usam a cor
// do texto para não sumirem no tema escuro.
const iconesOficiais: Record<string, { path: string; cor: string }> = {
  siAngular: { path: siAngular.path, cor: "currentColor" },
  siClaude: { path: siClaude.path, cor: `#${siClaude.hex}` },
  siClaudecode: { path: siClaudecode.path, cor: `#${siClaudecode.hex}` },
  siCloudflare: { path: siCloudflare.path, cor: `#${siCloudflare.hex}` },
  siCursor: { path: siCursor.path, cor: "currentColor" },
  siGit: { path: siGit.path, cor: `#${siGit.hex}` },
  siGithub: { path: siGithub.path, cor: "currentColor" },
  siJavascript: { path: siJavascript.path, cor: `#${siJavascript.hex}` },
  siMake: { path: siMake.path, cor: `#${siMake.hex}` },
  siMysql: { path: siMysql.path, cor: `#${siMysql.hex}` },
  siN8n: { path: siN8n.path, cor: `#${siN8n.hex}` },
  siNextdotjs: { path: siNextdotjs.path, cor: "currentColor" },
  siNodedotjs: { path: siNodedotjs.path, cor: `#${siNodedotjs.hex}` },
  siPostgresql: { path: siPostgresql.path, cor: `#${siPostgresql.hex}` },
  siPython: { path: siPython.path, cor: `#${siPython.hex}` },
  siReact: { path: siReact.path, cor: `#${siReact.hex}` },
  siSupabase: { path: siSupabase.path, cor: `#${siSupabase.hex}` },
  siTailwindcss: { path: siTailwindcss.path, cor: `#${siTailwindcss.hex}` },
  siTypescript: { path: siTypescript.path, cor: `#${siTypescript.hex}` },
  siVercel: { path: siVercel.path, cor: "currentColor" },
  siWhatsapp: { path: siWhatsapp.path, cor: `#${siWhatsapp.hex}` },
};

// Símbolos próprios para o que não tem logo oficial na biblioteca,
// no mesmo traço simples.
const simbolos: Record<string, { path: string; cor: string }> = {
  "simbolo-api": { path: "M4 7h16M4 12h16M4 17h10", cor: "#556270" },
  "simbolo-agente": {
    path: "M12 3v3M5 10a7 7 0 0 1 14 0v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-6ZM9 14h.01M15 14h.01",
    cor: "#7a5ea8",
  },
  "simbolo-rag": {
    path: "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3ZM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
    cor: "#2f7d6b",
  },
  "simbolo-webhook": { path: "M13 2 4 14h6l-1 8 9-12h-6l1-8Z", cor: "#b06a2c" },
  "simbolo-integracao": { path: "M8 7h11l-3-3M16 17H5l3 3", cor: "#3e6fa3" },
  "simbolo-codex": {
    path: "m5 7 5 5-5 5M12 19h7",
    cor: "currentColor",
  },
  // Higgsfield não está no simple-icons: símbolo próprio de vídeo,
  // sem copiar o logo da marca.
  "simbolo-higgsfield": {
    path: "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm6 3.5v5l4.5-2.5L10 9.5Z",
    cor: "currentColor",
  },
};

export function IconeStack({
  nome,
  tamanho = 20,
}: {
  nome: string;
  tamanho?: number;
}) {
  const simbolo = simbolos[nome];
  if (simbolo) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        width={tamanho}
        height={tamanho}
        className="shrink-0"
        fill="none"
        stroke={simbolo.cor}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={simbolo.path} />
      </svg>
    );
  }
  const icone = iconesOficiais[nome];
  if (!icone) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      width={tamanho}
      height={tamanho}
      className="shrink-0"
      fill={icone.cor}
    >
      <path d={icone.path} />
    </svg>
  );
}
