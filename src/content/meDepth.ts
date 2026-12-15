// Middle East depth: country pages, how a sale moves from the national oil company through the EPC contractor to
// the vendor, how vendors get approved, and what in-country value programmes ask for. General, public knowledge
// for teaching; programmes and procedures change, so the NOC's and the programme's own current documents decide.
export type Tx = [string, string]
export type Country = { id: string; n: Tx; nocs: Tx; assets: Tx; specs: Tx; vendor: Tx; local: Tx; ex: Tx; tips: Tx }

export const ME_PAGES: Country[] = [
  {
    id: 'sa', n: ['Saudi Arabia', 'السعودية'],
    nocs: ['Saudi Aramco (upstream, gas, refining and chemicals; SABIC is part of the group). Ma\'aden for mining and some chemicals.', 'أرامكو السعودية (الاستخراج والغاز والتكرير والكيماويات؛ وسابك جزء من المجموعة). ومعادن للتعدين وبعض الكيماويات.'],
    assets: ['Ghawar and other giant onshore fields, offshore fields in the Gulf such as Safaniya, Marjan and Berri, large gas plants feeding the Master Gas System, the Jafurah unconventional gas development, refineries and chemical complexes at Ras Tanura, Jubail, Yanbu and Jazan.', 'الغوار وحقول برية عملاقة أخرى، وحقول بحرية في الخليج مثل السفانية والمرجان وبري، ومعامل غاز كبيرة تغذي شبكة الغاز الرئيسية، وتطوير غاز الجافورة غير التقليدي، ومصافٍ ومجمعات كيماوية في رأس تنورة والجبيل وينبع وجازان.'],
    specs: ['Company engineering standards: SAES (standards), SAMSS (materials system specifications) and the project datasheets. Ex equipment must meet them on top of IEC/IECEx. The grid is 60 Hz, which matters for motors, transformers and some control devices.', 'معايير هندسية خاصة بالشركة: SAES (المعايير) وSAMSS (مواصفات المواد) وصحائف بيانات المشروع. ويجب أن تحققها معدات Ex فوق IEC وIECEx. والشبكة 60 هرتز، وهذا يهم المحركات والمحولات وبعض أجهزة التحكم.'],
    vendor: ['Supplier registration with the company, then product approval for regulated materials before a vendor can be named on purchase orders; manufacturing sites may be surveyed. EPC contractors buy from the approved list for each material category.', 'تسجيل المورد لدى الشركة، ثم اعتماد المنتج للمواد المنظمة قبل أن يمكن تسمية المورد في أوامر الشراء؛ وقد تزار مواقع التصنيع. ويشتري المقاولون من القائمة المعتمدة لكل فئة مواد.'],
    local: ['IKTVA (In-Kingdom Total Value Add) scores suppliers on local spend, Saudi employment and training, and investment; the score affects tender evaluation. Local manufacturing or assembly raises it.', 'برنامج اكتفاء (القيمة المضافة الإجمالية داخل المملكة) يقيّم الموردين حسب الإنفاق المحلي، وتوظيف السعوديين وتدريبهم، والاستثمار؛ وتؤثر الدرجة على تقييم المناقصة. والتصنيع أو التجميع المحلي يرفعها.'],
    ex: ['Desert heat and sand onshore, salt and humidity on the Gulf coast and offshore. Expect demands for high ambient ratings, IP66 and corrosion-resistant enclosures.', 'حرارة الصحراء والرمل على اليابسة، والملح والرطوبة على ساحل الخليج وفي البحر. توقع متطلبات تصنيف حرارة محيطة عالية وIP66 وحاويات مقاومة للتآكل.'],
    tips: ['Learn the SAES/SAMSS numbers that apply to your product before quoting; deviations are read carefully. Plan for local presence to support IKTVA.', 'تعلم أرقام SAES وSAMSS التي تنطبق على منتجك قبل التسعير؛ فالانحرافات تقرأ بعناية. وخطط لوجود محلي يدعم اكتفاء.'],
  },
  {
    id: 'ae', n: ['United Arab Emirates', 'الإمارات'],
    nocs: ['ADNOC group: separate operating companies for onshore, offshore, gas, sour gas, refining and LNG, plus drilling and logistics companies. Other emirates have their own energy companies.', 'مجموعة أدنوك: شركات تشغيل منفصلة للبر والبحر والغاز والغاز الحامض والتكرير والغاز المسال، إضافة إلى شركات الحفر والخدمات اللوجستية. وللإمارات الأخرى شركات طاقة خاصة بها.'],
    assets: ['Large onshore fields such as Bab and Bu Hasa, offshore fields such as Upper Zakum, artificial islands for offshore drilling, sour gas developments (Shah, Hail and Ghasha), the Ruwais refining and petrochemical complex, and LNG at Das Island.', 'حقول برية كبيرة مثل باب وبوحصا، وحقول بحرية مثل زاكوم العلوي، وجزر اصطناعية للحفر البحري، وتطويرات الغاز الحامض (شاه والحيل وغشا)، ومجمع الرويس للتكرير والبتروكيماويات، والغاز المسال في جزيرة داس.'],
    specs: ['ADNOC group engineering standards and project specifications, built on IEC and international practice. Sour gas projects bring strict material and H2S requirements.', 'معايير مجموعة أدنوك الهندسية ومواصفات المشاريع، مبنية على IEC والممارسة الدولية. وتجلب مشاريع الغاز الحامض متطلبات صارمة للمواد وكبريتيد الهيدروجين.'],
    vendor: ['Supplier registration with ADNOC procurement and product/category approval; EPCs buy from the approved list. Hazardous-area equipment sold in the UAE needs ECAS-Ex conformity (the national scheme for Ex products) in addition to IECEx or ATEX.', 'تسجيل المورد لدى مشتريات أدنوك واعتماد المنتج أو الفئة؛ ويشتري المقاولون من القائمة المعتمدة. وتحتاج معدات المناطق الخطرة المباعة في الإمارات مطابقة ECAS-Ex (النظام الوطني لمنتجات Ex) إضافة إلى IECEx أو ATEX.'],
    local: ['ICV (In-Country Value): suppliers hold an ICV certificate from an approved certifying body; the score counts local spend, Emirati employment, investment and other factors, and it is weighted in tender evaluation.', 'القيمة المحلية المضافة: يحمل الموردون شهادة القيمة المحلية من جهة معتمدة؛ وتحسب الدرجة الإنفاق المحلي وتوظيف المواطنين والاستثمار وعوامل أخرى، ولها وزن في تقييم المناقصة.'],
    ex: ['Hot, humid coast and offshore islands: 316L stainless steel or GRP, stainless glands and anti-condensation are common requirements.', 'ساحل حار رطب وجزر بحرية: الفولاذ المقاوم 316L أو GRP، والجلندات المقاومة للصدأ، ومنع التكثف متطلبات شائعة.'],
    tips: ['Have ECAS-Ex and ICV in place before tenders open; they are hard to obtain in a hurry.', 'جهّز ECAS-Ex وشهادة القيمة المحلية قبل فتح المناقصات؛ فيصعب الحصول عليهما على عجل.'],
  },
  {
    id: 'qa', n: ['Qatar', 'قطر'],
    nocs: ['QatarEnergy, with QatarEnergy LNG operating the LNG trains; joint ventures with international partners.', 'قطر للطاقة، وتشغل قطر للطاقة للغاز المسال قطارات الغاز المسال؛ ومشاريع مشتركة مع شركاء دوليين.'],
    assets: ['The North Field, the largest single gas field, offshore; LNG trains and gas-to-liquids plants at Ras Laffan; refining and petrochemicals at Mesaieed and Ras Laffan; the North Field expansion projects add new LNG capacity.', 'حقل الشمال، أكبر حقل غاز منفرد، في البحر؛ وقطارات الغاز المسال ومعامل تحويل الغاز إلى سوائل في رأس لفان؛ والتكرير والبتروكيماويات في مسيعيد ورأس لفان؛ وتضيف مشاريع توسعة حقل الشمال طاقة غاز مسال جديدة.'],
    specs: ['Company and project specifications on IEC practice; offshore platforms follow offshore installation practice (IEC 61892) as well as IEC 60079.', 'مواصفات الشركة والمشروع على ممارسة IEC؛ وتتبع المنصات البحرية ممارسة المنشآت البحرية (IEC 61892) إضافة إلى IEC 60079.'],
    vendor: ['Vendor registration and approval with QatarEnergy and the operating company; large EPC packages for LNG buy through their own approved lists.', 'تسجيل المورد واعتماده لدى قطر للطاقة والشركة المشغلة؛ وتشتري حزم المقاولين الكبيرة للغاز المسال عبر قوائمها المعتمدة.'],
    local: ['TAWTEEN, the local content programme, encourages local manufacturing and services and is considered in awards.', 'برنامج توطين للمحتوى المحلي يشجع التصنيع والخدمات المحلية ويؤخذ في الاعتبار عند الترسية.'],
    ex: ['Coastal and offshore: salt, humidity and heat. LNG adds cryogenic areas where low-temperature ratings of glands and cables matter.', 'ساحلي وبحري: ملح ورطوبة وحرارة. ويضيف الغاز المسال مناطق مبردة تهم فيها تصنيفات الحرارة المنخفضة للجلندات والكابلات.'],
    tips: ['LNG trains are repeated designs: once approved on one, a product is often repeated on the next trains.', 'قطارات الغاز المسال تصاميم مكررة: المنتج المعتمد في قطار غالبًا يتكرر في القطارات التالية.'],
  },
  {
    id: 'kw', n: ['Kuwait', 'الكويت'],
    nocs: ['Kuwait Petroleum Corporation group: KOC (upstream), KNPC (refining), KIPIC (integrated refining and petrochemicals), KOTC (tankers), KGOC (in the Neutral Zone with Saudi Arabia).', 'مجموعة مؤسسة البترول الكويتية: نفط الكويت (الاستخراج)، والبترول الوطنية (التكرير)، والكويتية للصناعات البترولية المتكاملة (التكرير والبتروكيماويات المتكاملة)، وناقلات النفط، وشركة نفط الخليج (في المنطقة المقسومة مع السعودية).'],
    assets: ['Burgan and other large onshore fields with gathering centres (GCs), the Mina Al-Ahmadi and Mina Abdullah refineries, the Al-Zour refinery, and heavy oil developments in the north.', 'برقان وحقول برية كبيرة أخرى مع مراكز التجميع، ومصفاتا ميناء الأحمدي وميناء عبدالله، ومصفاة الزور، وتطويرات النفط الثقيل في الشمال.'],
    specs: ['Company standards and project specifications; KOC gathering centres have their own long-standing standard designs.', 'معايير الشركة ومواصفات المشاريع؛ ولمراكز تجميع نفط الكويت تصاميمها القياسية الراسخة.'],
    vendor: ['Vendor registration with each company of the group; products are approved per category; EPCs buy from those lists.', 'تسجيل المورد لدى كل شركة في المجموعة؛ وتعتمد المنتجات حسب الفئة؛ ويشتري المقاولون من تلك القوائم.'],
    local: ['Local agent and local content rules apply to tenders; check the current requirements in each tender.', 'تنطبق قواعد الوكيل المحلي والمحتوى المحلي على المناقصات؛ تحقق من المتطلبات الحالية في كل مناقصة.'],
    ex: ['Very high summer temperatures and dust; ambient ratings and sunshades matter.', 'درجات حرارة صيفية عالية جدًا وغبار؛ وتهم تصنيفات الحرارة المحيطة والمظلات.'],
    tips: ['Gathering centre upgrades and refinery revamps are steady brownfield work.', 'ترقيات مراكز التجميع وتحديث المصافي عمل مستمر في المنشآت القائمة.'],
  },
  {
    id: 'om', n: ['Oman', 'عُمان'],
    nocs: ['PDO (Petroleum Development Oman) operates most onshore oil; OQ for refining, petrochemicals and gas; Oman LNG; international operators run some blocks.', 'شركة تنمية نفط عمان تشغل معظم النفط البري؛ وأوكيو للتكرير والبتروكيماويات والغاز؛ والعمانية للغاز الطبيعي المسال؛ ومشغلون دوليون يديرون بعض المناطق.'],
    assets: ['Many onshore fields with enhanced oil recovery (steam and other methods), gas fields such as Khazzan, the Sohar and Duqm refineries, and Oman LNG at Sur.', 'حقول برية كثيرة مع استخلاص معزز (بالبخار وطرق أخرى)، وحقول غاز مثل خزان، ومصفاتا صحار والدقم، والغاز المسال في صور.'],
    specs: ['PDO specifications build on Shell design and engineering practice (DEPs) and IEC.', 'مواصفات تنمية نفط عمان مبنية على ممارسات التصميم والهندسة لشل وعلى IEC.'],
    vendor: ['Suppliers register through the Joint Supplier Registration System (JSRS) used by the operators, then get product approval with the operator.', 'يسجل الموردون عبر نظام تسجيل الموردين المشترك الذي يستخدمه المشغلون، ثم يحصلون على اعتماد المنتج لدى المشغل.'],
    local: ['ICV programmes run by the operators and the government favour Omani content, employment and local manufacturing.', 'برامج القيمة المحلية التي يديرها المشغلون والحكومة تفضل المحتوى العماني والتوظيف والتصنيع المحلي.'],
    ex: ['Desert interior and a humid coast; many small remote stations with solar power.', 'داخل صحراوي وساحل رطب؛ ومحطات صغيرة بعيدة كثيرة تعمل بالطاقة الشمسية.'],
    tips: ['EOR and many small stations mean a steady flow of standard Ex items rather than a few big orders.', 'الاستخلاص المعزز والمحطات الصغيرة الكثيرة تعني تدفقًا ثابتًا من معدات Ex القياسية بدل طلبات كبيرة قليلة.'],
  },
  {
    id: 'bh', n: ['Bahrain', 'البحرين'],
    nocs: ['Bapco Energies group: upstream (the Awali field), the Sitra refinery, gas and LNG import.', 'مجموعة بابكو للطاقة: الاستخراج (حقل عوالي)، ومصفاة سترة، والغاز واستيراد الغاز المسال.'],
    assets: ['The Awali field, the Sitra refinery and its modernisation, the LNG import terminal, and petrochemical and aluminium industry that use gas.', 'حقل عوالي، ومصفاة سترة وتحديثها، ومحطة استيراد الغاز المسال، وصناعة البتروكيماويات والألمنيوم التي تستخدم الغاز.'],
    specs: ['Company and project specifications on IEC practice.', 'مواصفات الشركة والمشروع على ممارسة IEC.'],
    vendor: ['Vendor registration with the company; tenders through the company and the national tender rules.', 'تسجيل المورد لدى الشركة؛ والمناقصات عبر الشركة وقواعد المناقصات الوطنية.'],
    local: ['Local agent and content preferences; check each tender.', 'تفضيلات الوكيل والمحتوى المحليين؛ تحقق من كل مناقصة.'],
    ex: ['Coastal: salt and humidity.', 'ساحلي: ملح ورطوبة.'],
    tips: ['Refinery modernisation brings many Ex items in one package.', 'تحديث المصفاة يجلب معدات Ex كثيرة في حزمة واحدة.'],
  },
  {
    id: 'iq', n: ['Iraq', 'العراق'],
    nocs: ['State companies under the Ministry of Oil (for example Basra Oil Company in the south, North Oil Company, Midland Oil Company), working with international oil companies under service contracts; the Kurdistan Region has its own arrangements.', 'شركات حكومية تابعة لوزارة النفط (مثل شركة نفط البصرة في الجنوب، وشركة نفط الشمال، وشركة نفط الوسط)، تعمل مع شركات نفط دولية بعقود خدمة؛ ولإقليم كردستان ترتيباته الخاصة.'],
    assets: ['The super-giant southern fields (such as Rumaila, West Qurna, Majnoon and Zubair) with their degassing stations, export terminals in the Gulf, refineries, and gas capture projects to stop flaring.', 'الحقول الجنوبية العملاقة (مثل الرميلة وغرب القرنة ومجنون والزبير) مع محطات عزل الغاز، وموانئ التصدير في الخليج، والمصافي، ومشاريع التقاط الغاز لوقف الحرق.'],
    specs: ['The international operator\'s standards on its contract area, plus project specifications; often IEC with international operator practice.', 'معايير المشغل الدولي في منطقة عقده، إضافة إلى مواصفات المشروع؛ غالبًا IEC مع ممارسة المشغل الدولي.'],
    vendor: ['Through the international operator or the EPC contractor\'s approved lists, plus state company registration for direct tenders.', 'عبر القوائم المعتمدة للمشغل الدولي أو المقاول، إضافة إلى التسجيل لدى الشركة الحكومية للمناقصات المباشرة.'],
    local: ['Local content and Iraqi employment requirements in contracts; logistics and site access need planning.', 'متطلبات المحتوى المحلي وتوظيف العراقيين في العقود؛ والخدمات اللوجستية والوصول إلى المواقع تحتاج تخطيطًا.'],
    ex: ['Hot, dusty, with large brownfield rehabilitation needs: robust Ex d and Ex de equipment is valued.', 'حار ومغبر، مع احتياجات كبيرة لإعادة تأهيل المنشآت القائمة: تقدّر معدات Ex d وEx de المتينة.'],
    tips: ['Degassing station rehabilitation and gas capture are large, repeatable scopes.', 'إعادة تأهيل محطات عزل الغاز والتقاط الغاز نطاقات كبيرة قابلة للتكرار.'],
  },
]

export const SALE_PATH: { t: Tx; d: Tx }[] = [
  { t: ['1. The NOC plans', '1. الشركة الوطنية تخطط'], d: ['The national oil company decides on a project, runs the concept and FEED (often with an engineering contractor) and writes the specifications, datasheets and the approved vendor list per material category.', 'تقرر شركة النفط الوطنية المشروع، وتجري دراسة المفهوم والتصميم الهندسي الأولي (غالبًا مع مقاول هندسي) وتكتب المواصفات وصحائف البيانات وقائمة الموردين المعتمدين لكل فئة مواد.'] },
  { t: ['2. The EPC wins', '2. المقاول يفوز'], d: ['An EPC (engineering, procurement and construction) contractor wins the main contract, usually lump sum. Examples active in the region include Saipem, Technip Energies, McDermott, Petrofac, L&T Energy Hydrocarbon, Samsung E&A, Hyundai E&C, Técnicas Reunidas, NMDC Energy (formerly NPCC) and Sinopec contractors; not a complete list.', 'يفوز مقاول التصميم والتوريد والإنشاء بالعقد الرئيسي، عادة بمبلغ مقطوع. ومن الأمثلة النشطة في المنطقة سايبم وتكنيب إنرجيز وماكدرموت وبتروفاك ولارسن آند توبرو للطاقة الهيدروكربونية وسامسونج إي آند إيه وهيونداي للهندسة والإنشاء وتكنيكاس ريونيداس وإن إم دي سي للطاقة (سابقًا الوطنية للإنشاءات البترولية) ومقاولو سينوبك؛ والقائمة غير كاملة.'] },
  { t: ['3. The RFQ', '3. طلب التسعير'], d: ['The EPC\'s procurement sends an RFQ (material requisition) to vendors on the approved list: datasheets, specifications, quantities, the vendor document requirements list and the delivery date.', 'ترسل مشتريات المقاول طلب التسعير (طلب المواد) إلى الموردين في القائمة المعتمدة: صحائف البيانات والمواصفات والكميات وقائمة متطلبات وثائق المورد وتاريخ التسليم.'] },
  { t: ['4. Technical and commercial bids', '4. العروض الفنية والتجارية'], d: ['Vendors answer with a technical bid (compliance, deviations, certificates, drawings) and a separate commercial bid. The technical bid evaluation (TBE) decides who is acceptable; then price, delivery and local content decide who wins.', 'يرد الموردون بعرض فني (المطابقة والانحرافات والشهادات والرسومات) وعرض تجاري منفصل. ويحدد التقييم الفني المقبولين؛ ثم يحدد السعر والتسليم والمحتوى المحلي الفائز.'] },
  { t: ['5. Purchase order and documents', '5. أمر الشراء والوثائق'], d: ['After the PO, vendor documents (GA drawings, schematics, calculations, ITP) go through review codes with the EPC and often the NOC; manufacturing starts on approval.', 'بعد أمر الشراء تمر وثائق المورد (الرسومات العامة والمخططات والحسابات وخطة الفحص والاختبار) بمراجعة المقاول وغالبًا الشركة الوطنية؛ ويبدأ التصنيع بعد الاعتماد.'] },
  { t: ['6. Inspection, FAT and delivery', '6. الفحص واختبار المصنع والتسليم'], d: ['Third-party or client inspectors witness the factory acceptance test against the ITP; the release note allows shipment; the final documentation (data book with Ex certificates) follows the goods.', 'يشهد مفتشو طرف ثالث أو العميل اختبار قبول المصنع وفق خطة الفحص؛ وتسمح مذكرة الإفراج بالشحن؛ ويتبع ملف الوثائق النهائي (مع شهادات Ex) البضاعة.'] },
  { t: ['7. Site, commissioning and spares', '7. الموقع والتشغيل وقطع الغيار'], d: ['Installation and commissioning support, then commissioning and two-year operating spares, and years later brownfield orders directly from the NOC or a maintenance contractor.', 'دعم التركيب والتشغيل التجريبي، ثم قطع غيار التشغيل التجريبي والسنتين الأوليين، وبعد سنوات طلبات المنشآت القائمة مباشرة من الشركة الوطنية أو مقاول الصيانة.'] },
]

export const VENDOR_APPROVAL: Tx[] = [
  ['Company registration: legal documents, financial statements, quality system (ISO 9001), HSE records, references.', 'تسجيل الشركة: الوثائق القانونية والقوائم المالية ونظام الجودة (ISO 9001) وسجلات السلامة والمراجع.'],
  ['Product or category approval: technical file, type test reports, Ex certificates (IECEx, ATEX and national schemes such as ECAS-Ex in the UAE), reference list of similar supplies.', 'اعتماد المنتج أو الفئة: الملف الفني وتقارير الاختبار النوعي وشهادات Ex (IECEx وATEX والأنظمة الوطنية مثل ECAS-Ex في الإمارات) وقائمة مراجع لتوريدات مماثلة.'],
  ['Factory survey or audit by the NOC or a third party: manufacturing, testing, calibration, traceability, Ex quality (IECEx QAR / ATEX QAN).', 'مسح المصنع أو تدقيقه من الشركة الوطنية أو طرف ثالث: التصنيع والاختبار والمعايرة والتتبع وجودة Ex (تقرير IECEx QAR أو إخطار ATEX QAN).'],
  ['Listing on the approved vendor list for the category; renewals and performance reviews keep it current.', 'الإدراج في قائمة الموردين المعتمدين للفئة؛ والتجديد ومراجعات الأداء تبقيه ساريًا.'],
  ['Local content certificate or score where the country requires it (IKTVA, ICV, TAWTEEN and others).', 'شهادة أو درجة المحتوى المحلي حيث يشترطها البلد (اكتفاء، والقيمة المحلية المضافة، وتوطين وغيرها).'],
]

export const ICV_TIPS: Tx[] = [
  ['What it measures: money spent in the country on goods, services and salaries; nationals employed and trained; investment in local facilities; and, in some programmes, exports from the country.', 'ما يقيسه: المال المنفق داخل البلد على السلع والخدمات والرواتب؛ والمواطنون الموظفون والمدربون؛ والاستثمار في منشآت محلية؛ وفي بعض البرامج الصادرات من البلد.'],
  ['How it is used: the score or certificate is weighted in commercial evaluation, so a slightly higher price with a better local content score can win.', 'كيف يستخدم: للدرجة أو الشهادة وزن في التقييم التجاري، فقد يفوز سعر أعلى قليلًا مع درجة محتوى محلي أفضل.'],
  ['How a supplier improves it: local assembly or manufacturing, local stock and service, local subcontractors and materials, hiring and training nationals.', 'كيف يحسنه المورد: التجميع أو التصنيع المحلي، والمخزون والخدمة المحليان، والمقاولون والمواد المحليون، وتوظيف المواطنين وتدريبهم.'],
  ['Each programme has its own formula, certifying bodies and validity: read the current guideline before every tender.', 'لكل برنامج معادلته وجهات اعتماده ومدة صلاحيته: اقرأ الدليل الحالي قبل كل مناقصة.'],
]
