import React, { useState, useEffect, useRef } from 'react';

const supermarketData = [
  // 1. السوبرماركت والأقسام والمواعيد — Supermarkt, Gänge & Öffnungszeiten
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'der Supermarkt',
    pluralWord: 'die Supermärkte',
    arabic: 'السوبرماركت',
    sentences: [
      { german: 'Ich gehe in den Supermarkt.', arabic: 'سأذهب إلى السوبرماركت.' },
      { german: 'Wo ist der nächste Supermarkt?', arabic: 'أين أقرب سوبرماركت؟' },
      { german: 'Der Supermarkt ist nicht weit von hier.', arabic: 'السوبرماركت ليس بعيدًا من هنا.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'der Laden',
    pluralWord: 'die Läden',
    arabic: 'المتجر',
    sentences: [
      { german: 'Wann öffnet der Laden?', arabic: 'متى يفتح المتجر؟' },
      { german: 'Der Laden ist sehr voll.', arabic: 'المتجر مزدحم جدًا.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'der Discounter',
    pluralWord: 'die Discounter',
    arabic: 'المتجر الاقتصادي',
    sentences: [
      { german: 'Ich kaufe lieber im Discounter.', arabic: 'أفضل الشراء من المتجر الاقتصادي.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'geöffnet',
    pluralWord: '',
    arabic: 'مفتوح',
    sentences: [
      { german: 'Der Supermarkt hat bis acht geöffnet.', arabic: 'السوبرماركت مفتوح حتى الثامنة.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'geschlossen',
    pluralWord: '',
    arabic: 'مغلق',
    sentences: [
      { german: 'Der Supermarkt ist heute geschlossen.', arabic: 'السوبرماركت مغلق اليوم.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'öffnen',
    pluralWord: '',
    arabic: 'يفتح',
    sentences: [
      { german: 'Der Supermarkt öffnet um sieben Uhr.', arabic: 'يفتح السوبرماركت الساعة السابعة.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'schließen',
    pluralWord: '',
    arabic: 'يغلق',
    sentences: [
      { german: 'Das Geschäft schließt um acht Uhr.', arabic: 'المتجر يغلق الساعة الثامنة.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'der Eingang',
    pluralWord: 'die Eingänge',
    arabic: 'المدخل',
    sentences: [
      { german: 'Die Einkaufswagen stehen am Eingang.', arabic: 'عربات التسوق موجودة عند المدخل.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'der Ausgang',
    pluralWord: 'die Ausgänge',
    arabic: 'المخرج',
    sentences: [
      { german: 'Wo ist der Ausgang?', arabic: 'أين المخرج؟' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'der Gang',
    pluralWord: 'die Gänge',
    arabic: 'الممر',
    sentences: [
      { german: 'Der Reis steht im zweiten Gang.', arabic: 'الأرز موجود في الممر الثاني.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'das Regal',
    pluralWord: 'die Regale',
    arabic: 'الرف',
    sentences: [
      { german: 'Das Regal ist leer.', arabic: 'الرف فارغ.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'das Kühlregal',
    pluralWord: 'die Kühlregale',
    arabic: 'رف التبريد',
    sentences: [
      { german: 'Die Milch steht im Kühlregal.', arabic: 'الحليب موجود في رف التبريد.' },
      { german: 'Der Käse ist im Kühlregal.', arabic: 'الجبن في الرف المبرد.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'die Gemüseabteilung',
    pluralWord: 'die Gemüseabteilungen',
    arabic: 'قسم الخضروات',
    sentences: [
      { german: 'Wo ist die Gemüseabteilung?', arabic: 'أين قسم الخضروات؟' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'السوبرماركت والأقسام والمواعيد — Supermarkt & Zeiten',
    german: 'die Milchprodukte',
    pluralWord: '',
    arabic: 'منتجات الألبان',
    sentences: [
      { german: 'Wo sind die Milchprodukte?', arabic: 'أين منتجات الألبان؟' }
    ]
  },

  // 2. التسوق والعربة والكميات — Einkauf, Wagen & Mengen
  {
    id: 15,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'einkaufen',
    pluralWord: '',
    arabic: 'يتسوق',
    sentences: [
      { german: 'Ich gehe heute einkaufen.', arabic: 'سأذهب للتسوق اليوم.' },
      { german: 'Ich gehe lieber am Morgen einkaufen.', arabic: 'أفضل الذهاب للتسوق في الصباح.' },
      { german: 'Ich kaufe für die ganze Woche ein.', arabic: 'أشتري لأسبوع كامل.' }
    ]
  },
  {
    id: 16,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'kaufen',
    pluralWord: '',
    arabic: 'يشتري',
    sentences: [
      { german: 'Wir müssen heute viel kaufen.', arabic: 'يجب أن نشتري الكثير اليوم.' },
      { german: 'Ich möchte das kaufen.', arabic: 'أريد شراء هذا.' }
    ]
  },
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'verkaufen',
    pluralWord: '',
    arabic: 'يبيع',
    sentences: [
      { german: 'Dieser Supermarkt verkauft frische Lebensmittel.', arabic: 'هذا السوبرماركت يبيع مواد غذائية طازجة.' }
    ]
  },
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'die Einkaufsliste',
    pluralWord: 'die Einkaufslisten',
    arabic: 'قائمة المشتريات',
    sentences: [
      { german: 'Hast du eine Einkaufsliste?', arabic: 'هل لديك قائمة مشتريات؟' },
      { german: 'Ich habe die Liste vergessen.', arabic: 'نسيت القائمة.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'der Einkaufswagen',
    pluralWord: 'die Einkaufswagen',
    arabic: 'عربة التسوق',
    sentences: [
      { german: 'Ich brauche einen Einkaufswagen.', arabic: 'أحتاج إلى عربة تسوق.' },
      { german: 'Der Einkaufswagen ist hinten.', arabic: 'عربة التسوق في الخلف.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'der Einkaufskorb',
    pluralWord: 'die Einkaufskörbe',
    arabic: 'سلة التسوق',
    sentences: [
      { german: 'Für wenige Sachen nehme ich einen Einkaufskorb.', arabic: 'للأشياء القليلة آخذ سلة تسوق.' }
    ]
  },
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'die Lebensmittel',
    pluralWord: '',
    arabic: 'المواد الغذائية',
    sentences: [
      { german: 'Ich brauche einige Lebensmittel.', arabic: 'أحتاج إلى بعض المواد الغذائية.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'das Produkt',
    pluralWord: 'die Produkte',
    arabic: 'المنتج',
    sentences: [
      { german: 'Dieses Produkt ist billiger.', arabic: 'هذا المنتج أرخص.' },
      { german: 'Ist dieses Produkt noch verfügbar?', arabic: 'هل هذا المنتج ما زال متوفرًا؟' },
      { german: 'Ich suche dieses Produkt.', arabic: 'أبحث عن هذا المنتج.' }
    ]
  },
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'die Packung',
    pluralWord: 'die Packungen',
    arabic: 'العبوة',
    sentences: [
      { german: 'Ich brauche noch eine Packung Butter.', arabic: 'أحتاج إلى عبوة زبدة أخرى.' },
      { german: 'Ich nehme zwei Packungen.', arabic: 'سآخذ عبوتين.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'die Flasche',
    pluralWord: 'die Flaschen',
    arabic: 'الزجاجة',
    sentences: [
      { german: 'Ich brauche eine Flasche Wasser.', arabic: 'أحتاج زجاجة ماء.' },
      { german: 'Ich habe zwei Flaschen Saft gekauft.', arabic: 'اشتريت زجاجتين عصير.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'die Tüte',
    pluralWord: 'die Tüten',
    arabic: 'الكيس',
    sentences: [
      { german: 'Brauchen Sie eine Tüte?', arabic: 'هل تحتاجون كيسًا؟' },
      { german: 'Möchten Sie eine Tüte?', arabic: 'هل تريد كيسًا؟' },
      { german: 'Ich brauche keine Tüte, danke.', arabic: 'لا أحتاج إلى كيس، شكرًا.' },
      { german: 'Haben Sie eine Tüte?', arabic: 'هل لديكم كيس؟' }
    ]
  },
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'die Einkaufstasche',
    pluralWord: 'die Einkaufstaschen',
    arabic: 'حقيبة التسوق',
    sentences: [
      { german: 'Ich brauche eine Einkaufstasche.', arabic: 'أحتاج إلى حقيبة تسوق.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'das Kilo',
    pluralWord: 'die Kilos',
    arabic: 'الكيلو',
    sentences: [
      { german: 'Ich nehme zwei Kilo Tomaten.', arabic: 'سآخذ كيلوين من الطماطم.' },
      { german: 'Was kostet ein Kilo davon?', arabic: 'كم يكلف كيلو منه؟' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'abgelaufen',
    pluralWord: '',
    arabic: 'منتهي الصلاحية',
    sentences: [
      { german: 'Der Joghurt ist abgelaufen.', arabic: 'الزبادي انتهت صلاحيته.' }
    ]
  },
  {
    id: 281,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'verfügbar',
    pluralWord: '',
    arabic: 'متوفر',
    sentences: [
      { german: 'Ist dieses Produkt noch verfügbar?', arabic: 'هل هذا المنتج ما زال متوفرًا؟' }
    ]
  },
  {
    id: 282,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'die Größe',
    pluralWord: 'die Größen',
    arabic: 'المقاس',
    sentences: [
      { german: 'Haben Sie eine andere Größe?', arabic: 'هل لديكم مقاس آخر؟' }
    ]
  },
  {
    id: 283,
    categoryNum: 2,
    categoryTitle: 'التسوق والعربة والكميات — Einkauf & Mengen',
    german: 'zurückgeben',
    pluralWord: '',
    arabic: 'يرجع / يستبدل',
    sentences: [
      { german: 'Kann ich das zurückgeben?', arabic: 'هل يمكنني إرجاع هذا؟' }
    ]
  },

  // 3. الأسعار والعروض — Preise & Angebote
  {
    id: 29,
    categoryNum: 3,
    categoryTitle: 'الأسعار والعروض — Preise & Angebote',
    german: 'der Preis',
    pluralWord: 'die Preise',
    arabic: 'السعر',
    sentences: [
      { german: 'Das ist ein guter Preis.', arabic: 'هذا سعر جيد.' },
      { german: 'Die Preise sind gestiegen.', arabic: 'الأسعار ارتفعت.' }
    ]
  },
  {
    id: 30,
    categoryNum: 3,
    categoryTitle: 'الأسعار والعروض — Preise & Angebote',
    german: 'kosten',
    pluralWord: '',
    arabic: 'يكلّف',
    sentences: [
      { german: 'Wie viel kostet ein Liter Milch?', arabic: 'كم سعر لتر الحليب؟' },
      { german: 'Ein Kilo kostet drei Euro.', arabic: 'سعر الكيلو ثلاثة يورو.' },
      { german: 'Wie viel kostet das?', arabic: 'كم سعر هذا؟' }
    ]
  },
  {
    id: 31,
    categoryNum: 3,
    categoryTitle: 'الأسعار والعروض — Preise & Angebote',
    german: 'billig',
    pluralWord: '',
    arabic: 'رخيص',
    sentences: [
      { german: 'Ja, dieses Produkt ist billiger.', arabic: 'نعم، هذا المنتج أرخص.' }
    ]
  },
  {
    id: 32,
    categoryNum: 3,
    categoryTitle: 'الأسعار والعروض — Preise & Angebote',
    german: 'teuer',
    pluralWord: '',
    arabic: 'غالٍ',
    sentences: [
      { german: 'Das ist mir zu teuer.', arabic: 'هذا غالٍ جدًا بالنسبة لي.' }
    ]
  },
  {
    id: 33,
    categoryNum: 3,
    categoryTitle: 'الأسعار والعروض — Preise & Angebote',
    german: 'günstig',
    pluralWord: '',
    arabic: 'مناسب السعر',
    sentences: [
      { german: 'Haben Sie etwas Günstigeres?', arabic: 'هل لديكم شيء أرخص؟' },
      { german: 'Gibt es das auch günstiger?', arabic: 'هل يوجد منه بسعر أرخص؟' }
    ]
  },
  {
    id: 34,
    categoryNum: 3,
    categoryTitle: 'الأسعار والعروض — Preise & Angebote',
    german: 'das Angebot',
    pluralWord: 'die Angebote',
    arabic: 'العرض',
    sentences: [
      { german: 'Die Bananen sind im Angebot.', arabic: 'الموز في العرض.' },
      { german: 'Der Kaffee ist im Angebot.', arabic: 'القهوة في العرض.' },
      { german: 'Ist das im Angebot?', arabic: 'هل هذا عليه عرض؟' },
      { german: 'Wo finde ich die Angebote?', arabic: 'أين أجد العروض؟' }
    ]
  },
  {
    id: 35,
    categoryNum: 3,
    categoryTitle: 'الأسعار والعروض — Preise & Angebote',
    german: 'der Rabatt',
    pluralWord: 'die Rabatte',
    arabic: 'الخصم',
    sentences: [
      { german: 'Auf dieses Produkt gibt es Rabatt.', arabic: 'على هذا المنتج يوجد خصم.' }
    ]
  },
  {
    id: 36,
    categoryNum: 3,
    categoryTitle: 'الأسعار والعروض — Preise & Angebote',
    german: 'die Rabattkarte',
    pluralWord: 'die Rabattkarten',
    arabic: 'بطاقة الخصم',
    sentences: [
      { german: 'Gibt es eine Rabattkarte?', arabic: 'هل توجد بطاقة خصم؟' }
    ]
  },
  {
    id: 361,
    categoryNum: 3,
    categoryTitle: 'الأسعار والعروض — Preise & Angebote',
    german: 'die Kundenkarte',
    pluralWord: 'die Kundenkarten',
    arabic: 'بطاقة العميل',
    sentences: [
      { german: 'Brauche ich eine Kundenkarte?', arabic: 'هل أحتاج إلى بطاقة العميل؟' }
    ]
  },

  // 4. الكاشير والدفع والفاتورة — Kasse & Bezahlen
  {
    id: 37,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'die Kasse',
    pluralWord: 'die Kassen',
    arabic: 'الكاشير',
    sentences: [
      { german: 'Ich suche die Kasse.', arabic: 'أبحث عن الكاشير.' },
      { german: 'Die Kasse ist dort rechts.', arabic: 'الكاشير هناك على اليمين.' },
      { german: 'Die Kasse ist dort vorne.', arabic: 'صندوق الدفع هناك في الأمام.' },
      { german: 'Wo sind die Kassen?', arabic: 'أين صناديق الدفع؟' },
      { german: 'Wo ist die Kasse?', arabic: 'أين صندوق الدفع؟' }
    ]
  },
  {
    id: 38,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'der Kassierer',
    pluralWord: 'die Kassierer',
    arabic: 'أمين الصندوق',
    sentences: [
      { german: 'Der Kassierer ist freundlich.', arabic: 'أمين الصندوق ودود.' }
    ]
  },
  {
    id: 39,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'die Schlange',
    pluralWord: 'die Schlangen',
    arabic: 'الطابور',
    sentences: [
      { german: 'Die Schlange ist lang.', arabic: 'الطابور طويل.' }
    ]
  },
  {
    id: 40,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'bezahlen',
    pluralWord: '',
    arabic: 'يدفع',
    sentences: [
      { german: 'Kann ich mit Karte bezahlen?', arabic: 'هل يمكنني الدفع بالبطاقة؟' },
      { german: 'Ich bezahle lieber bar.', arabic: 'أفضل الدفع نقدًا.' },
      { german: 'Kann ich bar bezahlen?', arabic: 'هل يمكنني الدفع نقدًا؟' }
    ]
  },
  {
    id: 41,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'die Kartenzahlung',
    pluralWord: 'die Kartenzahlungen',
    arabic: 'الدفع بالبطاقة',
    sentences: [
      { german: 'Ja, Kartenzahlung ist möglich.', arabic: 'نعم، الدفع بالبطاقة ممكن.' }
    ]
  },
  {
    id: 42,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'das Bargeld',
    pluralWord: '',
    arabic: 'النقود النقدية',
    sentences: [
      { german: 'Ich habe kein Bargeld dabei.', arabic: 'ليس معي نقود نقدية.' }
    ]
  },
  {
    id: 43,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'das Kleingeld',
    pluralWord: '',
    arabic: 'الفكة',
    sentences: [
      { german: 'Haben Sie Kleingeld?', arabic: 'هل لديكم فكة؟' },
      { german: 'Leider habe ich kein Kleingeld.', arabic: 'للأسف ليس معي فكة.' }
    ]
  },
  {
    id: 44,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'das Rückgeld',
    pluralWord: '',
    arabic: 'الباقي',
    sentences: [
      { german: 'Hier ist Ihr Rückgeld.', arabic: 'تفضل، هذا هو الباقي.' }
    ]
  },
  {
    id: 45,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'der Kassenbon',
    pluralWord: 'die Kassenbons',
    arabic: 'الإيصال',
    sentences: [
      { german: 'Kann ich bitte den Kassenbon haben?', arabic: 'هل يمكنني الحصول على الإيصال من فضلك؟' },
      { german: 'Kann ich bitte den Kassenbon bekommen?', arabic: 'هل يمكنني الحصول على إيصال الدفع من فضلك؟' }
    ]
  },
  {
    id: 46,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'die Rechnung',
    pluralWord: 'die Rechnungen',
    arabic: 'الفاتورة',
    sentences: [
      { german: 'Ich habe die Rechnung verloren.', arabic: 'أضعت الفاتورة.' }
    ]
  },
  {
    id: 461,
    categoryNum: 4,
    categoryTitle: 'الكاشير والدفع والفاتورة — Kasse & Bezahlen',
    german: 'die Quittung',
    pluralWord: 'die Quittungen',
    arabic: 'الإيصال',
    sentences: [
      { german: 'Ich brauche eine Quittung.', arabic: 'أحتاج إلى إيصال.' }
    ]
  },

  // 5. المساعدة والعبارات اليومية — Hilfe & Redewendungen
  {
    id: 47,
    categoryNum: 5,
    categoryTitle: 'المساعدة والعبارات اليومية — Hilfe & Redewendungen',
    german: 'helfen',
    pluralWord: '',
    arabic: 'يساعد',
    sentences: [
      { german: 'Können Sie mir bitte helfen?', arabic: 'هل يمكنك مساعدتي من فضلك؟' }
    ]
  },
  {
    id: 48,
    categoryNum: 5,
    categoryTitle: 'المساعدة والعبارات اليومية — Hilfe & Redewendungen',
    german: 'Entschuldigung!',
    pluralWord: '',
    arabic: 'عذرًا!',
    sentences: [
      { german: 'Entschuldigung, wo finde ich das?', arabic: 'عذرًا، أين أجد هذا؟' }
    ]
  },
  {
    id: 49,
    categoryNum: 5,
    categoryTitle: 'المساعدة والعبارات اليومية — Hilfe & Redewendungen',
    german: 'Danke schön.',
    pluralWord: '',
    arabic: 'شكرًا جزيلًا.',
    sentences: [
      { german: 'Danke schön für die Hilfe.', arabic: 'شكرًا جزيلًا على المساعدة.' }
    ]
  },
  {
    id: 50,
    categoryNum: 5,
    categoryTitle: 'المساعدة والعبارات اليومية — Hilfe & Redewendungen',
    german: 'Kein Problem.',
    pluralWord: '',
    arabic: 'لا توجد مشكلة.',
    sentences: [
      { german: 'Kein Problem, ich helfe gern.', arabic: 'لا توجد مشكلة، أساعد بكل سرور.' }
    ]
  },
  {
    id: 51,
    categoryNum: 5,
    categoryTitle: 'المساعدة والعبارات اليومية — Hilfe & Redewendungen',
    german: 'Auf Wiedersehen!',
    pluralWord: '',
    arabic: 'إلى اللقاء!',
    sentences: [
      { german: 'Auf Wiedersehen und einen schönen Tag!', arabic: 'إلى اللقاء ويوم سعيد!' }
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

export default function SupermarktSentencesPage() {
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

  const filteredData = supermarketData.filter(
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

      <h1 className="page-title">السوبرماركت والتسوق (1 - 51)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة أو جملة في السوبرماركت..."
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