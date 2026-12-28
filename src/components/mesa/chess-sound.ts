// Sintetizador de efeitos sonoros do xadrez usando Web Audio API (sem arquivos externos)
// - Estilo "runic": mármore, pedra talhada, ressonância mineral e sinos rúnicos
// - Estilo "tech": cliques magnéticos, pulsos digitais limpos e alertas táticos

import type { ChessIconStyle } from "@/data/chess-icons"
import type { PieceKind } from "./chess-engine"

export type ChessSoundEvent =
  | "select"
  | "move"
  | "capture"
  | "castle"
  | "check"
  | "win"
  | "lose"
  | "draw"

// Peso acústico de cada peça (peças maiores soam mais graves e imponentes)
const PIECE_PITCH_FACTOR: Record<PieceKind, number> = {
  p: 1.24, // Peão: leve e rápido
  n: 1.06, // Cavalo: ágil com toque duplo sutil
  b: 1.12, // Bispo: cristalino / diagonal
  r: 0.84, // Torre: pesada e firme
  q: 0.92, // Dama: encorpada e harmônica
  k: 0.76, // Rei: grave e solene
}

let sharedAudioCtx: AudioContext | null = null
let cachedNoiseBuffer: AudioBuffer | null = null

// Cria ou retoma o AudioContext apenas após interação do usuário
function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null

  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx()
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {})
  }
  return sharedAudioCtx
}

// Gera um buffer curto de ruído branco usado para simular o impacto de pedra/mármore e cliques
function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer
  }
  const length = Math.floor(ctx.sampleRate * 0.25)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1
  }
  cachedNoiseBuffer = buffer
  return buffer
}

// Impacto seco de mármore / pedra com filtro passa-banda
function playMarbleTap(
  ctx: AudioContext,
  startTime: number,
  pitchFactor: number,
  volume: number,
  decay = 0.085
) {
  // 1) Ruído filtrado simulando o contato físico da peça de mármore no tabuleiro
  const noise = ctx.createBufferSource()
  noise.buffer = getNoiseBuffer(ctx)

  const filter = ctx.createBiquadFilter()
  filter.type = "bandpass"
  filter.frequency.setValueAtTime(1150 * pitchFactor, startTime)
  filter.Q.setValueAtTime(2.6, startTime)

  const noiseGain = ctx.createGain()
  noiseGain.gain.setValueAtTime(0.0001, startTime)
  noiseGain.gain.exponentialRampToValueAtTime(volume, startTime + 0.004)
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, startTime + decay)

  noise.connect(filter)
  filter.connect(noiseGain)
  noiseGain.connect(ctx.destination)
  noise.start(startTime)
  noise.stop(startTime + decay + 0.02)

  // 2) Corpo grave da pedra assentando na casa
  const body = ctx.createOscillator()
  body.type = "triangle"
  body.frequency.setValueAtTime(210 * pitchFactor, startTime)
  body.frequency.exponentialRampToValueAtTime(92 * pitchFactor, startTime + decay)

  const bodyGain = ctx.createGain()
  bodyGain.gain.setValueAtTime(0.0001, startTime)
  bodyGain.gain.exponentialRampToValueAtTime(volume * 0.72, startTime + 0.005)
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, startTime + decay * 1.15)

  body.connect(bodyGain)
  bodyGain.connect(ctx.destination)
  body.start(startTime)
  body.stop(startTime + decay * 1.25)
}

// Ressonância rúnica sutil (harmônico mineral / sino suave)
function playRuneShimmer(
  ctx: AudioContext,
  startTime: number,
  freq: number,
  volume: number,
  duration: number
) {
  const osc = ctx.createOscillator()
  osc.type = "sine"
  osc.frequency.setValueAtTime(freq, startTime)

  const overtone = ctx.createOscillator()
  overtone.type = "triangle"
  overtone.frequency.setValueAtTime(freq * 1.498, startTime) // quinta justa suave

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

  const overGain = ctx.createGain()
  overGain.gain.setValueAtTime(volume * 0.28, startTime)

  osc.connect(gain)
  overtone.connect(overGain)
  overGain.connect(gain)
  gain.connect(ctx.destination)

  osc.start(startTime)
  overtone.start(startTime)
  osc.stop(startTime + duration + 0.02)
  overtone.stop(startTime + duration + 0.02)
}

// Pulso tecnológico limpo (encaixe magnético + tom digital curto)
function playTechPulse(
  ctx: AudioContext,
  startTime: number,
  freqStart: number,
  freqEnd: number,
  volume: number,
  duration: number,
  type: OscillatorType = "sine"
) {
  const osc = ctx.createOscillator()
  osc.type = type
  osc.frequency.setValueAtTime(freqStart, startTime)
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startTime + duration)

  const filter = ctx.createBiquadFilter()
  filter.type = "lowpass"
  filter.frequency.setValueAtTime(3400, startTime)

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.005)
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

  osc.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)

  osc.start(startTime)
  osc.stop(startTime + duration + 0.02)
}

// Dispara o efeito sonoro adequado ao estilo da peça ("runic" ou "tech"), tipo de peça e evento
export function playChessSound(
  event: ChessSoundEvent,
  variant: ChessIconStyle,
  pieceKind: PieceKind = "p"
) {
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    const now = ctx.currentTime
    const pitch = PIECE_PITCH_FACTOR[pieceKind] ?? 1

    if (variant === "runic") {
      // === SONS RÚNICOS (Mármore, pedra talhada e harmônicos de runas) ===
      switch (event) {
        case "select":
          playMarbleTap(ctx, now, pitch * 1.15, 0.075, 0.045)
          return

        case "move":
          if (pieceKind === "n") {
            // Cavalo: salto em dois toques sutis no mármore
            playMarbleTap(ctx, now, pitch * 1.1, 0.08, 0.05)
            playMarbleTap(ctx, now + 0.058, pitch * 0.96, 0.16, 0.095)
          } else {
            playMarbleTap(ctx, now, pitch, 0.17, 0.1)
          }
          // Peças nobres (Bispo, Dama, Rei) ganham leve brilho rúnico
          if (pieceKind === "b" || pieceKind === "q" || pieceKind === "k") {
            playRuneShimmer(ctx, now + 0.01, 520 * pitch, 0.032, 0.22)
          }
          return

        case "capture":
          // Choque forte de pedra contra pedra + estalo mineral
          playMarbleTap(ctx, now, pitch * 0.85, 0.22, 0.07)
          playMarbleTap(ctx, now + 0.045, pitch * 1.25, 0.19, 0.12)
          playRuneShimmer(ctx, now + 0.02, 340 * pitch, 0.055, 0.28)
          return

        case "castle":
          // Roque: rei assentando no mármore seguido da torre pesada
          playMarbleTap(ctx, now, 0.78, 0.17, 0.095)
          playMarbleTap(ctx, now + 0.115, 0.88, 0.19, 0.11)
          playRuneShimmer(ctx, now + 0.05, 440, 0.04, 0.28)
          return

        case "check":
          // Xeque: impacto de pedra + sino rúnico tenso de alerta
          playMarbleTap(ctx, now, 0.85, 0.2, 0.1)
          playRuneShimmer(ctx, now + 0.02, 622.25, 0.09, 0.42) // Ré#5
          playRuneShimmer(ctx, now + 0.11, 587.33, 0.075, 0.46) // Ré5 (intervalo tenso)
          return

        case "win":
          // Vitória rúnica: acorde ascendente de sinos de pedra
          playRuneShimmer(ctx, now, 440, 0.08, 0.45)
          playRuneShimmer(ctx, now + 0.11, 554.37, 0.08, 0.5)
          playRuneShimmer(ctx, now + 0.22, 659.25, 0.095, 0.7)
          return

        case "lose":
          // Derrota rúnica: sino grave descendente
          playRuneShimmer(ctx, now, 392, 0.08, 0.45)
          playRuneShimmer(ctx, now + 0.15, 311.13, 0.08, 0.65)
          return

        case "draw":
          playRuneShimmer(ctx, now, 440, 0.06, 0.35)
          playRuneShimmer(ctx, now + 0.14, 493.88, 0.06, 0.45)
          return
      }
    }

    // === SONS TECH (Cliques magnéticos, circuitos e sinais digitais limpos) ===
    switch (event) {
      case "select":
        playTechPulse(ctx, now, 760 * pitch, 980 * pitch, 0.05, 0.04, "sine")
        return

      case "move":
        if (pieceKind === "n") {
          // Cavalo Tech: salto binário em dois pulsos rápidos
          playTechPulse(ctx, now, 420, 620, 0.065, 0.045, "triangle")
          playTechPulse(ctx, now + 0.055, 680, 480, 0.09, 0.075, "sine")
        } else {
          // Encaixe magnético grave + sinal limpo proporcional à peça
          playTechPulse(ctx, now, 180 * pitch, 85 * pitch, 0.11, 0.065, "triangle")
          playTechPulse(ctx, now + 0.008, 560 * pitch, 420 * pitch, 0.065, 0.075, "sine")
        }
        return

      case "capture":
        // Captura Tech: bloqueio de alvo + corte digital rápido
        playTechPulse(ctx, now, 880 * pitch, 240, 0.12, 0.095, "sawtooth")
        playTechPulse(ctx, now + 0.03, 190, 65, 0.15, 0.11, "triangle")
        return

      case "castle":
        // Roque Tech: travamento duplo sincronizado
        playTechPulse(ctx, now, 340, 520, 0.085, 0.07, "triangle")
        playTechPulse(ctx, now + 0.095, 520, 780, 0.095, 0.09, "sine")
        return

      case "check":
        // Xeque Tech: duplo ping tático de alerta
        playTechPulse(ctx, now, 880, 960, 0.095, 0.08, "square")
        playTechPulse(ctx, now + 0.11, 1174.66, 987.77, 0.1, 0.15, "triangle")
        return

      case "win":
        // Vitória Tech: arpejo futurista ascendente
        playTechPulse(ctx, now, 523.25, 523.25, 0.08, 0.18, "triangle")
        playTechPulse(ctx, now + 0.1, 659.25, 659.25, 0.08, 0.2, "triangle")
        playTechPulse(ctx, now + 0.2, 783.99, 1046.5, 0.095, 0.34, "sine")
        return

      case "lose":
        // Derrota Tech: desligamento descendente
        playTechPulse(ctx, now, 440, 329.63, 0.085, 0.2, "sawtooth")
        playTechPulse(ctx, now + 0.16, 311.13, 196, 0.09, 0.34, "triangle")
        return

      case "draw":
        playTechPulse(ctx, now, 523.25, 523.25, 0.065, 0.18, "sine")
        playTechPulse(ctx, now + 0.13, 587.33, 587.33, 0.065, 0.24, "sine")
        return
    }
  } catch {
    // Ignora caso o navegador bloqueie áudio antes de interação
  }
}
