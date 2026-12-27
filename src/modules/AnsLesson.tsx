// Claude's answer as a short illustrated lesson, read top to bottom:
//   1. the direct answer;
//   2. the mind map of the answer: one numbered, coloured branch per section, its leaves the points the section explains
//      (tap a branch to jump to it);
//   3. the sections in the map's order, each with the same number and colour, and its picture placed inside the
//      explanation (after its first paragraph) with one line saying what to look at. A drawing points at exactly the
//      parts the section talks about, one after another.
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import Md from './Md'
import { illusById, illusUrl } from '../lib/illus'
import { SCENES } from '../content/scenes'
import { saveMap, type MapNode } from '../lib/maps'
import type { ASection } from '../lib/claude'

const Stage = lazy(() => import('./Stage'))
const COL = ['#e2622b', '#2f7fd8', '#2e9a5a', '#d23f3f', '#7a4fd0', '#138a8a', '#b07a12']

// a picture inside the explanation it belongs to (an answer section or a page block)
export function SecFig({ s, lang }: { s: { fig?: string; parts?: string[]; look?: string }; lang: 'en' | 'ar' }) {
  const ar = lang === 'ar'
  const id = s.fig!
  const sc = id.startsWith('s.') ? SCENES[id.slice(2)] : undefined
  const parts = (s.parts ?? []).filter(p => sc?.parts[p])
  const [i, setI] = useState(0)
  const box = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)
  // the pointer moves only while the picture is on screen, slowly enough to read each label
  useEffect(() => { const el = box.current; if (!el) return; const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.5 }); o.observe(el); return () => o.disconnect() }, [])
  useEffect(() => { if (!seen || parts.length < 2) return; const t = setInterval(() => setI(x => (x + 1) % parts.length), 3200); return () => clearInterval(t) }, [seen, parts.length])
  const p = parts[i]
  const name = (k: string) => sc!.parts[k][ar ? 1 : 0]
  return <figure className="ls-fig" ref={box}>
    {sc ? <Suspense fallback={<div className="ls-figph" />}>
      <Stage scene={sc} lang={lang} focus={p ? [p] : []} notes={p ? { [p]: name(p) } : {}} picked={null} onPick={k => { const j = parts.indexOf(k); if (j >= 0) setI(j) }} />
    </Suspense> : <img src={illusUrl(id, lang)} alt={illusById(id)?.t[ar ? 1 : 0] ?? ''} loading="lazy" />}
    {parts.length > 1 && <div className="ls-parts">{parts.map((k, j) => <button key={k} className={j === i ? 'on' : ''} onClick={() => setI(j)}>{name(k)}</button>)}</div>}
    {s.look && <figcaption>👁 {s.look}</figcaption>}
  </figure>
}

const split = (body: string) => { const ps = body.split(/\n{2,}/); return [ps[0], ps.slice(1).join('\n\n')] }

export type LSec = { k: string; h: string; points: string[]; pic?: boolean; body: ReactNode; cls?: string }

// the lesson frame every explanation uses (Ask answers, Overview, In depth): the short answer, the mind map as the
// outline (one numbered, coloured branch per section, its leaves what the section explains; tap to jump), then the
// sections in the map's order, each with the same number and colour
export function LessonShell({ title, short, sections, lang, uid, keep = true }: { title: string; short?: ReactNode; sections: LSec[]; lang: 'en' | 'ar'; uid: string | number; keep?: boolean }) {
  const ar = lang === 'ar'
  const [kept, setKept] = useState(false)
  const root: MapNode = { id: 'r', t: title, kids: sections.map((s, i) => ({ id: 'r.' + i, t: s.h, kids: s.points.map((t, j) => ({ id: `r.${i}.${j}`, t })) })) }
  const anchor = (i: number) => `ls-${String(uid).replace(/[^\w-]/g, '_')}-${i}`
  const go = (i: number) => document.getElementById(anchor(i))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return <div className="lesson">
    {short && <div className="ls-short">{short}</div>}
    {sections.length > 1 && <nav className="ls-map" aria-label={ar ? 'خريطة الموضوع' : 'Map of the topic'}>
      <div className="ls-root">{title}</div>
      <ol>{sections.map((s, i) => <li key={s.k} style={{ '--c': COL[i % COL.length] } as React.CSSProperties}>
        <button onClick={() => go(i)}><span className="ls-n">{i + 1}</span><b>{s.h}</b>{s.pic && <span className="ls-pic" aria-label={ar ? 'مع صورة' : 'with a picture'}>🖼</span>}</button>
        {s.points.length > 0 && <div className="ls-leaves">{s.points.map((t, j) => <span key={j}>{t}</span>)}</div>}
      </li>)}</ol>
      {keep && <button className="ghost agd-small" disabled={kept} onClick={() => { try { saveMap(title, root, title); setKept(true) } catch { /* full */ } }}>{kept ? (ar ? '✓ في خرائطي' : '✓ In My Maps') : (ar ? '＋ احفظ الخريطة في خرائطي' : '＋ Keep the map in My Maps')}</button>}
    </nav>}
    {sections.map((s, i) => <section key={s.k} id={anchor(i)} className={'ls-sec' + (s.cls ? ' ' + s.cls : '')} style={{ '--c': COL[i % COL.length] } as React.CSSProperties}>
      <h4><span className="ls-n">{i + 1}</span>{s.h}</h4>
      {s.body}
    </section>)}
  </div>
}

export default function AnsLesson({ short, sections, lang, title, uid }: { short?: string; sections: ASection[]; lang: 'en' | 'ar'; title: string; uid: string | number }) {
  return <LessonShell title={title} short={short} lang={lang} uid={uid} sections={sections.map((s, i) => { const [first, rest] = split(s.body)
    return { k: String(i), h: s.h, points: s.points, pic: !!s.fig, body: <><Md text={first} />{s.fig && <SecFig s={s} lang={lang} />}{rest && <Md text={rest} />}</> } })} />
}

// The mind map of a page part that keeps its own design (Overview, an In-depth chapter): one numbered, coloured
// branch per heading already on the page, its leaves what that part explains; tapping a branch jumps to it.
export type TBranch = { h: string; points: string[]; at: string; pic?: boolean }
export function TopicMap({ title, branches, lang }: { title: string; branches: TBranch[]; lang: 'en' | 'ar' }) {
  const ar = lang === 'ar'
  const [kept, setKept] = useState(false)
  if (branches.length < 2) return null
  const root: MapNode = { id: 'r', t: title, kids: branches.map((s, i) => ({ id: 'r.' + i, t: s.h, kids: s.points.map((t, j) => ({ id: `r.${i}.${j}`, t })) })) }
  return <nav className="ls-map tmap" aria-label={ar ? 'خريطة الموضوع' : 'Map of the topic'}>
    <div className="ls-root">{title}</div>
    <ol>{branches.map((s, i) => <li key={i} style={{ '--c': COL[i % COL.length] } as React.CSSProperties}>
      <button onClick={() => document.getElementById(s.at)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}><span className="ls-n">{i + 1}</span><b>{s.h}</b>{s.pic && <span className="ls-pic" aria-label={ar ? 'مع صورة' : 'with a picture'}>🖼</span>}</button>
      {s.points.length > 0 && <div className="ls-leaves">{s.points.map((t, j) => <span key={j}>{t}</span>)}</div>}
    </li>)}</ol>
    <button className="ghost agd-small" disabled={kept} onClick={() => { try { saveMap(title, root, title); setKept(true) } catch { /* full */ } }}>{kept ? (ar ? '✓ في خرائطي' : '✓ In My Maps') : (ar ? '＋ احفظ الخريطة في خرائطي' : '＋ Keep the map in My Maps')}</button>
  </nav>
}
export const branchColor = (i: number) => COL[i % COL.length]
