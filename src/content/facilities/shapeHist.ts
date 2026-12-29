// Where each kind of unit is found and how it evolved (short, sourced; empty where no source was found).
import type { Tx } from './types'
export const SHAPE_HIST: Record<string, { found: Tx; hist: Tx; src: string }> = {
 "wellhead": {
  "found": [
   "Wellheads sit on top of every producing well: oil wells, gas wells, condensate wells and water or gas injection wells. A christmas tree of valves is added once the well produces. Trees are used on land, on offshore platforms and on the seabed, where flow lines run to a fixed or floating platform.",
   "يوجد رأس البئر فوق كل بئر منتجة: آبار النفط وآبار الغاز وآبار المكثفات وآبار حقن الماء أو الغاز. وتُضاف شجرة الصمامات (شجرة الميلاد) عندما تبدأ البئر بالإنتاج. وتُستخدم الأشجار على اليابسة وعلى المنصات البحرية وفي قاع البحر، حيث تمتد خطوط التدفق إلى منصة ثابتة أو عائمة."
  ],
  "hist": [
   "The first simple christmas tree was used by the Hamill brothers to bring the Spindletop gusher in Texas under control. Over recent decades trees have become more complex, often machined from solid steel blocks holding many valves. Subsea trees now work in very deep water; the deepest is in the Gulf of Mexico at about 2,700 m.",
   "استُخدمت أول شجرة ميلاد بسيطة على يد الأخوين هاميل للسيطرة على تدفق بئر سبيندلتوب في تكساس. وخلال العقود الأخيرة أصبحت الأشجار أكثر تعقيدًا، وكثيرًا ما تُصنع من كتل فولاذية مصمتة تضم صمامات عديدة. وتعمل الأشجار البحرية اليوم في مياه عميقة جدًا، وأعمقها في خليج المكسيك على عمق نحو 2,700 متر."
  ],
  "src": "Christmas tree (oil well) (https://en.wikipedia.org/wiki/Christmas_tree_(oil_well)); Wellhead (https://en.wikipedia.org/wiki/Wellhead)"
 },
 "pumpjack": {
  "found": [
   "Pumpjacks are used on onshore oil wells that no longer have enough pressure to push fluid to the surface. They are common in oil-rich land areas such as the Permian Basin and the Kern River field in California. At remote sites without grid power, an engine can drive the pump instead of an electric motor.",
   "تُستخدم مضخات الرافعة (البامب جاك) في آبار النفط البرية التي لم يعد ضغطها كافيًا لدفع السوائل إلى السطح. وهي شائعة في المناطق البرية الغنية بالنفط مثل حوض بيرميان وحقل كيرن ريفر في كاليفورنيا. وفي المواقع النائية التي لا تصلها الكهرباء يمكن أن يدير محرك احتراق المضخة بدلًا من المحرك الكهربائي."
  ],
  "hist": [
   "The rocking beam idea comes from the steam engines of the 18th and 19th centuries. In the early 20th century oil booms, many pumpjacks had no motor of their own; long rod lines above the ground linked them to one central power source.",
   "تعود فكرة العارضة المتأرجحة إلى المحركات البخارية في القرنين الثامن عشر والتاسع عشر. وفي طفرات النفط في أوائل القرن العشرين لم يكن لكثير من مضخات الرافعة محرك خاص بها، بل كانت قضبان طويلة فوق الأرض تربطها بمصدر قدرة مركزي واحد."
  ],
  "src": "Pumpjack (https://en.wikipedia.org/wiki/Pumpjack)"
 },
 "esp": {
  "found": [
   "Electric submersible pumps are used as artificial lift in oil wells around the world, on land and offshore. The pump and motor sit deep in the well. The surface parts, a motor controller (often a variable speed drive), cables and transformers, are placed at the production facility, for example on an oil platform.",
   "تُستخدم المضخات الغاطسة الكهربائية وسيلةً للرفع الاصطناعي في آبار النفط حول العالم، على اليابسة وفي البحر. وتقع المضخة والمحرك في عمق البئر. أما الأجزاء السطحية، وهي وحدة التحكم بالمحرك (وغالبًا ما تكون محرك سرعة متغيرة) والكابلات والمحولات، فتوضع في منشأة الإنتاج، على منصة نفطية مثلًا."
  ],
  "hist": [
   "In 1928 the Armenian engineer Armais Arutunoff installed the first submersible oil pump in an oil field. In 1929 Pleuger Pumps developed a submersible turbine pump, seen as the forerunner of today's multi-stage submersible pump. Many brands of oilfield ESPs are now used worldwide.",
   "في عام 1928 ركّب المهندس الأرمني أرمايس أروتونوف أول مضخة نفط غاطسة في حقل نفطي. وفي عام 1929 طوّرت شركة بلويغر للمضخات مضخة توربينية غاطسة، تُعدّ رائدة المضخة الغاطسة متعددة المراحل المستخدمة اليوم. وتُستخدم الآن علامات تجارية كثيرة من مضخات الآبار الغاطسة في أنحاء العالم."
  ],
  "src": "Electrical submersible pump (https://en.wikipedia.org/wiki/Electrical_submersible_pump)"
 },
 "manifold": {
  "found": [
   "Manifolds are found where flow lines from many wells meet, at onshore production plants and on offshore installations. Inlet manifolds can be set at different pressures to match each well to the right separator. A test header sends one well at a time to a test separator. Offshore, manifold centres on the seabed can gather several subsea wells.",
   "توجد المجمّعات (المانيفولد) حيث تلتقي خطوط التدفق القادمة من آبار كثيرة، في محطات الإنتاج البرية وعلى المنشآت البحرية. ويمكن ضبط مجمّعات المدخل على ضغوط مختلفة لتوجيه كل بئر إلى الفاصل المناسب. ويرسل مجمّع الاختبار بئرًا واحدة في كل مرة إلى فاصل الاختبار. وفي البحر يمكن لمراكز تجميع على قاع البحر أن تجمع عدة آبار بحرية."
  ],
  "hist": [
   "",
   ""
  ],
  "src": "Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Oil platform (https://en.wikipedia.org/wiki/Oil_platform)"
 },
 "valve": {
  "found": [
   "Block valve stations sit along oil and gas pipelines, often every 20 to 30 miles, depending on the line. Closing them isolates a section for repair or limits a leak. Power-operated actuators (electric, hydraulic or gas) let operators move valves remotely, and are used in refineries, pipelines, process plants and oil and gas production.",
   "تقع محطات صمامات العزل على طول خطوط أنابيب النفط والغاز، غالبًا كل 20 إلى 30 ميلًا بحسب نوع الخط. وإغلاقها يعزل جزءًا من الخط للإصلاح أو يحدّ من التسرب. وتتيح المشغّلات الآلية (الكهربائية أو الهيدروليكية أو الغازية) تحريك الصمامات عن بُعد، وتُستخدم في المصافي وخطوط الأنابيب ومحطات المعالجة وإنتاج النفط والغاز."
  ],
  "hist": [
   "",
   ""
  ],
  "src": "Pipeline transport (https://en.wikipedia.org/wiki/Pipeline_transport); Valve actuator (https://en.wikipedia.org/wiki/Valve_actuator)"
 },
 "pig": {
  "found": [
   "Pig launchers and receivers are found at the ends of pipelines and at pig stations along them. They are used to clean large oil and gas pipelines and to send smart pigs that inspect the pipe's condition. Pigging is also used in other industries, from lubricating oils to paints.",
   "توجد قاذفات ومستقبِلات الكاشطات (البيغ) عند نهايات خطوط الأنابيب وفي محطات على طولها. وتُستخدم لتنظيف خطوط النفط والغاز الكبيرة ولإرسال كاشطات ذكية تفحص حالة الأنبوب. ويُستخدم التكشيط أيضًا في صناعات أخرى، من زيوت التشحيم إلى الدهانات."
  ],
  "hist": [
   "Early cleaning pigs were simple, such as straw bales wrapped in barbed wire; their squealing in the pipe is said to have given pigs their name. In 1961 Shell Development ran the first intelligent pig. In 1964 Tuboscope ran the first commercial inspection pig, using magnetic flux leakage.",
   "كانت كاشطات التنظيف الأولى بسيطة، مثل بالات القش الملفوفة بالأسلاك الشائكة، ويُقال إن صريرها داخل الأنبوب أعطاها اسم \"البيغ\" (الخنزير). وفي عام 1961 شغّلت شركة شل للتطوير أول كاشطة ذكية. وفي عام 1964 شغّلت شركة توبوسكوب أول كاشطة فحص تجارية تعتمد على تسرب التدفق المغناطيسي."
  ],
  "src": "Pigging (https://en.wikipedia.org/wiki/Pigging)"
 },
 "meter": {
  "found": [
   "Fiscal (custody transfer) metering is found wherever oil or gas changes owner: on pipelines, at storage and loading terminals, at export points of offshore platforms, and at lease automatic custody transfer units in crude production. A typical liquid metering skid holds several flowmeters and a meter prover.",
   "توجد أنظمة القياس المالي (نقل الملكية) حيثما تنتقل ملكية النفط أو الغاز: على خطوط الأنابيب، وفي محطات التخزين والتحميل، وعند نقاط التصدير في المنصات البحرية، وفي وحدات نقل الملكية الآلية في حقول إنتاج الخام. وتضم وحدة قياس السوائل النموذجية عدة عدادات تدفق وجهاز معايرة للعدادات."
  ],
  "hist": [
   "The first turbine flowmeter was invented by the German engineer Reinhard Woltman in 1790. Positive displacement meters gained approval from many regulators for custody transfer. Newer meters based on the Coriolis effect or ultrasonic flow add self-diagnostics, and are covered by standards such as ISO 17089-1 and AGA Report No. 9.",
   "اخترع المهندس الألماني راينهارد فولتمان أول عداد تدفق توربيني عام 1790. ونالت عدادات الإزاحة الموجبة موافقة جهات تنظيمية كثيرة لاستخدامها في نقل الملكية. وتضيف العدادات الأحدث القائمة على تأثير كوريوليس أو الموجات فوق الصوتية وظائف تشخيص ذاتي، وتغطيها معايير مثل ISO 17089-1 وتقرير AGA رقم 9."
  ],
  "src": "Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer)"
 },
 "hsep": {
  "found": [
   "Horizontal three-phase separators split well fluid into gas, oil and water. They sit on producing leases and platforms near the wellhead, manifold or tank battery. Offshore they are preferred because they stack easily for multi-stage separation where space is tight. North Sea first-stage separators are typically three-phase.",
   "تفصل الفواصل الأفقية ثلاثية الأطوار سائل البئر إلى غاز ونفط وماء. وتوجد في مواقع الإنتاج وعلى المنصات قرب رأس البئر أو المجمّع أو مجموعة الخزانات. وتُفضَّل في البحر لأنها تُكدَّس بسهولة لفصل متعدد المراحل حيث المساحة محدودة. وعادةً ما تكون فواصل المرحلة الأولى في بحر الشمال ثلاثية الأطوار."
  ],
  "hist": [
   "Water has been produced with oil since about 1865, so separating it is an old problem. Water treatment moved from skim pits to stock tanks and gun barrels, then to coalescers. From the 1950s low-temperature separation helped high-pressure gas fields, and by 1968 a Wyoming field ran its separators from a remote station.",
   "يُنتَج الماء مع النفط منذ نحو عام 1865، لذا فإن فصله مشكلة قديمة. وتطورت معالجة الماء من حفر القشط إلى خزانات التخزين وخزانات الفصل الأسطوانية، ثم إلى أجهزة الدمج. ومنذ خمسينيات القرن العشرين ساعد الفصل بالحرارة المنخفضة حقول الغاز عالية الضغط، وبحلول عام 1968 كان أحد حقول وايومنغ يشغّل فواصله من محطة بعيدة."
  ],
  "src": "Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant)"
 },
 "vsep": {
  "found": [
   "Vertical separators, scrubbers and knock-out drums remove liquid from gas streams. Scrubbers are vertical vessels found at production plants and platforms, often ahead of compressors. Free-water knock-out vessels are placed upstream or downstream of the main separators. Separators also stand at field gathering points, where gas from nearby wells is first processed.",
   "تزيل الفواصل الرأسية وأجهزة الغسل وأوعية الفصل الأولي (نوك أوت) السوائل من تيارات الغاز. وأجهزة الغسل أوعية رأسية توجد في محطات الإنتاج وعلى المنصات، وغالبًا قبل الضواغط. وتوضع أوعية فصل الماء الحر قبل الفواصل الرئيسية أو بعدها. كما توجد الفواصل في نقاط التجميع الحقلية حيث يُعالَج الغاز القادم من الآبار القريبة أولًا."
  ],
  "hist": [
   "For main separation, horizontal vessels are now usually preferred over vertical ones, but the vertical shape is still standard for gas scrubbers. Newer mist-removal internals now allow smaller scrubber vessels, and centrifugal designs suit floating production units. Current design practice is set out in API RP 12J, updated in 2024.",
   "في الفصل الرئيسي تُفضَّل الأوعية الأفقية اليوم عادةً على الرأسية، لكن الشكل الرأسي ما يزال المعتاد لأجهزة غسل الغاز. وتسمح أجهزة إزالة الرذاذ الداخلية الأحدث الآن بتصغير أوعية الغسل، كما تناسب التصاميم الطاردة المركزية وحدات الإنتاج العائمة. وتحدد التوصية API RP 12J، المحدَّثة عام 2024، ممارسات التصميم الحالية."
  ],
  "src": "Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Natural-gas processing (https://en.wikipedia.org/wiki/Natural-gas_processing)"
 },
 "column": {
  "found": [
   "Distillation columns are found mainly in oil refineries, their widest use, and also in natural gas processing, petrochemical plants and air separation. Gas plants use cold demethanizer columns to recover natural gas liquids, and NGL fractionation is often done in standalone complexes near refineries or chemical plants.",
   "توجد أعمدة التقطير أساسًا في مصافي النفط، وهي أوسع استخداماتها، وكذلك في معالجة الغاز الطبيعي ومصانع البتروكيماويات وفصل الهواء. وتستخدم محطات الغاز أعمدة نزع الميثان الباردة لاستخلاص سوائل الغاز الطبيعي، وكثيرًا ما يجري تجزئة هذه السوائل في مجمّعات مستقلة قرب المصافي أو المصانع الكيميائية."
  ],
  "hist": [
   "The first large refinery opened at Ploiești, Romania, in 1856–1857. Until the early 1940s most US refineries were simply crude distillation units; conversion units came later. Inside columns, trays and packing both developed. On offshore gas dehydration towers, for example, bubble cap trays gave way to structured packing from the 1980s.",
   "افتُتحت أول مصفاة كبيرة في بلويشت برومانيا في 1856–1857. وحتى أوائل أربعينيات القرن العشرين كانت معظم المصافي الأمريكية مجرد وحدات تقطير للخام، ثم جاءت وحدات التحويل لاحقًا. وتطورت داخل الأعمدة الصواني والحشوات معًا؛ ففي أبراج تجفيف الغاز البحرية مثلًا حلّت الحشوات المنظمة محل صواني الفقاعات منذ الثمانينيات."
  ],
  "src": "Fractionating column (https://en.wikipedia.org/wiki/Fractionating_column); Continuous distillation (https://en.wikipedia.org/wiki/Continuous_distillation); Natural-gas processing (https://en.wikipedia.org/wiki/Natural-gas_processing); Oil refinery (https://en.wikipedia.org/wiki/Oil_refinery); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant)"
 },
 "coldbox": {
  "found": [
   "Plate-fin exchangers, usually brazed aluminium and housed in cold boxes, are used where heat must move across very small temperature differences. They are found in natural gas liquefaction (LNG) plants, cryogenic gas processing plants, cryogenic air separation units, and in ammonia and syngas production.",
   "تُستخدم المبادلات ذات الألواح والزعانف، المصنوعة عادةً من الألومنيوم الملحوم بالنحاس والموضوعة داخل صناديق التبريد، حيث يجب نقل الحرارة عبر فروق حرارة صغيرة جدًا. وتوجد في محطات تسييل الغاز الطبيعي، ومحطات معالجة الغاز بالتبريد العميق، ووحدات فصل الهواء بالتبريد، وفي إنتاج الأمونيا وغاز التخليق."
  ],
  "hist": [
   "The plate-fin design was first conceived by an Italian mechanic, Paolo Fruncillo. Brazed aluminium units served the aircraft industry for decades, then moved into cryogenic air separation around the Second World War. They later spread to cryogenic processes such as natural gas processing. Stainless steel versions are now entering chemical plants.",
   "صمّم الميكانيكي الإيطالي باولو فرونتشيلو فكرة المبادل ذي الألواح والزعانف أول مرة. وخدمت الوحدات المصنوعة من الألومنيوم الملحوم صناعة الطائرات عقودًا، ثم انتقلت إلى فصل الهواء بالتبريد العميق في زمن الحرب العالمية الثانية تقريبًا. وانتشرت لاحقًا في عمليات التبريد العميق مثل معالجة الغاز الطبيعي. وتدخل الآن نسخ من الفولاذ المقاوم للصدأ إلى المصانع الكيميائية."
  ],
  "src": "Plate-fin heat exchanger (https://en.wikipedia.org/wiki/Plate-fin_heat_exchanger); Heat exchanger (https://en.wikipedia.org/wiki/Heat_exchanger)"
 },
 "reactor": {
  "found": [
   "Catalytic reactors such as hydrotreaters and reformers are found inside oil refineries. Hydrotreating (hydrodesulfurization) is the most common unit in a modern refinery; virtually every refinery has one or more, treating naphtha, kerosene, diesel and heavier oils. Reformers follow the naphtha hydrotreater in the gasoline chain.",
   "توجد المفاعلات الحفّازة مثل وحدات المعالجة الهيدروجينية ووحدات إعادة التشكيل داخل مصافي النفط. والمعالجة الهيدروجينية (نزع الكبريت بالهيدروجين) هي أكثر الوحدات شيوعًا في المصفاة الحديثة؛ إذ تملك كل المصافي تقريبًا وحدة واحدة أو أكثر، تعالج النافثا والكيروسين والديزل والزيوت الأثقل. وتأتي وحدات إعادة التشكيل بعد معالجة النافثا في سلسلة إنتاج البنزين."
  ],
  "hist": [
   "Paul Sabatier discovered catalytic hydrogenation in 1897. In the 1940s Vladimir Haensel at UOP developed a platinum reforming process, and the first Platforming unit was built in 1949 in Muskegon, Michigan. Because sulfur poisons platinum catalysts, naphtha hydrotreating was commercialised alongside it in the mid-1950s. UOP later added continuous catalyst regeneration.",
   "اكتشف بول ساباتييه الهدرجة الحفّازة عام 1897. وفي الأربعينيات طوّر فلاديمير هانسل في شركة UOP عملية إعادة تشكيل بالبلاتين، وبُنيت أول وحدة بلاتفورمينغ عام 1949 في ماسكيغون بولاية ميشيغان. ولأن الكبريت يسمّم حفّازات البلاتين، طُرحت معالجة النافثا بالهيدروجين تجاريًا معها في منتصف الخمسينيات. ثم أضافت UOP لاحقًا التجديد المستمر للحفّاز."
  ],
  "src": "Hydrodesulfurization (https://en.wikipedia.org/wiki/Hydrodesulfurization); Catalytic reforming (https://en.wikipedia.org/wiki/Catalytic_reforming)"
 },
 "furnace": {
  "found": [
   "Fired heaters are found in oil refineries, where they heat feed for units such as delayed cokers, which use a furnace with several parallel passes. Cracking furnaces form the heart of ethylene (steam cracker) plants, which heat hydrocarbons and steam to 750–950 °C. In Europe and Asia crackers mainly use naphtha and gasoil.",
   "توجد السخانات النارية في مصافي النفط، حيث تسخّن اللقيم لوحدات مثل وحدات التفحيم المؤجل التي تستخدم فرنًا بعدة مسارات متوازية. وتشكّل أفران التكسير قلب مصانع الإيثيلين (التكسير بالبخار) التي تسخّن الهيدروكربونات والبخار إلى 750–950 درجة مئوية. وفي أوروبا وآسيا تعتمد وحدات التكسير أساسًا على النافثا وزيت الغاز."
  ],
  "hist": [
   "In refining, thermal cracking in furnaces was the original way to crack heavy oil; it has now been almost entirely replaced by catalytic cracking. Steam cracking furnaces remain central to ethylene production. Recent efficiency gains come from new burner technologies and three-dimensional coil geometries.",
   "في التكرير، كان التكسير الحراري في الأفران الطريقة الأصلية لتكسير الزيت الثقيل، وقد حلّ محله الآن التكسير الحفّاز بشكل شبه كامل. وما تزال أفران التكسير بالبخار محورية في إنتاج الإيثيلين. وتأتي مكاسب الكفاءة الحديثة من تقنيات حراقات جديدة ومن ملفات ذات أشكال ثلاثية الأبعاد."
  ],
  "src": "Oil refinery (https://en.wikipedia.org/wiki/Oil_refinery); Steam cracking (https://en.wikipedia.org/wiki/Steam_cracking); Ethylene (https://en.wikipedia.org/wiki/Ethylene)"
 },
 "pumps": {
  "found": [
   "Centrifugal pumps are found throughout petroleum and petrochemical plants, refineries and production sites. Horizontal centrifugal pumps are the most widely used type in the petrochemical industry. Multistage centrifugal pumps are commonly used for boiler feed water. They also serve chemical processing and water treatment.",
   "توجد المضخات الطاردة المركزية في كل أنحاء مصانع النفط والبتروكيماويات والمصافي ومواقع الإنتاج. والمضخات الطاردة المركزية الأفقية هي الأكثر استخدامًا في صناعة البتروكيماويات. وتُستخدم المضخات متعددة المراحل عادةً لتغذية الغلايات بالماء. كما تخدم المعالجة الكيميائية ومعالجة المياه."
  ],
  "hist": [
   "A mud-lifting machine described around 1475 may be the earliest centrifugal pump. True centrifugal pumps came in the late 17th century, when Denis Papin built one with straight vanes. In 1851 the British inventor John Appold introduced the curved vane, the basic shape still used today.",
   "قد تكون آلة رفع الطين التي وُصفت نحو عام 1475 أقدم مضخة طاردة مركزية. وظهرت المضخات الطاردة المركزية الحقيقية في أواخر القرن السابع عشر، حين بنى دينيس بابان مضخة ذات ريش مستقيمة. وفي عام 1851 أدخل المخترع البريطاني جون أبولد الريشة المنحنية، وهي الشكل الأساسي المستخدم حتى اليوم."
  ],
  "src": "Centrifugal pump (https://en.wikipedia.org/wiki/Centrifugal_pump)"
 },
 "comp": {
  "found": [
   "Gas compressors are found along gas pipelines, in gas processing plants, refineries and petrochemical plants, and in oil fields that re-inject gas to improve recovery. Offshore, centrifugal compressors are often chosen because they are compact and light. Reciprocating compressors serve refineries, pipelines, chemical plants and gas processing plants.",
   "توجد ضواغط الغاز على طول خطوط أنابيب الغاز، وفي محطات معالجة الغاز والمصافي ومصانع البتروكيماويات، وفي حقول النفط التي تعيد حقن الغاز لتحسين الاستخلاص. وفي البحر تُختار الضواغط الطاردة المركزية غالبًا لأنها مدمجة وخفيفة. وتخدم الضواغط الترددية المصافي وخطوط الأنابيب والمصانع الكيميائية ومحطات معالجة الغاز."
  ],
  "hist": [
   "Reciprocating compressors were already on the market by 1902. In 1899 A. C. E. Rateau built the first practical centrifugal compressor, and in 1937 Whittle and von Ohain each used one in a gas turbine. Since the 1970s computer flow modelling has refined designs, now often driven by gas turbines or electric motors.",
   "كانت الضواغط الترددية متاحة في السوق بحلول عام 1902. وفي عام 1899 بنى راتو أول ضاغط طارد مركزي عملي، وفي عام 1937 استخدم كل من ويتل وفون أوهاين ضاغطًا منه في توربين غازي. ومنذ السبعينيات حسّنت نمذجة التدفق الحاسوبية التصاميم، وتُدار اليوم غالبًا بتوربينات غازية أو محركات كهربائية."
  ],
  "src": "Centrifugal compressor (https://en.wikipedia.org/wiki/Centrifugal_compressor); Reciprocating compressor (https://en.wikipedia.org/wiki/Reciprocating_compressor); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant)"
 },
 "gt": {
  "found": [
   "Most industrial gas turbine installations are in the oil and gas industry. They drive compressors and pumps on platforms and pipelines, and generate power at offshore platforms and industrial plants. Aeroderivative units, based on aircraft engines, are chosen where fast start-up and quick response to load changes matter.",
   "توجد معظم منشآت التوربينات الغازية الصناعية في قطاع النفط والغاز. فهي تدير الضواغط والمضخات على المنصات وخطوط الأنابيب، وتولّد الكهرباء في المنصات البحرية والمنشآت الصناعية. وتُختار الوحدات المشتقة من محركات الطائرات حيث تهم سرعة التشغيل والاستجابة السريعة لتغيرات الحمل."
  ],
  "hist": [
   "John Barber patented a gas turbine design in 1791, and in 1903 Ægidius Elling built the first one that produced net power. In 1936 Brown Boveri commissioned the first constant-flow industrial gas turbine, at a Sun Oil refinery. In 1939 the same company built a 4 MW power generation unit in Neuchâtel, Switzerland.",
   "سجّل جون باربر براءة تصميم توربين غازي عام 1791، وفي عام 1903 بنى إيجيديوس إلينغ أول توربين ينتج قدرة صافية. وفي عام 1936 شغّلت شركة براون بوفيري أول توربين غازي صناعي بتدفق ثابت في مصفاة لشركة صن أويل. وفي عام 1939 بنت الشركة نفسها وحدة توليد كهرباء بقدرة 4 ميغاواط في نوشاتيل بسويسرا."
  ],
  "src": "Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine)"
 },
 "aircool": {
  "found": [
   "Air-cooled heat exchangers use fans to blow ambient air across finned tubes. They are usually installed outdoors, often on pipe racks. Their design for petroleum, petrochemical and natural gas plants is covered by the API 661 standard, which was reaffirmed in 2024.",
   "تستخدم المبادلات الحرارية المبرَّدة بالهواء مراوح لدفع الهواء المحيط عبر أنابيب ذات زعانف. وتُركَّب عادةً في الهواء الطلق. ويغطي المعيار API 661، الذي أُعيد تأكيده عام 2024، تصميمها لمصانع النفط والبتروكيماويات والغاز الطبيعي."
  ],
  "hist": [
   "",
   ""
  ],
  "src": "Air-cooled heat exchanger (https://en.wikipedia.org/wiki/Air-cooled_heat_exchanger); Heat exchanger (https://en.wikipedia.org/wiki/Heat_exchanger)"
 },
 "exch": {
  "found": [
   "Shell and tube exchangers are the most common heat exchanger in oil refineries and other large chemical processes, because they handle high pressures and temperatures. Power plants use them as steam condensers.",
   "المبادلات ذات الغلاف والأنابيب هي أكثر المبادلات الحرارية شيوعًا في مصافي النفط والعمليات الكيميائية الكبيرة الأخرى، لأنها تتحمل الضغوط ودرجات الحرارة العالية. وتستخدمها محطات الكهرباء مكثّفاتٍ للبخار."
  ],
  "hist": [
   "Shell and tube design matured around shared industry rules. The TEMA standards, now in their 10th edition (2019), set construction practice, alongside pressure vessel codes such as ASME Section VIII. A widely used model for fouling, the dirt build-up that reduces performance, was proposed by Kern and Seaton in 1959.",
   "نضج تصميم المبادلات ذات الغلاف والأنابيب حول قواعد صناعية مشتركة. فمعايير TEMA، في طبعتها العاشرة اليوم (2019)، تحدد ممارسات التصنيع، إلى جانب رموز أوعية الضغط مثل ASME القسم الثامن. واقترح كيرن وسيتون عام 1959 نموذجًا واسع الاستخدام للترسبات، أي تراكم الأوساخ الذي يقلل الأداء."
  ],
  "src": "Shell-and-tube heat exchanger (https://en.wikipedia.org/wiki/Shell-and-tube_heat_exchanger); Heat exchanger (https://en.wikipedia.org/wiki/Heat_exchanger)"
 },
 "cooltower": {
  "found": [
   "Large industrial cooling towers remove heat from circulating cooling water in petroleum refineries, petrochemical plants, natural gas processing plants and power stations. Cooling refinery water is one of their most common uses. In a refinery, the cooling towers work alongside the boiler plant as part of the utilities.",
   "تزيل أبراج التبريد الصناعية الكبيرة الحرارة من مياه التبريد المتداولة في مصافي النفط ومصانع البتروكيماويات ومحطات معالجة الغاز الطبيعي ومحطات الكهرباء. وتبريد مياه المصافي من أكثر استخداماتها شيوعًا. وفي المصفاة تعمل أبراج التبريد مع محطة الغلايات ضمن المرافق."
  ],
  "hist": [
   "Cooling towers began in the 19th century with condensers for steam engines. By 1900 several evaporative methods were used where water was scarce. In 1916 Dutch engineers van Iterson and Kuypers patented the hyperboloid shape, and the first hyperboloid concrete tower was built in 1917 at the Emma mine in Heerlen.",
   "بدأت أبراج التبريد في القرن التاسع عشر مع مكثّفات المحركات البخارية. وبحلول عام 1900 كانت عدة طرق تبريد بالتبخير مستخدمة حيث يندر الماء. وفي عام 1916 سجّل المهندسان الهولنديان فان إيترسون وكويبرز براءة الشكل الزائدي، وبُني أول برج خرساني زائدي عام 1917 في منجم إيما في هيرلن."
  ],
  "src": "Cooling tower (https://en.wikipedia.org/wiki/Cooling_tower); Oil refinery (https://en.wikipedia.org/wiki/Oil_refinery)"
 },
 "tank": {
  "found": [
   "Atmospheric tanks are found in refinery tank farms and oil terminals, near ports, refineries and pipelines. The roof type follows the liquid's flash point: internal floating roofs for petrol, jet fuel and ethanol; floating roofs for crude, naphtha, kerosene and diesel; fixed roofs for fuel oil and bitumen.",
   "توجد الخزانات الجوية في مزارع خزانات المصافي ومحطات النفط، قرب الموانئ والمصافي وخطوط الأنابيب. ويتبع نوع السقف نقطة وميض السائل: أسقف عائمة داخلية للبنزين ووقود الطائرات والإيثانول، وأسقف عائمة للخام والنافثا والكيروسين والديزل، وأسقف ثابتة لزيت الوقود والبيتومين."
  ],
  "hist": [
   "Oil was first stored in open pits and square reservoirs. In 1883 the Russian engineer Vladimir Shukhov showed mathematically that a cylinder needs the least steel, and by 1890 Russia had 130 vertical cylindrical tanks of his design. Today welded tanks follow codes such as API 650 and API 620.",
   "خُزّن النفط في البداية في حفر مكشوفة وخزانات مكعبة. وفي عام 1883 أثبت المهندس الروسي فلاديمير شوخوف رياضيًا أن الشكل الأسطواني يحتاج أقل كمية من الفولاذ، وبحلول عام 1890 كانت روسيا تضم 130 خزانًا أسطوانيًا رأسيًا بتصميمه. واليوم تتبع الخزانات الملحومة رموزًا مثل API 650 وAPI 620."
  ],
  "src": "Storage tank (https://en.wikipedia.org/wiki/Storage_tank); Oil terminal (https://en.wikipedia.org/wiki/Oil_terminal)"
 },
 "sphere": {
  "found": [
   "Pressurised spheres store liquefied gases on an industrial scale. They are used widely for LPG and related gases, and can also hold ethylene, hydrogen and other gases. They are a familiar sight in refineries, and similar spherical tanks are carried on some sea-going gas carriers.",
   "تخزّن الكرات المضغوطة الغازات المسالة على نطاق صناعي. وتُستخدم على نطاق واسع لغاز البترول المسال والغازات المرتبطة به، ويمكنها أيضًا حفظ الإيثيلين والهيدروجين وغازات أخرى. وهي مشهد مألوف في المصافي، كما تحمل بعض ناقلات الغاز البحرية خزانات كروية مشابهة."
  ],
  "hist": [
   "The sphere is named after Horace Horton, whose bridge firm joined Chicago Bridge & Iron in 1889. In 1923 the company built the world's first field-erected spherical pressure vessels, at a refinery in Port Arthur, Texas. Early spheres were riveted; from the 1940s they were welded.",
   "تحمل الكرة اسم هوراس هورتون، الذي انضمت شركته للجسور إلى شركة شيكاغو للجسور والحديد عام 1889. وفي عام 1923 بنت الشركة أول أوعية ضغط كروية في العالم تُجمَّع في الموقع، في مصفاة بمدينة بورت آرثر في تكساس. وكانت الكرات الأولى مثبتة بالبرشام، ثم أصبحت تُلحم منذ الأربعينيات."
  ],
  "src": "Spherical tank (https://en.wikipedia.org/wiki/Spherical_tank)"
 },
 "lngtank": {
  "found": [
   "LNG tanks stand at LNG export plants and at receiving (regasification) terminals, which exist in about 40 countries, including Belgium, Chile, China and France. Stored LNG also covers local peak demand in gas networks. Full containment, with a second wall to hold a leak, is the most common tank type.",
   "توجد خزانات الغاز الطبيعي المسال في محطات التصدير وفي محطات الاستقبال وإعادة التغويز، الموجودة في نحو 40 دولة منها بلجيكا وتشيلي والصين وفرنسا. ويغطي الغاز المسال المخزَّن أيضًا ذروات الطلب المحلية في شبكات الغاز. والاحتواء الكامل، بجدار ثانٍ يحتجز أي تسرب، هو أكثر أنواع الخزانات شيوعًا."
  ],
  "hist": [
   "Godfrey Cabot patented a cold inner tank inside an insulated outer tank in 1915. In 1940 the first commercial LNG plant opened in Cleveland, Ohio, with spherical tanks; one tank ruptured in 1944. Tanks have grown greatly since: the world's largest, 270,000 cubic metres, was completed in Qingdao, China, in 2023.",
   "سجّل غودفري كابوت عام 1915 براءة خزان داخلي بارد داخل خزان خارجي معزول. وفي عام 1940 افتُتحت أول محطة تجارية للغاز المسال في كليفلاند بولاية أوهايو بخزانات كروية، وتمزق أحد خزاناتها عام 1944. ومنذ ذلك الحين كبرت الخزانات كثيرًا: فأكبرها في العالم، بسعة 270,000 متر مكعب، اكتمل في تشينغداو بالصين عام 2023."
  ],
  "src": "LNG storage tank (https://en.wikipedia.org/wiki/LNG_storage_tank); Liquefied natural gas (https://en.wikipedia.org/wiki/Liquefied_natural_gas)"
 },
 "silo": {
  "found": [
   "Silos store bulk solids such as powders and granules. In the polymer industry they hold plastic pellets made from ethylene, which comes from cracking hydrocarbons. Polyethylene plants have been built at sites such as Sabine River in Texas, South Charleston in West Virginia, and Triunfo in Brazil.",
   "تخزّن الصوامع المواد الصلبة السائبة مثل المساحيق والحبيبات. وفي صناعة البوليمرات تحفظ حبيبات البلاستيك المصنوعة من الإيثيلين الناتج عن تكسير الهيدروكربونات. وقد بُنيت مصانع بولي إيثيلين في مواقع مثل نهر سابين في تكساس، وساوث تشارلستون في فرجينيا الغربية، وتريونفو في البرازيل."
  ],
  "hist": [
   "Polymer silos grew with the plastics industry. Polyethylene was discovered by accident at ICI in 1933, and industrial production began in 1939. The Phillips catalyst (1951) and Ziegler's catalyst system (1953) widened the range of resins, and metallocene catalysts followed in 1976.",
   "نمت صوامع البوليمرات مع صناعة البلاستيك. فقد اكتُشف البولي إيثيلين مصادفةً في شركة ICI عام 1933، وبدأ إنتاجه الصناعي عام 1939. ووسّع حفّاز فيليبس (1951) ونظام زيغلر الحفّاز (1953) نطاق أنواع الراتنجات، ثم تلتها حفّازات الميتالوسين عام 1976."
  ],
  "src": "Silo (https://en.wikipedia.org/wiki/Silo); Polyethylene (https://en.wikipedia.org/wiki/Polyethylene); Ethylene (https://en.wikipedia.org/wiki/Ethylene)"
 },
 "flare": {
  "found": [
   "Flare stacks are found at oil and gas wells, offshore rigs and floating production vessels, refineries, chemical plants and natural gas processing plants. Routine flaring of gas produced with oil is most common where there are no pipelines to carry the gas away. Ground flares are used onshore in sensitive areas.",
   "توجد مداخن الشعلة في آبار النفط والغاز، والمنصات البحرية وسفن الإنتاج العائمة، والمصافي والمصانع الكيميائية ومحطات معالجة الغاز الطبيعي. والحرق الروتيني للغاز المصاحب للنفط أكثر شيوعًا حيث لا توجد خطوط أنابيب لنقل الغاز. وتُستخدم الشعلات الأرضية على اليابسة في المناطق الحساسة."
  ],
  "hist": [
   "Satellite monitoring and company reports show that about 150 billion cubic metres of associated gas was flared worldwide each year from at least the mid-1990s until 2020. Flaring is now under growing pressure: in 2017 it caused about 270 million tonnes of CO2, and methane-cutting pledges target 2030.",
   "تُظهر المراقبة بالأقمار الصناعية وتقارير الشركات أن نحو 150 مليار متر مكعب من الغاز المصاحب كانت تُحرق عالميًا كل عام منذ منتصف التسعينيات على الأقل حتى عام 2020. ويتعرض الحرق الآن لضغط متزايد: فقد تسبب عام 2017 في نحو 270 مليون طن من ثاني أكسيد الكربون، وتستهدف تعهدات خفض الميثان عام 2030."
  ],
  "src": "Gas flare (https://en.wikipedia.org/wiki/Gas_flare)"
 },
 "bldg": {
  "found": [
   "Control rooms are found in oil refineries, chemical and petrochemical plants, oil and gas gathering and processing facilities, platforms, FPSOs and LNG plants. Large refineries can have thousands of control signals. Substations may be owned by large industrial customers, and gas-insulated switchgear lets a substation sit right where the power is used.",
   "توجد غرف التحكم في مصافي النفط ومصانع الكيماويات والبتروكيماويات ومنشآت تجميع النفط والغاز ومعالجتهما، وعلى المنصات وسفن الإنتاج العائمة ومحطات الغاز المسال. وقد تضم المصافي الكبيرة آلاف إشارات التحكم. ويمكن أن تملك الشركات الصناعية الكبيرة محطاتها الفرعية، وتتيح المفاتيح المعزولة بالغاز إقامة المحطة الفرعية في مكان استهلاك الكهرباء نفسه."
  ],
  "hist": [
   "Central control rooms came into general use in factories in the 1920s. The first industrial control computer was built in 1959 at the Texaco refinery in Port Arthur, Texas. In 1975 Honeywell and Yokogawa launched distributed control systems, letting control racks sit closer to the plant. Substations use SF6 switchgear since the 1960s.",
   "دخلت غرف التحكم المركزية الاستخدام العام في المصانع في عشرينيات القرن العشرين. وبُني أول حاسوب تحكم صناعي عام 1959 في مصفاة تكساكو في بورت آرثر بتكساس. وفي عام 1975 أطلقت هانيويل ويوكوغاوا أنظمة التحكم الموزع، مما سمح بوضع خزائن التحكم قرب المصنع. وتستخدم المحطات الفرعية مفاتيح معزولة بغاز SF6 منذ الستينيات."
  ],
  "src": "Control room (https://en.wikipedia.org/wiki/Control_room); Distributed control system (https://en.wikipedia.org/wiki/Distributed_control_system); Electrical substation (https://en.wikipedia.org/wiki/Electrical_substation)"
 },
 "shelter": {
  "found": [
   "Field shelters house controllers, instruments and electrical equipment out on the plant. Control system controllers are often placed near the process equipment to shorten cable runs. In refineries and chemical plants these areas may contain flammable gas, so enclosures can be pressurised with clean air or inert gas to keep it out.",
   "تضم الملاجئ الميدانية وحدات التحكم والأجهزة والمعدات الكهربائية داخل المصنع. وغالبًا ما توضع وحدات أنظمة التحكم قرب معدات المعالجة لتقصير مسارات الكابلات. وفي المصافي والمصانع الكيميائية قد تحتوي هذه المناطق على غاز قابل للاشتعال، لذا يمكن ضغط الحاويات بهواء نظيف أو غاز خامل لمنع دخوله."
  ],
  "hist": [
   "",
   ""
  ],
  "src": "Distributed control system (https://en.wikipedia.org/wiki/Distributed_control_system); Electrical equipment in hazardous areas (https://en.wikipedia.org/wiki/Electrical_equipment_in_hazardous_areas)"
 },
 "loading": {
  "found": [
   "Truck loading gantries are found at oil terminals, depots and refineries, where products are loaded into road tankers, railcars and barges. Terminals may sit beside refineries or on the coast, and can be supplied by pipeline, rail, barge or road. Tankers then carry fuel to filling stations.",
   "توجد منصات تحميل الشاحنات في محطات النفط والمستودعات والمصافي، حيث تُعبّأ المنتجات في الصهاريج البرية وعربات القطار والمراكب. وقد تقع المحطات بجوار المصافي أو على الساحل، ويمكن تزويدها بخطوط الأنابيب أو القطارات أو المراكب أو الطرق. ثم تنقل الصهاريج الوقود إلى محطات التعبئة."
  ],
  "hist": [
   "Oil was first sold in cans. From the 1880s it was delivered in horse-drawn tanks, and in 1910 Standard Oil began using motor tankers. Tanker size grew fast: a UK operator ran 4,500-litre tankers in the 1920s and 16,000-litre units by the mid-1930s.",
   "كان النفط يُباع أول الأمر في علب. ومنذ ثمانينيات القرن التاسع عشر صار يُوزَّع في صهاريج تجرها الخيول، وفي عام 1910 بدأت ستاندرد أويل استخدام الصهاريج الآلية. ونما حجم الصهاريج بسرعة: فقد شغّلت شركة بريطانية صهاريج سعتها 4,500 لتر في العشرينيات، ووحدات سعتها 16,000 لتر بحلول منتصف الثلاثينيات."
  ],
  "src": "Oil terminal (https://en.wikipedia.org/wiki/Oil_terminal); Tank truck (https://en.wikipedia.org/wiki/Tank_truck)"
 },
 "jetty": {
  "found": [
   "Marine oil terminals have jetties that give tankers a deep-water mooring. They are found on coasts, often close to or part of refineries, and some receive crude from offshore fields. Marine loading arms connect oil and chemical tankers to the terminal, serving everything from river barges to the largest supertankers.",
   "تملك محطات النفط البحرية أرصفة توفر للناقلات مرسى في المياه العميقة. وتوجد على السواحل، وغالبًا قرب المصافي أو ضمنها، ويستقبل بعضها النفط الخام من الحقول البحرية. وتربط أذرع التحميل البحرية ناقلات النفط والكيماويات بالمحطة، وتخدم كل شيء من مراكب الأنهار إلى أكبر الناقلات العملاقة."
  ],
  "hist": [
   "In 1881 the tanker Nordenskjöld was loading kerosene in Baku through a simple pipe when wind tore it loose; the fire killed about half the crew. Ludvig Nobel then created a flexible, leakproof loading pipe. FMC says it built the first all-steel marine loading arm in 1956.",
   "في عام 1881 كانت الناقلة نوردنشولد تُحمَّل بالكيروسين في باكو عبر أنبوب بسيط عندما اقتلعته الرياح، فقتل الحريق نحو نصف الطاقم. فابتكر لودفيغ نوبل بعدها أنبوب تحميل مرنًا محكمًا ضد التسرب. وتقول شركة FMC إنها بنت أول ذراع تحميل بحرية من الفولاذ بالكامل عام 1956."
  ],
  "src": "Oil terminal (https://en.wikipedia.org/wiki/Oil_terminal); Marine loading arm (https://en.wikipedia.org/wiki/Marine_loading_arm)"
 },
 "skid": {
  "found": [
   "A skid is a frame that holds equipment so it can be built, moved and installed as one package. Skid mounting is used widely by industry and the military. In oil and gas, metering systems are a common example: a liquid custody transfer skid holds several flowmeters and a prover.",
   "الهيكل المنزلق (السكيد) إطار يحمل المعدات بحيث تُبنى وتُنقل وتُركّب كحزمة واحدة. ويُستخدم التركيب على الهياكل المنزلقة على نطاق واسع في الصناعة والقطاع العسكري. وفي النفط والغاز تُعد أنظمة القياس مثالًا شائعًا: إذ تضم وحدة نقل ملكية السوائل عدة عدادات تدفق وجهاز معايرة."
  ],
  "hist": [
   "",
   ""
  ],
  "src": "Skid-mounted (https://en.wikipedia.org/wiki/Skid-mounted); Custody transfer (https://en.wikipedia.org/wiki/Custody_transfer)"
 }
}
