"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cases, dores, type Case } from "@/data/cases";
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

const rotulosCase: Record<string, string> = {
  "agente-imobiliario": "Agente imobiliário",
  "sac-manager": "SAC Manager",
  "fechamento-caixa": "Fechamento de caixa",
  "extrator-documentos": "Extrator de documentos",
};

// Curva suave nas duas pontas: a anterior (0.22, 1, 0.36, 1) abria
// metade da altura nos primeiros 100ms e depois rastejava, o que no
// iPhone parecia salto seguido de travamento.
const DURACAO_EXPANSAO = 520;
const CURVA_EXPANSAO = "cubic-bezier(0.65, 0, 0.35, 1)";

const ordemProjetos = [
  "fechamento-caixa",
  "sac-manager",
  "agente-imobiliario",
  "extrator-documentos",
];

const projetos = ordemProjetos
  .map((id) => cases.find((c) => c.id === id))
  .filter((c) => c !== undefined);

function SimulacaoDoProjeto({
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
            aria-label={`${dor.titulo}: abrir o projeto relacionado`}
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
              Ver o projeto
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

function CartaoProjeto({
  projeto,
  ativo,
  expandido,
  onAlternar,
  onTestar,
}: {
  projeto: Case;
  ativo: boolean;
  expandido: boolean;
  onAlternar: () => void;
  onTestar: (botao: HTMLButtonElement) => void;
}) {
  const resultadoReal = !projeto.resultado.startsWith("[");
  const detalhesRef = useRef<HTMLDivElement | null>(null);
  const internoRef = useRef<HTMLDivElement | null>(null);
  const primeiraVezRef = useRef(true);
  const animacaoRef = useRef<Animation | null>(null);

  // Uma animação só, com altura explícita via WAAPI. Antes os
  // detalhes animavam por grid-template-rows (0fr para 1fr) e o
  // trilho animava a altura por fora, com transição CSS própria:
  // no Safari do iPhone as duas saíam de sincronia, o fr não
  // interpolava macio e o cartão abria e fechava aos trancos,
  // cortando ou sobrando espaço. Aqui a altura em px é
  // interpolada pelo navegador quadro a quadro e o trilho segue
  // a altura real do cartão ativo (ver Cases), sem segunda
  // transição competindo.
  useLayoutEffect(() => {
    const detalhes = detalhesRef.current;
    const interno = internoRef.current;
    if (!detalhes || !interno) return;
    if (primeiraVezRef.current) {
      primeiraVezRef.current = false;
      detalhes.style.height = expandido ? "auto" : "0px";
      detalhes.style.opacity = expandido ? "1" : "0";
      detalhes.style.visibility = expandido ? "visible" : "hidden";
      return;
    }
    const reduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    animacaoRef.current?.cancel();
    const inicio = detalhes.getBoundingClientRect().height;
    const fim = expandido ? interno.scrollHeight : 0;
    detalhes.style.visibility = "visible";
    if (reduzido || inicio === fim) {
      detalhes.style.height = expandido ? "auto" : "0px";
      detalhes.style.opacity = expandido ? "1" : "0";
      detalhes.style.visibility = expandido ? "visible" : "hidden";
      return;
    }
    const opacidadeAtual = Number(
      window.getComputedStyle(detalhes).opacity || (expandido ? 0 : 1),
    );
    detalhes.style.height = `${fim}px`;
    const animacao = detalhes.animate(
      [
        { height: `${inicio}px`, opacity: opacidadeAtual },
        { height: `${fim}px`, opacity: expandido ? 1 : 0 },
      ],
      {
        duration: DURACAO_EXPANSAO,
        easing: CURVA_EXPANSAO,
        fill: "backwards",
      },
    );
    animacaoRef.current = animacao;
    animacao.onfinish = () => {
      if (animacaoRef.current !== animacao) return;
      detalhes.style.height = expandido ? "auto" : "0px";
      detalhes.style.opacity = expandido ? "1" : "0";
      detalhes.style.visibility = expandido ? "visible" : "hidden";
    };
    return () => {
      // Interrompida por novo toque: a próxima animação parte da
      // altura atual, sem salto para o início nem para o fim.
      animacao.onfinish = null;
    };
  }, [expandido]);

  return (
    <article
      id={`case-${projeto.id}`}
      aria-label={rotulosCase[projeto.id] ?? projeto.titulo}
      aria-hidden={!ativo}
      className="flex w-full min-w-0 flex-col rounded-[24px] border border-linha bg-superficie p-5 sm:p-7"
    >
      {/* Altura reservada por linhas: título de duas linhas contra
          uma e resumo de três contra duas faziam o cartão fechado
          mudar de altura ao deslizar. Reservando o espaço do maior
          em cada largura, os quatro fechados ficam iguais e os
          botões alinhados embaixo, sem cortar texto. */}
      <h3 className="min-h-[2lh] text-xl font-bold tracking-tight sm:text-2xl md:min-h-[1lh]">
        {projeto.titulo}
      </h3>
      <p className="mb-4 mt-1.5 min-h-[3lh] text-sm leading-relaxed text-grafite-suave sm:text-base md:min-h-[2lh] lg:min-h-[1lh]">
        {projeto.resumo}
      </p>

      <div
        ref={detalhesRef}
        id={`detalhes-${projeto.id}`}
        aria-hidden={!expandido}
        className="overflow-hidden"
        style={{ height: 0, opacity: 0, visibility: "hidden" }}
      >
        <div ref={internoRef} className="flow-root pb-4">
      <dl className="mb-5 mt-5 grid min-w-0 gap-4 md:grid-cols-3 md:gap-5">
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-acento">
            Problema
          </dt>
          <dd className="mt-1.5 text-sm leading-relaxed">
            {projeto.antes}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-acento">
            Solução
          </dt>
          <dd className="mt-1.5 text-sm leading-relaxed">
            {projeto.fiz}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-acento">
            Resultado
          </dt>
          <dd className="mt-1.5 text-sm leading-relaxed">
            {projeto.depois}
          </dd>
          {resultadoReal && (
            <p className="mt-2 text-sm font-semibold text-acento">
              {projeto.resultado}
            </p>
          )}
        </div>
      </dl>
        <ul aria-label="Stack do projeto" className="mb-1 flex min-w-0 flex-wrap gap-2">
          {projeto.stack.map((item) => (
            <li
              key={item}
              className="rounded-full bg-fundo px-3 py-1 font-mono text-xs font-medium"
            >
              {item}
            </li>
          ))}
        </ul>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap gap-2 border-t border-linha pt-4 sm:justify-end sm:gap-3">
        <button
          type="button"
          tabIndex={ativo ? 0 : -1}
          aria-expanded={expandido}
          aria-controls={`detalhes-${projeto.id}`}
          onClick={onAlternar}
          className="flex h-11 min-w-0 flex-1 basis-36 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-linha px-4 text-sm font-semibold transition hover:border-acento sm:flex-none sm:px-5"
        >
          {expandido ? "Ver menos" : "Ver mais"}
          <span
            aria-hidden="true"
            className={`transition-transform duration-300 ${expandido ? "rotate-180" : ""}`}
          >
            ▾
          </span>
        </button>
        <button
          type="button"
          tabIndex={ativo ? 0 : -1}
          onClick={(e) => onTestar(e.currentTarget)}
          className="flex h-11 min-w-0 flex-1 basis-36 items-center justify-center whitespace-nowrap rounded-full bg-primario px-4 text-sm font-semibold text-sobre-primario transition hover:bg-primario-hover sm:flex-none sm:px-5"
        >
          Testar simulação
        </button>
      </div>
    </article>
  );
}

function ModalSimulacao({
  projeto,
  onFechar,
}: {
  projeto: Case;
  onFechar: () => void;
}) {
  const dialogoRef = useRef<HTMLDialogElement | null>(null);
  const fecharRef = useRef<HTMLButtonElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [fase, setFase] = useState<FaseId>("antes");

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (dialogo && !dialogo.open) dialogo.showModal();
    fecharRef.current?.focus();
  }, []);

  const textoFase =
    fase === "antes" ? projeto.antes : fase === "fiz" ? projeto.fiz : projeto.depois;

  const onTabKeyDown = (e: React.KeyboardEvent, i: number) => {
    let proximo: number | null = null;
    if (e.key === "ArrowRight") proximo = (i + 1) % fases.length;
    if (e.key === "ArrowLeft") proximo = (i - 1 + fases.length) % fases.length;
    if (e.key === "Home") proximo = 0;
    if (e.key === "End") proximo = fases.length - 1;
    if (proximo !== null) {
      e.preventDefault();
      setFase(fases[proximo].id);
      tabRefs.current[proximo]?.focus();
    }
  };

  return (
    <dialog
      ref={dialogoRef}
      aria-labelledby="modal-simulacao-titulo"
      onClose={onFechar}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="modal-simulacao m-0 h-dvh max-h-none w-full max-w-none bg-fundo p-0 text-grafite sm:m-auto sm:h-auto sm:max-h-[92dvh] sm:w-[min(64rem,calc(100vw-2rem))] sm:rounded-[24px] sm:border sm:border-linha"
    >
      <div className="flex h-full max-h-dvh min-h-0 flex-col sm:h-auto sm:max-h-[92dvh]">
        <div className="flex items-start justify-between gap-4 border-b border-linha bg-superficie px-5 py-4 sm:rounded-t-[24px] sm:px-7">
          <div className="min-w-0">
            <h3
              id="modal-simulacao-titulo"
              className="text-xl font-bold tracking-tight sm:text-2xl"
            >
              {projeto.titulo}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-grafite-suave">
              {projeto.resumo} Simulação com dados fictícios.
            </p>
          </div>
          <button
            ref={fecharRef}
            type="button"
            aria-label="Fechar simulação"
            onClick={() => dialogoRef.current?.close()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-grafite text-lg font-semibold transition hover:bg-grafite hover:text-fundo"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6">
          <SimulacaoDoProjeto
            key={projeto.id}
            id={projeto.id}
            cabecalho={
              <div>
                <div
                  role="tablist"
                  aria-label={`Fases do projeto ${projeto.titulo}`}
                  className="flex flex-wrap gap-x-6 gap-y-1"
                >
                  {fases.map((f, i) => (
                    <button
                      key={f.id}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`tab-modal-${projeto.id}-${f.id}`}
                      aria-selected={fase === f.id}
                      aria-controls={`painel-modal-${projeto.id}`}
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
                  id={`painel-modal-${projeto.id}`}
                  aria-labelledby={`tab-modal-${projeto.id}-${fase}`}
                  className="trocar mt-3 text-base leading-relaxed"
                >
                  <p>{textoFase}</p>
                  {fase === "depois" && !projeto.resultado.startsWith("[") && (
                    <p className="mt-3 font-semibold text-acento">
                      {projeto.resultado}
                    </p>
                  )}
                </div>
              </div>
            }
          />
        </div>
      </div>
    </dialog>
  );
}

export function Cases() {
  const [indice, setIndice] = useState(0);
  const [focoTeclado, setFocoTeclado] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const [modalAberto, setModalAberto] = useState(false);
  const [expandido, setExpandido] = useState(false);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const trilhoRef = useRef<HTMLDivElement | null>(null);
  const indiceAnteriorRef = useRef<number | null>(null);
  const [arrastoPx, setArrastoPx] = useState(0);
  const [arrastando, setArrastando] = useState(false);
  const [retomarEm, setRetomarEm] = useState(0);
  const secaoRef = useRef<HTMLElement | null>(null);
  const botaoOrigemRef = useRef<HTMLButtonElement | null>(null);
  const arrastoRef = useRef<{
    pointerId: number;
    inicioX: number;
    largura: number;
    moveu: boolean;
  } | null>(null);
  const suprimirCliqueRef = useRef(false);

  const atual = projetos[indice] ?? projetos[0];

  // Depois de mexer, o automático só volta após uma pausa confortável.
  const adiarAutomatico = useCallback(() => {
    setRetomarEm(Date.now() + 8000);
  }, []);

  const irPara = useCallback(
    (proximo: number) => {
      adiarAutomatico();
      setExpandido(false);
      setIndice(((proximo % projetos.length) + projetos.length) % projetos.length);
    },
    [adiarAutomatico],
  );

  useEffect(() => {
    const abrir = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const i = projetos.findIndex((c) => c.id === id);
      if (i >= 0) {
        setRetomarEm(Date.now() + 8000);
        setExpandido(false);
        setIndice(i);
      }
    };
    window.addEventListener("abrir-case", abrir);
    return () => window.removeEventListener("abrir-case", abrir);
  }, []);

  useEffect(() => {
    const el = secaoRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisivel(entry.isIntersecting),
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Desliza sozinho, gentilmente, enquanto o cartão está fechado.
  // Pausa com Ver mais aberto, simulação aberta, arrastando, foco de
  // teclado dentro, aba oculta, fora da tela e movimento reduzido.
  // Fechar o Ver mais ou a simulação retoma com calma, depois da
  // pausa marcada em retomarEm, sem depender de tirar o mouse ou o
  // foco de clique de cima do cartão.
  useEffect(() => {
    if (focoTeclado || arrastando || modalAberto || expandido || !visivel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const espera = Math.max(5000, retomarEm - Date.now());
    const t = window.setTimeout(() => {
      if (document.visibilityState !== "visible") return;
      setIndice((i) => (i + 1) % projetos.length);
    }, espera);
    return () => window.clearTimeout(t);
  }, [focoTeclado, arrastando, modalAberto, expandido, visivel, indice, retomarEm]);

  // Com Ver mais ou simulação abertos, o agentezinho sai da frente
  // para não cobrir texto nem botão.
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("portfolio-camada-aberta", {
        detail: expandido || modalAberto,
      }),
    );
  }, [expandido, modalAberto]);

  // O trilho anima a altura com a mesma duração, curva e quadro de
  // início da animação dos detalhes, para os dois andarem juntos:
  // sem corte embaixo, sem buraco sobrando. Antes era uma transição
  // CSS própria competindo com grid-template-rows, e depois um
  // acompanhamento por requestAnimationFrame que ficava um quadro
  // atrás da altura real. WAAPI nos dois, sincronizado, resolve.
  useLayoutEffect(() => {
    if (indiceAnteriorRef.current !== indice) return;
    const trilho = trilhoRef.current;
    const slide = slidesRef.current[indice];
    if (!trilho || !slide) return;
    const detalhes = slide.querySelector<HTMLElement>(
      `#detalhes-${projetos[indice].id}`,
    );
    const interno = detalhes?.firstElementChild as HTMLElement | null;
    const fimDetalhes = expandido ? (interno?.scrollHeight ?? 0) : 0;
    const destino =
      slide.offsetHeight - (detalhes?.getBoundingClientRect().height ?? 0) + fimDetalhes;
    const origem = trilho.getBoundingClientRect().height;
    trilho.style.height = `${destino}px`;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      Math.abs(origem - destino) < 1
    ) {
      return;
    }
    const animacao = trilho.animate(
      [{ height: `${origem}px` }, { height: `${destino}px` }],
      {
        duration: DURACAO_EXPANSAO,
        easing: CURVA_EXPANSAO,
        fill: "backwards",
      },
    );
    animacao.onfinish = () => {
      const atual = slidesRef.current[indice];
      if (atual) trilho.style.height = `${atual.offsetHeight}px`;
    };
    return () => {
      animacao.onfinish = null;
      animacao.cancel();
    };
  }, [expandido, indice]);

  // Troca de projeto: o trilho anima uma vez para a altura do novo
  // cartão fechado, na mesma curva do deslize. Na primeira montagem
  // e no resize, a altura é ajustada direto, sem animação.
  useLayoutEffect(() => {
    const trilho = trilhoRef.current;
    const slide = slidesRef.current[indice];
    if (!trilho || !slide) return;
    const primeira = indiceAnteriorRef.current === null;
    indiceAnteriorRef.current = indice;
    const destino = slide.offsetHeight;
    const ajustar = () => {
      const atual = slidesRef.current[indice];
      if (atual) trilho.style.height = `${atual.offsetHeight}px`;
    };
    window.addEventListener("resize", ajustar);
    if (
      primeira ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      trilho.style.height = `${destino}px`;
      return () => window.removeEventListener("resize", ajustar);
    }
    const origem = trilho.getBoundingClientRect().height;
    trilho.style.height = `${destino}px`;
    const animacao = trilho.animate(
      [{ height: `${origem}px` }, { height: `${destino}px` }],
      {
        duration: DURACAO_EXPANSAO,
        easing: CURVA_EXPANSAO,
        fill: "backwards",
      },
    );
    return () => {
      animacao.cancel();
      window.removeEventListener("resize", ajustar);
    };
  }, [indice]);

  const iniciarArrasto = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    // Botão e link continuam clicáveis sem virar arrasto por engano.
    if ((e.target as HTMLElement).closest("button, a")) return;
    arrastoRef.current = {
      pointerId: e.pointerId,
      inicioX: e.clientX,
      largura: e.currentTarget.clientWidth || 1,
      moveu: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moverArrasto = (e: React.PointerEvent<HTMLDivElement>) => {
    const arrasto = arrastoRef.current;
    if (!arrasto || arrasto.pointerId !== e.pointerId) return;
    let delta = e.clientX - arrasto.inicioX;
    if (Math.abs(delta) > 6) {
      arrasto.moveu = true;
      setArrastando(true);
    }
    // Resistência nas pontas, onde não há cartão vizinho para mostrar.
    const naPonta =
      (indice === 0 && delta > 0) ||
      (indice === projetos.length - 1 && delta < 0);
    if (naPonta) delta *= 0.35;
    setArrastoPx(Math.max(-arrasto.largura, Math.min(arrasto.largura, delta)));
  };

  const terminarArrasto = (e: React.PointerEvent<HTMLDivElement>) => {
    const arrasto = arrastoRef.current;
    if (!arrasto || arrasto.pointerId !== e.pointerId) return;
    arrastoRef.current = null;
    const delta = e.clientX - arrasto.inicioX;
    const limiar = Math.min(72, Math.max(44, arrasto.largura * 0.16));
    setArrastando(false);
    setArrastoPx(0);
    if (arrasto.moveu) {
      suprimirCliqueRef.current = true;
      if (Math.abs(delta) > limiar) {
        irPara(indice + (delta < 0 ? 1 : -1));
      } else {
        adiarAutomatico();
      }
    }
  };

  const abrirModal = (botao: HTMLButtonElement) => {
    botaoOrigemRef.current = botao;
    adiarAutomatico();
    setModalAberto(true);
  };

  const fecharModal = useCallback(() => {
    setModalAberto(false);
    setRetomarEm(Date.now() + 7000);
    botaoOrigemRef.current?.focus();
  }, []);

  return (
    <section
      ref={secaoRef}
      id="cases"
      aria-labelledby="cases-titulo"
      aria-roledescription="carrossel"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-4 pt-8 sm:px-6"
      onFocus={(e) => {
        // Só o foco de teclado pausa o avanço, para o cartão não
        // deslizar debaixo de quem está navegando por Tab. O foco
        // que fica depois do clique não trava a retomada.
        if ((e.target as HTMLElement).matches?.(":focus-visible")) {
          setFocoTeclado(true);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setFocoTeclado(false);
        }
      }}
    >
      <h2 id="cases-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Projetos
      </h2>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-grafite-suave">
        Quatro projetos que eu construí. Segure e arraste para passar. O
        teste de cada um fica no botão, com dados fictícios, só quando
        você quiser mexer.
      </p>

      <div
        ref={trilhoRef}
        className={`mt-5 touch-pan-y select-none overflow-hidden ${
          arrastando ? "cursor-grabbing" : "cursor-grab"
        }`}
        onPointerDown={iniciarArrasto}
        onPointerMove={moverArrasto}
        onPointerUp={terminarArrasto}
        onPointerCancel={terminarArrasto}
        onClickCapture={(e) => {
          if (suprimirCliqueRef.current) {
            suprimirCliqueRef.current = false;
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <div
          className="trilho-carrossel flex items-start"
          style={{
            transform: `translateX(calc(-${indice * 100}% + ${arrastoPx}px))`,
            transition: arrastando ? "none" : undefined,
          }}
        >
          {projetos.map((projeto, i) => (
            <div
              key={projeto.id}
              ref={(el) => {
                slidesRef.current[i] = el;
              }}
              className="flex w-full min-w-0 shrink-0 px-1 py-1"
            >
              <CartaoProjeto
                projeto={projeto}
                ativo={i === indice}
                expandido={i === indice && expandido}
                onAlternar={() => {
                  adiarAutomatico();
                  setExpandido((v) => !v);
                }}
                onTestar={abrirModal}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2" aria-label="Escolher projeto">
        {projetos.map((c, i) => (
          <button
            key={c.id}
            type="button"
            aria-label={`Ver ${rotulosCase[c.id] ?? c.titulo}`}
            aria-current={i === indice ? "true" : undefined}
            onClick={() => irPara(i)}
            className="flex h-11 items-center px-1"
          >
            <span
              aria-hidden="true"
              className={`block h-2 rounded-full transition-all duration-500 ${
                i === indice ? "w-8 bg-acento" : "w-2 bg-linha"
              }`}
            />
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {rotulosCase[atual.id] ?? atual.titulo}
      </p>

      {modalAberto && (
        <ModalSimulacao projeto={atual} onFechar={fecharModal} />
      )}
    </section>
  );
}
