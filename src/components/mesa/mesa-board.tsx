// Tabuleiro central 8x8 com animação fluida de deslize das peças (translate3d), ARIA válida e modo jogável

import { useEffect, useState, type CSSProperties } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Pause,
  Play,
  RotateCcw,
  Undo2,
  Volume2,
  VolumeX,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChessPieceIcon, type ChessIconStyle } from "@/data/chess-icons"
import {
  getGroupById,
  getPieceLabel,
  pieceKindToSolutionGroup,
  type SolutionGroupId,
} from "@/data/mesa-data"
import { MESA_I18N, type Lang } from "@/data/mesa-i18n"
import { cn } from "@/lib/utils"
import {
  getPieceSymbol,
  type ChessGameState,
  type ChessMove,
  type ChessPiece,
  type PieceColor,
  type PieceKind,
  type SquareCoord,
} from "./chess-engine"

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"] as const

export type BoardMode = "simulate" | "play"

export interface AnimatedMoveSpec {
  id: number
  pieces: Array<{
    piece: ChessPiece
    from: SquareCoord
    to: SquareCoord
  }>
  captured?: {
    piece: ChessPiece
    at: SquareCoord
  }
}

interface MesaBoardProps {
  lang: Lang
  mode: BoardMode
  game: ChessGameState
  activeGroupId: SolutionGroupId
  selectedSquare: SquareCoord | null
  legalMoves: ChessMove[]
  animatedMove: AnimatedMoveSpec | null
  isAutoPlaying: boolean
  simStepIndex: number
  simTotalSteps: number
  simCaption: string
  playCaption: string
  canUndo: boolean
  soundEnabled: boolean
  onSquareClick: (row: number, col: number) => void
  onToggleMode: (nextMode: BoardMode) => void
  onToggleAutoPlay: () => void
  onStepPrev: () => void
  onStepNext: () => void
  onUndo: () => void
  onReset: () => void
  onToggleSound: () => void
}

function getPieceVariant(kind: PieceKind, color: PieceColor): ChessIconStyle {
  if (color === "w") {
    return kind === "b" || kind === "q" ? "tech" : "runic"
  }
  return kind === "b" || kind === "q" ? "runic" : "tech"
}

export default function MesaBoard({
  lang,
  mode,
  game,
  activeGroupId,
  selectedSquare,
  legalMoves,
  animatedMove,
  isAutoPlaying,
  simStepIndex,
  simTotalSteps,
  simCaption,
  playCaption,
  canUndo,
  soundEnabled,
  onSquareClick,
  onToggleMode,
  onToggleAutoPlay,
  onStepPrev,
  onStepNext,
  onUndo,
  onReset,
  onToggleSound,
}: MesaBoardProps) {
  const t = MESA_I18N[lang]
  const activeGroup = getGroupById(activeGroupId)

  // Controla qual animação de deslize está em curso (dura exatamente 440ms e limpa sozinha)
  const [finishedFlightId, setFinishedFlightId] = useState<number>(0)

  useEffect(() => {
    if (!animatedMove) return
    const timer = window.setTimeout(() => {
      setFinishedFlightId(animatedMove.id)
    }, 450)
    return () => window.clearTimeout(timer)
  }, [animatedMove])

  const activeFlight =
    animatedMove && animatedMove.id !== finishedFlightId ? animatedMove : null

  return (
    <div className="mesa-center-col">
      {/* Barra compacta acima do tabuleiro */}
      <div className="w-full max-w-[390px] lg:max-w-none flex items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label={lang === "pt" ? "Modo do tabuleiro" : "Board mode"}
          className="inline-flex rounded-lg border border-border bg-card p-0.5 gap-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "simulate"}
            onClick={() => onToggleMode("simulate")}
            className={cn(
              "px-2.5 py-1 rounded-md font-code text-[11px] font-semibold transition cursor-pointer inline-flex items-center gap-1.5",
              mode === "simulate"
                ? "bg-[var(--brand-accent)] text-[var(--btn-fg)] font-bold"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Play className="size-3" />
            <span>{t.mode_sim}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "play"}
            onClick={() => onToggleMode("play")}
            className={cn(
              "px-2.5 py-1 rounded-md font-code text-[11px] font-semibold transition cursor-pointer inline-flex items-center gap-1.5",
              mode === "play"
                ? "bg-[var(--brand-accent)] text-[var(--btn-fg)] font-bold"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Gamepad2 className="size-3" />
            <span>{t.mode_play}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {mode === "simulate" && (
            <span className="font-code text-[10.5px] text-[var(--ink-faint)] hidden sm:inline">
              {simStepIndex} / {simTotalSteps}
            </span>
          )}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Silenciar efeitos sonoros" : "Ativar efeitos sonoros"}
            className="size-8 border-[var(--border-strong)] bg-card text-muted-foreground hover:text-foreground cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5 opacity-60" />}
          </Button>
        </div>
      </div>

      {/* Tabuleiro 8x8 com camada de deslize suave das peças */}
      <div className="board-frame">
        <div
          className="chess-8x8-rows"
          role="grid"
          aria-label={
            lang === "pt"
              ? "Tabuleiro interativo de xadrez conectado aos projetos"
              : "Interactive chess board linked to portfolio projects"
          }
        >
          {Array.from({ length: 8 }).map((_, row) => (
            <div key={row} role="row" className="chess-rank-row">
              {Array.from({ length: 8 }).map((__, col) => {
                const coord = `${FILES[col]}${8 - row}`
                const isLight = (row + col) % 2 === 0
                const piece = game.board[row][col]
                const isSelected = selectedSquare?.r === row && selectedSquare?.c === col

                // Oculta a peça estática no destino enquanto a peça animada está deslizando até lá
                const isLandingHere = Boolean(
                  activeFlight?.pieces.some((fp) => fp.to.r === row && fp.to.c === col)
                )

                const targetMove = legalMoves.find(
                  (move) => move.to.r === row && move.to.c === col
                )
                const isLegalTarget = Boolean(targetMove)
                const isCaptureTarget = Boolean(targetMove?.captured)

                const isLastMoveSquare =
                  (game.lastMove?.from.r === row && game.lastMove?.from.c === col) ||
                  (game.lastMove?.to.r === row && game.lastMove?.to.c === col)

                const isMatchingGroup = Boolean(
                  piece && piece.color === "w" && activeGroup.pieceKinds.includes(piece.kind)
                )
                const isKingChecked = Boolean(
                  game.inCheck && piece && piece.kind === "k" && piece.color === game.turn
                )

                const pieceGroup = piece ? getGroupById(pieceKindToSolutionGroup(piece.kind)) : null
                const pieceColor = isSelected
                  ? "var(--btn-fg)"
                  : piece?.color === "w"
                  ? "var(--piece-white)"
                  : "var(--piece-black)"

                const pieceAccent = isSelected
                  ? "var(--btn-fg)"
                  : isMatchingGroup
                  ? activeGroup.useApiRed
                    ? "var(--api-accent)"
                    : "var(--brand-accent)"
                  : "currentColor"

                const ariaLabel = piece
                  ? `${coord}: ${getPieceLabel(piece.kind, lang)} ${
                      piece.color === "w"
                        ? lang === "pt"
                          ? "branco"
                          : "white"
                        : lang === "pt"
                        ? "preto"
                        : "black"
                    } — ${lang === "pt" ? pieceGroup?.namePt : pieceGroup?.nameEn}`
                  : isLegalTarget
                  ? `${coord}: ${lang === "pt" ? "destino legal" : "legal move"}`
                  : `${lang === "pt" ? "Casa" : "Square"} ${coord}`

                return (
                  <div key={coord} role="gridcell" className="min-w-0 min-h-0">
                    <button
                      type="button"
                      onClick={() => onSquareClick(row, col)}
                      title={ariaLabel}
                      aria-label={ariaLabel}
                      className={cn(
                        "sq",
                        isLight ? "sq-light" : "sq-dark",
                        isLastMoveSquare && !isSelected && "last-move",
                        isLegalTarget && !isSelected && "legal-move",
                        isSelected && "selected-sq",
                        isKingChecked && "king-in-check",
                        piece || isLegalTarget ? "hero-piece" : "cursor-default"
                      )}
                    >
                      {col === 0 && !isSelected && (
                        <span className="absolute top-0.5 left-1 font-code text-[9.5px] opacity-60 pointer-events-none">
                          {8 - row}
                        </span>
                      )}
                      {row === 7 && !isSelected && (
                        <span className="absolute bottom-0.5 right-1 font-code text-[9.5px] opacity-60 pointer-events-none">
                          {FILES[col]}
                        </span>
                      )}

                      {isMatchingGroup && !isCaptureTarget && !isLandingHere && (
                        <span
                          className={cn("hero-dot", activeGroup.useApiRed && "is-api-dot")}
                          aria-hidden="true"
                        />
                      )}

                      {isCaptureTarget && (
                        <span className="absolute inset-1.5 rounded-full border-2 border-[var(--brand-accent)] opacity-85 pointer-events-none" />
                      )}

                      {piece ? (
                        <span
                          style={
                            {
                              color: pieceColor,
                              "--piece-accent": pieceAccent,
                            } as CSSProperties
                          }
                          className={cn(
                            "w-[64%] h-[64%] inline-flex items-center justify-center transition-transform duration-200",
                            isSelected && "scale-110",
                            piece.color === "b" && "opacity-75",
                            isLandingHere && "opacity-0"
                          )}
                        >
                          <ChessPieceIcon
                            symbol={getPieceSymbol(piece)}
                            variant={getPieceVariant(piece.kind, piece.color)}
                          />
                        </span>
                      ) : isLegalTarget ? (
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-accent)] opacity-85 pointer-events-none" />
                      ) : null}
                    </button>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Camada de voo suave das peças (inclui roque com Rei + Torre simultâneos e fade de captura) */}
        {activeFlight && (
          <div key={activeFlight.id} className="piece-flight-layer" aria-hidden="true">
            {activeFlight.captured && (
              <div
                className="captured-piece-ghost"
                style={
                  {
                    "--at-x": `${activeFlight.captured.at.c * 100}%`,
                    "--at-y": `${activeFlight.captured.at.r * 100}%`,
                  } as CSSProperties
                }
              >
                <span
                  style={
                    {
                      color:
                        activeFlight.captured.piece.color === "w"
                          ? "var(--piece-white)"
                          : "var(--piece-black)",
                      "--piece-accent": "currentColor",
                    } as CSSProperties
                  }
                  className="w-[64%] h-[64%] inline-flex items-center justify-center"
                >
                  <ChessPieceIcon
                    symbol={getPieceSymbol(activeFlight.captured.piece)}
                    variant={getPieceVariant(
                      activeFlight.captured.piece.kind,
                      activeFlight.captured.piece.color
                    )}
                  />
                </span>
              </div>
            )}

            {activeFlight.pieces.map((fp, idx) => {
              const isMatch =
                fp.piece.color === "w" && activeGroup.pieceKinds.includes(fp.piece.kind)
              const accent = isMatch
                ? activeGroup.useApiRed
                  ? "var(--api-accent)"
                  : "var(--brand-accent)"
                : "currentColor"

              return (
                <div
                  key={`${activeFlight.id}-${idx}`}
                  className="flying-piece-slot"
                  style={
                    {
                      "--from-x": `${fp.from.c * 100}%`,
                      "--from-y": `${fp.from.r * 100}%`,
                      "--to-x": `${fp.to.c * 100}%`,
                      "--to-y": `${fp.to.r * 100}%`,
                    } as CSSProperties
                  }
                >
                  <span
                    style={
                      {
                        color:
                          fp.piece.color === "w"
                            ? "var(--piece-white)"
                            : "var(--piece-black)",
                        "--piece-accent": accent,
                      } as CSSProperties
                    }
                    className={cn(
                      "w-[64%] h-[64%] inline-flex items-center justify-center drop-shadow-md",
                      fp.piece.color === "b" && "opacity-75"
                    )}
                  >
                    <ChessPieceIcon
                      symbol={getPieceSymbol(fp.piece)}
                      variant={getPieceVariant(fp.piece.kind, fp.piece.color)}
                    />
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Barra inferior do tabuleiro */}
      <div className="w-full max-w-[390px] lg:max-w-none flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          {mode === "simulate" ? (
            <div className="flex items-center gap-1.5 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onStepPrev}
                disabled={simStepIndex <= 0}
                aria-label={lang === "pt" ? "Lance anterior" : "Previous move"}
                className="size-8 border-[var(--border-strong)] bg-card cursor-pointer"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="default"
                size="sm"
                onClick={onToggleAutoPlay}
                className="h-8 px-3 font-code text-[11px] font-bold cursor-pointer gap-1.5"
              >
                {isAutoPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                <span>{isAutoPlaying ? t.btn_pause : t.btn_play}</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onStepNext}
                disabled={simStepIndex >= simTotalSteps}
                aria-label={lang === "pt" ? "Próximo lance" : "Next move"}
                className="size-8 border-[var(--border-strong)] bg-card cursor-pointer"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!canUndo || game.turn === "b"}
                onClick={onUndo}
                className="h-8 px-2.5 border-[var(--border-strong)] bg-card font-code text-[11px] cursor-pointer gap-1"
              >
                <Undo2 className="size-3.5" />
                <span>{t.btn_undo}</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onReset}
                className="h-8 px-2.5 border-[var(--border-strong)] bg-card font-code text-[11px] cursor-pointer gap-1"
              >
                <RotateCcw className="size-3.5" />
                <span>{t.btn_reset}</span>
              </Button>
            </div>
          )}

          <p
            key={mode === "simulate" ? simCaption : playCaption}
            aria-live="polite"
            className={cn(
              "caption-animate font-code text-[11px] truncate text-right min-w-0 flex-1",
              game.inCheck || game.status === "checkmate"
                ? "text-[var(--brand-accent)] font-bold"
                : "text-muted-foreground"
            )}
          >
            {mode === "simulate" ? simCaption : playCaption}
          </p>
        </div>
      </div>
    </div>
  )
}
