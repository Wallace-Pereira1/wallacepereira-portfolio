"use client";

import { useEffect, useRef, useState } from "react";

// Mascote do Wallace: cogumelo vermelho de fone, gerado e recortado
// por ele em 31/12/2026. Os quadros vieram da folha dele, só
// separados aqui, sem fundo, sem borda branca e com os brilhinhos
// das poses preservados. O andando é a folha de 4 quadros inteiros
// que ele gerou e aprovou em 31/12/2026, ciclo de caminhada sem
// montar perna ou braço e sem emenda. O espelho só entra para mudar
// a direção (esquerda ou direita), nunca como troca de passo.
// Acompanha a visita animado, nunca estático: pisca, balança
// de leve, anda ao se mover, acena ao chegar, comemora no clique,
// pensa e toma chá quando fica parado um tempo.
// Desktop com ponteiro fino: segue o cursor com atraso suave,
// deslocado para não cobrir leitura nem clique. Toque: fica no canto
// inferior direito, anda com a rolagem e se mexe de leve, sem
// perseguir o dedo. pointer-events none sempre, decorativo, e
// parado com reduzir movimento. Some da frente quando Ver mais ou a
// simulação estão abertos e esmaece sobre botão ou link.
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

export function Agentezinho() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [quadro, setQuadro] = useState<Quadro>("acenando");
  const [espelhado, setEspelhado] = useState(false);

  useEffect(() => {
    // Pré-carrega os quadros para a troca não piscar.
    QUADROS.forEach((nome) => {
      const imagem = new Image();
      imagem.src = `/images/cogumelo/${nome}.webp`;
    });

    const el = ref.current;
    if (!el) return;

    let camadaAberta = false;
    let sobreInterativo = false;
    const aplicarOpacidade = () => {
      el.style.opacity = camadaAberta || sobreInterativo ? "0" : "1";
      el.style.visibility = camadaAberta ? "hidden" : "visible";
    };
    const aoAbrirCamada = (e: Event) => {
      camadaAberta = Boolean((e as CustomEvent<boolean>).detail);
      aplicarOpacidade();
    };
    window.addEventListener("portfolio-camada-aberta", aoAbrirCamada);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setQuadro("parado");
      return () =>
        window.removeEventListener("portfolio-camada-aberta", aoAbrirCamada);
    }

    const ponteiroFino = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    // Toque: no canto inferior direito, virado para dentro da tela.
    if (!ponteiroFino) setEspelhado(true);

    const largura = 63;
    const altura = 67;
    let x = window.innerWidth - largura - 16;
    let y = window.innerHeight - altura - 18;
    let alvoX = x;
    let alvoY = y;
    let ultimoScroll = window.scrollY;
    let balanco = 0;
    let quadroAnimacao = 0;
    let ativo = true;
    let andando = false;
    let passoAndando = 0;
    let ultimoPasso = 0;
    let ultimoMovimento = performance.now();
    let gestoAte = performance.now() + 1400; // acena ao chegar
    let gesto: Quadro = "acenando";
    let piscandoAte = 0;
    let proximaPiscada = performance.now() + 2600;
    let quadroAtual: Quadro = "acenando";
    let espelhadoAtual = false;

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

    const aoMover = (e: PointerEvent) => {
      alvoX = Math.min(e.clientX + 22, window.innerWidth - largura - 8);
      alvoY = Math.min(e.clientY + 26, window.innerHeight - altura - 8);
      const alvo = e.target as Element | null;
      sobreInterativo = Boolean(
        alvo?.closest?.("button, a, [role='tab'], input, select, textarea"),
      );
      aplicarOpacidade();
    };
    const aoClicar = () => fazerGesto("comemorando", 1100);

    const aoRolar = () => {
      const delta = window.scrollY - ultimoScroll;
      ultimoScroll = window.scrollY;
      if (!ponteiroFino && Math.abs(delta) > 2) {
        balanco = Math.max(-10, Math.min(10, balanco + delta * 0.08));
        andando = true;
        ultimoMovimento = performance.now();
        // No canto ele fica virado para dentro da tela, sempre igual:
        // a rolagem troca o passo, nunca espelha o personagem.
        espelhar(true);
      }
    };

    const passo = (agora: number) => {
      if (!ativo) return;
      let inclinacao = 0;
      if (ponteiroFino) {
        const dx = alvoX - x;
        const dy = alvoY - y;
        const distancia = Math.hypot(dx, dy);
        const estavaAndando = andando;
        andando = distancia > 26;
        if (andando) {
          ultimoMovimento = agora;
          // Espelho só para direção, com folga para não virar e
          // desvirar perto do cursor.
          if (Math.abs(dx) > 24) espelhar(dx < 0);
        } else if (estavaAndando && distancia > 4) {
          fazerGesto("acenando", 900);
        }
        x += dx * 0.085;
        y += dy * 0.085;
        inclinacao = Math.max(-3, Math.min(3, dx * 0.015));
      } else {
        balanco *= 0.92;
        if (Math.abs(balanco) < 0.6) andando = false;
        x = window.innerWidth - largura - 12;
        y = window.innerHeight - altura - 16 + balanco;
        inclinacao = Math.max(-3, Math.min(3, balanco * 0.3));
      }

      if (andando) {
        if (agora - ultimoPasso > 140) {
          ultimoPasso = agora;
          passoAndando = (passoAndando + 1) % CICLO_ANDANDO.length;
        }
        mostrar(CICLO_ANDANDO[passoAndando]);
      }
      // Sobe e desce leve nos quadros de passagem (2 e 4) e balanço
      // pequeno alternado, sincronizados com o ciclo, sem girar.
      const passagem = passoAndando % 2 === 1;
      const sobeDesce = andando ? (passagem ? -1.5 : 0) : 0;
      const balancoPasso = andando ? (passoAndando < 2 ? -0.8 : 0.8) : 0;
      el.style.transform = `translate3d(${x}px, ${y + sobeDesce}px, 0) rotate(${inclinacao + balancoPasso}deg)`;

      if (andando) {
        // quadro já trocado acima
      } else if (agora < gestoAte) {
        mostrar(gesto);
      } else if (agora < piscandoAte) {
        mostrar("piscando");
      } else {
        const paradoHa = agora - ultimoMovimento;
        if (paradoHa > 26000) mostrar("cha");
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
      window.addEventListener("pointermove", aoMover, { passive: true });
      window.addEventListener("pointerdown", aoClicar, { passive: true });
    }
    window.addEventListener("scroll", aoRolar, { passive: true });
    quadroAnimacao = requestAnimationFrame(passo);

    return () => {
      ativo = false;
      cancelAnimationFrame(quadroAnimacao);
      window.removeEventListener("portfolio-camada-aberta", aoAbrirCamada);
      window.removeEventListener("pointermove", aoMover);
      window.removeEventListener("pointerdown", aoClicar);
      window.removeEventListener("scroll", aoRolar);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 h-[67px] w-[63px] select-none transition-opacity duration-300"
      style={{
        transform:
          "translate3d(calc(100vw - 75px), calc(100dvh - 83px), 0)",
      }}
    >
      <div
        className="h-full w-full"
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
      </div>
    </div>
  );
}
