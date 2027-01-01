"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/data/site";

// Crachá flutuante adaptado da ideia de cartão que vira, sem copiar
// layout, texto ou cores da referência: cordão, furo, foto, cargo,
// stack em pílulas e código de barras decorativo, na paleta grafite
// e gelo. Mesmo gesto dos dois lados, mesmo rótulo "virar". Os links
// de contato do verso não viram o crachá.
const STACK = ["React", "Angular", "Node.js", "n8n", "PostgreSQL"];

function CodigoBarras({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-9 w-28 opacity-80 ${className}`}
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 4px, currentColor 4px 7px, transparent 7px 9px, currentColor 9px 10px, transparent 10px 14px)",
      }}
    />
  );
}

function CabecCracha({ escuro = false }: { escuro?: boolean }) {
  return (
    <span
      className={`relative block shrink-0 px-4 pb-3 pt-4 sm:px-5 ${
        escuro ? "bg-sobre-primario/10" : "bg-primario text-sobre-primario"
      }`}
    >
      <span
        aria-hidden="true"
        className={`mx-auto mb-3 block h-2.5 w-14 rounded-full ${
          escuro ? "bg-sobre-primario/25" : "bg-sobre-primario/30"
        }`}
      />
      <span className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
        <span>crachá</span>
        <span>full stack · automações</span>
      </span>
    </span>
  );
}

function RodapeCracha({ escuro = false }: { escuro?: boolean }) {
  return (
    <span
      className={`mt-auto flex items-center justify-between gap-2 px-1 pt-4 font-mono text-[11px] font-medium uppercase tracking-[0.08em] ${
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
    <div className="mx-auto w-full max-w-[17rem] sm:max-w-[19rem] md:max-w-[21rem]">
      {/* Cordão do crachá */}
      <div aria-hidden="true" className="relative z-10 mx-auto -mb-3 w-8">
        <div className="flex h-20 items-center justify-center overflow-hidden rounded-b-md bg-acento-forte shadow-[0_6px_16px_rgba(10,13,17,0.18)]">
          <span className="whitespace-nowrap font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-sobre-acento [writing-mode:vertical-rl]">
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
            className={`cartao-face col-start-1 row-start-1 flex w-full flex-col overflow-hidden rounded-[24px] border border-linha bg-superficie text-left shadow-[0_18px_40px_rgba(10,13,17,0.18)] ${
              virado ? "pointer-events-none" : ""
            }`}
          >
            <CabecCracha />
            <span className="flex flex-1 flex-col p-4 sm:p-5">
              <span className="flex items-center gap-3">
                <span className="relative block h-24 w-24 shrink-0 overflow-hidden rounded-[8px] sm:h-28 sm:w-28 sm:rounded-[5px]">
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
                  <span className="mt-0.5 block text-xl font-extrabold leading-tight tracking-tight">
                    Wallace
                    <br />
                    Pereira
                  </span>
                  <span className="mt-1 block text-xs text-grafite-suave">
                    Rio de Janeiro, Brasil
                  </span>
                </span>
              </span>

              <span className="mt-4 block border-t border-dashed border-linha pt-3">
                <span className="block font-mono text-[10px] font-medium uppercase tracking-widest text-acento">
                  cargo
                </span>
                <span className="mt-1 block text-sm font-semibold leading-relaxed">
                  {site.cargo}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-grafite-suave">
                  Automatizo o trabalho repetitivo da operação, com humano
                  no controle quando precisa.
                </span>
              </span>

              <span className="mt-4 block">
                <span className="block font-mono text-[10px] font-medium uppercase tracking-widest text-acento">
                  stack
                </span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  {STACK.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-linha bg-apoio px-2.5 py-1 text-xs font-semibold"
                    >
                      {item}
                    </span>
                  ))}
                </span>
              </span>

              <span className="mt-5 flex items-end justify-between gap-3">
                <CodigoBarras />
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dashed border-acento font-mono text-xs font-bold text-acento"
                >
                  wp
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
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <p className="font-mono text-[10px] font-medium uppercase tracking-widest text-sobre-primario/70">
                fora do código
              </p>
              <p className="mt-2 text-base leading-relaxed">
                Chá em vez de café, Ghibli na prateleira e quatro
                calopsitas fazendo barulho em casa.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-semibold">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    tabIndex={virado ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="flex min-h-11 items-center justify-between rounded-[8px] bg-sobre-primario/10 px-3 transition hover:bg-sobre-primario/20 sm:rounded-[5px]"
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
                    className="flex min-h-11 items-center justify-between rounded-[8px] bg-sobre-primario/10 px-3 transition hover:bg-sobre-primario/20 sm:rounded-[5px]"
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
                    className="flex min-h-11 items-center justify-between rounded-[8px] bg-sobre-primario/10 px-3 transition hover:bg-sobre-primario/20 sm:rounded-[5px]"
                  >
                    GitHub
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              </ul>
              <div className="mt-5 flex items-end justify-between gap-3">
                <CodigoBarras />
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dashed border-sobre-primario/50 font-mono text-xs font-bold text-sobre-primario/80"
                >
                  wp
                </span>
              </div>
              <RodapeCracha escuro />
            </div>
          </div>
        </div>
      </div>
      <p className="mt-2 text-center font-mono text-xs text-grafite-suave">
        {site.nome} · Rio de Janeiro
      </p>
    </div>
  );
}
