"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Mascote do Wallace: cogumelo vermelho de fone, gerado e recortado
// por ele em 31/12/2026. Guia falante da página, sem virar chat:
// no desktop ele segue o mouse andando atrás do cursor, deslocado
// para não cobrir o clique, e quando o mouse para ele anda até a
// borda da seção ou do cartão em foco e pousa ali. No celular ele
// pousa discreto no canto da seção em foco e acompanha a rolagem.
// Ao pousar, fala uma frase curta no idioma da página, uma vez por
// seção na visita, e o balão some sozinho. Toque ou clique nele
// abre menu útil com atalhos de verdade. Calar e esconder ficam no
// menu, com botão discreto para trazer de volta. Some da frente
// com Ver mais ou simulação abertos e fica parado, no canto, com
// reduzir movimento. A caminhada usa os 4 quadros inteiros que ele
// gerou e aprovou, sem montar perna ou braço e sem emenda. O
// espelho só entra para mudar a direção, nunca como troca de passo.
const QUADROS = [
  "parado",
  "piscando",
  "acenando",
  "pensando",
  "comemorando",
  "andando-1",
  "andando-2",
  "andando-3",
  "andando-4",
  "cha",
] as const;
type Quadro = (typeof QUADROS)[number];
const CICLO_ANDANDO: Quadro[] = [
  "andando-1",
  "andando-2",
  "andando-3",
  "andando-4",
];

type Idioma = "pt" | "en";
type AlvoId =
  | "topo"
  | "cracha"
  | "fluxo"
  | "dores"
  | "cases"
  | "como"
  | "trajetoria"
  | "extras"
  | "stack"
  | "fora"
  | "contato";

// Seções e cartões onde ele pode pousar. A ordem importa: alvo
// aninhado vem antes da seção que contém ele, para o crachá e o
// fluxo ganharem do hero quando a linha de leitura está neles.
const ALVOS: { id: AlvoId; seletor: string; pouso: "topo" | "baixo" }[] = [
  { id: "cracha", seletor: ".cracha-pendulo", pouso: "topo" },
  { id: "fluxo", seletor: '#topo > button', pouso: "baixo" },
  { id: "dores", seletor: 'section[aria-labelledby="dores-titulo"]', pouso: "topo" },
  { id: "cases", seletor: '#cases article[aria-hidden="false"]', pouso: "topo" },
  { id: "como", seletor: 'section[aria-labelledby="como-titulo"]', pouso: "topo" },
  { id: "trajetoria", seletor: "#trajetoria", pouso: "topo" },
  { id: "extras", seletor: 'section[aria-labelledby="extras-titulo"]', pouso: "topo" },
  { id: "stack", seletor: "#stack", pouso: "topo" },
  { id: "fora", seletor: 'section[aria-labelledby="fora-titulo"]', pouso: "topo" },
  { id: "contato", seletor: "#contato > div", pouso: "topo" },
  { id: "topo", seletor: "#topo", pouso: "baixo" },
];

// Falas curtas, só fato que já está na página, sem inventar número,
// cliente, resultado ou disponibilidade. Sem travessão.
const FALAS: Record<Idioma, Record<AlvoId, string>> = {
  pt: {
    topo: "Oi, eu acompanho o Wallace por aqui.",
    cracha: "Oi! Toca no crachá que ele vira.",
    fluxo: "Mensagem entra, valida na fonte, humano ajuda.",
    dores: "Três dores que já saíram da operação.",
    cases: "Abre um projeto e testa a simulação.",
    como: "Primeiro o processo, depois a automação.",
    trajetoria: "Duas frentes ao mesmo tempo, desde 2024 e 2026.",
    extras: "Tem produto próprio aqui, o Vira Maré.",
    stack: "React, Angular, Node.js, n8n e PostgreSQL.",
    fora: "Chá, Ghibli e quatro calopsitas barulhentas.",
    contato: "Quer falar com ele? O caminho tá aqui.",
  },
  en: {
    topo: "Hi, I keep Wallace company around here.",
    cracha: "Hi! Tap the badge and it flips.",
    fluxo: "Message in, checked at source, human helps.",
    dores: "Three pains already out of the operation.",
    cases: "Open a project and try the simulation.",
    como: "Process first, automation after.",
    trajetoria: "Two tracks at once, since 2024 and 2026.",
    extras: "There is his own product here, Vira Maré.",
    stack: "React, Angular, Node.js, n8n and PostgreSQL.",
    fora: "Tea, Ghibli, and four noisy cockatiels.",
    contato: "Want to talk to him? The way is right here.",
  },
};

const FATOS: Record<Idioma, string[]> = {
  pt: [
    "Chá em vez de café, sempre.",
    "Quatro calopsitas moram com ele.",
    "Ghibli na prateleira, com figures e mangás.",
    "Inglês B2 e espanhol básico.",
    "Rio de Janeiro, remoto ou híbrido.",
    "Humano no controle quando precisa.",
  ],
  en: [
    "Tea instead of coffee, always.",
    "Four cockatiels live with him.",
    "Ghibli on the shelf, with figures and manga.",
    "English B2 and basic Spanish.",
    "Rio de Janeiro, remote or hybrid.",
    "A human stays in control when needed.",
  ],
};

const TEXTOS = {
  pt: {
    abrirMenu: "Abrir menu do cogumelo guia",
    fecharMenu: "Fechar menu do cogumelo guia",
    fecharFala: "Fechar fala do cogumelo",
    mostrar: "Mostrar o cogumelo guia",
    projetos: "Ver projetos",
    simulacao: "Testar uma simulação",
    falar: "Falar com o Wallace",
    fato: "Um fato rápido",
    calar: "Calar falas",
    ouvir: "Ouvir falas",
    esconder: "Esconder cogumelo",
    voltei: "Voltei a falar. Toca em mim para atalhos.",
    menuRotulo: "Atalhos do cogumelo guia",
  },
  en: {
    abrirMenu: "Open the mushroom guide menu",
    fecharMenu: "Close the mushroom guide menu",
    fecharFala: "Close the mushroom message",
    mostrar: "Show the mushroom guide",
    projetos: "See projects",
    simulacao: "Try a simulation",
    falar: "Talk to Wallace",
    fato: "A quick fact",
    calar: "Mute messages",
    ouvir: "Unmute messages",
    esconder: "Hide the mushroom",
    voltei: "I can talk again. Tap me for shortcuts.",
    menuRotulo: "Mushroom guide shortcuts",
  },
} as const;

type Balao =
  | { tipo: "secao"; alvo: AlvoId }
  | { tipo: "fato"; indice: number }
  | { tipo: "voltei" };

const CHAVE_CALAR = "portfolio-cogumelo-calar";
const CHAVE_ESCONDER = "portfolio-cogumelo-esconder";

function limitar(valor: number, minimo: number, maximo: number) {
  return Math.max(minimo, Math.min(maximo, valor));
}

export function Agentezinho() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [quadro, setQuadro] = useState<Quadro>("acenando");
  const [espelhado, setEspelhado] = useState(false);
  const [idioma, setIdioma] = useState<Idioma>("pt");
  const [balao, setBalao] = useState<Balao | null>(null);
  const [menuAberto, setMenuAberto] = useState(false);
  const [calado, setCalado] = useState(false);
  const [escondido, setEscondido] = useState(false);
  const [camadaAberta, setCamadaAberta] = useState(false);
  const [reduzido, setReduzido] = useState(false);
  const [balaoAcima, setBalaoAcima] = useState(true);
  const [menuAcima, setMenuAcima] = useState(true);

  const idiomaRef = useRef(idioma);
  idiomaRef.current = idioma;
  const balaoRef = useRef(balao);
  balaoRef.current = balao;
  const menuRef = useRef(menuAberto);
  menuRef.current = menuAberto;
  const caladoRef = useRef(calado);
  caladoRef.current = calado;
  const escondidoRef = useRef(escondido);
  escondidoRef.current = escondido;
  const camadaRef = useRef(camadaAberta);
  camadaRef.current = camadaAberta;
  const reduzidoRef = useRef(reduzido);
  reduzidoRef.current = reduzido;
  const gestoRef = useRef<(qual: Quadro, duracao: number) => void>(() => {});
  const posicaoRef = useRef({ x: 0, y: 0 });
  const balaoTimerRef = useRef<number | null>(null);
  const balaoScrollRef = useRef(0);
  const ultimoFatoRef = useRef(-1);

  const fecharBalao = useCallback(() => {
    if (balaoTimerRef.current !== null) {
      window.clearTimeout(balaoTimerRef.current);
      balaoTimerRef.current = null;
    }
    setBalao(null);
  }, []);

  const mostrarBalao = useCallback(
    (novo: Balao, gesto: Quadro = "acenando") => {
      if (balaoTimerRef.current !== null) {
        window.clearTimeout(balaoTimerRef.current);
      }
      setBalaoAcima(posicaoRef.current.y > window.innerHeight * 0.42);
      balaoScrollRef.current = window.scrollY;
      setBalao(novo);
      gestoRef.current(gesto, 1100);
      balaoTimerRef.current = window.setTimeout(() => {
        balaoTimerRef.current = null;
        setBalao(null);
      }, 5400);
    },
    [],
  );

  // Idioma da página manda nas falas: lê o lang do documento e
  // acompanha se ele mudar. O parâmetro lang na URL serve para
  // conferir a versão em inglês antes da página ter troca própria.
  useEffect(() => {
    const detectar = () => {
      const parametro = new URLSearchParams(window.location.search).get("lang");
      if (parametro === "en" || parametro === "pt") {
        setIdioma(parametro);
        return;
      }
      const lang = document.documentElement.lang.toLowerCase();
      setIdioma(lang.startsWith("en") ? "en" : "pt");
    };
    detectar();
    const observador = new MutationObserver(detectar);
    observador.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    return () => observador.disconnect();
  }, []);

  // Preferências de calar e esconder ficam no aparelho da pessoa.
  useEffect(() => {
    try {
      setCalado(window.localStorage.getItem(CHAVE_CALAR) === "1");
      setEscondido(window.localStorage.getItem(CHAVE_ESCONDER) === "1");
    } catch {
      // Sem armazenamento, vale só para esta visita.
    }
  }, []);

  const guardarPreferencia = (chave: string, valor: boolean) => {
    try {
      window.localStorage.setItem(chave, valor ? "1" : "0");
    } catch {
      // Sem armazenamento, vale só para esta visita.
    }
  };

  // Ver mais ou simulação abertos: ele sai da frente, com balão e
  // menu fechados, para não cobrir texto nem botão.
  useEffect(() => {
    const aoAbrirCamada = (e: Event) => {
      const aberta = Boolean((e as CustomEvent<boolean>).detail);
      setCamadaAberta(aberta);
      if (aberta) {
        fecharBalao();
        setMenuAberto(false);
      }
    };
    window.addEventListener("portfolio-camada-aberta", aoAbrirCamada);
    return () =>
      window.removeEventListener("portfolio-camada-aberta", aoAbrirCamada);
  }, [fecharBalao]);

  useEffect(() => {
    const consulta = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizar = () => setReduzido(consulta.matches);
    atualizar();
    consulta.addEventListener("change", atualizar);
    return () => consulta.removeEventListener("change", atualizar);
  }, []);

  // Fecha menu e balão com Esc e fecha o menu ao tocar fora dele.
  useEffect(() => {
    if (!menuAberto && !balao) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuAberto(false);
        fecharBalao();
      }
    };
    const aoTocarFora = (e: PointerEvent) => {
      if (!menuAberto) return;
      const alvo = e.target as Node | null;
      if (alvo && ref.current && !ref.current.contains(alvo)) {
        setMenuAberto(false);
      }
    };
    window.addEventListener("keydown", aoTeclar);
    window.addEventListener("pointerdown", aoTocarFora, true);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("pointerdown", aoTocarFora, true);
    };
  }, [menuAberto, balao, fecharBalao]);

  useEffect(() => {
    QUADROS.forEach((nome) => {
      const imagem = new Image();
      imagem.src = `/images/cogumelo/${nome}.webp`;
    });

    const el = ref.current;
    if (!el) return;

    const ponteiroFino = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    let x = window.innerWidth - 79;
    let y = window.innerHeight - 85;
    posicaoRef.current = { x, y };
    let cursorX = -1;
    let cursorY = -1;
    let ultimoMouse = 0;
    let sobreInterativo = false;
    let quadroAnimacao = 0;
    let ativo = true;
    let ultimoQuadroTempo = performance.now();
    let andando = false;
    let passoAndando = 0;
    let ultimoPasso = 0;
    let ultimoMovimento = performance.now();
    let gestoAte = performance.now() + 1400;
    let gesto: Quadro = "acenando";
    let piscandoAte = 0;
    let proximaPiscada = performance.now() + 2600;
    let quadroAtual: Quadro = "acenando";
    let espelhadoAtual = false;
    let alvoAtual: AlvoId | null = null;
    let alvoDesde = performance.now();
    let ultimoScrollY = window.scrollY;
    let ultimoScrollTempo = performance.now();
    let focoAlvo: AlvoId | null = null;
    let focoAte = 0;
    const faladas = new Set<AlvoId>();

    const mostrar = (novo: Quadro) => {
      if (novo !== quadroAtual) {
        quadroAtual = novo;
        setQuadro(novo);
      }
    };
    const espelhar = (valor: boolean) => {
      if (valor !== espelhadoAtual) {
        espelhadoAtual = valor;
        setEspelhado(valor);
      }
    };
    const fazerGesto = (qual: Quadro, duracao: number) => {
      gesto = qual;
      gestoAte = performance.now() + duracao;
      ultimoMovimento = performance.now();
    };
    gestoRef.current = fazerGesto;

    const elementoDoAlvo = (id: AlvoId) => {
      const definicao = ALVOS.find((a) => a.id === id);
      if (!definicao) return null;
      return document.querySelector<HTMLElement>(definicao.seletor);
    };

    // Seção em foco pela linha de leitura, um pouco acima do meio da
    // tela. Alvo aninhado menor ganha da seção que contém ele.
    const alvoDaLeitura = (): AlvoId => {
      const linha = window.innerHeight * (ponteiroFino ? 0.42 : 0.38);
      let melhor: { id: AlvoId; area: number } | null = null;
      let maisPerto: { id: AlvoId; distancia: number } | null = null;
      for (const definicao of ALVOS) {
        if (definicao.id === "topo") continue;
        const elemento = document.querySelector<HTMLElement>(definicao.seletor);
        if (!elemento) continue;
        const caixa = elemento.getBoundingClientRect();
        if (caixa.height === 0) continue;
        if (caixa.top <= linha && caixa.bottom >= linha) {
          const area = caixa.width * caixa.height;
          if (!melhor || area < melhor.area) melhor = { id: definicao.id, area };
        }
        const distancia = Math.abs(caixa.top + caixa.height / 2 - linha);
        if (!maisPerto || distancia < maisPerto.distancia) {
          maisPerto = { id: definicao.id, distancia };
        }
      }
      if (melhor) return melhor.id;
      const topo = document.querySelector<HTMLElement>("#topo");
      if (topo) {
        const caixa = topo.getBoundingClientRect();
        if (caixa.top <= linha && caixa.bottom >= linha) return "topo";
      }
      return maisPerto?.id ?? "topo";
    };

    // Seção ou cartão embaixo do cursor parado, para pousar onde a
    // pessoa está olhando no desktop.
    const alvoDoCursor = (): AlvoId | null => {
      if (cursorX < 0 || cursorY < 0) return null;
      const embaixo = document.elementFromPoint(cursorX, cursorY);
      if (!embaixo || el.contains(embaixo)) return null;
      for (const definicao of ALVOS) {
        if (embaixo.closest(definicao.seletor)) return definicao.id;
      }
      const secao = embaixo.closest("section");
      if (secao?.id === "cases") return "cases";
      if (secao?.id === "contato") return "contato";
      return null;
    };

    // Pontuação do canto candidato: botão, link e campo pesam muito,
    // caixa de texto pesa pouco, fundo livre não pesa. Crachá e fluxo
    // são botões e são o próprio pouso, pousar na borda deles é o
    // combinado, desde que não cubra o texto deles.
    const pontuarCanto = (
      px: number,
      py: number,
      largura: number,
      altura: number,
    ) => {
      let pontos = 0;
      const amostras: [number, number][] = [
        [px + largura / 2, py + altura / 2],
        [px + 8, py + 8],
        [px + largura - 8, py + 8],
        [px + 8, py + altura - 8],
        [px + largura - 8, py + altura - 8],
      ];
      for (const [pontoX, pontoY] of amostras) {
        const elementos = document.elementsFromPoint(pontoX, pontoY);
        for (const elemento of elementos) {
          if (el.contains(elemento)) continue;
          const interativo = elemento.closest(
            "button, a, input, select, textarea, [role='tab']",
          );
          if (interativo) {
            if (!interativo.closest(".cracha-pendulo, #topo > button")) {
              pontos += 100;
            } else if (
              elemento.closest("h1, h2, h3, p, li, dt, dd")?.textContent?.trim()
            ) {
              pontos += 8;
            }
          } else if (
            elemento.closest("h1, h2, h3, p, li, dt, dd")?.textContent?.trim()
          ) {
            pontos += 8;
          } else if (elemento.tagName === "IMG") {
            pontos += 4;
          }
          break;
        }
      }
      return pontos;
    };

    let pousoCache: {
      alvo: AlvoId;
      scrollY: number;
      vw: number;
      vh: number;
      x: number;
      y: number;
      tempo: number;
    } | null = null;

    // Ponto de pouso na borda do alvo. No desktop, margem fora do
    // conteúdo quando cabe. No celular, canto direito da seção,
    // procurando o canto livre mais perto do preferido quando a
    // rolagem para, para não cobrir texto, botão ou formulário.
    const pontoDePouso = (
      id: AlvoId,
      largura: number,
      altura: number,
      agora: number,
      rolagemParada: boolean,
    ) => {
      const elemento = elementoDoAlvo(id) ?? elementoDoAlvo("topo");
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (!elemento) {
        return { x: vw - largura - 12, y: vh - altura - 16 };
      }
      const caixa = elemento.getBoundingClientRect();
      const definicao = ALVOS.find((a) => a.id === id);
      const yPreferido = limitar(
        definicao?.pouso === "baixo"
          ? caixa.bottom - altura - 8
          : caixa.top + 10,
        72,
        vh - altura - 14,
      );
      let destinoX: number;
      if (vw >= 900 && caixa.right + 12 + largura <= vw - 8) {
        destinoX = caixa.right + 12;
      } else if (vw >= 900 && caixa.left - 12 - largura >= 8) {
        destinoX = caixa.left - 12 - largura;
      } else {
        destinoX = vw - largura - 10;
      }
      // Margem livre no desktop: pousa direto, sem procurar canto.
      if (vw >= 900 && (destinoX > caixa.right || destinoX + largura < caixa.left)) {
        return { x: destinoX, y: yPreferido };
      }
      if (!rolagemParada) {
        return { x: destinoX, y: yPreferido };
      }
      // Falando ou com menu aberto, fica no canto já escolhido em
      // vez de voltar para o preferido e cobrir botão no caminho.
      if (
        (balaoRef.current || menuRef.current) &&
        pousoCache &&
        pousoCache.alvo === id
      ) {
        return { x: pousoCache.x, y: pousoCache.y };
      }
      if (
        pousoCache &&
        pousoCache.alvo === id &&
        Math.abs(pousoCache.scrollY - window.scrollY) <= 24 &&
        pousoCache.vw === vw &&
        pousoCache.vh === vh &&
        agora - pousoCache.tempo < 4000
      ) {
        return { x: pousoCache.x, y: pousoCache.y };
      }
      const yMin = Math.max(72, caixa.top - 24);
      const yMax = Math.min(vh - altura - 14, caixa.bottom - altura + 24);
      let melhorY = yPreferido;
      let melhorPontos = Number.POSITIVE_INFINITY;
      for (let candidato = yMin; candidato <= yMax; candidato += 28) {
        const pontos =
          pontuarCanto(destinoX, candidato, largura, altura) +
          (Math.abs(candidato - yPreferido) / 28) * 1.5;
        if (pontos < melhorPontos) {
          melhorPontos = pontos;
          melhorY = candidato;
        }
      }
      // O preferido entra na disputa mesmo fora da grade de 28px.
      const pontosPreferido = pontuarCanto(destinoX, yPreferido, largura, altura);
      if (pontosPreferido < melhorPontos) melhorY = yPreferido;
      pousoCache = {
        alvo: id,
        scrollY: window.scrollY,
        vw,
        vh,
        x: destinoX,
        y: melhorY,
        tempo: agora,
      };
      return { x: destinoX, y: melhorY };
    };

    const aoMoverMouse = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const moveu = Math.hypot(e.clientX - cursorX, e.clientY - cursorY);
      cursorX = e.clientX;
      cursorY = e.clientY;
      ultimoMouse = performance.now();
      const alvo = e.target as Element | null;
      sobreInterativo = Boolean(
        alvo?.closest?.("button, a, [role='tab'], input, select, textarea"),
      );
      // Mouse voltou a andar: o balão da seção sai da frente. Menu
      // aberto fica, porque foi a pessoa que pediu.
      if (moveu > 36 && balaoRef.current?.tipo === "secao") {
        fecharBalao();
      }
    };

    const aoFocar = (e: FocusEvent) => {
      const alvo = e.target as Element | null;
      if (!alvo || el.contains(alvo)) return;
      for (const definicao of ALVOS) {
        if (alvo.closest(definicao.seletor)) {
          focoAlvo = definicao.id;
          focoAte = performance.now() + 5000;
          return;
        }
      }
    };

    const passo = (agora: number) => {
      if (!ativo) return;
      const dt = Math.min(64, agora - ultimoQuadroTempo);
      ultimoQuadroTempo = agora;
      const largura = el.offsetWidth || 63;
      const altura = el.offsetHeight || 67;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (window.scrollY !== ultimoScrollY) {
        ultimoScrollY = window.scrollY;
        ultimoScrollTempo = agora;
      }

      const escondidoAgora = escondidoRef.current;
      const camadaAgora = camadaRef.current;
      el.style.opacity = camadaAgora ? "0" : "1";
      el.style.visibility = camadaAgora || escondidoAgora ? "hidden" : "visible";

      // Alvo em foco: foco de teclado recente manda, depois o cursor
      // parado no desktop, depois a linha de leitura.
      const mouseParado =
        ponteiroFino && cursorX >= 0 && agora - ultimoMouse > 1500;
      let alvo: AlvoId;
      if (focoAlvo && agora < focoAte) {
        alvo = focoAlvo;
      } else if (mouseParado) {
        alvo = alvoDoCursor() ?? alvoDaLeitura();
      } else {
        alvo = alvoDaLeitura();
      }
      if (alvo !== alvoAtual) {
        alvoAtual = alvo;
        alvoDesde = agora;
        if (balaoRef.current?.tipo === "secao") fecharBalao();
      }

      // Rolou de verdade: balão e menu saem da frente e a próxima
      // seção pode falar quando ele pousar nela.
      if (
        balaoRef.current &&
        Math.abs(window.scrollY - balaoScrollRef.current) > 140
      ) {
        fecharBalao();
      }
      const rolagemParada = agora - ultimoScrollTempo > 520;

      let destinoX = x;
      let destinoY = y;
      let seguindoMouse = false;
      if (reduzidoRef.current) {
        // Parado no canto, sem andar nem balançar. Menu e balão
        // continuam funcionando para quem pediu menos movimento.
        destinoX = vw - largura - 12;
        destinoY = vh - altura - 16;
        x = destinoX;
        y = destinoY;
        andando = false;
        espelhar(true);
      } else if (menuRef.current) {
        destinoX = x;
        destinoY = y;
        andando = false;
      } else if (ponteiroFino && cursorX >= 0 && !mouseParado) {
        // Segue o mouse andando atrás do cursor, deslocado para o
        // clique ficar livre. Perto da borda, troca de lado.
        seguindoMouse = true;
        const folgaX = sobreInterativo ? 30 : 20;
        const folgaY = sobreInterativo ? 34 : 24;
        destinoX =
          cursorX + folgaX + largura <= vw - 8
            ? cursorX + folgaX
            : cursorX - largura - folgaX;
        destinoY =
          cursorY + folgaY + altura <= vh - 8
            ? cursorY + folgaY
            : cursorY - altura - 16;
        destinoX = limitar(destinoX, 8, vw - largura - 8);
        destinoY = limitar(destinoY, 8, vh - altura - 8);
      } else {
        const pouso = pontoDePouso(alvo, largura, altura, agora, rolagemParada);
        destinoX = pouso.x;
        destinoY = pouso.y;
      }

      const dx = destinoX - x;
      const dy = destinoY - y;
      const distancia = Math.hypot(dx, dy);
      if (!reduzidoRef.current) {
        andando = distancia > 14;
        if (andando) {
          ultimoMovimento = agora;
          if (Math.abs(dx) > 18) espelhar(dx < 0);
          const velocidade = limitar(distancia * 3.2, 240, 920);
          const avanco = Math.min(distancia, (velocidade * dt) / 1000);
          x += (dx / distancia) * avanco;
          y += (dy / distancia) * avanco;
        } else {
          x = destinoX;
          y = destinoY;
          // Pousado na borda direita, olha para o conteúdo.
          if (!seguindoMouse && x > vw / 2) espelhar(true);
          if (!seguindoMouse && x < vw / 3) espelhar(false);
        }
      }
      posicaoRef.current = { x, y };

      const passagem = passoAndando % 2 === 1;
      const sobeDesce = andando ? (passagem ? -1.5 : 0) : 0;
      const inclinacao = andando
        ? limitar(dx * 0.012, -3, 3) + (passoAndando < 2 ? -0.8 : 0.8)
        : 0;
      el.style.transform = `translate3d(${x}px, ${y + sobeDesce}px, 0) rotate(${inclinacao}deg)`;
      if (!camadaAgora && !escondidoAgora) {
        el.style.opacity = "1";
      }

      // Fala ao pousar: alvo estável, rolagem parada, mouse parado
      // ou celular, uma vez por seção nesta visita.
      const pousado = !andando && distancia <= 26 && !seguindoMouse;
      if (
        pousado &&
        rolagemParada &&
        agora - alvoDesde > 650 &&
        !faladas.has(alvo) &&
        !caladoRef.current &&
        !escondidoAgora &&
        !camadaAgora &&
        !menuRef.current &&
        !balaoRef.current &&
        document.visibilityState === "visible"
      ) {
        faladas.add(alvo);
        mostrarBalao({ tipo: "secao", alvo });
      }

      if (reduzidoRef.current) {
        mostrar("parado");
      } else if (andando) {
        if (agora - ultimoPasso > 140) {
          ultimoPasso = agora;
          passoAndando = (passoAndando + 1) % CICLO_ANDANDO.length;
        }
        mostrar(CICLO_ANDANDO[passoAndando]);
      } else if (agora < gestoAte) {
        mostrar(gesto);
      } else if (agora < piscandoAte) {
        mostrar("piscando");
      } else {
        const paradoHa = agora - ultimoMovimento;
        if (menuRef.current || balaoRef.current) mostrar("parado");
        else if (paradoHa > 26000) mostrar("cha");
        else if (paradoHa > 14000) mostrar("pensando");
        else mostrar("parado");
        if (agora > proximaPiscada) {
          piscandoAte = agora + 190;
          proximaPiscada = agora + 2400 + Math.random() * 2600;
        }
      }
      quadroAnimacao = requestAnimationFrame(passo);
    };

    if (ponteiroFino) {
      window.addEventListener("pointermove", aoMoverMouse, { passive: true });
    }
    document.addEventListener("focusin", aoFocar);
    quadroAnimacao = requestAnimationFrame(passo);

    return () => {
      ativo = false;
      cancelAnimationFrame(quadroAnimacao);
      window.removeEventListener("pointermove", aoMoverMouse);
      document.removeEventListener("focusin", aoFocar);
    };
  }, [fecharBalao, mostrarBalao]);

  const textos = TEXTOS[idioma];

  const irPara = (seletor: string) => {
    setMenuAberto(false);
    fecharBalao();
    document.querySelector(seletor)?.scrollIntoView({
      behavior: reduzido ? "auto" : "smooth",
      block: "start",
    });
  };

  const testarSimulacao = () => {
    setMenuAberto(false);
    fecharBalao();
    document.querySelector("#cases")?.scrollIntoView({
      behavior: reduzido ? "auto" : "smooth",
      block: "start",
    });
    window.setTimeout(
      () => {
        const botoes = document.querySelectorAll<HTMLButtonElement>(
          '#cases article[aria-hidden="false"] button',
        );
        // Segundo botão do cartão ativo é o Testar simulação. O
        // primeiro é o Ver mais, que não deve abrir sozinho.
        botoes[1]?.click();
      },
      reduzido ? 60 : 720,
    );
  };

  const fatoRapido = () => {
    setMenuAberto(false);
    const total = FATOS[idioma].length;
    let indice = Math.floor(Math.random() * total);
    if (indice === ultimoFatoRef.current) indice = (indice + 1) % total;
    ultimoFatoRef.current = indice;
    mostrarBalao({ tipo: "fato", indice }, "comemorando");
  };

  const alternarCalar = () => {
    const novo = !calado;
    setCalado(novo);
    guardarPreferencia(CHAVE_CALAR, novo);
    setMenuAberto(false);
    if (novo) {
      fecharBalao();
    } else {
      mostrarBalao({ tipo: "voltei" }, "acenando");
    }
  };

  const esconder = () => {
    setEscondido(true);
    guardarPreferencia(CHAVE_ESCONDER, true);
    setMenuAberto(false);
    fecharBalao();
  };

  const mostrarDeVolta = () => {
    setEscondido(false);
    guardarPreferencia(CHAVE_ESCONDER, false);
    gestoRef.current("acenando", 1100);
  };

  const alternarMenu = () => {
    if (menuAberto) {
      setMenuAberto(false);
      return;
    }
    fecharBalao();
    setMenuAcima(posicaoRef.current.y > window.innerHeight * 0.42);
    setMenuAberto(true);
    gestoRef.current("comemorando", 900);
  };

  if (escondido) {
    return (
      <button
        type="button"
        onClick={mostrarDeVolta}
        aria-label={textos.mostrar}
        title={textos.mostrar}
        className="fixed bottom-4 right-3 z-[45] flex h-11 w-11 items-center justify-center rounded-full border border-linha bg-superficie opacity-80 shadow-[0_8px_24px_rgba(10,13,17,0.18)] transition hover:opacity-100"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/cogumelo/parado.webp"
          alt=""
          width={216}
          height={229}
          draggable={false}
          className="h-8 w-8 object-contain"
        />
      </button>
    );
  }

  const textoBalao = balao
    ? balao.tipo === "secao"
      ? FALAS[idioma][balao.alvo]
      : balao.tipo === "fato"
        ? FATOS[idioma][balao.indice]
        : textos.voltei
    : null;

  const itensMenu: { rotulo: string; acao: () => void }[] = [
    { rotulo: textos.projetos, acao: () => irPara("#cases") },
    { rotulo: textos.simulacao, acao: testarSimulacao },
    { rotulo: textos.falar, acao: () => irPara("#contato") },
    { rotulo: textos.fato, acao: fatoRapido },
    { rotulo: calado ? textos.ouvir : textos.calar, acao: alternarCalar },
    { rotulo: textos.esconder, acao: esconder },
  ];

  return (
    <div
      ref={ref}
      className="fixed left-0 top-0 z-[45] h-[57px] w-[54px] select-none transition-opacity duration-300 sm:h-[67px] sm:w-[63px]"
      style={{
        transform: "translate3d(calc(100vw - 79px), calc(100dvh - 85px), 0)",
      }}
    >
      {balao && textoBalao && !camadaAberta && (
        <div
          role="status"
          aria-live="polite"
          className={`trocar absolute right-0 w-[min(230px,calc(100vw-88px))] rounded-2xl border border-linha bg-superficie py-2.5 pl-3.5 pr-11 text-[13px] font-medium leading-snug text-grafite shadow-[0_14px_36px_rgba(10,13,17,0.2)] ${
            balaoAcima ? "bottom-full mb-2.5" : "top-full mt-2.5"
          }`}
        >
          <span>{textoBalao}</span>
          <span
            aria-hidden="true"
            className={`absolute right-6 h-3 w-3 rotate-45 border-linha bg-superficie ${
              balaoAcima
                ? "-bottom-[7px] border-b border-r"
                : "-top-[7px] border-l border-t"
            }`}
          />
          <button
            type="button"
            onClick={fecharBalao}
            aria-label={textos.fecharFala}
            className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full text-base font-semibold text-grafite-suave transition hover:text-grafite"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      )}

      {menuAberto && !camadaAberta && (
        <div
          role="menu"
          aria-label={textos.menuRotulo}
          className={`trocar absolute right-0 w-[min(232px,calc(100vw-88px))] overflow-hidden rounded-2xl border border-linha bg-superficie p-1.5 shadow-[0_18px_44px_rgba(10,13,17,0.22)] ${
            menuAcima ? "bottom-full mb-2.5" : "top-full mt-2.5"
          }`}
        >
          {itensMenu.map((item) => (
            <button
              key={item.rotulo}
              type="button"
              role="menuitem"
              onClick={item.acao}
              className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3.5 text-left text-sm font-semibold text-grafite transition hover:bg-apoio"
            >
              <span>{item.rotulo}</span>
              <span aria-hidden="true" className="text-acento">
                →
              </span>
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={alternarMenu}
        aria-expanded={menuAberto}
        aria-haspopup="menu"
        aria-label={menuAberto ? textos.fecharMenu : textos.abrirMenu}
        className="block h-full w-full cursor-pointer rounded-full"
      >
        <span
          className="block h-full w-full"
          style={{ transform: espelhado ? "scaleX(-1)" : undefined }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/images/cogumelo/${quadro}.webp`}
            alt=""
            width={216}
            height={229}
            draggable={false}
            className="agentezinho-bob h-full w-full object-contain drop-shadow-[0_4px_8px_rgba(10,13,17,0.22)]"
          />
        </span>
      </button>
    </div>
  );
}
