"use client";

import { useEffect, useRef, useState } from "react";
import { cases, dores } from "@/data/cases";
import {
  SimExtrator,
  SimFechamento,
  SimImobiliaria,
  SimSac,
} from "@/components/Simulacao";

const fases = [
  { id: "antes", rotulo: "Antes" },
  { id: "fiz", rotulo: "O que eu fiz" },
  { id: "depois", rotulo: "Depois" },
] as const;

type FaseId = (typeof fases)[number]["id"];

// Rótulo curto para a navegação textual dos cases.
const rotulosCase: Record<string, string> = {
  "agente-imobiliario": "Agente imobiliário",
  "sac-manager": "SAC Manager",
  "fechamento-caixa": "Fechamento de caixa",
  "extrator-documentos": "Extrator de documentos",
};

// Ordem do seletor único: o mesmo projeto comanda case e playground.
const ordemProjetos = [
  "fechamento-caixa",
  "sac-manager",
  "agente-imobiliario",
  "extrator-documentos",
];

const projetos = ordemProjetos
  .map((id) => cases.find((c) => c.id === id))
  .filter((c) => c !== undefined);

// Playground incorporado de cada projeto. O bloco do case (título,
// descrição e Antes, O que eu fiz, Depois) entra como cabeçalho dentro
// do layout da simulação, ao lado do playground, sem faixa separada.
function PlaygroundDoProjeto({
  id,
  cabecalho,
}: {
  id: string;
  cabecalho: React.ReactNode;
}) {
  if (id === "fechamento-caixa")
    return <SimFechamento cabecalho={cabecalho} />;
  if (id === "sac-manager") return <SimSac cabecalho={cabecalho} />;
  if (id === "agente-imobiliario")
    return <SimImobiliaria cabecalho={cabecalho} />;
  return <SimExtrator cabecalho={cabecalho} />;
}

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
            aria-label={`${dor.titulo}: abrir o case relacionado e testar a solução`}
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("abrir-case", { detail: dor.caseId }),
              )
            }
            className="group rounded-2xl border border-linha bg-superficie p-4 transition duration-200 hover:-translate-y-0.5 hover:border-acento hover:shadow-sm active:translate-y-0"
          >
            <span className="text-base font-bold group-hover:text-acento">
              {dor.titulo}
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-grafite-suave">
              {dor.texto}
            </span>
            <span className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-acento">
              Ver o case e testar
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Cases() {
  const [caseAtivo, setCaseAtivo] = useState(projetos[0].id);
  const [fase, setFase] = useState<FaseId>("antes");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const caseTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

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

  const atual = projetos.find((c) => c.id === caseAtivo) ?? projetos[0];
  const textoFase =
    fase === "antes" ? atual.antes : fase === "fiz" ? atual.fiz : atual.depois;

  const selecionarCase = (id: string) => {
    setCaseAtivo(id);
    setFase("antes");
  };

  const onCaseKeyDown = (e: React.KeyboardEvent, indice: number) => {
    let proximo: number | null = null;
    if (e.key === "ArrowRight") proximo = (indice + 1) % projetos.length;
    if (e.key === "ArrowLeft")
      proximo = (indice - 1 + projetos.length) % projetos.length;
    if (e.key === "ArrowDown") proximo = (indice + 2) % projetos.length;
    if (e.key === "ArrowUp")
      proximo = (indice - 2 + projetos.length) % projetos.length;
    if (e.key === "Home") proximo = 0;
    if (e.key === "End") proximo = projetos.length - 1;
    if (proximo !== null) {
      e.preventDefault();
      selecionarCase(projetos[proximo].id);
      caseTabRefs.current[proximo]?.focus();
    }
  };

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
    <section id="cases" aria-labelledby="cases-titulo" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-4 pt-8 sm:px-6">
      <h2 id="cases-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Cases interativos
      </h2>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-grafite-suave">
        Quatro projetos que eu construí. Escolha um para conhecer o problema
        e testar a solução no mesmo lugar, com dados fictícios.
      </p>

      <div
        role="tablist"
        aria-label="Escolher projeto"
        className="mt-3 grid auto-rows-fr grid-cols-2 gap-1.5 border-b border-linha pb-3 md:grid-cols-4"
      >
        {projetos.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              caseTabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-case-${c.id}`}
            aria-selected={c.id === caseAtivo}
            aria-controls={`case-${c.id}`}
            tabIndex={c.id === caseAtivo ? 0 : -1}
            onClick={() => selecionarCase(c.id)}
            onKeyDown={(e) => onCaseKeyDown(e, i)}
            className={`flex h-full min-h-11 w-full items-center justify-center gap-1.5 rounded-full px-2 py-2 text-center text-[13px] leading-tight transition sm:px-3 sm:text-sm lg:text-[15px] ${
              c.id === caseAtivo
                ? "bg-destaque font-bold text-grafite"
                : "font-medium text-grafite-suave hover:text-grafite"
            }`}
          >
            <span
              aria-hidden="true"
              className={`shrink-0 font-mono text-[11px] font-medium ${
                c.id === caseAtivo ? "text-acento" : "text-grafite-suave/70"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            {rotulosCase[c.id] ?? c.titulo}
          </button>
        ))}
      </div>

      <article
        key={atual.id}
        id={`case-${atual.id}`}
        role="tabpanel"
        aria-labelledby={`tab-case-${atual.id}`}
        className="trocar mt-5 rounded-[24px] border border-linha bg-superficie p-5 sm:p-7"
      >
        <div id="simulacao" className="scroll-mt-24">
          <PlaygroundDoProjeto
            key={atual.id}
            id={atual.id}
            cabecalho={
              <div>
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                  {atual.titulo}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-grafite-suave sm:text-base">
                  {atual.resumo}
                </p>

                <div
                  role="tablist"
                  aria-label={`Fases do case ${atual.titulo}`}
                  className="mt-4 flex flex-wrap gap-x-6 gap-y-1"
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
                      className={`min-h-11 px-0.5 py-2 text-left text-sm transition ${
                        fase === f.id
                          ? "font-bold text-grafite"
                          : "font-medium text-grafite-suave hover:text-grafite"
                      }`}
                    >
                      {f.rotulo}
                      <span
                        aria-hidden="true"
                        className={`mt-1 block h-0.5 rounded-full transition ${
                          fase === f.id ? "bg-acento" : "bg-transparent"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div
                  key={fase}
                  role="tabpanel"
                  id={`painel-${atual.id}`}
                  aria-labelledby={`tab-${atual.id}-${fase}`}
                  className="trocar mt-3 min-h-24 text-base leading-relaxed lg:min-h-28"
                >
                  <p>{textoFase}</p>
                  {fase === "depois" && !atual.resultado.startsWith("[") && (
                    <p className="mt-3 font-semibold text-acento">
                      {atual.resultado}
                    </p>
                  )}
                </div>
              </div>
            }
          />
        </div>

        <div className="mt-6 border-t border-linha pt-4">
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
        </div>
      </article>
    </section>
  );
}
