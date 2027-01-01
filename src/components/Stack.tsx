"use client";

import { useState } from "react";
import { stack, type ItemStack } from "@/data/stack";
import { IconeStack } from "@/components/IconeStack";

function Pilula({ item }: { item: ItemStack }) {
  return (
    <li className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-[14px] border border-linha bg-superficie px-3 py-2 text-sm font-semibold leading-tight text-grafite shadow-[0_1px_2px_rgba(10,13,17,0.05)] transition hover:-translate-y-0.5 hover:border-acento motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <IconeStack nome={item.icone} tamanho={20} />
      <span>{item.nome}</span>
    </li>
  );
}

// Só pílulas com ícone e nome, sem filtro, busca ou categoria clicável.
// As mais pedidas pelas empresas ficam visíveis, o resto abre suave
// no Ver mais.
export function Stack() {
  const [aberto, setAberto] = useState(false);
  const visiveis = stack.filter((item) => item.destaque);
  const restantes = stack.filter((item) => !item.destaque);

  return (
    <section
      id="stack"
      aria-labelledby="stack-titulo"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6"
    >
      <h2 id="stack-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Stack
      </h2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {visiveis.map((item) => (
          <Pilula key={item.nome} item={item} />
        ))}
      </ul>
      <div
        id="stack-mais"
        aria-hidden={!aberto}
        inert={!aberto}
        className="grid"
        style={{
          gridTemplateRows: aberto ? "1fr" : "0fr",
          opacity: aberto ? 1 : 0,
          // Inline porque a transição global de cor em globals.css,
          // sem layer, vence a utility do Tailwind. O reduced motion
          // global encurta a duração com !important.
          transition:
            "grid-template-rows 0.5s ease-in-out, opacity 0.5s ease-in-out",
        }}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="mt-2 flex flex-wrap gap-2">
            {restantes.map((item) => (
              <Pilula key={item.nome} item={item} />
            ))}
          </ul>
        </div>
      </div>
      <button
        type="button"
        aria-expanded={aberto}
        aria-controls="stack-mais"
        onClick={() => setAberto(!aberto)}
        className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-grafite px-4 text-sm font-semibold transition hover:bg-grafite hover:text-fundo motion-reduce:transition-none"
      >
        {aberto ? "Ver menos" : `Ver mais ${restantes.length} stacks`}
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: "transform 0.5s ease-in-out" }}
          className={aberto ? "rotate-180" : ""}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </section>
  );
}
