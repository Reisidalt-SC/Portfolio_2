// Gaveta de Contato Direto (canais imediatos + formulário pronto para integração futura)

import { useState, type FormEvent } from "react"
import { Copy, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MESA_I18N, type Lang } from "@/data/mesa-i18n"
import PanelShell from "./panel-shell"

interface ContactDrawerProps {
  lang: Lang
  onClose: () => void
  onCopyEmail: () => void
  onNotify: (msg: string) => void
}

export default function ContactDrawer({
  lang,
  onClose,
  onCopyEmail,
  onNotify,
}: ContactDrawerProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const t = MESA_I18N[lang]

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setName("")
    setEmail("")
    setMessage("")
    onNotify(
      lang === "pt"
        ? "Mensagem enviada! Obrigado pelo contato."
        : "Message sent! Thanks for reaching out."
    )
  }

  return (
    <PanelShell
      title={t.drawer_contact_title}
      subtitle={t.drawer_contact_sub}
      closeLabel={t.btn_close}
      onClose={onClose}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-4xl items-start">
        {/* Canais diretos */}
        <div className="lg:col-span-5 space-y-3">
          <Card className="p-4 border-border bg-card space-y-2">
            <div className="font-code text-[10.5px] uppercase tracking-wider text-[var(--ink-faint)]">
              E-mail
            </div>
            <div className="font-code text-xs font-semibold text-foreground break-all">
              reisidaltsantanacouto@gmail.com
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onCopyEmail}
                className="h-8 px-3 font-code text-[11px] border-[var(--border-strong)] cursor-pointer gap-1.5"
              >
                <Copy className="size-3.5" />
                <span>{t.contact_copy}</span>
              </Button>
              <a
                href="mailto:reisidaltsantanacouto@gmail.com"
                className="h-8 px-3 rounded-md border border-border bg-background hover:border-[var(--brand-accent)] font-code text-[11px] text-foreground inline-flex items-center gap-1.5 transition"
              >
                <span>mailto ↗</span>
              </a>
            </div>
          </Card>

          <Card className="p-4 border-border bg-card space-y-2.5">
            <div className="font-code text-[10.5px] uppercase tracking-wider text-[var(--ink-faint)]">
              {lang === "pt" ? "Perfis" : "Links"}
            </div>
            <div className="flex flex-col gap-2 font-code text-xs">
              <a
                href="https://github.com/Reisidalt-SC"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2 rounded-lg border border-border hover:border-[var(--accent-border)] hover:text-[var(--brand-accent)] transition"
              >
                <span>GitHub · Reisidalt-SC</span>
                <ExternalLink className="size-3.5 opacity-70" />
              </a>
              <a
                href="https://www.linkedin.com/in/reisidalt-santana-couto/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2 rounded-lg border border-border hover:border-[var(--accent-border)] hover:text-[var(--brand-accent)] transition"
              >
                <span>LinkedIn · Reisidalt Santana</span>
                <ExternalLink className="size-3.5 opacity-70" />
              </a>
            </div>
          </Card>
        </div>

        {/* Formulário de contato por e-mail */}
        <Card className="lg:col-span-7 p-5 sm:p-6 border-border bg-card space-y-4">
          <div className="space-y-1">
            <div className="font-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--brand-accent)]">
              {lang === "pt" ? "// contato_por_email" : "// email_contact"}
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {t.contact_form_note}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === "pt" ? "NOME" : "NAME"}
            />
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-MAIL"
            />
            <Textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={lang === "pt" ? "MENSAGEM" : "MESSAGE"}
            />
            <div className="flex justify-end">
              <Button
                type="submit"
                variant="default"
                size="lg"
                className="h-10 px-7 rounded-md font-code text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                {t.contact_send}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </PanelShell>
  )
}
