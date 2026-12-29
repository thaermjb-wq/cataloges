// A facility's or unit's Overview and In depth in the owner's structure. Loaded lazily with the chapter library,
// so the 3D explorer stays light until the learner opens a place.
import { type ReactNode } from 'react'
import type { Facility, Skid } from '../content/facilities'
import { DEEP, type DeepChapter } from '../content/deep'
import { FAC_CH } from '../content/deep/fac'
import { facStruct, unitStruct, type Struct } from '../content/facStruct'
import { focusChapters } from '../lib/focusCh'
import type { QK } from '../content/structure'
import StructOverview from './StructOverview'
import { DeepLayers } from './DeepLib'

const cache = new Map<string, Struct | null>()
function structOf(f: Facility, s?: Skid | null): Struct | null {
  const key = f.id + ':' + (s?.id ?? '')
  if (!cache.has(key)) {
    if (!s) cache.set(key, facStruct(f))
    else {
      const chs = (FAC_CH[f.id] ?? []).map(id => DEEP.find(c => c.id === id)).filter((c): c is DeepChapter => !!c)
      cache.set(key, unitStruct(f, s, focusChapters(chs, s.n[0])))
    }
  }
  return cache.get(key) ?? null
}

export function FacOv({ f, s, lang, onRead, onAsk, extra, adds }: { f: Facility; s?: Skid | null; lang: 'en' | 'ar'; onRead: (id: string) => void; onAsk: (q: string) => void; extra?: Partial<Record<QK, ReactNode>>; adds?: (k: QK) => ReactNode }) {
  const st = structOf(f, s)
  if (!st) return null
  const n = (s ?? f).n
  return <StructOverview title={lang === 'ar' ? n[1] : n[0]} ans={st.ans} chapters={st.chapters} lang={lang} onRead={onRead} onAsk={onAsk} extra={extra} adds={adds} idp={'so-' + f.id + (s ? '-' + s.id : '')} />
}

export function FacDeep({ f, s, onAsk, jump }: { f: Facility; s?: Skid | null; onAsk: (q: string) => void; jump?: { id: string; n: number } }) {
  const st = structOf(f, s)
  if (!st) return null
  return <DeepLayers agentKey={s ? undefined : 'f:' + f.id} ids={st.chapters.map(c => c.id)} chapters={st.chapters} parts={st.parts} place={(s ?? f).n} onAsk={onAsk} jump={jump} />
}
