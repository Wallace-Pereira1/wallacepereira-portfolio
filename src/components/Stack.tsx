"use client";

import { useState } from "react";
import {
  siAngular,
  siCloudflare,
  siGit,
  siN8n,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

const iconesOficiais: Record<string, { path: string }> = {
  siAngular,
  siCloudflare,
  siGit,
  siN8n,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
};
import { frentes } from "@/data/stack";

// Símbolos próprios para o que não tem logo oficial, no mesmo traço simples.
const simbolos: Record<string, string> = {
  "simbolo-api": "M4 7h16M4 12h16M4 17h10",
  "simbolo-agente":
    "M12 3v3M5 10a7 7 0 0 1 14 0v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-6ZM9 14h.01M15 14h.01",
  "simbolo-webhook": "M13 2 4 14h6l-1 8 9-12h-6l1-8Z",
  "simbolo-integracao": "M8 7h11l-3-3M16 17H5l3 3",
};

function Icone({ nome }: { nome: string }) {
  const simbolo = simbolos[nome];
  if (simbolo) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-[22px] w-[22px] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={simbolo} />
      </svg>
    );
  }
  const icone = iconesOficiais[nome];
  if (!icone) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[22px] w-[22px] shrink-0" fill="currentColor">
      <path d={icone.path} />
    </svg>
  );
}

export function Stack() {
  const [filtro, setFiltro] = useState<string>("todas");

  return (
    <section
      id="stack"
      aria-labelledby="stack-titulo"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6"
    >
      <h2 id="stack-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Stack
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="group" aria-label="Filtrar stack por frente">
        {[{ id: "todas", nome: "Todas" }, ...frentes].map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filtro === f.id}
            onClick={() => setFiltro(f.id)}
            className={`flex h-11 w-full items-center last:col-span-2 sm:last:col-span-1 justify-center whitespace-nowrap rounded-full px-3 text-sm font-semibold transition sm:w-auto sm:px-4 ${
              filtro === f.id
                ? "bg-acento text-sobre-acento"
                : "border border-grafite hover:bg-grafite hover:text-fundo"
            }`}
          >
            {f.nome}
          </button>
        ))}
      </div>

      <div className="mt-6 grid items-stretch gap-3 md:grid-cols-2">
        {frentes.map((frente) => {
          const acesa = filtro === "todas" || filtro === frente.id;
          return (
            <div
              key={frente.id}
              className={`rounded-2xl border border-linha bg-superficie p-4 transition-opacity duration-300 sm:p-5 ${acesa ? "opacity-100" : "opacity-35"}`}
            >
              <h3
                className={`text-sm font-bold uppercase tracking-wide ${
                  filtro === frente.id ? "text-acento" : ""
                }`}
              >
                {frente.nome}
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
                {frente.itens.map((item) => (
                  <li
                    key={item.nome}
                    className="flex min-h-11 items-center gap-2.5 text-sm font-medium leading-tight text-grafite transition hover:text-acento"
                  >
                    <span className="flex w-[22px] shrink-0 items-center justify-center">
                      <Icone nome={item.icone} />
                    </span>
                    <span>{item.nome}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
