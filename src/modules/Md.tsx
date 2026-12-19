// A small reader for Claude's answers: '## ' headings, '- ' lists, '1. ' steps, 'A | B' table lines, **bold**.
import { Fragment, type ReactNode } from 'react'

const inline = (s: string): ReactNode[] => s.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith('**') && p.endsWith('**') && p.length > 4 ? <b key={i}>{p.slice(2, -2)}</b> : <Fragment key={i}>{p}</Fragment>))

export default function Md({ text }: { text: string }) {
  const lines = text.replace(/\r/g, '').split('\n')
  const out: ReactNode[] = []
  let i = 0
  while (i < lines.length) {
    const l = lines[i].trim()
    if (!l) { i++; continue }
    const h = /^#{1,4}\s+(.*)$/.exec(l)
    if (h) { out.push(<h5 key={i}>{inline(h[1])}</h5>); i++; continue }
    // table lines: "- A | B" or "A | B"
    if (/\|/.test(l) && l.replace(/^[-*]\s*/, '').split('|').length >= 2 && /\|/.test(lines[i + 1] ?? '')) {
      const rows: string[][] = []
      while (i < lines.length && /\|/.test(lines[i])) {
        const r = lines[i].trim().replace(/^[-*]\s*/, '').replace(/^\||\|$/g, '').split('|').map(c => c.trim())
        if (!r.every(c => /^:?-{2,}:?$/.test(c))) rows.push(r)
        i++
      }
      out.push(<div className="scroll-x" key={'t' + i}><table className="md-t"><tbody>{rows.map((r, k) => <tr key={k}>{r.map((c, j) => (k === 0 ? <th key={j}>{inline(c)}</th> : <td key={j}>{inline(c)}</td>))}</tr>)}</tbody></table></div>)
      continue
    }
    if (/^[-*•]\s+/.test(l)) {
      const items: string[] = []
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) { items.push(lines[i].trim().replace(/^[-*•]\s+/, '')); i++ }
      out.push(<ul key={'u' + i}>{items.map((x, k) => <li key={k}>{inline(x)}</li>)}</ul>)
      continue
    }
    if (/^\d+[.)]\s+/.test(l)) {
      const items: string[] = []
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) { items.push(lines[i].trim().replace(/^\d+[.)]\s+/, '')); i++ }
      out.push(<ol key={'o' + i}>{items.map((x, k) => <li key={k}>{inline(x)}</li>)}</ol>)
      continue
    }
    out.push(<p key={i}>{inline(l)}</p>)
    i++
  }
  return <div className="md">{out}</div>
}
