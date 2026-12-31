// Cases e dores. Para editar um case, mude os textos aqui.
// Onde não há métrica real confirmada, o campo resultado fica com
// [INSERIR RESULTADO] e não é exibido na página até ser preenchido.

export type Case = {
  id: string;
  titulo: string;
  resumo: string;
  antes: string;
  fiz: string;
  depois: string;
  stack: string[];
  // Link do estudo de caso. Troque pela URL pública quando existir.
  estudoDeCaso: string;
  resultado: string; // [INSERIR RESULTADO] até haver métrica real
};

export const dores = [
  {
    id: "dor-lead",
    titulo: "Lead sem resposta",
    texto:
      "O cliente manda mensagem, ninguém responde a tempo e a venda esfria antes da primeira conversa.",
    caseId: "agente-imobiliario",
  },
  {
    id: "dor-atendimento",
    titulo: "Atendimento perdido",
    texto:
      "Pedidos, trocas e cadastros misturados numa caixa de e-mail só, sem dono e sem histórico.",
    caseId: "sac-manager",
  },
  {
    id: "dor-caixa",
    titulo: "Fechamento de caixa manual",
    texto:
      "Contar boleta por boleta no fim do dia, com erro de digitação e nenhuma conferência contra o sistema.",
    caseId: "fechamento-caixa",
  },
];

export const cases: Case[] = [
  {
    id: "agente-imobiliario",
    titulo: "Agente de IA imobiliária",
    resumo:
      "Agente que qualifica leads, consulta o CRM e apoia o agendamento de visitas pelo WhatsApp.",
    antes:
      "Lead chegava pelo anúncio e esperava atendimento manual. A equipe precisava identificar o imóvel, buscar no CRM e só então responder, e muita conversa morria no caminho.",
    fiz: "Construí um agente de IA que recebe o link do anúncio ou o endereço que o cliente manda, cruza com o CRM ARBO, responde com os dados do imóvel e apoia o agendamento da visita. Também há contato ativo por WhatsApp e e-mail para quem cadastrou interesse, cuidando da segurança do número. Quando surge dúvida, atrito ou fechamento complexo, um humano assume a conversa.",
    depois:
      "O lead é atendido e qualificado na hora, com o imóvel certo identificado, e a equipe entra só onde precisa de gente.",
    stack: ["n8n", "Agentes de IA", "WhatsApp", "CRM ARBO", "APIs REST"],
    estudoDeCaso: "#case-agente-imobiliario",
    resultado: "[INSERIR RESULTADO]",
  },
  {
    id: "sac-manager",
    titulo: "SAC Manager",
    resumo:
      "Sistema de gestão de atendimento que tirou o SAC de uma caixa de e-mail única.",
    antes:
      "Tudo numa única caixa de e-mail: pedidos, trocas, cancelamentos e cadastros misturados, sem status, sem responsável e sem histórico de cada caso.",
    fiz: "Desenvolvi o sistema de gestão do SAC com status, responsável e histórico em cada atendimento, visão em planilha para acompanhar a fila e quadro kanban para o dia a dia da equipe.",
    depois:
      "A equipe enxerga a fila inteira, quem está com cada caso e o que está atrasando, sem depender de garimpar e-mail.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    estudoDeCaso: "#case-sac-manager",
    resultado: "[INSERIR RESULTADO]",
  },
  {
    id: "fechamento-caixa",
    titulo: "Fechamento de caixa pelo WhatsApp",
    resumo:
      "Fechamento guiado pelo WhatsApp, com validação automática contra o ERP, usado por mais de 10 lojas.",
    antes:
      "No fim do dia, alguém contava as boletas uma a uma e digitava os valores, sem conferência contra o sistema. Erro só aparecia depois, se aparecesse.",
    fiz: "Criei um formulário guiado no WhatsApp para a funcionária fechar o caixa sem contar boletas. O n8n valida o que foi informado cruzando com o ERP e manda um resumo para o grupo da gerência. Se der divergência, o fluxo aponta na hora em vez de deixar passar.",
    depois:
      "O fechamento vira uma conversa guiada, conferida contra a fonte oficial, com resumo pronto para quem gerencia.",
    stack: ["n8n", "WhatsApp", "ERP", "Webhooks"],
    estudoDeCaso: "#case-fechamento-caixa",
    resultado: "Usado por mais de 10 lojas.",
  },
  {
    id: "extrator-documentos",
    titulo: "Extrator de documentos de fornecedores",
    resumo:
      "Protótipo que lê tabelas de preço em PDF e gera planilha estruturada, com fila de revisão humana.",
    antes:
      "Tabelas de preço de fornecedores chegam em PDF, cada uma num formato, e alguém confere e digita produto, variação e preço na mão. Página escaneada, preço riscado e correção impressa viram erro fácil.",
    fiz: "Montei um protótipo que lê o PDF página a página: texto embutido onde existe e OCR onde a página é escaneada. A saída é validada com schema (Zod) e vira planilha com produto, variação e preço. O que foge do padrão, como preço sob consulta ou valor suspeito, cai numa fila de revisão humana em vez de ser inventado.",
    depois:
      "No documento de exemplo, foram 104 linhas extraídas: 93 prontas, 9 para revisão humana e 2 indisponíveis, cada uma com página de origem e observação do que foi detectado.",
    stack: ["Node.js", "TypeScript", "OCR", "Gemini", "Zod"],
    estudoDeCaso: "#case-extrator-documentos",
    resultado:
      "104 linhas extraídas do documento de exemplo, 93 prontas e 9 sinalizadas para revisão.",
  },
];

export const projetosExtras = [
  {
    titulo: "Vira Maré",
    texto:
      "Produto próprio que decide se vale ir à praia no Rio: índice de 0 a 100 para 20 praias, com relatos de quem está na areia. Dá para abrir e testar.",
    stack: ["React", "TypeScript", "Cloudflare"],
    resultado: "No ar, com relatos com login.",
    link: "https://praiou.pages.dev",
  },
  {
    titulo: "Plataforma de investimentos",
    texto:
      "Produto web para acompanhamento de investimentos, com dados organizados para leitura rápida.",
    stack: ["React", "TypeScript", "Node.js"],
    resultado: "[INSERIR RESULTADO]",
    link: "",
  },
  {
    titulo: "Modernização ASP para Angular",
    texto:
      "Interfaces empresariais em Angular e TypeScript integradas a APIs REST, modernizando um sistema legado de forma gradual.",
    stack: ["Angular", "TypeScript", "APIs REST"],
    resultado: "[INSERIR RESULTADO]",
    link: "",
  },
  {
    titulo: "Comandas",
    texto:
      "Sistema de comandas para operação de atendimento, pensado para uso rápido no balcão.",
    stack: ["React", "Node.js", "PostgreSQL"],
    resultado: "[INSERIR RESULTADO]",
    link: "",
  },
  {
    titulo: "CAPCRJ Orçamentos Digital",
    texto:
      "Engenharia elétrica traduzida em experiência digital: catálogo técnico de serviços e pedido de orçamento online.",
    stack: ["React", "TypeScript", "Vite"],
    resultado: "[INSERIR RESULTADO]",
    link: "",
  },
];
