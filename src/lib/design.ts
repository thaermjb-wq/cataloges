// What the catalogue's 2D drawings and photos teach about how each product is built, read off the images
// and written down per family (private: public/eaton/design.json, never committed). The 3D builders follow
// it; the window lists it with the drawing it came from.
import { useEffect, useState } from 'react'

export type Design = {
  from: [string, string, number][] // image id, caption, catalogue page
  learned: [string, string][]
  exd?: { mount: 'bars' | 'lugs'; pitchX: number; pitchY: number; boss?: boolean; oring?: boolean; taper?: number; hex?: boolean }
  jb?: { module?: number; bosses?: boolean; joints?: boolean; plates?: boolean; rows?: string } // rows: the size rows the drawing covers
  rack?: { canopy?: boolean; rails?: number; braced?: boolean }
  lin?: { caps?: boolean; gear?: boolean; fix?: number; thread?: string }
  rnd?: { ring?: boolean; stem?: number; knuckle?: boolean; tbox?: boolean }
  fl?: { guard?: boolean; yoke?: 'bottom'; driverBox?: boolean; glands?: number; fins?: 'v'; trunnion?: boolean; hinge?: boolean; wall?: boolean }
}
export type Designs = Record<string, Design>
let p: Promise<Designs> | null = null
export const loadDesign = () => (p ??= fetch('eaton/design.json').then(r => (r.ok ? r.json() as Promise<Designs> : {})).catch(() => ({})))
export function useDesign() {
  const [d, setD] = useState<Designs>({})
  useEffect(() => { let on = true; loadDesign().then(x => { if (on) setD(x) }); return () => { on = false } }, [])
  return d
}
