// The academy's update log. Every update cycle (planned every three days) appends one entry here,
// listing what changed in each section. The app uses it for "What's new", the New badges in the
// navigation, and the release history. Master maps regenerate from the content itself, so their
// new branches are found by comparing with the nodes the learner has already seen.
export type Section = 'og' | 'eto' | 'tray' | 'ex' | 'maps' | 'ai'
export type Kind = 'lecture' | 'product' | 'model3d' | 'images' | 'catalog' | 'map' | 'fix' | 'missing'
export type Change = { s: Section; sub?: string; k: Kind; t: [string, string]; link?: string }
export type Update = { id: string; date: string; version?: string; status: 'published' | 'pending approval'; summary: [string, string]; changes: Change[] }

export const KIND_TX: Record<Kind, [string, string]> = {
  lecture: ['Lecture', 'محاضرة'], product: ['Product engineering', 'هندسة المنتجات'], model3d: ['3D / drawing', 'ثلاثي الأبعاد / رسم'],
  images: ['Pictures', 'صور'], catalog: ['Catalog', 'كتالوج'], map: ['Mind map', 'خريطة ذهنية'], fix: ['Correction', 'تصحيح'], missing: ['Gap closed', 'سدّ فجوة'],
}

// Newest first
export const UPDATES: Update[] = [
  {
    id: 'u2026-12-17c', date: '2026-12-17', status: 'published',
    summary: ['Products are arranged by the five catalogue groups, in the order of the team\'s research, inside the sections you set: ETO holds control stations and LCS; enclosures, DBs and switchgear; DB components, accessories and spares; junction boxes. Ex products holds lighting. Each group has its own overview from the catalogues and resources (with the IECEx/ATEX and NEC/CEC catalogue families), then Ask, then In depth, then the RFQ for that group with a checklist of what to read from the inquiry. Each section\'s Practice step is the whole-project RFQ for bulk electrical. No new tabs.', 'المنتجات مرتبة حسب مجموعات الكتالوج الخمس بترتيب بحث الفريق، داخل الأقسام التي حددتها: يضم ETO محطات التحكم؛ والأغلفة واللوحات والمفاتيح؛ ومكونات اللوحات والملحقات وقطع الغيار؛ وصناديق التوصيل. ويضم «منتجات Ex» الإنارة. لكل مجموعة نظرتها العامة من الكتالوجات والمراجع (مع عائلات الكتالوج IECEx/ATEX وNEC/CEC)، ثم اسأل، ثم بعمق، ثم طلب العرض لتلك المجموعة مع قائمة ما يُقرأ من الطلب. وخطوة «طبّق» في كل قسم هي طلب المشروع الكامل للكميات الكهربائية. لا تبويبات جديدة.'],
    changes: [
      { s: 'eto', k: 'fix', t: ['ETO by catalogue group: overview → ask → in depth → group RFQ; bulk RFQ in Practice.', 'ETO حسب مجموعة الكتالوج: نظرة عامة ← اسأل ← بعمق ← طلب المجموعة؛ وطلب المشروع الكامل في «طبّق».'], link: '#eto/learn' },
      { s: 'ex', k: 'fix', t: ['Ex products: lighting as its own catalogue group, with its RFQ.', 'منتجات Ex: الإنارة كمجموعة كتالوج مستقلة مع طلبها.'], link: '#ex/learn' },
      { s: 'eto', k: 'lecture', t: ['Eight new in-depth chapters: station build, certified boards, board architecture, spares and repair, junction boxes, lighting design, emergency lighting, safe LED retrofit.', 'ثمانية فصول جديدة بعمق: بناء المحطات، اللوحات المعتمدة، بنية اللوحة، قطع الغيار والإصلاح، صناديق التوصيل، تصميم الإنارة، إنارة الطوارئ، التحويل الآمن إلى LED.'], link: '#eto/learn' },
      { s: 'og', k: 'fix', t: ['Hazardous-area basics (zones, gas groups, NEC divisions) moved into Oil & Gas in depth.', 'أساسيات المناطق الخطرة (النطاقات ومجموعات الغاز وأقسام NEC) انتقلت إلى النفط والغاز بعمق.'], link: '#og/learn' },
    ],
  },
  {
    id: 'u2026-12-17b', date: '2026-12-17', status: 'published',
    summary: ['Every Learn page is now Overview, then Ask, then In depth. The overview has the same eleven topics for every subject: what it produces, where it is found, a short history, what it consists of and how each part works, how the parts connect, the facilities, the opportunities indoors and outdoors and where exactly, how it serves other places, what each area needs, why and its zone rating, new technology and what it requires, and the opportunity size with the counting logic (items per skid × skids × facilities you set; no prices). Everything is shown as idea cards joined by arrows; press a card to read it in full and press "Ask about this" to send it to the Ask box on the same page. The in-depth chapters and the ETO design rules are idea cards too. A Back button in the header, and the browser or phone back, now step back one level: an open card, a skid, a facility, a library page, then the previous page. The cards and the 3D window stay on the same detail: open a card and the 3D window goes to that facility, skid, product or part (with a button to jump to it); go inside the 3D window and the matching cards open. Tidied: each section is one path with nothing twice. Learn is Overview, Ask, In depth only (the old folds under it are gone, the 3D window no longer repeats the facility list or has a second ask box). Step 2 is now the self-check quiz. Tray sizing and the Ex product library moved to Practice. Old pages that were no longer reachable were deleted.', 'كل صفحة تعلّم أصبحت: نظرة عامة ثم اسأل ثم بعمق. للنظرة العامة الموضوعات الأحد عشر نفسها لكل موضوع: ماذا ينتج، وأين يوجد، وتاريخ موجز، ومما يتكون وكيف يعمل كل جزء، وكيف ترتبط الأجزاء، والمنشآت، والفرص في الداخل والخارج وأين بالضبط، وكيف يخدم الأماكن الأخرى، وما تحتاجه كل منطقة ولماذا وتصنيف نطاقها، والتقنيات الجديدة وما تتطلبه، وحجم الفرصة بمنطق العد (المنتجات لكل وحدة × الوحدات × عدد المنشآت الذي تحدده؛ بلا أسعار). كل شيء بطاقات أفكار تربطها أسهم؛ اضغط بطاقة لتقرأها كاملة واضغط «اسأل عن هذه الفكرة» لترسلها إلى مربع السؤال في الصفحة نفسها. والفصول المتعمقة وقواعد تصميم ETO بطاقات أفكار أيضًا. وزر الرجوع في الأعلى وزر الرجوع في المتصفح أو الهاتف يرجعان خطوة واحدة: بطاقة مفتوحة، ثم وحدة، ثم منشأة، ثم صفحة مكتبة، ثم الصفحة السابقة. والبطاقات ونافذة الرسم ثلاثي الأبعاد على التفصيل نفسه: افتح بطاقة فتنتقل النافذة إلى تلك المنشأة أو الوحدة أو المنتج أو القطعة (مع زر للانتقال إليها)، وادخل في النافذة فتنفتح البطاقات المطابقة. وترتيب: كل قسم مسار واحد بلا تكرار. «تعلّم» نظرة عامة ثم اسأل ثم بعمق فقط (أُزيلت الأقسام القديمة تحته، ولم تعد نافذة الرسم تكرر قائمة المنشآت أو تحوي مربع سؤال ثانيًا). الخطوة 2 أصبحت الاختبار الذاتي. وانتقل تصميم الحوامل ومكتبة منتجات Ex إلى «طبّق». وحُذفت الصفحات القديمة التي لم تعد تُفتح.'],
    changes: [
      { s: 'og', k: 'fix', t: ['Overview → Ask → In depth as connected idea cards on every Learn page; Back works everywhere.', 'نظرة عامة ← اسأل ← بعمق كبطاقات أفكار مترابطة في كل صفحة تعلّم؛ والرجوع يعمل في كل مكان.'], link: '#og/learn' },
    ],
  },
  {
    id: 'u2026-12-17a', date: '2026-12-17', status: 'published',
    summary: ['New look: the Ex Academy logo, and a calmer graphite and amber theme taken from it, in light and dark. The header is slimmer, with course progress as a ring and icon buttons for language and theme. The side bar is a learning path: each section shows its steps done, and the open section shows Learn, Ask and Practice as a timeline. Every page opens with the section number, the title and a three-step bar (Learn, Ask, Practice) that says what each step is for. Cards, folds, buttons and fields share one frame style; Previous and Next are cards at the end of the page. On a phone the sections become a strip and the steps stay on screen. Arabic keeps the right-to-left layout.', 'مظهر جديد: شعار Ex Academy وثيم هادئ بالرمادي الداكن والكهرماني مأخوذ منه، في الوضعين الفاتح والداكن. الشريط العلوي أنحف، والتقدم حلقة، وأزرار اللغة والمظهر أيقونات. الشريط الجانبي مسار تعلم: كل قسم يُظهر الخطوات المنجزة، والقسم المفتوح يُظهر تعلّم واسأل وطبّق كخط زمني. كل صفحة تبدأ برقم القسم والعنوان وشريط الخطوات الثلاث مع وصف كل خطوة. البطاقات والأقسام القابلة للطي والأزرار والحقول بإطار واحد، والسابق والتالي بطاقتان في آخر الصفحة. على الهاتف تصبح الأقسام شريطًا أفقيًا. والعربية تحافظ على الاتجاه من اليمين لليسار.'],
    changes: [
      { s: 'og', k: 'fix', t: ['New logo and theme; learning-path side bar; three-step bar on every page.', 'شعار وثيم جديدان؛ شريط مسار التعلم؛ شريط الخطوات الثلاث في كل صفحة.'], link: '#og/learn' },
    ],
  },
  {
    id: 'u2026-12-16r', date: '2026-12-16', status: 'published',
    summary: ['Light 3D models now use the outside dimensions from the catalogue dimension drawings, per model: ExLin (770 or 931 mm by LED version, with one or two LED panels), eLLK 92, nLLK 15, VLL, HLL/NHLL, MLL, FMVA, HFL, PXLED (5L to 30L, one to six LED systems laid out as drawn), Champ CPMV, and the round HPL, HPLN, LPL, NLE and VMVL fittings (new round model). Changing the model or the LED code in the RFQ changes the size, the 3D and the page reference shown beside it. Families whose drawing has not been read yet show the catalogue picture only, with no made-up proportions.', 'نماذج الإنارة ثلاثية الأبعاد تستخدم الآن الأبعاد الخارجية من رسومات الكتالوج لكل موديل: ExLin (770 أو 931 مم حسب نسخة LED، بلوح أو لوحين)، وeLLK 92 وnLLK 15 وVLL وHLL/NHLL وMLL وFMVA وHFL وPXLED (من 5L إلى 30L بوحدة إلى ست وحدات كما في الرسم) وChamp CPMV، والكشافات الدائرية HPL وHPLN وLPL وNLE وVMVL (نموذج دائري جديد). تغيير الموديل أو رمز LED في الطلب يغيّر المقاس والنموذج ومرجع الصفحة. العائلات التي لم تُقرأ رسوماتها بعد تعرض صورة الكتالوج فقط دون نسب مفترضة.'],
    changes: [
      { s: 'ex', k: 'model3d', t: ['Light and floodlight 3D sized from the catalogue drawing of the chosen model.', 'نماذج الإنارة والكشافات بمقاسات رسم الكتالوج للموديل المختار.'], link: '#ex/practice' },
    ],
  },
  {
    id: 'u2026-12-16q', date: '2026-12-16', status: 'published',
    summary: ['Practice now covers every section. Ex products: lights, floodlights, emergency lights, glands and accessories, and instrument junction boxes are configured in the RFQ by walking the catalogue\'s own ordering key, segment by segment; the order code, the catalogue picture and the 3D model change with each choice, and the item goes into the BOM and the technical offer (codes with an open segment are marked "confirm"). ETO: stations, DBs and junction boxes are sized as soon as they are added, and every added operator, circuit or cable line re-picks the size live. Oil & Gas: a new exercise, Equip an area: pick a facility and an area, tick the items it needs, check your answer with the reason for each item, and send the area to the ETO, Ex and cable tray RFQs. Ask: without the AI, the map is now built from the in-depth chapters (summary, main points, key facts, what it means for an Ex supplier, related chapters).', 'أصبح التطبيق يغطي كل الأقسام. منتجات Ex: الإنارة والكشافات وإنارة الطوارئ والجلندات والملحقات وصناديق الأجهزة تُهيّأ في الطلب بالمشي في مفتاح الطلب من الكتالوج مقطعًا مقطعًا؛ فيتغير رمز الطلب وصورة الكتالوج والنموذج ثلاثي الأبعاد مع كل اختيار، ويدخل البند جدول الكميات والعرض الفني (الرموز ذات المقطع المفتوح مُعلَّمة "للتأكيد"). ETO: تُحدَّد مقاسات المحطات واللوحات والصناديق فور إضافتها، وكل مشغّل أو دائرة أو سطر كابل يُضاف يعيد اختيار المقاس مباشرة. النفط والغاز: تمرين جديد «جهّز منطقة»: اختر منشأة ومنطقة، وعلّم المعدات التي تحتاجها، وتحقق مع سبب كل معدة، ثم أرسل المنطقة إلى طلبات ETO وEx والحوامل. اسأل: بدون الذكاء الاصطناعي تُبنى الخريطة الآن من الفصول المعمّقة.'],
    changes: [
      { s: 'ex', k: 'product', t: ['Ex product configurator in the RFQ: catalogue ordering key, live code, picture and 3D.', 'مُهيّئ منتجات Ex في الطلب: مفتاح الطلب من الكتالوج ورمز وصورة ونموذج حي.'], link: '#ex/practice' },
      { s: 'og', k: 'lecture', t: ['Equip an area: an exercise that feeds the product RFQs.', 'جهّز منطقة: تمرين يغذي طلبات عروض المنتجات.'], link: '#og/practice' },
    ],
  },
  {
    id: 'u2026-12-16p', date: '2026-12-16', status: 'published',
    summary: ['The portal is now four sections (Oil & Gas, ETO, Cable tray, Ex products), each one path in three steps: 1 Learn (the 3D lecture, with the chapters folded below it), 2 Ask (questions answered as an illustrated map, then a quiz on that section only) and 3 Practice (the RFQ for that section\'s parts: part numbers, technical offer and a live design). The separate RFQ, My Maps and AI centre menus are gone from the menu; old links still open the right step. In Practice the 3D model, the drawing and the order code stay beside the inputs and change as you edit: add an operator, a circuit or a cable line and the station, board or box moves to the catalogue size that now fits; change a tray width or run and the 3D route and part list rebuild without pressing a button.', 'أصبحت البوابة أربعة أقسام (النفط والغاز، ETO، حوامل الكابلات، منتجات Ex)، كل قسم مسار من ثلاث خطوات: ١ تعلّم (المحاضرة ثلاثية الأبعاد مع الفصول مطوية أسفلها)، ٢ اسأل (أسئلة يُجاب عنها بخريطة مصوّرة ثم اختبار خاص بالقسم)، ٣ طبّق (طلب العروض لقطع القسم: أرقام القطع والعرض الفني وتصميم حي). أُزيلت قوائم الطلبات والخرائط ومركز الذكاء المنفصلة من القائمة، والروابط القديمة تفتح الخطوة الصحيحة. في التطبيق يبقى النموذج والمخطط ورمز الطلب بجانب المدخلات ويتغير أثناء التعديل: أضف مشغّلًا أو دائرة أو سطر كابل فينتقل الغلاف إلى المقاس المناسب؛ وغيّر عرض الحامل أو طوله فيُعاد بناء المسار وقائمة القطع دون ضغط زر.'],
    changes: [
      { s: 'eto', k: 'fix', t: ['Learn → Ask → Practice in every section; RFQ inside each section.', 'تعلّم ← اسأل ← طبّق في كل قسم؛ والطلب داخل كل قسم.'], link: '#eto/practice' },
      { s: 'tray', k: 'model3d', t: ['Tray project rebuilds live as you edit.', 'مشروع الحوامل يُعاد بناؤه مباشرة أثناء التعديل.'], link: '#tray/practice' },
    ],
  },
  {
    id: 'u2026-12-16o', date: '2026-12-16', status: 'published',
    summary: ['New in-depth library, written in our own words from the team\'s reference books: 8 oil and gas chapters (wellheads and trees, separation, gas processing, pipelines, tanks, refining, offshore, life of a field), 12 explosion-protection chapters (ignition, area classification, gas groups and T-classes, marking and certificates, Ex d, Ex e, Ex i, other types, installation, inspection, the North American system, selecting from a datasheet) and 10 cable tray chapters (tray families, NEMA/CSA/IEC load classes, testing, cable fill, fittings and supports, earthing and EMI screening, expansion and short-circuit cleats, finishes and corrosion). Each chapter has its own diagram, a fact table and what it means for an Ex supplier. Safety rules are flagged "to confirm" against the current standards. Also: 26 new quiz questions, the AI teacher reads the new chapters, a more detailed wellhead and Christmas tree in 3D, floating-roof tanks in the tank farm, a helideck and flare boom on the offshore platform, extra separator details (level bridles, sight glasses, instrument JB, skid frame), and all midstream facility labels now show on phones.', 'مكتبة جديدة بعمق مكتوبة بأسلوبنا من مراجع الفريق: 8 فصول للنفط والغاز، و12 فصلًا للحماية من الانفجار، و10 فصول لصواني الكابلات (العائلات، وفئات الحمل NEMA/CSA/IEC، والاختبار، والملء، والتجهيزات والدعامات، والتأريض والحجب، والتمدد ومشابك القصر، والتشطيبات والتآكل). لكل فصل مخطط وجدول حقائق وما يعنيه لمورد Ex، وقواعد السلامة مُعلَّمة "للتأكيد". وأيضًا: 26 سؤالًا جديدًا، والمعلم الذكي يقرأ الفصول الجديدة، ورأس بئر وشجرة إنتاج أكثر تفصيلًا ثلاثيًا، وكل عناوين منشآت المنتصف تظهر على الهواتف.'],
    changes: [
      { s: 'og', k: 'lecture', t: ['In depth: oil and gas (8 chapters with diagrams).', 'بعمق: النفط والغاز (8 فصول مع مخططات).'], link: '#og/deep' },
      { s: 'ex', k: 'lecture', t: ['In depth: explosion protection (12 chapters).', 'بعمق: الحماية من الانفجار (12 فصلًا).'], link: '#ex/deep' },
      { s: 'tray', k: 'lecture', t: ['In depth: cable tray practice (10 chapters).', 'بعمق: ممارسة صواني الكابلات (10 فصول).'], link: '#tray/deep' },
      { s: 'og', k: 'model3d', t: ['Wellhead and tree model; phone labels in midstream.', 'نموذج رأس البئر والشجرة؛ العناوين على الهاتف في المنتصف.'], link: '#og/facilities' },
    ],
  },
  {
    id: 'u2026-12-16n', date: '2026-12-16', status: 'published',
    summary: ['The 3D value chain is back as the main view: three locations (upstream, midstream, downstream) in 3D with flow arrows. Tap a location and the camera moves to it with all its facilities labelled and ready to tap; tap a facility to go inside. Breadcrumbs and Back go up one level at a time. The cards with the Ex value per facility now sit below the 3D window.', 'عادت سلسلة القيمة ثلاثية الأبعاد كعرض رئيسي: ثلاثة مواقع (المنبع والوسط والمصب) مع أسهم التدفق. اضغط على موقع فتنتقل الكاميرا إليه وتظهر كل منشآته جاهزة للضغط، ثم اضغط على منشأة للدخول. مسار التنقل وزر الرجوع يصعدان مستوى واحدًا. وبطاقات قيمة Ex لكل منشأة أسفل نافذة ثلاثي الأبعاد.'],
    changes: [
      { s: 'og', k: 'fix', t: ['3D value chain: three locations, then facilities.', 'سلسلة القيمة ثلاثية الأبعاد: ثلاثة مواقع ثم المنشآت.'], link: '#og' },
    ],
  },
  {
    id: 'u2026-12-16m', date: '2026-12-16', status: 'published',
    summary: ['Easier to use: the 3D viewer no longer stays pinned over the page on phones and smaller screens, so the reading area is free; the lecture controls stay at the bottom of the screen. The value chain is now a clear left-to-right flow (upstream, midstream, downstream, power) instead of crossing lines: each facility shows its worst hazardous zone, gas group and T-class, its typical count of control stations, junction boxes, Ex lights and Ex DBs, the main opportunity for an Ex supplier and where its product goes. The ETO products in 3D now open with the real Eaton catalogue photos of the product family and of the parts that go into it; the 3D model below is for taking it apart.', 'أسهل في الاستخدام: عارض ثلاثي الأبعاد لم يعد مثبتًا فوق الصفحة على الهواتف والشاشات الصغيرة، فمساحة القراءة حرة، وأزرار المحاضرة في أسفل الشاشة. وسلسلة القيمة أصبحت تدفقًا واضحًا من اليسار إلى اليمين بدل الخطوط المتقاطعة: لكل منشأة أسوأ منطقة خطرة ومجموعة الغاز وفئة الحرارة، وعدد محطات التحكم وصناديق التوصيل وإنارة Ex ولوحات Ex، وأهم فرصة لمورّد Ex، ووجهة منتجها. ومنتجات ETO ثلاثية الأبعاد تبدأ الآن بصور كتالوج Eaton الحقيقية للعائلة وللأجزاء التي تدخل فيها.'],
    changes: [
      { s: 'og', k: 'fix', t: ['Value chain as a clear flow with Ex value per facility.', 'سلسلة القيمة كتدفق واضح مع قيمة Ex لكل منشأة.'], link: '#og' },
      { s: 'eto', k: 'images', t: ['Real catalogue photos first in the 3D lab.', 'صور الكتالوج الحقيقية أولًا في مختبر ثلاثي الأبعاد.'], link: '#eto/3d' },
      { s: 'og', k: 'fix', t: ['Viewer no longer covers the page on phones.', 'العارض لم يعد يغطي الصفحة على الهواتف.'], link: '#og' },
    ],
  },
  {
    id: 'u2026-12-16l', date: '2026-12-16', status: 'published',
    summary: ['Checked every item in your junction-box, components and lighting lists against the libraries. Filled two gaps from official Eaton documents: conduit sealing fittings now show EYS / EZS pictures (IEC sheet 5F and the EYS61 product sheet), and breaker accessories and busbar accessories now list the FAZ order codes from the Eaton OEM catalogue (auxiliary contacts, shunt and undervoltage trips, busbars, shrouds, supply terminals, end caps). That page has no product pictures, so these two tiles show codes only.', 'راجعنا كل بنود قوائم صناديق التوصيل والمكونات والإنارة مقابل المكتبات، وأكملنا نقصين من وثائق Eaton الرسمية: صور تجهيزات إحكام المواسير EYS / EZS، ورموز طلب ملحقات القواطع وملحقات قضبان التوزيع لسلسلة FAZ من كتالوج Eaton للمصنّعين (بدون صور في تلك الصفحة).'],
    changes: [
      { s: 'ex', k: 'images', t: ['Conduit sealing fittings: EYS / EZS pictures.', 'تجهيزات إحكام المواسير: صور EYS / EZS.'], link: '#ex/eaton?lt=comp' },
      { s: 'ex', k: 'product', t: ['Breaker and busbar accessories: FAZ order codes.', 'ملحقات القواطع وقضبان التوزيع: رموز طلب FAZ.'], link: '#ex/eaton?lt=comp' },
    ],
  },
  {
    id: 'u2026-12-16k', date: '2026-12-16', status: 'published',
    summary: ['Your three lists are now three libraries. DBs and enclosures: CEAG enclosures (GHG 60, GHG 64, GHG 66, GHG 74, EJB/EJW, EJBA), complete distribution boards and switchgear assemblies (AGP17, GHG 619, GHG 62, GHG 66, GHG 64, EJB/EJW panelboards) and NEC/CEC panelboards. Internal components: IECEx/ATEX components (GHG 62 MCB, GHG 624 RCD, GHG 625 RCBO, GHG 6277, GHG 61, GHG 758, GHG 635), NEC/CEC components (SynergEX/EZFlex, PowerPlus EXD/D2D, PowerPlus EPL, EBMB, EIB), operators and control accessories (EMP/EMPS/EMPX, CEAG built-in controls), mechanical, NEC encapsulated, cable entry and conventional Eaton components. Control stations: GHG 41, GHG 414 stainless, GHG 43, GHG 44, CEAG EFS, and NEC/CEC EDS/EDSX, EFS Group B, N2S/N2SC, DSD/DSDX, OAC and EMN.', 'قوائمك الثلاث أصبحت ثلاث مكتبات. لوحات التوزيع والحاويات: حاويات CEAG ولوحات التوزيع الكاملة ولوحات NEC/CEC. المكونات الداخلية: مكونات IECEx/ATEX ومكونات NEC/CEC والمشغلات وملحقات التحكم والملحقات الميكانيكية ومكونات NEC المغلفة وملحقات مداخل الكابلات ومكونات Eaton التقليدية. محطات التحكم: GHG 41 وGHG 414 وGHG 43 وGHG 44 وCEAG EFS، وEDS/EDSX وEFS للمجموعة B وN2S/N2SC وDSD/DSDX وOAC وEMN.'],
    changes: [
      { s: 'ex', k: 'images', t: ['DBs and enclosures by product list.', 'لوحات التوزيع والحاويات حسب القائمة.'], link: '#ex/eaton?lt=db' },
      { s: 'ex', k: 'images', t: ['Internal components by product list, with accessory order codes.', 'المكونات الداخلية حسب القائمة مع رموز طلب الملحقات.'], link: '#ex/eaton?lt=comp' },
      { s: 'ex', k: 'images', t: ['Control stations by product list: every model picture with order numbers and source pages.', 'محطات التحكم حسب القائمة: صور كل الموديلات مع أرقام الطلب وصفحات المصدر.'], link: '#ex/eaton?lt=lcs' },
    ],
  },
  {
    id: 'u2026-12-16j', date: '2026-12-16', status: 'published',
    summary: ['DB library organised like your DB list: IECEx/ATEX distribution boards (GHG 619, GHG 62, AGP17, GHG 66/67, GHG 64, EJB/EJW, GHG 600), NEC/CEC panelboards (PowerPlus EXD/D2D, SynergEX, EBMB, EIB), IEC encapsulated and Ex d built-in components, mechanical enclosure accessories, NEC encapsulated GHG 623 / GHG 627 / STE, cable entry and environmental protection accessories, and conventional Eaton NZM / DILM / PKZM / overload relays. The junction-box library now follows your numbering (STB under stainless) and your 12 component tiles.', 'مكتبة لوحات التوزيع مرتبة حسب قائمتك: لوحات IECEx/ATEX (GHG 619 وGHG 62 وAGP17 وGHG 66/67 وGHG 64 وEJB/EJW وGHG 600)، ولوحات NEC/CEC (PowerPlus EXD/D2D وSynergEX وEBMB وEIB)، والمكونات المغلفة ومكونات Ex d، والملحقات الميكانيكية، ومكونات NEC المغلفة GHG 623 / GHG 627 / STE، وملحقات مداخل الكابلات والحماية البيئية، ومكونات Eaton التقليدية NZM / DILM / PKZM ومرحلات الحمل الزائد. ومكتبة صناديق التوصيل تتبع الآن ترقيمك (STB ضمن الفولاذ المقاوم للصدأ) وبطاقات المكونات الاثنتي عشرة.'],
    changes: [
      { s: 'ex', k: 'images', t: ['DBs by product list: every model picture per product, with order numbers and source pages.', 'لوحات التوزيع حسب القائمة: صور كل الموديلات لكل منتج مع أرقام الطلب وصفحات المصدر.'], link: '#ex/eaton?lt=db' },
      { s: 'ex', k: 'product', t: ['Mechanical and cable-entry accessories with catalogue order codes.', 'الملحقات الميكانيكية وملحقات مداخل الكابلات برموز طلبها من الكتالوج.'], link: '#ex/eaton?lt=db' },
      { s: 'ex', k: 'fix', t: ['Junction-box library realigned to your numbering and component tiles.', 'إعادة ترتيب مكتبة صناديق التوصيل حسب ترقيمك وبطاقات المكونات.'], link: '#ex/eaton?lt=jb' },
    ],
  },
  {
    id: 'u2026-12-16i', date: '2026-12-16', status: 'published',
    summary: ['Junction-box library organised like your list: GRP and polyester terminal boxes (GHG 7 series, GboX, MEDC JB10/JB11), stainless steel (Ex-Cell, N-TB, S-TB, GHG 744 21 to 749 24, NXT), flameproof metallic (GUB/GUBA, EJB/EJBA, C30/C31), aluminium and light metal (AboX, GHG 793/723), NEC/CEC (GUE/GUB, GUA, GUP, EAB/EAJ, Krydon NJB/NCE/NCS/NCD, GHG74, STB), instrumentation, and the internal components and accessories (terminals, earth studs, mounting and gland plates, cable glands, plugs and reducers, breathers and drains, gaskets and locknuts). Every product shows all its model pictures from the catalogues with the order numbers on its pages; accessories list their catalogue order codes. MTL FCS-9000, EGJ, fieldbus modules and surge protection are listed as catalogues still needed. All library cut-outs now finished and repacked.', 'مكتبة صناديق التوصيل مرتبة حسب قائمتك: صناديق البوليستر، والفولاذ المقاوم للصدأ، والمعدنية المقاومة للهب، والألومنيوم، وNEC/CEC، والأجهزة، والمكونات الداخلية والملحقات (الأطراف، مسامير التأريض، ألواح التركيب والجلندات، الجلندات، السدادات والمخفضات، فتحات التهوية والتصريف، الحشوات والصواميل). لكل منتج صور جميع موديلاته من الكتالوجات مع أرقام الطلب في صفحاته، والملحقات برموز طلبها. كتالوجات MTL FCS-9000 وEGJ ووحدات الفيلدباص والحماية من التيارات العابرة مذكورة كمطلوبة. واكتملت صور القص لكل المكتبة.'],
    changes: [
      { s: 'ex', k: 'images', t: ['Junction boxes by product list: every model picture per product, with order numbers and source pages.', 'صناديق التوصيل حسب القائمة: صور كل الموديلات لكل منتج مع أرقام الطلب وصفحات المصدر.'], link: '#ex/eaton?lt=jb' },
      { s: 'ex', k: 'product', t: ['Junction-box internal components and accessories with catalogue order codes.', 'المكونات الداخلية وملحقات صناديق التوصيل برموز طلبها من الكتالوج.'], link: '#ex/eaton?lt=jb' },
    ],
  },
  {
    id: 'u2026-12-16h', date: '2026-12-16', status: 'published',
    summary: ['Lighting library organised like your product list: IECEx linear, IECEx floodlights and high-bay, NEC linear, NEC floodlights and bay lights, emergency and exit, portable and special, spare parts and mounting accessories. Every product shows the pictures of all its models found in the catalogues (re-extracted at full resolution, background erased where the cut-out keeps the whole product), the model designations listed on its pages, and the source page of every picture. Spare parts and mounting accessories list their catalogue order codes (driver kits, pipe clamps, poles, brackets, slipfitters, bullhorns, guards, visors, safety chain). Products whose catalogue is not in the set are listed as still needed.', 'مكتبة الإنارة مرتبة حسب قائمة منتجاتك: إنارة خطية IECEx، كشافات وإنارة عالية IECEx، إنارة خطية NEC، كشافات NEC، الطوارئ والمخارج، المحمولة والخاصة، قطع الغيار وملحقات التركيب. لكل منتج صور كل موديلاته الموجودة في الكتالوجات (مستخرجة بدقة كاملة مع إزالة الخلفية حيث يحتفظ القص بالمنتج كاملاً)، وتسميات الموديلات في صفحاته، وصفحة المصدر لكل صورة. قطع الغيار وملحقات التركيب تعرض رموز طلبها من الكتالوج. والمنتجات التي لا يوجد كتالوجها مذكورة كمطلوبة.'],
    changes: [
      { s: 'ex', k: 'images', t: ['Lighting by product list: every model picture per product, with model designations and source pages.', 'الإنارة حسب قائمة المنتجات: صور كل الموديلات لكل منتج مع تسمياتها وصفحات المصدر.'], link: '#ex/eaton?lt=1' },
      { s: 'ex', k: 'product', t: ['Spare parts and mounting accessories with catalogue order codes.', 'قطع الغيار وملحقات التركيب برموز طلبها من الكتالوج.'], link: '#ex/eaton?lt=1' },
    ],
  },
  {
    id: 'u2026-12-16g', date: '2026-12-16', status: 'published',
    summary: ['Control stations designed from the RFQ, and realistic product pictures. Pick the operators (pushbuttons, double pushbuttons, emergency stops, key switches, selector switches, signal lamps, potentiometers, meters) with their contacts, labels and colours: the app builds the CEAG order codes (Code 1 enclosure, Code 2 per mounting area, Code 3 labels and padlocks, Code 4 cable entries) from the catalogue tables and picks the smallest station that holds them. You see a photo composite of the configured station at the chosen size, made from real catalogue photo parts (an enclosure with its original operators erased, and real operator heads), next to the 3D model with the real lamp colours, labels and one gland per cable. Every product photo in the library is now shown as a clean cut-out on a studio backdrop: the background, callout numbers and leader lines are erased.', 'محطات التحكم تُصمَّم من طلب العرض، وصور منتجات واقعية. اختر المشغّلات (أزرار، أزرار مزدوجة، توقف طوارئ، مفاتيح بمفتاح، مفاتيح اختيار، مصابيح إشارة، مقاومات متغيرة، عدادات) مع التلامسات واللوحات والألوان: يبني التطبيق رموز طلب CEAG (الرمز 1 للغلاف، الرمز 2 لكل مساحة تركيب، الرمز 3 للوحات والأقفال، الرمز 4 لمداخل الكابلات) من جداول الكتالوج ويختار أصغر محطة تحملها. ترى صورة مركّبة للمحطة بالمقاس المختار مصنوعة من أجزاء صور حقيقية من الكتالوج (غلاف مُسحت مشغّلاته الأصلية، ورؤوس مشغّلات حقيقية)، بجانب النموذج ثلاثي الأبعاد بألوان المصابيح واللوحات وجلند لكل كابل. وكل صورة منتج في المكتبة تظهر الآن مقصوصة على خلفية استوديو: مُسحت الخلفية وأرقام الإشارة وخطوطها.'],
    changes: [
      { s: 'eto', sub: 'rfq', k: 'product', t: ['Manual RFQ: control-station designer with CEAG order codes (Code 1-4), mounting-area and cable-entry checks per size.', 'طلب العرض اليدوي: مصمّم محطات التحكم برموز طلب CEAG (الرمز 1-4) وفحص مساحات التركيب ومداخل الكابلات لكل مقاس.'], link: '#eto/rfq' },
      { s: 'eto', sub: 'rfq', k: 'images', t: ['Photo composite of the configured station at the chosen size, from real catalogue photo parts.', 'صورة مركّبة للمحطة المصمّمة بالمقاس المختار من أجزاء صور حقيقية من الكتالوج.'], link: '#eto/rfq' },
      { s: 'eto', sub: 'rfq', k: 'model3d', t: ['Station 3D: operators per mounting area (meters span two), real lamp colours, labels, one gland per cable.', 'المحطة ثلاثية الأبعاد: مشغّل لكل مساحة تركيب (العداد يأخذ مساحتين)، ألوان المصابيح الحقيقية، اللوحات، جلند لكل كابل.'], link: '#eto/rfq' },
      { s: 'eto', sub: 'rfq', k: 'images', t: ['Photo composite at the chosen size for every enclosure family with a clean catalogue photo (GHG 7, GHG 793, Ex-CELL, N-TB, S-TB, GHG 600, GHG 64, GboX), with the designed glands on their faces.', 'صورة مركّبة بالمقاس المختار لكل عائلة أغلفة لها صورة كتالوج نظيفة (GHG 7 و GHG 793 و Ex-CELL و N-TB و S-TB و GHG 600 و GHG 64 و GboX)، مع الجلندات المصمَّمة على أوجهها.'], link: '#eto/rfq' },
      { s: 'ex', k: 'images', t: ['Product photos shown as clean cut-outs (background, callouts and leader lines erased) on a studio backdrop.', 'صور المنتجات مقصوصة (مُسحت الخلفية وأرقام الإشارة وخطوطها) على خلفية استوديو.'] },
    ],
  },
  {
    id: 'u2026-12-16f', date: '2026-12-16', status: 'published',
    summary: ['Technical offer pack from the RFQ. One button opens a technical offer for every item (order numbers, quantities, technical data, checks and the drawing), ready to print to PDF, with the price columns left blank for your commercial offer. Each sized enclosure also downloads as a DXF CAD drawing (front, side and every drilled face with its entries, layers for outline, holes, dimensions, text) and every item as a 3D model (GLB). These drawings are made by the app from the catalogue dimensions; they are not the manufacturer CAD.', 'حزمة العرض الفني من طلب العرض. زر واحد يفتح عرضًا فنيًا لكل البنود (أرقام الطلب والكميات والبيانات الفنية والفحوص والمخطط)، جاهزًا للطباعة PDF، مع ترك أعمدة السعر فارغة لعرضك التجاري. ويُنزَّل كل غلاف ذي مقاس كمخطط كاد DXF (أمامي وجانبي وكل وجه مثقوب بمداخله، بطبقات للحدود والثقوب والأبعاد والنص) وكل بند كنموذج ثلاثي الأبعاد (GLB). هذه المخططات يرسمها التطبيق من أبعاد الكتالوج؛ ليست كاد المصنّع.'],
    changes: [
      { s: 'eto', sub: 'rfq', k: 'product', t: ['Manual RFQ: "Technical offer" document plus DXF and GLB downloads per item.', 'طلب العرض اليدوي: مستند "العرض الفني" مع تنزيل DXF و GLB لكل بند.'], link: '#eto/rfq' },
      { s: 'ex', sub: 'rfq', k: 'product', t: ['Manual RFQ: "Technical offer" document plus DXF and GLB downloads per item.', 'طلب العرض اليدوي: مستند "العرض الفني" مع تنزيل DXF و GLB لكل بند.'], link: '#ex/rfq' },
    ],
  },
  {
    id: 'u2026-12-16e', date: '2026-12-16', status: 'published',
    summary: ['The RFQ now designs the junction box and the distribution board from the inquiry. Junction box (GboX): each cable gets its catalogue gland order number from its OD (Capri ADE-1F2 / ADE-4F armoured, or GHG 960 Ex e black / Ex i blue), plus locknuts, washers, breather, earth plate and terminals, with a realistic 3D built from the catalogue photos. Distribution board (GHG 600): each circuit (poles, characteristic B/C/K/Z, rating, breaking capacity, auxiliary contact) gets its GHG 622 XXXX R0YYY order code from the catalogue tables; modules are packed into 213 mm mounting areas at the catalogue counts (6 / 4 / 3 / 2 per area), an incomer takes a whole area, and the smallest GHG 600 size is chosen. Items with no catalogue order number say "confirm". Private: only in your private portal.', 'طلب العرض يصمّم الآن صندوق التوصيل ولوحة التوزيع من الطلب. صندوق التوصيل (GboX): لكل كابل رقم طلب الجلند من الكتالوج حسب قطره (Capri ADE-1F2 / ADE-4F للمدرّع، أو GHG 960 أسود Ex e / أزرق Ex i)، مع صواميل القفل والحلقات والمنفّس واللوح الأرضي والأطراف، ونموذج ثلاثي الأبعاد واقعي مبني من صور الكتالوج. لوحة التوزيع (GHG 600): لكل دائرة (الأقطاب، المنحنى B/C/K/Z، التيار، سعة القطع، التلامس المساعد) رمز الطلب GHG 622 XXXX R0YYY من جداول الكتالوج؛ وتُرتَّب الوحدات في مساحات تركيب 213 مم بالأعداد الواردة في الكتالوج (6 / 4 / 3 / 2 لكل مساحة)، ويأخذ الدخل مساحة كاملة، ويُختار أصغر مقاس GHG 600. البنود بلا رقم طلب في الكتالوج مكتوب عليها "يُؤكد". خاص: فقط في بوابتك الخاصة.'],
    changes: [
      { s: 'ex', sub: 'rfq', k: 'product', t: ['Manual RFQ, junction box: designed GboX order list (box, glands by OD, locknuts, washers, breather, earth plate, terminals) and a realistic 3D with real catalogue photos beside it.', 'طلب العرض اليدوي، صندوق التوصيل: قائمة طلب GboX المصمَّم (الصندوق، الجلندات حسب القطر، صواميل القفل، الحلقات، المنفّس، اللوح الأرضي، الأطراف) ونموذج ثلاثي الأبعاد واقعي بجانبه صور الكتالوج الحقيقية.'], link: '#ex/rfq' },
      { s: 'eto', sub: 'rfq', k: 'product', t: ['Manual RFQ, distribution board: "Design the distribution board from the circuits" panel: GHG 622 MCB order codes, area layout, GHG 600 size, glands, heat from the MCB losses, and a 3D with the modules at their catalogue widths.', 'طلب العرض اليدوي، لوحة التوزيع: لوحة "صمّم لوحة التوزيع من الدوائر": رموز طلب قواطع GHG 622، ترتيب المساحات، مقاس GHG 600، الجلندات، الحرارة من فقد القواطع، ونموذج ثلاثي الأبعاد بالوحدات بعروضها في الكتالوج.'], link: '#eto/rfq' },
    ],
  },
  {
    id: 'u2026-12-16d', date: '2026-12-16', status: 'published',
    summary: ['GboX terminal boxes sized from the cables. Enter the cables of an inquiry (count, live cores, mm², amps, cable OD) and the entry faces: the gland thread comes from the gland clamping ranges, and every one of the 14 GboX sizes is checked against its own catalogue tables (glands per face, terminal fit, maximum wires by current, power loss by T-class). The smallest size that passes is chosen; the drawing and 3D show the entries on their faces. Private: only in your private portal.', 'صناديق أطراف GboX بمقاس محسوب من الكابلات. أدخل كابلات الطلب (العدد، الموصلات الحية، مم²، الأمبير، القطر الخارجي) وأوجه الدخول: يُحدَّد مقاس الجلند من نطاقات التثبيت، ويُفحص كل مقاس من مقاسات GboX الـ14 مقابل جداول الكتالوج الخاصة به (الجلندات لكل وجه، سعة الأطراف، أقصى عدد أسلاك حسب التيار، فقد القدرة حسب فئة الحرارة). يُختار أصغر مقاس ناجح؛ ويُظهر المخطط والنموذج ثلاثي الأبعاد المداخل على أوجهها. خاص: فقط في بوابتك الخاصة.'],
    changes: [
      { s: 'ex', sub: 'rfq', k: 'product', t: ['Manual RFQ, junction box: "Size from the cables" panel for GboX with a pass / engineer-to-order / fail table for all 14 sizes and the reason for each; the BOM gets the entries per face and the checks.', 'طلب العرض اليدوي، صندوق التوصيل: لوحة "المقاس من الكابلات" لـ GboX مع جدول نجاح / تصميم حسب الطلب / رسوب لكل المقاسات الـ14 وسبب كل منها؛ وتُضاف المداخل لكل وجه والفحوص إلى قائمة المواد.'], link: '#ex/rfq' },
    ],
  },
  {
    id: 'u2026-12-16c', date: '2026-12-16', status: 'published',
    summary: ['Exact catalogue sizes for enclosures. When you change the size of a junction box, distribution board or control station up or down in the RFQ, it moves only between the catalogue\'s own sizes, and the order number, the to-scale drawing and the 3D model all change with it. 131 sizes in 13 families, each read from its dimension drawing. Private: only in your private portal.', 'مقاسات الكتالوج الدقيقة للأغلفة. عند تكبير أو تصغير مقاس صندوق التوصيل أو لوحة التوزيع أو محطة التحكم في طلب العرض، ينتقل فقط بين مقاسات الكتالوج نفسها، ويتغير معه رقم الطلب والمخطط بالمقياس والنموذج ثلاثي الأبعاد. 131 مقاسًا في 13 عائلة، كل منها مقروء من مخطط الأبعاد. خاص: فقط في بوابتك الخاصة.'],
    changes: [
      { s: 'eto', sub: 'rfq', k: 'product', t: ['Manual RFQ: each control station, DB and junction box takes an exact catalogue size. Step ▲ ▼ through the sizes, or type the size the inquiry asks for and the smallest catalogue size that is not smaller is picked, with how much larger it is. The order number becomes the BOM line; Ex d boxes certified IIB or IIB + H2 are flagged on an IIC site.', 'طلب العرض اليدوي: لكل محطة تحكم ولوحة وصندوق توصيل مقاس كتالوج دقيق. تنقّل ▲ ▼ بين المقاسات، أو اكتب المقاس المطلوب فيُختار أصغر مقاس في الكتالوج لا يقل عنه مع مقدار الزيادة. يصبح رقم الطلب بندًا في قائمة المواد؛ وتُنبَّه صناديق Ex d المعتمدة IIB أو IIB + H2 في موقع IIC.'], link: '#eto/rfq' },
      { s: 'eto', sub: 'rfq', k: 'model3d', t: ['The drawing sheet for a sized item is to scale (1:k on A4 at 100 %) with the catalogue width, height, depth and fixing centres, and the 3D model\'s outside size equals the catalogue size; a test checks all 131 sizes.', 'لوحة المخطط للبند ذي المقاس مرسومة بالمقياس (1:k على A4 بحجم 100٪) مع عرض الكتالوج وارتفاعه وعمقه ومسافات التثبيت، والمقاس الخارجي للنموذج ثلاثي الأبعاد يساوي مقاس الكتالوج؛ ويتحقق اختبار من المقاسات الـ131 كلها.'], link: '#eto/rfq' },
      { s: 'ex', sub: 'eaton', k: 'model3d', t: ['Product library 3D tab: GHG 7, GHG 793/723, Ex-CELL, N-TB, S-TB, GHG 600, GHG 64, GHG 66, EJB, GHG 41/43, GHG 413 and GHG 414 now step through their exact catalogue sizes.', 'تبويب ثلاثي الأبعاد في مكتبة المنتجات: GHG 7 وGHG 793/723 وEx-CELL وN-TB وS-TB وGHG 600 وGHG 64 وGHG 66 وEJB وGHG 41/43 وGHG 413 وGHG 414 تتنقل الآن بين مقاسات الكتالوج الدقيقة.'], link: '#ex/eaton' },
    ],
  },
  {
    id: 'u2026-12-16b', date: '2026-12-16', status: 'published',
    summary: ['Eaton product library from your catalogues: 80 Eaton Crouse-Hinds PDFs read one by one, split IEC / ATEX and NEC / CEC, into 78 product families with about 2,400 real product photos and drawings and 930 catalogue pages, each captioned with its type or order code. Part-number decoders for 21 families, read off the ordering pages and certificates, and 3D assembly and disassembly sized from catalogue dimensions. Private: it is only in your private portal.', 'مكتبة منتجات Eaton من كتالوجاتك: 80 ملف PDF من Eaton Crouse-Hinds قُرئت واحدًا واحدًا، مقسمة إلى IEC / ATEX وNEC / CEC، في 78 عائلة منتجات مع نحو 2,400 صورة ورسم حقيقي و930 صفحة كتالوج، كل منها موسوم بنوعه أو رقم طلبه. فك رموز أرقام القطع لـ 21 عائلة من صفحات الطلب والشهادات، وتجميع وتفكيك ثلاثي الأبعاد بمقاسات الكتالوج. خاصة: موجودة فقط في بوابتك الخاصة.'],
    changes: [
      { s: 'ex', sub: 'eaton', k: 'product', t: ['Eaton product library: filter by standard (IEC, NEC, both) and type (control stations, switches, DBs, components, junction boxes, lighting, plugs, accessories); every family has its photos, drawings and catalogue pages with the source page.', 'مكتبة منتجات Eaton: صفِّ حسب المعيار (IEC أو NEC أو كلاهما) والنوع (محطات التحكم، المفاتيح، اللوحات، المكونات، صناديق التوصيل، الإنارة، القوابس، الملحقات)؛ لكل عائلة صورها ورسوماتها وصفحات الكتالوج مع صفحة المصدر.'], link: '#ex/eaton' },
      { s: 'ex', sub: 'eaton', k: 'lecture', t: ['Part-number logic, segment by segment: GHG 41, GHG 414, GHG 62 MCB, EDS/EDSX, EFS, N2S, OAC, EMP, EJB, GUB, Ex-CELL, GHG 7, ExLin, eLLK, VLL, VMVL and FMVA. Inferred parts are marked confirm. Find any order code in the catalogues.', 'منطق رقم القطعة جزءًا جزءًا: GHG 41 وGHG 414 وقواطع GHG 62 وEDS/EDSX وEFS وN2S وOAC وEMP وEJB وGUB وEx-CELL وGHG 7 وExLin وeLLK وVLL وVMVL وFMVA. الأجزاء المستنتجة معلَّمة للتأكيد. وابحث عن أي رقم طلب في الكتالوجات.'], link: '#ex/eaton' },
      { s: 'ex', sub: 'eaton', k: 'model3d', t: ['3D assembly and disassembly from catalogue sizes: GHG 41/43/414 stations (choose the component in each mounting area), GHG 7 and Ex-CELL terminal boxes, EJB and GUB explosionproof boxes, GHG 62 breaker modules, ExLin linear and FMVA floodlight.', 'تجميع وتفكيك ثلاثي الأبعاد بمقاسات الكتالوج: محطات GHG 41/43/414 (اختر المكون في كل موضع)، وصناديق GHG 7 وEx-CELL، وصناديق EJB وGUB المقاومة للانفجار، ووحدات قواطع GHG 62، وكشاف ExLin الخطي وكشاف FMVA.'], link: '#ex/eaton' },
    ],
  },
  {
    id: 'u2026-12-16a', date: '2026-12-16', status: 'published',
    summary: ['Gap fixes, round 2. Cable tray: every tray system on one shared multi-tier pipe rack, remove or add a part from the 3D, and aluminium, stainless 316, fibreglass and wire mesh (Flextray) trays. Oil & gas: a 20-point analysis for each whole facility, Oil and gas 101 as a 10-chapter reading lecture, and Middle East country pages with the sale path, vendor approval and in-country value.', 'إصلاح الفجوات، الجولة 2. حوامل الكابلات: كل أنظمة الحوامل على حامل أنابيب مشترك متعدد الطوابق، وحذف أو إضافة قطعة من النموذج، وحوامل ألومنيوم وستانلس 316 وألياف زجاجية وشبكية (Flextray). النفط والغاز: تحليل من 20 نقطة لكل منشأة كاملة، وأساسيات النفط والغاز كمحاضرة من 10 فصول، وصفحات دول الشرق الأوسط مع مسار البيع واعتماد الموردين والقيمة المحلية.'],
    changes: [
      { s: 'tray', sub: 'project', k: 'model3d', t: ['Large inquiries: all systems on one pipe rack, one tier each, same route and shared frames; switch to side by side if you prefer.', 'الاستفسارات الكبيرة: كل الأنظمة على حامل أنابيب واحد، لكل نظام طابق، بنفس المسار وإطارات مشتركة؛ ويمكن التبديل إلى جنبًا إلى جنب.'], link: '#tray/project' },
      { s: 'tray', sub: 'project', k: 'product', t: ['Tray material: aluminium, stainless 316, fibreglass and wire mesh. Register part numbers where the catalog gives them (for example 9A-1205, 9SS6-1249HD, 9SS6-1247-x, FTB12CT); the rest described and marked confirm. Remove one / add one on a selected part rebuilds the route.', 'مادة الحامل: ألومنيوم وستانلس 316 وألياف زجاجية وشبكي. أرقام القطع من السجل حيث يذكرها الكتالوج (مثل 9A-1205 و9SS6-1249HD و9SS6-1247-x وFTB12CT)؛ والباقي موصوف ومعلَّم للتأكيد. "احذف واحدة / أضف واحدة" على القطعة المختارة يعيد بناء المسار.'], link: '#tray/project' },
      { s: 'og', sub: 'facilities', k: 'lecture', t: ['The 20 points for each whole facility, with totals of motors, stations, JBs, glands and tray; save to My Maps.', 'النقاط العشرون لكل منشأة كاملة، مع مجاميع المحركات والمحطات والصناديق والجلندات والحوامل؛ واحفظها في خرائطي.'], link: '#og/facilities?f=gosp' },
      { s: 'og', sub: 'value', k: 'lecture', t: ['Oil and gas 101: the full lecture in 10 chapters, from what oil and gas are to where Ex equipment fits.', 'أساسيات النفط والغاز: المحاضرة الكاملة في 10 فصول، من ماهية النفط والغاز إلى موقع معدات Ex.'], link: '#og/value' },
      { s: 'og', sub: 'me', k: 'lecture', t: ['Middle East: pages for seven countries, how a sale moves from the NOC to the vendor, vendor approval and in-country value.', 'الشرق الأوسط: صفحات سبع دول، وكيف تنتقل البيعة من الشركة الوطنية إلى المورد، واعتماد الموردين والقيمة المحلية.'], link: '#og/me' },
    ],
  },
  {
    id: 'u2026-12-15e', date: '2026-12-15', status: 'published',
    summary: ['Gap fixes, round 1. Cable tray: a large inquiry builds every tray system together in one 3D project, each part has its own drawing, and changing the bill of materials rebuilds the route. Oil & gas: every skid has the full 20-point analysis. Quiz: 348-question bank with spaced repetition. The teacher and Ask & generate now answer outside Claude from the academy\'s own knowledge.', 'إصلاح الفجوات، الجولة 1. حوامل الكابلات: الاستفسار الكبير يبني كل أنظمة الحوامل معًا في مشروع ثلاثي واحد، ولكل قطعة مخططها، وتغيير قائمة المواد يعيد بناء المسار. النفط والغاز: لكل وحدة التحليل الكامل من 20 نقطة. الاختبار: بنك من 348 سؤالًا مع التكرار المتباعد. المعلم و"اسأل وولّد" يجيبان الآن خارج Claude من معرفة الأكاديمية.'],
    changes: [
      { s: 'tray', sub: 'project', k: 'model3d', t: ['Several tray systems in one inquiry (power, control, instrument, lighting), each on its own route with its own label; a large-inquiry sample with four systems; build all tray items of an RFQ together.', 'عدة أنظمة حوامل في استفسار واحد (قدرة وتحكم وأجهزة وإنارة)، لكل منها مساره وعنوانه؛ ونموذج استفسار كبير بأربعة أنظمة؛ وبناء كل بنود الحوامل في طلب السعر معًا.'], link: '#tray/project' },
      { s: 'tray', sub: 'project', k: 'product', t: ['Click any part: a plan, elevation and end-view drawing with overall dimensions and a title block (catalog no., our no., page), downloadable as SVG. Plus and minus on bill-of-materials lines rebuild the 3D.', 'انقر أي قطعة: مخطط أفقي وواجهة ومنظر طرفي بالأبعاد الكلية وجدول عنوان (رقم الكتالوج ورقمنا والصفحة)، قابل للتنزيل SVG. وأزرار الزيادة والنقص في قائمة المواد تعيد بناء النموذج.'], link: '#tray/project' },
      { s: 'og', sub: 'facilities', k: 'lecture', t: ['Full 20-point analysis for all 87 skids and buildings: purpose, relationships, inputs and outputs, flow, principles, layout, indoor/outdoor, equipment, packages, interconnections, power, control, instruments, hazardous area, environment, installation, standards, opportunities, maintenance, greenfield and brownfield. Save it to My Maps.', 'تحليل كامل من 20 نقطة لكل الوحدات والمباني الـ87: الغرض والعلاقات والمدخلات والمخرجات والمسار والمبادئ والتخطيط والداخل/الخارج والمعدات والحزم والترابطات والقدرة والتحكم والأجهزة والمنطقة الخطرة والبيئة والتركيب والمعايير والفرص والصيانة والمشاريع الجديدة والقائمة. احفظه في خرائطي.'], link: '#og/facilities?f=gosp&s=crudepumps' },
      { s: 'maps', sub: 'quiz', k: 'map', t: ['Practice bank of 348 questions built from the content, by topic, with spaced repetition (1, 3, 7, 14, 30 days).', 'بنك تدريب من 348 سؤالًا مبنية من المحتوى، حسب الموضوع، مع التكرار المتباعد (1 و3 و7 و14 و30 يومًا).'], link: '#maps/quiz' },
      { s: 'maps', sub: 'ask', k: 'map', t: ['Ask & generate builds detailed maps from the facility knowledge when you name facilities or skids, even outside Claude; ready-made starter cheat sheets.', '"اسأل وولّد" يبني خرائط مفصلة من معرفة المنشآت عند ذكر المنشآت أو الوحدات حتى خارج Claude؛ وأوراق ملخصة جاهزة للبدء.'], link: '#maps/ask' },
      { s: 'ai', sub: 'centre', k: 'catalog', t: ['Coverage register: for each product family, which names, part numbers, photos, drawings, 3D, lectures and RFQ exist, and which do not.', 'سجل التغطية: لكل عائلة منتجات، ما الموجود وما الناقص من الأسماء وأرقام القطع والصور والمخططات والنماذج والمحاضرات وطلبات السعر.'], link: '#ai/centre' },
      { s: 'eto', sub: 'rules', k: 'fix', t: ['Design rules page no longer scrolls sideways.', 'صفحة قواعد التصميم لم تعد تتمرر أفقيًا.'], link: '#eto/rules' },
    ],
  },
  {
    id: 'u2026-12-15d', date: '2026-12-15', status: 'published',
    summary: ['Assemble the equipment: an offshore platform rebuilt part by part from a real reference photo (not copied from it), which you can assemble and take apart in build order. Credited real photos beside the 3D. More equipment follows the same way as reference photos come in.', 'ركّب المعدات: منصة بحرية أعيد بناؤها جزءًا جزءًا من صورة مرجعية حقيقية (لا منسوخة منها)، تركّبها وتفككها بترتيب البناء. وصور حقيقية بمصادرها بجانب ثلاثي الأبعاد. وتلحقها معدات أخرى بالطريقة نفسها مع وصول الصور المرجعية.'],
    changes: [
      { s: 'og', sub: 'equip', k: 'model3d', t: ['New tab: Assemble the equipment. The offshore wellhead platform: jacket, piles, boat landing, risers, decks, stair tower, clad module, process equipment, truss deck, crane and boom, mast, conductors and trees, safety equipment and the Ex electrical items, in 17 parts and 10 build steps. It lists what was read off the photo; sizes are estimated from it.', 'تبويب جديد: ركّب المعدات. منصة الآبار البحرية: القاعدة والخوازيق ومرسى القوارب والصواعد والأسطح وبرج السلالم والوحدة المكسوة ومعدات المعالجة وسطح الجملون والرافعة وذراعها والسارية وأنابيب الآبار وأشجارها ومعدات السلامة والمعدات الكهربائية Ex، في 17 جزءًا و10 خطوات بناء. يذكر ما قُرئ من الصورة؛ والمقاسات مقدّرة منها.'], link: '#og/equip' },
      { s: 'og', sub: 'facilities', k: 'images', t: ['Real photo in the side panel and a Real photo button on the viewer, with author and licence. Offshore platform first.', 'صورة حقيقية في اللوحة الجانبية وزر صورة حقيقية على العارض، مع المؤلف والترخيص. المنصة البحرية أولًا.'], link: '#og/facilities?f=offshore' },
    ],
  },
  {
    id: 'u2026-12-15c', date: '2026-12-15', status: 'published',
    summary: ['Realism upgrade: every facility rebuilt with detailed equipment, sun and shadows; product models with real finishes and plates; manufacturer CAD can now replace a teaching model.', 'ترقية الواقعية: إعادة بناء كل منشأة بمعدات مفصّلة وشمس وظلال؛ ونماذج المنتجات بتشطيبات ولوحات حقيقية؛ ويمكن الآن استبدال النموذج التعليمي بملف CAD من المصنّع.'],
    changes: [
      { s: 'og', sub: 'facilities', k: 'model3d', t: ['Detailed equipment: vessels with heads, saddles, nozzles and platforms; columns with caged ladders; pumps with motors; tanks with spiral stairs and bunds; pipe racks with pipes and cable ladders; substations, transformers, roads and fences.', 'معدات مفصّلة: أوعية برؤوس وسروج وفوهات ومنصات؛ أعمدة بسلالم محمية؛ مضخات بمحركاتها؛ خزانات بسلالم حلزونية وأحواض؛ حوامل أنابيب بالأنابيب وسلالم الكابلات؛ محطات فرعية ومحولات وطرق وأسوار.'], link: '#og/facilities?f=gosp' },
      { s: 'og', sub: 'facilities', k: 'model3d', t: ['Offshore platform on a jacket over the sea; marine terminal with trestle, berth and a moored tanker; sun, sky and shadows.', 'منصة بحرية على قاعدة فوق البحر؛ ومحطة بحرية بممر ورصيف وناقلة راسية؛ وشمس وسماء وظلال.'], link: '#og/facilities?f=offshore' },
      { s: 'og', sub: 'facilities', k: 'fix', t: ['Electrical items show their real enclosure colours; the colour code appears only when you highlight them.', 'تظهر المعدات الكهربائية بألوان أغلفتها الحقيقية؛ ويظهر رمز اللون فقط عند إبرازها.'] },
      { s: 'eto', sub: '3d', k: 'model3d', t: ['Control station, Ex d station, DB and switchgear: cast, GRP and brushed finishes, engraved legend and tag plates, hex glands and bolts, fins, hinges, louvres.', 'محطة التحكم ومحطة Ex d واللوحة والمفاتيح: تشطيبات مصبوبة وGRP ومصقولة، ولوحات أسماء محفورة، وجلندات ومسامير سداسية، وزعانف ومفصلات وفتحات تهوية.'], link: '#eto/3d' },
      { s: 'eto', sub: '3d', k: 'product', t: ['STEP import: manufacturer CAD you download can replace a teaching model in the lab (kept private, never pushed to GitHub).', 'استيراد STEP: يمكن لملف CAD من المصنّع تنزّله أن يحل محل النموذج التعليمي في المختبر (يبقى خاصًا ولا يُرفع إلى GitHub).'], link: '#eto/3d' },
    ],
  },
  {
    id: 'u2026-12-15b', date: '2026-12-15', status: 'published',
    summary: ['Manual RFQ builder in every product family: drop-down slots, part numbers, BOM, drawings and 3D assembly for the whole inquiry.', 'باني طلب العرض اليدوي في كل عائلة منتجات: خانات بقوائم منسدلة، أرقام القطع، قائمة المواد، المخططات، والتجميع ثلاثي الأبعاد للطلب كاملًا.'],
    changes: [
      { s: 'eto', sub: 'rfq', k: 'product', t: ['Build the RFQ manually: site and conditions from facility and area drop-downs, items with configuration and material, part numbers and checks.', 'ابنِ الطلب يدويًا: الموقع والظروف من قوائم المنشأة والمنطقة، والبنود بالتهيئة والمادة، وأرقام القطع والفحوص.'], link: '#eto/rfq' },
      { s: 'eto', sub: 'rfq', k: 'model3d', t: ['A drawing sheet per item generated from the 3D model: front and side elevations, exploded view, balloons and parts list.', 'لوحة مخطط لكل بند مولّدة من النموذج ثلاثي الأبعاد: المسقطان الأمامي والجانبي، المنظر المفكك، الأرقام وقائمة القطع.'], link: '#eto/rfq' },
      { s: 'tray', sub: 'rfq', k: 'product', t: ['Manual tray RFQ with all inputs, catalog part numbers, drawing sheet and the whole route in 3D.', 'طلب حوامل يدوي بكل المدخلات وأرقام الكتالوج ولوحة المخطط والمسار كاملًا ثلاثيًا.'], link: '#tray/rfq' },
      { s: 'ex', sub: 'rfq', k: 'product', t: ['Manual RFQ for other Ex products (typical marking; part numbers once catalogs are loaded).', 'طلب يدوي لمنتجات Ex الأخرى (العلامة النموذجية؛ أرقام القطع عند تحميل الكتالوجات).'], link: '#ex/rfq' },
    ],
  },
  {
    id: 'u2026-12-15', date: '2026-12-15', version: '1797330119-a3c7', status: 'published',
    summary: ['Four-section academy: facilities in 3D, My Maps, RFQ inside every product family, AI Intelligence Centre.', 'أكاديمية بأربعة أقسام: المنشآت ثلاثية الأبعاد، خرائطي، طلبات العروض داخل كل عائلة منتجات، مركز الذكاء الاصطناعي.'],
    changes: [
      { s: 'og', sub: 'facilities', k: 'lecture', t: ['New long lecture on 12 facilities, upstream to downstream, skid by skid (266 steps).', 'محاضرة طويلة جديدة عن 12 منشأة من المنبع إلى المصب، وحدة بوحدة (266 خطوة).'], link: '#og/facilities' },
      { s: 'og', sub: 'facilities', k: 'model3d', t: ['Facility explorer in 3D: value chain, inside each facility, zones overlay, electrical items.', 'مستكشف المنشآت ثلاثي الأبعاد: سلسلة القيمة، داخل كل منشأة، طبقة المناطق، المعدات الكهربائية.'], link: '#og/facilities' },
      { s: 'og', sub: 'opp', k: 'lecture', t: ['Opportunities table: typical item quantities per facility.', 'جدول الفرص: الكميات النموذجية لكل منشأة.'], link: '#og/opp' },
      { s: 'eto', sub: 'rfq', k: 'product', t: ['Practical RFQ inside ETO products, with the site locator.', 'طلب عرض عملي داخل منتجات ETO مع تحديد الموقع.'], link: '#eto/rfq' },
      { s: 'tray', sub: 'rfq', k: 'product', t: ['Practical RFQ inside cable tray.', 'طلب عرض عملي داخل حوامل الكابلات.'], link: '#tray/rfq' },
      { s: 'ex', sub: 'products', k: 'missing', t: ['New family: other Ex products (lighting, sockets, JBs, glands, detectors) with lecture and teacher.', 'عائلة جديدة: منتجات Ex الأخرى (الإنارة والمقابس وصناديق التوصيل والجلندات والكواشف) مع محاضرة ومعلم.'], link: '#ex/products' },
      { s: 'maps', sub: 'master', k: 'map', t: ['Six master maps generated from all content; ask & generate; cheat sheets with export.', 'ست خرائط رئيسية مولّدة من كل المحتوى؛ اسأل وولّد؛ ملخصات مع التصدير.'], link: '#maps/master' },
      { s: 'ai', sub: 'centre', k: 'product', t: ['AI Intelligence Centre with agents, coverage, gaps and history.', 'مركز الذكاء الاصطناعي مع الوكلاء والتغطية والفجوات والسجل.'], link: '#ai/centre' },
      { s: 'ai', sub: 'updates', k: 'product', t: ['Update cycle defined: every three days, all sections, mind maps included.', 'تحديد دورة التحديث: كل ثلاثة أيام، لكل الأقسام بما فيها الخرائط الذهنية.'], link: '#ai/updates' },
    ],
  },
  {
    id: 'u2026-12-01', date: '2026-12', version: '1797322904-dd46', status: 'published',
    summary: ['Cable tray hub: B-Line catalog register, project builder in 3D, ETO and tray hubs.', 'مركز حوامل الكابلات: سجل كتالوج B-Line، باني المشروع ثلاثي الأبعاد، مركزا ETO والحوامل.'],
    changes: [
      { s: 'tray', sub: 'catalog', k: 'catalog', t: ['B-Line catalog register: 493 families with catalog numbers as printed and our IDs.', 'سجل كتالوج B-Line: 493 عائلة بأرقامها كما طُبعت ومعرفاتنا.'], link: '#tray/catalog' },
      { s: 'tray', sub: 'project', k: 'model3d', t: ['Whole tray project built in 3D from an inquiry, down to every bolt.', 'مشروع الحوامل كاملًا ثلاثي الأبعاد من الاستفسار حتى كل مسمار.'], link: '#tray/project' },
    ],
  },
]

export const LATEST = UPDATES[0]
const SEEN = 'exa.seenUpdate'
export const seenUpdate = () => { try { return localStorage.getItem(SEEN) ?? '' } catch { return '' } }
export const markSeen = () => { try { localStorage.setItem(SEEN, LATEST.id) } catch { /* blocked */ } }
// Sections changed in updates the learner has not seen yet
export function unseenSections(): Set<Section> {
  const seen = seenUpdate()
  const out = new Set<Section>()
  for (const u of UPDATES) { if (u.id === seen) break; u.changes.forEach(c => out.add(c.s)) }
  return out
}

// Map nodes the learner has seen, per master map: anything else is shown as new
const NODES = 'exa.seenNodes.v1'
function loadNodes(): Record<string, string[]> { try { return JSON.parse(localStorage.getItem(NODES) ?? '{}') } catch { return {} } }
export function newNodes(key: string, all: string[]): Set<string> {
  const m = loadNodes()
  if (!m[key]) { m[key] = all; try { localStorage.setItem(NODES, JSON.stringify(m)) } catch { /* blocked */ } return new Set() } // first visit: nothing is "new"
  const s = new Set(m[key])
  return new Set(all.filter(id => !s.has(id)))
}
export function markNodesSeen(key: string, all: string[]) { const m = loadNodes(); m[key] = all; try { localStorage.setItem(NODES, JSON.stringify(m)) } catch { /* blocked */ } }
