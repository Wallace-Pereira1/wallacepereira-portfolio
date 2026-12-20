"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { BotaoTema } from "./BotaoTema";
import { MenuMobile } from "./MenuMobile";

// No mobile, o cabeçalho some ao rolar para baixo e volta ao rolar para
// cima, liberando a tela para leitura. No desktop ele nunca some: a
// translação só existe abaixo do breakpoint md.
export function Header() {
  const [oculto, setOculto] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const [focoDentro, setFocoDentro] = useState(false);
  const ultimoY = useRef(0);
  const acumulado = useRef(0);
  const travado = useRef(false);

  // Com menu aberto ou foco dentro, o cabeçalho fica visível.
  travado.current = menuAberto || focoDentro;

  useEffect(() => {
    if (menuAberto || focoDentro) setOculto(false);
  }, [menuAberto, focoDentro]);

  useEffect(() => {
    ultimoY.current = window.scrollY;
    let aguardando = false;

    const aoRolar = () => {
      if (aguardando) return;
      aguardando = true;
      requestAnimationFrame(() => {
        aguardando = false;
        const y = window.scrollY;
        const delta = y - ultimoY.current;
        ultimoY.current = y;

        // Perto do topo, sempre visível.
        if (y <= 80) {
          acumulado.current = 0;
          setOculto(false);
          return;
        }
        if (travado.current) {
          acumulado.current = 0;
          return;
        }
        // Histerese: acumula o movimento numa direção e só reage
        // depois de um limiar, para não piscar com micro movimentos.
        if (Math.sign(delta) !== Math.sign(acumulado.current)) {
          acumulado.current = 0;
        }
        acumulado.current += delta;
        if (acumulado.current > 24 && y > 120) {
          setOculto(true);
          acumulado.current = 0;
        } else if (acumulado.current < -24) {
          setOculto(false);
          acumulado.current = 0;
        }
      });
    };

    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <header
      onFocus={() => setFocoDentro(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocoDentro(false);
        }
      }}
      className={`sticky top-0 z-40 border-b border-linha bg-fundo/95 backdrop-blur transition-transform duration-300 ease-out motion-reduce:transition-none ${
        oculto ? "max-md:-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2 sm:px-6 md:flex-nowrap md:py-3">
        <a href="#topo" className="order-1 leading-tight md:order-1">
          <span className="block text-base font-bold tracking-tight">
            {site.nome}
          </span>
          <span className="hidden text-xs text-grafite-suave md:block">{site.cargo}</span>
        </a>
        <nav aria-label="Principal" className="order-3 hidden gap-5 text-sm font-medium md:order-2 md:flex">
          <a className="hover:text-acento" href="#cases">Cases</a>
          <a className="hover:text-acento" href="#trajetoria">Trajetória</a>
          <a className="hover:text-acento" href="#stack">Stack</a>
        </nav>
        <div className="order-2 ml-auto md:order-3 md:ml-0">
          <BotaoTema />
        </div>
        <MenuMobile aberto={menuAberto} aoMudar={setMenuAberto} />
        <div className="order-4 hidden items-center gap-2 md:flex md:w-auto">
          <a
            href={site.curriculo}
            className="flex h-11 items-center justify-center whitespace-nowrap rounded-full border border-grafite px-3 text-sm font-semibold transition hover:bg-grafite hover:text-fundo md:px-4"
          >
            Currículo
          </a>
          <a
            href="#contato"
            className="flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-primario px-3 text-sm font-semibold text-sobre-primario transition hover:bg-primario-hover md:px-4"
          >
            Falar comigo
          </a>
        </div>
      </div>
    </header>
  );
}
