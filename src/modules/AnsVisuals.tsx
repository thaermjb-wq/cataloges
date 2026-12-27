// The pictures that support an answer or an agent-written page update: academy drawings, one drawing animated part
// by part on the illustrated stage, and a mind map of the topic (which can be kept in My Maps).
import { lazy, Suspense, useEffect, useState } from 'react'
import { illusById, illusUrl } from '../lib/illus'
import { SCENES } from '../content/scenes'
import { saveMap, type MapNode } from '../lib/maps'
import type { UMap } from '../lib/memory'

const Stage = lazy(() => import('./Stage'))
const MapBoard = lazy(() => import('./MyMaps').then(m => ({ default: m.MapBoard })))
const toNode = (m: UMap, id: string): MapNode => ({ id, t: m.t, kids: m.kids?.map((k, i) => toNode(k, `${id}.${i}`)) })

// one drawing, its parts shown one after another with their names (the stage moves its camera onto each)
export function AnimFig({ id, lang }: { id: string; lang: 'en' | 'ar' }) {
  const sc = SCENES[id.replace(/^s\./, '')]
  const parts = sc ? Object.keys(sc.parts) : []
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(true)
  useEffect(() => { if (!play || parts.length < 2) return; const t = setInterval(() => setI(x => (x + 1) % (parts.length + 1)), 2600); return () => clearInterval(t) }, [play, parts.length])
  if (!sc) return null
  const p = i < parts.length ? parts[i] : null // after the last part the whole drawing is shown again
  const name = (k: string) => sc.parts[k][lang === 'ar' ? 1 : 0]
  return <figure className="ans-anim">
    <Suspense fallback={<p className="note">…</p>}>
      <Stage scene={sc} lang={lang} focus={p ? [p] : []} notes={p ? { [p]: name(p) } : {}} picked={null} onPick={k => { setPlay(false); setI(Math.max(0, parts.indexOf(k))) }} />
    </Suspense>
    <figcaption>{lang === 'ar' ? sc.ar : sc.en}{p ? ` · ${name(p)}` : ''} <button className="linkish" onClick={() => setPlay(!play)}>{play ? (lang === 'ar' ? '❚❚ إيقاف' : '❚❚ pause') : (lang === 'ar' ? '▶ تشغيل' : '▶ play')}</button></figcaption>
  </figure>
}

export default function AnsVisuals({ figs = [], anim, map, lang, title }: { figs?: string[]; anim?: string; map?: UMap; lang: 'en' | 'ar'; title: string }) {
  const [kept, setKept] = useState(false)
  const still = figs.filter(id => id !== anim && illusById(id))
  if (!still.length && !anim && !map) return null
  const ar = lang === 'ar'
  return <div className="ans-vis">
    {anim && SCENES[anim.replace(/^s\./, '')] && <AnimFig id={anim} lang={lang} />}
    {still.length > 0 && <div className="cc-figs">{still.map(id => <figure key={id}><img src={illusUrl(id, lang)} alt="" loading="lazy" /><figcaption>{illusById(id)?.t[ar ? 1 : 0]}</figcaption></figure>)}</div>}
    {map && <details className="ans-map" open><summary>{ar ? 'خريطة ذهنية' : 'Mind map'}: {map.t}</summary>
      <Suspense fallback={<p className="note">…</p>}><MapBoard root={toNode(map, 'r')} title={map.t} initLevel={2} /></Suspense>
      <button className="ghost agd-small" disabled={kept} onClick={() => { try { saveMap(map.t, toNode(map, 'r'), title); setKept(true) } catch { /* storage full */ } }}>{kept ? (ar ? '✓ في خرائطي' : '✓ In My Maps') : (ar ? '＋ احفظ في خرائطي' : '＋ Keep in My Maps')}</button>
    </details>}
  </div>
}

// a short line for the knowledge writer: what was shown with an answer, so the page update can reuse it
export const visualsNote = (v: { figs?: string[]; anim?: string; map?: UMap; sections?: { h: string; fig?: string; parts?: string[]; look?: string }[] }) => {
  if (v.sections?.length) { const ps = v.sections.map((s, i) => `section ${i + 1} "${s.h}"${s.fig ? `: picture ${s.fig}${s.parts?.length ? ' pointing at ' + s.parts.join(', ') : ''}${s.look ? ' (' + s.look + ')' : ''}` : ': no picture'}`)
    return `\n[the answer was a lesson; mind map = its sections in order · ${ps.join(' · ')}]` }
  const m = (x: UMap): string => x.t + (x.kids?.length ? ' (' + x.kids.map(m).join('; ') + ')' : '')
  const bits = [v.figs?.length ? 'illustrations shown: ' + v.figs.join(', ') : '', v.anim ? 'animated drawing: ' + v.anim : '', v.map ? 'mind map: ' + m(v.map) : ''].filter(Boolean)
  return bits.length ? `\n[${bits.join(' · ')}]` : ''
}
