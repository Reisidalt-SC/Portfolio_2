// Componente reutilizável de badges com destaque visual nas tecnologias principais (coreTechs)

import { Badge } from "@/components/ui/badge"
import { getOrderedTechs, isCoreTech, type ProjectItem } from "@/data/portfolio-data"
import { cn } from "@/lib/utils"

interface ProjectTechBadgesProps {
  project: ProjectItem
  limit?: number
  className?: string
}

export default function ProjectTechBadges({
  project,
  limit,
  className,
}: ProjectTechBadgesProps) {
  const ordered = getOrderedTechs(project)
  const visible = limit ? ordered.slice(0, limit) : ordered
  const extraCount = Math.max(0, ordered.length - visible.length)

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {visible.map((tech) => {
        const isCore = isCoreTech(project, tech)
        return (
          <Badge
            key={tech}
            variant="outline"
            className={cn(
              "font-code text-[10.5px] gap-1.5",
              isCore
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--brand-accent)] font-semibold"
                : "bg-background/60 text-muted-foreground"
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
      {extraCount > 0 && (
        <Badge variant="secondary" className="font-code text-[10.5px]">
          +{extraCount}
        </Badge>
      )}
    </div>
  )
}
