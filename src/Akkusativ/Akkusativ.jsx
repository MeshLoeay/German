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
      { german: 'Er hat einen neuen Wagen.', arabic: 'هو يملك سيارة جديدة.' },
      { german: 'Sie hat einen Termin.', arabic: 'لديها موعد.' },
      { german: 'Wir haben einen Plan.', arabic: 'لدينا خطة.' },
      { german: 'Hast du einen Stift?', arabic: 'هل لديك قلم؟' },
      { german: 'Ich habe einen Hund.', arabic: 'لدي كلب.' },
      { german: 'Er hat einen Schlüssel.', arabic: 'لديه مفتاح.' },
      { german: 'Sie hat eine Frage.', arabic: 'لديها سؤال.' },
      { german: 'Wir haben ein Problem.', arabic: 'لدينا مشكلة.' },
      { german: 'Habt ihr einen Tisch?', arabic: 'هل لديكم طاولة؟' }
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
      { german: 'Sie braucht einen Stift.', arabic: 'هي تحتاج إلى قلم.' },
      { german: 'Er braucht einen Schlüssel.', arabic: 'هو يحتاج إلى مفتاح.' },
      { german: 'Wir brauchen einen Tisch.', arabic: 'نحن نحتاج إلى طاولة.' },
      { german: 'Brauchst du den Computer?', arabic: 'هل تحتاج الحاسوب؟' },
      { german: 'Ich brauche einen Kaffee.', arabic: 'أحتاج إلى قهوة.' },
      { german: 'Er braucht einen Arzt.', arabic: 'هو يحتاج إلى طبيب.' },
      { german: 'Sie braucht eine Pause.', arabic: 'هي تحتاج إلى استراحة.' },
      { german: 'Wir brauchen den Wagen.', arabic: 'نحن نحتاج السيارة.' },
      { german: 'Braucht ihr ein Ticket?', arabic: 'هل تحتاجون تذكرة؟' }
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
      { german: 'Er kauft einen Kaffee.', arabic: 'هو يشتري قهوة.' },
      { german: 'Sie kauft einen Mantel.', arabic: 'هي تشتري معطفًا.' },
      { german: 'Wir kaufen den Kuchen.', arabic: 'نحن نشتري الكعكة.' },
      { german: 'Kauft ihr einen Tisch?', arabic: 'هل تشترون طاولة؟' },
      { german: 'Ich kaufe einen Apfel.', arabic: 'أشتري تفاحة.' },
      { german: 'Er kauft das Buch.', arabic: 'هو يشتري الكتاب.' },
      { german: 'Sie kauft eine Tasche.', arabic: 'هي تشتري حقيبة.' },
      { german: 'Wir kaufen den Computer.', arabic: 'نحن نشتري الحاسوب.' },
      { german: 'Kaufst du den Schrank?', arabic: 'هل تشتري الخزانة؟' }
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
      { german: 'Er sucht seinen Job.', arabic: 'هو يبحث عن وظيفته.' },
      { german: 'Sie sucht den Schlüssel.', arabic: 'هي تبحث عن المفتاح.' },
      { german: 'Wir suchen den Weg.', arabic: 'نحن نبحث عن الطريق.' },
      { german: 'Suchst du einen Platz?', arabic: 'هل تبحث عن مكان؟' },
      { german: 'Ich suche meinen Stift.', arabic: 'أبحث عن قلمي.' },
      { german: 'Er sucht den Bahnhof.', arabic: 'هو يبحث عن محطة القطار.' },
      { german: 'Sie sucht eine Arbeit.', arabic: 'هي تبحث عن عمل.' },
      { german: 'Wir suchen den Ausgang.', arabic: 'نحن نبحث عن المخرج.' },
      { german: 'Suchst du das Handy?', arabic: 'هل تبحث عن الهاتف؟' }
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
      { german: 'Er findet den Fehler.', arabic: 'هو يجد الخطأ.' },
      { german: 'Sie findet den Weg.', arabic: 'هي تجد الطريق.' },
      { german: 'Wir finden einen Parkplatz.', arabic: 'نحن نجد موقف سيارات.' },
      { german: 'Findest du die Lösung?', arabic: 'هل تجد الحل؟' },
      { german: 'Ich finde das Buch.', arabic: 'أجد الكتاب.' },
      { german: 'Er findet einen Job.', arabic: 'هو يجد وظيفة.' },
      { german: 'Sie findet die Tasche.', arabic: 'هي تجد الحقيبة.' },
      { german: 'Wir finden den Eingang.', arabic: 'نحن نجد المدخل.' },
      { german: 'Findest du den Stift?', arabic: 'هل تجد القلم؟' }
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
      { german: 'Du siehst einen Vogel.', arabic: 'أنت ترى طائرًا.' },
      { german: 'Er sieht den Bus.', arabic: 'هو يرى الحافلة.' },
      { german: 'Wir sehen den Lehrer.', arabic: 'نحن نرى المعلم.' },
      { german: 'Siehst du den Hund?', arabic: 'هل ترى الكلب؟' },
      { german: 'Ich sehe dich.', arabic: 'أنا أراك.' },
      { german: 'Er sieht das Auto.', arabic: 'هو يرى السيارة.' },
      { german: 'Sie sieht den Baum.', arabic: 'هي ترى الشجرة.' },
      { german: 'Wir sehen den Zug.', arabic: 'نحن نرى القطار.' },
      { german: 'Siehst du den Mann?', arabic: 'هل ترى الرجل؟' }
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
      { german: 'Er hört den Lehrer.', arabic: 'هو يسمع المعلم.' },
      { german: 'Sie hört einen Ton.', arabic: 'هي تسمع صوتًا.' },
      { german: 'Wir hören den Wecker.', arabic: 'نحن نسمع المنبه.' },
      { german: 'Hörst du mich?', arabic: 'هل تسمعني؟' },
      { german: 'Ich höre das Lied.', arabic: 'أستمع إلى الأغنية.' },
      { german: 'Er hört den Vogel.', arabic: 'هو يسمع الطائر.' },
      { german: 'Sie hört die Nachricht.', arabic: 'هي تسمع الخبر.' },
      { german: 'Wir hören den Arzt.', arabic: 'نحن نسمع الطبيب.' },
      { german: 'Hörst du den Motor?', arabic: 'هل تسمع المحرك؟' }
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
      { german: 'Sie liest die Zeitung.', arabic: 'هي تقرأ الجريدة.' },
      { german: 'Er liest den Text.', arabic: 'هو يقرأ النص.' },
      { german: 'Wir lesen einen Brief.', arabic: 'نحن نقرأ رسالة.' },
      { german: 'Liest du den Bericht?', arabic: 'هل تقرأ التقرير؟' },
      { german: 'Ich lese den Satz.', arabic: 'أقرأ الجملة.' },
      { german: 'Er liest das Magazin.', arabic: 'هو يقرأ المجلة.' },
      { german: 'Sie liest die E-Mail.', arabic: 'هي تقرأ البريد الإلكتروني.' },
      { german: 'Wir lesen den Artikel.', arabic: 'نحن نقرأ المقال.' },
      { german: 'Liest du den Roman?', arabic: 'هل تقرأ الرواية؟' }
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
      { german: 'Er schreibt eine E-Mail.', arabic: 'هو يكتب بريدًا إلكترونيًا.' },
      { german: 'Sie schreibt den Namen.', arabic: 'هي تكتب الاسم.' },
      { german: 'Wir schreiben einen Text.', arabic: 'نحن نكتب نصًا.' },
      { german: 'Schreibst du eine Notiz?', arabic: 'هل تكتب ملاحظة؟' },
      { german: 'Ich schreibe den Satz.', arabic: 'أكتب الجملة.' },
      { german: 'Er schreibt den Bericht.', arabic: 'هو يكتب التقرير.' },
      { german: 'Sie schreibt die Adresse.', arabic: 'هي تكتب العنوان.' },
      { german: 'Wir schreiben einen Plan.', arabic: 'نحن نكتب خطة.' },
      { german: 'Schreibst du den Test?', arabic: 'هل تكتب الاختبار؟' }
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
      { german: 'Du lernst die Wörter.', arabic: 'أنت تتعلم الكلمات.' },
      { german: 'Sie lernt den Beruf.', arabic: 'هي تتعلم المهنة.' },
      { german: 'Er lernt einen neuen Job.', arabic: 'هو يتعلم وظيفة جديدة.' },
      { german: 'Wir lernen die Grammatik.', arabic: 'نحن نتعلم القواعد.' },
      { german: 'Ich lerne die Sprache.', arabic: 'أتعلم اللغة.' },
      { german: 'Er lernt den Dialog.', arabic: 'هو يتعلم الحوار.' },
      { german: 'Sie lernt die Regel.', arabic: 'هي تتعلم القاعدة.' },
      { german: 'Wir lernen den Satz.', arabic: 'نحن نتعلم الجملة.' },
      { german: 'Lernst du das Verb?', arabic: 'هل تتعلم الفعل؟' }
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
      { german: 'Er isst das Brot.', arabic: 'هو يأكل الخبز.' },
      { german: 'Sie isst einen Kuchen.', arabic: 'هي تأكل كعكة.' },
      { german: 'Wir essen eine Suppe.', arabic: 'نحن نأكل حساءً.' },
      { german: 'Isst du den Fisch?', arabic: 'هل تأكل السمك؟' },
      { german: 'Ich esse den Käse.', arabic: 'آكل الجبن.' },
      { german: 'Er isst einen Salat.', arabic: 'هو يأكل سلطة.' },
      { german: 'Sie isst eine Banane.', arabic: 'هي تأكل موزة.' },
      { german: 'Wir essen das Fleisch.', arabic: 'نحن نأكل اللحم.' },
      { german: 'Isst du den Reis?', arabic: 'هل تأكل الأرز؟' }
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
      { german: 'Sie trinkt einen Tee.', arabic: 'هي تشرب شايًا.' },
      { german: 'Er trinkt den Kaffee.', arabic: 'هو يشرب القهوة.' },
      { german: 'Wir trinken einen Saft.', arabic: 'نحن نشرب عصيرًا.' },
      { german: 'Trinkst du die Milch?', arabic: 'هل تشرب الحليب؟' },
      { german: 'Ich trinke einen Kakao.', arabic: 'أشرب كاكاو.' },
      { german: 'Er trinkt das Wasser.', arabic: 'هو يشرب الماء.' },
      { german: 'Sie trinkt eine Cola.', arabic: 'هي تشرب كولا.' },
      { german: 'Wir trinken den Tee.', arabic: 'نحن نشرب الشاي.' },
      { german: 'Trinkst du den Saft?', arabic: 'هل تشرب العصير؟' }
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
      { german: 'Er kocht das Essen.', arabic: 'هو يطبخ الطعام.' },
      { german: 'Sie kocht den Reis.', arabic: 'هي تطبخ الأرز.' },
      { german: 'Wir kochen die Nudeln.', arabic: 'نحن نطبخ المعكرونة.' },
      { german: 'Kochst du das Fleisch?', arabic: 'هل تطبخ اللحم؟' },
      { german: 'Ich koche den Kaffee.', arabic: 'أُحضّر القهوة.' },
      { german: 'Er kocht das Gemüse.', arabic: 'هو يطبخ الخضار.' },
      { german: 'Sie kocht einen Tee.', arabic: 'هي تُحضّر شايًا.' },
      { german: 'Wir kochen den Fisch.', arabic: 'نحن نطبخ السمك.' },
      { german: 'Kochst du die Kartoffeln?', arabic: 'هل تطبخ البطاطس؟' }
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
      { german: 'Sie bestellt einen Kaffee.', arabic: 'هي تطلب قهوة.' },
      { german: 'Er bestellt das Essen.', arabic: 'هو يطلب الطعام.' },
      { german: 'Wir bestellen ein Taxi.', arabic: 'نحن نطلب سيارة أجرة.' },
      { german: 'Bestellst du den Kuchen?', arabic: 'هل تطلب الكعكة؟' },
      { german: 'Ich bestelle einen Salat.', arabic: 'أطلب سلطة.' },
      { german: 'Er bestellt das Buch.', arabic: 'هو يطلب الكتاب.' },
      { german: 'Sie bestellt einen Tee.', arabic: 'هي تطلب شايًا.' },
      { german: 'Wir bestellen den Tisch.', arabic: 'نحن نحجز الطاولة.' },
      { german: 'Bestellst du den Saft?', arabic: 'هل تطلب العصير؟' }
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
      { german: 'Er bezahlt den Kaffee.', arabic: 'هو يدفع ثمن القهوة.' },
      { german: 'Sie bezahlt das Ticket.', arabic: 'هي تدفع ثمن التذكرة.' },
      { german: 'Wir bezahlen den Preis.', arabic: 'نحن ندفع السعر.' },
      { german: 'Bezahlst du die Miete?', arabic: 'هل تدفع الإيجار؟' },
      { german: 'Ich bezahle den Kurs.', arabic: 'أدفع رسوم الدورة.' },
      { german: 'Er bezahlt das Essen.', arabic: 'هو يدفع ثمن الطعام.' },
      { german: 'Sie bezahlt den Arzt.', arabic: 'هي تدفع للطبيب.' },
      { german: 'Wir bezahlen das Taxi.', arabic: 'نحن ندفع ثمن التاكسي.' },
      { german: 'Bezahlst du den Kuchen?', arabic: 'هل تدفع ثمن الكعكة؟' }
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
      { german: 'Er besucht den Freund.', arabic: 'هو يزور الصديق.' },
      { german: 'Sie besucht die Großmutter.', arabic: 'هي تزور الجدة.' },
      { german: 'Wir besuchen den Arzt.', arabic: 'نحن نزور الطبيب.' },
      { german: 'Besuchst du deinen Bruder?', arabic: 'هل تزور أخاك؟' },
      { german: 'Ich besuche den Kurs.', arabic: 'أحضر / أزور الدورة.' },
      { german: 'Er besucht das Museum.', arabic: 'هو يزور المتحف.' },
      { german: 'Sie besucht ihren Onkel.', arabic: 'هي تزور عمها / خالها.' },
      { german: 'Wir besuchen die Stadt.', arabic: 'نحن نزور المدينة.' },
      { german: 'Besuchst du mich?', arabic: 'هل تزورني؟' }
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
      { german: 'Sie trifft die Kollegin.', arabic: 'هي تلتقي بالزميلة.' },
      { german: 'Er trifft den Chef.', arabic: 'هو يلتقي بالمدير.' },
      { german: 'Wir treffen den Lehrer.', arabic: 'نحن نلتقي بالمعلم.' },
      { german: 'Triffst du deinen Nachbarn?', arabic: 'هل تلتقي بجارك؟' },
      { german: 'Ich treffe ihn.', arabic: 'أنا ألتقي به.' },
      { german: 'Er trifft seinen Bruder.', arabic: 'هو يلتقي بأخيه.' },
      { german: 'Sie trifft eine Freundin.', arabic: 'هي تلتقي بصديقة.' },
      { german: 'Wir treffen den Kunden.', arabic: 'نحن نلتقي بالزبون.' },
      { german: 'Triffst du den Arzt?', arabic: 'هل تقابل الطبيب؟' }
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
      { german: 'Kennst du diesen Mann?', arabic: 'هل تعرف هذا الرجل؟' },
      { german: 'Er kennt den Weg.', arabic: 'هو يعرف الطريق.' },
      { german: 'Sie kennt die Antwort.', arabic: 'هي تعرف الإجابة.' },
      { german: 'Wir kennen den Chef.', arabic: 'نحن نعرف المدير.' },
      { german: 'Ich kenne den Lehrer.', arabic: 'أنا أعرف المعلم.' },
      { german: 'Er kennt das Buch.', arabic: 'هو يعرف الكتاب.' },
      { german: 'Sie kennt meinen Bruder.', arabic: 'هي تعرف أخي.' },
      { german: 'Wir kennen die Stadt.', arabic: 'نحن نعرف المدينة.' },
      { german: 'Kennst du den Film?', arabic: 'هل تعرف الفيلم؟' }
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
      { german: 'Er liebt seine Arbeit.', arabic: 'هو يحب عمله.' },
      { german: 'Sie liebt ihren Beruf.', arabic: 'هي تحب مهنتها.' },
      { german: 'Wir lieben den Sommer.', arabic: 'نحن نحب الصيف.' },
      { german: 'Liebst du deinen Job?', arabic: 'هل تحب وظيفتك؟' },
      { german: 'Ich liebe dich.', arabic: 'أنا أحبك.' },
      { german: 'Er liebt seinen Hund.', arabic: 'هو يحب كلبه.' },
      { german: 'Sie liebt das Leben.', arabic: 'هي تحب الحياة.' },
      { german: 'Wir lieben den Sport.', arabic: 'نحن نحب الرياضة.' },
      { german: 'Liebst du diesen Ort?', arabic: 'هل تحب هذا المكان؟' }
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
      { german: 'Er mag den Kaffee.', arabic: 'هو يحب القهوة.' },
      { german: 'Sie mag den Film.', arabic: 'هي تحب الفيلم.' },
      { german: 'Wir mögen den Lehrer.', arabic: 'نحن نحب المعلم.' },
      { german: 'Magst du diesen Kuchen?', arabic: 'هل تحب هذه الكعكة؟' },
      { german: 'Ich mag dich.', arabic: 'أنا معجب بك / أحبك.' },
      { german: 'Er mag den Hund.', arabic: 'هو يحب الكلب.' },
      { german: 'Sie mag die Musik.', arabic: 'هي تحب الموسيقى.' },
      { german: 'Wir mögen das Wetter.', arabic: 'نحن نحب الطقس.' },
      { german: 'Magst du den Tee?', arabic: 'هل تحب الشاي؟' }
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
      { german: 'Sie fragt eine Frage.', arabic: 'هي تسأل سؤالًا.' },
      { german: 'Er fragt den Chef.', arabic: 'هو يسأل المدير.' },
      { german: 'Wir fragen den Mitarbeiter.', arabic: 'نحن نسأل الموظف.' },
      { german: 'Fragst du den Arzt?', arabic: 'هل تسأل الطبيب؟' },
      { german: 'Ich frage meinen Freund.', arabic: 'أسأل صديقي.' },
      { german: 'Er fragt den Nachbarn.', arabic: 'هو يسأل الجار.' },
      { german: 'Sie fragt die Kollegin.', arabic: 'هي تسأل الزميلة.' },
      { german: 'Wir fragen den Polizisten.', arabic: 'نحن نسأل الشرطي.' },
      { german: 'Fragst du mich?', arabic: 'هل تسألني؟' }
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
      { german: 'Er ruft die Mutter an.', arabic: 'هو يتصل بالأم.' },
      { german: 'Sie ruft den Arzt an.', arabic: 'هي تتصل بالطبيب.' },
      { german: 'Ich rufe dich an.', arabic: 'أتصل بك.' },
      { german: 'Rufst du den Kunden an?', arabic: 'هل تتصل بالزبون؟' },
      { german: 'Er ruft seinen Freund an.', arabic: 'هو يتصل بصديقه.' },
      { german: 'Sie ruft den Lehrer an.', arabic: 'هي تتصل بالمعلم.' },
      { german: 'Wir rufen den Techniker an.', arabic: 'نحن نتصل بالفني.' },
      { german: 'Ich rufe meinen Bruder an.', arabic: 'أتصل بأخي.' },
      { german: 'Rufst du ihn an?', arabic: 'هل تتصل به؟' }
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
      { german: 'Der Chef informiert das Team.', arabic: 'المدير يُعلم الفريق.' },
      { german: 'Sie informiert den Kunden.', arabic: 'هي تُخبر العميل.' },
      { german: 'Wir informieren den Leiter.', arabic: 'نحن نُخبر المسؤول.' },
      { german: 'Informierst du mich?', arabic: 'هل تُخبرني؟' },
      { german: 'Ich informiere den Arzt.', arabic: 'أُخبر الطبيب.' },
      { german: 'Er informiert seinen Chef.', arabic: 'هو يُخبر مديره.' },
      { german: 'Sie informiert die Eltern.', arabic: 'هي تُخبر الوالدين.' },
      { german: 'Wir informieren den Gast.', arabic: 'نحن نُخبر الضيف.' },
      { german: 'Informierst du ihn?', arabic: 'هل تُخبره؟' }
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
      { german: 'Sie lädt den Gast ein.', arabic: 'هي تدعو الضيف.' },
      { german: 'Er lädt den Kollegen ein.', arabic: 'هو يدعو الزميل.' },
      { german: 'Wir laden den Nachbarn ein.', arabic: 'نحن ندعو الجار.' },
      { german: 'Lädst du ihn ein?', arabic: 'هل تدعوه؟' },
      { german: 'Ich lade meinen Bruder ein.', arabic: 'أدعو أخي.' },
      { german: 'Er lädt die Familie ein.', arabic: 'هو يدعو العائلة.' },
      { german: 'Sie lädt den Chef ein.', arabic: 'هي تدعو المدير.' },
      { german: 'Wir laden dich ein.', arabic: 'نحن ندعوك.' },
      { german: 'Lädst du deinen Freund ein?', arabic: 'هل تدعو صديقك؟' }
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
      { german: 'Wir begrüßen die neuen Kollegen.', arabic: 'نرحّب بالزملاء الجدد.' },
      { german: 'Er begrüßt den Chef.', arabic: 'هو يحيي المدير.' },
      { german: 'Sie begrüßt den Besucher.', arabic: 'هي ترحّب بالزائر.' },
      { german: 'Begrüßt du den Kunden?', arabic: 'هل ترحّب بالزبون؟' },
      { german: 'Ich begrüße meinen Freund.', arabic: 'أُحيي صديقي.' },
      { german: 'Er begrüßt den Lehrer.', arabic: 'هو يحيي المعلم.' },
      { german: 'Sie begrüßt die Chefin.', arabic: 'هي ترحّب بالمديرة.' },
      { german: 'Wir begrüßen dich.', arabic: 'نحن نرحّب بك.' },
      { german: 'Begrüßt du den Nachbarn?', arabic: 'هل تحيي الجار؟' }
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
      { german: 'Er öffnet das Fenster.', arabic: 'هو يفتح النافذة.' },
      { german: 'Sie öffnet den Brief.', arabic: 'هي تفتح الرسالة.' },
      { german: 'Wir öffnen das Paket.', arabic: 'نحن نفتح الطرد.' },
      { german: 'Öffnest du die Tür?', arabic: 'هل تفتح الباب؟' },
      { german: 'Ich öffne das Buch.', arabic: 'أفتح الكتاب.' },
      { german: 'Er öffnet den Schrank.', arabic: 'هو يفتح الخزانة.' },
      { german: 'Sie öffnet die Tasche.', arabic: 'هي تفتح الحقيبة.' },
      { german: 'Wir öffnen den Karton.', arabic: 'نحن نفتح الصندوق.' },
      { german: 'Öffnest du das Fenster?', arabic: 'هل تفتح النافذة؟' }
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
      { german: 'Sie schließt die Tür.', arabic: 'هي تغلق الباب.' },
      { german: 'Er schließt den Computer.', arabic: 'هو يغلق الحاسوب.' },
      { german: 'Wir schließen das Buch.', arabic: 'نحن نغلق الكتاب.' },
      { german: 'Schließt du das Fenster?', arabic: 'هل تغلق النافذة؟' },
      { german: 'Ich schließe den Schrank.', arabic: 'أغلق الخزانة.' },
      { german: 'Er schließt den Koffer.', arabic: 'هو يغلق الحقيبة.' },
      { german: 'Sie schließt das Geschäft.', arabic: 'هي تغلق المحل.' },
      { german: 'Wir schließen den Vertrag.', arabic: 'نحن نبرم / نغلق العقد.' },
      { german: 'Schließt du die Tür?', arabic: 'هل تغلق الباب؟' }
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
      { german: 'Er repariert das Auto.', arabic: 'هو يصلح السيارة.' },
      { german: 'Sie repariert die Maschine.', arabic: 'هي تصلح الآلة.' },
      { german: 'Wir reparieren das Gerät.', arabic: 'نحن نصلح الجهاز.' },
      { german: 'Reparierst du den Drucker?', arabic: 'هل تصلح الطابعة؟' },
      { german: 'Ich repariere den Stuhl.', arabic: 'أُصلح الكرسي.' },
      { german: 'Er repariert das Handy.', arabic: 'هو يصلح الهاتف.' },
      { german: 'Sie repariert die Uhr.', arabic: 'هي تصلح الساعة.' },
      { german: 'Wir reparieren den Tisch.', arabic: 'نحن نصلح الطاولة.' },
      { german: 'Reparierst du den Wagen?', arabic: 'هل تصلح العربة؟' }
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
      { german: 'Sie benutzt den Drucker.', arabic: 'هي تستخدم الطابعة.' },
      { german: 'Er benutzt den Computer.', arabic: 'هو يستخدم الحاسوب.' },
      { german: 'Wir benutzen das Handy.', arabic: 'نحن نستخدم الهاتف.' },
      { german: 'Benutzt du den Stift?', arabic: 'هل تستخدم القلم؟' },
      { german: 'Ich benutze den Bus.', arabic: 'أستخدم الحافلة.' },
      { german: 'Er benutzt den Schlüssel.', arabic: 'هو يستخدم المفتاح.' },
      { german: 'Sie benutzt die App.', arabic: 'هي تستخدم التطبيق.' },
      { german: 'Wir benutzen den Raum.', arabic: 'نحن نستخدم الغرفة.' },
      { german: 'Benutzt du das Wörterbuch?', arabic: 'هل تستخدم القاموس؟' }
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
      { german: 'Er reinigt das Gerät.', arabic: 'هو ينظف الجهاز.' },
      { german: 'Sie reinigt den Tisch.', arabic: 'هي تنظف الطاولة.' },
      { german: 'Wir reinigen das Fenster.', arabic: 'نحن ننظف النافذة.' },
      { german: 'Reinigst du den Raum?', arabic: 'هل تنظف الغرفة؟' },
      { german: 'Ich reinige den Boden.', arabic: 'أُنظف الأرضية.' },
      { german: 'Er reinigt den Wagen.', arabic: 'هو ينظف السيارة.' },
      { german: 'Sie reinigt die Küche.', arabic: 'هي تنظف المطبخ.' },
      { german: 'Wir reinigen den Schrank.', arabic: 'نحن ننظف الخزانة.' },
      { german: 'Reinigst du den Teppich?', arabic: 'هل تنظف السجادة؟' }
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
      { german: 'Sie nimmt einen Kaffee.', arabic: 'هي تأخذ قهوة.' },
      { german: 'Er nimmt den Zug.', arabic: 'هو يأخذ القطار.' },
      { german: 'Wir nehmen ein Taxi.', arabic: 'نحن نأخذ سيارة أجرة.' },
      { german: 'Nimmst du den Stift?', arabic: 'هل تأخذ القلم؟' },
      { german: 'Ich nehme den Kuchen.', arabic: 'آخذ الكعكة.' },
      { german: 'Er nimmt den Schlüssel.', arabic: 'هو يأخذ المفتاح.' },
      { german: 'Sie nimmt das Buch.', arabic: 'هي تأخذ الكتاب.' },
      { german: 'Wir nehmen den Weg.', arabic: 'نحن نسلك / نأخذ الطريق.' },
      { german: 'Nimmst du den Apfel?', arabic: 'هل تأخذ التفاحة؟' }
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
      { german: 'Er bringt ein Geschenk.', arabic: 'هو يحضر هدية.' },
      { german: 'Sie bringt den Kaffee.', arabic: 'هي تحضر القهوة.' },
      { german: 'Wir bringen das Buch.', arabic: 'نحن نحضر الكتاب.' },
      { german: 'Bringst du den Kaffee?', arabic: 'هل تحضر القهوة؟' },
      { german: 'Ich bringe den Kuchen.', arabic: 'أُحضر الكعكة.' },
      { german: 'Er bringt den Brief.', arabic: 'هو يحضر الرسالة.' },
      { german: 'Sie bringt das Wasser.', arabic: 'هي تحضر الماء.' },
      { german: 'Wir bringen den Stuhl.', arabic: 'نحن نحضر الكرسي.' },
      { german: 'Bringst du den Schlüssel?', arabic: 'هل تحضر المفتاح؟' }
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
      { german: 'Sie holt das Paket.', arabic: 'هي تحضر الطرد.' },
      { german: 'Er holt den Wagen.', arabic: 'هو يحضر العربة.' },
      { german: 'Wir holen einen Kaffee.', arabic: 'نحن نحضر قهوة.' },
      { german: 'Holst du das Wasser?', arabic: 'هل تحضر الماء؟' },
      { german: 'Ich hole den Schlüssel.', arabic: 'أجلب المفتاح.' },
      { german: 'Er holt den Arzt.', arabic: 'هو يحضر الطبيب.' },
      { german: 'Sie holt das Buch.', arabic: 'هي تحضر الكتاب.' },
      { german: 'Wir holen den Gast.', arabic: 'نحن نحضر الضيف.' },
      { german: 'Holst du den Stuhl?', arabic: 'هل تحضر الكرسي؟' }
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
      { german: 'Er trägt die Tasche.', arabic: 'هو يحمل الحقيبة.' },
      { german: 'Sie trägt das Paket.', arabic: 'هي تحمل الطرد.' },
      { german: 'Wir tragen den Tisch.', arabic: 'نحن نحمل الطاولة.' },
      { german: 'Trägst du den Koffer?', arabic: 'هل تحمل الحقيبة؟' },
      { german: 'Ich trage einen Mantel.', arabic: 'أرتدي معطفًا.' },
      { german: 'Er trägt den Stuhl.', arabic: 'هو يحمل الكرسي.' },
      { german: 'Sie trägt eine Brille.', arabic: 'هي ترتدي نظارة.' },
      { german: 'Wir tragen den Schrank.', arabic: 'نحن نحمل الخزانة.' },
      { german: 'Trägst du den Rucksack?', arabic: 'هل تحمل حقيبة الظهر؟' }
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
      { german: 'Sie verliert den Schlüssel.', arabic: 'هي تفقد المفتاح.' },
      { german: 'Er verliert seinen Ausweis.', arabic: 'هو يفقد بطاقته.' },
      { german: 'Wir verlieren den Ball.', arabic: 'نحن نفقد الكرة.' },
      { german: 'Verlierst du den Stift?', arabic: 'هل تفقد القلم؟' },
      { german: 'Ich verliere den Weg.', arabic: 'أفقد الطريق.' },
      { german: 'Er verliert das Geld.', arabic: 'هو يفقد النقود.' },
      { german: 'Sie verliert die Tasche.', arabic: 'هي تفقد الحقيبة.' },
      { german: 'Wir verlieren das Spiel.', arabic: 'نحن نخسر المباراة.' },
      { german: 'Verlierst du deinen Pass?', arabic: 'هل تفقد جواز سفرك؟' }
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
      { german: 'Verstehst du die Frage?', arabic: 'هل تفهم السؤال؟' },
      { german: 'Er versteht den Text.', arabic: 'هو يفهم النص.' },
      { german: 'Sie versteht die Regel.', arabic: 'هي تفهم القاعدة.' },
      { german: 'Wir verstehen den Lehrer.', arabic: 'نحن نفهم المعلم.' },
      { german: 'Ich verstehe den Satz.', arabic: 'أفهم الجملة.' },
      { german: 'Er versteht das Wort.', arabic: 'هو يفهم الكلمة.' },
      { german: 'Sie versteht dich.', arabic: 'هي تفهمك.' },
      { german: 'Wir verstehen den Plan.', arabic: 'نحن نفهم الخطة.' },
      { german: 'Verstehst du den Film?', arabic: 'هل تفهم الفيلم؟' }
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
      { german: 'Der Lehrer erklärt die Aufgabe.', arabic: 'المعلم يشرح المهمة.' },
      { german: 'Er erklärt den Plan.', arabic: 'هو يشرح الخطة.' },
      { german: 'Sie erklärt das Wort.', arabic: 'هي تشرح الكلمة.' },
      { german: 'Wir erklären den Weg.', arabic: 'نحن نشرح الطريق.' },
      { german: 'Ich erkläre den Text.', arabic: 'أشرح النص.' },
      { german: 'Er erklärt den Satz.', arabic: 'هو يشرح الجملة.' },
      { german: 'Sie erklärt das Problem.', arabic: 'هي تشرح المشكلة.' },
      { german: 'Wir erklären den Fehler.', arabic: 'نحن نشرح الخطأ.' },
      { german: 'Erklärst du die Grammatik?', arabic: 'هل تشرح القواعد؟' }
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
      { german: 'Sie vergisst den Namen.', arabic: 'هي تنسى الاسم.' },
      { german: 'Er vergisst den Schlüssel.', arabic: 'هو ينسى المفتاح.' },
      { german: 'Wir vergessen die Frage.', arabic: 'نحن ننسى السؤال.' },
      { german: 'Vergisst du das Buch?', arabic: 'هل تنسى الكتاب؟' },
      { german: 'Ich vergesse den Stift.', arabic: 'أنسى القلم.' },
      { german: 'Er vergisst das Handy.', arabic: 'هو ينسى الهاتف.' },
      { german: 'Sie vergisst die Adresse.', arabic: 'هي تنسى العنوان.' },
      { german: 'Wir vergessen den Text.', arabic: 'نحن ننسى النص.' },
      { german: 'Vergisst du den Geburtstag?', arabic: 'هل تنسى عيد الميلاد؟' }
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
      { german: 'Wir wiederholen die Wörter.', arabic: 'نحن نكرر الكلمات.' },
      { german: 'Sie wiederholt den Satz.', arabic: 'هي تكرر الجملة.' },
      { german: 'Er wiederholt die Frage.', arabic: 'هو يكرر السؤال.' },
      { german: 'Wiederholst du das Wort?', arabic: 'هل تكرر الكلمة؟' },
      { german: 'Ich wiederhole den Text.', arabic: 'أكرر النص.' },
      { german: 'Er wiederholt die Übung.', arabic: 'هو يكرر التمرين.' },
      { german: 'Sie wiederholt die Regel.', arabic: 'هي تكرر القاعدة.' },
      { german: 'Wir wiederholen den Kurs.', arabic: 'نحن نعيد / نكرر الدورة.' },
      { german: 'Wiederholst du den Dialog?', arabic: 'هل تكرر الحوار؟' }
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
      { german: 'Wir üben den Dialog.', arabic: 'نحن نتدرب على الحوار.' },
      { german: 'Er übt den Text.', arabic: 'هو يتدرب على النص.' },
      { german: 'Sie übt die Wörter.', arabic: 'هي تتدرب على الكلمات.' },
      { german: 'Übst du den Satz?', arabic: 'هل تتدرب على الجملة؟' },
      { german: 'Ich übe die Aussprache.', arabic: 'أتدرب على النطق.' },
      { german: 'Er übt das Schreiben.', arabic: 'هو يتدرب على الكتابة.' },
      { german: 'Sie übt die Grammatik.', arabic: 'هي تتدرب على القواعد.' },
      { german: 'Wir üben das Lied.', arabic: 'نحن نتدرب على الأغنية.' },
      { german: 'Übst du den Tanz?', arabic: 'هل تتدرب على الرقصة؟' }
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
      { german: 'Sie wählt ein Kleid.', arabic: 'هي تختار فستانًا.' },
      { german: 'Er wählt den Weg.', arabic: 'هو يختار الطريق.' },
      { german: 'Wir wählen das Angebot.', arabic: 'نحن نختار العرض.' },
      { german: 'Wählst du die Nummer?', arabic: 'هل تختار الرقم؟' },
      { german: 'Ich wähle den Platz.', arabic: 'أختار المكان.' },
      { german: 'Er wählt einen Kurs.', arabic: 'هو يختار دورة.' },
      { german: 'Sie wählt das Buch.', arabic: 'هي تختار الكتاب.' },
      { german: 'Wir wählen den Tag.', arabic: 'نحن نختار اليوم.' },
      { german: 'Wählst du den Kuchen?', arabic: 'هل تختار الكعكة؟' }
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
      { german: 'Er wechselt das Geld.', arabic: 'هو يبدّل النقود.' },
      { german: 'Sie wechselt den Platz.', arabic: 'هي تغيّر المكان.' },
      { german: 'Wir wechseln den Job.', arabic: 'نحن نغيّر الوظيفة.' },
      { german: 'Wechselst du den Wagen?', arabic: 'هل تبدّل العربة؟' },
      { german: 'Ich wechsle den Bus.', arabic: 'أبدّل الحافلة.' },
      { german: 'Er wechselt den Zug.', arabic: 'هو يبدّل القطار.' },
      { german: 'Sie wechselt die Wohnung.', arabic: 'هي تغيّر الشقة.' },
      { german: 'Wir wechseln das Thema.', arabic: 'نحن نغيّر الموضوع.' },
      { german: 'Wechselst du das Hemd?', arabic: 'هل تبدّل القميص؟' }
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
      { german: 'Sie ändert den Plan.', arabic: 'هي تغيّر الخطة.' },
      { german: 'Er ändert den Termin.', arabic: 'هو يغيّر الموعد.' },
      { german: 'Wir ändern den Text.', arabic: 'نحن نغيّر النص.' },
      { german: 'Änderst du das Passwort?', arabic: 'هل تغيّر كلمة المرور؟' },
      { german: 'Ich ändere die Adresse.', arabic: 'أغيّر العنوان.' },
      { german: 'Er ändert den Namen.', arabic: 'هو يغيّر الاسم.' },
      { german: 'Sie ändert die Farbe.', arabic: 'هي تغيّر اللون.' },
      { german: 'Wir ändern den Vertrag.', arabic: 'نحن نغيّر العقد.' },
      { german: 'Änderst du die Nummer?', arabic: 'هل تغيّر الرقم؟' }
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
      { german: 'Wir verbessern den Plan.', arabic: 'نحن نحسّن الخطة.' },
      { german: 'Er verbessert den Fehler.', arabic: 'هو يحسّن / يصحح الخطأ.' },
      { german: 'Sie verbessert den Text.', arabic: 'هي تحسّن النص.' },
      { german: 'Verbesserst du die Arbeit?', arabic: 'هل تحسّن العمل؟' },
      { german: 'Ich verbessere meine Aussprache.', arabic: 'أُحسّن نطقي.' },
      { german: 'Er verbessert den Satz.', arabic: 'هو يصحح الجملة.' },
      { german: 'Sie verbessert die Note.', arabic: 'هي تحسّن الدرجة.' },
      { german: 'Wir verbessern den Service.', arabic: 'نحن نحسّن الخدمة.' },
      { german: 'Verbesserst du den Bericht?', arabic: 'هل تحسّن التقرير؟' }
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
      { german: 'Sie prüft die Rechnung.', arabic: 'هي تفحص الفاتورة.' },
      { german: 'Er prüft den Vertrag.', arabic: 'هو يفحص العقد.' },
      { german: 'Wir prüfen die Daten.', arabic: 'نحن نفحص البيانات.' },
      { german: 'Prüfst du den Bericht?', arabic: 'هل تفحص التقرير؟' },
      { german: 'Ich prüfe den Motor.', arabic: 'أفحص المحرك.' },
      { german: 'Er prüft den Ausweis.', arabic: 'هو يفحص البطاقة.' },
      { german: 'Sie prüft die Antwort.', arabic: 'هي تفحص الإجابة.' },
      { german: 'Wir prüfen das Angebot.', arabic: 'نحن نفحص العرض.' },
      { german: 'Prüfst du den Text?', arabic: 'هل تفحص النص؟' }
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
      { german: 'Er beantragt einen freien Tag.', arabic: 'هو يقدّم طلب يوم إجازة.' },
      { german: 'Sie beantragt einen Ausweis.', arabic: 'هي تقدّم طلبًا لبطاقة هوية.' },
      { german: 'Wir beantragen den Antrag.', arabic: 'نحن نقدّم الطلب.' },
      { german: 'Beantragst du das Visum?', arabic: 'هل تقدّم طلب التأشيرة؟' },
      { german: 'Ich beantrage einen Pass.', arabic: 'أُقدّم طلبًا لجواز سفر.' },
      { german: 'Er beantragt eine Karte.', arabic: 'هو يقدّم طلبًا لبطاقة.' },
      { german: 'Sie beantragt das Stipendium.', arabic: 'هي تقدّم طلبًا للمنحة.' },
      { german: 'Wir beantragen einen Kredit.', arabic: 'نحن نقدّم طلب قرض.' },
      { german: 'Beantragst du den Termin?', arabic: 'هل تطلب الموعد؟' }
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
      { german: 'Sie unterschreibt das Formular.', arabic: 'هي توقّع الاستمارة.' },
      { german: 'Er unterschreibt den Brief.', arabic: 'هو يوقّع الرسالة.' },
      { german: 'Wir unterschreiben den Bericht.', arabic: 'نحن نوقّع التقرير.' },
      { german: 'Unterschreibst du den Vertrag?', arabic: 'هل توقّع العقد؟' },
      { german: 'Ich unterschreibe das Dokument.', arabic: 'أُوقّع الوثيقة.' },
      { german: 'Er unterschreibt den Antrag.', arabic: 'هو يوقّع الطلب.' },
      { german: 'Sie unterschreibt die Rechnung.', arabic: 'هي توقّع الفاتورة.' },
      { german: 'Wir unterschreiben den Plan.', arabic: 'نحن نوقّع الخطة.' },
      { german: 'Unterschreibst du den Brief?', arabic: 'هل توقّع الرسالة؟' }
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
      { german: 'Er kündigt den Vertrag.', arabic: 'هو ينهي العقد.' },
      { german: 'Sie kündigt die Stelle.', arabic: 'هي تنهي / تستقيل من الوظيفة.' },
      { german: 'Wir kündigen den Vertrag.', arabic: 'نحن ننهي العقد.' },
      { german: 'Kündigst du den Vertrag?', arabic: 'هل تنهي العقد؟' },
      { german: 'Ich kündige meinen Job.', arabic: 'أستقيل من وظيفتي.' },
      { german: 'Er kündigt die Wohnung.', arabic: 'هو ينهي عقد الشقة.' },
      { german: 'Sie kündigt das Abo.', arabic: 'هي تلغي الاشتراك.' },
      { german: 'Wir kündigen den Kurs.', arabic: 'نحن نلغي الدورة.' },
      { german: 'Kündigst du die Mitgliedschaft?', arabic: 'هل تنهي العضوية؟' }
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
      { german: 'Wir akzeptieren die Regel.', arabic: 'نحن نقبل القاعدة.' },
      { german: 'Er akzeptiert den Vorschlag.', arabic: 'هو يقبل الاقتراح.' },
      { german: 'Sie akzeptiert die Bedingung.', arabic: 'هي تقبل الشرط.' },
      { german: 'Akzeptierst du das Angebot?', arabic: 'هل تقبل العرض؟' },
      { german: 'Ich akzeptiere den Preis.', arabic: 'أقبل السعر.' },
      { german: 'Er akzeptiert den Vertrag.', arabic: 'هو يقبل العقد.' },
      { german: 'Sie akzeptiert die Entscheidung.', arabic: 'هي تقبل القرار.' },
      { german: 'Wir akzeptieren den Plan.', arabic: 'نحن نقبل الخطة.' },
      { german: 'Akzeptierst du den Termin?', arabic: 'هل تقبل الموعد؟' }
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
      { german: 'Sie lehnt das Angebot ab.', arabic: 'هي ترفض العرض.' },
      { german: 'Er lehnt den Vorschlag ab.', arabic: 'هو يرفض الاقتراح.' },
      { german: 'Wir lehnen den Antrag ab.', arabic: 'نحن نرفض الطلب.' },
      { german: 'Lehnst du die Einladung ab?', arabic: 'هل ترفض الدعوة؟' },
      { german: 'Ich lehne den Vertrag ab.', arabic: 'أرفض العقد.' },
      { german: 'Er lehnt den Plan ab.', arabic: 'هو يرفض الخطة.' },
      { german: 'Sie lehnt den Job ab.', arabic: 'هي ترفض الوظيفة.' },
      { german: 'Wir lehnen den Preis ab.', arabic: 'نحن نرفض السعر.' },
      { german: 'Lehnst du das Angebot ab?', arabic: 'هل ترفض العرض؟' }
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
      { german: 'Er macht den Kaffee.', arabic: 'هو يحضّر القهوة.' },
      { german: 'Sie macht die Arbeit.', arabic: 'هي تقوم بالعمل.' },
      { german: 'Wir machen den Plan.', arabic: 'نحن نضع الخطة.' },
      { german: 'Machst du die Aufgabe?', arabic: 'هل تنجز المهمة؟' },
      { german: 'Ich mache eine Pause.', arabic: 'آخذ استراحة.' },
      { german: 'Er macht einen Kurs.', arabic: 'هو يأخذ دورة.' },
      { german: 'Sie macht das Essen.', arabic: 'هي تُحضّر الطعام.' },
      { german: 'Wir machen den Test.', arabic: 'نحن نؤدي الاختبار.' },
      { german: 'Machst du einen Kuchen?', arabic: 'هل تصنع كعكة؟' }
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
      { german: 'Sie verkauft das Haus.', arabic: 'هي تبيع المنزل.' },
      { german: 'Er verkauft den Computer.', arabic: 'هو يبيع الحاسوب.' },
      { german: 'Wir verkaufen das Auto.', arabic: 'نحن نبيع السيارة.' },
      { german: 'Verkaufst du den Tisch?', arabic: 'هل تبيع الطاولة؟' },
      { german: 'Ich verkaufe mein Handy.', arabic: 'أبيع هاتفي.' },
      { german: 'Er verkauft das Fahrrad.', arabic: 'هو يبيع الدراجة.' },
      { german: 'Sie verkauft die Wohnung.', arabic: 'هي تبيع الشقة.' },
      { german: 'Wir verkaufen den Schrank.', arabic: 'نحن نبيع الخزانة.' },
      { german: 'Verkaufst du das Buch?', arabic: 'هل تبيع الكتاب؟' }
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
      { german: 'Er bekommt ein Geschenk.', arabic: 'هو يحصل على هدية.' },
      { german: 'Sie bekommt den Job.', arabic: 'هي تحصل على الوظيفة.' },
      { german: 'Wir bekommen eine Antwort.', arabic: 'نحن نحصل على إجابة.' },
      { german: 'Bekommst du das Paket?', arabic: 'هل تستلم الطرد؟' },
      { german: 'Ich bekomme einen Kaffee.', arabic: 'أحصل على قهوة.' },
      { german: 'Er bekommt den Vertrag.', arabic: 'هو يستلم العقد.' },
      { german: 'Sie bekommt das Visum.', arabic: 'هي تحصل على التأشيرة.' },
      { german: 'Wir bekommen einen Termin.', arabic: 'نحن نحصل على موعد.' },
      { german: 'Bekommst du den Schlüssel?', arabic: 'هل تستلم المفتاح؟' }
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
      { german: 'Sie lernt den Kollegen kennen.', arabic: 'هي تتعرّف على الزميل.' },
      { german: 'Er lernt eine Freundin kennen.', arabic: 'هو يتعرّف على صديقة.' },
      { german: 'Wir lernen den Lehrer kennen.', arabic: 'نحن نتعرّف على المعلم.' },
      { german: 'Lernst du ihn kennen?', arabic: 'هل تتعرّف عليه؟' },
      { german: 'Ich lerne einen Freund kennen.', arabic: 'أتعرّف على صديق.' },
      { german: 'Er lernt die Stadt kennen.', arabic: 'هو يتعرّف على المدينة.' },
      { german: 'Sie lernt den Nachbarn kennen.', arabic: 'هي تتعرّف على الجار.' },
      { german: 'Wir lernen dich kennen.', arabic: 'نحن نتعرّف عليك.' },
      { german: 'Lernst du den Arzt kennen?', arabic: 'هل تتعرّف على الطبيب؟' }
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
      { german: 'Sie bucht ein Ticket.', arabic: 'هي تحجز تذكرة.' },
      { german: 'Er bucht den Flug.', arabic: 'هو يحجز الرحلة الجوية.' },
      { german: 'Wir buchen ein Hotel.', arabic: 'نحن نحجز فندقًا.' },
      { german: 'Buchst du den Platz?', arabic: 'هل تحجز المقعد؟' },
      { german: 'Ich buche einen Kurs.', arabic: 'أحجز دورة.' },
      { german: 'Er bucht den Tisch.', arabic: 'هو يحجز الطاولة.' },
      { german: 'Sie bucht die Reise.', arabic: 'هي تحجز الرحلة.' },
      { german: 'Wir buchen den Wagen.', arabic: 'نحن نحجز السيارة.' },
      { german: 'Buchst du das Ticket?', arabic: 'هل تحجز التذكرة؟' }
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
      { german: 'Sie packt die Tasche.', arabic: 'هي توضّب الحقيبة.' },
      { german: 'Er packt das Paket.', arabic: 'هو يغلف / يوضّب الطرد.' },
      { german: 'Wir packen den Karton.', arabic: 'نحن نوضّب الصندوق.' },
      { german: 'Packst du den Koffer?', arabic: 'هل توضّب الحقيبة؟' },
      { german: 'Ich packe meinen Rucksack.', arabic: 'أوضّب حقيبة ظهري.' },
      { german: 'Er packt das Geschenk.', arabic: 'هو يغلف الهدية.' },
      { german: 'Sie packt die Bücher.', arabic: 'هي توضّب الكتب.' },
      { german: 'Wir packen den Wagen.', arabic: 'نحن نحمّل / نوضّب السيارة.' },
      { german: 'Packst du die Tasche?', arabic: 'هل توضّب الحقيبة؟' }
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
      { german: 'Sie beantwortet die E-Mail.', arabic: 'هي تجيب على البريد الإلكتروني.' },
      { german: 'Er beantwortet den Brief.', arabic: 'هو يجيب على الرسالة.' },
      { german: 'Wir beantworten die Frage.', arabic: 'نجيب على السؤال.' },
      { german: 'Beantwortest du den Anruf?', arabic: 'هل تردّ على المكالمة؟' },
      { german: 'Ich beantworte die Nachricht.', arabic: 'أردّ على الرسالة.' },
      { german: 'Er beantwortet den Test.', arabic: 'هو يجيب على الاختبار.' },
      { german: 'Sie beantwortet den Satz.', arabic: 'هي تجيب على الجملة.' },
      { german: 'Wir beantworten den Brief.', arabic: 'نجيب على الرسالة.' },
      { german: 'Beantwortest du die E-Mail?', arabic: 'هل تردّ على البريد الإلكتروني؟' }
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
      { german: 'Wir besprechen den Plan.', arabic: 'نناقش الخطة.' },
      { german: 'Er bespricht den Vertrag.', arabic: 'هو يناقش العقد.' },
      { german: 'Sie bespricht die Aufgabe.', arabic: 'هي تناقش المهمة.' },
      { german: 'Besprichst du den Termin?', arabic: 'هل تناقش الموعد؟' },
      { german: 'Ich bespreche den Text.', arabic: 'أناقش النص.' },
      { german: 'Er bespricht das Projekt.', arabic: 'هو يناقش المشروع.' },
      { german: 'Sie bespricht die Arbeit.', arabic: 'هي تناقش العمل.' },
      { german: 'Wir besprechen den Fall.', arabic: 'نحن نناقش الحالة.' },
      { german: 'Besprichst du den Vorschlag?', arabic: 'هل تناقش الاقتراح؟' }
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
      { german: 'Sie plant die Reise.', arabic: 'هي تخطط للرحلة.' },
      { german: 'Er plant das Projekt.', arabic: 'هو يخطط للمشروع.' },
      { german: 'Wir planen den Tag.', arabic: 'نحن نخطط لليوم.' },
      { german: 'Planst du den Termin?', arabic: 'هل تخطط للموعد؟' },
      { german: 'Ich plane die Woche.', arabic: 'أخطط للأسبوع.' },
      { german: 'Er plant den Kurs.', arabic: 'هو يخطط للدورة.' },
      { german: 'Sie plant das Treffen.', arabic: 'هي تخطط للقاء.' },
      { german: 'Wir planen die Feier.', arabic: 'نحن نخطط للحفل.' },
      { german: 'Planst du den Weg?', arabic: 'هل تخطط للطريق؟' }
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
      { german: 'Sie organisiert die Feier.', arabic: 'هي تنظّم الحفل.' },
      { german: 'Er organisiert die Arbeit.', arabic: 'هو ينظّم العمل.' },
      { german: 'Wir organisieren den Kurs.', arabic: 'نحن ننظّم الدورة.' },
      { german: 'Organisierst du den Termin?', arabic: 'هل تنظّم الموعد؟' },
      { german: 'Ich organisiere die Reise.', arabic: 'أُنظّم الرحلة.' },
      { german: 'Er organisiert den Tag.', arabic: 'هو ينظّم اليوم.' },
      { german: 'Sie organisiert das Büro.', arabic: 'هي تنظّم المكتب.' },
      { german: 'Wir organisieren den Transport.', arabic: 'نحن ننظّم النقل.' },
      { german: 'Organisierst du das Fest?', arabic: 'هل تنظّم الاحتفال؟' }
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