import { useState, type ReactNode } from 'react'
import { SCENES } from '../content/scenes'
import type { Topic } from '../content/scenes/types'
import { useLang } from '../i18n'
import { cleanSView, lessonTurns } from '../lib/lessonPrompt'
import type { AnyView } from '../lib/teacher'
import Stage from './Stage'
import Teacher from './Teacher'

const clean = cleanSView(SCENES)

// An illustrated lesson: the drawing, its scene picker and the lecture controls stay together at the
// top of the screen; the teacher's paragraphs and the question box scroll underneath.
export default function Lesson({ topic, children, onSlide }: { topic: Topic; children?: ReactNode; onSlide?: (i: number) => void }) {
  const { lang } = useLang()
  const [scene, setScene] = useState(topic.scenes[0])
  const [focus, setFocus] = useState<string[]>([])
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [zoom, setZoom] = useState<number | undefined>()
  const [picked, setPicked] = useState<string | null>(null)
  const [subtitle, setSubtitle] = useState('')
  const [barHost, setBarHost] = useState<HTMLDivElement | null>(null)
  const sc = SCENES[scene] ?? SCENES[topic.scenes[0]]
  const L = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])

  const show = (id: string) => { setScene(id); setFocus([]); setNotes({}); setZoom(undefined); setPicked(null) }
  const applyView = (v: AnyView) => {
    if (v.scene && SCENES[v.scene]) setScene(v.scene)
    setFocus(v.focus ?? []); setNotes(v.notes ?? {}); setZoom(v.zoom); setPicked(null)
  }
  const lecture = () => topic.slides.map(sl => ({
    text: sl[lang],
    view: { scene: sl.s, focus: sl.f ?? [], notes: Object.fromEntries(Object.entries(sl.n ?? {}).map(([k, v]) => [k, L(v)])), zoom: sl.z },
  }))
  const pickedLabel = picked && sc.parts[picked] ? L(sc.parts[picked]) : ''
  const Custom = sc.custom
  const tx = lang === 'ar'
    ? { start: 'ابدأ المحاضرة', ph: 'اسأل عن هذا الدرس: سيشرح المعلم على الرسم…', tap: 'انقر أي جزء من الرسم لمعرفة ما هو.', ref: 'ملاحظات مرجعية', scenes: 'الرسوم' }
    : { start: 'Start the lecture', ph: 'Ask about this lesson: the teacher explains on the drawing…', tap: 'Tap any part of the drawing to see what it is.', ref: 'Reference notes', scenes: 'Drawings' }

  return <><div className="lesson">
    <div className="stagewrap">
      <div className="stagebox">
        {Custom ? <Custom focus={focus} notes={notes} picked={picked} onPick={id => setPicked(p => (p === id ? null : id))} />
          : <Stage scene={sc} lang={lang} focus={focus} notes={notes} zoom={zoom} picked={picked} onPick={id => setPicked(p => (p === id ? null : id))} />}
      </div>
      <p className="capline" aria-live="polite">{subtitle || pickedLabel || <span className="mutd">{L([sc.en, sc.ar])} · {tx.tap}</span>}</p>
      <div className="vtools scenes" role="tablist" aria-label={tx.scenes}>
        {topic.scenes.map(id => SCENES[id] && <button key={id} role="tab" aria-selected={id === scene} className={id === scene ? 'on' : ''} onClick={() => show(id)}>{L([SCENES[id].en, SCENES[id].ar])}</button>)}
        {!topic.scenes.includes(scene) && <button className="on" role="tab" aria-selected>{L([sc.en, sc.ar])}</button>}
        {(focus.length > 0 || picked) && <button onClick={() => { setFocus([]); setNotes({}); setPicked(null) }} aria-label="reset" title="⟲">⟲</button>}
      </div>
      <div className="tbar" ref={setBarHost} />
    </div>
    <Teacher ctxKey={topic.id} resetKey={topic.id} barHost={barHost} lectureLabel={tx.start} askPh={tx.ph}
      lecture={lecture} clean={clean} onView={applyView} onSubtitle={setSubtitle}
      onSeg={(i, k) => { if (k === 'lecture') onSlide?.(i) }}
      turns={(q, step, web, history, extra) => lessonTurns({ topic, scenes: SCENES, scene, picked, lang, q, step, web, history, extra })}
      suggest={topic.suggest[lang]} tools={topic.id === 'eto' || topic.id === 'tray'} />
  </div>
    {children && <section className="refsec"><h2>{tx.ref}</h2>{children}</section>}
  </>
}
