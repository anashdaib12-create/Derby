/* ===== Derby Store — English (default) / Arabic =====
   T(key) returns the text in the current language. The choice is remembered (localStorage). */
(function () {
  const D = {
    ar: {
      "nav.kits": "الأطقم", "nav.hoodies": "الهوديات", "nav.tshirts": "التيشيرتات", "nav.accessories": "الإكسسوارات", "nav.worldcup": "كأس العالم 2026", "nav.offers": "العروض", "nav.all": "كل المنتجات", "nav.about": "من نحن", "nav.contact": "تواصل معنا", "nav.help": "المساعدة", "nav.account": "طلباتي", "nav.login": "تسجيل الدخول", "nav.menu": "القائمة", "nav.closemenu": "أغلق القائمة", "kits-wc": "كأس العالم 2026", "kits-2526": "موسم 2025/26", "kits-player": "نسخة اللاعبين 2026/27", "kits-2627": "موسم 2026/27", "hoodies-special": "إصدارات خاصة", "hoodies-madrid": "ريال مدريد", "hoodies-barcelona": "برشلونة", "acc-football": "كرات القدم", "acc-cups": "الكؤوس", "tees-special": "إصدارات خاصة", "tees-barcelona": "برشلونة", "tees-madrid": "ريال مدريد", "tees-wc": "كأس العالم", "p.price": "السعر", "p.sizes": "اختر مقاسك من store-derby.com", "p.ask": "اسأل على إنستغرام", "p.nophoto": "الصورة قريباً", "p.noprice": "السعر عند الطلب", "p.view": "شاهد", "p.new": "جديد", "p.fit": "القصّة", "p.photos": "الصور", "p.extnote": "مقاسات هذا المنتج موجودة في صفحته على المتجر الحالي.", "p.asknote": "لا يوجد سعر مدرج لهذه القطعة بعد. راسل ديربي ستور وسيساعدك الفريق.", "p.players": "اختيار سريع", "h.enter": "ادخل", "h.featured": "خمسة أبواب", "h.new": "موسم جديد", "h.newp": "2026/27، نسخة اللاعبين.", "h.seekits": "شاهد كل الأطقم", "h.offers": "العروض", "h.showroom": "صالة العرض", "h.seehoodies": "تجوّل في صالة العرض", "h.seetees": "شاهد كل التيشيرتات", "h.seeacc": "شاهد كل الإكسسوارات", "h.seewc": "ادخل البطولة", "k.title": "الأطقم", "k.lead": "أندية ومنتخبات. اطبع اسم لاعبك أو اسمك.", "k.print": "الاسم والرقم", "k.printp": "أضف لاعباً مقابل 3 دنانير أو اسمك ورقمك مقابل 5 دنانير.", "k.sheet": "أقرب إلى الجسم", "live": "على store-derby.com", "livep": "هذه المجموعة موجودة على المتجر الحالي.", "t.title": "التيشيرتات", "t.lead": "المدينة على ظهرك.", "t.print": "الطباعة عن قرب", "t.madrid": "مبابي، أمام وخلف.", "t.wc": "الأردن. البرتغال. الأرجنتين.", "t.askall": "اسأل عن المقاسات والسعر", "a.title": "الإكسسوارات", "a.lead": "كرات مباريات وكأس، كلٌّ على منصّته.", "a.cup": "36 سم. الحجم الأصلي.", "w.title": "كأس العالم 2026", "w.line1": "ارتدِ", "w.line2": "وطنك.", "w.lead": "أطقم وتيشيرتات وكرة وكأس للبطولة.", "w.kits": "أطقم كأس العالم 2026", "w.tees": "تيشيرتات كأس العالم", "all.title": "كل المنتجات", "all.search": "ابحث عن منتج", "all.sort": "الترتيب", "all.s0": "المميّز", "all.s1": "السعر: من الأقل", "all.s2": "السعر: من الأعلى", "all.every": "الكل", "all.none": "لا يوجد ما يطابق بحثك.", "all.clear": "امسح البحث", "off.title": "العروض", "off.lead": "أسعار مخفّضة الآن.", "off.save": "وفّر", "ab.title": "من نحن", "ab.p1": "ديربي ستور يصنع ويبيع قمصان كرة القدم والهوديات وملابس المشجعين لمن يعيش اللعبة، يوم المباراة وكل يوم.", "ab.p2": "الهوديات من قطن تركي فاخر. القمصان نسخة مشجعين من بوليستر رياضي خفيف يسمح بمرور الهواء.", "ct.title": "تواصل معنا", "ct.p": "أسرع طريقة للوصول إلى الفريق هي إنستغرام. إذا كان الأمر يخص طلباً، اذكر رقم الطلب.", "ct.ig": "راسل @derbystore.jo", "ct.form": "صفحة التواصل على store-derby.com", "he.title": "المساعدة", "he.q1": "كم يستغرق التوصيل؟", "he.a1": "حوالي 24 ساعة عادةً، وحتى 48 ساعة في أوقات الضغط، داخل الأردن.", "he.q2": "هل يمكن التوصيل في اليوم نفسه؟", "he.a2": "نعم. اطلب ذلك في ملاحظات الطلب قبل إتمامه، أو راسلنا.", "he.q3": "كيف أدفع؟", "he.a3": "الدفع عند الاستلام أو CliQ.", "he.q4": "هل يمكن طباعة اسم ورقم؟", "he.a4": "نعم: اسم ورقم لاعب، أو اسمك ورقمك.", "he.q5": "هل يمكنني فحص القميص عند وصوله؟", "he.a5": "نعم عند وصوله، باستثناء القطع المطبوعة باسم أو رقم خاص.", "he.q6": "ماذا لو كان المقاس خطأ؟", "he.a6": "يمكنك التبديل إذا لم تكن القطعة مخصّصة وكانت البطاقات عليها. تدفع أجرة توصيل التبديل حسب منطقتك.", "he.q7": "مم تُصنع القطع؟", "he.a7": "القمصان نسخة مشجعين من بوليستر خفيف. الهوديات من قطن تركي فاخر.", "foot.shop": "تسوّق", "foot.help": "المساعدة", "foot.store": "المتجر", "foot.priv": "سياسة الخصوصية", "foot.terms": "شروط الخدمة",
      'nav.jordan': 'الأردن', 'nav.madrid': 'ريال مدريد', 'nav.barca': 'برشلونة', 'nav.info': 'خدماتنا', 'hero.alt2': 'حملة ديربي ستور',
      'cap.prev': 'القطعة السابقة', 'cap.next': 'القطعة التالية', 'cap.open': 'شاهد القطعة', 'sec.pieces': 'قطع', 'sec.piece': 'قطعة واحدة', 'sec.flip': 'اقلب القطعة', 'sec.see': 'شاهد القطعة', 'ftr.ig': 'إنستغرام',
      'meta.title': 'ديربي ستور — عِش الشغف. ارتدِ اللحظة.',
      'nav.collection': 'المجموعة', 'nav.discover': 'اكتشف ديربي', 'nav.home': 'ديربي ستور — الرئيسية', 'nav.main': 'القائمة الرئيسية',
      'bag': 'السلة', 'bag.open': 'افتح السلة', 'lang.switch': 'English', 'lang.aria': 'Switch to English',
      'hero.label': 'ديربي ستور — ثقافة كرة القدم',
      'hero.title': '<span class="ln"><span>عِش</span></span> <span class="ln big"><span>الشغف.</span></span> <span class="ln"><span>ارتدِ اللحظة.</span></span>',
      'hero.pause': 'أوقف الحركة', 'hero.play': 'شغّل الحركة',
      'hero.sub': 'حيث يلتقي شغف كرة القدم بالأناقة اليومية.',
      'hero.cta1': 'اكتشف المجموعة', 'hero.cta2': 'اكتشف ديربي',
      'hero.alt': 'هوديات معلّقة على راك ملابس أسود داخل متجر بإضاءة هادئة',
      'col.label': 'مجموعة الهوديات', 'col.title': 'اكتشف المجموعة',
      'col.hint.fine': 'اختر هوديك المفضل واستكشف تفاصيله', 'col.hint.touch': 'اختر هوديك المفضل واستكشف تفاصيله',
      'card.front': 'أمام', 'card.side': 'جانب', 'card.sizes': 'المقاسات المتوفرة', 'card.details': 'عرض التفاصيل', 'card.add': 'أضف إلى السلة',
      'dis.label': 'اكتشف ديربي', 'dis.title': 'أكثر من متجر.<br><em>ثقافة كرة قدم.</em>',
      'dis.1.h': 'خدمة الطباعة حسب الطلب', 'dis.1.p': 'اطبع اسم ورقم لاعبك المفضّل، أو خصّص قطعتك باسمك ورقمك — بطباعة بجودة أصلية.',
      'dis.2.h': 'توصيل سريع وموثوق', 'dis.2.p': 'توصيل لجميع مناطق الأردن خلال 24–48 ساعة، مع إمكانية التوصيل في نفس اليوم.',
      'dis.3.h': 'خيارات دفع مرنة', 'dis.3.p': 'نوفّر الدفع عند الاستلام والدفع الآمن عبر CliQ، لتسوّق بمرونة وراحة بال.',
      'dis.4.h': 'دعم مخصّص للعملاء', 'dis.4.p': 'فريقنا جاهز دائماً لمساعدتك عبر إنستغرام لتحصل على أفضل تجربة تسوّق ممكنة.',
      'ftr.nav': 'روابط', 'ftr.bag': 'سلتك', 'ftr.c': '© ديربي ستور. ثقافة كرة القدم، أناقة كل يوم.',
      'cart.title': 'سلتك', 'cart.close': 'إغلاق السلة', 'cart.sub': 'المجموع الفرعي', 'cart.checkout': 'إتمام الطلب', 'cart.continue': 'متابعة التسوّق',
      'cart.empty': 'سلتك فارغة.', 'cart.explore': 'اكتشف المجموعة', 'cart.remove': 'إزالة', 'cart.dec': 'إنقاص', 'cart.inc': 'زيادة',
      'item.size': 'المقاس', 'item.each': 'للقطعة', 'item.qty': 'الكمية',
      'pd.close': 'إغلاق', 'pd.hoodies': 'هوديات', 'pd.material': 'الخامة', 'pd.colour': 'اللون', 'pd.size': 'المقاس', 'pd.sg': 'دليل المقاسات',
      'pd.cust': 'الاسم والرقم', 'pd.badges': 'الشارات', 'pd.free': 'مجاناً', 'pd.total': 'الإجمالي', 'pd.base': 'السعر', 'pd.add': 'أضف إلى السلة',
      'pd.views': 'صور المنتج', 'pd.front': 'أمام', 'pd.side': 'جانب', 'pd.back': 'خلف',
      'pd.pname': 'اسم اللاعب', 'pd.yname': 'اسمك', 'pd.num': 'الرقم',
      'err.size': 'اختر المقاس من فضلك', 'err.cust': 'أضف الاسم والرقم للطباعة',
      'co.back': '→ العودة إلى المتجر', 'co.title': 'إتمام الطلب', 'co.lead': 'أرسل طلبك وسيتواصل معك فريقنا لتأكيده.',
      'co.delivery': 'بيانات التوصيل', 'co.name': 'الاسم الكامل', 'co.phone': 'رقم الهاتف', 'co.city': 'المدينة', 'co.area': 'المنطقة',
      'co.address': 'العنوان الكامل للتوصيل', 'co.notes': 'ملاحظات إضافية', 'co.optional': '(اختياري)',
      'co.payment': 'طريقة الدفع', 'co.cod': '01 — الدفع عند الاستلام', 'co.cod.s': 'ادفع عند استلام طلبك.',
      'co.cliq': '02 — CliQ', 'co.cliq.s': 'يُسجَّل طلبك بانتظار الدفع. سيرسل لك فريقنا بيانات CliQ ويؤكد التحويل يدوياً.',
      'co.cliq.cfg': 'حوّل المبلغ الإجمالي عبر CliQ إلى {alias}{name}. يبقى طلبك بانتظار الدفع حتى يؤكد فريقنا التحويل.',
      'co.place': 'تأكيد الطلب', 'co.placing': 'جارٍ إرسال الطلب…', 'co.summary': 'ملخص الطلب', 'co.sub': 'المجموع الفرعي', 'co.del': 'رسوم التوصيل', 'co.total': 'الإجمالي',
      'v.name': 'أدخل اسمك الكامل من فضلك', 'v.phone': 'أدخل رقم هاتف أردني صحيح، مثال: 079 123 4567', 'v.city': 'أدخل المدينة من فضلك',
      'v.area': 'أدخل المنطقة من فضلك', 'v.address': 'أدخل عنوان التوصيل الكامل من فضلك', 'v.pay': 'اختر طريقة الدفع من فضلك', 'v.empty': 'سلتك فارغة.',
      'v.fail': 'تعذّر إرسال طلبك الآن. لم يتم خصم أي مبلغ — حاول مرة أخرى بعد قليل.',
      'done.title': 'شكراً لاختيارك<br><em>ديربي.</em>', 'done.p': 'تم استلام طلبك بنجاح.<br>سيتواصل معك فريقنا قريباً لتأكيد طلبك.',
      'done.no': 'رقم الطلب', 'done.status': 'الحالة', 'done.to': 'التوصيل إلى', 'done.back': 'العودة إلى المتجر',
      'st.pending': 'بانتظار التأكيد', 'pm.cod': 'الدفع عند الاستلام', 'pm.cliq': 'CliQ', 'ps.cod': 'الدفع عند الاستلام', 'ps.cliq': 'بانتظار تأكيد الدفع',
      'c.none': 'بدون اسم', 'c.player': 'اسم ورقم لاعب', 'c.personalize': 'اسمك ورقمك', 'c.ucl': 'شارة دوري أبطال أوروبا', 'c.laliga': 'شارة الدوري الإسباني', 'c.premier': 'شارة الدوري الإنجليزي', 'c.wcq': 'شارة تصفيات كأس العالم 2026',
      'p.jordan-heritage-first.name': 'هودي التراث الأردني', 'p.jordan-heritage-first.ed': 'الإصدار الأول',
      'p.jordan-heritage-first.desc': 'هودي مستوحى من التراث الأردني، يحمل رموزاً ثقافية أردنية بارزة منها البترا والأعمدة الرومانية والعلم الأردني والنقوش التراثية.',
      'p.jordan-heritage-first.mat': 'قطن 100% — قماش تركي', 'p.jordan-heritage-first.col': 'أسود',
      'p.jordan-heritage-second.name': 'هودي التراث الأردني', 'p.jordan-heritage-second.ed': 'الإصدار الثاني',
      'p.jordan-heritage-second.desc': 'هودي من وحي التراث الأردني، بتصميم جريء لكلمة Jordan والشعار الوطني على الأمام، ورموز ثقافية أردنية على الظهر.',
      'p.jordan-heritage-second.mat': 'قطن 100% — قماش تركي', 'p.jordan-heritage-second.col': 'رمادي',
      'p.real-madrid-black-2425.name': 'هودي ريال مدريد الأسود', 'p.real-madrid-black-2425.ed': '2024/25',
      'p.real-madrid-black-2425.desc': 'هودي أسود يحمل شعار ريال مدريد وشعار أديداس وشعار الراعي طيران الإمارات، مع شعار HP على الكم.',
      'p.real-madrid-black-2425.mat': 'قطن 100%', 'p.real-madrid-black-2425.col': 'أسود',
      'p.real-madrid-hala-white.name': 'هودي ريال مدريد هلا مدريد', 'p.real-madrid-hala-white.ed': 'أبيض',
      'p.real-madrid-hala-white.desc': 'هودي ريال مدريد أبيض يحمل هوية النادي بتصميم مستوحى من «هلا مدريد».',
      'p.real-madrid-hala-white.mat': 'قطن 100%', 'p.real-madrid-hala-white.col': 'أبيض',
      'p.barcelona-midnight-gold-2526.name': 'هودي برشلونة', 'p.barcelona-midnight-gold-2526.ed': '2025/26 — إصدار Midnight Gold',
      'p.barcelona-midnight-gold-2526.desc': 'هودي كحلي داكن يحمل شعار برشلونة مع تفاصيل ذهبية، بتصميم النادي المستوحى من سبوتيفاي.',
      'p.barcelona-midnight-gold-2526.mat': 'قطن 100%', 'p.barcelona-midnight-gold-2526.col': 'كحلي'
    },
    en: {
      "nav.kits": "Kits", "nav.hoodies": "Hoodies", "nav.tshirts": "T-Shirts", "nav.accessories": "Accessories", "nav.worldcup": "World Cup 2026", "nav.offers": "Offers", "nav.all": "All products", "nav.about": "About us", "nav.contact": "Contact us", "nav.help": "Help", "nav.account": "My orders", "nav.login": "Log in", "nav.menu": "Menu", "nav.closemenu": "Close menu", "kits-wc": "World Cup 2026", "kits-2526": "Season 2025/26", "kits-player": "Player Version 2026/27", "kits-2627": "Season 2026/27", "hoodies-special": "Special Edition", "hoodies-madrid": "Real Madrid", "hoodies-barcelona": "Barcelona", "acc-football": "Footballs", "acc-cups": "Cups", "tees-special": "Special Edition", "tees-barcelona": "Barcelona", "tees-madrid": "Real Madrid", "tees-wc": "World Cup", "p.price": "Price", "p.sizes": "Choose your size on store-derby.com", "p.ask": "Ask on Instagram", "p.nophoto": "Photo coming soon", "p.noprice": "Price on request", "p.view": "View", "p.new": "New", "p.fit": "Fit", "p.photos": "Photos", "p.extnote": "Sizes for this product are listed on its page in the current store.", "p.asknote": "This one is not listed with a price yet. Message Derby Store and the team will help you.", "p.players": "Quick pick", "h.enter": "Enter", "h.featured": "Five ways in", "h.new": "New season", "h.newp": "2026/27, Player Version.", "h.seekits": "See every kit", "h.offers": "Offers", "h.showroom": "The showroom", "h.seehoodies": "Walk through the showroom", "h.seetees": "See every T-shirt", "h.seeacc": "See every accessory", "h.seewc": "Enter the tournament", "k.title": "Kits", "k.lead": "Clubs and nations. Print a player’s name, or your own.", "k.print": "Name and number", "k.printp": "Add a player for JOD 3 or your own name and number for JOD 5.", "k.sheet": "Built closer to the body", "live": "On store-derby.com", "livep": "This collection is on the current store.", "t.title": "T-Shirts", "t.lead": "The city, on your back.", "t.print": "Printed close", "t.madrid": "Mbappé, front and back.", "t.wc": "Jordan. Portugal. Argentina.", "t.askall": "Ask for sizes and price", "a.title": "Accessories", "a.lead": "Match balls and a trophy, each on its own stand.", "a.cup": "36 cm. Original size.", "w.title": "World Cup 2026", "w.line1": "Wear the", "w.line2": "nation.", "w.lead": "Kits, T-shirts, a ball and a trophy for the tournament.", "w.kits": "World Cup 2026 kits", "w.tees": "World Cup T-shirts", "all.title": "All products", "all.search": "Search products", "all.sort": "Sort", "all.s0": "Featured", "all.s1": "Price: low to high", "all.s2": "Price: high to low", "all.every": "Everything", "all.none": "Nothing matches that search.", "all.clear": "Clear search", "off.title": "Offers", "off.lead": "Reduced right now.", "off.save": "Save", "ab.title": "About us", "ab.p1": "Derby Store makes and sells football jerseys, hoodies and fan clothing for people who live the game, on match days and every other day.", "ab.p2": "Hoodies are made with premium Turkish cotton. Jerseys are fan versions in light, breathable sports polyester.", "ct.title": "Contact us", "ct.p": "The quickest way to reach the team is Instagram. For an order, include your order number.", "ct.ig": "Message @derbystore.jo", "ct.form": "Contact page on store-derby.com", "he.title": "Help", "he.q1": "How long does delivery take?", "he.a1": "Usually around 24 hours, and up to 48 hours at busy times, across Jordan.", "he.q2": "Can I get it the same day?", "he.a2": "Yes. Ask for it in the order notes before you check out, or message us.", "he.q3": "How can I pay?", "he.a3": "Cash on Delivery or CliQ.", "he.q4": "Can I print a name and number?", "he.a4": "Yes: a player’s name and number, or your own.", "he.q5": "Can I check the jersey when it arrives?", "he.a5": "Yes, when it arrives. Pieces printed with a custom name or number are the exception.", "he.q6": "What if the size is wrong?", "he.a6": "You can exchange it if it was not customized and the tags are still on. You pay the delivery fee for the exchange; it depends on your area.", "he.q7": "What are the pieces made of?", "he.a7": "Jerseys are fan versions in light, breathable polyester. Hoodies are premium Turkish cotton.", "foot.shop": "Shop", "foot.help": "Help", "foot.store": "Store", "foot.priv": "Privacy policy", "foot.terms": "Terms of service",
      'nav.jordan': 'Jordan', 'nav.madrid': 'Real Madrid', 'nav.barca': 'Barcelona', 'nav.info': 'Services', 'hero.alt2': 'Derby Store campaign',
      'cap.prev': 'Previous hoodie', 'cap.next': 'Next hoodie', 'cap.open': 'View this hoodie', 'sec.pieces': 'pieces', 'sec.piece': 'One piece', 'sec.flip': 'See the other side', 'sec.see': 'View this hoodie', 'ftr.ig': 'Instagram',
      'meta.title': 'Derby Store — Live the Derby. Own the Moment.',
      'nav.collection': 'Collection', 'nav.discover': 'Discover Derby', 'nav.home': 'Derby Store — home', 'nav.main': 'Main',
      'bag': 'Bag', 'bag.open': 'Open bag', 'lang.switch': 'العربية', 'lang.aria': 'التبديل إلى العربية',
      'hero.label': 'Derby Store — Football Culture',
      'hero.title': '<span class="ln"><span>Live the</span></span> <span class="ln big"><span>Derby.</span></span> <span class="ln"><span>Own the Moment.</span></span>',
      'hero.pause': 'Pause the campaign', 'hero.play': 'Play the campaign',
      'hero.sub': 'Where football passion meets everyday style.',
      'hero.cta1': 'Explore Collection', 'hero.cta2': 'Discover Derby',
      'hero.alt': 'Hoodies hanging on a black clothing rack in a softly lit store',
      'col.label': 'The Hoodie Collection', 'col.title': 'Explore the Collection',
      'col.hint.fine': 'Choose your favorite hoodie and explore its details', 'col.hint.touch': 'Choose your favorite hoodie and explore its details',
      'card.front': 'Front', 'card.side': 'Side', 'card.sizes': 'Available sizes', 'card.details': 'View Details', 'card.add': 'Add to Cart',
      'dis.label': 'Discover Derby', 'dis.title': 'More than a store.<br><em>A football culture.</em>',
      'dis.1.h': 'Custom Printing Service', 'dis.1.p': 'Get your favorite player’s name and number printed, or personalize your jersey with your own name and number — with authentic-quality printing.',
      'dis.2.h': 'Fast & Reliable Delivery', 'dis.2.p': 'Enjoy delivery across Jordan within 24–48 hours, with an option for same-day delivery.',
      'dis.3.h': 'Flexible Payment Options', 'dis.3.p': 'We provide Cash on Delivery and secure payments via CliQ, giving you flexibility and peace of mind.',
      'dis.4.h': 'Dedicated Customer Support', 'dis.4.p': 'Our team is always ready to assist you via Instagram to ensure you have the best shopping experience possible.',
      'ftr.nav': 'Footer', 'ftr.bag': 'Your bag', 'ftr.c': '© Derby Store. Football culture, everyday style.',
      'cart.title': 'Your bag', 'cart.close': 'Close bag', 'cart.sub': 'Subtotal', 'cart.checkout': 'Checkout', 'cart.continue': 'Continue shopping',
      'cart.empty': 'Your bag is empty.', 'cart.explore': 'Explore Collection', 'cart.remove': 'Remove', 'cart.dec': 'Decrease', 'cart.inc': 'Increase',
      'item.size': 'Size', 'item.each': 'each', 'item.qty': 'Qty',
      'pd.close': 'Close', 'pd.hoodies': 'Hoodies', 'pd.material': 'Material', 'pd.colour': 'Colour', 'pd.size': 'Size', 'pd.sg': 'Size guide',
      'pd.cust': 'Name & number', 'pd.badges': 'Badges', 'pd.free': 'Free', 'pd.total': 'Total', 'pd.base': 'Base', 'pd.add': 'Add to Cart',
      'pd.views': 'Views', 'pd.front': 'Front', 'pd.side': 'Side', 'pd.back': 'Back',
      'pd.pname': 'Player name', 'pd.yname': 'Your name', 'pd.num': 'No.',
      'err.size': 'Please choose a size', 'err.cust': 'Add the name and number to print',
      'co.back': '← Back to the store', 'co.title': 'Checkout', 'co.lead': 'Place your order and our team will contact you to confirm it.',
      'co.delivery': 'Delivery details', 'co.name': 'Full name', 'co.phone': 'Phone number', 'co.city': 'City', 'co.area': 'Area',
      'co.address': 'Full delivery address', 'co.notes': 'Additional notes', 'co.optional': '(optional)',
      'co.payment': 'Payment method', 'co.cod': '01 — Cash on Delivery', 'co.cod.s': 'Pay when you receive your order.',
      'co.cliq': '02 — CliQ', 'co.cliq.s': 'Your order is placed as awaiting payment. Our team will send you the CliQ details and confirm the transfer manually.',
      'co.cliq.cfg': 'Send the total by CliQ to {alias}{name}. Your order stays awaiting payment until our team confirms the transfer.',
      'co.place': 'Place Order', 'co.placing': 'Placing order…', 'co.summary': 'Order summary', 'co.sub': 'Subtotal', 'co.del': 'Delivery fee', 'co.total': 'Total',
      'v.name': 'Please enter your full name', 'v.phone': 'Enter a valid Jordanian mobile number, e.g. 079 123 4567', 'v.city': 'Please enter your city',
      'v.area': 'Please enter your area', 'v.address': 'Please enter the full delivery address', 'v.pay': 'Please choose a payment method', 'v.empty': 'Your bag is empty.',
      'v.fail': 'We couldn’t place your order right now. Nothing was charged — please try again in a moment.',
      'done.title': 'Thank you for<br>choosing <em>Derby.</em>', 'done.p': 'Your order has been received successfully.<br>Our team will contact you shortly to confirm your order.',
      'done.no': 'Order number', 'done.status': 'Status', 'done.to': 'Deliver to', 'done.back': 'Back to the store',
      'st.pending': 'Pending Confirmation', 'pm.cod': 'Cash on Delivery', 'pm.cliq': 'CliQ', 'ps.cod': 'Pay on delivery', 'ps.cliq': 'Awaiting payment confirmation',
      'c.none': 'No Name', 'c.player': 'Select Player', 'c.personalize': 'Personalize', 'c.ucl': 'Champions League badge', 'c.laliga': 'La Liga badge', 'c.premier': 'Premier League badge', 'c.wcq': 'World Cup 2026 Qualifiers badge'
    }
  };
  // English product texts come straight from the catalogue
  (window.DERBY_PRODUCTS || []).forEach(p => {
    Object.assign(D.en, { [`p.${p.id}.name`]: p.name, [`p.${p.id}.ed`]: p.edition, [`p.${p.id}.desc`]: p.description, [`p.${p.id}.mat`]: p.material, [`p.${p.id}.col`]: p.color.name, [`p.${p.id}.fit`]: p.fit || '' });
  });

  let lang = 'en';
  try { const s = localStorage.getItem('derby-language'); if (s === 'en' || s === 'ar') lang = s; } catch (e) {}
  const T = k => (D[lang][k] != null ? D[lang][k] : D.en[k] != null ? D.en[k] : k);
  const sizeLabel = s => lang === 'ar' ? s.replace(/^Kids (.+) yrs$/, 'أطفال $1 سنوات') : s;
  const money = n => lang === 'ar' ? `${(+n).toFixed(2)} د.أ` : `JOD ${(+n).toFixed(2)}`;

  function apply() {
    const h = document.documentElement;
    h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = T('meta.title');
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T(el.dataset.t); });
    document.querySelectorAll('[data-th]').forEach(el => { el.innerHTML = T(el.dataset.th); });   // our own strings only
    document.querySelectorAll('[data-ta]').forEach(el => {
      el.dataset.ta.split(';').forEach(pair => { const [a, k] = pair.split(':'); el.setAttribute(a, T(k)); });
    });
  }
  const subs = [];
  window.DerbyI18n = {
    get lang() { return lang; }, T, sizeLabel, money, apply,
    onChange(fn) { subs.push(fn); },
    set(l) {
      if (l === lang) return; lang = l;
      try { localStorage.setItem('derby-language', l); } catch (e) {}
      apply(); subs.forEach(f => f(l));
    }
  };
  window.T = T;
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
})();
