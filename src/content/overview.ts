// The overview of each subject, always in the same order: what it produces (or does), where it is found,
// a short history, what it consists of and how each part works, how the parts connect, how it serves
// other places, and the new technology with what it requires. The facilities, indoor and outdoor
// opportunities, product needs with zone ratings, and the opportunity size are built from the facility
// data (src/content/facilities), so the numbers there always come with their logic.
// Teaching-level facts written in our own words; dates are the commonly cited ones.
import type { It } from './facilities'

export type Tx = [string, string]
export type OCard = { t: Tx; g: Tx; b: Tx }
export type SubjectId = 'up' | 'mid' | 'down' | 'eto' | 'tray' | 'ex'
export type Subject = {
  id: SubjectId; n: Tx; lead: Tx
  out: OCard[]; where: OCard[]; hist: OCard[]; parts: OCard[]; link: OCard[]; serve: OCard[]; tech: OCard[]
  facs?: string[]      // facilities of an oil and gas segment
  items?: It[]         // the products a product subject is about
}
const c = (t: Tx, g: Tx, b: Tx): OCard => ({ t, g, b })

const UP: Subject = {
  id: 'up', n: ['Upstream', 'المنبع'], facs: ['wellpad', 'manifold', 'gosp', 'offshore'],
  lead: ['Upstream finds oil and gas underground and brings them to the surface, then separates and treats them in the field so they can be sold.', 'المنبع يجد النفط والغاز تحت الأرض ويخرجهما إلى السطح، ثم يفصلهما ويعالجهما في الحقل ليصبحا قابلين للبيع.'],
  out: [
    c(['Crude oil', 'النفط الخام'], ['The main product: a mix of hydrocarbons from the reservoir.', 'المنتج الرئيسي: خليط من الهيدروكربونات من المكمن.'],
      ['Crude leaves the field stabilised and with the water and salt removed, ready for a pipeline or a tanker. It is valued by density (API gravity) and sulfur: light, low-sulfur ("sweet") crude is worth more than heavy, high-sulfur ("sour") crude.', 'يغادر الخام الحقل مثبّتًا ومنزوع الماء والملح، جاهزًا للأنبوب أو الناقلة. تُقدّر قيمته بالكثافة (درجة API) والكبريت: الخام الخفيف قليل الكبريت («الحلو») أغلى من الثقيل عالي الكبريت («الحامض»).']),
    c(['Natural gas and associated gas', 'الغاز الطبيعي والغاز المصاحب'], ['Gas comes with the oil (associated) or from gas fields on its own.', 'يأتي الغاز مع النفط (مصاحب) أو من حقول غاز مستقلة.'],
      ['Associated gas used to be flared; today most Gulf producers gather it and send it to gas plants. Gas fields also give condensate, a light liquid sold like a premium crude.', 'كان الغاز المصاحب يُحرق في الشعلة؛ واليوم يجمعه معظم منتجي الخليج ويرسلونه إلى معامل الغاز. وتعطي حقول الغاز أيضًا المكثفات، وهي سائل خفيف يباع كخام ممتاز.']),
    c(['By-products: water and sand', 'المنتجات الثانوية: الماء والرمل'], ['Mature fields can produce several barrels of water per barrel of oil.', 'الحقول الناضجة قد تنتج عدة براميل ماء مقابل كل برميل نفط.'],
      ['The water is separated, treated and pumped back into the reservoir to hold up its pressure; sand is caught in separators and desanders. These treatment skids are electrical loads too: pumps, their local control stations, lighting and junction boxes.', 'يُفصل الماء ويُعالج ويُضخ إلى المكمن ليحافظ على ضغطه، ويُلتقط الرمل في الفواصل ومزيلات الرمل. ووحدات المعالجة هذه أحمال كهربائية أيضًا: مضخات ومحطات تحكمها المحلية وإنارة وصناديق توصيل.']),
  ],
  where: [
    c(['In sedimentary basins, in traps', 'في الأحواض الرسوبية داخل المصائد'], ['Oil and gas form from buried organic matter and collect under a seal.', 'يتكون النفط والغاز من مواد عضوية مدفونة ويتجمعان تحت طبقة حابسة.'],
      ['A trap is a structure, such as a dome, a fault or a salt body, where porous rock (sandstone or limestone) is capped by tight rock. Geologists find traps with seismic surveys; only a drilled well proves there is oil.', 'المصيدة تركيب مثل القبة أو الصدع أو الكتلة الملحية، تُغطى فيه صخور مسامية (رملية أو جيرية) بصخر كتيم. يجد الجيولوجيون المصائد بالمسح الزلزالي، ولا يثبت وجود النفط إلا بئر محفورة.']),
    c(['The Middle East', 'الشرق الأوسط'], ['Around half of the world\'s proven oil reserves are here.', 'نحو نصف احتياطيات النفط المؤكدة في العالم هنا.'],
      ['Saudi Arabia, Iraq, Iran, Kuwait and the UAE hold the largest shares, and Qatar and Iran share the world\'s largest gas field (North Field / South Pars). Ghawar and Burgan are among the largest oil fields ever found.', 'تملك السعودية والعراق وإيران والكويت والإمارات أكبر الحصص، وتتقاسم قطر وإيران أكبر حقل غاز في العالم (حقل الشمال / بارس الجنوبي). والغوار وبرقان من أكبر حقول النفط المكتشفة.']),
    c(['Onshore and offshore', 'برًا وبحرًا'], ['Desert fields on land; platforms in the Arabian Gulf.', 'حقول صحراوية على البر، ومنصات في الخليج العربي.'],
      ['Onshore, well pads are spread over hundreds of square kilometres and joined by flowlines. Offshore, wells are grouped on wellhead platforms linked by subsea pipelines to a production platform or to shore.', 'على البر تنتشر منصات الآبار على مئات الكيلومترات المربعة وتربطها خطوط التدفق. وفي البحر تُجمع الآبار على منصات رؤوس الآبار المرتبطة بأنابيب بحرية بمنصة إنتاج أو بالشاطئ.']),
  ],
  hist: [
    c(['1859: the first commercial well', '1859: أول بئر تجارية'], ['Drake\'s well in Pennsylvania starts the modern industry.', 'بئر دريك في بنسلفانيا تبدأ الصناعة الحديثة.'],
      ['Oil was wanted first for kerosene lamps; petrol only mattered once cars arrived in the early 1900s.', 'كان المطلوب أولًا كيروسين المصابيح؛ ولم يصبح البنزين مهمًا إلا مع ظهور السيارات في أوائل القرن العشرين.']),
    c(['1908–1938: oil in the Gulf region', '1908–1938: النفط في منطقة الخليج'], ['Persia 1908, Bahrain 1932, Saudi Arabia and Kuwait 1938.', 'فارس 1908، البحرين 1932، السعودية والكويت 1938.'],
      ['Masjed Soleyman in Persia came first; Bahrain found oil in 1932; in 1938 Dammam No. 7 flowed in Saudi Arabia and Kuwait discovered Burgan.', 'جاء مسجد سليمان في فارس أولًا، ووجدت البحرين النفط عام 1932، وفي 1938 تدفقت بئر الدمام رقم 7 في السعودية واكتشفت الكويت حقل برقان.']),
    c(['1947: out of sight of land', '1947: بعيدًا عن رؤية البر'], ['The first offshore well beyond sight of the shore, in the Gulf of Mexico.', 'أول بئر بحرية بعيدًا عن رؤية الشاطئ، في خليج المكسيك.'],
      ['It opened the way to steel platforms, and later to the large offshore fields of the Arabian Gulf.', 'فتحت الطريق للمنصات الفولاذية، ثم للحقول البحرية الكبيرة في الخليج العربي.']),
    c(['Today: keeping old fields producing', 'اليوم: إبقاء الحقول القديمة منتجة'], ['Water and gas injection, horizontal wells, pumps and remote monitoring.', 'حقن الماء والغاز، والآبار الأفقية، والمضخات، والمراقبة عن بعد.'],
      ['As fields age, more wells need artificial lift and more water is handled, so the electrical load per barrel rises: more pumps, drives, control stations and cable.', 'مع تقدم الحقول تحتاج آبار أكثر إلى الرفع الصناعي ويُعالج ماء أكثر، فيرتفع الحمل الكهربائي لكل برميل: مضخات ومحوّلات سرعة ومحطات تحكم وكابلات أكثر.']),
  ],
  parts: [
    c(['Well and casing', 'البئر والتغليف'], ['A drilled hole lined with cemented steel pipe.', 'ثقب محفور مبطّن بأنابيب فولاذية مثبتة بالإسمنت.'],
      ['Casing keeps the hole open and isolates the rock layers; the oil flows up a smaller pipe inside it, the tubing. Perforations at the bottom let the reservoir fluid in.', 'يبقي التغليف الثقب مفتوحًا ويعزل طبقات الصخر، ويصعد النفط في أنبوب أصغر بداخله هو أنبوب الإنتاج. وتسمح الثقوب في الأسفل بدخول سوائل المكمن.']),
    c(['Wellhead and christmas tree', 'رأس البئر وشجرة الميلاد'], ['The valves on top that hold and control the well.', 'الصمامات في الأعلى التي تمسك البئر وتتحكم فيه.'],
      ['The wellhead hangs the casing and tubing; the tree above it has master valves to shut the well, wing valves to send the flow on, and a choke that sets how much it produces. Actuated valves close on an emergency shutdown.', 'رأس البئر يعلّق التغليف وأنبوب الإنتاج، وفوقه الشجرة بصمامات رئيسية لإغلاق البئر وصمامات جانبية لتمرير التدفق وخانق يحدد كمية الإنتاج. وتُغلق الصمامات المشغّلة عند الإيقاف الطارئ.']),
    c(['Artificial lift', 'الرفع الصناعي'], ['When reservoir pressure falls, a pump or gas lifts the oil.', 'حين ينخفض ضغط المكمن، ترفع مضخة أو غاز النفط.'],
      ['Beam pumps (pumpjacks) are driven by a motor at the surface; electric submersible pumps (ESPs) hang deep in the well and are fed through a variable speed drive; gas lift injects gas to lighten the column.', 'المضخات الرافعة يديرها محرك على السطح، والمضخات الغاطسة الكهربائية تتدلى عميقًا في البئر وتُغذى عبر محوّل سرعة، والرفع بالغاز يحقن غازًا يخفف عمود السائل.']),
    c(['Flowlines and gathering manifold', 'خطوط التدفق ومجمّع التجميع'], ['Pipes from each well to a manifold that combines them.', 'أنابيب من كل بئر إلى مجمّع يجمعها.'],
      ['The manifold sends the combined flow on, and routes one well at a time to a test separator or multiphase meter, so each well\'s oil, gas and water are measured.', 'يرسل المجمّع التدفق المجتمع، ويوجه بئرًا واحدة في كل مرة إلى فاصل الاختبار أو العداد متعدد الأطوار لقياس نفط وغاز وماء كل بئر.']),
    c(['GOSP / central processing facility', 'معمل فصل الغاز / منشأة المعالجة المركزية'], ['Separates oil, gas and water and makes crude saleable.', 'يفصل النفط والغاز والماء ويجعل الخام قابلًا للبيع.'],
      ['Separators drop the pressure in stages; dehydrators and desalters remove water and salt; a stabiliser takes out light ends; compressors send the gas on; pumps export the crude; water treatment cleans the water for reinjection.', 'تخفض الفواصل الضغط على مراحل، وتزيل المجففات ومزيلات الأملاح الماء والملح، ويزيل المثبّت المكونات الخفيفة، وترسل الضواغط الغاز، وتصدّر المضخات الخام، وتنظف معالجة المياه الماء لإعادة حقنه.']),
    c(['Offshore platforms', 'المنصات البحرية'], ['The same jobs on steel decks at sea.', 'المهام نفسها على أسطح فولاذية في البحر.'],
      ['Wellhead platforms carry the trees; production platforms carry separation and compression; utilities and living quarters sit on their own decks or platforms. Space is tight and salt air is everywhere, so equipment is compact and stainless.', 'تحمل منصات رؤوس الآبار الأشجار، وتحمل منصات الإنتاج الفصل والضغط، وتقع المرافق والسكن على أسطح أو منصات خاصة. المساحة ضيقة والهواء المالح في كل مكان، فتكون المعدات مدمجة ومن الستانلس.']),
    c(['Power and control', 'الكهرباء والتحكم'], ['The substation, drives and the shutdown system behind it all.', 'المحطة الفرعية ومحوّلات السرعة ونظام الإيقاف خلف كل ذلك.'],
      ['A substation with switchgear, motor control centres and drives feeds the motors; the control and shutdown systems watch the process. In the hazardous areas, field equipment (control stations, junction boxes, lighting, sockets) connects it all.', 'تغذي محطة فرعية بالمفاتيح ومراكز التحكم بالمحركات ومحوّلات السرعة المحركات، وتراقب أنظمة التحكم والإيقاف العملية. وفي المناطق الخطرة تربط المعدات الميدانية (محطات التحكم وصناديق التوصيل والإنارة والمقابس) كل ذلك.']),
  ],
  link: [
    c(['Reservoir', 'المكمن'], ['Oil, gas and water under pressure in the rock.', 'نفط وغاز وماء تحت الضغط في الصخر.'], ['Pressure pushes the fluid into the well; when it is not enough, artificial lift helps.', 'يدفع الضغط السائل إلى البئر، وحين لا يكفي يساعد الرفع الصناعي.']),
    c(['Well and tree', 'البئر والشجرة'], ['The flow comes up and is choked.', 'يصعد التدفق ويُخنق.'], ['The choke on the tree sets the rate; the actuated valves can shut the well.', 'يحدد الخانق على الشجرة المعدل، ويمكن للصمامات المشغّلة إغلاق البئر.']),
    c(['Flowline and manifold', 'خط التدفق والمجمّع'], ['Wells are combined and tested.', 'تُجمع الآبار وتُختبر.'], ['Each well is measured in turn, then all flow goes to the plant.', 'تُقاس كل بئر بدورها، ثم يذهب التدفق كله إلى المعمل.']),
    c(['GOSP', 'معمل الفصل'], ['Oil, gas and water separated and treated.', 'يُفصل النفط والغاز والماء ويُعالج.'], ['Three streams leave: crude, gas and water.', 'تخرج ثلاثة تيارات: خام وغاز وماء.']),
    c(['Out to the next step', 'إلى الخطوة التالية'], ['Crude to export, gas to a gas plant, water back down.', 'الخام للتصدير، والغاز لمعمل الغاز، والماء إلى الأسفل.'], ['Crude goes by pipeline to a tank farm, terminal or refinery; gas to a gas plant; water is reinjected.', 'يذهب الخام بالأنبوب إلى مزرعة خزانات أو محطة تصدير أو مصفاة، والغاز إلى معمل الغاز، ويُعاد حقن الماء.']),
  ],
  serve: [
    c(['Crude for refineries and export', 'خام للمصافي والتصدير'], ['Every downstream plant and terminal depends on it.', 'كل مصفاة ومحطة تصدير تعتمد عليه.'], ['Crude travels by trunk pipelines to coastal tank farms and terminals for export, and to the country\'s refineries.', 'ينتقل الخام عبر الأنابيب الرئيسية إلى مزارع الخزانات والمحطات الساحلية للتصدير، وإلى مصافي البلد.']),
    c(['Gas for power, water and industry', 'غاز للكهرباء والمياه والصناعة'], ['Associated gas becomes fuel and feedstock.', 'يصبح الغاز المصاحب وقودًا ولقيمًا.'], ['After a gas plant, it fuels power stations and desalination plants and feeds petrochemicals with ethane and liquids.', 'بعد معمل الغاز يصبح وقودًا لمحطات الكهرباء وتحلية المياه، ويغذي البتروكيماويات بالإيثان والسوائل.']),
    c(['Water back to the reservoir', 'الماء إلى المكمن'], ['Reinjection keeps the field producing.', 'إعادة الحقن تبقي الحقل منتجًا.'], ['Treated water and sea water are injected to hold reservoir pressure, which means large injection pumps and their electrical equipment.', 'يُحقن الماء المعالج وماء البحر للحفاظ على ضغط المكمن، ما يعني مضخات حقن كبيرة ومعداتها الكهربائية.']),
  ],
  tech: [
    c(['Digital oilfield and wireless instruments', 'الحقل الرقمي والأجهزة اللاسلكية'], ['Wells watched and adjusted from a control centre.', 'آبار تُراقب وتُضبط من مركز تحكم.'],
      ['It requires intrinsically safe (Ex i) wireless transmitters and certified battery packs, Ex enclosures for gateways and RTUs, and power at every pad. Fewer instrument cables mean fewer instrument junction boxes, but more Ex-rated communication equipment.', 'يتطلب مرسلات لاسلكية آمنة ذاتيًا (Ex i) وحزم بطاريات معتمدة، وأغلفة Ex للبوابات ووحدات RTU، وكهرباء في كل منصة. كابلات أجهزة أقل تعني صناديق توصيل أجهزة أقل، لكن معدات اتصال معتمدة Ex أكثر.']),
    c(['Solar-powered remote pads', 'منصات بعيدة بالطاقة الشمسية'], ['Wells far from the grid run on panels and batteries.', 'آبار بعيدة عن الشبكة تعمل بالألواح والبطاريات.'],
      ['It requires low-power LED Ex lighting, Ex i instruments, DC distribution and enclosures rated for high ambient temperature and sun load.', 'يتطلب إنارة Ex بتقنية LED منخفضة القدرة، وأجهزة Ex i، وتوزيعًا بالتيار المستمر، وأغلفة مصنّفة لحرارة محيطة عالية وحمل الشمس.']),
    c(['ESPs on variable speed drives', 'المضخات الغاطسة على محوّلات السرعة'], ['More wells lifted electrically as fields age.', 'آبار أكثر تُرفع كهربائيًا مع تقدم الحقول.'],
      ['Each ESP well needs a drive and switchboard shelter, a vented junction box at the wellhead and a control station, so drives, junction boxes and cable tray grow with the well count.', 'تحتاج كل بئر بمضخة غاطسة إلى مأوى لمحوّل السرعة واللوحة، وصندوق توصيل مهوّى عند رأس البئر، ومحطة تحكم، فتنمو المحوّلات والصناديق والحوامل مع عدد الآبار.']),
    c(['Electrification and lower emissions', 'الكهربة وخفض الانبعاثات'], ['Electric actuators, flare gas recovery and power from the grid offshore.', 'مشغّلات كهربائية واسترجاع غاز الشعلة وكهرباء الشبكة للمنصات البحرية.'],
      ['Replacing gas-driven equipment with motors adds motors in hazardous areas, and each motor brings a control station, glands, cable and tray.', 'استبدال المعدات العاملة بالغاز بمحركات يضيف محركات في المناطق الخطرة، وكل محرك يجلب محطة تحكم وجلندات وكابلًا وحاملًا.']),
  ],
}

const MID: Subject = {
  id: 'mid', n: ['Midstream', 'القطاع الأوسط'], facs: ['gasplant', 'pipeline', 'tankfarm', 'jetty', 'lng'],
  lead: ['Midstream processes the gas and moves and stores oil and gas between the fields, the plants, the customers and the ships.', 'القطاع الأوسط يعالج الغاز وينقل النفط والغاز ويخزنهما بين الحقول والمعامل والعملاء والسفن.'],
  out: [
    c(['Sales gas', 'غاز البيع'], ['Clean, dry, mostly methane gas.', 'غاز نظيف وجاف معظمه ميثان.'], ['It goes by pipeline to power stations, desalination plants and industry, and as fuel to the plants themselves.', 'يذهب بالأنابيب إلى محطات الكهرباء والتحلية والصناعة، ووقودًا للمعامل نفسها.']),
    c(['NGLs, LPG and condensate', 'سوائل الغاز وغاز البترول المسال والمكثفات'], ['Ethane, propane, butane and heavier liquids taken out of the gas.', 'الإيثان والبروبان والبيوتان والسوائل الأثقل المستخلصة من الغاز.'], ['They are feedstock for petrochemicals and are sold as LPG and condensate at home and for export.', 'هي لقيم للبتروكيماويات وتباع غازًا مسالًا ومكثفات محليًا وللتصدير.']),
    c(['LNG', 'الغاز الطبيعي المسال'], ['Gas cooled to about −162 °C, about 600 times smaller.', 'غاز مبرّد إلى نحو −162 °م، أصغر بنحو 600 مرة.'], ['Liquefied gas can cross oceans by tanker to markets that no pipeline reaches.', 'يعبر الغاز المسال المحيطات بالناقلات إلى أسواق لا يصلها أنبوب.']),
    c(['Sulfur', 'الكبريت'], ['Recovered from sour gas.', 'يُستخلص من الغاز الحامض.'], ['Hydrogen sulfide removed from the gas is turned into solid sulfur, which is sold.', 'يتحول كبريتيد الهيدروجين المزال من الغاز إلى كبريت صلب يباع.']),
    c(['Transport and storage', 'النقل والتخزين'], ['The midstream\'s real service: moving and holding product.', 'الخدمة الحقيقية للقطاع الأوسط: نقل المنتج وحفظه.'], ['Pipelines, tank farms and terminals earn their keep by moving and storing what upstream produces.', 'الأنابيب ومزارع الخزانات والمحطات تكسب قيمتها بنقل وتخزين ما ينتجه المنبع.']),
  ],
  where: [
    c(['Near the fields', 'قرب الحقول'], ['Gas plants sit close to the gas sources.', 'تقع معامل الغاز قرب مصادر الغاز.'], ['Raw gas is corrosive and wet, so it is treated close to where it is produced, then sent on clean.', 'الغاز الخام مسبب للتآكل ورطب، فيُعالج قرب مكان إنتاجه ثم يُرسل نظيفًا.']),
    c(['Across the desert and the sea', 'عبر الصحراء والبحر'], ['Pipelines with pump, compressor and valve stations along them.', 'أنابيب على امتدادها محطات ضخ وضغط وصمامات.'], ['Trunk lines run hundreds of kilometres; stations along them are often remote and unmanned.', 'تمتد الخطوط الرئيسية مئات الكيلومترات، ومحطاتها غالبًا بعيدة وبلا طاقم.']),
    c(['On the coast', 'على الساحل'], ['Tank farms, export terminals and LNG plants by the sea.', 'مزارع الخزانات ومحطات التصدير ومعامل الغاز المسال قرب البحر.'], ['Examples are Ras Tanura in Saudi Arabia, Fujairah\'s storage hub in the UAE and Ras Laffan in Qatar.', 'من الأمثلة رأس تنورة في السعودية ومركز التخزين في الفجيرة بالإمارات ورأس لفان في قطر.']),
  ],
  hist: [
    c(['1950: Tapline', '1950: خط التابلاين'], ['A crude pipeline from eastern Saudi Arabia to the Mediterranean.', 'أنبوب خام من شرق السعودية إلى البحر المتوسط.'], ['The Trans-Arabian Pipeline ran to Sidon in Lebanon, showing that crude could cross a desert by pipe instead of going round by tanker.', 'امتد خط التابلاين إلى صيدا في لبنان، وأثبت أن الخام يمكن أن يعبر الصحراء بالأنبوب بدل الالتفاف بالناقلات.']),
    c(['1964: the first LNG trade', '1964: أول تجارة غاز مسال'], ['Algeria ships LNG to the United Kingdom.', 'الجزائر تشحن الغاز المسال إلى المملكة المتحدة.'], ['From Arzew to Canvey Island: the start of shipping gas across seas.', 'من أرزيو إلى جزيرة كانفي: بداية شحن الغاز عبر البحار.']),
    c(['Late 1970s–1980s: gas instead of flares', 'أواخر السبعينيات–الثمانينيات: الغاز بدل الشعلة'], ['Saudi Arabia\'s Master Gas System gathers associated gas.', 'شبكة الغاز الرئيسية في السعودية تجمع الغاز المصاحب.'], ['Gas that was flared became fuel and feedstock for power, water and the new petrochemical cities.', 'أصبح الغاز الذي كان يُحرق وقودًا ولقيمًا للكهرباء والمياه والمدن البتروكيماوية الجديدة.']),
    c(['2006: Qatar leads LNG', '2006: قطر تتصدر الغاز المسال'], ['Qatar becomes the largest LNG exporter.', 'قطر تصبح أكبر مصدّر للغاز المسال.'], ['Ras Laffan\'s trains made the Gulf a world centre of LNG; new expansions keep adding trains.', 'جعلت خطوط رأس لفان الخليج مركزًا عالميًا للغاز المسال، والتوسعات الجديدة تضيف خطوطًا أخرى.']),
  ],
  parts: [
    c(['Gas plant', 'معمل الغاز'], ['Cleans the gas and takes the liquids out.', 'ينظف الغاز ويستخلص السوائل.'], ['Inlet separation, sweetening (amine removes H₂S and CO₂), dehydration (glycol or molecular sieve), cryogenic NGL recovery, fractionation into ethane, propane and butane, and sulfur recovery.', 'فصل الدخول، والتحلية (الأمين يزيل H₂S وCO₂)، والتجفيف (الجلايكول أو المناخل الجزيئية)، واستخلاص السوائل بالتبريد العميق، والتجزئة إلى إيثان وبروبان وبيوتان، واستخلاص الكبريت.']),
    c(['Pipelines and stations', 'الأنابيب والمحطات'], ['Pumps push liquids; compressors push gas.', 'المضخات تدفع السوائل، والضواغط تدفع الغاز.'], ['Along the line: pump or compressor stations, block valve stations that isolate sections, pig launchers and receivers for cleaning and inspection, and metering at custody transfer.', 'على امتداد الخط: محطات ضخ أو ضغط، ومحطات صمامات تعزل المقاطع، ومطلقات ومستقبلات الكاشط للتنظيف والفحص، والعدادات عند نقل الملكية.']),
    c(['Tank farm', 'مزرعة الخزانات'], ['Large tanks hold crude and products.', 'خزانات كبيرة تحفظ الخام والمنتجات.'], ['Floating-roof tanks limit vapour for crude; spheres hold LPG under pressure; transfer pumps, mixers and motorised valves move the product in and out.', 'الخزانات ذات السقف العائم تحد الأبخرة للخام، والكرات تحفظ الغاز المسال تحت الضغط، ومضخات النقل والخلاطات والصمامات الكهربائية تحرك المنتج دخولًا وخروجًا.']),
    c(['Export terminal', 'محطة التصدير'], ['Where tankers load.', 'حيث تُحمّل الناقلات.'], ['Jetties with loading arms, or single point moorings offshore; loading pumps and metering decide how fast and how much.', 'أرصفة بأذرع تحميل، أو مراسٍ أحادية في البحر، ومضخات التحميل والعدادات تحدد السرعة والكمية.']),
    c(['LNG plant', 'معمل الغاز المسال'], ['Pre-treats, cools and stores gas as a liquid.', 'يعالج الغاز مسبقًا ويبرده ويخزنه سائلًا.'], ['Each liquefaction train has large refrigerant compressors; the LNG is held in insulated full-containment tanks and loaded at a dedicated jetty.', 'لكل خط تسييل ضواغط تبريد كبيرة، ويُحفظ الغاز المسال في خزانات معزولة كاملة الاحتواء ويُحمّل من رصيف مخصص.']),
  ],
  link: [
    c(['Field gas', 'غاز الحقل'], ['Raw, wet, often sour gas from GOSPs and gas wells.', 'غاز خام رطب وغالبًا حامض من معامل الفصل وآبار الغاز.'], ['It is gathered by pipeline to the gas plant.', 'يُجمع بالأنابيب إلى معمل الغاز.']),
    c(['Gas plant', 'معمل الغاز'], ['Sales gas, NGLs and sulfur come out.', 'يخرج غاز البيع والسوائل والكبريت.'], ['Clean gas goes to the grid; liquids go to fractionation.', 'يذهب الغاز النظيف إلى الشبكة، والسوائل إلى التجزئة.']),
    c(['Pipelines', 'الأنابيب'], ['Gas and crude move to customers and the coast.', 'ينتقل الغاز والخام إلى العملاء والساحل.'], ['Stations keep the pressure up along the way.', 'تحافظ المحطات على الضغط على طول الطريق.']),
    c(['Tank farm', 'مزرعة الخزانات'], ['Product waits for a ship or a refinery.', 'ينتظر المنتج سفينة أو مصفاة.'], ['Storage evens out the difference between steady production and batch loading.', 'يوازن التخزين بين الإنتاج المستمر والتحميل على دفعات.']),
    c(['Terminal or LNG plant', 'المحطة أو معمل الغاز المسال'], ['Product leaves by ship.', 'يغادر المنتج بالسفن.'], ['Crude and products load at jetties; gas leaves as LNG.', 'يُحمّل الخام والمنتجات من الأرصفة، ويغادر الغاز سائلًا.']),
  ],
  serve: [
    c(['Power and water', 'الكهرباء والمياه'], ['Sales gas fuels the grid and desalination.', 'غاز البيع يشغّل الشبكة والتحلية.'], ['Most Gulf power and water plants burn gas delivered by midstream pipelines.', 'معظم محطات الكهرباء والمياه في الخليج تحرق غازًا توصله أنابيب القطاع الأوسط.']),
    c(['Petrochemicals', 'البتروكيماويات'], ['Ethane and NGLs feed crackers.', 'الإيثان والسوائل تغذي وحدات التكسير.'], ['The petrochemical cities exist because the gas plants supply cheap feedstock.', 'المدن البتروكيماوية قائمة لأن معامل الغاز تزودها بلقيم رخيص.']),
    c(['World markets', 'الأسواق العالمية'], ['Crude, products and LNG are exported.', 'يُصدّر الخام والمنتجات والغاز المسال.'], ['Terminals and LNG plants connect the region to Asia and Europe.', 'تربط المحطات ومعامل الغاز المسال المنطقة بآسيا وأوروبا.']),
  ],
  tech: [
    c(['Remote, unmanned stations', 'محطات بعيدة بلا طاقم'], ['Valve and metering stations run from a central control room.', 'محطات الصمامات والعدادات تُدار من غرفة تحكم مركزية.'], ['They require solar power, Ex enclosures for RTUs and telecom, low-power lighting and robust materials for heat and sand.', 'تتطلب طاقة شمسية وأغلفة Ex لوحدات RTU والاتصالات، وإنارة منخفضة القدرة، ومواد تتحمل الحرارة والرمل.']),
    c(['Leak detection by fibre optics', 'كشف التسرب بالألياف الضوئية'], ['A fibre along the pipe senses leaks and intrusions.', 'ليف بمحاذاة الأنبوب يستشعر التسرب والتعدي.'], ['It adds interrogator shelters and field junction boxes along the route.', 'يضيف مآوي لأجهزة القراءة وصناديق توصيل ميدانية على المسار.']),
    c(['Electric drives for compressors', 'محركات كهربائية للضواغط'], ['Large motors replacing gas turbines.', 'محركات كبيرة بدل التوربينات الغازية.'], ['They require medium-voltage drives, substations and more Ex auxiliaries around the compressor house.', 'تتطلب محوّلات سرعة جهد متوسط ومحطات فرعية ومعدات Ex مساعدة أكثر حول بيت الضواغط.']),
    c(['Hydrogen and CO₂ pipelines', 'أنابيب الهيدروجين وثاني أكسيد الكربون'], ['New gases for a lower-carbon system.', 'غازات جديدة لمنظومة أقل كربونًا.'], ['Hydrogen is gas group IIC, so equipment near it must be IIC-rated; CO₂ is not flammable but needs its own detection and safety design.', 'الهيدروجين من مجموعة الغاز IIC، فيجب أن تكون المعدات القريبة منه مصنّفة IIC؛ وثاني أكسيد الكربون غير قابل للاشتعال لكنه يحتاج تصميم كشف وسلامة خاصًا.']),
  ],
}

const DOWN: Subject = {
  id: 'down', n: ['Downstream', 'المصب'], facs: ['refinery', 'petchem'],
  lead: ['Downstream turns crude and gas into the fuels and chemicals people buy, then stores and ships them.', 'المصب يحوّل الخام والغاز إلى الوقود والكيماويات التي يشتريها الناس، ثم يخزنها ويشحنها.'],
  out: [
    c(['Fuels', 'الوقود'], ['Petrol, diesel, jet fuel, LPG and fuel oil.', 'البنزين والديزل ووقود الطائرات والغاز المسال وزيت الوقود.'], ['A refinery splits crude by boiling point and converts the heavy part into lighter, more valuable fuels.', 'تفصل المصفاة الخام حسب درجة الغليان وتحوّل الجزء الثقيل إلى وقود أخف وأعلى قيمة.']),
    c(['Petrochemicals', 'البتروكيماويات'], ['Ethylene, propylene and aromatics, then plastics.', 'الإيثيلين والبروبيلين والعطريات، ثم البلاستيك.'], ['Crackers break ethane or naphtha into building blocks that polymer plants turn into pellets for manufacturing.', 'تكسّر وحدات التكسير الإيثان أو النافثا إلى مكونات أساسية تحولها مصانع البوليمر إلى حبيبات للتصنيع.']),
    c(['By-products', 'المنتجات الثانوية'], ['Sulfur, petroleum coke, asphalt and base oils.', 'الكبريت وفحم البترول والإسفلت والزيوت الأساسية.'], ['Even the bottom of the barrel is sold.', 'حتى قاع البرميل يُباع.']),
  ],
  where: [
    c(['Near ports and demand', 'قرب الموانئ والطلب'], ['Crude comes in and products go out by sea and pipeline.', 'يصل الخام ويخرج المنتج بحرًا وبالأنابيب.'], ['Refineries sit on the coast or near cities they supply.', 'تقع المصافي على الساحل أو قرب المدن التي تزودها.']),
    c(['The Gulf\'s industrial cities', 'المدن الصناعية في الخليج'], ['Jubail, Yanbu, Ras Tanura, Ruwais, Al-Zour and more.', 'الجبيل وينبع ورأس تنورة والرويس والزور وغيرها.'], ['Refineries and petrochemical complexes are grouped with shared utilities, ports and pipelines.', 'تتجمع المصافي والمجمعات البتروكيماوية مع مرافق وموانئ وأنابيب مشتركة.']),
  ],
  hist: [
    c(['1850s–1860s: refining kerosene', 'خمسينيات–ستينيات القرن 19: تكرير الكيروسين'], ['The first refineries are simple stills.', 'أوائل المصافي أجهزة تقطير بسيطة.'], ['Kerosene for lamps was the product; petrol was waste.', 'كان الكيروسين للمصابيح هو المنتج، والبنزين نفاية.']),
    c(['1913: thermal cracking', '1913: التكسير الحراري'], ['Heat and pressure make more petrol from each barrel.', 'الحرارة والضغط يعطيان بنزينًا أكثر من كل برميل.'], ['Demand from cars made conversion worth doing.', 'جعل الطلب من السيارات التحويل مجديًا.']),
    c(['Late 1930s: catalytic cracking', 'أواخر الثلاثينيات: التكسير الحفزي'], ['Catalysts give better petrol at lower pressure.', 'المحفزات تعطي بنزينًا أفضل بضغط أقل.'], ['Fluid catalytic cracking is still the workhorse of many refineries.', 'ما زال التكسير الحفزي المميع عماد كثير من المصافي.']),
    c(['1912–1976: refining in the Gulf', '1912–1976: التكرير في الخليج'], ['Abadan 1912, Bahrain 1936, Ras Tanura 1945, SABIC 1976.', 'عبادان 1912، البحرين 1936، رأس تنورة 1945، سابك 1976.'], ['From early export refineries to integrated petrochemical cities built on the region\'s gas.', 'من مصافي التصدير الأولى إلى مدن بتروكيماوية متكاملة قائمة على غاز المنطقة.']),
  ],
  parts: [
    c(['Crude distillation', 'تقطير الخام'], ['Splits crude by boiling point.', 'يفصل الخام حسب درجة الغليان.'], ['A furnace heats the crude; the atmospheric column separates gas, naphtha, kerosene and diesel; the vacuum column splits the heavy residue further.', 'يسخّن فرن الخام، ويفصل العمود الجوي الغاز والنافثا والكيروسين والديزل، ويقسم العمود الفراغي المتبقي الثقيل أكثر.']),
    c(['Conversion units', 'وحدات التحويل'], ['FCC, hydrocracker and coker upgrade heavy oil.', 'التكسير الحفزي والهيدروجيني والتفحيم ترفع قيمة الزيت الثقيل.'], ['They break big molecules into petrol and diesel; hydrocrackers use hydrogen at high pressure.', 'تكسّر الجزيئات الكبيرة إلى بنزين وديزل، وتستخدم وحدات التكسير الهيدروجيني الهيدروجين بضغط عالٍ.']),
    c(['Treating and sulfur recovery', 'المعالجة واستخلاص الكبريت'], ['Hydrotreaters take sulfur out of fuels.', 'وحدات المعالجة الهيدروجينية تزيل الكبريت من الوقود.'], ['The sulfur leaves as H₂S and is turned into solid sulfur in a sulfur recovery unit.', 'يخرج الكبريت كبريتيد هيدروجين ويتحول إلى كبريت صلب في وحدة استخلاص الكبريت.']),
    c(['Reforming and blending', 'التهذيب والخلط'], ['Raise octane, then mix to specification.', 'رفع الأوكتان ثم الخلط حسب المواصفة.'], ['The reformer also produces hydrogen for the treaters; blending tanks make each grade.', 'ينتج المهذّب أيضًا الهيدروجين لوحدات المعالجة، وتصنع خزانات الخلط كل درجة.']),
    c(['Tankage, loading and utilities', 'الخزانات والتحميل والمرافق'], ['Storage, truck and ship loading, steam, power, flare.', 'التخزين وتحميل الشاحنات والسفن والبخار والكهرباء والشعلة.'], ['Utilities keep every unit running; loading bays and jetties send products out.', 'المرافق تبقي كل وحدة عاملة، وأرصفة التحميل ترسل المنتجات.']),
    c(['Petrochemical units', 'وحدات البتروكيماويات'], ['Steam crackers and polymer plants.', 'وحدات التكسير البخاري ومصانع البوليمر.'], ['Crackers run at high temperature; polymer plants are full of motors, conveyors and silos with dust zones.', 'تعمل وحدات التكسير بحرارة عالية، ومصانع البوليمر مليئة بالمحركات والسيور والصوامع ذات مناطق الغبار.']),
  ],
  link: [
    c(['Crude tanks', 'خزانات الخام'], ['Crude arrives by pipeline or ship.', 'يصل الخام بالأنبوب أو السفينة.'], ['Tanks feed the refinery at a steady rate.', 'تغذي الخزانات المصفاة بمعدل ثابت.']),
    c(['Distillation', 'التقطير'], ['Crude split into cuts.', 'ينقسم الخام إلى مقاطع.'], ['Each cut goes to the unit that upgrades it.', 'يذهب كل مقطع إلى الوحدة التي ترفع قيمته.']),
    c(['Conversion and treating', 'التحويل والمعالجة'], ['Heavy cuts cracked; sulfur removed.', 'تُكسّر المقاطع الثقيلة ويُزال الكبريت.'], ['Hydrogen and steam come from the utilities.', 'يأتي الهيدروجين والبخار من المرافق.']),
    c(['Blending and product tanks', 'الخلط وخزانات المنتجات'], ['Fuels made to grade.', 'يُصنع الوقود حسب الدرجة.'], ['Each grade is certified before it leaves.', 'تُعتمد كل درجة قبل خروجها.']),
    c(['Loading and pipelines out', 'التحميل والأنابيب للخارج'], ['Trucks, ships and pipelines take products away; naphtha and gas to petrochemicals.', 'الشاحنات والسفن والأنابيب تنقل المنتجات، والنافثا والغاز إلى البتروكيماويات.'], ['The petrochemical complex next door turns the light streams into plastics.', 'المجمع البتروكيماوي المجاور يحول التيارات الخفيفة إلى بلاستيك.']),
  ],
  serve: [
    c(['Fuel for the country', 'وقود للبلد'], ['Petrol stations, airports, power plants.', 'محطات الوقود والمطارات ومحطات الكهرباء.'], ['Truck loading and product pipelines feed distribution depots across the country.', 'تحميل الشاحنات وأنابيب المنتجات يغذيان مستودعات التوزيع في أنحاء البلد.']),
    c(['Export of products', 'تصدير المنتجات'], ['Refined products earn more than crude.', 'المنتجات المكررة تكسب أكثر من الخام.'], ['Coastal refineries ship diesel, jet fuel and naphtha abroad.', 'تشحن المصافي الساحلية الديزل ووقود الطائرات والنافثا للخارج.']),
    c(['Industry and manufacturing', 'الصناعة والتصنيع'], ['Plastics and chemicals feed factories.', 'البلاستيك والكيماويات تغذي المصانع.'], ['Polymer pellets go to packaging, pipes, cars and construction.', 'تذهب حبيبات البوليمر إلى التغليف والأنابيب والسيارات والبناء.']),
  ],
  tech: [
    c(['Hydrogen units', 'وحدات الهيدروجين'], ['More hydrogen for cleaner fuels, and blue or green hydrogen.', 'هيدروجين أكثر لوقود أنظف، وهيدروجين أزرق أو أخضر.'], ['Hydrogen is IIC and T1: equipment around it must be IIC-rated, which narrows the choice of enclosures and glands.', 'الهيدروجين من IIC وT1: يجب أن تكون المعدات حوله مصنّفة IIC، ما يضيّق اختيار الأغلفة والجلندات.']),
    c(['Crude-to-chemicals', 'من الخام إلى الكيماويات'], ['Refineries built to make chemicals more than fuels.', 'مصافٍ مصممة لإنتاج الكيماويات أكثر من الوقود.'], ['More cracking and polymer units mean more motors, more conveyors and more dust zones (Ex t products).', 'وحدات تكسير وبوليمر أكثر تعني محركات وسيورًا ومناطق غبار أكثر (منتجات Ex t).']),
    c(['Digital twins and advanced control', 'التوائم الرقمية والتحكم المتقدم'], ['Units optimised by models and analytics.', 'تحسين الوحدات بالنماذج والتحليلات.'], ['They require more instruments and smart field devices, wired through instrument junction boxes or Ethernet-APL.', 'تتطلب أجهزة أكثر وأجهزة ميدانية ذكية موصولة عبر صناديق توصيل الأجهزة أو Ethernet-APL.']),
    c(['Electrification and LED retrofits', 'الكهربة واستبدال الإنارة بـLED'], ['Electric heaters and drives; old lighting replaced.', 'سخانات ومحوّلات كهربائية واستبدال الإنارة القديمة.'], ['Retrofit programmes replace thousands of fittings with Ex LED, a large repeat opportunity in existing plants.', 'برامج الاستبدال تغيّر آلاف الوحدات بإنارة Ex LED، وهي فرصة متكررة كبيرة في المصانع القائمة.']),
  ],
}

const ETO: Subject = {
  id: 'eto', n: ['ETO products', 'منتجات ETO'], items: ['lcs', 'esd', 'cs', 'jb', 'db', 'sock'],
  lead: ['Engineered-to-order control and distribution equipment for hazardous areas: built for each project from certified parts.', 'معدات تحكم وتوزيع مصممة حسب الطلب للمناطق الخطرة: تُبنى لكل مشروع من أجزاء معتمدة.'],
  out: [
    c(['Safe local control', 'تحكم محلي آمن'], ['Operators start, stop and isolate machines beside them.', 'يشغّل المشغلون الآلات ويوقفونها ويعزلونها بجانبها.'], ['A local control station or control panel puts the controls where the operator can see the machine, in the hazardous area, without becoming a source of ignition.', 'تضع محطة التحكم المحلية أو لوحة التحكم الأزرار حيث يرى المشغل الآلة، داخل المنطقة الخطرة، دون أن تصبح مصدر اشتعال.']),
    c(['Safe distribution and connection', 'توزيع وتوصيل آمن'], ['Power for lighting and sockets; cables joined in the field.', 'كهرباء للإنارة والمقابس، ووصل الكابلات في الموقع.'], ['Ex distribution boards feed the area\'s circuits; junction boxes join and split cables, all certified for the zone.', 'تغذي لوحات توزيع Ex دوائر المنطقة، وتوصل صناديق التوصيل الكابلات وتفرّعها، وكلها معتمدة للنطاق.']),
    c(['Emergency shutdown at hand', 'إيقاف طارئ في المتناول'], ['Red stations on escape routes and platform edges.', 'محطات حمراء على طرق الهروب وحواف المنصات.'], ['They trip the process or an area through the shutdown system.', 'تفصل العملية أو المنطقة عبر نظام الإيقاف.']),
  ],
  where: [
    c(['Beside every motor', 'بجانب كل محرك'], ['One local control station per motor in the field.', 'محطة تحكم محلية لكل محرك في الموقع.'], ['Pumps, compressors, fans, mixers and conveyors each get one.', 'لكل مضخة وضاغط ومروحة وخلاط وسير واحدة.']),
    c(['On every skid and area', 'على كل وحدة ومنطقة'], ['Junction boxes on skids; a DB per area; sockets every 30–50 m.', 'صناديق توصيل على الوحدات، ولوحة لكل منطقة، ومقابس كل 30–50 م.'], ['The layout and the cable schedule decide the exact numbers.', 'المخطط وجدول الكابلات يحددان الأعداد الدقيقة.']),
    c(['In every segment', 'في كل قطاع'], ['From well pads to refineries and terminals.', 'من منصات الآبار إلى المصافي والمحطات.'], ['The more motors and platforms a facility has, the more it needs.', 'كلما زادت محركات المنشأة ومنصاتها زادت حاجتها.']),
  ],
  hist: [
    c(['Early 1900s: flameproof enclosures', 'أوائل القرن العشرين: الأغلفة المقاومة للهب'], ['Born in coal mines to stop explosions spreading.', 'وُلدت في مناجم الفحم لمنع انتشار الانفجار.'], ['A strong box with tight flame paths lets an internal explosion cool before it escapes.', 'صندوق متين بممرات لهب ضيقة يسمح للانفجار الداخلي أن يبرد قبل خروجه.']),
    c(['IEC 60079: one family of standards', 'IEC 60079: عائلة معايير واحدة'], ['Each protection type gets its own part.', 'لكل نوع حماية جزء خاص.'], ['Ex d, Ex e, Ex i and the others are defined in parts of IEC 60079, used worldwide.', 'تُعرّف Ex d وEx e وEx i وغيرها في أجزاء IEC 60079 المستخدمة عالميًا.']),
    c(['1996 and 2003: IECEx and ATEX', '1996 و2003: IECEx وATEX'], ['International and European certification schemes.', 'نظاما الاعتماد الدولي والأوروبي.'], ['IECEx started in 1996; ATEX became mandatory in Europe in 2003. Gulf projects usually ask for IECEx and often ATEX too.', 'بدأ IECEx عام 1996، وأصبح ATEX إلزاميًا في أوروبا عام 2003. وتطلب مشاريع الخليج عادة IECEx وغالبًا ATEX أيضًا.']),
  ],
  parts: [
    c(['Enclosure', 'الغلاف'], ['GRP, stainless 316L or aluminium box.', 'صندوق من GRP أو ستانلس 316L أو ألمنيوم.'], ['An Ex e enclosure is sealed (IP66) and stops sparks and hot spots; an Ex d enclosure contains an explosion. The size is chosen from the components and the cable entries.', 'غلاف Ex e محكم (IP66) ويمنع الشرر والنقاط الساخنة، وغلاف Ex d يحتوي الانفجار. ويُختار المقاس حسب المكونات ومداخل الكابلات.']),
    c(['Operators and indicators', 'المشغّلات والمؤشرات'], ['Pushbuttons, selectors, lamps, meters.', 'أزرار ومفاتيح اختيار ولمبات وعدادات.'], ['Each is a small certified Ex d or Ex e component, so it can sit in an Ex e enclosure; contacts switch inside their own flameproof chamber.', 'كل منها مكوّن صغير معتمد Ex d أو Ex e فيمكن تركيبه في غلاف Ex e، وتتحول التلامسات داخل حجرة مقاومة للهب خاصة بها.']),
    c(['Terminals and wiring', 'الأطراف والأسلاك'], ['Ex e terminals with rules for spacing and size.', 'أطراف Ex e بقواعد للمسافات والمقاسات.'], ['The number of terminals and the wire sizes decide the space and the heat inside.', 'عدد الأطراف ومقاسات الأسلاك تحدد المساحة والحرارة الداخلية.']),
    c(['Breakers', 'القواطع'], ['Encapsulated MCBs and RCBOs inside Ex DBs.', 'قواطع MCB وRCBO مغلفة داخل لوحات Ex.'], ['The switching part is sealed in its own Ex d chamber, so the board can be Ex e.', 'جزء الفصل مغلق في حجرة Ex d خاصة، فتكون اللوحة Ex e.']),
    c(['Cable entries and accessories', 'مداخل الكابلات والملحقات'], ['Certified glands, stoppers, breathers and drains.', 'جلندات وسدادات ومنافس ومصارف معتمدة.'], ['Every hole needs a certified gland or stopper of the right type; breathers stop condensation.', 'يحتاج كل ثقب جلندًا أو سدادة معتمدة من النوع الصحيح، وتمنع المنافس التكثف.']),
    c(['Marking and certificate', 'العلامة والشهادة'], ['The label and the certificate make it legal to install.', 'اللوحة والشهادة تجعلان التركيب قانونيًا.'], ['The marking shows protection type, gas group, T-class and EPL; the certificate covers the assembly.', 'تُظهر العلامة نوع الحماية ومجموعة الغاز وفئة الحرارة ومستوى الحماية، وتغطي الشهادة التجميعة.']),
  ],
  link: [
    c(['Substation MCC', 'مركز التحكم بالمحركات'], ['The starter for each motor, in the safe area.', 'مشغّل كل محرك في المنطقة الآمنة.'], ['It sends power out and takes control signals back.', 'يرسل الكهرباء ويستقبل إشارات التحكم.']),
    c(['Cable on tray', 'الكابل على الحامل'], ['Power and control cables run on the rack.', 'تمتد كابلات القدرة والتحكم على الرف.'], ['They enter each device through certified glands.', 'تدخل كل جهاز عبر جلندات معتمدة.']),
    c(['Junction box (where needed)', 'صندوق التوصيل (عند الحاجة)'], ['Joins or splits cables in the field.', 'يوصل الكابلات أو يفرّعها في الموقع.'], ['Used for long runs, motor terminations and loop wiring.', 'يُستخدم للمسارات الطويلة ونهايات المحركات والتوصيل الحلقي.']),
    c(['Local control station', 'محطة التحكم المحلية'], ['Beside the motor: start, stop, lock-off.', 'بجانب المحرك: تشغيل وإيقاف وقفل.'], ['Its contacts are wired back into the MCC control circuit.', 'تُوصل تلامساتها إلى دائرة تحكم المركز.']),
    c(['Motor and area loads', 'المحرك وأحمال المنطقة'], ['The machine runs; the DB feeds lights and sockets around it.', 'تعمل الآلة، وتغذي اللوحة الإنارة والمقابس حولها.'], ['Each area DB is fed from the substation board.', 'تُغذى لوحة كل منطقة من لوحة المحطة الفرعية.']),
  ],
  serve: [
    c(['Operations', 'التشغيل'], ['Local control and isolation for every machine.', 'تحكم وعزل محلي لكل آلة.'], ['Operators test and start machines where they can see them.', 'يختبر المشغلون الآلات ويشغلونها حيث يرونها.']),
    c(['Maintenance', 'الصيانة'], ['Sockets for tools, lock-off for safe work.', 'مقابس للأدوات وقفل للعمل الآمن.'], ['Interlocked sockets and lockable stops make maintenance safe.', 'المقابس المتشابكة والإيقاف القابل للقفل تجعل الصيانة آمنة.']),
    c(['Safety', 'السلامة'], ['Emergency stops and certified equipment.', 'إيقاف طارئ ومعدات معتمدة.'], ['Every certified box is one less source of ignition.', 'كل صندوق معتمد هو مصدر اشتعال أقل.']),
  ],
  tech: [
    c(['Networked stations', 'محطات متصلة بالشبكة'], ['Fieldbus and Ethernet to the control system.', 'شبكات ميدانية وEthernet إلى نظام التحكم.'], ['They require certified communication modules and fewer, smarter cables.', 'تتطلب وحدات اتصال معتمدة وكابلات أقل وأذكى.']),
    c(['Corrosion-proof materials', 'مواد مقاومة للتآكل'], ['GRP and 316L for coast and offshore.', 'GRP و316L للساحل والبحر.'], ['They require UV-stable GRP and stainless hardware for desert sun and salt air.', 'تتطلب GRP مستقرًا للأشعة فوق البنفسجية ومعادن ستانلس لشمس الصحراء والهواء المالح.']),
    c(['Modular certified components', 'مكونات معتمدة معيارية'], ['Build any layout from certified parts.', 'بناء أي ترتيب من أجزاء معتمدة.'], ['Faster engineering, but each combination must stay within the certificate (sizes, heat, spacing).', 'هندسة أسرع، لكن يجب أن يبقى كل تركيب ضمن الشهادة (المقاسات والحرارة والمسافات).']),
  ],
}

const TRAY: Subject = {
  id: 'tray', n: ['Cable tray', 'حوامل الكابلات'], items: ['tray'],
  lead: ['Cable tray and ladder carry and protect the cables that connect every piece of equipment on a site.', 'حوامل وسلالم الكابلات تحمل وتحمي الكابلات التي تربط كل معدات الموقع.'],
  out: [
    c(['A route for every cable', 'مسار لكل كابل'], ['Power, control and instrument cables held in order.', 'كابلات القدرة والتحكم والأجهزة مرتبة.'], ['Tray keeps cables supported, ventilated and separated by type, so they can be added and replaced over the plant\'s life.', 'يحفظ الحامل الكابلات مدعومة ومهوّاة ومفصولة حسب النوع، لتُضاف وتُستبدل طوال عمر المصنع.']),
    c(['Protection and earthing', 'الحماية والتأريض'], ['Mechanical protection; often part of the earthing.', 'حماية ميكانيكية، وغالبًا جزء من التأريض.'], ['Covers protect from sun and falling objects; continuous metal tray is bonded to earth.', 'تحمي الأغطية من الشمس والأجسام الساقطة، ويُربط الحامل المعدني المستمر بالأرض.']),
  ],
  where: [
    c(['Pipe racks', 'رفوف الأنابيب'], ['The main highways across a plant.', 'الطرق الرئيسية عبر المصنع.'], ['Wide ladder runs on the rack carry hundreds of cables between the substation and the units.', 'تحمل مسارات السلالم العريضة على الرف مئات الكابلات بين المحطة الفرعية والوحدات.']),
    c(['Inside units and buildings', 'داخل الوحدات والمباني'], ['Branches and drops to each piece of equipment.', 'فروع ونزولات إلى كل معدة.'], ['Smaller trays and channels leave the rack and drop to motors, stations and boxes; in buildings they run under floors and in cable rooms.', 'تخرج حوامل وقنوات أصغر من الرف وتنزل إلى المحركات والمحطات والصناديق، وفي المباني تمتد تحت الأرضيات وفي غرف الكابلات.']),
    c(['Offshore and coastal', 'البحر والساحل'], ['Stainless or GRP instead of galvanised steel.', 'ستانلس أو GRP بدل الحديد المجلفن.'], ['Salt air corrodes galvanised steel quickly, so material choice follows the environment.', 'الهواء المالح يآكل الحديد المجلفن بسرعة، فيتبع اختيار المادة البيئة.']),
  ],
  hist: [
    c(['From conduit to tray', 'من الأنابيب إلى الحوامل'], ['As cable numbers grew, open tray replaced many conduit runs.', 'مع ازدياد الكابلات حلت الحوامل المفتوحة محل كثير من الأنابيب.'], ['Tray is quicker to install, easier to change and cools cables better.', 'الحامل أسرع تركيبًا وأسهل تعديلًا ويبرّد الكابلات أفضل.']),
    c(['Standards for load and safety', 'معايير الحمل والسلامة'], ['NEMA VE 1 in North America; IEC 61537 internationally.', 'NEMA VE 1 في أمريكا الشمالية، وIEC 61537 دوليًا.'], ['They define load tests, spans, deflection and electrical continuity, and the NEC sets installation rules.', 'تعرّف اختبارات الحمل والبحور والانحناء والاستمرارية الكهربائية، ويضع NEC قواعد التركيب.']),
  ],
  parts: [
    c(['Straight sections', 'المقاطع المستقيمة'], ['Ladder, perforated, solid, wire mesh, channel.', 'سلّمي ومثقّب ومصمت وشبكي وقناة.'], ['Ladder is for heavy power runs and long spans; perforated for control and instrument; wire mesh for light loads; channel for single drops.', 'السلّمي لمسارات القدرة الثقيلة والبحور الطويلة، والمثقّب للتحكم والأجهزة، والشبكي للأحمال الخفيفة، والقناة للنزولات المفردة.']),
    c(['Fittings', 'الملحقات'], ['Bends, tees, crosses, reducers, risers.', 'أكواع وتفرعات وصلبان ومخفضات ومرتفعات.'], ['They change direction and level with the bending radius the cables need.', 'تغيّر الاتجاه والمستوى بنصف قطر الانحناء الذي تحتاجه الكابلات.']),
    c(['Supports', 'الدعامات'], ['Brackets, cantilever arms, hangers, trapezes.', 'كوابيل وأذرع وعلّاقات وأراجيح.'], ['The span between supports and the load class decide the tray size.', 'المسافة بين الدعامات وفئة الحمل تحددان مقاس الحامل.']),
    c(['Covers, splices and earthing', 'الأغطية والوصلات والتأريض'], ['Accessories that complete the system.', 'ملحقات تكمل المنظومة.'], ['Splice plates keep the run continuous; bonding jumpers and earth clamps keep it earthed.', 'ألواح الوصل تبقي المسار مستمرًا، وأسلاك الربط ومشابك التأريض تبقيه مؤرضًا.']),
    c(['Materials and finishes', 'المواد والتشطيبات'], ['HDG steel, stainless 316L, aluminium, GRP.', 'حديد مجلفن بالغمس، وستانلس 316L، وألمنيوم، وGRP.'], ['Chosen for the corrosion, the load and the fire requirements of the area.', 'تُختار حسب التآكل والحمل ومتطلبات الحريق في المنطقة.']),
  ],
  link: [
    c(['Substation', 'المحطة الفرعية'], ['Cables start at the switchboards and MCCs.', 'تبدأ الكابلات من اللوحات ومراكز المحركات.'], ['Trays leave the cable room or basement.', 'تخرج الحوامل من غرفة الكابلات أو القبو.']),
    c(['Main rack run', 'المسار الرئيسي على الرف'], ['Wide ladder along the pipe rack.', 'سلّم عريض على رف الأنابيب.'], ['Power and instrument trays at separate levels.', 'حوامل القدرة والأجهزة على مستويات منفصلة.']),
    c(['Branch into the unit', 'التفرع إلى الوحدة'], ['Tees and risers lead into each area.', 'التفرعات والمرتفعات تقود إلى كل منطقة.'], ['Smaller trays follow the equipment layout.', 'حوامل أصغر تتبع ترتيب المعدات.']),
    c(['Drop to equipment', 'النزول إلى المعدة'], ['Channel or conduit to the last metres.', 'قناة أو أنبوب للأمتار الأخيرة.'], ['The cable enters the device through a certified gland.', 'يدخل الكابل الجهاز عبر جلند معتمد.']),
  ],
  serve: [
    c(['Every other product', 'كل منتج آخر'], ['Each motor, station, box and light needs a cable route.', 'كل محرك ومحطة وصندوق وإنارة يحتاج مسار كابل.'], ['Tray quantities rise with the number of devices and the distance to the substation.', 'تزداد كميات الحوامل مع عدد الأجهزة والمسافة إلى المحطة الفرعية.']),
    c(['Expansions and maintenance', 'التوسعات والصيانة'], ['Spare capacity carries tomorrow\'s cables.', 'السعة الاحتياطية تحمل كابلات الغد.'], ['Designs leave spare space (often 20–25%) for future cables.', 'تترك التصاميم سعة احتياطية (غالبًا 20–25%) لكابلات المستقبل.']),
  ],
  tech: [
    c(['GRP and stainless systems', 'منظومات GRP والستانلس'], ['Longer life in corrosive areas.', 'عمر أطول في المناطق المسببة للتآكل.'], ['They require tested load data for the material, since GRP and stainless spans differ from steel.', 'تتطلب بيانات حمل مختبرة للمادة، لأن بحور GRP والستانلس تختلف عن الحديد.']),
    c(['3D design and cable routing software', 'التصميم ثلاثي الأبعاد وبرامج توجيه الكابلات'], ['Routes and fill checked in the model.', 'المسارات والامتلاء تُفحص في النموذج.'], ['It requires catalogue data in digital form: sizes, fittings, part numbers.', 'يتطلب بيانات الكتالوج رقميًا: المقاسات والملحقات وأرقام القطع.']),
    c(['Fire-rated routes', 'مسارات مقاومة للحريق'], ['Circuits that must survive a fire.', 'دوائر يجب أن تصمد في الحريق.'], ['They require tested support systems for circuit integrity, closer spans and specific fixings.', 'تتطلب منظومات دعم مختبرة لسلامة الدائرة، وبحورًا أقصر وتثبيتات خاصة.']),
  ],
}

const EX: Subject = {
  id: 'ex', n: ['Ex products', 'منتجات Ex'], items: ['light', 'flood', 'emlt', 'sock', 'jb', 'ijb', 'gland', 'mac', 'pa'],
  lead: ['The everyday electrical products of a hazardous area, lighting, sockets, junction boxes, glands, call points and speakers, each built so it cannot ignite the gas or dust around it.', 'المنتجات الكهربائية اليومية في المنطقة الخطرة: الإنارة والمقابس وصناديق التوصيل والجلندات ونقاط النداء والسماعات، وكل منها مصمم بحيث لا يشعل الغاز أو الغبار حوله.'],
  out: [
    c(['Light', 'الإنارة'], ['Safe work and safe escape, day and night.', 'عمل آمن وهروب آمن ليلًا ونهارًا.'], ['Area lighting, floodlights and emergency lighting keep platforms, stairs and escape routes visible.', 'إنارة المناطق والكشافات وإنارة الطوارئ تبقي المنصات والسلالم وطرق الهروب مرئية.']),
    c(['Power and connection', 'القدرة والتوصيل'], ['Sockets for tools; boxes and glands to connect cables.', 'مقابس للأدوات، وصناديق وجلندات لتوصيل الكابلات.'], ['Every cable into a hazardous area ends in a certified box or device through a certified gland.', 'كل كابل يدخل منطقة خطرة ينتهي في صندوق أو جهاز معتمد عبر جلند معتمد.']),
    c(['Alarm and communication', 'الإنذار والاتصال'], ['Call points and loudspeakers.', 'نقاط النداء والسماعات.'], ['People raise the alarm and hear instructions anywhere on site.', 'يطلق الناس الإنذار ويسمعون التعليمات في أي مكان بالموقع.']),
  ],
  where: [
    c(['Every hazardous area', 'كل منطقة خطرة'], ['Zone 1 and Zone 2 around process equipment.', 'النطاق 1 والنطاق 2 حول معدات العملية.'], ['Lighting on every walkway and platform, sockets in every maintenance area, boxes on every skid.', 'إنارة على كل ممر ومنصة، ومقابس في كل منطقة صيانة، وصناديق على كل وحدة.']),
    c(['Dust areas too', 'ومناطق الغبار أيضًا'], ['Zones 21 and 22 at silos, sulfur and polymer handling.', 'النطاقان 21 و22 عند الصوامع ومناولة الكبريت والبوليمر.'], ['Dust-protected (Ex t) versions are needed there.', 'تحتاج هناك نسخًا محمية من الغبار (Ex t).']),
  ],
  hist: [
    c(['1815: the safety lamp', '1815: مصباح الأمان'], ['A metal gauze stops the flame reaching mine gas.', 'شبكة معدنية تمنع اللهب من بلوغ غاز المنجم.'], ['The same idea, cooling a flame through narrow gaps, is behind today\'s flameproof enclosures.', 'الفكرة نفسها، تبريد اللهب عبر فجوات ضيقة، وراء الأغلفة المقاومة للهب اليوم.']),
    c(['Protection types defined', 'تعريف أنواع الحماية'], ['Ex d, e, i, m, p, t in the IEC 60079 family.', 'Ex d وe وi وm وp وt في عائلة IEC 60079.'], ['Each type is a different way to avoid ignition; marking tells which one a product uses.', 'كل نوع طريقة مختلفة لتجنب الاشتعال، والعلامة تبيّن أيها يستخدم المنتج.']),
    c(['2010s: LED replaces lamps', 'العقد الثاني من القرن 21: LED يحل محل المصابيح'], ['Less power, less heat, longer life.', 'قدرة أقل وحرارة أقل وعمر أطول.'], ['LED made better T-classes easier and cut maintenance in hard-to-reach places.', 'سهّل LED فئات حرارة أفضل وقلل الصيانة في الأماكن صعبة الوصول.']),
  ],
  parts: [
    c(['Luminaires', 'وحدات الإنارة'], ['Linear, floodlight, high-bay, emergency.', 'خطية وكشافات وعالية التعليق وطوارئ.'], ['Ex eb or Ex db eb housings keep the LED driver from igniting gas; emergency versions add a certified battery.', 'أغلفة Ex eb أو Ex db eb تمنع مشغّل LED من إشعال الغاز، وتضيف نسخ الطوارئ بطارية معتمدة.']),
    c(['Sockets and plugs', 'المقابس والقوابس'], ['Interlocked so a plug is never pulled live.', 'متشابكة فلا تُسحب القابس وهو مكهرب.'], ['The switch must be off to insert or remove the plug, so no spark forms at the pins.', 'يجب أن يكون المفتاح مطفأ لإدخال القابس أو إخراجه، فلا تتكون شرارة عند الأطراف.']),
    c(['Junction boxes', 'صناديق التوصيل'], ['Ex e boxes with certified terminals; Ex i boxes for IS circuits.', 'صناديق Ex e بأطراف معتمدة، وصناديق Ex i للدوائر الآمنة ذاتيًا.'], ['Terminal count and wire size are limited by the certificate.', 'عدد الأطراف ومقاس السلك محدودان بالشهادة.']),
    c(['Cable glands', 'جلندات الكابلات'], ['Seal and hold the cable at every entry.', 'تحكم وتمسك الكابل عند كل مدخل.'], ['The gland must match the cable (armoured or not), the enclosure\'s protection type and, for some Ex d entries, needs a barrier compound.', 'يجب أن يطابق الجلند الكابل (مدرّع أو لا) ونوع حماية الغلاف، وبعض مداخل Ex d تحتاج مركب حاجز.']),
    c(['Call points and speakers', 'نقاط النداء والسماعات'], ['Ex d or Ex i alarm devices.', 'أجهزة إنذار Ex d أو Ex i.'], ['They connect to the fire alarm and PA systems in the control building.', 'تتصل بنظامي إنذار الحريق والنداء في مبنى التحكم.']),
  ],
  link: [
    c(['Area DB', 'لوحة المنطقة'], ['Feeds lighting and socket circuits.', 'تغذي دوائر الإنارة والمقابس.'], ['One board per area, fed from the substation.', 'لوحة لكل منطقة، تُغذى من المحطة الفرعية.']),
    c(['Cable and glands', 'الكابل والجلندات'], ['Circuits run on tray and enter through glands.', 'تمتد الدوائر على الحامل وتدخل عبر الجلندات.'], ['Every entry is a certified gland.', 'كل مدخل جلند معتمد.']),
    c(['Junction boxes', 'صناديق التوصيل'], ['Loop and branch the circuits.', 'تحلّق الدوائر وتفرّعها.'], ['Lighting circuits loop from fitting to fitting or through boxes.', 'تنتقل دوائر الإنارة من وحدة إلى أخرى أو عبر الصناديق.']),
    c(['Lights and sockets', 'الإنارة والمقابس'], ['The end devices people use.', 'الأجهزة النهائية التي يستخدمها الناس.'], ['Their T-class must suit the gas; their IP rating the weather.', 'يجب أن تناسب فئة حرارتها الغاز، وتصنيف IP الطقس.']),
  ],
  serve: [
    c(['Operations at night', 'التشغيل ليلًا'], ['Plants run 24 hours.', 'المصانع تعمل 24 ساعة.'], ['Without lighting no rounds, no maintenance, no loading.', 'بلا إنارة لا جولات ولا صيانة ولا تحميل.']),
    c(['Evacuation', 'الإخلاء'], ['Emergency lights, call points and PA guide people out.', 'إنارة الطوارئ ونقاط النداء والنداء العام ترشد الناس للخروج.'], ['Their duration and coverage are set by the project\'s safety study.', 'مدتها وتغطيتها تحددهما دراسة السلامة للمشروع.']),
  ],
  tech: [
    c(['LED with smart drivers', 'LED بمشغّلات ذكية'], ['Dimming, monitoring and long life.', 'تعتيم ومراقبة وعمر طويل.'], ['They require certified drivers for high ambient temperatures and surge protection on long circuits.', 'تتطلب مشغّلات معتمدة لحرارة محيطة عالية وحماية من التموجات في الدوائر الطويلة.']),
    c(['Self-testing emergency lighting', 'إنارة طوارئ ذاتية الاختبار'], ['Lithium batteries and automatic tests.', 'بطاريات ليثيوم واختبارات تلقائية.'], ['They require Ex-certified batteries and test reporting to the control room.', 'تتطلب بطاريات معتمدة Ex وتقارير اختبار إلى غرفة التحكم.']),
    c(['Ethernet-APL in hazardous areas', 'Ethernet-APL في المناطق الخطرة'], ['Two-wire Ethernet to field devices.', 'Ethernet بسلكين إلى الأجهزة الميدانية.'], ['It requires Ex i field switches and new junction box designs for intrinsically safe Ethernet.', 'يتطلب مبدّلات ميدانية Ex i وتصاميم جديدة لصناديق التوصيل للـEthernet الآمن ذاتيًا.']),
  ],
}

export const SUBJECTS: Record<SubjectId, Subject> = { up: UP, mid: MID, down: DOWN, eto: ETO, tray: TRAY, ex: EX }
