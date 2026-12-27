import React, { useState, useEffect, useRef } from 'react';

const kitchenAndTablewareData = [
  // 1. أدوات المائدة والتقديم — Tischgeschirr & Besteck
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Teller',
    pluralWord: 'die Teller',
    arabic: 'الصحن / الطبق',
    sentences: [
      { german: 'Ich stelle die Teller auf den Tisch.', arabic: 'أضع الأطباق على المائدة.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'die Gabel',
    pluralWord: 'die Gabeln',
    arabic: 'الشوكة',
    sentences: [
      { german: 'Die Gabel liegt links vom Teller.', arabic: 'الشوكة على يسار الطبق.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'das Messer',
    pluralWord: 'die Messer',
    arabic: 'السكين',
    sentences: [
      { german: 'Das Messer liegt rechts vom Teller.', arabic: 'السكين على يمين الطبق.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Löffel',
    pluralWord: 'die Löffel',
    arabic: 'الملعقة',
    sentences: [
      { german: 'Für die Suppe brauche ich einen Löffel.', arabic: 'للشوربة أحتاج إلى ملعقة.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Suppenlöffel',
    pluralWord: 'die Suppenlöffel',
    arabic: 'ملعقة الشوربة',
    sentences: [
      { german: 'Der Suppenlöffel ist größer als der Teelöffel.', arabic: 'ملعقة الشوربة أكبر من ملعقة الشاي.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Teelöffel',
    pluralWord: 'die Teelöffel',
    arabic: 'ملعقة الشاي الصغيرة',
    sentences: [
      { german: 'Ich rühre den Zucker mit dem Teelöffel um.', arabic: 'أقلّب السكر بملعقة الشاي.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Kaffeelöffel',
    pluralWord: 'die Kaffeelöffel',
    arabic: 'ملعقة القهوة',
    sentences: [
      { german: 'Der Kaffeelöffel liegt neben der Tasse.', arabic: 'ملعقة القهوة بجانب الفنجان.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'das Besteck',
    pluralWord: 'die Bestecke',
    arabic: 'أدوات المائدة (طقم)',
    sentences: [
      { german: 'Das Besteck ist aus Edelstahl.', arabic: 'طقم أدوات المائدة من الستانلس ستيل.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'das Stäbchen',
    pluralWord: 'die Stäbchen',
    arabic: 'عود الأكل (للأكل الآسيوي)',
    sentences: [
      { german: 'Wir essen Reis mit Stäbchen.', arabic: 'نأكل الأرز بعيدان الطعام.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'das Glas',
    pluralWord: 'die Gläser',
    arabic: 'الكوب / الكأس الزجاجي',
    sentences: [
      { german: 'Bitte gib mir ein Glas Wasser.', arabic: 'من فضلك أعطني كوب ماء.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'das Weinglas',
    pluralWord: 'die Weingläser',
    arabic: 'كأس النبيذ',
    sentences: [
      { german: 'Die Weingläser stehen im Schrank.', arabic: 'كؤوس النبيذ في الخزانة.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'die Karaffe',
    pluralWord: 'die Karaffen',
    arabic: 'دورق / إبريق زجاجي',
    sentences: [
      { german: 'Auf dem Tisch steht eine Karaffe Wasser.', arabic: 'على المائدة دورق ماء.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'die Tasse',
    pluralWord: 'die Tassen',
    arabic: 'الفنجان / المج',
    sentences: [
      { german: 'Morgens trinke ich eine Tasse Kaffee.', arabic: 'في الصباح أشرب فنجان قهوة.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'die Untertasse',
    pluralWord: 'die Untertassen',
    arabic: 'طبق الفنجان',
    sentences: [
      { german: 'Die Tasse steht auf der Untertasse.', arabic: 'الفنجان موضوع على طبقه.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Becher',
    pluralWord: 'die Becher',
    arabic: 'كوب (بلاستيك/ورق/حراري)',
    sentences: [
      { german: 'Für den Ausflug nehmen wir Becher mit.', arabic: 'للرحلة نأخذ معنا أكوابًا.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'die Flasche',
    pluralWord: 'die Flaschen',
    arabic: 'الزجاجة / القنينة',
    sentences: [
      { german: 'Stell die Flasche in den Kühlschrank.', arabic: 'ضع الزجاجة في الثلاجة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'die Schüssel',
    pluralWord: 'die Schüsseln',
    arabic: 'سلطانية / وعاء عميق',
    sentences: [
      { german: 'Der Salat ist in der Schüssel.', arabic: 'السلطة في الوعاء العميق.' }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'die Schale',
    pluralWord: 'die Schalen',
    arabic: 'الوعاء الصغير',
    sentences: [
      { german: 'In der Schale liegen Nüsse.', arabic: 'في الوعاء الصغير توجد مكسرات.' }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'das Tablett',
    pluralWord: 'die Tabletts',
    arabic: 'صينية تقديم',
    sentences: [
      { german: 'Ich bringe den Tee auf dem Tablett.', arabic: 'أحضر الشاي على صينية التقديم.' }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'die Serviette',
    pluralWord: 'die Servietten',
    arabic: 'منديل سفرة',
    sentences: [
      { german: 'Bitte leg eine Serviette neben den Teller.', arabic: 'من فضلك ضع منديلًا بجانب الطبق.' }
    ]
  },
  {
    id: 21,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'die Tischdecke',
    pluralWord: 'die Tischdecken',
    arabic: 'مفرش الطاولة',
    sentences: [
      { german: 'Die Tischdecke ist sauber gebügelt.', arabic: 'مفرش الطاولة مكوي ونظيف.' }
    ]
  },
  {
    id: 22,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Strohhalm',
    pluralWord: 'die Strohhalme',
    arabic: 'شفاطة العصير (الشاليموه)',
    sentences: [
      { german: 'Möchtest du einen Strohhalm?', arabic: 'هل تريد شفاطة عصير؟' }
    ]
  },
  {
    id: 23,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Salzstreuer',
    pluralWord: 'die Salzstreuer',
    arabic: 'ملاحة',
    sentences: [
      { german: 'Reichst du mir bitte den Salzstreuer?', arabic: 'هل تناوِلني الملاحة من فضلك؟' }
    ]
  },
  {
    id: 24,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Pfefferstreuer',
    pluralWord: 'die Pfefferstreuer',
    arabic: 'مرشة فلفل',
    sentences: [
      { german: 'Der Pfefferstreuer steht neben dem Salz.', arabic: 'مرشة الفلفل بجانب الملح.' }
    ]
  },
  {
    id: 25,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Brotkorb',
    pluralWord: 'die Brotkörbe',
    arabic: 'سلة الخبز',
    sentences: [
      { german: 'Der Brotkorb steht in der Mitte.', arabic: 'سلة الخبز في المنتصف.' }
    ]
  },
  {
    id: 26,
    categoryNum: 1,
    categoryTitle: 'أدوات المائدة والتقديم — Tischgeschirr & Besteck',
    german: 'der Eierbecher',
    pluralWord: 'die Eierbecher',
    arabic: 'حامل البيض المسلوق',
    sentences: [
      { german: 'Zum Frühstück nutzen wir Eierbecher.', arabic: 'على الفطار نستخدم حامل البيض.' }
    ]
  },

  // 2. أواني الطهي والخبز — Töpfe, Pfannen & Backen
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'أواني الطهي والخبز — Töpfe, Pfannen & Backen',
    german: 'der Topf',
    pluralWord: 'die Töpfe',
    arabic: 'حلة / قدر',
    sentences: [
      { german: 'Das Wasser kocht im Topf.', arabic: 'الماء يغلي في الحلة.' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'أواني الطهي والخبز — Töpfe, Pfannen & Backen',
    german: 'der Schnellkochtopf',
    pluralWord: 'die Schnellkochtöpfe',
    arabic: 'حلة ضغط (بريستو)',
    sentences: [
      { german: 'Im Schnellkochtopf gart Fleisch schneller.', arabic: 'في حلة الضغط ينضج اللحم أسرع.' }
    ]
  },
  {
    id: 29,
    categoryNum: 2,
    categoryTitle: 'أواني الطهي والخبز — Töpfe, Pfannen & Backen',
    german: 'die Kasserolle',
    pluralWord: 'die Kasserollen',
    arabic: 'كاسرول / حلة صغيرة ذات يد',
    sentences: [
      { german: 'In der Kasserolle mache ich die Soße.', arabic: 'في الكاسرول أُعد الصلصة.' }
    ]
  },
  {
    id: 30,
    categoryNum: 2,
    categoryTitle: 'أواني الطهي والخبز — Töpfe, Pfannen & Backen',
    german: 'die Pfanne',
    pluralWord: 'die Pfannen',
    arabic: 'طاسة / مقلاة',
    sentences: [
      { german: 'Wir braten das Gemüse in der Pfanne.', arabic: 'نقلي الخضار في المقلاة.' }
    ]
  },
  {
    id: 31,
    categoryNum: 2,
    categoryTitle: 'أواني الطهي والخبز — Töpfe, Pfannen & Backen',
    german: 'der Deckel',
    pluralWord: 'die Deckel',
    arabic: 'غطاء الحلة / الوعاء',
    sentences: [
      { german: 'Mach bitte den Deckel auf den Topf.', arabic: 'ضع غطاء الحلة من فضلك.' }
    ]
  },
  {
    id: 32,
    categoryNum: 2,
    categoryTitle: 'أواني الطهي والخبز — Töpfe, Pfannen & Backen',
    german: 'die Backform',
    pluralWord: 'die Backformen',
    arabic: 'قالب كيك / صينية خبز',
    sentences: [
      { german: 'Ich fette die Backform mit Butter ein.', arabic: 'أدهن قالب الكيك بالزبدة.' }
    ]
  },
  {
    id: 33,
    categoryNum: 2,
    categoryTitle: 'أواني الطهي والخبز — Töpfe, Pfannen & Backen',
    german: 'das Backblech',
    pluralWord: 'die Backbleche',
    arabic: 'صاج الفرن',
    sentences: [
      { german: 'Die Plätzchen liegen auf dem Backblech.', arabic: 'البسكويت على صاج الفرن.' }
    ]
  },
  {
    id: 34,
    categoryNum: 2,
    categoryTitle: 'أواني الطهي والخبز — Töpfe, Pfannen & Backen',
    german: 'die Rührschüssel',
    pluralWord: 'die Rührschüsseln',
    arabic: 'بولة خفق / وعاء عجين',
    sentences: [
      { german: 'Wir mischen den Teig in der Rührschüssel.', arabic: 'نخلط العجين في بولة الخفق.' }
    ]
  },
  {
    id: 35,
    categoryNum: 2,
    categoryTitle: 'أواني الطهي والخبز — Töpfe, Pfannen & Backen',
    german: 'die Kanne',
    pluralWord: 'die Kannen',
    arabic: 'إبريق / براد',
    sentences: [
      { german: 'Die Kanne ist voll mit heißem Tee.', arabic: 'الإبريق مليء بالشاي الساخن.' }
    ]
  },

  // 3. أدوات التحضير والتقطيع — Schneiden & Vorbereiten
  {
    id: 36,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'das Messerset',
    pluralWord: 'die Messersets',
    arabic: 'طقم سكاكين المطبخ',
    sentences: [
      { german: 'Das Messerset ist sehr scharf.', arabic: 'طقم السكاكين حاد جدًا.' }
    ]
  },
  {
    id: 37,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'das Schneidebrett',
    pluralWord: 'die Schneidebretter',
    arabic: 'لوح تقطيع',
    sentences: [
      { german: 'Ich schneide Zwiebeln auf dem Schneidebrett.', arabic: 'أقطّع البصل على لوح التقطيع.' }
    ]
  },
  {
    id: 38,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'der Schäler',
    pluralWord: 'die Schäler',
    arabic: 'قشارة خضار',
    sentences: [
      { german: 'Mit dem Schäler schäle ich die Kartoffeln.', arabic: 'بالقشارة أقشّر البطاطس.' }
    ]
  },
  {
    id: 39,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'der Apfelstecher',
    pluralWord: 'die Apfelstecher',
    arabic: 'أداة تفريغ قلب التفاح',
    sentences: [
      { german: 'Der Apfelstecher entfernt das Kerngehäuse.', arabic: 'أداة التفريغ تزيل قلب التفاح.' }
    ]
  },
  {
    id: 40,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'die Reibe',
    pluralWord: 'die Reiben',
    arabic: 'مبشرة',
    sentences: [
      { german: 'Ich reibe den Käse mit der Reibe.', arabic: 'أبشر الجبن بالمبشرة.' }
    ]
  },
  {
    id: 41,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'die Küchenschere',
    pluralWord: 'die Küchenscheren',
    arabic: 'مقص مطبخ',
    sentences: [
      { german: 'Die Küchenschere öffnet Verpackungen leicht.', arabic: 'مقص المطبخ يفتح العبوات بسهولة.' }
    ]
  },
  {
    id: 42,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'die Geflügelschere',
    pluralWord: 'die Geflügelscheren',
    arabic: 'مقص تقطيع الدجاج',
    sentences: [
      { german: 'Mit der Geflügelschere teilen wir das Hähnchen.', arabic: 'بمقص الدجاج نقسّم الدجاجة.' }
    ]
  },
  {
    id: 43,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'der Fleischklopfer',
    pluralWord: 'die Fleischklopfer',
    arabic: 'مطرقة دق اللحم',
    sentences: [
      { german: 'Der Fleischklopfer macht das Fleisch zart.', arabic: 'مطرقة اللحم تجعل اللحم طريًا.' }
    ]
  },
  {
    id: 44,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'der Wetzstahl',
    pluralWord: 'die Wetzstähle',
    arabic: 'مسنّ السكاكين',
    sentences: [
      { german: 'Ich schärfe das Messer mit dem Wetzstahl.', arabic: 'أسنّ السكين بالمسن.' }
    ]
  },
  {
    id: 45,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'die Knoblauchpresse',
    pluralWord: 'die Knoblauchpressen',
    arabic: 'هراسة ثوم',
    sentences: [
      { german: 'Die Knoblauchpresse ist leicht zu reinigen.', arabic: 'هراسة الثوم سهلة التنظيف.' }
    ]
  },
  {
    id: 46,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'der Mörser',
    pluralWord: 'die Mörser',
    arabic: 'هون / مدق التوابل',
    sentences: [
      { german: 'Wir zerstoßen Gewürze im Mörser.', arabic: 'ندق التوابل في الهون.' }
    ]
  },
  {
    id: 47,
    categoryNum: 3,
    categoryTitle: 'أدوات التحضير والتقطيع — Schneiden & Vorbereiten',
    german: 'das Nudelholz',
    pluralWord: 'die Nudelhölzer',
    arabic: 'نشابة فرد العجين',
    sentences: [
      { german: 'Mit dem Nudelholz rolle ich den Teig aus.', arabic: 'بالنشابة أفرد العجين.' }
    ]
  },

  // 4. أدوات التقليب والقياس والفتح — Rühren, Messen & Öffnen
  {
    id: 48,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Kochlöffel',
    pluralWord: 'die Kochlöffel',
    arabic: 'ملعقة طهي خشبية',
    sentences: [
      { german: 'Der Kochlöffel kratzt die Pfanne nicht.', arabic: 'ملعقة الطهي الخشبية لا تخدش المقلاة.' }
    ]
  },
  {
    id: 49,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'die Schöpfkelle',
    pluralWord: 'die Schöpfkellen',
    arabic: 'مغرفة شوربة',
    sentences: [
      { german: 'Mit der Schöpfkelle fülle ich die Teller.', arabic: 'بالمغرفة أملأ الأطباق.' }
    ]
  },
  {
    id: 50,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'die Zange',
    pluralWord: 'die Zangen',
    arabic: 'ملقاط طعام',
    sentences: [
      { german: 'Die Zange hilft beim Wenden.', arabic: 'الملقاط يساعد في تقليب الطعام.' }
    ]
  },
  {
    id: 51,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Schneebesen',
    pluralWord: 'die Schneebesen',
    arabic: 'مضرب بيض يدوي',
    sentences: [
      { german: 'Ich schlage die Eier mit dem Schneebesen.', arabic: 'أخفق البيض بمضرب البيض اليدوي.' }
    ]
  },
  {
    id: 52,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Teigschaber',
    pluralWord: 'die Teigschaber',
    arabic: 'اسباتيولا / مقشطة عجين',
    sentences: [
      { german: 'Der Teigschaber holt den letzten Rest heraus.', arabic: 'مقشطة العجين تخرج آخر بقايا.' }
    ]
  },
  {
    id: 53,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Pfannenwender',
    pluralWord: 'die Pfannenwender',
    arabic: 'ملعقة تقليب (سباتولة طهي)',
    sentences: [
      { german: 'Ich wende den Pfannkuchen mit dem Pfannenwender.', arabic: 'أقلب الفطيرة بسباتولة الطهي.' }
    ]
  },
  {
    id: 54,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Pinsel',
    pluralWord: 'die Pinsel',
    arabic: 'فرشاة دهن المعجنات',
    sentences: [
      { german: 'Wir bestreichen den Teig mit dem Pinsel.', arabic: 'ندهن العجين بالفرشاة.' }
    ]
  },
  {
    id: 55,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'das Sieb',
    pluralWord: 'die Siebe',
    arabic: 'مصفاة',
    sentences: [
      { german: 'Ich gieße die Nudeln durch das Sieb.', arabic: 'أصفي المكرونة في المصفاة.' }
    ]
  },
  {
    id: 56,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'das Teesieb',
    pluralWord: 'die Teesiebe',
    arabic: 'مصفاة شاي صغيرة',
    sentences: [
      { german: 'Das Teesieb hält die Blätter zurück.', arabic: 'مصفاة الشاي تحجز الأوراق.' }
    ]
  },
  {
    id: 57,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Messbecher',
    pluralWord: 'die Messbecher',
    arabic: 'كوب معياري (مكيال)',
    sentences: [
      { german: 'Ich messe 200 Milliliter im Messbecher.', arabic: 'أقيس 200 مل في الكوب المعياري.' }
    ]
  },
  {
    id: 58,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Messlöffel',
    pluralWord: 'die Messlöffel',
    arabic: 'ملعقة قياس معيارية',
    sentences: [
      { german: 'Mit dem Messlöffel dosiere ich das Backpulver.', arabic: 'بملعقة القياس أعاير البيكنج باودر.' }
    ]
  },
  {
    id: 59,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'die Küchenwaage',
    pluralWord: 'die Küchenwaagen',
    arabic: 'ميزان مطبخ',
    sentences: [
      { german: 'Die Küchenwaage wiegt das Mehl genau.', arabic: 'ميزان المطبخ يزن الدقيق بدقة.' }
    ]
  },
  {
    id: 60,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Trichter',
    pluralWord: 'die Trichter',
    arabic: 'قمع تعبئة',
    sentences: [
      { german: 'Mit dem Trichter fülle ich das Öl ein.', arabic: 'بالقمع أصب الزيت.' }
    ]
  },
  {
    id: 61,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Dosenöffner',
    pluralWord: 'die Dosenöffner',
    arabic: 'فتاحة معلبات',
    sentences: [
      { german: 'Wo liegt der Dosenöffner?', arabic: 'أين فتاحة المعلبات؟' }
    ]
  },
  {
    id: 62,
    categoryNum: 4,
    categoryTitle: 'أدوات التقليب والقياس والفتح — Rühren & Messen',
    german: 'der Korkenzieher',
    pluralWord: 'die Korkenzieher',
    arabic: 'فتاحة زجاجات',
    sentences: [
      { german: 'Der Korkenzieher ist in der Schublade.', arabic: 'فتاحة الزجاجات في الدرج.' }
    ]
  },

  // 5. الحفظ والتغليف والسلامة — Aufbewahrung & Sicherheit
  {
    id: 63,
    categoryNum: 5,
    categoryTitle: 'الحفظ والتغليف والسلامة — Aufbewahrung & Sicherheit',
    german: 'die Schüssel aus Edelstahl',
    pluralWord: 'die Schüsseln',
    arabic: 'سلطانية ستانلس ستيل',
    sentences: [
      { german: 'Die Schüssel aus Edelstahl ist sehr stabil.', arabic: 'وعاء الستانلس ستيل متين جدًا.' }
    ]
  },
  {
    id: 64,
    categoryNum: 5,
    categoryTitle: 'الحفظ والتغليف والسلامة — Aufbewahrung & Sicherheit',
    german: 'der Eiswürfelbehälter',
    pluralWord: 'die Eiswürfelbehälter',
    arabic: 'قالب ثلج',
    sentences: [
      { german: 'Der Eiswürfelbehälter liegt im Gefrierfach.', arabic: 'قالب الثلج في الفريزر.' }
    ]
  },
  {
    id: 65,
    categoryNum: 5,
    categoryTitle: 'الحفظ والتغليف والسلامة — Aufbewahrung & Sicherheit',
    german: 'die Frischhaltefolie',
    pluralWord: 'die Frischhaltefolien',
    arabic: 'نايلون تغليف الطعام',
    sentences: [
      { german: 'Ich decke die Schüssel mit Frischhaltefolie ab.', arabic: 'أغطي الوعاء بنايلون التغليف.' }
    ]
  },
  {
    id: 66,
    categoryNum: 5,
    categoryTitle: 'الحفظ والتغليف والسلامة — Aufbewahrung & Sicherheit',
    german: 'die Alufolie',
    pluralWord: 'die Alufolien',
    arabic: 'ورق ألومنيوم (فويل)',
    sentences: [
      { german: 'Wir wickeln den Fisch in Alufolie ein.', arabic: 'نلف السمك في ورق الألومنيوم.' }
    ]
  },
  {
    id: 67,
    categoryNum: 5,
    categoryTitle: 'الحفظ والتغليف والسلامة — Aufbewahrung & Sicherheit',
    german: 'der Topflappen',
    pluralWord: 'die Topflappen',
    arabic: 'ماسك حراري / قفاز فرن',
    sentences: [
      { german: 'Nimm den Topflappen für den heißen Topf.', arabic: 'استخدم الماسك الحراري للحلة الساخنة.' }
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

export default function KuechenUndTischUtensilienSentencesPage() {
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
      const cleanText = text
        .replace(/[|/–—]+/g, ', ')
        .replace(/[()]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakCardContent = (item) => {
    const parts = [item.german];
    if (item.pluralWord) parts.push(item.pluralWord);
    speakGerman(parts.join(', '));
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

  const filteredData = kitchenAndTablewareData.filter(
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

      <h1 className="page-title">أدوات المطبخ والمائدة (1 - 67)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن أداة مطبخ أو مائدة أو جملة..."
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
                onClick={() => speakCardContent(item)}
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