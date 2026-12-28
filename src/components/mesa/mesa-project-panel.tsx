// Painel direito (Desktop) e cartão compacto sempre visível (Mobile) sincronizado com a peça ativa

import type { CSSProperties } from "react"
import { ArrowUpRight } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import ProjectTechBadges from "@/components/drawers/project-tech-badges"
import { ChessPieceIcon } from "@/data/chess-icons"
import { getGroupById, type SolutionGroupId } from "@/data/mesa-data"
import { MESA_I18N, type Lang } from "@/data/mesa-i18n"
import type { ProjectItem } from "@/data/portfolio-data"
import { cn } from "@/lib/utils"

interface MesaProjectPanelProps {
  lang: Lang
  groupId: SolutionGroupId
  project: ProjectItem
  groupProjects: ProjectItem[]
  onSelectProject: (projectId: string) => void
  onOpenModal: (project: ProjectItem) => void
}

export default function MesaProjectPanel({
  lang,
  groupId,
  project,
  groupProjects,
  onSelectProject,
  onOpenModal,
}: MesaProjectPanelProps) {
  const t = MESA_I18N[lang]
  const group = getGroupById(groupId)
  const hasImage = Boolean(project.image)
  const isPrivateApi = !project.demo && !project.repo

  return (
    <aside className="mesa-right-col" aria-label={lang === "pt" ? "Projeto em destaque" : "Featured project"}>
      <Card key={project.id} className="panel-card-animate border border-border bg-card overflow-hidden">
        {/* Prévia visual (Desktop 16:10, Mobile 3-phones para Eloquium, ou Torre Tech para Tabularium) */}
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className="w-full block text-left cursor-pointer group border-b border-border bg-[var(--surface-alt)] overflow-hidden"
        >
          {!hasImage ? (
            <div className="p-5 flex items-center gap-4">
              <div
                className="size-13 p-2.5 rounded-xl border border-[var(--api-accent-border)] bg-background/85 text-foreground flex items-center justify-center shrink-0"
                style={{ "--piece-accent": "var(--api-accent)" } as CSSProperties}
              >
                <ChessPieceIcon symbol={project.pieceSymbol} variant="tech" />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="font-code text-[10.5px] font-bold text-[var(--api-accent)] uppercase tracking-wider">
                  {project.pieceSymbol} · {project.title}
                </div>
                <p className="font-code text-[11px] text-muted-foreground leading-snug line-clamp-2">
                  {project.formula ?? project.motto}
                </p>
              </div>
            </div>
          ) : project.layout === "mobile" ? (
            <div className="px-4 py-3.5 flex items-center justify-center gap-2.5">
              {project.screens.slice(0, 3).map((screen) => (
                <div
                  key={screen.caption}
                  className="h-[146px] lg:h-[164px] aspect-[9/19.5] rounded-lg overflow-hidden border border-[var(--border-strong)] bg-background group-hover:scale-[1.03] transition duration-300"
                >
                  <img
                    src={screen.image ?? project.image}
                    alt={screen.caption}
                    width={472}
                    height={1024}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="aspect-[16/9] w-full overflow-hidden bg-background">
              <img
                src={project.image}
                alt={project.title}
                width={1440}
                height={900}
                className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition duration-300"
              />
            </div>
          )}
        </button>

        {/* Detalhes diretos ao ponto */}
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-1.5 font-code text-[10.5px] uppercase tracking-wider text-[var(--ink-faint)]">
                <span
                  className={cn(
                    "font-bold",
                    group.useApiRed ? "text-[var(--api-accent)]" : "text-[var(--brand-accent)]"
                  )}
                >
                  {group.pieceSym} · {lang === "pt" ? group.namePt : group.nameEn}
                </span>
              </div>
              <h2 className="font-display font-extrabold text-lg sm:text-xl leading-tight text-foreground">
                {project.fullTitle ?? project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal(project)}
              aria-label={`${t.panel_details}: ${project.title}`}
              className="size-8 rounded-lg border border-border bg-background/70 text-muted-foreground hover:text-[var(--brand-accent)] hover:border-[var(--accent-border)] inline-flex items-center justify-center shrink-0 transition cursor-pointer"
            >
              <ArrowUpRight className="size-4" />
            </button>
          </div>

          {/* Problema real resolvido */}
          <div className="rounded-lg border border-border bg-background/60 p-3 space-y-1">
            <div className="font-code text-[10px] font-bold uppercase tracking-wider text-[var(--brand-accent)]">
              {t.panel_problem}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground line-clamp-3">
              {project.challenge}
            </p>
          </div>

          {/* Tecnologias principais destacadas */}
          <ProjectTechBadges project={project} limit={5} />

          {/* Links ou status privado + botão de estudo completo */}
          <div className="pt-1 flex flex-wrap items-center gap-2">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "h-8 px-3.5 font-code text-[11px] font-bold"
                )}
              >
                {t.panel_demo}
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "h-8 px-3 font-code text-[11px] font-semibold border-[var(--border-strong)] bg-transparent"
                )}
              >
                {t.panel_github}
              </a>
            )}
            <Button
              type="button"
              variant={isPrivateApi ? "default" : "ghost"}
              size="sm"
              onClick={() => onOpenModal(project)}
              className={cn(
                "h-8 px-3 font-code text-[11px] font-semibold cursor-pointer",
                !isPrivateApi && "ml-auto text-[var(--brand-accent)] hover:bg-[var(--accent-soft)]"
              )}
            >
              {t.panel_details} ↗
            </Button>
          </div>

          {isPrivateApi && (
            <div className="font-code text-[10.5px] text-[var(--ink-faint)] pt-0.5">
              {t.panel_private}
            </div>
          )}
        </div>
      </Card>

      {/* Troca rápida entre projetos da mesma peça */}
      {groupProjects.length > 1 && (
        <div className="space-y-1.5">
          <div className="font-code text-[10.5px] uppercase tracking-wider text-[var(--ink-faint)] px-0.5">
            {t.panel_more} ({groupProjects.length})
          </div>
          <div className="flex flex-wrap gap-1.5">
            {groupProjects.map((item) => {
              const isCurrent = item.id === project.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProject(item.id)}
                  aria-pressed={isCurrent}
                  className={cn(
                    "px-2.5 py-1.5 rounded-lg border font-code text-[11px] transition cursor-pointer",
                    isCurrent
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--brand-accent)] font-bold"
                      : "border-border bg-card/60 text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground"
                  )}
                >
                  {item.title.split(" & ")[0]}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </aside>
  )
}
