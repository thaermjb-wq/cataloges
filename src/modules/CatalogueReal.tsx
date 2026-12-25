// The real product, before the teaching model: the catalogue photos (background erased) of the Eaton family
// the 3D lab shows, and the real parts that go into it, from the private libraries (public/eaton/*.json).
// Nothing is drawn or invented here: every picture is a catalogue picture with its source page. When the
// private data is absent (public build), the panel renders nothing.
import { useEffect, useState } from 'react'
import { useEnt, type Ent } from '../lib/eaton'

type Img = { id: string; lab: string; doc: string; page: number; k: 'pho' | 'drw'; src: Ent; cut?: Ent }
type Item = { id: string; name: string; models: string[]; imgs: Img[] }
type LibJ = { sections: { id: string; items: Item[] }[] }
type Kind = 'lcs' | 'db' | 'comp' | 'jb' | 'light' | 'plug'
const cache: Partial<Record<Kind, Promise<LibJ | null>>> = {}
const load = (k: Kind) => (cache[k] ??= fetch(`eaton/${k}.json`).then(r => (r.ok ? r.json() : null)).catch(() => null))

type Ref = [Kind, string, string?]   // library, item id, section id (when the item id repeats across sections)
type Cfg = { main: Ref[]; parts: Ref[]; lt: Kind }
const CFG: Record<string, Cfg> = {
  st: { main: [['lcs', 'ghg41'], ['lcs', 'ghg414'], ['lcs', 'ghg43'], ['lcs', 'ghg44']], parts: [['comp', 'ceagctl'], ['comp', 'glands', 'entry'], ['comp', 'plugs', 'entry'], ['comp', 'breather', 'entry']], lt: 'lcs' },
  exd: { main: [['lcs', 'efsd'], ['lcs', 'efs'], ['lcs', 'eds']], parts: [['comp', 'emp'], ['comp', 'glands', 'entry'], ['comp', 'plugs', 'entry'], ['comp', 'sealing', 'entry']], lt: 'lcs' },
  db: { main: [['db', 'agp17'], ['db', 'ghg619'], ['db', 'ghg62d'], ['db', 'ghg66d'], ['db', 'ejbp']], parts: [['comp', 'ghg622'], ['comp', 'ghg624'], ['comp', 'ghg625'], ['comp', 'ghg758'], ['comp', 'ghg635'], ['comp', 'glands', 'entry']], lt: 'db' },
}
export const hasCatalogueReal = (key: string) => key in CFG

const TX = {
  en: { h: 'The real product: catalogue photos', lead: 'Every picture below is from the Eaton catalogues, with its source page. The 3D model further down is a teaching model for taking the product apart.', parts: 'The real parts that go into it', all: 'All models and order numbers →', models: 'models listed', page: 'p.' },
  ar: { h: 'المنتج الحقيقي: صور الكتالوج', lead: 'كل صورة أدناه من كتالوجات Eaton مع صفحة مصدرها. النموذج ثلاثي الأبعاد في الأسفل نموذج تعليمي لتفكيك المنتج.', parts: 'الأجزاء الحقيقية التي تدخل فيه', all: 'كل الموديلات وأرقام الطلب ←', models: 'موديل مذكور', page: 'ص.' },
}

function Pic({ m, big }: { m: Img; big?: boolean }) {
  const u = useEnt(m.cut ?? m.src)
  return u ? <img className={(m.cut ? 'cutout' : '') + (big ? ' big' : '')} src={u} alt={m.lab} loading="lazy" /> : <span className="eat-ph" aria-hidden="true" />
}

export default function CatalogueReal({ pkey, lang }: { pkey: string; lang: 'en' | 'ar' }) {
  const c = CFG[pkey]
  const t = TX[lang]
  const [libs, setLibs] = useState<Partial<Record<Kind, LibJ | null>>>({})
  const [fam, setFam] = useState(0)
  const [pick, setPick] = useState(0)
  useEffect(() => {
    let live = true
    setFam(0); setPick(0)
    if (!c) return
    const ks = [...new Set([...c.main, ...c.parts].map(r => r[0]))]
    Promise.all(ks.map(k => load(k).then(j => [k, j] as const))).then(r => { if (live) setLibs(Object.fromEntries(r)) })
    return () => { live = false }
  }, [pkey]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!c) return null
  const find = ([k, id, sec]: Ref) => libs[k]?.sections.filter(s => !sec || s.id === sec).flatMap(s => s.items).find(i => i.id === id)
  const photos = (i?: Item) => (i?.imgs ?? []).filter(m => m.k === 'pho')
  const main = c.main.map(find).filter((i): i is Item => !!i && photos(i).length > 0)
  if (!main.length) return null
  const cur = main[Math.min(fam, main.length - 1)]
  const pics = photos(cur)
  const hero = pics[Math.min(pick, pics.length - 1)]
  const parts = c.parts.map(find).filter((i): i is Item => !!i && photos(i).length > 0)
  return <section className="crl" aria-label={t.h}>
    <header><h3>{t.h}</h3><p className="note">{t.lead}</p></header>
    <div className="eat-chips">{main.map((i, n) => <button key={i.id} className={'chip' + (n === fam ? ' on' : '')} aria-pressed={n === fam} onClick={() => { setFam(n); setPick(0) }}>{i.name.split(':')[0]}</button>)}</div>
    <div className="crl-main">
      <figure className="crl-hero"><Pic m={hero} big /><figcaption><b>{hero.lab}</b><small>{hero.doc} · {t.page}{hero.page}</small></figcaption></figure>
      <div className="crl-side">
        <p className="crl-name">{cur.name}{cur.models.length > 0 && <small> · {cur.models.length} {t.models}</small>}</p>
        <div className="crl-thumbs">{pics.slice(0, 16).map((m, n) => <button key={m.id} className={n === pick ? 'on' : ''} aria-pressed={n === pick} title={m.lab} onClick={() => setPick(n)}><Pic m={m} /></button>)}</div>
        {cur.models.length > 0 && <p className="crl-codes">{cur.models.slice(0, 8).map(x => <code key={x}>{x}</code>)}</p>}
        <a className="linkish" href={`#ex/eaton?lt=${c.lt}`}>{t.all}</a>
      </div>
    </div>
    {parts.length > 0 && <>
      <h4>{t.parts}</h4>
      <div className="crl-parts">{parts.map(i => <figure key={i.id}><Pic m={photos(i)[0]} /><figcaption>{i.name.split('(')[0]}</figcaption></figure>)}</div>
    </>}
  </section>
}
