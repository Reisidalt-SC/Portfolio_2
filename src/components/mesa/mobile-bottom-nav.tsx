// Cápsula flutuante na base do Mobile (< 1024px) com a mesma estética do menu Desktop (sem menu superior)

import { Moon, Sun } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { MESA_I18N, type Lang } from "@/data/mesa-i18n"
import { cn } from "@/lib/utils"
import type { ActivePanel } from "./floating-nav"

interface MobileBottomNavProps {
  theme: "dark" | "light"
  lang: Lang
  activePanel: ActivePanel
  onSelectPanel: (panel: ActivePanel) => void
  onToggleTheme: () => void
  onToggleLang: () => void
}

export default function MobileBottomNav({
  theme,
  lang,
  activePanel,
  onSelectPanel,
  onToggleTheme,
  onToggleLang,
}: MobileBottomNavProps) {
  const t = MESA_I18N[lang]

  const items: Array<{ id: ActivePanel; label: string }> = [
    { id: "mesa", label: t.nav_mesa },
    { id: "projects", label: t.nav_projects },
    { id: "about", label: lang === "pt" ? "Sobre" : "About" },
    { id: "contact", label: t.nav_contact },
  ]

  return (
    <div className="lg:hidden fixed bottom-3.5 left-1/2 -translate-x-1/2 z-[60] max-w-[calc(100vw-16px)]">
      <nav
        aria-label={lang === "pt" ? "Navegação mobile" : "Mobile navigation"}
        className="mesa-pill-bar inline-flex items-center gap-0.5 px-2 py-1.5"
      >
        <div className="inline-flex items-center gap-0.5">
          {items.map((item) => {
            const isActive = activePanel === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPanel(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "mesa-pill-link px-2.5! py-1.5! text-[9.5px]! tracking-[0.06em]!",
                  isActive && "active"
                )}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <Separator orientation="vertical" className="h-4 mx-1 bg-[var(--border-strong)]" />

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={lang === "pt" ? "Alternar tema" : "Toggle theme"}
          className="inline-flex items-center justify-center size-7 rounded-full text-muted-foreground hover:text-foreground transition cursor-pointer"
        >
          {theme === "dark" ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          aria-label={lang === "pt" ? "Alternar idioma" : "Switch language"}
          className="inline-flex items-center justify-center h-7 px-2 rounded-full font-code text-[9.5px] font-bold tracking-wider text-muted-foreground hover:text-foreground transition cursor-pointer"
        >
          {lang.toUpperCase()}
        </button>
      </nav>
    </div>
  )
}
