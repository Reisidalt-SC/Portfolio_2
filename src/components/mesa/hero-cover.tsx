// Capa Hero de visualização única: limpa, clicável em toda a área, com seta em V (sem traço) piscando na base

import { useEffect } from "react"
import { ChevronDown } from "lucide-react"
import { MESA_I18N, type Lang } from "@/data/mesa-i18n"

interface HeroCoverProps {
  lang: Lang
  isRevealed: boolean
  onEnterMesa: () => void
}

export default function HeroCover({ lang, isRevealed, onEnterMesa }: HeroCoverProps) {
  const t = MESA_I18N[lang]

  // Permite abrir a capa também com Enter, Espaço ou primeiro scroll para baixo
  useEffect(() => {
    if (isRevealed) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
        event.preventDefault()
        onEnterMesa()
      }
    }

    function handleWheel(event: WheelEvent) {
      if (event.deltaY > 18) {
        onEnterMesa()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("wheel", handleWheel, { passive: true })
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("wheel", handleWheel)
    }
  }, [isRevealed, onEnterMesa])

  return (
    <section
      aria-label={lang === "pt" ? "Capa de entrada do portfólio" : "Portfolio entrance cover"}
      aria-hidden={isRevealed}
      onClick={onEnterMesa}
      className={`hero-cover-layer cursor-pointer ${isRevealed ? "is-revealed" : ""}`}
    >
      {/* Fundo quadriculado diagonal animado a 60fps */}
      <div className="hero-cover-bg" aria-hidden="true">
        <div className="hero-cover-grid" />
      </div>

      {/* Cantoneiras editoriais discretas */}
      <div className="hero-corner top-10 left-8 sm:left-14 border-t border-l hidden sm:block" />
      <div className="hero-corner bottom-10 right-8 sm:right-14 border-b border-r hidden sm:block" />

      {/* Monograma sutil no topo da capa */}
      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-6 sm:px-10 pt-6 flex items-center justify-between">
        <span className="font-code text-sm sm:text-base font-bold tracking-tight text-foreground">
          rs<span className="text-[var(--brand-accent)]">_</span>
        </span>
        <span className="inline-flex items-center gap-2 font-code text-[11px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-[var(--brand-accent)]" />
          <span>{t.status_open}</span>
        </span>
      </div>

      {/* Hero puro centralizado */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center my-auto flex flex-col items-center">
        <p className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.25rem] text-foreground tracking-tight leading-tight hero-stagger-1">
          {lang === "pt" ? "Olá, eu sou" : "Hi, I'm"}
        </p>

        <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-[4.65rem] leading-[1.04] tracking-tight text-[var(--brand-accent)] mt-2 hero-stagger-2">
          Reisidalt Santana
        </h1>

        <p className="font-display font-extrabold text-xl sm:text-3xl lg:text-[2.45rem] text-foreground tracking-tight leading-tight mt-2.5 hero-stagger-3">
          {lang === "pt" ? "Desenvolvedor Full Stack Júnior" : "Junior Full Stack Developer"}
        </p>

        <p className="max-w-xl mx-auto text-sm sm:text-[15px] leading-relaxed text-muted-foreground mt-4 hero-stagger-4">
          {t.intro}
        </p>
      </div>

      {/* Indicador minimalista na base: seta em V (sem traço) pulsando/piscando suavemente */}
      <div className="relative z-10 pb-9 sm:pb-11 flex flex-col items-center gap-2 hero-stagger-5">
        <span className="font-code text-[10.5px] uppercase tracking-[0.22em] text-[var(--ink-faint)]">
          {lang === "pt" ? "clique para abrir" : "click to enter"}
        </span>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onEnterMesa()
          }}
          tabIndex={isRevealed ? -1 : 0}
          aria-label={lang === "pt" ? "Abrir portfólio" : "Open portfolio"}
          className="hero-chevron-cue cursor-pointer"
        >
          <ChevronDown className="size-7 stroke-[2]" />
        </button>
      </div>
    </section>
  )
}
