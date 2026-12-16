// The practice question bank. Most questions are generated from the academy's own data (facilities, skids,
// electrical items, standards), so every answer is one the lessons teach and the bank grows with the content.
// The hand-written course questions (lessons.ts QUIZ) are included too.
import { FACILITIES, ITEMS, IT_ORDER, LOC_TX, ZONE_TX, type It, type Tx } from './facilities'
import { KB } from './facilities/analysis'
import * as EN from './lessons'
import * as AR from './lessons.ar'

export type Topic = 'haz' | 'fac' | 'prod' | 'std' | 'tray'
export type Q = { id: string; topic: Topic; q: Tx; opts: Tx[]; ok: number; ex: Tx }
export const TOPICS: Record<Topic, Tx> = {
  haz: ['Hazardous areas', 'المناطق الخطرة'], fac: ['Facilities and skids', 'المنشآت والوحدات'], prod: ['Ex products', 'منتجات Ex'],
  std: ['Standards', 'المعايير'], tray: ['Cable tray and the course', 'حوامل الكابلات والدورة'],
}

// deterministic shuffle, so a question keeps its option order between visits
function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }
function order<T>(id: string, xs: T[]): T[] { let h = hash(id); return xs.map(x => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; return [h, x] as const }).sort((a, b) => a[0] - b[0]).map(x => x[1]) }
function mk(id: string, topic: Topic, q: Tx, right: Tx, wrong: Tx[], ex: Tx): Q {
  const opts = order(id, [right, ...wrong.slice(0, 3)])
  return { id, topic, q, opts, ok: opts.indexOf(right), ex }
}

function build(): Q[] {
  const out: Q[] = []
  // course questions
  EN.QUIZ.forEach(([q, o, ok, ex], i) => { const a = AR.QUIZ[i]; out.push({ id: 'c' + i, topic: i < 6 ? 'haz' : 'tray', q: [q, a?.[0] ?? q], opts: o.map((x, j) => [x, a?.[1][j] ?? x] as Tx), ok, ex: [ex, a?.[3] ?? ex] }) })
  const zones = ['0', '1', '2', 'safe']
  for (const f of FACILITIES) for (const s of f.skids) {
    // zone of a skid
    if (zones.includes(s.zone)) out.push(mk(`z.${f.id}.${s.id}`, 'haz',
      [`${s.n[0]} (${f.n[0]}): what is its typical area classification?`, `${s.n[1]} (${f.n[1]}): ما تصنيف منطقتها النموذجي؟`],
      ZONE_TX[s.zone], zones.filter(z => z !== s.zone).map(z => ZONE_TX[z]),
      [`Typical for teaching: ${ZONE_TX[s.zone][0]}. The project's area classification drawing decides.`, `نموذجي للتعليم: ${ZONE_TX[s.zone][1]}. مخطط تصنيف المناطق في المشروع هو المرجع.`]))
    // indoor / outdoor
    out.push(mk(`l.${f.id}.${s.id}`, 'fac',
      [`Where is the ${s.n[0]} of a ${f.n[0]} usually installed?`, `أين تركب ${s.n[1]} في ${f.n[1]} عادة؟`],
      LOC_TX[s.loc], Object.keys(LOC_TX).filter(k => k !== s.loc).map(k => LOC_TX[k]),
      [s.d[0], s.d[1]]))
    // which item is needed most
    const top = (Object.entries(s.items) as [It, number][]).filter(([k]) => k !== 'tray' && k !== 'gland' && IT_ORDER.includes(k)).sort((a, b) => b[1] - a[1])[0]
    if (top && top[1] > 1) {
      const safe = s.zone === 'safe'
      const wrong = ((safe ? ['lcs', 'esd', 'cs', 'jb', 'ijb'] : ['mcc', 'swg', 'ldb', 'ups', 'tr']) as It[]).filter(k => !s.items[k]).slice(0, 3).map(k => ITEMS[k].n)
      if (wrong.length === 3) out.push(mk(`i.${f.id}.${s.id}`, 'fac',
        safe ? [`Which of these is installed in the ${s.n[0]} (${f.n[0]})?`, `أي من هذه يركب في ${s.n[1]} (${f.n[1]})؟`]
          : [`Which of these is mounted out on the ${s.n[0]} itself (${f.n[0]}), not in the substation?`, `أي من هذه يركب على ${s.n[1]} نفسها (${f.n[1]})، وليس في المحطة الفرعية؟`],
        ITEMS[top[0]].n, wrong,
        [`Typically ${top[1]} × ${ITEMS[top[0]].n[0]} here. ${safe ? 'Field items such as LCS and ESD stations sit out in the process area.' : 'Switchgear, MCCs, UPS and transformers sit in the safe-area substation.'} ${s.x?.[0] ?? ''}`, `عادة ${top[1]} × ${ITEMS[top[0]].n[1]} هنا. ${safe ? 'المعدات الميدانية مثل محطات التحكم والإيقاف الطارئ تكون في منطقة العمليات.' : 'اللوحات ومراكز التحكم والطاقة غير المنقطعة والمحولات تكون في المحطة الفرعية الآمنة.'} ${s.x?.[1] ?? ''}`]))
    }
  }
  // facility gas group
  const groups: Tx[] = [['IIA', 'IIA'], ['IIB', 'IIB'], ['IIC', 'IIC']]
  for (const f of FACILITIES) if (f.gas !== '—') out.push(mk(`g.${f.id}`, 'haz',
    [`What gas group does the ${f.n[0]} mostly need?`, `ما مجموعة الغاز التي تحتاجها ${f.n[1]} غالبًا؟`],
    [f.gas, f.gas], groups.filter(g => g[0] !== f.gas), [f.area[0], f.area[1]]))
  // electrical items: typical Ex protection
  const its = Object.keys(ITEMS) as It[]
  for (const k of its) {
    const wrong = order('w' + k, its.filter(x => x !== k && ITEMS[x].ex.slice(0, 6) !== ITEMS[k].ex.slice(0, 6))).slice(0, 3).map(x => [ITEMS[x].ex, ITEMS[x].ex] as Tx)
    out.push(mk(`p.${k}`, 'prod', [`Which is the typical protection / marking for: ${ITEMS[k].n[0]}?`, `ما الحماية أو الترميز النموذجي لـ: ${ITEMS[k].n[1]}؟`],
      [ITEMS[k].ex, ITEMS[k].ex], wrong, ITEMS[k].d))
  }
  // standards
  const stds = Object.values(KB).flatMap(k => k.std).map(s => /^(.+?) \((.+)\)$/.exec(s)).filter((m): m is RegExpExecArray => !!m)
  const codes = [...new Set(stds.map(m => m[1]))]
  for (const m of stds) {
    const wrong = order('s' + m[1], codes.filter(c => c !== m[1])).slice(0, 3).map(c => [c, c] as Tx)
    out.push(mk(`s.${m[1]}`, 'std', [`Which standard is the reference for ${m[2]}?`, `أي معيار هو المرجع لـ ${m[2]}؟`], [m[1], m[1]], wrong,
      [`${m[1]} covers ${m[2]}. Always use the edition the project specifies.`, `${m[1]} يغطي ${m[2]}. استخدم دائمًا الإصدار الذي يحدده المشروع.`]))
  }
  // In-depth library questions (answers are in the 'In depth' chapters)
  const D: [Topic, Tx, Tx, Tx[], Tx][] = [
    ['haz', ['Below which limit is a gas–air mixture too lean to burn?', 'تحت أي حد يكون خليط الغاز والهواء فقيرًا جدًا فلا يحترق؟'], ['The lower explosive limit (LEL)', 'الحد الأدنى للانفجار (LEL)'], [['The upper explosive limit (UEL)', 'الحد الأعلى للانفجار (UEL)'], ['The flash point', 'نقطة الوميض'], ['The auto-ignition temperature', 'حرارة الاشتعال الذاتي']], ['Between LEL and UEL the mixture can burn; detectors read in % LEL.', 'بين LEL وUEL يمكن أن يحترق الخليط، وتقرأ الكاشفات بنسبة % من LEL.']],
    ['haz', ['Which property does the temperature class protect against?', 'من أي خاصية تحمي فئة الحرارة؟'], ['Auto-ignition on a hot surface', 'الاشتعال الذاتي على سطح ساخن'], [['Flame passing a gap', 'مرور اللهب عبر فجوة'], ['Spark energy', 'طاقة الشرارة'], ['Static charge', 'الشحنة الساكنة']], ['The T-class temperature must be below the AIT of every gas present.', 'يجب أن تكون حرارة الفئة أقل من حرارة الاشتعال الذاتي لكل غاز موجود.']],
    ['haz', ['A primary grade release with good ventilation normally gives which zone?', 'الانطلاق الأولي مع تهوية جيدة يعطي عادة أي منطقة؟'], ['Zone 1', 'المنطقة 1'], [['Zone 0', 'المنطقة 0'], ['Zone 2', 'المنطقة 2'], ['Non-hazardous', 'غير خطرة']], ['Continuous → Zone 0, primary → Zone 1, secondary → Zone 2, with good ventilation.', 'مستمر ← المنطقة 0، أولي ← المنطقة 1، ثانوي ← المنطقة 2، مع تهوية جيدة.']],
    ['haz', ['Roughly how many hours a year of flammable mixture does API RP 505 associate with Zone 1?', 'كم ساعة سنويًا تقريبًا من الخليط القابل للاشتعال يربطها API RP 505 بالمنطقة 1؟'], ['About 10 to 1000 hours', 'نحو 10 إلى 1000 ساعة'], [['More than 1000 hours', 'أكثر من 1000 ساعة'], ['Under 10 hours', 'أقل من 10 ساعات'], ['Never', 'أبدًا']], ['A rough guide only; the area classification study decides.', 'دليل تقريبي فقط، ودراسة تصنيف المناطق هي التي تقرر.']],
    ['std', ['Hydrogen\'s maximum experimental safe gap is about…', 'الفجوة الآمنة التجريبية القصوى للهيدروجين نحو…'], ['0.28 mm', '0.28 مم'], [['0.99 mm', '0.99 مم'], ['2 mm', '2 مم'], ['0.65 mm', '0.65 مم']], ['That tiny gap is why hydrogen is IIC; most hydrocarbons are close to 1 mm (IIA).', 'هذه الفجوة الصغيرة سبب كون الهيدروجين IIC، ومعظم الهيدروكربونات قرب 1 مم (IIA).']],
    ['std', ['What does the "X" after an Ex certificate number mean?', 'ماذا تعني "X" بعد رقم شهادة Ex؟'], ['Specific conditions of use apply', 'توجد شروط استخدام خاصة'], [['Component certificate only', 'شهادة مكوّن فقط'], ['Explosion-proof to NEC', 'مقاوم للانفجار وفق NEC'], ['Expired certificate', 'شهادة منتهية']], ['"U" marks a component certificate; "X" means read and pass on the conditions.', '"U" تعني شهادة مكوّن، و"X" تعني اقرأ الشروط وانقلها.']],
    ['std', ['Which EPL suits Zone 1?', 'أي مستوى حماية يناسب المنطقة 1؟'], ['Gb', 'Gb'], [['Ga only', 'Ga فقط'], ['Gc', 'Gc'], ['Db', 'Db']], ['Ga → Zone 0, Gb → Zone 1, Gc → Zone 2 (Ga and Gb may also be used in lower-risk zones).', 'Ga ← المنطقة 0، Gb ← المنطقة 1، Gc ← المنطقة 2 (ويمكن استخدام Ga وGb في المناطق الأقل خطرًا).']],
    ['prod', ['Why may an IEC flameproof (Ex d) enclosure not be drilled on site?', 'لماذا لا يجوز ثقب غلاف ضد اللهب (Ex d) في الموقع؟'], ['Thread form, engagement and wall thickness are part of its certification', 'شكل اللولب والتعشيق وسماكة الجدار جزء من اعتماده'], [['It is made of plastic', 'لأنه مصنوع من البلاستيك'], ['Drilling voids the IP rating only', 'الثقب يبطل درجة IP فقط'], ['It is never pressure tested', 'لأنه لا يُختبر بالضغط أبدًا']], ['North American explosionproof boxes can often be drilled by listed OEMs; IEC flameproof ones cannot.', 'صناديق مقاوم الانفجار الأمريكية يمكن غالبًا ثقبها لدى المصنّعين المعتمدين، أما صناديق ضد اللهب IEC فلا.']],
    ['prod', ['What is pressure piling?', 'ما تكدس الضغط؟'], ['An explosion pre-compressing gas in a connected compartment, which then explodes harder', 'انفجار يضغط الغاز مسبقًا في حجرة متصلة فينفجر بشدة أكبر'], [['Stacking enclosures on a rack', 'رص الأغلفة على حامل'], ['Over-tightening cover bolts', 'الإفراط في شد براغي الغطاء'], ['Purging an Ex p panel', 'تطهير لوحة Ex p']], ['It is why stoppers or seals go close to Ex d enclosures on conduit.', 'ولهذا توضع السدادات أو الموانع قرب أغلفة Ex d في نظام الأنابيب.']],
    ['prod', ['In an Ex e terminal, how many conductors may go in one clamp?', 'في طرف Ex e، كم موصلًا يمكن وضعه في مشبك واحد؟'], ['One, unless the terminal is certified for more', 'واحد، ما لم يكن الطرف معتمدًا لأكثر'], [['Any number that fits', 'أي عدد يتسع'], ['Always two', 'اثنان دائمًا'], ['Three with a wire nut', 'ثلاثة مع موصل ملتوٍ']], ['Also: ferrules on fine strands, insulation up to the clamp, no twist-on connectors.', 'وأيضًا: جلب للجدائل الدقيقة، والعزل حتى المشبك، ولا موصلات ملتوية.']],
    ['prod', ['For an Ex e motor, what must tE be longer than?', 'في محرك Ex e، يجب أن يكون tE أطول من ماذا؟'], ['The trip time of the motor protection relay', 'زمن فصل مرحل حماية المحرك'], [['The motor run-up time only', 'زمن تسارع المحرك فقط'], ['One hour', 'ساعة واحدة'], ['The cable\'s fault clearance time', 'زمن إزالة عطل الكابل']], ['tE is the time to reach the T-class limit with a locked rotor.', 'tE هو الزمن اللازم للوصول إلى حد فئة الحرارة مع دوار محبوس.']],
    ['prod', ['For an IS loop, which capacitance check is right?', 'في حلقة الأمان الذاتي، أي فحص سعة صحيح؟'], ['Co ≥ Ci + Ccable', 'Co ≥ Ci + Ccable'], [['Co ≤ Ci', 'Co ≤ Ci'], ['Ci ≥ Co + Ccable', 'Ci ≥ Co + Ccable'], ['Capacitance does not matter', 'السعة لا تهم']], ['Likewise Lo ≥ Li + Lcable, and Uo ≤ Ui, Io ≤ Ii, Po ≤ Pi.', 'وبالمثل Lo ≥ Li + Lcable، وUo ≤ Ui، وIo ≤ Ii، وPo ≤ Pi.']],
    ['prod', ['How far should IS terminals be from non-IS terminals without a partition?', 'كم يجب أن تبعد أطراف الأمان الذاتي عن غيرها دون حاجز؟'], ['At least 50 mm', '50 مم على الأقل'], [['5 mm', '5 مم'], ['10 mm', '10 مم'], ['No separation needed', 'لا حاجة للفصل']], ['IS wiring is also identified, usually light blue.', 'وتُميَّز أسلاك الأمان الذاتي أيضًا، عادة بالأزرق الفاتح.']],
    ['prod', ['What overpressure does Ex p pressurisation keep at minimum?', 'ما الضغط الزائد الأدنى الذي يحفظه نظام الضغط Ex p؟'], ['About 50 Pa (0.5 mbar)', 'نحو 50 باسكال (0.5 مليبار)'], [['About 5 bar', 'نحو 5 بار'], ['Atmospheric only', 'الضغط الجوي فقط'], ['About 1 bar', 'نحو 1 بار']], ['The enclosure is purged before power-on and alarms or trips on loss of pressure.', 'يُطهّر الغلاف قبل التشغيل ويُطلق إنذارًا أو يفصل عند فقد الضغط.']],
    ['std', ['Which inspection grade requires the equipment to be isolated?', 'أي درجة فحص تتطلب عزل المعدات؟'], ['Detailed', 'التفصيلي'], [['Visual', 'البصري'], ['Close', 'القريب'], ['None of them', 'لا شيء منها']], ['Detailed inspection opens the equipment (IEC 60079-17).', 'الفحص التفصيلي يفتح المعدات (IEC 60079-17).']],
    ['std', ['"Class I, Division 1, Group D" corresponds roughly to…', '"Class I, Division 1, Group D" يقابل تقريبًا…'], ['Zone 0/1, IIA', 'المنطقة 0/1، IIA'], [['Zone 2, IIC', 'المنطقة 2، IIC'], ['Zone 21, IIIC', 'المنطقة 21، IIIC'], ['Zone 1, IIB', 'المنطقة 1، IIB']], ['Group D ≈ IIA (propane); Groups A + B ≈ IIC.', 'المجموعة D ≈ IIA (البروبان)، والمجموعتان A + B ≈ IIC.']],
    ['tray', ['Under IEC 61537, which test arrangement gives the most realistic SWL?', 'وفق IEC 61537، أي ترتيب اختبار يعطي الحمل الآمن الأقرب للواقع؟'], ['Multiple spans with joints placed in the span', 'بحور متعددة مع وصلات داخل البحر'], [['A single span with no joint', 'بحر واحد بلا وصلة'], ['A short sample on the floor', 'عينة قصيرة على الأرض'], ['Joints only at supports', 'وصلات عند الدعامات فقط']], ['Joints in the span are the worst case; compare SWLs tested the same way.', 'الوصلات داخل البحر هي الحالة الأسوأ، فقارن الأحمال المختبرة بالطريقة نفسها.']],
    ['tray', ['What causes wet storage stain on new galvanised tray?', 'ما سبب بقع التخزين الرطب على الصواني المجلفنة الجديدة؟'], ['Tight wet stacking with no air flow', 'الرص المحكم وهي مبللة دون تهوية'], [['Too much sunlight', 'كثرة أشعة الشمس'], ['Cutting on site', 'القطع في الموقع'], ['Over-tightened bolts', 'الإفراط في شد البراغي']], ['Store off the ground, covered, sloped and with spacers.', 'خزّن بعيدًا عن الأرض، مغطى، مائلًا، ومع فواصل.']],
    ['tray', ['What do single-core power cables on tray need for short-circuit forces?', 'ماذا تحتاج كابلات القدرة أحادية القلب على الصواني لقوى القصر؟'], ['Cleats tested to IEC 61914, spaced from the fault current', 'مشابك مختبرة وفق IEC 61914، بمسافات من تيار العطل'], [['Plastic ties only', 'أربطة بلاستيكية فقط'], ['Nothing, the tray holds them', 'لا شيء، الصينية تمسكها'], ['A tray cover', 'غطاء صينية']], ['Without restraint they can break free and cause a second fault.', 'دون تقييد قد تنفلت وتسبب عطلًا ثانيًا.']],
    ['tray', ['What must a bend\'s inside radius be at least?', 'كم يجب أن يكون نصف القطر الداخلي للكوع على الأقل؟'], ['The minimum bending radius of the largest cable', 'أدنى نصف قطر انحناء لأكبر كابل'], [['300 mm always', '300 مم دائمًا'], ['The tray width', 'عرض الصينية'], ['Half the side height', 'نصف ارتفاع الجانب']], ['The largest cable can drive the fitting choice for the whole route.', 'قد يحدد أكبر كابل اختيار التجهيزات للمسار كله.']],
    ['tray', ['What does NEMA class "12C" mean?', 'ماذا تعني فئة NEMA ‏"12C"؟'], ['About 149 kg/m on a 12 ft (≈ 3.7 m) span', 'نحو 149 كغ/م على بحر 12 قدمًا (≈ 3.7 م)'], [['12 kg/m on a C-shaped rail', '12 كغ/م على قضيب بشكل C'], ['12 cables of class C', '12 كابلًا من الفئة C'], ['12 m span, corrosion class C', 'بحر 12 م، فئة تآكل C']], ['The number is the span in feet; A ≈ 74, B ≈ 112, C ≈ 149 kg/m.', 'الرقم هو البحر بالقدم، وA ≈ 74 وB ≈ 112 وC ≈ 149 كغ/م.']],
    ['tray', ['Under the same cable load, how does an aluminium tray sag compared with an identical steel one?', 'تحت حمل الكابلات نفسه، كيف تتدلى صينية الألمنيوم مقارنة بصينية فولاذية مماثلة؟'], ['About three times as much', 'نحو ثلاثة أضعاف'], [['The same', 'بالقدر نفسه'], ['Half as much', 'النصف'], ['Ten times as much', 'عشرة أضعاف']], ['Aluminium has about one-third of steel\'s stiffness.', 'صلابة الألمنيوم نحو ثلث صلابة الفولاذ.']],
    ['tray', ['How should large power cables be laid in a ladder tray for fill purposes?', 'كيف تُمد كابلات القدرة الكبيرة في صينية السلم لأغراض الملء؟'], ['Side by side in one layer, sum of diameters ≤ width', 'جنبًا إلى جنب في طبقة واحدة، ومجموع الأقطار ≤ العرض'], [['Stacked three high', 'مكدسة بثلاث طبقات'], ['Any way, only weight matters', 'بأي طريقة، الوزن فقط يهم'], ['In bundles of four', 'في حزم من أربعة']], ['Small control cables may be stacked up to an allowed share of the cross-section.', 'كابلات التحكم الصغيرة يمكن تكديسها حتى نسبة مسموحة من المقطع.']],
    ['tray', ['Which tray gives screening against interference for sensitive signal cables?', 'أي صينية تعطي حجبًا من التداخل لكابلات الإشارة الحساسة؟'], ['Enclosed steel tray with a well-fastened cover, bonded', 'صينية فولاذية مغلقة بغطاء مثبت جيدًا ومربوطة'], [['GRP ladder', 'سلم ألياف زجاجية'], ['Wire basket', 'سلة شبكية'], ['Open aluminium ladder', 'سلم ألمنيوم مفتوح']], ['The enclosure must be metal all round with bonded joints.', 'يجب أن يكون الغلاف معدنيًا من كل الجهات مع وصلات مربوطة.']],
    ['tray', ['A tray load table is at safety factor 1.5. The project needs 2.0. What do you multiply the load by?', 'جدول الحمل عند معامل أمان 1.5 والمشروع يحتاج 2.0. في أي رقم تضرب الحمل؟'], ['0.75', '0.75'], [['1.33', '1.33'], ['0.5', '0.5'], ['2.0', '2.0']], ['1.5 / 2.0 = 0.75 (and 0.6 for 2.5).', '1.5 / 2.0 = 0.75 (و0.6 لـ 2.5).']],
    ['fac', ['Roughly what pressure does a first-stage (HP) production separator run at?', 'ما الضغط التقريبي لفاصل الإنتاج في المرحلة الأولى (الضغط العالي)؟'], ['About 30–50 bar', 'نحو 30–50 بار'], [['About 1 bar', 'نحو 1 بار'], ['About 300 bar', 'نحو 300 بار'], ['About 5 bar', 'نحو 5 بار']], ['Pressure then drops stage by stage to the LP flash drum.', 'ثم ينخفض الضغط مرحلة بعد مرحلة حتى أسطوانة الوميض منخفضة الضغط.']],
  ]
  D.forEach(([tp, q, r, w, ex], i) => out.push(mk('d' + i, tp, q, r, w, ex)))
  const seen = new Set<string>()
  return out.filter(q => (seen.has(q.id) ? false : (seen.add(q.id), true)))
}
export const BANK: Q[] = build()
