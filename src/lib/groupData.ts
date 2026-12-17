// The manufacturer catalogue families of each product group, from the private library (public/eaton,
// never in the public code). Missing in a public build: the overview then says so.
import { useEffect, useState } from 'react'
import type { GroupId } from '../content/overview'

type Tx = [string, string]
export type GFam = [string, string, string] // code, use (en), use (ar)
export type GTable = { t: Tx; g: Tx; h: Tx[]; rows: string[][] }
export type GData = { iec: GFam[]; nec: GFam[]; tables: GTable[] }
let p: Promise<Record<GroupId, GData> | null> | null = null
const load = () => (p ??= fetch('eaton/groups.json').then(r => (r.ok ? r.json() : null)).catch(() => null))
export function useGroupData(g?: GroupId): GData | null | undefined {
  const [d, setD] = useState<GData | null | undefined>(undefined)
  useEffect(() => { if (!g) return; let on = true; load().then(x => { if (on) setD(x?.[g] ?? null) }); return () => { on = false } }, [g])
  return g ? d : null
}
