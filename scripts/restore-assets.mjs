// Restaura os arquivos binários do site (foto, currículo, favicon e imagem
// de compartilhamento) a partir das cópias em base64 em assets-base64/.
// Isso existe porque o primeiro upload do repositório foi feito por um
// caminho que só aceita arquivos de texto. Se o binário já existir no
// disco, ele não é sobrescrito. Roda automaticamente antes de dev e build.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");

const arquivos = [
  "public/curriculo-wallace-pereira.pdf",
  "public/favicon.ico",
  "public/images/og.webp",
  "public/images/og.png",
  "public/images/wallace.webp",
  "public/images/cogumelo/parado.webp",
  "public/images/cogumelo/piscando.webp",
  "public/images/cogumelo/acenando.webp",
  "public/images/cogumelo/pensando.webp",
  "public/images/cogumelo/comemorando.webp",
  "public/images/cogumelo/andando-1.webp",
  "public/images/cogumelo/andando-2.webp",
  "public/images/cogumelo/andando-3.webp",
  "public/images/cogumelo/andando-4.webp",
  "public/images/cogumelo/cha.webp",
  "src/app/icon.png",
];

for (const relativo of arquivos) {
  const destino = join(raiz, relativo);
  if (existsSync(destino)) continue;
  const origem = join(raiz, "assets-base64", `${relativo}.b64`);
  const base64 = readFileSync(origem, "utf8").replace(/\s/g, "");
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, Buffer.from(base64, "base64"));
  console.log(`restaurado: ${relativo}`);
}
