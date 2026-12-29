// A product page's Overview in the owner's structure (see content/prodStruct).
import { useMemo, type ReactNode } from 'react'
import type { EType } from '../content/eng'
import type { DeepChapter, Tx } from '../content/deep'
import type { It } from '../content/facilities'
import type { QK } from '../content/structure'
import { prodAns } from '../content/prodStruct'
import StructOverview from './StructOverview'

// headings worded for a product rather than a facility; the sequence stays the owner's
const PTOPIC: Partial<Record<QK, Tx>> = {
  interact: ['How it fits into the electrical system', 'كيف يندمج في المنظومة الكهربائية'], links: ['How its characteristics work together', 'كيف تعمل خصائصه معًا'],
  units: ['The units that use it', 'الوحدات التي تستخدمه'], inout: ['Indoors and outdoors', 'داخل المباني وخارجها'], where: ['Where it sits on site', 'أين يقع في الموقع'],
  serves: ['Its job on site', 'وظيفته في الموقع'], prods: ['The range', 'التشكيلة'], whyprod: ['Why each option exists', 'لماذا يوجد كل خيار'],
  install: ['How it is installed', 'كيف يُركّب'], specs: ['How to choose it', 'كيف تختاره'],
}

export default function ProdOv({ ty, items, chapters, name, line, lang, onRead, onAsk, extra, adds, idp }: {
  ty: EType | null; items?: It[]; chapters?: DeepChapter[]; name: Tx; line?: Tx[]; lang: 'en' | 'ar'
  onRead: (id: string) => void; onAsk: (q: string) => void; extra?: Partial<Record<QK, ReactNode>>; adds?: (k: QK) => ReactNode; idp: string
}) {
  const ans = useMemo(() => prodAns({ ty, items, chapters, name, line }), [ty, items, chapters, name, line])
  return <StructOverview title={lang === 'ar' ? name[1] : name[0]} ans={ans} chapters={chapters ?? []} lang={lang} onRead={onRead} onAsk={onAsk} extra={extra} adds={adds} topics={PTOPIC} idp={idp} />
}
