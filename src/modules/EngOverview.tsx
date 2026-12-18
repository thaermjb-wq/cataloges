// The engineering overview of a product type, for the Overview step: an idea of the whole product in eight
// short points. In depth then takes each point and each characteristic in detail.
import type { EType } from '../content/eng'

export default function EngOverview({ ty, ar, tray }: { ty: EType; ar: boolean; tray?: boolean }) {
  const T = (x: [string, string]) => (ar ? x[1] : x[0])
  const rows: [[string, string], [string, string]][] = [
    [['Purpose', 'الغرض'], ty.purpose], [['The problem it solves', 'المشكلة التي يحلها'], ty.problem], [['Application', 'التطبيق'], ty.application],
    [['Construction', 'التركيب'], ty.construction], [['Working principle', 'مبدأ العمل'], ty.principle], [['In the system', 'في المنظومة'], ty.integration],
    [['Variations', 'التنويعات'], ty.variations], [tray ? ['Site requirements', 'متطلبات الموقع'] : ['Hazardous-area requirements', 'متطلبات المناطق الخطرة'], ty.exreq],
  ]
  return <div className="eng-ov">
    <h4>{ar ? 'نظرة هندسية' : 'The engineering in brief'}: {T(ty.n)}</h4>
    <dl>{rows.map(([k, v], i) => <div key={i}><dt>{T(k)}</dt><dd>{T(v)}</dd></div>)}</dl>
    <p className="note">{ar ? 'التفاصيل في «بعمق»: رقم القطعة أولًا، ثم الحماية والتقنين، ثم التركيب والاختيار.' : 'The details are in In depth: the part number first, then protection and rating, then construction and selection.'}</p>
  </div>
}
