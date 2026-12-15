import MindTree from '../../modules/MindTree'
import { MINDMAP as EN } from '../lessons'
import { MINDMAP as AR } from '../lessons.ar'
import type { SceneDef, Topic } from './types'

const parts: Record<string, [string, string]> = { root: ['Oil & gas → Ex products', 'النفط والغاز ← منتجات Ex'], all: ['Open every branch', 'افتح كل الفروع'] }
EN.forEach(([bt], i) => {
  parts['b' + i] = [bt, AR[i]?.[0] ?? bt]
  EN[i][2].forEach(([ct], j) => { parts[`b${i}.${j}`] = [ct, AR[i]?.[2][j]?.[0] ?? ct] })
})

export const MAP_SCENES: SceneDef[] = [{ id: 'mindmap', en: 'Mind map: the whole course on one page', ar: 'الخريطة الذهنية: الدورة كلها في صفحة', vb: [0, 0, 960, 540], parts, custom: MindTree }]

export const MAP: Topic = {
  id: 'map', en: 'Mind map', ar: 'الخريطة الذهنية', scenes: ['mindmap'],
  suggest: {
    en: ['How does the gas group link the refinery to the product choice?', 'Which branch should a new sales engineer learn first?', 'Connect local content to the ETO workflow'],
    ar: ['كيف تربط مجموعة الغاز المصفاة باختيار المنتج؟', 'أي فرع يتعلمه مهندس المبيعات الجديد أولاً؟', 'اربط المحتوى المحلي بسير عمل التصميم حسب الطلب'],
  },
  slides: [
    { s: 'mindmap', f: ['root'], en: 'Everything in this academy hangs from one idea: hydrocarbons create explosive atmospheres, so every electrical item in those areas must be designed so it cannot ignite them. Seven branches grow from that idea. We will open them one at a time.',
      ar: 'كل ما في هذه الأكاديمية يتفرع من فكرة واحدة: الهيدروكربونات تخلق أجواء قابلة للانفجار، لذا يجب تصميم كل معدة كهربائية في تلك المناطق بحيث لا تستطيع إشعالها. سبعة فروع تنمو من هذه الفكرة، وسنفتحها واحداً واحداً.' },
    { s: 'mindmap', f: ['b0', 'b0.0', 'b0.1', 'b0.2', 'b0.3'], n: { 'b0.3': ['316L, IIA/IIB', '316L، IIA/IIB'] }, en: 'Upstream is where oil and gas are found and produced: exploration, drilling, production and offshore platforms. Its Ex demand is LCSs at wells and pumps, junction boxes at wellheads and stainless equipment offshore.',
      ar: 'المنبع حيث يُكتشف النفط والغاز ويُنتجان: الاستكشاف والحفر والإنتاج والمنصات البحرية. وطلبه من معدات Ex: محطات محلية عند الآبار والمضخات، وصناديق توصيل عند رؤوس الآبار، ومعدات من الفولاذ المقاوم للصدأ في البحر.' },
    { s: 'mindmap', f: ['b1', 'b1.0', 'b1.1', 'b1.2'], n: { 'b1.1': ['Zone 0 in tanks', 'المنطقة 0 في الخزانات'] }, en: 'Midstream moves and stores: pipelines with pump and compressor stations, tank farms where the inside of each tank is Zone 0, and LNG trains.',
      ar: 'القطاع الأوسط ينقل ويخزّن: خطوط أنابيب بمحطات ضخ وضغط، ومزارع خزانات داخل كل خزان فيها منطقة 0، وقطارات تسييل الغاز.' },
    { s: 'mindmap', f: ['b2', 'b2.0', 'b2.1', 'b2.2'], n: { 'b2.0': ['hydrogen → IIC', 'هيدروجين ← IIC'] }, en: 'Downstream converts: refineries, petrochemicals and gas processing. Hydrogen units bring IIC, ethylene brings IIB, and sour gas with H₂S asks for T3 or better.',
      ar: 'المصب يحوّل: المصافي والبتروكيماويات ومعالجة الغاز. وحدات الهيدروجين تجلب IIC، والإيثيلين IIB، والغاز الحامض بكبريتيد الهيدروجين يتطلب T3 أو أفضل.' },
    { s: 'mindmap', f: ['b3', 'b3.0', 'b3.1', 'b3.2'], en: 'Hazards explain why: flammable gases sorted into groups, ignition sources from sparks to hot surfaces, and zones 0, 1 and 2 that describe how often the gas is there.',
      ar: 'المخاطر تشرح السبب: غازات قابلة للاشتعال مقسمة إلى مجموعات، ومصادر إشعال من الشرر إلى الأسطح الساخنة، والمناطق 0 و1 و2 التي تصف كم مرة يوجد الغاز.' },
    { s: 'mindmap', f: ['b4', 'b4.0', 'b4.1', 'b4.2', 'b4.3'], en: 'Protection is the answer: Ex d contains an explosion, Ex e prevents sparks, Ex i limits energy, and Ex p keeps gas out with clean air. Real products combine them, such as Ex de.',
      ar: 'الحماية هي الجواب: Ex d يحتوي الانفجار، وEx e يمنع الشرر، وEx i يحد الطاقة، وEx p يُبقي الغاز خارجاً بهواء نظيف. والمنتجات الحقيقية تجمعها، مثل Ex de.' },
    { s: 'mindmap', f: ['b5', 'b5.0', 'b5.1', 'b5.2', 'b5.3', 'b5.4'], en: 'ETO products are where it becomes our business: control stations, LCSs, Ex DBs, LV switchgear in the safe area, and cable tray. Each is designed to one project\'s datasheets.',
      ar: 'منتجات التصميم حسب الطلب هي حيث يصبح الأمر عملنا: محطات التحكم والمحطات المحلية ولوحات Ex ولوحات الجهد المنخفض في المنطقة الآمنة ومجاري الكابلات. وكل منها يُصمم لصحائف بيانات مشروع واحد.' },
    { s: 'mindmap', f: ['b6', 'b6.0', 'b6.1', 'b6.2', 'b6.3'], en: 'The Middle East market decides who buys: national oil companies own the projects, EPCs buy, local content programmes score the bids, and vendor lists decide who may bid at all.',
      ar: 'سوق الشرق الأوسط يحدد من يشتري: شركات النفط الوطنية تملك المشاريع، والمقاولون يشترون، وبرامج المحتوى المحلي تقيّم العطاءات، وقوائم الموردين تحدد من يحق له التقدم أصلاً.' },
    { s: 'mindmap', f: ['all'], en: 'Here is the whole map at once. Follow any path from left to right and you have a sales argument: a refinery hydrogen unit, so IIC; Zone 1, so Gb; a pump motor, so an Ex de LCS; an ADNOC project, so ECAS-Ex and ICV. Tap any topic to open its lesson.',
      ar: 'هذه الخريطة كاملة. اتبع أي مسار من البداية إلى النهاية فتحصل على حجة بيع: وحدة هيدروجين في مصفاة، إذن IIC؛ منطقة 1، إذن Gb؛ محرك مضخة، إذن محطة محلية Ex de؛ مشروع لأدنوك، إذن ECAS-Ex والقيمة المحلية. انقر أي موضوع لفتح درسه.' },
  ],
}
