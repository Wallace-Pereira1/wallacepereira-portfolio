"use client";

import { useState } from "react";
import { projetosExtras } from "@/data/cases";
import { comoTrabalho, cursos, formacoes, trajetoria } from "@/data/trajetoria";

export function ComoTrabalho() {
  return (
    <section aria-labelledby="como-titulo" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h2 id="como-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Como eu trabalho
      </h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-3">
        {comoTrabalho.map((passo) => (
          <li key={passo.titulo} className="rounded-2xl border border-linha bg-superficie p-4">
            <h3 className="text-base font-bold">{passo.titulo}</h3>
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
  const [formacoesAbertas, setFormacoesAbertas] = useState(false);
  return (
    <section
      id="trajetoria"
      aria-labelledby="trajetoria-titulo"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="trajetoria-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
          Trajetória
        </h2>
        <button
          type="button"
          aria-expanded={formacoesAbertas}
          aria-controls="formacoes-painel"
          onClick={() => setFormacoesAbertas(!formacoesAbertas)}
          className="min-h-11 rounded-full border border-grafite px-4 text-sm font-semibold transition hover:bg-grafite hover:text-fundo"
        >
          {formacoesAbertas ? "Ocultar formações" : "Ver formações"}
        </button>
      </div>
      <ol className="relative mt-4 divide-y divide-linha border-y border-linha">
        <span
          aria-hidden="true"
          className="absolute bottom-5 left-[7px] top-5 w-0.5 rounded-full bg-linha"
        />
        {trajetoria.map((item) => (
          <li
            key={`${item.empresa}-${item.periodo}`}
            className="relative py-4 pl-8"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-[22px] h-4 w-4 rounded-full border-[3px] border-fundo bg-acento shadow-[0_0_0_1px_var(--color-linha)]"
            />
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

      {formacoesAbertas && (
        <div id="formacoes-painel" className="trocar mt-5 rounded-[24px] border border-linha bg-superficie p-5 sm:p-7">
          <h3 className="text-lg font-bold tracking-tight">Formações</h3>
          <ul className="mt-3 divide-y divide-linha">
            {formacoes.map((f) => (
              <li key={`${f.titulo}-${f.instituicao}`} className="py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-base font-bold">
                    {f.titulo} · {f.instituicao}
                  </p>
                  <span className="font-mono text-xs font-medium text-acento">{f.periodo}</span>
                </div>
                <p className="mt-0.5 text-sm text-grafite-suave">{f.local}</p>
                <p className="mt-1 text-sm leading-relaxed sm:text-base">{f.resumo}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-lg font-bold tracking-tight">Cursos e certificados</h3>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {cursos.map((curso) => (
              <li key={curso} className="flex gap-2 text-sm leading-relaxed text-grafite-suave">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-acento" />
                <span>{curso}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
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
              {projeto.link && (
                <a
                  href={projeto.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-acento"
                >
                  Abrir e testar
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

// Fora do código, discreto: duas linhas para lembrar que tem pessoa ali.
export function ForaDoCodigo() {
  return (
    <section
      aria-labelledby="fora-titulo"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
    >
      <div className="rounded-[24px] border border-linha bg-superficie p-5 sm:p-6">
        <h2
          id="fora-titulo"
          className="font-mono text-[11px] font-medium uppercase tracking-widest text-acento sm:text-xs"
        >
          fora do código
        </h2>
        <p className="mt-2 max-w-3xl text-base leading-relaxed">
          Chá em vez de café, Ghibli e coisa cozy na prateleira, quatro
          calopsitas fazendo barulho em casa e fotografia quando sobra luz.
          É daí que vem a paciência para desenhar fluxo que não quebra na
          mão de quem usa.
        </p>
      </div>
    </section>
  );
}
