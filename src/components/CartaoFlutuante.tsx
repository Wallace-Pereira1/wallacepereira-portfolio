"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/data/site";
import { IconeStack } from "@/components/IconeStack";

// Crachá flutuante adaptado da ideia de cartão que vira, sem copiar
// layout, texto ou cores da referência: cordão, furo, foto, cargo,
// stack em pílulas, na paleta grafite
// e gelo. Mesmo gesto dos dois lados, mesmo rótulo "virar". Os links
// de contato do verso não viram o crachá.
const STACK = [
  { nome: "React", icone: "siReact" },
  { nome: "Angular", icone: "siAngular" },
  { nome: "Node.js", icone: "siNodedotjs" },
  { nome: "TypeScript", icone: "siTypescript" },
  { nome: "n8n", icone: "siN8n" },
  { nome: "PostgreSQL", icone: "siPostgresql" },
  { nome: "Agentes de IA", icone: "simbolo-agente" },
  { nome: "RAG", icone: "simbolo-rag" },
];

function CabecCracha({ escuro = false }: { escuro?: boolean }) {
  return (
    <span
      className={`relative block shrink-0 px-5 pb-3.5 pt-4 lg:pb-2.5 lg:pt-3 ${
        escuro ? "bg-sobre-primario/10" : "bg-primario text-sobre-primario"
      }`}
    >
      <span
        aria-hidden="true"
        className={`mx-auto mb-3 block h-2.5 w-14 rounded-full lg:mb-2 ${
          escuro ? "bg-sobre-primario/25" : "bg-sobre-primario/30"
        }`}
      />
      <span className="flex items-center font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
        <span>full stack · automações</span>
      </span>
    </span>
  );
}

function RodapeCracha({ escuro = false }: { escuro?: boolean }) {
  return (
    <span
      className={`mt-auto flex items-center justify-between gap-2 px-0 pt-5 lg:pt-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em] ${
        escuro ? "text-sobre-primario/70" : "text-acento"
      }`}
    >
      <span className="whitespace-nowrap">Rio · remoto/híbrido</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        virar ↻
      </span>
    </span>
  );
}

export function CartaoFlutuante() {
  const [virado, setVirado] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[22rem] sm:max-w-[23rem] lg:mx-0 lg:max-w-[24rem] lg:justify-self-end">
      <div className="cracha-pendulo">
      {/* Cordão do crachá */}
      <div aria-hidden="true" className="relative z-10 mx-auto -mb-3 w-10">
        <div className="flex h-16 items-center justify-center overflow-hidden rounded-b-md bg-acento-forte shadow-[0_6px_16px_rgba(10,13,17,0.18)] lg:h-9">
          <span className="whitespace-nowrap font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-sobre-acento [writing-mode:vertical-rl] lg:hidden">
            Wallace Pereira
          </span>
        </div>
        <div className="mx-auto -mt-1 h-3 w-5 rounded-[3px] border-2 border-acento bg-superficie" />
      </div>

      <div className="cartao-flutuante w-full">
        <div
          className={`cartao-interno relative grid w-full ${
            virado ? "cartao-virado" : ""
          }`}
        >
          {/* Frente */}
          <button
            type="button"
            onClick={() => setVirado(true)}
            aria-hidden={virado}
            tabIndex={virado ? -1 : 0}
            aria-label={`Crachá de ${site.nome}. Toque para virar e ver contato`}
            className={`cartao-face cartao-frente col-start-1 row-start-1 flex w-full flex-col overflow-hidden rounded-[24px] border border-linha bg-superficie text-left shadow-[0_18px_40px_rgba(10,13,17,0.18)] ${
              virado ? "pointer-events-none" : ""
            }`}
          >
            <CabecCracha />
            <span className="flex flex-1 flex-col p-5 lg:px-5 lg:py-4">
              <span className="flex items-center gap-4">
                <span className="relative block h-28 w-28 shrink-0 overflow-hidden rounded-[14px] sm:h-32 sm:w-32 lg:h-24 lg:w-24">
                  <Image
                    src="/images/wallace.webp"
                    alt=""
                    width={800}
                    height={800}
                    priority
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] font-medium uppercase tracking-widest text-acento">
                    nome
                  </span>
                  <span className="mt-0.5 block whitespace-nowrap text-[19px] font-extrabold leading-tight tracking-tight sm:text-[22px]">
                    Wallace Pereira
                  </span>
                  <span className="mt-1 block text-sm text-grafite-suave">
                    Rio de Janeiro, Brasil
                  </span>
                </span>
              </span>

              <span className="mt-5 block border-t border-dashed border-linha pt-4 lg:mt-4 lg:pt-3">
                <span className="block font-mono text-[10px] font-medium uppercase tracking-widest text-acento">
                  cargo
                </span>
                <span className="mt-1 block text-base font-semibold leading-relaxed">
                  {site.cargo}
                </span>
                <span className="mt-1.5 block text-[15px] leading-relaxed text-grafite-suave lg:hidden">
                  Automatizo o trabalho repetitivo da operação, com humano
                  no controle quando precisa.
                </span>
              </span>

              <span className="mt-5 block lg:mt-4">
                <span className="block font-mono text-[10px] font-medium uppercase tracking-widest text-acento">
                  stack
                </span>
                <span className="mt-2.5 flex flex-wrap gap-1.5 lg:mt-2">
                  {STACK.map((item) => (
                    <span
                      key={item.nome}
                      className="flex items-center gap-1 whitespace-nowrap rounded-full border border-linha bg-superficie px-1.5 py-1.5 text-[10px] font-semibold sm:px-2 sm:text-[11px] lg:py-1"
                    >
                      <IconeStack nome={item.icone} tamanho={12} />
                      {item.nome}
                    </span>
                  ))}
                </span>
              </span>

              <RodapeCracha />
            </span>
          </button>

          {/* Verso */}
          <div
            aria-hidden={!virado}
            onClick={() => setVirado(false)}
            className={`cartao-face cartao-verso col-start-1 row-start-1 flex cursor-pointer flex-col overflow-hidden rounded-[24px] border border-linha bg-primario text-sobre-primario shadow-[0_18px_40px_rgba(10,13,17,0.18)] ${
              virado ? "" : "pointer-events-none"
            }`}
          >
            <CabecCracha escuro />
            <div className="flex flex-1 flex-col p-5 lg:px-5 lg:py-4">
              <p className="font-mono text-[10px] font-medium uppercase tracking-widest text-sobre-primario/70">
                fora do código
              </p>
              <p className="mt-4 text-xl leading-relaxed lg:mt-2 lg:text-lg">
                Chá em vez de café, Ghibli na prateleira e quatro
                calopsitas fazendo barulho em casa.
              </p>
              <ul className="mt-8 space-y-3 text-sm font-semibold lg:mt-4 lg:space-y-2">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    tabIndex={virado ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="flex min-h-12 items-center justify-between lg:min-h-11 rounded-[12px] bg-sobre-primario/10 px-4 transition hover:bg-sobre-primario/20"
                  >
                    E-mail
                    <span className="truncate pl-2 font-mono text-xs font-normal">
                      {site.email}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={virado ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="flex min-h-12 items-center justify-between lg:min-h-11 rounded-[12px] bg-sobre-primario/10 px-4 transition hover:bg-sobre-primario/20"
                  >
                    LinkedIn
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={virado ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="flex min-h-12 items-center justify-between lg:min-h-11 rounded-[12px] bg-sobre-primario/10 px-4 transition hover:bg-sobre-primario/20"
                  >
                    GitHub
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              </ul>
              <RodapeCracha escuro />
            </div>
          </div>
        </div>
      </div>
      </div>
      <p className="mt-2 text-center font-mono text-sm text-grafite-suave lg:hidden">
        {site.nome} · Rio de Janeiro
      </p>
    </div>
  );
}
