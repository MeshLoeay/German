import React, { useState, useEffect, useRef } from 'react';

// بيانات الخضراوات والأعشاب (الجمع تحت الكلمة فقط إذا كان موجوداً، والجمل كما هي، بدون تكرار أو صور أو نطق عربي)
const vegetablesSentencesData = [
  // der (مذكر)
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Salat',
    pluralWord: 'die Salate',
    arabic: 'الخس / السلطة',
    sentences: [
      { german: 'Der Salat ist frisch und knackig.', arabic: 'السلطة/الخس طازج ومقرمش.' },
      { german: 'Wir essen heute einen grünen Salat.', arabic: 'نأكل اليوم سلطة خضراء.' },
      { german: 'Der Kopfsalat liegt im Kühlschrank.', arabic: 'الخس موجود في الثلاجة.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Brokkoli',
    pluralWord: 'die Brokkolis',
    arabic: 'البروكلي',
    sentences: [
      { german: 'Der Brokkoli ist sehr gesund.', arabic: 'البروكلي صحي جدًا.' },
      { german: 'Ich koche den Brokkoli mit etwas Salz.', arabic: 'أسلق البروكلي مع قليل من الملح.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Blumenkohl',
    pluralWord: 'die Blumenkohle',
    arabic: 'القرنبيط (الزهرة)',
    sentences: [
      { german: 'Der Blumenkohl ist weiß und frisch.', arabic: 'القرنبيط أبيض وطازج.' },
      { german: 'Wir braten den Blumenkohl im Ofen.', arabic: 'نحمر القرنبيط في الفرن.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Kürbis',
    pluralWord: 'die Kürbisse',
    arabic: 'القرع / اليقطين',
    sentences: [
      { german: 'Im Herbst machen wir eine Kürbissuppe.', arabic: 'في الخريف نعمل شوربة قرع.' },
      { german: 'Der Kürbis ist groß und orange.', arabic: 'القرع كبير وبرتقالي.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Spargel',
    pluralWord: 'die Spargel',
    arabic: 'الهليون',
    sentences: [
      { german: 'Im Frühling ist frischer Spargel beliebt.', arabic: 'في الربيع يكون الهليون الطازج محبوبًا.' },
      { german: 'Wir essen Spargel mit Butter.', arabic: 'نأكل الهليون مع الزبدة.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Lauch',
    pluralWord: 'die Lauche',
    arabic: 'الكراث / بصل أخضر',
    sentences: [
      { german: 'Ich schneide den Lauch in Ringe.', arabic: 'أقطّع الكراث إلى حلقات.' },
      { german: 'Der Lauch passt gut in Suppen.', arabic: 'الكراث يليق جيدًا في الشوربة.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Knoblauch',
    pluralWord: '',
    arabic: 'الثوم',
    sentences: [
      { german: 'Ich brauche zwei Zehen Knoblauch.', arabic: 'أحتاج فصّين من الثوم.' },
      { german: 'Knoblauch gibt dem Essen Geschmack.', arabic: 'الثوم يعطي الطعام نكهة.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Mais',
    pluralWord: '',
    arabic: 'الذرة',
    sentences: [
      { german: 'Der Mais ist gelb und süß.', arabic: 'الذرة صفراء وحلوة.' },
      { german: 'Wir grillen Mais im Sommer.', arabic: 'نشوي الذرة في الصيف.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Spinat',
    pluralWord: '',
    arabic: 'السبانخ',
    sentences: [
      { german: 'Der Spinat enthält viel Eisen.', arabic: 'السبانخ تحتوي على الكثير من الحديد.' },
      { german: 'Ich mag Spinat mit Knoblauch.', arabic: 'أحب السبانخ بالثوم.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Pilz',
    pluralWord: 'die Pilze',
    arabic: 'الفطر / المشروم',
    sentences: [
      { german: 'Die Pilze sind in der Pfanne.', arabic: 'المشروم في المقلاة.' },
      { german: 'Ich esse gern Pizza mit Pilzen.', arabic: 'أحب أكل بيتزا بالمشروم.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Sellerie',
    pluralWord: '',
    arabic: 'الكرفس',
    sentences: [
      { german: 'Sellerie ist wichtig für die Brühe.', arabic: 'الكرفس مهم للمرق.' },
      { german: 'Ich wasche den Sellerie gründlich.', arabic: 'أغسل الكرفس جيدًا.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Fenchel',
    pluralWord: 'die Fenchel',
    arabic: 'الشمر',
    sentences: [
      { german: 'Fencheltee hilft bei der Verdauung.', arabic: 'شاي الشمر يساعد في الهضم.' },
      { german: 'Wir schneiden den Fenchel dünn.', arabic: 'نقطّع الشمر رفيعًا.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Kohl',
    pluralWord: 'die Kohle',
    arabic: 'الملفوف / الكرنب',
    sentences: [
      { german: 'Der Kohl ist im Winter günstig.', arabic: 'الكرنب رخيص في الشتاء.' },
      { german: 'Wir kochen Kohl mit Gewürzen.', arabic: 'نطبخ الكرنب مع التوابل.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Koriander',
    pluralWord: '',
    arabic: 'الكزبرة',
    sentences: [
      { german: 'Frischer Koriander duftet stark.', arabic: 'الكزبرة الطازجة رائحتها قوية.' },
      { german: 'Ich gebe Koriander über die Suppe.', arabic: 'أضيف الكزبرة فوق الشوربة.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Ingwer',
    pluralWord: '',
    arabic: 'الزنجبيل',
    sentences: [
      { german: 'Ingwer schmeckt scharf und frisch.', arabic: 'الزنجبيل طعمه حار ومنعش.' },
      { german: 'Ich trinke Tee mit Ingwer.', arabic: 'أشرب شايًا بالزنجبيل.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Dill',
    pluralWord: '',
    arabic: 'الشبت',
    sentences: [
      { german: 'Dill passt gut zu Fisch und Joghurt.', arabic: 'الشبت يليق جيدًا مع السمك والزبادي.' },
      { german: 'Ich hacke den Dill klein.', arabic: 'أفرم الشبت ناعمًا.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Schnittlauch',
    pluralWord: '',
    arabic: 'الثوم المعمر',
    sentences: [
      { german: 'Schnittlauch schmeckt mild nach Zwiebel.', arabic: 'الثوم المعمر طعمه خفيف شبيه بالبصل.' },
      { german: 'Wir streuen Schnittlauch auf das Ei.', arabic: 'نرش الثوم المعمر على البيضة.' }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Rosmarin',
    pluralWord: '',
    arabic: 'إكليل الجبل (الروزماري)',
    sentences: [
      { german: 'Rosmarin passt gut zu Kartoffeln.', arabic: 'الروزماري يليق جيدًا مع البطاطس.' },
      { german: 'Wir braten Fleisch mit Rosmarin.', arabic: 'نحمر اللحم مع الروزماري.' }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Thymian',
    pluralWord: '',
    arabic: 'الزعتر البري',
    sentences: [
      { german: 'Thymian ist ein aromatisches Kraut.', arabic: 'الزعتر البري عشب عطري.' },
      { german: 'Ich nutze Thymian für die Soße.', arabic: 'أستخدم الزعتر البري للصلصة.' }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Porree',
    pluralWord: 'die Porrees',
    arabic: 'الكراث (مرادف للوتش)',
    sentences: [
      { german: 'Porree ist eine andere Bezeichnung für Lauch.', arabic: 'بوري تسمية أخرى للكراث.' }
    ]
  },

  // das (محايد)
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (das)',
    german: 'das Gemüse',
    pluralWord: '',
    arabic: 'الخضار / الخضروات',
    sentences: [
      { german: 'Das Gemüse ist frisch vom Markt.', arabic: 'الخضار طازج من السوق.' },
      { german: 'Wir essen jeden Tag Gemüse.', arabic: 'نأكل خضارًا كل يوم.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (das)',
    german: 'das Radieschen',
    pluralWord: 'die Radieschen',
    arabic: 'الفجل الأحمر',
    sentences: [
      { german: 'Radieschen sind klein und scharf.', arabic: 'الفجل الأحمر صغير وحريف.' },
      { german: 'Ich lege Radieschen in den Salat.', arabic: 'أضع الفجل الأحمر في السلطة.' }
    ]
  },
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (das)',
    german: 'das Kraut',
    pluralWord: 'die Kräuter',
    arabic: 'ملفوف / عشب عطري (الجمع: أعشاب)',
    sentences: [
      { german: 'Frische Kräuter machen das Essen lecker.', arabic: 'الأعشاب الطازجة تجعل الطعام لذيذًا.' },
      { german: 'Das Kraut ist fein geschnitten.', arabic: 'الملفوف مقطّع ناعمًا.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (das)',
    german: 'das Basilikum',
    pluralWord: '',
    arabic: 'الريحان',
    sentences: [
      { german: 'Basilikum passt perfekt zu Tomaten.', arabic: 'الريحان يليق تمامًا مع الطماطم.' },
      { german: 'Wir haben Basilikum auf dem Balkon.', arabic: 'لدينا ريحان على البلكونة.' }
    ]
  },

  // die (مؤنث)
  {
    id: 25,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Tomate',
    pluralWord: 'die Tomaten',
    arabic: 'الطماطم',
    sentences: [
      { german: 'Die Tomaten sind rot und reif.', arabic: 'الطماطم حمراء وناضجة.' },
      { german: 'Ich schneide die Tomate in Würfel.', arabic: 'أقطّع الطماطم مكعبات.' }
    ]
  },
  {
    id: 26,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Gurke',
    pluralWord: 'die Gurken',
    arabic: 'الخيار',
    sentences: [
      { german: 'Die Gurke ist grün und frisch.', arabic: 'الخيارة خضراء وطازجة.' },
      { german: 'Ich mache einen Salat mit Gurken.', arabic: 'أعمل سلطة بالخيار.' }
    ]
  },
  {
    id: 27,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Kartoffel',
    pluralWord: 'die Kartoffeln',
    arabic: 'البطاطس',
    sentences: [
      { german: 'Wir kochen Kartoffeln zum Mittagessen.', arabic: 'نسلق البطاطس للغداء.' },
      { german: 'Kartoffeln sind sehr vielseitig.', arabic: 'البطاطس متعددة الاستخدامات جدًا.' }
    ]
  },
  {
    id: 28,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Süßkartoffel',
    pluralWord: 'die Süßkartoffeln',
    arabic: 'البطاطا الحلوة',
    sentences: [
      { german: 'Die Süßkartoffel schmeckt leicht süß.', arabic: 'البطاطا الحلوة طعمها حلو قليلاً.' },
      { german: 'Ich backe Süßkartoffeln im Ofen.', arabic: 'أخبز البطاطا الحلوة في الفرن.' }
    ]
  },
  {
    id: 29,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Zwiebel',
    pluralWord: 'die Zwiebeln',
    arabic: 'البصل',
    sentences: [
      { german: 'Beim Schneiden der Zwiebel weine ich.', arabic: 'أبكي عند تقطيع البصل.' },
      { german: 'Wir braten Zwiebeln in Öl.', arabic: 'نحمر البصل في الزيت.' }
    ]
  },
  {
    id: 30,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Karotte',
    pluralWord: 'die Karotten',
    arabic: 'الجزر',
    sentences: [
      { german: 'Karotten sind gut für die Augen.', arabic: 'الجزر مفيد للعين.' },
      { german: 'Ich reibe eine Karotte für den Salat.', arabic: 'أبشر جزرة للسلطة.' }
    ]
  },
  {
    id: 31,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Zucchini',
    pluralWord: 'die Zucchinis',
    arabic: 'الكوسة',
    sentences: [
      { german: 'Die Zucchini ist grün und zart.', arabic: 'الكوسة خضراء وطرية.' },
      { german: 'Wir grillen Zucchini mit Olivenöl.', arabic: 'نشوي الكوسة بزيت الزيتون.' }
    ]
  },
  {
    id: 32,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Paprika',
    pluralWord: 'die Paprikas',
    arabic: 'الفلفل الرومي',
    sentences: [
      { german: 'Rote und gelbe Paprika sind süß.', arabic: 'الفلفل الرومي الأحمر والأصفر حلو.' },
      { german: 'Ich fülle die Paprika mit Reis.', arabic: 'أحشي الفلفل الرومي بالأرز.' }
    ]
  },
  {
    id: 33,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Aubergine',
    pluralWord: 'die Auberginen',
    arabic: 'الباذنجان',
    sentences: [
      { german: 'Die Aubergine ist violett.', arabic: 'الباذنجان بنفسجي.' },
      { german: 'Wir braten Auberginen in Scheiben.', arabic: 'نقلي الباذنجان شرائح.' }
    ]
  },
  {
    id: 34,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Petersilie',
    pluralWord: '',
    arabic: 'البقدونس',
    sentences: [
      { german: 'Petersilie passt zu fast jedem Gericht.', arabic: 'البقدونس يليق مع أغلب الأطباق.' },
      { german: 'Ich kaufe ein Bund Petersilie.', arabic: 'أشتري حزمة بقدونس.' }
    ]
  },
  {
    id: 35,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Minze',
    pluralWord: '',
    arabic: 'النعناع',
    sentences: [
      { german: 'Frische Minze schmeckt erfrischend.', arabic: 'النعناع الطازج منعش.' },
      { german: 'Wir machen Tee mit Minze.', arabic: 'نعمل شايًا بالنعناع.' }
    ]
  },
  {
    id: 36,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Artischocke',
    pluralWord: 'die Artischocken',
    arabic: 'الخرشوف',
    sentences: [
      { german: 'Artischocken brauchen etwas Zeit beim Kochen.', arabic: 'الخرشوف يحتاج بعض الوقت في السلق.' }
    ]
  },
  {
    id: 37,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Erbse',
    pluralWord: 'die Erbsen',
    arabic: 'البازلاء / البسلة',
    sentences: [
      { german: 'Erbsen und Karotten passen gut zusammen.', arabic: 'البازلاء والجزر يليقان معًا.' }
    ]
  },
  {
    id: 38,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Bohne',
    pluralWord: 'die Bohnen',
    arabic: 'الفاصوليا',
    sentences: [
      { german: 'Grüne Bohnen sind reich an Ballaststoffen.', arabic: 'الفاصوليا الخضراء غنية بالألياف.' }
    ]
  },
  {
    id: 39,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Linse',
    pluralWord: 'die Linsen',
    arabic: 'العدس',
    sentences: [
      { german: 'Linsensuppe ist im Winter sehr beliebt.', arabic: 'شوربة العدس محبوبة جدًا في الشتاء.' }
    ]
  },
  {
    id: 40,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Okra',
    pluralWord: 'die Okras',
    arabic: 'البامية',
    sentences: [
      { german: 'Wir kochen Okra mit Tomatensoße.', arabic: 'نطبخ البامية بصلصة الطماطم.' }
    ]
  },
  {
    id: 41,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Malve',
    pluralWord: 'die Malven',
    arabic: 'الملوخية',
    sentences: [
      { german: 'Malve wird in Ägypten gern gekocht.', arabic: 'تُطبخ الملوخية كثيرًا في مصر.' }
    ]
  },
  {
    id: 42,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Kichererbse',
    pluralWord: 'die Kichererbsen',
    arabic: 'الحمص',
    sentences: [
      { german: 'Aus Kichererbsen macht man Hummus.', arabic: 'يُصنع من الحمص حمص مطحون.' }
    ]
  },
  {
    id: 43,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Rucola',
    pluralWord: 'die Rucolas',
    arabic: 'الجرجير',
    sentences: [
      { german: 'Rucola schmeckt leicht nussig.', arabic: 'الجرجير طعمه يميل قليلًا للمكسرات.' }
    ]
  },
  {
    id: 44,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Lauchzwiebel',
    pluralWord: 'die Lauchzwiebeln',
    arabic: 'البصل الأخضر',
    sentences: [
      { german: 'Lauchzwiebeln sind mild und frisch.', arabic: 'البصل الأخضر خفيف وطازج.' }
    ]
  },
  {
    id: 45,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Rote Bete',
    pluralWord: '',
    arabic: 'البنجر (الشمندر)',
    sentences: [
      { german: 'Rote Bete färbt den Salat rot.', arabic: 'البنجر يلوّن السلطة بالأحمر.' }
    ]
  },

  // إضافات جديدة من الصور (بدون تكرار مع الفاكهة)
  {
    id: 46,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Chili',
    pluralWord: 'die Chilis',
    arabic: 'الفلفل الحار / الشطة',
    sentences: [
      { german: 'Chili ist sehr scharf.', arabic: 'الفلفل الحار حار جدًا.' }
    ]
  },
  {
    id: 47,
    categoryNum: 3,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (die)',
    german: 'die Sprosse',
    pluralWord: 'die Sprossen',
    arabic: 'البراعم',
    sentences: [
      { german: 'Sprossen passen gut in Bowls.', arabic: 'البراعم تليق جيدًا في الأطباق.' }
    ]
  },
  {
    id: 48,
    categoryNum: 1,
    categoryTitle: 'الخضراوات والأعشاب — Gemüse (der)',
    german: 'der Chicorée',
    pluralWord: 'die Chicorées',
    arabic: 'الهندباء البرية',
    sentences: [
      { german: 'Chicorée schmeckt leicht bitter.', arabic: 'الهندباء طعمها مرّ قليلًا.' }
    ]
  }
];

function VegSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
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

export default function GemueseSentencesPage() {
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
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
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

  const filteredData = vegetablesSentencesData.filter(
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

      <h1 className="page-title">الخضراوات والأعشاب وجملها — Gemüse (1 - 48)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن خضار أو عشب أو جمع أو جملة..."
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
                      <VegSentenceRow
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