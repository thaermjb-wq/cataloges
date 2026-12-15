import { useEffect, useMemo, useRef, useState } from 'react'
import { MINDMAP as MM_EN } from '../content/lessons'
import { MINDMAP as MM_AR } from '../content/lessons.ar'
import type { CustomStageProps } from '../content/scenes/types'
import { useLang } from '../i18n'

// A cascaded mind map. It opens one level at a time: the centre, then its branches, then the
// topics of the branch you open. Bold, colour-coded links; the teacher can open and point at nodes.
export const MM_COLORS = ['#e8590c', '#2b7bd8', '#1e8e4a', '#d23b2f', '#7048e8', '#0c8599', '#b07d10']
export const MM_LINK = ['og101', 'og101', 'og101', 'haz', 'haz', 'eto', 'me']
export const mmData = (lang: 'en' | 'ar') => (lang === 'ar' ? MM_AR : MM_EN)

type N = { id: string; label: string; desc: string; depth: 0 | 1 | 2; b: number; x: number; y: number; w: number; h: number }

const branchOf = (id: string) => (id.startsWith('b') ? +id.slice(1).split('.')[0] : -1)

export default function MindTree({ focus, notes, picked, onPick }: CustomStageProps) {
  const { lang, t } = useLang()
  const data = mmData(lang)
  const host = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(900)
  const [open, setOpen] = useState<Set<number>>(new Set())
  useEffect(() => {
    const el = host.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth || 900))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  // The teacher opens the branches it talks about
  const fkey = focus.join('|')
  useEffect(() => {
    const bs = focus.map(branchOf).filter(b => b >= 0)
    const deep = focus.some(f => f.includes('.')) || focus.length === 1
    if (focus.includes('all')) setOpen(new Set(data.map((_, i) => i)))
    else if (focus.length) setOpen(new Set(deep ? bs : []))
  }, [fkey]) // eslint-disable-line react-hooks/exhaustive-deps

  const cw = lang === 'ar' ? 7.6 : 8.4
  const tw = (s: string, depth: number) => Math.round(s.length * cw * (depth === 0 ? 1.12 : 1) + (depth === 0 ? 40 : depth === 1 ? 56 : 30))
  const wide = W >= 680

  const { nodes, links, H } = useMemo(() => {
    const nodes: N[] = []
    const links: { id: string; d: string; b: number; w: number }[] = []
    const root: N = { id: 'root', label: t.mmCentre, desc: t.mmStart, depth: 0, b: -1, x: 0, y: 0, w: tw(t.mmCentre, 0), h: 52 }
    if (wide) {
      const RH = 50, bw = Math.max(...data.map(b => tw(b[0], 1)))
      const cx = root.w + 70, kx = cx + bw + 70
      let row = 0
      const bn: N[] = []
      data.forEach(([bt, bd, kids], i) => {
        const n = open.has(i) ? Math.max(1, kids.length) : 1
        const y0 = row * RH + 30
        const by = y0 + ((n - 1) * RH) / 2
        const bnode: N = { id: 'b' + i, label: bt, desc: bd, depth: 1, b: i, x: cx, y: by, w: tw(bt, 1), h: 40 }
        bn.push(bnode)
        if (open.has(i)) kids.forEach(([ct, cd], j) => {
          const k: N = { id: `b${i}.${j}`, label: ct, desc: cd, depth: 2, b: i, x: kx, y: y0 + j * RH, w: tw(ct, 2), h: 36 }
          nodes.push(k)
          links.push({ id: k.id, b: i, w: 3.5, d: `M${cx + bnode.w} ${by} C${cx + bnode.w + 40} ${by} ${kx - 40} ${k.y} ${kx} ${k.y}` })
        })
        row += n
      })
      const H = row * RH + 40
      root.y = Math.min(Math.max((bn[0].y + bn[bn.length - 1].y) / 2, 40), H - 40)
      bn.forEach(b => links.push({ id: b.id, b: b.b, w: 6, d: `M${root.w} ${root.y} C${root.w + 40} ${root.y} ${cx - 40} ${b.y} ${cx} ${b.y}` }))
      nodes.push(root, ...bn)
      return { nodes, links, H }
    }
    // narrow screens: an indented cascade with elbow links
    const RH = 48
    let y = 30
    root.y = y; nodes.push(root); y += RH + 6
    const trunk0 = 22
    data.forEach(([bt, bd, kids], i) => {
      const b: N = { id: 'b' + i, label: bt, desc: bd, depth: 1, b: i, x: 46, y, w: Math.min(tw(bt, 1), W - 56), h: 40 }
      nodes.push(b)
      links.push({ id: b.id, b: i, w: 5, d: `M${trunk0} ${root.y + 26} L${trunk0} ${y - 12} Q${trunk0} ${y} ${trunk0 + 12} ${y} L46 ${y}` })
      y += RH
      if (open.has(i)) kids.forEach(([ct, cd], j) => {
        const k: N = { id: `b${i}.${j}`, label: ct, desc: cd, depth: 2, b: i, x: 92, y, w: Math.min(tw(ct, 2), W - 100), h: 36 }
        nodes.push(k)
        links.push({ id: k.id, b: i, w: 3.5, d: `M68 ${b.y + 20} L68 ${y - 12} Q68 ${y} 80 ${y} L92 ${y}` })
        y += RH - 4
      })
    })
    return { nodes, links, H: y + 10 }
  }, [data, open, wide, W, lang]) // eslint-disable-line react-hooks/exhaustive-deps

  const contentW = wide ? Math.max(...nodes.map(n => n.x + n.w + (notes[n.id] ? notes[n.id].length * 7 + 30 : 0))) + 20 : W
  const mx = (n: N) => (lang === 'ar' ? contentW - n.x - n.w : n.x)
  const mirror = lang === 'ar' ? `translate(${contentW} 0) scale(-1 1)` : undefined
  const sel = picked ?? (focus.length === 1 ? focus[0] : null)
  const selNode = nodes.find(n => n.id === sel)
  const dim = focus.length > 0 && !focus.includes('all')

  const click = (n: N) => {
    if (n.depth === 1) setOpen(o => (o.has(n.b) ? new Set() : new Set([n.b])))
    if (n.depth === 0) setOpen(o => (o.size === data.length ? new Set() : new Set(data.map((_, i) => i))))
    onPick(n.id)
  }

  return <div className="mtree" ref={host}>
    <div className="mt-scroll">
      <svg width={Math.max(contentW, 10)} height={H} viewBox={`0 0 ${Math.max(contentW, 10)} ${H}`} role="img" aria-label={t.mmLabel}>
        <g transform={mirror}>{links.map(l => <path key={l.id + (wide ? 'w' : 'n')} d={l.d} pathLength={1} className={'mt-link' + (dim && !focus.some(f => f === l.id || l.id.startsWith(f + '.') || f.startsWith(l.id)) ? ' dim' : '')} stroke={MM_COLORS[l.b]} strokeWidth={l.w} />)}</g>
        {nodes.map(n => {
          const col = n.b >= 0 ? MM_COLORS[n.b] : '#1d2125'
          const on = sel === n.id, hl = focus.includes(n.id)
          const cls = 'mt-n d' + n.depth + (on ? ' on' : '') + (hl ? ' hl' : '') + (dim && !hl && !(n.depth === 0) && !focus.some(f => n.id.startsWith(f + '.') || f.startsWith(n.id + '.')) ? ' dim' : '')
          const note = notes[n.id]
          return <g key={n.id} className={cls} style={{ transform: `translate(${mx(n)}px, ${n.y - n.h / 2}px)` }} tabIndex={0} role="button" aria-expanded={n.depth === 1 ? open.has(n.b) : undefined}
            onClick={() => click(n)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); click(n) } }}>
            <rect width={n.w} height={n.h} rx={n.h / 2} fill={n.depth === 2 ? undefined : col} stroke={n.depth === 0 ? '#ff6a13' : n.depth === 2 ? col : 'none'} strokeWidth={n.depth === 0 ? 3 : 2.5} />
            <text x={n.depth === 1 ? (lang === 'ar' ? n.w / 2 + 11 : n.w / 2 - 11) : n.w / 2} y={n.h / 2 + 5} textAnchor="middle">{n.label}</text>
            {n.depth === 1 && <text className="mt-pm" x={lang === 'ar' ? 18 : n.w - 18} y={n.h / 2 + 5} textAnchor="middle">{open.has(n.b) ? '−' : '+'}</text>}
            {note && (() => { const nw = note.length * 7 + 18, nx = lang === 'ar' ? -nw - 8 : n.w + 8; return <g className="mt-note"><rect x={nx} y={n.h / 2 - 12} width={nw} height={24} rx={6} /><text x={nx + nw / 2} y={n.h / 2 + 4} textAnchor="middle">{note}</text></g> })()}
          </g>
        })}
      </svg>
    </div>
    {selNode && <div className="mt-card" style={{ borderColor: selNode.b >= 0 ? MM_COLORS[selNode.b] : '#ff6a13' }}>
      <b>{selNode.label}</b> <span>{selNode.desc}</span>
      {selNode.b >= 0 && <a href={'#' + MM_LINK[selNode.b]}>{lang === 'ar' ? 'افتح الدرس ←' : 'Open the lesson →'}</a>}
    </div>}
  </div>
}
