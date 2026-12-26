import React, { useState, useEffect, useRef } from 'react';

const legumesAndHerbsSentencesData = [
  // البقوليات — Hülsenfrüchte
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'البقوليات — Hülsenfrüchte',
    german: 'die Hülsenfrüchte',
    pluralWord: '',
    arabic: 'البقوليات',
    sentences: [
      { german: 'Hülsenfrüchte sind reich an Eiweiß.', arabic: 'البقوليات غنية بالبروتين.' },
      { german: 'Wir essen oft Hülsenfrüchte im Winter.', arabic: 'نأكل البقوليات كثيرًا في الشتاء.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'البقوليات — Hülsenfrüchte',
    german: 'die Bohne',
    pluralWord: 'die Bohnen',
    arabic: 'الفاصوليا',
    sentences: [
      { german: 'Grüne Bohnen sind gesund und lecker.', arabic: 'الفاصوليا الخضراء صحية ولذيذة.' },
      { german: 'Ich koche Bohnen mit Tomatensoße.', arabic: 'أطبخ الفاصوليا بصلصة الطماطم.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'البقوليات — Hülsenfrüchte',
    german: 'die Erbse',
    pluralWord: 'die Erbsen',
    arabic: 'البازلاء',
    sentences: [
      { german: 'Erbsen und Karotten passen gut zusammen.', arabic: 'البازلاء والجزر يليقان معًا.' },
      { german: 'Ich kaufe frische Erbsen auf dem Markt.', arabic: 'أشتري بازلاء طازجة من السوق.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'البقوليات — Hülsenfrüchte',
    german: 'die Linse',
    pluralWord: 'die Linsen',
    arabic: 'العدس',
    sentences: [
      { german: 'Linsensuppe wärmt im Winter.', arabic: 'شوربة العدس تدفئ في الشتاء.' },
      { german: 'Rote Linsen kochen sehr schnell.', arabic: 'العدس الأحمر يُطهى بسرعة جدًا.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'البقوليات — Hülsenfrüchte',
    german: 'die Kichererbsen',
    pluralWord: 'die Kichererbsen',
    arabic: 'الحمص',
    sentences: [
      { german: 'Aus Kichererbsen macht man Hummus.', arabic: 'يُصنع من الحمص حمص مطحون.' },
      { german: 'Ich weiche Kichererbsen über Nacht ein.', arabic: 'أنقع الحمص طوال الليل.' }
    ]
  },
  // إضافات البقوليات
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'البقوليات — Hülsenfrüchte',
    german: 'die Sojabohne',
    pluralWord: 'die Sojabohnen',
    arabic: 'فول الصويا',
    sentences: [
      { german: 'Sojabohnen werden für Tofu verwendet.', arabic: 'يُستخدم فول الصويا لصنع التوفو.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'البقوليات — Hülsenfrüchte',
    german: 'die Dicke Bohne / die Ackerbohne',
    pluralWord: 'die Ackerbohnen',
    arabic: 'الفول العريض',
    sentences: [
      { german: 'Ackerbohnen sind in der Küche beliebt.', arabic: 'الفول العريض محبوب في المطبخ.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'البقوليات — Hülsenfrüchte',
    german: 'die Weiße Bohne',
    pluralWord: 'die Weißen Bohnen',
    arabic: 'الفاصوليا البيضاء',
    sentences: [
      { german: 'Weiße Bohnen passen gut in Eintöpfe.', arabic: 'الفاصوليا البيضاء تليق جيدًا في اليخنات.' }
    ]
  },

  // الأعشاب الورقية والمنكهات الطبيعية — Kräuter und Gewürze
  {
    id: 9,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'die Petersilie',
    pluralWord: '',
    arabic: 'البقدونس',
    sentences: [
      { german: 'Petersilie passt zu fast jedem Gericht.', arabic: 'البقدونس يليق مع أغلب الأطباق.' },
      { german: 'Ich hacke die Petersilie fein.', arabic: 'أفرم البقدونس ناعمًا.' }
    ]
  },
  {
    id: 10,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'die Minze',
    pluralWord: '',
    arabic: 'النعناع',
    sentences: [
      { german: 'Frische Minze schmeckt erfrischend.', arabic: 'النعناع الطازج منعش.' },
      { german: 'Wir machen Tee mit Minze.', arabic: 'نعمل شايًا بالنعناع.' }
    ]
  },
  {
    id: 11,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Koriander',
    pluralWord: '',
    arabic: 'الكزبرة',
    sentences: [
      { german: 'Frischer Koriander duftet stark.', arabic: 'الكزبرة الطازجة رائحتها قوية.' },
      { german: 'Ich gebe Koriander über die Suppe.', arabic: 'أضيف الكزبرة فوق الشوربة.' }
    ]
  },
  {
    id: 12,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Dill',
    pluralWord: '',
    arabic: 'الشبت',
    sentences: [
      { german: 'Dill passt gut zu Fisch und Joghurt.', arabic: 'الشبت يليق جيدًا مع السمك والزبادي.' },
      { german: 'Ich streue Dill über den Salat.', arabic: 'أرش الشبت فوق السلطة.' }
    ]
  },
  {
    id: 13,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Schnittlauch',
    pluralWord: '',
    arabic: 'الثوم المعمر',
    sentences: [
      { german: 'Schnittlauch schmeckt mild nach Zwiebel.', arabic: 'الثوم المعمر طعمه خفيف شبيه بالبصل.' },
      { german: 'Wir geben Schnittlauch auf das Ei.', arabic: 'نضع الثوم المعمر على البيضة.' }
    ]
  },
  {
    id: 14,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Rosmarin',
    pluralWord: '',
    arabic: 'إكليل الجبل (الروزماري)',
    sentences: [
      { german: 'Rosmarin passt gut zu Kartoffeln.', arabic: 'الروزماري يليق جيدًا مع البطاطس.' },
      { german: 'Wir braten Fleisch mit Rosmarin.', arabic: 'نحمر اللحم مع الروزماري.' }
    ]
  },
  {
    id: 15,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Thymian',
    pluralWord: '',
    arabic: 'الزعتر البري',
    sentences: [
      { german: 'Thymian ist ein aromatisches Kraut.', arabic: 'الزعتر البري عشب عطري.' },
      { german: 'Ich nutze Thymian für die Soße.', arabic: 'أستخدم الزعتر البري للصلصة.' }
    ]
  },
  {
    id: 16,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Ingwer',
    pluralWord: '',
    arabic: 'الزنجبيل',
    sentences: [
      { german: 'Ingwer schmeckt scharf und frisch.', arabic: 'الزنجبيل طعمه حار ومنعش.' },
      { german: 'Ich trinke Tee mit Ingwer.', arabic: 'أشرب شايًا بالزنجبيل.' }
    ]
  },
  // إضافات الأعشاب والمنكهات
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'das Basilikum',
    pluralWord: '',
    arabic: 'الريحان',
    sentences: [
      { german: 'Basilikum passt perfekt zu Tomaten.', arabic: 'الريحان يليق تمامًا مع الطماطم.' }
    ]
  },
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Oregano',
    pluralWord: '',
    arabic: 'الأوريجانو / الزعتر الإيطالي',
    sentences: [
      { german: 'Oregano gehört oft auf die Pizza.', arabic: 'الأوريجانو يكون غالبًا فوق البيتزا.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'das Lorbeerblatt',
    pluralWord: 'die Lorbeerblätter',
    arabic: 'ورق اللورا',
    sentences: [
      { german: 'Ein Lorbeerblatt gibt der Suppe Aroma.', arabic: 'ورقة اللورا تعطي الشوربة نكهة.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'die Salbei',
    pluralWord: '',
    arabic: 'المريمية',
    sentences: [
      { german: 'Salbeitee hilft bei Halsschmerzen.', arabic: 'شاي المريمية يساعد في التهاب الحلق.' }
    ]
  },
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Kurkuma',
    pluralWord: '',
    arabic: 'الكركم',
    sentences: [
      { german: 'Kurkuma färbt den Reis gelb.', arabic: 'الكركم يلوّن الأرز بالأصفر.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Zimt',
    pluralWord: '',
    arabic: 'القرفة',
    sentences: [
      { german: 'Zimt passt gut zu Äpfeln.', arabic: 'القرفة تليق جيدًا مع التفاح.' }
    ]
  },
  // إضافات الأعشاب الورقية
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'die Pfefferminze',
    pluralWord: '',
    arabic: 'النعناع الفلفلي',
    sentences: [
      { german: 'Pfefferminze schmeckt stark und kühl.', arabic: 'النعناع الفلفلي طعمه قوي ومنعش.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Estragon',
    pluralWord: '',
    arabic: 'الطرخون',
    sentences: [
      { german: 'Estragon passt gut zu Hähnchen.', arabic: 'الطرخون يليق جيدًا مع الدجاج.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Majoran',
    pluralWord: '',
    arabic: 'المردقوش',
    sentences: [
      { german: 'Majoran wird oft in Suppen verwendet.', arabic: 'يُستخدم المردقوش كثيرًا في الشوربة.' }
    ]
  },
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Liebstöckel',
    pluralWord: '',
    arabic: 'الكرفس الجبلي (عشب الماجي)',
    sentences: [
      { german: 'Liebstöckel schmeckt intensiv nach Brühe.', arabic: 'الكرفس الجبلي طعمه قريب جدًا من المرق.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'die Zitronenmelisse',
    pluralWord: '',
    arabic: 'المليسة / بلسم الليمون',
    sentences: [
      { german: 'Zitronenmelisse duftet nach Zitrone.', arabic: 'المليسة رائحتها تشبه الليمون.' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'الأعشاب الورقية والمنكهات الطبيعية',
    german: 'der Lavendel',
    pluralWord: '',
    arabic: 'الخزامى',
    sentences: [
      { german: 'Lavendel wird manchmal für Gebäck genutzt.', arabic: 'يُستخدم الخزامى أحيانًا في المخبوزات.' }
    ]
  },

  // النكهات والتوابل — Gewürze & Aromen (السكر والملح في البداية)
  {
    id: 29,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Zucker',
    pluralWord: 'die Zucker',
    arabic: 'السكر',
    sentences: [
      { german: 'Ich trinke Kaffee ohne Zucker.', arabic: 'أشرب القهوة بدون سكر.' }
    ]
  },
  {
    id: 30,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'das Salz',
    pluralWord: 'die Salze',
    arabic: 'الملح',
    sentences: [
      { german: 'Die Suppe braucht noch etwas Salz.', arabic: 'الشوربة تحتاج قليلًا من الملح.' }
    ]
  },
  {
    id: 31,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Pfeffer',
    pluralWord: '',
    arabic: 'الفلفل الأسود',
    sentences: [
      { german: 'Ich mahle frischen Pfeffer über das Essen.', arabic: 'أطحن فلفلًا أسود طازجًا فوق الطعام.' }
    ]
  },
  {
    id: 32,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'das Gewürz',
    pluralWord: 'die Gewürze',
    arabic: 'التوابل / البهارات',
    sentences: [
      { german: 'Gewürze geben dem Essen Geschmack.', arabic: 'التوابل تعطي الطعام نكهة.' }
    ]
  },
  {
    id: 33,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Kümmel',
    pluralWord: '',
    arabic: 'الكمون',
    sentences: [
      { german: 'Kümmel passt gut zu Brot und Kohl.', arabic: 'الكمون يليق جيدًا مع الخبز والكرنب.' }
    ]
  },
  {
    id: 34,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'das Currypulver',
    pluralWord: '',
    arabic: 'مسحوق الكاري',
    sentences: [
      { german: 'Currypulver passt gut zu Reis und Hähnchen.', arabic: 'مسحوق الكاري يليق جيدًا مع الأرز والدجاج.' }
    ]
  },
  {
    id: 35,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Kardamom',
    pluralWord: '',
    arabic: 'الحبهان / الهيل',
    sentences: [
      { german: 'Kardamom passt gut zum Kaffee.', arabic: 'الحبهان يليق جيدًا مع القهوة.' }
    ]
  },
  {
    id: 36,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'die Nelke / die Gewürznelke',
    pluralWord: 'die Nelken',
    arabic: 'القرنفل',
    sentences: [
      { german: 'Nelken haben ein starkes Aroma.', arabic: 'القرنفل له نكهة قوية.' }
    ]
  },
  {
    id: 37,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'die Muskatnuss',
    pluralWord: 'die Muskatnüsse',
    arabic: 'جوزة الطيب',
    sentences: [
      { german: 'Etwas Muskatnuss passt in Kartoffelpüree.', arabic: 'قليل من جوزة الطيب يليق مع البطاطس المهروسة.' }
    ]
  },
  {
    id: 38,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Safran',
    pluralWord: '',
    arabic: 'الزعفران',
    sentences: [
      { german: 'Safran ist ein teures Gewürz.', arabic: 'الزعفران من التوابل الغالية.' }
    ]
  },
  {
    id: 39,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'das Paprikapulver',
    pluralWord: '',
    arabic: 'البابريكا / مسحوق الفلفل الأحمر الحلو',
    sentences: [
      { german: 'Paprikapulver gibt dem Fleisch Farbe.', arabic: 'البابريكا تعطي اللحم لونًا.' }
    ]
  },
  {
    id: 40,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'das Chilipulver',
    pluralWord: '',
    arabic: 'الشطة المطحونة',
    sentences: [
      { german: 'Chilipulver macht die Soße scharf.', arabic: 'الشطة المطحونة تجعل الصلصة حارة.' }
    ]
  },
  {
    id: 41,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Sternanis',
    pluralWord: '',
    arabic: 'اليانسون النجمي',
    sentences: [
      { german: 'Sternanis passt gut in Wintertee.', arabic: 'اليانسون النجمي يليق جيدًا مع شاي الشتاء.' }
    ]
  },
  {
    id: 42,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'die Vanille',
    pluralWord: '',
    arabic: 'الفانيليا',
    sentences: [
      { german: 'Vanille schmeckt süß in Kuchen.', arabic: 'الفانيليا طعمها حلو في الكيك.' }
    ]
  },
  {
    id: 43,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'das Rosenwasser',
    pluralWord: '',
    arabic: 'ماء الورد',
    sentences: [
      { german: 'Rosenwasser wird für Desserts verwendet.', arabic: 'يُستخدم ماء الورد للحلويات.' }
    ]
  },
  {
    id: 44,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'das Orangenblütenwasser',
    pluralWord: '',
    arabic: 'ماء الزهر',
    sentences: [
      { german: 'Orangenblütenwasser gibt Gebäck eine feine Note.', arabic: 'ماء الزهر يعطي المخبوزات لمسة ناعمة.' }
    ]
  },
  {
    id: 45,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Essig / der Apfelessig',
    pluralWord: '',
    arabic: 'الخل / خل التفاح',
    sentences: [
      { german: 'Ein Schuss Essig passt in den Salat.', arabic: 'رشة خل تليق في السلطة.' }
    ]
  },
  {
    id: 46,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'die Sojasoße',
    pluralWord: 'die Sojasoßen',
    arabic: 'صلصة الصويا',
    sentences: [
      { german: 'Ich würze das Gemüse mit Sojasoße.', arabic: 'أتبل الخضار بصلصة الصويا.' }
    ]
  },
  {
    id: 47,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Rohrzucker / der braune Zucker',
    pluralWord: '',
    arabic: 'السكر البني / سكر القصب',
    sentences: [
      { german: 'Brauner Zucker passt gut zu Keksen.', arabic: 'السكر البني يليق جيدًا مع البسكويت.' }
    ]
  },
  {
    id: 48,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Puderzucker',
    pluralWord: '',
    arabic: 'السكر البودرة',
    sentences: [
      { german: 'Wir streuen Puderzucker auf den Kuchen.', arabic: 'نرش سكر بودرة فوق الكيكة.' }
    ]
  },
  {
    id: 49,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'das Meersalz',
    pluralWord: '',
    arabic: 'ملح البحر',
    sentences: [
      { german: 'Meersalz schmeckt mild und natürlich.', arabic: 'ملح البحر طعمه خفيف وطبيعي.' }
    ]
  },
  {
    id: 50,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'die Hefe',
    pluralWord: 'die Hefen',
    arabic: 'الخميرة',
    sentences: [
      { german: 'Hefe lässt den Teig aufgehen.', arabic: 'الخميرة تجعل العجين يختمر.' }
    ]
  },
  {
    id: 51,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'das Backpulver',
    pluralWord: '',
    arabic: 'بيكنج بودر',
    sentences: [
      { german: 'Für den Kuchen brauchen wir Backpulver.', arabic: 'نحتاج بيكنج بودر للكيكة.' }
    ]
  },
  {
    id: 52,
    categoryNum: 3,
    categoryTitle: 'النكهات والتوابل — Gewürze & Aromen',
    german: 'der Kakao',
    pluralWord: '',
    arabic: 'الكاكاو',
    sentences: [
      { german: 'Kakao macht den Kuchen schokoladig.', arabic: 'الكاكاو يجعل الكيكة بطعم الشوكولاتة.' }
    ]
  }
];

function SentenceRow({ sentence, speakGerman, renderColoredSentence }) {
  const rowRef = useRef(null);
  const arabicRef = useRef(null);
  const germanRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const rowEl = rowRef.current;
    const arabicEl = arabicRef.current;
    const germanEl = germanRef.current;
    if (!rowEl || !arabicEl || !germanEl) return;

    const checkWrap = () => {
      const arabicHeight = arabicEl.offsetHeight;
      const germanHeight = germanEl.offsetHeight;
      const rowWidth = rowEl.clientWidth;
      const arabicWidth = arabicEl.scrollWidth;
      const germanWidth = germanEl.scrollWidth;

      const isWrapped =
        arabicHeight > 36 ||
        germanHeight > 36 ||
        arabicWidth + germanWidth + 34 > rowWidth;

      setStacked(isWrapped);
    };

    checkWrap();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(checkWrap);
      observer.observe(rowEl);
      observer.observe(arabicEl);
      observer.observe(germanEl);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', checkWrap);
    return () => window.removeEventListener('resize', checkWrap);
  }, [sentence.arabic, sentence.german]);

  return (
    <div
      ref={rowRef}
      className={`sentence-row ${stacked ? 'is-stacked' : ''}`}
      onClick={() => speakGerman(sentence.german)}
    >
      <div ref={arabicRef} className="sentence-arabic">
        {sentence.arabic}
      </div>
      <div ref={germanRef} className="sentence-german">
        {renderColoredSentence(sentence.german)}
      </div>
    </div>
  );
}

export default function HuelsenfruechteUndKraeuterSentencesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      const cleanText = text.split('/')[0].trim();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    const article = parts[0]?.toLowerCase();
    const colorMap = {
      der: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    if (colorMap[article]) {
      return (
        <span>
          <span style={{ color: colorMap[article], fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          {parts.slice(1).join(' ')}
        </span>
      );
    }
    return <span style={{ fontWeight: 'bold' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    return sentenceStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = legumesAndHerbsSentencesData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.pluralWord && item.pluralWord.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.sentences &&
        item.sentences.some(
          (s) =>
            s.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.arabic.includes(searchTerm)
        ))
  );

  let lastCategoryNum = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 900;
          margin-bottom: 15px;
          color: inherit;
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 24px;
          width: 100%;
        }
        .search-input {
          width: 90%;
          max-width: 90%;
          padding: 8px 12px;
          border-radius: 20px;
          border: 1px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.88rem;
          font-weight: 700;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }
        .category-heading {
          text-align: center;
          font-size: 1.0rem;
          font-weight: 900;
          margin: 30px 0 15px 0;
          color: #00bfff;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .category-badge {
          background-color: #ff3333;
          color: #ffffff;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          min-width: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 28px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 18px 16px 14px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
          margin-bottom: 15px;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .top-speaker-badge {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          pointer-events: none;
          font-size: 24px;
          line-height: 1;
        }
        .speaker-flip-left {
          display: inline-block;
          transform: none;
        }
        .vocab-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          margin-bottom: 6px;
          gap: 10px;
        }
        .item-number {
          position: absolute;
          top: -10px;
          left: 20px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
          font-weight: bold;
          z-index: 2;
        }
        .arabic-word {
          font-size: 1.05rem;
          font-weight: 900;
          text-align: right;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .german-word {
          font-size: 1.0rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          display: flex;
          align-items: center;
        }
        .plural-row {
          width: 100%;
          margin-top: 8px;
          padding: 8px 14px;
          border-radius: 30px 6px;
          border: 1px dashed rgba(249, 115, 22, 0.65);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
        }
        .plural-label {
          font-size: 0.85rem;
          font-weight: 800;
          color: #f97316;
        }
        .plural-value {
          direction: ltr;
          text-align: left;
          font-size: 0.9rem;
          font-weight: 800;
          color: #f97316;
        }
        .sentences-box {
          width: 100%;
          margin-top: 12px;
          margin-bottom: 10px;
          padding-top: 10px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .sentence-row {
          width: 100%;
          padding: 10px 14px;
          border-radius: 30px 6px;
          border: 1px solid rgba(0, 191, 255, 0.45);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
        }
        .sentence-row.is-stacked {
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.92rem;
          font-weight: 800;
          line-height: 1.5;
          flex-shrink: 0;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.5;
          word-break: break-word;
          overflow-wrap: anywhere;
          flex: 1;
        }
        .sentence-row.is-stacked .sentence-arabic {
          width: 100%;
          text-align: right;
        }
        .sentence-row.is-stacked .sentence-german {
          width: 100%;
          text-align: left;
        }
        .toggle-sentences-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 999px;
          padding: 5px 18px;
          font-size: 0.78rem;
          font-weight: 900;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          line-height: 1.25;
        }
        .toggle-sentences-btn.show-btn {
          background-color: #16a34a;
          border-radius: 30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
        }
      `}
      </style>

      <h1 className="page-title">البقوليات والأعشاب الورقية والنكهات والتوابل (1 - 52)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن بقوليات أو أعشاب أو توابل أو جملة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          const sentences = item.sentences || [];

          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-heading">
                  <span className="category-badge">{item.categoryNum}</span>
                  <span>{item.categoryTitle}</span>
                </div>
              )}
              <div
                className="vocab-card"
                onClick={() => speakGerman(item.german)}
              >
                <div className="item-number">{item.id}</div>

                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">
                    {renderColoredGermanWord(item.german)}
                  </div>
                </div>

                {item.pluralWord && (
                  <div
                    className="plural-row"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakGerman(item.pluralWord);
                    }}
                  >
                    <span className="plural-label">الجمع</span>
                    <span className="plural-value">{item.pluralWord}</span>
                  </div>
                )}

                {isOpen && sentences.length > 0 && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <SentenceRow
                        key={idx}
                        sentence={s}
                        speakGerman={speakGerman}
                        renderColoredSentence={renderColoredSentence}
                      />
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={(e) => toggleCardSentences(item.id, e)}
                  className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                >
                  {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                </button>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}