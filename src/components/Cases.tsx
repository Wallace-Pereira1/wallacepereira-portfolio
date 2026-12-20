"use client";

import { useEffect, useRef, useState } from "react";
import { cases, dores } from "@/data/cases";

const fases = [
  { id: "antes", rotulo: "Antes" },
  { id: "fiz", rotulo: "O que eu fiz" },
  { id: "depois", rotulo: "Depois" },
] as const;

type FaseId = (typeof fases)[number]["id"];

export function Dores() {
  return (
    <section aria-labelledby="dores-titulo" className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <h2 id="dores-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Três dores que eu já tirei da operação
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {dores.map((dor) => (
          <a
            key={dor.id}
            href="#cases"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("abrir-case", { detail: dor.caseId }),
              )
            }
            className="group rounded-2xl border border-linha bg-superficie p-4 transition hover:border-acento"
          >
            <span className="text-base font-bold group-hover:text-acento">
              {dor.titulo}
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-grafite-suave">
              {dor.texto}
            </span>
            <span className="mt-3 block text-sm font-semibold text-acento">
              Ver o case →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Cases() {
  const [caseAtivo, setCaseAtivo] = useState(cases[0].id);
  const [fase, setFase] = useState<FaseId>("antes");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const abrir = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (cases.some((c) => c.id === id)) {
        setCaseAtivo(id);
        setFase("antes");
      }
    };
    window.addEventListener("abrir-case", abrir);
    return () => window.removeEventListener("abrir-case", abrir);
  }, []);

  const atual = cases.find((c) => c.id === caseAtivo) ?? cases[0];
  const textoFase =
    fase === "antes" ? atual.antes : fase === "fiz" ? atual.fiz : atual.depois;

  const onTabKeyDown = (e: React.KeyboardEvent, indice: number) => {
    let proximo: number | null = null;
    if (e.key === "ArrowRight") proximo = (indice + 1) % fases.length;
    if (e.key === "ArrowLeft")
      proximo = (indice - 1 + fases.length) % fases.length;
    if (e.key === "Home") proximo = 0;
    if (e.key === "End") proximo = fases.length - 1;
    if (proximo !== null) {
      e.preventDefault();
      setFase(fases[proximo].id);
      tabRefs.current[proximo]?.focus();
    }
  };

  return (
    <section id="cases" aria-labelledby="cases-titulo" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6">
      <h2 id="cases-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Cases
      </h2>

      <div
        role="group"
        aria-label="Escolher case"
        className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4"
      >
        {cases.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === caseAtivo}
            onClick={() => {
              setCaseAtivo(c.id);
              setFase("antes");
            }}
            className={`rounded-2xl border p-3 text-left text-sm font-semibold transition ${
              c.id === caseAtivo
                ? "border-acento bg-acento text-sobre-acento"
                : "border-linha bg-superficie hover:border-acento"
            }`}
          >
            {c.titulo}
          </button>
        ))}
      </div>

      <article
        id={`case-${atual.id}`}
        className="mt-4 rounded-[24px] border border-linha bg-superficie p-4 sm:p-6"
      >
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
          {atual.titulo}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-grafite-suave sm:text-base">
          {atual.resumo}
        </p>

        <div
          role="tablist"
          aria-label={`Fases do case ${atual.titulo}`}
          className="mt-4 grid grid-cols-3 gap-1 rounded-full border border-linha bg-fundo p-1"
        >
          {fases.map((f, i) => (
            <button
              key={f.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${atual.id}-${f.id}`}
              aria-selected={fase === f.id}
              aria-controls={`painel-${atual.id}`}
              tabIndex={fase === f.id ? 0 : -1}
              onClick={() => setFase(f.id)}
              onKeyDown={(e) => onTabKeyDown(e, i)}
              className={`min-h-11 rounded-full px-2 text-sm font-semibold transition ${
                fase === f.id
                  ? "bg-grafite text-fundo"
                  : "text-grafite-suave hover:text-grafite"
              }`}
            >
              {f.rotulo}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`painel-${atual.id}`}
          aria-labelledby={`tab-${atual.id}-${fase}`}
          className="mt-4 min-h-28 text-base leading-relaxed"
        >
          <p>{textoFase}</p>
          {fase === "depois" && !atual.resultado.startsWith("[") && (
            <p className="mt-3 font-semibold text-acento">{atual.resultado}</p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-linha pt-4">
          <ul aria-label="Stack do case" className="flex flex-wrap gap-2">
            {atual.stack.map((item) => (
              <li
                key={item}
                className="rounded-full bg-fundo px-3 py-1 font-mono text-xs font-medium"
              >
                {item}
              </li>
            ))}
          </ul>
          <a
            href={atual.estudoDeCaso}
            className="text-sm font-semibold text-acento hover:text-acento-forte"
          >
            Estudo de caso →
          </a>
        </div>
      </article>
    </section>
  );
}
