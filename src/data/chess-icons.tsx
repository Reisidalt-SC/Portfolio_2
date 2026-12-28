// Conjuntos de ícones SVG minimalistas das peças de xadrez (rúnico e tecnológico)

import type { CSSProperties } from "react"

export type ChessPieceType = "king" | "queen" | "rook" | "bishop" | "knight" | "pawn"
export type ChessIconStyle = "runic" | "tech"

const SYM_TO_TYPE: Record<string, ChessPieceType> = {
  "♔": "king", "♚": "king",
  "♕": "queen", "♛": "queen",
  "♖": "rook", "♜": "rook",
  "♗": "bishop", "♝": "bishop",
  "♘": "knight", "♞": "knight",
  "♙": "pawn", "♟": "pawn",
}

interface ChessPieceIconProps {
  symbol: string
  variant?: ChessIconStyle
  className?: string
  style?: CSSProperties
}

export function ChessPieceIcon({
  symbol,
  variant = "runic",
  className = "w-full h-full",
  style,
}: ChessPieceIconProps) {
  const type = SYM_TO_TYPE[symbol] ?? "pawn"

  if (variant === "tech") {
    switch (type) {
      case "king":
        return (
          <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
            <path d="M32 6V17M26.5 11.5H37.5" stroke="var(--piece-accent, currentColor)" strokeWidth="3.2" strokeLinecap="square" />
            <path d="M27 20.5C21.5 20.5 20 23.8 20 28C20 31.4 18 33.5 15 33.5C18 33.5 20 35.6 20 39C20 43.2 21.5 46.5 27 46.5" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M37 20.5C42.5 20.5 44 23.8 44 28C44 31.4 46 33.5 49 33.5C46 33.5 44 35.6 44 39C44 43.2 42.5 46.5 37 46.5" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="33.5" r="2.2" fill="var(--piece-accent, currentColor)" />
            <path d="M16 54H48" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
          </svg>
        )
      case "queen":
        return (
          <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
            <path d="M32 8C32 19.5 35 22.5 43.5 22.5C35 22.5 32 25.5 32 37C32 25.5 29 22.5 20.5 22.5C29 22.5 32 19.5 32 8Z" fill="var(--piece-accent, currentColor)" />
            <circle cx="13" cy="15.5" r="2.3" fill="currentColor" />
            <circle cx="51" cy="15.5" r="2.3" fill="currentColor" />
            <path d="M21 47L13.5 22L22.5 33" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M43 47L50.5 22L41.5 33" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 54H48" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
          </svg>
        )
      case "rook":
        return (
          <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
            <path d="M24 14H15.5V47H24" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="miter" strokeLinecap="square" />
            <path d="M40 14H48.5V47H40" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="miter" strokeLinecap="square" />
            <path d="M32 12.3V22.5" stroke="var(--piece-accent, currentColor)" strokeWidth="5" strokeLinecap="butt" />
            <path d="M15.5 54H48.5" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
          </svg>
        )
      case "bishop":
        return (
          <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
            <circle cx="32" cy="11" r="3.1" fill="currentColor" />
            <path d="M27.5 19.5L16 32.5L25 46.5" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M36.5 19.5L48 32.5L39 46.5" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M36.5 22.5L27.5 43.5" stroke="var(--piece-accent, currentColor)" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M16 54H48" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
          </svg>
        )
      case "knight":
        return (
          <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
            <path d="M19 47V25C19 16 24.5 11.5 31.5 11.5L34 8L49.5 23L41 31.5" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" strokeLinecap="butt" />
            <path d="M25.5 47V20.5H39.5" stroke="var(--piece-accent, currentColor)" strokeWidth="3" strokeLinejoin="miter" strokeLinecap="butt" />
            <path d="M37.5 47C33 41 31.5 34.5 31.5 26.5H39.5" stroke="var(--piece-accent, currentColor)" strokeWidth="3" strokeLinejoin="miter" strokeLinecap="butt" />
            <path d="M16 54H48" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
          </svg>
        )
      default:
        return (
          <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
            <circle cx="32" cy="17.5" r="5.6" stroke="currentColor" strokeWidth="3.2" />
            <path d="M20.5 46.5L32 29.5L43.5 46.5" stroke="var(--piece-accent, currentColor)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 54H46" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
          </svg>
        )
    }
  }

  switch (type) {
    case "king":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
          <path d="M32 5L34.3 12L32 19L29.7 12Z" fill="var(--piece-accent, currentColor)" />
          <path d="M24 12L32 10.1L40 12L32 13.9Z" fill="var(--piece-accent, currentColor)" />
          <path d="M21 47L13 22L25 27L32 19.5L39 27L51 22L43 47" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" strokeLinecap="butt" />
          <path d="M32 29.5L34 36.5L32 43.5L30 36.5Z" fill="var(--piece-accent, currentColor)" />
          <path d="M16 54H48" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
        </svg>
      )
    case "queen":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
          <path d="M32 5.5L34.6 9L32 12.5L29.4 9Z" fill="var(--piece-accent, currentColor)" />
          <path d="M12.5 13.5L14.5 16L12.5 18.5L10.5 16Z" fill="var(--piece-accent, currentColor)" />
          <path d="M51.5 13.5L53.5 16L51.5 18.5L49.5 16Z" fill="var(--piece-accent, currentColor)" />
          <path d="M21 47L13 21.5L24.5 31.5L32 15.5L39.5 31.5L51 21.5L43 47" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" strokeLinecap="butt" />
          <path d="M16 54H48" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
        </svg>
      )
    case "rook":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
          <path d="M21 47V29L15.5 23.5V12.5H23.5V19H28.5V12.5H35.5V19H40.5V12.5H48.5V23.5L43 29V47" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" strokeLinecap="butt" />
          <path d="M32 28.5L34.3 36L32 43.5L29.7 36Z" fill="var(--piece-accent, currentColor)" />
          <path d="M16 54H48" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
        </svg>
      )
    case "bishop":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
          <path d="M32 6L35 10L32 14L29 10Z" fill="var(--piece-accent, currentColor)" />
          <path d="M39.5 21.5C37.6 19.3 35.1 17.4 32 15.8C21 21.8 17.5 33 21 47H43C45 39.5 44.5 32 42 26.5" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" strokeLinecap="butt" />
          <path d="M43 24.5L30 35.5" stroke="var(--piece-accent, currentColor)" strokeWidth="3.2" strokeLinecap="butt" />
          <path d="M16 54H48" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
        </svg>
      )
    case "knight":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
          <path d="M22 47C21 39 24.5 34.5 29 31.5L22.5 30.5L16.5 34L13 29.5L22.5 17.5L25 9.5L31 15" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" strokeLinecap="butt" />
          <path d="M33.5 13.8C44.8 18.2 47.6 31 43.5 47H29" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" strokeLinecap="butt" />
          <path d="M34 21C39.6 25 40.4 33.2 36.5 41.5" stroke="var(--piece-accent, currentColor)" strokeWidth="3" strokeLinecap="butt" />
          <path d="M21.8 22.8L25.8 21.4L24.6 24.4Z" fill="var(--piece-accent, currentColor)" />
          <path d="M16 54H48" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} style={style} aria-hidden="true">
          <path d="M32 13L40 21L32 29L24 21Z" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" />
          <path d="M32 18.8L34.2 21L32 23.2L29.8 21Z" fill="var(--piece-accent, currentColor)" />
          <path d="M20 47L28.5 32.5H35.5L44 47" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="miter" strokeLinecap="butt" />
          <path d="M18 54H46" stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" />
        </svg>
      )
  }
}
