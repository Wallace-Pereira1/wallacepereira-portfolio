"use client";

import { useEffect, useState } from "react";

export function BotaoTema() {
  const [escuro, setEscuro] = useState<boolean | null>(null);

  useEffect(() => {
    setEscuro(document.documentElement.dataset.theme === "dark");
  }, []);

  const alternar = () => {
    const novo = escuro ? "light" : "dark";
    document.documentElement.dataset.theme = novo;
    try {
      localStorage.setItem("tema", novo);
    } catch {
      // Sem armazenamento disponível, o tema vale só para esta visita.
    }
    setEscuro(novo === "dark");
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
