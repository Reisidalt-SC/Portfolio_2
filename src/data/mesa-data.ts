// Configuração da Mesa de Partida: 4 grupos reais (sem "Em breve") e partida real simulada lance a lance

import { PROJECTS, type ProjectItem } from "./portfolio-data"
import {
  applyChessMove,
  createInitialGameState,
  getLegalMovesForSquare,
  type ChessGameState,
  type PieceKind,
} from "@/components/mesa/chess-engine"

export type SolutionGroupId = "frontend" | "backend" | "data" | "ai"

export interface SolutionGroup {
  id: SolutionGroupId
  pieceSym: string
  pieceKinds: PieceKind[]
  iconVariant: "runic" | "tech"
  useApiRed?: boolean
  namePt: string
  nameEn: string
  subtitlePt: string
  subtitleEn: string
  projectIds: string[]
}

// Todos os 9 projetos distribuídos em 4 classes reais de peças — zero espaços vazios
export const SOLUTION_GROUPS: SolutionGroup[] = [
  {
    id: "frontend",
    pieceSym: "♘",
    pieceKinds: ["n"],
    iconVariant: "runic",
    namePt: "Front-end & UI",
    nameEn: "Front-end & UI",
    subtitlePt: "Cavalo · 4 projetos web",
    subtitleEn: "Knight · 4 web projects",
    projectIds: ["lynx", "diamond", "topaz", "street"],
  },
  {
    id: "backend",
    pieceSym: "♖",
    pieceKinds: ["r"],
    iconVariant: "runic",
    namePt: "Back-end & APIs",
    nameEn: "Back-end & APIs",
    subtitlePt: "Torre · 2 APIs REST + MySQL",
    subtitleEn: "Rook · 2 REST APIs + MySQL",
    projectIds: ["transactions", "stock"],
  },
  {
    id: "data",
    pieceSym: "♗",
    pieceKinds: ["b"],
    iconVariant: "tech",
    useApiRed: true,
    namePt: "Dados, Excel & BI",
    nameEn: "Data, Excel & BI",
    subtitlePt: "Bispo · Tabularium",
    subtitleEn: "Bishop · Tabularium",
    projectIds: ["tabularium"],
  },
  {
    id: "ai",
    pieceSym: "♕",
    pieceKinds: ["q", "k", "p"],
    iconVariant: "tech",
    useApiRed: true,
    namePt: "Apps & IA Prática",
    nameEn: "Apps & Practical AI",
    subtitlePt: "Dama · Ludus & Eloquium",
    subtitleEn: "Queen · Ludus & Eloquium",
    projectIds: ["ludus", "eloquium"],
  },
]

export function getGroupById(groupId: SolutionGroupId): SolutionGroup {
  return SOLUTION_GROUPS.find((g) => g.id === groupId) ?? SOLUTION_GROUPS[0]
}

export function getGroupForProject(projectId: string): SolutionGroup {
  return SOLUTION_GROUPS.find((g) => g.projectIds.includes(projectId)) ?? SOLUTION_GROUPS[0]
}

export function getProjectsForGroup(groupId: SolutionGroupId): ProjectItem[] {
  const group = getGroupById(groupId)
  return group.projectIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p))
}

export function pieceKindToSolutionGroup(kind: PieceKind): SolutionGroupId {
  if (kind === "n") return "frontend"
  if (kind === "r") return "backend"
  if (kind === "b") return "data"
  return "ai"
}

export function getPieceLabel(kind: PieceKind, lang: "pt" | "en"): string {
  const pt: Record<PieceKind, string> = {
    p: "Peão",
    n: "Cavalo",
    b: "Bispo",
    r: "Torre",
    q: "Dama",
    k: "Rei",
  }
  const en: Record<PieceKind, string> = {
    p: "Pawn",
    n: "Knight",
    b: "Bishop",
    r: "Rook",
    q: "Queen",
    k: "King",
  }
  return lang === "pt" ? pt[kind] : en[kind]
}

// Partida real simulada (Abertura Italiana — Giuoco Piano), conectando cada lance a um projeto real
export interface MatchStep {
  from: [number, number] // [row, col]
  to: [number, number]
  labelPt: string
  labelEn: string
  projectId: string
  groupId: SolutionGroupId
}

export const SIMULATED_MATCH_STEPS: MatchStep[] = [
  {
    from: [6, 4], // e2 -> e4
    to: [4, 4],
    labelPt: "1. e4 · Abertura limpa — arquitetura e fluxo guiado",
    labelEn: "1. e4 · Clean opening — architecture & guided flow",
    projectId: "lynx",
    groupId: "frontend",
  },
  {
    from: [1, 4], // e7 -> e5
    to: [3, 4],
    labelPt: "1... e5 · Resposta simétrica no centro",
    labelEn: "1... e5 · Symmetric central response",
    projectId: "lynx",
    groupId: "frontend",
  },
  {
    from: [7, 6], // g1 -> f3 (Cavalo -> Front-end)
    to: [5, 5],
    labelPt: "2. Cf3 · Cavalo em ação — interfaces modulares em React",
    labelEn: "2. Nf3 · Knight in action — modular React interfaces",
    projectId: "diamond",
    groupId: "frontend",
  },
  {
    from: [0, 1], // b8 -> c6
    to: [2, 2],
    labelPt: "2... Cc6 · Desenvolvimento tático de front-end",
    labelEn: "2... Nc6 · Tactical front-end development",
    projectId: "topaz",
    groupId: "frontend",
  },
  {
    from: [7, 5], // f1 -> c4 (Bispo -> Dados & BI)
    to: [4, 2],
    labelPt: "3. Bc4 · Bispo na diagonal — Excel, qualidade e Power BI",
    labelEn: "3. Bc4 · Bishop on the diagonal — Excel, quality & Power BI",
    projectId: "tabularium",
    groupId: "data",
  },
  {
    from: [0, 5], // f8 -> c5
    to: [3, 2],
    labelPt: "3... Bc5 · Controle de dados com LGPD e Star Schema",
    labelEn: "3... Bc5 · Data control with LGPD & Star Schema",
    projectId: "tabularium",
    groupId: "data",
  },
  {
    from: [6, 2], // c2 -> c3
    to: [5, 2],
    labelPt: "4. c3 · Preparando ruptura visual e movimento",
    labelEn: "4. c3 · Preparing visual motion & structure",
    projectId: "street",
    groupId: "frontend",
  },
  {
    from: [0, 6], // g8 -> f6
    to: [2, 5],
    labelPt: "4... Cf6 · Pressão central — APIs REST confiáveis",
    labelEn: "4... Nf6 · Central pressure — reliable REST APIs",
    projectId: "transactions",
    groupId: "backend",
  },
  {
    from: [6, 3], // d2 -> d4
    to: [4, 3],
    labelPt: "5. d4 · Ruptura central — Express 5, Sequelize e MySQL",
    labelEn: "5. d4 · Central break — Express 5, Sequelize & MySQL",
    projectId: "transactions",
    groupId: "backend",
  },
  {
    from: [3, 4], // e5 -> d4
    to: [4, 3],
    labelPt: "5... exd4 · Troca tática — inventário e estoque crítico",
    labelEn: "5... exd4 · Tactical trade — inventory & critical stock",
    projectId: "stock",
    groupId: "backend",
  },
  {
    from: [5, 2], // c3 -> d4
    to: [4, 3],
    labelPt: "6. cxd4 · Consolidação — 5 entidades auditáveis no MySQL",
    labelEn: "6. cxd4 · Consolidation — 5 auditable MySQL entities",
    projectId: "stock",
    groupId: "backend",
  },
  {
    from: [3, 2], // c5 -> b4+
    to: [4, 1],
    labelPt: "6... Bb4+ · Xeque tático — execução segura no navegador",
    labelEn: "6... Bb4+ · Tactical check — safe browser execution",
    projectId: "ludus",
    groupId: "ai",
  },
  {
    from: [7, 2], // c1 -> d2
    to: [6, 3],
    labelPt: "7. Bd2 · Defesa precisa — 12 operações sem eval",
    labelEn: "7. Bd2 · Precise defense — 12 whitelisted operations",
    projectId: "tabularium",
    groupId: "data",
  },
  {
    from: [4, 1], // b4 -> d2+
    to: [6, 3],
    labelPt: "7... Bxd2+ · Troca decisiva — fala offline e IA mobile",
    labelEn: "7... Bxd2+ · Decisive trade — offline speech & mobile AI",
    projectId: "eloquium",
    groupId: "ai",
  },
  {
    from: [7, 1], // b1 -> d2
    to: [6, 3],
    labelPt: "8. Cbd2 · Retomada limpa — full-stack ponta a ponta",
    labelEn: "8. Nbd2 · Clean recapture — end-to-end full-stack",
    projectId: "lynx",
    groupId: "frontend",
  },
  {
    from: [7, 4], // e1 -> g1 (Roque curto! Torre entra na coluna)
    to: [7, 6],
    labelPt: "9. O-O · Roque — Torre entra em jogo (Back-end & APIs)",
    labelEn: "9. O-O · Castling — Rook enters play (Back-end & APIs)",
    projectId: "stock",
    groupId: "backend",
  },
  {
    from: [0, 4], // e8 -> g8 (Roque preto)
    to: [0, 6],
    labelPt: "9... O-O · Posição sólida — treino prático com Tutor IA",
    labelEn: "9... O-O · Solid position — practical training with AI Tutor",
    projectId: "ludus",
    groupId: "ai",
  },
  {
    from: [7, 3], // d1 -> b3 (Dama entra em jogo -> Apps & IA)
    to: [5, 1],
    labelPt: "10. Db3 · Dama ativa — Eloquium (React Native + Voz Offline)",
    labelEn: "10. Qb3 · Active Queen — Eloquium (React Native + Offline Voice)",
    projectId: "eloquium",
    groupId: "ai",
  },
]

// Pré-calcula todos os estados da partida simulada usando a engine real (100% lances legais)
export function buildSimulatedStates(): ChessGameState[] {
  const states: ChessGameState[] = [createInitialGameState()]
  let current = states[0]

  for (const step of SIMULATED_MATCH_STEPS) {
    const legal = getLegalMovesForSquare(current.board, step.from[0], step.from[1])
    const found = legal.find((m) => m.to.r === step.to[0] && m.to.c === step.to[1])
    if (!found) break
    current = applyChessMove(current, found)
    states.push(current)
  }

  return states
}
