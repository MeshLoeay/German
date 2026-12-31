import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
  {
    id: 'age-and-development',
    title: 'المراحل العمرية والنمو — Alter & Entwicklung',
    questions: [
      {
        id: 1,
        questionGerman: 'Wer spielt im Garten oder lernt laufen?',
        questionArabic: 'من يلعب في الحديقة أو يتعلم المشي؟',
        answers: [
          { german: 'Das Kind spielt im Garten.', arabic: 'الطفل يلعب في الحديقة.' },
          { german: 'Das Kleinkind lernt gerade laufen.', arabic: 'الطفل الصغير يتعلم المشي الآن.' }
        ]
      },
      {
        id: 2,
        questionGerman: 'Wie schläft das Baby und was braucht der Säugling?',
        questionArabic: 'كيف ينام الرضيع وماذا يحتاج؟',
        answers: [
          { german: 'Das Baby schläft ruhig.', arabic: 'الرضيع ينام بهدوء.' },
          { german: 'Der Säugling braucht viel Pflege.', arabic: 'الرضيع يحتاج إلى رعاية كبيرة.' }
        ]
      },
      {
        id: 3,
        questionGerman: 'Was macht der Junge und was malt das Mädchen?',
        questionArabic: 'ماذا يفعل الولد وماذا ترسم البنت؟',
        answers: [
          { german: 'Der Junge fährt gern Fahrrad.', arabic: 'الولد يحب ركوب الدراجة.' },
          { german: 'Das Mädchen malt ein Bild.', arabic: 'البنت ترسم لوحة.' }
        ]
      },
      {
        id: 4,
        questionGerman: 'Was machen Jugendliche und Teenager gern?',
        questionArabic: 'ماذا يحب المراهقون أن يفعلوا؟',
        answers: [
          { german: 'Viele Jugendliche treiben Sport.', arabic: 'كثير من المراهقين يمارسون الرياضة.' },
          { german: 'Der Teenager hört gern Musik.', arabic: 'المراهق يحب سماع الموسيقى.' }
        ]
      },
      {
        id: 5,
        questionGerman: 'Was tragen Erwachsene und wie klein ist das Neugeborene?',
        questionArabic: 'ماذا يتحمل الراشدون وما حجم المولود الجديد؟',
        answers: [
          { german: 'Erwachsene tragen Verantwortung.', arabic: 'الراشدون يتحملون المسؤولية.' },
          { german: 'Das Neugeborene ist sehr klein.', arabic: 'المولود الجديد صغير جدًا.' }
        ]
      },
      {
        id: 6,
        questionGerman: 'Was unterstützt die Entwicklung und das Wachstum?',
        questionArabic: 'ما الذي يدعم النمو والتطور؟',
        answers: [
          { german: 'Die Entwicklung des Kindes ist gut.', arabic: 'نمو الطفل جيد.' },
          { german: 'Gesundes Essen unterstützt das Wachstum.', arabic: 'الأكل الصحي يدعم النمو.' }
        ]
      },
      {
        id: 7,
        questionGerman: 'Welche Schritte folgen beim Krabbeln, Laufen, Sprechen und Spielen?',
        questionArabic: 'ما الذي يظهر في الحبو والمشي والكلام واللعب؟',
        answers: [
          { german: 'Nach dem Krabbeln kommt das Laufen.', arabic: 'بعد الحبو يأتي المشي.' },
          { german: 'Das Sprechen verbessert sich täglich.', arabic: 'الكلام يتحسن يوميًا.' },
          { german: 'Beim Spielen lernen Kinder viel.', arabic: 'أثناء اللعب يتعلم الأطفال كثيرًا.' }
        ]
      }
    ]
  },
  {
    id: 'pregnancy-and-baby-care',
    title: 'الحمل والولادة والرعاية الطبية — Schwangerschaft & Pflege',
    questions: [
      {
        id: 8,
        questionGerman: 'Wie lange dauert die Schwangerschaft und wie verlief die Geburt?',
        questionArabic: 'كم يستمر الحمل وكيف مرت الولادة؟',
        answers: [
          { german: 'Die Schwangerschaft dauert etwa neun Monate.', arabic: 'الحمل يستمر حوالي تسعة أشهر.' },
          { german: 'Die Geburt verlief ohne Probleme.', arabic: 'الولادة مرت دون مشاكل.' },
          { german: 'Die Entbindung fand im Krankenhaus statt.', arabic: 'تم الوضع في المستشفى.' }
        ]
      },
      {
        id: 9,
        questionGerman: 'Wer hilft der Mutter und wo haben wir einen Termin?',
        questionArabic: 'من يساعد الأم وعند من لدينا موعد؟',
        answers: [
          { german: 'Die Hebamme hilft der Mutter.', arabic: 'القابلة تساعد الأم.' },
          { german: 'Wir haben einen Termin beim Kinderarzt.', arabic: 'لدينا موعد عند طبيب الأطفال.' }
        ]
      },
      {
        id: 10,
        questionGerman: 'Wie beruhigt sich das Baby und woraus trinkt es?',
        questionArabic: 'كيف يهدأ الرضيع ومن أين يشرب؟',
        answers: [
          { german: 'Das Baby beruhigt sich mit dem Schnuller.', arabic: 'يهدأ الرضيع بالمصاصة.' },
          { german: 'Das Baby trinkt aus der Flasche.', arabic: 'الرضيع يشرب من الرضاعة.' }
        ]
      },
      {
        id: 11,
        questionGerman: 'Was muss bei Babynahrung und Impfung beachtet werden?',
        questionArabic: 'ماذا يجب الانتباه له في غذاء الرضيع والتطعيم؟',
        answers: [
          { german: 'Babynahrung muss gut kontrolliert werden.', arabic: 'يجب فحص غذاء الرضيع جيدًا.' },
          { german: 'Die Impfung schützt vor Krankheiten.', arabic: 'التطعيم يحمي من الأمراض.' }
        ]
      },
      {
        id: 12,
        questionGerman: 'Wie wechseln wir die Windel und wo spazieren wir?',
        questionArabic: 'كيف نغيّر الحفاضة وأين نتنزه؟',
        answers: [
          { german: 'Wir wechseln die Windel regelmäßig.', arabic: 'نغيّر الحفاضة بانتظام.' },
          { german: 'Wir spazieren mit dem Kinderwagen.', arabic: 'نتنزه بعربة الأطفال.' }
        ]
      }
    ]
  },
  {
    id: 'baby-clothes-and-gear',
    title: 'ملابس ومستلزمات الأطفال — Kleidung & Babybedarf',
    questions: [
      {
        id: 13,
        questionGerman: 'Welche Kleidung hält das Baby und Kind warm?',
        questionArabic: 'ما الملابس التي تحافظ على دفء الرضيع والطفل؟',
        answers: [
          { german: 'Der Strampler ist weich und warm.', arabic: 'السلوبيت ناعم ودافئ.' },
          { german: 'Der Kinderpullover hält im Winter warm.', arabic: 'كنزة الأطفال تدفئ في الشتاء.' },
          { german: 'Im Schlafsack schläft das Baby sicher.', arabic: 'في كيس النوم ينام الرضيع بأمان.' },
          { german: 'Fäustlinge wärmen die Hände im Schnee.', arabic: 'القفازات تدفئ اليدين في الثلج.' }
        ]
      },
      {
        id: 14,
        questionGerman: 'Was zieht man an oder bindet dem Baby um?',
        questionArabic: 'ماذا يُلبس أو يُربط للرضيع؟',
        answers: [
          { german: 'Die Latzhose passt gut zum Pullover.', arabic: 'البنطال ذو الحمالات يليق جيدًا مع الكنزة.' },
          { german: 'Wir binden dem Baby ein Lätzchen um.', arabic: 'نربط للرضيع مريلة الطعام.' },
          { german: 'Ein Body aus Baumwolle ist angenehm.', arabic: 'البودي القطني مريح للرضيع.' },
          { german: 'Unter der Hose trägt er eine Strumpfhose.', arabic: 'تحت البنطال يرتدي جوارب طويلة.' },
          { german: 'Draußen braucht das Baby eine Mütze.', arabic: 'في الخارج يحتاج الرضيع إلى قبعة.' },
          { german: 'Die Babyjacke ist winddicht.', arabic: 'جاكيت الرضيع مقاوم للرياح.' }
        ]
      },
      {
        id: 15,
        questionGerman: 'Welche Dinge gehen leicht verloren oder sind praktisch unterwegs?',
        questionArabic: 'ما الأشياء التي تضيع بسهولة أو تكون عملية أثناء التنقل؟',
        answers: [
          { german: 'Die Babysöckchen gehen leicht verloren.', arabic: 'جوارب الرضيع الصغيرة تضيع بسهولة.' },
          { german: 'Feuchttücher sind praktisch unterwegs.', arabic: 'المناديل المبللة عملية أثناء التنقل.' }
        ]
      },
      {
        id: 16,
        questionGerman: 'Wo liegen Spucktuch und Wickelauflage?',
        questionArabic: 'أين يوضع قماش التجشؤ ومفرش تغيير الحفاضات؟',
        answers: [
          { german: 'Das Spucktuch liegt auf der Schulter.', arabic: 'قماش التجشؤ موضوع على الكتف.' },
          { german: 'Die Wickelauflage liegt auf der Kommode.', arabic: 'مفرش التغيير موضوع على الخزانة.' }
        ]
      },
      {
        id: 17,
        questionGerman: 'Wozu dienen Fläschchen, Schnuller und Milchpumpe?',
        questionArabic: 'ما دور الرضاعة الصغيرة والمصاصة وشفاط الحليب؟',
        answers: [
          { german: 'Ich mache das Fläschchen warm.', arabic: 'أقوم بتدفئة الرضاعة الصغيرة.' },
          { german: 'Der Schnuller ist sauber ausgekocht.', arabic: 'المصاصة معقمة جيدًا.' },
          { german: 'Die Milchpumpe hilft beim Abpumpen.', arabic: 'شفاط الحليب يساعد في سحب الحليب.' }
        ]
      },
      {
        id: 18,
        questionGerman: 'Wie transportiert und setzt man das Kind?',
        questionArabic: 'كيف يتم تنقل الطفل وجلوسه؟',
        answers: [
          { german: 'Der Kinderwagen passt in den Kofferraum.', arabic: 'عربة الأطفال تناسب صندوق السيارة.' },
          { german: 'Mit der Tragehilfe hat man die Hände frei.', arabic: 'بحمالة الطفل تبقى يداك حرتين.' },
          { german: 'Das Kind sitzt im Hochstuhl am Tisch.', arabic: 'الطفل يجلس في الكرسي المرتفع على المائدة.' }
        ]
      }
    ]
  },
  {
    id: 'toys-and-play',
    title: 'الألعاب والترفيه — Spielzeug & Freizeit',
    questions: [
      {
        id: 19,
        questionGerman: 'Was spielt das Kind und womit baut es?',
        questionArabic: 'بماذا يلعب الطفل وماذا يبني؟',
        answers: [
          { german: 'Sie spielt gern mit ihrer Puppe.', arabic: 'هي تحب اللعب بدميتها.' },
          { german: 'Er baut ein Haus aus Lego.', arabic: 'هو يبني منزلًا من الليغو.' },
          { german: 'Wir machen zusammen ein Puzzle.', arabic: 'نركّب بازل معًا.' },
          { german: 'Er spielt mit dem Ball.', arabic: 'هو يلعب بالكرة.' },
          { german: 'Er spielt gern Fußball.', arabic: 'يحب لعب كرة القدم.' }
        ]
      },
      {
        id: 20,
        questionGerman: 'Wo liegt der Teddybär und was soll aufgeräumt werden?',
        questionArabic: 'أين يقع الدبدوب وماذا يجب ترتيبه؟',
        answers: [
          { german: 'Der Teddybär liegt im Bett.', arabic: 'الدبدوب موجود في السرير.' },
          { german: 'Räum bitte dein Spielzeug auf.', arabic: 'رتّب ألعابك من فضلك.' }
        ]
      },
      {
        id: 21,
        questionGerman: 'Was wünschen sich Kinder oder was schauen wir?',
        questionArabic: 'ماذا تطلب الأطفال أو ماذا نشاهد؟',
        answers: [
          { german: 'Sie möchte ein Fahrrad.', arabic: 'تريد دراجة.' },
          { german: 'Wir schauen einen Zeichentrickfilm.', arabic: 'سنشاهد فيلم كرتون.' }
        ]
      },
      {
        id: 22,
        questionGerman: 'Wie regelt man die Bildschirmzeit für Kinder im Alltag?',
        questionArabic: 'كيف ننظّم وقت الشاشات للأطفال في الحياة اليومية؟',
        answers: [
          { german: 'Kinder dürfen nur eine Stunde pro Tag fernsehen.', arabic: 'يُسمح للأطفال بمشاهدة التلفاز ساعة واحدة فقط يوميًا.' },
          { german: 'Vor dem Schlafengehen schalten wir das Tablet aus.', arabic: 'قبل النوم نطفئ الجهاز اللوحي.' }
        ]
      }
    ]
  },
  {
    id: 'education-and-values',
    title: 'التربية والقيم — Erziehung & Werte',
    questions: [
      {
        id: 23,
        questionGerman: 'Was braucht die Erziehung und was hilft beim Lernen?',
        questionArabic: 'ماذا تحتاج التربية وماذا يساعد في التعلم؟',
        answers: [
          { german: 'Erziehung braucht Geduld und Liebe.', arabic: 'التربية تحتاج إلى صبر وحب.' },
          { german: 'Disziplin hilft beim Lernen.', arabic: 'الانضباط يساعد في التعلم.' }
        ]
      },
      {
        id: 24,
        questionGerman: 'Wie sollen Belohnung und Bestrafung sein?',
        questionArabic: 'كيف تكون المكافأة والعقاب؟',
        answers: [
          { german: 'Für gute Arbeit gibt es eine Belohnung.', arabic: 'على العمل الجيد توجد مكافأة.' },
          { german: 'Eine Bestrafung sollte fair sein.', arabic: 'العقاب يجب أن يكون عادلًا.' }
        ]
      },
      {
        id: 25,
        questionGerman: 'Was müssen Kinder beachten und wofür übernehmen sie Verantwortung?',
        questionArabic: 'ماذا يجب أن يراعي الأطفال وعن ماذا يتحملون المسؤولية؟',
        answers: [
          { german: 'Alle müssen die Regeln beachten.', arabic: 'الجميع يجب أن يلتزم بالقواعد.' },
          { german: 'Kinder brauchen klare Grenzen.', arabic: 'الأطفال يحتاجون إلى حدود واضحة.' },
          { german: 'Sie übernimmt Verantwortung für das Team.', arabic: 'هي تتحمل المسؤولية عن الفريق.' }
        ]
      }
    ]
  },
  {
    id: 'school-routine-and-care',
    title: 'المدرسة والواجبات والنوم — Schule, Hausaufgaben & Schlaf',
    questions: [
      {
        id: 26,
        questionGerman: 'Wie viele Kinder haben wir und wohin gehen sie?',
        questionArabic: 'كم عدد الأطفال وإلى أين يذهبون؟',
        answers: [
          { german: 'Wir haben zwei Kinder.', arabic: 'لدينا طفلان.' },
          { german: 'Unsere Tochter geht in den Kindergarten.', arabic: 'ابنتنا تذهب إلى الحضانة.' },
          { german: 'Mit sechs Jahren kommt man in die Grundschule.', arabic: 'في سن السادسة يدخل الطفل المدرسة الابتدائية.' }
        ]
      },
      {
        id: 27,
        questionGerman: 'Wie bringen und holen wir die Kinder zur Schule?',
        questionArabic: 'كيف نوصّل الأطفال إلى المدرسة ونستلمهم؟',
        answers: [
          { german: 'Ich bringe die Kinder zur Schule.', arabic: 'أوصل الأطفال إلى المدرسة.' },
          { german: 'Ich hole ihn um zwei ab.', arabic: 'سأذهب لأخذه في الثانية.' }
        ]
      },
      {
        id: 28,
        questionGerman: 'Wie läuft der Schulalltag mit Hausaufgaben und Zeugnis?',
        questionArabic: 'كيف يسير اليوم الدراسي مع الواجبات والشهادة؟',
        answers: [
          { german: 'Ich mache nachmittags meine Hausaufgaben.', arabic: 'أحل واجباتي بعد الظهر.' },
          { german: 'Die Kinder machen Hausaufgaben.', arabic: 'الأطفال يعملون الواجبات المنزلية.' },
          { german: 'Das Zeugnis ist sehr gut.', arabic: 'الشهادة ممتازة جدًا.' }
        ]
      },
      {
        id: 29,
        questionGerman: 'Was ist in der Schule wichtig und was gehört zur Betreuung?',
        questionArabic: 'ما المهم في المدرسة وماذا يخص الرعاية؟',
        answers: [
          { german: 'Der Schulranzen ist heute schwer.', arabic: 'حقيبة المدرسة ثقيلة اليوم.' },
          { german: 'Ich habe ein Pausenbrot eingepackt.', arabic: 'وضعت ساندويتش الاستراحة في الحقيبة.' },
          { german: 'Die Kinderbetreuung ist gut organisiert.', arabic: 'رعاية الأطفال منظمة جيدًا.' },
          { german: 'Die Adoption wurde offiziell bestätigt.', arabic: 'تم تأكيد التبني رسميًا.' }
        ]
      },
      {
        id: 30,
        questionGerman: 'Wann müssen Kinder schlafen und aufstehen?',
        questionArabic: 'متى يجب أن ينام الأطفال ويستيقظوا؟',
        answers: [
          { german: 'Er muss um acht ins Bett.', arabic: 'يجب أن ينام في الثامنة.' },
          { german: 'Das Kind schläft schon.', arabic: 'الطفل نائم بالفعل.' },
          { german: 'Wir müssen früh aufstehen.', arabic: 'يجب أن نستيقظ مبكرًا.' },
          { german: 'Die Kinder sind müde.', arabic: 'الأطفال متعبون.' }
        ]
      },
      {
        id: 31,
        questionGerman: 'Was lest ihr vor dem Schlafengehen und wie bereitet ihr den Schulausflug vor?',
        questionArabic: 'ماذا تقرؤون قبل النوم وكيف تجهزون للرحلة المدرسية؟',
        answers: [
          { german: 'Ich lese meinem Sohn jeden Abend eine Geschichte vor.', arabic: 'أقرأ لابني قصة كل مساء.' },
          { german: 'Für den Schulausflug braucht er eine Trinkflasche und Sonnencreme.', arabic: 'للرحلة المدرسية يحتاج إلى زجاجة ماء وكريم واقٍ من الشمس.' }
        ]
      }
    ]
  },
  {
    id: 'behavior-health-and-safety',
    title: 'السلوك والصحة والسلامة — Verhalten, Gesundheit & Sicherheit',
    questions: [
      {
        id: 32,
        questionGerman: 'Wie verhalten sich die Kinder und wie reagieren Eltern?',
        questionArabic: 'كيف يتصرف الأطفال وكيف يتفاعل الأهل؟',
        answers: [
          { german: 'Er ist ein braves Kind.', arabic: 'هو طفل مؤدب.' },
          { german: 'Wir loben ihn oft.', arabic: 'نمدحه كثيرًا.' },
          { german: 'Sie ist sehr ruhig.', arabic: 'هي هادئة جدًا.' },
          { german: 'Sie ist sehr neugierig.', arabic: 'هي فضولية جدًا.' },
          { german: 'Er teilt gern mit anderen.', arabic: 'يحب المشاركة مع الآخرين.' },
          { german: 'Sie streiten um das Spielzeug.', arabic: 'يتشاجران على اللعبة.' },
          { german: 'Sie hilft ihrer Mutter.', arabic: 'هي تساعد أمها.' }
        ]
      },
      {
        id: 33,
        questionGerman: 'Welche Gefühle zeigen Kinder?',
        questionArabic: 'ما المشاعر التي يظهرها الأطفال؟',
        answers: [
          { german: 'Sie schreit zu laut.', arabic: 'هي تصرخ بصوت عالٍ جدًا.' },
          { german: 'Die Kinder lachen laut.', arabic: 'الأطفال يضحكون بصوت عالٍ.' },
          { german: 'Das Kind weint.', arabic: 'الطفل يبكي.' },
          { german: 'Er hat Angst im Dunkeln.', arabic: 'هو يخاف في الظلام.' }
        ]
      },
      {
        id: 34,
        questionGerman: 'Was passiert bei Gesundheit, Hygiene und Sicherheit?',
        questionArabic: 'ماذا يحدث في الصحة والنظافة والسلامة؟',
        answers: [
          { german: 'Das Baby hat Hunger.', arabic: 'الطفل الرضيع جائع.' },
          { german: 'Sie hat Hunger.', arabic: 'هي جائعة.' },
          { german: 'Das Kind hat Fieber.', arabic: 'الطفل مصاب بحمى.' },
          { german: 'Er hat einen Zahn verloren.', arabic: 'لقد فقد سنًا.' },
          { german: 'Er muss die Zähne putzen.', arabic: 'يجب أن ينظف أسنانه.' },
          { german: 'Er hat sich wehgetan.', arabic: 'لقد أصاب نفسه.' },
          { german: 'Bitte sei vorsichtig!', arabic: 'من فضلك كن حذرًا!' },
          { german: 'Er hat seine Jacke vergessen.', arabic: 'نسي سترته.' }
        ]
      },
      {
        id: 35,
        questionGerman: 'Wie beruhigst du ein Kind bei einem Wutanfall?',
        questionArabic: 'كيف تهدئ طفلًا أثناء نوبة غضب؟',
        answers: [
          { german: 'Ich bleibe ruhig und spreche leise mit ihm.', arabic: 'أبقى هادئًا وأتحدث معه بصوت منخفض.' },
          { german: 'Wir atmen zusammen tief ein und aus.', arabic: 'نتنفس معًا بعمق شهيقًا وزفيرًا.' }
        ]
      },
      {
        id: 36,
        questionGerman: 'Was machst du, wenn ein Kind beim Spielen hinfällt?',
        questionArabic: 'ماذا تفعل إذا وقع طفل أثناء اللعب؟',
        answers: [
          { german: 'Ich kühle die Stelle und klebe ein Pflaster darauf.', arabic: 'أبرّد المكان وأضع عليه لاصقًا طبيًا.' },
          { german: 'Wir prüfen, ob es ihm wirklich gut geht.', arabic: 'نتأكد مما إذا كان بخير فعلًا.' }
        ]
      }
    ]
  }
];

function QuestionRow({ item, renderColoredGermanWord, searchTerm }) {
  const rowRef = useRef(null);
  const arRef = useRef(null);
  const deRef = useRef(null);
  const [stackGerman, setStackGerman] = useState(false);

  useEffect(() => {
    const checkLayout = () => {
      const row = rowRef.current;
      const ar = arRef.current;
      const de = deRef.current;
      if (!row || !ar || !de) return;

      const prevWhiteSpace = de.style.whiteSpace;
      const prevFlexBasis = de.style.flexBasis;
      de.style.whiteSpace = 'nowrap';
      de.style.flexBasis = 'auto';

      const available = row.clientWidth - ar.offsetWidth - 12;
      const needed = de.scrollWidth;

      de.style.whiteSpace = prevWhiteSpace;
      de.style.flexBasis = prevFlexBasis;

      setStackGerman(needed > available || available < 120);
    };

    checkLayout();
    window.addEventListener('resize', checkLayout);
    return () => window.removeEventListener('resize', checkLayout);
  }, [item.questionArabic, item.questionGerman, searchTerm]);

  return (
    <div
      ref={rowRef}
      className={`question-row ${stackGerman ? 'stacked' : ''}`}
    >
      <div ref={arRef} className="arabic-sentence question-ar">
        {item.questionArabic}
      </div>
      <div ref={deRef} className="german-sentence question-de">
        {renderColoredGermanWord(item.questionGerman)}
      </div>
    </div>
  );
}

export default function SentencesKidsParenting() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openAnswers, setOpenAnswers] = useState({});

  const totalQuestionsCount = categoriesData.reduce(
    (acc, cat) => acc + cat.questions.length,
    0
  );

  const toggleAnswers = (e, id) => {
    e.stopPropagation();
    setOpenAnswers((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
  };

  return (
    <div style={{ padding: '15px 10px 45px 10px', color: 'inherit', background: 'transparent', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: bold;
          margin-bottom: 8px;
          color: inherit;
        }
        .total-count-badge {
          text-align: center;
          font-size: 1.15rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #22c55e;
          direction: rtl;
        }
        .search-input {
          display: block;
          width: 100%;
          max-width: 500px;
          margin: 0 auto 20px auto;
          padding: 10px 14px;
          border-radius: 14px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
        }
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 35px 0 15px 0;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          direction: rtl;
          scroll-margin-top: 20px;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 30px;
          align-items: center;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .vocab-card {
          position: relative;
          width: 100%;
          max-width: 500px;
          border: 2px solid currentColor;
          border-radius: 25px 8px;
          padding: 20px 18px 26px 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .item-number {
          position: absolute;
          top: -11px;
          left: 20px;
          min-width: 24px;
          height: 22px;
          padding: 0 5px;
          border-radius: 12px;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 2;
        }
        .audio-icon {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.15rem;
          z-index: 2;
          pointer-events: none;
        }
        .question-row {
          display: flex;
          flex-direction: row;
          direction: rtl;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          gap: 12px;
          flex-wrap: nowrap;
        }
        .question-row.stacked {
          flex-wrap: wrap;
          gap: 6px;
        }
        .question-ar {
          flex: 0 0 auto;
          white-space: nowrap;
          text-align: right;
          direction: rtl;
        }
        .question-de {
          flex: 1 1 auto;
          min-width: 0;
          text-align: left;
          direction: ltr;
        }
        .question-row.stacked .question-ar {
          flex: 1 0 100%;
          white-space: normal;
        }
        .question-row.stacked .question-de {
          flex: 1 0 100%;
          text-align: left;
          white-space: normal;
        }
        .answers-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px dashed rgba(128, 128, 128, 0.55);
          padding-top: 12px;
        }
        .answer-box {
          border: 1.5px solid rgba(128, 128, 128, 0.65);
          border-radius: 20px 6px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          transition: border-color 0.2s ease;
        }
        .answer-box:hover {
          border-color: #00bfff;
        }
        .german-sentence {
          font-size: 1.02rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          word-break: break-word;
        }
        .arabic-sentence {
          font-size: 1.02rem;
          font-weight: bold;
          text-align: right;
          direction: rtl;
          word-break: break-word;
        }
        .toggle-answers-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 20px 6px;
          padding: 5px 18px;
          font-size: 0.85rem;
          font-weight: bold;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          transition: opacity 0.2s ease, transform 0.15s ease;
        }
        .toggle-answers-btn:hover {
          opacity: 0.92;
        }
        .toggle-answers-btn.show {
          background-color: #16a34a;
        }
        .toggle-answers-btn.hide {
          background-color: #ef4444;
        }
      `}</style>

      <h1 className="page-title">أسئلة وأجوبة: الأطفال والتربية والمدرسة باللغة الألمانية</h1>

      <div className="total-count-badge">
        إجمالي عدد الأسئلة المتاحة: <span>{totalQuestionsCount}</span> سؤال
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="ابحث في الأسئلة أو الإجابات (عربي / ألماني)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {categoriesData.map((category) => {
        const query = searchTerm.trim().toLowerCase();
        const filteredQuestions = category.questions.filter((item) => {
          if (!query) return true;
          const inQuestion =
            item.questionGerman.toLowerCase().includes(query) ||
            item.questionArabic.includes(searchTerm);
          const inAnswers = item.answers.some(
            (ans) =>
              ans.german.toLowerCase().includes(query) ||
              ans.arabic.includes(searchTerm)
          );
          return inQuestion || inAnswers;
        });

        if (filteredQuestions.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            <h2 className="category-title">{category.title}</h2>
            <div className="cards-container">
              {filteredQuestions.map((item) => {
                const isOpen = !!openAnswers[item.id];

                return (
                  <div
                    key={item.id}
                    className="vocab-card"
                    onClick={() => speakGerman(item.questionGerman)}
                  >
                    <div className="item-number">{item.id}</div>
                    <div className="audio-icon">🔊</div>

                    <QuestionRow
                      item={item}
                      renderColoredGermanWord={renderColoredGermanWord}
                      searchTerm={searchTerm}
                    />

                    {isOpen && (
                      <div className="answers-list">
                        {item.answers.map((ans, idx) => (
                          <div
                            key={idx}
                            className="answer-box"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakGerman(ans.german);
                            }}
                          >
                            <div className="arabic-sentence">{ans.arabic}</div>
                            <div className="german-sentence">
                              {renderColoredGermanWord(ans.german)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      className={`toggle-answers-btn ${isOpen ? 'hide' : 'show'}`}
                      onClick={(e) => toggleAnswers(e, item.id)}
                    >
                      {isOpen ? 'إخفاء الإجابات' : 'إظهار الإجابات'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}