import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Cargo único, escrito igual em title, description e og:description.
const descricao = `${site.nome}, ${site.cargo} no Rio de Janeiro. Automações e agentes de IA em produção: atendimento, qualificação de leads e fechamento de caixa. Remoto ou híbrido no RJ.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.nome} | ${site.cargo}`,
  description: descricao,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.nome,
    title: `${site.nome} | ${site.cargo}`,
    description: descricao,
    images: [
      {
        url: "/images/og.webp",
        width: 1200,
        height: 630,
        alt: `Foto de ${site.nome} ao lado do nome e do cargo ${site.cargo}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.nome} | ${site.cargo}`,
    description: descricao,
    images: [
      {
        url: "/images/og.webp",
        alt: `Foto de ${site.nome} ao lado do nome e do cargo ${site.cargo}`,
      },
    ],
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#161513" },
  ],
};

// Aplica o tema salvo, ou o do sistema, antes da primeira pintura.
const scriptTema = `(function(){try{var t=localStorage.getItem("tema");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.nomeCompleto,
  jobTitle: site.cargo,
  url: site.url,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rio de Janeiro",
    addressRegion: "RJ",
    addressCountry: "BR",
  },
  sameAs: [site.linkedin, site.github, site.instagram],
  knowsAbout: [
    "React",
    "Angular",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "n8n",
    "Agentes de IA",
    "Integrações",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
