/* AcupZ website — language switch (EN/AR), reveal-on-scroll, account tabs, contact form. */
(function () {
  'use strict';

  var API = (document.body.getAttribute('data-api') || 'https://tourney-hub-135.emergent.host/api').replace(/\/$/, '');
  var STORE = {
    ios: 'https://apps.apple.com/app/acupz/id6835291820',
    android: 'https://play.google.com/store/apps/details?id=com.acupz.app'
  };

  var AR = {
    'skip': 'تخطَّ إلى المحتوى',
    'nav.how': 'كيف يعمل', 'nav.accounts': 'الحسابات', 'nav.features': 'المزايا', 'nav.pro': 'اشتراك Pro',
    'nav.faq': 'الأسئلة الشائعة', 'nav.contact': 'تواصل معنا', 'nav.download': 'حمّل التطبيق', 'nav.menu': 'القائمة',
    'lang.aria': 'تغيير اللغة',
    'hero.eyebrow': 'بطولات كرة القدم وكرة الصالات',
    'hero.title': 'بطولتك،<br><span class="grad">مباشرة في جيب الجميع.</span>',
    'hero.lead': 'يجمع AcupZ المنظّمين والأندية واللاعبين والمدربين والحكّام والجماهير في تطبيق واحد — المباريات والنتائج المباشرة والترتيب وأدوار خروج المغلوب، تتحدّث لحظة بلحظة كما تحدث في الملعب.',
    'hero.qr': 'امسح الرمز بكاميرا هاتفك لتحميل التطبيق',
    'hero.free': 'مجاني على iPhone و Android',
    'art.live': 'مباشر', 'art.goal': 'هدف!',
    'stat.roles': 'أنواع حسابات', 'stat.langs': 'لغة', 'stat.formats': 'أنظمة بطولات',
    'stat.free.v': 'مجاني', 'stat.free': 'تحميلاً واستخداماً',
    'how.kicker': 'كيف يعمل', 'how.title': 'من التحميل إلى صافرة البداية في دقائق',
    'how.sub': 'ثلاث خطوات بسيطة وتصبح جزءاً من اللعبة.',
    'how.s1.t': 'حمّل AcupZ',
    'how.s1.d': 'مجاني على App Store و Google Play. سجّل الدخول عبر Apple أو Google أو رقم هاتفك أو بريدك الإلكتروني.',
    'how.s2.t': 'اختر نوع حسابك',
    'how.s2.d': 'منظّم أو نادٍ أو لاعب أو مدرب أو حكم أو مشجّع — كل حساب يحصل على الأدوات المصمّمة لدوره.',
    'how.s3.t': 'انزل إلى الملعب',
    'how.s3.d': 'أنشئ بطولة، أو كوّن تشكيلتك، أو تابع فريقك — واحصل على كل نتيجة مباشرة.',
    'acc.kicker': 'تطبيق واحد · ستة حسابات', 'acc.title': 'مصمّم لكل من في الملعب وخارجه',
    'acc.sub': 'اختر دوراً لتعرف كيف يعمل AcupZ لك.',
    'role.org': 'منظّم', 'role.club': 'نادي', 'role.player': 'لاعب', 'role.coach': 'مدرب', 'role.ref': 'حكم', 'role.fan': 'مشجّع',
    'org.t': 'نظّم بطولة احترافية', 'org.d': 'كل شيء من القرعة حتى صافرة النهاية، تديره من هاتفك.',
    'org.1': 'أنشئ دوري أو بطولة بدور مجموعات أو بخروج المغلوب، لكرة القدم أو كرة الصالات.',
    'org.2': 'ادعُ الأندية، ووافق على تشكيلاتها، وحدّد الموعد النهائي لتسليم القوائم.',
    'org.3': 'حدّد مواعيد المباريات والملاعب وأوقات الانطلاق، وعيّن الحكّام.',
    'org.4': 'أدِر كل مباراة مباشرة — الأهداف والبطاقات والتبديلات والوقت. ويتحدّث الترتيب وشجرة البطولة تلقائياً.',
    'org.note': 'يراجع فريقنا حسابات المنظّمين قبل إنشاء أول بطولة.',
    'club.t': 'أدِر ناديك كالمحترفين', 'club.d': 'شعارك وتشكيلتك وبطولاتك — كلها في مكان واحد.',
    'club.1': 'أنشئ ناديك بشعاره وألوانه.',
    'club.2': 'كوّن تشكيلتك بدعوة اللاعبين، وأضف مدربك.',
    'club.3': 'انضم إلى البطولات بدعوة أو بطلب مشاركة، وسلّم قائمتك قبل الموعد النهائي.',
    'club.4': 'تابع المباريات والنتائج والترتيب، وشارك صور نتائجك.',
    'player.t': 'ابنِ مسيرتك الكروية', 'player.d': 'ملف شخصي عام ينمو مع كل مباراة تلعبها.',
    'player.1': 'أنشئ ملفك كلاعب مع صورتك ومركزك ورقم قميصك.',
    'player.2': 'اقبل دعوة ناديك للانضمام إلى تشكيلته.',
    'player.3': 'تُضاف أهدافك وبطاقاتك وجوائز رجل المباراة إلى ملفك تلقائياً.',
    'player.4': 'اشترك في Pro لإضافة حساباتك على مواقع التواصل والتقدّم لعلامة التوثيق الذهبية.',
    'coach.t': 'اعرض مسيرتك التدريبية', 'coach.d': 'فرقك ومبارياتك وألقابك في ملف واحد.',
    'coach.1': 'أنشئ ملفك كمدرب.',
    'coach.2': 'اقبل دعوة ناديك لقيادة الفريق.',
    'coach.3': 'اظهر في تشكيلة كل مباراة إلى جانب فريقك.',
    'coach.4': 'ابنِ سجلّك وخزانة ألقابك مع كل فوز لفريقك.',
    'ref.t': 'أدِر المباريات بثقة', 'ref.d': 'تعييناتك وإدارة المباريات على هاتفك مباشرة.',
    'ref.1': 'أنشئ ملفك كحكم.',
    'ref.2': 'استلم تعيينات المباريات من المنظّمين واقبلها بلمسة واحدة.',
    'ref.3': 'أدِر المباراة مباشرة عندما يسلّمك المنظّم التحكم بها.',
    'ref.4': 'ابنِ سجلّك التحكيمي على ملفك العام.',
    'fan.t': 'لا تفوّت أي هدف', 'fan.d': 'تابع فرقك وعِش كل مباراة لحظة بلحظة.',
    'fan.1': 'تابع فرقك ولاعبيك وبطولاتك المفضّلة.',
    'fan.2': 'استلم إشعاراً عند انطلاق المباراة وعند نهايتها مع النتيجة النهائية.',
    'fan.3': 'شاهد البث المباشر عندما يشاركه المنظّم.',
    'fan.4': 'اطّلع على الترتيب والهدّافين وشجرة البطولة في أي وقت.',
    'feat.kicker': 'المزايا', 'feat.title': 'كل ما تحتاجه البطولة المحلية',
    'feat.sub': 'مصمّم لسرعة المباراة المباشرة وتفاصيل الموسم الكامل.',
    'f1.t': 'إدارة المباراة مباشرة', 'f1.d': 'الأهداف والبطاقات والتبديلات ووقت المباراة، تُسجَّل لحظة حدوثها.',
    'f2.t': 'ترتيب تلقائي', 'f2.d': 'جداول الدوري والمجموعات والهدّافون تتحدّث بعد كل نتيجة.',
    'f3.t': 'شجرة خروج المغلوب', 'f3.d': 'شجرة واضحة من الدور الأول حتى النهائي.',
    'f4.t': 'صور نتائج جاهزة للمشاركة', 'f4.d': 'صورة جاهزة لكل نتيجة وجدول ترتيب وشجرة بطولة.',
    'f5.t': 'البث المباشر', 'f5.d': 'يمكن للمنظّم إضافة رابط بث ليشاهد الجمهور من أي مكان.',
    'f6.t': 'إشعارات ذكية', 'f6.d': 'تنبيهات انطلاق المباريات والنتائج النهائية وتحديثات كل ما تتابعه.',
    'f7.t': 'علامات توثيق ذهبية', 'f7.d': 'يتميّز اللاعبون والمدربون والحكّام والأندية والمنظّمون الموثّقون بحلقة ذهبية.',
    'f8.t': 'أكثر من 40 لغة', 'f8.d': 'منها العربية والإنجليزية، مع دعم كامل للكتابة من اليمين إلى اليسار.',
    'pro.kicker': 'اشتراك AcupZ Pro', 'pro.title': 'تميّز مع Pro',
    'pro.sub': 'اشتراك اختياري يضيف أدوات إضافية وعلامة التوثيق الذهبية، ويبقى AcupZ مجانياً للجميع.',
    'pro.c1.who': 'لاعبون · مدربون · حكّام', 'pro.c1.t': 'Pro الشخصي',
    'pro.c1.1': 'روابط مواقع التواصل على ملفك العام',
    'pro.c1.2': 'التقدّم لعلامة التوثيق الذهبية',
    'pro.c1.3': 'حلقة ذهبية تظهر في البحث والتشكيلات وقوائم الصدارة',
    'pro.c2.who': 'الأندية',
    'pro.c2.1': 'صفحة الرعاة في صفحات فرقك',
    'pro.c2.2': 'روابط التواصل على جميع فرقك',
    'pro.c2.3': 'علامة النادي الموثّق والحلقة الذهبية على فرقك',
    'pro.c3.who': 'المنظّمون',
    'pro.c3.1': 'صفحة الرعاة في صفحات بطولاتك',
    'pro.c3.2': 'روابط البث المباشر لمبارياتك',
    'pro.c3.3': 'روابط التواصل على جميع بطولاتك',
    'pro.c3.4': 'علامة المنظّم الموثّق والحلقة الذهبية على بطولاتك',
    'pro.foot': 'خطط شهرية أو سنوية تُدفع عبر App Store أو Google Play، ويمكنك الإلغاء في أي وقت. تظهر الأسعار داخل التطبيق حسب بلدك.',
    'faq.kicker': 'الأسئلة الشائعة', 'faq.title': 'إجابات أسئلتك',
    'q1': 'هل AcupZ مجاني؟',
    'a1': 'نعم. تحميل AcupZ واستخدامه مجاني. اشتراك Pro اختياري، ويمكن إزالة الإعلانات بعملية شراء لمرة واحدة.',
    'q2': 'ما الرياضات وأنظمة البطولات المدعومة؟',
    'a2': 'كرة القدم وكرة الصالات — الدوري، ودور المجموعات يليه خروج المغلوب، وبطولات خروج المغلوب المباشر. ويمكن أن تكون مباريات الصالات 5 ضد 5 أو 6 ضد 6 أو 7 ضد 7.',
    'q3': 'كيف أنظّم بطولة؟',
    'a3': 'سجّل بحساب منظّم. بعد أن يراجعه فريقنا، يمكنك إنشاء البطولات ودعوة الأندية وجدولة المباريات وإدارتها مباشرة.',
    'q4': 'هل يمكنني تغيير نوع حسابي لاحقاً؟',
    'a4': 'لكل حساب نوع واحد تختاره عند التسجيل ولا يمكن تغييره لاحقاً — لذا اختر النوع المناسب لدورك.',
    'q5': 'كيف أحصل على علامة التوثيق الذهبية؟',
    'a5': 'اشترك في Pro وقدّم الطلب من داخل التطبيق. بعد موافقة فريقنا تظهر العلامة والحلقة الذهبية على ملفك طالما اشتراكك فعّال. وإذا انتهى الاشتراك تُخفى العلامة، ثم تعود تلقائياً عند الاشتراك من جديد.',
    'q6': 'كيف ألغي اشتراكي؟',
    'a6': 'تُدار الاشتراكات عبر App Store أو Google Play. يمكنك الإلغاء في أي وقت من حسابك في المتجر — ويبقى Pro فعّالاً حتى نهاية الفترة المدفوعة.',
    'q7': 'ما اللغات التي يدعمها التطبيق؟',
    'a7': 'يتوفر AcupZ بأكثر من 40 لغة، منها العربية والإنجليزية.',
    'q8': 'كيف أحذف حسابي؟',
    'a8': 'من التطبيق اذهب إلى الإعدادات ← الأمان ← حذف الحساب. ويمكنك أيضاً اتباع الخطوات في <a href="delete-account.html">صفحة حذف الحساب</a>.',
    'q9': 'كيف أبلّغ عن مشكلة أو أطلب المساعدة؟',
    'a9': 'استخدم الإعدادات ← المساعدة والدعم داخل التطبيق، أو أرسل لنا رسالة عبر <a href="#contact">نموذج التواصل</a>.',
    'contact.kicker': 'تواصل معنا', 'contact.title': 'لنتحدث',
    'contact.sub': 'أسئلة أو شراكات أو مساعدة في حسابك — أرسل لنا رسالة وسنرد عليك عبر البريد الإلكتروني.',
    'c.info.t': 'نحن هنا لمساعدتك', 'c.info.d': 'فريقنا يقرأ كل رسالة.',
    'c.email': 'البريد الإلكتروني', 'c.app': 'داخل التطبيق', 'c.app.v': 'الإعدادات ← المساعدة والدعم',
    'c.company': 'الشركة', 'c.company.v': 'ACUPZ PTY LTD · أستراليا',
    'form.name': 'اسمك', 'form.email': 'البريد الإلكتروني', 'form.topic': 'الموضوع', 'form.message': 'الرسالة',
    'form.ph.name': 'مثال: أحمد علي', 'form.ph.message': 'كيف يمكننا مساعدتك؟',
    'topic.general': 'سؤال عام', 'topic.organise': 'تنظيم بطولة', 'topic.club': 'الأندية والفرق',
    'topic.account': 'مساعدة في الحساب', 'topic.pro': 'الاشتراكات و Pro', 'topic.partner': 'الشراكات والإعلام',
    'form.send': 'إرسال الرسالة',
    'form.privacy': 'نستخدم بياناتك فقط للرد عليك. اطّلع على <a href="privacy.html">سياسة الخصوصية</a>.',
    'err.name': 'يرجى إدخال اسمك.', 'err.email': 'يرجى إدخال بريد إلكتروني صحيح.', 'err.message': 'يرجى كتابة 10 أحرف على الأقل.',
    'form.ok': 'شكراً! تم إرسال رسالتك — سنرد على بريدك الإلكتروني قريباً.',
    'form.rate': 'أرسلت عدة رسائل مؤخراً. يرجى المحاولة لاحقاً.',
    'form.fail': 'تعذّر إرسال رسالتك. حاول مرة أخرى أو راسلنا على contact@acupz.app.',
    'cta.title': 'جاهز لصافرة البداية؟', 'cta.sub': 'حمّل AcupZ مجاناً وامنح بطولتك الحياة.',
    'foot.privacy': 'سياسة الخصوصية', 'foot.terms': 'الشروط والأحكام', 'foot.delete': 'حذف الحساب', 'foot.contact': 'تواصل معنا',
    'foot.rights': '© <span class="yr">2026</span> ACUPZ PTY LTD. جميع الحقوق محفوظة.',
    'meta.title': 'AcupZ — بطولات كرة القدم وكرة الصالات مباشرة',
    'meta.desc': 'يجمع AcupZ المنظّمين والأندية واللاعبين والمدربين والحكّام والجماهير: المباريات والنتائج المباشرة والترتيب وشجرة البطولة لبطولات كرة القدم وكرة الصالات المحلية. مجاني على iPhone و Android.'
  };
  var BADGE_ALT = {
    en: { 'app-store': 'Download on the App Store', 'google-play': 'Get it on Google Play' },
    ar: { 'app-store': 'حمّله من App Store', 'google-play': 'احصل عليه من Google Play' }
  };

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) $$('svg').forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });

  /* ---------- Language ---------- */
  var metaDesc = $('meta[name="description"]');
  var EN_META = { title: document.title, desc: metaDesc ? metaDesc.getAttribute('content') : '' };
  var texts = $$('[data-i18n]'), phs = $$('[data-i18n-ph]'), arias = $$('[data-i18n-aria]');
  texts.forEach(function (el) { el._en = el.innerHTML; });
  phs.forEach(function (el) { el._en = el.getAttribute('placeholder'); });
  arias.forEach(function (el) { el._en = el.getAttribute('aria-label'); });
  var current = 'en';

  function setLang(lang, save) {
    var ar = lang === 'ar';
    current = ar ? 'ar' : 'en';
    root.lang = current;
    root.dir = ar ? 'rtl' : 'ltr';
    texts.forEach(function (el) { var k = el.getAttribute('data-i18n'); el.innerHTML = ar && AR[k] != null ? AR[k] : el._en; });
    phs.forEach(function (el) { var k = el.getAttribute('data-i18n-ph'); el.setAttribute('placeholder', ar && AR[k] ? AR[k] : el._en); });
    arias.forEach(function (el) { var k = el.getAttribute('data-i18n-aria'); el.setAttribute('aria-label', ar && AR[k] ? AR[k] : el._en); });
    $$('img[data-badge]').forEach(function (img) {
      var b = img.getAttribute('data-badge');
      img.src = 'assets/' + b + '-' + current + '.png';
      img.alt = BADGE_ALT[current][b];
    });
    document.title = ar ? AR['meta.title'] : EN_META.title;
    if (metaDesc) metaDesc.setAttribute('content', ar ? AR['meta.desc'] : EN_META.desc);
    var label = $('#langLabel');
    if (label) { label.textContent = ar ? 'English' : 'عربي'; label.setAttribute('lang', ar ? 'en' : 'ar'); }
    $$('.yr').forEach(function (e) { e.textContent = String(new Date().getFullYear()); });
    if (save) { try { localStorage.setItem('acupz-lang', current); } catch (e) { /* private mode */ } }
  }
  setLang(root.lang === 'ar' ? 'ar' : 'en', false);
  $('#langBtn').addEventListener('click', function () { setLang(current === 'ar' ? 'en' : 'ar', true); });

  /* ---------- Store links: favour the visitor's platform ---------- */
  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  if (isIOS || isAndroid) {
    $$('.store[data-store="' + (isIOS ? 'ios' : 'android') + '"]').forEach(function (a) { a.classList.add('pref'); });
    $$('[data-get-app]').forEach(function (a) { a.href = isIOS ? STORE.ios : STORE.android; a.target = '_blank'; a.rel = 'noopener'; });
  }

  /* ---------- Nav ---------- */
  var nav = $('.nav'), burger = $('#burger');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  function closeMenu() { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('#navlinks a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Reveal + counters ---------- */
  function countUp(el) {
    var n = parseInt(el.getAttribute('data-count'), 10), suf = el.getAttribute('data-suffix') || '';
    if (reduce || !n) return;
    var t0 = null;
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / 1200), v = Math.round(n * (1 - Math.pow(1 - p, 3)));
      el.textContent = v + suf;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        $$('[data-count]', en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) {
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(sib, 6) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Account tabs (auto-advance until the visitor picks one) ---------- */
  var tabs = $$('.tab'), panels = $$('.panel'), idx = 0, timer = null, auto = !reduce, inView = false, DUR = 8000;
  function restartBar() {
    tabs.forEach(function (t) { t.classList.remove('auto'); });
    if (!auto || !inView) return;
    void tabs[idx].offsetWidth;
    tabs[idx].classList.add('auto');
  }
  function schedule() {
    clearTimeout(timer);
    if (auto && inView) timer = setTimeout(function () { show(idx + 1, false); }, DUR);
  }
  function show(i, byUser) {
    idx = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, j) {
      var on = j === idx;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p, j) {
      var on = j === idx;
      p.classList.toggle('active', on);
      p.hidden = !on;
      if (on) { var s = $('svg', p); if (s && s.setCurrentTime && !reduce) s.setCurrentTime(0); }
    });
    if (byUser) { auto = false; clearTimeout(timer); }
    restartBar();
    schedule();
  }
  tabs.forEach(function (t, j) {
    t.addEventListener('click', function () { show(j, true); });
    t.addEventListener('keydown', function (e) {
      var dir = root.dir === 'rtl' ? -1 : 1, next = null;
      if (e.key === 'ArrowRight') next = idx + dir;
      else if (e.key === 'ArrowLeft') next = idx - dir;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      show(next, true);
      tabs[idx].focus();
    });
  });
  var accounts = $('#accounts');
  if ('IntersectionObserver' in window && accounts) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView) { restartBar(); schedule(); } else { clearTimeout(timer); restartBar(); }
    }, { threshold: 0.35 }).observe(accounts);
  }

  /* ---------- FAQ: one open at a time ---------- */
  var faqs = $$('.faq details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ---------- Contact form ---------- */
  var form = $('#contactForm');
  if (form) {
    var status = $('#formStatus'), btn = $('#sendBtn');
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function setInvalid(input, bad) { input.closest('.field').classList.toggle('invalid', bad); return bad; }
    function showStatus(kind, msgId) {
      status.className = 'status ' + kind;
      $('use', status).setAttribute('href', kind === 'ok' ? '#i-check' : '#i-alert');
      $('span', status).innerHTML = $('#' + msgId).innerHTML;
    }
    ['input', 'change'].forEach(function (ev) {
      form.addEventListener(ev, function (e) {
        var f = e.target.closest && e.target.closest('.field');
        if (f && f.classList.contains('invalid')) f.classList.remove('invalid');
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim(), email = form.email.value.trim(), message = form.message.value.trim();
      var bad = [
        setInvalid(form.name, name.length < 2) && form.name,
        setInvalid(form.email, !EMAIL_RE.test(email)) && form.email,
        setInvalid(form.message, message.length < 10) && form.message
      ].filter(Boolean);
      if (bad.length) { bad[0].focus(); return; }
      status.className = 'status';
      btn.disabled = true;
      form.classList.add('sending');
      fetch(API + '/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, topic: form.topic.value, message: message, website: form.website.value, lang: current })
      }).then(function (r) {
        if (r.ok) { showStatus('ok', 'msg-ok'); form.reset(); }
        else showStatus('bad', r.status === 429 ? 'msg-rate' : 'msg-fail');
      }).catch(function () {
        showStatus('bad', 'msg-fail');
      }).then(function () {
        btn.disabled = false;
        form.classList.remove('sending');
      });
    });
  }
})();
