"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

/* ---------- Telefone de chat reutilizável (fechamento e imobiliária) ---------- */

type Bolha = { lado: "esquerda" | "direita"; texto: string; alerta?: boolean };

/*
 * Reprodução automática das conversas: avança mensagem a mensagem, uma
 * única vez por caminho, quando o telefone entra na tela. Pausa se a aba
 * perder foco ou a simulação sair da tela, e mostra tudo de uma vez para
 * quem prefere movimento reduzido.
 */
function useChatAutomatico(total: number, caminho: string) {
  const [passo, setPasso] = useState(1);
  const [digitando, setDigitando] = useState(false);
  const [naTela, setNaTela] = useState(false);
  const [abaVisivel, setAbaVisivel] = useState(true);
  const [movimentoReduzido, setMovimentoReduzido] = useState(false);
  const [execucao, setExecucao] = useState(0);
  const refTelefone = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const consulta = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizar = () => setMovimentoReduzido(consulta.matches);
    atualizar();
    consulta.addEventListener("change", atualizar);
    return () => consulta.removeEventListener("change", atualizar);
  }, []);

  useEffect(() => {
    const elemento = refTelefone.current;
    if (!elemento) return;
    const observador = new IntersectionObserver(
      (entradas) => setNaTela(entradas[0]?.isIntersecting ?? false),
      { threshold: 0.35 },
    );
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    const atualizar = () => setAbaVisivel(!document.hidden);
    atualizar();
    document.addEventListener("visibilitychange", atualizar);
    return () => document.removeEventListener("visibilitychange", atualizar);
  }, []);

  /* Trocar de caminho ou recomeçar volta ao início da conversa. */
  useEffect(() => {
    setDigitando(false);
    setPasso(movimentoReduzido ? total : 1);
    // movimentoReduzido fora das dependências de propósito: a troca da
    // preferência é tratada no efeito de avanço, sem reiniciar a conversa.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caminho, execucao, total]);

  useEffect(() => {
    if (passo >= total) {
      setDigitando(false);
      return;
    }
    if (movimentoReduzido) {
      setDigitando(false);
      setPasso(total);
      return;
    }
    if (!naTela || !abaVisivel) {
      setDigitando(false);
      return;
    }
    setDigitando(true);
    const temporizador = window.setTimeout(() => {
      setDigitando(false);
      setPasso((atual) => Math.min(atual + 1, total));
    }, 1200);
    return () => window.clearTimeout(temporizador);
  }, [passo, total, naTela, abaVisivel, movimentoReduzido]);

  return {
    passo,
    digitando,
    terminou: passo >= total,
    refTelefone,
    recomecar: () => setExecucao((atual) => atual + 1),
  };
}

function TelefoneChat({
  titulo,
  selo,
  bolhas,
  digitando,
  terminou,
  onRecomecar,
  rotuloRecomecar,
  aviso,
  refTelefone,
}: {
  titulo: string;
  selo: string;
  bolhas: Bolha[];
  digitando: boolean;
  terminou: boolean;
  onRecomecar: () => void;
  rotuloRecomecar: string;
  aviso: string;
  refTelefone: RefObject<HTMLDivElement | null>;
}) {
  const refLista = useRef<HTMLDivElement | null>(null);

  /* A rolagem interna acompanha a última mensagem, sem arrastar a página. */
  useEffect(() => {
    const lista = refLista.current;
    if (!lista) return;
    const reduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    lista.scrollTo({
      top: lista.scrollHeight,
      behavior: reduzido ? "auto" : "smooth",
    });
  }, [bolhas.length, digitando]);

  return (
    <div
      ref={refTelefone}
      className="mx-auto w-full max-w-[360px] rounded-[36px] border border-linha bg-telefone p-2 shadow-xl"
    >
      <div className="flex h-[480px] flex-col overflow-hidden rounded-[28px] bg-chat-fundo">
        <div className="flex items-center justify-between bg-verde px-4 py-3 text-white">
          <span className="text-sm font-semibold">{titulo}</span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[11px]">
            {selo}
          </span>
        </div>
        <div
          ref={refLista}
          className="flex flex-1 flex-col gap-2 overflow-y-auto p-3"
          aria-live="off"
          aria-label={`Conversa da simulação: ${titulo}`}
        >
          {bolhas.map((b, i) => (
            <p
              key={i}
              className={`bolha-chat max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                b.lado === "direita"
                  ? "self-end rounded-br-md bg-bolha-loja"
                  : b.alerta
                    ? "self-start rounded-bl-md border border-acento bg-bolha-alerta font-medium"
                    : "self-start rounded-bl-md bg-bolha-sistema"
              }`}
            >
              {b.texto}
            </p>
          ))}
          {digitando && (
            <p
              aria-hidden="true"
              className="bolha-chat flex items-center gap-1 self-start rounded-2xl rounded-bl-md bg-bolha-sistema px-3 py-3"
            >
              <span className="ponto-digitando h-1.5 w-1.5 rounded-full bg-grafite-suave" />
              <span className="ponto-digitando h-1.5 w-1.5 rounded-full bg-grafite-suave" />
              <span className="ponto-digitando h-1.5 w-1.5 rounded-full bg-grafite-suave" />
            </p>
          )}
        </div>
        <div className="bg-chat-rodape px-3 pb-3 pt-2">
          <p className="pb-2 text-center font-mono text-[11px] text-grafite-suave">
            {aviso}
          </p>
          {terminou ? (
            <button
              type="button"
              onClick={onRecomecar}
              aria-label={rotuloRecomecar}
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
            /* Barra de mensagem apenas visual: a conversa anda sozinha. */
            <div aria-hidden="true" className="flex items-end gap-2">
              <div className="flex min-h-11 flex-1 items-center rounded-[22px] bg-bolha-sistema px-4 py-2 text-sm leading-snug text-grafite-suave shadow-sm">
                Mensagem
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-verde text-white shadow-sm">
                <svg
                  viewBox="0 0 24 24"
                  className="ml-0.5 h-5 w-5"
                  fill="currentColor"
                >
                  <path d="M3.4 20.4 21.8 12 3.4 3.6l-.01 6.53L14 12 3.39 13.87z" />
                </svg>
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Fechamento de caixa (como já estava) ---------- */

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

export function SimFechamento({ cabecalho }: { cabecalho?: ReactNode }) {
  const [caminho, setCaminho] = useState<"ok" | "divergencia">("ok");
  const mensagens = caminho === "ok" ? caminhoOk : caminhoDivergencia;
  const { passo, digitando, terminou, refTelefone, recomecar } =
    useChatAutomatico(mensagens.length, caminho);
  const visiveis = mensagens.slice(0, passo);

  const trocar = (novo: "ok" | "divergencia") => {
    setCaminho(novo);
    recomecar();
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="min-w-0">
        {cabecalho}
        <div className="mt-5 border-t border-linha pt-5">
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
          Teste o fechamento de caixa
        </h3>
        <p className="mt-2 text-base leading-relaxed text-grafite-suave">
          É assim que a loja fecha o dia: conversa guiada no WhatsApp, com o
          n8n conferindo cada valor contra o ERP antes de mandar o resumo
          para a gerência. A conversa roda sozinha, veja os dois caminhos, o
          que bate e o que dá divergência.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Caminho da simulação do fechamento">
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
      </div>

      <TelefoneChat
        titulo="Fechamento de caixa"
        selo="valores fictícios"
        bolhas={visiveis.map((m) => ({
          lado: m.de === "loja" ? "direita" : "esquerda",
          texto: m.texto,
          alerta: m.de === "alerta",
        }))}
        digitando={digitando}
        terminou={terminou}
        onRecomecar={recomecar}
        rotuloRecomecar="Recomeçar a simulação do fechamento de caixa"
        aviso="Simulação com valores fictícios. Nenhum dado real."
        refTelefone={refTelefone}
      />
    </div>
  );
}

/* ---------- SAC Manager: mini kanban e visão de planilha ---------- */

const statusSac = ["Novo", "Em atendimento", "Aguardando cliente", "Resolvido"] as const;
type StatusSac = (typeof statusSac)[number];

type Atendimento = {
  id: number;
  titulo: string;
  responsavel: string;
  canal: string;
  status: StatusSac;
};

const atendimentosIniciais: Atendimento[] = [
  { id: 1, titulo: "Troca de tamanho do pedido", responsavel: "Ana", canal: "WhatsApp", status: "Novo" },
  { id: 2, titulo: "Dúvida sobre prazo de entrega", responsavel: "Bruno", canal: "E-mail", status: "Novo" },
  { id: 3, titulo: "Estorno solicitado", responsavel: "Carla", canal: "Site", status: "Em atendimento" },
  { id: 4, titulo: "Alteração de endereço", responsavel: "Ana", canal: "WhatsApp", status: "Em atendimento" },
  { id: 5, titulo: "Cliente vai confirmar a troca", responsavel: "Diego", canal: "Instagram", status: "Aguardando cliente" },
  { id: 6, titulo: "Segunda via da nota enviada", responsavel: "Bruno", canal: "E-mail", status: "Resolvido" },
];

export function SimSac({ cabecalho }: { cabecalho?: ReactNode }) {
  const [visao, setVisao] = useState<"kanban" | "planilha">("kanban");
  const [atendimentos, setAtendimentos] = useState<Atendimento[]>(atendimentosIniciais);

  const avancar = (id: number) =>
    setAtendimentos((atuais) =>
      atuais.map((a) => {
        if (a.id !== id) return a;
        const indice = statusSac.indexOf(a.status);
        const proximo = statusSac[Math.min(indice + 1, statusSac.length - 1)];
        return { ...a, status: proximo };
      }),
    );

  const botaoAvancar = (a: Atendimento, compacto = false) =>
    a.status === "Resolvido" ? (
      <span className="text-xs font-medium text-grafite-suave">Concluído</span>
    ) : (
      <button
        type="button"
        onClick={() => avancar(a.id)}
        aria-label={`Avançar "${a.titulo}" para a próxima etapa`}
        className={`inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-full border border-grafite px-3 text-xs font-semibold transition hover:bg-grafite hover:text-fundo ${compacto ? "" : "mt-2"}`}
      >
        Avançar
      </button>
    );

  return (
    <div>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="min-w-0">{cabecalho}</div>
        <div className="min-w-0 lg:border-l lg:border-linha lg:pl-6">
          <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
            Teste o SAC Manager
          </h3>
          <p className="mt-2 text-base leading-relaxed text-grafite-suave">
            Antes era uma caixa de e-mail só, tudo misturado. Hoje cada
            atendimento tem status, responsável e histórico, e a equipe
            enxerga a fila em kanban ou em planilha. Avance um card e
            troque a visão nos controles abaixo para ver os mesmos
            atendimentos dos dois jeitos.
          </p>
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[11px] text-grafite-suave">
        Simulação com dados fictícios. Nenhum cliente real.
      </p>

      {visao === "kanban" ? (
        <div
          className="-mx-1 mt-2 overflow-x-auto px-1 pb-2 [scroll-snap-type:x_proximity] lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0"
          aria-label="Quadro kanban de atendimentos, deslize para ver as colunas"
        >
          <div className="flex items-start gap-2">
          {statusSac.map((status) => {
            const daColuna = atendimentos.filter((a) => a.status === status);
            return (
              <div
                key={status}
                className="w-[78%] shrink-0 snap-start rounded-2xl border border-linha bg-superficie p-2 sm:w-[46%] lg:w-auto lg:min-w-0 lg:flex-1"
              >
                <p className="flex items-center justify-between gap-1 px-1 pb-2 text-[11px] font-bold uppercase leading-none tracking-wide sm:text-xs">
                  <span className="whitespace-nowrap">{status}</span>
                  <span className="shrink-0 rounded-full bg-apoio px-2 py-0.5 font-mono text-[11px] leading-none">
                    {daColuna.length}
                  </span>
                </p>
                <div className="flex flex-col gap-2">
                  {daColuna.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-linha px-2 py-3 text-center text-xs text-grafite-suave">
                      Nada aqui
                    </p>
                  ) : (
                    daColuna.map((a) => (
                      <article key={a.id} className="rounded-xl border border-linha bg-fundo p-2">
                        <p className="text-[13px] font-semibold leading-snug sm:text-sm">{a.titulo}</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-grafite-suave sm:mt-1 sm:text-xs">
                          {a.responsavel} · {a.canal}
                        </p>
                        {botaoAvancar(a)}
                      </article>
                    ))
                  )}
                </div>
              </div>
            );
          })}
          </div>
        </div>
      ) : (
        <div className="mt-2 overflow-x-auto rounded-2xl border border-linha bg-superficie">
          <table className="w-full min-w-[520px] text-left text-[13px] sm:text-sm">
            <caption className="sr-only">
              Atendimentos fictícios do SAC em visão de planilha
            </caption>
            <thead>
              <tr className="border-b border-linha text-xs uppercase tracking-wide text-grafite-suave">
                <th scope="col" className="px-3 py-2 font-bold">Atendimento</th>
                <th scope="col" className="px-3 py-2 font-bold">Status</th>
                <th scope="col" className="px-3 py-2 font-bold">Responsável</th>
                <th scope="col" className="px-3 py-2 font-bold">Canal</th>
                <th scope="col" className="px-3 py-2 font-bold">Ação</th>
              </tr>
            </thead>
            <tbody>
              {atendimentos.map((a) => (
                <tr key={a.id} className="border-b border-linha last:border-0">
                  <td className="px-3 py-2 font-medium">{a.titulo}</td>
                  <td className="px-3 py-2">
                    <span className="whitespace-nowrap rounded-full bg-apoio px-2 py-0.5 text-xs font-semibold">
                      {a.status}
                    </span>
                  </td>
                  <td className="px-3 py-2">{a.responsavel}</td>
                  <td className="px-3 py-2">{a.canal}</td>
                  <td className="px-3 py-2">{botaoAvancar(a, true)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div
        className="mx-auto mt-4 grid w-full max-w-md grid-cols-2 gap-2 sm:max-w-xl sm:grid-cols-3"
        role="group"
        aria-label="Controles da simulação do SAC Manager"
      >
        <button
          type="button"
          aria-pressed={visao === "kanban"}
          onClick={() => setVisao("kanban")}
          className={`flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full px-2 text-sm font-semibold transition ${
            visao === "kanban"
              ? "bg-acento text-sobre-acento"
              : "border border-grafite hover:bg-grafite hover:text-fundo"
          }`}
        >
          Kanban
        </button>
        <button
          type="button"
          aria-pressed={visao === "planilha"}
          onClick={() => setVisao("planilha")}
          className={`flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full px-2 text-sm font-semibold transition ${
            visao === "planilha"
              ? "bg-primario text-sobre-primario"
              : "border border-grafite hover:bg-grafite hover:text-fundo"
          }`}
        >
          Planilha
        </button>
        <button
          type="button"
          onClick={() => setAtendimentos(atendimentosIniciais)}
          className="col-span-2 flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full border border-grafite px-2 text-sm font-semibold transition hover:bg-grafite hover:text-fundo sm:col-span-1"
        >
          Recomeçar a simulação
        </button>
      </div>
    </div>
  );
}

/* ---------- Agente imobiliário: conversa no WhatsApp ---------- */

type MensagemImovel = { de: "cliente" | "agente" | "humano"; texto: string };

const caminhoVisita: MensagemImovel[] = [
  { de: "cliente", texto: "Oi! Vi esse imóvel no anúncio: imovel.exemplo/apto-centro. Ainda está disponível?" },
  { de: "agente", texto: "Oi! Está sim. Conferi aqui no nosso sistema: apartamento de 2 quartos no Centro, 68 m², R$ 420.000,00, condomínio de R$ 650,00. Quer visitar?" },
  { de: "cliente", texto: "Quero. Tem horário no sábado?" },
  { de: "agente", texto: "Tem sábado às 10h ou às 14h. Qual fica melhor para você?" },
  { de: "cliente", texto: "Sábado às 10h está ótimo." },
  { de: "agente", texto: "Visita agendada para sábado às 10h. Te mando a confirmação e o endereço completo por aqui. Até lá!" },
];

const caminhoHumano: MensagemImovel[] = [
  { de: "cliente", texto: "Oi, sobre o apartamento da Rua Exemplo, 123: aceita proposta bem abaixo do anúncio e financiamento com entrada pequena?" },
  { de: "agente", texto: "Oi! Achei o imóvel aqui no nosso sistema e ele está disponível. Negociação de valor e condições de financiamento quem trata é o corretor, para não te passar nada errado." },
  { de: "agente", texto: "Já chamei um corretor da equipe para continuar com você por aqui, com todo o histórico da conversa. Um instante." },
  { de: "humano", texto: "Oi, sou o corretor responsável pelo imóvel. Vi sua dúvida sobre proposta e financiamento, vamos conversar sobre as condições?" },
];

export function SimImobiliaria({ cabecalho }: { cabecalho?: ReactNode }) {
  const [caminho, setCaminho] = useState<"visita" | "humano">("visita");
  const mensagens = caminho === "visita" ? caminhoVisita : caminhoHumano;
  const { passo, digitando, terminou, refTelefone, recomecar } =
    useChatAutomatico(mensagens.length, caminho);
  const visiveis = mensagens.slice(0, passo);

  const trocar = (novo: "visita" | "humano") => {
    setCaminho(novo);
    recomecar();
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="min-w-0">
        {cabecalho}
        <div className="mt-5 border-t border-linha pt-5">
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
          Teste o agente imobiliário
        </h3>
        <p className="mt-2 text-base leading-relaxed text-grafite-suave">
          O cliente manda o link do anúncio ou o endereço, o agente cruza com
          o CRM, responde com os dados do imóvel e ajuda a agendar a visita.
          Quando a conversa pede negociação ou sai do roteiro, ele chama um
          humano em vez de inventar resposta. A conversa roda sozinha, veja
          os dois caminhos.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Caminho da simulação do agente imobiliário">
          <button
            type="button"
            aria-pressed={caminho === "visita"}
            onClick={() => trocar("visita")}
            className={`flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full px-2 text-sm font-semibold transition ${
              caminho === "visita"
                ? "bg-acento text-sobre-acento"
                : "border border-grafite hover:bg-grafite hover:text-fundo"
            }`}
          >
            Agendar visita
          </button>
          <button
            type="button"
            aria-pressed={caminho === "humano"}
            onClick={() => trocar("humano")}
            className={`flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full px-2 text-sm font-semibold transition ${
              caminho === "humano"
                ? "bg-primario text-sobre-primario"
                : "border border-grafite hover:bg-grafite hover:text-fundo"
            }`}
          >
            Chamar humano
          </button>
        </div>
        </div>
      </div>

      <TelefoneChat
        titulo="Agente imobiliário"
        selo="dados fictícios"
        bolhas={visiveis.map((m) => ({
          lado: m.de === "cliente" ? "direita" : "esquerda",
          texto: m.texto,
          alerta: m.de === "humano",
        }))}
        digitando={digitando}
        terminou={terminou}
        onRecomecar={recomecar}
        rotuloRecomecar="Recomeçar a simulação do agente imobiliário"
        aviso="Simulação com imóvel e valores fictícios. Nenhum dado real."
        refTelefone={refTelefone}
      />
    </div>
  );
}

/* ---------- Extrator de documentos: mini demonstração ---------- */

type LinhaExtraida = {
  produto: string;
  variacao: string;
  preco: string;
  situacao: "ok" | "revisao" | "indisponivel";
};

const linhasExtraidas: LinhaExtraida[] = [
  { produto: "Piso fictício A", variacao: "20 x 120 cm", preco: "R$ 89,90", situacao: "ok" },
  { produto: "Revestimento fictício B", variacao: "30 x 60 cm", preco: "R$ 54,90", situacao: "ok" },
  { produto: "Porcelanato fictício C", variacao: "80 x 80 cm", preco: "sob consulta", situacao: "revisao" },
  { produto: "Rodapé fictício D", variacao: "7 cm", preco: "sem preço na tabela", situacao: "indisponivel" },
];

export function SimExtrator({ cabecalho }: { cabecalho?: ReactNode }) {
  const [extraiu, setExtraiu] = useState(false);
  const [revisado, setRevisado] = useState(false);

  const rotuloSituacao = (l: LinhaExtraida) => {
    if (l.situacao === "ok") return "Pronta";
    if (l.situacao === "indisponivel") return "Indisponível";
    return revisado ? "Revisada por humano" : "Revisão humana";
  };

  return (
    <div>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="min-w-0">{cabecalho}</div>
        <div className="min-w-0 lg:border-l lg:border-linha lg:pl-6">
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
          Teste o extrator de documentos
        </h3>
        <p className="mt-2 text-base leading-relaxed text-grafite-suave">
          Tabela de preço de fornecedor chega em PDF, cada uma num formato. O
          extrator lê as páginas, inclusive a escaneada, e monta a planilha
          com produto, variação e preço. O que ele não tem certeza vai para
          a fila de revisão humana, sem inventar valor.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setExtraiu(true)}
            aria-pressed={extraiu}
            className={`flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full px-2 text-sm font-semibold transition ${
              extraiu
                ? "bg-acento text-sobre-acento"
                : "border border-grafite hover:bg-grafite hover:text-fundo"
            }`}
          >
            Extrair do PDF
          </button>
          <button
            type="button"
            onClick={() => {
              setExtraiu(false);
              setRevisado(false);
            }}
            className="flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full border border-grafite px-2 text-sm font-semibold transition hover:bg-grafite hover:text-fundo"
          >
            Recomeçar
          </button>
        </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-linha bg-superficie p-3">
        <p className="pb-2 text-center font-mono text-[11px] text-grafite-suave">
          Exemplo com produtos e preços fictícios.
        </p>
        {!extraiu ? (
          <p className="rounded-xl border border-dashed border-linha px-3 py-8 text-center text-sm text-grafite-suave">
            Toque em Extrair do PDF para ver a planilha montada.
          </p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[380px] text-left text-[13px] sm:text-sm">
                <caption className="sr-only">
                  Linhas fictícias extraídas de um PDF de tabela de preços
                </caption>
                <thead>
                  <tr className="border-b border-linha text-xs uppercase tracking-wide text-grafite-suave">
                    <th scope="col" className="px-2 py-2 font-bold">Produto</th>
                    <th scope="col" className="px-2 py-2 font-bold">Variação</th>
                    <th scope="col" className="px-2 py-2 font-bold">Preço</th>
                    <th scope="col" className="px-2 py-2 font-bold">Situação</th>
                  </tr>
                </thead>
                <tbody>
                  {linhasExtraidas.map((l) => (
                    <tr key={l.produto} className="border-b border-linha last:border-0">
                      <td className="px-2 py-2 font-medium">{l.produto}</td>
                      <td className="whitespace-nowrap px-2 py-2">{l.variacao}</td>
                      <td className="whitespace-nowrap px-2 py-2">{l.preco}</td>
                      <td className="px-2 py-2">
                        <span className="whitespace-nowrap rounded-full bg-apoio px-2 py-0.5 text-xs font-semibold">
                          {rotuloSituacao(l)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {revisado ? (
              <p className="pt-3 text-sm text-grafite-suave" aria-live="polite">
                Fila de revisão zerada neste exemplo. O item sem preço continua
                marcado como indisponível, sem valor inventado.
              </p>
            ) : (
              <button
                type="button"
                onClick={() => setRevisado(true)}
                className="mt-3 flex min-h-11 w-full items-center justify-center rounded-full bg-primario px-4 text-sm font-semibold text-sobre-primario transition hover:bg-primario-hover"
              >
                Revisar o item pendente
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
