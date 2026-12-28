// Menu flutuante elegante exclusivo do Desktop: fica em cápsula no topo e desliza para a esquerda quando uma gaveta abre

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { MESA_I18N, type Lang } from "@/data/mesa-i18n"
import { cn } from "@/lib/utils"

export type ActivePanel = "mesa" | "projects" | "about" | "contact"

interface FloatingNavProps {
  theme: "dark" | "light"
  lang: Lang
  activePanel: ActivePanel
  onSelectPanel: (panel: ActivePanel) => void
  onToggleTheme: () => void
  onToggleLang: () => void
}

export default function FloatingNav({
  theme,
  lang,
  activePanel,
  onSelectPanel,
  onToggleTheme,
  onToggleLang,
}: FloatingNavProps) {
  const t = MESA_I18N[lang]
  const isDrawerOpen = activePanel !== "mesa"
  const themeLabel = theme === "dark" ? "Dark" : "Light"
  const langLabel = lang.toUpperCase()

  const navItems: Array<{ id: ActivePanel; label: string }> = [
    { id: "mesa", label: t.nav_mesa },
    { id: "projects", label: t.nav_projects },
    { id: "about", label: lang === "pt" ? "Sobre" : "About" },
    { id: "contact", label: t.nav_contact },
  ]

  return (
    <>
      {/* Cantos superiores discretos apenas no Desktop (status some suavemente quando uma gaveta abre) */}
      <div className="pointer-events-none hidden lg:flex fixed top-0 inset-x-0 z-40 max-w-[1680px] mx-auto px-8 pt-5 items-center justify-between">
        <button
          type="button"
          onClick={() => onSelectPanel("mesa")}
          className="pointer-events-auto font-code text-base font-bold tracking-tight text-foreground hover:text-[var(--brand-accent)] transition cursor-pointer"
        >
          rs<span className="text-[var(--brand-accent)]">_</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectPanel("contact")}
          className={cn(
            "pointer-events-auto inline-flex items-center gap-2 font-code text-[11px] text-muted-foreground hover:text-foreground transition-opacity duration-200 cursor-pointer",
            isDrawerOpen && "opacity-0 pointer-events-none"
          )}
        >
          <span className="size-1.5 rounded-full bg-[var(--brand-accent)]" />
          <span>{t.status_open}</span>
          <span className="opacity-70">↗</span>
        </button>
      </div>

      {/* Cápsula flutuante Desktop: topo central na Mesa, desloca suavemente para dock lateral esquerdo quando uma gaveta abre */}
      <div className={cn("mesa-pill-wrap hidden lg:block", isDrawerOpen && "is-docked-left")}>
        <nav
          aria-label={lang === "pt" ? "Navegação principal" : "Main navigation"}
          className={cn("mesa-pill-bar inline-flex", isDrawerOpen && "is-vertical")}
        >
          <div className={cn("flex gap-0.5", isDrawerOpen ? "flex-col w-full" : "flex-row items-center")}>
            {navItems.map((item) => {
              const isActive = item.id === activePanel
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPanel(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "mesa-pill-link",
                    isActive && "active",
                    isDrawerOpen && "w-full justify-between"
                  )}
                >
                  <span>{item.label}</span>
                  {isDrawerOpen && isActive && (
                    <span className="size-1.5 rounded-full bg-[var(--brand-accent)]" aria-hidden="true" />
                  )}
                </button>
              )
            })}
          </div>

          <Separator
            orientation={isDrawerOpen ? "horizontal" : "vertical"}
            className={cn(
              "bg-[var(--border-strong)]",
              isDrawerOpen ? "w-full my-1.5" : "h-4 mx-1"
            )}
          />

          <div className={cn("flex items-center gap-1", isDrawerOpen && "w-full justify-between px-1")}>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={onToggleTheme}
              title={lang === "pt" ? "Alternar Dark / Light" : "Toggle Dark / Light"}
              className="rounded-full font-code text-[10px] font-bold tracking-wider text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <span className="size-1.5 rounded-full bg-[var(--brand-accent)]" />
              <span>{themeLabel}</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={onToggleLang}
              title={lang === "pt" ? "Alternar PT / EN" : "Switch PT / EN"}
              className="rounded-full font-code text-[10px] font-bold tracking-wider text-muted-foreground hover:text-foreground cursor-pointer"
            >
              {langLabel}
            </Button>
          </div>
        </nav>
      </div>
    </>
  )
}
