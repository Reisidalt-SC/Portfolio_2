// Envio real de e-mail via FormSubmit (AJAX) sem necessidade de back-end nem chaves privadas

const DEFAULT_ENDPOINT = "https://formsubmit.co/ajax/reisidaltsantanacouto@gmail.com"

export interface ContactEmailPayload {
  name: string
  email: string
  message: string
  honeypot?: string
  source: string
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  // Se o campo invisível (honeypot) foi preenchido por um bot, ignora silenciosamente
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || DEFAULT_ENDPOINT
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), 12000)

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        message: payload.message.trim(),
        _subject: `Novo contato (${payload.source}) — ${payload.name.trim()}`,
        _template: "table",
        _captcha: "false",
        _honey: "",
      }),
      signal: controller.signal,
    })

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string
      message?: string
    } | null

    if (!response.ok || data?.success === false || data?.success === "false") {
      throw new Error(data?.message || "Falha ao enviar mensagem")
    }
  } finally {
    window.clearTimeout(timeoutId)
  }
}
