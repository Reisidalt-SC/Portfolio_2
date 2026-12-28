// Lista central de projetos do portfólio com nomes, links, stacks e capturas reais
// Para adicionar um novo projeto, basta incluir um novo objeto em PROJECTS abaixo

export type BoardId = "web" | "api"

export type ProjectCategory = "frontend" | "backend" | "api"

export interface ProjectFeature {
  title: string
  text: string
}

export interface ProjectScreen {
  caption: string
  image?: string
  crop?: string
  mobileFrame?: boolean
  tag?: string
  lines?: string[]
}

export interface ProjectItem {
  id: string
  category: ProjectCategory
  board: BoardId
  pieceKey: string
  pieceSymbol: string
  coord: string
  title: string
  fullTitle?: string
  shortDesc: string
  summary: string
  motto: string
  stackTag: string
  role: string
  challenge: string
  architecture: string
  highlights: string[]
  techs: string[]
  coreTechs: string[]
  image?: string
  repo?: string
  demo?: string
  badge?: string
  formula?: string
  layout: "desktop" | "mobile"
  features: ProjectFeature[]
  screens: ProjectScreen[]
}

export interface ApiComingSoonSlot {
  piece: string
  notation: string
  title: string
  desc: string
  formula: string
}

// Todos os projetos exibidos no Tabuleiro, na seção Projetos e nos Modais
// Observação: Tabularium propositalmente não possui imagens (apenas arquitetura e ícone Torre Tech)
const RAW_PROJECTS: ProjectItem[] = [
  {
    id: "lynx",
    category: "frontend",
    board: "web",
    pieceKey: "frontend",
    pieceSymbol: "♘",
    coord: "Nd4",
    title: "Lynx Petshop",
    shortDesc:
      "Projeto full-stack de petshop: landing page com agendamento em 5 etapas, dashboard administrativo e API REST com MySQL.",
    summary:
      "Aplicação completa composta por landing page responsiva com modais de serviços, FAQ, pesquisa rápida de pet e agendamento em 5 etapas com bloqueio em tempo real de horários ocupados, integrada a um dashboard administrativo (tutores, pets, agendamentos e histórico) e API REST em Node.js + Express + Sequelize + MySQL.",
    motto: "Agendar. Validar. Sincronizar.",
    stackTag: "react · vite · tailwind · shadcn/ui · mysql",
    role: "Full-stack · Landing Page + Dashboard + API",
    challenge:
      "Integrar uma vitrine de agendamento simples para tutores com um painel administrativo que evita conflitos de horário e arquiva atendimentos automaticamente.",
    architecture:
      "Três módulos integrados (lynx_project, lynx_Dashboard e lynx_backend) com React, Vite, Sass, Tailwind CSS, shadcn/ui e API REST em Node.js + Sequelize + MySQL (com demo interativa em localStorage no GitHub Pages).",
    highlights: [
      "Landing page com modais de serviços, FAQ, busca rápida de pet recorrente e agendamento em 5 etapas.",
      "Bloqueio em tempo real de horários ocupados e arquivamento automático de agendamentos finalizados.",
      "Dashboard administrativo com login e gestão de tutores, pets, agendamentos ativos e histórico.",
    ],
    techs: ["React", "Vite", "JavaScript", "Sass", "Tailwind CSS", "shadcn/ui", "Node.js", "Express", "Sequelize", "MySQL"],
    coreTechs: ["React", "Tailwind CSS", "Node.js", "MySQL"],
    image: "/images/lynx/hero.jpg",
    repo: "https://github.com/Reisidalt-SC/Lynx_Project_Demo",
    demo: "https://reisidalt-sc.github.io/Lynx_Project_Demo/",
    layout: "desktop",
    features: [
      {
        title: "Agendamento em 5 Etapas",
        text: "Fluxo guiado para serviço, pet, tutor, horário disponível e confirmação com validação e bloqueio em tempo real.",
      },
      {
        title: "Pesquisa Rápida de Pet",
        text: "Clientes já cadastrados localizam seus dados rapidamente e avançam direto para a escolha do horário.",
      },
      {
        title: "Dashboard Administrativo",
        text: "Painel com login (admin@lynx.com) para gerenciamento de tutores, pets, agenda ativa e histórico completo.",
      },
      {
        title: "API REST + Demo no GitHub Pages",
        text: "Backend em Node.js, Express, Sequelize e MySQL no projeto completo, além de demo sincronizada em localStorage.",
      },
    ],
    screens: [
      { caption: "Landing Page · Hero & Proposta", image: "/images/lynx/hero.jpg" },
      { caption: "Catálogo de Serviços & Modais", image: "/images/lynx/services.jpg" },
      { caption: "Equipe & Diferenciais", image: "/images/lynx/team.jpg" },
      { caption: "Fluxo de Agendamento em 5 Etapas", image: "/images/lynx/appointment.jpg" },
      { caption: "Dashboard Administrativo · Tutores", image: "/images/lynx/dashboard.jpg" },
      { caption: "Versão Mobile Responsiva", image: "/images/lynx/mobile.jpg", mobileFrame: true },
    ],
  },
  {
    id: "diamond",
    category: "frontend",
    board: "web",
    pieceKey: "frontend",
    pieceSymbol: "♘",
    coord: "Nd4",
    title: "Diamond CO.",
    shortDesc:
      "Landing page responsiva em React e Sass para provedor de internet com comparativo de planos e serviços.",
    summary:
      "Landing page desenvolvida em React, Vite e Sass para empresa de internet de alta velocidade, com arquitetura modular em componentes, seções de produtos (Gamer e Corporativo), comparativo de planos, diferenciais e contato.",
    motto: "Planos claros. Layout modular.",
    stackTag: "react · vite · sass · html5 · css3",
    role: "Front-end · Landing Page Comercial",
    challenge:
      "Apresentar planos residenciais, gamer e corporativos com leitura imediata de preços, velocidades e diferenciais em desktop e mobile.",
    architecture:
      "Componentização modular em React + Vite com estilização estruturada em Sass/SCSS, HTML5 semântico e publicação contínua no GitHub Pages.",
    highlights: [
      "Seções independentes para hero, soluções Gamer/Corporativa, tabela de planos e contato.",
      "Estilização organizada em módulos Sass com responsividade completa.",
      "Demo online publicada no GitHub Pages.",
    ],
    techs: ["React", "Vite", "JavaScript", "Sass / SCSS", "HTML5", "CSS3"],
    coreTechs: ["React", "JavaScript", "Sass / SCSS"],
    image: "/images/diamond/hero.jpg",
    repo: "https://github.com/Reisidalt-SC/Diamond_landing_page",
    demo: "https://reisidalt-sc.github.io/Diamond_landing_page/",
    layout: "desktop",
    features: [
      {
        title: "Comparativo Claro de Planos",
        text: "Cartões de planos Básico, Avançado, Premium e Ultra Diamond com destaque visual para conversão.",
      },
      {
        title: "Produtos Segmentados",
        text: "Apresentação dedicada para Internet Gamer (baixa latência) e Internet Corporativa (link dedicado).",
      },
      {
        title: "Arquitetura Modular em Sass",
        text: "Estilos separados por componente garantindo consistência tipográfica e manutenção simples.",
      },
      {
        title: "Layout Responsivo",
        text: "Adaptação limpa de navegação, cards e colunas em telas desktop, tablet e celular.",
      },
    ],
    screens: [
      { caption: "Hero · Conectividade Premium", image: "/images/diamond/hero.jpg" },
      { caption: "Produtos & Grade de Planos", image: "/images/diamond/plans.jpg" },
      { caption: "Diferenciais & Infraestrutura", image: "/images/diamond/features.jpg" },
      { caption: "Contato & Rodapé", image: "/images/diamond/footer.jpg" },
      { caption: "Versão Mobile Responsiva", image: "/images/diamond/mobile.jpg", mobileFrame: true },
    ],
  },
  {
    id: "topaz",
    category: "frontend",
    board: "web",
    pieceKey: "frontend",
    pieceSymbol: "♘",
    coord: "Nd4",
    title: "Topaz Farm",
    shortDesc:
      "Landing page editorial em React e Sass para marca familiar de mel e produtos artesanais.",
    summary:
      "Landing page desenvolvida em React, Vite e Sass para empresa familiar de produtos artesanais, com identidade acolhedora, foco na história da produção, vitrine de produtos e canais diretos de pedido.",
    motto: "Tradição artesanal. Catálogo limpo.",
    stackTag: "react · vite · sass · html5 · css3",
    role: "Front-end · Direção Editorial",
    challenge:
      "Transmitir a identidade artesanal e acolhedora de uma marca familiar mantendo leitura confortável, contraste equilibrado e fluxo direto para pedidos.",
    architecture:
      "Componentes React organizados por seção com tokens de cores e estilos modulares em Sass, publicado no GitHub Pages.",
    highlights: [
      "Identidade visual quente e editorial voltada a produtos 100% naturais.",
      "Seções de produção, história, vitrine artesanal e chamada direta para pedidos.",
      "Layout totalmente responsivo com demo publicada no GitHub Pages.",
    ],
    techs: ["React", "Vite", "JavaScript", "Sass / SCSS", "HTML5", "CSS3"],
    coreTechs: ["React", "JavaScript", "Sass / SCSS"],
    image: "/images/topaz/hero.jpg",
    repo: "https://github.com/Reisidalt-SC/topaz_page",
    demo: "https://reisidalt-sc.github.io/topaz_page/",
    layout: "desktop",
    features: [
      {
        title: "Direção Editorial Acolhedora",
        text: "Paleta artesanal, tipografia expressiva e ritmo vertical equilibrado valorizando a história da marca.",
      },
      {
        title: "Vitrine de Produtos Artesanais",
        text: "Exibição limpa de mel e itens da fazenda com destaque para qualidade e entrega.",
      },
      {
        title: "Fluxo Direto de Pedido",
        text: "Chamadas estratégicas de 'Fazer Pedido' e 'Fale Conosco' distribuídas ao longo da navegação.",
      },
      {
        title: "Estilização Modular em Sass",
        text: "Componentes independentes e adaptados para desktop, tablet e celular.",
      },
    ],
    screens: [
      { caption: "Capa Editorial · Topaz Farm", image: "/images/topaz/hero.jpg" },
      { caption: "História & Produção Artesanal", image: "/images/topaz/story.jpg" },
      { caption: "Diferenciais & Pedido Direto", image: "/images/topaz/catalog.jpg" },
      { caption: "Contato & Rodapé", image: "/images/topaz/footer.jpg" },
      { caption: "Versão Mobile Editorial", image: "/images/topaz/mobile.jpg", mobileFrame: true },
    ],
  },
  {
    id: "street",
    category: "frontend",
    board: "web",
    pieceKey: "frontend",
    pieceSymbol: "♘",
    coord: "Nd4",
    title: "STREET",
    shortDesc:
      "Landing page dark em React e Sass inspirada em estética urbana, tipografia de impacto e animações suaves.",
    summary:
      "Landing page institucional em tema escuro desenvolvida em React, Vite e Sass, inspirada em cultura e estética urbana, com foco em tipografia marcante, micro-interações, portfólio, serviços e equipe.",
    motto: "Contraste. Tipografia. Estética urbana.",
    stackTag: "react · vite · sass · css motion",
    role: "Front-end · Interface Dark & Motion",
    challenge:
      "Criar uma identidade visual urbana forte em tema escuro usando animações leves e hierarquia tipográfica clara sem pesar no navegador.",
    architecture:
      "Aplicação React + Vite estruturada por seções (Home, Sobre, Portfólio, Serviços, Equipe e Contato) com animações e estados de hover em Sass.",
    highlights: [
      "Estética dark minimalista com destaque em vermelho e tipografia de alto impacto.",
      "Animações suaves e efeitos de hover construídos em Sass puro.",
      "Layout responsivo com demonstração online no GitHub Pages.",
    ],
    techs: ["React", "Vite", "JavaScript", "Sass / SCSS", "HTML5", "CSS3"],
    coreTechs: ["React", "JavaScript", "Sass / SCSS"],
    image: "/images/street/hero.jpg",
    repo: "https://github.com/Reisidalt-SC/Street_page",
    demo: "https://reisidalt-sc.github.io/Street_page/",
    layout: "desktop",
    features: [
      {
        title: "Identidade Visual Urbana",
        text: "Tema escuro de alto contraste pensado para destacar direção criativa, projetos e identidade cultural.",
      },
      {
        title: "Animações & Micro-interações",
        text: "Transições fluidas e efeitos de hover implementados com Sass sem bibliotecas pesadas.",
      },
      {
        title: "Seções Completas de Agência",
        text: "Estrutura pronta para apresentação institucional, serviços, portfólio, equipe e contato.",
      },
      {
        title: "Responsividade Mobile",
        text: "Menu e grades adaptados para manter a força visual em telas menores.",
      },
    ],
    screens: [
      { caption: "Hero Dark · Estética Urbana", image: "/images/street/hero.jpg" },
      { caption: "Sobre & Direção Criativa", image: "/images/street/about.jpg" },
      { caption: "Serviços & Nossa Equipe", image: "/images/street/showcase.jpg" },
      { caption: "Contato & Rodapé", image: "/images/street/footer.jpg" },
      { caption: "Versão Mobile · Dark UI", image: "/images/street/mobile.jpg", mobileFrame: true },
    ],
  },
  {
    id: "transactions",
    category: "backend",
    board: "web",
    pieceKey: "backend",
    pieceSymbol: "♖",
    coord: "Rd1",
    title: "Transactions API & Dashboard Financeiro",
    shortDesc:
      "API REST em Node.js + Express 5 + Sequelize + MySQL integrada a dashboard financeiro React 19 com shadcn/ui.",
    summary:
      "Aplicação full-stack de controle financeiro: API REST em Node.js (ESM), Express 5, Sequelize 6 e MySQL com auto-criação do banco, seed idempotente e proteção de tags padrão (HTTP 403), conectada a um dashboard responsivo em React 19 + Vite 6 + SCSS + Tailwind v4 + shadcn/ui.",
    motto: "CRUD. MySQL. Proteção HTTP 403.",
    stackTag: "node.js · express 5 · sequelize · mysql · react 19",
    role: "Full-stack · API REST + Dashboard Financeiro",
    challenge:
      "Garantir integridade nos lançamentos de receitas e despesas, evitar a exclusão acidental de tags essenciais do sistema e permitir testar tudo direto no navegador.",
    architecture:
      "Backend Express 5 + Sequelize 6 + MySQL (rotas /transactions e /tags com seed idempotente) integrado via Axios/Proxy Vite a um frontend React 19 + shadcn/ui com adaptador de demonstração em localStorage no GitHub Pages.",
    highlights: [
      "CRUD completo de receitas/despesas (/transactions) e categorias (/tags) com proteção HTTP 403 em tags padrão.",
      "Auto-criação do banco MySQL e carga inicial idempotente sem duplicar registros.",
      "Dashboard React 19 + shadcn/ui com saldo em tempo real, busca, filtros por tipo/tag e demo no GitHub Pages.",
    ],
    techs: ["Node.js", "Express 5", "Sequelize 6", "MySQL", "React 19", "Vite 6", "React Router 7", "Axios", "Tailwind CSS v4", "shadcn/ui", "SCSS"],
    coreTechs: ["Node.js", "Express 5", "MySQL", "React 19"],
    image: "/images/transactions/dashboard-overview.png",
    repo: "https://github.com/Reisidalt-SC/Transactions_api",
    demo: "https://reisidalt-sc.github.io/Transactions_api/",
    layout: "desktop",
    features: [
      {
        title: "API REST Express 5 + Sequelize 6",
        text: "Endpoints completos para /transactions e /tags com relacionamento Tag → Transactions no MySQL.",
      },
      {
        title: "Proteção de Tags Padrão (HTTP 403)",
        text: "Regra de negócio no backend impedindo a remoção de categorias essenciais do sistema.",
      },
      {
        title: "Auto-Setup & Seed Idempotente",
        text: "Cria o banco automaticamente (CREATE DATABASE IF NOT EXISTS), sincroniza tabelas e popula tags sem duplicação.",
      },
      {
        title: "Dashboard React 19 + Modo Demo",
        text: "Saldo, receitas, despesas e resumo por tag em tempo real, com modo demonstração completo no GitHub Pages.",
      },
    ],
    screens: [
      { caption: "Visão Geral Financeira · Saldo & Tags", image: "/images/transactions/dashboard-overview.png" },
      { caption: "Gestão de Transações & Filtros", image: "/images/transactions/dashboard-transactions.png" },
      { caption: "Gestão de Tags · Proteção HTTP 403", image: "/images/transactions/dashboard-tags.png" },
      { caption: "Versão Mobile Responsiva", image: "/images/transactions/dashboard-mobile.png", mobileFrame: true },
    ],
  },
  {
    id: "stock",
    category: "backend",
    board: "web",
    pieceKey: "backend",
    pieceSymbol: "♖",
    coord: "Rd1",
    title: "Stock API & Dashboard de Estoque",
    shortDesc:
      "API REST em Node.js + Express 5 + MySQL cobrindo 5 entidades de inventário integrada a dashboard React 19.",
    summary:
      "Sistema full-stack de gestão de estoque em Node.js (ESM), Express 5, Sequelize 6 e MySQL com cobertura completa de produtos, categorias, fornecedores, movimentações (ENTRY/EXIT/ADJUSTMENT) e usuários, integrado a um dashboard responsivo em React 19 + shadcn/ui + SCSS.",
    motto: "Produtos. Movimentações. Alertas.",
    stackTag: "node.js · express 5 · sequelize · mysql · react 19",
    role: "Full-stack · API de Inventário + Dashboard",
    challenge:
      "Centralizar cadastro de SKUs, categorias, fornecedores e operadores rastreando entradas, saídas e ajustes com alertas claros de estoque baixo.",
    architecture:
      "API REST em Node.js + Express 5 + Sequelize 6 + MySQL com 5 conjuntos de rotas (/products, /categories, /suppliers, /stock-movements, /users) e dashboard React 19 + shadcn/ui com demo interativa no GitHub Pages.",
    highlights: [
      "Cobertura de 100% das 5 entidades da API (Produtos, Categorias, Fornecedores, Movimentações e Usuários).",
      "Histórico auditável de movimentações ENTRY, EXIT e ADJUSTMENT vinculado a produto e operador.",
      "Dashboard React 19 + shadcn/ui com alertas de estoque baixo, busca/filtros e demo online.",
    ],
    techs: ["Node.js", "Express 5", "Sequelize 6", "MySQL", "React 19", "Vite 6", "React Router 7", "Axios", "Tailwind CSS v4", "shadcn/ui", "SCSS"],
    coreTechs: ["Node.js", "Express 5", "MySQL", "React 19"],
    image: "/images/stock/dashboard-overview.png",
    repo: "https://github.com/Reisidalt-SC/Stock_api",
    demo: "https://reisidalt-sc.github.io/Stock_api/",
    layout: "desktop",
    features: [
      {
        title: "5 Entidades Relacionais no MySQL",
        text: "CRUD completo de produtos (SKU/preço/saldo), categorias, fornecedores (CNPJ), movimentações e usuários.",
      },
      {
        title: "Movimentações Auditáveis",
        text: "Registro estruturado de entradas (ENTRY), saídas (EXIT) e ajustes (ADJUSTMENT) com motivo e responsável.",
      },
      {
        title: "Indicadores & Estoque Crítico",
        text: "Painel principal exibindo valor total em estoque, produtos abaixo do mínimo e últimas movimentações.",
      },
      {
        title: "Demo Interativa no GitHub Pages",
        text: "Permite testar todas as telas e operações CRUD diretamente no navegador com persistência em localStorage.",
      },
    ],
    screens: [
      { caption: "Visão Geral · KPIs & Estoque Baixo", image: "/images/stock/dashboard-overview.png" },
      { caption: "Catálogo de Produtos & SKUs", image: "/images/stock/dashboard-products.png" },
      { caption: "Movimentações · Entrada, Saída e Ajuste", image: "/images/stock/dashboard-movements.png" },
      { caption: "Versão Mobile Responsiva", image: "/images/stock/dashboard-mobile.png", mobileFrame: true },
    ],
  },
  {
    id: "tabularium",
    category: "api",
    board: "api",
    pieceKey: "tabularium",
    pieceSymbol: "♖",
    coord: "Ra1",
    title: "Tabularium",
    fullTitle: "Tabularium — Análise, Transformação Excel & Power BI",
    shortDesc:
      "Plataforma full-stack para planilhas Excel (.xlsx/.xls) com análise automática de colunas e qualidade, transformação segura em 12 operações (IA/manual) e publicação no Power BI.",
    summary:
      "Aplicação web full-stack em Node.js + Express 5 + JavaScript (identidade Torre Tech) focada exclusivamente em planilhas Excel (.xlsx / .xls). Organiza todo o ciclo em 4 seções integradas: Arquivos (upload estrito validado com seleção de aba/cabeçalho e preservação de zeros à esquerda), Analisar (KPIs, qualidade 0–100, perfil de colunas e Q&A com proteção LGPD), Transformar (12 operações seguras sem eval, com planejador IA ou construtor manual offline) e Power BI (estúdio visual e exportação Star Schema + DAX).",
    motto: "Receba planilhas Excel, analise qualidade, transforme tabelas e publique no Power BI.",
    stackTag: "node.js · express 5 · mysql · excel · ollama · power bi",
    role: "Full-stack · Análise, Transformação Excel & Power BI",
    challenge:
      "Ingerir planilhas Excel heterogêneas com validação estrita e preservação de códigos (zeros à esquerda), diagnosticar qualidade, aplicar transformações reprodutíveis sem alterar os arquivos originais e entregar modelos prontos para Power BI com privacidade LGPD.",
    architecture:
      "Node.js + Express 5 + Vanilla JS + MySQL com fallback atômico em store.json (schemaVersion 3), auth SHA-256 + tokens HMAC-SHA256, motor determinístico de 12 operações whitelisted (AST aritmético seguro, zero eval), sanitização contra formula injection, mascaramento LGPD antes do Ollama e testes unitários + API smoke + Playwright UI.",
    highlights: [
      "4 seções integradas para Excel (.xlsx/.xls): Arquivos (imutáveis), Analisar (KPIs, qualidade 0–100 e Q&A), Transformar e Power BI.",
      "Motor Transformar com 12 operações whitelisted (filtrar, cruzar, comparar, dinâmica, coluna calculada por AST) — planejado via IA com LGPD ou montado 100% offline.",
      "Estúdio Power BI integrado com Assistente Rápido, Editor Visual e exportação em Star Schema (.xlsx), CSV UTF-8 BOM e pacote ZIP com tema JSON e medidas.dax.",
    ],
    techs: ["Node.js", "Express 5", "MySQL", "HMAC-SHA256", "Excel (.xlsx/.xls)", "AST Parser", "API Keys (Ollama)", "LGPD Masking", "Power BI / DAX", "Playwright"],
    coreTechs: ["Node.js", "Express 5", "MySQL", "Power BI / DAX"],
    badge: "Motor por API Keys · Sem imagens (uso privado)",
    formula: "Excel (.xlsx/.xls) → Analisar + Transformar (12 ops) → Power BI (Star Schema + DAX)",
    layout: "desktop",
    features: [
      {
        title: "Arquivos · Upload Estrito Excel",
        text: "Aceita apenas .xlsx/.xls (validação por extensão, magic bytes ZIP/OLE2 e parsing), multi-arquivo com escolha interativa de aba/cabeçalho e preservação de zeros à esquerda.",
      },
      {
        title: "Analisar · Qualidade, Colunas & Q&A",
        text: "Score de qualidade (0–100), duplicados, outliers, perfil automático por coluna, Perguntar à Planilha com mascaramento LGPD, filtros multi-faceta, visões/listas salvas e exportação .xlsx.",
      },
      {
        title: "Transformar · 12 Operações sem eval",
        text: "Cria tabelas derivadas sem alterar os originais com 12 operações whitelisted (filtrar, ordenar, agrupar, cruzar, comparar, tabela dinâmica e AST aritmético), via IA ou 100% offline.",
      },
      {
        title: "Power BI · Estúdio Visual & Pacote",
        text: "Assistente Rápido + Editor Visual com slicers e cross-filtering, além de exportação direta em Star Schema (.xlsx), CSV UTF-8 BOM e pacote ZIP com tema JSON e medidas.dax.",
      },
    ],
    screens: [
      { caption: "01 · Arquivos · Upload Estrito .xlsx/.xls", tag: "ARQUIVOS", lines: ["Validação por magic bytes ZIP/OLE2", "Abas, cabeçalho interativo e zeros à esquerda"] },
      { caption: "02 · Analisar · KPIs, Colunas & Qualidade", tag: "ANALISAR", lines: ["Score de qualidade 0–100 + perfil de colunas", "Q&A com LGPD, filtros salvos e listas curadas"] },
      { caption: "03 · Transformar · 12 Operações Whitelisted", tag: "TRANSFORMAR", lines: ["Filtrar, cruzar, comparar, dinâmica e AST seguro", "Planejador IA ou construtor manual offline"] },
      { caption: "04 · Power BI · Estúdio & Star Schema", tag: "POWER BI", lines: ["Editor visual, slicers e cross-filtering", "Fato_Principal + Dim_* + tema JSON + medidas.dax"] },
      { caption: "05 · Segurança, LGPD & Persistência", tag: "SEGURANÇA", lines: ["HMAC-SHA256 + proteção contra formula injection", "MySQL com fallback atômico em store.json"] },
      { caption: "06 · Testes Automatizados & UX", tag: "QUALIDADE", lines: ["Ctrl+K busca global, atalhos Alt+1..4 e Audit Log", "Unitários, API smoke e Playwright UI (4 viewports)"] },
    ],
  },
  {
    id: "ludus",
    category: "api",
    board: "api",
    pieceKey: "ludus",
    pieceSymbol: "♙",
    coord: "d3",
    title: "Ludus",
    fullTitle: "Ludus — Plataforma de Treinamento Prático",
    shortDesc:
      "Plataforma full-stack (anteriormente CodeDrill) para treino prático de SQL, JS/TS, Python, Excel e Análise de Dados com execução 100% no navegador e Tutor IA.",
    summary:
      "Plataforma completa de treinamento prático (identidade Peão Tech) para formar desenvolvedores e analistas do zero ao avançado em SQL, JavaScript/TypeScript, Python, Excel e Análise de Dados. Combina mini-aulas diretas, macetes, editor Monaco, execução segura 100% no navegador (sql.js, Pyodide, Web Workers e HyperFormula), revisão espaçada, modo analista, modo cronometrado, modo infinito e Tutor IA via Ollama no backend.",
    motto: "Do zero ao avançado sem enrolação.",
    stackTag: "react 18 · typescript · monaco · sql.js · pyodide · mysql",
    role: "Full-stack · Plataforma de Treino (Dados & Código)",
    challenge:
      "Executar código SQL, JavaScript/TypeScript, Python e fórmulas Excel com testes automáticos de forma 100% segura no navegador, sem rodar código do aluno no servidor.",
    architecture:
      "Frontend React 18 + TypeScript + Vite 6 + Zustand + Monaco Editor + sql.js (SQLite WASM) + Pyodide + HyperFormula + Web Workers integrado a backend Node.js + Express + MySQL (JWT, Zod, cache permanente e Tutor IA via Ollama API Keys).",
    highlights: [
      "Execução 100% client-side: sql.js (SQLite WASM), Pyodide (Python + pandas/numpy), Web Workers (JS/TS) e HyperFormula (Excel).",
      "Tutor IA via Ollama no backend com validação Zod, explicação de erros sem dar resposta pronta e cache no MySQL.",
      "Trilhas Básico → Avançado, Nivelamento, Revisão Espaçada (1/3/7/21d), Modo Analista, Cronometrado, Conquistas e Modo Infinito.",
    ],
    techs: ["React 18", "TypeScript", "Vite 6", "Zustand", "Monaco Editor", "sql.js (WASM)", "Pyodide", "HyperFormula", "Node.js", "MySQL", "JWT", "Zod", "Ollama API"],
    coreTechs: ["React 18", "TypeScript", "Node.js", "MySQL"],
    image: "/images/ludus/dashboard.jpg",
    badge: "Motor por API Keys · Execução 100% no Navegador",
    formula: "f(trilha, desafio, testes_wasm) + Ollama → XP",
    layout: "desktop",
    features: [
      {
        title: "5 Áreas com Runtime Isolado no Browser",
        text: "SQL em SQLite WASM (sql.js), JS/TS em Web Workers com timeout, Python com Pyodide (pandas/numpy) e planilhas com HyperFormula.",
      },
      {
        title: "Editor Monaco + Mini-aula + Macete",
        text: "Ciclo objetivo em cada etapa: ~150 palavras de teoria útil, macete de memorização e desafio validado por testes automáticos.",
      },
      {
        title: "Tutor IA Protegido no Backend",
        text: "Geração de lições validada com Zod, explicação didática de erros, revisão de código pós-aprovação e reforço adaptativo.",
      },
      {
        title: "Gamificação & Modos Especiais",
        text: "XP, níveis, streak diário, revisão espaçada, caderno de macetes, Modo Analista, Modo Cronometrado e Modo Infinito.",
      },
    ],
    screens: [
      { caption: "Dashboard · Evolução, XP e Streak", image: "/images/ludus/dashboard.jpg" },
      { caption: "Trilha Completa SQL · Básico ao Avançado", image: "/images/ludus/track-sql.jpg" },
      { caption: "Ludus Studio · Mini-aula + Editor Monaco SQL", image: "/images/ludus/challenge.jpg" },
      { caption: "Tela de Acesso · Identidade Peão Tech", image: "/images/ludus/login.jpg" },
      { caption: "Experiência Responsiva · Mobile", image: "/images/ludus/mobile.jpg", mobileFrame: true },
    ],
  },
  {
    id: "eloquium",
    category: "api",
    board: "api",
    pieceKey: "eloquium",
    pieceSymbol: "♘",
    coord: "Nb5",
    title: "Eloquium",
    fullTitle: "Eloquium — App Mobile de Conversação em Inglês",
    shortDesc:
      "Aplicativo Android em React Native + Expo SDK 58 (v2.0.0) com treinos de fala 100% offline, vozes naturais, interpretação contextual de pronúncia e conversação com IA.",
    summary:
      "Aplicativo mobile em React Native 0.88 + Expo SDK 58 + TypeScript + Expo Router (identidade Cavalo Tech, v2.0.0) focado em destravar a fala em inglês com armazenamento 100% local no aparelho (SQLite + SecureStore). Oferece rotina diária de 20 min, 10 exercícios guiados, vozes offline femininas/masculinas, parada automática ao concluir frases, interpretação fonética contextual pela IA, sugestões naturais de resposta, temas Claro/Escuro, backup .zip e APK Android standalone.",
    motto: "Ouvir. Falar. Destravar o inglês.",
    stackTag: "react native · expo sdk 58 · typescript · sqlite · speech",
    role: "Mobile · React Native + Expo + Voz Offline + IA",
    challenge:
      "Destravar a fala real em inglês no celular com baixa latência, privacidade local, reconhecimento que entende palavras parecidas pelo contexto e funcionamento offline nos treinos diários.",
    architecture:
      "React Native 0.88 + Expo SDK 58 + Expo Router com banco local expo-sqlite (migrações v1→v5), chave Ollama criptografada em expo-secure-store, expo-speech / expo-speech-recognition / expo-audio, temas Claro/Escuro independentes, backup .zip (fflate) e 36 testes unitários.",
    highlights: [
      "Vozes locais 100% gratuitas e offline (Feminina/Masculina) com ritmo ajustável e parada automática ao finalizar a frase.",
      "Interpretação contextual do áudio (4 hipóteses fonéticas) para corrigir palavras parecidas (ex.: tree/three) e dar feedback de pronúncia.",
      "10 treinos guiados (Shadowing, 4/3/2, Relâmpago, Plano B, Banco de erros), sugestões naturais de resposta e APK Release (v2.0.0).",
    ],
    techs: ["React Native 0.88", "Expo SDK 58", "TypeScript", "Expo Router", "expo-sqlite", "expo-secure-store", "expo-speech", "Speech Recognition", "expo-audio", "fflate (.zip)", "Ollama API"],
    coreTechs: ["React Native 0.88", "Expo SDK 58", "TypeScript", "expo-sqlite"],
    image: "/images/eloquium/home-dark.jpg",
    badge: "Mobile Android v2.0.0 · Uso Pessoal",
    formula: "speech(en) → Contexto + Pronúncia → fluência(t)",
    layout: "mobile",
    features: [
      {
        title: "Identidade Eloquium v2.0.0 (Claro & Escuro)",
        text: "Marca Cavalo Tech, paletas dedicadas Light/Dark com alternância manual independente do sistema e transições leves.",
      },
      {
        title: "Vozes Locais 100% Offline & Leitura Inteligente",
        text: "Escolha entre voz feminina ou masculina, controle de velocidade, parada automática do microfone ao terminar a frase e áudio lento (0.80x) por palavra.",
      },
      {
        title: "Conversa com Interpretação Contextual & Sugestões",
        text: "Cenários reais (Reunião, Entrevista, Viagem) com detecção de trocas fonéticas, feedback de pronúncia e botão Sugerir com 3 respostas naturais.",
      },
      {
        title: "100% Privado no Aparelho + Backup .zip",
        text: "Histórico, áudios, banco de erros e evolução salvos em SQLite local, API key isolada no SecureStore e exportação/importação em .zip.",
      },
    ],
    screens: [
      { caption: "Início · Tema Escuro (Rotina & Voz)", image: "/images/eloquium/home-dark.jpg", mobileFrame: true },
      { caption: "Início · Tema Claro (Rotina & Voz)", image: "/images/eloquium/home-light.jpg", mobileFrame: true },
      { caption: "Praticar · 10 Treinos Guiados Offline", image: "/images/eloquium/practice-light.jpg", mobileFrame: true },
      { caption: "Ajustes · Aparência & Vozes Offline", image: "/images/eloquium/settings-dark.jpg", mobileFrame: true },
      { caption: "Identidade · Ícone Cavalo Tech v2.0.0", image: "/images/eloquium/icon.png", mobileFrame: true },
    ],
  },
]

// Espaços reservados no tabuleiro II · APIs para futuros projetos
export const API_COMING_SOON: Record<string, ApiComingSoonSlot> = {
  api_bishop: {
    piece: "♗",
    notation: "♗ · Bispo",
    title: "Projeto com Motor por API Keys",
    desc: "Espaço reservado para a próxima ferramenta orientada a dados e automação via API Keys.",
    formula: "♗ · f(api_key, dados) → em_breve",
  },
  api_queen: {
    piece: "♕",
    notation: "♕ · Dama",
    title: "Sistema Integrado por API Keys",
    desc: "Espaço reservado para uma futura aplicação full-stack multi-módulo guiada por motor de API Keys.",
    formula: "♕ · pipeline(api_key) → em_breve",
  },
  api_king: {
    piece: "♔",
    notation: "♔ · Rei",
    title: "Arquitetura com API Keys",
    desc: "Espaço reservado para futuros projetos pessoais focados em orquestração e segurança de chaves no back-end.",
    formula: "♔ · gateway(api_key) → em_breve",
  },
}

// Resolve caminhos em public/ com base no Vite (funciona localmente e no GitHub Pages)
const BASE_URL = import.meta.env.BASE_URL

function withBaseUrl(path?: string): string | undefined {
  if (!path || path.startsWith("http://") || path.startsWith("https://")) return path
  return `${BASE_URL}${path.replace(/^\/+/, "")}`
}

export const PROJECTS: ProjectItem[] = RAW_PROJECTS.map((project) => ({
  ...project,
  image: withBaseUrl(project.image),
  screens: project.screens.map((screen) => ({
    ...screen,
    image: withBaseUrl(screen.image),
  })),
}))

// Funções auxiliares simples usadas nos cards e no tabuleiro
export function getWebProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.board === "web")
}

export function getApiProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.board === "api")
}

export function padIndex(index: number): string {
  return String(index + 1).padStart(2, "0")
}

export function formatTechSentence(techs: string[]): string {
  const list = techs.slice(0, 5)
  if (list.length <= 1) return list[0] ?? ""
  return `${list.slice(0, -1).join(", ")} e ${list[list.length - 1]}`
}

// Verifica se uma tecnologia faz parte do núcleo principal do projeto
export function isCoreTech(project: ProjectItem, tech: string): boolean {
  return project.coreTechs.includes(tech)
}

// Ordena as tecnologias colocando as principais primeiro para ganhar destaque visual imediato
export function getOrderedTechs(project: ProjectItem): string[] {
  const core = project.techs.filter((tech) => project.coreTechs.includes(tech))
  const secondary = project.techs.filter((tech) => !project.coreTechs.includes(tech))
  return [...core, ...secondary]
}
