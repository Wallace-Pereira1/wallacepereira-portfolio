"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";

const links = [
  { rotulo: "Cases", href: "#cases" },
  { rotulo: "Trajetória", href: "#trajetoria" },
  { rotulo: "Stack", href: "#stack" },
];

// O estado aberto mora no Header, para o cabeçalho não sumir com o menu aberto.
export function MenuMobile({
  aberto,
  aoMudar,
}: {
  aberto: boolean;
  aoMudar: (aberto: boolean) => void;
}) {
  const setAberto = aoMudar;
  const botaoRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <div className="order-3 md:hidden">
      <button
        ref={botaoRef}
        type="button"
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        onClick={() => setAberto(!aberto)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-linha bg-superficie text-grafite transition hover:border-acento hover:text-acento"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {aberto ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
      </button>

      {aberto && (
        <>
          <button
            type="button"
            aria-label="Fechar menu"
            tabIndex={-1}
            onClick={() => setAberto(false)}
            className="fixed inset-0 z-30 cursor-default bg-transparent"
          />
          <nav
            id="menu-mobile"
            aria-label="Principal"
            className="absolute inset-x-0 top-full z-40 border-b border-linha bg-fundo px-4 pb-4 pt-2 shadow-lg"
          >
            <ul className="divide-y divide-linha">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setAberto(false)}
                    className="flex min-h-11 items-center py-2 text-base font-medium transition hover:text-acento"
                  >
                    {link.rotulo}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 items-center gap-2">
              <a
                href={site.curriculo}
                onClick={() => setAberto(false)}
                className="flex h-11 items-center justify-center whitespace-nowrap rounded-full border border-grafite px-3 text-sm font-semibold transition hover:bg-grafite hover:text-fundo"
              >
                Currículo
              </a>
              <a
                href="#contato"
                onClick={() => setAberto(false)}
                className="flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-primario px-3 text-sm font-semibold text-sobre-primario transition hover:bg-primario-hover"
              >
                Falar comigo
              </a>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
