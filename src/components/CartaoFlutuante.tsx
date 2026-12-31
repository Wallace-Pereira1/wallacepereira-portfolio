"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/data/site";

// Objeto-assinatura adaptado da ideia de cartão que vira, sem copiar
// layout, texto ou arte da referência. Frente: quem é e o que resolve.
// Verso: lado fora do código e contato. Mesmo gesto dos dois lados:
// tocar no cartão vira, com o mesmo rótulo "virar" no rodapé. Os links
// de contato não viram o cartão.
export function CartaoFlutuante() {
  const [virado, setVirado] = useState(false);

  return (
    <div className="cartao-flutuante mx-auto w-full max-w-[17rem] sm:max-w-[19rem] md:max-w-[21rem]">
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
          aria-label={`Cartão de ${site.nome}. Toque para virar e ver contato`}
          className={`cartao-face col-start-1 row-start-1 flex w-full flex-col ${virado ? "pointer-events-none" : ""}  overflow-hidden rounded-[24px] border border-linha bg-superficie p-4 text-left shadow-[0_18px_40px_rgba(10,13,17,0.18)] sm:p-5`}
        >
          <span className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[8px] sm:rounded-[4px]">
            <Image
              src="/images/wallace.webp"
              alt=""
              width={800}
              height={800}
              priority
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex flex-1 flex-col px-1 pb-1 pt-4 sm:px-0.5">
            <span className="text-xl font-extrabold tracking-tight">
              {site.nome}
            </span>
            <span className="mt-1 text-sm leading-relaxed text-grafite-suave">
              Automatizo o trabalho repetitivo da operação, com humano no
              controle quando precisa.
            </span>
            <span className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-4 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-acento">
              <span className="whitespace-nowrap">Rio · remoto/híbrido</span>
              <span aria-hidden="true" className="whitespace-nowrap">virar ↻</span>
            </span>
          </span>
        </button>

        {/* Verso */}
        <div
          aria-hidden={!virado}
          onClick={() => setVirado(false)}
          className={`cartao-face cartao-verso col-start-1 row-start-1 flex cursor-pointer flex-col overflow-hidden rounded-[24px] border border-linha bg-primario p-4 text-sobre-primario shadow-[0_18px_40px_rgba(10,13,17,0.18)] sm:p-5 ${virado ? "" : "pointer-events-none"}`}
        >
          <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-sobre-primario/70">
            fora do código
          </p>
          <p className="mt-2 text-base leading-relaxed">
            Chá em vez de café, Ghibli na prateleira e quatro calopsitas
            fazendo barulho em casa.
          </p>
          <ul className="mt-5 space-y-2 text-sm font-semibold">
            <li>
              <a
                href={`mailto:${site.email}`}
                tabIndex={virado ? 0 : -1}
                onClick={(e) => e.stopPropagation()}
                className="flex min-h-11 items-center justify-between rounded-[8px] bg-sobre-primario/10 sm:rounded-[4px] px-3 transition hover:bg-sobre-primario/20"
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
                className="flex min-h-11 items-center justify-between rounded-[8px] bg-sobre-primario/10 sm:rounded-[4px] px-3 transition hover:bg-sobre-primario/20"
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
                className="flex min-h-11 items-center justify-between rounded-[8px] bg-sobre-primario/10 sm:rounded-[4px] px-3 transition hover:bg-sobre-primario/20"
              >
                GitHub
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-1 px-1 pb-1 pt-4 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-sobre-primario/70 sm:px-0.5">
            <span className="whitespace-nowrap">Rio · remoto/híbrido</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setVirado(false);
              }}
              tabIndex={virado ? 0 : -1}
              aria-label={`Cartão de ${site.nome}. Toque para virar de volta`}
              className="-mr-2 flex min-h-11 items-end whitespace-nowrap px-2 uppercase tracking-[0.08em] transition hover:text-sobre-primario"
            >
              virar ↻
            </button>
          </div>
        </div>
      </div>
      <p className="mt-2 text-center font-mono text-xs text-grafite-suave">
        {site.nome} · Rio de Janeiro
      </p>
    </div>
  );
}
