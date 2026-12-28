// Modal reutilizável de detalhes do projeto com galeria de telas e zoom

import { useEffect, useState, type CSSProperties } from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { ChessPieceIcon } from "@/data/chess-icons"
import { getOrderedTechs, isCoreTech, padIndex, type ProjectItem } from "@/data/portfolio-data"
import { cn } from "@/lib/utils"
import "./projects.scss"

interface ProjectModalProps {
  project: ProjectItem | null
  isOpen: boolean
  onClose: () => void
  onJumpToBoard: (project: ProjectItem) => void
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
  onJumpToBoard,
}: ProjectModalProps) {
  // Índice da tela aberta no zoom (null quando o zoom está fechado)
  const [zoomIndex, setZoomIndex] = useState<number | null>(null)

  const screens = project?.screens ?? []
  const activeScreen = zoomIndex !== null ? screens[zoomIndex] : null

  // Fecha o modal e também limpa o estado do zoom
  function handleCloseModal() {
    setZoomIndex(null)
    onClose()
  }

  // Navega entre as telas no zoom com botões ou setas do teclado
  function handlePrevScreen() {
    if (zoomIndex === null || screens.length === 0) return
    setZoomIndex((zoomIndex - 1 + screens.length) % screens.length)
  }

  function handleNextScreen() {
    if (zoomIndex === null || screens.length === 0) return
    setZoomIndex((zoomIndex + 1) % screens.length)
  }

  useEffect(() => {
    if (zoomIndex === null || screens.length === 0) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        event.preventDefault()
        setZoomIndex((prev) => (prev === null ? null : (prev + 1) % screens.length))
      } else if (event.key === "ArrowLeft") {
        event.preventDefault()
        setZoomIndex((prev) =>
          prev === null ? null : (prev - 1 + screens.length) % screens.length
        )
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [zoomIndex, screens.length])

  if (!project) return null

  return (
    <>
      <Dialog
        open={isOpen}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) handleCloseModal()
        }}
      >
        <DialogContent className="case-modal-shell">
          {/* Coluna esquerda: texto técnico, arquitetura, funcionalidades e stack */}
          <aside className="case-modal-sidebar border-b lg:border-b-0 border-border">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between gap-3 shrink-0">
              <span className="font-code text-[11px] font-semibold tracking-wider text-[var(--brand-accent)] truncate">
                {project.pieceSymbol} · {project.role}
              </span>
              <DialogClose
                aria-label="Fechar"
                className="lg:hidden inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-[var(--border-strong)] transition cursor-pointer shrink-0"
              >
                <X className="size-4" />
              </DialogClose>
            </div>

            <ScrollArea desktopOnly className="lg:flex-1 lg:min-h-0" viewportClassName="px-6 sm:px-7 py-6">
              <div className="space-y-6">
                <div className="space-y-2.5">
                  <DialogTitle className="text-2xl sm:text-[1.65rem]">
                    {project.fullTitle ?? project.title}
                  </DialogTitle>
                  <DialogDescription className="text-[13.5px]">
                    {project.summary}
                  </DialogDescription>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-[15px] text-foreground">
                    Visão Geral
                  </h4>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    {project.challenge}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-[15px] text-foreground">
                    Arquitetura &amp; Decisões
                  </h4>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    {project.architecture}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-display font-bold text-[15px] text-foreground">
                    Principais Funcionalidades
                  </h4>
                  <ul className="space-y-3 text-[13px] leading-relaxed text-muted-foreground">
                    {project.features.map((feature) => (
                      <li key={feature.title}>
                        <strong className="text-foreground font-semibold">
                          {feature.title}:
                        </strong>{" "}
                        {feature.text}
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <div className="space-y-2.5">
                  <div className="font-code text-[10px] uppercase tracking-wider text-[var(--ink-faint)]">
                    Stack &amp; Ferramentas
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {getOrderedTechs(project).map((tech) => {
                      const isCore = isCoreTech(project, tech)
                      return (
                        <Badge
                          key={tech}
                          variant="outline"
                          className={cn(
                            "font-code text-[11px] gap-1.5",
                            isCore
                              ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--brand-accent)] font-semibold"
                              : "bg-card text-muted-foreground"
                          )}
                        >
                          {isCore && (
                            <span
                              className="size-1.5 rounded-full bg-[var(--brand-accent)] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {tech}
                        </Badge>
                      )
                    })}
                  </div>
                </div>
              </div>
            </ScrollArea>

            {/* Rodapé do modal com links e atalho para o tabuleiro */}
            <div className="px-6 py-4 border-t border-border bg-background flex flex-wrap items-center gap-2.5 shrink-0">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" }),
                    "h-8 px-4 font-code text-[11px] font-bold"
                  )}
                >
                  Ver demo ↗
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-8 px-4 font-code text-[11px] font-semibold border-[var(--border-strong)] bg-transparent"
                  )}
                >
                  GitHub ↗
                </a>
              )}
              {!project.demo && !project.repo && (
                <span className="font-code text-[11px] text-[var(--ink-faint)]">
                  {project.badge ?? "Uso pessoal · API Keys"}
                </span>
              )}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  handleCloseModal()
                  onJumpToBoard(project)
                }}
                className="ml-auto font-code text-[11px] font-semibold text-muted-foreground hover:text-[var(--brand-accent)] cursor-pointer"
              >
                Tabuleiro ↑
              </Button>
            </div>
          </aside>

          {/* Coluna direita: galeria de telas clicáveis */}
          <div className="case-modal-gallery">
            <div className="px-6 py-3.5 border-b border-border flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0 font-code text-[11px]">
                <span className="font-semibold text-foreground">Telas &amp; Fluxos</span>
                <span className="text-[var(--ink-faint)]">
                  {screens.length} telas · clique para ampliar
                </span>
              </div>
              <DialogClose
                aria-label="Fechar modal"
                className="hidden lg:inline-flex size-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-[var(--border-strong)] transition cursor-pointer shrink-0"
              >
                <X className="size-4" />
              </DialogClose>
            </div>

            <ScrollArea desktopOnly className="lg:flex-1 lg:min-h-0" viewportClassName="p-5 sm:p-7 lg:p-8">
              <div
                className={
                  project.layout === "mobile"
                    ? "grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-8"
                    : "grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8"
                }
              >
                {screens.map((screen, idx) => (
                  <button
                    key={screen.caption}
                    type="button"
                    onClick={() => setZoomIndex(idx)}
                    className="gallery-screen-btn"
                  >
                    {!screen.image ? (
                      <div
                        className={cn(
                          "gallery-screen-frame study-stage-api p-4 flex flex-col justify-between text-left relative",
                          project.layout === "mobile"
                            ? "aspect-[9/16] max-w-[210px] mx-auto"
                            : "aspect-[16/10]"
                        )}
                      >
                        <div className="flex items-center justify-between gap-2 font-code text-[9.5px]">
                          <span className="text-[var(--brand-accent)] font-bold tracking-wider">
                            {screen.tag}
                          </span>
                          <span className="text-[var(--ink-faint)]">{padIndex(idx)}</span>
                        </div>

                        <div className="my-auto flex flex-col items-center justify-center gap-2.5 py-2">
                          <div
                            className={cn(
                              "rounded-xl border border-[var(--api-accent-border)] bg-background/80 text-foreground flex items-center justify-center",
                              project.layout === "mobile" ? "w-11 h-11 p-2" : "w-12 h-12 p-2.5"
                            )}
                            style={{ "--piece-accent": "var(--api-accent)" } as CSSProperties}
                          >
                            <ChessPieceIcon symbol={project.pieceSymbol} variant="tech" />
                          </div>
                          <div className="space-y-1 text-center w-full px-1">
                            {(screen.lines ?? []).map((line) => (
                              <div
                                key={line}
                                className="font-code text-[10px] text-[var(--chess-subtle)] truncate"
                              >
                                {line}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="h-1 w-full rounded-full bg-border overflow-hidden">
                          <div
                            className="h-full bg-[var(--brand-accent)]/60 rounded-full"
                            style={{ width: `${38 + ((idx * 11) % 52)}%` }}
                          />
                        </div>
                      </div>
                    ) : screen.mobileFrame ? (
                      <div className="gallery-screen-frame aspect-[16/10] bg-background flex items-center justify-center p-3">
                        <div className="h-full rounded-lg overflow-hidden border border-[var(--border-strong)] bg-card">
                          <img
                            src={screen.image}
                            alt={screen.caption}
                            loading="lazy"
                            className="h-full w-auto object-contain"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="gallery-screen-frame aspect-[16/10] bg-background">
                        <img
                          src={screen.image}
                          alt={screen.caption}
                          loading="lazy"
                          className={cn(
                            "w-full h-full object-cover transition duration-500",
                            screen.crop ?? "object-top"
                          )}
                        />
                      </div>
                    )}
                    <span className="gallery-screen-caption">{screen.caption}</span>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal secundário de ampliação (zoom) ao clicar em uma tela */}
      <Dialog
        open={zoomIndex !== null}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setZoomIndex(null)
        }}
      >
        <DialogContent className="max-w-5xl bg-transparent border-0 shadow-none p-0">
          {activeScreen && zoomIndex !== null && (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="font-code text-xs flex items-center gap-2.5 text-white">
                  <span className="text-[var(--brand-accent)] font-bold">
                    {padIndex(zoomIndex)} / {padIndex(screens.length - 1)}
                  </span>
                  <DialogTitle className="font-code text-xs font-medium text-white">
                    {activeScreen.caption}
                  </DialogTitle>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Tela anterior"
                    onClick={handlePrevScreen}
                    className="bg-card/90 border-[var(--border-strong)] cursor-pointer"
                  >
                    <ArrowLeft className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Próxima tela"
                    onClick={handleNextScreen}
                    className="bg-card/90 border-[var(--border-strong)] cursor-pointer"
                  >
                    <ArrowRight className="size-4" />
                  </Button>
                  <DialogClose
                    aria-label="Fechar zoom"
                    className="inline-flex size-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-card/90 text-foreground hover:border-[var(--brand-accent)] transition cursor-pointer"
                  >
                    <X className="size-4" />
                  </DialogClose>
                </div>
              </div>

              <div
                className="rounded-xl overflow-hidden border border-border bg-card flex items-center justify-center max-h-[78dvh]"
                style={{ boxShadow: "var(--shadow-modal)" }}
              >
                {!activeScreen.image ? (
                  <div className="w-full min-h-[380px] sm:min-h-[460px] study-stage-api p-8 flex flex-col items-center justify-center text-center gap-5">
                    <span className="font-code text-xs text-[var(--brand-accent)] font-bold tracking-widest uppercase">
                      {activeScreen.tag} · {project.title}
                    </span>
                    <div
                      className="w-24 h-24 p-4 rounded-2xl border border-[var(--api-accent-border)] bg-background/85 text-foreground flex items-center justify-center"
                      style={{ "--piece-accent": "var(--api-accent)" } as CSSProperties}
                    >
                      <ChessPieceIcon symbol={project.pieceSymbol} variant="tech" />
                    </div>
                    <div className="space-y-1.5 max-w-lg">
                      {(activeScreen.lines ?? []).map((line) => (
                        <div key={line} className="font-code text-xs sm:text-sm text-foreground">
                          {line}
                        </div>
                      ))}
                    </div>
                    {project.formula && (
                      <div className="font-code text-[11px] text-[var(--ink-faint)] pt-2">
                        {project.formula}
                      </div>
                    )}
                  </div>
                ) : (
                  <img
                    src={activeScreen.image}
                    alt={activeScreen.caption}
                    className="w-full max-h-[76dvh] object-contain bg-background"
                  />
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
