import React, { useState, useEffect, useRef } from 'react';

const einkaeufeData = [
  // 1. منتجات الألبان والبيض والمخبوزات — Milchprodukte, Eier & Backwaren
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'die Milch',
    pluralWord: '',
    arabic: 'اللبن / الحليب',
    sentences: [
      { german: 'Wo finde ich die Milch?', arabic: 'أين أجد الحليب؟' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Käse',
    pluralWord: '',
    arabic: 'الجبن',
    sentences: [
      { german: 'Der Käse ist im Kühlregal.', arabic: 'الجبن في الرف المبرد.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'die Butter',
    pluralWord: '',
    arabic: 'الزبدة',
    sentences: [
      { german: 'Ich brauche noch eine Packung Butter.', arabic: 'أحتاج إلى عبوة زبدة أخرى.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Joghurt',
    pluralWord: '',
    arabic: 'الزبادي',
    sentences: [
      { german: 'Der Joghurt ist frisch.', arabic: 'الزبادي طازج.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'das Ei',
    pluralWord: 'die Eier',
    arabic: 'البيضة / البيض',
    sentences: [
      { german: 'Wir kaufen zehn Eier.', arabic: 'نشتري عشر بيضات.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'das Brot',
    pluralWord: 'die Brote',
    arabic: 'الخبز',
    sentences: [
      { german: 'Wo finde ich das Brot?', arabic: 'أين أجد الخبز؟' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'das Brötchen',
    pluralWord: 'die Brötchen',
    arabic: 'الخبز الصغير',
    sentences: [
      { german: 'Ich möchte vier Brötchen.', arabic: 'أريد أربعة أرغفة صغيرة.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Toast',
    pluralWord: 'die Toasts',
    arabic: 'التوست',
    sentences: [
      { german: 'Der Toast ist im Regal.', arabic: 'التوست موجود على الرف.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'das Mehl',
    pluralWord: '',
    arabic: 'الدقيق',
    sentences: [
      { german: 'Wir brauchen ein Kilo Mehl.', arabic: 'نحتاج كيلوغرامًا من الدقيق.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Kuchen',
    pluralWord: 'die Kuchen',
    arabic: 'الكعكة',
    sentences: [
      { german: 'Der Kuchen schmeckt gut.', arabic: 'طعم الكعكة جيد.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Frischkäse',
    pluralWord: '',
    arabic: 'الجبن الكريمي الطازج',
    sentences: [
      { german: 'Ich kaufe Frischkäse fürs Frühstück.', arabic: 'أشتري جبنًا كريميًا للإفطار.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'die Sahne',
    pluralWord: '',
    arabic: 'الكريمة',
    sentences: [
      { german: 'Wir brauchen einen Becher Sahne.', arabic: 'نحتاج علبة كريمة.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Quark',
    pluralWord: '',
    arabic: 'جبن الكوارك',
    sentences: [
      { german: 'Quark mit Obst schmeckt lecker.', arabic: 'الكوارك مع الفاكهة طعمه لذيذ.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'das Croissant',
    pluralWord: 'die Croissants',
    arabic: 'الكرواسون',
    sentences: [
      { german: 'Zwei Croissants kosten zwei Euro.', arabic: 'كرواسونان يكلفان يوروَين.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Keks',
    pluralWord: 'die Kekse',
    arabic: 'البسكويت',
    sentences: [
      { german: 'Die Kekse sind im Angebot.', arabic: 'البسكويت في العرض.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'die Schlagsahne',
    pluralWord: '',
    arabic: 'كريمة الخفق',
    sentences: [
      { german: 'Wir kaufen Schlagsahne für den Kuchen.', arabic: 'نشتري كريمة خفق للكيكة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Mozzarella',
    pluralWord: '',
    arabic: 'جبن الموتزاريلا',
    sentences: [
      { german: 'Mozzarella passt gut zur Pizza.', arabic: 'الموتزاريلا تناسب البيتزا جيدًا.' }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Schafskäse',
    pluralWord: '',
    arabic: 'الجبن الأبيض / الفيتا',
    sentences: [
      { german: 'Der Schafskäse ist im Kühlregal.', arabic: 'الجبن الأبيض في الرف المبرد.' }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'das Müsli',
    pluralWord: '',
    arabic: 'الموسلي / حبوب الإفطار',
    sentences: [
      { german: 'Ich esse morgens Müsli mit Milch.', arabic: 'آكل موسلي مع الحليب صباحًا.' }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'die Haferflocken',
    pluralWord: '',
    arabic: 'الشوفان',
    sentences: [
      { german: 'Haferflocken sind sehr gesund.', arabic: 'الشوفان صحي جدًا.' }
    ]
  },
  {
    id: 21,
    categoryNum: 1,
    categoryTitle: 'منتجات الألبان والبيض والمخبوزات — Milchprodukte & Backwaren',
    german: 'der Zwieback',
    pluralWord: '',
    arabic: 'البقسماط المحمص',
    sentences: [
      { german: 'Zwieback ist leicht verdaulich.', arabic: 'البقسماط سهل الهضم.' }
    ]
  },

  // 2. اللحوم والأسماك والمعلبات والمجمدات — Fleisch, Fisch, Konserven & Tiefkühl
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'das Fleisch',
    pluralWord: '',
    arabic: 'اللحم',
    sentences: [
      { german: 'Das Fleisch ist frisch.', arabic: 'اللحم طازج.' }
    ]
  },
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'das Hähnchen',
    pluralWord: 'die Hähnchen',
    arabic: 'الدجاج',
    sentences: [
      { german: 'Ich kaufe ein Hähnchen.', arabic: 'أشتري دجاجة.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'der Fisch',
    pluralWord: 'die Fische',
    arabic: 'السمك',
    sentences: [
      { german: 'Der Fisch liegt auf Eis.', arabic: 'السمك موضوع على الثلج.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'der Lachs',
    pluralWord: 'die Lachse',
    arabic: 'السلمون',
    sentences: [
      { german: 'Der Lachs ist heute im Angebot.', arabic: 'السلمون عليه عرض اليوم.' }
    ]
  },
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'das Hackfleisch',
    pluralWord: '',
    arabic: 'اللحم المفروم',
    sentences: [
      { german: 'Ich brauche 500 Gramm Hackfleisch.', arabic: 'أحتاج 500 جرام لحم مفروم.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'die Wurst',
    pluralWord: 'die Würste',
    arabic: 'النقانق / اللانشون',
    sentences: [
      { german: 'Wo finde ich die Wurst?', arabic: 'أين أجد النقانق؟' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'die Konserve',
    pluralWord: 'die Konserven',
    arabic: 'معلّبات',
    sentences: [
      { german: 'Die Konserven stehen im Regal.', arabic: 'المعلبات موجودة على الرف.' }
    ]
  },
  {
    id: 29,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'der Thunfisch',
    pluralWord: '',
    arabic: 'التونة',
    sentences: [
      { german: 'Ich kaufe zwei Dosen Thunfisch.', arabic: 'أشتري علبتي تونة.' }
    ]
  },
  {
    id: 30,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'das Rindfleisch',
    pluralWord: '',
    arabic: 'اللحم البقري',
    sentences: [
      { german: 'Wir kaufen ein Kilo Rindfleisch.', arabic: 'نشتري كيلوغرامًا من اللحم البقري.' }
    ]
  },
  {
    id: 31,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'die Tiefkühlpizza',
    pluralWord: 'die Tiefkühlpizzen',
    arabic: 'بيتزا مجمدة',
    sentences: [
      { german: 'Eine Tiefkühlpizza geht schnell.', arabic: 'البيتزا المجمدة سريعة التحضير.' }
    ]
  },
  {
    id: 32,
    categoryNum: 2,
    categoryTitle: 'اللحوم والمعلبات والمجمدات — Fleisch, Fisch & Tiefkühl',
    german: 'die Pommes',
    pluralWord: '',
    arabic: 'بطاطس مقلية مجمدة',
    sentences: [
      { german: 'Die Pommes liegen in der Tiefkühltruhe.', arabic: 'البطاطس المجمدة في الفريزر.' }
    ]
  },

  // 3. الخضروات والفاكهة — Gemüse & Obst
  {
    id: 33,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'das Gemüse',
    pluralWord: '',
    arabic: 'الخضروات',
    sentences: [
      { german: 'Wo finde ich das Gemüse?', arabic: 'أين أجد الخضروات؟' }
    ]
  },
  {
    id: 34,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Kartoffel',
    pluralWord: 'die Kartoffeln',
    arabic: 'البطاطس',
    sentences: [
      { german: 'Ich nehme zwei Kilo Kartoffeln.', arabic: 'سآخذ كيلوين من البطاطس.' }
    ]
  },
  {
    id: 35,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Tomate',
    pluralWord: 'die Tomaten',
    arabic: 'الطماطم',
    sentences: [
      { german: 'Die Tomaten sind rot.', arabic: 'الطماطم حمراء.' }
    ]
  },
  {
    id: 36,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Gurke',
    pluralWord: 'die Gurken',
    arabic: 'الخيار',
    sentences: [
      { german: 'Eine Gurke kostet einen Euro.', arabic: 'الخيارة تكلف يورو واحدًا.' }
    ]
  },
  {
    id: 37,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Zwiebel',
    pluralWord: 'die Zwiebeln',
    arabic: 'البصل',
    sentences: [
      { german: 'Wir brauchen noch Zwiebeln.', arabic: 'نحتاج إلى بصل أيضًا.' }
    ]
  },
  {
    id: 38,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'der Knoblauch',
    pluralWord: '',
    arabic: 'الثوم',
    sentences: [
      { german: 'Der Knoblauch ist im Korb.', arabic: 'الثوم في السلة.' }
    ]
  },
  {
    id: 39,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Karotte',
    pluralWord: 'die Karotten',
    arabic: 'الجزر',
    sentences: [
      { german: 'Die Karotten sind frisch.', arabic: 'الجزر طازج.' }
    ]
  },
  {
    id: 40,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'der Salat',
    pluralWord: 'die Salate',
    arabic: 'الخس / السلطة',
    sentences: [
      { german: 'Ich kaufe einen Salat.', arabic: 'أشتري خسًا.' }
    ]
  },
  {
    id: 41,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'der Brokkoli',
    pluralWord: '',
    arabic: 'البروكلي',
    sentences: [
      { german: 'Brokkoli ist sehr gesund.', arabic: 'البروكلي صحي جدًا.' }
    ]
  },
  {
    id: 42,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Paprika',
    pluralWord: 'die Paprikas',
    arabic: 'الفلفل',
    sentences: [
      { german: 'Ich nehme rote Paprika.', arabic: 'سآخذ فلفلًا أحمر.' }
    ]
  },
  {
    id: 43,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Aubergine',
    pluralWord: 'die Auberginen',
    arabic: 'الباذنجان',
    sentences: [
      { german: 'Die Auberginen sind billig.', arabic: 'الباذنجان رخيص.' }
    ]
  },
  {
    id: 44,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Zucchini',
    pluralWord: 'die Zucchinis',
    arabic: 'الكوسة',
    sentences: [
      { german: 'Ich kaufe drei Zucchini.', arabic: 'أشتري ثلاث حبات كوسة.' }
    ]
  },
  {
    id: 45,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'der Kohl',
    pluralWord: '',
    arabic: 'الكرنب / الملفوف',
    sentences: [
      { german: 'Der Kohl ist groß.', arabic: 'الكرنب كبير.' }
    ]
  },
  {
    id: 46,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'das Obst',
    pluralWord: '',
    arabic: 'الفاكهة',
    sentences: [
      { german: 'Haben Sie frisches Obst?', arabic: 'هل لديكم فاكهة طازجة؟' }
    ]
  },
  {
    id: 47,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'der Apfel',
    pluralWord: 'die Äpfel',
    arabic: 'التفاح',
    sentences: [
      { german: 'Die Äpfel sind süß.', arabic: 'التفاح حلو.' }
    ]
  },
  {
    id: 48,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Banane',
    pluralWord: 'die Bananen',
    arabic: 'الموز',
    sentences: [
      { german: 'Die Bananen sind im Angebot.', arabic: 'الموز في العرض.' }
    ]
  },
  {
    id: 49,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Orange',
    pluralWord: 'die Orangen',
    arabic: 'البرتقال',
    sentences: [
      { german: 'Ich kaufe ein Netz Orangen.', arabic: 'أشتري كيس برتقال.' }
    ]
  },
  {
    id: 50,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Zitrone',
    pluralWord: 'die Zitronen',
    arabic: 'الليمون',
    sentences: [
      { german: 'Ich brauche zwei Zitronen.', arabic: 'أحتاج ليمونتين.' }
    ]
  },
  {
    id: 51,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Erdbeere',
    pluralWord: 'die Erdbeeren',
    arabic: 'الفراولة',
    sentences: [
      { german: 'Die Erdbeeren sind sehr lecker.', arabic: 'الفراولة لذيذة جدًا.' }
    ]
  },
  {
    id: 52,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Traube',
    pluralWord: 'die Trauben',
    arabic: 'العنب',
    sentences: [
      { german: 'Die Trauben sind kernlos.', arabic: 'العنب بدون بذور.' }
    ]
  },
  {
    id: 53,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Birne',
    pluralWord: 'die Birnen',
    arabic: 'الكمثرى',
    sentences: [
      { german: 'Die Birnen sind reif.', arabic: 'الكمثرى ناضجة.' }
    ]
  },
  {
    id: 54,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Wassermelone',
    pluralWord: 'die Wassermelonen',
    arabic: 'البطيخ',
    sentences: [
      { german: 'Im Sommer kaufen wir eine Wassermelone.', arabic: 'في الصيف نشتري بطيخة.' }
    ]
  },
  {
    id: 55,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Ananas',
    pluralWord: 'die Ananas',
    arabic: 'الأناناس',
    sentences: [
      { german: 'Die Ananas ist süß und saftig.', arabic: 'الأناناس حلو وعصير.' }
    ]
  },
  {
    id: 56,
    categoryNum: 3,
    categoryTitle: 'الخضروات والفاكهة — Gemüse & Obst',
    german: 'die Mango',
    pluralWord: 'die Mangos',
    arabic: 'المانجو',
    sentences: [
      { german: 'Ich kaufe zwei Mangos.', arabic: 'أشتري حبتَي مانجو.' }
    ]
  },

  // 4. البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke
  {
    id: 57,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Reis',
    pluralWord: '',
    arabic: 'الأرز',
    sentences: [
      { german: 'Der Reis steht im zweiten Gang.', arabic: 'الأرز في الممر الثاني.' }
    ]
  },
  {
    id: 58,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'die Nudel',
    pluralWord: 'die Nudeln',
    arabic: 'المكرونة',
    sentences: [
      { german: 'Wir kaufen zwei Packungen Nudeln.', arabic: 'نشتري عبوتين من المكرونة.' }
    ]
  },
  {
    id: 59,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Zucker',
    pluralWord: '',
    arabic: 'السكر',
    sentences: [
      { german: 'Der Zucker ist aus.', arabic: 'السكر نفد.' }
    ]
  },
  {
    id: 60,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'das Salz',
    pluralWord: '',
    arabic: 'الملح',
    sentences: [
      { german: 'Ich brauche noch Salz.', arabic: 'أحتاج ملحًا أيضًا.' }
    ]
  },
  {
    id: 61,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Pfeffer',
    pluralWord: '',
    arabic: 'الفلفل الأسود',
    sentences: [
      { german: 'Der Pfeffer ist fast leer.', arabic: 'الفلفل الأسود يكاد ينفد.' }
    ]
  },
  {
    id: 62,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Senf',
    pluralWord: '',
    arabic: 'الخردل / المستردة',
    sentences: [
      { german: 'Senf passt gut zu Würstchen.', arabic: 'الخردل يناسب النقانق جيدًا.' }
    ]
  },
  {
    id: 63,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Essig',
    pluralWord: '',
    arabic: 'الخل',
    sentences: [
      { german: 'Wir brauchen Essig für den Salat.', arabic: 'نحتاج خلًا للسلطة.' }
    ]
  },
  {
    id: 64,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'die Marmelade',
    pluralWord: 'die Marmeladen',
    arabic: 'المربى',
    sentences: [
      { german: 'Wir essen Marmelade zum Frühstück.', arabic: 'نأكل المربى في الإفطار.' }
    ]
  },
  {
    id: 65,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Ketchup',
    pluralWord: '',
    arabic: 'الكاتشب',
    sentences: [
      { german: 'Der Ketchup steht bei den Soßen.', arabic: 'الكاتشب بجانب الصلصات.' }
    ]
  },
  {
    id: 66,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'die Mayonnaise',
    pluralWord: '',
    arabic: 'المايونيز',
    sentences: [
      { german: 'Ich brauche eine Flasche Mayonnaise.', arabic: 'أحتاج زجاجة مايونيز.' }
    ]
  },
  {
    id: 67,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'das Öl',
    pluralWord: '',
    arabic: 'الزيت',
    sentences: [
      { german: 'Welche Flasche Öl nimmst du?', arabic: 'أي زجاجة زيت ستأخذ؟' }
    ]
  },
  {
    id: 68,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Honig',
    pluralWord: '',
    arabic: 'العسل',
    sentences: [
      { german: 'Der Honig ist aus der Region.', arabic: 'العسل محلي.' }
    ]
  },
  {
    id: 69,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'das Wasser',
    pluralWord: '',
    arabic: 'الماء',
    sentences: [
      { german: 'Ich nehme einen Kasten Wasser.', arabic: 'سآخذ صندوق ماء.' }
    ]
  },
  {
    id: 70,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'das Mineralwasser',
    pluralWord: '',
    arabic: 'المياه المعدنية',
    sentences: [
      { german: 'Ich kaufe Mineralwasser ohne Kohlensäure.', arabic: 'أشتري مياهًا معدنية بدون غازات.' }
    ]
  },
  {
    id: 71,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'die Limonade',
    pluralWord: 'die Limonaden',
    arabic: 'المشروب الغازي / الليموناضة',
    sentences: [
      { german: 'Die Limonade ist kalt.', arabic: 'المشروب الغازي بارد.' }
    ]
  },
  {
    id: 72,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Kakao',
    pluralWord: '',
    arabic: 'الكاكاو',
    sentences: [
      { german: 'Im Winter trinke ich gern Kakao.', arabic: 'في الشتاء أحب شرب الكاكاو.' }
    ]
  },
  {
    id: 73,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'die Cola',
    pluralWord: 'die Colas',
    arabic: 'الكولا',
    sentences: [
      { german: 'Eine Dose Cola ist kalt.', arabic: 'علبة الكولا باردة.' }
    ]
  },
  {
    id: 74,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Saft',
    pluralWord: 'die Säfte',
    arabic: 'العصير',
    sentences: [
      { german: 'Welcher Saft ist im Angebot?', arabic: 'أي عصير عليه عرض؟' }
    ]
  },
  {
    id: 75,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Kaffee',
    pluralWord: '',
    arabic: 'القهوة',
    sentences: [
      { german: 'Der Kaffee ist im Angebot.', arabic: 'القهوة في العرض.' }
    ]
  },
  {
    id: 76,
    categoryNum: 4,
    categoryTitle: 'البقالة والتوابل والمشروبات — Vorräte, Gewürze & Getränke',
    german: 'der Tee',
    pluralWord: 'die Tees',
    arabic: 'الشاي',
    sentences: [
      { german: 'Ich kaufe grünen Tee.', arabic: 'أشتري شايًا أخضر.' }
    ]
  },

  // 5. الحلويات والمثلجات والتنظيف والعناية الشخصية — Süßwaren, Reinigung & Pflege
  {
    id: 77,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'die Schokolade',
    pluralWord: 'die Schokoladen',
    arabic: 'الشوكولاتة',
    sentences: [
      { german: 'Ich kaufe eine Tafel Schokolade.', arabic: 'أشتري لوح شوكولاتة.' }
    ]
  },
  {
    id: 78,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'die Chips',
    pluralWord: '',
    arabic: 'الشيبسي',
    sentences: [
      { german: 'Die Chips sind im Regal.', arabic: 'الشيبسي على الرف.' }
    ]
  },
  {
    id: 79,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'das Eis',
    pluralWord: '',
    arabic: 'الآيس كريم',
    sentences: [
      { german: 'Das Eis liegt in der Tiefkühltruhe.', arabic: 'الآيس كريم في الفريزر.' }
    ]
  },
  {
    id: 80,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'das Shampoo',
    pluralWord: '',
    arabic: 'الشامبو',
    sentences: [
      { german: 'Ich brauche ein neues Shampoo.', arabic: 'أحتاج شامبو جديدًا.' }
    ]
  },
  {
    id: 81,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'die Seife',
    pluralWord: 'die Seifen',
    arabic: 'الصابون',
    sentences: [
      { german: 'Die Seife riecht gut.', arabic: 'رائحة الصابون جميلة.' }
    ]
  },
  {
    id: 82,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'die Zahnpasta',
    pluralWord: '',
    arabic: 'معجون الأسنان',
    sentences: [
      { german: 'Ich brauche eine Tube Zahnpasta.', arabic: 'أحتاج أنبوب معجون أسنان.' }
    ]
  },
  {
    id: 83,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'das Waschmittel',
    pluralWord: '',
    arabic: 'مسحوق الغسيل',
    sentences: [
      { german: 'Das Waschmittel ist im Angebot.', arabic: 'مسحوق الغسيل عليه عرض.' }
    ]
  },
  {
    id: 84,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'das Toilettenpapier',
    pluralWord: '',
    arabic: 'ورق التواليت',
    sentences: [
      { german: 'Wir kaufen eine Packung Toilettenpapier.', arabic: 'نشتري عبوة ورق تواليت.' }
    ]
  },
  {
    id: 85,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'der Schwamm',
    pluralWord: 'die Schwämme',
    arabic: 'الإسفنجة',
    sentences: [
      { german: 'Der Schwamm ist neu.', arabic: 'الإسفنجة جديدة.' }
    ]
  },
  {
    id: 86,
    categoryNum: 5,
    categoryTitle: 'الحلويات والتنظيف والعناية — Süßwaren, Reinigung & Pflege',
    german: 'das Deo',
    pluralWord: '',
    arabic: 'مزيل العرق',
    sentences: [
      { german: 'Ich brauche ein Deo ohne Alkohol.', arabic: 'أحتاج مزيل عرق بدون كحول.' }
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

export default function EinkaeufeSupermarktPage() {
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

  const filteredData = einkaeufeData.filter(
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

      <h1 className="page-title">مشتريات السوبرماركت (1 - 86)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن منتج أو مشتريات أو جملة..."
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