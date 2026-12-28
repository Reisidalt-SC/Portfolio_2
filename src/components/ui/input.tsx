import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex w-full border-0 border-b border-[var(--border-strong)] bg-transparent px-0.5 py-3 text-sm text-foreground placeholder:font-code placeholder:text-[11px] placeholder:tracking-[0.12em] placeholder:uppercase placeholder:text-muted-foreground/60 transition-colors outline-none focus:border-[var(--brand-accent)] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
