import Practice from './Practice'
import { ICV_TIPS, ME_PAGES, SALE_PATH, VENDOR_APPROVAL } from '../content/meDepth'
import { useState } from 'react'
import { useLang } from '../i18n'
import { useProgress } from '../lib/progress'
import { RefCards } from './RealProduct'
import Lesson from './Lesson'
import { TOPICS } from '../content/scenes'

// ETO family tabs, in order, -> product keys with real-product examples
const FAMILY_KEYS = [['st', 'exd'], ['db'], ['sg'], ['ct']]

const Steps = ({ items }: { items: [string, string][] }) => (
  <ol className="steps">{items.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ol>
)

export function MiddleEast() {
  const { t, L } = useLang()
  const max = Math.max(...L.PRODUCTION.map(p => p[1]))
  return <Lesson topic={TOPICS.me}>
    <div className="figs">
      <div><span className="big">~48%</span><br />{t.fig1}</div>
      <div><span className="big">~40%</span><br />{t.fig2}</div>
      <div><span className="big" dir="ltr">60 Hz</span><br />{t.fig3}</div>
    </div>
    <p className="note">{t.reservesNote}</p>
    <div className="two">
      <div>
        <h3>{t.prodTitle}</h3>
        <div className="bars">{L.PRODUCTION.map(([n, v], i) => (
          <div className="br" key={n}><span>{n}</span><i className={i ? 'g' : ''} style={{ width: `${(v / max) * 100}%` }} /><span>{v.toFixed(1)}</span></div>))}
        </div>
        <p className="note">{t.prodNote}</p>
      </div>
      <div>
        <h3>{t.onProject}</h3>
        <Steps items={t.onProjectSteps} />
      </div>
    </div>
    <div className="cards">{L.ME_COUNTRIES.map(([n, w, d]) => <div className="card" key={n}><h3>{n}</h3><p className="strong">{w}</p><p>{d}</p></div>)}</div>
    <MeDepth />
  </Lesson>
}

function MeDepth() {
  const { lang } = useLang()
  const T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const [c, setC] = useState(ME_PAGES[0].id)
  const p = ME_PAGES.find(x => x.id === c)!
  const ar = lang === 'ar'
  const rows: [string, [string, string]][] = [[ar ? 'الشركات الوطنية' : 'National oil companies', p.nocs], [ar ? 'الأصول الرئيسية' : 'Main assets', p.assets], [ar ? 'المواصفات' : 'Specifications', p.specs], [ar ? 'اعتماد الموردين' : 'Vendor approval', p.vendor], [ar ? 'المحتوى المحلي' : 'Local content', p.local], [ar ? 'متطلبات Ex والبيئة' : 'Ex and environment', p.ex], [ar ? 'نصيحة' : 'Tip', p.tips]]
  return <section className="me-depth">
    <h3>{ar ? 'صفحات الدول' : 'Country pages'}</h3>
    <nav className="og-toc">{ME_PAGES.map(x => <button key={x.id} className={x.id === c ? 'on' : ''} onClick={() => setC(x.id)}>{T(x.n)}</button>)}</nav>
    <table className="facts me-tbl"><tbody>{rows.map(([h, v]) => <tr key={h}><th>{h}</th><td>{T(v)}</td></tr>)}</tbody></table>
    <h3>{ar ? 'كيف تتم البيعة: من الشركة الوطنية إلى المورد' : 'How a sale happens: from the NOC to the vendor'}</h3>
    <ol className="me-path">{SALE_PATH.map(s => <li key={s.t[0]}><b>{T(s.t)}</b> {T(s.d)}</li>)}</ol>
    <div className="two">
      <div><h3>{ar ? 'اعتماد المورد' : 'Vendor approval'}</h3><ul className="rules">{VENDOR_APPROVAL.map((x, i) => <li key={i}>{T(x)}</li>)}</ul></div>
      <div><h3>{ar ? 'القيمة المحلية (ICV / اكتفاء / توطين)' : 'In-country value (ICV, IKTVA, TAWTEEN)'}</h3><ul className="rules">{ICV_TIPS.map((x, i) => <li key={i}>{T(x)}</li>)}</ul></div>
    </div>
    <p className="note">{ar ? 'معلومات عامة للتعليم؛ البرامج والإجراءات تتغير، ووثائق الشركة والبرنامج الحالية هي المرجع.' : 'General knowledge for teaching; programmes and procedures change, so the company\'s and the programme\'s current documents decide.'}</p>
  </section>
}

export function MindMap() {
  return <Lesson topic={TOPICS.map} />
}

export function Hazards() {
  const { t, L } = useLang()
  const [mk, setMk] = useState(0)
  return <Lesson topic={TOPICS.haz}>
    <div className="two">
      <div>
        <h3>{t.zonesTitle}</h3>
        <div className="bars">{L.ZONES.map(([n, d, w]) => (
          <div className="br" key={n}><span>{n}</span><div><i style={{ width: `${w}%` }} /><small>{d}</small></div><span /></div>))}</div>
        <p className="note">{t.zonesNote}</p>
        <h3>{t.tTitle}</h3>
        <div className="bars">{L.TCLASS.map(([c, v]) => (
          <div className="br" key={c}><span>{c}</span><i className={c === 'T6' || c === 'T4' ? '' : 'g'} style={{ width: `${(v / 450) * 100}%` }} /><span dir="ltr">{v} °C</span></div>))}</div>
        <p className="note">{t.tNote}</p>
      </div>
      <div>
        <h3>{t.gasTitle}</h3>
        <table className="stack"><thead><tr>{t.gasHead.map(h => <th key={h}>{h}</th>)}</tr></thead><tbody>
          {t.gasRows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
        </tbody></table>
        <h3>{t.markTitle}</h3>
        <div className="mark" dir="ltr">{L.MARKING.map(([m], i) => <button key={m} className={i === mk ? 'on' : ''} onClick={() => setMk(i)}>{m}</button>)}</div>
        <p className="mkx" aria-live="polite"><b dir="ltr">{L.MARKING[mk][0]}:</b> {L.MARKING[mk][1]}</p>
      </div>
    </div>
    <h3>{t.protTitle}</h3>
    <div className="scroll"><table className="stack">
      <thead><tr>{t.protHead.map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{L.PROTECTION.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i ? c : <b>{c}</b>}</td>)}</tr>)}</tbody>
    </table></div>
  </Lesson>
}

export function EtoProducts() {
  const { t, L } = useLang()
  const keys = Object.keys(L.ETO)
  const [k, setK] = useState(0)
  const f = L.ETO[keys[k]]
  return <Lesson topic={TOPICS.eto}>
    <div className="tabs scroll">{keys.map((x, i) => <button key={x} className={i === k ? 'on' : ''} onClick={() => setK(i)}>{x}</button>)}</div>
    <div className="pgrid">
      <div>
        <h3>{t.types}</h3><div className="card"><ul>{f.types.map(x => <li key={x}>{x}</li>)}</ul></div>
        <h3>{t.standards}</h3><div className="chips" dir="ltr">{f.std.map(s => <span className="chip" key={s}>{s}</span>)}</div>
        <h3>{t.dsFields}</h3><div className="chips">{f.ds.map(s => <span className="chip" key={s}>{s}</span>)}</div>
      </div>
      <div>
        <h3>{t.designReq}</h3>
        <table className="kv"><tbody>{f.req.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
        <h3>{t.mistakes}</h3><div className="card"><ul>{f.pit.map(x => <li key={x}>{x}</li>)}</ul></div>
      </div>
    </div>
    <h3>{t.realExamples}</h3>
    <div className="refs-light"><RefCards keys={FAMILY_KEYS[k] ?? []} /></div>
    <p className="note">{t.realExamplesNote}</p>
  </Lesson>
}

export function Process() {
  const { t, L } = useLang()
  return <Lesson topic={TOPICS.process}><div className="two">
    <Steps items={L.ETO_STEPS} />
    <div>
      <h3>{t.checksTitle}</h3>
      <div className="card"><ul>{L.CHECKS.map(c => <li key={c}>{c}</li>)}</ul></div>
      <h3>{t.docsTitle}</h3>
      <div className="chips">{L.DOCS.map(d => <span className="chip" key={d}>{d}</span>)}</div>
    </div>
  </div></Lesson>
}

export function Quiz() {
  const { p, answer } = useProgress()
  const { t, L } = useLang()
  const done = Object.keys(p.quiz).length
  const right = L.QUIZ.filter((q, i) => p.quiz[i] === q[2]).length
  return <>
    <Practice />
    <h3>{t.courseQuiz}</h3>
    <p className="lead"><b>{t.score(right, done, L.QUIZ.length)}</b></p>
    {L.QUIZ.map(([q, opts, ok, ex], i) => {
      const a = p.quiz[i]
      return <div className="q" key={i}>
        <b>{i + 1}. {q}</b>
        <div className="opts">{opts.map((o, j) => (
          <button key={j} disabled={a != null} className={a == null ? '' : j === ok ? 'ok' : j === a ? 'no' : ''} onClick={() => answer(i, j)}>{o}</button>))}</div>
        {a != null && <p className="ex">{a === ok ? t.correct : t.notQuite}{ex}</p>}
      </div>
    })}
  </>
}

const CODE = `// The same data-driven approach this app uses (src/modules/Lab3D.tsx), condensed.
// Parts carry metadata; geometry comes from a GLB whose node names match part.node.
const scene = useModel('models/exd-station.glb')
useFrame(() => parts.forEach((p, i) => {
  const t = anim ? stepT(p.step, playhead) : explode       // 0 = assembled, 1 = exploded
  groups[i].position.set(...p.off.map(o => o * ease(t)))   // move along the explode vector
}))
// Cutaway: one clipping plane on shell materials only
mat.clippingPlanes = part.shell ? [plane] : null            // gl.localClippingEnabled = true`

export function BuildGuide() {
  const { t, L } = useLang()
  const [copied, setCopied] = useState(false)
  return <>
    <div className="two">
      <div>
        <h3>{t.whyTitle}</h3>
        <table className="stack"><thead><tr>{t.whyHead.map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{L.METHODS.map(r => <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
        <h3>{t.stackTitle}</h3>
        <table className="stack"><thead><tr>{t.stackHead.map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{L.STACK.map(r => <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td></tr>)}</tbody></table>
      </div>
      <div>
        <h3>{t.planTitle}</h3><Steps items={L.ROADMAP} />
        <h3>{t.cadTitle}</h3><Steps items={L.CAD_PIPELINE} />
      </div>
    </div>
    <h3>{t.codeTitle}</h3>
    <button className="cp" onClick={async () => { try { await navigator.clipboard.writeText(CODE); setCopied(true) } catch { setCopied(false) } setTimeout(() => setCopied(false), 1800) }}>{copied ? t.copied : t.copy}</button>
    <pre dir="ltr"><code>{CODE}</code></pre>
  </>
}
