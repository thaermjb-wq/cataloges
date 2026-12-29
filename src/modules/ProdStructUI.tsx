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
  interact: ['Place in the electrical system', 'الموقع في المنظومة الكهربائية'], links: ['Characteristics', 'الخصائص'], units: ['Units that use it', 'الوحدات المستخدمة'],
  serves: ['Job on site', 'الوظيفة في الموقع'], prods: ['The range', 'التشكيلة'], whyprod: ['Options', 'الخيارات'],
}

export default function ProdOv({ ty, items, chapters, name, line, lang, onRead, onAsk, extra, adds, idp }: {
  ty: EType | null; items?: It[]; chapters?: DeepChapter[]; name: Tx; line?: Tx[]; lang: 'en' | 'ar'
  onRead: (id: string) => void; onAsk: (q: string) => void; extra?: Partial<Record<QK, ReactNode>>; adds?: (k: QK) => ReactNode; idp: string
}) {
  const ans = useMemo(() => prodAns({ ty, items, chapters, name, line }), [ty, items, chapters, name, line])
  return <StructOverview title={lang === 'ar' ? name[1] : name[0]} ans={ans} chapters={chapters ?? []} lang={lang} onRead={onRead} onAsk={onAsk} extra={extra} adds={adds} topics={PTOPIC} idp={idp} />
}
