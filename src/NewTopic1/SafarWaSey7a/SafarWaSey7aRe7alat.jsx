import React, { useEffect, useRef, useState } from 'react';

// القسم 2: السياحة والرحلات والطبيعة (Tourismus, Ausflüge & Natur) - ترقيم من 1 إلى 50
const tourismSectionData = [
  {
    id: 1,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Sehenswürdigkeit',
    arabic: 'المعلم السياحي',
    sentences: [
      { german: 'Die Stadt hat viele berühmte Sehenswürdigkeiten.', arabic: 'المدينة فيها معالم سياحية مشهورة كثيرة.' },
      { german: 'Welche Sehenswürdigkeit müssen wir unbedingt sehen?', arabic: 'أي معلم سياحي يجب أن نراه بالتأكيد؟' }
    ]
  },
  {
    id: 2,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'das Denkmal',
    arabic: 'النصب التذكاري',
    sentences: [
      { german: 'Das Denkmal steht auf dem Hauptplatz.', arabic: 'النصب التذكاري يقع في الساحة الرئيسية.' },
      { german: 'Wir machen ein Foto vor dem Denkmal.', arabic: 'نلتقط صورة أمام النصب التذكاري.' }
    ]
  },
  {
    id: 3,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Führung',
    arabic: 'الجولة',
    sentences: [
      { german: 'Die Führung beginnt um zehn Uhr.', arabic: 'الجولة تبدأ الساعة العاشرة.' },
      { german: 'Gibt es eine Führung auf Deutsch?', arabic: 'هل توجد جولة باللغة الألمانية؟' }
    ]
  },
  {
    id: 4,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Stadtbesichtigung',
    arabic: 'الجولة السياحية في المدينة',
    sentences: [
      { german: 'Am Nachmittag machen wir eine Stadtbesichtigung.', arabic: 'بعد الظهر نقوم بجولة سياحية في المدينة.' },
      { german: 'Die Stadtbesichtigung hat uns sehr gefallen.', arabic: 'الجولة السياحية في المدينة أعجبتنا جدًا.' }
    ]
  },
  {
    id: 5,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Stadtrundfahrt',
    arabic: 'جولة حول المدينة',
    sentences: [
      { german: 'Die Stadtrundfahrt mit dem Bus dauert zwei Stunden.', arabic: 'الجولة حول المدينة بالباص تستغرق ساعتين.' },
      { german: 'Wir buchen eine Stadtrundfahrt online.', arabic: 'نحجز جولة حول المدينة أونلاين.' }
    ]
  },
  {
    id: 6,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Ausflug',
    arabic: 'الرحلة القصيرة / النزهة',
    sentences: [
      { german: 'Am Wochenende machen wir einen Ausflug ins Grüne.', arabic: 'في نهاية الأسبوع نخرج في نزهة إلى الطبيعة.' },
      { german: 'Der Ausflug war ein voller Erfolg.', arabic: 'النزهة كانت ناجحة جدًا.' }
    ]
  },
  {
    id: 7,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Rundreise',
    arabic: 'الجولة السياحية',
    sentences: [
      { german: 'Wir planen eine Rundreise durch die Schweiz.', arabic: 'نخطط لجولة سياحية عبر سويسرا.' },
      { german: 'Die Rundreise dauert zehn Tage.', arabic: 'الجولة السياحية تستغرق عشرة أيام.' }
    ]
  },
  {
    id: 8,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Kreuzfahrt',
    arabic: 'الرحلة البحرية',
    sentences: [
      { german: 'Eine Kreuzfahrt im Mittelmeer ist traumhaft.', arabic: 'رحلة بحرية في البحر المتوسط رائعة.' },
      { german: 'Sie hat eine Kreuzfahrt gebucht.', arabic: 'هي حجزت رحلة بحرية.' }
    ]
  },
  {
    id: 9,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Reiseführer',
    arabic: 'المرشد السياحي / كتاب الدليل',
    sentences: [
      { german: 'Der Reiseführer erklärt die Geschichte der Kirche.', arabic: 'المرشد السياحي يشرح تاريخ الكنيسة.' },
      { german: 'Ich habe einen guten Reiseführer gekauft.', arabic: 'اشتريت كتاب دليل سياحي جيدًا.' }
    ]
  },
  {
    id: 10,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Reiseleiter',
    arabic: 'قائد الرحلة الجماعية',
    sentences: [
      { german: 'Der Reiseleiter wartet am Eingang.', arabic: 'قائد الرحلة ينتظر عند المدخل.' },
      { german: 'Unser Reiseleiter spricht Arabisch und Deutsch.', arabic: 'قائد رحلتنا يتحدث العربية والألمانية.' }
    ]
  },
  {
    id: 11,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Reiseleiterin',
    arabic: 'مرشدة سياحية',
    sentences: [
      { german: 'Die Reiseleiterin gibt uns Tipps.', arabic: 'المرشدة السياحية تعطينا نصائح.' },
      { german: 'Danke an die Reiseleiterin für die Hilfe.', arabic: 'شكرًا للمرشدة السياحية على المساعدة.' }
    ]
  },
  {
    id: 12,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Tourist',
    arabic: 'السائح',
    sentences: [
      { german: 'Viele Touristen besuchen das Schloss.', arabic: 'كثير من السياح يزورون القصر.' },
      { german: 'Der Tourist fragt nach dem Weg.', arabic: 'السائح يسأل عن الطريق.' }
    ]
  },
  {
    id: 13,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Touristin',
    arabic: 'السائحة',
    sentences: [
      { german: 'Die Touristin fotografiert den Markt.', arabic: 'السائحة تصوّر السوق.' },
      { german: 'Sie ist eine freundliche Touristin.', arabic: 'هي سائحة لطيفة.' }
    ]
  },
  {
    id: 14,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Urlauber',
    arabic: 'المصطاف / السائح في عطلة',
    sentences: [
      { german: 'Im Sommer sind hier viele Urlauber.', arabic: 'في الصيف يوجد هنا كثير من المصطافين.' },
      { german: 'Die Urlauber genießen die Sonne.', arabic: 'المصطافون يستمتعون بالشمس.' }
    ]
  },
  {
    id: 15,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Reiseagentur',
    arabic: 'وكالة السفر',
    sentences: [
      { german: 'Wir haben das Hotel über eine Reiseagentur gebucht.', arabic: 'حجزنا الفندق عن طريق وكالة سفر.' },
      { german: 'Die Reiseagentur berät uns gern.', arabic: 'وكالة السفر تقدم لنا المشورة بكل سرور.' }
    ]
  },
  {
    id: 16,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Stadtplan',
    arabic: 'خريطة المدينة',
    sentences: [
      { german: 'Hast du einen Stadtplan dabei?', arabic: 'هل معك خريطة المدينة؟' },
      { german: 'Auf dem Stadtplan finden wir den Bahnhof.', arabic: 'على خريطة المدينة نجد المحطة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Postkarte',
    arabic: 'البطاقة البريدية',
    sentences: [
      { german: 'Ich schreibe dir eine Postkarte aus Wien.', arabic: 'سأكتب لك بطاقة بريدية من فيينا.' },
      { german: 'Die Postkarte hat ein schönes Motiv.', arabic: 'البطاقة البريدية عليها رسم جميل.' }
    ]
  },
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'das Souvenir',
    arabic: 'الهدية التذكارية / التذكار',
    sentences: [
      { german: 'Ich möchte ein Souvenir für meine Familie kaufen.', arabic: 'أريد شراء هدية تذكارية لعائلتي.' },
      { german: 'Dieses Souvenir erinnert mich an den Urlaub.', arabic: 'هذا التذكار يذكرني بالإجازة.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'das Foto',
    arabic: 'الصورة',
    sentences: [
      { german: 'Kannst du ein Foto von uns machen?', arabic: 'هل يمكنك التقاط صورة لنا؟' },
      { german: 'Das Foto ist super geworden.', arabic: 'الصورة طلعت رائعة.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Kamera',
    arabic: 'الكاميرا',
    sentences: [
      { german: 'Vergiss den Akku für die Kamera nicht.', arabic: 'لا تنسَ بطارية الكاميرا.' },
      { german: 'Die Kamera macht scharfe Bilder.', arabic: 'الكاميرا تلتقط صورًا واضحة.' }
    ]
  },
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'das Abenteuer',
    arabic: 'المغامرة',
    sentences: [
      { german: 'Die Reise war ein echtes Abenteuer.', arabic: 'الرحلة كانت مغامرة حقيقية.' },
      { german: 'Wir suchen ein neues Abenteuer.', arabic: 'نبحث عن مغامرة جديدة.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Strand',
    arabic: 'الشاطئ',
    sentences: [
      { german: 'Der Strand ist sauber und ruhig.', arabic: 'الشاطئ نظيف وهادئ.' },
      { german: 'Morgen gehen wir an den Strand.', arabic: 'غدًا نذهب إلى الشاطئ.' }
    ]
  },
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'das Meer',
    arabic: 'البحر',
    sentences: [
      { german: 'Das Meer ist heute sehr blau.', arabic: 'البحر أزرق جدًا اليوم.' },
      { german: 'Wir schwimmen gern im Meer.', arabic: 'نحب السباحة في البحر.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Berg',
    arabic: 'الجبل',
    sentences: [
      { german: 'Der Berg ist über zweitausend Meter hoch.', arabic: 'ارتفاع الجبل أكثر من ألفي متر.' },
      { german: 'Wir wandern auf den Berg.', arabic: 'نتنزه صعودًا إلى الجبل.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der See',
    arabic: 'البحيرة',
    sentences: [
      { german: 'Am See machen wir ein Picknick.', arabic: 'عند البحيرة نعمل نزهة طعام.' },
      { german: 'Das Wasser im See ist klar.', arabic: 'ماء البحيرة صافٍ.' }
    ]
  },
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Insel',
    arabic: 'الجزيرة',
    sentences: [
      { german: 'Die Insel ist mit der Fähre erreichbar.', arabic: 'يمكن الوصول إلى الجزيرة بالعبارة.' },
      { german: 'Wir bleiben drei Tage auf der Insel.', arabic: 'سنبقى ثلاثة أيام على الجزيرة.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Küste',
    arabic: 'الساحل',
    sentences: [
      { german: 'Entlang der Küste gibt es kleine Dörfer.', arabic: 'على امتداد الساحل توجد قرى صغيرة.' },
      { german: 'Die Küste ist wunderschön.', arabic: 'الساحل جميل للغاية.' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Landschaft',
    arabic: 'المنظر الطبيعي',
    sentences: [
      { german: 'Die Landschaft hier ist beeindruckend.', arabic: 'المنظر الطبيعي هنا مذهل.' },
      { german: 'Aus dem Zug sieht man die Landschaft.', arabic: 'من القطار ترى المنظر الطبيعي.' }
    ]
  },
  {
    id: 29,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'das Tal',
    arabic: 'الوادي',
    sentences: [
      { german: 'Im Tal liegt ein kleines Hotel.', arabic: 'في الوادي يقع فندق صغير.' },
      { german: 'Wir fahren durch das grüne Tal.', arabic: 'نمر عبر الوادي الأخضر.' }
    ]
  },
  {
    id: 30,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Wald',
    arabic: 'الغابة',
    sentences: [
      { german: 'Im Wald ist die Luft frisch.', arabic: 'في الغابة الهواء منعش.' },
      { german: 'Wir spazieren durch den Wald.', arabic: 'نتمشى عبر الغابة.' }
    ]
  },
  {
    id: 31,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Fluss',
    arabic: 'النهر',
    sentences: [
      { german: 'Der Fluss fließt durch die Altstadt.', arabic: 'النهر يجري عبر المدينة القديمة.' },
      { german: 'Wir machen eine Bootsfahrt auf dem Fluss.', arabic: 'نقوم بجولة بالقارب في النهر.' }
    ]
  },
  {
    id: 32,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Wasserfall',
    arabic: 'الشلال',
    sentences: [
      { german: 'Der Wasserfall ist sehr laut.', arabic: 'الشلال صوته عالٍ جدًا.' },
      { german: 'Zum Wasserfall sind es zehn Minuten.', arabic: 'إلى الشلال عشر دقائق.' }
    ]
  },
  {
    id: 33,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Wüste',
    arabic: 'الصحراء',
    sentences: [
      { german: 'In der Wüste ist es tagsüber heiß.', arabic: 'في الصحراء يكون الجو حارًا نهارًا.' },
      { german: 'Der Sternenhimmel über der Wüste ist toll.', arabic: 'سماء النجوم فوق الصحراء رائعة.' }
    ]
  },
  {
    id: 34,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Höhle',
    arabic: 'الكهف',
    sentences: [
      { german: 'In der Höhle ist es kühl.', arabic: 'في الكهف الجو بارد.' },
      { german: 'Wir besichtigen die Höhle mit Helm.', arabic: 'نزور الكهف بخوذة.' }
    ]
  },
  {
    id: 35,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Campingplatz',
    arabic: 'موقع التخييم',
    sentences: [
      { german: 'Der Campingplatz liegt direkt am See.', arabic: 'موقع التخييم يقع مباشرة على البحيرة.' },
      { german: 'Wir haben einen Platz auf dem Campingplatz.', arabic: 'لدينا مكان في موقع التخييم.' }
    ]
  },
  {
    id: 36,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'das Zelt',
    arabic: 'الخيمة',
    sentences: [
      { german: 'Wir bauen das Zelt vor Sonnenuntergang auf.', arabic: 'ننصب الخيمة قبل الغروب.' },
      { german: 'Das Zelt ist groß genug für drei Personen.', arabic: 'الخيمة كبيرة بما يكفي لثلاثة أشخاص.' }
    ]
  },
  {
    id: 37,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Schlafsack',
    arabic: 'كيس النوم',
    sentences: [
      { german: 'Mein Schlafsack hält mich warm.', arabic: 'كيس النوم يبقيني دافئًا.' },
      { german: 'Ich rolle den Schlafsack zusammen.', arabic: 'ألف كيس النوم.' }
    ]
  },
  {
    id: 38,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Wanderweg',
    arabic: 'مسار المشي السياحي',
    sentences: [
      { german: 'Der Wanderweg ist gut markiert.', arabic: 'مسار المشي محدد بعلامات جيدة.' },
      { german: 'Wir folgen dem roten Wanderweg.', arabic: 'نتبع مسار المشي الأحمر.' }
    ]
  },
  {
    id: 39,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Wanderkarte',
    arabic: 'خريطة مسار المشي',
    sentences: [
      { german: 'Auf der Wanderkarte stehen die Zeiten.', arabic: 'على خريطة المشي مكتوبة الأوقات.' },
      { german: 'Ich lade die Wanderkarte offline herunter.', arabic: 'أحمّل خريطة المشي أوفلاين.' }
    ]
  },
  {
    id: 40,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Ausblick',
    arabic: 'الإطلالة البانورامية',
    sentences: [
      { german: 'Von hier oben hat man einen tollen Ausblick.', arabic: 'من هنا في الأعلى توجد إطلالة رائعة.' },
      { german: 'Der Ausblick auf die Alpen ist einmalig.', arabic: 'الإطلالة على جبال الألب فريدة.' }
    ]
  },
  {
    id: 41,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Seilbahn',
    arabic: 'التلفريك / القطار المعلق',
    sentences: [
      { german: 'Wir fahren mit der Seilbahn nach oben.', arabic: 'نصعد بالتلفريك إلى الأعلى.' },
      { german: 'Die Seilbahn fährt alle zehn Minuten.', arabic: 'التلفريك يتحرك كل عشر دقائق.' }
    ]
  },
  {
    id: 42,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Hafen',
    arabic: 'الميناء البحري',
    sentences: [
      { german: 'Im Hafen liegen viele Schiffe.', arabic: 'في الميناء ترسو سفن كثيرة.' },
      { german: 'Wir essen Fisch am Hafen.', arabic: 'نأكل السمك عند الميناء.' }
    ]
  },
  {
    id: 43,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'das Museum',
    arabic: 'المتحف',
    sentences: [
      { german: 'Das Museum ist montags geschlossen.', arabic: 'المتحف مغلق أيام الاثنين.' },
      { german: 'Wir verbringen zwei Stunden im Museum.', arabic: 'نقضي ساعتين في المتحف.' }
    ]
  },
  {
    id: 44,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'das Schloss',
    arabic: 'القصر',
    sentences: [
      { german: 'Das Schloss liegt auf einem Hügel.', arabic: 'القصر يقع على تلة.' },
      { german: 'Der Garten vom Schloss ist riesig.', arabic: 'حديقة القصر ضخمة.' }
    ]
  },
  {
    id: 45,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Altstadt',
    arabic: 'المدينة القديمة',
    sentences: [
      { german: 'In der Altstadt gibt es kleine Cafés.', arabic: 'في المدينة القديمة توجد مقاهٍ صغيرة.' },
      { german: 'Wir bummeln durch die Altstadt.', arabic: 'نتجول في المدينة القديمة.' }
    ]
  },
  {
    id: 46,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Nationalpark',
    arabic: 'المنتزه الوطني',
    sentences: [
      { german: 'Der Nationalpark schützt seltene Tiere.', arabic: 'المنتزه الوطني يحمي الحيوانات النادرة.' },
      { german: 'Im Nationalpark darf man kein Feuer machen.', arabic: 'في المنتزه الوطني لا يُسمح بإشعال النار.' }
    ]
  },
  {
    id: 47,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Gipfel',
    arabic: 'القمة الجبلية',
    sentences: [
      { german: 'Wir haben den Gipfel erreicht!', arabic: 'لقد وصلنا إلى القمة!' },
      { german: 'Auf dem Gipfel ist es windig.', arabic: 'على القمة الجو عاصف.' }
    ]
  },
  {
    id: 48,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Promenade',
    arabic: 'الكورنيش / الممشى',
    sentences: [
      { german: 'Abends gehen wir an der Promenade spazieren.', arabic: 'مساءً نتمشى على الكورنيش.' },
      { german: 'Die Promenade ist gut beleuchtet.', arabic: 'الكورنيش مضاء جيدًا.' }
    ]
  },
  {
    id: 49,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'der Aussichtspunkt',
    arabic: 'نقطة المشاهدة',
    sentences: [
      { german: 'Am Aussichtspunkt gibt es Ferngläser.', arabic: 'في نقطة المشاهدة توجد مناظير.' },
      { german: 'Wir halten kurz am Aussichtspunkt.', arabic: 'نتوقف قليلًا عند نقطة المشاهدة.' }
    ]
  },
  {
    id: 50,
    categoryNum: 2,
    categoryTitle: 'السياحة والرحلات والطبيعة',
    german: 'die Eintrittskarte',
    arabic: 'تذكرة الدخول',
    sentences: [
      { german: 'Die Eintrittskarte kostet zwölf Euro.', arabic: 'تذكرة الدخول تكلف اثني عشر يورو.' },
      { german: 'Ich habe die Eintrittskarte schon gedruckt.', arabic: 'لقد طبعت تذكرة الدخول بالفعل.' }
    ]
  }
];

function TourismSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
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

export default function TourismSectionPage() {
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
      const cleanText = text.split('/')[0].trim();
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

  const filteredData = tourismSectionData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
      `}</style>

      <h1 className="page-title">السياحة والرحلات والطبيعة (1 - 50)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة أو قسم أو جملة..."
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
                  <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                </div>

                {isOpen && sentences.length > 0 && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <TourismSentenceRow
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