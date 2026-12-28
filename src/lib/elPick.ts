import { createContext, useContext, useEffect } from 'react'
// The part of a product the learner taps in a 3D window. A page that wants its three layers (Overview, Ask,
// In depth) to follow that part wraps its window in ElPick; windows without a provider are unaffected.
export type El = { key: string; name: string; desc?: string; pn?: string; cat?: boolean }
export const ElPick = createContext<((e: El | null) => void) | null>(null)
export function useElReport(e: El | null) {
  const f = useContext(ElPick)
  const k = e?.key ?? ''
  useEffect(() => { f?.(e); return () => f?.(null) }, [f, k]) // eslint-disable-line react-hooks/exhaustive-deps
}
