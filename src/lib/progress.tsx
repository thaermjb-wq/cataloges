import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

// Learner progress, kept in this browser. A production build sends the same events
// as xAPI statements to the LMS (see README.md).
export type Progress = {
  visited: Record<string, true>
  parts: Record<string, string[]> // product key -> part nodes explored
  chapters: number[]
  quiz: Record<number, number> // question -> chosen option
}
const KEY = 'exacademy.progress.v1'
const EMPTY: Progress = { visited: {}, parts: {}, chapters: [], quiz: {} }

function load(): Progress {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return EMPTY }
}

type Ctx = {
  p: Progress
  visit: (m: string) => void
  explorePart: (product: string, node: string) => void
  seeChapter: (i: number) => void
  answer: (q: number, choice: number) => void
  reset: () => void
}
const C = createContext<Ctx | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [p, setP] = useState<Progress>(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(p)) } catch { /* storage unavailable */ } }, [p])
  const ctx: Ctx = {
    p,
    visit: m => setP(s => (s.visited[m] ? s : { ...s, visited: { ...s.visited, [m]: true } })),
    explorePart: (k, n) => setP(s => (s.parts[k]?.includes(n) ? s : { ...s, parts: { ...s.parts, [k]: [...(s.parts[k] ?? []), n] } })),
    seeChapter: i => setP(s => (s.chapters.includes(i) ? s : { ...s, chapters: [...s.chapters, i] })),
    answer: (q, c) => setP(s => (q in s.quiz ? s : { ...s, quiz: { ...s.quiz, [q]: c } })),
    reset: () => setP(EMPTY),
  }
  return <C.Provider value={ctx}>{children}</C.Provider>
}

export function useProgress() {
  const c = useContext(C)
  if (!c) throw new Error('useProgress outside ProgressProvider')
  return c
}
