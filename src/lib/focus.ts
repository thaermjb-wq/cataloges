// What the user is studying right now: the chapter, product family, item or facility open on the page.
// Pages report it; the Claude chat reads it so every question carries its page, and the section agent
// knows which page an approved conversation should improve. A focus only counts on the route it was set on.
import { useEffect, useSyncExternalStore } from 'react'
import type { AgentId } from './memory'

export type Sec = 'og' | 'ex' | 'tray' | 'mi'
export type Focus = { key: string; title: string; sec: Sec; href: string; text?: string; kind?: string }

// the in-depth chapters each page shows (id and title), so a section agent knows where new knowledge belongs
const DEEP = new Map<string, { id: string; t: string; s?: string[] }[]>()
export const setDeepList = (key: string, chs: { id: string; t: string; s?: string[] }[]) => { DEEP.set(key, chs) }
export const deepList = (key: string) => DEEP.get(key)
// the overview of each page as a lesson: its sections (key, heading, what it says), so new knowledge joins the right one
const OV = new Map<string, { k: string; h: string; t?: string }[]>()
export const setOvList = (key: string, secs: { k: string; h: string; t?: string }[]) => { OV.set(key, secs) }
export const ovList = (key: string) => OV.get(key)
const route = () => location.hash.replace(/^#/, '').split('?')[0]
let cur: (Focus & { route: string }) | null = null
const subs = new Set<() => void>()
const emit = () => subs.forEach(f => f())

export function setFocus(f: Focus | null) {
  cur = f ? { ...f, route: route() } : null
  emit()
}
const SEC_N: Record<Sec, [string, string]> = { og: ['Oil & Gas', 'النفط والغاز'], ex: ['Ex products', 'منتجات Ex'], tray: ['Cable tray', 'حوامل الكابلات'], mi: ['Market Intelligence', 'استخبارات السوق'] }
export const secName = (s: Sec, ar: boolean) => SEC_N[s][ar ? 1 : 0]
export function secOfRoute(): Sec | null {
  const m = route().split('/')[0]
  return m === 'og' ? 'og' : m === 'ex' || m === 'eto' ? 'ex' : m === 'tray' ? 'tray' : m === 'mi' ? 'mi' : null
}
// The focus for the page on screen: what a component reported on this route, else the section itself.
export function currentFocus(lang: 'en' | 'ar'): Focus | null {
  if (cur && cur.route === route()) return cur
  const s = secOfRoute()
  if (!s) return null
  const step = route().split('/')[1] ?? 'learn'
  return { key: 'sec:' + s, title: secName(s, lang === 'ar') + (step === 'practice' ? (s === 'mi' ? ' · RADAR' : lang === 'ar' ? ' · الطلبات' : ' · RFQ') : ''), sec: s, href: '#' + s + '/learn', kind: 'section' }
}
export function useFocus(lang: 'en' | 'ar') {
  useSyncExternalStore(f => { subs.add(f); addEventListener('hashchange', f); return () => { subs.delete(f); removeEventListener('hashchange', f) } }, () => (cur ? cur.key + cur.route : '') + location.hash)
  return currentFocus(lang)
}
// A page reports what is open on it. The text is the page's own content, sent with questions about it.
export function useReportFocus(f: Focus | null) {
  useEffect(() => { if (f) setFocus(f) }, [f?.key, f?.title, f?.text?.length]) // eslint-disable-line react-hooks/exhaustive-deps
}
export const agentOf = (s: Sec): AgentId => s

// Open the Claude chat, optionally about one subject and with a first question.
export const CHAT_EVENT = 'exa-claude-open'
let pending: { q?: string } | null = null
export function openChat(f?: Focus | null, q?: string) {
  if (f) setFocus(f)
  pending = { q }
  window.dispatchEvent(new CustomEvent(CHAT_EVENT, { detail: { q } }))
}
// the chat takes a request made before it had loaded
export const takeOpen = () => { const p = pending; pending = null; return p }

// the manager of each section, who keeps its knowledge current (the application engineer keeps its RFQ role)
export const ENGINEER: Record<AgentId, [string, string]> = {
  og: ['Oil & Gas section manager', 'مدير قسم النفط والغاز'],
  ex: ['Ex products section manager', 'مدير قسم منتجات Ex'],
  tray: ['Cable tray section manager', 'مدير قسم حوامل الكابلات'],
  ae: ['Application engineer (RFQ and offers)', 'مهندس التطبيقات (الطلبات والعروض)'],
  mi: ['Section Manager (HAZEL)', 'مدير القسم (HAZEL)'],
}
