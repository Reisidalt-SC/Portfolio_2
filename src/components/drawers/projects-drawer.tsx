// Gaveta de Acesso Direto aos 9 Projetos (sem precisar passar pelo tabuleiro)

import { useState, type CSSProperties } from "react"
import { Card } from "@/components/ui/card"
import { ChessPieceIcon } from "@/data/chess-icons"
import {
  getGroupForProject,
  SOLUTION_GROUPS,
  type SolutionGroupId,
} from "@/data/mesa-data"
import { MESA_I18N, type Lang } from "@/data/mesa-i18n"
import { PROJECTS, type ProjectItem } from "@/data/portfolio-data"
import { cn } from "@/lib/utils"
import PanelShell from "./panel-shell"
import ProjectTechBadges from "./project-tech-badges"

type FilterId = "all" | SolutionGroupId

interface ProjectsDrawerProps {
  lang: Lang
  onClose: () => void
  onOpenModal: (project: ProjectItem) => void
  onShowOnBoard: (project: ProjectItem) => void
}

export default function ProjectsDrawer({
  lang,
  onClose,
  onOpenModal,
  onShowOnBoard,
}: ProjectsDrawerProps) {
  const [filter, setFilter] = useState<FilterId>("all")
  const t = MESA_I18N[lang]

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => getGroupForProject(project.id).id === filter)

  return (
    <PanelShell
      title={`${t.drawer_projects_title} (${PROJECTS.length})`}
      subtitle={t.drawer_projects_sub}
      closeLabel={t.btn_close}
      onClose={onClose}
    >
      <div className="space-y-6">
        {/* Filtros por solução */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
            className={cn(
              "px-3 py-1.5 rounded-lg border font-code text-[11px] font-semibold transition cursor-pointer",
              filter === "all"
                ? "bg-[var(--brand-accent)] text-[var(--btn-fg)] border-[var(--brand-accent)] font-bold"
                : "bg-card border-border text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground"
            )}
          >
            {t.filter_all} ({PROJECTS.length})
          </button>

          {SOLUTION_GROUPS.map((group) => {
            const isActive = filter === group.id
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setFilter(group.id)}
                aria-pressed={isActive}
                className={cn(
                  "px-3 py-1.5 rounded-lg border font-code text-[11px] font-semibold transition cursor-pointer inline-flex items-center gap-1.5",
                  isActive
                    ? "bg-[var(--brand-accent)] text-[var(--btn-fg)] border-[var(--brand-accent)] font-bold"
                    : "bg-card border-border text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground"
                )}
              >
                <span>{group.pieceSym}</span>
                <span>
                  {lang === "pt" ? group.namePt : group.nameEn} ({group.projectIds.length})
                </span>
              </button>
            )
          })}
        </div>

        {/* Grade compacta e legível */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleProjects.map((project) => {
            const group = getGroupForProject(project.id)
            const hasImage = Boolean(project.image)
            return (
              <Card
                key={project.id}
                className="overflow-hidden border border-border bg-card flex flex-col hover:border-[var(--border-strong)] transition"
              >
                <button
                  type="button"
                  onClick={() => onOpenModal(project)}
                  className="w-full block text-left cursor-pointer border-b border-border bg-[var(--surface-alt)] group overflow-hidden"
                >
                  {!hasImage ? (
                    <div className="h-[175px] p-5 flex flex-col items-center justify-center text-center gap-2.5">
                      <div
                        className="size-14 p-3 rounded-xl border border-[var(--api-accent-border)] bg-background/85 text-foreground flex items-center justify-center group-hover:scale-105 transition"
                        style={{ "--piece-accent": "var(--api-accent)" } as CSSProperties}
                      >
                        <ChessPieceIcon symbol={project.pieceSymbol} variant="tech" />
                      </div>
                      <span className="font-code text-[10.5px] text-muted-foreground line-clamp-2 max-w-sm">
                        {project.formula ?? project.motto}
                      </span>
                    </div>
                  ) : project.layout === "mobile" ? (
                    <div className="h-[175px] px-4 flex items-center justify-center gap-2.5">
                      {project.screens.slice(0, 3).map((screen) => (
                        <div
                          key={screen.caption}
                          className="h-[148px] aspect-[9/19.5] rounded-lg overflow-hidden border border-[var(--border-strong)] bg-background"
                        >
                          <img
                            src={screen.image ?? project.image}
                            alt={screen.caption}
                            width={472}
                            height={1024}
                            loading="lazy"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-[175px] w-full overflow-hidden bg-background">
                      <img
                        src={project.image}
                        alt={project.title}
                        width={1440}
                        height={900}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition duration-300"
                      />
                    </div>
                  )}
                </button>

                <div className="p-5 flex-1 flex flex-col gap-3">
                  <div className="space-y-1">
                    <div className="font-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--brand-accent)]">
                      {group.pieceSym} · {lang === "pt" ? group.namePt : group.nameEn}
                    </div>
                    <h3 className="font-display font-bold text-lg leading-tight text-foreground">
                      {project.fullTitle ?? project.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 pt-0.5">
                      {project.challenge}
                    </p>
                  </div>

                  <ProjectTechBadges project={project} limit={5} className="mt-auto" />

                  <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 font-code text-[11px]">
                    <div className="flex items-center gap-3">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--brand-accent)] font-bold hover:underline underline-offset-4"
                        >
                          {t.panel_demo}
                        </a>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground transition"
                        >
                          {t.panel_github}
                        </a>
                      )}
                      {!project.demo && !project.repo && (
                        <span className="text-[var(--ink-faint)]">API Keys · Privado</span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onShowOnBoard(project)}
                        className="text-[var(--ink-faint)] hover:text-foreground transition cursor-pointer"
                      >
                        {t.btn_see_board}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenModal(project)}
                        className="text-foreground hover:text-[var(--brand-accent)] font-bold transition cursor-pointer"
                      >
                        {t.btn_full_notes}
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </PanelShell>
  )
}
