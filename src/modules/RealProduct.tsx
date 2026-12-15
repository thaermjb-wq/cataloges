import { useEffect, useState } from 'react'
import { useLang } from '../i18n'

/* Photos the learner adds are stored in this browser (IndexedDB), never uploaded.
   Use only pictures you have the right to use, such as manufacturer sales-kit images. */
const open = () => new Promise<IDBDatabase>((ok, err) => {
  const r = indexedDB.open('exacademy', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('photos')
  r.onsuccess = () => ok(r.result)
  r.onerror = () => err(r.error)
})
async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await open()
  return new Promise((ok, err) => { const r = fn(db.transaction('photos', mode).objectStore('photos')); r.onsuccess = () => ok(r.result as T); r.onerror = () => err(r.error) })
}

export function usePhoto(key: string) {
  const [url, setUrl] = useState<string | null>(null)
  const [err, setErr] = useState<'' | 'type' | 'save'>('')
  useEffect(() => {
    let u: string | null = null, live = true
    setUrl(null); setErr('')
    tx<Blob | undefined>('readonly', s => s.get(key))
      .then(b => { if (b && live) { u = URL.createObjectURL(b); setUrl(u) } })
      .catch(() => { /* storage unavailable: the slot just stays empty */ })
    return () => { live = false; if (u) URL.revokeObjectURL(u) }
  }, [key])
  const save = async (f: File) => {
    if (!f.type.startsWith('image/')) { setErr('type'); return }
    setUrl(URL.createObjectURL(f)); setErr('')
    try { await tx('readwrite', s => s.put(f, key)) } catch { setErr('save') }
  }
  const clear = async () => { setUrl(null); try { await tx('readwrite', s => s.delete(key)) } catch { /* nothing stored */ } }
  return { url, err, save, clear }
}

export function RefCards({ keys }: { keys: string[] }) {
  const { refs } = useLang()
  return <>{keys.flatMap(k => refs[k] ?? []).map(r => (
    <div className="ref" key={r.line}>
      <b dir="ltr">{r.line}</b>
      <ul>{r.facts.map(f => <li key={f}>{f}</li>)}</ul>
      <div className="links">{r.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.t} ↗</a>)}</div>
    </div>
  ))}</>
}

export function RealProductPanel({ pkey, photo, showing, onShow }: {
  pkey: string; photo: ReturnType<typeof usePhoto>; showing: boolean; onShow: (on: boolean) => void
}) {
  const { t, refs } = useLang()
  const id = `ph-${pkey}`
  return (
    <details className="real" open>
      <summary>{t.realProduct}: <span dir="ltr">{(refs[pkey] ?? []).map(r => r.line.replace(/^Eaton (Crouse-Hinds )?/, '')).join(' · ')}</span></summary>
      <RefCards keys={[pkey]} />
      <p className="note">{t.realNote}</p>
      <div className="photo">
        {photo.url
          ? <>
              <button className="thumb" onClick={() => onShow(!showing)} aria-pressed={showing}><img src={photo.url} alt={t.photoAlt} /></button>
              <div className="row"><button onClick={() => onShow(!showing)}>{showing ? t.hidePhoto : t.showBeside}</button><button onClick={() => { onShow(false); photo.clear() }}>{t.remove}</button></div>
            </>
          : <label htmlFor={id} className="drop">{t.addPhoto}
              <input id={id} type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) { photo.save(f); onShow(true) } e.target.value = '' }} /></label>}
        {photo.err && <p className="note">{photo.err === 'type' ? t.photoType : t.photoSaveFail}</p>}
        <p className="note">{t.photoNote}</p>
      </div>
    </details>
  )
}
