import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Cases, Dores } from "@/components/Cases";
import {
  ComoTrabalho,
  ForaDoCodigo,
  ProjetosExtras,
  Trajetoria,
} from "@/components/Secoes";
import { Stack } from "@/components/Stack";
import { Contato, Footer } from "@/components/Contato";
import { Agentezinho } from "@/components/Agentezinho";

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
        <ComoTrabalho />
        <Trajetoria />
        <ProjetosExtras />
        <Stack />
        <ForaDoCodigo />
        <Contato />
      </main>
      <Footer />
      <Agentezinho />
    </>
  );
}
