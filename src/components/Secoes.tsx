"use client";

import { useState } from "react";
import { projetosExtras } from "@/data/cases";
import { comoTrabalho, trajetoria } from "@/data/trajetoria";

export function ComoTrabalho() {
  return (
    <section aria-labelledby="como-titulo" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h2 id="como-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Como eu trabalho
      </h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-3">
        {comoTrabalho.map((passo, i) => (
          <li key={passo.titulo} className="rounded-2xl border border-linha bg-superficie p-4">
            <span className="font-mono text-sm font-medium text-acento">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-1 text-base font-bold">{passo.titulo}</h3>
            <p className="mt-1 text-sm leading-relaxed text-grafite-suave">
              {passo.texto}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Trajetoria() {
  return (
    <section
      id="trajetoria"
      aria-labelledby="trajetoria-titulo"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6"
    >
      <h2 id="trajetoria-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Trajetória
      </h2>
      <ol className="mt-4 divide-y divide-linha border-y border-linha">
        {trajetoria.map((item) => (
          <li key={`${item.empresa}-${item.periodo}`} className="py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-bold sm:text-lg">
                {item.cargo} · {item.empresa}
              </h3>
              <span className="font-mono text-xs font-medium text-acento">
                {item.periodo}
              </span>
            </div>
            <p className="mt-0.5 text-sm text-grafite-suave">{item.local}</p>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed sm:text-base">
              {item.resumo}
            </p>
            {item.detalhes.length > 0 && (
              <details className="mt-2">
                <summary className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-acento">
                  Detalhes
                </summary>
                <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-grafite-suave">
                  {item.detalhes.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ProjetosExtras() {
  const [aberto, setAberto] = useState(false);
  return (
    <section aria-labelledby="extras-titulo" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="extras-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
          Outros projetos
        </h2>
        <button
          type="button"
          aria-expanded={aberto}
          onClick={() => setAberto(!aberto)}
          className="min-h-11 rounded-full border border-grafite px-4 text-sm font-semibold transition hover:bg-grafite hover:text-fundo"
        >
          {aberto ? "Ver menos" : "Ver mais"}
        </button>
      </div>
      {aberto && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {projetosExtras.map((projeto) => (
            <article
              key={projeto.titulo}
              className="rounded-2xl border border-linha bg-superficie p-4"
            >
              <h3 className="text-base font-bold">{projeto.titulo}</h3>
              <p className="mt-1 text-sm leading-relaxed text-grafite-suave">
                {projeto.texto}
              </p>
              <ul aria-label="Stack do projeto" className="mt-3 flex flex-wrap gap-2">
                {projeto.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-fundo px-3 py-1 font-mono text-xs font-medium"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
