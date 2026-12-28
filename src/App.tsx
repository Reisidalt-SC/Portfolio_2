// Portfólio Modelo v2 — Capa Hero clicável + Cápsula Flutuante + Mesa de Partida com peças deslizantes

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react"
import { ArrowRight, FolderKanban } from "lucide-react"
import { Button } from "@/components/ui/button"
import AboutDrawer from "@/components/drawers/about-drawer"
import ContactDrawer from "@/components/drawers/contact-drawer"
import ProjectModal from "@/components/drawers/project-modal"
import ProjectsDrawer from "@/components/drawers/projects-drawer"
import {
  applyChessMove,
  createInitialGameState,
  getLegalMovesForSquare,
  pickComputerMove,
  type ChessGameState,
  type ChessMove,
  type PieceColor,
  type PieceKind,
  type SquareCoord,
} from "@/components/mesa/chess-engine"
import { playChessSound } from "@/components/mesa/chess-sound"
import FloatingNav, { type ActivePanel } from "@/components/mesa/floating-nav"
import HeroCover from "@/components/mesa/hero-cover"
import MesaBoard, { type AnimatedMoveSpec, type BoardMode } from "@/components/mesa/mesa-board"
import MesaProjectPanel from "@/components/mesa/mesa-project-panel"
import MobileBottomNav from "@/components/mesa/mobile-bottom-nav"
import "@/components/mesa/mesa.scss"
import { ChessPieceIcon } from "@/data/chess-icons"
import {
  buildSimulatedStates,
  getGroupForProject,
  getProjectsForGroup,
  pieceKindToSolutionGroup,
  SIMULATED_MATCH_STEPS,
  SOLUTION_GROUPS,
  type SolutionGroupId,
} from "@/data/mesa-data"
import { MESA_I18N, type Lang } from "@/data/mesa-i18n"
import { PROJECTS, type ProjectItem } from "@/data/portfolio-data"
import { cn } from "@/lib/utils"

function triggerSound(
  color: PieceColor,
  kind: PieceKind,
  move: ChessMove | null,
  nextState: ChessGameState
) {
  const variant = color === "w" ? (kind === "b" || kind === "q" ? "tech" : "runic") : "tech"
  if (nextState.status === "checkmate") {
    playChessSound(nextState.winner === "w" ? "win" : "lose", variant, kind)
    return
  }
  if (nextState.status === "stalemate") {
    playChessSound("draw", variant, kind)
    return
  }
  if (nextState.inCheck) {
    playChessSound("check", variant, kind)
    return
  }
  if (move?.castle) {
    playChessSound("castle", variant, kind)
    return
  }
  if (move?.captured) {
    playChessSound("capture", variant, kind)
    return
  }
  playChessSound("move", variant, kind)
}

// Monta a especificação de voo suave (incluindo Rei + Torre simultâneos no roque e ghost de captura)
function buildFlightFromMove(
  id: number,
  prevState: ChessGameState,
  nextState: ChessGameState,
  move: { from: SquareCoord; to: SquareCoord },
  reverse = false
): AnimatedMoveSpec | null {
  const from = reverse ? move.to : move.from
  const to = reverse ? move.from : move.to
  const movingPiece = reverse
    ? prevState.board[move.from.r][move.from.c]
    : nextState.board[move.to.r][move.to.c]

  if (!movingPiece) return null

  const pieces: AnimatedMoveSpec["pieces"] = [{ piece: movingPiece, from, to }]

  // Detecta roque quando o Rei desloca 2 colunas na mesma linha
  const isKingCastle = movingPiece.kind === "k" && Math.abs(move.to.c - move.from.c) === 2
  if (isKingCastle) {
    const rank = move.from.r
    const isKingside = move.to.c > move.from.c
    const rookFromCol = isKingside ? 7 : 0
    const rookToCol = isKingside ? 5 : 3
    const rookPiece = reverse
      ? prevState.board[rank][rookFromCol]
      : nextState.board[rank][rookToCol]

    if (rookPiece) {
      pieces.push({
        piece: rookPiece,
        from: { r: rank, c: reverse ? rookToCol : rookFromCol },
        to: { r: rank, c: reverse ? rookFromCol : rookToCol },
      })
    }
  }

  const capturedPiece = !reverse ? prevState.board[move.to.r][move.to.c] : null

  return {
    id,
    pieces,
    captured: capturedPiece ? { piece: capturedPiece, at: move.to } : undefined,
  }
}

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  const [lang, setLang] = useState<Lang>("pt")
  const [isCoverOpen, setIsCoverOpen] = useState(true)
  const [activePanel, setActivePanel] = useState<ActivePanel>("mesa")
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [soundEnabled, setSoundEnabled] = useState(true)

  // Partida real pré-calculada (18 lances legais da Abertura Italiana)
  const simulatedStates = useMemo(() => buildSimulatedStates(), [])
  const [boardMode, setBoardMode] = useState<BoardMode>("simulate")
  const [simStep, setSimStep] = useState(1) // Começa em 1. e4 e desliza suave assim que a capa abre!
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Animação fluida da última peça movida
  const flightCounterRef = useRef(0)
  const [animatedMove, setAnimatedMove] = useState<AnimatedMoveSpec | null>(null)

  // Sessão jogável contra a IA
  const [playGame, setPlayGame] = useState<ChessGameState>(() => createInitialGameState())
  const [playHistory, setPlayHistory] = useState<ChessGameState[]>([])
  const [selectedSquare, setSelectedSquare] = useState<SquareCoord | null>(null)
  const [lastClickedSquare, setLastClickedSquare] = useState<SquareCoord | null>(null)

  // Grupo e projeto sincronizados à direita
  const [activeGroupId, setActiveGroupId] = useState<SolutionGroupId>("frontend")
  const [activeProjectId, setActiveProjectId] = useState<string>("lynx")

  const soundRef = useRef(soundEnabled)
  useEffect(() => {
    soundRef.current = soundEnabled
  }, [soundEnabled])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    root.setAttribute("data-theme", theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en"
  }, [lang])

  useEffect(() => {
    if (!toastMsg) return
    const timer = window.setTimeout(() => setToastMsg(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toastMsg])

  // Avança suavemente a Partida Real Simulada (apenas quando a capa já foi revelada e nenhuma gaveta está aberta)
  useEffect(() => {
    if (
      isCoverOpen ||
      boardMode !== "simulate" ||
      !isAutoPlaying ||
      activePanel !== "mesa" ||
      modalProject
    ) {
      return
    }
    const maxStep = simulatedStates.length - 1
    const timer = window.setInterval(() => {
      setSimStep((prev) => {
        const next = prev >= maxStep ? 1 : prev + 1
        const prevState = simulatedStates[prev]
        const nextState = simulatedStates[next]

        if (next === prev + 1 && prevState && nextState?.lastMove) {
          flightCounterRef.current += 1
          const flight = buildFlightFromMove(
            flightCounterRef.current,
            prevState,
            nextState,
            nextState.lastMove,
            false
          )
          setAnimatedMove(flight)
        } else {
          setAnimatedMove(null)
        }

        const meta = SIMULATED_MATCH_STEPS[next - 1]
        if (meta) {
          setActiveGroupId(meta.groupId)
          setActiveProjectId(meta.projectId)
        }
        return next
      })
    }, 3100)

    return () => window.clearInterval(timer)
  }, [isCoverOpen, boardMode, isAutoPlaying, activePanel, modalProject, simulatedStates])

  // Resposta da IA no modo jogável com animação de deslize suave
  useEffect(() => {
    if (boardMode !== "play" || playGame.status !== "playing" || playGame.turn !== "b") return
    const timer = window.setTimeout(() => {
      const aiMove = pickComputerMove(playGame, "medium")
      if (!aiMove) return
      const mover = playGame.board[aiMove.from.r][aiMove.from.c]
      const nextGame = applyChessMove(playGame, aiMove)

      flightCounterRef.current += 1
      setAnimatedMove(
        buildFlightFromMove(flightCounterRef.current, playGame, nextGame, aiMove, false)
      )
      setPlayGame(nextGame)

      if (soundRef.current && mover) {
        triggerSound("b", mover.kind, aiMove, nextGame)
      }
    }, 480)
    return () => window.clearTimeout(timer)
  }, [boardMode, playGame])

  const t = MESA_I18N[lang]
  const currentGame =
    boardMode === "simulate" ? simulatedStates[simStep] ?? simulatedStates[0] : playGame

  const selectedPiece = selectedSquare
    ? currentGame.board[selectedSquare.r][selectedSquare.c]
    : null
  const legalMoves =
    boardMode === "play" &&
    selectedSquare &&
    selectedPiece &&
    selectedPiece.color === "w" &&
    currentGame.status === "playing" &&
    currentGame.turn === "w"
      ? getLegalMovesForSquare(currentGame.board, selectedSquare.r, selectedSquare.c)
      : []

  const groupProjects = getProjectsForGroup(activeGroupId)
  const activeProject =
    groupProjects.find((p) => p.id === activeProjectId) ?? groupProjects[0] ?? PROJECTS[0]

  async function handleCopyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable")
      await navigator.clipboard.writeText("reisidaltsantanacouto@gmail.com")
      setToastMsg(t.email_copied)
    } catch {
      setToastMsg(t.email_copy_fail)
    }
  }

  function handleEnterMesa() {
    setIsCoverOpen(false)
    setActivePanel("mesa")
  }

  function handleSelectPanel(panel: ActivePanel) {
    setIsCoverOpen(false)
    setActivePanel(panel)
  }

  function handleSelectGroup(groupId: SolutionGroupId) {
    setIsAutoPlaying(false)
    setActiveGroupId(groupId)
    const list = getProjectsForGroup(groupId)
    if (list[0]) setActiveProjectId(list[0].id)
  }

  function handleToggleMode(nextMode: BoardMode) {
    if (nextMode === boardMode) return
    setSelectedSquare(null)
    setLastClickedSquare(null)
    setAnimatedMove(null)

    if (nextMode === "play") {
      const baseState = currentGame.turn === "w" ? currentGame : createInitialGameState()
      setPlayGame(baseState)
      setPlayHistory([])
      setIsAutoPlaying(false)
      setBoardMode("play")
    } else {
      setBoardMode("simulate")
    }
  }

  // Avança ou retrocede 1 lance na partida simulada com deslize fluido em ambas as direções
  function handleStepTo(nextStep: number) {
    const clamped = Math.max(0, Math.min(simulatedStates.length - 1, nextStep))
    if (clamped === simStep) return
    setIsAutoPlaying(false)

    const prevState = simulatedStates[simStep]
    const nextState = simulatedStates[clamped]
    if (clamped === simStep + 1 && prevState && nextState?.lastMove) {
      flightCounterRef.current += 1
      setAnimatedMove(
        buildFlightFromMove(flightCounterRef.current, prevState, nextState, nextState.lastMove, false)
      )
    } else if (clamped === simStep - 1 && prevState?.lastMove && nextState) {
      flightCounterRef.current += 1
      setAnimatedMove(
        buildFlightFromMove(flightCounterRef.current, nextState, prevState, prevState.lastMove, true)
      )
    } else {
      setAnimatedMove(null)
    }

    setSimStep(clamped)
    const meta = clamped > 0 ? SIMULATED_MATCH_STEPS[clamped - 1] : null
    if (meta) {
      setActiveGroupId(meta.groupId)
      setActiveProjectId(meta.projectId)
    }
  }

  function handleSquareClick(row: number, col: number) {
    if (boardMode === "play") {
      const targetMove = legalMoves.find((m) => m.to.r === row && m.to.c === col)
      if (targetMove && playGame.status === "playing" && playGame.turn === "w") {
        const mover = playGame.board[targetMove.from.r][targetMove.from.c]
        const nextGame = applyChessMove(playGame, targetMove)
        flightCounterRef.current += 1
        setAnimatedMove(
          buildFlightFromMove(flightCounterRef.current, playGame, nextGame, targetMove, false)
        )
        setPlayHistory((prev) => [...prev, playGame])
        setPlayGame(nextGame)
        setSelectedSquare(null)
        setLastClickedSquare(targetMove.to)
        if (soundEnabled && mover) {
          triggerSound("w", mover.kind, targetMove, nextGame)
        }
        return
      }
    }

    const clickedPiece = currentGame.board[row][col]
    if (!clickedPiece) {
      setSelectedSquare(null)
      return
    }

    if (boardMode === "simulate") {
      setIsAutoPlaying(false)
    }

    const mappedGroup = pieceKindToSolutionGroup(clickedPiece.kind)
    const mappedProjects = getProjectsForGroup(mappedGroup)
    const isDiffSquare =
      !lastClickedSquare || lastClickedSquare.r !== row || lastClickedSquare.c !== col

    if (mappedGroup !== activeGroupId) {
      setActiveGroupId(mappedGroup)
      if (mappedProjects[0]) setActiveProjectId(mappedProjects[0].id)
    } else if (isDiffSquare && mappedProjects.length > 1) {
      const others = mappedProjects.filter((p) => p.id !== activeProjectId)
      const pick = others[Math.floor(Math.random() * others.length)] ?? mappedProjects[0]
      if (pick) setActiveProjectId(pick.id)
    }

    setLastClickedSquare({ r: row, c: col })

    if (
      boardMode === "play" &&
      clickedPiece.color === "w" &&
      playGame.turn === "w" &&
      playGame.status === "playing"
    ) {
      const sameSquare = selectedSquare?.r === row && selectedSquare?.c === col
      setSelectedSquare(sameSquare ? null : { r: row, c: col })
      if (!sameSquare && soundEnabled) {
        playChessSound(
          "select",
          clickedPiece.kind === "b" || clickedPiece.kind === "q" ? "tech" : "runic",
          clickedPiece.kind
        )
      }
    } else {
      setSelectedSquare({ r: row, c: col })
    }
  }

  function handleUndo() {
    if (playHistory.length === 0) return
    setAnimatedMove(null)
    setPlayGame(playHistory[playHistory.length - 1])
    setPlayHistory((prev) => prev.slice(0, -1))
    setSelectedSquare(null)
  }

  function handleResetPlay() {
    setAnimatedMove(null)
    setPlayGame(createInitialGameState())
    setPlayHistory([])
    setSelectedSquare(null)
    setLastClickedSquare(null)
  }

  function handleShowOnBoard(project: ProjectItem) {
    const group = getGroupForProject(project.id)
    setActiveGroupId(group.id)
    setActiveProjectId(project.id)
    setIsAutoPlaying(false)
    setIsCoverOpen(false)
    setActivePanel("mesa")
  }

  const currentStepMeta = simStep > 0 ? SIMULATED_MATCH_STEPS[simStep - 1] : null
  const simCaption = currentStepMeta
    ? lang === "pt"
      ? currentStepMeta.labelPt
      : currentStepMeta.labelEn
    : t.sim_ready

  const playCaption =
    playGame.status === "checkmate"
      ? playGame.winner === "w"
        ? t.win_white
        : t.win_black
      : playGame.status === "stalemate"
      ? t.draw
      : playGame.turn === "b"
      ? t.turn_black
      : playGame.inCheck
      ? `${t.check} · ${t.turn_white}`
      : t.turn_white

  return (
    <div className="mesa-viewport">
      <div className="mesa-bg-pattern" aria-hidden="true" />

      {/* Menu flutuante elegante no Desktop (aparece após abrir a capa; desloca à esquerda quando uma gaveta abre) */}
      {!isCoverOpen && (
        <FloatingNav
          theme={theme}
          lang={lang}
          activePanel={activePanel}
          onSelectPanel={handleSelectPanel}
          onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
          onToggleLang={() => setLang((prev) => (prev === "pt" ? "en" : "pt"))}
        />
      )}

      {/* Capa Hero de visualização única: limpa, clicável em toda a tela com seta em V piscando */}
      <HeroCover
        lang={lang}
        isRevealed={!isCoverOpen}
        onEnterMesa={handleEnterMesa}
      />

      {/* Palco principal da Mesa de Partida */}
      <main className={cn("mesa-shell", !isCoverOpen && "is-active")}>
        <aside className="mesa-left-col" aria-label={t.legend_label}>
          <div className="space-y-2">
            <h2 className="font-display font-extrabold text-xl sm:text-[1.28rem] xl:text-[1.4rem] leading-[1.2] text-foreground text-balance">
              {t.headline}
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground hidden sm:block">
              {t.intro}
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="font-code text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-faint)]">
              {t.legend_label}
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {SOLUTION_GROUPS.map((group) => {
                const isActive = group.id === activeGroupId
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => handleSelectGroup(group.id)}
                    aria-pressed={isActive}
                    className={cn("legend-pill-card", isActive && "active")}
                  >
                    <span
                      className="size-5 inline-flex items-center justify-center shrink-0 text-foreground"
                      style={
                        {
                          "--piece-accent": group.useApiRed
                            ? "var(--api-accent)"
                            : "var(--brand-accent)",
                        } as CSSProperties
                      }
                    >
                      <ChessPieceIcon symbol={group.pieceSym} variant={group.iconVariant} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold text-foreground truncate leading-tight">
                        {lang === "pt" ? group.namePt : group.nameEn}
                      </span>
                      <span className="block font-code text-[10px] text-[var(--ink-faint)] truncate mt-0.5">
                        {lang === "pt" ? group.subtitlePt : group.subtitleEn}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="hidden lg:flex flex-col gap-2 pt-2 border-t border-border">
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => handleSelectPanel("projects")}
              className="w-full h-9 font-code text-[11px] font-bold justify-between cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <FolderKanban className="size-3.5" />
                {t.shortcut_projects}
              </span>
              <ArrowRight className="size-3.5" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => handleSelectPanel("contact")}
              className="w-full h-8 font-code text-[11px] font-semibold border-[var(--border-strong)] bg-card/60 justify-between cursor-pointer"
            >
              <span>{t.shortcut_contact}</span>
              <ArrowRight className="size-3.5 opacity-70" />
            </Button>
          </div>
        </aside>

        <MesaBoard
          lang={lang}
          mode={boardMode}
          game={currentGame}
          activeGroupId={activeGroupId}
          selectedSquare={selectedSquare}
          legalMoves={legalMoves}
          animatedMove={animatedMove}
          isAutoPlaying={isAutoPlaying}
          simStepIndex={simStep}
          simTotalSteps={simulatedStates.length - 1}
          simCaption={simCaption}
          playCaption={playCaption}
          canUndo={playHistory.length > 0}
          soundEnabled={soundEnabled}
          onSquareClick={handleSquareClick}
          onToggleMode={handleToggleMode}
          onToggleAutoPlay={() => setIsAutoPlaying((prev) => !prev)}
          onStepPrev={() => handleStepTo(simStep - 1)}
          onStepNext={() => handleStepTo(simStep + 1)}
          onUndo={handleUndo}
          onReset={handleResetPlay}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
        />

        <MesaProjectPanel
          lang={lang}
          groupId={activeGroupId}
          project={activeProject}
          groupProjects={groupProjects}
          onSelectProject={(id) => {
            setIsAutoPlaying(false)
            setActiveProjectId(id)
          }}
          onOpenModal={(proj) => {
            setIsAutoPlaying(false)
            setModalProject(proj)
          }}
        />
      </main>

      {/* Gavetas deslizantes */}
      {!isCoverOpen && activePanel === "projects" && (
        <ProjectsDrawer
          lang={lang}
          onClose={() => setActivePanel("mesa")}
          onOpenModal={(proj) => setModalProject(proj)}
          onShowOnBoard={handleShowOnBoard}
        />
      )}

      {!isCoverOpen && activePanel === "about" && (
        <AboutDrawer lang={lang} onClose={() => setActivePanel("mesa")} />
      )}

      {!isCoverOpen && activePanel === "contact" && (
        <ContactDrawer
          lang={lang}
          onClose={() => setActivePanel("mesa")}
          onCopyEmail={handleCopyEmail}
          onNotify={setToastMsg}
        />
      )}

      <ProjectModal
        project={modalProject}
        isOpen={Boolean(modalProject)}
        onClose={() => setModalProject(null)}
        onJumpToBoard={(proj) => {
          setModalProject(null)
          handleShowOnBoard(proj)
        }}
      />

      {!isCoverOpen && (
        <MobileBottomNav
          theme={theme}
          lang={lang}
          activePanel={activePanel}
          onSelectPanel={handleSelectPanel}
          onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
          onToggleLang={() => setLang((prev) => (prev === "pt" ? "en" : "pt"))}
        />
      )}

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-2.5 rounded-full bg-[var(--brand-accent)] text-[var(--btn-fg)] font-code text-xs font-bold shadow-lg whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}
    </div>
  )
}
