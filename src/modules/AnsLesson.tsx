// Claude's answer as a short illustrated lesson, read top to bottom:
//   1. the direct answer;
//   2. the mind map of the answer: one numbered, coloured branch per section, its leaves the points the section explains
//      (tap a branch to jump to it);
//   3. the sections in the map's order, each with the same number and colour, and its picture placed inside the
//      explanation (after its first paragraph) with one line saying what to look at. A drawing points at exactly the
//      parts the section talks about, one after another.
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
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

export default function AnsLesson({ short, sections, lang, title, uid }: { short?: string; sections: ASection[]; lang: 'en' | 'ar'; title: string; uid: string | number }) {
  const ar = lang === 'ar'
  const [kept, setKept] = useState(false)
  const root: MapNode = { id: 'r', t: title, kids: sections.map((s, i) => ({ id: 'r.' + i, t: s.h, kids: s.points.map((t, j) => ({ id: `r.${i}.${j}`, t })) })) }
  const go = (i: number) => document.getElementById(`ls-${uid}-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return <div className="lesson">
    {short && <p className="ls-short">{short}</p>}
    <nav className="ls-map" aria-label={ar ? 'خريطة الجواب' : 'Map of the answer'}>
      <div className="ls-root">{title}</div>
      <ol>{sections.map((s, i) => <li key={i} style={{ '--c': COL[i % COL.length] } as React.CSSProperties}>
        <button onClick={() => go(i)}><span className="ls-n">{i + 1}</span><b>{s.h}</b>{s.fig && <span className="ls-pic" aria-label={ar ? 'مع صورة' : 'with a picture'}>🖼</span>}</button>
        {s.points.length > 0 && <div className="ls-leaves">{s.points.map((t, j) => <span key={j}>{t}</span>)}</div>}
      </li>)}</ol>
      <button className="ghost agd-small" disabled={kept} onClick={() => { try { saveMap(title, root, title); setKept(true) } catch { /* full */ } }}>{kept ? (ar ? '✓ في خرائطي' : '✓ In My Maps') : (ar ? '＋ احفظ الخريطة في خرائطي' : '＋ Keep the map in My Maps')}</button>
    </nav>
    {sections.map((s, i) => { const [first, rest] = split(s.body)
      return <section key={i} id={`ls-${uid}-${i}`} className="ls-sec" style={{ '--c': COL[i % COL.length] } as React.CSSProperties}>
        <h4><span className="ls-n">{i + 1}</span>{s.h}</h4>
        <Md text={first} />
        {s.fig && <SecFig s={s} lang={lang} />}
        {rest && <Md text={rest} />}
      </section> })}
  </div>
}
