"use client";

import { useEffect, useRef, useState } from "react";

// Linha viva do hero: Rio de Janeiro com o relógio local andando.
// Começa vazia para não brigar com a renderização do servidor.
export function RelogioRio() {
  const [hora, setHora] = useState<string | null>(null);

  useEffect(() => {
    const formato = new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "America/Sao_Paulo",
    });
    const atualizar = () => setHora(formato.format(new Date()));
    atualizar();
    const id = setInterval(atualizar, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="whitespace-nowrap">
      Rio de Janeiro{" "}
      <span aria-hidden="true" className="tabular-nums">
        {hora ?? "--:--:--"}
      </span>
      <span className="sr-only">horário local do Rio de Janeiro</span>
    </span>
  );
}

const nos = [
  {
    rotulo: "mensagem chega",
    texto: "O cliente manda no WhatsApp, sem esperar atendimento manual.",
  },
  {
    rotulo: "valida na fonte",
    texto: "O fluxo cruza com CRM, ERP ou sistema oficial. Nada inventado.",
  },
  {
    rotulo: "humano quando precisa",
    texto: "Dúvida, atrito ou fechamento: uma pessoa assume a conversa.",
  },
  {
    rotulo: "resumo pronto",
    texto: "A equipe recebe o resumo e só entra onde precisa de gente.",
  },
];

// Objeto-assinatura: o fluxo de automação se desenhando uma vez ao
// entrar na tela. Toque ou clique redesenha. Com reduzir movimento,
// o fluxo já nasce desenhado e parado (regra no globals.css).
export function FluxoAssinatura() {
  const [desenhando, setDesenhando] = useState(false);
  const [rodada, setRodada] = useState(0);
  const painelRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const painel = painelRef.current;
    if (!painel) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setDesenhando(true);
          observador.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observador.observe(painel);
    return () => observador.disconnect();
  }, []);

  const redesenhar = () => {
    setRodada((r) => r + 1);
    setDesenhando(true);
  };

  return (
    <button
      ref={painelRef}
      type="button"
      onClick={redesenhar}
      aria-label="Fluxo de automação do Wallace. Toque para desenhar de novo."
      className="mt-6 block w-full rounded-[24px] border border-linha bg-superficie p-5 text-left sm:mt-8 sm:p-6 lg:mt-6 lg:p-5"
    >
      <span className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-acento sm:text-xs">
          o fluxo que eu construo
        </span>
        <span aria-hidden="true" className="font-mono text-[11px] text-grafite-suave">
          toque para redesenhar
        </span>
      </span>

      <span key={rodada} className="relative mt-5 block">
        {/* Linha que se desenha ligando os nós, só onde cabe numa fila */}
        <span
          aria-hidden="true"
          className="absolute left-0 right-0 top-[7px] hidden h-0.5 rounded-full bg-linha sm:block"
        >
          <span
            className={`fluxo-linha block h-full rounded-full bg-acento ${
              desenhando ? "fluxo-desenhando" : ""
            }`}
          />
        </span>
        <span className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 sm:gap-x-5">
          {nos.map((no, i) => (
            <span key={no.rotulo} className="block min-w-0">
              <span
                aria-hidden="true"
                className={`fluxo-no relative z-10 block h-4 w-4 rounded-full border-[3px] border-superficie bg-acento shadow-[0_0_0_1px_var(--color-linha)] ${
                  desenhando ? "fluxo-desenhando" : ""
                }`}
                style={{ animationDelay: `${i * 0.55}s` }}
              />
              <span
                className={`fluxo-no mt-2.5 block font-mono text-xs font-medium sm:text-[13px] ${
                  desenhando ? "fluxo-desenhando" : ""
                }`}
                style={{ animationDelay: `${i * 0.55}s` }}
              >
                {no.rotulo}
              </span>
              <span
                className={`fluxo-no mt-1 block text-sm leading-relaxed text-grafite-suave ${
                  desenhando ? "fluxo-desenhando" : ""
                }`}
                style={{ animationDelay: `${i * 0.55 + 0.12}s` }}
              >
                {no.texto}
              </span>
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}
