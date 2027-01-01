"use client";

import { useEffect, useRef, useState } from "react";

type ComViewTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function BotaoTema() {
  const [escuro, setEscuro] = useState<boolean | null>(null);
  const animando = useRef(false);

  useEffect(() => {
    setEscuro(document.documentElement.dataset.theme === "dark");
  }, []);

  const aplicar = (novo: "light" | "dark") => {
    document.documentElement.dataset.theme = novo;
    try {
      localStorage.setItem("tema", novo);
    } catch {
      // Sem armazenamento disponível, o tema vale só para esta visita.
    }
    setEscuro(novo === "dark");
  };

  const alternar = (evento: React.MouseEvent<HTMLButtonElement>) => {
    if (animando.current) return;
    const novo = escuro ? "light" : "dark";
    const reduzir = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduzir) {
      aplicar(novo);
      return;
    }

    const caixa = evento.currentTarget.getBoundingClientRect();
    const x = caixa.left + caixa.width / 2;
    const y = caixa.top + caixa.height / 2;
    const raio = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const doc = document as ComViewTransition;

    // Achata o crachá 3D antes do snapshot: sem isso a face escondida
    // aparece espelhada durante o reveal no Safari.
    document.documentElement.classList.add("tema-trocando");
    void document.body.offsetHeight;

    if (doc.startViewTransition) {
      animando.current = true;
      const transicao = doc.startViewTransition(() => aplicar(novo));
      transicao.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${raio}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 650,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => undefined);
      transicao.finished
        .catch(() => undefined)
        .finally(() => {
          document.documentElement.classList.remove("tema-trocando");
          animando.current = false;
        });
      return;
    }

    // Alternativa leve sem View Transitions: círculo da cor do novo
    // fundo expandindo a partir do sol/lua, tema aplicado no fim.
    animando.current = true;
    const circulo = document.createElement("div");
    circulo.setAttribute("aria-hidden", "true");
    circulo.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:9999",
      "pointer-events:none",
      `background:${novo === "dark" ? "#12161b" : "#f4f6f8"}`,
      `clip-path:circle(0px at ${x}px ${y}px)`,
    ].join(";");
    document.body.appendChild(circulo);
    const animacao = circulo.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${raio}px at ${x}px ${y}px)`,
        ],
      },
      { duration: 550, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
    );
    animacao.finished
      .catch(() => undefined)
      .finally(() => {
        aplicar(novo);
        circulo.remove();
        document.documentElement.classList.remove("tema-trocando");
        animando.current = false;
      });
  };

  return (
    <button
      type="button"
      onClick={alternar}
      aria-pressed={escuro ?? undefined}
      aria-label={
        escuro === null
          ? "Alternar tema claro e escuro"
          : escuro
            ? "Ativar tema claro"
            : "Ativar tema escuro"
      }
      title={escuro ? "Tema claro" : "Tema escuro"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-linha bg-superficie text-grafite transition hover:border-acento hover:text-acento"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="icone-lua h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="icone-sol h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
