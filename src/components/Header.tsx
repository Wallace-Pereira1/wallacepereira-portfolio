import Image from "next/image";
import { site } from "@/data/site";
import { BotaoTema } from "./BotaoTema";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-linha bg-fundo/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6 md:flex-nowrap">
        <a href="#topo" className="order-1 leading-tight md:order-1">
          <span className="block text-base font-bold tracking-tight">
            {site.nome}
          </span>
          <span className="block text-xs text-grafite-suave">{site.cargo}</span>
        </a>
        <nav aria-label="Principal" className="order-3 hidden gap-5 text-sm font-medium md:order-2 md:flex">
          <a className="hover:text-acento" href="#cases">Cases</a>
          <a className="hover:text-acento" href="#simulacao">Simulação</a>
          <a className="hover:text-acento" href="#trajetoria">Trajetória</a>
          <a className="hover:text-acento" href="#stack">Stack</a>
        </nav>
        <div className="order-2 ml-auto md:order-3 md:ml-0">
          <BotaoTema />
        </div>
        <div className="order-4 grid w-full grid-cols-2 items-center gap-2 md:order-4 md:flex md:w-auto">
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

export function Hero() {
  return (
    <section id="topo" className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-14">
      <div className="grid items-center gap-6 md:grid-cols-[1.25fr_0.75fr] md:gap-8">
        <div className="surgir">
          <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-acento sm:text-xs">
            {site.disponibilidade}
          </p>
          <h1 className="mt-2 text-[clamp(1.7rem,8vw,2rem)] font-extrabold leading-[1.05] tracking-tight sm:mt-3 sm:text-5xl lg:text-6xl">
            <span className="block whitespace-nowrap">Automatizo o que</span>
            <span className="block whitespace-nowrap">
              toma seu <span className="text-acento">tempo</span>.
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-grafite-suave sm:mt-4 sm:text-lg">
            {site.subtituloHero}
          </p>
          <p className="mt-2 max-w-xl text-base leading-relaxed sm:mt-3">
            {site.fraseSobre}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:gap-3">
            <a
              href="#cases"
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-primario px-3 text-sm font-semibold text-sobre-primario transition hover:bg-primario-hover sm:px-5"
            >
              Ver os cases
            </a>
            <a
              href="#simulacao"
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-full border border-grafite px-3 text-sm font-semibold transition hover:bg-grafite hover:text-fundo sm:px-5"
            >
              Testar a simulação
            </a>
          </div>
        </div>
        <figure className="relative mx-auto w-full max-w-[15rem] sm:max-w-[17rem] md:max-w-[21rem] lg:max-w-[23rem]">
          {/* Painel pontilhado atrás da foto, com círculo taupe no canto */}
          <div
            aria-hidden="true"
            className="painel-pontilhado absolute -inset-2 -rotate-2 rounded-[24px]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 h-14 w-14 rounded-full bg-acento"
          />
          <Image
            src="/images/wallace.webp"
            alt={`Foto de ${site.nome} à noite, com a cidade ao fundo`}
            width={800}
            height={800}
            priority
            className="relative aspect-square w-full rounded-[20px] object-cover"
          />
          <figcaption className="relative mt-2 text-center font-mono text-xs text-grafite-suave">
            {site.nome} · Rio de Janeiro
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
