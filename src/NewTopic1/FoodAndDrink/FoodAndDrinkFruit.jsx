import React, { useState, useEffect, useRef } from 'react';

// بيانات الفاكهة (كل نوع يبدأ بجملة: [الفاكهة] + schmeckt süß، وإضافة جملة "أحب شرب عصير..." للأنواع التي تُعصر)
const fruitsSentencesData = [
  // der (مذكر)
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'الفاكهة — Obst (der)',
    german: 'der Apfel',
    pluralWord: 'die Äpfel',
    arabic: 'التفاح / تفاحة',
    sentences: [
      { german: 'Der Apfel schmeckt süß.', arabic: 'التفاح طعمه حلو.' },
      { german: 'Ich trinke gern Apfelsaft.', arabic: 'أحب شرب عصير التفاح.' },
      { german: 'Der Apfel ist rot und frisch.', arabic: 'التفاحة حمراء وطازجة.' },
      { german: 'Ich esse jeden Morgen einen Apfel.', arabic: 'آكل تفاحة كل صباح.' },
      { german: 'Die Äpfel liegen in der Schüssel.', arabic: 'التفاح موجود في الطبق العميق.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'الفاكهة — Obst (der)',
    german: 'der Pfirsich',
    pluralWord: 'die Pfirsiche',
    arabic: 'الخوخ',
    sentences: [
      { german: 'Der Pfirsich schmeckt süß.', arabic: 'الخوخ طعمه حلو.' },
      { german: 'Ich trinke gern Pfirsichsaft.', arabic: 'أحب شرب عصير الخوخ.' },
      { german: 'Im Sommer kaufen wir oft Pfirsiche.', arabic: 'في الصيف نشتري الخوخ كثيرًا.' },
      { german: 'Ich wasche den Pfirsich vor dem Essen.', arabic: 'أغسل الخوخة قبل الأكل.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'الفاكهة — Obst (der)',
    german: 'der Granatapfel',
    pluralWord: 'die Granatäpfel',
    arabic: 'الرمان',
    sentences: [
      { german: 'Der Granatapfel schmeckt süß.', arabic: 'الرمان طعمه حلو.' },
      { german: 'Ich trinke gern Granatapfelsaft.', arabic: 'أحب شرب عصير الرمان.' },
      { german: 'Der Granatapfel hat viele Kerne.', arabic: 'الرمان به بذور كثيرة.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'الفاكهة — Obst (der)',
    german: 'der Feigenkaktus',
    pluralWord: 'die Feigenkakteen',
    arabic: 'تين شوكي',
    sentences: [
      { german: 'Der Feigenkaktus schmeckt süß.', arabic: 'التين الشوكي طعمه حلو.' },
      { german: 'Man muss den Feigenkaktus vorsichtig schälen.', arabic: 'يجب تقشير التين الشوكي بحذر.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'الفاكهة — Obst (der)',
    german: 'der Kaki',
    pluralWord: 'die Kakis',
    arabic: 'كاكا',
    sentences: [
      { german: 'Die Kaki schmeckt süß.', arabic: 'الكاكا طعمها حلو.' },
      { german: 'Ich schneide die Kaki in Scheiben.', arabic: 'أقطّع الكاكا إلى شرائح.' }
    ]
  },

  // das (محايد)
  {
    id: 6,
    categoryNum: 2,
    categoryTitle: 'الفاكهة — Obst (das)',
    german: 'das Obst',
    pluralWord: '',
    arabic: 'الفواكه / فاكهة',
    sentences: [
      { german: 'Das Obst schmeckt süß.', arabic: 'الفاكهة طعمها حلو.' },
      { german: 'Ich trinke gern Obstsaft.', arabic: 'أحب شرب عصير الفاكهة.' },
      { german: 'Wir kaufen frisches Obst auf dem Markt.', arabic: 'نشتري فاكهة طازجة من السوق.' },
      { german: 'Ich esse nach dem Essen gern Obst.', arabic: 'أحب أكل الفاكهة بعد الأكل.' }
    ]
  },

  // die (مؤنث)
  {
    id: 7,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Banane',
    pluralWord: 'die Bananen',
    arabic: 'الموز / موزة',
    sentences: [
      { german: 'Die Banane schmeckt süß.', arabic: 'الموزة طعمها حلو.' },
      { german: 'Ich schäle die Banane.', arabic: 'أقشّر الموزة.' },
      { german: 'Die Bananen sind im Angebot.', arabic: 'الموز عليه عرض.' }
    ]
  },
  {
    id: 8,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Orange',
    pluralWord: 'die Orangen',
    arabic: 'البرتقال / برتقالة',
    sentences: [
      { german: 'Die Orange schmeckt süß.', arabic: 'البرتقالة طعمها حلو.' },
      { german: 'Ich trinke gern Orangensaft.', arabic: 'أحب شرب عصير البرتقال.' },
      { german: 'Wir pressen die Orangen für Saft.', arabic: 'نعصر البرتقال للعصير.' }
    ]
  },
{
    id: 9,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Zitrone',
    pluralWord: 'die Zitronen',
    arabic: 'الليمون / ليمونة',
    sentences: [
      { german: 'Die Zitrone schmeckt sauer.', arabic: 'الليمونة طعمها مزز / حامض.' },
      { german: 'Ich trinke gern Zitronensaft.', arabic: 'أحب شرب عصير الليمون.' },
      { german: 'Ich gebe etwas Zitrone in den Tee.', arabic: 'أضيف قليلًا من الليمون إلى الشاي.' }
    ]
  },
  {
    id: 10,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Erdbeere',
    pluralWord: 'die Erdbeeren',
    arabic: 'الفراولة',
    sentences: [
      { german: 'Die Erdbeere schmeckt süß.', arabic: 'الفراولة طعمها حلو.' },
      { german: 'Ich trinke gern Erdbeersaft.', arabic: 'أحب شرب عصير الفراولة.' },
      { german: 'Ich mag Erdbeeren mit Sahne.', arabic: 'أحب الفراولة مع القشطة.' }
    ]
  },
  {
    id: 11,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Kirsche',
    pluralWord: 'die Kirschen',
    arabic: 'الكرز',
    sentences: [
      { german: 'Die Kirsche schmeckt süß.', arabic: 'الكرزة طعمها حلو.' },
      { german: 'Ich trinke gern Kirschsaft.', arabic: 'أحب شرب عصير الكرز.' },
      { german: 'Auf dem Kuchen liegen Kirschen.', arabic: 'يوجد كرز فوق الكيكة.' }
    ]
  },
  {
    id: 12,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Traube',
    pluralWord: 'die Trauben',
    arabic: 'العنب',
    sentences: [
      { german: 'Die Traube schmeckt süß.', arabic: 'العنب طعمه حلو.' },
      { german: 'Ich trinke gern Traubensaft.', arabic: 'أحب شرب عصير العنب.' },
      { german: 'Ich kaufe eine Schale Trauben.', arabic: 'أشتري وعاءً صغيرًا من العنب.' }
    ]
  },
  {
    id: 13,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Birne',
    pluralWord: 'die Birnen',
    arabic: 'الكمثرى / كمثري',
    sentences: [
      { german: 'Die Birne schmeckt süß.', arabic: 'الكمثرى طعمها حلو.' },
      { german: 'Ich trinke gern Birnensaft.', arabic: 'أحب شرب عصير الكمثرى.' },
      { german: 'Er legt die Birnen auf den Tisch.', arabic: 'هو يضع الكمثرى على الطاولة.' }
    ]
  },
  {
    id: 14,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Wassermelone',
    pluralWord: 'die Wassermelonen',
    arabic: 'البطيخ / بطيخة',
    sentences: [
      { german: 'Die Wassermelone schmeckt süß.', arabic: 'البطيخة طعمها حلو.' },
      { german: 'Ich trinke gern Wassermelonensaft.', arabic: 'أحب شرب عصير البطيخ.' },
      { german: 'Im Sommer essen wir gekühlte Wassermelone.', arabic: 'في الصيف نأكل بطيخًا باردًا.' }
    ]
  },
  {
    id: 15,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Ananas',
    pluralWord: 'die Ananas',
    arabic: 'الأناناس',
    sentences: [
      { german: 'Die Ananas schmeckt süß.', arabic: 'الأناناس طعمه حلو.' },
      { german: 'Ich trinke gern Ananassaft.', arabic: 'أحب شرب عصير الأناناس.' },
      { german: 'Wir machen einen Obstsalat mit Ananas.', arabic: 'نعد سلطة فواكه مع الأناناس.' }
    ]
  },
  {
    id: 16,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Mango',
    pluralWord: 'die Mangos',
    arabic: 'المانجو',
    sentences: [
      { german: 'Die Mango schmeckt süß.', arabic: 'المانجو طعمها حلو.' },
      { german: 'Ich trinke gern Mangosaft.', arabic: 'أحب شرب عصير المانجو.' },
      { german: 'Die Mangos sind sehr aromatisch.', arabic: 'المانجو عطري جدًا.' }
    ]
  },
  {
    id: 17,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Feige',
    pluralWord: 'die Feigen',
    arabic: 'التين / تين برشومي',
    sentences: [
      { german: 'Die Feige schmeckt süß.', arabic: 'التينة طعمها حلو.' },
      { german: 'Wir essen Feigen zum Frühstück.', arabic: 'نأكل التين في الفطار.' }
    ]
  },
  {
    id: 18,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Dattel',
    pluralWord: 'die Datteln',
    arabic: 'التمر / بلح',
    sentences: [
      { german: 'Die Dattel schmeckt süß.', arabic: 'التمرة طعمها حلو.' },
      { german: 'Ich esse drei Datteln mit Milch.', arabic: 'آكل ثلاث تمرات مع اللبن.' }
    ]
  },
  {
    id: 19,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Himbeere',
    pluralWord: 'die Himbeeren',
    arabic: 'توت العليق / توت أحمر',
    sentences: [
      { german: 'Die Himbeere schmeckt süß.', arabic: 'توت العليق طعمه حلو.' },
      { german: 'Ich trinke gern Himbeersaft.', arabic: 'أحب شرب عصير توت العليق.' },
      { german: 'Sie dekoriert den Kuchen mit Himbeeren.', arabic: 'هي تزيّن الكيكة بتوت العليق.' }
    ]
  },
  {
    id: 20,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Blaubeere',
    pluralWord: 'die Blaubeeren',
    arabic: 'التوت الأزرق',
    sentences: [
      { german: 'Die Blaubeere schmeckt süß.', arabic: 'التوت الأزرق طعمه حلو.' },
      { german: 'Ich trinke gern Blaubeersaft.', arabic: 'أحب شرب عصير التوت الأزرق.' },
      { german: 'Blaubeeren passen gut zum Müsli.', arabic: 'التوت الأزرق يليق جيدًا مع المسلي.' }
    ]
  },
  {
    id: 21,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Kiwi',
    pluralWord: 'die Kiwis',
    arabic: 'الكيوي',
    sentences: [
      { german: 'Die Kiwi schmeckt süß.', arabic: 'الكيوي طعمه حلو.' },
      { german: 'Ich trinke gern Kiwisaft.', arabic: 'أحب شرب عصير الكيوي.' },
      { german: 'Ich löffle die Kiwi aus.', arabic: 'آكل الكيوي بالملعقة.' }
    ]
  },
  {
    id: 22,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Mandarine',
    pluralWord: 'die Mandarinen',
    arabic: 'اليوسفي / المندرين / استفندي',
    sentences: [
      { german: 'Die Mandarine schmeckt süß.', arabic: 'اليوسفي طعمه حلو.' },
      { german: 'Ich trinke gern Mandarinensaft.', arabic: 'أحب شرب عصير اليوسفي.' },
      { german: 'Im Winter essen wir viele Mandarinen.', arabic: 'في الشتاء نأكل يوسفي كثيرًا.' }
    ]
  },
  {
    id: 23,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Grapefruit',
    pluralWord: 'die Grapefruits',
    arabic: 'الجريب فروت',
    sentences: [
      { german: 'Die Grapefruit schmeckt süß.', arabic: 'الجريب فروت طعمه حلو.' },
      { german: 'Ich trinke gern Grapefruitsaft.', arabic: 'أحب شرب عصير الجريب فروت.' },
      { german: 'Er trinkt morgens Grapefruitsaft.', arabic: 'هو يشرب عصير جريب فروت صباحًا.' }
    ]
  },
  {
    id: 24,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Aprikose',
    pluralWord: 'die Aprikosen',
    arabic: 'المشمش',
    sentences: [
      { german: 'Die Aprikose schmeckt süß.', arabic: 'المشمشة طعمها حلو.' },
      { german: 'Ich trinke gern Aprikosensaft.', arabic: 'أحب شرب عصير المشمش.' },
      { german: 'Wir kochen Marmelade aus Aprikosen.', arabic: 'نطبخ مربى من المشمش.' }
    ]
  },
  {
    id: 25,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Pflaume',
    pluralWord: 'die Pflaumen',
    arabic: 'البرقوق',
    sentences: [
      { german: 'Die Pflaume schmeckt süß.', arabic: 'البرقوق طعمه حلو.' },
      { german: 'Ich trinke gern Pflaumensaft.', arabic: 'أحب شرب عصير البرقوق.' },
      { german: 'Ich backe einen Kuchen mit Pflaumen.', arabic: 'أخبز كيكة بالبرقوق.' }
    ]
  },
  {
    id: 26,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Kokosnuss',
    pluralWord: 'die Kokosnüsse',
    arabic: 'جوز الهند',
    sentences: [
      { german: 'Die Kokosnuss schmeckt süß.', arabic: 'جوز الهند طعمه حلو.' },
      { german: 'Kokosnusswasser schmeckt erfrischend.', arabic: 'ماء جوز الهند منعش.' }
    ]
  },
  {
    id: 27,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Avocado',
    pluralWord: 'die Avocados',
    arabic: 'الأفوكادو',
    sentences: [
      { german: 'Die Avocado schmeckt süß.', arabic: 'الأفوكادو طعمه حلو.' },
      { german: 'Ich mache Brot mit Avocado.', arabic: 'أعدّ خبزًا بالأفوكادو.' }
    ]
  },
  {
    id: 28,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Melone',
    pluralWord: 'die Melonen',
    arabic: 'الشمام / الكنتالوب',
    sentences: [
      { german: 'Die Melone schmeckt süß.', arabic: 'الشمام طعمه حلو.' },
      { german: 'Ich trinke gern Melonensaft.', arabic: 'أحب شرب عصير الشمام.' },
      { german: 'Wir schneiden die Melone in Würfel.', arabic: 'نقطّع الشمام مكعبات.' }
    ]
  },
  {
    id: 29,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Brombeere',
    pluralWord: 'die Brombeeren',
    arabic: 'التوت البري الأسود',
    sentences: [
      { german: 'Die Brombeere schmeckt süß.', arabic: 'التوت البري الأسود طعمه حلو.' },
      { german: 'Ich trinke gern Brombeersaft.', arabic: 'أحب شرب عصير التوت البري الأسود.' },
      { german: 'Ich sammle frische Brombeeren.', arabic: 'أجمع توتًا بريًا أسود طازجًا.' }
    ]
  },
  {
    id: 30,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Passionsfrucht',
    pluralWord: 'die Passionsfrüchte',
    arabic: 'فاكهة العاطفة (الباشن فروت)',
    sentences: [
      { german: 'Die Passionsfrucht schmeckt süß.', arabic: 'الباشن فروت طعمه حلو.' },
      { german: 'Ich trinke gern Passionsfruchtsaft.', arabic: 'أحب شرب عصير الباشن فروت.' },
      { german: 'Wir benutzen Passionsfrucht für Desserts.', arabic: 'نستخدم الباشن فروت للحلويات.' }
    ]
  },
  {
    id: 31,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Drachenfrucht',
    pluralWord: 'die Drachenfrüchte',
    arabic: 'فاكهة التنين (الدراجون فروت)',
    sentences: [
      { german: 'Die Drachenfrucht schmeckt süß.', arabic: 'فاكهة التنين طعمها حلو.' },
      { german: 'Ich probiere heute eine Drachenfrucht.', arabic: 'أجرّب اليوم فاكهة التنين.' }
    ]
  },
  {
    id: 32,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Stachelbeere',
    pluralWord: 'die Stachelbeeren',
    arabic: 'عنب الثعلب (الغووسبيري)',
    sentences: [
      { german: 'Die Stachelbeere schmeckt süß.', arabic: 'عنب الثعلب طعمه حلو.' },
      { german: 'Aus Stachelbeeren macht man Kompott.', arabic: 'يُصنع من عنب الثعلب كومبوت.' }
    ]
  },
  {
    id: 33,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Johannisbeere',
    pluralWord: 'die Johannisbeeren',
    arabic: 'العنب البري (الكشمش)',
    sentences: [
      { german: 'Die Johannisbeere schmeckt süß.', arabic: 'الكشمش طعمه حلو.' },
      { german: 'Ich trinke gern Johannisbeersaft.', arabic: 'أحب شرب عصير الكشمش.' },
      { german: 'Johannisbeeren passen gut zu Kuchen.', arabic: 'الكشمش يليق جيدًا مع الكيك.' }
    ]
  },
  {
    id: 34,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Limette',
    pluralWord: 'die Limetten',
    arabic: 'الليمون الأخضر / أضاليا',
    sentences: [
      { german: 'Die Limette schmeckt süß.', arabic: 'الليمون الأخضر طعمه حلو.' },
      { german: 'Ich trinke gern Limettensaft.', arabic: 'أحب شرب عصير الليمون الأخضر.' },
      { german: 'Ich gebe Limettensaft über den Fisch.', arabic: 'أضع عصير ليمون أخضر فوق السمك.' }
    ]
  },
  {
    id: 35,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Papaya',
    pluralWord: 'die Papayas',
    arabic: 'بابايا',
    sentences: [
      { german: 'Die Papaya schmeckt süß.', arabic: 'البابايا طعمها حلو.' },
      { german: 'Ich trinke gern Papayasaft.', arabic: 'أحب شرب عصير البابايا.' },
      { german: 'Ich esse Papaya zum Frühstück.', arabic: 'آكل البابايا في الفطار.' }
    ]
  },
  {
    id: 36,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Guave',
    pluralWord: 'die Guaven',
    arabic: 'جوافة',
    sentences: [
      { german: 'Die Guave schmeckt süß.', arabic: 'الجوافة طعمها حلو.' },
      { german: 'Ich trinke gern Guavensaft.', arabic: 'أحب شرب عصير الجوافة.' }
    ]
  },
  {
    id: 37,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Rosine',
    pluralWord: 'die Rosinen',
    arabic: 'زبيب',
    sentences: [
      { german: 'Die Rosine schmeckt süß.', arabic: 'الزبيبة طعمها حلو.' },
      { german: 'Im Brot sind Rosinen.', arabic: 'في الخبز يوجد زبيب.' }
    ]
  },
  {
    id: 38,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Zwetschge',
    pluralWord: 'die Zwetschgen',
    arabic: 'قراصيا / برقوق مجفف',
    sentences: [
      { german: 'Die Zwetschge schmeckt süß.', arabic: 'البرقوق المجفف طعمه حلو.' },
      { german: 'Wir kaufen frische Zwetschgen.', arabic: 'نشتري برقوقًا طازجًا.' }
    ]
  },
  {
    id: 39,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Physalis',
    pluralWord: '',
    arabic: 'الحرنكش',
    sentences: [
      { german: 'Die Physalis schmeckt süß.', arabic: 'الحرنكش طعمه حلو.' },
      { german: 'Die Physalis steckt in einer Papierhülle.', arabic: 'الحرنكش يكون داخل غلاف ورقي.' }
    ]
  },
  {
    id: 40,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Olive',
    pluralWord: 'die Oliven',
    arabic: 'الزيتونة',
    sentences: [
      { german: 'Die Olive schmeckt süß.', arabic: 'الزيتونة طعمها حلو.' },
      { german: 'Auf der Pizza liegen Oliven.', arabic: 'يوجد زيتون فوق البيتزا.' }
    ]
  },
  {
    id: 41,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Nuss',
    pluralWord: 'die Nüsse',
    arabic: 'الجوزة',
    sentences: [
      { german: 'Die Nuss schmeckt süß.', arabic: 'الجوزة طعمها حلو.' },
      { german: 'Ich knacke die Nuss.', arabic: 'أكسر الجوزة.' }
    ]
  },
  {
    id: 42,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Mandel',
    pluralWord: 'die Mandeln',
    arabic: 'اللوز',
    sentences: [
      { german: 'Die Mandel schmeckt süß.', arabic: 'اللوزة طعمها حلو.' },
      { german: 'Ich esse eine Handvoll Mandeln.', arabic: 'آكل حفنة من اللوز.' }
    ]
  },
  {
    id: 43,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Erdnuss',
    pluralWord: 'die Erdnüsse',
    arabic: 'الفول السوداني',
    sentences: [
      { german: 'Die Erdnuss schmeckt süß.', arabic: 'الفول السوداني طعمه حلو.' },
      { german: 'Er kauft eine Tüte Erdnüsse.', arabic: 'هو يشتري كيس فول سوداني.' }
    ]
  },
  {
    id: 44,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Clementine',
    pluralWord: 'die Clementinen',
    arabic: 'الكليمنتين',
    sentences: [
      { german: 'Die Clementine schmeckt süß.', arabic: 'الكليمنتين طعمه حلو.' },
      { german: 'Ich trinke gern Clementinensaft.', arabic: 'أحب شرب عصير الكليمنتين.' },
      { german: 'Ich schäle die Clementine leicht.', arabic: 'أقشّر الكليمنتين بسهولة.' }
    ]
  },
  {
    id: 45,
    categoryNum: 3,
    categoryTitle: 'الفاكهة — Obst (die)',
    german: 'die Nektarine',
    pluralWord: 'die Nektarinen',
    arabic: 'النكتارين',
    sentences: [
      { german: 'Die Nektarine schmeckt süß.', arabic: 'النكتارين طعمه حلو.' },
      { german: 'Ich trinke gern Nektarinensaft.', arabic: 'أحب شرب عصير النكتارين.' },
      { german: 'Die Nektarine hat eine glatte Schale.', arabic: 'النكتارين قشرته ناعمة.' }
    ]
  }
];

function FruitSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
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

export default function ObstSentencesPage() {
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

  const filteredData = fruitsSentencesData.filter(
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

      <h1 className="page-title">الفاكهة وجملها — Obst (1 - 43)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن فاكهة أو جمع أو جملة..."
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
                      <FruitSentenceRow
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