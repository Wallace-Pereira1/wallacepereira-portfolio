import { site } from "@/data/site";
import { FluxoAssinatura, RelogioRio } from "./Assinatura";
import { CartaoFlutuante } from "./CartaoFlutuante";

export function Hero() {
  return (
    <section id="topo" className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-14 lg:pb-8 lg:pt-8">
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="surgir">
          <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-acento sm:text-xs">
            <RelogioRio /> · remoto ou híbrido · 5 anos de experiência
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
              href="#cases"
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-full border border-grafite px-3 text-sm font-semibold transition hover:bg-grafite hover:text-fundo sm:px-5"
            >
              Testar a simulação
            </a>
          </div>
        </div>
        <CartaoFlutuante />
      </div>
      <FluxoAssinatura />
    </section>
  );
}
