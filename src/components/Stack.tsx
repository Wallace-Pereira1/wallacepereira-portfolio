import { frentes } from "@/data/stack";
import { IconeStack } from "@/components/IconeStack";

// Só pílulas com ícone e nome, sem filtro, busca ou categoria clicável.
export function Stack() {
  const itens = frentes.flatMap((frente) => frente.itens);

  return (
    <section
      id="stack"
      aria-labelledby="stack-titulo"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6"
    >
      <h2 id="stack-titulo" className="text-2xl font-bold tracking-tight sm:text-3xl">
        Stack
      </h2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {itens.map((item) => (
          <li
            key={item.nome}
            className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-[14px] border border-linha bg-superficie px-3 py-2 text-sm font-semibold leading-tight text-grafite shadow-[0_1px_2px_rgba(10,13,17,0.05)] transition hover:-translate-y-0.5 hover:border-acento"
          >
            <IconeStack nome={item.icone} tamanho={20} />
            <span>{item.nome}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
