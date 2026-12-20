"use client";

import { useState } from "react";

type Mensagem = { de: "sistema" | "loja" | "alerta"; texto: string };

const caminhoOk: Mensagem[] = [
  { de: "sistema", texto: "Boa noite! Vamos fechar o caixa de hoje? Me passa o total em dinheiro." },
  { de: "loja", texto: "R$ 1.240,00" },
  { de: "sistema", texto: "E o total em cartão e Pix?" },
  { de: "loja", texto: "Cartão R$ 3.860,00 e Pix R$ 2.115,00" },
  { de: "sistema", texto: "Conferi contra o ERP: bateu tudo. Resumo enviado para a gerência. Caixa fechado." },
];

const caminhoDivergencia: Mensagem[] = [
  { de: "sistema", texto: "Boa noite! Vamos fechar o caixa de hoje? Me passa o total em dinheiro." },
  { de: "loja", texto: "R$ 1.240,00" },
  { de: "sistema", texto: "E o total em cartão e Pix?" },
  { de: "loja", texto: "Cartão R$ 3.680,00 e Pix R$ 2.115,00" },
  {
    de: "alerta",
    texto:
      "Divergência detectada: o ERP registra R$ 3.860,00 em cartão, diferença de R$ 180,00. Confira a maquininha e me confirme o valor certo antes de fechar.",
  },
  { de: "loja", texto: "Achei, era R$ 3.860,00 mesmo. Corrigido." },
  { de: "sistema", texto: "Agora bateu com o ERP. Resumo enviado para a gerência, com a correção registrada." },
];

export function Simulacao() {
  const [caminho, setCaminho] = useState<"ok" | "divergencia">("ok");
  const [passo, setPasso] = useState(1);
  const mensagens = caminho === "ok" ? caminhoOk : caminhoDivergencia;
  const visiveis = mensagens.slice(0, passo);
  const terminou = passo >= mensagens.length;
  const proxima = mensagens[passo];
  const textoComposer = terminou
    ? "Conversa encerrada"
    : proxima.de === "loja"
      ? proxima.texto
      : "Toque em enviar para continuar";

  const trocar = (novo: "ok" | "divergencia") => {
    setCaminho(novo);
    setPasso(1);
  };

  return (
    <section
      id="simulacao"
      aria-labelledby="simulacao-titulo"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6"
    >
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div>
          <h2 id="simulacao-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Teste o fechamento de caixa
          </h2>
          <p className="mt-2 text-base leading-relaxed text-grafite-suave">
            É assim que a loja fecha o dia: conversa guiada no WhatsApp, com o
            n8n conferindo cada valor contra o ERP antes de mandar o resumo
            para a gerência. Teste os dois caminhos, o que bate e o que dá
            divergência.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Caminho da simulação">
            <button
              type="button"
              aria-pressed={caminho === "ok"}
              onClick={() => trocar("ok")}
              className={`flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full px-2 text-sm font-semibold transition ${
                caminho === "ok"
                  ? "bg-acento text-sobre-acento"
                  : "border border-grafite hover:bg-grafite hover:text-fundo"
              }`}
            >
              Valores batem
            </button>
            <button
              type="button"
              aria-pressed={caminho === "divergencia"}
              onClick={() => trocar("divergencia")}
              className={`flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full px-2 text-sm font-semibold transition ${
                caminho === "divergencia"
                  ? "bg-primario text-sobre-primario"
                  : "border border-grafite hover:bg-grafite hover:text-fundo"
              }`}
            >
              Com divergência
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[360px] rounded-[36px] border border-linha bg-telefone p-2 shadow-xl">
          <div className="flex h-[480px] flex-col overflow-hidden rounded-[28px] bg-chat-fundo">
            <div className="flex items-center justify-between bg-verde px-4 py-3 text-white">
              <span className="text-sm font-semibold">Fechamento de caixa</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[11px]">
                valores fictícios
              </span>
            </div>
            <div
              className="flex flex-1 flex-col gap-2 overflow-y-auto p-3"
              aria-live="polite"
              aria-label="Conversa da simulação"
            >
              {visiveis.map((m, i) => (
                <p
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    m.de === "loja"
                      ? "self-end rounded-br-md bg-bolha-loja"
                      : m.de === "alerta"
                        ? "self-start rounded-bl-md border border-acento bg-bolha-alerta font-medium"
                        : "self-start rounded-bl-md bg-bolha-sistema"
                  }`}
                >
                  {m.texto}
                </p>
              ))}
            </div>
            <div className="bg-chat-rodape px-3 pb-3 pt-2">
              <p className="pb-2 text-center font-mono text-[11px] text-grafite-suave">
                Simulação com valores fictícios. Nenhum dado real.
              </p>
              {terminou ? (
                <button
                  type="button"
                  onClick={() => setPasso(1)}
                  aria-label="Recomeçar a simulação do fechamento de caixa"
                  className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-verde px-4 text-sm font-semibold text-white transition hover:bg-verde-forte"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 12a9 9 0 1 0 3-6.7" />
                    <path d="M3 4v5h5" />
                  </svg>
                  Recomeçar a simulação
                </button>
              ) : (
                <div className="flex items-end gap-2">
                  <div
                    aria-hidden="true"
                    className="flex min-h-11 flex-1 items-center rounded-[22px] bg-bolha-sistema px-4 py-2 text-sm leading-snug text-grafite shadow-sm"
                  >
                    {textoComposer}
                  </div>
                  <button
                    type="button"
                    onClick={() => setPasso(passo + 1)}
                    aria-label={
                      proxima.de === "loja"
                        ? `Enviar mensagem: ${proxima.texto}`
                        : "Enviar e continuar a conversa da simulação"
                    }
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-verde text-white shadow-sm transition hover:bg-verde-forte"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="ml-0.5 h-5 w-5"
                      fill="currentColor"
                    >
                      <path d="M3.4 20.4 21.8 12 3.4 3.6l-.01 6.53L14 12 3.39 13.87z" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
