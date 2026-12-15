import type { ComponentType, ReactNode } from 'react'

export type Box = [number, number, number, number]
export type Tx = (en: string, ar: string) => string

// One illustration the teacher can show and point at. Parts are the things it can highlight:
// an element drawn with data-p="id", or a box in drawing units for drawings without ids.
export type SceneDef = {
  id: string
  en: string
  ar: string
  vb: Box
  parts: Record<string, [string, string]>
  boxes?: Record<string, Box>
  draw?: (s: Tx) => ReactNode
  raw?: (lang: 'en' | 'ar') => string
  custom?: ComponentType<CustomStageProps>
  sky?: string // background behind the drawing
}

export type CustomStageProps = { focus: string[]; notes: Record<string, string>; picked: string | null; onPick: (id: string) => void }

// A lecture slide: which drawing, what to point at, callouts, and what the teacher says.
export type Slide = { s: string; f?: string[]; n?: Record<string, [string, string]>; z?: number; en: string; ar: string }

export type Topic = {
  id: string
  en: string
  ar: string
  scenes: string[]
  slides: Slide[]
  suggest: { en: string[]; ar: string[] }
}
