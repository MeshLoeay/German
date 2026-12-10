import React, { useState, useRef, useEffect } from 'react';

const akkusativVerbenData = [
  // --- القسم الأول: الصفحات 02/11 إلى 06/11 (الأفعال 1 إلى 25) ---
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'haben',
    arabic: 'يملك / لديه',
    sentences: [
      { german: 'Ich habe einen Bruder.', arabic: 'لدي أخ.' },
      { german: 'Ich habe einen Hund.', arabic: 'لدي كلب.' },
      { german: 'Ich habe den Schlüssel.', arabic: 'معي المفتاح.' },
      { german: 'Ich habe eine Frage.', arabic: 'لدي سؤال.' },
      { german: 'Ich habe ein Problem.', arabic: 'لدي مشكلة.' },
      { german: 'Er hat einen neuen Wagen.', arabic: 'هو يملك سيارة جديدة.' },
      { german: 'Er hat einen Schlüssel.', arabic: 'لديه مفتاح.' },
      { german: 'Sie hat einen Termin.', arabic: 'لديها موعد.' },
      { german: 'Sie hat eine Frage.', arabic: 'لديها سؤال.' },
      { german: 'Wir haben einen Plan.', arabic: 'لدينا خطة.' },
      { german: 'Wir haben ein Problem.', arabic: 'لدينا مشكلة.' },
      { german: 'Hast du einen Stift?', arabic: 'هل لديك قلم؟' },
      { german: 'Du hast einen guten Job.', arabic: 'لديك وظيفة جيدة.' },
      { german: 'Habt ihr einen Tisch?', arabic: 'هل لديكم طاولة؟' },
      { german: 'Ihr habt eine Chance.', arabic: 'لديكم فرصة.' },
      { german: 'Sie haben einen Termin.', arabic: 'لديهم موعد.' },
      { german: 'Sie haben keinen Zweifel.', arabic: 'ليس لديهم شك.' },
      { german: 'Es hat einen Vorteil.', arabic: 'له ميزة.' },
      { german: 'Man hat einen Wunsch.', arabic: 'يكون لدى المرء أمنية.' },
      { german: 'Sie haben einen Plan.', arabic: 'لدى حضرتك خطة.' },
      { german: 'Du hast den Schlüssel.', arabic: 'معك المفتاح.' },
      { german: 'Er hat einen Freund.', arabic: 'لديه صديق.' },
      { german: 'Sie hat eine Idee.', arabic: 'لديها فكرة.' },
      { german: 'Es hat einen Grund.', arabic: 'له سبب.' },
      { german: 'Wir haben den Vertrag.', arabic: 'لدينا العقد.' },
      { german: 'Ihr habt den Plan.', arabic: 'لديكم الخطة.' },
      { german: 'Sie haben eine Aufgabe.', arabic: 'لديهم مهمة.' },
      { german: 'Man hat den Überblick.', arabic: 'يكون لدى المرء نظرة عامة.' },
      { german: 'Sie haben den Ausweis.', arabic: 'مع حضرتك البطاقة.' },
      { german: 'Du hast eine Wahl.', arabic: 'لديك خيار.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'brauchen',
    arabic: 'يحتاج إلى',
    sentences: [
      { german: 'Ich brauche Hilfe.', arabic: 'أحتاج إلى مساعدة.' },
      { german: 'Ich brauche einen Kaffee.', arabic: 'أحتاج إلى قهوة.' },
      { german: 'Ich brauche den Stift.', arabic: 'أحتاج إلى القلم.' },
      { german: 'Ich brauche einen Plan.', arabic: 'أحتاج إلى خطة.' },
      { german: 'Ich brauche ein Ticket.', arabic: 'أحتاج إلى تذكرة.' },
      { german: 'Sie braucht einen Stift.', arabic: 'هي تحتاج إلى قلم.' },
      { german: 'Sie braucht eine Pause.', arabic: 'هي تحتاج إلى استراحة.' },
      { german: 'Er braucht einen Schlüssel.', arabic: 'هو يحتاج إلى مفتاح.' },
      { german: 'Er braucht einen Arzt.', arabic: 'هو يحتاج إلى طبيب.' },
      { german: 'Wir brauchen einen Tisch.', arabic: 'نحن نحتاج إلى طاولة.' },
      { german: 'Wir brauchen den Wagen.', arabic: 'نحن نحتاج السيارة.' },
      { german: 'Brauchst du den Computer?', arabic: 'هل تحتاج الحاسوب؟' },
      { german: 'Du brauchst mehr Zeit.', arabic: 'تحتاج إلى مزيد من الوقت.' },
      { german: 'Braucht ihr ein Ticket?', arabic: 'هل تحتاجون تذكرة؟' },
      { german: 'Ihr braucht einen Platz.', arabic: 'تحتاجون إلى مكان.' },
      { german: 'Sie brauchen den Bericht.', arabic: 'هم يحتاجون التقرير.' },
      { german: 'Sie brauchen einen Rat.', arabic: 'هم يحتاجون نصيحة.' },
      { german: 'Es braucht einen Moment.', arabic: 'يحتاج ذلك إلى لحظة.' },
      { german: 'Man braucht den Ausweis.', arabic: 'يحتاج المرء إلى البطاقة.' },
      { german: 'Sie brauchen einen Termin.', arabic: 'تحتاج حضرتك إلى موعد.' },
      { german: 'Du brauchst den Schlüssel.', arabic: 'تحتاج إلى المفتاح.' },
      { german: 'Er braucht einen Tipp.', arabic: 'هو يحتاج نصيحة.' },
      { german: 'Sie braucht den Wagen.', arabic: 'هي تحتاج السيارة.' },
      { german: 'Es braucht einen Namen.', arabic: 'يحتاج إلى اسم.' },
      { german: 'Wir brauchen den Schlüssel.', arabic: 'نحن نحتاج المفتاح.' },
      { german: 'Ihr braucht den Stift.', arabic: 'أنتم تحتاجون القلم.' },
      { german: 'Sie brauchen eine Lösung.', arabic: 'هم يحتاجون حلًا.' },
      { german: 'Man braucht den Platz.', arabic: 'يحتاج المرء إلى المكان.' },
      { german: 'Sie brauchen den Stift.', arabic: 'يحتاج حضرتك القلم.' },
      { german: 'Du brauchst eine Pause.', arabic: 'تحتاج إلى استراحة.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'kaufen',
    arabic: 'يشتري',
    sentences: [
      { german: 'Ich kaufe ein Ticket.', arabic: 'أشتري تذكرة.' },
      { german: 'Ich kaufe einen Apfel.', arabic: 'أشتري تفاحة.' },
      { german: 'Ich kaufe den Mantel.', arabic: 'أشتري المعطف.' },
      { german: 'Ich kaufe das Buch.', arabic: 'أشتري الكتاب.' },
      { german: 'Ich kaufe einen Kaffee.', arabic: 'أشتري قهوة.' },
      { german: 'Er kauft einen Kaffee.', arabic: 'هو يشتري قهوة.' },
      { german: 'Er kauft das Buch.', arabic: 'هو يشتري الكتاب.' },
      { german: 'Sie kauft einen Mantel.', arabic: 'هي تشتري معطفًا.' },
      { german: 'Sie kauft eine Tasche.', arabic: 'هي تشتري حقيبة.' },
      { german: 'Wir kaufen den Kuchen.', arabic: 'نحن نشتري الكعكة.' },
      { german: 'Wir kaufen den Computer.', arabic: 'نحن نشتري الحاسوب.' },
      { german: 'Kaufst du den Schrank?', arabic: 'هل تشتري الخزانة؟' },
      { german: 'Du kaufst ein Brot.', arabic: 'أنت تشتري خبزًا.' },
      { german: 'Kauft ihr einen Tisch?', arabic: 'هل تشترون طاولة؟' },
      { german: 'Ihr kauft das Geschenk.', arabic: 'أنتم تشترون الهدية.' },
      { german: 'Sie kaufen den Wagen.', arabic: 'هم يشترون السيارة.' },
      { german: 'Sie kaufen die Blumen.', arabic: 'هم يشترون الأزهار.' },
      { german: 'Man kauft den Pass.', arabic: 'يشتري المرء الجواز.' },
      { german: 'Es kauft niemand das Ticket.', arabic: 'لا أحد يشتري التذكرة.' },
      { german: 'Sie kaufen einen Mantel.', arabic: 'تشتري حضرتك معطفًا.' },
      { german: 'Du kaufst den Kuchen.', arabic: 'أنت تشتري الكعكة.' },
      { german: 'Er kauft einen Apfel.', arabic: 'هو يشتري تفاحة.' },
      { german: 'Sie kauft das Brot.', arabic: 'هي تشتري الخبز.' },
      { german: 'Es kauft den Futterbeutel.', arabic: 'يشتري كيس الطعام.' },
      { german: 'Wir kaufen ein Ticket.', arabic: 'نحن نشتري تذكرة.' },
      { german: 'Ihr kauft den Kaffee.', arabic: 'أنتم تشترون القهوة.' },
      { german: 'Sie kaufen das Buch.', arabic: 'هم يشترون الكتاب.' },
      { german: 'Man kauft den Mantel.', arabic: 'يشتري المرء المعطف.' },
      { german: 'Sie kaufen das Ticket.', arabic: 'تشتري حضرتك التذكرة.' },
      { german: 'Du kaufst die Tasche.', arabic: 'أنت تشتري الحقيبة.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'suchen',
    arabic: 'يبحث عن',
    sentences: [
      { german: 'Ich suche eine Wohnung.', arabic: 'أبحث عن شقة.' },
      { german: 'Ich suche meinen Stift.', arabic: 'أبحث عن قلمي.' },
      { german: 'Ich suche den Schlüssel.', arabic: 'أبحث عن المفتاح.' },
      { german: 'Ich suche einen Job.', arabic: 'أبحث عن وظيفة.' },
      { german: 'Ich suche das Handy.', arabic: 'أبحث عن الهاتف.' },
      { german: 'Er sucht seinen Job.', arabic: 'هو يبحث عن وظيفته.' },
      { german: 'Er sucht den Bahnhof.', arabic: 'هو يبحث عن محطة القطار.' },
      { german: 'Sie sucht den Schlüssel.', arabic: 'هي تبحث عن المفتاح.' },
      { german: 'Sie sucht eine Arbeit.', arabic: 'هي تبحث عن عمل.' },
      { german: 'Wir suchen den Weg.', arabic: 'نحن نبحث عن الطريق.' },
      { german: 'Wir suchen den Ausgang.', arabic: 'نحن نبحث عن المخرج.' },
      { german: 'Suchst du einen Platz?', arabic: 'هل تبحث عن مكان؟' },
      { german: 'Suchst du das Handy?', arabic: 'هل تبحث عن الهاتف؟' },
      { german: 'Sucht ihr den Parkplatz?', arabic: 'هل تبحثون عن موقف سيارات؟' },
      { german: 'Ihr sucht die Lösung.', arabic: 'أنتم تبحثون عن الحل.' },
      { german: 'Sie suchen eine Wohnung.', arabic: 'هم يبحثون عن شقة.' },
      { german: 'Sie suchen den Fehler.', arabic: 'هم يبحثون عن الخطأ.' },
      { german: 'Man sucht den Anfang.', arabic: 'يبحث المرء عن البداية.' },
      { german: 'Es sucht den Ausgang.', arabic: 'يبحث عن المخرج.' },
      { german: 'Sie suchen den Weg.', arabic: 'تبحث حضرتك عن الطريق.' },
      { german: 'Du suchst den Weg.', arabic: 'أنت تبحث عن الطريق.' },
      { german: 'Er sucht den Schlüssel.', arabic: 'هو يبحث عن المفتاح.' },
      { german: 'Sie sucht den Platz.', arabic: 'هي تبحث عن المكان.' },
      { german: 'Es sucht den Weg.', arabic: 'يبحث عن الطريق.' },
      { german: 'Wir suchen einen Job.', arabic: 'نحن نبحث عن وظيفة.' },
      { german: 'Ihr sucht das Handy.', arabic: 'أنتم تبحثون عن الهاتف.' },
      { german: 'Sie suchen den Bahnhof.', arabic: 'هم يبحثون عن المحطة.' },
      { german: 'Man sucht den Fehler.', arabic: 'يبحث المرء عن الخطأ.' },
      { german: 'Sie suchen einen Platz.', arabic: 'تبحث حضرتك عن مكان.' },
      { german: 'Du suchst eine Arbeit.', arabic: 'أنت تبحث عن عمل.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'finden',
    arabic: 'يجد',
    sentences: [
      { german: 'Ich finde den Schlüssel.', arabic: 'أجد المفتاح.' },
      { german: 'Ich finde das Buch.', arabic: 'أجد الكتاب.' },
      { german: 'Ich finde den Fehler.', arabic: 'أجد الخطأ.' },
      { german: 'Ich finde den Weg.', arabic: 'أجد الطريق.' },
      { german: 'Ich finde einen Parkplatz.', arabic: 'أجد موقف سيارات.' },
      { german: 'Er findet den Fehler.', arabic: 'هو يجد الخطأ.' },
      { german: 'Er findet einen Job.', arabic: 'هو يجد وظيفة.' },
      { german: 'Sie findet den Weg.', arabic: 'هي تجد الطريق.' },
      { german: 'Sie findet die Tasche.', arabic: 'هي تجد الحقيبة.' },
      { german: 'Wir finden einen Parkplatz.', arabic: 'نحن نجد موقف سيارات.' },
      { german: 'Wir finden den Eingang.', arabic: 'نحن نجد المدخل.' },
      { german: 'Findest du die Lösung?', arabic: 'هل تجد الحل؟' },
      { german: 'Findest du den Stift?', arabic: 'هل تجد القلم؟' },
      { german: 'Findet ihr den Platz?', arabic: 'هل تجدون المكان؟' },
      { german: 'Ihr findet die Antwort.', arabic: 'أنتم تجدون الإجابة.' },
      { german: 'Sie finden den Ausgang.', arabic: 'هم يجدون المخرج.' },
      { german: 'Sie finden das Hotel.', arabic: 'هم يجدون الفندق.' },
      { german: 'Man findet den Schlüssel.', arabic: 'يجد المرء المفتاح.' },
      { german: 'Es findet einen Platz.', arabic: 'يجد مكانًا.' },
      { german: 'Sie finden die Lösung.', arabic: 'تجد حضرتك الحل.' },
      { german: 'Du findest den Weg.', arabic: 'أنت تجد الطريق.' },
      { german: 'Er findet den Schlüssel.', arabic: 'هو يجد المفتاح.' },
      { german: 'Sie findet den Fehler.', arabic: 'هي تجد الخطأ.' },
      { german: 'Es findet den Ausgang.', arabic: 'يجد المخرج.' },
      { german: 'Wir finden die Lösung.', arabic: 'نحن نجد الحل.' },
      { german: 'Ihr findet den Schlüssel.', arabic: 'أنتم تجدون المفتاح.' },
      { german: 'Sie finden den Eingang.', arabic: 'هم يجدون المدخل.' },
      { german: 'Man findet den Weg.', arabic: 'يجد المرء الطريق.' },
      { german: 'Sie finden den Fehler.', arabic: 'تجد حضرتك الخطأ.' },
      { german: 'Du findest das Hotel.', arabic: 'أنت تجد الفندق.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'sehen',
    arabic: 'يرى / يشاهد',
    sentences: [
      { german: 'Ich sehe den Film.', arabic: 'أشاهد الفيلم.' },
      { german: 'Ich sehe dich.', arabic: 'أنا أراك.' },
      { german: 'Ich sehe den Vogel.', arabic: 'أرى الطائر.' },
      { german: 'Ich sehe den Bus.', arabic: 'أرى الحافلة.' },
      { german: 'Ich sehe den Lehrer.', arabic: 'أرى المعلم.' },
      { german: 'Du siehst einen Vogel.', arabic: 'أنت ترى طائرًا.' },
      { german: 'Siehst du den Hund?', arabic: 'هل ترى الكلب؟' },
      { german: 'Er sieht den Bus.', arabic: 'هو يرى الحافلة.' },
      { german: 'Er sieht das Auto.', arabic: 'هو يرى السيارة.' },
      { german: 'Sie sieht den Baum.', arabic: 'هي ترى الشجرة.' },
      { german: 'Sie sieht ihn.', arabic: 'هي تراه.' },
      { german: 'Wir sehen den Lehrer.', arabic: 'نحن نرى المعلم.' },
      { german: 'Wir sehen den Zug.', arabic: 'نحن نرى القطار.' },
      { german: 'Seht ihr den Film?', arabic: 'هل تشاهدون الفيلم؟' },
      { german: 'Ihr seht den Mann.', arabic: 'أنتم ترون الرجل.' },
      { german: 'Sie sehen den Zug.', arabic: 'هم يرون القطار.' },
      { german: 'Sie sehen das Haus.', arabic: 'هم يرون المنزل.' },
      { german: 'Man sieht den Fehler.', arabic: 'يرى المرء الخطأ.' },
      { german: 'Es sieht den Vogel.', arabic: 'يرى الطائر.' },
      { german: 'Sie sehen den Film.', arabic: 'تشاهد حضرتك الفيلم.' },
      { german: 'Du siehst den Zug.', arabic: 'أنت ترى القطار.' },
      { german: 'Er sieht den Hund.', arabic: 'هو يرى الكلب.' },
      { german: 'Sie sieht den Film.', arabic: 'هي تشاهد الفيلم.' },
      { german: 'Es sieht den Mann.', arabic: 'يرى الرجل.' },
      { german: 'Wir sehen das Auto.', arabic: 'نحن نرى السيارة.' },
      { german: 'Ihr seht den Zug.', arabic: 'أنتم ترون القطار.' },
      { german: 'Sie sehen den Lehrer.', arabic: 'هم يرون المعلم.' },
      { german: 'Man sieht den Bus.', arabic: 'يرى المرء الحافلة.' },
      { german: 'Sie sehen den Zug.', arabic: 'يرى حضرتك القطار.' },
      { german: 'Du siehst das Haus.', arabic: 'أنت ترى المنزل.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'hören',
    arabic: 'يسمع / يستمع إلى',
    sentences: [
      { german: 'Ich höre die Musik.', arabic: 'أستمع إلى الموسيقى.' },
      { german: 'Ich höre das Lied.', arabic: 'أستمع إلى الأغنية.' },
      { german: 'Ich höre den Wecker.', arabic: 'أسمع المنبه.' },
      { german: 'Ich höre einen Ton.', arabic: 'أسمع صوتًا.' },
      { german: 'Ich höre den Lehrer.', arabic: 'أسمع المعلم.' },
      { german: 'Er hört den Lehrer.', arabic: 'هو يسمع المعلم.' },
      { german: 'Er hört den Vogel.', arabic: 'هو يسمع الطائر.' },
      { german: 'Sie hört einen Ton.', arabic: 'هي تسمع صوتًا.' },
      { german: 'Sie hört die Nachricht.', arabic: 'هي تسمع الخبر.' },
      { german: 'Wir hören den Wecker.', arabic: 'نحن نسمع المنبه.' },
      { german: 'Wir hören den Arzt.', arabic: 'نحن نسمع الطبيب.' },
      { german: 'Hörst du mich?', arabic: 'هل تسمعني؟' },
      { german: 'Hörst du den Motor?', arabic: 'هل تسمع المحرك؟' },
      { german: 'Hört ihr die Musik?', arabic: 'هل تسمعون الموسيقى؟' },
      { german: 'Ihr hört das Lied.', arabic: 'أنتم تسمعون الأغنية.' },
      { german: 'Sie hören die Musik.', arabic: 'هم يسمعون الموسيقى.' },
      { german: 'Sie hören den Zug.', arabic: 'هم يسمعون القطار.' },
      { german: 'Man hört den Ton.', arabic: 'يسمع المرء الصوت.' },
      { german: 'Es hört den Wecker.', arabic: 'يسمع المنبه.' },
      { german: 'Sie hören die Nachricht.', arabic: 'تسمع حضرتك الخبر.' },
      { german: 'Du hörst das Lied.', arabic: 'أنت تسمع الأغنية.' },
      { german: 'Er hört den Wecker.', arabic: 'هو يسمع المنبه.' },
      { german: 'Sie hört die Musik.', arabic: 'هي تستمع للموسيقى.' },
      { german: 'Es hört den Ton.', arabic: 'يسمع الصوت.' },
      { german: 'Wir hören das Lied.', arabic: 'نحن نسمع الأغنية.' },
      { german: 'Ihr hört den Wecker.', arabic: 'أنتم تسمعون المنبه.' },
      { german: 'Sie hören den Arzt.', arabic: 'هم يسمعون الطبيب.' },
      { german: 'Man hört den Zug.', arabic: 'يسمع المرء القطار.' },
      { german: 'Sie hören die Musik.', arabic: 'تستمع حضرتك للموسيقى.' },
      { german: 'Du hörst den Vogel.', arabic: 'أنت تسمع الطائر.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'lesen',
    arabic: 'يقرأ',
    sentences: [
      { german: 'Ich lese ein Buch.', arabic: 'أقرأ كتابًا.' },
      { german: 'Ich lese den Satz.', arabic: 'أقرأ الجملة.' },
      { german: 'Ich lese den Text.', arabic: 'أقرأ النص.' },
      { german: 'Ich lese den Brief.', arabic: 'أقرأ الرسالة.' },
      { german: 'Ich lese die Zeitung.', arabic: 'أقرأ الجريدة.' },
      { german: 'Sie liest die Zeitung.', arabic: 'هي تقرأ الجريدة.' },
      { german: 'Sie liest die E-Mail.', arabic: 'هي تقرأ البريد الإلكتروني.' },
      { german: 'Er liest den Text.', arabic: 'هو يقرأ النص.' },
      { german: 'Er liest das Magazin.', arabic: 'هو يقرأ المجلة.' },
      { german: 'Wir lesen einen Brief.', arabic: 'نحن نقرأ رسالة.' },
      { german: 'Wir lesen den Artikel.', arabic: 'نحن نقرأ المقال.' },
      { german: 'Liest du den Bericht?', arabic: 'هل تقرأ التقرير؟' },
      { german: 'Liest du den Roman?', arabic: 'هل تقرأ الرواية؟' },
      { german: 'Lest ihr das Buch?', arabic: 'هل تقرؤون الكتاب؟' },
      { german: 'Ihr lest den Text.', arabic: 'أنتم تقرؤون النص.' },
      { german: 'Sie lesen die Zeitung.', arabic: 'هم يقرؤون الجريدة.' },
      { german: 'Sie lesen den Brief.', arabic: 'هم يقرؤون الرسالة.' },
      { german: 'Man liest den Satz.', arabic: 'يقرأ المرء الجملة.' },
      { german: 'Es liest den Namen.', arabic: 'يقرأ الاسم.' },
      { german: 'Sie lesen den Artikel.', arabic: 'تقرأ حضرتك المقال.' },
      { german: 'Du liest den Text.', arabic: 'أنت تقرأ النص.' },
      { german: 'Er liest den Brief.', arabic: 'هو يقرأ الرسالة.' },
      { german: 'Sie liest das Buch.', arabic: 'هي تقرأ الكتاب.' },
      { german: 'Es liest den Text.', arabic: 'يقرأ النص.' },
      { german: 'Wir lesen die Zeitung.', arabic: 'نحن نقرأ الجريدة.' },
      { german: 'Ihr lest den Brief.', arabic: 'أنتم تقرؤون الرسالة.' },
      { german: 'Sie lesen den Text.', arabic: 'هم يقرؤون النص.' },
      { german: 'Man liest den Bericht.', arabic: 'يقرأ المرء التقرير.' },
      { german: 'Sie lesen das Buch.', arabic: 'تقرأ حضرتك الكتاب.' },
      { german: 'Du liest den Satz.', arabic: 'أنت تقرأ الجملة.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'schreiben',
    arabic: 'يكتب',
    sentences: [
      { german: 'Ich schreibe einen Brief.', arabic: 'أكتب رسالة.' },
      { german: 'Ich schreibe den Satz.', arabic: 'أكتب الجملة.' },
      { german: 'Ich schreibe einen Text.', arabic: 'أكتب نصًا.' },
      { german: 'Ich schreibe den Namen.', arabic: 'أكتب الاسم.' },
      { german: 'Ich schreibe eine E-Mail.', arabic: 'أكتب بريدًا إلكترونيًا.' },
      { german: 'Er schreibt eine E-Mail.', arabic: 'هو يكتب بريدًا إلكترونيًا.' },
      { german: 'Er schreibt den Bericht.', arabic: 'هو يكتب التقرير.' },
      { german: 'Sie schreibt den Namen.', arabic: 'هي تكتب الاسم.' },
      { german: 'Sie schreibt die Adresse.', arabic: 'هي تكتب العنوان.' },
      { german: 'Wir schreiben einen Text.', arabic: 'نحن نكتب نصًا.' },
      { german: 'Wir schreiben einen Plan.', arabic: 'نحن نكتب خطة.' },
      { german: 'Schreibst du eine Notiz?', arabic: 'هل تكتب ملاحظة؟' },
      { german: 'Schreibst du den Test?', arabic: 'هل تكتب الاختبار؟' },
      { german: 'Schreibt ihr einen Brief?', arabic: 'هل تكتبون رسالة؟' },
      { german: 'Ihr schreibt den Satz.', arabic: 'أنتم تكتبون الجملة.' },
      { german: 'Sie schreiben den Bericht.', arabic: 'هم يكتبون التقرير.' },
      { german: 'Sie schreiben die Notiz.', arabic: 'هم يكتبون الملاحظة.' },
      { german: 'Man schreibt den Namen.', arabic: 'يكتب المرء الاسم.' },
      { german: 'Es schreibt den Text.', arabic: 'يكتب النص.' },
      { german: 'Sie schreiben den Brief.', arabic: 'تكتب حضرتك الرسالة.' },
      { german: 'Du schreibst den Brief.', arabic: 'أنت تكتب الرسالة.' },
      { german: 'Er schreibt den Satz.', arabic: 'هو يكتب الجملة.' },
      { german: 'Sie schreibt einen Text.', arabic: 'هي تكتب نصًا.' },
      { german: 'Es schreibt den Namen.', arabic: 'يكتب الاسم.' },
      { german: 'Wir schreiben die Notiz.', arabic: 'نحن نكتب الملاحظة.' },
      { german: 'Ihr schreibt den Bericht.', arabic: 'أنتم تكتبون التقرير.' },
      { german: 'Sie schreiben einen Brief.', arabic: 'هم يكتبون رسالة.' },
      { german: 'Man schreibt den Satz.', arabic: 'يكتب المرء الجملة.' },
      { german: 'Sie schreiben den Text.', arabic: 'يكتب حضرتك النص.' },
      { german: 'Du schreibst den Namen.', arabic: 'أنت تكتب الاسم.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'lernen',
    arabic: 'يتعلّم',
    sentences: [
      { german: 'Ich lerne den Text.', arabic: 'أتعلم / أحفظ النص.' },
      { german: 'Ich lerne die Sprache.', arabic: 'أتعلم اللغة.' },
      { german: 'Ich lerne die Wörter.', arabic: 'أتعلم الكلمات.' },
      { german: 'Ich lerne die Grammatik.', arabic: 'أتعلم القواعد.' },
      { german: 'Ich lerne den Satz.', arabic: 'أتعلم الجملة.' },
      { german: 'Du lernst die Wörter.', arabic: 'أنت تتعلم الكلمات.' },
      { german: 'Lernst du das Verb?', arabic: 'هل تتعلم الفعل؟' },
      { german: 'Sie lernt den Beruf.', arabic: 'هي تتعلم المهنة.' },
      { german: 'Sie lernt die Regel.', arabic: 'هي تتعلم القاعدة.' },
      { german: 'Er lernt einen neuen Job.', arabic: 'هو يتعلم وظيفة جديدة.' },
      { german: 'Er lernt den Dialog.', arabic: 'هو يتعلم الحوار.' },
      { german: 'Wir lernen die Grammatik.', arabic: 'نحن نتعلم القواعد.' },
      { german: 'Wir lernen den Satz.', arabic: 'نحن نتعلم الجملة.' },
      { german: 'Lernt ihr die Wörter?', arabic: 'هل تتعلمون الكلمات؟' },
      { german: 'Ihr lernt den Text.', arabic: 'أنتم تتعلمون النص.' },
      { german: 'Sie lernen die Sprache.', arabic: 'هم يتعلمون اللغة.' },
      { german: 'Sie lernen den Beruf.', arabic: 'هم يتعلمون المهنة.' },
      { german: 'Man lernt die Regel.', arabic: 'يتعلم المرء القاعدة.' },
      { german: 'Es lernt den Befehl.', arabic: 'يتعلم الأمر.' },
      { german: 'Sie lernen die Wörter.', arabic: 'تتعلم حضرتك الكلمات.' },
      { german: 'Du lernst den Text.', arabic: 'أنت تتعلم النص.' },
      { german: 'Er lernt die Regel.', arabic: 'هو يتعلم القاعدة.' },
      { german: 'Sie lernt die Sprache.', arabic: 'هي تتعلم اللغة.' },
      { german: 'Es lernt den Namen.', arabic: 'يتعلم الاسم.' },
      { german: 'Wir lernen den Dialog.', arabic: 'نحن نتعلم الحوار.' },
      { german: 'Ihr lernt die Regel.', arabic: 'أنتم تتعلمون القاعدة.' },
      { german: 'Sie lernen den Satz.', arabic: 'هم يتعلمون الجملة.' },
      { german: 'Man lernt die Sprache.', arabic: 'يتعلم المرء اللغة.' },
      { german: 'Sie lernen die Grammatik.', arabic: 'تتعلم حضرتك القواعد.' },
      { german: 'Du lernst den Dialog.', arabic: 'أنت تتعلم الحوار.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'essen',
    arabic: 'يأكل',
    sentences: [
      { german: 'Ich esse einen Apfel.', arabic: 'آكل تفاحة.' },
      { german: 'Ich esse den Käse.', arabic: 'آكل الجبن.' },
      { german: 'Ich esse das Brot.', arabic: 'آكل الخبز.' },
      { german: 'Ich esse einen Kuchen.', arabic: 'آكل كعكة.' },
      { german: 'Ich esse eine Suppe.', arabic: 'آكل حساءً.' },
      { german: 'Er isst das Brot.', arabic: 'هو يأكل الخبز.' },
      { german: 'Er isst einen Salat.', arabic: 'هو يأكل سلطة.' },
      { german: 'Sie isst einen Kuchen.', arabic: 'هي تأكل كعكة.' },
      { german: 'Sie isst eine Banane.', arabic: 'هي تأكل موزة.' },
      { german: 'Wir essen eine Suppe.', arabic: 'نحن نأكل حساءً.' },
      { german: 'Wir essen das Fleisch.', arabic: 'نحن نأكل اللحم.' },
      { german: 'Isst du den Fisch?', arabic: 'هل تأكل السمك؟' },
      { german: 'Isst du den Reis?', arabic: 'هل تأكل الأرز؟' },
      { german: 'Esst ihr den Kuchen?', arabic: 'هل تأكلون الكعكة؟' },
      { german: 'Ihr esst den Apfel.', arabic: 'أنتم تأكلون التفاحة.' },
      { german: 'Sie essen das Brot.', arabic: 'هم يأكلون الخبز.' },
      { german: 'Sie essen den Salat.', arabic: 'هم يأكلون السلطة.' },
      { german: 'Es isst den Fisch.', arabic: 'يأكل السمك.' },
      { german: 'Man isst den Kuchen.', arabic: 'يأكل المرء الكعكة.' },
      { german: 'Sie essen einen Apfel.', arabic: 'تأكل حضرتك تفاحة.' },
      { german: 'Du isst den Apfel.', arabic: 'أنت تأكل التفاحة.' },
      { german: 'Er isst den Käse.', arabic: 'هو يأكل الجبن.' },
      { german: 'Sie isst den Salat.', arabic: 'هي تأكل السلطة.' },
      { german: 'Es isst das Brot.', arabic: 'يأكل الخبز.' },
      { german: 'Wir essen den Kuchen.', arabic: 'نحن نأكل الكعكة.' },
      { german: 'Ihr esst das Brot.', arabic: 'أنتم تأكلون الخبز.' },
      { german: 'Sie essen den Fisch.', arabic: 'هم يأكلون السمك.' },
      { german: 'Man isst das Brot.', arabic: 'يأكل المرء الخبز.' },
      { german: 'Sie essen den Kuchen.', arabic: 'تأكل حضرتك الكعكة.' },
      { german: 'Du isst eine Banane.', arabic: 'أنت تأكل موزة.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'trinken',
    arabic: 'يشرب',
    sentences: [
      { german: 'Ich trinke ein Wasser.', arabic: 'أشرب ماءً.' },
      { german: 'Ich trinke einen Kakao.', arabic: 'أشرب كاكاو.' },
      { german: 'Ich trinke einen Tee.', arabic: 'أشرب شايًا.' },
      { german: 'Ich trinke den Kaffee.', arabic: 'أشرب القهوة.' },
      { german: 'Ich trinke einen Saft.', arabic: 'أشرب عصيرًا.' },
      { german: 'Sie trinkt einen Tee.', arabic: 'هي تشرب شايًا.' },
      { german: 'Sie trinkt eine Cola.', arabic: 'هي تشرب كولا.' },
      { german: 'Er trinkt den Kaffee.', arabic: 'هو يشرب القهوة.' },
      { german: 'Er trinkt das Wasser.', arabic: 'هو يشرب الماء.' },
      { german: 'Wir trinken einen Saft.', arabic: 'نحن نشرب عصيرًا.' },
      { german: 'Wir trinken den Tee.', arabic: 'نحن نشرب الشاي.' },
      { german: 'Trinkst du die Milch?', arabic: 'هل تشرب الحليب؟' },
      { german: 'Trinkst du den Saft?', arabic: 'هل تشرب العصير؟' },
      { german: 'Trinkt ihr den Kaffee?', arabic: 'هل تشربون القهوة؟' },
      { german: 'Ihr trinkt das Wasser.', arabic: 'أنتم تشربون الماء.' },
      { german: 'Sie trinken den Tee.', arabic: 'هم يشربون الشاي.' },
      { german: 'Sie trinken den Saft.', arabic: 'هم يشربون العصير.' },
      { german: 'Es trinkt die Milch.', arabic: 'يشرب الحليب.' },
      { german: 'Man trinkt den Kaffee.', arabic: 'يشرب المرء القهوة.' },
      { german: 'Sie trinken einen Tee.', arabic: 'تشرب حضرتك شايًا.' },
      { german: 'Du trinkst den Kaffee.', arabic: 'أنت تشرب القهوة.' },
      { german: 'Er trinkt einen Saft.', arabic: 'هو يشرب عصيرًا.' },
      { german: 'Sie trinkt das Wasser.', arabic: 'هي تشرب الماء.' },
      { german: 'Es trinkt das Wasser.', arabic: 'يشرب الماء.' },
      { german: 'Wir trinken den Kaffee.', arabic: 'نحن نشرب القهوة.' },
      { german: 'Ihr trinkt den Tee.', arabic: 'أنتم تشربون الشاي.' },
      { german: 'Sie trinken das Wasser.', arabic: 'هم يشربون الماء.' },
      { german: 'Man trinkt das Wasser.', arabic: 'يشرب المرء الماء.' },
      { german: 'Sie trinken den Kaffee.', arabic: 'تشرب حضرتك القهوة.' },
      { german: 'Du trinkst einen Tee.', arabic: 'أنت تشرب شايًا.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'kochen',
    arabic: 'يطبخ',
    sentences: [
      { german: 'Ich koche eine Suppe.', arabic: 'أطبخ حساءً.' },
      { german: 'Ich koche den Kaffee.', arabic: 'أُحضّر القهوة.' },
      { german: 'Ich koche den Reis.', arabic: 'أطبخ الأرز.' },
      { german: 'Ich koche das Essen.', arabic: 'أطبخ الطعام.' },
      { german: 'Ich koche die Nudeln.', arabic: 'أطبخ المعكرونة.' },
      { german: 'Er kocht das Essen.', arabic: 'هو يطبخ الطعام.' },
      { german: 'Er kocht das Gemüse.', arabic: 'هو يطبخ الخضار.' },
      { german: 'Sie kocht den Reis.', arabic: 'هي تطبخ الأرز.' },
      { german: 'Sie kocht einen Tee.', arabic: 'هي تُحضّر شايًا.' },
      { german: 'Wir kochen die Nudeln.', arabic: 'نحن نطبخ المعكرونة.' },
      { german: 'Wir kochen den Fisch.', arabic: 'نحن نطبخ السمك.' },
      { german: 'Kochst du das Fleisch?', arabic: 'هل تطبخ اللحم؟' },
      { german: 'Kochst du die Kartoffeln?', arabic: 'هل تطبخ البطاطس؟' },
      { german: 'Kocht ihr die Suppe?', arabic: 'هل تطبخون الحساء؟' },
      { german: 'Ihr kocht den Reis.', arabic: 'أنتم تطبخون الأرز.' },
      { german: 'Sie kochen das Essen.', arabic: 'هم يطبخون الطعام.' },
      { german: 'Sie kochen das Gemüse.', arabic: 'هم يطبخون الخضار.' },
      { german: 'Man kocht den Reis.', arabic: 'يطبخ المرء الأرز.' },
      { german: 'Es kocht das Wasser.', arabic: 'يغلي الماء.' },
      { german: 'Sie kochen eine Suppe.', arabic: 'تطبخ حضرتك حساءً.' },
      { german: 'Du kochst den Reis.', arabic: 'أنت تطبخ الأرز.' },
      { german: 'Er kocht die Nudeln.', arabic: 'هو يطبخ المعكرونة.' },
      { german: 'Sie kocht die Suppe.', arabic: 'هي تطبخ الحساء.' },
      { german: 'Es kocht den Reis.', arabic: 'يطبخ الأرز.' },
      { german: 'Wir kochen das Essen.', arabic: 'نحن نطبخ الطعام.' },
      { german: 'Ihr kocht das Gemüse.', arabic: 'أنتم تطبخون الخضار.' },
      { german: 'Sie kochen den Reis.', arabic: 'هم يطبخون الأرز.' },
      { german: 'Man kocht die Suppe.', arabic: 'يطبخ المرء الحساء.' },
      { german: 'Sie kochen das Essen.', arabic: 'تطبخ حضرتك الطعام.' },
      { german: 'Du kochst eine Suppe.', arabic: 'أنت تطبخ حساءً.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'bestellen',
    arabic: 'يطلب',
    sentences: [
      { german: 'Ich bestelle eine Pizza.', arabic: 'أطلب بيتزا.' },
      { german: 'Ich bestelle einen Salat.', arabic: 'أطلب سلطة.' },
      { german: 'Ich bestelle einen Kaffee.', arabic: 'أطلب قهوة.' },
      { german: 'Ich bestelle ein Taxi.', arabic: 'أطلب سيارة أجرة.' },
      { german: 'Ich bestelle den Kuchen.', arabic: 'أطلب الكعكة.' },
      { german: 'Sie bestellt einen Kaffee.', arabic: 'هي تطلب قهوة.' },
      { german: 'Sie bestellt einen Tee.', arabic: 'هي تطلب شايًا.' },
      { german: 'Er bestellt das Essen.', arabic: 'هو يطلب الطعام.' },
      { german: 'Er bestellt das Buch.', arabic: 'هو يطلب الكتاب.' },
      { german: 'Wir bestellen ein Taxi.', arabic: 'نحن نطلب سيارة أجرة.' },
      { german: 'Wir bestellen den Tisch.', arabic: 'نحن نحجز الطاولة.' },
      { german: 'Bestellst du den Kuchen?', arabic: 'هل تطلب الكعكة؟' },
      { german: 'Bestellst du den Saft?', arabic: 'هل تطلب العصير؟' },
      { german: 'Bestellt ihr eine Pizza?', arabic: 'هل تطلبون بيتزا؟' },
      { german: 'Ihr bestellt den Kaffee.', arabic: 'أنتم تطلبون القهوة.' },
      { german: 'Sie bestellen das Essen.', arabic: 'هم يطلبون الطعام.' },
      { german: 'Sie bestellen ein Taxi.', arabic: 'هم يطلبون سيارة أجرة.' },
      { german: 'Man bestellt den Tisch.', arabic: 'يحجز المرء الطاولة.' },
      { german: 'Es bestellt den Artikel.', arabic: 'يطلب المنتج.' },
      { german: 'Sie bestellen den Kaffee.', arabic: 'تطلب حضرتك قهوة.' },
      { german: 'Du bestellst eine Pizza.', arabic: 'أنت تطلب بيتزا.' },
      { german: 'Er bestellt einen Kaffee.', arabic: 'هو يطلب قهوة.' },
      { german: 'Sie bestellt das Essen.', arabic: 'هي تطلب الطعام.' },
      { german: 'Es bestellt das Essen.', arabic: 'يطلب الطعام.' },
      { german: 'Wir bestellen den Kuchen.', arabic: 'نحن نطلب الكعكة.' },
      { german: 'Ihr bestellt ein Taxi.', arabic: 'أنتم تطلبون سيارة أجرة.' },
      { german: 'Sie bestellen den Tisch.', arabic: 'هم يحجزون الطاولة.' },
      { german: 'Man bestellt eine Pizza.', arabic: 'يطلب المرء بيتزا.' },
      { german: 'Sie bestellen ein Taxi.', arabic: 'تطلب حضرتك سيارة أجرة.' },
      { german: 'Du bestellst den Tisch.', arabic: 'أنت تحجز الطاولة.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'bezahlen',
    arabic: 'يدفع',
    sentences: [
      { german: 'Ich bezahle die Rechnung.', arabic: 'أدفع الفاتورة.' },
      { german: 'Ich bezahle den Kurs.', arabic: 'أدفع رسوم الدورة.' },
      { german: 'Ich bezahle den Kaffee.', arabic: 'أدفع ثمن القهوة.' },
      { german: 'Ich bezahle das Ticket.', arabic: 'أدفع ثمن التذكرة.' },
      { german: 'Ich bezahle das Taxi.', arabic: 'أدفع ثمن التاكسي.' },
      { german: 'Er bezahlt den Kaffee.', arabic: 'هو يدفع ثمن القهوة.' },
      { german: 'Er bezahlt das Essen.', arabic: 'هو يدفع ثمن الطعام.' },
      { german: 'Sie bezahlt das Ticket.', arabic: 'هي تدفع ثمن التذكرة.' },
      { german: 'Sie bezahlt den Arzt.', arabic: 'هي تدفع للطبيب.' },
      { german: 'Wir bezahlen den Preis.', arabic: 'نحن ندفع السعر.' },
      { german: 'Wir bezahlen das Taxi.', arabic: 'نحن ندفع ثمن التاكسي.' },
      { german: 'Bezahlst du die Miete?', arabic: 'هل تدفع الإيجار؟' },
      { german: 'Bezahlst du den Kuchen?', arabic: 'هل تدفع ثمن الكعكة؟' },
      { german: 'Bezahlt ihr die Rechnung?', arabic: 'هل تدفعون الفاتورة؟' },
      { german: 'Ihr bezahlt den Preis.', arabic: 'أنتم تدفعون السعر.' },
      { german: 'Sie bezahlen die Miete.', arabic: 'هم يدفعون الإيجار.' },
      { german: 'Sie bezahlen das Ticket.', arabic: 'هم يدفعون ثمن التذكرة.' },
      { german: 'Man bezahlt den Preis.', arabic: 'يدفع المرء السعر.' },
      { german: 'Es bezahlt den Schaden.', arabic: 'يدفع الضرر.' },
      { german: 'Sie bezahlen die Rechnung.', arabic: 'تدفع حضرتك الفاتورة.' },
      { german: 'Du bezahlst den Kaffee.', arabic: 'أنت تدفع ثمن القهوة.' },
      { german: 'Er bezahlt das Ticket.', arabic: 'هو يدفع ثمن التذكرة.' },
      { german: 'Sie bezahlt die Rechnung.', arabic: 'هي تدفع الفاتورة.' },
      { german: 'Es bezahlt den Preis.', arabic: 'يدفع السعر.' },
      { german: 'Wir bezahlen das Ticket.', arabic: 'نحن ندفع التذكرة.' },
      { german: 'Ihr bezahlt die Miete.', arabic: 'أنتم تدفعون الإيجار.' },
      { german: 'Sie bezahlen den Preis.', arabic: 'هم يدفعون السعر.' },
      { german: 'Man bezahlt die Rechnung.', arabic: 'يدفع المرء الفاتورة.' },
      { german: 'Sie bezahlen das Ticket.', arabic: 'تدفع حضرتك التذكرة.' },
      { german: 'Du bezahlst den Preis.', arabic: 'أنت تدفع السعر.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'besuchen',
    arabic: 'يزور',
    sentences: [
      { german: 'Ich besuche meine Eltern.', arabic: 'أزور والديّ.' },
      { german: 'Ich besuche den Kurs.', arabic: 'أحضر / أزور الدورة.' },
      { german: 'Ich besuche den Freund.', arabic: 'أزور الصديق.' },
      { german: 'Ich besuche den Arzt.', arabic: 'أزور الطبيب.' },
      { german: 'Ich besuche die Stadt.', arabic: 'أزور المدينة.' },
      { german: 'Er besucht den Freund.', arabic: 'هو يزور الصديق.' },
      { german: 'Er besucht das Museum.', arabic: 'هو يزور المتحف.' },
      { german: 'Sie besucht die Großmutter.', arabic: 'هي تزور الجدة.' },
      { german: 'Sie besucht ihren Onkel.', arabic: 'هي تزور عمها / خالها.' },
      { german: 'Wir besuchen den Arzt.', arabic: 'نحن نزور الطبيب.' },
      { german: 'Wir besuchen die Stadt.', arabic: 'نحن نزور المدينة.' },
      { german: 'Besuchst du deinen Bruder?', arabic: 'هل تزور أخاك؟' },
      { german: 'Besuchst du mich?', arabic: 'هل تزورني؟' },
      { german: 'Besucht ihr die Eltern?', arabic: 'هل تزورون الوالدين؟' },
      { german: 'Ihr besucht das Museum.', arabic: 'أنتم تزورون المتحف.' },
      { german: 'Sie besuchen den Freund.', arabic: 'هم يزورون الصديق.' },
      { german: 'Sie besuchen die Großmutter.', arabic: 'هم يزورون الجدة.' },
      { german: 'Man besucht das Museum.', arabic: 'يزور المرء المتحف.' },
      { german: 'Es besucht den Garten.', arabic: 'يزور الحديقة.' },
      { german: 'Sie besuchen den Kurs.', arabic: 'تحضر حضرتك الدورة.' },
      { german: 'Du besuchst den Freund.', arabic: 'أنت تزور الصديق.' },
      { german: 'Er besucht den Kurs.', arabic: 'هو يحضر الدورة.' },
      { german: 'Sie besucht die Stadt.', arabic: 'هي تزور المدينة.' },
      { german: 'Es besucht den Platz.', arabic: 'يزور المكان.' },
      { german: 'Wir besuchen den Freund.', arabic: 'نحن نزور الصديق.' },
      { german: 'Ihr besucht die Stadt.', arabic: 'أنتم تزورون المدينة.' },
      { german: 'Sie besuchen das Museum.', arabic: 'هم يزورون المتحف.' },
      { german: 'Man besucht den Freund.', arabic: 'يزور المرء الصديق.' },
      { german: 'Sie besuchen das Museum.', arabic: 'تزور حضرتك المتحف.' },
      { german: 'Du besuchst das Museum.', arabic: 'أنت تزور المتحف.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'treffen',
    arabic: 'يلتقي',
    sentences: [
      { german: 'Ich treffe meinen Freund.', arabic: 'ألتقي بصديقي.' },
      { german: 'Ich treffe ihn.', arabic: 'أنا ألتقي به.' },
      { german: 'Ich treffe den Lehrer.', arabic: 'ألتقي بالمعلم.' },
      { german: 'Ich treffe den Chef.', arabic: 'ألتقي بالمدير.' },
      { german: 'Ich treffe den Arzt.', arabic: 'ألتقي بالطبيب.' },
      { german: 'Sie trifft die Kollegin.', arabic: 'هي تلتقي بالزميلة.' },
      { german: 'Sie trifft eine Freundin.', arabic: 'هي تلتقي بصديقة.' },
      { german: 'Er trifft den Chef.', arabic: 'هو يلتقي بالمدير.' },
      { german: 'Er trifft seinen Bruder.', arabic: 'هو يلتقي بأخيه.' },
      { german: 'Wir treffen den Lehrer.', arabic: 'نحن نلتقي بالمعلم.' },
      { german: 'Wir treffen den Kunden.', arabic: 'نحن نلتقي بالزبون.' },
      { german: 'Triffst du deinen Nachbarn?', arabic: 'هل تلتقي بجارك؟' },
      { german: 'Triffst du den Arzt?', arabic: 'هل تقابل الطبيب؟' },
      { german: 'Trefft ihr den Freund?', arabic: 'هل تلتقون بالصديق؟' },
      { german: 'Ihr trefft den Lehrer.', arabic: 'أنتم تلتقون بالمعلم.' },
      { german: 'Sie treffen die Kollegen.', arabic: 'هم يلتقون بالزملاء.' },
      { german: 'Sie treffen den Kunden.', arabic: 'هم يلتقون بالزبون.' },
      { german: 'Man trifft den Freund.', arabic: 'يلتقي المرء بالصديق.' },
      { german: 'Es trifft den Ball.', arabic: 'يصيب الكرة.' },
      { german: 'Sie treffen den Chef.', arabic: 'يلتقي حضرتك بالمدير.' },
      { german: 'Du triffst den Freund.', arabic: 'أنت تلتقي بالصديق.' },
      { german: 'Er trifft den Lehrer.', arabic: 'هو يلتقي بالمعلم.' },
      { german: 'Sie trifft den Arzt.', arabic: 'هي تقابل الطبيب.' },
      { german: 'Es trifft den Punkt.', arabic: 'يصيب النقطة.' },
      { german: 'Wir treffen den Freund.', arabic: 'نحن نلتقي بالصديق.' },
      { german: 'Ihr trefft den Chef.', arabic: 'أنتم تلتقون بالمدير.' },
      { german: 'Sie treffen den Lehrer.', arabic: 'هم يلتقون بالمعلم.' },
      { german: 'Man trifft den Chef.', arabic: 'يلتقي المرء بالمدير.' },
      { german: 'Sie treffen den Lehrer.', arabic: 'يلتقي حضرتك بالمعلم.' },
      { german: 'Du triffst den Chef.', arabic: 'أنت تلتقي بالمدير.' }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'kennen',
    arabic: 'يعرف',
    sentences: [
      { german: 'Ich kenne ihn.', arabic: 'أعرفه.' },
      { german: 'Ich kenne den Lehrer.', arabic: 'أنا أعرف المعلم.' },
      { german: 'Ich kenne den Weg.', arabic: 'أعرف الطريق.' },
      { german: 'Ich kenne die Antwort.', arabic: 'أعرف الإجابة.' },
      { german: 'Ich kenne die Stadt.', arabic: 'أعرف المدينة.' },
      { german: 'Kennst du diesen Mann?', arabic: 'هل تعرف هذا الرجل؟' },
      { german: 'Kennst du den Film?', arabic: 'هل تعرف الفيلم؟' },
      { german: 'Er kennt den Weg.', arabic: 'هو يعرف الطريق.' },
      { german: 'Er kennt das Buch.', arabic: 'هو يعرف الكتاب.' },
      { german: 'Sie kennt die Antwort.', arabic: 'هي تعرف الإجابة.' },
      { german: 'Sie kennt meinen Bruder.', arabic: 'هي تعرف أخي.' },
      { german: 'Wir kennen den Chef.', arabic: 'نحن نعرف المدير.' },
      { german: 'Wir kennen die Stadt.', arabic: 'نحن نعرف المدينة.' },
      { german: 'Kennt ihr den Weg?', arabic: 'هل تعرفون الطريق؟' },
      { german: 'Ihr kennt die Regel.', arabic: 'أنتم تعرفون القاعدة.' },
      { german: 'Sie kennen den Lehrer.', arabic: 'هم يعرفون المعلم.' },
      { german: 'Sie kennen das Problem.', arabic: 'هم يعرفون المشكلة.' },
      { german: 'Man kennt den Weg.', arabic: 'يعرف المرء الطريق.' },
      { german: 'Es kennt den Namen.', arabic: 'يعرف الاسم.' },
      { german: 'Sie kennen die Antwort.', arabic: 'تعرف حضرتك الإجابة.' },
      { german: 'Du kennst den Weg.', arabic: 'أنت تعرف الطريق.' },
      { german: 'Er kennt den Lehrer.', arabic: 'هو يعرف المعلم.' },
      { german: 'Sie kennt den Weg.', arabic: 'هي تعرف الطريق.' },
      { german: 'Es kennt den Ort.', arabic: 'يعرف المكان.' },
      { german: 'Wir kennen den Weg.', arabic: 'نحن نعرف الطريق.' },
      { german: 'Ihr kennt die Stadt.', arabic: 'أنتم تعرفون المدينة.' },
      { german: 'Sie kennen den Weg.', arabic: 'هم يعرفون الطريق.' },
      { german: 'Man kennt den Lehrer.', arabic: 'يعرف المرء المعلم.' },
      { german: 'Sie kennen den Weg.', arabic: 'يعرف حضرتك الطريق.' },
      { german: 'Du kennst die Antwort.', arabic: 'أنت تعرف الإجابة.' }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'lieben',
    arabic: 'يحب',
    sentences: [
      { german: 'Ich liebe meine Familie.', arabic: 'أحب عائلتي.' },
      { german: 'Ich liebe dich.', arabic: 'أنا أحبك.' },
      { german: 'Ich liebe meine Arbeit.', arabic: 'أحب عملي.' },
      { german: 'Ich liebe den Sommer.', arabic: 'أحب الصيف.' },
      { german: 'Ich liebe das Leben.', arabic: 'أحب الحياة.' },
      { german: 'Er liebt seine Arbeit.', arabic: 'هو يحب عمله.' },
      { german: 'Er liebt seinen Hund.', arabic: 'هو يحب كلبه.' },
      { german: 'Sie liebt ihren Beruf.', arabic: 'هي تحب مهنتها.' },
      { german: 'Sie liebt das Leben.', arabic: 'هي تحب الحياة.' },
      { german: 'Wir lieben den Sommer.', arabic: 'نحن نحب الصيف.' },
      { german: 'Wir lieben den Sport.', arabic: 'نحن نحب الرياضة.' },
      { german: 'Liebst du deinen Job?', arabic: 'هل تحب وظيفتك؟' },
      { german: 'Liebst du diesen Ort?', arabic: 'هل تحب هذا المكان؟' },
      { german: 'Liebt ihr die Musik?', arabic: 'هل تحبون الموسيقى؟' },
      { german: 'Ihr liebt den Sommer.', arabic: 'أنتم تحبون الصيف.' },
      { german: 'Sie lieben ihre Familie.', arabic: 'هم يحبون عائلتهم.' },
      { german: 'Sie lieben den Sport.', arabic: 'هم يحبون الرياضة.' },
      { german: 'Man liebt die Freiheit.', arabic: 'يحب المرء الحرية.' },
      { german: 'Es liebt den Garten.', arabic: 'يحب الحديقة.' },
      { german: 'Sie lieben diesen Ort.', arabic: 'يحب حضرتك هذا المكان.' },
      { german: 'Du liebst den Sommer.', arabic: 'أنت تحب الصيف.' },
      { german: 'Er liebt den Sport.', arabic: 'هو يحب الرياضة.' },
      { german: 'Sie liebt den Sommer.', arabic: 'هي تحب الصيف.' },
      { german: 'Es liebt den Platz.', arabic: 'يحب المكان.' },
      { german: 'Wir lieben die Musik.', arabic: 'نحن نحب الموسيقى.' },
      { german: 'Ihr liebt den Sport.', arabic: 'أنتم تحبون الرياضة.' },
      { german: 'Sie lieben den Sommer.', arabic: 'هم يحبون الصيف.' },
      { german: 'Man liebt den Sommer.', arabic: 'يحب المرء الصيف.' },
      { german: 'Sie lieben den Sport.', arabic: 'يحب حضرتك الرياضة.' },
      { german: 'Du liebst die Musik.', arabic: 'أنت تحب الموسيقى.' }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'mögen',
    arabic: 'يُعجب بـ / يحب',
    sentences: [
      { german: 'Ich mag dieses Buch.', arabic: 'أُعجب بهذا الكتاب.' },
      { german: 'Ich mag dich.', arabic: 'أنا معجب بك / أحبك.' },
      { german: 'Ich mag den Kaffee.', arabic: 'أحب القهوة.' },
      { german: 'Ich mag den Film.', arabic: 'أحب الفيلم.' },
      { german: 'Ich mag das Wetter.', arabic: 'أحب الطقس.' },
      { german: 'Er mag den Kaffee.', arabic: 'هو يحب القهوة.' },
      { german: 'Er mag den Hund.', arabic: 'هو يحب الكلب.' },
      { german: 'Sie mag den Film.', arabic: 'هي تحب الفيلم.' },
      { german: 'Sie mag die Musik.', arabic: 'هي تحب الموسيقى.' },
      { german: 'Wir mögen den Lehrer.', arabic: 'نحن نحب المعلم.' },
      { german: 'Wir mögen das Wetter.', arabic: 'نحن نحب الطقس.' },
      { german: 'Magst du diesen Kuchen?', arabic: 'هل تحب هذه الكعكة؟' },
      { german: 'Magst du den Tee?', arabic: 'هل تحب الشاي؟' },
      { german: 'Mögt ihr den Film?', arabic: 'هل تحبون الفيلم؟' },
      { german: 'Ihr mögt den Kaffee.', arabic: 'أنتم تحبون القهوة.' },
      { german: 'Sie mögen die Musik.', arabic: 'هم يحبون الموسيقى.' },
      { german: 'Sie mögen das Wetter.', arabic: 'هم يحبون الطقس.' },
      { german: 'Man mag den Kuchen.', arabic: 'يحب المرء الكعكة.' },
      { german: 'Es mag den Ball.', arabic: 'يحب الكرة.' },
      { german: 'Sie mögen diesen Film.', arabic: 'يحب حضرتك هذا الفيلم.' },
      { german: 'Du magst den Kaffee.', arabic: 'أنت تحب القهوة.' },
      { german: 'Er mag den Film.', arabic: 'هو يحب الفيلم.' },
      { german: 'Sie mag den Kaffee.', arabic: 'هي تحب القهوة.' },
      { german: 'Es mag den Ton.', arabic: 'يحب الصوت.' },
      { german: 'Wir mögen den Film.', arabic: 'نحن نحب الفيلم.' },
      { german: 'Ihr mögt die Musik.', arabic: 'أنتم تحبون الموسيقى.' },
      { german: 'Sie mögen den Kaffee.', arabic: 'هم يحبون القهوة.' },
      { german: 'Man mag den Film.', arabic: 'يحب المرء الفيلم.' },
      { german: 'Sie mögen den Kaffee.', arabic: 'يحب حضرتك القهوة.' },
      { german: 'Du magst den Film.', arabic: 'أنت تحب الفيلم.' }
    ]
  },
  {
    id: 21,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'fragen',
    arabic: 'يسأل',
    sentences: [
      { german: 'Ich frage den Lehrer.', arabic: 'أسأل المعلم.' },
      { german: 'Ich frage meinen Freund.', arabic: 'أسأل صديقي.' },
      { german: 'Ich frage den Chef.', arabic: 'أسأل المدير.' },
      { german: 'Ich frage den Arzt.', arabic: 'أسأل الطبيب.' },
      { german: 'Ich frage eine Frage.', arabic: 'أطرح سؤالًا.' },
      { german: 'Sie fragt eine Frage.', arabic: 'هي تسأل سؤالًا.' },
      { german: 'Sie fragt die Kollegin.', arabic: 'هي تسأل الزميلة.' },
      { german: 'Er fragt den Chef.', arabic: 'هو يسأل المدير.' },
      { german: 'Er fragt den Nachbarn.', arabic: 'هو يسأل الجار.' },
      { german: 'Wir fragen den Mitarbeiter.', arabic: 'نحن نسأل الموظف.' },
      { german: 'Wir fragen den Polizisten.', arabic: 'نحن نسأل الشرطي.' },
      { german: 'Fragst du den Arzt?', arabic: 'هل تسأل الطبيب؟' },
      { german: 'Fragst du mich?', arabic: 'هل تسألني؟' },
      { german: 'Fragt ihr den Lehrer?', arabic: 'هل تسألون المعلم؟' },
      { german: 'Ihr fragt den Chef.', arabic: 'أنتم تسألون المدير.' },
      { german: 'Sie fragen den Mitarbeiter.', arabic: 'هم يسألون الموظف.' },
      { german: 'Sie fragen den Nachbarn.', arabic: 'هم يسألون الجار.' },
      { german: 'Man fragt den Lehrer.', arabic: 'يسأل المرء المعلم.' },
      { german: 'Es fragt den Besitzer.', arabic: 'يسأل المالك.' },
      { german: 'Sie fragen den Arzt.', arabic: 'يسأل حضرتك الطبيب.' },
      { german: 'Du fragst den Lehrer.', arabic: 'أنت تسأل المعلم.' },
      { german: 'Er fragt den Arzt.', arabic: 'هو يسأل الطبيب.' },
      { german: 'Sie fragt den Lehrer.', arabic: 'هي تسأل المعلم.' },
      { german: 'Es fragt den Weg.', arabic: 'يسأل عن الطريق.' },
      { german: 'Wir fragen den Chef.', arabic: 'نحن نسأل المدير.' },
      { german: 'Ihr fragt den Arzt.', arabic: 'أنتم تسألون الطبيب.' },
      { german: 'Sie fragen den Lehrer.', arabic: 'هم يسألون المعلم.' },
      { german: 'Man fragt den Arzt.', arabic: 'يسأل المرء الطبيب.' },
      { german: 'Sie fragen den Lehrer.', arabic: 'يسأل حضرتك المعلم.' },
      { german: 'Du fragst den Chef.', arabic: 'أنت تسأل المدير.' }
    ]
  },
  {
    id: 22,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'anrufen',
    arabic: 'يتصل بـ',
    sentences: [
      { german: 'Ich rufe meinen Chef an.', arabic: 'أتصل بمديري.' },
      { german: 'Ich rufe dich an.', arabic: 'أتصل بك.' },
      { german: 'Ich rufe meinen Bruder an.', arabic: 'أتصل بأخي.' },
      { german: 'Ich rufe den Arzt an.', arabic: 'أتصل بالطبيب.' },
      { german: 'Ich rufe ihn an.', arabic: 'أتصل به.' },
      { german: 'Er ruft die Mutter an.', arabic: 'هو يتصل بالأم.' },
      { german: 'Er ruft seinen Freund an.', arabic: 'هو يتصل بصديقه.' },
      { german: 'Sie ruft den Arzt an.', arabic: 'هي تتصل بالطبيب.' },
      { german: 'Sie ruft den Lehrer an.', arabic: 'هي تتصل بالمعلم.' },
      { german: 'Wir rufen den Techniker an.', arabic: 'نحن نتصل بالفني.' },
      { german: 'Wir rufen den Chef an.', arabic: 'نحن نتصل بالمدير.' },
      { german: 'Rufst du den Kunden an?', arabic: 'هل تتصل بالزبون؟' },
      { german: 'Rufst du ihn an?', arabic: 'هل تتصل به؟' },
      { german: 'Ruft ihr den Arzt an?', arabic: 'هل تتصلون بالطبيب؟' },
      { german: 'Ihr ruft den Freund an.', arabic: 'أنتم تتصلون بالصديق.' },
      { german: 'Sie rufen den Kunden an.', arabic: 'هم يتصلون بالزبون.' },
      { german: 'Sie rufen den Techniker an.', arabic: 'هم يتصلون بالفني.' },
      { german: 'Man ruft den Arzt an.', arabic: 'يتصل المرء بالطبيب.' },
      { german: 'Es ruft den Besitzer an.', arabic: 'يتصل بالمالك.' },
      { german: 'Sie rufen den Kunden an.', arabic: 'يتصل حضرتك بالزبون.' },
      { german: 'Du rufst den Arzt an.', arabic: 'أنت تتصل بالطبيب.' },
      { german: 'Er ruft den Kunden an.', arabic: 'هو يتصل بالزبون.' },
      { german: 'Sie ruft den Chef an.', arabic: 'هي تتصل بالمدير.' },
      { german: 'Es ruft den Dienst an.', arabic: 'يتصل بالخدمة.' },
      { german: 'Wir rufen den Arzt an.', arabic: 'نحن نتصل بالطبيب.' },
      { german: 'Ihr ruft den Chef an.', arabic: 'أنتم تتصلون بالمدير.' },
      { german: 'Sie rufen den Arzt an.', arabic: 'هم يتصلون بالطبيب.' },
      { german: 'Man ruft den Chef an.', arabic: 'يتصل المرء بالمدير.' },
      { german: 'Sie rufen den Arzt an.', arabic: 'يتصل حضرتك بالطبيب.' },
      { german: 'Du rufst den Chef an.', arabic: 'أنت تتصل بالمدير.' }
    ]
  },
  {
    id: 23,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'informieren',
    arabic: 'يُخبر / يُعلم',
    sentences: [
      { german: 'Ich informiere die Kollegen.', arabic: 'أُخبر الزملاء.' },
      { german: 'Ich informiere den Arzt.', arabic: 'أُخبر الطبيب.' },
      { german: 'Ich informiere den Kunden.', arabic: 'أُخبر العميل.' },
      { german: 'Ich informiere den Leiter.', arabic: 'أُخبر المسؤول.' },
      { german: 'Ich informiere das Team.', arabic: 'أُخبر الفريق.' },
      { german: 'Der Chef informiert das Team.', arabic: 'المدير يُعلم الفريق.' },
      { german: 'Er informiert seinen Chef.', arabic: 'هو يُخبر مديره.' },
      { german: 'Sie informiert den Kunden.', arabic: 'هي تُخبر العميل.' },
      { german: 'Sie informiert die Eltern.', arabic: 'هي تُخبر الوالدين.' },
      { german: 'Wir informieren den Leiter.', arabic: 'نحن نُخبر المسؤول.' },
      { german: 'Wir informieren den Gast.', arabic: 'نحن نُخبر الضيف.' },
      { german: 'Informierst du mich?', arabic: 'هل تُخبرني؟' },
      { german: 'Informierst du ihn?', arabic: 'هل تُخبره؟' },
      { german: 'Informiert ihr die Kollegen?', arabic: 'هل تُخبرون الزملاء؟' },
      { german: 'Ihr informiert das Team.', arabic: 'أنتم تُخبرون الفريق.' },
      { german: 'Sie informieren den Kunden.', arabic: 'هم يُخبرون العميل.' },
      { german: 'Sie informieren die Eltern.', arabic: 'هم يُخبرون الوالدين.' },
      { german: 'Man informiert den Leiter.', arabic: 'يُخبر المرء المسؤول.' },
      { german: 'Es informiert den Nutzer.', arabic: 'يُخبر المستخدم.' },
      { german: 'Sie informieren das Team.', arabic: 'يُخبر حضرتك الفريق.' },
      { german: 'Du informierst den Kunden.', arabic: 'أنت تُخبر العميل.' },
      { german: 'Er informiert den Gast.', arabic: 'هو يُخبر الضيف.' },
      { german: 'Sie informiert das Team.', arabic: 'هي تُخبر الفريق.' },
      { german: 'Es informiert den Leiter.', arabic: 'يُخبر المسؤول.' },
      { german: 'Wir informieren den Kunden.', arabic: 'نحن نُخبر العميل.' },
      { german: 'Ihr informiert den Leiter.', arabic: 'أنتم تُخبرون المسؤول.' },
      { german: 'Sie informieren das Team.', arabic: 'هم يُخبرون الفريق.' },
      { german: 'Man informiert den Kunden.', arabic: 'يُخبر المرء العميل.' },
      { german: 'Sie informieren den Kunden.', arabic: 'يُخبر حضرتك العميل.' },
      { german: 'Du informierst das Team.', arabic: 'أنت تُخبر الفريق.' }
    ]
  },
  {
    id: 24,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'einladen',
    arabic: 'يدعو',
    sentences: [
      { german: 'Ich lade meine Freunde ein.', arabic: 'أدعو أصدقائي.' },
      { german: 'Ich lade meinen Bruder ein.', arabic: 'أدعو أخي.' },
      { german: 'Ich lade den Gast ein.', arabic: 'أدعو الضيف.' },
      { german: 'Ich lade den Kollegen ein.', arabic: 'أدعو الزميل.' },
      { german: 'Ich lade ihn ein.', arabic: 'أدعوه.' },
      { german: 'Sie lädt den Gast ein.', arabic: 'هي تدعو الضيف.' },
      { german: 'Sie lädt den Chef ein.', arabic: 'هي تدعو المدير.' },
      { german: 'Er lädt den Kollegen ein.', arabic: 'هو يدعو الزميل.' },
      { german: 'Er lädt die Familie ein.', arabic: 'هو يدعو العائلة.' },
      { german: 'Wir laden den Nachbarn ein.', arabic: 'نحن ندعو الجار.' },
      { german: 'Wir laden dich ein.', arabic: 'نحن ندعوك.' },
      { german: 'Lädst du ihn ein?', arabic: 'هل تدعوه؟' },
      { german: 'Lädst du deinen Freund ein?', arabic: 'هل تدعو صديقك؟' },
      { german: 'Ladet ihr die Freunde ein?', arabic: 'هل تدعون الأصدقاء؟' },
      { german: 'Ihr ladet den Gast ein.', arabic: 'أنتم تدعون الضيف.' },
      { german: 'Sie laden die Familie ein.', arabic: 'هم يدعون العائلة.' },
      { german: 'Sie laden den Nachbarn ein.', arabic: 'هم يدعون الجار.' },
      { german: 'Man lädt den Freund ein.', arabic: 'يدعو المرء الصديق.' },
      { german: 'Es lädt den Gast ein.', arabic: 'يدعو الضيف.' },
      { german: 'Sie laden die Kollegen ein.', arabic: 'يدعو حضرتك الزملاء.' },
      { german: 'Du lädst den Gast ein.', arabic: 'أنت تدعو الضيف.' },
      { german: 'Er lädt den Freund ein.', arabic: 'هو يدعو الصديق.' },
      { german: 'Sie lädt die Freunde ein.', arabic: 'هي تدعو الأصدقاء.' },
      { german: 'Es lädt den Freund ein.', arabic: 'يدعو الصديق.' },
      { german: 'Wir laden den Gast ein.', arabic: 'نحن ندعو الضيف.' },
      { german: 'Ihr ladet den Nachbarn ein.', arabic: 'أنتم تدعون الجار.' },
      { german: 'Sie laden den Gast ein.', arabic: 'هم يدعون الضيف.' },
      { german: 'Man lädt den Nachbarn ein.', arabic: 'يدعو المرء الجار.' },
      { german: 'Sie laden den Gast ein.', arabic: 'يدعو حضرتك الضيف.' },
      { german: 'Du lädst den Nachbarn ein.', arabic: 'أنت تدعو الجار.' }
    ]
  },
  {
    id: 25,
    categoryNum: 1,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 1',
    german: 'begrüßen',
    arabic: 'يُحيي / يرحّب بـ',
    sentences: [
      { german: 'Ich begrüße den Gast.', arabic: 'أُرحّب بالضيف.' },
      { german: 'Ich begrüße meinen Freund.', arabic: 'أُحيي صديقي.' },
      { german: 'Ich begrüße den Chef.', arabic: 'أُحيي المدير.' },
      { german: 'Ich begrüße den Besucher.', arabic: 'أُرحّب بالزائر.' },
      { german: 'Ich begrüße dich.', arabic: 'أُرحّب بك.' },
      { german: 'Wir begrüßen die neuen Kollegen.', arabic: 'نرحّب بالزملاء الجدد.' },
      { german: 'Wir begrüßen dich.', arabic: 'نحن نرحّب بك.' },
      { german: 'Er begrüßt den Chef.', arabic: 'هو يحيي المدير.' },
      { german: 'Er begrüßt den Lehrer.', arabic: 'هو يحيي المعلم.' },
      { german: 'Sie begrüßt den Besucher.', arabic: 'هي ترحّب بالزائر.' },
      { german: 'Sie begrüßt die Chefin.', arabic: 'هي ترحّب بالمديرة.' },
      { german: 'Begrüßt du den Kunden?', arabic: 'هل ترحّب بالزبون؟' },
      { german: 'Begrüßt du den Nachbarn?', arabic: 'هل تحيي الجار؟' },
      { german: 'Begrüßt ihr den Gast?', arabic: 'هل ترحّبون بالضيف؟' },
      { german: 'Ihr begrüßt die Kollegen.', arabic: 'أنتم ترحّبون بالزملاء.' },
      { german: 'Sie begrüßen den Besucher.', arabic: 'هم يرحّبون بالزائر.' },
      { german: 'Sie begrüßen den Kunden.', arabic: 'هم يرحّبون بالزبون.' },
      { german: 'Man begrüßt den Gast.', arabic: 'يرحّب المرء بالضيف.' },
      { german: 'Es begrüßt den Besucher.', arabic: 'يرحّب بالزائر.' },
      { german: 'Sie begrüßen den Gast.', arabic: 'يرحّب حضرتك بالضيف.' },
      { german: 'Du begrüßt den Gast.', arabic: 'أنت ترحّب بالضيف.' },
      { german: 'Er begrüßt den Besucher.', arabic: 'هو يرحّب بالزائر.' },
      { german: 'Sie begrüßt den Kunden.', arabic: 'هي ترحّب بالزبون.' },
      { german: 'Es begrüßt den Gast.', arabic: 'يرحّب بالضيف.' },
      { german: 'Wir begrüßen den Besucher.', arabic: 'نحن نرحّب بالزائر.' },
      { german: 'Ihr begrüßt den Kunden.', arabic: 'أنتم ترحّبون بالزبون.' },
      { german: 'Sie begrüßen den Gast.', arabic: 'هم يرحّبون بالضيف.' },
      { german: 'Man begrüßt den Besucher.', arabic: 'يرحّب المرء بالزائر.' },
      { german: 'Sie begrüßen den Besucher.', arabic: 'يرحّب حضرتك بالزائر.' },
      { german: 'Du begrüßt den Besucher.', arabic: 'أنت ترحّب بالزائر.' }
    ]
  },

  // --- القسم الثاني: الصفحات 07/11 إلى 11/11 (الأفعال 26 إلى 50 حسب الترتيب الظاهر) ---
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'öffnen',
    arabic: 'يفتح',
    sentences: [
      { german: 'Ich öffne die Tür.', arabic: 'أفتح الباب.' },
      { german: 'Ich öffne das Buch.', arabic: 'أفتح الكتاب.' },
      { german: 'Ich öffne das Fenster.', arabic: 'أفتح النافذة.' },
      { german: 'Ich öffne den Brief.', arabic: 'أفتح الرسالة.' },
      { german: 'Ich öffne das Paket.', arabic: 'أفتح الطرد.' },
      { german: 'Er öffnet das Fenster.', arabic: 'هو يفتح النافذة.' },
      { german: 'Er öffnet den Schrank.', arabic: 'هو يفتح الخزانة.' },
      { german: 'Sie öffnet den Brief.', arabic: 'هي تفتح الرسالة.' },
      { german: 'Sie öffnet die Tasche.', arabic: 'هي تفتح الحقيبة.' },
      { german: 'Wir öffnen das Paket.', arabic: 'نحن نفتح الطرد.' },
      { german: 'Wir öffnen den Karton.', arabic: 'نحن نفتح الصندوق.' },
      { german: 'Öffnest du die Tür?', arabic: 'هل تفتح الباب؟' },
      { german: 'Öffnest du das Fenster?', arabic: 'هل تفتح النافذة؟' },
      { german: 'Öffnet ihr die Tür?', arabic: 'هل تفتحون الباب؟' },
      { german: 'Ihr öffnet das Fenster.', arabic: 'أنتم تفتحون النافذة.' },
      { german: 'Sie öffnen den Brief.', arabic: 'هم يفتحون الرسالة.' },
      { german: 'Sie öffnen das Paket.', arabic: 'هم يفتحون الطرد.' },
      { german: 'Man öffnet die Tür.', arabic: 'يفتح المرء الباب.' },
      { german: 'Es öffnet das Fenster.', arabic: 'يفتح النافذة.' },
      { german: 'Sie öffnen die Tür.', arabic: 'تفتح حضرتك الباب.' },
      { german: 'Du öffnest das Fenster.', arabic: 'أنت تفتح النافذة.' },
      { german: 'Er öffnet den Brief.', arabic: 'هو يفتح الرسالة.' },
      { german: 'Sie öffnet das Fenster.', arabic: 'هي تفتح النافذة.' },
      { german: 'Es öffnet die Tür.', arabic: 'يفتح الباب.' },
      { german: 'Wir öffnen die Tür.', arabic: 'نحن نفتح الباب.' },
      { german: 'Ihr öffnet den Brief.', arabic: 'أنتم تفتحون الرسالة.' },
      { german: 'Sie öffnen das Fenster.', arabic: 'هم يفتحون النافذة.' },
      { german: 'Man öffnet das Fenster.', arabic: 'يفتح المرء النافذة.' },
      { german: 'Sie öffnen das Fenster.', arabic: 'تفتح حضرتك النافذة.' },
      { german: 'Du öffnest den Brief.', arabic: 'أنت تفتح الرسالة.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'schließen',
    arabic: 'يغلق',
    sentences: [
      { german: 'Ich schließe das Fenster.', arabic: 'أغلق النافذة.' },
      { german: 'Ich schließe den Schrank.', arabic: 'أغلق الخزانة.' },
      { german: 'Ich schließe die Tür.', arabic: 'أغلق الباب.' },
      { german: 'Ich schließe das Buch.', arabic: 'أغلق الكتاب.' },
      { german: 'Ich schließe den Computer.', arabic: 'أغلق الحاسوب.' },
      { german: 'Sie schließt die Tür.', arabic: 'هي تغلق الباب.' },
      { german: 'Sie schließt das Geschäft.', arabic: 'هي تغلق المحل.' },
      { german: 'Er schließt den Computer.', arabic: 'هو يغلق الحاسوب.' },
      { german: 'Er schließt den Koffer.', arabic: 'هو يغلق الحقيبة.' },
      { german: 'Wir schließen das Buch.', arabic: 'نحن نغلق الكتاب.' },
      { german: 'Wir schließen den Vertrag.', arabic: 'نحن نبرم / نغلق العقد.' },
      { german: 'Schließt du das Fenster?', arabic: 'هل تغلق النافذة؟' },
      { german: 'Schließt du die Tür?', arabic: 'هل تغلق الباب؟' },
      { german: 'Schließt ihr das Fenster?', arabic: 'هل تغلقون النافذة؟' },
      { german: 'Ihr schließt die Tür.', arabic: 'أنتم تغلقون الباب.' },
      { german: 'Sie schließen das Geschäft.', arabic: 'هم يغلقون المحل.' },
      { german: 'Sie schließen den Vertrag.', arabic: 'هم يبرمون العقد.' },
      { german: 'Man schließt die Tür.', arabic: 'يغلق المرء الباب.' },
      { german: 'Es schließt das Fenster.', arabic: 'يغلق النافذة.' },
      { german: 'Sie schließen das Fenster.', arabic: 'تغلق حضرتك النافذة.' },
      { german: 'Du schließt die Tür.', arabic: 'أنت تغلق الباب.' },
      { german: 'Er schließt das Fenster.', arabic: 'هو يغلق النافذة.' },
      { german: 'Sie schließt das Fenster.', arabic: 'هي تغلق النافذة.' },
      { german: 'Es schließt die Tür.', arabic: 'يغلق الباب.' },
      { german: 'Wir schließen das Fenster.', arabic: 'نحن نغلق النافذة.' },
      { german: 'Ihr schließt das Geschäft.', arabic: 'أنتم تغلقون المحل.' },
      { german: 'Sie schließen die Tür.', arabic: 'هم يغلقون الباب.' },
      { german: 'Man schließt das Fenster.', arabic: 'يغلق المرء النافذة.' },
      { german: 'Sie schließen die Tür.', arabic: 'تغلق حضرتك الباب.' },
      { german: 'Du schließt den Schrank.', arabic: 'أنت تغلق الخزانة.' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'reparieren',
    arabic: 'يُصلح',
    sentences: [
      { german: 'Ich repariere den Computer.', arabic: 'أُصلح الحاسوب.' },
      { german: 'Ich repariere den Stuhl.', arabic: 'أُصلح الكرسي.' },
      { german: 'Ich repariere das Auto.', arabic: 'أُصلح السيارة.' },
      { german: 'Ich repariere das Handy.', arabic: 'أُصلح الهاتف.' },
      { german: 'Ich repariere den Tisch.', arabic: 'أُصلح الطاولة.' },
      { german: 'Er repariert das Auto.', arabic: 'هو يصلح السيارة.' },
      { german: 'Er repariert das Handy.', arabic: 'هو يصلح الهاتف.' },
      { german: 'Sie repariert die Maschine.', arabic: 'هي تصلح الآلة.' },
      { german: 'Sie repariert die Uhr.', arabic: 'هي تصلح الساعة.' },
      { german: 'Wir reparieren das Gerät.', arabic: 'نحن نصلح الجهاز.' },
      { german: 'Wir reparieren den Tisch.', arabic: 'نحن نصلح الطاولة.' },
      { german: 'Reparierst du den Drucker?', arabic: 'هل تصلح الطابعة؟' },
      { german: 'Reparierst du den Wagen?', arabic: 'هل تصلح العربة؟' },
      { german: 'Repariert ihr das Auto?', arabic: 'هل تصلحون السيارة؟' },
      { german: 'Ihr repariert den Computer.', arabic: 'أنتم تصلحون الحاسوب.' },
      { german: 'Sie reparieren die Maschine.', arabic: 'هم يصلحون الآلة.' },
      { german: 'Sie reparieren das Gerät.', arabic: 'هم يصلحون الجهاز.' },
      { german: 'Man repariert den Fehler.', arabic: 'يصلح المرء الخطأ.' },
      { german: 'Es repariert das System.', arabic: 'يصلح النظام.' },
      { german: 'Sie reparieren den Computer.', arabic: 'يُصلح حضرتك الحاسوب.' },
      { german: 'Du reparierst das Auto.', arabic: 'أنت تصلح السيارة.' },
      { german: 'Er repariert den Drucker.', arabic: 'هو يصلح الطابعة.' },
      { german: 'Sie repariert das Auto.', arabic: 'هي تصلح السيارة.' },
      { german: 'Es repariert den Fehler.', arabic: 'يصلح الخطأ.' },
      { german: 'Wir reparieren das Auto.', arabic: 'نحن نصلح السيارة.' },
      { german: 'Ihr repariert das Handy.', arabic: 'أنتم تصلحون الهاتف.' },
      { german: 'Sie reparieren das Auto.', arabic: 'هم يصلحون السيارة.' },
      { german: 'Man repariert das Gerät.', arabic: 'يصلح المرء الجهاز.' },
      { german: 'Sie reparieren das Auto.', arabic: 'يُصلح حضرتك السيارة.' },
      { german: 'Du reparierst das Handy.', arabic: 'أنت تصلح الهاتف.' }
    ]
  },
  {
    id: 29,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'benutzen',
    arabic: 'يستخدم',
    sentences: [
      { german: 'Ich benutze das Werkzeug.', arabic: 'أستخدم الأداة.' },
      { german: 'Ich benutze den Bus.', arabic: 'أستخدم الحافلة.' },
      { german: 'Ich benutze den Computer.', arabic: 'أستخدم الحاسوب.' },
      { german: 'Ich benutze das Handy.', arabic: 'أستخدم الهاتف.' },
      { german: 'Ich benutze den Schlüssel.', arabic: 'أستخدم المفتاح.' },
      { german: 'Sie benutzt den Drucker.', arabic: 'هي تستخدم الطابعة.' },
      { german: 'Sie benutzt die App.', arabic: 'هي تستخدم التطبيق.' },
      { german: 'Er benutzt den Computer.', arabic: 'هو يستخدم الحاسوب.' },
      { german: 'Er benutzt den Schlüssel.', arabic: 'هو يستخدم المفتاح.' },
      { german: 'Wir benutzen das Handy.', arabic: 'نحن نستخدم الهاتف.' },
      { german: 'Wir benutzen den Raum.', arabic: 'نحن نستخدم الغرفة.' },
      { german: 'Benutzt du den Stift?', arabic: 'هل تستخدم القلم؟' },
      { german: 'Benutzt du das Wörterbuch?', arabic: 'هل تستخدم القاموس؟' },
      { german: 'Benutzt ihr den Computer?', arabic: 'هل تستخدمون الحاسوب؟' },
      { german: 'Ihr benutzt das Werkzeug.', arabic: 'أنتم تستخدمون الأداة.' },
      { german: 'Sie benutzen die App.', arabic: 'هم يستخدمون التطبيق.' },
      { german: 'Sie benutzen den Drucker.', arabic: 'هم يستخدمون الطابعة.' },
      { german: 'Man benutzt den Stift.', arabic: 'يستخدم المرء القلم.' },
      { german: 'Es benutzt den Speicher.', arabic: 'يستخدم الذاكرة.' },
      { german: 'Sie benutzen das Wörterbuch.', arabic: 'يستخدم حضرتك القاموس.' },
      { german: 'Du benutzt den Computer.', arabic: 'أنت تستخدم الحاسوب.' },
      { german: 'Er benutzt den Bus.', arabic: 'هو يستخدم الحافلة.' },
      { german: 'Sie benutzt das Handy.', arabic: 'هي تستخدم الهاتف.' },
      { german: 'Es benutzt den Raum.', arabic: 'يستخدم الغرفة.' },
      { german: 'Wir benutzen den Drucker.', arabic: 'نحن نستخدم الطابعة.' },
      { german: 'Ihr benutzt den Bus.', arabic: 'أنتم تستخدمون الحافلة.' },
      { german: 'Sie benutzen das Handy.', arabic: 'هم يستخدمون الهاتف.' },
      { german: 'Man benutzt den Computer.', arabic: 'يستخدم المرء الحاسوب.' },
      { german: 'Sie benutzen den Computer.', arabic: 'يستخدم حضرتك الحاسوب.' },
      { german: 'Du benutzt den Bus.', arabic: 'أنت تستخدم الحافلة.' }
    ]
  },
  {
    id: 30,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'reinigen',
    arabic: 'ينظف',
    sentences: [
      { german: 'Ich reinige die Maschine.', arabic: 'أُنظف الآلة.' },
      { german: 'Ich reinige den Boden.', arabic: 'أُنظف الأرضية.' },
      { german: 'Ich reinige den Tisch.', arabic: 'أُنظف الطاولة.' },
      { german: 'Ich reinige das Fenster.', arabic: 'أُنظف النافذة.' },
      { german: 'Ich reinige den Schrank.', arabic: 'أُنظف الخزانة.' },
      { german: 'Er reinigt das Gerät.', arabic: 'هو ينظف الجهاز.' },
      { german: 'Er reinigt den Wagen.', arabic: 'هو ينظف السيارة.' },
      { german: 'Sie reinigt den Tisch.', arabic: 'هي تنظف الطاولة.' },
      { german: 'Sie reinigt die Küche.', arabic: 'هي تنظف المطبخ.' },
      { german: 'Wir reinigen das Fenster.', arabic: 'نحن ننظف النافذة.' },
      { german: 'Wir reinigen den Schrank.', arabic: 'نحن ننظف الخزانة.' },
      { german: 'Reinigst du den Raum?', arabic: 'هل تنظف الغرفة؟' },
      { german: 'Reinigst du den Teppich?', arabic: 'هل تنظف السجادة؟' },
      { german: 'Reinigt ihr die Küche?', arabic: 'هل تنظفون المطبخ؟' },
      { german: 'Ihr reinigt den Tisch.', arabic: 'أنتم تنظفون الطاولة.' },
      { german: 'Sie reinigen das Gerät.', arabic: 'هم ينظفون الجهاز.' },
      { german: 'Sie reinigen den Boden.', arabic: 'هم ينظفون الأرضية.' },
      { german: 'Man reinigt das Fenster.', arabic: 'ينظف المرء النافذة.' },
      { german: 'Es reinigt die Luft.', arabic: 'ينظف الهواء.' },
      { german: 'Sie reinigen den Raum.', arabic: 'ينظف حضرتك الغرفة.' },
      { german: 'Du reinigst den Tisch.', arabic: 'أنت تنظف الطاولة.' },
      { german: 'Er reinigt den Boden.', arabic: 'هو ينظف الأرضية.' },
      { german: 'Sie reinigt das Fenster.', arabic: 'هي تنظف النافذة.' },
      { german: 'Es reinigt den Boden.', arabic: 'ينظف الأرضية.' },
      { german: 'Wir reinigen den Tisch.', arabic: 'نحن ننظف الطاولة.' },
      { german: 'Ihr reinigt den Boden.', arabic: 'أنتم تنظفون الأرضية.' },
      { german: 'Sie reinigen das Fenster.', arabic: 'هم ينظفون النافذة.' },
      { german: 'Man reinigt den Boden.', arabic: 'ينظف المرء الأرضية.' },
      { german: 'Sie reinigen den Tisch.', arabic: 'ينظف حضرتك الطاولة.' },
      { german: 'Du reinigst das Fenster.', arabic: 'أنت تنظف النافذة.' }
    ]
  },
  {
    id: 31,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'nehmen',
    arabic: 'يأخذ',
    sentences: [
      { german: 'Ich nehme den Bus.', arabic: 'آخذ الحافلة.' },
      { german: 'Ich nehme den Kuchen.', arabic: 'آخذ الكعكة.' },
      { german: 'Ich nehme den Zug.', arabic: 'آخذ القطار.' },
      { german: 'Ich nehme ein Taxi.', arabic: 'آخذ سيارة أجرة.' },
      { german: 'Ich nehme den Schlüssel.', arabic: 'آخذ المفتاح.' },
      { german: 'Sie nimmt einen Kaffee.', arabic: 'هي تأخذ قهوة.' },
      { german: 'Sie nimmt das Buch.', arabic: 'هي تأخذ الكتاب.' },
      { german: 'Er nimmt den Zug.', arabic: 'هو يأخذ القطار.' },
      { german: 'Er nimmt den Schlüssel.', arabic: 'هو يأخذ المفتاح.' },
      { german: 'Wir nehmen ein Taxi.', arabic: 'نحن نأخذ سيارة أجرة.' },
      { german: 'Wir nehmen den Weg.', arabic: 'نحن نسلك / نأخذ الطريق.' },
      { german: 'Nimmst du den Stift?', arabic: 'هل تأخذ القلم؟' },
      { german: 'Nimmst du den Apfel?', arabic: 'هل تأخذ التفاحة؟' },
      { german: 'Nehmt ihr den Bus?', arabic: 'هل تأخذون الحافلة؟' },
      { german: 'Ihr nehmt den Zug.', arabic: 'أنتم تأخذون القطار.' },
      { german: 'Sie nehmen ein Taxi.', arabic: 'هم يأخذون سيارة أجرة.' },
      { german: 'Sie nehmen den Bus.', arabic: 'هم يأخذون الحافلة.' },
      { german: 'Man nimmt den Bus.', arabic: 'يأخذ المرء الحافلة.' },
      { german: 'Es nimmt den Platz.', arabic: 'يأخذ المكان.' },
      { german: 'Sie nehmen den Zug.', arabic: 'يأخذ حضرتك القطار.' },
      { german: 'Du nimmst den Bus.', arabic: 'أنت تأخذ الحافلة.' },
      { german: 'Er nimmt den Kuchen.', arabic: 'هو يأخذ الكعكة.' },
      { german: 'Sie nimmt den Bus.', arabic: 'هي تأخذ الحافلة.' },
      { german: 'Es nimmt den Weg.', arabic: 'يسلك الطريق.' },
      { german: 'Wir nehmen den Bus.', arabic: 'نحن نأخذ الحافلة.' },
      { german: 'Ihr nehmt den Kuchen.', arabic: 'أنتم تأخذون الكعكة.' },
      { german: 'Sie nehmen den Zug.', arabic: 'هم يأخذون القطار.' },
      { german: 'Man nimmt den Zug.', arabic: 'يأخذ المرء القطار.' },
      { german: 'Sie nehmen den Bus.', arabic: 'يأخذ حضرتك الحافلة.' },
      { german: 'Du nimmst den Zug.', arabic: 'أنت تأخذ القطار.' }
    ]
  },
  {
    id: 32,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'bringen',
    arabic: 'يُحضر / يَجلب',
    sentences: [
      { german: 'Ich bringe die Unterlagen.', arabic: 'أُحضر الوثائق.' },
      { german: 'Ich bringe den Kuchen.', arabic: 'أُحضر الكعكة.' },
      { german: 'Ich bringe den Kaffee.', arabic: 'أُحضر القهوة.' },
      { german: 'Ich bringe ein Geschenk.', arabic: 'أُحضر هدية.' },
      { german: 'Ich bringe das Buch.', arabic: 'أُحضر الكتاب.' },
      { german: 'Er bringt ein Geschenk.', arabic: 'هو يحضر هدية.' },
      { german: 'Er bringt den Brief.', arabic: 'هو يحضر الرسالة.' },
      { german: 'Sie bringt den Kaffee.', arabic: 'هي تحضر القهوة.' },
      { german: 'Sie bringt das Wasser.', arabic: 'هي تحضر الماء.' },
      { german: 'Wir bringen das Buch.', arabic: 'نحن نحضر الكتاب.' },
      { german: 'Wir bringen den Stuhl.', arabic: 'نحن نحضر الكرسي.' },
      { german: 'Bringst du den Kaffee?', arabic: 'هل تحضر القهوة؟' },
      { german: 'Bringst du den Schlüssel?', arabic: 'هل تحضر المفتاح؟' },
      { german: 'Bringt ihr das Geschenk?', arabic: 'هل تحضرون الهدية؟' },
      { german: 'Ihr bringt die Unterlagen.', arabic: 'أنتم تحضرون الوثائق.' },
      { german: 'Sie bringen den Kaffee.', arabic: 'هم يحضرون القهوة.' },
      { german: 'Sie bringen das Buch.', arabic: 'هم يحضرون الكتاب.' },
      { german: 'Man bringt ein Geschenk.', arabic: 'يحضر المرء هدية.' },
      { german: 'Es bringt den Erfolg.', arabic: 'يجلب النجاح.' },
      { german: 'Sie bringen die Unterlagen.', arabic: 'يُحضر حضرتك الوثائق.' },
      { german: 'Du bringst den Kaffee.', arabic: 'أنت تحضر القهوة.' },
      { german: 'Er bringt den Kuchen.', arabic: 'هو يحضر الكعكة.' },
      { german: 'Sie bringt das Buch.', arabic: 'هي تحضر الكتاب.' },
      { german: 'Es bringt den Brief.', arabic: 'يجلب الرسالة.' },
      { german: 'Wir bringen den Kaffee.', arabic: 'نحن نحضر القهوة.' },
      { german: 'Ihr bringt den Kuchen.', arabic: 'أنتم تحضرون الكعكة.' },
      { german: 'Sie bringen ein Geschenk.', arabic: 'هم يحضرون هدية.' },
      { german: 'Man bringt den Kaffee.', arabic: 'يحضر المرء القهوة.' },
      { german: 'Sie bringen den Kaffee.', arabic: 'يُحضر حضرتك القهوة.' },
      { german: 'Du bringst das Buch.', arabic: 'أنت تحضر الكتاب.' }
    ]
  },
  {
    id: 33,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'holen',
    arabic: 'يجلب / يُحضر',
    sentences: [
      { german: 'Ich hole meinen Freund.', arabic: 'أجلب صديقي.' },
      { german: 'Ich hole den Schlüssel.', arabic: 'أجلب المفتاح.' },
      { german: 'Ich hole das Paket.', arabic: 'أُحضر الطرد.' },
      { german: 'Ich hole einen Kaffee.', arabic: 'أُحضر قهوة.' },
      { german: 'Ich hole das Buch.', arabic: 'أُحضر الكتاب.' },
      { german: 'Sie holt das Paket.', arabic: 'هي تحضر الطرد.' },
      { german: 'Sie holt das Buch.', arabic: 'هي تحضر الكتاب.' },
      { german: 'Er holt den Wagen.', arabic: 'هو يحضر العربة.' },
      { german: 'Er holt den Arzt.', arabic: 'هو يحضر الطبيب.' },
      { german: 'Wir holen einen Kaffee.', arabic: 'نحن نحضر قهوة.' },
      { german: 'Wir holen den Gast.', arabic: 'نحن نحضر الضيف.' },
      { german: 'Holst du das Wasser?', arabic: 'هل تحضر الماء؟' },
      { german: 'Holst du den Stuhl?', arabic: 'هل تحضر الكرسي؟' },
      { german: 'Holt ihr das Paket?', arabic: 'هل تحضرون الطرد؟' },
      { german: 'Ihr holt den Schlüssel.', arabic: 'أنتم تحضرون المفتاح.' },
      { german: 'Sie holen den Wagen.', arabic: 'هم يحضرون العربة.' },
      { german: 'Sie holen den Gast.', arabic: 'هم يحضرون الضيف.' },
      { german: 'Man holt den Arzt.', arabic: 'يحضر المرء الطبيب.' },
      { german: 'Es holt den Ball.', arabic: 'يحضر الكرة.' },
      { german: 'Sie holen das Paket.', arabic: 'يُحضر حضرتك الطرد.' },
      { german: 'Du holst den Schlüssel.', arabic: 'أنت تحضر المفتاح.' },
      { german: 'Er holt das Paket.', arabic: 'هو يحضر الطرد.' },
      { german: 'Sie holt den Kaffee.', arabic: 'هي تحضر القهوة.' },
      { german: 'Es holt den Wagen.', arabic: 'يحضر العربة.' },
      { german: 'Wir holen den Schlüssel.', arabic: 'نحن نحضر المفتاح.' },
      { german: 'Ihr holt das Buch.', arabic: 'أنتم تحضرون الكتاب.' },
      { german: 'Sie holen das Paket.', arabic: 'هم يحضرون الطرد.' },
      { german: 'Man holt den Schlüssel.', arabic: 'يحضر المرء المفتاح.' },
      { german: 'Sie holen den Schlüssel.', arabic: 'يُحضر حضرتك المفتاح.' },
      { german: 'Du holst das Paket.', arabic: 'أنت تحضر الطرد.' }
    ]
  },
  {
    id: 34,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'tragen',
    arabic: 'يحمل',
    sentences: [
      { german: 'Ich trage einen Karton.', arabic: 'أحمل صندوقًا.' },
      { german: 'Ich trage einen Mantel.', arabic: 'أرتدي معطفًا.' },
      { german: 'Ich trage die Tasche.', arabic: 'أحمل الحقيبة.' },
      { german: 'Ich trage das Paket.', arabic: 'أحمل الطرد.' },
      { german: 'Ich trage den Koffer.', arabic: 'أحمل الحقيبة.' },
      { german: 'Er trägt die Tasche.', arabic: 'هو يحمل الحقيبة.' },
      { german: 'Er trägt den Stuhl.', arabic: 'هو يحمل الكرسي.' },
      { german: 'Sie trägt das Paket.', arabic: 'هي تحمل الطرد.' },
      { german: 'Sie trägt eine Brille.', arabic: 'هي ترتدي نظارة.' },
      { german: 'Wir tragen den Tisch.', arabic: 'نحن نحمل الطاولة.' },
      { german: 'Wir tragen den Schrank.', arabic: 'نحن نحمل الخزانة.' },
      { german: 'Trägst du den Koffer?', arabic: 'هل تحمل الحقيبة؟' },
      { german: 'Trägst du den Rucksack?', arabic: 'هل تحمل حقيبة الظهر؟' },
      { german: 'Tragt ihr den Karton?', arabic: 'هل تحملون الصندوق؟' },
      { german: 'Ihr tragt die Tasche.', arabic: 'أنتم تحملون الحقيبة.' },
      { german: 'Sie tragen den Tisch.', arabic: 'هم يحملون الطاولة.' },
      { german: 'Sie tragen den Koffer.', arabic: 'هم يحملون الحقيبة.' },
      { german: 'Man trägt den Rucksack.', arabic: 'يحمل المرء حقيبة الظهر.' },
      { german: 'Es trägt den Namen.', arabic: 'يحمل الاسم.' },
      { german: 'Sie tragen den Koffer.', arabic: 'يحمل حضرتك الحقيبة.' },
      { german: 'Du trägst die Tasche.', arabic: 'أنت تحمل الحقيبة.' },
      { german: 'Er trägt den Koffer.', arabic: 'هو يحمل الحقيبة.' },
      { german: 'Sie trägt den Mantel.', arabic: 'هي ترتدي المعطف.' },
      { german: 'Es trägt das Paket.', arabic: 'يحمل الطرد.' },
      { german: 'Wir tragen die Tasche.', arabic: 'نحن نحمل الحقيبة.' },
      { german: 'Ihr tragt den Koffer.', arabic: 'أنتم تحملون الحقيبة.' },
      { german: 'Sie tragen den Karton.', arabic: 'هم يحملون الصندوق.' },
      { german: 'Man trägt die Tasche.', arabic: 'يحمل المرء الحقيبة.' },
      { german: 'Sie tragen die Tasche.', arabic: 'يحمل حضرتك الحقيبة.' },
      { german: 'Du trägst den Karton.', arabic: 'أنت تحمل الصندوق.' }
    ]
  },
  {
    id: 35,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'verlieren',
    arabic: 'يفقد',
    sentences: [
      { german: 'Ich verliere mein Handy.', arabic: 'أفقد هاتفي.' },
      { german: 'Ich verliere den Weg.', arabic: 'أفقد الطريق.' },
      { german: 'Ich verliere den Schlüssel.', arabic: 'أفقد المفتاح.' },
      { german: 'Ich verliere das Geld.', arabic: 'أفقد النقود.' },
      { german: 'Ich verliere den Stift.', arabic: 'أفقد القلم.' },
      { german: 'Sie verliert den Schlüssel.', arabic: 'هي تفقد المفتاح.' },
      { german: 'Sie verliert die Tasche.', arabic: 'هي تفقد الحقيبة.' },
      { german: 'Er verliert seinen Ausweis.', arabic: 'هو يفقد بطاقته.' },
      { german: 'Er verliert das Geld.', arabic: 'هو يفقد النقود.' },
      { german: 'Wir verlieren den Ball.', arabic: 'نحن نفقد الكرة.' },
      { german: 'Wir verlieren das Spiel.', arabic: 'نحن نخسر المباراة.' },
      { german: 'Verlierst du den Stift?', arabic: 'هل تفقد القلم؟' },
      { german: 'Verlierst du deinen Pass?', arabic: 'هل تفقد جواز سفرك؟' },
      { german: 'Verliert ihr das Spiel?', arabic: 'هل تخسرون المباراة؟' },
      { german: 'Ihr verliert den Ball.', arabic: 'أنتم تفقدون الكرة.' },
      { german: 'Sie verlieren den Schlüssel.', arabic: 'هم يفقدون المفتاح.' },
      { german: 'Sie verlieren das Spiel.', arabic: 'هم يخسرون المباراة.' },
      { german: 'Man verliert den Überblick.', arabic: 'يفقد المرء التركيز.' },
      { german: 'Es verliert den Kontakt.', arabic: 'يفقد الاتصال.' },
      { german: 'Sie verlieren Ihren Pass.', arabic: 'يفقد حضرتك جواز سفرك.' },
      { german: 'Du verlierst den Schlüssel.', arabic: 'أنت تفقد المفتاح.' },
      { german: 'Er verliert den Ball.', arabic: 'هو يفقد الكرة.' },
      { german: 'Sie verliert den Weg.', arabic: 'هي تفقد الطريق.' },
      { german: 'Es verliert den Halt.', arabic: 'يفقد التماسك.' },
      { german: 'Wir verlieren den Schlüssel.', arabic: 'نحن نفقد المفتاح.' },
      { german: 'Ihr verliert den Weg.', arabic: 'أنتم تفقدون الطريق.' },
      { german: 'Sie verlieren das Geld.', arabic: 'هم يفقدون النقود.' },
      { german: 'Man verliert den Schlüssel.', arabic: 'يفقد المرء المفتاح.' },
      { german: 'Sie verlieren den Schlüssel.', arabic: 'يفقد حضرتك المفتاح.' },
      { german: 'Du verlierst den Weg.', arabic: 'أنت تفقد الطريق.' }
    ]
  },
  {
    id: 36,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'verstehen',
    arabic: 'يفهم',
    sentences: [
      { german: 'Ich verstehe das Problem.', arabic: 'أفهم المشكلة.' },
      { german: 'Ich verstehe den Satz.', arabic: 'أفهم الجملة.' },
      { german: 'Ich verstehe den Text.', arabic: 'أفهم النص.' },
      { german: 'Ich verstehe die Frage.', arabic: 'أفهم السؤال.' },
      { german: 'Ich verstehe die Regel.', arabic: 'أفهم القاعدة.' },
      { german: 'Verstehst du die Frage?', arabic: 'هل تفهم السؤال؟' },
      { german: 'Verstehst du den Film?', arabic: 'هل تفهم الفيلم؟' },
      { german: 'Er versteht den Text.', arabic: 'هو يفهم النص.' },
      { german: 'Er versteht das Wort.', arabic: 'هو يفهم الكلمة.' },
      { german: 'Sie versteht die Regel.', arabic: 'هي تفهم القاعدة.' },
      { german: 'Sie versteht dich.', arabic: 'هي تفهمك.' },
      { german: 'Wir verstehen den Lehrer.', arabic: 'نحن نفهم المعلم.' },
      { german: 'Wir verstehen den Plan.', arabic: 'نحن نفهم الخطة.' },
      { german: 'Versteht ihr die Frage?', arabic: 'هل تفهمون السؤال؟' },
      { german: 'Ihr versteht den Text.', arabic: 'أنتم تفهمون النص.' },
      { german: 'Sie verstehen die Regel.', arabic: 'هم يفهمون القاعدة.' },
      { german: 'Sie verstehen das Problem.', arabic: 'هم يفهمون المشكلة.' },
      { german: 'Man versteht den Satz.', arabic: 'يفهم المرء الجملة.' },
      { german: 'Es versteht den Befehl.', arabic: 'يفهم الأمر.' },
      { german: 'Sie verstehen die Frage.', arabic: 'يفهم حضرتك السؤال.' },
      { german: 'Du verstehst den Text.', arabic: 'أنت تفهم النص.' },
      { german: 'Er versteht die Frage.', arabic: 'هو يفهم السؤال.' },
      { german: 'Sie versteht den Text.', arabic: 'هي تفهم النص.' },
      { german: 'Es versteht den Sinn.', arabic: 'يفهم المعنى.' },
      { german: 'Wir verstehen die Frage.', arabic: 'نحن نفهم السؤال.' },
      { german: 'Ihr versteht die Regel.', arabic: 'أنتم تفهمون القاعدة.' },
      { german: 'Sie verstehen den Text.', arabic: 'هم يفهمون النص.' },
      { german: 'Man versteht den Text.', arabic: 'يفهم المرء النص.' },
      { german: 'Sie verstehen den Text.', arabic: 'يفهم حضرتك النص.' },
      { german: 'Du verstehst die Regel.', arabic: 'أنت تفهم القاعدة.' }
    ]
  },
  {
    id: 37,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'erklären',
    arabic: 'يشرح',
    sentences: [
      { german: 'Ich erkläre die Regel.', arabic: 'أشرح القاعدة.' },
      { german: 'Ich erkläre den Text.', arabic: 'أشرح النص.' },
      { german: 'Ich erkläre den Plan.', arabic: 'أشرح الخطة.' },
      { german: 'Ich erkläre den Weg.', arabic: 'أشرح الطريق.' },
      { german: 'Ich erkläre das Problem.', arabic: 'أشرح المشكلة.' },
      { german: 'Der Lehrer erklärt die Aufgabe.', arabic: 'المعلم يشرح المهمة.' },
      { german: 'Er erklärt den Plan.', arabic: 'هو يشرح الخطة.' },
      { german: 'Er erklärt den Satz.', arabic: 'هو يشرح الجملة.' },
      { german: 'Sie erklärt das Wort.', arabic: 'هي تشرح الكلمة.' },
      { german: 'Sie erklärt das Problem.', arabic: 'هي تشرح المشكلة.' },
      { german: 'Wir erklären den Weg.', arabic: 'نحن نشرح الطريق.' },
      { german: 'Wir erklären den Fehler.', arabic: 'نحن نشرح الخطأ.' },
      { german: 'Erklärst du die Grammatik?', arabic: 'هل تشرح القواعد؟' },
      { german: 'Erklärst du die Regel?', arabic: 'هل تشرح القاعدة؟' },
      { german: 'Erklärt ihr die Aufgabe?', arabic: 'هل تشرحون المهمة؟' },
      { german: 'Ihr erklärt den Plan.', arabic: 'أنتم تشرحون الخطة.' },
      { german: 'Sie erklären die Regel.', arabic: 'هم يشرحون القاعدة.' },
      { german: 'Sie erklären den Weg.', arabic: 'هم يشرحون الطريق.' },
      { german: 'Man erklärt den Begriff.', arabic: 'يشرح المرء المصطلح.' },
      { german: 'Sie erklären das Problem.', arabic: 'يشرح حضرتك المشكلة.' },
      { german: 'Du erklärst den Weg.', arabic: 'أنت تشرح الطريق.' },
      { german: 'Er erklärt den Weg.', arabic: 'هو يشرح الطريق.' },
      { german: 'Sie erklärt die Regel.', arabic: 'هي تشرح القاعدة.' },
      { german: 'Es erklärt den Grund.', arabic: 'يشرح السبب.' },
      { german: 'Wir erklären die Regel.', arabic: 'نحن نشرح القاعدة.' },
      { german: 'Ihr erklärt den Weg.', arabic: 'أنتم تشرحون الطريق.' },
      { german: 'Sie erklären den Plan.', arabic: 'هم يشرحون الخطة.' },
      { german: 'Man erklärt die Regel.', arabic: 'يشرح المرء القاعدة.' },
      { german: 'Sie erklären die Regel.', arabic: 'تشرح حضرتك القاعدة.' },
      { german: 'Du erklärst den Plan.', arabic: 'أنت تشرح الخطة.' }
    ]
  },
  {
    id: 38,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'vergessen',
    arabic: 'ينسى',
    sentences: [
      { german: 'Ich vergesse den Termin.', arabic: 'أنسى الموعد.' },
      { german: 'Ich vergesse den Stift.', arabic: 'أنسى القلم.' },
      { german: 'Ich vergesse den Namen.', arabic: 'أنسى الاسم.' },
      { german: 'Ich vergesse den Schlüssel.', arabic: 'أنسى المفتاح.' },
      { german: 'Ich vergesse den Text.', arabic: 'أنسى النص.' },
      { german: 'Sie vergisst den Namen.', arabic: 'هي تنسى الاسم.' },
      { german: 'Sie vergisst die Adresse.', arabic: 'هي تنسى العنوان.' },
      { german: 'Er vergisst den Schlüssel.', arabic: 'هو ينسى المفتاح.' },
      { german: 'Er vergisst das Handy.', arabic: 'هو ينسى الهاتف.' },
      { german: 'Wir vergessen die Frage.', arabic: 'نحن ننسى السؤال.' },
      { german: 'Wir vergessen den Text.', arabic: 'نحن ننسى النص.' },
      { german: 'Vergisst du das Buch?', arabic: 'هل تنسى الكتاب؟' },
      { german: 'Vergisst du den Geburtstag?', arabic: 'هل تنسى عيد الميلاد؟' },
      { german: 'Vergesst ihr den Termin?', arabic: 'هل تنسون الموعد؟' },
      { german: 'Ihr vergesst den Schlüssel.', arabic: 'أنتم تنسون المفتاح.' },
      { german: 'Sie vergessen den Namen.', arabic: 'هم ينسون الاسم.' },
      { german: 'Sie vergessen die Adresse.', arabic: 'هم ينسون العنوان.' },
      { german: 'Man vergisst den Fehler.', arabic: 'ينسى المرء الخطأ.' },
      { german: 'Es vergisst den Befehl.', arabic: 'ينسى الأمر.' },
      { german: 'Sie vergessen den Termin.', arabic: 'ينسى حضرتك الموعد.' },
      { german: 'Du vergisst den Namen.', arabic: 'أنت تنسى الاسم.' },
      { german: 'Er vergisst den Termin.', arabic: 'هو ينسى الموعد.' },
      { german: 'Sie vergisst den Termin.', arabic: 'هي تنسى الموعد.' },
      { german: 'Es vergisst den Namen.', arabic: 'ينسى الاسم.' },
      { german: 'Wir vergessen den Termin.', arabic: 'نحن ننسى الموعد.' },
      { german: 'Ihr vergesst den Namen.', arabic: 'أنتم تنسون الاسم.' },
      { german: 'Sie vergessen den Termin.', arabic: 'هم ينسون الموعد.' },
      { german: 'Man vergisst den Termin.', arabic: 'ينسى المرء الموعد.' },
      { german: 'Sie vergessen den Namen.', arabic: 'ينسى حضرتك الاسم.' },
      { german: 'Du vergisst den Schlüssel.', arabic: 'أنت تنسى المفتاح.' }
    ]
  },
  {
    id: 39,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'wiederholen',
    arabic: 'يكرر',
    sentences: [
      { german: 'Ich wiederhole den Versuch.', arabic: 'أكرر التجربة.' },
      { german: 'Ich wiederhole den Text.', arabic: 'أكرر النص.' },
      { german: 'Ich wiederhole die Wörter.', arabic: 'أكرر الكلمات.' },
      { german: 'Ich wiederhole den Satz.', arabic: 'أكرر الجملة.' },
      { german: 'Ich wiederhole die Frage.', arabic: 'أكرر السؤال.' },
      { german: 'Wir wiederholen die Wörter.', arabic: 'نحن نكرر الكلمات.' },
      { german: 'Wir wiederholen den Kurs.', arabic: 'نحن نعيد / نكرر الدورة.' },
      { german: 'Sie wiederholt den Satz.', arabic: 'هي تكرر الجملة.' },
      { german: 'Sie wiederholt die Regel.', arabic: 'هي تكرر القاعدة.' },
      { german: 'Er wiederholt die Frage.', arabic: 'هو يكرر السؤال.' },
      { german: 'Er wiederholt die Übung.', arabic: 'هو يكرر التمرين.' },
      { german: 'Wiederholst du das Wort?', arabic: 'هل تكرر الكلمة؟' },
      { german: 'Wiederholst du den Dialog?', arabic: 'هل تكرر الحوار؟' },
      { german: 'Wiederholt ihr den Satz?', arabic: 'هل تكررون الجملة؟' },
      { german: 'Ihr wiederholt die Wörter.', arabic: 'أنتم تكررون الكلمات.' },
      { german: 'Sie wiederholen die Frage.', arabic: 'هم يكررون السؤال.' },
      { german: 'Sie wiederholen die Übung.', arabic: 'هم يكررون التمرين.' },
      { german: 'Man wiederholt den Satz.', arabic: 'يكرر المرء الجملة.' },
      { german: 'Es wiederholt den Ton.', arabic: 'يكرر الصوت.' },
      { german: 'Sie wiederholen das Wort.', arabic: 'يكرر حضرتك الكلمة.' },
      { german: 'Du wiederholst den Satz.', arabic: 'أنت تكرر الجملة.' },
      { german: 'Er wiederholt den Satz.', arabic: 'هو يكرر الجملة.' },
      { german: 'Sie wiederholt die Frage.', arabic: 'هي تكرر السؤال.' },
      { german: 'Es wiederholt den Schritt.', arabic: 'يكرر الخطوة.' },
      { german: 'Wir wiederholen den Satz.', arabic: 'نحن نكرر الجملة.' },
      { german: 'Ihr wiederholt die Frage.', arabic: 'أنتم تكررون السؤال.' },
      { german: 'Sie wiederholen den Satz.', arabic: 'هم يكررون الجملة.' },
      { german: 'Man wiederholt die Frage.', arabic: 'يكرر المرء السؤال.' },
      { german: 'Sie wiederholen den Satz.', arabic: 'يكرر حضرتك الجملة.' },
      { german: 'Du wiederholst die Frage.', arabic: 'أنت تكرر السؤال.' }
    ]
  },
  {
    id: 40,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'üben',
    arabic: 'يتدرب / يمرّن',
    sentences: [
      { german: 'Ich übe die Aufgabe.', arabic: 'أتدرب على المهمة.' },
      { german: 'Ich übe die Aussprache.', arabic: 'أتدرب على النطق.' },
      { german: 'Ich übe den Dialog.', arabic: 'أتدرب على الحوار.' },
      { german: 'Ich übe den Text.', arabic: 'أتدرب على النص.' },
      { german: 'Ich übe die Wörter.', arabic: 'أتدرب على الكلمات.' },
      { german: 'Wir üben den Dialog.', arabic: 'نحن نتدرب على الحوار.' },
      { german: 'Wir üben das Lied.', arabic: 'نحن نتدرب على الأغنية.' },
      { german: 'Er übt den Text.', arabic: 'هو يتدرب على النص.' },
      { german: 'Er übt das Schreiben.', arabic: 'هو يتدرب على الكتابة.' },
      { german: 'Sie übt die Wörter.', arabic: 'هي تتدرب على الكلمات.' },
      { german: 'Sie übt die Grammatik.', arabic: 'هي تتدرب على القواعد.' },
      { german: 'Übst du den Satz?', arabic: 'هل تتدرب على الجملة؟' },
      { german: 'Übst du den Tanz?', arabic: 'هل تتدرب على الرقصة؟' },
      { german: 'Übt ihr den Dialog?', arabic: 'هل تتدربون على الحوار؟' },
      { german: 'Ihr übt die Wörter.', arabic: 'أنتم تتدربون على الكلمات.' },
      { german: 'Sie üben die Aussprache.', arabic: 'هم يتدربون على النطق.' },
      { german: 'Sie üben die Grammatik.', arabic: 'هم يتدربون على القواعد.' },
      { german: 'Man übt den Satz.', arabic: 'يتدرب المرء على الجملة.' },
      { german: 'Es übt den Sprung.', arabic: 'يتدرب على القفز.' },
      { german: 'Sie üben den Dialog.', arabic: 'يتدرب حضرتك على الحوار.' },
      { german: 'Du übst den Dialog.', arabic: 'أنت تتدرب على الحوار.' },
      { german: 'Er übt den Dialog.', arabic: 'هو يتدرب على الحوار.' },
      { german: 'Sie übt den Dialog.', arabic: 'هي تتدرب على الحوار.' },
      { german: 'Es übt den Lauf.', arabic: 'يتدرب على الجري.' },
      { german: 'Wir üben die Aussprache.', arabic: 'نحن نتدرب على النطق.' },
      { german: 'Ihr übt den Dialog.', arabic: 'أنتم تتدربون على الحوار.' },
      { german: 'Sie üben den Dialog.', arabic: 'هم يتدربون على الحوار.' },
      { german: 'Man übt die Aussprache.', arabic: 'يتدرب المرء على النطق.' },
      { german: 'Sie üben die Aussprache.', arabic: 'يتدرب حضرتك على النطق.' },
      { german: 'Du übst die Aussprache.', arabic: 'أنت تتدرب على النطق.' }
    ]
  },
  {
    id: 41,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'wählen',
    arabic: 'يختار',
    sentences: [
      { german: 'Ich wähle den Film.', arabic: 'أختار الفيلم.' },
      { german: 'Ich wähle den Platz.', arabic: 'أختار المكان.' },
      { german: 'Ich wähle den Weg.', arabic: 'أختار الطريق.' },
      { german: 'Ich wähle das Angebot.', arabic: 'أختار العرض.' },
      { german: 'Ich wähle einen Kurs.', arabic: 'أختار دورة.' },
      { german: 'Sie wählt ein Kleid.', arabic: 'هي تختار فستانًا.' },
      { german: 'Sie wählt das Buch.', arabic: 'هي تختار الكتاب.' },
      { german: 'Er wählt den Weg.', arabic: 'هو يختار الطريق.' },
      { german: 'Er wählt einen Kurs.', arabic: 'هو يختار دورة.' },
      { german: 'Wir wählen das Angebot.', arabic: 'نحن نختار العرض.' },
      { german: 'Wir wählen den Tag.', arabic: 'نحن نختار اليوم.' },
      { german: 'Wählst du die Nummer?', arabic: 'هل تختار الرقم؟' },
      { german: 'Wählst du den Kuchen?', arabic: 'هل تختار الكعكة؟' },
      { german: 'Wählt ihr den Film?', arabic: 'هل تختارون الفيلم؟' },
      { german: 'Ihr wählt den Platz.', arabic: 'أنتم تختارون المكان.' },
      { german: 'Sie wählen das Angebot.', arabic: 'هم يختارون العرض.' },
      { german: 'Sie wählen den Weg.', arabic: 'هم يختارون الطريق.' },
      { german: 'Man wählt den Weg.', arabic: 'يختار المرء الطريق.' },
      { german: 'Es wählt den Kanal.', arabic: 'يختار القناة.' },
      { german: 'Sie wählen den Platz.', arabic: 'يختار حضرتك المكان.' },
      { german: 'Du wählst den Platz.', arabic: 'أنت تختار المكان.' },
      { german: 'Er wählt den Film.', arabic: 'هو يختار الفيلم.' },
      { german: 'Sie wählt den Platz.', arabic: 'هي تختار المكان.' },
      { german: 'Es wählt den Weg.', arabic: 'يختار الطريق.' },
      { german: 'Wir wählen den Platz.', arabic: 'نحن نختار المكان.' },
      { german: 'Ihr wählt den Weg.', arabic: 'أنتم تختارون الطريق.' },
      { german: 'Sie wählen den Platz.', arabic: 'هم يختارون المكان.' },
      { german: 'Man wählt den Platz.', arabic: 'يختار المرء المكان.' },
      { german: 'Sie wählen den Weg.', arabic: 'يختار حضرتك الطريق.' },
      { german: 'Du wählst den Film.', arabic: 'أنت تختار الفيلم.' }
    ]
  },
  {
    id: 42,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'wechseln',
    arabic: 'يبدّل / يغيّر',
    sentences: [
      { german: 'Ich wechsle die Schicht.', arabic: 'أبدّل المناوبة.' },
      { german: 'Ich wechsle den Bus.', arabic: 'أبدّل الحافلة.' },
      { german: 'Ich wechsle das Geld.', arabic: 'أبدّل النقود.' },
      { german: 'Ich wechsle den Platz.', arabic: 'أغيّر المكان.' },
      { german: 'Ich wechsle den Job.', arabic: 'أغيّر الوظيفة.' },
      { german: 'Er wechselt das Geld.', arabic: 'هو يبدّل النقود.' },
      { german: 'Er wechselt den Zug.', arabic: 'هو يبدّل القطار.' },
      { german: 'Sie wechselt den Platz.', arabic: 'هي تغيّر المكان.' },
      { german: 'Sie wechselt die Wohnung.', arabic: 'هي تغيّر الشقة.' },
      { german: 'Wir wechseln den Job.', arabic: 'نحن نغيّر الوظيفة.' },
      { german: 'Wir wechseln das Thema.', arabic: 'نحن نغيّر الموضوع.' },
      { german: 'Wechselst du den Wagen?', arabic: 'هل تبدّل العربة؟' },
      { german: 'Wechselst du das Hemd?', arabic: 'هل تبدّل القميص؟' },
      { german: 'Wechselt ihr den Platz?', arabic: 'هل تغيّرون المكان؟' },
      { german: 'Ihr wechselt den Zug.', arabic: 'أنتم تبدّلون القطار.' },
      { german: 'Sie wechseln das Geld.', arabic: 'هم يبدّلون النقود.' },
      { german: 'Sie wechseln den Job.', arabic: 'هم يغيّرون الوظيفة.' },
      { german: 'Man wechselt den Platz.', arabic: 'يغيّر المرء المكان.' },
      { german: 'Es wechselt die Richtung.', arabic: 'يغيّر الاتجاه.' },
      { german: 'Sie wechseln das Geld.', arabic: 'يبدّل حضرتك النقود.' },
      { german: 'Du wechselst das Geld.', arabic: 'أنت تبدّل النقود.' },
      { german: 'Er wechselt den Platz.', arabic: 'هو يغيّر المكان.' },
      { german: 'Sie wechselt das Geld.', arabic: 'هي تبدّل النقود.' },
      { german: 'Es wechselt den Modus.', arabic: 'يغيّر الوضع.' },
      { german: 'Wir wechseln den Platz.', arabic: 'نحن نغيّر المكان.' },
      { german: 'Ihr wechselt das Geld.', arabic: 'أنتم تبدّلون النقود.' },
      { german: 'Sie wechseln den Platz.', arabic: 'هم يغيّرون المكان.' },
      { german: 'Man wechselt das Geld.', arabic: 'يبدّل المرء النقود.' },
      { german: 'Sie wechseln den Platz.', arabic: 'يغيّر حضرتك المكان.' },
      { german: 'Du wechselst den Platz.', arabic: 'أنت تغيّر المكان.' }
    ]
  },
  {
    id: 43,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'ändern',
    arabic: 'يغيّر',
    sentences: [
      { german: 'Ich ändere die Einstellung.', arabic: 'أغيّر الإعدادات.' },
      { german: 'Ich ändere die Adresse.', arabic: 'أغيّر العنوان.' },
      { german: 'Ich ändere den Plan.', arabic: 'أغيّر الخطة.' },
      { german: 'Ich ändere den Termin.', arabic: 'أغيّر الموعد.' },
      { german: 'Ich ändere den Text.', arabic: 'أغيّر النص.' },
      { german: 'Sie ändert den Plan.', arabic: 'هي تغيّر الخطة.' },
      { german: 'Sie ändert die Farbe.', arabic: 'هي تغيّر اللون.' },
      { german: 'Er ändert den Termin.', arabic: 'هو يغيّر الموعد.' },
      { german: 'Er ändert den Namen.', arabic: 'هو يغيّر الاسم.' },
      { german: 'Wir ändern den Text.', arabic: 'نحن نغيّر النص.' },
      { german: 'Wir ändern den Vertrag.', arabic: 'نحن نغيّر العقد.' },
      { german: 'Änderst du das Passwort?', arabic: 'هل تغيّر كلمة المرور؟' },
      { german: 'Änderst du die Nummer?', arabic: 'هل تغيّر الرقم؟' },
      { german: 'Ändert ihr den Plan?', arabic: 'هل تغيّرون الخطة؟' },
      { german: 'Ihr ändert den Text.', arabic: 'أنتم تغيّرون النص.' },
      { german: 'Sie ändern den Termin.', arabic: 'هم يغيّرون الموعد.' },
      { german: 'Sie ändern die Adresse.', arabic: 'هم يغيّرون العنوان.' },
      { german: 'Man ändert den Plan.', arabic: 'يغيّر المرء الخطة.' },
      { german: 'Es ändert den Wert.', arabic: 'يغيّر القيمة.' },
      { german: 'Sie ändern das Passwort.', arabic: 'يغيّر حضرتك كلمة المرور.' },
      { german: 'Du änderst den Plan.', arabic: 'أنت تغيّر الخطة.' },
      { german: 'Er ändert den Text.', arabic: 'هو يغيّر النص.' },
      { german: 'Sie ändert den Termin.', arabic: 'هي تغيّر الموعد.' },
      { german: 'Es ändert den Zustand.', arabic: 'يغيّر الحالة.' },
      { german: 'Wir ändern den Termin.', arabic: 'نحن نغيّر الموعد.' },
      { german: 'Ihr ändert den Plan.', arabic: 'أنتم تغيّرون الخطة.' },
      { german: 'Sie ändern den Text.', arabic: 'هم يغيّرون النص.' },
      { german: 'Man ändert den Termin.', arabic: 'يغيّر المرء الموعد.' },
      { german: 'Sie ändern den Plan.', arabic: 'يغيّر حضرتك الخطة.' },
      { german: 'Du änderst den Text.', arabic: 'أنت تغيّر النص.' }
    ]
  },
  {
    id: 44,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'verbessern',
    arabic: 'يحسّن',
    sentences: [
      { german: 'Ich verbessere das Ergebnis.', arabic: 'أُحسّن النتيجة.' },
      { german: 'Ich verbessere meine Aussprache.', arabic: 'أُحسّن نطقي.' },
      { german: 'Ich verbessere den Plan.', arabic: 'أُحسّن الخطة.' },
      { german: 'Ich verbessere den Fehler.', arabic: 'أُحسّن / أصحح الخطأ.' },
      { german: 'Ich verbessere den Text.', arabic: 'أُحسّن النص.' },
      { german: 'Wir verbessern den Plan.', arabic: 'نحن نحسّن الخطة.' },
      { german: 'Wir verbessern den Service.', arabic: 'نحن نحسّن الخدمة.' },
      { german: 'Er verbessert den Fehler.', arabic: 'هو يحسّن / يصحح الخطأ.' },
      { german: 'Er verbessert den Satz.', arabic: 'هو يصحح الجملة.' },
      { german: 'Sie verbessert den Text.', arabic: 'هي تحسّن النص.' },
      { german: 'Sie verbessert die Note.', arabic: 'هي تحسّن الدرجة.' },
      { german: 'Verbesserst du die Arbeit?', arabic: 'هل تحسّن العمل؟' },
      { german: 'Verbesserst du den Bericht?', arabic: 'هل تحسّن التقرير؟' },
      { german: 'Verbessert ihr das Ergebnis?', arabic: 'هل تحسّنون النتيجة؟' },
      { german: 'Ihr verbessert den Plan.', arabic: 'أنتم تحسّنون الخطة.' },
      { german: 'Sie verbessern den Service.', arabic: 'هم يحسّنون الخدمة.' },
      { german: 'Sie verbessern die Note.', arabic: 'هم يحسّنون الدرجة.' },
      { german: 'Man verbessert den Text.', arabic: 'يحسّن المرء النص.' },
      { german: 'Es verbessert die Lage.', arabic: 'يحسّن الوضع.' },
      { german: 'Sie verbessern das Ergebnis.', arabic: 'يحسّن حضرتك النتيجة.' },
      { german: 'Du verbesserst den Text.', arabic: 'أنت تحسّن النص.' },
      { german: 'Er verbessert den Plan.', arabic: 'هو يحسّن الخطة.' },
      { german: 'Sie verbessert den Plan.', arabic: 'هي تحسّن الخطة.' },
      { german: 'Es verbessert den Ablauf.', arabic: 'يحسّن التسلسل.' },
      { german: 'Wir verbessern den Text.', arabic: 'نحن نحسّن النص.' },
      { german: 'Ihr verbessert den Fehler.', arabic: 'أنتم تصححون الخطأ.' },
      { german: 'Sie verbessern den Plan.', arabic: 'هم يحسّنون الخطة.' },
      { german: 'Man verbessert den Plan.', arabic: 'يحسّن المرء الخطة.' },
      { german: 'Sie verbessern den Text.', arabic: 'يحسّن حضرتك النص.' },
      { german: 'Du verbesserst den Fehler.', arabic: 'أنت تصحح الخطأ.' }
    ]
  },
  {
    id: 45,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'prüfen',
    arabic: 'يفحص / يختبر',
    sentences: [
      { german: 'Ich prüfe das Gerät.', arabic: 'أفحص الجهاز.' },
      { german: 'Ich prüfe den Motor.', arabic: 'أفحص المحرك.' },
      { german: 'Ich prüfe die Rechnung.', arabic: 'أفحص الفاتورة.' },
      { german: 'Ich prüfe den Vertrag.', arabic: 'أفحص العقد.' },
      { german: 'Ich prüfe die Daten.', arabic: 'أفحص البيانات.' },
      { german: 'Sie prüft die Rechnung.', arabic: 'هي تفحص الفاتورة.' },
      { german: 'Sie prüft die Antwort.', arabic: 'هي تفحص الإجابة.' },
      { german: 'Er prüft den Vertrag.', arabic: 'هو يفحص العقد.' },
      { german: 'Er prüft den Ausweis.', arabic: 'هو يفحص البطاقة.' },
      { german: 'Wir prüfen die Daten.', arabic: 'نحن نفحص البيانات.' },
      { german: 'Wir prüfen das Angebot.', arabic: 'نحن نفحص العرض.' },
      { german: 'Prüfst du den Bericht?', arabic: 'هل تفحص التقرير؟' },
      { german: 'Prüfst du den Text?', arabic: 'هل تفحص النص؟' },
      { german: 'Prüft ihr die Daten?', arabic: 'هل تفحصون البيانات؟' },
      { german: 'Ihr prüft das Gerät.', arabic: 'أنتم تفحصون الجهاز.' },
      { german: 'Sie prüfen den Vertrag.', arabic: 'هم يفحصون العقد.' },
      { german: 'Sie prüfen die Rechnung.', arabic: 'هم يفحصون الفاتورة.' },
      { german: 'Man prüft den Ausweis.', arabic: 'يفحص المرء البطاقة.' },
      { german: 'Es prüft den Zustand.', arabic: 'يفحص الحالة.' },
      { german: 'Sie prüfen den Bericht.', arabic: 'يفحص حضرتك التقرير.' },
      { german: 'Du prüfst den Vertrag.', arabic: 'أنت تفحص العقد.' },
      { german: 'Er prüft den Bericht.', arabic: 'هو يفحص التقرير.' },
      { german: 'Sie prüft das Gerät.', arabic: 'هي تفحص الجهاز.' },
      { german: 'Es prüft den Wert.', arabic: 'يفحص القيمة.' },
      { german: 'Wir prüfen den Vertrag.', arabic: 'نحن نفحص العقد.' },
      { german: 'Ihr prüft den Bericht.', arabic: 'أنتم تفحصون التقرير.' },
      { german: 'Sie prüfen das Gerät.', arabic: 'هم يفحصون الجهاز.' },
      { german: 'Man prüft den Vertrag.', arabic: 'يفحص المرء العقد.' },
      { german: 'Sie prüfen den Vertrag.', arabic: 'يفحص حضرتك العقد.' },
      { german: 'Du prüfst den Bericht.', arabic: 'أنت تفحص التقرير.' }
    ]
  },
  {
    id: 46,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'beantragen',
    arabic: 'يقدّم طلبًا',
    sentences: [
      { german: 'Ich beantrage ein Visum.', arabic: 'أُقدّم طلبًا للحصول على تأشيرة.' },
      { german: 'Ich beantrage einen Pass.', arabic: 'أُقدّم طلبًا لجواز سفر.' },
      { german: 'Ich beantrage einen freien Tag.', arabic: 'أُقدّم طلب يوم إجازة.' },
      { german: 'Ich beantrage einen Ausweis.', arabic: 'أُقدّم طلبًا لبطاقة هوية.' },
      { german: 'Ich beantrage den Antrag.', arabic: 'أُقدّم الطلب.' },
      { german: 'Er beantragt einen freien Tag.', arabic: 'هو يقدّم طلب يوم إجازة.' },
      { german: 'Er beantragt eine Karte.', arabic: 'هو يقدّم طلبًا لبطاقة.' },
      { german: 'Sie beantragt einen Ausweis.', arabic: 'هي تقدّم طلبًا لبطاقة هوية.' },
      { german: 'Sie beantragt das Stipendium.', arabic: 'هي تقدّم طلبًا للمنحة.' },
      { german: 'Wir beantragen den Antrag.', arabic: 'نحن نقدّم الطلب.' },
      { german: 'Wir beantragen einen Kredit.', arabic: 'نحن نقدّم طلب قرض.' },
      { german: 'Beantragst du das Visum?', arabic: 'هل تقدّم طلب التأشيرة؟' },
      { german: 'Beantragst du den Termin?', arabic: 'هل تطلب الموعد؟' },
      { german: 'Beantragt ihr ein Visum?', arabic: 'هل تقدّمون طلب تأشيرة؟' },
      { german: 'Ihr beantragt einen Pass.', arabic: 'أنتم تقدّمون طلب جواز سفر.' },
      { german: 'Sie beantragen das Stipendium.', arabic: 'هم يقدّمون طلب المنحة.' },
      { german: 'Sie beantragen einen Kredit.', arabic: 'هم يقدّمون طلب قرض.' },
      { german: 'Man beantragt ein Visum.', arabic: 'يقدّم المرء طلب تأشيرة.' },
      { german: 'Es beantragt den Zugang.', arabic: 'يطلب الوصول.' },
      { german: 'Sie beantragen das Visum.', arabic: 'يقدّم حضرتك طلب التأشيرة.' },
      { german: 'Du beantragst einen Pass.', arabic: 'أنت تقدّم طلب جواز سفر.' },
      { german: 'Er beantragt das Visum.', arabic: 'هو يقدّم طلب التأشيرة.' },
      { german: 'Sie beantragt ein Visum.', arabic: 'هي تقدّم طلب تأشيرة.' },
      { german: 'Es beantragt den Zugriff.', arabic: 'يطلب الوصول.' },
      { german: 'Wir beantragen ein Visum.', arabic: 'نحن نقدّم طلب تأشيرة.' },
      { german: 'Ihr beantragt das Visum.', arabic: 'أنتم تقدّمون طلب التأشيرة.' },
      { german: 'Sie beantragen einen Pass.', arabic: 'هم يقدّمون طلب جواز سفر.' },
      { german: 'Man beantragt einen Pass.', arabic: 'يقدّم المرء طلب جواز سفر.' },
      { german: 'Sie beantragen einen Pass.', arabic: 'يقدّم حضرتك طلب جواز سفر.' },
      { german: 'Du beantragst das Visum.', arabic: 'أنت تقدّم طلب التأشيرة.' }
    ]
  },
  {
    id: 47,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'unterschreiben',
    arabic: 'يوقّع',
    sentences: [
      { german: 'Ich unterschreibe den Vertrag.', arabic: 'أُوقّع العقد.' },
      { german: 'Ich unterschreibe das Dokument.', arabic: 'أُوقّع الوثيقة.' },
      { german: 'Ich unterschreibe das Formular.', arabic: 'أُوقّع الاستمارة.' },
      { german: 'Ich unterschreibe den Brief.', arabic: 'أُوقّع الرسالة.' },
      { german: 'Ich unterschreibe den Bericht.', arabic: 'أُوقّع التقرير.' },
      { german: 'Sie unterschreibt das Formular.', arabic: 'هي توقّع الاستمارة.' },
      { german: 'Sie unterschreibt die Rechnung.', arabic: 'هي توقّع الفاتورة.' },
      { german: 'Er unterschreibt den Brief.', arabic: 'هو يوقّع الرسالة.' },
      { german: 'Er unterschreibt den Antrag.', arabic: 'هو يوقّع الطلب.' },
      { german: 'Wir unterschreiben den Bericht.', arabic: 'نحن نوقّع التقرير.' },
      { german: 'Wir unterschreiben den Plan.', arabic: 'نحن نوقّع الخطة.' },
      { german: 'Unterschreibst du den Vertrag?', arabic: 'هل توقّع العقد؟' },
      { german: 'Unterschreibst du den Brief?', arabic: 'هل توقّع الرسالة؟' },
      { german: 'Unterschreibt ihr das Formular?', arabic: 'هل توقّعون الاستمارة؟' },
      { german: 'Ihr unterschreibt den Vertrag.', arabic: 'أنتم توقّعون العقد.' },
      { german: 'Sie unterschreiben das Dokument.', arabic: 'هم يوقّعون الوثيقة.' },
      { german: 'Sie unterschreiben den Antrag.', arabic: 'هم يوقّعون الطلب.' },
      { german: 'Man unterschreibt den Vertrag.', arabic: 'يوقّع المرء العقد.' },
      { german: 'Es unterschreibt den Bericht.', arabic: 'يوقّع التقرير.' },
      { german: 'Sie unterschreiben den Vertrag.', arabic: 'يوقّع حضرتك العقد.' },
      { german: 'Du unterschreibst den Brief.', arabic: 'أنت توقّع الرسالة.' },
      { german: 'Er unterschreibt den Vertrag.', arabic: 'هو يوقّع العقد.' },
      { german: 'Sie unterschreibt den Vertrag.', arabic: 'هي توقّع العقد.' },
      { german: 'Es unterschreibt das Dokument.', arabic: 'يوقّع الوثيقة.' },
      { german: 'Wir unterschreiben den Vertrag.', arabic: 'نحن نوقّع العقد.' },
      { german: 'Ihr unterschreibt den Brief.', arabic: 'أنتم توقّعون الرسالة.' },
      { german: 'Sie unterschreiben den Brief.', arabic: 'هم يوقّعون الرسالة.' },
      { german: 'Man unterschreibt den Brief.', arabic: 'يوقّع المرء الرسالة.' },
      { german: 'Sie unterschreiben den Brief.', arabic: 'يوقّع حضرتك الرسالة.' },
      { german: 'Du unterschreibst den Antrag.', arabic: 'أنت توقّع الطلب.' }
    ]
  },
  {
    id: 48,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'kündigen',
    arabic: 'يُنهي / يفسخ / يستقيل',
    sentences: [
      { german: 'Ich kündige den Mietvertrag.', arabic: 'أُنهي عقد الإيجار.' },
      { german: 'Ich kündige meinen Job.', arabic: 'أستقيل من وظيفتي.' },
      { german: 'Ich kündige den Vertrag.', arabic: 'أُنهي العقد.' },
      { german: 'Ich kündige die Stelle.', arabic: 'أُنهي الوظيفة.' },
      { german: 'Ich kündige das Abo.', arabic: 'أُلغي الاشتراك.' },
      { german: 'Er kündigt den Vertrag.', arabic: 'هو ينهي العقد.' },
      { german: 'Er kündigt die Wohnung.', arabic: 'هو ينهي عقد الشقة.' },
      { german: 'Sie kündigt die Stelle.', arabic: 'هي تنهي / تستقيل من الوظيفة.' },
      { german: 'Sie kündigt das Abo.', arabic: 'هي تلغي الاشتراك.' },
      { german: 'Wir kündigen den Vertrag.', arabic: 'نحن ننهي العقد.' },
      { german: 'Wir kündigen den Kurs.', arabic: 'نحن نلغي الدورة.' },
      { german: 'Kündigst du den Vertrag?', arabic: 'هل تنهي العقد؟' },
      { german: 'Kündigst du die Mitgliedschaft?', arabic: 'هل تنهي العضوية؟' },
      { german: 'Kündigt ihr den Vertrag?', arabic: 'هل تنهون العقد؟' },
      { german: 'Ihr kündigt das Abo.', arabic: 'أنتم تلغون الاشتراك.' },
      { german: 'Sie kündigen den Mietvertrag.', arabic: 'هم ينهون عقد الإيجار.' },
      { german: 'Sie kündigen die Stelle.', arabic: 'هم ينهون الوظيفة.' },
      { german: 'Man kündigt den Vertrag.', arabic: 'ينهي المرء العقد.' },
      { german: 'Es kündigt den Dienst.', arabic: 'ينهي الخدمة.' },
      { german: 'Sie kündigen den Vertrag.', arabic: 'ينهي حضرتك العقد.' },
      { german: 'Du kündigst das Abo.', arabic: 'أنت تلغي الاشتراك.' },
      { german: 'Er kündigt den Mietvertrag.', arabic: 'هو ينهي عقد الإيجار.' },
      { german: 'Sie kündigt den Vertrag.', arabic: 'هي تنهي العقد.' },
      { german: 'Es kündigt den Vertrag.', arabic: 'ينهي العقد.' },
      { german: 'Wir kündigen das Abo.', arabic: 'نحن نلغي الاشتراك.' },
      { german: 'Ihr kündigt den Mietvertrag.', arabic: 'أنتم تنهون عقد الإيجار.' },
      { german: 'Sie kündigen das Abo.', arabic: 'هم يلغون الاشتراك.' },
      { german: 'Man kündigt das Abo.', arabic: 'يلغي المرء الاشتراك.' },
      { german: 'Sie kündigen das Abo.', arabic: 'يلغي حضرتك الاشتراك.' },
      { german: 'Du kündigst den Mietvertrag.', arabic: 'أنت تنهي عقد الإيجار.' }
    ]
  },
  {
    id: 49,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'akzeptieren',
    arabic: 'يقبل',
    sentences: [
      { german: 'Ich akzeptiere das Angebot.', arabic: 'أقبل العرض.' },
      { german: 'Ich akzeptiere den Preis.', arabic: 'أقبل السعر.' },
      { german: 'Ich akzeptiere die Regel.', arabic: 'أقبل القاعدة.' },
      { german: 'Ich akzeptiere den Vorschlag.', arabic: 'أقبل الاقتراح.' },
      { german: 'Ich akzeptiere den Plan.', arabic: 'أقبل الخطة.' },
      { german: 'Wir akzeptieren die Regel.', arabic: 'نحن نقبل القاعدة.' },
      { german: 'Wir akzeptieren den Plan.', arabic: 'نحن نقبل الخطة.' },
      { german: 'Er akzeptiert den Vorschlag.', arabic: 'هو يقبل الاقتراح.' },
      { german: 'Er akzeptiert den Vertrag.', arabic: 'هو يقبل العقد.' },
      { german: 'Sie akzeptiert die Bedingung.', arabic: 'هي تقبل الشرط.' },
      { german: 'Sie akzeptiert die Entscheidung.', arabic: 'هي تقبل القرار.' },
      { german: 'Akzeptierst du das Angebot?', arabic: 'هل تقبل العرض؟' },
      { german: 'Akzeptierst du den Termin?', arabic: 'هل تقبل الموعد؟' },
      { german: 'Akzeptiert ihr das Angebot?', arabic: 'هل تقبلون العرض؟' },
      { german: 'Ihr akzeptiert die Regel.', arabic: 'أنتم تقبلون القاعدة.' },
      { german: 'Sie akzeptieren den Vorschlag.', arabic: 'هم يقبلون الاقتراح.' },
      { german: 'Sie akzeptieren die Entscheidung.', arabic: 'هم يقبلون القرار.' },
      { german: 'Man akzeptiert die Regel.', arabic: 'يقبل المرء القاعدة.' },
      { german: 'Es akzeptiert die Anfrage.', arabic: 'يقبل الطلب.' },
      { german: 'Sie akzeptieren das Angebot.', arabic: 'يقبل حضرتك العرض.' },
      { german: 'Du akzeptierst den Preis.', arabic: 'أنت تقبل السعر.' },
      { german: 'Er akzeptiert den Plan.', arabic: 'هو يقبل الخطة.' },
      { german: 'Sie akzeptiert den Vorschlag.', arabic: 'هي تقبل الاقتراح.' },
      { german: 'Es akzeptiert den Vorschlag.', arabic: 'يقبل الاقتراح.' },
      { german: 'Wir akzeptieren den Preis.', arabic: 'نحن نقبل السعر.' },
      { german: 'Ihr akzeptiert den Plan.', arabic: 'أنتم تقبلون الخطة.' },
      { german: 'Sie akzeptieren den Preis.', arabic: 'هم يقبلون السعر.' },
      { german: 'Man akzeptiert den Vorschlag.', arabic: 'يقبل المرء الاقتراح.' },
      { german: 'Sie akzeptieren den Preis.', arabic: 'يقبل حضرتك السعر.' },
      { german: 'Du akzeptierst den Plan.', arabic: 'أنت تقبل الخطة.' }
    ]
  },
  {
    id: 50,
    categoryNum: 2,
    categoryTitle: 'أفعال الأكوزاتيف (50 Verben mit Akkusativ) - الجزء 2',
    german: 'ablehnen',
    arabic: 'يرفض',
    sentences: [
      { german: 'Ich lehne die Einladung ab.', arabic: 'أرفض الدعوة.' },
      { german: 'Ich lehne den Vertrag ab.', arabic: 'أرفض العقد.' },
      { german: 'Ich lehne das Angebot ab.', arabic: 'أرفض العرض.' },
      { german: 'Ich lehne den Vorschlag ab.', arabic: 'أرفض الاقتراح.' },
      { german: 'Ich lehne den Plan ab.', arabic: 'أرفض الخطة.' },
      { german: 'Sie lehnt das Angebot ab.', arabic: 'هي ترفض العرض.' },
      { german: 'Sie lehnt den Job ab.', arabic: 'هي ترفض الوظيفة.' },
      { german: 'Er lehnt den Vorschlag ab.', arabic: 'هو يرفض الاقتراح.' },
      { german: 'Er lehnt den Plan ab.', arabic: 'هو يرفض الخطة.' },
      { german: 'Wir lehnen den Antrag ab.', arabic: 'نحن نرفض الطلب.' },
      { german: 'Wir lehnen den Preis ab.', arabic: 'نحن نرفض السعر.' },
      { german: 'Lehnst du die Einladung ab?', arabic: 'هل ترفض الدعوة؟' },
      { german: 'Lehnst du das Angebot ab?', arabic: 'هل ترفض العرض؟' },
      { german: 'Lehnt ihr das Angebot ab?', arabic: 'هل ترفضون العرض؟' },
      { german: 'Ihr lehnt den Vorschlag ab.', arabic: 'أنتم ترفضون الاقتراح.' },
      { german: 'Sie lehnen die Einladung ab.', arabic: 'هم يرفضون الدعوة.' },
      { german: 'Sie lehnen den Antrag ab.', arabic: 'هم يرفضون الطلب.' },
      { german: 'Man lehnt den Vorschlag ab.', arabic: 'يرفض المرء الاقتراح.' },
      { german: 'Es lehnt den Antrag ab.', arabic: 'يرفض الطلب.' },
      { german: 'Sie lehnen das Angebot ab.', arabic: 'يرفض حضرتك العرض.' },
      { german: 'Du lehnst den Plan ab.', arabic: 'أنت ترفض الخطة.' },
      { german: 'Er lehnt den Antrag ab.', arabic: 'هو يرفض الطلب.' },
      { german: 'Sie lehnt den Plan ab.', arabic: 'هي ترفض الخطة.' },
      { german: 'Es lehnt den Vorschlag ab.', arabic: 'يرفض الاقتراح.' },
      { german: 'Wir lehnen den Plan ab.', arabic: 'نحن نرفض الخطة.' },
      { german: 'Ihr lehnt den Antrag ab.', arabic: 'أنتم ترفضون الطلب.' },
      { german: 'Sie lehnen den Plan ab.', arabic: 'هم يرفضون الخطة.' },
      { german: 'Man lehnt den Antrag ab.', arabic: 'يرفض المرء الطلب.' },
      { german: 'Sie lehnen den Plan ab.', arabic: 'يرفض حضرتك الخطة.' },
      { german: 'Du lehnst den Antrag ab.', arabic: 'أنت ترفض الطلب.' }
    ]
  },

  // --- القسم الثالث: أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche reine Akkusativ-Verben) ---
  {
    id: 51,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'machen',
    arabic: 'يفعل / يصنع',
    sentences: [
      { german: 'Ich mache einen Fehler.', arabic: 'أرتكب خطأً.' },
      { german: 'Ich mache eine Pause.', arabic: 'آخذ استراحة.' },
      { german: 'Ich mache den Kaffee.', arabic: 'أُحضّر القهوة.' },
      { german: 'Ich mache einen Kurs.', arabic: 'آخذ دورة.' },
      { german: 'Ich mache die Arbeit.', arabic: 'أقوم بالعمل.' },
      { german: 'Er macht den Kaffee.', arabic: 'هو يحضّر القهوة.' },
      { german: 'Er macht einen Kurs.', arabic: 'هو يأخذ دورة.' },
      { german: 'Sie macht die Arbeit.', arabic: 'هي تقوم بالعمل.' },
      { german: 'Sie macht das Essen.', arabic: 'هي تُحضّر الطعام.' },
      { german: 'Wir machen den Plan.', arabic: 'نحن نضع الخطة.' },
      { german: 'Wir machen den Test.', arabic: 'نحن نؤدي الاختبار.' },
      { german: 'Machst du die Aufgabe?', arabic: 'هل تنجز المهمة؟' },
      { german: 'Machst du einen Kuchen?', arabic: 'هل تصنع كعكة؟' },
      { german: 'Macht ihr den Test?', arabic: 'هل تؤدون الاختبار؟' },
      { german: 'Ihr macht eine Pause.', arabic: 'أنتم تأخذون استراحة.' },
      { german: 'Sie machen die Arbeit.', arabic: 'هم يقومون بالعمل.' },
      { german: 'Sie machen den Plan.', arabic: 'هم يضعون الخطة.' },
      { german: 'Man macht den Fehler.', arabic: 'يرتكب المرء الخطأ.' },
      { german: 'Es macht den Lärm.', arabic: 'يحدث الضجيج.' },
      { german: 'Sie machen die Aufgabe.', arabic: 'ينجز حضرتك المهمة.' },
      { german: 'Du machst den Kaffee.', arabic: 'أنت تحضّر القهوة.' },
      { german: 'Er macht den Test.', arabic: 'هو يؤدي الاختبار.' },
      { german: 'Sie macht einen Kurs.', arabic: 'هي تأخذ دورة.' },
      { german: 'Es macht den Plan.', arabic: 'ينفذ الخطة.' },
      { german: 'Wir machen den Kaffee.', arabic: 'نحن نحضّر القهوة.' },
      { german: 'Ihr macht den Plan.', arabic: 'أنتم تضعون الخطة.' },
      { german: 'Sie machen den Test.', arabic: 'هم يؤدون الاختبار.' },
      { german: 'Man macht den Test.', arabic: 'يؤدي المرء الاختبار.' },
      { german: 'Sie machen den Kaffee.', arabic: 'يحضّر حضرتك القهوة.' },
      { german: 'Du machst den Test.', arabic: 'أنت تؤدي الاختبار.' }
    ]
  },
  {
    id: 52,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'verkaufen',
    arabic: 'يبيع',
    sentences: [
      { german: 'Ich verkaufe meinen Wagen.', arabic: 'أبيع عربتي.' },
      { german: 'Ich verkaufe mein Handy.', arabic: 'أبيع هاتفي.' },
      { german: 'Ich verkaufe das Auto.', arabic: 'أبيع السيارة.' },
      { german: 'Ich verkaufe das Buch.', arabic: 'أبيع الكتاب.' },
      { german: 'Ich verkaufe den Tisch.', arabic: 'أبيع الطاولة.' },
      { german: 'Sie verkauft das Haus.', arabic: 'هي تبيع المنزل.' },
      { german: 'Sie verkauft die Wohnung.', arabic: 'هي تبيع الشقة.' },
      { german: 'Er verkauft den Computer.', arabic: 'هو يبيع الحاسوب.' },
      { german: 'Er verkauft das Fahrrad.', arabic: 'هو يبيع الدراجة.' },
      { german: 'Wir verkaufen das Auto.', arabic: 'نحن نبيع السيارة.' },
      { german: 'Wir verkaufen den Schrank.', arabic: 'نحن نبيع الخزانة.' },
      { german: 'Verkaufst du den Tisch?', arabic: 'هل تبيع الطاولة؟' },
      { german: 'Verkaufst du das Buch?', arabic: 'هل تبيع الكتاب؟' },
      { german: 'Verkauft ihr das Auto?', arabic: 'هل تبيعون السيارة؟' },
      { german: 'Ihr verkauft das Fahrrad.', arabic: 'أنتم تبيعون الدراجة.' },
      { german: 'Sie verkaufen das Haus.', arabic: 'هم يبيعون المنزل.' },
      { german: 'Sie verkaufen die Wohnung.', arabic: 'هم يبيعون الشقة.' },
      { german: 'Man verkauft das Haus.', arabic: 'يبيع المرء المنزل.' },
      { german: 'Es verkauft den Artikel.', arabic: 'يبيع المنتج.' },
      { german: 'Sie verkaufen das Auto.', arabic: 'يبيع حضرتك السيارة.' },
      { german: 'Du verkaufst das Auto.', arabic: 'أنت تبيع السيارة.' },
      { german: 'Er verkauft den Tisch.', arabic: 'هو يبيع الطاولة.' },
      { german: 'Sie verkauft das Auto.', arabic: 'هي تبيع السيارة.' },
      { german: 'Es verkauft den Platz.', arabic: 'يبيع المكان.' },
      { german: 'Wir verkaufen den Tisch.', arabic: 'نحن نبيع الطاولة.' },
      { german: 'Ihr verkauft das Buch.', arabic: 'أنتم تبيعون الكتاب.' },
      { german: 'Sie verkaufen den Tisch.', arabic: 'هم يبيعون الطاولة.' },
      { german: 'Man verkauft das Buch.', arabic: 'يبيع المرء الكتاب.' },
      { german: 'Sie verkaufen den Tisch.', arabic: 'يبيع حضرتك الطاولة.' },
      { german: 'Du verkaufst den Tisch.', arabic: 'أنت تبيع الطاولة.' }
    ]
  },
  {
    id: 53,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'bekommen',
    arabic: 'يحصل على / يتلقّى',
    sentences: [
      { german: 'Ich bekomme einen Brief.', arabic: 'أتلقى رسالة.' },
      { german: 'Ich bekomme einen Kaffee.', arabic: 'أحصل على قهوة.' },
      { german: 'Ich bekomme ein Geschenk.', arabic: 'أحصل على هدية.' },
      { german: 'Ich bekomme den Job.', arabic: 'أحصل على الوظيفة.' },
      { german: 'Ich bekomme einen Termin.', arabic: 'أحصل على موعد.' },
      { german: 'Er bekommt ein Geschenk.', arabic: 'هو يحصل على هدية.' },
      { german: 'Er bekommt den Vertrag.', arabic: 'هو يستلم العقد.' },
      { german: 'Sie bekommt den Job.', arabic: 'هي تحصل على الوظيفة.' },
      { german: 'Sie bekommt das Visum.', arabic: 'هي تحصل على التأشيرة.' },
      { german: 'Wir bekommen eine Antwort.', arabic: 'نحن نحصل على إجابة.' },
      { german: 'Wir bekommen einen Termin.', arabic: 'نحن نحصل على موعد.' },
      { german: 'Bekommst du das Paket?', arabic: 'هل تستلم الطرد؟' },
      { german: 'Bekommst du den Schlüssel?', arabic: 'هل تستلم المفتاح؟' },
      { german: 'Bekommt ihr eine Antwort?', arabic: 'هل تحصلون على إجابة؟' },
      { german: 'Ihr bekommt ein Geschenk.', arabic: 'أنتم تحصلون على هدية.' },
      { german: 'Sie bekommen den Job.', arabic: 'هم يحصلون على الوظيفة.' },
      { german: 'Sie bekommen das Visum.', arabic: 'هم يحصلون على التأشيرة.' },
      { german: 'Man bekommt eine Antwort.', arabic: 'يحصل المرء على إجابة.' },
      { german: 'Es bekommt den Platz.', arabic: 'يحصل على المكان.' },
      { german: 'Sie bekommen den Brief.', arabic: 'يتلقى حضرتك رسالة.' },
      { german: 'Du bekommst einen Brief.', arabic: 'أنت تتلقى رسالة.' },
      { german: 'Er bekommt einen Kaffee.', arabic: 'هو يحصل على قهوة.' },
      { german: 'Sie bekommt einen Brief.', arabic: 'هي تتلقى رسالة.' },
      { german: 'Es bekommt den Namen.', arabic: 'يحصل على الاسم.' },
      { german: 'Wir bekommen den Brief.', arabic: 'نحن نتلقى رسالة.' },
      { german: 'Ihr bekommt einen Kaffee.', arabic: 'أنتم تحصلون على قهوة.' },
      { german: 'Sie bekommen einen Brief.', arabic: 'هم يتلقون رسالة.' },
      { german: 'Man bekommt einen Kaffee.', arabic: 'يحصل المرء على قهوة.' },
      { german: 'Sie bekommen einen Kaffee.', arabic: 'يحصل حضرتك على قهوة.' },
      { german: 'Du bekommst einen Kaffee.', arabic: 'أنت تحصل على قهوة.' }
    ]
  },
  {
    id: 54,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'kennenlernen',
    arabic: 'يتعرّف على',
    sentences: [
      { german: 'Ich lerne den Chef kennen.', arabic: 'أتعرّف على المدير.' },
      { german: 'Ich lerne einen Freund kennen.', arabic: 'أتعرّف على صديق.' },
      { german: 'Ich lerne den Kollegen kennen.', arabic: 'أتعرّف على الزميل.' },
      { german: 'Ich lerne den Lehrer kennen.', arabic: 'أتعرّف على المعلم.' },
      { german: 'Ich lerne die Stadt kennen.', arabic: 'أتعرّف على المدينة.' },
      { german: 'Sie lernt den Kollegen kennen.', arabic: 'هي تتعرّف على الزميل.' },
      { german: 'Sie lernt den Nachbarn kennen.', arabic: 'هي تتعرّف على الجار.' },
      { german: 'Er lernt eine Freundin kennen.', arabic: 'هو يتعرّف على صديقة.' },
      { german: 'Er lernt die Stadt kennen.', arabic: 'هو يتعرّف على المدينة.' },
      { german: 'Wir lernen den Lehrer kennen.', arabic: 'نحن نتعرّف على المعلم.' },
      { german: 'Wir lernen dich kennen.', arabic: 'نحن نتعرّف عليك.' },
      { german: 'Lernst du ihn kennen?', arabic: 'هل تتعرّف عليه؟' },
      { german: 'Lernst du den Arzt kennen?', arabic: 'هل تتعرّف على الطبيب؟' },
      { german: 'Lernt ihr die Stadt kennen?', arabic: 'هل تتعرّفون على المدينة؟' },
      { german: 'Ihr lernt den Kollegen kennen.', arabic: 'أنتم تتعرّفون على الزميل.' },
      { german: 'Sie lernen den Chef kennen.', arabic: 'هم يتعرّفون على المدير.' },
      { german: 'Sie lernen die Nachbarn kennen.', arabic: 'هم يتعرّفون على الجيران.' },
      { german: 'Man lernt die Kultur kennen.', arabic: 'يتعرّف المرء على الثقافة.' },
      { german: 'Es lernt die Umgebung kennen.', arabic: 'يتعرّف على المحيط.' },
      { german: 'Sie lernen den Kollegen kennen.', arabic: 'يتعرّف حضرتك على الزميل.' },
      { german: 'Du lernst den Chef kennen.', arabic: 'أنت تتعرّف على المدير.' },
      { german: 'Er lernt den Lehrer kennen.', arabic: 'هو يتعرّف على المعلم.' },
      { german: 'Sie lernt den Chef kennen.', arabic: 'هي تتعرّف على المدير.' },
      { german: 'Es lernt den Weg kennen.', arabic: 'يتعرّف على الطريق.' },
      { german: 'Wir lernen den Chef kennen.', arabic: 'نحن نتعرّف على المدير.' },
      { german: 'Ihr lernt den Lehrer kennen.', arabic: 'أنتم تتعرّفون على المعلم.' },
      { german: 'Sie lernen den Lehrer kennen.', arabic: 'هم يتعرّفون على المعلم.' },
      { german: 'Man lernt den Chef kennen.', arabic: 'يتعرّف المرء على المدير.' },
      { german: 'Sie lernen den Chef kennen.', arabic: 'يتعرّف حضرتك على المدير.' },
      { german: 'Du lernst den Lehrer kennen.', arabic: 'أنت تتعرّف على المعلم.' }
    ]
  },
  {
    id: 55,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'buchen',
    arabic: 'يحجز',
    sentences: [
      { german: 'Ich buche ein Zimmer.', arabic: 'أحجز غرفة.' },
      { german: 'Ich buche einen Kurs.', arabic: 'أحجز دورة.' },
      { german: 'Ich buche ein Ticket.', arabic: 'أحجز تذكرة.' },
      { german: 'Ich buche den Flug.', arabic: 'أحجز الرحلة الجوية.' },
      { german: 'Ich buche ein Hotel.', arabic: 'أحجز فندقًا.' },
      { german: 'Sie bucht ein Ticket.', arabic: 'هي تحجز تذكرة.' },
      { german: 'Sie bucht die Reise.', arabic: 'هي تحجز الرحلة.' },
      { german: 'Er bucht den Flug.', arabic: 'هو يحجز الرحلة الجوية.' },
      { german: 'Er bucht den Tisch.', arabic: 'هو يحجز الطاولة.' },
      { german: 'Wir buchen ein Hotel.', arabic: 'نحن نحجز فندقًا.' },
      { german: 'Wir buchen den Wagen.', arabic: 'نحن نحجز السيارة.' },
      { german: 'Buchst du den Platz?', arabic: 'هل تحجز المقعد؟' },
      { german: 'Buchst du das Ticket?', arabic: 'هل تحجز التذكرة؟' },
      { german: 'Bucht ihr ein Zimmer?', arabic: 'هل تحجزون غرفة؟' },
      { german: 'Ihr bucht den Flug.', arabic: 'أنتم تحجزون الرحلة الجوية.' },
      { german: 'Sie buchen ein Hotel.', arabic: 'هم يحجزون فندقًا.' },
      { german: 'Sie buchen die Reise.', arabic: 'هم يحجزون الرحلة.' },
      { german: 'Man bucht ein Zimmer.', arabic: 'يحجز المرء غرفة.' },
      { german: 'Es bucht den Platz.', arabic: 'يحجز المقعد.' },
      { german: 'Sie buchen ein Zimmer.', arabic: 'يحجز حضرتك غرفة.' },
      { german: 'Du buchst ein Zimmer.', arabic: 'أنت تحجز غرفة.' },
      { german: 'Er bucht ein Ticket.', arabic: 'هو يحجز تذكرة.' },
      { german: 'Sie bucht ein Zimmer.', arabic: 'هي تحجز غرفة.' },
      { german: 'Es bucht den Tisch.', arabic: 'يحجز الطاولة.' },
      { german: 'Wir buchen ein Zimmer.', arabic: 'نحن نحجز غرفة.' },
      { german: 'Ihr bucht ein Ticket.', arabic: 'أنتم تحجزون تذكرة.' },
      { german: 'Sie buchen ein Ticket.', arabic: 'هم يحجزون تذكرة.' },
      { german: 'Man bucht ein Ticket.', arabic: 'يحجز المرء تذكرة.' },
      { german: 'Sie buchen ein Ticket.', arabic: 'يحجز حضرتك تذكرة.' },
      { german: 'Du buchst ein Ticket.', arabic: 'أنت تحجز تذكرة.' }
    ]
  },
  {
    id: 56,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'packen',
    arabic: 'يوضّب / يحزم',
    sentences: [
      { german: 'Ich packe den Koffer.', arabic: 'أوضّب الحقيبة.' },
      { german: 'Ich packe meinen Rucksack.', arabic: 'أوضّب حقيبة ظهري.' },
      { german: 'Ich packe die Tasche.', arabic: 'أوضّب الحقيبة.' },
      { german: 'Ich packe das Paket.', arabic: 'أوضّب الطرد.' },
      { german: 'Ich packe den Karton.', arabic: 'أوضّب الصندوق.' },
      { german: 'Sie packt die Tasche.', arabic: 'هي توضّب الحقيبة.' },
      { german: 'Sie packt die Bücher.', arabic: 'هي توضّب الكتب.' },
      { german: 'Er packt das Paket.', arabic: 'هو يغلف / يوضّب الطرد.' },
      { german: 'Er packt das Geschenk.', arabic: 'هو يغلف الهدية.' },
      { german: 'Wir packen den Karton.', arabic: 'نحن نوضّب الصندوق.' },
      { german: 'Wir packen den Wagen.', arabic: 'نحن نحمّل / نوضّب السيارة.' },
      { german: 'Packst du den Koffer?', arabic: 'هل توضّب الحقيبة؟' },
      { german: 'Packst du die Tasche?', arabic: 'هل توضّب الحقيبة؟' },
      { german: 'Packt ihr den Koffer?', arabic: 'هل توضّبون الحقيبة؟' },
      { german: 'Ihr packt das Paket.', arabic: 'أنتم توضّبون الطرد.' },
      { german: 'Sie packen den Koffer.', arabic: 'هم يوضّبون الحقيبة.' },
      { german: 'Sie packen die Bücher.', arabic: 'هم يوضّبون الكتب.' },
      { german: 'Man packt den Koffer.', arabic: 'يوضّب المرء الحقيبة.' },
      { german: 'Es packt den Gegenstand.', arabic: 'يغلف الغرض.' },
      { german: 'Sie packen den Koffer.', arabic: 'يوضّب حضرتك الحقيبة.' },
      { german: 'Du packst den Koffer.', arabic: 'أنت توضّب الحقيبة.' },
      { german: 'Er packt den Koffer.', arabic: 'هو يوضّب الحقيبة.' },
      { german: 'Sie packt den Koffer.', arabic: 'هي توضّب الحقيبة.' },
      { german: 'Es packt den Karton.', arabic: 'يوضّب الصندوق.' },
      { german: 'Wir packen den Koffer.', arabic: 'نحن نوضّب الحقيبة.' },
      { german: 'Ihr packt die Tasche.', arabic: 'أنتم توضّبون الحقيبة.' },
      { german: 'Sie packen das Paket.', arabic: 'هم يوضّبون الطرد.' },
      { german: 'Man packt das Paket.', arabic: 'يوضّب المرء الطرد.' },
      { german: 'Sie packen das Paket.', arabic: 'يوضّب حضرتك الطرد.' },
      { german: 'Du packst das Paket.', arabic: 'أنت توضّب الطرد.' }
    ]
  },
  {
    id: 57,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'beantworten',
    arabic: 'يجيب على',
    sentences: [
      { german: 'Ich beantworte die Frage.', arabic: 'أجيب على السؤال.' },
      { german: 'Ich beantworte die Nachricht.', arabic: 'أردّ على الرسالة.' },
      { german: 'Ich beantworte die E-Mail.', arabic: 'أجيب على البريد الإلكتروني.' },
      { german: 'Ich beantworte den Brief.', arabic: 'أجيب على الرسالة.' },
      { german: 'Ich beantworte den Anruf.', arabic: 'أردّ على المكالمة.' },
      { german: 'Sie beantwortet die E-Mail.', arabic: 'هي تجيب على البريد الإلكتروني.' },
      { german: 'Sie beantwortet den Satz.', arabic: 'هي تجيب على الجملة.' },
      { german: 'Er beantwortet den Brief.', arabic: 'هو يجيب على الرسالة.' },
      { german: 'Er beantwortet den Test.', arabic: 'هو يجيب على الاختبار.' },
      { german: 'Wir beantworten die Frage.', arabic: 'نجيب على السؤال.' },
      { german: 'Wir beantworten den Brief.', arabic: 'نجيب على الرسالة.' },
      { german: 'Beantwortest du den Anruf?', arabic: 'هل تردّ على المكالمة؟' },
      { german: 'Beantwortest du die E-Mail?', arabic: 'هل تردّ على البريد الإلكتروني؟' },
      { german: 'Beantwortet ihr die Frage?', arabic: 'هل تجيبون على السؤال؟' },
      { german: 'Ihr beantwortet den Test.', arabic: 'أنتم تجيبون على الاختبار.' },
      { german: 'Sie beantworten die Fragen.', arabic: 'هم يجيبون على الأسئلة.' },
      { german: 'Sie beantworten die E-Mail.', arabic: 'هم يجيبون على البريد الإلكتروني.' },
      { german: 'Man beantwortet die Frage.', arabic: 'يجيب المرء على السؤال.' },
      { german: 'Es beantwortet den Punkt.', arabic: 'يجيب على النقطة.' },
      { german: 'Sie beantworten die Frage.', arabic: 'يجيب حضرتك على السؤال.' },
      { german: 'Du beantwortest die Frage.', arabic: 'أنت تجيب على السؤال.' },
      { german: 'Er beantwortet die Frage.', arabic: 'هو يجيب على السؤال.' },
      { german: 'Sie beantwortet die Frage.', arabic: 'هي تجيب على السؤال.' },
      { german: 'Es beantwortet die Frage.', arabic: 'يجيب على السؤال.' },
      { german: 'Wir beantworten die Nachricht.', arabic: 'نردّ على الرسالة.' },
      { german: 'Ihr beantwortet den Brief.', arabic: 'أنتم تجيبون على الرسالة.' },
      { german: 'Sie beantworten den Brief.', arabic: 'هم يجيبون على الرسالة.' },
      { german: 'Man beantwortet den Brief.', arabic: 'يجيب المرء على الرسالة.' },
      { german: 'Sie beantwortet den Brief.', arabic: 'يجيب حضرتك على الرسالة.' },
      { german: 'Du beantwortest den Brief.', arabic: 'أنت تجيب على الرسالة.' }
    ]
  },
  {
    id: 58,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'besprechen',
    arabic: 'يناقش / يبحث',
    sentences: [
      { german: 'Ich bespreche das Problem.', arabic: 'أناقش المشكلة.' },
      { german: 'Ich bespreche den Text.', arabic: 'أناقش النص.' },
      { german: 'Ich bespreche den Plan.', arabic: 'أناقش الخطة.' },
      { german: 'Ich bespreche den Vertrag.', arabic: 'أناقش العقد.' },
      { german: 'Ich bespreche die Aufgabe.', arabic: 'أناقش المهمة.' },
      { german: 'Wir besprechen den Plan.', arabic: 'نناقش الخطة.' },
      { german: 'Wir besprechen den Fall.', arabic: 'نحن نناقش الحالة.' },
      { german: 'Er bespricht den Vertrag.', arabic: 'هو يناقش العقد.' },
      { german: 'Er bespricht das Projekt.', arabic: 'هو يناقش المشروع.' },
      { german: 'Sie bespricht die Aufgabe.', arabic: 'هي تناقش المهمة.' },
      { german: 'Sie bespricht die Arbeit.', arabic: 'هي تناقش العمل.' },
      { german: 'Besprichst du den Termin?', arabic: 'هل تناقش الموعد؟' },
      { german: 'Besprichst du den Vorschlag?', arabic: 'هل تناقش الاقتراح؟' },
      { german: 'Besprecht ihr das Problem?', arabic: 'هل تناقشون المشكلة؟' },
      { german: 'Ihr besprecht den Plan.', arabic: 'أنتم تناقشون الخطة.' },
      { german: 'Sie besprechen das Projekt.', arabic: 'هم يناقشون المشروع.' },
      { german: 'Sie besprechen den Vertrag.', arabic: 'هم يناقشون العقد.' },
      { german: 'Man bespricht das Problem.', arabic: 'يناقش المرء المشكلة.' },
      { german: 'Es bespricht den Punkt.', arabic: 'يناقش النقطة.' },
      { german: 'Sie besprechen den Plan.', arabic: 'يناقش حضرتك الخطة.' },
      { german: 'Du besprichst das Problem.', arabic: 'أنت تناقش المشكلة.' },
      { german: 'Er bespricht den Plan.', arabic: 'هو يناقش الخطة.' },
      { german: 'Sie bespricht den Plan.', arabic: 'هي تناقش الخطة.' },
      { german: 'Es bespricht den Fall.', arabic: 'يناقش الحالة.' },
      { german: 'Wir besprechen das Problem.', arabic: 'نحن نناقش المشكلة.' },
      { german: 'Ihr besprecht den Vertrag.', arabic: 'أنتم تناقشون العقد.' },
      { german: 'Sie besprechen den Plan.', arabic: 'هم يناقشون الخطة.' },
      { german: 'Man bespricht den Vertrag.', arabic: 'يناقش المرء العقد.' },
      { german: 'Sie besprechen das Problem.', arabic: 'يناقش حضرتك المشكلة.' },
      { german: 'Du besprichst den Plan.', arabic: 'أنت تناقش الخطة.' }
    ]
  },
  {
    id: 59,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'planen',
    arabic: 'يخطط لـ',
    sentences: [
      { german: 'Ich plane den Urlaub.', arabic: 'أخطط للإجازة.' },
      { german: 'Ich plane die Woche.', arabic: 'أخطط للأسبوع.' },
      { german: 'Ich plane die Reise.', arabic: 'أخطط للرحلة.' },
      { german: 'Ich plane das Projekt.', arabic: 'أخطط للمشروع.' },
      { german: 'Ich plane den Tag.', arabic: 'أخطط لليوم.' },
      { german: 'Sie plant die Reise.', arabic: 'هي تخطط للرحلة.' },
      { german: 'Sie plant das Treffen.', arabic: 'هي تخطط للقاء.' },
      { german: 'Er plant das Projekt.', arabic: 'هو يخطط للمشروع.' },
      { german: 'Er plant den Kurs.', arabic: 'هو يخطط للدورة.' },
      { german: 'Wir planen den Tag.', arabic: 'نحن نخطط لليوم.' },
      { german: 'Wir planen die Feier.', arabic: 'نحن نخطط للحفل.' },
      { german: 'Planst du den Termin?', arabic: 'هل تخطط للموعد؟' },
      { german: 'Planst du den Weg?', arabic: 'هل تخطط للطريق؟' },
      { german: 'Plant ihr den Urlaub?', arabic: 'هل تخططون للإجازة؟' },
      { german: 'Ihr plant die Reise.', arabic: 'أنتم تخططون للرحلة.' },
      { german: 'Sie planen das Projekt.', arabic: 'هم يخططون للمشروع.' },
      { german: 'Sie planen die Feier.', arabic: 'هم يخططون للحفل.' },
      { german: 'Man plant den Tag.', arabic: 'يخطط المرء لليوم.' },
      { german: 'Es plant den Ablauf.', arabic: 'يخطط للتسلسل.' },
      { german: 'Sie planen den Urlaub.', arabic: 'يخطط حضرتك للإجازة.' },
      { german: 'Du planst den Urlaub.', arabic: 'أنت تخطط للإجازة.' },
      { german: 'Er plant den Tag.', arabic: 'هو يخطط لليوم.' },
      { german: 'Sie plant den Urlaub.', arabic: 'هي تخطط للإجازة.' },
      { german: 'Es plant den Weg.', arabic: 'يخطط للطريق.' },
      { german: 'Wir planen den Urlaub.', arabic: 'نحن نخطط للإجازة.' },
      { german: 'Ihr plant den Tag.', arabic: 'أنتم تخططون لليوم.' },
      { german: 'Sie planen den Urlaub.', arabic: 'هم يخططون للإجازة.' },
      { german: 'Man plant den Urlaub.', arabic: 'يخطط المرء للإجازة.' },
      { german: 'Sie planen den Tag.', arabic: 'يخطط حضرتك لليوم.' },
      { german: 'Du planst den Tag.', arabic: 'أنت تخطط لليوم.' }
    ]
  },
  {
    id: 60,
    categoryNum: 3,
    categoryTitle: 'أفعال إضافية تعمل أكوزاتيف فقط (Zusätzliche Akkusativ-Verben)',
    german: 'organisieren',
    arabic: 'ينظّم',
    sentences: [
      { german: 'Ich organisiere das Treffen.', arabic: 'أُنظّم اللقاء.' },
      { german: 'Ich organisiere die Reise.', arabic: 'أُنظّم الرحلة.' },
      { german: 'Ich organisiere die Feier.', arabic: 'أُنظّم الحفل.' },
      { german: 'Ich organisiere die Arbeit.', arabic: 'أُنظّم العمل.' },
      { german: 'Ich organisiere den Kurs.', arabic: 'أُنظّم الدورة.' },
      { german: 'Sie organisiert die Feier.', arabic: 'هي تنظّم الحفل.' },
      { german: 'Sie organisiert das Büro.', arabic: 'هي تنظّم المكتب.' },
      { german: 'Er organisiert die Arbeit.', arabic: 'هو ينظّم العمل.' },
      { german: 'Er organisiert den Tag.', arabic: 'هو ينظّم اليوم.' },
      { german: 'Wir organisieren den Kurs.', arabic: 'نحن ننظّم الدورة.' },
      { german: 'Wir organisieren den Transport.', arabic: 'نحن ننظّم النقل.' },
      { german: 'Organisierst du den Termin?', arabic: 'هل تنظّم الموعد؟' },
      { german: 'Organisierst du das Fest?', arabic: 'هل تنظّم الاحتفال؟' },
      { german: 'Organisiert ihr das Treffen?', arabic: 'هل تنظّمون اللقاء؟' },
      { german: 'Ihr organisiert die Reise.', arabic: 'أنتم تنظّمون الرحلة.' },
      { german: 'Sie organisieren die Feier.', arabic: 'هم ينظّمون الحفل.' },
      { german: 'Sie organisieren den Transport.', arabic: 'هم ينظّمون النقل.' },
      { german: 'Man organisiert das Treffen.', arabic: 'ينظّم المرء اللقاء.' },
      { german: 'Es organisiert den Ablauf.', arabic: 'ينظّم التسلسل.' },
      { german: 'Sie organisieren das Treffen.', arabic: 'ينظّم حضرتك اللقاء.' },
      { german: 'Du organisierst das Treffen.', arabic: 'أنت تنظّم اللقاء.' },
      { german: 'Er organisiert die Reise.', arabic: 'هو ينظّم الرحلة.' },
      { german: 'Sie organisiert das Treffen.', arabic: 'هي تنظّم اللقاء.' },
      { german: 'Es organisiert den Plan.', arabic: 'ينظّم الخطة.' },
      { german: 'Wir organisieren das Treffen.', arabic: 'نحن ننظّم اللقاء.' },
      { german: 'Ihr organisiert die Feier.', arabic: 'أنتم تنظّمون الحفل.' },
      { german: 'Sie organisieren das Treffen.', arabic: 'هم ينظّمون اللقاء.' },
      { german: 'Man organisiert die Reise.', arabic: 'ينظّم المرء الرحلة.' },
      { german: 'Sie organisieren die Reise.', arabic: 'ينظّم حضرتك الرحلة.' },
      { german: 'Du organisierst die Reise.', arabic: 'أنت تنظّم الرحلة.' }
    ]
  }
];

const akkusativConversionsData = [
  // الأدوات المعرفة
  { type: 'أداة المعرفة (مذكر)', nominativ: 'der', akkusativ: 'den' },
  { type: 'أداة المعرفة (محايد)', nominativ: 'das', akkusativ: 'das' },
  { type: 'أداة المعرفة (مؤنث)', nominativ: 'die', akkusativ: 'die' },
  { type: 'أداة المعرفة (جمع)', nominativ: 'die', akkusativ: 'die' },

  // أدوات النكرة
  { type: 'أداة النكرة (مذكر)', nominativ: 'ein', akkusativ: 'einen' },
  { type: 'أداة النكرة (محايد)', nominativ: 'ein', akkusativ: 'ein' },
  { type: 'أداة النكرة (مؤنث)', nominativ: 'eine', akkusativ: 'eine' },

  // أدوات النفي
  { type: 'أداة النفي (مذكر)', nominativ: 'kein', akkusativ: 'keinen' },
  { type: 'أداة النفي (محايد)', nominativ: 'kein', akkusativ: 'kein' },
  { type: 'أداة النفي (مؤنث)', nominativ: 'keine', akkusativ: 'keine' },
  { type: 'أداة النفي (جمع)', nominativ: 'keine', akkusativ: 'keine' },

  // الضمائر الشخصية
  { type: 'ضمير شخصي (أنا)', nominativ: 'ich', akkusativ: 'mich' },
  { type: 'ضمير شخصي (أنت)', nominativ: 'du', akkusativ: 'dich' },
  { type: 'ضمير شخصي (هو)', nominativ: 'er', akkusativ: 'ihn' },
  { type: 'ضمير شخصي (هي)', nominativ: 'sie', akkusativ: 'sie' },
  { type: 'ضمير شخصي (محايد)', nominativ: 'es', akkusativ: 'es' },
  { type: 'ضمير شخصي (نحن)', nominativ: 'wir', akkusativ: 'uns' },
  { type: 'ضمير شخصي (أنتم)', nominativ: 'ihr', akkusativ: 'euch' },
  { type: 'ضمير شخصي (هم)', nominativ: 'sie', akkusativ: 'sie' },
  { type: 'ضمير شخصي (احترام)', nominativ: 'Sie', akkusativ: 'Sie' },

  // أدوات الملكية (mein)
  { type: 'ملكية (مذكر)', nominativ: 'mein', akkusativ: 'meinen' },
  { type: 'ملكية (محايد)', nominativ: 'mein', akkusativ: 'mein' },
  { type: 'ملكية (مؤنث)', nominativ: 'meine', akkusativ: 'meine' },
  { type: 'ملكية (جمع)', nominativ: 'meine', akkusativ: 'meine' },

  // أداة الاستفهام
  { type: 'أداة استفهام (عاقل)', nominativ: 'wer?', akkusativ: 'wen?' }
];

const merkeNotesData = [
  {
    id: 1,
    pageRef: '01',
    german: 'Wen oder was? Akkusativ: nur Maskulin ändert sich (der den, ein einen, kein keinen, mein meinen)',
    arabic: 'ملاحظة: في الأكوزاتيف نسأل بـ Wen؟ للعاقل أو Was؟ لغير العاقل، ويتغير المذكر فقط'
  },
  {
    id: 2,
    pageRef: '02',
    german: 'ich mich, du dich, er ihn, sie sie, es es, wir uns, ihr euch, sie sie, Sie Sie',
    arabic: 'ملاحظة: الضمائر الشخصية في حالة الأكوزاتيف'
  },
  {
    id: 3,
    pageRef: '03',
    german: 'Die meisten Verben im Deutschen verlangen den Akkusativ.',
    arabic: 'ملاحظة: أغلب الأفعال في اللغة الألمانية تأتي مع مفعول به في حالة الأكوزاتيف'
  }
];

function SentenceRowItem({ sentence, speakGerman, renderColoredSentence }) {
  const rowRef = useRef(null);
  const arabicRef = useRef(null);
  const germanRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const checkWrap = () => {
      if (!rowRef.current || !arabicRef.current || !germanRef.current) return;
      const arabicHeight = arabicRef.current.offsetHeight;
      const germanHeight = germanRef.current.offsetHeight;
      const rowWidth = rowRef.current.clientWidth;
      const arabicWidth = arabicRef.current.scrollWidth;
      const germanWidth = germanRef.current.scrollWidth;

      const isWrapped =
        arabicHeight > 36 ||
        germanHeight > 36 ||
        arabicWidth + germanWidth + 34 > rowWidth;

      setStacked(isWrapped);
    };

    checkWrap();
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

function NoteRowItem({ note, speakGerman, renderColoredSentence }) {
  const rowRef = useRef(null);
  const arabicRef = useRef(null);
  const germanRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const checkWrap = () => {
      if (!rowRef.current || !arabicRef.current || !germanRef.current) return;
      const arabicHeight = arabicRef.current.offsetHeight;
      const germanHeight = germanRef.current.offsetHeight;
      const rowWidth = rowRef.current.clientWidth;
      const arabicWidth = arabicRef.current.scrollWidth;
      const germanWidth = germanRef.current.scrollWidth;

      const isWrapped =
        arabicHeight > 36 ||
        germanHeight > 36 ||
        arabicWidth + germanWidth + 34 > rowWidth;

      setStacked(isWrapped);
    };

    checkWrap();
    window.addEventListener('resize', checkWrap);
    return () => window.removeEventListener('resize', checkWrap);
  }, [note.arabic, note.german]);

  return (
    <div
      ref={rowRef}
      className={`sentence-row ${stacked ? 'is-stacked' : ''}`}
      onClick={() => speakGerman(note.german)}
    >
      <div ref={arabicRef} className="sentence-arabic">
        {note.arabic}
      </div>
      <div ref={germanRef} className="sentence-german">
        {renderColoredSentence(note.german)}
      </div>
    </div>
  );
}

export default function AkkusativVerbenPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // دالة تشغيل الصوت عبر متصفح الويب
  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredAkkusativWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (
      parts.length > 0 &&
      ['den', 'einen', 'keinen', 'meinen', 'seinen', 'deinen', 'mich', 'dich', 'ihn', 'wen'].includes(
        parts[0].toLowerCase()
      )
    ) {
      return (
        <span>
          <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          {parts.slice(1).join(' ')}
        </span>
      );
    }
    return <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const akkusativMarkers = [
      'den', 'einen', 'keinen', 'meinen', 'seinen', 'deinen',
      'mich', 'dich', 'ihn', 'wen', 'was', 'akkusativ', 'akkusativobjekt',
      'das'
    ];
    return sentenceStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|]/g, '').toLowerCase();
      if (akkusativMarkers.includes(clean)) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = akkusativVerbenData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sentences.some(
        (s) =>
          s.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.arabic.includes(searchTerm)
      )
  );

  const filteredNotes = merkeNotesData.filter(
    (n) =>
      n.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.arabic.includes(searchTerm) ||
      n.pageRef.includes(searchTerm)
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
        .conversion-table-wrapper {
          width: 90%;
          max-width: 90%;
          margin: 0 auto 28px auto;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 12px 10px;
          box-sizing: border-box;
          overflow-x: auto;
        }
        .conversion-table-title {
          text-align: center;
          font-size: 0.96rem;
          font-weight: 900;
          color: #00bfff;
          margin-bottom: 10px;
        }
        .conversion-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.78rem;
        }
        .conversion-table th,
        .conversion-table td {
          border: 1px dashed rgba(148, 163, 184, 0.55);
          padding: 6px 6px;
          vertical-align: middle;
        }
        .conversion-table th {
          font-weight: 900;
          color: #00bfff;
          text-align: center;
        }
        .conversion-type-cell {
          text-align: right;
          font-weight: 800;
          line-height: 1.35;
        }
        .conversion-ltr-cell {
          direction: ltr;
          text-align: center;
          font-weight: 700;
          white-space: nowrap;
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
          margin-bottom:15px;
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
          flex-direction: row-reverse;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
          direction: ltr;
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
          order: 1;
          width: 100%;
          text-align: right;
        }
        .sentence-row.is-stacked .sentence-german {
          order: 2;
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
          border-radius:30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
        }
        .merke-section {
          width: 90%;
          max-width: 90%;
          margin: 35px auto 0 auto;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 20px 16px;
          box-sizing: border-box;
        }
        .merke-title {
          text-align: center;
          font-size: 1.05rem;
          font-weight: 900;
          color: #00bfff;
          margin-bottom: 16px;
        }
        .merke-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
      `}
      </style>

      <h1 className="page-title">أفعال الأكوزاتيف فقط (Verben mit Akkusativ)</h1>

      {/* حقل البحث */}
      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن فعل أو جملة أو ملاحظة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* جدول مقارنة النوماتيف مع الأكوزاتيف */}
      <div className="conversion-table-wrapper">
        <div className="conversion-table-title">مقارنة التحويل: النوماتيف مقابل الأكوزاتيف</div>
        <table className="conversion-table">
          <thead>
            <tr>
              <th>الحالة</th>
              <th>النوماتيف</th>
              <th>الأكوزاتيف</th>
            </tr>
          </thead>
          <tbody>
            {akkusativConversionsData.map((row, idx) => (
              <tr key={idx}>
                <td className="conversion-type-cell">{row.type}</td>
                <td className="conversion-ltr-cell" onClick={() => speakGerman(row.nominativ)}>
                  {row.nominativ}
                </td>
                <td className="conversion-ltr-cell" onClick={() => speakGerman(row.akkusativ)}>
                  {renderColoredSentence(row.akkusativ)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* حاوية الكروت */}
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
                {/* رقم الكارت */}
                <div className="item-number">{item.id}</div>

                {/* علامة السماعة في المنتصف من فوق وباصة شمال بحجم 24px */}
                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                {/* الكلمات */}
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredAkkusativWord(item.german)}</div>
                </div>

                {/* الجمل الخاصة بالكلمة عند فتحها */}
                {isOpen && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <SentenceRowItem
                        key={idx}
                        sentence={s}
                        speakGerman={speakGerman}
                        renderColoredSentence={renderColoredSentence}
                      />
                    ))}
                  </div>
                )}

                {/* زر إظهار / إخفاء الجمل */}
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

      {/* الملاحظات في آخر الصفحة بالترتيب */}
      {filteredNotes.length > 0 && (
        <div className="merke-section">
          <div className="merke-title">ملاحظات نهاية الصفحات (Merke) بالترتيب</div>
          <div className="merke-list">
            {filteredNotes.map((note) => (
              <NoteRowItem
                key={note.id}
                note={note}
                speakGerman={speakGerman}
                renderColoredSentence={renderColoredSentence}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}