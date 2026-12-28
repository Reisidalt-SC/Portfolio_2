// Contêiner das gavetas: deixa espaço à esquerda para o menu dockado no Desktop e rola livre acima da cápsula no Mobile

import { useEffect, type ReactNode } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PanelShellProps {
  title: string
  subtitle: string
  closeLabel: string
  onClose: () => void
  children: ReactNode
}

export default function PanelShell({
  title,
  subtitle,
  closeLabel,
  onClose,
  children,
}: PanelShellProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  return (
    <div
      role="region"
      aria-label={title}
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop clicável com fade suave no desktop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="drawer-backdrop-animate hidden lg:block fixed inset-0 bg-black/55 backdrop-blur-[3px]"
      />

      {/* Painel principal: no Desktop reserva 232px livres à esquerda para o menu dockado (zero sobreposição!) */}
      <div className="drawer-panel-animate relative z-10 w-full lg:w-[calc(100vw-232px)] lg:max-w-[1140px] h-full bg-background lg:border-l border-border flex flex-col shadow-2xl">
        <div className="px-5 sm:px-8 py-4 sm:py-5 border-b border-border bg-[var(--surface-alt)] flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1 min-w-0">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-foreground leading-tight">
              {title}
            </h2>
            <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            aria-label={closeLabel}
            className="hidden lg:inline-flex h-8 px-3 border-[var(--border-strong)] bg-card font-code text-[11px] gap-1.5 cursor-pointer shrink-0"
          >
            <X className="size-3.5" />
            <span>{closeLabel}</span>
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-8 pt-6 pb-24 lg:pb-8">
          {children}
        </div>
      </div>
    </div>
  )
}
