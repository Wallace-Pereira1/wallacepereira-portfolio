import { Header, Hero } from "@/components/Header";
import { Cases, Dores } from "@/components/Cases";
import { Simulacao } from "@/components/Simulacao";
import { ComoTrabalho, ProjetosExtras, Trajetoria } from "@/components/Secoes";
import { Stack } from "@/components/Stack";
import { Contato, Footer } from "@/components/Contato";

// Página gerada estaticamente (SSG): todo o conteúdo vai no HTML inicial.
export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Dores />
        <Cases />
        <Simulacao />
        <ComoTrabalho />
        <Trajetoria />
        <ProjetosExtras />
        <Stack />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
