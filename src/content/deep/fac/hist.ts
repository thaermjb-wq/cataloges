// "Where it is found, and how it evolved" for each facility: written for the owner's overview structure
// (part 1, questions 2 and 3) from the pages named in each chapter's sources line; facts not found there were left out.
import type { DeepChapter } from '../types'
export const FAC_HIST: DeepChapter[] = [
 {
  "id": "mf-hist",
  "track": "og",
  "t": [
   "Where gathering manifolds are found, and how they evolved",
   "أين توجد مشعبات التجميع، وكيف تطورت"
  ],
  "lead": [
   "Gathering manifolds sit in every onshore oil field with many wells, and they grew from simple pipes and tanks into remotely watched stations with their own well-testing meters.",
   "توجد مشعبات التجميع في كل حقل نفط بري يضم آبارًا كثيرة، وقد تطورت من أنابيب وخزانات بسيطة إلى محطات تُراقَب عن بُعد ولها عدادات خاصة لاختبار الآبار."
  ],
  "p": [
   [
    "Where found: Gathering manifolds are found in onshore oil and gas fields all over the world, wherever many wells feed one processing plant. In the value chain they sit between the wellheads and the plant, such as a GOSP. Each well sends its fluid through a flowline. The flowlines meet at one or more inlet manifolds. A separate test header can send one chosen well to a test separator. This shows that well's flow rate, gas-oil ratio and water cut. Very large fields, such as Ghawar in Saudi Arabia, about 280 by 30 km, need many such gathering points.",
    "أين توجد: توجد مشعبات التجميع في حقول النفط والغاز البرية في أنحاء العالم كافة، حيثما تغذي آبار كثيرة محطة معالجة واحدة. وفي سلسلة القيمة تقع بين رؤوس الآبار والمحطة، مثل معمل فصل الغاز عن الزيت (GOSP). ترسل كل بئر سوائلها عبر خط تدفق، وتلتقي خطوط التدفق عند مشعب دخول واحد أو أكثر. ويمكن لمجمّع اختبار منفصل أن يوجّه بئرًا واحدة مختارة إلى فاصل اختبار، فيُظهر معدل تدفقها ونسبة الغاز إلى الزيت ونسبة الماء فيها. والحقول الكبيرة جدًا، مثل حقل الغوار في السعودية الذي تبلغ أبعاده نحو 280 في 30 كم، تحتاج إلى كثير من نقاط التجميع هذه."
   ],
   [
    "In the early days, oil was collected close to the well. In the 1860s the first crude oil pipeline was built in Pennsylvania. It was a 2-inch wrought iron line, about 6 miles long, running from an oil field to a railroad station at Oil Creek. Water has come out of wells together with oil since 1865, so it had to be removed early. Separators were placed near the wellhead, the manifold or the tank battery. These early systems were local and run by hand.",
    "في البدايات كان النفط يُجمع قرب البئر. وفي ستينيات القرن التاسع عشر بُني أول خط أنابيب للنفط الخام في ولاية بنسلفانيا، وكان خطًا من الحديد المطاوع بقطر بوصتين وطول نحو 6 أميال، يمتد من حقل نفط إلى محطة سكة حديد عند أويل كريك. ومنذ عام 1865 يخرج الماء من الآبار مع النفط، فكان لا بد من فصله مبكرًا. ووُضعت الفواصل قرب رأس البئر أو المشعب أو مجموعة الخزانات. وكانت هذه الأنظمة المبكرة محلية وتُشغَّل يدويًا."
   ],
   [
    "Fields then grew much larger. Ghawar was discovered in 1948 and put on stream in 1951. With so many wells, flowlines were gathered at inlet manifolds, sometimes run at different pressures to match each well to the right separator. A 1968 case study described 70 gas wells at Big Piney, Wyoming, using separators with remote control. In the early 1980s the industry began developing multiphase flow meters, because test separators were costly and needed a lot of maintenance. Installations grew steadily from 1994, and a 2006 study counted about 2,700 applications.",
    "ثم كبرت الحقول كثيرًا. فقد اكتُشف حقل الغوار عام 1948 وبدأ الإنتاج منه عام 1951. ومع هذا العدد الكبير من الآبار، صارت خطوط التدفق تُجمع عند مشعبات دخول تعمل أحيانًا بضغوط مختلفة لتوجيه كل بئر إلى الفاصل المناسب. ووصفت دراسة حالة عام 1968 سبعين بئر غاز في بيغ بايني بولاية وايومنغ تستخدم فواصل ذات تحكم عن بُعد. وفي أوائل الثمانينيات بدأت الصناعة تطوير عدادات التدفق متعدد الأطوار، لأن فواصل الاختبار كانت مكلفة وتحتاج إلى صيانة كثيرة. وازدادت المنشآت باطراد منذ عام 1994، وأحصت دراسة عام 2006 نحو 2,700 تطبيق."
   ],
   [
    "Today a gathering system is a network of short, small-diameter lines that bring oil or gas from nearby wells to a processing facility. Field instruments send data through remote terminal units to a central control room. From there, operators can open valves or change pumps without going to the site. On onshore well pads, multiport selector valves let a group of wells share one multiphase meter. Some lines are now made of HDPE plastic instead of steel. The direction is clear: more remote operation and fewer visits by people.",
    "اليوم يتكون نظام التجميع من شبكة من الخطوط القصيرة صغيرة القطر تنقل النفط أو الغاز من الآبار القريبة إلى منشأة المعالجة. وترسل أجهزة القياس الميدانية بياناتها عبر وحدات طرفية بعيدة إلى غرفة تحكم مركزية، ومنها يستطيع المشغلون فتح الصمامات أو ضبط المضخات دون الذهاب إلى الموقع. وفي منصات الآبار البرية تسمح صمامات الاختيار متعددة المنافذ لمجموعة من الآبار بمشاركة عداد واحد متعدد الأطوار. كما تُصنع بعض الخطوط الآن من بلاستيك البولي إيثيلين عالي الكثافة (HDPE) بدلًا من الفولاذ. والاتجاه واضح: مزيد من التشغيل عن بُعد وزيارات أقل من الأشخاص."
   ]
  ],
  "ex": [
   "Old manifold stations form a large installed base of hand-run sites that are now being upgraded with remote valves, instruments and meters, so each upgrade brings new needs for Ex junction boxes, glands, control stations, lighting and cable tray, often in GRP for corrosive desert or coastal sites.",
   "تشكّل محطات المشعبات القديمة قاعدة مركّبة كبيرة من المواقع التي كانت تُشغَّل يدويًا وتجري الآن ترقيتها بصمامات تُدار عن بُعد وأجهزة قياس وعدادات، لذا تجلب كل ترقية احتياجات جديدة لصناديق التوصيل وجلَب الكابلات ومحطات التحكم والإنارة وحوامل الكابلات المقاومة للانفجار (Ex)، وغالبًا من مادة GRP للمواقع الصحراوية أو الساحلية المسببة للتآكل."
  ],
  "src": [],
  "srcText": "Sources: Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant); Separator (oil production) (https://en.wikipedia.org/wiki/Separator_(oil_production)); Pipeline transport (https://en.wikipedia.org/wiki/Pipeline_transport); Multiphase flow meter (https://en.wikipedia.org/wiki/Multiphase_flow_meter); Ghawar Field (https://en.wikipedia.org/wiki/Ghawar_Field)"
 },
 {
  "id": "go-hist",
  "track": "og",
  "t": [
   "Where GOSPs are found, and how they evolved",
   "أين توجد معامل فصل الغاز عن الزيت، وكيف تطورت"
  ],
  "lead": [
   "GOSPs are the workhorses of Saudi and Gulf oil fields, and they grew from the first wells of the 1930s into large central plants that also handle much more water.",
   "معامل فصل الغاز عن الزيت هي أدوات العمل الأساسية في حقول النفط السعودية والخليجية، وقد تطورت من الآبار الأولى في ثلاثينيات القرن العشرين إلى معامل مركزية كبيرة تعالج أيضًا كميات أكبر بكثير من الماء."
  ],
  "p": [
   [
    "Where found: GOSPs are found mainly in Saudi Arabia and the wider Gulf, inside or next to the oil fields. Elsewhere the same job is done by a production plant or central processing facility. In the value chain a GOSP comes after the gathering manifolds and before stabilization and export. In Saudi Arabia, crude is then stabilized at plants such as Abqaiq, which removes hydrogen sulfide and lowers vapor pressure so crude can be shipped. Abqaiq can process about 7 million barrels per day. Even remote fields connect to it: Shaybah, at the edge of the Empty Quarter, uses a 638 km pipeline.",
    "أين توجد: توجد معامل فصل الغاز عن الزيت (GOSP) أساسًا في السعودية ومنطقة الخليج عمومًا، داخل حقول النفط أو بجوارها. وفي أماكن أخرى تؤدي المهمة نفسها محطة إنتاج أو منشأة معالجة مركزية. وفي سلسلة القيمة يأتي المعمل بعد مشعبات التجميع وقبل التثبيت والتصدير. وفي السعودية يُثبَّت الخام بعد ذلك في معامل مثل بقيق، التي تزيل كبريتيد الهيدروجين وتخفض ضغط البخار ليصبح الخام صالحًا للشحن، وتستطيع معالجة نحو 7 ملايين برميل يوميًا. وحتى الحقول النائية ترتبط بها: فحقل الشيبة، على طرف الربع الخالي، يستخدم خط أنابيب طوله 638 كم."
   ],
   [
    "The story starts in the 1930s. The oil company that became Saudi Aramco was founded in 1933. In 1938 the Dammam No. 7 well struck oil and at once gave more than 1,500 barrels per day. The Abqaiq field was found in 1940. Ghawar, the largest conventional oil field in the world, was discovered in 1948 and came on stream in 1951. Offshore, Safaniya was discovered in 1951 and started production in 1957. As output grew, gas had to be separated from oil close to the fields, which is the GOSP's job.",
    "تبدأ القصة في ثلاثينيات القرن العشرين. فقد تأسست عام 1933 شركة النفط التي أصبحت لاحقًا أرامكو السعودية. وفي عام 1938 تدفق النفط من بئر الدمام رقم 7 وأعطت فورًا أكثر من 1,500 برميل يوميًا. واكتُشف حقل بقيق عام 1940. أما الغوار، أكبر حقل نفط تقليدي في العالم، فاكتُشف عام 1948 وبدأ الإنتاج عام 1951. وفي البحر اكتُشف حقل السفانية عام 1951 وبدأ الإنتاج عام 1957. ومع ازدياد الإنتاج صار لا بد من فصل الغاز عن النفط قرب الحقول، وهذه هي مهمة معمل الفصل."
   ],
   [
    "Water changed the design. Seawater injection at Ghawar is said to have begun in 1965, at about 7 million barrels per day, to keep reservoir pressure up. Over time more water came back with the oil. Water cut at Ghawar was about 32% in 2003 and about 46% in North Uthmaniyah by 2006. GOSPs therefore had to separate and treat much more water. In 1990, during the Gulf War, Aramco brought old wells back into service with their associated gas-oil separation plants in a three-month effort. In 1998 Shaybah came online.",
    "غيّر الماء التصميم. إذ يُقال إن حقن مياه البحر في الغوار بدأ عام 1965 بنحو 7 ملايين برميل يوميًا للحفاظ على ضغط المكمن. ومع الوقت عاد مزيد من الماء مع النفط، فبلغت نسبة الماء في الغوار نحو 32% عام 2003، ونحو 46% في شمال العثمانية بحلول عام 2006. لذلك صار على معامل الفصل أن تفصل وتعالج كميات أكبر بكثير من الماء. وفي عام 1990، خلال حرب الخليج، أعادت أرامكو آبارًا قديمة إلى الخدمة مع معامل فصل الغاز عن الزيت التابعة لها في جهد استمر ثلاثة أشهر. وفي عام 1998 بدأ الإنتاج من حقل الشيبة."
   ],
   [
    "Newer projects build large central plants. Khurais came online on 10 June 2009 with 1.2 million barrels per day and 119 water-injection wells, and was expanded to 1.5 million in 2018. Manifa started in April 2013. Its central processing facility includes gas-oil separation, crude stabilisation units and extra separators, fed from 27 drilling and production islands. In 2016 Shaybah was raised from 750,000 to 1 million barrels per day. The direction is bigger, more central plants, more water handling and expansion of existing sites.",
    "تبني المشاريع الأحدث معامل مركزية كبيرة. فقد بدأ حقل خريص الإنتاج في 10 يونيو 2009 بطاقة 1.2 مليون برميل يوميًا ومعه 119 بئرًا لحقن الماء، ثم وُسّع إلى 1.5 مليون عام 2018. وبدأ حقل منيفة الإنتاج في أبريل 2013، وتضم منشأة المعالجة المركزية فيه وحدات لفصل الغاز عن الزيت ووحدات لتثبيت الخام وفواصل إضافية، وتغذيها 27 جزيرة للحفر والإنتاج. وفي عام 2016 رُفع إنتاج الشيبة من 750 ألفًا إلى مليون برميل يوميًا. والاتجاه هو معامل أكبر وأكثر مركزية، ومعالجة أكبر للماء، وتوسعة المواقع القائمة."
   ]
  ],
  "ex": [
   "Decades-old GOSPs form a huge installed base that keeps being expanded for more water and more capacity, so an Ex supplier sees steady retrofit work (lighting, junction boxes, glands, control stations) plus full new scopes, including distribution boards and GRP cable tray, in each new central plant.",
   "تشكّل معامل الفصل التي يعود عمرها إلى عقود قاعدة مركّبة ضخمة تتواصل توسعتها لمعالجة ماء أكثر وطاقة أكبر، لذا يجد مورد معدات Ex عملًا مستمرًا في التحديث (الإنارة وصناديق التوصيل وجلَب الكابلات ومحطات التحكم)، إضافة إلى نطاقات جديدة كاملة، منها لوحات التوزيع وحوامل الكابلات من مادة GRP، في كل معمل مركزي جديد."
  ],
  "src": [],
  "srcText": "Sources: Ghawar Field (https://en.wikipedia.org/wiki/Ghawar_Field); Saudi Aramco (https://en.wikipedia.org/wiki/Saudi_Aramco); Abqaiq (https://en.wikipedia.org/wiki/Abqaiq); Shaybah oil field (https://en.wikipedia.org/wiki/Shaybah_oil_field); Khurais oil field (https://en.wikipedia.org/wiki/Khurais_oil_field); Safaniya Oil Field (https://en.wikipedia.org/wiki/Safaniya_Oil_Field); Manifa (https://www.offshore-technology.com/projects/manifa/)"
 },
 {
  "id": "wh-hist",
  "track": "og",
  "t": [
   "Where offshore wellhead platforms are found, and how they evolved",
   "أين توجد منصات رؤوس الآبار البحرية، وكيف تطورت"
  ],
  "lead": [
   "Offshore wellhead platforms stand in shallow seas from the Gulf to the North Sea, and they grew from piers and wooden trestles into small unmanned jackets run from a distance.",
   "تنتشر منصات رؤوس الآبار البحرية في البحار الضحلة من الخليج إلى بحر الشمال، وقد تطورت من الأرصفة والجسور الخشبية إلى هياكل صغيرة غير مأهولة تُدار عن بُعد."
  ],
  "p": [
   [
    "Where found: Wellhead platforms are found in most shallow offshore oil and gas areas. These include the Persian Gulf (fields such as Safaniya, Manifa and Marjan), the southern North Sea, the Gulf of Mexico, South-East Asia, India's Mumbai High and offshore Western Australia. In the southern North Sea many wells sit on small unmanned platforms, while further north fewer, larger platforms and subsea wells are normal. In the value chain a wellhead platform holds the wells and sends their fluid to a larger processing platform nearby, which also services it.",
    "أين توجد: توجد منصات رؤوس الآبار في معظم مناطق النفط والغاز البحرية الضحلة، ومنها الخليج العربي (حقول مثل السفانية ومنيفة والمرجان)، وجنوب بحر الشمال، وخليج المكسيك، وجنوب شرق آسيا، وحقل مومباي هاي في الهند، والمياه المقابلة لغرب أستراليا. وفي جنوب بحر الشمال تقع آبار كثيرة على منصات صغيرة غير مأهولة، بينما يشيع في الشمال عدد أقل من المنصات الأكبر والآبار تحت سطح البحر. وفي سلسلة القيمة تحمل منصة رأس البئر الآبار وترسل سوائلها إلى منصة معالجة أكبر قريبة تتولى أيضًا خدمتها."
   ],
   [
    "The first offshore wells stood very close to land. Around 1891, wells were drilled from piled platforms in Grand Lake St. Marys, Ohio. Around 1896, wells in salt water were drilled from piers at Summerland, California. In the 1920s concrete platforms were used in Lake Maracaibo, Venezuela. In 1923 the Bibi Eibat well in Azerbaijan came on stream from an artificial island. In 1937 a fixed platform stood in 14 ft of water about a mile off Louisiana. In October 1947 the Ship Shoal Block 32 well became the first oil find drilled out of sight of land.",
    "وقفت أولى الآبار البحرية قريبة جدًا من اليابسة. فنحو عام 1891 حُفرت آبار من منصات مثبتة على ركائز في بحيرة غراند ليك سانت ماريز بولاية أوهايو. ونحو عام 1896 حُفرت آبار في المياه المالحة من أرصفة في سمرلاند بكاليفورنيا. وفي عشرينيات القرن العشرين استُخدمت منصات خرسانية في بحيرة ماراكايبو بفنزويلا. وفي عام 1923 بدأ الإنتاج من بئر بيبي هيبت في أذربيجان من جزيرة اصطناعية. وفي عام 1937 أُقيمت منصة ثابتة في مياه عمقها 14 قدمًا على بعد نحو ميل من ساحل لويزيانا. وفي أكتوبر 1947 أصبحت بئر شيب شول بلوك 32 أول اكتشاف نفطي يُحفر بعيدًا عن مرمى البصر من اليابسة."
   ],
   [
    "After that, offshore fields spread across the world. Safaniya in the Gulf was discovered in 1951 and began producing in 1957. The first US federal offshore lease sale, for Louisiana, was held in 1954. Upper Zakum, 84 km northwest of Abu Dhabi, was discovered in 1963 and started production in 1977. In the North Sea, gas was struck at West Sole in September 1965 and it came onstream in May 1967. Ekofisk was found in 1969, and in 1971 it began producing directly to tankers from four subsea wells. It later grew into a complex of 29 platforms.",
    "بعد ذلك انتشرت الحقول البحرية في أنحاء العالم. فقد اكتُشف حقل السفانية في الخليج عام 1951 وبدأ الإنتاج عام 1957. وعُقد أول بيع اتحادي أمريكي لعقود الامتياز البحرية، قبالة لويزيانا، عام 1954. واكتُشف حقل زاكوم العلوي، على بعد 84 كم شمال غرب جزر أبوظبي، عام 1963 وبدأ الإنتاج عام 1977. وفي بحر الشمال عُثر على الغاز في حقل ويست سول في سبتمبر 1965، وبدأ الإنتاج منه في مايو 1967. واكتُشف حقل إيكوفيسك عام 1969، وفي عام 1971 بدأ الإنتاج مباشرة إلى ناقلات من أربع آبار تحت سطح البحر، ثم نما لاحقًا ليصبح مجمعًا من 29 منصة."
   ],
   [
    "Today many wellhead platforms are normally unmanned installations. They are small, often just a well bay with a helideck on top, and they are run remotely. Each has an emergency shelter with food and water in case bad weather stops a crew from leaving. Crews visit for maintenance and small well work such as wireline. In shallow water many such platforms cost less than subsea wells. Unmanned status is now also a stage in retiring old manned platforms, before the topsides and jacket are removed. Some, like Forties Unity, are reached by walk-to-work vessels.",
    "اليوم كثير من منصات رؤوس الآبار منشآت غير مأهولة في الأحوال العادية. فهي صغيرة، غالبًا مجرد حجيرة آبار يعلوها مهبط للطائرات المروحية، وتُدار عن بُعد. ولكل منها ملجأ طوارئ فيه طعام وماء تحسبًا لمنع سوء الأحوال الجوية الطاقم من المغادرة. ويزورها الطاقم للصيانة ولأعمال الآبار الصغيرة مثل عمليات السلك. وفي المياه الضحلة تكون تكلفة كثير من هذه المنصات أقل من الآبار تحت سطح البحر. كما أصبح التشغيل غير المأهول مرحلة في إيقاف المنصات المأهولة القديمة قبل إزالة الأجزاء العلوية والهيكل. ويُوصَل إلى بعضها، مثل فورتيز يونيتي، بسفن «المشي إلى العمل»."
   ]
  ],
  "ex": [
   "The huge fleet of ageing wellhead platforms needs replacement lighting, junction boxes and glands that survive salt air with little maintenance, while new unmanned platforms and their emergency shelters need compact, reliable Ex equipment and GRP cable tray designed for rare visits.",
   "يحتاج الأسطول الضخم من منصات رؤوس الآبار القديمة إلى إنارة وصناديق توصيل وجلَب كابلات بديلة تتحمل هواء البحر المالح بأقل صيانة، بينما تحتاج المنصات الجديدة غير المأهولة وملاجئ الطوارئ فيها إلى معدات Ex مدمجة وموثوقة وحوامل كابلات من مادة GRP مصممة لزيارات نادرة."
  ],
  "src": [],
  "srcText": "Sources: Offshore drilling (https://en.wikipedia.org/wiki/Offshore_drilling); Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Normally unmanned installation (https://en.wikipedia.org/wiki/Normally_unmanned_installation); North Sea oil (https://en.wikipedia.org/wiki/North_Sea_oil); Ekofisk oil field (https://en.wikipedia.org/wiki/Ekofisk_oil_field); Upper Zakum oil field (https://en.wikipedia.org/wiki/Upper_Zakum_oil_field); Safaniya Oil Field (https://en.wikipedia.org/wiki/Safaniya_Oil_Field); Offshore oil and gas in the United States (https://en.wikipedia.org/wiki/Offshore_oil_and_gas_in_the_United_States)"
 },
 {
  "id": "os-hist",
  "track": "og",
  "t": [
   "Where offshore production platforms are found, and how they evolved",
   "أين توجد منصات الإنتاج البحرية، وكيف تطورت"
  ],
  "lead": [
   "Offshore production platforms work in seas on every continent, and they grew from fixed steel structures in shallow water into floating plants in more than 2,000 m of water.",
   "تعمل منصات الإنتاج البحرية في بحار كل القارات، وقد تطورت من هياكل فولاذية ثابتة في المياه الضحلة إلى معامل عائمة في مياه يزيد عمقها على 2,000 م."
  ],
  "p": [
   [
    "Where found: Offshore production platforms are found in the North Sea, the Gulf of Mexico, Brazil's Campos and Santos basins, West Africa off Nigeria and Angola, the Persian Gulf, the Caspian Sea, Newfoundland, South-East Asia and Australia. In the value chain they take fluid from wellhead platforms or subsea wells, separate oil, gas and water, and send the products to shore by pipeline or tanker. The plant starts after the production wing valve on the Christmas tree. Shallow seas use fixed platforms; deep and remote waters use floating ones.",
    "أين توجد: توجد منصات الإنتاج البحرية في بحر الشمال وخليج المكسيك وحوضي كامبوس وسانتوس في البرازيل وغرب أفريقيا قبالة نيجيريا وأنغولا والخليج العربي وبحر قزوين ونيوفاوندلاند وجنوب شرق آسيا وأستراليا. وفي سلسلة القيمة تستقبل السوائل من منصات رؤوس الآبار أو الآبار تحت سطح البحر، وتفصل النفط والغاز والماء، وترسل المنتجات إلى الشاطئ عبر خطوط الأنابيب أو الناقلات. ويبدأ المعمل بعد صمام الجناح الإنتاجي في شجرة عيد الميلاد. وتُستخدم المنصات الثابتة في البحار الضحلة، والمنصات العائمة في المياه العميقة والنائية."
   ],
   [
    "The early steps came in the Gulf of Mexico. British sea forts built in the Thames and Mersey estuaries during the Second World War are seen as direct ancestors of modern platforms. In 1946 a platform stood in 18 ft of water, 18 miles off Louisiana. In October 1947 Ship Shoal Block 32 became the first oil find drilled out of sight of land. The first jack-up rig, Scorpion, began work off Port Aransas, Texas, in May 1956. In 1961 the first semi-submersible appeared, and in 1963 the first purpose-built drilling semi-submersible was launched.",
    "جاءت الخطوات الأولى في خليج المكسيك. وتُعدّ الحصون البحرية البريطانية التي بُنيت في مصبي نهري التايمز والميرسي خلال الحرب العالمية الثانية أسلافًا مباشرة للمنصات الحديثة. وفي عام 1946 أُقيمت منصة في مياه عمقها 18 قدمًا على بعد 18 ميلًا من ساحل لويزيانا. وفي أكتوبر 1947 أصبحت بئر شيب شول بلوك 32 أول اكتشاف نفطي يُحفر بعيدًا عن مرمى البصر من اليابسة. وبدأت أول منصة حفر رافعة، سكوربيون، العمل قبالة بورت أرانساس في تكساس في مايو 1956. وفي عام 1961 ظهرت أول منصة شبه غاطسة، وفي عام 1963 أُطلقت أول منصة حفر شبه غاطسة صُممت لهذا الغرض."
   ],
   [
    "In the 1970s the search moved to deeper and more distant waters. In the UK North Sea, oil production started in June 1975, followed by Forties in November that year. In 1977 the first oil FPSO, a ship that processes and stores oil, was installed on the Castellon field in the Spanish Mediterranean. New structure types followed: the Troll A gravity-based platform in Norway in 1996, the Petronius compliant tower in the Gulf of Mexico in 2000, and spars, starting with Neptune, the first production spar. In 2007 Independence Hub, a semi-submersible, worked in 2,438 m of water.",
    "في سبعينيات القرن العشرين انتقل البحث إلى مياه أعمق وأبعد. ففي الجزء البريطاني من بحر الشمال بدأ إنتاج النفط في يونيو 1975، وتبعه حقل فورتيز في نوفمبر من العام نفسه. وفي عام 1977 رُكّبت أول سفينة إنتاج وتخزين وتفريغ عائمة للنفط (FPSO)، وهي سفينة تعالج النفط وتخزنه، في حقل كاستيون في البحر المتوسط قبالة إسبانيا. ثم ظهرت أنواع جديدة من الهياكل: منصة ترول A القائمة على الجاذبية في النرويج عام 1996، والبرج المرن بترونيوس في خليج المكسيك عام 2000، ومنصات السبار بدءًا بنبتون، أول سبار للإنتاج. وفي عام 2007 عملت إندبندنس هب، وهي منصة شبه غاطسة، في مياه عمقها 2,438 م."
   ],
   [
    "Today production reaches very deep water. Perdido in the Gulf of Mexico, built in 2011, floats in about 2,438 m of water. An FPSO at Walker Ridge 249 started production in early 2012 in about 2,600 m. Over 270 oil FPSOs are now deployed worldwide, and the Big Foot tension-leg platform followed in 2018. Meanwhile older basins are ageing: UK North Sea output peaked in 1999 and had halved by 2010. The direction is two-sided: floating plants for new deep fields, and life extension or retirement for older fixed platforms.",
    "اليوم يصل الإنتاج إلى مياه عميقة جدًا. فمنصة بيرديدو في خليج المكسيك، التي بُنيت عام 2011، تطفو في مياه عمقها نحو 2,438 م. وبدأت سفينة إنتاج عائمة في موقع ووكر ريدج 249 الإنتاج في أوائل عام 2012 في مياه عمقها نحو 2,600 م. ويعمل الآن أكثر من 270 سفينة FPSO للنفط حول العالم، وتبعتها منصة الأرجل المشدودة بيغ فوت عام 2018. وفي الوقت نفسه تشيخ الأحواض الأقدم: فقد بلغ إنتاج الجزء البريطاني من بحر الشمال ذروته عام 1999 وانخفض إلى النصف بحلول عام 2010. والاتجاه ذو وجهين: معامل عائمة للحقول العميقة الجديدة، وإطالة عمر المنصات الثابتة القديمة أو إيقافها."
   ]
  ],
  "ex": [
   "Fixed platforms from the 1970s onward form a large installed base that needs Ex lighting, junction boxes and glands replaced during life extension, while new FPSOs and floating plants bring full new scopes, from control stations and distribution boards to long runs of GRP cable tray.",
   "تشكّل المنصات الثابتة منذ سبعينيات القرن العشرين قاعدة مركّبة كبيرة تحتاج إلى استبدال الإنارة وصناديق التوصيل وجلَب الكابلات المقاومة للانفجار خلال إطالة عمرها، بينما تجلب سفن FPSO والمعامل العائمة الجديدة نطاقات جديدة كاملة، من محطات التحكم ولوحات التوزيع إلى مسارات طويلة من حوامل الكابلات من مادة GRP."
  ],
  "src": [],
  "srcText": "Sources: Oil platform (https://en.wikipedia.org/wiki/Oil_platform); Offshore drilling (https://en.wikipedia.org/wiki/Offshore_drilling); Floating production storage and offloading (https://en.wikipedia.org/wiki/Floating_production_storage_and_offloading); North Sea oil (https://en.wikipedia.org/wiki/North_Sea_oil); Oil production plant (https://en.wikipedia.org/wiki/Oil_production_plant)"
 },
 {
  "id": "oq-hist",
  "track": "og",
  "t": [
   "Where offshore living quarters platforms are found, and how they evolved",
   "أين توجد منصات السكن البحرية، وكيف تطورت"
  ],
  "lead": [
   "Living quarters platforms sit beside offshore production complexes, and two North Sea disasters, in 1980 and 1988, pushed the industry to move people away from the process and give them a protected refuge.",
   "تقع منصات السكن بجوار مجمعات الإنتاج البحرية، وقد دفعت كارثتان في بحر الشمال، عامي 1980 و1988، الصناعة إلى إبعاد الأفراد عن مناطق المعالجة وتوفير ملجأ محمي لهم."
  ],
  "p": [
   [
    "Where found: Living quarters platforms are found next to large offshore production complexes, for example in the North Sea, where platforms such as Viking BA serve this role. A permanent one is joined by a bridge to the production and wellhead platforms. It gives workers a home and a safe refuge away from the drilling and hydrocarbon plant. They are marked with letters such as A, LQ, Q or UQ. Only low-hazard equipment is placed on them. For short construction or maintenance work, a floating hotel called a flotel may be used instead.",
    "أين توجد: توجد منصات السكن بجوار مجمعات الإنتاج البحرية الكبيرة، كما في بحر الشمال حيث تؤدي منصات مثل فايكنغ BA هذا الدور. وترتبط المنصة الدائمة بجسر بمنصات الإنتاج ورؤوس الآبار، وتوفر للعاملين مسكنًا وملجأً آمنًا بعيدًا عن معدات الحفر والمعالجة الهيدروكربونية. وتُرمَز بحروف مثل A أو LQ أو Q أو UQ. ولا تُوضع عليها إلا معدات منخفضة الخطورة. وللأعمال القصيرة مثل الإنشاء أو الصيانة، قد يُستخدم بدلًا منها فندق عائم يُسمى «فلوتيل»."
   ],
   [
    "In the early North Sea years, people could live on the same structure as the process, or on converted drilling rigs. Piper Alpha, about 120 miles northeast of Aberdeen, began production in December 1976. Its living quarters sat above the main process modules. Later, when gas production was added, a gas compression module ended up next to the control room. The semi-submersible Alexander L. Kielland, delivered in July 1976, was used as a flotel. It housed workers for the Edda platform in the Ekofisk field.",
    "في السنوات الأولى لبحر الشمال كان الأفراد قد يعيشون على الهيكل نفسه الذي توجد عليه المعالجة، أو على منصات حفر محوّلة. فقد بدأت منصة بايبر ألفا، الواقعة على بعد نحو 120 ميلًا شمال شرق أبردين، الإنتاج في ديسمبر 1976، وكانت أماكن السكن فيها فوق وحدات المعالجة الرئيسية. ولاحقًا، عند إضافة إنتاج الغاز، صارت وحدة ضغط الغاز بجوار غرفة التحكم. أما المنصة شبه الغاطسة ألكسندر إل. كيلاند، التي سُلّمت في يوليو 1976، فاستُخدمت فندقًا عائمًا يؤوي العاملين في منصة إيدا في حقل إيكوفيسك."
   ],
   [
    "Two disasters changed design. On 27 March 1980 the Kielland capsized after a fatigue crack in one brace; 123 of the 212 people aboard died. Rules on command and lifeboat release hooks followed. On 6 to 7 July 1988 Piper Alpha exploded and burned; 167 people died and 61 survived. About 80 men sheltered in the accommodation block, which collapsed into the sea. The Cullen report of November 1990 made 106 recommendations, including a temporary refuge that survives fire and explosion and keeps smoke and gas out. Safety case rules came in 1992, and the disaster sped up the move to separate accommodation platforms.",
    "غيّرت كارثتان التصميم. ففي 27 مارس 1980 انقلبت منصة كيلاند بعد شرخ كلال في إحدى دعاماتها، ومات 123 من أصل 212 شخصًا كانوا على متنها، وتبعت ذلك قواعد بشأن سلسلة القيادة وخطافات تحرير قوارب النجاة. وفي 6 و7 يوليو 1988 انفجرت منصة بايبر ألفا واحترقت، فمات 167 شخصًا ونجا 61. واحتمى نحو 80 رجلًا في مبنى السكن الذي انهار في البحر. وقدّم تقرير كولن الصادر في نوفمبر 1990 مئة وست توصيات، منها ملجأ مؤقت يصمد أمام الحريق والانفجار ويمنع دخول الدخان والغاز. وصدرت قواعد «حالة السلامة» عام 1992، وسرّعت الكارثة التحول إلى منصات سكن منفصلة."
   ],
   [
    "Today a separate living quarters platform is a small town of its own. It has cabins, ideally with no more than two people each, a galley, mess, sick bay, recreation rooms and often a control room. It also carries emergency power, firewater pumps, ventilation with gas detection, a helideck and lifeboats. By late 1993 every platform and rig in British waters needed a safety case. The direction is toward fewer people offshore: small unmanned platforms carry only an emergency shelter, while flotels serve short work campaigns.",
    "اليوم أصبحت منصة السكن المنفصلة بلدة صغيرة قائمة بذاتها. ففيها غرف نوم، يُفضَّل ألا يزيد عدد ساكني كل منها على شخصين، ومطبخ وقاعة طعام وعيادة وغرف ترفيه، وغالبًا غرفة تحكم. كما تضم مصدر طاقة للطوارئ ومضخات مياه إطفاء وتهوية مع كشف الغاز ومهبطًا للطائرات المروحية وقوارب نجاة. وبحلول أواخر عام 1993 صار كل منصة ووحدة حفر في المياه البريطانية بحاجة إلى «حالة سلامة». والاتجاه نحو عدد أقل من الأفراد في البحر: فالمنصات الصغيرة غير المأهولة لا تحمل إلا ملجأ طوارئ، بينما تخدم الفنادق العائمة حملات العمل القصيرة."
   ]
  ],
  "ex": [
   "Living quarters are mainly safe areas, but their emergency systems, gas detection, HVAC intakes and the bridge links to the process side sit in or near hazardous zones, so older platforms need Ex upgrades after safety reviews, and every new or refurbished quarters platform brings scope for Ex lighting, junction boxes, glands and GRP cable tray.",
   "أماكن السكن مناطق آمنة في الغالب، لكن أنظمة الطوارئ فيها وكشف الغاز ومداخل التهوية والتكييف والجسور الموصلة إلى جهة المعالجة تقع داخل المناطق الخطرة أو قربها، لذا تحتاج المنصات القديمة إلى ترقيات Ex بعد مراجعات السلامة، وتجلب كل منصة سكن جديدة أو مجددة نطاق عمل للإنارة وصناديق التوصيل وجلَب الكابلات المقاومة للانفجار وحوامل الكابلات من مادة GRP."
  ],
  "src": [],
  "srcText": "Sources: Accommodation platform (https://en.wikipedia.org/wiki/Accommodation_platform); Piper Alpha (https://en.wikipedia.org/wiki/Piper_Alpha); Alexander L. Kielland (platform) (https://en.wikipedia.org/wiki/Alexander_L._Kielland_(platform)); Oil platform (https://en.wikipedia.org/wiki/Oil_platform)"
 },
 {
  "id": "gs-hist",
  "track": "og",
  "t": [
   "Where gas plants are found, and how they evolved",
   "أين توجد محطات معالجة الغاز، وكيف تطورت"
  ],
  "lead": [
   "Gas plants sit between the gas wells and the pipeline, and they grew from simple field treatment into large complexes that handle very sour gas.",
   "تقع محطات معالجة الغاز بين آبار الغاز وخط الأنابيب، وقد تطورت من معالجة ميدانية بسيطة إلى مجمعات ضخمة تعالج غازًا شديد الحموضة."
  ],
  "p": [
   [
    "Where found: Gas plants sit in the midstream, between the wells and the long-distance pipeline. Raw gas first passes separators near the wellhead. The plant then removes acid gases, sulfur, water and mercury, and splits out natural gas liquids. Clean sales gas enters the pipeline to markets, while the liquids go to fractionation units near refineries or chemical plants. Large plants are found where gas is produced: the United States (for example around the Hugoton field in Kansas and Oklahoma), Saudi Arabia's Eastern Province, Abu Dhabi, and Europe, as at Lacq in France and Aderklaa in Austria.",
    "أين توجد: تقع محطات معالجة الغاز في القطاع الأوسط من سلسلة القيمة، بين الآبار وخط الأنابيب الطويل. يمر الغاز الخام أولًا عبر فواصل قرب رأس البئر. ثم تزيل المحطة الغازات الحمضية والكبريت والماء والزئبق، وتفصل سوائل الغاز الطبيعي. يدخل غاز البيع النظيف خط الأنابيب متجهًا إلى الأسواق، بينما تذهب السوائل إلى وحدات التجزئة قرب المصافي أو مصانع البتروكيماويات. وتوجد المحطات الكبيرة حيث يُنتج الغاز: في الولايات المتحدة (مثلًا حول حقل هوغوتون في ولايتي كانساس وأوكلاهوما)، والمنطقة الشرقية في السعودية، وأبوظبي، وأوروبا كما في لاك بفرنسا وأديركلا بالنمسا."
   ],
   [
    "For a long time, gas found with oil was a nuisance. Through the 19th and early 20th centuries it was often vented or burned at the oil field, because nobody could sell it. Gas was used mostly close to where it came out of the ground; the first commercial gas well in the United States was dug at Fredonia, New York, in 1821. Two tools that later became central appeared early. In 1883 Carl Friedrich Claus patented in Britain a way to turn hydrogen sulfide into solid sulfur. Amine solutions have been used to strip carbon dioxide from gas since 1930.",
    "ظل الغاز المصاحب للنفط لفترة طويلة عبئًا مزعجًا. فخلال القرن التاسع عشر وأوائل القرن العشرين كان يُطلق في الهواء أو يُحرق في حقل النفط، لأن أحدًا لم يكن يستطيع بيعه. وكان الغاز يُستخدم غالبًا قرب مكان خروجه من الأرض؛ إذ حُفر أول بئر غاز تجاري في الولايات المتحدة في فريدونيا بولاية نيويورك عام 1821. وظهرت مبكرًا أداتان أصبحتا لاحقًا محوريتين. ففي عام 1883 سجّل كارل فريدريش كلاوس براءة اختراع في بريطانيا لطريقة تحوّل كبريتيد الهيدروجين إلى كبريت صلب. كما تُستخدم محاليل الأمين لنزع ثاني أكسيد الكربون من الغاز منذ عام 1930."
   ],
   [
    "Long-distance pipelines, possible from the 1920s, created real markets for gas. Buyers then set strict limits on heating value, dew point and impurities, so producers had to build full treatment plants. Sour fields pushed scale: France's Lacq field, found in 1950, held gas rich in hydrogen sulfide about 4,000 m down. In the late 1970s Saudi Arabia built its master gas system to collect associated gas instead of flaring it. Over time, cold distillation with turbo-expanders, a machine first designed in the mid-1930s, became the usual way to recover gas liquids, in a train of up to five columns.",
    "أتاحت خطوط الأنابيب الطويلة، الممكنة منذ عشرينيات القرن العشرين، أسواقًا حقيقية للغاز. فوضع المشترون حدودًا صارمة للقيمة الحرارية ونقطة الندى والشوائب، فاضطر المنتجون إلى بناء محطات معالجة متكاملة. ودفعت الحقول الحمضية نحو التوسع في الحجم: فحقل لاك الفرنسي، المكتشف عام 1950، احتوى على غاز غني بكبريتيد الهيدروجين على عمق نحو 4,000 متر. وفي أواخر السبعينيات بنت السعودية «نظام الغاز الرئيسي» لتجميع الغاز المصاحب بدلًا من حرقه. ومع الوقت أصبح التقطير البارد باستخدام الموسّعات التوربينية، وهي آلة صُممت أول مرة في منتصف الثلاثينيات، الطريقة المعتادة لاستخلاص سوائل الغاز، عبر سلسلة تضم حتى خمسة أعمدة."
   ],
   [
    "Today plants are larger and treat harder gas. Abu Dhabi's Shah field, discovered in 1967, only began producing in 2014; its gas holds about 23% hydrogen sulfide, among the most sour in operation. Near Ras Tanura, the Ju'aymah plant is described as the world's largest gas-liquids fractionation plant. Shale gas made the United States the top gas producer in 2014. Sulfur recovered at refineries and gas plants supplied most of the world's 64 million tonnes in 2005. Looking ahead, membranes are gaining ground beside amine units, and amine chemistry is being applied to capture carbon dioxide, as tested at Canada's Boundary Dam plant.",
    "اليوم أصبحت المحطات أكبر وتعالج غازًا أصعب. فحقل شاه في أبوظبي، المكتشف عام 1967، لم يبدأ الإنتاج إلا في عام 2014؛ إذ يحتوي غازه على نحو 23% من كبريتيد الهيدروجين، وهو من أشد الحقول العاملة حموضة. وقرب رأس تنورة تُوصف محطة الجعيمة بأنها أكبر محطة لتجزئة سوائل الغاز في العالم. وجعل الغاز الصخري الولايات المتحدة أكبر منتج للغاز في عام 2014. وقد شكّل الكبريت المستخلص في المصافي ومحطات الغاز معظم إنتاج العالم البالغ 64 مليون طن في عام 2005. وفي المستقبل تكتسب الأغشية مكانة إلى جانب وحدات الأمين، وتُطبَّق كيمياء الأمين لالتقاط ثاني أكسيد الكربون، كما جُرّب في محطة باوندري دام بكندا."
   ]
  ],
  "ex": [
   "For an Ex supplier this means a large, ageing installed base around amine, sulfur and gas-liquids units that needs retrofit lighting, junction boxes and control stations, while new very sour projects call for corrosion-resistant enclosures and carbon capture units add fresh hazardous-area scope.",
   "بالنسبة لمورّد معدات Ex يعني ذلك قاعدة مركّبة كبيرة ومتقادمة حول وحدات الأمين والكبريت وسوائل الغاز تحتاج إلى تحديث الإنارة وصناديق التوصيل ومحطات التحكم، بينما تتطلب المشاريع الجديدة شديدة الحموضة حاويات مقاومة للتآكل، وتضيف وحدات التقاط الكربون نطاقًا جديدًا في المناطق الخطرة."
  ],
  "src": [],
  "srcText": "Sources: Natural-gas processing (https://en.wikipedia.org/wiki/Natural-gas_processing); Claus process (https://en.wikipedia.org/wiki/Claus_process); Amine gas treating (https://en.wikipedia.org/wiki/Amine_gas_treating); Natural gas (https://en.wikipedia.org/wiki/Natural_gas); Turboexpander (https://en.wikipedia.org/wiki/Turboexpander); Lacq gas field (https://en.wikipedia.org/wiki/Lacq_gas_field); Shah gas field (https://en.wikipedia.org/wiki/Shah_gas_field); Ras Tanura (https://en.wikipedia.org/wiki/Ras_Tanura)"
 },
 {
  "id": "pl-hist",
  "track": "og",
  "t": [
   "Where pipelines are found, and how they evolved",
   "أين توجد خطوط الأنابيب، وكيف تطورت"
  ],
  "lead": [
   "Pipelines link every step of the oil and gas chain, and they grew from a six-mile iron pipe in Pennsylvania into a global network of about 2.19 million km.",
   "تربط خطوط الأنابيب كل مراحل سلسلة النفط والغاز، وقد تطورت من أنبوب حديدي بطول ستة أميال في بنسلفانيا إلى شبكة عالمية يبلغ طولها نحو 2.19 مليون كيلومتر."
  ],
  "p": [
   [
    "Where found: Pipelines are the links of the value chain. Small gathering lines bring oil or gas from wells to treatment or processing plants. Large transmission lines move oil, gas and refined products between cities, countries and continents. Distribution networks then deliver to final users and terminal tanks. Oil lines need pump stations along the route, and gas lines need compressor stations, usually every 40 to 100 miles. The world's trunk network is roughly 2.19 million km by 2025, and North America holds about 44% of it. Major lines also cross Russia, Europe and the Middle East.",
    "أين توجد: خطوط الأنابيب هي حلقات الوصل في سلسلة القيمة. فخطوط التجميع الصغيرة تنقل النفط أو الغاز من الآبار إلى محطات المعالجة. وتنقل خطوط النقل الكبيرة النفط والغاز والمنتجات المكررة بين المدن والدول والقارات. ثم توصل شبكات التوزيع المنتج إلى المستخدمين النهائيين وخزانات المحطات. وتحتاج خطوط النفط إلى محطات ضخ على طول المسار، وتحتاج خطوط الغاز إلى محطات ضغط، عادةً كل 40 إلى 100 ميل. ويبلغ طول الشبكة الرئيسية في العالم نحو 2.19 مليون كيلومتر بحلول عام 2025، تستحوذ أمريكا الشمالية على نحو 44% منها. كما تعبر خطوط كبرى روسيا وأوروبا والشرق الأوسط."
   ],
   [
    "The first crude oil pipeline was built in Pennsylvania in the 1860s. It was a 2-inch wrought-iron pipe, about 6 miles long, carrying oil from a field to a railway station at Oil Creek. Before the early 20th century, natural gas was rarely used far from its source. From the 1920s, better technology made long-distance pipelines possible. The big jump came in the Second World War. The Big Inch, 24 inches wide and 1,254 miles long, began carrying crude from East Texas toward the US East Coast at the end of 1942, driven by 28 pump stations about 50 miles apart.",
    "بُني أول خط أنابيب للنفط الخام في بنسلفانيا في ستينيات القرن التاسع عشر. كان أنبوبًا من الحديد المطاوع بقطر بوصتين وطول نحو 6 أميال، ينقل النفط من حقل إلى محطة سكة حديد في أويل كريك. وقبل أوائل القرن العشرين نادرًا ما كان الغاز الطبيعي يُستخدم بعيدًا عن مصدره. ومنذ عشرينيات القرن العشرين جعلت التقنية الأفضل خطوط الأنابيب الطويلة ممكنة. وجاءت القفزة الكبرى في الحرب العالمية الثانية. فقد بدأ خط «بيغ إنش»، بقطر 24 بوصة وطول 1,254 ميلًا، نقل النفط الخام من شرق تكساس نحو الساحل الشرقي الأمريكي في نهاية عام 1942، مدفوعًا بـ28 محطة ضخ تفصل بينها نحو 50 ميلًا."
   ],
   [
    "After the war, the Big Inch and Little Big Inch were converted to natural gas between 1947 and 1949, and 24 compressor stations were added. This showed that gas could reach distant markets by pipe. In Europe, building of the Druzhba oil pipeline began in 1960. It was fully running by October 1964, is about 4,000 km long, uses 20 pump stations and ranks among the longest oil pipelines in the world. In Alaska, the 48-inch, 1,288 km Trans-Alaska Pipeline delivered its first oil to Valdez in 1977, with 11 pump stations in service by 1980.",
    "بعد الحرب حُوّل خطا «بيغ إنش» و«ليتل بيغ إنش» إلى نقل الغاز الطبيعي بين عامي 1947 و1949، وأُضيفت 24 محطة ضغط. وأثبت ذلك أن الغاز يمكن أن يصل إلى أسواق بعيدة عبر الأنابيب. وفي أوروبا بدأ بناء خط أنابيب النفط «دروجبا» عام 1960، ودخل الخدمة بالكامل في أكتوبر 1964، ويبلغ طوله نحو 4,000 كيلومتر، ويستخدم 20 محطة ضخ، ويُعد من أطول خطوط النفط في العالم. وفي ألاسكا أوصل خط أنابيب عبر ألاسكا، بقطر 48 بوصة وطول 1,288 كيلومترًا، أول نفط إلى فالديز عام 1977، وكانت 11 محطة ضخ في الخدمة بحلول عام 1980."
   ],
   [
    "Today, stations are fewer and smarter. By December 2024 only four Trans-Alaska pump stations were still moving oil. Compressors are driven by gas turbines, high-voltage electric motors or reciprocating engines; electric drives need a reliable power supply nearby. Smart pigs with magnetic or ultrasonic sensors travel inside lines to find corrosion. New routes also serve strategy: since 2012 the Habshan–Fujairah line lets the UAE export oil without passing the Strait of Hormuz. Accidents such as the 2010 San Bruno gas rupture in California keep safety in focus. Looking ahead, engineers are studying hydrogen blending, and hydrogen pipelines have their own standard, ASME B31.12.",
    "اليوم أصبحت المحطات أقل عددًا وأكثر ذكاءً. فبحلول ديسمبر 2024 لم تعد سوى أربع محطات ضخ في خط عبر ألاسكا تنقل النفط. وتُدار الضواغط بالتوربينات الغازية أو المحركات الكهربائية عالية الجهد أو المحركات الترددية؛ وتحتاج المحركات الكهربائية إلى مصدر طاقة موثوق قريب. وتسير كاشطات ذكية مزودة بحساسات مغناطيسية أو فوق صوتية داخل الخطوط لكشف التآكل. كما تخدم المسارات الجديدة أهدافًا استراتيجية: فمنذ عام 2012 يتيح خط حبشان–الفجيرة للإمارات تصدير النفط دون المرور بمضيق هرمز. وتُبقي حوادث مثل تمزق خط الغاز في سان برونو بكاليفورنيا عام 2010 السلامة في دائرة الاهتمام. ومستقبلًا يدرس المهندسون مزج الهيدروجين، ولخطوط الهيدروجين معيارها الخاص ASME B31.12."
   ]
  ],
  "ex": [
   "Each pump or compressor station is a compact hazardous-area plant, so ageing stations from the post-war to 1970s build-outs offer retrofit work for lighting, junction boxes, glands and control stations, while electric compressor drives, unmanned remote operation and hydrogen-ready lines call for reliable, low-maintenance Ex equipment and distribution boards.",
   "كل محطة ضخ أو ضغط هي منشأة مدمجة تقع في منطقة خطرة، لذا توفر المحطات المتقادمة المبنية بين ما بعد الحرب والسبعينيات فرص تحديث للإنارة وصناديق التوصيل وجلب الكابلات ومحطات التحكم، بينما تتطلب محركات الضواغط الكهربائية والتشغيل عن بُعد دون طاقم والخطوط المهيأة للهيدروجين معدات Ex ولوحات توزيع موثوقة وقليلة الصيانة."
  ],
  "src": [],
  "srcText": "Sources: Pipeline transport (https://en.wikipedia.org/wiki/Pipeline_transport); Compressor station (https://en.wikipedia.org/wiki/Compressor_station); Big Inch (https://en.wikipedia.org/wiki/Big_Inch); Druzhba pipeline (https://en.wikipedia.org/wiki/Druzhba_pipeline); Trans-Alaska Pipeline System (https://en.wikipedia.org/wiki/Trans-Alaska_Pipeline_System); Natural gas (https://en.wikipedia.org/wiki/Natural_gas); Port of Fujairah (https://en.wikipedia.org/wiki/Port_of_Fujairah)"
 },
 {
  "id": "tf-hist",
  "track": "og",
  "t": [
   "Where tank farms are found, and how they evolved",
   "أين توجد مزارع الخزانات، وكيف تطورت"
  ],
  "lead": [
   "Tank farms buffer oil between production, refining and use, and they grew from open pits into large, regulated terminals with fixed and floating roof tanks.",
   "تعمل مزارع الخزانات كمخزن وسيط للنفط بين الإنتاج والتكرير والاستخدام، وقد تطورت من حفر مكشوفة إلى محطات كبيرة منظمة بخزانات ذات أسقف ثابتة وعائمة."
  ],
  "p": [
   [
    "Where found: Tank farms, also called oil terminals or depots, store crude oil and products between production, refining and use. They are found next to or inside refineries, on coasts where tankers load and unload, along pipelines, at rail and road loading points, and near cities to supply petrol stations. Some places became hubs. Cushing, Oklahoma, known as the \"Pipeline Crossroads of the World\", has over 90 million barrels of tank capacity around it. Fujairah in the UAE is a major storage and bunkering port, and the Dutch firm Vopak runs about 80 terminals in 30 countries.",
    "أين توجد: تخزّن مزارع الخزانات، وتسمى أيضًا محطات النفط أو المستودعات، النفط الخام والمنتجات بين الإنتاج والتكرير والاستخدام. وتوجد بجوار المصافي أو داخلها، وعلى السواحل حيث تُحمَّل الناقلات وتُفرَّغ، وعلى امتداد خطوط الأنابيب، وعند نقاط التحميل بالسكك الحديدية والشاحنات، وقرب المدن لتزويد محطات الوقود. وقد تحولت بعض الأماكن إلى مراكز رئيسية. فمدينة كوشينغ في أوكلاهوما، المعروفة بـ«ملتقى خطوط الأنابيب في العالم»، تحيط بها سعة تخزين تتجاوز 90 مليون برميل. والفجيرة في الإمارات ميناء رئيسي للتخزين وتزويد السفن بالوقود، وتدير شركة فوباك الهولندية نحو 80 محطة في 30 دولة."
   ],
   [
    "The first industrial oil was kept in open pits and box-shaped reservoirs. The modern shape came from Russia. Engineer Vladimir Shukhov, working for the oil company Branobel, developed the vertical cylindrical steel tank and published on it in 1883. By 1890 Russia had 130 tanks built to his design. In the United States, Cushing's story began in 1912, when Thomas Slick struck oil east of the town. The area later grew a dense web of pipelines and tanks, which outlived the local refineries and kept the town important for oil storage and transfer.",
    "كان النفط الصناعي في البداية يُحفظ في حفر مكشوفة وخزانات على شكل صناديق. وجاء الشكل الحديث من روسيا. فقد طوّر المهندس فلاديمير شوخوف، أثناء عمله لدى شركة النفط «برانوبل»، الخزان الفولاذي الأسطواني الرأسي ونشر عنه عام 1883. وبحلول عام 1890 كان في روسيا 130 خزانًا مبنيًا وفق تصميمه. وفي الولايات المتحدة بدأت قصة كوشينغ عام 1912 حين عثر توماس سليك على النفط شرق البلدة. ثم نشأت في المنطقة شبكة كثيفة من خطوط الأنابيب والخزانات، بقيت بعد إغلاق المصافي المحلية وحافظت على أهمية البلدة في تخزين النفط ونقله."
   ],
   [
    "Tank types then split by the liquid stored. Fixed cone or dome roofs suit liquids with a high flash point, such as fuel oil and bitumen. Floating roofs rise and fall with the liquid and shrink the vapour space, so they serve both safety and pollution control. Open-top external floating roofs hold crude, diesel and kerosene; internal floating roofs under a fixed roof hold petrol, jet fuel and ethanol. Codes such as API 650 and API 620 govern welded tanks. After the 1973–74 oil embargo, the US began its Strategic Petroleum Reserve in 1975, and in 1983 Cushing became the delivery point for NYMEX crude futures.",
    "بعد ذلك تنوعت أنواع الخزانات حسب السائل المخزَّن. فالأسقف الثابتة المخروطية أو القبابية تناسب السوائل ذات نقطة الوميض العالية مثل زيت الوقود والبيتومين. أما الأسقف العائمة فترتفع وتنخفض مع السائل وتقلّص فراغ الأبخرة، فتخدم السلامة ومكافحة التلوث معًا. وتحفظ الخزانات ذات السقف العائم الخارجي المفتوحة من الأعلى النفط الخام والديزل والكيروسين، بينما تحفظ الخزانات ذات السقف العائم الداخلي تحت سقف ثابت البنزين ووقود الطائرات والإيثانول. وتحكم معايير مثل API 650 وAPI 620 الخزانات الملحومة. وبعد الحظر النفطي في 1973–1974 بدأت الولايات المتحدة احتياطيها النفطي الاستراتيجي عام 1975، وفي عام 1983 أصبحت كوشينغ نقطة التسليم لعقود النفط الآجلة في بورصة نايمكس."
   ],
   [
    "Safety has reshaped terminals. On 11 December 2005, at Buncefield near Hemel Hempstead in England, a petrol tank overfilled because its level gauge stuck and its independent high-level switch failed. The vapour cloud exploded, injured 43 people and destroyed much of the site. Investigators then recommended stronger measures to stop fuel escaping from tanks. Terminals also keep growing and diversifying: Fujairah opened its first oil terminal in 2006 and a second in 2010, and sites such as Evos Amsterdam Oost now blend biofuels as well as petrol and oil. Drone strikes on tank farms in Russia in 2024 and Fujairah in 2026 added security concerns.",
    "أعادت السلامة تشكيل المحطات. ففي 11 ديسمبر 2005، في بانسفيلد قرب هيمل هيمبستيد بإنجلترا، فاض خزان بنزين لأن مقياس مستواه علق وفشل مفتاح المستوى العالي المستقل. فانفجرت سحابة الأبخرة وأصابت 43 شخصًا ودمرت جزءًا كبيرًا من الموقع. وأوصى المحققون بعدها بإجراءات أقوى لمنع تسرب الوقود من الخزانات. كما تواصل المحطات النمو والتنوع: فقد افتتحت الفجيرة أول محطة نفطية عام 2006 وثانية عام 2010، وتمزج مواقع مثل «إيفوس أمستردام أوست» الوقود الحيوي إلى جانب البنزين والنفط. وأضافت الهجمات بالطائرات المسيّرة على مزارع خزانات في روسيا عام 2024 والفجيرة عام 2026 مخاوف أمنية."
   ]
  ],
  "ex": [
   "Every tank farm has hazardous areas around tank roofs, pumps, manifolds and loading gantries, so the old installed base invites lighting and junction-box retrofits, Buncefield's lessons put weight on reliable instrument wiring, alarms and control stations, and new biofuel and blending services bring products whose gas group and temperature class must be checked.",
   "لكل مزرعة خزانات مناطق خطرة حول أسقف الخزانات والمضخات ومشعبات الأنابيب ورافعات التحميل، لذا تفتح القاعدة المركّبة القديمة فرصًا لتحديث الإنارة وصناديق التوصيل، وتعطي دروس بانسفيلد أهمية لموثوقية أسلاك الأجهزة والإنذارات ومحطات التحكم، بينما تجلب خدمات الوقود الحيوي والمزج منتجات يجب التحقق من مجموعة الغاز وفئة الحرارة الخاصة بها."
  ],
  "src": [],
  "srcText": "Sources: Oil terminal (https://en.wikipedia.org/wiki/Oil_terminal); Storage tank (https://en.wikipedia.org/wiki/Storage_tank); Cushing, Oklahoma (https://en.wikipedia.org/wiki/Cushing,_Oklahoma); Strategic Petroleum Reserve (United States) (https://en.wikipedia.org/wiki/Strategic_Petroleum_Reserve_(United_States)); Buncefield fire (https://en.wikipedia.org/wiki/Buncefield_fire); Port of Fujairah (https://en.wikipedia.org/wiki/Port_of_Fujairah)"
 },
 {
  "id": "jt-hist",
  "track": "og",
  "t": [
   "Where marine oil terminals are found, and how they evolved",
   "أين توجد المحطات البحرية للنفط، وكيف تطورت"
  ],
  "lead": [
   "Marine terminals join tankers to the land, and they grew from simple piers and pipes into deep-water jetties, offshore buoys and steel loading arms sized for supertankers.",
   "تربط المحطات البحرية الناقلات باليابسة، وقد تطورت من أرصفة وأنابيب بسيطة إلى أرصفة في المياه العميقة وعوامات بحرية وأذرع تحميل فولاذية مصممة للناقلات العملاقة."
  ],
  "p": [
   [
    "Where found: Marine terminals sit where land meets sea in the oil chain. They load crude and products at export ports near producing fields, and receive them at import ports near refineries and tank farms. A terminal may use a fixed jetty or pier, an artificial island, or a single point mooring buoy offshore. Saudi Arabia's Ras Tanura is described as the world's largest crude export terminal, handling over 2,000 tankers a year. Other examples include the Louisiana Offshore Oil Port, about 29 km out in the Gulf of Mexico, and moorings at Whiddy Island in Ireland and off Kochi in India.",
    "أين توجد: تقع المحطات البحرية عند التقاء اليابسة بالبحر في سلسلة النفط. فهي تحمّل النفط الخام والمنتجات في موانئ التصدير القريبة من حقول الإنتاج، وتستقبلها في موانئ الاستيراد القريبة من المصافي ومزارع الخزانات. وقد تستخدم المحطة رصيفًا ثابتًا أو جزيرة اصطناعية أو عوامة إرساء أحادية النقطة في البحر. وتُوصف رأس تنورة في السعودية بأنها أكبر محطة لتصدير النفط الخام في العالم، إذ تستقبل أكثر من 2,000 ناقلة سنويًا. ومن الأمثلة الأخرى ميناء لويزيانا البحري للنفط، على بُعد نحو 29 كيلومترًا في خليج المكسيك، ونقاط الإرساء في جزيرة ويدي بأيرلندا وقبالة كوتشي في الهند."
   ],
   [
    "Early tankers were small and berthed at ordinary piers. The Zoroaster, seen as the first successful oil tanker, carried just 246 tonnes of kerosene, and the Glückauf of 1886 became the model for later tankers. Connections between ship and shore were basic. In 1881 the Branobel tanker Nordenskjöld was loading kerosene at Baku through a simple pipe when a gust of wind tore it loose. The spilled kerosene caught fire, the ship exploded and half the crew died. Ludvig Nobel then designed a flexible, leak-proof loading pipe, an early ancestor of today's loading arm.",
    "كانت الناقلات الأولى صغيرة وترسو عند أرصفة عادية. فالناقلة «زرادشت»، التي تُعد أول ناقلة نفط ناجحة، حملت 246 طنًا فقط من الكيروسين، وأصبحت «غلوكآوف» عام 1886 نموذجًا للناقلات اللاحقة. وكانت الوصلات بين السفينة والشاطئ بدائية. ففي عام 1881 كانت ناقلة «نوردنشولد» التابعة لشركة برانوبل تحمّل الكيروسين في باكو عبر أنبوب بسيط عندما اقتلعته هبّة ريح. فاشتعل الكيروسين المنسكب وانفجرت السفينة ومات نصف طاقمها. فصمّم لودفيغ نوبل بعدها أنبوب تحميل مرنًا ومحكمًا ضد التسرب، وهو سلف مبكر لذراع التحميل الحالية."
   ],
   [
    "Ship size then drove terminal design. The Suez Crisis of 1956 closed the canal, so owners sent oil around Africa and found that bigger ships were more efficient. The largest tanker was 47,500 tons deadweight in 1955; by the 1970s some ships exceeded 500,000 tons, and Seawise Giant of 1979 reached 564,763 tons. Such giants often could not enter ports fully loaded, so offshore single point moorings, platforms and ship-to-ship lightering spread. At the berth, the first all-steel marine loading arm is claimed for 1956, letting larger ships load faster and at higher pressure than with hoses.",
    "بعد ذلك أصبح حجم السفن هو ما يحدد تصميم المحطات. فقد أغلقت أزمة السويس عام 1956 القناة، فأرسل الملاك النفط حول أفريقيا ووجدوا أن السفن الأكبر أكثر كفاءة. وكانت أكبر ناقلة عام 1955 بحمولة ساكنة 47,500 طن؛ وبحلول السبعينيات تجاوزت بعض السفن 500,000 طن، وبلغت «سيوايز جاينت» عام 1979 حمولة 564,763 طنًا. وكثيرًا ما عجزت هذه العمالقة عن دخول الموانئ بحمولة كاملة، فانتشرت عوامات الإرساء أحادية النقطة والمنصات البحرية والنقل من سفينة إلى سفينة. وعند الرصيف يُنسب أول ذراع تحميل بحري فولاذي بالكامل إلى عام 1956، مما سمح للسفن الأكبر بالتحميل بسرعة أعلى وضغط أكبر مقارنة بالخراطيم."
   ],
   [
    "Spill rules tightened after the Exxon Valdez spill of March 1989. The US Oil Pollution Act of 1990 barred large single-hull tankers from US waters from 2010, and the EU and MARPOL moved the same way. Modern terminals choose among several mooring types: CALM buoys with six or eight anchor chains can hold very large crude carriers, while exposed sites use special buoys or articulated loading platforms. Loading arms now add emergency release systems, vapour return lines and position monitoring, and handle cargoes from liquid sulphur to LNG. The Louisiana port pairs three buoys with 50 million barrels of salt-cavern storage.",
    "تشددت قواعد منع التسرب بعد حادثة تسرب «إكسون فالديز» في مارس 1989. فقد منع قانون التلوث النفطي الأمريكي لعام 1990 الناقلات الكبيرة ذات الهيكل المفرد من المياه الأمريكية اعتبارًا من عام 2010، وسار الاتحاد الأوروبي واتفاقية ماربول في الاتجاه نفسه. وتختار المحطات الحديثة بين عدة أنواع من الإرساء: فعوامات CALM ذات السلاسل الست أو الثماني تستطيع تثبيت ناقلات النفط الخام الكبيرة جدًا، بينما تستخدم المواقع المكشوفة عوامات خاصة أو منصات تحميل مفصلية. وتضيف أذرع التحميل اليوم أنظمة فصل طارئ وخطوط إعادة الأبخرة ومراقبة الموضع، وتتعامل مع شحنات تتراوح من الكبريت السائل إلى الغاز الطبيعي المسال. ويجمع ميناء لويزيانا بين ثلاث عوامات وسعة تخزين 50 مليون برميل في كهوف ملحية."
   ]
  ],
  "ex": [
   "Jetties combine hazardous areas from cargo vapour with salt spray and wind, so the installed base of lighting, junction boxes, glands and control stations on older piers needs corrosion-resistant retrofits in GRP or stainless steel, while vapour return systems, new loading arms and berths for new cargoes such as LNG create fresh Ex scope.",
   "تجمع الأرصفة البحرية بين المناطق الخطرة الناتجة عن أبخرة الشحنات ورذاذ الملح والرياح، لذا تحتاج القاعدة المركّبة من الإنارة وصناديق التوصيل وجلب الكابلات ومحطات التحكم على الأرصفة القديمة إلى تحديثات مقاومة للتآكل من GRP أو الفولاذ المقاوم للصدأ، بينما توفر أنظمة إعادة الأبخرة وأذرع التحميل الجديدة والأرصفة المخصصة لشحنات جديدة مثل الغاز الطبيعي المسال نطاقًا جديدًا لمعدات Ex."
  ],
  "src": [],
  "srcText": "Sources: Single buoy mooring (https://en.wikipedia.org/wiki/Single_buoy_mooring); Marine loading arm (https://en.wikipedia.org/wiki/Marine_loading_arm); Oil tanker (https://en.wikipedia.org/wiki/Oil_tanker); Ras Tanura (https://en.wikipedia.org/wiki/Ras_Tanura); Louisiana Offshore Oil Port (https://en.wikipedia.org/wiki/Louisiana_Offshore_Oil_Port)"
 },
 {
  "id": "ln-hist",
  "track": "og",
  "t": [
   "Where LNG liquefaction plants are found, and how they evolved",
   "أين توجد محطات تسييل الغاز الطبيعي، وكيف تطورت"
  ],
  "lead": [
   "LNG plants sit on the coast between the gas field and the ship, and they grew from one small city plant in 1940 to giant export trains in Qatar, Australia and the US.",
   "تقع محطات الغاز الطبيعي المسال على الساحل بين حقل الغاز والسفينة، وقد نمت من محطة مدينة صغيرة واحدة عام 1940 إلى خطوط تصدير عملاقة في قطر وأستراليا والولايات المتحدة."
  ],
  "p": [
   [
    "Where found: An LNG plant sits on the coast, between the gas field or pipeline and the export jetty. It is the step that turns gas into a liquid so ships can carry it. As of 2023, the United States, Australia and Qatar had the most export capacity, and the US became the biggest exporter that year. Malaysia is another large exporter. In the value chain, the plant is midstream: after the wells and gas treatment, before the ships and the receiving terminals.",
    "أين توجد: تقع محطة الغاز الطبيعي المسال على الساحل، بين حقل الغاز أو خط الأنابيب ورصيف التصدير. وهي المرحلة التي تحوّل الغاز إلى سائل حتى تتمكن السفن من نقله. وحتى عام 2023، كانت الولايات المتحدة وأستراليا وقطر تملك أكبر طاقة تصدير، وأصبحت الولايات المتحدة أكبر مصدّر في ذلك العام. وتُعدّ ماليزيا مصدّراً كبيراً آخر. وفي سلسلة القيمة، تُعدّ المحطة من القطاع الأوسط: بعد الآبار ومعالجة الغاز، وقبل السفن ومحطات الاستقبال."
   ],
   [
    "The early days were small and local. Methane was first liquefied in a laboratory in 1886. In 1940, East Ohio Gas built what is described as the world's first full-scale commercial LNG plant, in Cleveland, USA. Its purpose was storage for the city, not export. In 1944 a tank at this plant ruptured and 130 people died. This accident shaped the strict safety thinking that LNG plants still follow today.",
    "كانت البدايات صغيرة ومحلية. فقد سُيّل الميثان لأول مرة في المختبر عام 1886. وفي عام 1940، بنت شركة إيست أوهايو للغاز ما يوصف بأنه أول محطة تجارية كاملة الحجم للغاز الطبيعي المسال في العالم، في مدينة كليفلاند بالولايات المتحدة. وكان هدفها التخزين للمدينة، لا التصدير. وفي عام 1944 انفجر خزان في هذه المحطة ومات 130 شخصاً. وقد شكّل هذا الحادث التفكير الصارم في السلامة الذي لا تزال محطات الغاز المسال تتبعه حتى اليوم."
   ],
   [
    "Trade by sea changed everything. In 1959 a converted ship, the Methane Pioneer, carried LNG from the US Gulf Coast to Great Britain. In 1964 the Arzew plant in Algeria started up, the first purpose-built LNG carrier entered service, and the UK and France began buying Algerian gas. In 1969 the Kenai plant in Alaska became the first baseload LNG export plant in the US. In Qatar, the first three trains (1996 to 1998) made 3.3 million tonnes per year each.",
    "غيّرت التجارة البحرية كل شيء. ففي عام 1959 نقلت سفينة معدّلة اسمها ميثان بايونير الغاز المسال من ساحل خليج المكسيك الأمريكي إلى بريطانيا. وفي عام 1964 بدأ تشغيل محطة أرزيو في الجزائر، ودخلت أول ناقلة غاز مسال مصممة لهذا الغرض الخدمة، وبدأت بريطانيا وفرنسا شراء الغاز الجزائري. وفي عام 1969 أصبحت محطة كيناي في ألاسكا أول محطة تصدير أساسية للغاز المسال في الولايات المتحدة. وفي قطر، كانت الخطوط الثلاثة الأولى (من 1996 إلى 1998) تنتج 3.3 مليون طن سنوياً لكل خط."
   ],
   [
    "Today the trend is bigger trains and new locations. Qatar's trains 4 to 7 (2009 to 2011) reached 7.8 million tonnes per year each, the largest in operation. Australia added large plants such as Gorgon and Ichthys in 2016. The same year, the Sabine Pass plant started up and the first modern US LNG export was made, and by 2025 the US supplied 110.7 million tonnes. Floating plants also arrived, such as Prelude off Australia in 2019. Some plants, like Hammerfest LNG in Norway, are now being electrified.",
    "يتجه الوضع اليوم نحو خطوط أكبر ومواقع جديدة. فقد وصلت خطوط قطر من الرابع إلى السابع (من 2009 إلى 2011) إلى 7.8 مليون طن سنوياً لكل خط، وهي الأكبر في الخدمة. وأضافت أستراليا محطات كبيرة مثل غورغون وإكثيس عام 2016. وفي العام نفسه، بدأ تشغيل محطة سابين باس وتمّ أول تصدير أمريكي حديث للغاز المسال، وبحلول عام 2025 زوّدت الولايات المتحدة السوق بـ110.7 مليون طن. كما ظهرت المحطات العائمة، مثل بريلود قبالة أستراليا عام 2019. ويجري الآن تحويل بعض المحطات إلى الكهرباء، مثل محطة هامرفست للغاز المسال في النرويج."
   ]
  ],
  "ex": [
   "For an Ex supplier, this means a large installed base of older trains in Algeria, Qatar and Malaysia that need lighting and junction box upgrades, a wave of new mega-trains in the US, Qatar and Australia that need complete Ex packages, and floating and electrified plants that bring compact, corrosion-resistant and high-power equipment needs.",
   "بالنسبة لمورّد معدات Ex، يعني هذا وجود قاعدة كبيرة من الخطوط القديمة في الجزائر وقطر وماليزيا تحتاج إلى تحديث الإنارة وصناديق التوصيل، وموجة من الخطوط العملاقة الجديدة في الولايات المتحدة وقطر وأستراليا تحتاج إلى حزم Ex كاملة، ومحطات عائمة ومحطات تعمل بالكهرباء تتطلب معدات مدمجة ومقاومة للتآكل وعالية القدرة."
  ],
  "src": [],
  "srcText": "Sources: Liquefied natural gas (https://en.wikipedia.org/wiki/Liquefied_natural_gas); Snøhvit (https://en.wikipedia.org/wiki/Sn%C3%B8hvit)"
 },
 {
  "id": "rf-hist",
  "track": "og",
  "t": [
   "Where oil refineries are found, and how they evolved",
   "أين توجد مصافي النفط، وكيف تطورت"
  ],
  "lead": [
   "Refineries cluster on coasts and near big markets, from the US Gulf Coast to Gujarat and Korea, and grew from simple kerosene stills in the 1850s to huge complexes.",
   "تتجمع المصافي على السواحل وقرب الأسواق الكبيرة، من ساحل خليج المكسيك الأمريكي إلى غوجارات وكوريا، وقد نمت من أجهزة تقطير بسيطة للكيروسين في خمسينيات القرن التاسع عشر إلى مجمعات ضخمة."
  ],
  "p": [
   [
    "Where found: Refineries are downstream. They take crude oil from fields and tankers and make fuels for markets. Large ones are often on the coast, near ports. The biggest single complex is Jamnagar in Gujarat, India, at about 1.4 million barrels per day. Other giants include Paraguana in Venezuela, Ulsan and Yeosu in South Korea, Ruwais in the UAE, Al Zour in Kuwait and Jurong Island in Singapore. The US Gulf Coast has a dense cluster, such as Port Arthur, Baytown and Garyville. Nigeria's Dangote refinery is a newer giant.",
    "أين توجد: المصافي من القطاع اللاحق. فهي تستقبل النفط الخام من الحقول والناقلات وتنتج الوقود للأسواق. وغالباً ما تقع المصافي الكبيرة على الساحل قرب الموانئ. وأكبر مجمع منفرد هو جامناغار في ولاية غوجارات بالهند، بطاقة تبلغ نحو 1.4 مليون برميل يومياً. ومن المصافي العملاقة الأخرى باراغوانا في فنزويلا، وأولسان ويوسو في كوريا الجنوبية، والرويس في الإمارات، والزور في الكويت، وجزيرة جورونغ في سنغافورة. ويضم ساحل خليج المكسيك الأمريكي تجمعاً كثيفاً، مثل بورت آرثر وبايتاون وغاريفيل. وتُعدّ مصفاة دانغوت في نيجيريا عملاقاً أحدث."
   ],
   [
    "The first refineries made lamp oil. In 1853 Samuel Kier set up an early US refinery in Pittsburgh. In 1854 Ignacy Łukasiewicz opened a refinery in Jasło, Poland, making kerosene. In 1856 to 1857 the first large refinery opened in Ploiești, Romania. Germany's Salzbergen refinery followed in 1860. These plants used simple distillation: heat the oil and collect the parts that boil off. Abadan in Iran later became the largest refinery for most of the 20th century.",
    "كانت المصافي الأولى تنتج زيت المصابيح. ففي عام 1853 أسس صامويل كير مصفاة أمريكية مبكرة في بيتسبرغ. وفي عام 1854 افتتح إغناتسي لوكاشيفيتش مصفاة في ياسوو ببولندا لإنتاج الكيروسين. وفي عامي 1856 و1857 افتُتحت أول مصفاة كبيرة في بلويشت برومانيا. وتلتها مصفاة سالزبيرغن في ألمانيا عام 1860. واستخدمت هذه المصانع التقطير البسيط: تسخين النفط وجمع الأجزاء التي تتبخر. ثم أصبحت مصفاة عبادان في إيران أكبر مصفاة في العالم معظم القرن العشرين."
   ],
   [
    "Cracking turned refineries into chemical plants. Shukhov patented an early cracking process in Russia in 1891, and Burton developed thermal cracking in 1912. In 1937 Sun Oil ran a Houdry catalytic cracker at Marcus Hook, Pennsylvania. On 25 May 1942 the first commercial fluid catalytic cracker (FCC) started in Baton Rouge, Louisiana. Most refining processes used today were developed during or soon after World War II. By 2006, FCC units ran at about 400 refineries worldwide.",
    "حوّل التكسير المصافي إلى مصانع كيميائية. فقد سجّل شوخوف براءة اختراع لعملية تكسير مبكرة في روسيا عام 1891، وطوّر بيرتون التكسير الحراري عام 1912. وفي عام 1937 شغّلت شركة صن أويل وحدة تكسير حفزي من نوع هودري في ماركوس هوك بولاية بنسلفانيا. وفي 25 مايو 1942 بدأت أول وحدة تجارية للتكسير الحفزي المميع في باتون روج بولاية لويزيانا. وقد طُوّرت معظم عمليات التكرير المستخدمة اليوم خلال الحرب العالمية الثانية أو بعدها بقليل. وبحلول عام 2006 كانت وحدات التكسير الحفزي المميع تعمل في نحو 400 مصفاة حول العالم."
   ],
   [
    "Today refining is fewer, larger sites. In the US, the number of refineries fell from 301 in 1982 to 132 by 2025, while total capacity rose to 18.4 million barrels per day. World capacity was about 101.2 million barrels per day in 2020. Jamnagar has been the largest complex since 2008. New capacity is concentrated in Asia, the Middle East and Africa, with plants like Al Zour and Dangote.",
    "يتجه التكرير اليوم إلى مواقع أقل عدداً وأكبر حجماً. ففي الولايات المتحدة انخفض عدد المصافي من 301 عام 1982 إلى 132 بحلول عام 2025، بينما ارتفعت الطاقة الإجمالية إلى 18.4 مليون برميل يومياً. وبلغت الطاقة العالمية نحو 101.2 مليون برميل يومياً عام 2020. وتُعدّ جامناغار أكبر مجمع منذ عام 2008. وتتركز الطاقة الجديدة في آسيا والشرق الأوسط وأفريقيا، بمصافٍ مثل الزور ودانغوت."
   ]
  ],
  "ex": [
   "For an Ex supplier, old refineries in the US, Europe and Iran are a big retrofit market for lighting, glands and junction boxes, consolidation means expansions of existing giant sites, and new refineries in Asia, the Middle East and Africa need full hazardous-area packages from day one.",
   "بالنسبة لمورّد معدات Ex، تمثل المصافي القديمة في الولايات المتحدة وأوروبا وإيران سوقاً كبيرة للتحديث في الإنارة وجلبات الكابلات وصناديق التوصيل، ويعني الدمج توسعات في المواقع العملاقة القائمة، بينما تحتاج المصافي الجديدة في آسيا والشرق الأوسط وأفريقيا إلى حزم كاملة للمناطق الخطرة منذ اليوم الأول."
  ],
  "src": [],
  "srcText": "Sources: Oil refinery (https://en.wikipedia.org/wiki/Oil_refinery); List of oil refineries (https://en.wikipedia.org/wiki/List_of_oil_refineries); Cracking (chemistry) (https://en.wikipedia.org/wiki/Cracking_(chemistry)); Fluid catalytic cracking (https://en.wikipedia.org/wiki/Fluid_catalytic_cracking)"
 },
 {
  "id": "pc-hist",
  "track": "og",
  "t": [
   "Where petrochemical complexes are found, and how they evolved",
   "أين توجد مجمعات البتروكيماويات، وكيف تطورت"
  ],
  "lead": [
   "Petrochemical complexes cluster in a few hubs such as the US Gulf Coast, Rotterdam, Jubail and Singapore, and grew from a single plant in 1920 to world-scale crackers.",
   "تتجمع مجمعات البتروكيماويات في مراكز قليلة مثل ساحل خليج المكسيك الأمريكي وروتردام والجبيل وسنغافورة، وقد نمت من مصنع واحد عام 1920 إلى وحدات تكسير بحجم عالمي."
  ],
  "p": [
   [
    "Where found: Petrochemical complexes are downstream, often next to refineries or gas plants that supply their feed. A steam cracker makes ethylene and propylene, and polymer plants turn them into plastics. The largest industries are in the United States and Western Europe, while most new capacity is in the Middle East and Asia. Key hubs include Texas and Louisiana, Rotterdam, Antwerp, Teesside, Tarragona, Jubail and Yanbu in Saudi Arabia, Jamnagar and Dahej in India, and Singapore.",
    "أين توجد: مجمعات البتروكيماويات من القطاع اللاحق، وغالباً ما تقع بجوار المصافي أو محطات الغاز التي تزودها باللقيم. وتنتج وحدة التكسير بالبخار الإيثيلين والبروبيلين، ثم تحوّلهما مصانع البوليمرات إلى بلاستيك. وتوجد أكبر الصناعات في الولايات المتحدة وأوروبا الغربية، بينما تقع معظم الطاقة الجديدة في الشرق الأوسط وآسيا. ومن المراكز الرئيسية تكساس ولويزيانا، وروتردام، وأنتويرب، وتيسايد، وتاراغونا، والجبيل وينبع في السعودية، وجامناغار وداهيج في الهند، وسنغافورة."
   ],
   [
    "The industry started in the 1920s. In 1920 Union Carbide built what is called the first petrochemical plant in the world, in West Virginia, USA. In 1933 chemists at ICI in Britain found polyethylene by accident. A high-pressure process followed in 1935, and industrial low-density polyethylene began in 1939. Nylon came in 1937 and polyester in 1946. In 1944 DuPont and Union Carbide began large-scale polyethylene production under licence.",
    "بدأت هذه الصناعة في عشرينيات القرن العشرين. ففي عام 1920 بنت شركة يونيون كاربايد ما يُسمّى أول مصنع بتروكيماويات في العالم، في ولاية فرجينيا الغربية بالولايات المتحدة. وفي عام 1933 اكتشف كيميائيون في شركة ICI البريطانية البولي إيثيلين بالصدفة. وتبعته عملية عالية الضغط عام 1935، وبدأ الإنتاج الصناعي للبولي إيثيلين منخفض الكثافة عام 1939. وظهر النايلون عام 1937 والبوليستر عام 1946. وفي عام 1944 بدأت دوبونت ويونيون كاربايد إنتاج البولي إيثيلين على نطاق واسع بترخيص."
   ],
   [
    "New catalysts and new regions drove growth. Phillips found a chromium catalyst in 1951 and Karl Ziegler another in 1953, opening the way to high-density polyethylene by the late 1950s. Polypropylene was also discovered in the early 1950s. In 1975 Saudi Arabia chose Jubail as a new industrial city, which today hosts major petrochemical plants. Crackers grew to 1.0 to 1.5 million tonnes of ethylene per year each, and steam crackers made about 115 million tonnes of ethylene in 2007.",
    "قادت المحفزات الجديدة والمناطق الجديدة هذا النمو. فقد اكتشفت شركة فيليبس محفزاً من الكروم عام 1951، واكتشف كارل تسيغلر محفزاً آخر عام 1953، مما فتح الطريق للبولي إيثيلين عالي الكثافة بحلول أواخر الخمسينيات. كما اكتُشف البولي بروبيلين في أوائل الخمسينيات. وفي عام 1975 اختارت السعودية الجبيل مدينة صناعية جديدة، وهي تضم اليوم مصانع بتروكيماويات كبرى. وكبرت وحدات التكسير لتنتج من 1.0 إلى 1.5 مليون طن من الإيثيلين سنوياً لكل وحدة، وأنتجت وحدات التكسير بالبخار نحو 115 مليون طن من الإيثيلين عام 2007."
   ],
   [
    "Today the industry keeps growing and shifting. World ethylene output was about 190 million tonnes in 2019. Europe and Asia mostly crack naphtha, while in the US, shale gas now supplies ethane to new crackers. An example is Shell's complex near Pittsburgh, which uses ethane from the Marcellus Shale region. It started in November 2022 with one cracker, three polyethylene plants and its own gas-fired power plant. New growth is mainly in the Middle East and Asia.",
    "تواصل هذه الصناعة اليوم النمو والتحول. فقد بلغ الإنتاج العالمي من الإيثيلين نحو 190 مليون طن عام 2019. وتكسّر أوروبا وآسيا النافثا في الغالب، بينما يزوّد الغاز الصخري في الولايات المتحدة الآن وحدات التكسير الجديدة بالإيثان. ومن الأمثلة مجمع شل قرب بيتسبرغ، الذي يستخدم الإيثان من منطقة صخر مارسيلس. وقد بدأ التشغيل في نوفمبر 2022 بوحدة تكسير واحدة وثلاثة مصانع للبولي إيثيلين ومحطة كهرباء خاصة تعمل بالغاز. ويتركز النمو الجديد أساساً في الشرق الأوسط وآسيا."
   ]
  ],
  "ex": [
   "For an Ex supplier, the older hubs in the US Gulf Coast and Western Europe are a steady retrofit and maintenance market, while new crackers and polymer plants in the Middle East, Asia and the US shale regions need complete Ex lighting, cable tray and control packages, often including the site power plant.",
   "بالنسبة لمورّد معدات Ex، تمثل المراكز القديمة في ساحل خليج المكسيك الأمريكي وأوروبا الغربية سوقاً ثابتة للتحديث والصيانة، بينما تحتاج وحدات التكسير ومصانع البوليمرات الجديدة في الشرق الأوسط وآسيا ومناطق الغاز الصخري الأمريكية إلى حزم كاملة من إنارة Ex وحوامل الكابلات ومعدات التحكم، وغالباً ما يشمل ذلك محطة الكهرباء في الموقع."
  ],
  "src": [],
  "srcText": "Sources: Petrochemical (https://en.wikipedia.org/wiki/Petrochemical); Polyethylene (https://en.wikipedia.org/wiki/Polyethylene); Steam cracking (https://en.wikipedia.org/wiki/Steam_cracking); Ethylene (https://en.wikipedia.org/wiki/Ethylene); Jubail (https://en.wikipedia.org/wiki/Jubail); Shell Pennsylvania Petrochemicals Complex (https://en.wikipedia.org/wiki/Shell_Pennsylvania_Petrochemicals_Complex)"
 },
 {
  "id": "pw-hist",
  "track": "og",
  "t": [
   "Where on-site power plants are found, and how they evolved",
   "أين توجد محطات الكهرباء في المواقع، وكيف تطورت"
  ],
  "lead": [
   "Almost every oil and gas site needs its own power, and site power evolved from small diesel sets to gas turbine power plants and now to power from the grid.",
   "يحتاج كل موقع نفط وغاز تقريباً إلى كهرباء خاصة به، وقد تطورت كهرباء المواقع من مولدات ديزل صغيرة إلى محطات توربينات غازية، ثم الآن إلى الكهرباء من الشبكة."
  ],
  "p": [
   [
    "Where found: On-site power is found across the whole value chain. Offshore platforms, remote fields, LNG plants, refineries and petrochemical complexes all need electricity for pumps, compressors, lighting and control. Offshore platforms often use gas turbines both to drive compressors and to make power for the platform. Large complexes may have their own gas-fired power plant; for example, Shell's petrochemical complex near Pittsburgh has one that supplies the site and the local grid. Substations and e-houses then distribute this power around the plant.",
    "أين توجد: توجد الكهرباء في المواقع عبر سلسلة القيمة بأكملها. فالمنصات البحرية والحقول النائية ومحطات الغاز المسال والمصافي ومجمعات البتروكيماويات كلها تحتاج إلى الكهرباء لتشغيل المضخات والضواغط والإنارة والتحكم. وغالباً ما تستخدم المنصات البحرية التوربينات الغازية لتشغيل الضواغط ولتوليد الكهرباء للمنصة معاً. وقد تملك المجمعات الكبيرة محطة كهرباء خاصة تعمل بالغاز؛ فمثلاً يملك مجمع شل للبتروكيماويات قرب بيتسبرغ محطة تزوّد الموقع والشبكة المحلية. ثم توزّع المحطات الفرعية والغرف الكهربائية الجاهزة هذه الكهرباء داخل المصنع."
   ],
   [
    "In the early days, remote sites relied on diesel generator sets, which make power where there is no grid. A single industrial set can range from a few kilowatts up to about 2,000 kW, and a 2,000 kW set can fit in a 40-foot container with its fuel and controls. Diesel sets are still used today as standby and emergency power when the main supply fails. But they are small, so larger sites needed a bigger source.",
    "في البدايات، اعتمدت المواقع النائية على مجموعات مولدات الديزل، التي تولّد الكهرباء حيث لا توجد شبكة. ويمكن أن تتراوح قدرة المولد الصناعي الواحد من بضعة كيلوواطات حتى نحو 2000 كيلوواط، ويمكن أن يتسع مولد بقدرة 2000 كيلوواط داخل حاوية طولها 40 قدماً مع وقوده وأجهزة تحكمه. ولا تزال مولدات الديزل تُستخدم اليوم للكهرباء الاحتياطية والطارئة عند انقطاع المصدر الرئيسي. لكنها صغيرة، لذلك احتاجت المواقع الكبيرة إلى مصدر أكبر."
   ],
   [
    "Gas turbines became that source. In 1939 Brown Boveri built the first 4 MW utility gas turbine generator, for an emergency power station in Neuchâtel, Switzerland. In 1947 the first marine gas turbine was based on a jet engine, starting the line of aeroderivative turbines. These respond quickly to load changes, which suits offshore platforms. Oil and gas sites could now burn their own gas to make large amounts of power, and recovering turbine waste heat in a steam cycle made them even more efficient.",
    "أصبحت التوربينات الغازية ذلك المصدر. ففي عام 1939 بنت شركة براون بوفيري أول مولد توربيني غازي بقدرة 4 ميغاواط لمحطة كهرباء طوارئ في نوشاتيل بسويسرا. وفي عام 1947 صُمّم أول توربين غازي بحري على أساس محرك نفاث، فبدأ خط التوربينات المشتقة من محركات الطائرات. وهي تستجيب بسرعة لتغيرات الحمل، مما يناسب المنصات البحرية. وأصبح بإمكان مواقع النفط والغاز حرق غازها لتوليد كميات كبيرة من الكهرباء، كما أن استرداد الحرارة المهدرة من التوربين في دورة بخارية جعلها أكثر كفاءة."
   ],
   [
    "The new direction is electrification: power from the grid instead of burning gas on site. Norway's Troll A platform has had shore power since 1996. The Johan Sverdrup field received its first 100 MW from shore in 2018 through a high-voltage DC link about 155 km long, and this cut CO2 emissions from production by about 85%. In 2023 Norway approved the electrification of the Hammerfest LNG plant. Gas turbines remain common, but grid connections are growing.",
    "الاتجاه الجديد هو التحويل إلى الكهرباء: أي الحصول على الكهرباء من الشبكة بدلاً من حرق الغاز في الموقع. فمنصة ترول A النرويجية تحصل على الكهرباء من البر منذ عام 1996. وتلقّى حقل يوهان سفيردروب أول 100 ميغاواط من البر عام 2018 عبر وصلة تيار مستمر عالي الجهد بطول نحو 155 كيلومتراً، وقد خفّض ذلك انبعاثات ثاني أكسيد الكربون من الإنتاج بنحو 85%. وفي عام 2023 وافقت النرويج على تحويل محطة هامرفست للغاز المسال إلى الكهرباء. ولا تزال التوربينات الغازية شائعة، لكن الربط بالشبكة في ازدياد."
   ]
  ],
  "ex": [
   "For an Ex supplier, the many existing gas turbine and diesel power plants are a retrofit market for lighting and control stations in turbine enclosures and fuel areas, while electrification projects bring new substations, e-houses, cable tray and high-power distribution that must still meet hazardous-area rules where they touch the process.",
   "بالنسبة لمورّد معدات Ex، تمثل محطات التوربينات الغازية والديزل القائمة الكثيرة سوقاً للتحديث في الإنارة ومحطات التحكم داخل حاويات التوربينات ومناطق الوقود، بينما تجلب مشاريع التحويل إلى الكهرباء محطات فرعية جديدة وغرفاً كهربائية جاهزة وحوامل كابلات وتوزيعاً عالي القدرة يجب أن يلتزم بقواعد المناطق الخطرة حيث يلامس العملية."
  ],
  "src": [],
  "srcText": "Sources: Gas turbine (https://en.wikipedia.org/wiki/Gas_turbine); Diesel generator (https://en.wikipedia.org/wiki/Diesel_generator); Troll A platform (https://en.wikipedia.org/wiki/Troll_A_platform); Johan Sverdrup oil field (https://en.wikipedia.org/wiki/Johan_Sverdrup_oil_field); Snøhvit (https://en.wikipedia.org/wiki/Sn%C3%B8hvit); Shell Pennsylvania Petrochemicals Complex (https://en.wikipedia.org/wiki/Shell_Pennsylvania_Petrochemicals_Complex)"
 }
]
