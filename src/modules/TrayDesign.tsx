import { useState } from 'react'
import { useLang } from '../i18n'
import Lesson from './Lesson'
import { TOPICS } from '../content/scenes'
import { ATR, B22, B22A, B409, BEAM_CASES, CLEAT, CLEAT_D, FRP, SERIES, T32, TRAY, TRUNKING, WIDTHS_IN, capacity, frpFactor } from '../content/trayDesign'

const IN = 25.4
const f0 = (n: number) => Math.round(n).toLocaleString('en')
const f1 = (n: number) => (Math.round(n * 10) / 10).toLocaleString('en')

function Num({ label, value, set, step = 1, min = 0, max }: { label: string; value: number; set: (n: number) => void; step?: number; min?: number; max?: number }) {
  return <label className="fld"><span>{label}</span>
    <input type="number" inputMode="decimal" value={value} step={step} min={min} max={max} onChange={e => set(e.target.value === '' ? 0 : +e.target.value)} /></label>
}

function LoadCalc() {
  const { lang } = useLang(); const T = TRAY[lang]
  const [span, setSpan] = useState(6.1), [cable, setCable] = useState(88), [filled, setFilled] = useState(760), [tray, setTray] = useState(914)
  const [ice, setIce] = useState(0), [conc, setConc] = useState(0), [extra, setExtra] = useState(0)
  const w = Math.max(span, 0.1)
  const design = cable * (filled > 0 ? tray / filled : 1) + (tray / 1000) * (ice / 1000) * 913 + (2 * conc) / w + extra
  const rows = SERIES.map(s => ({ s, cap: capacity(s.pts, span) }))
  const ok = rows.filter(r => r.cap != null && r.cap >= design)
  return <section className="calc">
    <h3>{T.loadTitle}</h3>
    <div className="flds">
      <Num label={T.span} value={span} set={setSpan} step={0.1} />
      <Num label={T.cableLoad} value={cable} set={setCable} />
      <Num label={T.filled} value={filled} set={setFilled} step={10} />
      <Num label={T.trayW} value={tray} set={setTray} step={10} />
      <Num label={T.ice} value={ice} set={setIce} />
      <Num label={T.conc} value={conc} set={setConc} />
      <Num label={T.extra} value={extra} set={setExtra} />
    </div>
    <p className="small">{T.loadFormula}</p>
    <p className="result">{T.designLoad}: <b>{f0(design)} kg/m</b> ({f0(design / 1.488)} lb/ft) · {T.passes}: <b>{ok.length ? ok.map(r => r.s.id).join(', ') : '—'}</b></p>
    {!ok.length && <p className="warn">{T.none}</p>}
    <div className="scroll"><table className="stack calc-t"><thead><tr><th>{T.colSeries}</th><th>{T.colRail}</th><th>{T.colNema}</th><th>{T.colCap}</th><th>{T.colUse}</th></tr></thead>
      <tbody>{rows.map(({ s, cap }) => {
        const u = cap ? design / cap : null
        return <tr key={s.id} className={cap == null ? 'dim' : u! <= 1 ? 'good' : 'bad'}>
          <td><b>{s.id}</b></td><td>{s.rail} in / {s.gauge} ga</td><td>{s.nema}</td>
          <td>{cap == null ? T.outOfTable : `${f0(cap)} kg/m`}</td><td>{u == null ? '—' : `${f0(u * 100)}%`}</td></tr>
      })}</tbody></table></div>
    <p className="note">{T.loadNote}</p>
  </section>
}

function ExpansionCalc() {
  const { lang } = useLang(); const T = TRAY[lang]
  const [tMax, setMax] = useState(85), [tMin, setMin] = useState(5), [tInst, setInst] = useState(35)
  const dT = Math.max(tMax - tMin, 0)
  const row = T32.reduce((a, r) => (Math.abs(r[0] - dT) < Math.abs(a[0] - dT) ? r : a))
  const gap = dT > 0 ? Math.min(Math.max((25.4 * (tMax - tInst)) / dT, 0), 25.4) : 0
  return <section className="calc">
    <h3>{T.expTitle}</h3>
    <div className="flds">
      <Num label={T.tMax} value={tMax} set={setMax} min={-60} />
      <Num label={T.tMin} value={tMin} set={setMin} min={-60} />
      <Num label={T.tInst} value={tInst} set={setInst} min={-60} />
      <button className="ghost" onClick={() => { setMax(85); setMin(5); setInst(35) }}>{T.gulf}</button>
    </div>
    <p className="result">{T.range}: <b>{f0(dT)} °C</b></p>
    <div className="cards three">
      <div className="card"><h4>{T.eatonSpacing}</h4>
        <p>{T.steel} <b>{row[1]} m</b> · {T.al} <b>{row[2]} m</b> · {T.frp} <b>{row[3]} m</b></p>
        <p className="small">Table 3-2, ΔT {row[0]} °C</p></div>
      <div className="card"><h4>{T.gap}</h4><p><b>{f1(gap)} mm</b> ({f1(gap / IN * 8)}/8 in)</p>
        <p className="small">gap = 25.4 × (Tmax − Tinstall) ÷ (Tmax − Tmin)</p></div>
      <div className="card"><h4>{T.legrand}</h4>
        <p>{T.steel} <b>{dT ? f1(909 / dT) : '—'} m</b> · {T.ss} <b>{dT ? f1(625 / dT) : '—'} m</b></p>
        <p className="small">L = KS / T (KS 909 / 625)</p></div>
    </div>
    <p className="note">{T.expNote} {T.expRule}</p>
    <p className="note small">{T.rowNote}</p>
  </section>
}

function WidthCalc() {
  const { lang } = useLang(); const T = TRAY[lang]
  const [sumD, setSumD] = useState(330), [area, setArea] = useState(6840), [solid, setSolid] = useState(false)
  // 2026 NEC 392.22 per B-Line catalog C-20/C-21: ladder W >= Sd + A/1.2; solid bottom W >= (A + Sd)/0.9 (inches, in²).
  const Sd = sumD / IN, A = area / (IN * IN)
  const need = solid ? (A + Sd) / 0.9 : Sd + A / 1.2
  const pick = WIDTHS_IN.find(w => w >= need - 1e-9)
  return <section className="calc">
    <h3>{T.widthTitle}</h3>
    <div className="flds">
      <Num label={T.sumD} value={sumD} set={setSumD} step={5} />
      <Num label={T.area} value={area} set={setArea} step={50} />
      <label className="fld"><span>{T.bottom}</span><select value={solid ? 's' : 'l'} onChange={e => setSolid(e.target.value === 's')}>
        <option value="l">{T.ladder}</option><option value="s">{T.solid}</option></select></label>
    </div>
    <p className="result">{T.widthNeeded}: <b>{f1(need)} in ({f0(need * IN)} mm)</b> → {T.widthPick}: <b>{pick ? `${pick} in (${f0(pick * IN)} mm)` : '> 36 in'}</b></p>
    <p className="note">{T.widthRule}</p>
  </section>
}

function CleatCalc() {
  const { lang } = useLang(); const T = TRAY[lang]
  const [d, setD] = useState(45), [ip, setIp] = useState(130)
  const col = Math.max(0, CLEAT_D.filter(x => x <= d).length - 1) // conservative: the column at or below d
  const fits = CLEAT.filter(([, v]) => v[col] >= ip)
  const best = fits.length ? fits[fits.length - 1][0] : null
  return <section className="calc">
    <h3>{T.cleatTitle}</h3>
    <div className="flds">
      <Num label={T.cleatD} value={d} set={setD} min={23} max={45} />
      <Num label={T.ip} value={ip} set={setIp} step={5} />
    </div>
    <p className="result">{T.cleatMax}: <b>{best ? `${best} mm` : '—'}</b> <span className="small">(table column {CLEAT_D[col]} mm)</span></p>
    {!best && <p className="warn">{T.cleatNone}</p>}
    <div className="scroll"><table className="stack calc-t"><thead><tr><th>mm</th>{CLEAT_D.map(x => <th key={x} className={x === CLEAT_D[col] ? 'hl' : ''}>{x}</th>)}</tr></thead>
      <tbody>{CLEAT.map(([s, v]) => <tr key={s} className={s === best ? 'good' : ''}><td><b>{s}</b></td>{v.map((k, i) => <td key={i} className={i === col ? 'hl' : ''}>{k}</td>)}</tr>)}</tbody></table></div>
    <p className="note">{T.cleatRule}</p>
  </section>
}

function SupportCalc() {
  const { lang } = useLang(); const T = TRAY[lang]
  const [spacing, setSpacing] = useState(3), [load, setLoad] = useState(80), [span, setSpan] = useState(864), [tiers, setTiers] = useState(1)
  const [kase, setKase] = useState(0), [chan, setChan] = useState(0), [rod, setRod] = useState(1), [trayW, setTrayW] = useState(300)
  const P = (load * spacing * 9.81) / 1000 // kN per level
  const tbl = chan ? B22A : B22
  const row = tbl.find(r => r[0] >= span - 1e-9) // next longer tabulated span: conservative
  const [lf, df] = BEAM_CASES[kase]
  const cap = row ? row[1] * lf : null, capD = row ? row[2] * lf / df : null
  const rodT = (Math.max(tiers, 1) * P) / 2, rodCap = ATR[rod][1]
  const br = B409.find(b => b[1] >= trayW + 25)
  const okBr = br && br[2] >= P
  const pill = (ok: boolean) => <b className={ok ? 'ok' : 'no'}>{ok ? T.supOk : T.supBad}</b>
  return <section className="calc">
    <h3>{T.supTitle}</h3>
    <div className="flds">
      <Num label={T.supSpacing} value={spacing} set={setSpacing} step={0.1} />
      <Num label={T.supLoad} value={load} set={setLoad} step={5} />
      <Num label={T.supSpan} value={span} set={setSpan} step={10} />
      <Num label={T.supTiers} value={tiers} set={setTiers} min={1} max={4} />
      <label className="fld"><span>{T.supCase}</span><select value={kase} onChange={e => setKase(+e.target.value)}>{T.supCases.map((c, i) => <option key={i} value={i}>{c}</option>)}</select></label>
      <label className="fld"><span>{T.chan}</span><select value={chan} onChange={e => setChan(+e.target.value)}><option value={0}>B22 (41 x 41)</option><option value={1}>B22A (41 x 83, back to back)</option></select></label>
      <label className="fld"><span>{T.rod}</span><select value={rod} onChange={e => setRod(+e.target.value)}>{ATR.map(([n], i) => <option key={n} value={i}>ATR {n}</option>)}</select></label>
      <Num label={T.trayW} value={trayW} set={setTrayW} step={25} />
    </div>
    <p className="result">{T.perTier}: <b>{f1(P)} kN</b> ({f0(load * spacing)} kg)</p>
    <div className="cards three">
      <div className="card"><h4>{T.chanCap}</h4>{cap == null ? <p>—</p> : <><p><b>{f1(cap)} kN</b> · {f0((P / cap) * 100)}% {pill(P <= cap)}</p><p className="small">{T.defl}: {f1(capD!)} kN {pill(P <= capD!)} · table {row![0]} mm</p></>}</div>
      <div className="card"><h4>{T.rodT}</h4><p><b>{f1(rodT)} kN</b> · {T.rodCap} {f1(rodCap)} kN {pill(rodT <= rodCap)}</p></div>
      <div className="card"><h4>{T.brTitle}</h4>{br ? <p>{T.brNeed}: <b>{br[0]}</b> ({br[1]} mm, {f1(br[2])} kN) {pill(!!okBr)}</p> : <p>—</p>}{br && !okBr && <p className="small">{T.brNone}</p>}</div>
    </div>
    <p className="note">{T.supNote}</p>
  </section>
}

function FrpCalc() {
  const { lang } = useLang(); const T = TRAY[lang]
  const [span, setSpan] = useState(3.0), [temp, setTemp] = useState(60), [load, setLoad] = useState(150)
  const k = frpFactor(temp)
  return <section className="calc">
    <h3>{T.frpTitle}</h3>
    <div className="flds">
      <Num label={T.frpSpan} value={span} set={setSpan} step={0.1} />
      <Num label={T.frpTemp} value={temp} set={setTemp} />
      <Num label={T.frpLoad} value={load} set={setLoad} step={5} />
    </div>
    <p className="result">{T.frpKeep}: <b>{f0(k * 100)}%</b></p>
    <div className="scroll"><table className="stack calc-t"><thead><tr><th>{T.colSeries}</th><th>{T.colRail}</th><th>{T.colNema}</th><th>{T.colCap}</th><th>{T.frpCap}</th><th>{T.colUse}</th></tr></thead>
      <tbody>{FRP.map(s => {
        const c = capacity(s.pts, span), d = c == null ? null : c * k, u = d ? load / d : null
        return <tr key={s.id} className={d == null ? 'dim' : u! <= 1 ? 'good' : 'bad'}><td><b>{s.id}</b></td><td>{s.rail}</td><td>{s.nema}</td>
          <td>{c == null ? T.outOfTable : `${f0(c)} kg/m`}</td><td>{d == null ? '—' : `${f0(d)} kg/m`}</td><td>{u == null ? '—' : `${f0(u * 100)}%`}</td></tr>
      })}</tbody></table></div>
    <p className="note">{T.frpNote}</p>
  </section>
}

function TrunkingCalc() {
  const { lang } = useLang(); const T = TRAY[lang]
  const [g, setG] = useState<[number, number][]>([[7.5, 24], [10.5, 6], [3.6, 6]])
  const set = (i: number, j: 0 | 1) => (n: number) => setG(g.map((r, k) => (k === i ? (j ? [r[0], n] : [n, r[1]]) as [number, number] : r)))
  const area = g.reduce((a, [d, n]) => a + n * Math.PI * d * d / 4, 0)
  const pick = TRUNKING.find(([w, d]) => area / (w * d) <= 0.45)
  const show = TRUNKING.filter(([w, d]) => w === d || (pick && w === pick[0] && d === pick[1]))
  return <section className="calc">
    <h3>{T.trTitle}</h3>
    <div className="flds">
      {g.map((r, i) => <div key={i} className="pair"><Num label={`${T.trD} ${i + 1}`} value={r[0]} set={set(i, 0)} step={0.1} /><Num label={T.trN} value={r[1]} set={set(i, 1)} /></div>)}
    </div>
    <p className="result">{T.trArea}: <b>{f0(area)} mm²</b> · {T.trPick}: <b>{pick ? `${pick[0]} x ${pick[1]} mm (TSL/${String(pick[0]).padStart(3, '0')}/${String(pick[1]).padStart(3, '0')})` : '—'}</b></p>
    {!pick && <p className="warn">{T.trNone}</p>}
    <div className="scroll"><table className="stack calc-t"><thead><tr><th>mm</th>{show.map(([w, d]) => <th key={`${w}${d}`}>{w} x {d}</th>)}</tr></thead>
      <tbody><tr><td><b>{T.trFill}</b></td>{show.map(([w, d]) => { const f = area / (w * d); return <td key={`${w}${d}`} className={f <= 0.45 ? 'good' : 'bad'}>{f0(f * 100)}%</td> })}</tr></tbody></table></div>
    <p className="note">{T.trNote}</p>
  </section>
}

export default function TrayDesign() {
  const { lang } = useLang(); const T = TRAY[lang]
  return <Lesson topic={TOPICS.tray}>
    <div className="two">
      <div><h3>{T.stepsTitle}</h3><ol className="steps7">{T.steps.map(([a, b]) => <li key={a}><b>{a}</b> · {b}</li>)}</ol></div>
      <div><h3>{T.typesTitle}</h3>{T.types.map(([a, b]) => <p key={a}><b>{a}.</b> {b}</p>)}</div>
    </div>
    <LoadCalc />
    <ExpansionCalc />
    <WidthCalc />
    <CleatCalc />
    <SupportCalc />
    <FrpCalc />
    <TrunkingCalc />
    <h3>{T.cmpTitle}</h3>
    <div className="scroll"><table className="stack"><thead><tr>{T.cmpHead.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
      <tbody>{T.cmp.map(r => <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div>
    <h3>{T.hazTitle}</h3>
    <ul className="haz-list">{T.haz.map(h => <li key={h}>{h}</li>)}</ul>
  </Lesson>
}
