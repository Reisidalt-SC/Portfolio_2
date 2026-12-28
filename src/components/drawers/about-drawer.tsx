// Gaveta de Sobre, Experiência no Setor Farmacêutico, Competências e Princípios de Engenharia

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { MESA_I18N, type Lang } from "@/data/mesa-i18n"
import PanelShell from "./panel-shell"

interface AboutDrawerProps {
  lang: Lang
  onClose: () => void
}

const SKILLS = {
  pt: [
    { title: "React & Front-end", items: "React 19 · Vite · React Router · React Hook Form · Axios" },
    { title: "JavaScript & TypeScript", items: "ES6+ · TypeScript · Lógica · Estruturas de Dados · DOM" },
    { title: "UI & Estilização", items: "Tailwind CSS · SCSS / Sass · shadcn/ui · HTML5 · CSS3" },
    { title: "Node.js & APIs REST", items: "Node.js · Express 5 · Sequelize ORM · JWT · Zod" },
    { title: "SQL & Análise de Dados", items: "MySQL · SQL · Python · Excel · Power BI / DAX" },
    { title: "Engenharia & Git", items: "Git · GitHub · GitHub Actions · Testes Automatizados · Inglês Técnico" },
  ],
  en: [
    { title: "React & Front-end", items: "React 19 · Vite · React Router · React Hook Form · Axios" },
    { title: "JavaScript & TypeScript", items: "ES6+ · TypeScript · Logic · Data Structures · DOM" },
    { title: "UI & Styling", items: "Tailwind CSS · SCSS / Sass · shadcn/ui · HTML5 · CSS3" },
    { title: "Node.js & REST APIs", items: "Node.js · Express 5 · Sequelize ORM · JWT · Zod" },
    { title: "SQL & Data Analysis", items: "MySQL · SQL · Python · Excel · Power BI / DAX" },
    { title: "Engineering & Git", items: "Git · GitHub · GitHub Actions · Automated Testing · Technical English" },
  ],
} as const

const PILLARS = {
  pt: [
    {
      index: "01",
      title: "Arquitetura & Clareza",
      desc: "Código legível, tipagem rigorosa em TypeScript e separação limpa entre interface, regras de negócio e persistência.",
    },
    {
      index: "02",
      title: "Planejamento & Visão Sistêmica",
      desc: "Mapeio requisitos, cenários de borda e trade-offs de arquitetura e desempenho antes da implementação, garantindo entregas previsíveis.",
    },
    {
      index: "03",
      title: "Orientação a Dados",
      desc: "Modelagem relacional em SQL/MySQL, integridade de registros e análise prática com Python, Excel e Power BI.",
    },
    {
      index: "04",
      title: "Formação & Evolução Contínua",
      desc: "Bacharelado em Engenharia de Software (UniCesumar, 2024–2029), projetos em produção e inglês técnico para documentação.",
    },
  ],
  en: [
    {
      index: "01",
      title: "Architecture & Clarity",
      desc: "Readable code, strict TypeScript typing, and clean separation between UI, business rules, and data persistence.",
    },
    {
      index: "02",
      title: "Planning & Systems Thinking",
      desc: "I map requirements, edge cases, and architectural or performance trade-offs before implementation for predictable delivery.",
    },
    {
      index: "03",
      title: "Data-Driven Mindset",
      desc: "Relational modeling with SQL/MySQL, data integrity checks, and practical analysis using Python, Excel, and Power BI.",
    },
    {
      index: "04",
      title: "Continuous Growth",
      desc: "B.Sc. in Software Engineering (UniCesumar, 2024–2029), shipped projects, and technical English for documentation.",
    },
  ],
} as const

export default function AboutDrawer({ lang, onClose }: AboutDrawerProps) {
  const t = MESA_I18N[lang]

  return (
    <PanelShell
      title={t.drawer_about_title}
      subtitle={t.drawer_about_sub}
      closeLabel={t.btn_close}
      onClose={onClose}
    >
      <div className="space-y-8 max-w-4xl">
        {/* Perfil + Destaque de experiência no setor farmacêutico */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="size-16 rounded-2xl border border-[var(--border-strong)] bg-card">
                <AvatarFallback className="rounded-2xl bg-card font-code text-xl font-bold text-foreground">
                  RS<span className="text-[var(--brand-accent)]">_</span>
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-code text-[11px] uppercase tracking-wider text-[var(--brand-accent)]">
                  {lang === "pt" ? "// sobre_mim" : "// about_me"}
                </div>
                <h3 className="font-display font-extrabold text-xl text-foreground">
                  Reisidalt Santana
                </h3>
                <p className="font-code text-xs text-[var(--ink-faint)]">
                  {lang === "pt"
                    ? "São Luís, MA · Engenharia de Software"
                    : "São Luís, MA · Software Engineering"}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.intro}</p>
          </div>

          <Card className="md:col-span-6 p-5 border-[var(--accent-border)] bg-[var(--accent-soft)] space-y-2">
            <div className="font-code text-[11px] font-bold uppercase tracking-wider text-[var(--brand-accent)]">
              {t.pharma_eyebrow}
            </div>
            <h4 className="font-display font-bold text-base text-foreground">
              {t.pharma_title}
            </h4>
            <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
              {t.pharma_desc}
            </p>
          </Card>
        </div>

        <Separator />

        {/* Competências técnicas */}
        <div className="space-y-4">
          <div className="font-code text-xs uppercase tracking-wider text-[var(--brand-accent)] font-semibold">
            {lang === "pt" ? "// competências" : "// technical_skills"}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILLS[lang].map((skill) => (
              <div key={skill.title} className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                <h4 className="font-display font-bold text-base text-foreground">{skill.title}</h4>
                <p className="font-code text-[11.5px] text-muted-foreground leading-relaxed">
                  {skill.items}
                </p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Princípios de Engenharia */}
        <div className="space-y-4">
          <div className="font-code text-xs uppercase tracking-wider text-[var(--brand-accent)] font-semibold">
            {lang === "pt" ? "// principios_de_engenharia" : "// engineering_principles"}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS[lang].map((pillar) => (
              <div key={pillar.index} className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-code text-xs font-bold text-[var(--brand-accent)]">
                    {pillar.index}
                  </span>
                  <h4 className="font-display font-bold text-sm text-foreground">{pillar.title}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PanelShell>
  )
}
