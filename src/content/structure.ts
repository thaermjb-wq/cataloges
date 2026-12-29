// The owner's knowledge structure for every Overview and In depth (17 Dec): three parts, each a fixed list of
// questions, always in this order. The Overview answers every question briefly; In depth gives the details of
// each, chapter by chapter, in the same order. "Understand the need first, why that need exists, then identify and
// quantify the business opportunity" — and no estimate without its engineering logic.
import type { Tx } from './deep/types'

export type QK = 'why' | 'found' | 'hist' | 'parts' | 'works' | 'interact' | 'links'
  | 'units' | 'inout' | 'where' | 'serves'
  | 'prods' | 'whyprod' | 'install' | 'zones' | 'specs' | 'newtech' | 'size'

export const PART_N: Tx[] = [
  ['Subject overview and fundamental understanding', 'نظرة عامة على الموضوع والفهم الأساسي'],
  ['Facilities and infrastructure', 'المنشآت والبنية التحتية'],
  ['Electrical requirements and business opportunities', 'المتطلبات الكهربائية وفرص الأعمال'],
]

export const QS: { k: QK; part: 0 | 1 | 2; q: Tx; s: Tx }[] = [
  { k: 'why', part: 0, q: ['Why does it exist, and what is its primary purpose?', 'لماذا يوجد، وما غرضه الأساسي؟'] , s: ['Why it exists', 'لماذا يوجد'] },
  { k: 'found', part: 0, q: ['Where is it typically found in the oil and gas industry?', 'أين يوجد عادةً في صناعة النفط والغاز؟'] , s: ['Where it is found', 'أين يوجد'] },
  { k: 'hist', part: 0, q: ['What is its history, and how has it evolved?', 'ما تاريخه، وكيف تطور؟'] , s: ['History and evolution', 'التاريخ والتطور'] },
  { k: 'parts', part: 0, q: ['What systems, equipment and components does it consist of?', 'من أي أنظمة ومعدات ومكونات يتكون؟'] , s: ['What it consists of', 'مما يتكون'] },
  { k: 'works', part: 0, q: ['How does it operate, and what are its working principles?', 'كيف يعمل، وما مبادئ عمله الأساسية؟'] , s: ['How it works', 'كيف يعمل'] },
  { k: 'interact', part: 0, q: ['How does it interact with other systems and facilities?', 'كيف يتفاعل مع الأنظمة والمنشآت الأخرى؟'] , s: ['How it interacts', 'كيف يتفاعل'] },
  { k: 'links', part: 0, q: ['How are its systems interconnected, and how does each contribute to the whole?', 'كيف ترتبط أنظمته ببعضها، وكيف يسهم كل منها في العملية كلها؟'] , s: ['How its parts connect', 'كيف ترتبط أجزاؤه'] },
  { k: 'units', part: 1, q: ['What facilities, process units, skids and equipment are in each area?', 'ما المنشآت ووحدات المعالجة والوحدات الجاهزة والمعدات في كل منطقة؟'] , s: ['Units in each area', 'الوحدات في كل منطقة'] },
  { k: 'inout', part: 1, q: ['Which are located indoors and which outdoors?', 'أيها داخل المباني وأيها في الخارج؟'] , s: ['Indoors and outdoors', 'داخل المباني وخارجها'] },
  { k: 'where', part: 1, q: ['Where exactly is each system located, and why?', 'أين يقع كل نظام بالضبط، ولماذا؟'] , s: ['Where each sits, and why', 'موقع كل نظام ولماذا'] },
  { k: 'serves', part: 1, q: ['How does each facility serve, support or connect to the others?', 'كيف تخدم كل منشأة غيرها أو تدعمها أو ترتبط بها؟'] , s: ['How it serves others', 'كيف يخدم غيره'] },
  { k: 'prods', part: 2, q: ['What electrical products are required in each facility, system and skid?', 'ما المنتجات الكهربائية المطلوبة في كل منشأة ونظام ووحدة؟'] , s: ['Products required', 'المنتجات المطلوبة'] },
  { k: 'whyprod', part: 2, q: ['Why is each product required, and what function does it serve?', 'لماذا يُطلب كل منتج، وما وظيفته؟'] , s: ['Why each product', 'لماذا كل منتج'] },
  { k: 'install', part: 2, q: ['Where exactly is each product installed?', 'أين يُركّب كل منتج بالضبط؟'] , s: ['Where each is installed', 'أين يُركّب كل منتج'] },
  { k: 'zones', part: 2, q: ['What hazardous-area classifications, zone ratings and protection apply?', 'ما تصنيفات المناطق الخطرة ودرجات المناطق ومتطلبات الحماية المطبقة؟'] , s: ['Zones and protection', 'المناطق والحماية'] },
  { k: 'specs', part: 2, q: ['Which technical specifications influence product selection?', 'ما المواصفات الفنية التي تؤثر في اختيار المنتج؟'] , s: ['Specifications', 'المواصفات'] },
  { k: 'newtech', part: 2, q: ['What new technologies are coming, and what needs and opportunities do they create?', 'ما التقنيات الجديدة، وما المتطلبات والفرص التي تخلقها؟'] , s: ['New technology', 'التقنيات الجديدة'] },
  { k: 'size', part: 2, q: ['How big is each opportunity, and what engineering logic supports it?', 'ما حجم كل فرصة، وما المنطق الهندسي الذي يدعمه؟'] , s: ['Opportunity size and logic', 'حجم الفرصة ومنطقه'] },
]
export const QOF: Record<QK, (typeof QS)[number]> = Object.fromEntries(QS.map(x => [x.k, x])) as Record<QK, (typeof QS)[number]>
export const qIndex = (k: QK) => QS.findIndex(x => x.k === k)

// Which question a facility chapter answers (its main one), from its id. Component chapters (one piece of
// equipment, valve by valve) answer "what it consists of"; the process route answers "how it operates".
export function facChQ(id: string): QK {
  const tail = id.replace(/^[a-z]+-/, '')
  if (/^(why|1)$/.test(tail)) return 'why'
  if (tail === 'hist') return 'hist'
  if (tail === 'map') return 'links'
  if (/^(flow|route|proc|test|4|safe|8)$/.test(tail) && !['wp-flow'].includes(id)) return 'works'
  if (/^(parts|decks)$/.test(tail)) return 'units'
  if (tail === 'areas') return 'inout'
  if (tail === 'civil') return 'where'
  if (/^(serve|link)$/.test(tail)) return 'serves'
  if (/^(power|5|shelter|light|earth)$/.test(tail) && !id.startsWith('wh-')) return 'prods'
  if (/^(zones|6)$/.test(tail)) return 'zones'
  if (/^(ex|7)$/.test(tail)) return 'whyprod'
  if (tail === 'spec') return 'specs'
  if (tail === 'new') return 'newtech'
  if (tail === 'size') return 'size'
  if (id === 'wh-power') return 'parts'
  return 'parts'
}
// A chapter can answer a second question too: the overview then points both questions at it.
export const ALSO: Partial<Record<string, QK[]>> = {}
export function facChAlso(id: string): QK[] {
  const tail = id.replace(/^[a-z]+-/, '')
  if (tail === 'hist') return ['found']
  if (tail === 'areas') return ['where']
  if (/^(ex|7)$/.test(tail)) return ['install']
  if (/^(serve|link)$/.test(tail)) return ['interact']
  if (/^(zones|6)$/.test(tail)) return []
  return ALSO[id] ?? []
}
