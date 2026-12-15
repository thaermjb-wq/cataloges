// Real-world photographs beside the teaching models. Every photo is freely licensed on Wikimedia Commons
// (CC0, public domain, CC BY or CC BY-SA), shown unchanged except for resizing, with its author, licence and
// source page as the licence requires. They show TYPICAL equipment of each kind, not a specific project or
// a specific manufacturer's product. docs/PHOTO_CREDITS.md lists them all.
import type { Skid } from '../content/facilities'
import RAW from '../content/photos.json'

export type Ph = { f: string; w: number; h: number; what: [string, string]; by: string; lic: string; licUrl: string; page: string }
export const PHOTOS = RAW as unknown as Record<string, Ph>

// Skids whose look is better matched by another subject than by their 3D shape
const SKID_ALIAS: Record<string, string> = {
  sub: 's_bldg', gsub: 's_bldg', rsub: 's_bldg', psub: 's_bldg', tsub: 's_bldg', lsub: 's_bldg', ehouse: 's_bldg',
  crane: 's_offdeck', rack: 's_piperack', gtg: 's_gt', gtgs: 's_gt', arms: 's_jetty', cooling: 's_cooltower',
}
const SHAPE_ALIAS: Record<string, string> = { vsep: 's_hsep', esp: 's_wellhead', lngtank: 's_lngtank', reactor: 's_reactor' }
// Lab product → the photo subject that shows the same kind of product
const PROD_ALIAS: Record<string, string> = { st: 'i_lcs', exd: 'i_cs', db: 'i_db', sg: 'i_swg', ct: 'i_tray' }

const pick = (...ks: (string | undefined)[]) => { for (const k of ks) if (k && PHOTOS[k]) return k; return null }
export const facPhoto = (id: string) => pick('f_' + id)
export const skidPhoto = (s: Skid) => pick('k_' + s.id, SKID_ALIAS[s.id], 's_' + s.shape, SHAPE_ALIAS[s.shape])
export const itemPhoto = (k: string) => pick('i_' + k)
export const prodPhoto = (k: string) => pick(PROD_ALIAS[k])

const L = (x: [string, string], lang: 'en' | 'ar') => (lang === 'ar' ? x[1] : x[0])

export function Credit({ p, lang }: { p: Ph; lang: 'en' | 'ar' }) {
  return <small className="ph-credit" dir="ltr">
    {lang === 'ar' ? 'صورة' : 'Photo'}: {p.by || 'unknown author'} · <a href={p.licUrl || p.page} target="_blank" rel="noopener noreferrer">{p.lic}</a> · <a href={p.page} target="_blank" rel="noopener noreferrer">Wikimedia Commons ↗</a>
  </small>
}

export function PhotoFig({ k, lang, onOpen }: { k: string | null; lang: 'en' | 'ar'; onOpen?: () => void }) {
  if (!k) return null
  const p = PHOTOS[k]
  return <figure className="ph-fig">
    <button className="ph-img" onClick={onOpen} disabled={!onOpen} aria-label={L(p.what, lang)}>
      <img src={`photos/${p.f}`} alt={L(p.what, lang)} loading="lazy" width={p.w} height={p.h} />
    </button>
    <figcaption><b>{lang === 'ar' ? 'مثال حقيقي' : 'Real example'}:</b> {L(p.what, lang)}<Credit p={p} lang={lang} /></figcaption>
  </figure>
}

// Full-size photo laid over the 3D viewer
export function PhotoOverlay({ k, lang, onClose }: { k: string; lang: 'en' | 'ar'; onClose: () => void }) {
  const p = PHOTOS[k]
  return <div className="ph-over" role="dialog" aria-label={L(p.what, lang)}>
    <img src={`photos/${p.f}`} alt={L(p.what, lang)} />
    <div className="ph-cap"><b>{L(p.what, lang)}</b><Credit p={p} lang={lang} /></div>
    <button className="ph-close" onClick={onClose}>{lang === 'ar' ? 'العودة إلى ثلاثي الأبعاد' : 'Back to 3D'} ✕</button>
  </div>
}
