// Envio real de e-mail via FormSubmit (AJAX) sem necessidade de back-end nem chaves privadas

const DEFAULT_ENDPOINT = "https://formsubmit.co/ajax/reisidaltsantanacouto@gmail.com"

export interface ContactEmailPayload {
  name: string
  email: string
  message: string
  honeypot?: string
  source: string
}

export class ContactActivationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "ContactActivationError"
  }
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  // Se o campo invisível (honeypot) foi preenchido por um bot, ignora silenciosamente
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || DEFAULT_ENDPOINT
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), 15000)

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      referrerPolicy: "strict-origin-when-cross-origin",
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
        _url: window.location.href,
        _honey: "",
      }),
      signal: controller.signal,
    })

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string
      message?: string
    } | null

    const serverMsg = data?.message ?? ""
    if (/activat/i.test(serverMsg)) {
      throw new ContactActivationError(serverMsg)
    }

    if (!response.ok || data?.success === false || data?.success === "false") {
      throw new Error(serverMsg || "Falha ao enviar mensagem")
    }
  } finally {
    window.clearTimeout(timeoutId)
  }
}
