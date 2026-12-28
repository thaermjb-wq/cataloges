// The 3D illustration window of the cable tray explorer.
//   ProjectWin: a whole tray project on a pipe rack, built from the project's systems (a standard project before the
//               RFQ, the inquiry after it). Tap a part to select every one like it, tap again to open it: it comes
//               apart into its pieces with their names. Every catalogue number is a B-Line number from the register.
//   ItemWin:    one catalogue item, assembled or taken apart, with each piece named and numbered.
// The geometry comes from the tray kit, whose sizes are taken from the B-Line catalogue tables.
import { useElReport } from '../lib/elPick'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitImpl } from 'three-stdlib'
import { buildSite, type TraySys } from '../lib/trayLayout'
import { IDENTS, KMATS, type ItemDef, type Kind, type Piece } from '../lib/trayKit'
import { lookup } from '../lib/blineLookup'
import { useTheme } from '../lib/theme'
import { buildScene, Cam, Env, instBox, matches, NONE, Scene, type Sel, type ViewSt } from './TrayProject'

type Tx = [string, string]
const MM = 0.001
const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const selKey = (s: Sel) => (s.t === 'pn' ? 'pn:' + s.pn : s.t === 'id' ? 'id:' + s.id : s.t === 'kinds' ? 'kind:' + s.kinds.join(',') : '')
export type Chip = { n: Tx; kinds: Kind[] }

const LIFT: Partial<Record<Kind, number>> = { post: 1, rod: 1, trap: 1, drop: 1, str: 2, fit: 2, spl: 3, exp: 3, jmp: 3, hd: 3.6, gd: 3.6, cclamp: 3.6, gclamp: 3.6, cov: 4.6, fcov: 4.6 }
// the whole project, apart by layer: each kind lifts to its own height (mm), so the build order can be seen
function Apart({ built, a, h }: { built: ReturnType<typeof buildScene>; a: number; h: number }) {
  const cur = useRef(a)
  useFrame((_, dt) => {
    cur.current += (a - cur.current) * (RM ? 1 : 1 - Math.exp(-dt * 4))
    for (const e of built.entries) { const y = (LIFT[e.def.kind] ?? 0) * h * cur.current; e.base.position.y = y; e.hi.position.y = y }
  })
  return null
}
const TX = {
  en: { tap: 'Tap a part: every one like it lights up. Tap it again to take it apart.', asm: 'Assemble', dis: 'Take apart', ex: 'Apart', back: 'Back', all: 'Whole project', open: 'Open this family', count: 'in the project', ours: 'Our no.', page: 'Page', cat: 'B-Line no.', none: 'no B-Line number in the register', show: 'Show all', pieces: 'Pieces' },
  ar: { tap: 'انقر جزءًا: يضيء كل ما يماثله. انقر مرة أخرى لتفكيكه.', asm: 'التجميع', dis: 'التفكيك', ex: 'التفكيك', back: 'رجوع', all: 'المشروع كاملًا', open: 'افتح هذه العائلة', count: 'في المشروع', ours: 'رقمنا', page: 'الصفحة', cat: 'رقم B-Line', none: 'لا رقم B-Line في السجل', show: 'أظهر الكل', pieces: 'القطع' },
}

export function ProjectWin({ systems, chips, lang, onOpenPn, title, extra, note }: { systems: TraySys[]; chips?: Chip[]; lang: 'en' | 'ar'; onOpenPn?: (pn: string) => void; title: string; extra?: ReactNode; note?: string }) {
  const t = TX[lang], L = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const theme = useTheme()
  const proj = useMemo(() => buildSite(systems, 'rack'), [systems])
  const built = useMemo(() => buildScene(proj), [proj])
  useEffect(() => () => { built.entries.forEach(e => { e.base.dispose(); e.hi.dispose() }); Object.values(built.mats).forEach(m => m.dispose()); built.hiMat.dispose() }, [built])
  useEffect(() => () => { proj.items.forEach(d => d.pieces.forEach(p => p.geo.dispose())) }, [proj])
  const [vs, setVs] = useState<ViewSt>({ sel: NONE, drill: null, cur: null, isolate: false, hide: new Set() })
  const [dpiece, setDpiece] = useState<string | null>(null)
  const [key, setKey] = useState(0)
  const [ap, setAp] = useState(0)
  const lift = useMemo(() => { const z = proj.box.getSize(new THREE.Vector3()); return Math.min(1500, Math.max(250, Math.max(z.x, z.z) * 0.035)) }, [proj])
  // slow build or take-apart: one layer after the other over about four seconds
  const animAp = (to: number) => { const from = ap, t0 = performance.now(); const f = () => { const u = Math.min(1, (performance.now() - t0) / 4000); setAp(from + (to - from) * u); if (u < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }
  useEffect(() => { setVs(v => ({ ...v, sel: NONE, drill: null, cur: null })) }, [proj])
  const fin = proj.ks.fin
  const matched = useMemo(() => {
    if (vs.sel.t === 'none') return [] as number[]
    const set = new Set<number>()
    for (const e of built.entries) if (matches(vs.sel, e.def, e.piece)) e.idxs.forEach(i => set.add(i))
    return [...set].sort((a, b) => a - b)
  }, [vs.sel, built])
  const goal = useMemo(() => {
    if (vs.drill != null) return { box: instBox(built, proj, vs.drill).expandByScalar(250), key: 'd' + vs.drill, walk: false }
    if (vs.cur != null) return { box: instBox(built, proj, vs.cur).expandByScalar(1400), key: 'c' + vs.cur, walk: false }
    if (matched.length) { const b = new THREE.Box3(); matched.slice(0, 4000).forEach(i => b.expandByPoint(new THREE.Vector3().setFromMatrixPosition(proj.insts[i].m))); return { box: b.expandByScalar(1500), key: 's' + selKey(vs.sel), walk: false } }
    return { box: null, key: 'all' + key, walk: false }
  }, [vs, matched, built, proj, key])
  const pick = (k: string, pieceId: string, ix: number) => {
    const d = proj.items.get(k)!, pc = d.pieces.find(p => p.id === pieceId)!
    const sel: Sel = pc.ident !== 'item' ? { t: 'id', id: pc.ident } : { t: 'pn', pn: d.pn }
    setVs(v => {
      if (selKey(v.sel) === selKey(sel) && v.cur === ix) { setDpiece(pc.ident !== 'item' ? pc.id : null); return { ...v, drill: ix } }
      return { ...v, sel, cur: ix, drill: null }
    })
  }
  const drillPick = (pieceId: string) => {
    setDpiece(pieceId)
    const d = proj.items.get(proj.insts[vs.drill!].item)!, pc = d.pieces.find(p => p.id === pieceId)!
    setVs(v => ({ ...v, sel: pc.ident !== 'item' ? { t: 'id', id: pc.ident } : { t: 'pn', pn: d.pn } }))
  }
  const clear = () => { setDpiece(null); setVs(v => ({ ...v, sel: NONE, drill: null, cur: null })); setKey(k => k + 1) }
  const back = () => { if (vs.drill != null) setVs(v => ({ ...v, drill: null })); else clear() }
  // what is selected: name and numbers, from the register
  const info = useMemo(() => {
    const s = vs.sel
    if (s.t === 'none') return null
    if (s.t === 'id') { const I = IDENTS[s.id], pn = I.pn(fin); return { n: I.n, pn, hit: lookup(pn), page: I.page } }
    if (s.t === 'kinds') return { n: s.n, pn: '', hit: null, page: '' }
    const def = [...proj.items.values()].find(d => d.pn === s.pn)
    return def ? { n: def.n, pn: def.pn, hit: lookup(def.pn), page: def.page } : null
  }, [vs.sel, proj, fin])
  const D = vs.drill != null ? proj.items.get(proj.insts[vs.drill].item) ?? null : null
  const center = proj.box.getCenter(new THREE.Vector3()), span = Math.max(120, proj.box.getSize(new THREE.Vector3()).length() * MM * 1.6)
  return <div className="tw3">
    <Canvas camera={{ fov: 40, position: [30, 25, 40] }} dpr={[1, 1.75]} gl={{ preserveDrawingBuffer: true, antialias: true }} onPointerMissed={() => { if (vs.drill != null) setVs(v => ({ ...v, drill: null })) }}>
      <color attach="background" args={[theme === 'light' ? '#eef1f4' : '#1d2227']} />
      <hemisphereLight args={['#ffffff', theme === 'light' ? '#8b949c' : '#3a4046', theme === 'light' ? 0.8 : 0.55]} />
      <directionalLight position={[40, 80, 30]} intensity={1.3} />
      <directionalLight position={[-30, 20, -20]} intensity={0.45} color="#ffe2c4" />
      <Env />
      <Scene onSys={() => {}} proj={proj} built={built} vs={vs} onPick={pick} onDrillPick={drillPick} dpiece={dpiece} labels={[]} lang={lang} />
      <mesh rotation-x={-Math.PI / 2} position={[center.x * MM, -0.01, center.z * MM]}><planeGeometry args={[span, span]} /><meshStandardMaterial color={theme === 'light' ? '#dfe3e7' : '#262b30'} roughness={1} /></mesh>
      <OrbitControls makeDefault enableDamping maxPolarAngle={Math.PI * 0.495} />
      <Cam proj={proj} goal={goal} />
      <Apart built={built} a={ap} h={lift} />
    </Canvas>
    <div className="tw3-top">
      {title && <b>{title}</b>}
      {extra}
      {chips && chips.length > 0 && <div className="tw3-chips">{chips.map(c => { const sel: Sel = { t: 'kinds', kinds: c.kinds, n: c.n }; const on = selKey(vs.sel) === selKey(sel)
        return <button key={c.n[0]} className={on ? 'on' : ''} disabled={!built.entries.some(e => c.kinds.includes(e.def.kind))} onClick={() => { setDpiece(null); setVs(v => ({ ...v, sel: on ? NONE : sel, drill: null, cur: null })) }}>{L(c.n)}</button> })}</div>}
    </div>
    <div className="tw3-info">
      <span className="tw3-ctl tw3-apart"><button onClick={() => animAp(0)}>{t.asm}</button><button onClick={() => animAp(1)}>{t.dis}</button>
        <label>{t.ex}<input type="range" min={0} max={100} value={Math.round(ap * 100)} onChange={e => setAp(+e.target.value / 100)} /></label></span>
      {!info ? <span>{t.tap}{note && <small className="tw3-note">{note}</small>}</span> : <>
        <button onClick={back}>{lang === 'ar' ? '→' : '←'} {vs.drill != null ? t.back : t.all}</button>
        <b>{L(info.n)}</b>
        {vs.sel.t !== 'kinds' && (info.hit ? <><code>{info.pn}</code><small>{t.ours} {info.hit.ours} · {t.page} {info.hit.fam.p}</small></> : info.pn ? <small>{t.none}</small> : null)}
        {matched.length > 0 && <small>× {matched.length} {t.count}</small>}
        {D && D.pieces.length > 1 && <small>{t.pieces}: {D.pieces.filter(p => p.geo.getAttribute('position')?.count).map(p => L(p.n)).join(' · ')}</small>}
        {info.hit && onOpenPn && <button className="primary" onClick={() => onOpenPn(info.pn)}>{t.open} →</button>}
      </>}
    </div>
  </div>
}

/* ---------- one item, assembled or apart ---------- */
function Fit({ box, k }: { box: THREE.Box3; k: string }) {
  const { camera, size } = useThree()
  const controls = useThree(s => s.controls) as unknown as OrbitImpl | null
  useEffect(() => {
    if (!controls || box.isEmpty()) return
    const c = box.getCenter(new THREE.Vector3()).multiplyScalar(MM), r = Math.max(box.getSize(new THREE.Vector3()).length() * MM / 2, 0.05)
    const cam = camera as THREE.PerspectiveCamera
    const dist = r / Math.sin(cam.fov * Math.PI / 360) / Math.min(1, size.width / size.height) * 1.05
    cam.near = 0.005; cam.far = 100; cam.updateProjectionMatrix()
    controls.target.copy(c); cam.position.copy(c.clone().add(new THREE.Vector3(0.75, 0.6, 1).normalize().multiplyScalar(dist))); controls.update()
  }, [k, controls]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}
function Parts({ def, ex, sel, onSel, labels, lang, vis }: { def: ItemDef; ex: number; sel: string | null; onSel: (id: string) => void; labels: boolean; lang: 'en' | 'ar'; vis: (id: string) => boolean }) {
  const cur = useRef(ex), g = useRef<THREE.Group>(null)
  const pcs = useMemo(() => def.pieces.filter(p => p.geo.getAttribute('position')?.count), [def])
  const mats = useMemo(() => pcs.map(p => new THREE.MeshStandardMaterial({ color: KMATS[p.mat].c, metalness: KMATS[p.mat].m, roughness: KMATS[p.mat].r, side: THREE.DoubleSide })), [pcs])
  useEffect(() => () => mats.forEach(m => m.dispose()), [mats])
  useEffect(() => { pcs.forEach((p, i) => mats[i].emissive.setHex(sel && (p.id === sel || (p.ident !== 'item' && pcs.find(x => x.id === sel)?.ident === p.ident)) ? 0xc25400 : 0)) }, [sel, pcs, mats])
  useFrame((_, dt) => {
    cur.current += (ex - cur.current) * (RM ? 1 : 1 - Math.exp(-dt * 3))
    g.current?.children.forEach((c, i) => { const e = pcs[i]?.ex; if (e) c.position.set(e[0] * cur.current * 2.2, e[1] * cur.current * 2.2, e[2] * cur.current * 2.2) })
  })
  const L = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  return <group scale={MM}>
    <group ref={g}>{pcs.map((p, i) => <mesh key={p.id} visible={vis(p.id)} geometry={p.geo} material={mats[i]} onClick={e => { e.stopPropagation(); onSel(p.id) }} />)}</group>
    {labels && pcs.filter(p => vis(p.id)).map(p => { p.geo.computeBoundingBox(); const c = p.geo.boundingBox!.getCenter(new THREE.Vector3()); const e = p.ex
      return <Html key={p.id + 'l'} position={[c.x + e[0] * 2.2 * ex, c.y + e[1] * 2.2 * ex + 25, c.z + e[2] * 2.2 * ex]} center zIndexRange={[20, 0]}>
        <button className={'lb tp-lb' + (sel === p.id ? ' on' : '')} onClick={() => onSel(p.id)}>{L(p.n)}{p.q > 1 ? ` ×${p.q}` : ''}</button></Html> })}
  </group>
}
// what each piece of a catalogue item does; hardware pieces take their role from the register (IDENTS)
const ROLE: Record<string, Tx> = {
  rails: ['The two side rails carry the load between supports and keep the cables in. Splices bolt to them.', 'الحافتان الجانبيتان تحملان الحمل بين الدعامات وتبقيان الكابلات داخلها، وتُثبت عليهما ألواح الوصل.'],
  rungs: ['Cross members the cables lie on; they tie the rails together and let air reach the cables.', 'عوارض عرضية تستقر عليها الكابلات، تربط الحافتين وتسمح بوصول الهواء إليها.'],
  sb: ['Solid bottom: a continuous floor that supports small cables everywhere and shields them.', 'القاع المصمت: أرضية متصلة تسند الكابلات الصغيرة في كل مكان وتحميها.'],
  plateL: ['Splice plate on the near rail: joins two lengths, carries the bending load and the earth path.', 'لوح الوصل على الحافة القريبة: يصل طولين ويحمل الانحناء ومسار التأريض.'],
  plateR: ['Splice plate on the far rail: joins two lengths, carries the bending load and the earth path.', 'لوح الوصل على الحافة البعيدة: يصل طولين ويحمل الانحناء ومسار التأريض.'],
  plate: ['Rounded plate that lets cables leave the tray without bending over a sharp edge.', 'لوح مستدير يسمح للكابلات بالخروج من الحامل دون الانحناء على حافة حادة.'],
  braid: ['Flexible copper conductor that keeps the earth path across a joint that is not bolted rigidly (expansion splice, hinge).', 'موصل نحاسي مرن يحافظ على مسار التأريض عبر وصلة غير مثبتة بإحكام (وصلة تمدد أو مفصل).'],
  lugs: ['Lugs and bolts that fix the jumper to each rail.', 'أطراف ومسامير تثبت الموصل على كل حافة.'],
  chan: ['Strut channel of the trapeze: the tray sits on it between the two hanger rods.', 'قناة الحامل المعلق: يستقر عليها الحامل بين قضيبي التعليق.'],
  br: ['Bracket that holds the tray down on the support against wind and cable pulling.', 'كتيفة تثبت الحامل على الدعامة ضد الرياح وسحب الكابلات.'],
  body: ['Clamp body: grips the rail or the conductor when its screw is tightened.', 'جسم المشبك: يمسك الحافة أو الموصل عند شد البرغي.'],
  screw: ['Set screw that tightens the clamp.', 'برغي يشد المشبك.'], bolt: ['Bolt that tightens the clamp.', 'مسمار يشد المشبك.'],
  sheet: ['Cover: keeps sun, dropped objects and debris off the cables.', 'الغطاء: يحمي الكابلات من الشمس والأجسام الساقطة والأوساخ.'],
  louv: ['Louvres let heat out of a covered tray.', 'فتحات تهوية تُخرج الحرارة من الحامل المغطى.'],
  strap: ['Strap that wraps round the tray and holds the cover on.', 'شريط يلتف حول الحامل ويثبت الغطاء.'],
}
const roleOf = (p: Piece): Tx | null => p.ident !== 'item' ? IDENTS[p.ident]?.d ?? null : p.id === 'rungs' && /Solid/.test(p.n[0]) ? ROLE.sb : ROLE[p.id] ?? null
const ITX = {
  en: { asm: 'Assemble', dis: 'Take apart', ex: 'Apart', labels: 'Labels', piece: 'Piece', pn: 'B-Line no.', qty: 'Qty', item: 'part of this catalogue number', none: 'confirm from the B-Line catalogue', steps: 'Assemble step by step', end: 'End steps', step: 'Step', only: 'Only this piece', all: 'Show all pieces', prev: 'Previous', next: 'Next' },
  ar: { asm: 'التجميع', dis: 'التفكيك', ex: 'التفكيك', labels: 'التسميات', piece: 'القطعة', pn: 'رقم B-Line', qty: 'العدد', item: 'جزء من رقم الكتالوج هذا', none: 'يُؤكَّد من كتالوج B-Line', steps: 'التجميع خطوة بخطوة', end: 'إنهاء الخطوات', step: 'الخطوة', only: 'هذه القطعة فقط', all: 'أظهر كل القطع', prev: 'السابق', next: 'التالي' },
}
export function ItemWin({ def, fin, lang, title, note, pn, extra }: { def: ItemDef; fin: string; lang: 'en' | 'ar'; title: string; note?: string; pn: string; extra?: ReactNode }) {
  const t = ITX[lang], L = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const theme = useTheme()
  const [ex, setEx] = useState(0.6)
  const [labels, setLabels] = useState(true)
  const [sel, setSel] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const [only, setOnly] = useState(false)
  const box = useMemo(() => { const b = new THREE.Box3(); def.pieces.forEach((p: Piece) => { p.geo.computeBoundingBox(); if (p.geo.boundingBox) b.union(p.geo.boundingBox) }); return b.expandByScalar(b.getSize(new THREE.Vector3()).length() * 0.04) }, [def])
  const pcs = def.pieces.filter(p => p.geo.getAttribute('position')?.count)
  // B-Line numbers only: the item carries the number built from the catalogue key; hardware shows its number only when the register lists it
  const pnOf = (p: Piece) => { if (p.ident === 'item') return pn; const n = IDENTS[p.ident]?.pn(fin) ?? ''; return n && lookup(n) ? n : '' }
  // steps follow the order the pieces go together: the item first, then its hardware
  const order = pcs.map(p => p.id)
  const cur = step ? order[step - 1] : sel
  const vis = (id: string) => step ? order.indexOf(id) < step : only && sel ? id === sel : true
  const cp = pcs.find(p => p.id === cur) ?? null, role = cp ? roleOf(cp) : null
  useEffect(() => { setStep(0); setOnly(false); setSel(null) }, [def.key])
  const sp = !step && sel ? pcs.find(p => p.id === sel) ?? null : null, spRole = sp ? roleOf(sp) : null
  useElReport(sp ? { key: def.key + sp.id, name: sp.n[0], desc: spRole ? L(spRole) : undefined, pn: pnOf(sp) || undefined } : null)
  const anim = (to: number) => { const from = ex, t0 = performance.now(); const f = () => { const u = Math.min(1, (performance.now() - t0) / 1200); setEx(from + (to - from) * u); if (u < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }
  return <div className="tw3 tw3-item">
    <Canvas camera={{ fov: 36, position: [1, 0.8, 1.4] }} dpr={[1, 2]} gl={{ preserveDrawingBuffer: true, antialias: true }} onPointerMissed={() => setSel(null)}>
      <color attach="background" args={[theme === 'light' ? '#eef1f4' : '#1d2227']} />
      <hemisphereLight args={['#ffffff', theme === 'light' ? '#8b949c' : '#3a4046', 0.8]} />
      <directionalLight position={[3, 6, 4]} intensity={1.3} />
      <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#ffe2c4" />
      <Env />
      <Parts def={def} ex={ex} sel={cur} onSel={id => { if (!step) setSel(id) }} labels={labels} lang={lang} vis={vis} />
      <OrbitControls makeDefault enableDamping />
      <Fit box={box} k={def.key} />
    </Canvas>
    <div className="tw3-top">{title && <b>{title}</b>}{extra ?? (pn && <code>{pn}</code>)}{note && <small className="tw3-note">{note}</small>}</div>
    <div className="tw3-info tw3-ctl">
      {cp && <div className="cadw-info tw3-pinfo"><b>{L(cp.n)}{cp.q > 1 ? ` ×${cp.q}` : ''}</b>{role && <span>{L(role)}</span>}
      {!step && <button onClick={() => setOnly(!only)}>{only ? t.all : t.only}</button>}</div>}
      <button onClick={() => anim(0)}>{t.asm}</button><button onClick={() => anim(1)}>{t.dis}</button>
      <label>{t.ex}<input type="range" min={0} max={100} value={Math.round(ex * 100)} onChange={e => setEx(+e.target.value / 100)} /></label>
      <button className={labels ? 'on' : ''} aria-pressed={labels} onClick={() => setLabels(!labels)}>{t.labels}</button>
          <span className="cadw-steps tw3-steps">{step ? <>
      <button aria-label={t.prev} disabled={step <= 1} onClick={() => setStep(step - 1)}>{lang === 'ar' ? '→' : '←'}</button>
      <span>{t.step} {step} / {order.length}</span>
      <button aria-label={t.next} disabled={step >= order.length} onClick={() => setStep(step + 1)}>{lang === 'ar' ? '←' : '→'}</button>
      <button onClick={() => setStep(0)}>{t.end}</button></> : <button onClick={() => { setOnly(false); setEx(0.35); setStep(1) }}>{t.steps}</button>}</span>
    </div>

    <table className="facts tw3-list"><thead><tr><th>{t.piece}</th><th>{t.qty}</th><th>{t.pn}</th></tr></thead><tbody>
      {pcs.map(p => <tr key={p.id} className={cur === p.id ? 'on' : ''} onClick={() => { if (!step) setSel(p.id) }}><td>{L(p.n)}</td><td>{p.q}</td><td><code>{pnOf(p) || t.none}</code>{p.ident === 'item' && pnOf(p) ? <small> ({t.item})</small> : null}</td></tr>)}
    </tbody></table>
  </div>
}
