// Motor real de xadrez (regras completas: movimentos legais, xeque, xeque-mate, roque, promoção e IA leve)

import type { BoardId } from "@/data/portfolio-data"

export type PieceColor = "w" | "b"
export type PieceKind = "p" | "n" | "b" | "r" | "q" | "k"

export interface ChessPiece {
  color: PieceColor
  kind: PieceKind
  moved?: boolean
}

export interface SquareCoord {
  r: number
  c: number
}

export interface ChessMove {
  from: SquareCoord
  to: SquareCoord
  captured?: ChessPiece | null
  castle?: "king" | "queen"
  promotion?: PieceKind
  notation: string
}

export interface ChessGameState {
  board: (ChessPiece | null)[][]
  turn: PieceColor
  lastMove: { from: SquareCoord; to: SquareCoord } | null
  lastNotation: string
  moveCount: number
  inCheck: boolean
  status: "playing" | "checkmate" | "stalemate"
  winner: PieceColor | null
}

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"]

// Mapeia tipo + cor para o símbolo Unicode usado pelo ChessPieceIcon
const PIECE_SYMBOL: Record<PieceColor, Record<PieceKind, string>> = {
  w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
  b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" },
}

// Valor material usado pela IA leve das pretas
const PIECE_VALUE: Record<PieceKind, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
}

// Notação algébrica em português para o resumo do lance
const PT_LETTER: Record<PieceKind, string> = {
  p: "",
  n: "C",
  b: "B",
  r: "T",
  q: "D",
  k: "R",
}

export function getPieceSymbol(piece: ChessPiece): string {
  return PIECE_SYMBOL[piece.color][piece.kind]
}

// Mapeia o tipo da peça clicada para a chave de categoria de projetos
export function pieceKindToProjectKey(kind: PieceKind, boardId: BoardId): string {
  if (boardId === "api") {
    switch (kind) {
      case "r":
        return "tabularium"
      case "p":
        return "ludus"
      case "n":
        return "eloquium"
      case "b":
        return "api_bishop"
      case "q":
        return "api_queen"
      case "k":
        return "api_king"
    }
  }

  switch (kind) {
    case "n":
      return "frontend"
    case "r":
      return "backend"
    case "b":
      return "data"
    default:
      return "all"
  }
}

// Retorna os tipos de peça associados a uma chave de categoria (para destaque no tabuleiro)
export function projectKeyToPieceKinds(key: string, boardId: BoardId): PieceKind[] {
  if (boardId === "api") {
    switch (key) {
      case "tabularium":
        return ["r"]
      case "ludus":
        return ["p"]
      case "eloquium":
        return ["n"]
      case "api_bishop":
        return ["b"]
      case "api_queen":
        return ["q"]
      case "api_king":
        return ["k"]
      default:
        return ["r"]
    }
  }

  switch (key) {
    case "frontend":
      return ["n"]
    case "backend":
      return ["r"]
    case "data":
      return ["b"]
    case "all":
      return ["q", "k", "p"]
    default:
      return ["n"]
  }
}

function cloneBoard(board: (ChessPiece | null)[][]): (ChessPiece | null)[][] {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)))
}

function inBounds(r: number, c: number): boolean {
  return r >= 0 && r < 8 && c >= 0 && c < 8
}

// Cria o estado inicial oficial de uma partida de xadrez (32 peças)
export function createInitialGameState(): ChessGameState {
  const backRow: PieceKind[] = ["r", "n", "b", "q", "k", "b", "n", "r"]
  const board: (ChessPiece | null)[][] = Array.from({ length: 8 }, () =>
    Array.from({ length: 8 }, () => null)
  )

  for (let c = 0; c < 8; c++) {
    board[0][c] = { color: "b", kind: backRow[c], moved: false }
    board[1][c] = { color: "b", kind: "p", moved: false }
    board[6][c] = { color: "w", kind: "p", moved: false }
    board[7][c] = { color: "w", kind: backRow[c], moved: false }
  }

  return {
    board,
    turn: "w",
    lastMove: null,
    lastNotation: "",
    moveCount: 0,
    inCheck: false,
    status: "playing",
    winner: null,
  }
}

// Verifica se uma casa está sob ataque por alguma peça da cor informada
function isSquareAttacked(
  board: (ChessPiece | null)[][],
  targetR: number,
  targetC: number,
  byColor: PieceColor
): boolean {
  // Ataque de peão
  const pawnFromR = byColor === "w" ? targetR + 1 : targetR - 1
  for (const dc of [-1, 1]) {
    const pc = targetC + dc
    if (inBounds(pawnFromR, pc)) {
      const p = board[pawnFromR][pc]
      if (p && p.color === byColor && p.kind === "p") return true
    }
  }

  // Ataque de cavalo
  const knightDeltas = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ]
  for (const [dr, dc] of knightDeltas) {
    const nr = targetR + dr
    const nc = targetC + dc
    if (inBounds(nr, nc)) {
      const p = board[nr][nc]
      if (p && p.color === byColor && p.kind === "n") return true
    }
  }

  // Ataque de rei adjacente
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue
      const nr = targetR + dr
      const nc = targetC + dc
      if (inBounds(nr, nc)) {
        const p = board[nr][nc]
        if (p && p.color === byColor && p.kind === "k") return true
      }
    }
  }

  // Ataque em linhas retas (torre ou dama)
  const orthoDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]]
  for (const [dr, dc] of orthoDirs) {
    let nr = targetR + dr
    let nc = targetC + dc
    while (inBounds(nr, nc)) {
      const p = board[nr][nc]
      if (p) {
        if (p.color === byColor && (p.kind === "r" || p.kind === "q")) return true
        break
      }
      nr += dr
      nc += dc
    }
  }

  // Ataque em diagonais (bispo ou dama)
  const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]]
  for (const [dr, dc] of diagDirs) {
    let nr = targetR + dr
    let nc = targetC + dc
    while (inBounds(nr, nc)) {
      const p = board[nr][nc]
      if (p) {
        if (p.color === byColor && (p.kind === "b" || p.kind === "q")) return true
        break
      }
      nr += dr
      nc += dc
    }
  }

  return false
}

function findKing(board: (ChessPiece | null)[][], color: PieceColor): SquareCoord | null {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c]
      if (p && p.color === color && p.kind === "k") return { r, c }
    }
  }
  return null
}

function isKingInCheck(board: (ChessPiece | null)[][], color: PieceColor): boolean {
  const king = findKing(board, color)
  if (!king) return false
  const enemy: PieceColor = color === "w" ? "b" : "w"
  return isSquareAttacked(board, king.r, king.c, enemy)
}

function buildNotation(
  piece: ChessPiece,
  from: SquareCoord,
  to: SquareCoord,
  captured: ChessPiece | null,
  castle?: "king" | "queen",
  promotion?: PieceKind
): string {
  if (castle === "king") return "O-O"
  if (castle === "queen") return "O-O-O"
  const dest = `${FILES[to.c]}${8 - to.r}`
  const prefix = piece.kind === "p" ? (captured ? FILES[from.c] : "") : PT_LETTER[piece.kind]
  const cap = captured ? "x" : ""
  const promo = promotion ? `=${PT_LETTER[promotion]}` : ""
  return `${prefix}${cap}${dest}${promo}`
}

function applyRawMove(board: (ChessPiece | null)[][], move: ChessMove): (ChessPiece | null)[][] {
  const next = cloneBoard(board)
  const piece = next[move.from.r][move.from.c]
  if (!piece) return next

  next[move.from.r][move.from.c] = null
  next[move.to.r][move.to.c] = {
    color: piece.color,
    kind: move.promotion ?? piece.kind,
    moved: true,
  }

  // Move também a torre quando o lance for roque
  if (move.castle === "king") {
    const row = move.from.r
    const rook = next[row][7]
    if (rook) {
      next[row][7] = null
      next[row][5] = { ...rook, moved: true }
    }
  } else if (move.castle === "queen") {
    const row = move.from.r
    const rook = next[row][0]
    if (rook) {
      next[row][0] = null
      next[row][3] = { ...rook, moved: true }
    }
  }

  return next
}

// Gera todos os lances legais para a peça na casa (r, c)
export function getLegalMovesForSquare(
  board: (ChessPiece | null)[][],
  r: number,
  c: number
): ChessMove[] {
  const piece = board[r][c]
  if (!piece) return []

  const pseudo: ChessMove[] = []
  const enemy: PieceColor = piece.color === "w" ? "b" : "w"

  const pushMove = (
    tr: number,
    tc: number,
    extra?: { castle?: "king" | "queen"; promotion?: PieceKind }
  ) => {
    const captured = board[tr][tc]
    pseudo.push({
      from: { r, c },
      to: { r: tr, c: tc },
      captured,
      castle: extra?.castle,
      promotion: extra?.promotion,
      notation: buildNotation(piece, { r, c }, { r: tr, c: tc }, captured, extra?.castle, extra?.promotion),
    })
  }

  if (piece.kind === "p") {
    const dir = piece.color === "w" ? -1 : 1
    const startRow = piece.color === "w" ? 6 : 1
    const promoRow = piece.color === "w" ? 0 : 7

    // Avanço simples
    const r1 = r + dir
    if (inBounds(r1, c) && !board[r1][c]) {
      pushMove(r1, c, r1 === promoRow ? { promotion: "q" } : undefined)
      // Avanço duplo na casa inicial
      const r2 = r + dir * 2
      if (r === startRow && inBounds(r2, c) && !board[r2][c]) {
        pushMove(r2, c)
      }
    }

    // Capturas diagonais
    for (const dc of [-1, 1]) {
      const tc = c + dc
      if (inBounds(r1, tc)) {
        const target = board[r1][tc]
        if (target && target.color === enemy) {
          pushMove(r1, tc, r1 === promoRow ? { promotion: "q" } : undefined)
        }
      }
    }
  } else if (piece.kind === "n") {
    const deltas = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1],
    ]
    for (const [dr, dc] of deltas) {
      const nr = r + dr
      const nc = c + dc
      if (inBounds(nr, nc) && board[nr][nc]?.color !== piece.color) {
        pushMove(nr, nc)
      }
    }
  } else if (piece.kind === "k") {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue
        const nr = r + dr
        const nc = c + dc
        if (inBounds(nr, nc) && board[nr][nc]?.color !== piece.color) {
          pushMove(nr, nc)
        }
      }
    }

    // Roque pequeno e grande
    if (!piece.moved && !isSquareAttacked(board, r, c, enemy)) {
      const kingRook = board[r][7]
      if (
        kingRook &&
        kingRook.color === piece.color &&
        kingRook.kind === "r" &&
        !kingRook.moved &&
        !board[r][5] &&
        !board[r][6] &&
        !isSquareAttacked(board, r, 5, enemy) &&
        !isSquareAttacked(board, r, 6, enemy)
      ) {
        pushMove(r, 6, { castle: "king" })
      }

      const queenRook = board[r][0]
      if (
        queenRook &&
        queenRook.color === piece.color &&
        queenRook.kind === "r" &&
        !queenRook.moved &&
        !board[r][1] &&
        !board[r][2] &&
        !board[r][3] &&
        !isSquareAttacked(board, r, 3, enemy) &&
        !isSquareAttacked(board, r, 2, enemy)
      ) {
        pushMove(r, 2, { castle: "queen" })
      }
    }
  } else {
    // Peças deslizantes (bispo, torre e dama)
    const dirs: Array<[number, number]> = []
    if (piece.kind === "b" || piece.kind === "q") {
      dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1])
    }
    if (piece.kind === "r" || piece.kind === "q") {
      dirs.push([-1, 0], [1, 0], [0, -1], [0, 1])
    }
    for (const [dr, dc] of dirs) {
      let nr = r + dr
      let nc = c + dc
      while (inBounds(nr, nc)) {
        const target = board[nr][nc]
        if (!target) {
          pushMove(nr, nc)
        } else {
          if (target.color === enemy) pushMove(nr, nc)
          break
        }
        nr += dr
        nc += dc
      }
    }
  }

  // Filtra apenas lances que não deixam o próprio rei em xeque
  return pseudo.filter((move) => {
    const nextBoard = applyRawMove(board, move)
    return !isKingInCheck(nextBoard, piece.color)
  })
}

export function getAllLegalMoves(board: (ChessPiece | null)[][], color: PieceColor): ChessMove[] {
  const all: ChessMove[] = []
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c]?.color === color) {
        all.push(...getLegalMovesForSquare(board, r, c))
      }
    }
  }
  return all
}

// Aplica um lance legal e calcula xeque, xeque-mate ou empate
export function applyChessMove(state: ChessGameState, move: ChessMove): ChessGameState {
  const nextBoard = applyRawMove(state.board, move)
  const nextTurn: PieceColor = state.turn === "w" ? "b" : "w"
  const opponentInCheck = isKingInCheck(nextBoard, nextTurn)
  const opponentMoves = getAllLegalMoves(nextBoard, nextTurn)

  let status: ChessGameState["status"] = "playing"
  let winner: PieceColor | null = null
  let suffix = ""

  if (opponentMoves.length === 0) {
    if (opponentInCheck) {
      status = "checkmate"
      winner = state.turn
      suffix = "#"
    } else {
      status = "stalemate"
    }
  } else if (opponentInCheck) {
    suffix = "+"
  }

  return {
    board: nextBoard,
    turn: nextTurn,
    lastMove: { from: move.from, to: move.to },
    lastNotation: `${move.notation}${suffix}`,
    moveCount: state.moveCount + 1,
    inCheck: opponentInCheck,
    status,
    winner,
  }
}

// Dificuldade do adversário (Médio no tabuleiro WEB, Difícil no tabuleiro APIs)
export type AiDifficulty = "medium" | "hard"

// Tabelas posicionais (perspectiva das Brancas; para as Pretas a linha é espelhada)
// Incentivam desenvolvimento, domínio do centro, roque e segurança do rei
const PAWN_TABLE = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [50, 50, 50, 50, 50, 50, 50, 50],
  [10, 10, 20, 30, 30, 20, 10, 10],
  [5, 5, 10, 28, 28, 10, 5, 5],
  [0, 0, 8, 24, 24, 6, 0, 0],
  [-4, -6, 4, 8, 8, -4, -6, -4],
  [4, 8, 8, -18, -18, 8, 8, 4],
  [0, 0, 0, 0, 0, 0, 0, 0],
]

const KNIGHT_TABLE = [
  [-50, -40, -30, -30, -30, -30, -40, -50],
  [-40, -20, 0, 0, 0, 0, -20, -40],
  [-30, 0, 12, 16, 16, 12, 0, -30],
  [-30, 5, 16, 22, 22, 16, 5, -30],
  [-30, 0, 16, 22, 22, 16, 0, -30],
  [-30, 5, 12, 16, 16, 12, 5, -30],
  [-40, -20, 0, 5, 5, 0, -20, -40],
  [-50, -40, -30, -30, -30, -30, -40, -50],
]

const BISHOP_TABLE = [
  [-20, -10, -10, -10, -10, -10, -10, -20],
  [-10, 0, 0, 0, 0, 0, 0, -10],
  [-10, 0, 8, 12, 12, 8, 0, -10],
  [-10, 6, 8, 12, 12, 8, 6, -10],
  [-10, 0, 12, 12, 12, 12, 0, -10],
  [-10, 10, 10, 10, 10, 10, 10, -10],
  [-10, 6, 0, 0, 0, 0, 6, -10],
  [-20, -10, -10, -10, -10, -10, -10, -20],
]

const ROOK_TABLE = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [6, 12, 12, 12, 12, 12, 12, 6],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [0, 0, 2, 6, 6, 2, 0, 0],
]

const QUEEN_TABLE = [
  [-20, -10, -10, -5, -5, -10, -10, -20],
  [-10, 0, 0, 0, 0, 0, 0, -10],
  [-10, 0, 5, 5, 5, 5, 0, -10],
  [-5, 0, 5, 5, 5, 5, 0, -5],
  [0, 0, 5, 5, 5, 5, 0, -5],
  [-10, 5, 5, 5, 5, 5, 0, -10],
  [-10, 0, 5, 0, 0, 0, 0, -10],
  [-20, -10, -10, -5, -5, -10, -10, -20],
]

const KING_TABLE = [
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-20, -30, -30, -40, -40, -30, -30, -20],
  [-10, -20, -20, -20, -20, -20, -20, -10],
  [20, 20, 0, 0, 0, 0, 20, 20],
  [20, 30, 10, 0, 0, 10, 30, 20],
]

const POSITION_TABLES: Record<PieceKind, number[][]> = {
  p: PAWN_TABLE,
  n: KNIGHT_TABLE,
  b: BISHOP_TABLE,
  r: ROOK_TABLE,
  q: QUEEN_TABLE,
  k: KING_TABLE,
}

// Avalia o tabuleiro do ponto de vista das Pretas (positivo = vantagem do computador)
function evaluateBoard(board: (ChessPiece | null)[][]): number {
  let score = 0

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c]
      if (!piece) continue

      const table = POSITION_TABLES[piece.kind]
      const positionalBonus = piece.color === "w" ? table[r][c] : table[7 - r][c]
      const value = PIECE_VALUE[piece.kind] + positionalBonus

      score += piece.color === "b" ? value : -value
    }
  }

  return score
}

// Ordena lances mais promissores primeiro (capturas vantajosas, promoções e roque)
// Isso acelera bastante a poda Alpha-Beta no modo difícil
function sortMovesForSearch(board: (ChessPiece | null)[][], moves: ChessMove[]): ChessMove[] {
  return [...moves].sort((a, b) => {
    const scoreMove = (move: ChessMove) => {
      let s = 0
      if (move.captured) {
        const attacker = board[move.from.r][move.from.c]
        s += PIECE_VALUE[move.captured.kind] * 10 - (attacker ? PIECE_VALUE[attacker.kind] : 0)
      }
      if (move.promotion) s += 8000
      if (move.castle) s += 400
      return s
    }
    return scoreMove(b) - scoreMove(a)
  })
}

// Busca rápida extra somente em capturas (evita que o nível Difícil caia em trocas ruins no último lance)
function quiescenceCaptures(
  board: (ChessPiece | null)[][],
  alpha: number,
  beta: number,
  isMaximizingBlack: boolean,
  maxExtraDepth: number
): number {
  const standPat = evaluateBoard(board)

  if (maxExtraDepth === 0) return standPat

  if (isMaximizingBlack) {
    let best = standPat
    if (best >= beta) return best
    if (best > alpha) alpha = best

    const captures = sortMovesForSearch(
      board,
      getAllLegalMoves(board, "b").filter((m) => Boolean(m.captured || m.promotion))
    )

    for (const move of captures) {
      const nextBoard = applyRawMove(board, move)
      const score = quiescenceCaptures(nextBoard, alpha, beta, false, maxExtraDepth - 1)
      if (score > best) best = score
      if (score > alpha) alpha = score
      if (alpha >= beta) break
    }
    return best
  }

  let best = standPat
  if (best <= alpha) return best
  if (best < beta) beta = best

  const captures = sortMovesForSearch(
    board,
    getAllLegalMoves(board, "w").filter((m) => Boolean(m.captured || m.promotion))
  )

  for (const move of captures) {
    const nextBoard = applyRawMove(board, move)
    const score = quiescenceCaptures(nextBoard, alpha, beta, true, maxExtraDepth - 1)
    if (score < best) best = score
    if (score < beta) beta = score
    if (beta <= alpha) break
  }
  return best
}

// Algoritmo Minimax com poda Alpha-Beta simulando respostas futuras dos dois lados
function minimax(
  board: (ChessPiece | null)[][],
  depth: number,
  alpha: number,
  beta: number,
  isMaximizingBlack: boolean,
  useQuiescence: boolean
): number {
  const color: PieceColor = isMaximizingBlack ? "b" : "w"
  const legalMoves = getAllLegalMoves(board, color)

  // Sem lances legais: verifica se é xeque-mate ou empate por afogamento
  if (legalMoves.length === 0) {
    if (isKingInCheck(board, color)) {
      return isMaximizingBlack ? -100000 - depth : 100000 + depth
    }
    return 0
  }

  if (depth === 0) {
    return useQuiescence
      ? quiescenceCaptures(board, alpha, beta, isMaximizingBlack, 2)
      : evaluateBoard(board)
  }

  const orderedMoves = sortMovesForSearch(board, legalMoves)

  if (isMaximizingBlack) {
    let maxEval = -Infinity
    for (const move of orderedMoves) {
      const nextBoard = applyRawMove(board, move)
      const evalScore = minimax(nextBoard, depth - 1, alpha, beta, false, useQuiescence)
      if (evalScore > maxEval) maxEval = evalScore
      if (evalScore > alpha) alpha = evalScore
      if (beta <= alpha) break
    }
    return maxEval
  }

  let minEval = Infinity
  for (const move of orderedMoves) {
    const nextBoard = applyRawMove(board, move)
    const evalScore = minimax(nextBoard, depth - 1, alpha, beta, true, useQuiescence)
    if (evalScore < minEval) minEval = evalScore
    if (evalScore < beta) beta = evalScore
    if (beta <= alpha) break
  }
  return minEval
}

// Escolhe o lance das Pretas conforme a dificuldade do tabuleiro:
// - "medium" (WEB): Minimax profundidade 2 com leve variação natural
// - "hard" (APIs): Minimax profundidade 3 + checagem de capturas (sem erros bobos)
export function pickComputerMove(
  state: ChessGameState,
  difficulty: AiDifficulty = "medium"
): ChessMove | null {
  const legalMoves = getAllLegalMoves(state.board, state.turn)
  if (!legalMoves.length) return null

  const orderedMoves = sortMovesForSearch(state.board, legalMoves)
  const searchDepth = difficulty === "hard" ? 2 : 1 // +1 lance raiz = 3 lances no difícil, 2 no médio
  const useQuiescence = difficulty === "hard"
  const tieMargin = difficulty === "hard" ? 0 : 12

  let bestScore = -Infinity
  let bestMoves: ChessMove[] = []

  for (const move of orderedMoves) {
    const nextBoard = applyRawMove(state.board, move)
    const rootAlpha = bestScore === -Infinity ? -Infinity : bestScore - tieMargin - 1
    let score = minimax(nextBoard, searchDepth, rootAlpha, Infinity, false, useQuiescence)

    // Pequeno bônus para incentivar o roque e proteger o rei
    if (move.castle) score += 25

    if (score > bestScore) {
      bestScore = score
      bestMoves = [move]
    } else if (score >= bestScore - tieMargin) {
      bestMoves.push(move)
    }
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)] ?? orderedMoves[0]
}
