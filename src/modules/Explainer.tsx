import { useState } from 'react'
import { TOPICS } from '../content/scenes'
import { OG101_LONG } from '../content/og101Long'
import { useLang } from '../i18n'
import { saveMap } from '../lib/maps'
import { useProgress } from '../lib/progress'
import Lesson from './Lesson'

// Oil and gas 101 as an illustrated lecture, followed by the full reading lecture in ten chapters.
// Progress counts the six chapters of the old player.
export default function Explainer() {
  const { seeChapter } = useProgress()
  const n = TOPICS.og101.slides.length
  return <Lesson topic={TOPICS.og101} onSlide={i => seeChapter(Math.min(5, Math.floor((i * 6) / n)))}><LongLecture /></Lesson>
}

function LongLecture() {
  const { lang } = useLang()
  const T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const [open, setOpen] = useState<string | null>(OG101_LONG[0].id)
  const [saved, setSaved] = useState(false)
  const words = OG101_LONG.reduce((a, c) => a + c.p.reduce((b, p) => b + T(p).split(/\s+/).length, 0), 0)
  const save = () => {
    saveMap(lang === 'ar' ? 'أساسيات النفط والغاز: 10 فصول' : 'Oil and gas 101: 10 chapters', { id: 'r', t: lang === 'ar' ? 'أساسيات النفط والغاز' : 'Oil and gas 101', src: 'og', kids: OG101_LONG.map(c => ({ id: c.id, t: T(c.t), d: T(c.key[0]), src: 'og', kids: c.p.map((p, i) => ({ id: `${c.id}${i}`, t: T(p).split(/[.:،]/)[0].slice(0, 80), d: T(p), src: 'og' })) })) }, 'Oil & Gas Academy')
    setSaved(true)
  }
  return <div className="og-long">
    <h3>{lang === 'ar' ? 'المحاضرة الكاملة: 10 فصول' : 'The full lecture: 10 chapters'} <small>({words} {lang === 'ar' ? 'كلمة' : 'words'})</small></h3>
    <p className="note">{lang === 'ar' ? 'معلومات نموذجية للتعليم بأرقام مقربة؛ وثائق المشروع والمعايير وبيانات المشغل هي المرجع.' : 'Typical facts for teaching, figures rounded; project documents, standards and operators\' data decide.'}</p>
    <nav className="og-toc">{OG101_LONG.map(c => <button key={c.id} className={open === c.id ? 'on' : ''} onClick={() => setOpen(open === c.id ? null : c.id)}>{T(c.t)}</button>)}</nav>
    {OG101_LONG.filter(c => c.id === open).map(c => <article key={c.id} className="og-ch">
      <h4>{T(c.t)}</h4>
      {c.p.map((p, i) => <p key={i}>{T(p)}</p>)}
      <p className="og-key"><b>{lang === 'ar' ? 'المفاهيم الأساسية' : 'Key terms'}:</b> {T(c.key[0])}</p>
      <div className="row">
        {OG101_LONG.indexOf(c) > 0 && <button onClick={() => setOpen(OG101_LONG[OG101_LONG.indexOf(c) - 1].id)}>{lang === 'ar' ? '→ السابق' : '← Previous'}</button>}
        {OG101_LONG.indexOf(c) < OG101_LONG.length - 1 && <button className="primary" onClick={() => setOpen(OG101_LONG[OG101_LONG.indexOf(c) + 1].id)}>{lang === 'ar' ? 'التالي ←' : 'Next →'}</button>}
      </div>
    </article>)}
    <button onClick={save}>{saved ? '✓ ' : ''}{lang === 'ar' ? 'احفظ الفصول العشرة في خرائطي' : 'Save the 10 chapters to My Maps'}</button>
  </div>
}
