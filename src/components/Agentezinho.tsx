"use client";

import { useEffect, useRef } from "react";

// Agentezinho que acompanha a visita, pedido do Wallace em 31/12/2026.
// Desktop com ponteiro fino: segue o cursor com atraso suave, deslocado
// para não cobrir leitura nem clique. Toque: fica no canto inferior
// direito e se mexe de leve com a rolagem, sem perseguir o dedo.
// pointer-events none sempre, decorativo, e parado com reduzir movimento.
// Some da frente quando Ver mais ou a simulação estão abertos e
// esmaece sobre botão ou link, para nunca cobrir conteúdo nem clique.
export function Agentezinho() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let camadaAberta = false;
    let sobreInterativo = false;
    const aplicarOpacidade = () => {
      el.style.opacity = camadaAberta ? "0" : sobreInterativo ? "0" : "1";
      el.style.visibility = camadaAberta ? "hidden" : "visible";
    };
    const aoAbrirCamada = (e: Event) => {
      camadaAberta = Boolean((e as CustomEvent<boolean>).detail);
      aplicarOpacidade();
    };
    window.addEventListener("portfolio-camada-aberta", aoAbrirCamada);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () =>
        window.removeEventListener("portfolio-camada-aberta", aoAbrirCamada);
    }

    const ponteiroFino = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    const tamanho = 46;
    let x = window.innerWidth - tamanho - 18;
    let y = window.innerHeight - tamanho - 22;
    let alvoX = x;
    let alvoY = y;
    let ultimoScroll = window.scrollY;
    let balanco = 0;
    let quadro = 0;
    let ativo = true;

    const aoMover = (e: PointerEvent) => {
      alvoX = Math.min(e.clientX + 20, window.innerWidth - tamanho - 8);
      alvoY = Math.min(e.clientY + 24, window.innerHeight - tamanho - 8);
      const alvo = e.target as Element | null;
      sobreInterativo = Boolean(
        alvo?.closest?.("button, a, [role='tab'], input, select, textarea"),
      );
      aplicarOpacidade();
    };

    const aoRolar = () => {
      const delta = window.scrollY - ultimoScroll;
      ultimoScroll = window.scrollY;
      if (!ponteiroFino) {
        // Balanço leve na direção da rolagem, sem sair do canto.
        balanco = Math.max(-10, Math.min(10, balanco + delta * 0.08));
      }
    };

    const passo = () => {
      if (!ativo) return;
      if (ponteiroFino) {
        x += (alvoX - x) * 0.08;
        y += (alvoY - y) * 0.08;
        const inclinacao = Math.max(-8, Math.min(8, (alvoX - x) * 0.04));
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${inclinacao}deg)`;
      } else {
        balanco *= 0.92;
        const baseX = window.innerWidth - tamanho - 14;
        const baseY = window.innerHeight - tamanho - 18;
        el.style.transform = `translate3d(${baseX}px, ${baseY + balanco}px, 0) rotate(${balanco * 0.5}deg)`;
      }
      quadro = requestAnimationFrame(passo);
    };

    if (ponteiroFino) {
      window.addEventListener("pointermove", aoMover, { passive: true });
    }
    window.addEventListener("scroll", aoRolar, { passive: true });
    quadro = requestAnimationFrame(passo);

    return () => {
      ativo = false;
      cancelAnimationFrame(quadro);
      window.removeEventListener("portfolio-camada-aberta", aoAbrirCamada);
      window.removeEventListener("pointermove", aoMover);
      window.removeEventListener("scroll", aoRolar);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 h-[46px] w-[46px] select-none transition-opacity duration-300"
      style={{
        transform:
          "translate3d(calc(100vw - 60px), calc(100dvh - 68px), 0)",
      }}
    >
      <svg
        viewBox="0 0 64 64"
        className="agentezinho-bob h-full w-full drop-shadow-[0_4px_10px_rgba(10,13,17,0.25)]"
        role="presentation"
      >
        {/* anteninha com pontinho */}
        <path
          d="M32 12c0-4 2-6 5-7"
          fill="none"
          stroke="var(--color-acento)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="38.5" cy="4.5" r="3" fill="var(--color-acento)" />
        {/* corpo blob */}
        <path
          d="M32 12c11 0 19 8.5 19 20 0 6-2.5 10.5-6 13.5V52a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6v-6.5C15.5 42.5 13 38 13 32c0-11.5 8-20 19-20Z"
          fill="var(--color-primario)"
        />
        {/* barriguinha clara */}
        <ellipse cx="32" cy="45" rx="9" ry="8" fill="var(--color-sobre-primario)" opacity="0.16" />
        {/* olhos de pontinho e sorriso */}
        <circle cx="25" cy="30" r="2.6" fill="var(--color-sobre-primario)" />
        <circle cx="39" cy="30" r="2.6" fill="var(--color-sobre-primario)" />
        <path
          d="M27.5 37c1.4 1.8 3 2.6 4.5 2.6s3.1-.8 4.5-2.6"
          fill="none"
          stroke="var(--color-sobre-primario)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* bracinho acenando de leve */}
        <path
          d="M50 36c3.5-1 6-3.5 7-7"
          fill="none"
          stroke="var(--color-primario)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
