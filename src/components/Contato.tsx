import { site } from "@/data/site";

const canais = [
  { rotulo: "E-mail", valor: site.email, href: `mailto:${site.email}` },
  { rotulo: "WhatsApp", valor: site.whatsapp, href: site.whatsappLink },
  { rotulo: "LinkedIn", valor: "wallacepereira-in", href: site.linkedin },
  { rotulo: "GitHub", valor: "Wallace-Pereira1", href: site.github },
  { rotulo: "Instagram", valor: site.instagramHandle, href: site.instagram },
];

export function Contato() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 pb-12 sm:px-6"
    >
      <div className="aneis-cta overflow-hidden rounded-[24px] bg-primario p-5 text-sobre-primario sm:p-8">
        <h2 id="contato-titulo" className="max-w-2xl text-2xl font-bold tracking-tight sm:text-3xl">
          Tem um processo manual comendo o tempo da sua equipe?
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-sobre-primario/90">
          Ou uma vaga full stack e automação, remota ou híbrida no Rio? Me
          chama por um dos canais abaixo. Respondo com o que dá para
          automatizar e o que não vale a pena.
        </p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {canais.map((canal) => (
            <li key={canal.rotulo}>
              <a
                href={canal.href}
                target={canal.href.startsWith("http") ? "_blank" : undefined}
                rel={canal.href.startsWith("http") ? "noreferrer" : undefined}
                className="flex h-full min-h-12 items-center justify-between gap-3 rounded-2xl bg-sobre-primario/10 px-4 py-3 transition hover:bg-sobre-primario/20"
              >
                <span className="text-sm font-semibold">{canal.rotulo}</span>
                <span className="truncate font-mono text-xs">{canal.valor}</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={site.curriculo}
              className="flex h-full min-h-12 items-center justify-between gap-3 rounded-2xl bg-sobre-primario px-4 py-3 font-semibold text-primario transition hover:bg-apoio hover:text-grafite"
            >
              <span className="text-sm">Currículo em PDF</span>
              <span aria-hidden="true">↓</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-linha">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm text-grafite-suave sm:px-6">
        <span>
          {site.nomeCompleto} · {site.cargo}
        </span>
        <span className="font-mono text-xs">Rio de Janeiro, RJ</span>
      </div>
    </footer>
  );
}
