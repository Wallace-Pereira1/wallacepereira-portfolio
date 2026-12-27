// Trajetória em ordem cronológica reversa. Edite os textos aqui.
export const trajetoria = [
  {
    empresa: "Prata e Prata",
    cargo: "Analista de Automação, Integrações e Operações Financeiras",
    periodo: "Jan/2026 até hoje",
    local: "Rio de Janeiro, RJ · Presencial",
    resumo:
      "Responsável técnico pelo e-commerce e pelas integrações que conectam ERP, CRM, WhatsApp e as lojas da marca.",
    detalhes: [
      "Sistema de gestão de SAC com status, responsável, histórico, planilha e kanban.",
      "Fechamento de caixa pelo WhatsApp com validação no n8n contra o ERP.",
      "Integrações de pedidos, estoque e cadastros entre e-commerce e lojas, com tratamento de falhas.",
    ],
  },
  {
    empresa: "Conversão.ai",
    cargo: "Desenvolvedor de IA e Full Stack",
    periodo: "Jun/2024 até hoje",
    local: "Rio de Janeiro, RJ · Híbrido",
    resumo:
      "Agentes de IA conversacionais e automações em n8n para atender e qualificar leads, do mapeamento do escopo até a produção.",
    detalhes: [
      "Agente imobiliário que qualifica leads, consulta o CRM e apoia agendamento de visitas.",
      "Integrações em produção com CRM, e-commerce e ferramentas de marketing.",
      "Camada de integração isolada, para mudança de formato de API não derrubar o agente inteiro.",
    ],
  },
  {
    empresa: "Mestra Informática e Tecnologia",
    cargo: "Estagiário de Desenvolvimento Front-end (Angular)",
    periodo: "Mai/2022 a mai/2023",
    local: "Rio de Janeiro, RJ",
    resumo:
      "Desenvolvimento e sustentação de interfaces empresariais com Angular e TypeScript, integradas a APIs REST.",
    detalhes: [
      "Modernização gradual de sistema legado, com evolução modular das telas.",
    ],
  },
];

// Formações e cursos, mostrados pelo botão Ver formações na Trajetória.
// Cursos conferidos no currículo local de Wallace, sem instituição ou
// data inventada onde a fonte não traz.
export const formacoes = [
  {
    titulo: "Ciência da Computação, superior completo",
    instituicao: "Estácio",
    periodo: "Concluído em dez/2025",
    local: "Rio de Janeiro, RJ",
    resumo: "Graduação em Ciência da Computação.",
  },
  {
    titulo: "Bolsista de Desenvolvimento de Software",
    instituicao: "FORSOFT Academy",
    periodo: "Abr/2021 a dez/2021",
    local: "Rio de Janeiro, RJ",
    resumo:
      "Formação prática em fundamentos de computação, algoritmos, estruturas de dados e desenvolvimento.",
  },
];

export const cursos = [
  "Modelagem de Dados, Alura, 2025",
  "Python para Data Science, Alura, 2025",
  "MySQL, Alura, 2025",
  "AWS Discovery Day, SAP Education, 2023",
  "HTML e CSS para Projetos Web, Alura, 49h, set/2025",
  "Inteligência Artificial, Alura, 44h, nov/2024",
  "Data Science: Explorando e Analisando Dados, Alura, 10h, set/2025",
  "Make: automatizando respostas de clientes",
  "n8n e automação de processos com IA",
  "Programação para a internet, Estácio",
];

export const comoTrabalho = [
  {
    titulo: "Entendo a operação antes do código",
    texto:
      "Sento com quem faz o trabalho manual, mapeio o fluxo real e só depois desenho a automação. Sistema bom nasce do processo que já existe.",
  },
  {
    titulo: "Automatizo com rede de segurança",
    texto:
      "Validação contra a fonte oficial, registro do que aconteceu e humano no circuito quando o agente não sabe. Automação não pode inventar dado.",
  },
  {
    titulo: "Entrego e acompanho",
    texto:
      "Sistema em produção quebra e integração muda de formato. Eu fico, corrijo e deixo a camada de integração isolada para a próxima mudança doer menos.",
  },
];
