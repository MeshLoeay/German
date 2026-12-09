import React, { useState } from 'react';

const buildDerSentences = (item) => {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  const nounWithArticle = item.german.includes(' / ')
    ? item.german.split(' / ')[0].trim()
    : item.german.trim();
  const nounCap = nounWithArticle.charAt(0).toUpperCase() + nounWithArticle.slice(1);
  const cleanArabic = item.arabic.split(' أو ')[0].trim();
  return [
    { german: `${nounCap} ist gut.`, arabic: `${cleanArabic} كويس.` },
    { german: `${nounCap} ist wichtig.`, arabic: `${cleanArabic} مهم.` },
    { german: `${nounCap} ist hier.`, arabic: `${cleanArabic} هنا.` }
  ];
};

const derWordsData = [
  // الفئة 1: الأشخاص والعائلة والوظائف الأساسية
  {
    id: 1, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Mann', arabic: 'الرجل',
    sentences: [
      { german: 'Der Mann ist stark.', arabic: 'الرجل قوي.' },
      { german: 'Der Mann ist mutig.', arabic: 'الرجل شجاع.' },
      { german: 'Der Mann arbeitet.', arabic: 'الرجل شغال.' }
    ]
  },
  {
    id: 2, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Junge', arabic: 'الولد',
    sentences: [
      { german: 'Der Junge ist jung.', arabic: 'الولد صغير.' },
      { german: 'Der Junge ist schnell.', arabic: 'الولد سريع.' },
      { german: 'Der Junge spielt.', arabic: 'الولد يلعب.' }
    ]
  },
  {
    id: 3, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Vater', arabic: 'الأب',
    sentences: [
      { german: 'Der Vater ist ruhig.', arabic: 'الأب هادئ.' },
      { german: 'Der Vater ist klug.', arabic: 'الأب ذكي.' },
      { german: 'Der Vater hilft.', arabic: 'الأب يساعد.' }
    ]
  },
  {
    id: 4, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Bruder', arabic: 'الأخ',
    sentences: [
      { german: 'Der Bruder ist nett.', arabic: 'الأخ لطيف.' },
      { german: 'Der Bruder ist fleißig.', arabic: 'الأخ مجتهد.' },
      { german: 'Der Bruder lernt.', arabic: 'الأخ يذاكر.' }
    ]
  },
  {
    id: 5, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Sohn', arabic: 'الابن',
    sentences: [
      { german: 'Der Sohn ist wach.', arabic: 'الابن صاحي.' },
      { german: 'Der Sohn ist freundlich.', arabic: 'الابن ودود.' },
      { german: 'Der Sohn lacht.', arabic: 'الابن يضحك.' }
    ]
  },
  {
    id: 6, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Großvater / der Opa', arabic: 'الجد',
    sentences: [
      { german: 'Der Opa ist alt.', arabic: 'الجد كبير في السن.' },
      { german: 'Der Opa ist lieb.', arabic: 'الجد طيب.' },
      { german: 'Der Opa erzählt.', arabic: 'الجد يحكي.' }
    ]
  },
  {
    id: 7, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Onkel', arabic: 'العم أو الخال',
    sentences: [
      { german: 'Der Onkel ist lustig.', arabic: 'العم مرح.' },
      { german: 'Der Onkel ist da.', arabic: 'العم موجود.' },
      { german: 'Der Onkel arbeitet.', arabic: 'العم شغال.' }
    ]
  },
  {
    id: 8, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Freund', arabic: 'الصديق أو الحبيب',
    sentences: [
      { german: 'Der Freund ist treu.', arabic: 'الصديق مخلص.' },
      { german: 'Der Freund ist gut.', arabic: 'الصديق كويس.' },
      { german: 'Der Freund wartet.', arabic: 'الصديق مستني.' }
    ]
  },
  {
    id: 9, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Nachbar', arabic: 'الجار',
    sentences: [
      { german: 'Der Nachbar ist nett.', arabic: 'الجار لطيف.' },
      { german: 'Der Nachbar ist hilfsbereit.', arabic: 'الجار متعاون.' },
      { german: 'Der Nachbar grüßt.', arabic: 'الجار يسلم.' }
    ]
  },
  {
    id: 10, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Lehrer', arabic: 'المعلم',
    sentences: [
      { german: 'Der Lehrer ist geduldig.', arabic: 'المعلم صبور.' },
      { german: 'Der Lehrer ist streng.', arabic: 'المعلم حازم.' },
      { german: 'Der Lehrer erklärt.', arabic: 'المعلم يشرح.' }
    ]
  },
  { id: 11, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Schüler', arabic: 'التلميذ',
    sentences: [
      { german: 'Der Schüler ist jung.', arabic: 'التلميذ صغير.' },
      { german: 'Der Schüler ist fleißig.', arabic: 'التلميذ مجتهد.' },
      { german: 'Der Schüler schreibt.', arabic: 'التلميذ يكتب.' }
    ]
  },
  { id: 12, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Student', arabic: 'الطالب الجامعي',
    sentences: [
      { german: 'Der Student ist klug.', arabic: 'الطالب ذكي.' },
      { german: 'Der Student ist müde.', arabic: 'الطالب تعبان.' },
      { german: 'Der Student liest.', arabic: 'الطالب يقرأ.' }
    ]
  },
  { id: 13, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Arzt', arabic: 'الطبيب',
    sentences: [
      { german: 'Der Arzt ist kompetent.', arabic: 'الطبيب شاطر.' },
      { german: 'Der Arzt ist ruhig.', arabic: 'الطبيب هادئ.' },
      { german: 'Der Arzt hilft.', arabic: 'الطبيب يساعد.' }
    ]
  },
  { id: 14, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Ingenieur', arabic: 'المهندس',
    sentences: [
      { german: 'Der Ingenieur ist genau.', arabic: 'المهندس دقيق.' },
      { german: 'Der Ingenieur ist kreativ.', arabic: 'المهندس مبدع.' },
      { german: 'Der Ingenieur plant.', arabic: 'المهندس يخطط.' }
    ]
  },
  { id: 15, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Fahrer', arabic: 'السائق',
    sentences: [
      { german: 'Der Fahrer ist vorsichtig.', arabic: 'السائق حذر.' },
      { german: 'Der Fahrer ist schnell.', arabic: 'السائق سريع.' },
      { german: 'Der Fahrer fährt.', arabic: 'السائق يسوق.' }
    ]
  },
  { id: 16, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Koch', arabic: 'الطباخ',
    sentences: [
      { german: 'Der Koch ist gut.', arabic: 'الطباخ ماهر.' },
      { german: 'Der Koch ist schnell.', arabic: 'الطباخ سريع.' },
      { german: 'Der Koch kocht.', arabic: 'الطباخ يطبخ.' }
    ]
  },
  { id: 17, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Kellner', arabic: 'النادل',
    sentences: [
      { german: 'Der Kellner ist freundlich.', arabic: 'النادل ودود.' },
      { german: 'Der Kellner ist höflich.', arabic: 'النادل مؤدب.' },
      { german: 'Der Kellner kommt.', arabic: 'النادل يأتي.' }
    ]
  },
  { id: 18, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Verkäufer', arabic: 'البائع',
    sentences: [
      { german: 'Der Verkäufer ist nett.', arabic: 'البائع لطيف.' },
      { german: 'Der Verkäufer ist ehrlich.', arabic: 'البائع أمين.' },
      { german: 'Der Verkäufer verkauft.', arabic: 'البائع يبيع.' }
    ]
  },
  { id: 19, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Polizist', arabic: 'الشرطي',
    sentences: [
      { german: 'Der Polizist ist mutig.', arabic: 'الشرطي شجاع.' },
      { german: 'Der Polizist ist stark.', arabic: 'الشرطي قوي.' },
      { german: 'Der Polizist hilft.', arabic: 'الشرطي يساعد.' }
    ]
  },
  { id: 20, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Bauer', arabic: 'المزارع',
    sentences: [
      { german: 'Der Bauer ist fleißig.', arabic: 'المزارع مجتهد.' },
      { german: 'Der Bauer ist stark.', arabic: 'المزارع قوي.' },
      { german: 'Der Bauer arbeitet.', arabic: 'المزارع شغال.' }
    ]
  },
  { id: 21, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Chef', arabic: 'المدير أو رئيس العمل',
    sentences: [
      { german: 'Der Chef ist streng.', arabic: 'المدير حازم.' },
      { german: 'Der Chef ist fair.', arabic: 'المدير عادل.' },
      { german: 'Der Chef entscheidet.', arabic: 'المدير يقرر.' }
    ]
  },
  { id: 22, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Kollege', arabic: 'الزميل في العمل',
    sentences: [
      { german: 'Der Kollege ist nett.', arabic: 'الزميل لطيف.' },
      { german: 'Der Kollege ist hilfsbereit.', arabic: 'الزميل متعاون.' },
      { german: 'Der Kollege arbeitet.', arabic: 'الزميل شغال.' }
    ]
  },
  { id: 23, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Gast', arabic: 'الضيف أو الزبون',
    sentences: [
      { german: 'Der Gast ist willkommen.', arabic: 'الضيف مرحب به.' },
      { german: 'Der Gast ist nett.', arabic: 'الضيف لطيف.' },
      { german: 'Der Gast sitzt.', arabic: 'الضيف جالس.' }
    ]
  },
  { id: 24, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Mensch', arabic: 'الإنسان',
    sentences: [
      { german: 'Der Mensch ist sozial.', arabic: 'الإنسان اجتماعي.' },
      { german: 'Der Mensch ist mutig.', arabic: 'الإنسان شجاع.' },
      { german: 'Der Mensch lebt.', arabic: 'الإنسان يعيش.' }
    ]
  },
  { id: 25, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Herr', arabic: 'السيد',
    sentences: [
      { german: 'Der Herr ist höflich.', arabic: 'السيد مؤدب.' },
      { german: 'Der Herr ist alt.', arabic: 'السيد كبير في السن.' },
      { german: 'Der Herr wartet.', arabic: 'السيد ينتظر.' }
    ]
  },
  { id: 26, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Meister', arabic: 'الأستاذ أو المحترف',
    sentences: [
      { german: 'Der Meister ist erfahren.', arabic: 'الأستاذ خبير.' },
      { german: 'Der Meister ist stark.', arabic: 'الأستاذ قوي.' },
      { german: 'Der Meister zeigt.', arabic: 'الأستاذ يشرح.' }
    ]
  },
  { id: 27, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Gastgeber', arabic: 'المضيف',
    sentences: [
      { german: 'Der Gastgeber ist freundlich.', arabic: 'المضيف ودود.' },
      { german: 'Der Gastgeber ist großzügig.', arabic: 'المضيف كريم.' },
      { german: 'Der Gastgeber hilft.', arabic: 'المضيف يساعد.' }
    ]
  },
  { id: 28, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Partner', arabic: 'الشريك',
    sentences: [
      { german: 'Der Partner ist treu.', arabic: 'الشريك مخلص.' },
      { german: 'Der Partner ist zuverlässig.', arabic: 'الشريك موثوق.' },
      { german: 'Der Partner hilft.', arabic: 'الشريك يساعد.' }
    ]
  },
  { id: 29, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Bekannte', arabic: 'المعارف',
    sentences: [
      { german: 'Der Bekannte ist nett.', arabic: 'المعارف لطيف.' },
      { german: 'Der Bekannte ist hier.', arabic: 'المعارف هنا.' },
      { german: 'Der Bekannte grüßt.', arabic: 'المعارف يسلم.' }
    ]
  },
  { id: 30, categoryNum: 1, categoryTitle: 'الأشخاص والعائلة والوظائف الأساسية', german: 'der Fremde', arabic: 'الغريب',
    sentences: [
      { german: 'Der Fremde ist ruhig.', arabic: 'الغريب هادئ.' },
      { german: 'Der Fremde ist vorsichtig.', arabic: 'الغريب حذر.' },
      { german: 'Der Fremde fragt.', arabic: 'الغريب يسأل.' }
    ]
  },

  // الفئة 2: الوقت والزمن
  { id: 31, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Tag', arabic: 'اليوم',
    sentences: [
      { german: 'Der Tag ist lang.', arabic: 'اليوم طويل.' },
      { german: 'Der Tag ist schön.', arabic: 'اليوم جميل.' },
      { german: 'Der Tag beginnt.', arabic: 'اليوم يبدأ.' }
    ]
  },
  { id: 32, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Morgen', arabic: 'الصباح',
    sentences: [
      { german: 'Der Morgen ist frisch.', arabic: 'الصباح منعش.' },
      { german: 'Der Morgen ist ruhig.', arabic: 'الصباح هادئ.' },
      { german: 'Der Morgen ist da.', arabic: 'الصباح جاء.' }
    ]
  },
  { id: 33, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Vormittag', arabic: 'قبل الظهر',
    sentences: [
      { german: 'Der Vormittag ist hell.', arabic: 'وقت قبل الظهر مشرق.' },
      { german: 'Der Vormittag ist aktiv.', arabic: 'وقت قبل الظهر نشيط.' },
      { german: 'Der Vormittag läuft.', arabic: 'وقت قبل الظهر شغال.' }
    ]
  },
  { id: 34, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Mittag', arabic: 'الظهر',
    sentences: [
      { german: 'Der Mittag ist warm.', arabic: 'الظهر دافئ.' },
      { german: 'Der Mittag ist kurz.', arabic: 'الظهر قصير.' },
      { german: 'Der Mittag kommt.', arabic: 'الظهر يجيء.' }
    ]
  },
  { id: 35, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Nachmittag', arabic: 'بعد الظهر',
    sentences: [
      { german: 'Der Nachmittag ist mild.', arabic: 'بعد الظهر معتدل.' },
      { german: 'Der Nachmittag ist schön.', arabic: 'بعد الظهر جميل.' },
      { german: 'Der Nachmittag vergeht.', arabic: 'بعد الظهر يمضي.' }
    ]
  },
  { id: 36, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Abend', arabic: 'المساء',
    sentences: [
      { german: 'Der Abend ist ruhig.', arabic: 'المساء هادئ.' },
      { german: 'Der Abend ist schön.', arabic: 'المساء جميل.' },
      { german: 'Der Abend kommt.', arabic: 'المساء يجيء.' }
    ]
  },
  { id: 37, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Monat', arabic: 'الشهر',
    sentences: [
      { german: 'Der Monat ist kurz.', arabic: 'الشهر قصير.' },
      { german: 'Der Monat ist neu.', arabic: 'الشهر جديد.' },
      { german: 'Der Monat vergeht.', arabic: 'الشهر يمضي.' }
    ]
  },
  { id: 38, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Sommer', arabic: 'الصيف',
    sentences: [
      { german: 'Der Sommer ist heiß.', arabic: 'الصيف حار.' },
      { german: 'Der Sommer ist lang.', arabic: 'الصيف طويل.' },
      { german: 'Der Sommer kommt.', arabic: 'الصيف يجيء.' }
    ]
  },
  { id: 39, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Winter', arabic: 'الشتاء',
    sentences: [
      { german: 'Der Winter ist kalt.', arabic: 'الشتاء بارد.' },
      { german: 'Der Winter ist kurz.', arabic: 'الشتاء قصير.' },
      { german: 'Der Winter beginnt.', arabic: 'الشتاء يبدأ.' }
    ]
  },
  { id: 40, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Frühling', arabic: 'الربيع',
    sentences: [
      { german: 'Der Frühling ist bunt.', arabic: 'الربيع ملون.' },
      { german: 'Der Frühling ist mild.', arabic: 'الربيع معتدل.' },
      { german: 'Der Frühling blüht.', arabic: 'الربيع يزهر.' }
    ]
  },
  { id: 41, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Herbst', arabic: 'الخريف',
    sentences: [
      { german: 'Der Herbst ist windig.', arabic: 'الخريف فيه رياح.' },
      { german: 'Der Herbst ist kühl.', arabic: 'الخريف بارد شوية.' },
      { german: 'Der Herbst kommt.', arabic: 'الخريف يجيء.' }
    ]
  },
  { id: 42, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Montag', arabic: 'يوم الإثنين',
    sentences: [
      { german: 'Der Montag ist ruhig.', arabic: 'يوم الإثنين هادئ.' },
      { german: 'Der Montag ist da.', arabic: 'يوم الإثنين جاء.' },
      { german: 'Der Montag beginnt.', arabic: 'يوم الإثنين يبدأ.' }
    ]
  },
  { id: 43, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Dienstag', arabic: 'يوم الثلاثاء',
    sentences: [
      { german: 'Der Dienstag ist klar.', arabic: 'يوم الثلاثاء واضح.' },
      { german: 'Der Dienstag ist gut.', arabic: 'يوم الثلاثاء كويس.' },
      { german: 'Der Dienstag läuft.', arabic: 'يوم الثلاثاء ماشي.' }
    ]
  },
  { id: 44, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Mittwoch', arabic: 'يوم الأربعاء',
    sentences: [
      { german: 'Der Mittwoch ist gut.', arabic: 'يوم الأربعاء كويس.' },
      { german: 'Der Mittwoch ist schön.', arabic: 'يوم الأربعاء جميل.' },
      { german: 'Der Mittwoch kommt.', arabic: 'يوم الأربعاء يجيء.' }
    ]
  },
  { id: 45, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Donnerstag', arabic: 'يوم الخميس',
    sentences: [
      { german: 'Der Donnerstag ist voll.', arabic: 'يوم الخميس مليان.' },
      { german: 'Der Donnerstag ist gut.', arabic: 'يوم الخميس كويس.' },
      { german: 'Der Donnerstag kommt.', arabic: 'يوم الخميس يجيء.' }
    ]
  },
  { id: 46, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Freitag', arabic: 'يوم الجمعة',
    sentences: [
      { german: 'Der Freitag ist beliebt.', arabic: 'يوم الجمعة محبوب.' },
      { german: 'Der Freitag ist schön.', arabic: 'يوم الجمعة جميل.' },
      { german: 'Der Freitag kommt.', arabic: 'يوم الجمعة يجيء.' }
    ]
  },
  { id: 47, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Samstag / der Sonnabend', arabic: 'يوم السبت',
    sentences: [
      { german: 'Der Samstag ist frei.', arabic: 'يوم السبت إجازة.' },
      { german: 'Der Samstag ist entspannt.', arabic: 'يوم السبت مريح.' },
      { german: 'Der Samstag beginnt.', arabic: 'يوم السبت يبدأ.' }
    ]
  },
  { id: 48, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Sonntag', arabic: 'يوم الأحد',
    sentences: [
      { german: 'Der Sonntag ist ruhig.', arabic: 'يوم الأحد هادئ.' },
      { german: 'Der Sonntag ist schön.', arabic: 'يوم الأحد جميل.' },
      { german: 'Der Sonntag vergeht.', arabic: 'يوم الأحد يمضي.' }
    ]
  },
  { id: 49, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Moment', arabic: 'اللحظة',
    sentences: [
      { german: 'Der Moment ist kurz.', arabic: 'اللحظة قصيرة.' },
      { german: 'Der Moment ist wichtig.', arabic: 'اللحظة مهمة.' },
      { german: 'Der Moment vergeht.', arabic: 'اللحظة تمر.' }
    ]
  },
  { id: 50, categoryNum: 2, categoryTitle: 'الوقت والزمن', german: 'der Anfang', arabic: 'البداية',
    sentences: [
      { german: 'Der Anfang ist schwer.', arabic: 'البداية صعبة.' },
      { german: 'Der Anfang ist gut.', arabic: 'البداية كويسة.' },
      { german: 'Der Anfang zählt.', arabic: 'البداية مهمة.' }
    ]
  },

  // الفئة 3: الطبيعة والطقس والبيئة
  { id: 51, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Baum', arabic: 'الشجرة',
    sentences: [
      { german: 'Der Baum ist hoch.', arabic: 'الشجرة عالية.' },
      { german: 'Der Baum ist grün.', arabic: 'الشجرة خضراء.' },
      { german: 'Der Baum wächst.', arabic: 'الشجرة تنمو.' }
    ]
  },
  { id: 52, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Wald', arabic: 'الغابة',
    sentences: [
      { german: 'Der Wald ist groß.', arabic: 'الغابة كبيرة.' },
      { german: 'Der Wald ist ruhig.', arabic: 'الغابة هادئة.' },
      { german: 'Der Wald ist grün.', arabic: 'الغابة خضراء.' }
    ]
  },
  { id: 53, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Berg', arabic: 'الجبل',
    sentences: [
      { german: 'Der Berg ist hoch.', arabic: 'الجبل عالٍ.' },
      { german: 'Der Berg ist stark.', arabic: 'الجبل قوي.' },
      { german: 'Der Berg bleibt.', arabic: 'الجبل ثابت.' }
    ]
  },
  { id: 54, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Fluss', arabic: 'النهر',
    sentences: [
      { german: 'Der Fluss ist lang.', arabic: 'النهر طويل.' },
      { german: 'Der Fluss ist tief.', arabic: 'النهر عميق.' },
      { german: 'Der Fluss fließt.', arabic: 'النهر يجري.' }
    ]
  },
  { id: 55, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der See', arabic: 'البحيرة',
    sentences: [
      { german: 'Der See ist ruhig.', arabic: 'البحيرة هادئة.' },
      { german: 'Der See ist tief.', arabic: 'البحيرة عميقة.' },
      { german: 'Der See ist blau.', arabic: 'البحيرة زرقاء.' }
    ]
  },
  { id: 56, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Wind', arabic: 'الرياح',
    sentences: [
      { german: 'Der Wind ist stark.', arabic: 'الرياح قوية.' },
      { german: 'Der Wind ist kalt.', arabic: 'الرياح باردة.' },
      { german: 'Der Wind weht.', arabic: 'الرياح تهب.' }
    ]
  },
  { id: 57, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Regen', arabic: 'المطر',
    sentences: [
      { german: 'Der Regen ist stark.', arabic: 'المطر غزير.' },
      { german: 'Der Regen ist gut.', arabic: 'المطر مفيد.' },
      { german: 'Der Regen fällt.', arabic: 'المطر ينزل.' }
    ]
  },
  { id: 58, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Schnee', arabic: 'الثلج',
    sentences: [
      { german: 'Der Schnee ist weiß.', arabic: 'الثلج أبيض.' },
      { german: 'Der Schnee ist kalt.', arabic: 'الثلج بارد.' },
      { german: 'Der Schnee fällt.', arabic: 'الثلج ينزل.' }
    ]
  },
  { id: 59, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Himmel', arabic: 'السماء',
    sentences: [
      { german: 'Der Himmel ist blau.', arabic: 'السماء زرقاء.' },
      { german: 'Der Himmel ist klar.', arabic: 'السماء صافية.' },
      { german: 'Der Himmel ist hoch.', arabic: 'السماء عالية.' }
    ]
  },
  { id: 60, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Stern', arabic: 'النجم',
    sentences: [
      { german: 'Der Stern ist hell.', arabic: 'النجم لامع.' },
      { german: 'Der Stern ist weit.', arabic: 'النجم بعيد.' },
      { german: 'Der Stern leuchtet.', arabic: 'النجم يضيء.' }
    ]
  },
  { id: 61, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Mond', arabic: 'القمر',
    sentences: [
      { german: 'Der Mond ist rund.', arabic: 'القمر مدور.' },
      { german: 'Der Mond ist hell.', arabic: 'القمر منور.' },
      { german: 'Der Mond scheint.', arabic: 'القمر يسطع.' }
    ]
  },
  { id: 62, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Stein', arabic: 'الحجر',
    sentences: [
      { german: 'Der Stein ist hart.', arabic: 'الحجر صلب.' },
      { german: 'Der Stein ist schwer.', arabic: 'الحجر ثقيل.' },
      { german: 'Der Stein liegt.', arabic: 'الحجر مرمي.' }
    ]
  },
  { id: 63, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Sand', arabic: 'الرمل',
    sentences: [
      { german: 'Der Sand ist fein.', arabic: 'الرمل ناعم.' },
      { german: 'Der Sand ist warm.', arabic: 'الرمل دافئ.' },
      { german: 'Der Sand ist trocken.', arabic: 'الرمل جاف.' }
    ]
  },
  { id: 64, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Weg', arabic: 'الطريق',
    sentences: [
      { german: 'Der Weg ist lang.', arabic: 'الطريق طويل.' },
      { german: 'Der Weg ist klar.', arabic: 'الطريق واضح.' },
      { german: 'Der Weg führt.', arabic: 'الطريق يوصل.' }
    ]
  },
  { id: 65, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Platz', arabic: 'الميدان أو المكان',
    sentences: [
      { german: 'Der Platz ist groß.', arabic: 'المكان واسع.' },
      { german: 'Der Platz ist frei.', arabic: 'المكان فاضي.' },
      { german: 'Der Platz reicht.', arabic: 'المكان يكفي.' }
    ]
  },
  { id: 66, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Garten', arabic: 'الحديقة',
    sentences: [
      { german: 'Der Garten ist grün.', arabic: 'الحديقة خضراء.' },
      { german: 'Der Garten ist schön.', arabic: 'الحديقة جميلة.' },
      { german: 'Der Garten blüht.', arabic: 'الحديقة فيها ورد.' }
    ]
  },
  { id: 67, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Park', arabic: 'المنتزه',
    sentences: [
      { german: 'Der Park ist ruhig.', arabic: 'المنتزه هادئ.' },
      { german: 'Der Park ist groß.', arabic: 'المنتزه كبير.' },
      { german: 'Der Park ist offen.', arabic: 'المنتزه مفتوح.' }
    ]
  },
  { id: 68, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Strand', arabic: 'الشاطئ',
    sentences: [
      { german: 'Der Strand ist sonnig.', arabic: 'الشاطئ مشمس.' },
      { german: 'Der Strand ist lang.', arabic: 'الشاطئ طويل.' },
      { german: 'Der Strand ist schön.', arabic: 'الشاطئ جميل.' }
    ]
  },
  { id: 69, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Sturm', arabic: 'العاصفة',
    sentences: [
      { german: 'Der Sturm ist stark.', arabic: 'العاصفة قوية.' },
      { german: 'Der Sturm ist laut.', arabic: 'العاصفة صوتها عالٍ.' },
      { german: 'Der Sturm kommt.', arabic: 'العاصفة قادمة.' }
    ]
  },
  { id: 70, categoryNum: 3, categoryTitle: 'الطبيعة والطقس والبيئة', german: 'der Nebel', arabic: 'الضباب',
    sentences: [
      { german: 'Der Nebel ist dicht.', arabic: 'الضباب كثيف.' },
      { german: 'Der Nebel ist grau.', arabic: 'الضباب رمادي.' },
      { german: 'Der Nebel ist da.', arabic: 'الضباب موجود.' }
    ]
  },

  // الفئة 4: الطعام والشراب
  { id: 71, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Kaffee', arabic: 'القهوة',
    sentences: [
      { german: 'Der Kaffee ist heiß.', arabic: 'القهوة سخنة.' },
      { german: 'Der Kaffee ist stark.', arabic: 'القهوة قوية.' },
      { german: 'Der Kaffee schmeckt.', arabic: 'القهوة طعمها حلو.' }
    ]
  },
  { id: 72, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Tee', arabic: 'الشاي',
    sentences: [
      { german: 'Der Tee ist warm.', arabic: 'الشاي دافئ.' },
      { german: 'Der Tee ist süß.', arabic: 'الشاي حلو.' },
      { german: 'Der Tee schmeckt.', arabic: 'الشاي طعمه حلو.' }
    ]
  },
  { id: 73, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Saft', arabic: 'العصير',
    sentences: [
      { german: 'Der Saft ist frisch.', arabic: 'العصير طازج.' },
      { german: 'Der Saft ist kalt.', arabic: 'العصير بارد.' },
      { german: 'Der Saft schmeckt.', arabic: 'العصير طعمه حلو.' }
    ]
  },
  { id: 74, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Kuchen', arabic: 'الكعكة',
    sentences: [
      { german: 'Der Kuchen ist süß.', arabic: 'الكعكة حلوة.' },
      { german: 'Der Kuchen ist frisch.', arabic: 'الكعكة طازجة.' },
      { german: 'Der Kuchen schmeckt.', arabic: 'الكعكة طعمها حلو.' }
    ]
  },
  { id: 75, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Käse', arabic: 'الجبن',
    sentences: [
      { german: 'Der Käse ist mild.', arabic: 'الجبن خفيف.' },
      { german: 'Der Käse ist frisch.', arabic: 'الجبن طازج.' },
      { german: 'Der Käse passt.', arabic: 'الجبن مناسب.' }
    ]
  },
  { id: 76, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Reis', arabic: 'الأرز',
    sentences: [
      { german: 'Der Reis ist weiß.', arabic: 'الأرز أبيض.' },
      { german: 'Der Reis ist heiß.', arabic: 'الأرز ساخن.' },
      { german: 'Der Reis ist fertig.', arabic: 'الأرز جاهز.' }
    ]
  },
  { id: 77, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Zucker', arabic: 'السكر',
    sentences: [
      { german: 'Der Zucker ist süß.', arabic: 'السكر حلو.' },
      { german: 'Der Zucker ist weiß.', arabic: 'السكر أبيض.' },
      { german: 'Der Zucker reicht.', arabic: 'السكر يكفي.' }
    ]
  },
  { id: 78, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Apfel', arabic: 'التفاحة',
    sentences: [
      { german: 'Der Apfel ist rot.', arabic: 'التفاحة حمراء.' },
      { german: 'Der Apfel ist frisch.', arabic: 'التفاحة طازجة.' },
      { german: 'Der Apfel schmeckt.', arabic: 'التفاحة طعمها حلو.' }
    ]
  },
  { id: 79, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Fisch', arabic: 'السمك',
    sentences: [
      { german: 'Der Fisch ist frisch.', arabic: 'السمك طازج.' },
      { german: 'Der Fisch ist gesund.', arabic: 'السمك صحي.' },
      { german: 'Der Fisch schwimmt.', arabic: 'السمك يسبح.' }
    ]
  },
  { id: 80, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Salat', arabic: 'السلطة',
    sentences: [
      { german: 'Der Salat ist grün.', arabic: 'السلطة خضراء.' },
      { german: 'Der Salat ist frisch.', arabic: 'السلطة طازجة.' },
      { german: 'Der Salat schmeckt.', arabic: 'السلطة طعمها حلو.' }
    ]
  },
  { id: 81, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Wein', arabic: 'النبيذ',
    sentences: [
      { german: 'Der Wein ist rot.', arabic: 'النبيذ أحمر.' },
      { german: 'Der Wein ist alt.', arabic: 'النبيذ معتق.' },
      { german: 'Der Wein ist kalt.', arabic: 'النبيذ بارد.' }
    ]
  },
  { id: 82, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Honig', arabic: 'العسل',
    sentences: [
      { german: 'Der Honig ist süß.', arabic: 'العسل حلو.' },
      { german: 'Der Honig ist gesund.', arabic: 'العسل مفيد.' },
      { german: 'Der Honig schmeckt.', arabic: 'العسل طعمه حلو.' }
    ]
  },
  { id: 83, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Pfeffer', arabic: 'الفلفل',
    sentences: [
      { german: 'Der Pfeffer ist scharf.', arabic: 'الفلفل حار.' },
      { german: 'Der Pfeffer ist schwarz.', arabic: 'الفلفل أسود.' },
      { german: 'Der Pfeffer ist da.', arabic: 'الفلفل موجود.' }
    ]
  },
  { id: 84, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Hunger', arabic: 'الجوع',
    sentences: [
      { german: 'Der Hunger ist groß.', arabic: 'الجوع شديد.' },
      { german: 'Der Hunger ist da.', arabic: 'الجوع موجود.' },
      { german: 'Der Hunger vergeht.', arabic: 'الجوع يروح.' }
    ]
  },
  { id: 85, categoryNum: 4, categoryTitle: 'الطعام والشراب', german: 'der Durst', arabic: 'العطش',
    sentences: [
      { german: 'Der Durst ist groß.', arabic: 'العطش شديد.' },
      { german: 'Der Durst ist da.', arabic: 'العطش موجود.' },
      { german: 'Der Durst vergeht.', arabic: 'العطش يروح.' }
    ]
  },

  // الفئة 5: المنزل والأثاث والأدوات اليومية
  { id: 86, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Tisch', arabic: 'الطاولة',
    sentences: [
      { german: 'Der Tisch ist groß.', arabic: 'الطاولة كبيرة.' },
      { german: 'Der Tisch ist neu.', arabic: 'الطاولة جديدة.' },
      { german: 'Der Tisch ist sauber.', arabic: 'الطاولة نظيفة.' }
    ]
  },
  { id: 87, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Stuhl', arabic: 'الكرسي',
    sentences: [
      { german: 'Der Stuhl ist bequem.', arabic: 'الكرسي مريح.' },
      { german: 'Der Stuhl ist frei.', arabic: 'الكرسي فاضي.' },
      { german: 'Der Stuhl ist neu.', arabic: 'الكرسي جديد.' }
    ]
  },
  { id: 88, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Schrank', arabic: 'الخزانة أو الدولاب',
    sentences: [
      { german: 'Der Schrank ist hoch.', arabic: 'الدولاب عالٍ.' },
      { german: 'Der Schrank ist voll.', arabic: 'الدولاب مليان.' },
      { german: 'Der Schrank ist groß.', arabic: 'الدولاب كبير.' }
    ]
  },
  { id: 89, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Schlüssel', arabic: 'المفتاح',
    sentences: [
      { german: 'Der Schlüssel ist klein.', arabic: 'المفتاح صغير.' },
      { german: 'Der Schlüssel ist wichtig.', arabic: 'المفتاح مهم.' },
      { german: 'Der Schlüssel ist hier.', arabic: 'المفتاح هنا.' }
    ]
  },
  { id: 90, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Computer', arabic: 'الحاسوب',
    sentences: [
      { german: 'Der Computer ist schnell.', arabic: 'الحاسوب سريع.' },
      { german: 'Der Computer ist neu.', arabic: 'الحاسوب جديد.' },
      { german: 'Der Computer läuft.', arabic: 'الحاسوب شغال.' }
    ]
  },
  { id: 91, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Bildschirm', arabic: 'الشاشة',
    sentences: [
      { german: 'Der Bildschirm ist groß.', arabic: 'الشاشة كبيرة.' },
      { german: 'Der Bildschirm ist klar.', arabic: 'الشاشة واضحة.' },
      { german: 'Der Bildschirm ist an.', arabic: 'الشاشة شغالة.' }
    ]
  },
  { id: 92, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Spiegel', arabic: 'المرآة',
    sentences: [
      { german: 'Der Spiegel ist sauber.', arabic: 'المرآة نظيفة.' },
      { german: 'Der Spiegel ist rund.', arabic: 'المرآة مدورة.' },
      { german: 'Der Spiegel ist groß.', arabic: 'المرآة كبيرة.' }
    ]
  },
  { id: 93, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Teppich', arabic: 'السجادة',
    sentences: [
      { german: 'Der Teppich ist weich.', arabic: 'السجادة ناعمة.' },
      { german: 'Der Teppich ist bunt.', arabic: 'السجادة ملونة.' },
      { german: 'Der Teppich ist neu.', arabic: 'السجادة جديدة.' }
    ]
  },
  { id: 94, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Ball', arabic: 'الكرة',
    sentences: [
      { german: 'Der Ball ist rund.', arabic: 'الكرة مدورة.' },
      { german: 'Der Ball ist leicht.', arabic: 'الكرة خفيفة.' },
      { german: 'Der Ball rollt.', arabic: 'الكرة تتدحرج.' }
    ]
  },
  { id: 95, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Brief', arabic: 'الرسالة',
    sentences: [
      { german: 'Der Brief ist kurz.', arabic: 'الرسالة قصيرة.' },
      { german: 'Der Brief ist wichtig.', arabic: 'الرسالة مهمة.' },
      { german: 'Der Brief kommt.', arabic: 'الرسالة وصلت.' }
    ]
  },
  { id: 96, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Stift', arabic: 'القلم',
    sentences: [
      { german: 'Der Stift ist dünn.', arabic: 'القلم رفيع.' },
      { german: 'Der Stift ist neu.', arabic: 'القلم جديد.' },
      { german: 'Der Stift schreibt.', arabic: 'القلم يكتب.' }
    ]
  },
  { id: 97, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Teller', arabic: 'الطبق',
    sentences: [
      { german: 'Der Teller ist sauber.', arabic: 'الطبق نظيف.' },
      { german: 'Der Teller ist rund.', arabic: 'الطبق مدور.' },
      { german: 'Der Teller ist leer.', arabic: 'الطبق فاضي.' }
    ]
  },
  { id: 98, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Löffel', arabic: 'الملعقة',
    sentences: [
      { german: 'Der Löffel ist klein.', arabic: 'الملعقة صغيرة.' },
      { german: 'Der Löffel ist sauber.', arabic: 'الملعقة نظيفة.' },
      { german: 'Der Löffel ist da.', arabic: 'الملعقة موجودة.' }
    ]
  },
  { id: 99, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Topf', arabic: 'القدر',
    sentences: [
      { german: 'Der Topf ist groß.', arabic: 'القدر كبير.' },
      { german: 'Der Topf ist heiß.', arabic: 'القدر سخن.' },
      { german: 'Der Topf kocht.', arabic: 'القدر يغلي.' }
    ]
  },
  { id: 100, categoryNum: 5, categoryTitle: 'المنزل والأثاث والأدوات اليومية', german: 'der Kühlschrank', arabic: 'الثلاجة',
    sentences: [
      { german: 'Der Kühlschrank ist kalt.', arabic: 'الثلاجة باردة.' },
      { german: 'Der Kühlschrank ist voll.', arabic: 'الثلاجة مليانة.' },
      { german: 'Der Kühlschrank läuft.', arabic: 'الثلاجة شغالة.' }
    ]
  },

  // الفئة 6: المواصلات والأماكن والمباني
  { id: 101, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Zug', arabic: 'القطار',
    sentences: [
      { german: 'Der Zug ist schnell.', arabic: 'القطار سريع.' },
      { german: 'Der Zug ist pünktlich.', arabic: 'القطار في موعده.' },
      { german: 'Der Zug fährt.', arabic: 'القطار ماشي.' }
    ]
  },
  { id: 102, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Bus', arabic: 'الحافلة',
    sentences: [
      { german: 'Der Bus ist groß.', arabic: 'الحافلة كبيرة.' },
      { german: 'Der Bus ist voll.', arabic: 'الحافلة زحمة.' },
      { german: 'Der Bus hält.', arabic: 'الحافلة تقف.' }
    ]
  },
  { id: 103, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Bahnhof', arabic: 'محطة القطار',
    sentences: [
      { german: 'Der Bahnhof ist groß.', arabic: 'المحطة كبيرة.' },
      { german: 'Der Bahnhof ist nah.', arabic: 'المحطة قريبة.' },
      { german: 'Der Bahnhof ist voll.', arabic: 'المحطة زحمة.' }
    ]
  },
  { id: 104, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Flughafen', arabic: 'المطار',
    sentences: [
      { german: 'Der Flughafen ist modern.', arabic: 'المطار حديث.' },
      { german: 'Der Flughafen ist groß.', arabic: 'المطار كبير.' },
      { german: 'Der Flughafen ist weit.', arabic: 'المطار بعيد.' }
    ]
  },
  { id: 105, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Supermarkt', arabic: 'السوبر ماركت',
    sentences: [
      { german: 'Der Supermarkt ist offen.', arabic: 'السوبر ماركت مفتوح.' },
      { german: 'Der Supermarkt ist groß.', arabic: 'السوبر ماركت كبير.' },
      { german: 'Der Supermarkt ist nah.', arabic: 'السوبر ماركت قريب.' }
    ]
  },
  { id: 106, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Markt', arabic: 'السوق',
    sentences: [
      { german: 'Der Markt ist bunt.', arabic: 'السوق ملون.' },
      { german: 'Der Markt ist voll.', arabic: 'السوق زحمة.' },
      { german: 'Der Markt ist offen.', arabic: 'السوق مفتوح.' }
    ]
  },
  { id: 107, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Laden', arabic: 'المتجر أو الدكان',
    sentences: [
      { german: 'Der Laden ist klein.', arabic: 'المحل صغير.' },
      { german: 'Der Laden ist offen.', arabic: 'المحل مفتوح.' },
      { german: 'Der Laden ist nah.', arabic: 'المحل قريب.' }
    ]
  },
  { id: 108, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Turm', arabic: 'البرج',
    sentences: [
      { german: 'Der Turm ist hoch.', arabic: 'البرج عالٍ.' },
      { german: 'Der Turm ist alt.', arabic: 'البرج قديم.' },
      { german: 'Der Turm ist groß.', arabic: 'البرج كبير.' }
    ]
  },
  { id: 109, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Hafen', arabic: 'الميناء',
    sentences: [
      { german: 'Der Hafen ist groß.', arabic: 'الميناء كبير.' },
      { german: 'Der Hafen ist ruhig.', arabic: 'الميناء هادئ.' },
      { german: 'Der Hafen ist nah.', arabic: 'الميناء قريب.' }
    ]
  },
  { id: 110, categoryNum: 6, categoryTitle: 'المواصلات والأماكن والمباني', german: 'der Flur', arabic: 'الممر أو المدخل',
    sentences: [
      { german: 'Der Flur ist lang.', arabic: 'الممر طويل.' },
      { german: 'Der Flur ist hell.', arabic: 'الممر منور.' },
      { german: 'Der Flur ist sauber.', arabic: 'الممر نظيف.' }
    ]
  },

  // الفئة 7: الملابس والجسم والصحة
  { id: 111, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Schuh', arabic: 'الحذاء',
    sentences: [
      { german: 'Der Schuh ist bequem.', arabic: 'الحذاء مريح.' },
      { german: 'Der Schuh ist neu.', arabic: 'الحذاء جديد.' },
      { german: 'Der Schuh passt.', arabic: 'الحذاء مضبوط.' }
    ]
  },
  { id: 112, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Mantel', arabic: 'المعطف',
    sentences: [
      { german: 'Der Mantel ist warm.', arabic: 'المعطف دافئ.' },
      { german: 'Der Mantel ist lang.', arabic: 'المعطف طويل.' },
      { german: 'Der Mantel ist neu.', arabic: 'المعطف جديد.' }
    ]
  },
  { id: 113, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Hut', arabic: 'القبعة',
    sentences: [
      { german: 'Der Hut ist schick.', arabic: 'القبعة شيك.' },
      { german: 'Der Hut ist leicht.', arabic: 'القبعة خفيفة.' },
      { german: 'Der Hut passt.', arabic: 'القبعة مناسبة.' }
    ]
  },
  { id: 114, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Rock', arabic: 'التنورة',
    sentences: [
      { german: 'Der Rock ist kurz.', arabic: 'التنورة قصيرة.' },
      { german: 'Der Rock ist schön.', arabic: 'التنورة جميلة.' },
      { german: 'Der Rock passt.', arabic: 'التنورة مناسبة.' }
    ]
  },
  { id: 115, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Anzug', arabic: 'البدلة',
    sentences: [
      { german: 'Der Anzug ist schick.', arabic: 'البدلة أنيقة.' },
      { german: 'Der Anzug ist neu.', arabic: 'البدلة جديدة.' },
      { german: 'Der Anzug passt.', arabic: 'البدلة مناسبة.' }
    ]
  },
  { id: 116, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Kopf', arabic: 'الرأس',
    sentences: [
      { german: 'Der Kopf ist klar.', arabic: 'الرأس صاحي.' },
      { german: 'Der Kopf tut weh.', arabic: 'الرأس يوجعني.' },
      { german: 'Der Kopf ist müde.', arabic: 'الرأس تعبان.' }
    ]
  },
  { id: 117, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Arm', arabic: 'الذراع',
    sentences: [
      { german: 'Der Arm ist stark.', arabic: 'الذراع قوي.' },
      { german: 'Der Arm ist lang.', arabic: 'الذراع طويل.' },
      { german: 'Der Arm ist gesund.', arabic: 'الذراع سليم.' }
    ]
  },
  { id: 118, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Fuß', arabic: 'القدم',
    sentences: [
      { german: 'Der Fuß ist müde.', arabic: 'القدم تعبانة.' },
      { german: 'Der Fuß ist stark.', arabic: 'القدم قوية.' },
      { german: 'Der Fuß ist gesund.', arabic: 'القدم سليمة.' }
    ]
  },
  { id: 119, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Finger', arabic: 'الإصبع',
    sentences: [
      { german: 'Der Finger ist klein.', arabic: 'الإصبع صغير.' },
      { german: 'Der Finger ist warm.', arabic: 'الإصبع دافئ.' },
      { german: 'Der Finger zeigt.', arabic: 'الإصبع يشير.' }
    ]
  },
  { id: 120, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Rücken', arabic: 'الظهر',
    sentences: [
      { german: 'Der Rücken ist stark.', arabic: 'الظهر قوي.' },
      { german: 'Der Rücken tut weh.', arabic: 'الظهر يوجعني.' },
      { german: 'Der Rücken ist müde.', arabic: 'الظهر تعبان.' }
    ]
  },
  { id: 121, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Mund', arabic: 'الفم',
    sentences: [
      { german: 'Der Mund ist klein.', arabic: 'الفم صغير.' },
      { german: 'Der Mund lächelt.', arabic: 'الفم يبتسم.' },
      { german: 'Der Mund spricht.', arabic: 'الفم يتكلم.' }
    ]
  },
  { id: 122, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Hals', arabic: 'الرقبة أو الحلق',
    sentences: [
      { german: 'Der Hals ist trocken.', arabic: 'الحلق ناشف.' },
      { german: 'Der Hals tut weh.', arabic: 'الحلق يوجعني.' },
      { german: 'Der Hals ist warm.', arabic: 'الرقبة دافئة.' }
    ]
  },
  { id: 123, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Zahn', arabic: 'السن',
    sentences: [
      { german: 'Der Zahn ist weiß.', arabic: 'السن أبيض.' },
      { german: 'Der Zahn ist gesund.', arabic: 'السن سليم.' },
      { german: 'Der Zahn tut weh.', arabic: 'السن يوجعني.' }
    ]
  },
  { id: 124, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Bart', arabic: 'اللحية',
    sentences: [
      { german: 'Der Bart ist kurz.', arabic: 'اللحية قصيرة.' },
      { german: 'Der Bart ist lang.', arabic: 'اللحية طويلة.' },
      { german: 'Der Bart wächst.', arabic: 'اللحية تنمو.' }
    ]
  },
  { id: 125, categoryNum: 7, categoryTitle: 'الملابس والجسم والصحة', german: 'der Schmerz', arabic: 'الألم',
    sentences: [
      { german: 'Der Schmerz ist stark.', arabic: 'الألم شديد.' },
      { german: 'Der Schmerz ist kurz.', arabic: 'الألم خفيف أو قصير.' },
      { german: 'Der Schmerz vergeht.', arabic: 'الألم يروح.' }
    ]
  },

  // الفئة 8: الحيوانات والطيور والحشرات
  { id: 126, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Hund', arabic: 'الكلب',
    sentences: [
      { german: 'Der Hund ist treu.', arabic: 'الكلب وفي.' },
      { german: 'Der Hund ist mutig.', arabic: 'الكلب شجاع.' },
      { german: 'Der Hund bellt.', arabic: 'الكلب ينبح.' }
    ]
  },
  { id: 127, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Vogel', arabic: 'الطائر',
    sentences: [
      { german: 'Der Vogel ist klein.', arabic: 'الطائر صغير.' },
      { german: 'Der Vogel ist frei.', arabic: 'الطائر حر.' },
      { german: 'Der Vogel fliegt.', arabic: 'الطائر يطير.' }
    ]
  },
  { id: 128, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Löwe', arabic: 'الأسد',
    sentences: [
      { german: 'Der Löwe ist stark.', arabic: 'الأسد قوي.' },
      { german: 'Der Löwe ist mutig.', arabic: 'الأسد شجاع.' },
      { german: 'Der Löwe brüllt.', arabic: 'الأسد يزأر.' }
    ]
  },
  { id: 129, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Elefant', arabic: 'الفيل',
    sentences: [
      { german: 'Der Elefant ist groß.', arabic: 'الفيل ضخم.' },
      { german: 'Der Elefant ist stark.', arabic: 'الفيل قوي.' },
      { german: 'Der Elefant geht.', arabic: 'الفيل يمشي.' }
    ]
  },
  { id: 130, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Bär', arabic: 'الدب',
    sentences: [
      { german: 'Der Bär ist groß.', arabic: 'الدب كبير.' },
      { german: 'Der Bär ist stark.', arabic: 'الدب قوي.' },
      { german: 'Der Bär schläft.', arabic: 'الدب نايم.' }
    ]
  },
  { id: 131, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Wolf', arabic: 'الذئب',
    sentences: [
      { german: 'Der Wolf ist schnell.', arabic: 'الذئب سريع.' },
      { german: 'Der Wolf ist stark.', arabic: 'الذئب قوي.' },
      { german: 'Der Wolf läuft.', arabic: 'الذئب يجري.' }
    ]
  },
  { id: 132, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Fuchs', arabic: 'الثعلب',
    sentences: [
      { german: 'Der Fuchs ist schlau.', arabic: 'الثعلب ذكي وماكر.' },
      { german: 'Der Fuchs ist rot.', arabic: 'الثعلب أحمر.' },
      { german: 'Der Fuchs läuft.', arabic: 'الثعلب يجري.' }
    ]
  },
  { id: 133, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Hahn', arabic: 'الديك',
    sentences: [
      { german: 'Der Hahn ist laut.', arabic: 'الديك صوته عالٍ.' },
      { german: 'Der Hahn ist wach.', arabic: 'الديك صاحي.' },
      { german: 'Der Hahn kräht.', arabic: 'الديك يصيح.' }
    ]
  },
  { id: 134, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Adler', arabic: 'النسر',
    sentences: [
      { german: 'Der Adler ist stark.', arabic: 'النسر قوي.' },
      { german: 'Der Adler ist mutig.', arabic: 'النسر شجاع.' },
      { german: 'Der Adler fliegt.', arabic: 'النسر يطير.' }
    ]
  },
  { id: 135, categoryNum: 8, categoryTitle: 'الحيوانات والطيور والحشرات', german: 'der Schmetterling', arabic: 'الفراشة',
    sentences: [
      { german: 'Der Schmetterling ist bunt.', arabic: 'الفراشة ملونة.' },
      { german: 'Der Schmetterling ist leicht.', arabic: 'الفراشة خفيفة.' },
      { german: 'Der Schmetterling fliegt.', arabic: 'الفراشة تطير.' }
    ]
  },

  // الفئة 9: المشاعر والأفكار والمفاهيم المجردة
  { id: 136, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Gedanke', arabic: 'الفكرة',
    sentences: [
      { german: 'Der Gedanke ist klar.', arabic: 'الفكرة واضحة.' },
      { german: 'Der Gedanke ist gut.', arabic: 'الفكرة كويسة.' },
      { german: 'Der Gedanke hilft.', arabic: 'الفكرة مفيدة.' }
    ]
  },
  { id: 137, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Traum', arabic: 'الحلم',
    sentences: [
      { german: 'Der Traum ist schön.', arabic: 'الحلم جميل.' },
      { german: 'Der Traum ist groß.', arabic: 'الحلم كبير.' },
      { german: 'Der Traum bleibt.', arabic: 'الحلم موجود.' }
    ]
  },
  { id: 138, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Wunsch', arabic: 'الرغبة أو الأمنية',
    sentences: [
      { german: 'Der Wunsch ist klar.', arabic: 'الأمنية واضحة.' },
      { german: 'Der Wunsch ist groß.', arabic: 'الأمنية كبيرة.' },
      { german: 'Der Wunsch ist da.', arabic: 'الأمنية موجودة.' }
    ]
  },
  { id: 139, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Plan', arabic: 'الخطة',
    sentences: [
      { german: 'Der Plan ist gut.', arabic: 'الخطة كويسة.' },
      { german: 'Der Plan ist klar.', arabic: 'الخطة واضحة.' },
      { german: 'Der Plan klappt.', arabic: 'الخطة شغالة كويس.' }
    ]
  },
  { id: 140, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Erfolg', arabic: 'النجاح',
    sentences: [
      { german: 'Der Erfolg ist groß.', arabic: 'النجاح كبير.' },
      { german: 'Der Erfolg ist nah.', arabic: 'النجاح قريب.' },
      { german: 'Der Erfolg kommt.', arabic: 'النجاح جاي.' }
    ]
  },
  { id: 141, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Fehler', arabic: 'الخطأ',
    sentences: [
      { german: 'Der Fehler ist klein.', arabic: 'الخطأ صغير.' },
      { german: 'Der Fehler ist klar.', arabic: 'الخطأ واضح.' },
      { german: 'Der Fehler passiert.', arabic: 'الخطأ يحصل.' }
    ]
  },
  { id: 142, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Grund', arabic: 'السبب',
    sentences: [
      { german: 'Der Grund ist klar.', arabic: 'السبب واضح.' },
      { german: 'Der Grund ist wichtig.', arabic: 'السبب مهم.' },
      { german: 'Der Grund ist da.', arabic: 'السبب موجود.' }
    ]
  },
  { id: 143, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Zweck', arabic: 'الغرض أو الهدف',
    sentences: [
      { german: 'Der Zweck ist klar.', arabic: 'الهدف واضح.' },
      { german: 'Der Zweck ist gut.', arabic: 'الهدف كويس.' },
      { german: 'Der Zweck passt.', arabic: 'الهدف مناسب.' }
    ]
  },
  { id: 144, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Spaß', arabic: 'المرح أو المتعة',
    sentences: [
      { german: 'Der Spaß ist groß.', arabic: 'المرح كبير.' },
      { german: 'Der Spaß ist da.', arabic: 'المرح موجود.' },
      { german: 'Der Spaß bleibt.', arabic: 'المرح مستمر.' }
    ]
  },
  { id: 145, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Streit', arabic: 'الشجار أو الخلاف',
    sentences: [
      { german: 'Der Streit ist dumm.', arabic: 'الخلاف مش كويس.' },
      { german: 'Der Streit ist vorbei.', arabic: 'الخلاف انتهى.' },
      { german: 'Der Streit schadet.', arabic: 'الخلاف يضر.' }
    ]
  },
  { id: 146, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Frieden', arabic: 'السلام',
    sentences: [
      { german: 'Der Frieden ist wichtig.', arabic: 'السلام مهم.' },
      { german: 'Der Frieden ist ruhig.', arabic: 'السلام هادئ.' },
      { german: 'Der Frieden hilft.', arabic: 'السلام ينفع.' }
    ]
  },
  { id: 147, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Krieg', arabic: 'الحرب',
    sentences: [
      { german: 'Der Krieg ist hart.', arabic: 'الحرب صعبة.' },
      { german: 'Der Krieg ist schlimm.', arabic: 'الحرب وحشة.' },
      { german: 'Der Krieg schadet.', arabic: 'الحرب تضر.' }
    ]
  },
  { id: 148, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Mut', arabic: 'الشجاعة',
    sentences: [
      { german: 'Der Mut ist stark.', arabic: 'الشجاعة قوية.' },
      { german: 'Der Mut ist wichtig.', arabic: 'الشجاعة مهمة.' },
      { german: 'Der Mut hilft.', arabic: 'الشجاعة تساعد.' }
    ]
  },
  { id: 149, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Stolz', arabic: 'الفخر',
    sentences: [
      { german: 'Der Stolz ist groß.', arabic: 'الفخر كبير.' },
      { german: 'Der Stolz ist da.', arabic: 'الفخر موجود.' },
      { german: 'Der Stolz wächst.', arabic: 'الفخر يزيد.' }
    ]
  },
  { id: 150, categoryNum: 9, categoryTitle: 'المشاعر والأفكار والمفاهيم المجردة', german: 'der Eindruck', arabic: 'الانطباع',
    sentences: [
      { german: 'Der Eindruck ist gut.', arabic: 'الانطباع كويس.' },
      { german: 'Der Eindruck ist stark.', arabic: 'الانطباع قوي.' },
      { german: 'Der Eindruck bleibt.', arabic: 'الانطباع يبقى.' }
    ]
  },

  // الفئة 10: العمل والدراسة والمجتمع والرياضة
  { id: 151, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Beruf', arabic: 'المهنة',
    sentences: [
      { german: 'Der Beruf ist wichtig.', arabic: 'المهنة مهمة.' },
      { german: 'Der Beruf ist sicher.', arabic: 'المهنة مضمونة.' },
      { german: 'Der Beruf passt.', arabic: 'المهنة مناسبة.' }
    ]
  },
  { id: 152, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Lohn', arabic: 'الأجر',
    sentences: [
      { german: 'Der Lohn ist fair.', arabic: 'الأجر عادل.' },
      { german: 'Der Lohn ist gut.', arabic: 'الأجر كويس.' },
      { german: 'Der Lohn kommt.', arabic: 'الأجر ينزل.' }
    ]
  },
  { id: 153, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Vertrag', arabic: 'العقد',
    sentences: [
      { german: 'Der Vertrag ist klar.', arabic: 'العقد واضح.' },
      { german: 'Der Vertrag ist neu.', arabic: 'العقد جديد.' },
      { german: 'Der Vertrag gilt.', arabic: 'العقد ساري.' }
    ]
  },
  { id: 154, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Termin', arabic: 'الموعد',
    sentences: [
      { german: 'Der Termin ist fest.', arabic: 'الموعد ثابت.' },
      { german: 'Der Termin ist früh.', arabic: 'الموعد بدري.' },
      { german: 'Der Termin steht.', arabic: 'الموعد محدد.' }
    ]
  },
  { id: 155, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Kurs', arabic: 'الدورة أو الكورس',
    sentences: [
      { german: 'Der Kurs ist gut.', arabic: 'الكورس كويس.' },
      { german: 'Der Kurs ist kurz.', arabic: 'الكورس قصير.' },
      { german: 'Der Kurs beginnt.', arabic: 'الكورس يبدأ.' }
    ]
  },
  { id: 156, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Unterricht', arabic: 'الحصة أو التدريس',
    sentences: [
      { german: 'Der Unterricht ist klar.', arabic: 'الحصة واضحة.' },
      { german: 'Der Unterricht ist gut.', arabic: 'الحصة كويسة.' },
      { german: 'Der Unterricht läuft.', arabic: 'الحصة شغالة.' }
    ]
  },
  { id: 157, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Test', arabic: 'الاختبار',
    sentences: [
      { german: 'Der Test ist leicht.', arabic: 'الاختبار سهل.' },
      { german: 'Der Test ist kurz.', arabic: 'الاختبار قصير.' },
      { german: 'Der Test läuft.', arabic: 'الاختبار شغال.' }
    ]
  },
  { id: 158, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Sport', arabic: 'الرياضة',
    sentences: [
      { german: 'Der Sport ist gesund.', arabic: 'الرياضة صحية.' },
      { german: 'Der Sport ist gut.', arabic: 'الرياضة مفيدة.' },
      { german: 'Der Sport stärkt.', arabic: 'الرياضة تقوي.' }
    ]
  },
  { id: 159, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Fußball', arabic: 'كرة القدم',
    sentences: [
      { german: 'Der Fußball ist beliebt.', arabic: 'كرة القدم محبوبة.' },
      { german: 'Der Fußball ist schnell.', arabic: 'كرة القدم سريعة.' },
      { german: 'Der Fußball macht Spaß.', arabic: 'كرة القدم ممتعة.' }
    ]
  },
  { id: 160, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Sieg', arabic: 'الفوز',
    sentences: [
      { german: 'Der Sieg ist groß.', arabic: 'الفوز كبير.' },
      { german: 'Der Sieg ist verdient.', arabic: 'الفوز مستحق.' },
      { german: 'Der Sieg freut.', arabic: 'الفوز يفرح.' }
    ]
  },
  { id: 161, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Preis', arabic: 'السعر أو الجائزة',
    sentences: [
      { german: 'Der Preis ist fair.', arabic: 'السعر معقول.' },
      { german: 'Der Preis ist niedrig.', arabic: 'السعر قليل.' },
      { german: 'Der Preis stimmt.', arabic: 'السعر مضبوط.' }
    ]
  },
  { id: 162, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Kunde', arabic: 'العميل',
    sentences: [
      { german: 'Der Kunde ist zufrieden.', arabic: 'العميل راضي.' },
      { german: 'Der Kunde ist nett.', arabic: 'العميل لطيف.' },
      { german: 'Der Kunde fragt.', arabic: 'العميل يسأل.' }
    ]
  },
  { id: 163, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Staat', arabic: 'الدولة',
    sentences: [
      { german: 'Der Staat ist stark.', arabic: 'الدولة قوية.' },
      { german: 'Der Staat ist groß.', arabic: 'الدولة كبيرة.' },
      { german: 'Der Staat hilft.', arabic: 'الدولة تساعد.' }
    ]
  },
  { id: 164, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Bürger', arabic: 'المواطن',
    sentences: [
      { german: 'Der Bürger ist aktiv.', arabic: 'المواطن نشيط.' },
      { german: 'Der Bürger ist wichtig.', arabic: 'المواطن مهم.' },
      { german: 'Der Bürger wählt.', arabic: 'المواطن ينتخب.' }
    ]
  },
  { id: 165, categoryNum: 10, categoryTitle: 'العمل والدراسة والمجتمع والرياضة', german: 'der Verein', arabic: 'النادي أو الجمعية',
    sentences: [
      { german: 'Der Verein ist aktiv.', arabic: 'النادي نشيط.' },
      { german: 'Der Verein ist alt.', arabic: 'النادي قديم.' },
      { german: 'Der Verein hilft.', arabic: 'النادي يساعد.' }
    ]
  },

  // الفئة 11: كلمات إضافية يومية بأداة (der)
  { id: 166, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Name', arabic: 'الاسم',
    sentences: [
      { german: 'Der Name ist bekannt.', arabic: 'الاسم معروف.' },
      { german: 'Der Name ist kurz.', arabic: 'الاسم قصير.' },
      { german: 'Der Name passt.', arabic: 'الاسم مناسب.' }
    ]
  },
  { id: 167, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Ort', arabic: 'المكان',
    sentences: [
      { german: 'Der Ort ist ruhig.', arabic: 'المكان هادئ.' },
      { german: 'Der Ort ist schön.', arabic: 'المكان جميل.' },
      { german: 'Der Ort ist nah.', arabic: 'المكان قريب.' }
    ]
  },
  { id: 168, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Teil', arabic: 'الجزء',
    sentences: [
      { german: 'Der Teil ist klein.', arabic: 'الجزء صغير.' },
      { german: 'Der Teil ist wichtig.', arabic: 'الجزء مهم.' },
      { german: 'Der Teil passt.', arabic: 'الجزء يركب.' }
    ]
  },
  { id: 169, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Anfangspunkt', arabic: 'نقطة البداية',
    sentences: [
      { german: 'Der Anfangspunkt ist klar.', arabic: 'نقطة البداية واضحة.' },
      { german: 'Der Anfangspunkt ist nah.', arabic: 'نقطة البداية قريبة.' },
      { german: 'Der Anfangspunkt steht.', arabic: 'نقطة البداية محددة.' }
    ]
  },
  { id: 170, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Ausgang', arabic: 'المخرج',
    sentences: [
      { german: 'Der Ausgang ist frei.', arabic: 'المخرج فاضي.' },
      { german: 'Der Ausgang ist nah.', arabic: 'المخرج قريب.' },
      { german: 'Der Ausgang ist offen.', arabic: 'المخرج مفتوح.' }
    ]
  },
  { id: 171, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Eingang', arabic: 'المدخل',
    sentences: [
      { german: 'Der Eingang ist breit.', arabic: 'المدخل واسع.' },
      { german: 'Der Eingang ist hell.', arabic: 'المدخل منور.' },
      { german: 'Der Eingang ist offen.', arabic: 'المدخل مفتوح.' }
    ]
  },
  { id: 172, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Aufzug / der Lift', arabic: 'المصعد',
    sentences: [
      { german: 'Der Aufzug ist schnell.', arabic: 'المصعد سريع.' },
      { german: 'Der Aufzug ist neu.', arabic: 'المصعد جديد.' },
      { german: 'Der Aufzug fährt.', arabic: 'المصعد شغال.' }
    ]
  },
  { id: 173, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Balkon', arabic: 'الشرفة',
    sentences: [
      { german: 'Der Balkon ist sonnig.', arabic: 'الشرفة مشمسة.' },
      { german: 'Der Balkon ist klein.', arabic: 'الشرفة صغيرة.' },
      { german: 'Der Balkon ist offen.', arabic: 'الشرفة مفتوحة.' }
    ]
  },
  { id: 174, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Keller', arabic: 'القبو',
    sentences: [
      { german: 'Der Keller ist kühl.', arabic: 'القبو بارد.' },
      { german: 'Der Keller ist tief.', arabic: 'القبو عميق.' },
      { german: 'Der Keller ist trocken.', arabic: 'القبو ناشف.' }
    ]
  },
  { id: 175, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Boden', arabic: 'الأرضية',
    sentences: [
      { german: 'Der Boden ist sauber.', arabic: 'الأرضية نظيفة.' },
      { german: 'Der Boden ist glatt.', arabic: 'الأرضية ناعمة.' },
      { german: 'Der Boden ist fest.', arabic: 'الأرضية ثابتة.' }
    ]
  },
  { id: 176, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Deckel', arabic: 'الغطاء',
    sentences: [
      { german: 'Der Deckel ist rund.', arabic: 'الغطاء مدور.' },
      { german: 'Der Deckel ist fest.', arabic: 'الغطاء ثابت.' },
      { german: 'Der Deckel passt.', arabic: 'الغطاء مناسب.' }
    ]
  },
  { id: 177, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Koffer', arabic: 'حقيبة السفر',
    sentences: [
      { german: 'Der Koffer ist schwer.', arabic: 'الشنطة ثقيلة.' },
      { german: 'Der Koffer ist groß.', arabic: 'الشنطة كبيرة.' },
      { german: 'Der Koffer ist fertig.', arabic: 'الشنطة جاهزة.' }
    ]
  },
  { id: 178, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Rucksack', arabic: 'حقيبة الظهر',
    sentences: [
      { german: 'Der Rucksack ist leicht.', arabic: 'شنطة الظهر خفيفة.' },
      { german: 'Der Rucksack ist gut.', arabic: 'شنطة الظهر عملية.' },
      { german: 'Der Rucksack ist voll.', arabic: 'شنطة الظهر مليانة.' }
    ]
  },
  { id: 179, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Regenschirm', arabic: 'المظلة',
    sentences: [
      { german: 'Der Regenschirm ist groß.', arabic: 'الشمسية كبيرة.' },
      { german: 'Der Regenschirm ist gut.', arabic: 'الشمسية مفيدة.' },
      { german: 'Der Regenschirm hilft.', arabic: 'الشمسية تحمي.' }
    ]
  },
  { id: 180, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Kalender', arabic: 'التقويم',
    sentences: [
      { german: 'Der Kalender ist neu.', arabic: 'التقويم جديد.' },
      { german: 'Der Kalender ist klar.', arabic: 'التقويم واضح.' },
      { german: 'Der Kalender hilft.', arabic: 'التقويم يساعد.' }
    ]
  },
  { id: 181, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Fernseher', arabic: 'التلفاز',
    sentences: [
      { german: 'Der Fernseher ist groß.', arabic: 'التلفاز كبير.' },
      { german: 'Der Fernseher ist neu.', arabic: 'التلفاز جديد.' },
      { german: 'Der Fernseher läuft.', arabic: 'التلفاز شغال.' }
    ]
  },
  { id: 182, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Film', arabic: 'الفيلم',
    sentences: [
      { german: 'Der Film ist gut.', arabic: 'الفيلم حلو.' },
      { german: 'Der Film ist kurz.', arabic: 'الفيلم قصير.' },
      { german: 'Der Film beginnt.', arabic: 'الفيلم يبدأ.' }
    ]
  },
  { id: 183, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Ton', arabic: 'الصوت أو النغمة',
    sentences: [
      { german: 'Der Ton ist klar.', arabic: 'الصوت واضح.' },
      { german: 'Der Ton ist nett.', arabic: 'النبرة لطيفة.' },
      { german: 'Der Ton klingt.', arabic: 'الصوت مسموع.' }
    ]
  },
  { id: 184, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Satz', arabic: 'الجملة',
    sentences: [
      { german: 'Der Satz ist kurz.', arabic: 'الجملة قصيرة.' },
      { german: 'Der Satz ist klar.', arabic: 'الجملة واضحة.' },
      { german: 'Der Satz passt.', arabic: 'الجملة صحيحة.' }
    ]
  },
  { id: 185, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Text', arabic: 'النص',
    sentences: [
      { german: 'Der Text ist leicht.', arabic: 'النص سهل.' },
      { german: 'Der Text ist kurz.', arabic: 'النص قصير.' },
      { german: 'Der Text hilft.', arabic: 'النص مفيد.' }
    ]
  },
  { id: 186, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Briefumschlag', arabic: 'الظرف',
    sentences: [
      { german: 'Der Briefumschlag ist weiß.', arabic: 'الظرف أبيض.' },
      { german: 'Der Briefumschlag ist klein.', arabic: 'الظرف صغير.' },
      { german: 'Der Briefumschlag ist zu.', arabic: 'الظرف مقفول.' }
    ]
  },
  { id: 187, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Zettel', arabic: 'الورقة الصغيرة',
    sentences: [
      { german: 'Der Zettel ist klein.', arabic: 'الورقة صغيرة.' },
      { german: 'Der Zettel ist wichtig.', arabic: 'الورقة مهمة.' },
      { german: 'Der Zettel liegt da.', arabic: 'الورقة هناك.' }
    ]
  },
  { id: 188, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Kuli', arabic: 'قلم حبر',
    sentences: [
      { german: 'Der Kuli ist blau.', arabic: 'القلم أزرق.' },
      { german: 'Der Kuli ist neu.', arabic: 'القلم جديد.' },
      { german: 'Der Kuli schreibt.', arabic: 'القلم يكتب.' }
    ]
  },
  { id: 189, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Bleistift', arabic: 'قلم رصاص',
    sentences: [
      { german: 'Der Bleistift ist lang.', arabic: 'قلم الرصاص طويل.' },
      { german: 'Der Bleistift ist spitz.', arabic: 'قلم الرصاص مبري.' },
      { german: 'Der Bleistift schreibt.', arabic: 'قلم الرصاص يكتب.' }
    ]
  },
  { id: 190, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Schwamm', arabic: 'الإسفنجة',
    sentences: [
      { german: 'Der Schwamm ist weich.', arabic: 'الإسفنجة طرية.' },
      { german: 'Der Schwamm ist nass.', arabic: 'الإسفنجة مبلولة.' },
      { german: 'Der Schwamm hilft.', arabic: 'الإسفنجة تنظف.' }
    ]
  },
  { id: 191, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Besen', arabic: 'المكنسة',
    sentences: [
      { german: 'Der Besen ist neu.', arabic: 'المكنسة جديدة.' },
      { german: 'Der Besen ist lang.', arabic: 'المكنسة طويلة.' },
      { german: 'Der Besen steht da.', arabic: 'المكنسة واقفة.' }
    ]
  },
  { id: 192, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Eimer', arabic: 'الدلو',
    sentences: [
      { german: 'Der Eimer ist voll.', arabic: 'الجردل مليان.' },
      { german: 'Der Eimer ist leer.', arabic: 'الجردل فاضي.' },
      { german: 'Der Eimer ist groß.', arabic: 'الجردل كبير.' }
    ]
  },
  { id: 193, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Hammer', arabic: 'المطرقة',
    sentences: [
      { german: 'Der Hammer ist schwer.', arabic: 'المطرقة ثقيلة.' },
      { german: 'Der Hammer ist stark.', arabic: 'المطرقة قوية.' },
      { german: 'Der Hammer hilft.', arabic: 'المطرقة تفيد.' }
    ]
  },
  { id: 194, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Nagel', arabic: 'المسمار أو الظفر',
    sentences: [
      { german: 'Der Nagel ist klein.', arabic: 'المسمار صغير.' },
      { german: 'Der Nagel ist spitz.', arabic: 'المسمار مدبب.' },
      { german: 'Der Nagel hält.', arabic: 'المسمار ثابت.' }
    ]
  },
  { id: 195, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Draht', arabic: 'السلك',
    sentences: [
      { german: 'Der Draht ist dünn.', arabic: 'السلك رفيع.' },
      { german: 'Der Draht ist lang.', arabic: 'السلك طويل.' },
      { german: 'Der Draht ist fest.', arabic: 'السلك قوي.' }
    ]
  },
  { id: 196, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Faden', arabic: 'الخيط',
    sentences: [
      { german: 'Der Faden ist dünn.', arabic: 'الخيط رفيع.' },
      { german: 'Der Faden ist lang.', arabic: 'الخيط طويل.' },
      { german: 'Der Faden hält.', arabic: 'الخيط متين.' }
    ]
  },
  { id: 197, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Knopf', arabic: 'الزر',
    sentences: [
      { german: 'Der Knopf ist klein.', arabic: 'الزرار صغير.' },
      { german: 'Der Knopf ist rund.', arabic: 'الزرار مدور.' },
      { german: 'Der Knopf passt.', arabic: 'الزرار مناسب.' }
    ]
  },
  { id: 198, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Kragen', arabic: 'الياقة',
    sentences: [
      { german: 'Der Kragen ist sauber.', arabic: 'الياقة نظيفة.' },
      { german: 'Der Kragen ist weiß.', arabic: 'الياقة بيضاء.' },
      { german: 'Der Kragen passt.', arabic: 'الياقة مضبوطة.' }
    ]
  },
  { id: 199, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Gürtel', arabic: 'الحزام',
    sentences: [
      { german: 'Der Gürtel ist schwarz.', arabic: 'الحزام أسود.' },
      { german: 'Der Gürtel ist lang.', arabic: 'الحزام طويل.' },
      { german: 'Der Gürtel passt.', arabic: 'الحزام مناسب.' }
    ]
  },
  { id: 200, categoryNum: 11, categoryTitle: 'كلمات إضافية يومية بأداة (der)', german: 'der Ring', arabic: 'الخاتم',
    sentences: [
      { german: 'Der Ring ist klein.', arabic: 'الخاتم صغير.' },
      { german: 'Der Ring ist schön.', arabic: 'الخاتم جميل.' },
      { german: 'Der Ring glänzt.', arabic: 'الخاتم يلمع.' }
    ]
  },

  // الفئة 12: كلمات إضافية متقدمة بأداة (der)
  { id: 201, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Begriff', arabic: 'المصطلح أو المفهوم',
    sentences: [
      { german: 'Der Begriff ist klar.', arabic: 'المصطلح واضح.' },
      { german: 'Der Begriff ist neu.', arabic: 'المصطلح جديد.' },
      { german: 'Der Begriff passt.', arabic: 'المصطلح مناسب.' }
    ]
  },
  { id: 202, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Zusammenhang', arabic: 'السياق أو الترابط',
    sentences: [
      { german: 'Der Zusammenhang ist klar.', arabic: 'الترابط واضح.' },
      { german: 'Der Zusammenhang ist wichtig.', arabic: 'السياق مهم.' },
      { german: 'Der Zusammenhang hilft.', arabic: 'الربط يوضح المعنى.' }
    ]
  },
  { id: 203, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Vorteil', arabic: 'الميزة',
    sentences: [
      { german: 'Der Vorteil ist groß.', arabic: 'الميزة كبيرة.' },
      { german: 'Der Vorteil ist klar.', arabic: 'الميزة واضحة.' },
      { german: 'Der Vorteil hilft.', arabic: 'الميزة مفيدة.' }
    ]
  },
  { id: 204, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Nachteil', arabic: 'العيب أو الضرر',
    sentences: [
      { german: 'Der Nachteil ist klein.', arabic: 'العيب بسيط.' },
      { german: 'Der Nachteil ist klar.', arabic: 'العيب واضح.' },
      { german: 'Der Nachteil stört.', arabic: 'العيب يضايق.' }
    ]
  },
  { id: 205, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Einfluss', arabic: 'التأثير',
    sentences: [
      { german: 'Der Einfluss ist stark.', arabic: 'التأثير قوي.' },
      { german: 'Der Einfluss ist groß.', arabic: 'التأثير كبير.' },
      { german: 'Der Einfluss bleibt.', arabic: 'التأثير مستمر.' }
    ]
  },
  { id: 206, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Fortschritt', arabic: 'التقدم',
    sentences: [
      { german: 'Der Fortschritt ist groß.', arabic: 'التقدم كبير.' },
      { german: 'Der Fortschritt ist gut.', arabic: 'التقدم كويس.' },
      { german: 'Der Fortschritt wächst.', arabic: 'التقدم مستمر.' }
    ]
  },
  { id: 207, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Rückschritt', arabic: 'التراجع',
    sentences: [
      { german: 'Der Rückschritt ist klein.', arabic: 'التراجع بسيط.' },
      { german: 'Der Rückschritt ist schade.', arabic: 'التراجع خسارة.' },
      { german: 'Der Rückschritt bremst.', arabic: 'التراجع يبطئ.' }
    ]
  },
  { id: 208, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Zustand', arabic: 'الحالة',
    sentences: [
      { german: 'Der Zustand ist gut.', arabic: 'الحالة كويسة.' },
      { german: 'Der Zustand ist stabil.', arabic: 'الحالة مستقرة.' },
      { german: 'Der Zustand ist klar.', arabic: 'الحالة واضحة.' }
    ]
  },
  { id: 209, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Vorgang', arabic: 'العملية أو الإجراء',
    sentences: [
      { german: 'Der Vorgang ist einfach.', arabic: 'الإجراء بسيط.' },
      { german: 'Der Vorgang ist schnell.', arabic: 'العملية سريعة.' },
      { german: 'Der Vorgang läuft.', arabic: 'الإجراء شغال.' }
    ]
  },
  { id: 210, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Ablauf', arabic: 'المسار أو السير',
    sentences: [
      { german: 'Der Ablauf ist klar.', arabic: 'المسار واضح.' },
      { german: 'Der Ablauf ist gut.', arabic: 'السير منظم.' },
      { german: 'Der Ablauf steht.', arabic: 'الترتيب جاهز.' }
    ]
  },
  { id: 211, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Inhalt', arabic: 'المحتوى',
    sentences: [
      { german: 'Der Inhalt ist klar.', arabic: 'المحتوى واضح.' },
      { german: 'Der Inhalt ist gut.', arabic: 'المحتوى كويس.' },
      { german: 'Der Inhalt passt.', arabic: 'المحتوى مناسب.' }
    ]
  },
  { id: 212, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Umfang', arabic: 'النطاق أو الحجم',
    sentences: [
      { german: 'Der Umfang ist groß.', arabic: 'الحجم كبير.' },
      { german: 'Der Umfang ist klar.', arabic: 'النطاق واضح.' },
      { german: 'Der Umfang passt.', arabic: 'الحجم مناسب.' }
    ]
  },
  { id: 213, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Wert', arabic: 'القيمة',
    sentences: [
      { german: 'Der Wert ist hoch.', arabic: 'القيمة عالية.' },
      { german: 'Der Wert ist groß.', arabic: 'القيمة كبيرة.' },
      { german: 'Der Wert bleibt.', arabic: 'القيمة ثابتة.' }
    ]
  },
  { id: 214, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Anspruch', arabic: 'الاستحقاق أو المتطلب',
    sentences: [
      { german: 'Der Anspruch ist hoch.', arabic: 'المتطلب عالٍ.' },
      { german: 'Der Anspruch ist klar.', arabic: 'الاستحقاق واضح.' },
      { german: 'Der Anspruch gilt.', arabic: 'الطلب قائم.' }
    ]
  },
  { id: 215, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Bedarf', arabic: 'الاحتياج',
    sentences: [
      { german: 'Der Bedarf ist groß.', arabic: 'الاحتياج كبير.' },
      { german: 'Der Bedarf ist da.', arabic: 'الاحتياج موجود.' },
      { german: 'Der Bedarf steigt.', arabic: 'الاحتياج يزيد.' }
    ]
  },
  { id: 216, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Mangel', arabic: 'النقص',
    sentences: [
      { german: 'Der Mangel ist klein.', arabic: 'النقص بسيط.' },
      { german: 'Der Mangel ist klar.', arabic: 'النقص واضح.' },
      { german: 'Der Mangel stört.', arabic: 'النقص يأثر.' }
    ]
  },
  { id: 217, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Überschuss', arabic: 'الفائض',
    sentences: [
      { german: 'Der Überschuss ist groß.', arabic: 'الفائض كبير.' },
      { german: 'Der Überschuss ist da.', arabic: 'الفائض موجود.' },
      { german: 'Der Überschuss hilft.', arabic: 'الفائض يفيد.' }
    ]
  },
  { id: 218, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Gewinn', arabic: 'الربح',
    sentences: [
      { german: 'Der Gewinn ist groß.', arabic: 'الربح كبير.' },
      { german: 'Der Gewinn ist gut.', arabic: 'الربح كويس.' },
      { german: 'Der Gewinn steigt.', arabic: 'الربح يزيد.' }
    ]
  },
  { id: 219, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Verlust', arabic: 'الخسارة',
    sentences: [
      { german: 'Der Verlust ist klein.', arabic: 'الخسارة بسيطة.' },
      { german: 'Der Verlust ist schmerzhaft.', arabic: 'الخسارة مؤلمة.' },
      { german: 'Der Verlust schmerzt.', arabic: 'الخسارة تزعل.' }
    ]
  },
  { id: 220, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Schaden', arabic: 'الضرر أو التلف',
    sentences: [
      { german: 'Der Schaden ist klein.', arabic: 'الضرر بسيط.' },
      { german: 'Der Schaden ist groß.', arabic: 'التلف كبير.' },
      { german: 'Der Schaden ist sichtbar.', arabic: 'الضرر واضح.' }
    ]
  },
  { id: 221, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Nutzen', arabic: 'النفع أو الفائدة',
    sentences: [
      { german: 'Der Nutzen ist groß.', arabic: 'الفائدة كبيرة.' },
      { german: 'Der Nutzen ist klar.', arabic: 'النفع واضح.' },
      { german: 'Der Nutzen zählt.', arabic: 'الفائدة مهمة.' }
    ]
  },
  { id: 222, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Schutz', arabic: 'الحماية',
    sentences: [
      { german: 'Der Schutz ist stark.', arabic: 'الحماية قوية.' },
      { german: 'Der Schutz ist wichtig.', arabic: 'الحماية مهمة.' },
      { german: 'Der Schutz hilft.', arabic: 'الحماية تحفظ.' }
    ]
  },
  { id: 223, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Widerstand', arabic: 'المقاومة',
    sentences: [
      { german: 'Der Widerstand ist stark.', arabic: 'المقاومة قوية.' },
      { german: 'Der Widerstand ist da.', arabic: 'المقاومة موجودة.' },
      { german: 'Der Widerstand wächst.', arabic: 'المقاومة تزيد.' }
    ]
  },
  { id: 224, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Druck', arabic: 'الضغط',
    sentences: [
      { german: 'Der Druck ist hoch.', arabic: 'الضغط عالٍ.' },
      { german: 'Der Druck ist stark.', arabic: 'الضغط قوي.' },
      { german: 'Der Druck steigt.', arabic: 'الضغط يزيد.' }
    ]
  },
  { id: 225, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Zugzwang', arabic: 'الإلزام بالتحرك',
    sentences: [
      { german: 'Der Zugzwang ist groß.', arabic: 'الضغط للتحرك كبير.' },
      { german: 'Der Zugzwang ist da.', arabic: 'الوضع يفرض التحرك.' },
      { german: 'Der Zugzwang drängt.', arabic: 'الوضع يضغط للقرار.' }
    ]
  },
  { id: 226, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Kompromiss', arabic: 'التسوية أو الحل الوسط',
    sentences: [
      { german: 'Der Kompromiss ist gut.', arabic: 'الحل الوسط كويس.' },
      { german: 'Der Kompromiss ist fair.', arabic: 'التسوية عادلة.' },
      { german: 'Der Kompromiss hilft.', arabic: 'الحل الوسط ينفع.' }
    ]
  },
  { id: 227, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Konsens', arabic: 'الإجماع أو التوافق',
    sentences: [
      { german: 'Der Konsens ist wichtig.', arabic: 'التوافق مهم.' },
      { german: 'Der Konsens ist klar.', arabic: 'الاتفاق واضح.' },
      { german: 'Der Konsens hilft.', arabic: 'التوافق يجمع الكل.' }
    ]
  },
  { id: 228, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Konflikt', arabic: 'الصراع',
    sentences: [
      { german: 'Der Konflikt ist alt.', arabic: 'الصراع قديم.' },
      { german: 'Der Konflikt ist hart.', arabic: 'الصراع صعب.' },
      { german: 'Der Konflikt schadet.', arabic: 'الصراع يضر.' }
    ]
  },
  { id: 229, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Verdacht', arabic: 'الشك أو الاشتباه',
    sentences: [
      { german: 'Der Verdacht ist stark.', arabic: 'الشك قوي.' },
      { german: 'Der Verdacht ist da.', arabic: 'الاشتباه موجود.' },
      { german: 'Der Verdacht wächst.', arabic: 'الشك يزيد.' }
    ]
  },
  { id: 230, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Beweis', arabic: 'الدليل',
    sentences: [
      { german: 'Der Beweis ist klar.', arabic: 'الدليل واضح.' },
      { german: 'Der Beweis ist stark.', arabic: 'الدليل قوي.' },
      { german: 'Der Beweis reicht.', arabic: 'الدليل كافٍ.' }
    ]
  },
  { id: 231, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Hinweis', arabic: 'الإشارة أو الملاحظة',
    sentences: [
      { german: 'Der Hinweis ist gut.', arabic: 'الملاحظة كويسة.' },
      { german: 'Der Hinweis ist klar.', arabic: 'الإشارة واضحة.' },
      { german: 'Der Hinweis hilft.', arabic: 'الملاحظة مفيدة.' }
    ]
  },
  { id: 232, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Rat', arabic: 'النصيحة أو المجلس',
    sentences: [
      { german: 'Der Rat ist gut.', arabic: 'النصيحة كويسة.' },
      { german: 'Der Rat ist wichtig.', arabic: 'النصيحة مهمة.' },
      { german: 'Der Rat hilft.', arabic: 'النصيحة تفيد.' }
    ]
  },
  { id: 233, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Tipp', arabic: 'النصيحة السريعة',
    sentences: [
      { german: 'Der Tipp ist gut.', arabic: 'النصيحة كويسة.' },
      { german: 'Der Tipp ist kurz.', arabic: 'النصيحة سريعة.' },
      { german: 'Der Tipp hilft.', arabic: 'النصيحة تفيد.' }
    ]
  },
  { id: 234, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Vorschlag', arabic: 'الاقتراح',
    sentences: [
      { german: 'Der Vorschlag ist gut.', arabic: 'الاقتراح كويس.' },
      { german: 'Der Vorschlag ist neu.', arabic: 'الاقتراح جديد.' },
      { german: 'Der Vorschlag passt.', arabic: 'الاقتراح مناسب.' }
    ]
  },
  { id: 235, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Entwurf', arabic: 'المسودة أو التصميم',
    sentences: [
      { german: 'Der Entwurf ist neu.', arabic: 'التصميم جديد.' },
      { german: 'Der Entwurf ist gut.', arabic: 'المسودة كويسة.' },
      { german: 'Der Entwurf steht.', arabic: 'المسودة جاهزة.' }
    ]
  },
  { id: 236, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Beschluss', arabic: 'القرار',
    sentences: [
      { german: 'Der Beschluss ist klar.', arabic: 'القرار واضح.' },
      { german: 'Der Beschluss ist fest.', arabic: 'القرار نهائي.' },
      { german: 'Der Beschluss gilt.', arabic: 'القرار ساري.' }
    ]
  },
  { id: 237, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Auftrag', arabic: 'التكليف أو الطلب',
    sentences: [
      { german: 'Der Auftrag ist klar.', arabic: 'الطلب واضح.' },
      { german: 'Der Auftrag ist neu.', arabic: 'التكليف جديد.' },
      { german: 'Der Auftrag läuft.', arabic: 'الطلب شغال.' }
    ]
  },
  { id: 238, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Dienst', arabic: 'الخدمة أو المناوبة',
    sentences: [
      { german: 'Der Dienst ist wichtig.', arabic: 'الخدمة مهمة.' },
      { german: 'Der Dienst ist lang.', arabic: 'المناوبة طويلة.' },
      { german: 'Der Dienst läuft.', arabic: 'الخدمة شغالة.' }
    ]
  },
  { id: 239, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Betrieb', arabic: 'التشغيل أو المنشأة',
    sentences: [
      { german: 'Der Betrieb ist groß.', arabic: 'المنشأة كبيرة.' },
      { german: 'Der Betrieb läuft.', arabic: 'التشغيل شغال.' },
      { german: 'Der Betrieb ist aktiv.', arabic: 'المنشأة شغالة.' }
    ]
  },
  { id: 240, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Handel', arabic: 'التجارة',
    sentences: [
      { german: 'Der Handel ist groß.', arabic: 'التجارة كبيرة.' },
      { german: 'Der Handel ist alt.', arabic: 'التجارة قديمة.' },
      { german: 'Der Handel wächst.', arabic: 'التجارة تزيد.' }
    ]
  },
  { id: 241, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Marktanteil', arabic: 'الحصة السوقية',
    sentences: [
      { german: 'Der Marktanteil ist groß.', arabic: 'الحصة السوقية كبيرة.' },
      { german: 'Der Marktanteil steigt.', arabic: 'الحصة السوقية تزيد.' },
      { german: 'Der Marktanteil ist gut.', arabic: 'الحصة السوقية كويسة.' }
    ]
  },
  { id: 242, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Umsatz', arabic: 'حجم المبيعات',
    sentences: [
      { german: 'Der Umsatz ist hoch.', arabic: 'المبيعات عالية.' },
      { german: 'Der Umsatz steigt.', arabic: 'المبيعات تزيد.' },
      { german: 'Der Umsatz ist gut.', arabic: 'المبيعات كويسة.' }
    ]
  },
  { id: 243, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Haushalt', arabic: 'الأسرة أو الميزانية',
    sentences: [
      { german: 'Der Haushalt ist klein.', arabic: 'الأسرة صغيرة.' },
      { german: 'Der Haushalt ist sauber.', arabic: 'البيت مرتب.' },
      { german: 'Der Haushalt stimmt.', arabic: 'الميزانية مضبوطة.' }
    ]
  },
  { id: 244, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Steuersatz', arabic: 'نسبة الضريبة',
    sentences: [
      { german: 'Der Steuersatz ist klar.', arabic: 'نسبة الضريبة واضحة.' },
      { german: 'Der Steuersatz ist hoch.', arabic: 'نسبة الضريبة عالية.' },
      { german: 'Der Steuersatz gilt.', arabic: 'نسبة الضريبة سارية.' }
    ]
  },
  { id: 245, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Zuschuss', arabic: 'الدعم المالي',
    sentences: [
      { german: 'Der Zuschuss ist gut.', arabic: 'الدعم كويس.' },
      { german: 'Der Zuschuss hilft.', arabic: 'الدعم يساعد.' },
      { german: 'Der Zuschuss kommt.', arabic: 'الدعم جاي.' }
    ]
  },
  { id: 246, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Kredit', arabic: 'القرض',
    sentences: [
      { german: 'Der Kredit ist groß.', arabic: 'القرض كبير.' },
      { german: 'Der Kredit ist neu.', arabic: 'القرض جديد.' },
      { german: 'Der Kredit läuft.', arabic: 'القرض ساري.' }
    ]
  },
  { id: 247, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Zins', arabic: 'الفائدة المالية',
    sentences: [
      { german: 'Der Zins ist niedrig.', arabic: 'الفائدة قليلة.' },
      { german: 'Der Zins ist hoch.', arabic: 'الفائدة عالية.' },
      { german: 'Der Zins steigt.', arabic: 'الفائدة تزيد.' }
    ]
  },
  { id: 248, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Kontoauszug', arabic: 'كشف الحساب',
    sentences: [
      { german: 'Der Kontoauszug ist neu.', arabic: 'كشف الحساب جديد.' },
      { german: 'Der Kontoauszug ist klar.', arabic: 'كشف الحساب واضح.' },
      { german: 'Der Kontoauszug ist da.', arabic: 'كشف الحساب جاهز.' }
    ]
  },
  { id: 249, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Betrag', arabic: 'المبلغ',
    sentences: [
      { german: 'Der Betrag ist klein.', arabic: 'المبلغ بسيط.' },
      { german: 'Der Betrag ist hoch.', arabic: 'المبلغ كبير.' },
      { german: 'Der Betrag stimmt.', arabic: 'المبلغ مضبوط.' }
    ]
  },
  { id: 250, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Rabatt', arabic: 'الخصم',
    sentences: [
      { german: 'Der Rabatt ist gut.', arabic: 'الخصم كويس.' },
      { german: 'Der Rabatt ist groß.', arabic: 'الخصم كبير.' },
      { german: 'Der Rabatt hilft.', arabic: 'الخصم يوفر.' }
    ]
  },
  { id: 251, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Beleg', arabic: 'الإيصال أو المستند',
    sentences: [
      { german: 'Der Beleg ist wichtig.', arabic: 'الإيصال مهم.' },
      { german: 'Der Beleg ist klar.', arabic: 'المستند واضح.' },
      { german: 'Der Beleg ist da.', arabic: 'الإيصال موجود.' }
    ]
  },
  { id: 252, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Nachweis', arabic: 'الإثبات',
    sentences: [
      { german: 'Der Nachweis ist klar.', arabic: 'الإثبات واضح.' },
      { german: 'Der Nachweis ist wichtig.', arabic: 'الإثبات مهم.' },
      { german: 'Der Nachweis reicht.', arabic: 'الإثبات كافٍ.' }
    ]
  },
  { id: 253, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Ausweis', arabic: 'بطاقة الهوية',
    sentences: [
      { german: 'Der Ausweis ist gültig.', arabic: 'البطاقة سارية.' },
      { german: 'Der Ausweis ist wichtig.', arabic: 'البطاقة مهمة.' },
      { german: 'Der Ausweis ist hier.', arabic: 'البطاقة هنا.' }
    ]
  },
  { id: 254, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Führerschein', arabic: 'رخصة القيادة',
    sentences: [
      { german: 'Der Führerschein ist neu.', arabic: 'الرخصة جديدة.' },
      { german: 'Der Führerschein ist gültig.', arabic: 'الرخصة سارية.' },
      { german: 'Der Führerschein hilft.', arabic: 'الرخصة تفيد في السواقة.' }
    ]
  },
  { id: 255, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Reisepass', arabic: 'جواز السفر',
    sentences: [
      { german: 'Der Reisepass ist gültig.', arabic: 'جواز السفر ساري.' },
      { german: 'Der Reisepass ist wichtig.', arabic: 'جواز السفر مهم.' },
      { german: 'Der Reisepass ist fertig.', arabic: 'جواز السفر جاهز.' }
    ]
  },
  { id: 256, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Zoll', arabic: 'الجمارك أو البوصة',
    sentences: [
      { german: 'Der Zoll ist streng.', arabic: 'الجمارك دقيقة.' },
      { german: 'Der Zoll kontrolliert.', arabic: 'الجمارك تراجع.' },
      { german: 'Der Zoll ist nah.', arabic: 'الجمارك قريبة.' }
    ]
  },
  { id: 257, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Flug', arabic: 'الرحلة الجوية',
    sentences: [
      { german: 'Der Flug ist kurz.', arabic: 'الرحلة قصيرة.' },
      { german: 'Der Flug ist ruhig.', arabic: 'الرحلة هادئة.' },
      { german: 'Der Flug startet.', arabic: 'الرحلة تقلع.' }
    ]
  },
  { id: 258, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Abflug', arabic: 'الإقلاع',
    sentences: [
      { german: 'Der Abflug ist früh.', arabic: 'الإقلاع بدري.' },
      { german: 'Der Abflug ist pünktlich.', arabic: 'الإقلاع في موعده.' },
      { german: 'Der Abflug naht.', arabic: 'الإقلاع قرب.' }
    ]
  },
  { id: 259, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Einstieg', arabic: 'الصعود أو البداية',
    sentences: [
      { german: 'Der Einstieg ist leicht.', arabic: 'البداية سهلة.' },
      { german: 'Der Einstieg ist klar.', arabic: 'الصعود واضح.' },
      { german: 'Der Einstieg passt.', arabic: 'البداية مناسبة.' }
    ]
  },
  { id: 260, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Umstieg', arabic: 'تبديل القطار أو المواصلة',
    sentences: [
      { german: 'Der Umstieg ist kurz.', arabic: 'التبديل سريع.' },
      { german: 'Der Umstieg ist einfach.', arabic: 'التبديل سهل.' },
      { german: 'Der Umstieg klappt.', arabic: 'التبديل مضبوط.' }
    ]
  },
  { id: 261, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Fahrplan', arabic: 'جدول المواعيد',
    sentences: [
      { german: 'Der Fahrplan ist klar.', arabic: 'الجدول واضح.' },
      { german: 'Der Fahrplan ist neu.', arabic: 'الجدول جديد.' },
      { german: 'Der Fahrplan hilft.', arabic: 'الجدول يفيد.' }
    ]
  },
  { id: 262, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Stau', arabic: 'الازدحام المروري',
    sentences: [
      { german: 'Der Stau ist lang.', arabic: 'الزحمة طويلة.' },
      { german: 'Der Stau ist groß.', arabic: 'الزحمة كبيرة.' },
      { german: 'Der Stau nervt.', arabic: 'الزحمة تضايق.' }
    ]
  },
  { id: 263, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Unfall', arabic: 'الحادث',
    sentences: [
      { german: 'Der Unfall ist schlimm.', arabic: 'الحادث صعب.' },
      { german: 'Der Unfall ist klein.', arabic: 'الحادث بسيط.' },
      { german: 'Der Unfall passiert.', arabic: 'الحادث حصل.' }
    ]
  },
  { id: 264, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Schadenfall', arabic: 'حالة الضرر',
    sentences: [
      { german: 'Der Schadenfall ist klar.', arabic: 'حالة الضرر واضحة.' },
      { german: 'Der Schadenfall ist neu.', arabic: 'حالة الضرر جديدة.' },
      { german: 'Der Schadenfall läuft.', arabic: 'الموضوع تحت المتابعة.' }
    ]
  },
  { id: 265, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Notfall', arabic: 'حالة الطوارئ',
    sentences: [
      { german: 'Der Notfall ist ernst.', arabic: 'الطوارئ خطيرة.' },
      { german: 'Der Notfall ist da.', arabic: 'حالة الطوارئ موجودة.' },
      { german: 'Der Notfall zählt.', arabic: 'الطوارئ لها أولوية.' }
    ]
  },
  { id: 266, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Krankenwagen', arabic: 'سيارة الإسعاف',
    sentences: [
      { german: 'Der Krankenwagen ist schnell.', arabic: 'الإسعاف سريع.' },
      { german: 'Der Krankenwagen kommt.', arabic: 'الإسعاف جاي.' },
      { german: 'Der Krankenwagen hilft.', arabic: 'الإسعاف يساعد.' }
    ]
  },
  { id: 267, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Kreislauf', arabic: 'الدورة الدموية',
    sentences: [
      { german: 'Der Kreislauf ist stabil.', arabic: 'الدورة الدموية مستقرة.' },
      { german: 'Der Kreislauf ist gut.', arabic: 'الدورة الدموية كويسة.' },
      { german: 'Der Kreislauf arbeitet.', arabic: 'الدورة الدموية شغالة.' }
    ]
  },
  { id: 268, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Blutdruck', arabic: 'ضغط الدم',
    sentences: [
      { german: 'Der Blutdruck ist gut.', arabic: 'الضغط مضبوط.' },
      { german: 'Der Blutdruck ist hoch.', arabic: 'الضغط عالٍ.' },
      { german: 'Der Blutdruck sinkt.', arabic: 'الضغط ينزل.' }
    ]
  },
  { id: 269, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Puls', arabic: 'النبض',
    sentences: [
      { german: 'Der Puls ist ruhig.', arabic: 'النبض هادئ.' },
      { german: 'Der Puls ist schnell.', arabic: 'النبض سريع.' },
      { german: 'Der Puls schlägt.', arabic: 'النبض شغال.' }
    ]
  },
  { id: 270, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Atem', arabic: 'النفس',
    sentences: [
      { german: 'Der Atem ist ruhig.', arabic: 'النفس هادئ.' },
      { german: 'Der Atem ist tief.', arabic: 'النفس عميق.' },
      { german: 'Der Atem hilft.', arabic: 'التنفس يريح.' }
    ]
  },
  { id: 271, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Schlaf', arabic: 'النوم',
    sentences: [
      { german: 'Der Schlaf ist tief.', arabic: 'النوم عميق.' },
      { german: 'Der Schlaf ist gut.', arabic: 'النوم مريح.' },
      { german: 'Der Schlaf hilft.', arabic: 'النوم يريح.' }
    ]
  },
  { id: 272, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Appetit', arabic: 'الشهية',
    sentences: [
      { german: 'Der Appetit ist gut.', arabic: 'الشهية مفتوحة.' },
      { german: 'Der Appetit ist groß.', arabic: 'الشهية كبيرة.' },
      { german: 'Der Appetit kommt.', arabic: 'الشهية تيجي.' }
    ]
  },
  { id: 273, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Geschmack', arabic: 'الطعم أو الذوق',
    sentences: [
      { german: 'Der Geschmack ist gut.', arabic: 'الطعم حلو.' },
      { german: 'Der Geschmack ist stark.', arabic: 'الطعم قوي.' },
      { german: 'Der Geschmack passt.', arabic: 'الذوق مناسب.' }
    ]
  },
  { id: 274, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Geruch', arabic: 'الرائحة',
    sentences: [
      { german: 'Der Geruch ist stark.', arabic: 'الرائحة قوية.' },
      { german: 'Der Geruch ist gut.', arabic: 'الرائحة حلوة.' },
      { german: 'Der Geruch bleibt.', arabic: 'الرائحة باقية.' }
    ]
  },
  { id: 275, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Klang', arabic: 'الرنين أو الصوت الموسيقي',
    sentences: [
      { german: 'Der Klang ist schön.', arabic: 'الصوت جميل.' },
      { german: 'Der Klang ist klar.', arabic: 'الرنين واضح.' },
      { german: 'Der Klang klingt.', arabic: 'الصوت يرن.' }
    ]
  },
  { id: 276, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Rhythmus', arabic: 'الإيقاع',
    sentences: [
      { german: 'Der Rhythmus ist schnell.', arabic: 'الإيقاع سريع.' },
      { german: 'Der Rhythmus ist klar.', arabic: 'الإيقاع واضح.' },
      { german: 'Der Rhythmus passt.', arabic: 'الإيقاع مضبوط.' }
    ]
  },
  { id: 277, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Takt', arabic: 'الإيقاع أو اللياقة',
    sentences: [
      { german: 'Der Takt ist gut.', arabic: 'الإيقاع كويس.' },
      { german: 'Der Takt ist klar.', arabic: 'اللياقة واضحة.' },
      { german: 'Der Takt stimmt.', arabic: 'الوزن مضبوط.' }
    ]
  },
  { id: 278, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Stil', arabic: 'الأسلوب',
    sentences: [
      { german: 'Der Stil ist modern.', arabic: 'الأسلوب عصري.' },
      { german: 'Der Stil ist klar.', arabic: 'الأسلوب واضح.' },
      { german: 'Der Stil passt.', arabic: 'الأسلوب مناسب.' }
    ]
  },
  { id: 279, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Trend', arabic: 'الاتجاه الشائع',
    sentences: [
      { german: 'Der Trend ist neu.', arabic: 'الترند جديد.' },
      { german: 'Der Trend ist stark.', arabic: 'الاتجاه قوي.' },
      { german: 'Der Trend wächst.', arabic: 'الترند منتشر.' }
    ]
  },
  { id: 280, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Wandel', arabic: 'التغير أو التحول',
    sentences: [
      { german: 'Der Wandel ist groß.', arabic: 'التغير كبير.' },
      { german: 'Der Wandel ist da.', arabic: 'التحول حاصل.' },
      { german: 'Der Wandel läuft.', arabic: 'التغيير مستمر.' }
    ]
  },
  { id: 281, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Übergang', arabic: 'المرحلة الانتقالية',
    sentences: [
      { german: 'Der Übergang ist weich.', arabic: 'الانتقال سلس.' },
      { german: 'Der Übergang ist kurz.', arabic: 'المرحلة قصيرة.' },
      { german: 'Der Übergang klappt.', arabic: 'الانتقال ناجح.' }
    ]
  },
  { id: 282, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Abschluss', arabic: 'الختام أو التخرج',
    sentences: [
      { german: 'Der Abschluss ist gut.', arabic: 'التخرج كويس.' },
      { german: 'Der Abschluss ist nah.', arabic: 'الختام قرب.' },
      { german: 'Der Abschluss steht.', arabic: 'الختام جاهز.' }
    ]
  },
  { id: 283, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Beginn', arabic: 'الابتداء',
    sentences: [
      { german: 'Der Beginn ist früh.', arabic: 'البداية بدري.' },
      { german: 'Der Beginn ist gut.', arabic: 'الابتداء كويس.' },
      { german: 'Der Beginn naht.', arabic: 'البداية قربت.' }
    ]
  },
  { id: 284, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Höhepunkt', arabic: 'الذروة',
    sentences: [
      { german: 'Der Höhepunkt ist da.', arabic: 'الذروة وصلت.' },
      { german: 'Der Höhepunkt ist stark.', arabic: 'الذروة قوية.' },
      { german: 'Der Höhepunkt bleibt.', arabic: 'اللحظة بارزة.' }
    ]
  },
  { id: 285, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Tiefpunkt', arabic: 'أدنى نقطة',
    sentences: [
      { german: 'Der Tiefpunkt ist vorbei.', arabic: 'أسوأ نقطة عدّت.' },
      { german: 'Der Tiefpunkt ist hart.', arabic: 'المرحلة دي صعبة.' },
      { german: 'Der Tiefpunkt vergeht.', arabic: 'النقطة الصعبة تروح.' }
    ]
  },
  { id: 286, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Maßstab', arabic: 'المعيار أو المقياس',
    sentences: [
      { german: 'Der Maßstab ist hoch.', arabic: 'المعيار عالٍ.' },
      { german: 'Der Maßstab ist klar.', arabic: 'المقياس واضح.' },
      { german: 'Der Maßstab gilt.', arabic: 'المعيار معتمد.' }
    ]
  },
  { id: 287, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Standard', arabic: 'المستوى القياسي',
    sentences: [
      { german: 'Der Standard ist hoch.', arabic: 'المستوى عالٍ.' },
      { german: 'Der Standard ist gut.', arabic: 'المستوى كويس.' },
      { german: 'Der Standard gilt.', arabic: 'المعيار ساري.' }
    ]
  },
  { id: 288, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Schwerpunkt', arabic: 'المحور الرئيسي',
    sentences: [
      { german: 'Der Schwerpunkt ist klar.', arabic: 'المحور واضح.' },
      { german: 'Der Schwerpunkt ist wichtig.', arabic: 'المحور مهم.' },
      { german: 'Der Schwerpunkt liegt hier.', arabic: 'التركيز هنا.' }
    ]
  },
  { id: 289, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Hintergrund', arabic: 'الخلفية',
    sentences: [
      { german: 'Der Hintergrund ist klar.', arabic: 'الخلفية واضحة.' },
      { german: 'Der Hintergrund ist dunkel.', arabic: 'الخلفية غامقة.' },
      { german: 'Der Hintergrund hilft.', arabic: 'الخلفية توضح الصورة.' }
    ]
  },
  { id: 290, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Vordergrund', arabic: 'المقدمة أو الواجهة',
    sentences: [
      { german: 'Der Vordergrund ist hell.', arabic: 'المقدمة منورة.' },
      { german: 'Der Vordergrund ist klar.', arabic: 'الواجهة واضحة.' },
      { german: 'Der Vordergrund zählt.', arabic: 'الواجهة بارزة.' }
    ]
  },
  { id: 291, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Überblick', arabic: 'النظرة العامة',
    sentences: [
      { german: 'Der Überblick ist gut.', arabic: 'الصورة العامة واضحة.' },
      { german: 'Der Überblick ist klar.', arabic: 'النظرة العامة مرتبة.' },
      { german: 'Der Überblick hilft.', arabic: 'النظرة العامة تفيد.' }
    ]
  },
  { id: 292, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Einblick', arabic: 'الاطلاع أو الفهم الداخلي',
    sentences: [
      { german: 'Der Einblick ist gut.', arabic: 'الفهم واضح.' },
      { german: 'Der Einblick ist tief.', arabic: 'الاطلاع عميق.' },
      { german: 'Der Einblick hilft.', arabic: 'الاطلاع مفيد.' }
    ]
  },
  { id: 293, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Ausblick', arabic: 'الإطلالة أو التوقع',
    sentences: [
      { german: 'Der Ausblick ist schön.', arabic: 'الإطلالة جميلة.' },
      { german: 'Der Ausblick ist gut.', arabic: 'التوقع كويس.' },
      { german: 'Der Ausblick motiviert.', arabic: 'التوقع يشجع.' }
    ]
  },
  { id: 294, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Rückblick', arabic: 'النظرة للماضي',
    sentences: [
      { german: 'Der Rückblick ist kurz.', arabic: 'النظرة للماضي سريعة.' },
      { german: 'Der Rückblick ist klar.', arabic: 'المراجعة واضحة.' },
      { german: 'Der Rückblick hilft.', arabic: 'المراجعة تفيد.' }
    ]
  },
  { id: 295, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Fortschrittsbalken', arabic: 'شريط التقدم',
    sentences: [
      { german: 'Der Fortschrittsbalken ist voll.', arabic: 'شريط التقدم مكتمل.' },
      { german: 'Der Fortschrittsbalken wächst.', arabic: 'شريط التقدم يزيد.' },
      { german: 'Der Fortschrittsbalken ist klar.', arabic: 'شريط التقدم واضح.' }
    ]
  },
  { id: 296, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Zeitplan', arabic: 'الجدول الزمني',
    sentences: [
      { german: 'Der Zeitplan ist eng.', arabic: 'الجدول الزمني مضغوط.' },
      { german: 'Der Zeitplan ist klar.', arabic: 'الجدول الزمني واضح.' },
      { german: 'Der Zeitplan steht.', arabic: 'الجدول الزمني جاهز.' }
    ]
  },
  { id: 297, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Spielraum', arabic: 'المجال أو المرونة',
    sentences: [
      { german: 'Der Spielraum ist groß.', arabic: 'المساحة المتاحة كبيرة.' },
      { german: 'Der Spielraum ist klein.', arabic: 'المرونة قليلة.' },
      { german: 'Der Spielraum hilft.', arabic: 'المرونة تريح.' }
    ]
  },
  { id: 298, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Freiraum', arabic: 'المساحة الحرة',
    sentences: [
      { german: 'Der Freiraum ist wichtig.', arabic: 'المساحة الحرة مهمة.' },
      { german: 'Der Freiraum ist groß.', arabic: 'المساحة الحرة واسعة.' },
      { german: 'Der Freiraum hilft.', arabic: 'الراحة والمساحة تفيد.' }
    ]
  },
  { id: 299, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Rückhalt', arabic: 'الدعم أو السند',
    sentences: [
      { german: 'Der Rückhalt ist stark.', arabic: 'السند قوي.' },
      { german: 'Der Rückhalt ist groß.', arabic: 'الدعم كبير.' },
      { german: 'Der Rückhalt hilft.', arabic: 'الدعم يسنِد.' }
    ]
  },
  { id: 300, categoryNum: 12, categoryTitle: 'كلمات إضافية متقدمة بأداة (der)', german: 'der Zusammenhalt', arabic: 'التماسك أو التكاتف',
    sentences: [
      { german: 'Der Zusammenhalt ist stark.', arabic: 'التكاتف قوي.' },
      { german: 'Der Zusammenhalt ist wichtig.', arabic: 'التماسك مهم.' },
      { german: 'Der Zusammenhalt hilft.', arabic: 'التعاون يقوي.' }
    ]
  },

  // الفئة 13: كلمات إضافية شاملة بأداة (der)
  { id: 301, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Anfangsbuchstabe', arabic: 'الحرف الأول',
    sentences: [
      { german: 'Der Anfangsbuchstabe ist groß.', arabic: 'الحرف الأول كبير.' },
      { german: 'Der Anfangsbuchstabe ist klar.', arabic: 'الحرف الأول واضح.' },
      { german: 'Der Anfangsbuchstabe passt.', arabic: 'الحرف الأول مضبوط.' }
    ]
  },
  { id: 302, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Endbuchstabe', arabic: 'الحرف الأخير',
    sentences: [
      { german: 'Der Endbuchstabe ist klein.', arabic: 'الحرف الأخير صغير.' },
      { german: 'Der Endbuchstabe ist klar.', arabic: 'الحرف الأخير واضح.' },
      { german: 'Der Endbuchstabe passt.', arabic: 'الحرف الأخير مضبوط.' }
    ]
  },
  { id: 303, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Laut', arabic: 'الصوت أو الحرف الصوتي',
    sentences: [
      { german: 'Der Laut ist klar.', arabic: 'الصوت واضح.' },
      { german: 'Der Laut ist lang.', arabic: 'الصوت طويل.' },
      { german: 'Der Laut klingt.', arabic: 'الصوت مسموع.' }
    ]
  },
  { id: 304, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Vokal', arabic: 'حرف العلة',
    sentences: [
      { german: 'Der Vokal ist lang.', arabic: 'حرف العلة طويل.' },
      { german: 'Der Vokal ist kurz.', arabic: 'حرف العلة قصير.' },
      { german: 'Der Vokal ist klar.', arabic: 'حرف العلة واضح.' }
    ]
  },
  { id: 305, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Konsonant', arabic: 'الحرف الساكن',
    sentences: [
      { german: 'Der Konsonant ist hart.', arabic: 'الحرف الساكن قوي.' },
      { german: 'Der Konsonant ist klar.', arabic: 'الحرف الساكن واضح.' },
      { german: 'Der Konsonant passt.', arabic: 'الحرف الساكن مضبوط.' }
    ]
  },
  { id: 306, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Artikel', arabic: 'أداة التعريف أو المقال',
    sentences: [
      { german: 'Der Artikel ist kurz.', arabic: 'المقال قصير.' },
      { german: 'Der Artikel ist klar.', arabic: 'الأداة واضحة.' },
      { german: 'Der Artikel passt.', arabic: 'الأداة صحيحة.' }
    ]
  },
  { id: 307, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Plural', arabic: 'الجمع',
    sentences: [
      { german: 'Der Plural ist einfach.', arabic: 'الجمع سهل.' },
      { german: 'Der Plural ist klar.', arabic: 'الجمع واضح.' },
      { german: 'Der Plural passt.', arabic: 'الجمع صحيح.' }
    ]
  },
  { id: 308, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Singular', arabic: 'المفرد',
    sentences: [
      { german: 'Der Singular ist klar.', arabic: 'المفرد واضح.' },
      { german: 'Der Singular ist kurz.', arabic: 'المفرد قصير.' },
      { german: 'Der Singular passt.', arabic: 'المفرد صحيح.' }
    ]
  },
  { id: 309, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Kasus', arabic: 'الحالة الإعرابية',
    sentences: [
      { german: 'Der Kasus ist wichtig.', arabic: 'الحالة الإعرابية مهمة.' },
      { german: 'Der Kasus ist klar.', arabic: 'الحالة واضحة.' },
      { german: 'Der Kasus passt.', arabic: 'الحالة صحيحة.' }
    ]
  },
  { id: 310, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Nominativ', arabic: 'حالة الرفع',
    sentences: [
      { german: 'Der Nominativ ist leicht.', arabic: 'حالة الرفع سهلة.' },
      { german: 'Der Nominativ ist klar.', arabic: 'حالة الرفع واضحة.' },
      { german: 'Der Nominativ passt.', arabic: 'حالة الرفع مناسبة.' }
    ]
  },
  { id: 311, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Akkusativ', arabic: 'حالة النصب أو المفعول به',
    sentences: [
      { german: 'Der Akkusativ ist wichtig.', arabic: 'حالة النصب مهمة.' },
      { german: 'Der Akkusativ ist klar.', arabic: 'الأكوزاتيف واضح.' },
      { german: 'Der Akkusativ passt.', arabic: 'الحالة صحيحة.' }
    ]
  },
  { id: 312, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Dativ', arabic: 'حالة الجر أو المفعول له',
    sentences: [
      { german: 'Der Dativ ist wichtig.', arabic: 'الداتيف مهم.' },
      { german: 'Der Dativ ist klar.', arabic: 'الداتيف واضح.' },
      { german: 'Der Dativ passt.', arabic: 'الحالة صحيحة.' }
    ]
  },
  { id: 313, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Genitiv', arabic: 'حالة الإضافة',
    sentences: [
      { german: 'Der Genitiv ist formell.', arabic: 'الجينيتيف رسمي.' },
      { german: 'Der Genitiv ist klar.', arabic: 'حالة الإضافة واضحة.' },
      { german: 'Der Genitiv passt.', arabic: 'الحالة مناسبة.' }
    ]
  },
  { id: 314, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Imperativ', arabic: 'صيغة الأمر',
    sentences: [
      { german: 'Der Imperativ ist kurz.', arabic: 'صيغة الأمر قصيرة.' },
      { german: 'Der Imperativ ist klar.', arabic: 'الأمر واضح.' },
      { german: 'Der Imperativ hilft.', arabic: 'صيغة الأمر مفيدة.' }
    ]
  },
  { id: 315, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Konjunktiv', arabic: 'صيغة الشرط أو التمني',
    sentences: [
      { german: 'Der Konjunktiv ist höflich.', arabic: 'الكونيونكتيف مهذب.' },
      { german: 'Der Konjunktiv ist klar.', arabic: 'الصيغة واضحة.' },
      { german: 'Der Konjunktiv passt.', arabic: 'الصيغة مناسبة.' }
    ]
  },
  { id: 316, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Dialog', arabic: 'الحوار',
    sentences: [
      { german: 'Der Dialog ist kurz.', arabic: 'الحوار قصير.' },
      { german: 'Der Dialog ist klar.', arabic: 'الحوار واضح.' },
      { german: 'Der Dialog läuft.', arabic: 'الحوار شغال.' }
    ]
  },
  { id: 317, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Monolog', arabic: 'الحديث الفردي',
    sentences: [
      { german: 'Der Monolog ist lang.', arabic: 'الحديث الفردي طويل.' },
      { german: 'Der Monolog ist ruhig.', arabic: 'الحديث هادئ.' },
      { german: 'Der Monolog läuft.', arabic: 'الكلام مستمر.' }
    ]
  },
  { id: 318, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Ausruf', arabic: 'النداء أو الصيحة',
    sentences: [
      { german: 'Der Ausruf ist laut.', arabic: 'الصيحة عالية.' },
      { german: 'Der Ausruf ist kurz.', arabic: 'النداء قصير.' },
      { german: 'Der Ausruf fällt auf.', arabic: 'النداء لافت.' }
    ]
  },
  { id: 319, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Gruß', arabic: 'التحية',
    sentences: [
      { german: 'Der Gruß ist nett.', arabic: 'التحية لطيفة.' },
      { german: 'Der Gruß ist herzlich.', arabic: 'التحية ودودة.' },
      { german: 'Der Gruß kommt.', arabic: 'السلام واصل.' }
    ]
  },
  { id: 320, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Abschied', arabic: 'الوداع',
    sentences: [
      { german: 'Der Abschied ist schwer.', arabic: 'الوداع صعب.' },
      { german: 'Der Abschied ist kurz.', arabic: 'الوداع قصير.' },
      { german: 'Der Abschied naht.', arabic: 'الوداع قرب.' }
    ]
  },
  { id: 321, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Empfang', arabic: 'الاستقبال',
    sentences: [
      { german: 'Der Empfang ist herzlich.', arabic: 'الاستقبال حار.' },
      { german: 'Der Empfang ist gut.', arabic: 'الاستقبال كويس.' },
      { german: 'Der Empfang läuft.', arabic: 'الاستقبال شغال.' }
    ]
  },
  { id: 322, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Besuch', arabic: 'الزيارة',
    sentences: [
      { german: 'Der Besuch ist kurz.', arabic: 'الزيارة قصيرة.' },
      { german: 'Der Besuch ist schön.', arabic: 'الزيارة جميلة.' },
      { german: 'Der Besuch kommt.', arabic: 'الزيارة جاية.' }
    ]
  },
  { id: 323, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Ausflug', arabic: 'الرحلة القصيرة',
    sentences: [
      { german: 'Der Ausflug ist schön.', arabic: 'الرحلة جميلة.' },
      { german: 'Der Ausflug ist kurz.', arabic: 'الرحلة قصيرة.' },
      { german: 'Der Ausflug macht Spaß.', arabic: 'الرحلة ممتعة.' }
    ]
  },
  { id: 324, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Urlaub', arabic: 'الإجازة',
    sentences: [
      { german: 'Der Urlaub ist schön.', arabic: 'الإجازة جميلة.' },
      { german: 'Der Urlaub ist lang.', arabic: 'الإجازة طويلة.' },
      { german: 'Der Urlaub beginnt.', arabic: 'الإجازة تبدأ.' }
    ]
  },
  { id: 325, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Feiertag', arabic: 'يوم العطلة الرسمية',
    sentences: [
      { german: 'Der Feiertag ist frei.', arabic: 'العطلة إجازة.' },
      { german: 'Der Feiertag ist ruhig.', arabic: 'العطلة هادئة.' },
      { german: 'Der Feiertag kommt.', arabic: 'العطلة جاية.' }
    ]
  },
  { id: 326, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Geburtstag', arabic: 'عيد الميلاد',
    sentences: [
      { german: 'Der Geburtstag ist schön.', arabic: 'عيد الميلاد جميل.' },
      { german: 'Der Geburtstag ist nah.', arabic: 'عيد الميلاد قريب.' },
      { german: 'Der Geburtstag kommt.', arabic: 'عيد الميلاد جاي.' }
    ]
  },
  { id: 327, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Hochzeitstag', arabic: 'ذكرى الزواج',
    sentences: [
      { german: 'Der Hochzeitstag ist schön.', arabic: 'الذكرى جميلة.' },
      { german: 'Der Hochzeitstag ist wichtig.', arabic: 'الذكرى مهمة.' },
      { german: 'Der Hochzeitstag naht.', arabic: 'الذكرى قربت.' }
    ]
  },
  { id: 328, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Alltag', arabic: 'الحياة اليومية أو الروتين',
    sentences: [
      { german: 'Der Alltag ist voll.', arabic: 'اليوميات مليانة.' },
      { german: 'Der Alltag ist ruhig.', arabic: 'الروتين هادئ.' },
      { german: 'Der Alltag läuft.', arabic: 'الحياة اليومية ماشية.' }
    ]
  },
  { id: 329, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Lebenslauf', arabic: 'السيرة الذاتية',
    sentences: [
      { german: 'Der Lebenslauf ist klar.', arabic: 'السيرة الذاتية واضحة.' },
      { german: 'Der Lebenslauf ist neu.', arabic: 'السيرة الذاتية جديدة.' },
      { german: 'Der Lebenslauf passt.', arabic: 'السيرة الذاتية مناسبة.' }
    ]
  },
  { id: 330, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Antrag', arabic: 'الطلب الرسمي',
    sentences: [
      { german: 'Der Antrag ist klar.', arabic: 'الطلب واضح.' },
      { german: 'Der Antrag ist wichtig.', arabic: 'الطلب مهم.' },
      { german: 'Der Antrag läuft.', arabic: 'الطلب تحت المراجعة.' }
    ]
  },
  { id: 331, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Bescheid', arabic: 'الإشعار أو الرد الرسمي',
    sentences: [
      { german: 'Der Bescheid ist da.', arabic: 'الرد وصل.' },
      { german: 'Der Bescheid ist klar.', arabic: 'الإشعار واضح.' },
      { german: 'Der Bescheid hilft.', arabic: 'الرد يوضح الموقف.' }
    ]
  },
  { id: 332, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Einspruch', arabic: 'الاعتراض',
    sentences: [
      { german: 'Der Einspruch ist klar.', arabic: 'الاعتراض واضح.' },
      { german: 'Der Einspruch ist wichtig.', arabic: 'الاعتراض مهم.' },
      { german: 'Der Einspruch gilt.', arabic: 'الاعتراض مقبول.' }
    ]
  },
  { id: 333, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Anspruchsberechtigte', arabic: 'صاحب الحق أو الاستحقاق',
    sentences: [
      { german: 'Der Anspruchsberechtigte ist da.', arabic: 'صاحب الحق موجود.' },
      { german: 'Der Anspruchsberechtigte wartet.', arabic: 'صاحب الحق ينتظر.' },
      { german: 'Der Anspruchsberechtigte prüft.', arabic: 'صاحب الحق يراجع.' }
    ]
  },
  { id: 334, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Beitrag', arabic: 'المساهمة أو الاشتراك',
    sentences: [
      { german: 'Der Beitrag ist fair.', arabic: 'الاشتراك مناسب.' },
      { german: 'Der Beitrag ist gut.', arabic: 'المساهمة كويسة.' },
      { german: 'Der Beitrag hilft.', arabic: 'المساهمة تفيد.' }
    ]
  },
  { id: 335, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Beifall', arabic: 'التصفيق أو الاستحسان',
    sentences: [
      { german: 'Der Beifall ist laut.', arabic: 'التصفيق عالٍ.' },
      { german: 'Der Beifall ist groß.', arabic: 'التصفيق كبير.' },
      { german: 'Der Beifall freut.', arabic: 'التصفيق يفرح.' }
    ]
  },
  { id: 336, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Applaus', arabic: 'التصفيق',
    sentences: [
      { german: 'Der Applaus ist laut.', arabic: 'التصفيق عالٍ.' },
      { german: 'Der Applaus ist stark.', arabic: 'التصفيق حار.' },
      { german: 'Der Applaus klingt.', arabic: 'التصفيق مستمر.' }
    ]
  },
  { id: 337, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Jubel', arabic: 'الهتاف أو الفرحة',
    sentences: [
      { german: 'Der Jubel ist groß.', arabic: 'الفرحة كبيرة.' },
      { german: 'Der Jubel ist laut.', arabic: 'الهتاف عالٍ.' },
      { german: 'Der Jubel steigt.', arabic: 'الهتاف يزيد.' }
    ]
  },
  { id: 338, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Trost', arabic: 'المواساة أو العزاء',
    sentences: [
      { german: 'Der Trost ist wichtig.', arabic: 'المواساة مهمة.' },
      { german: 'Der Trost ist gut.', arabic: 'المواساة تريح.' },
      { german: 'Der Trost hilft.', arabic: 'المواساة تخفف.' }
    ]
  },
  { id: 339, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Dank', arabic: 'الشكر',
    sentences: [
      { german: 'Der Dank ist groß.', arabic: 'الشكر كبير.' },
      { german: 'Der Dank ist herzlich.', arabic: 'الشكر من القلب.' },
      { german: 'Der Dank kommt.', arabic: 'الشكر واصل.' }
    ]
  },
  { id: 340, categoryNum: 13, categoryTitle: 'كلمات إضافية شاملة بأداة (der)', german: 'der Grußwort', arabic: 'كلمة الترحيب',
    sentences: [
      { german: 'Der Grußwort ist kurz.', arabic: 'كلمة الترحيب قصيرة.' },
      { german: 'Der Grußwort ist nett.', arabic: 'كلمة الترحيب لطيفة.' },
      { german: 'Der Grußwort passt.', arabic: 'كلمة الترحيب مناسبة.' }
    ]
  },

  // الفئة 14: كلمات إضافية متنوعة بأداة (der)
  { id: 341, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Schalter', arabic: 'المفتاح الكهربائي أو الشباك',
    sentences: [
      { german: 'Der Schalter ist neu.', arabic: 'المفتاح جديد.' },
      { german: 'Der Schalter ist an.', arabic: 'المفتاح شغال.' },
      { german: 'Der Schalter klickt.', arabic: 'المفتاح يعمل صوت.' }
    ]
  },
  { id: 342, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Stecker', arabic: 'القابس أو الفيشة',
    sentences: [
      { german: 'Der Stecker ist drin.', arabic: 'الفيشة راكبة.' },
      { german: 'Der Stecker ist fest.', arabic: 'الفيشة ثابتة.' },
      { german: 'Der Stecker passt.', arabic: 'الفيشة مناسبة.' }
    ]
  },
  { id: 343, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Akku', arabic: 'البطارية',
    sentences: [
      { german: 'Der Akku ist voll.', arabic: 'البطارية مليانة.' },
      { german: 'Der Akku ist leer.', arabic: 'البطارية فاضية.' },
      { german: 'Der Akku hält.', arabic: 'البطارية صامدة.' }
    ]
  },
  { id: 344, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Anschluss', arabic: 'المنفذ أو التوصيل',
    sentences: [
      { german: 'Der Anschluss ist frei.', arabic: 'المنفذ فاضي.' },
      { german: 'Der Anschluss ist fest.', arabic: 'التوصيل ثابت.' },
      { german: 'Der Anschluss passt.', arabic: 'المنفذ مناسب.' }
    ]
  },
  { id: 345, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Speicher', arabic: 'الذاكرة أو المخزن',
    sentences: [
      { german: 'Der Speicher ist groß.', arabic: 'المساحة كبيرة.' },
      { german: 'Der Speicher ist voll.', arabic: 'الذاكرة مليانة.' },
      { german: 'Der Speicher reicht.', arabic: 'الذاكرة تكفي.' }
    ]
  },
  { id: 346, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Ordner', arabic: 'المجلد',
    sentences: [
      { german: 'Der Ordner ist neu.', arabic: 'المجلد جديد.' },
      { german: 'Der Ordner ist voll.', arabic: 'الملف مليان.' },
      { german: 'Der Ordner ist leer.', arabic: 'المجلد فاضي.' }
    ]
  },
  { id: 347, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Link', arabic: 'الرابط',
    sentences: [
      { german: 'Der Link ist kurz.', arabic: 'الرابط قصير.' },
      { german: 'Der Link ist aktiv.', arabic: 'الرابط شغال.' },
      { german: 'Der Link öffnet.', arabic: 'الرابط يفتح.' }
    ]
  },
  { id: 348, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Browser', arabic: 'المتصفح',
    sentences: [
      { german: 'Der Browser ist schnell.', arabic: 'المتصفح سريع.' },
      { german: 'Der Browser ist neu.', arabic: 'المتصفح محدث.' },
      { german: 'Der Browser läuft.', arabic: 'المتصفح شغال.' }
    ]
  },
  { id: 349, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Server', arabic: 'الخادم',
    sentences: [
      { german: 'Der Server ist schnell.', arabic: 'السيرفر سريع.' },
      { german: 'Der Server läuft.', arabic: 'السيرفر شغال.' },
      { german: 'Der Server ist stabil.', arabic: 'السيرفر مستقر.' }
    ]
  },
  { id: 350, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Code', arabic: 'الرمز أو الكود',
    sentences: [
      { german: 'Der Code ist kurz.', arabic: 'الكود قصير.' },
      { german: 'Der Code ist klar.', arabic: 'الكود واضح.' },
      { german: 'Der Code läuft.', arabic: 'الكود شغال.' }
    ]
  },
  { id: 351, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Fehlerbericht', arabic: 'تقرير الخطأ',
    sentences: [
      { german: 'Der Fehlerbericht ist klar.', arabic: 'التقرير واضح.' },
      { german: 'Der Fehlerbericht hilft.', arabic: 'التقرير يساعد في الحل.' },
      { german: 'Der Fehlerbericht ist da.', arabic: 'التقرير موجود.' }
    ]
  },
  { id: 352, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Fortschrittspunkt', arabic: 'نقطة التقدم',
    sentences: [
      { german: 'Der Fortschrittspunkt ist gut.', arabic: 'المرحلة كويسة.' },
      { german: 'Der Fortschrittspunkt ist klar.', arabic: 'المرحلة واضحة.' },
      { german: 'Der Fortschrittspunkt zählt.', arabic: 'المرحلة مهمة.' }
    ]
  },
  { id: 353, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Bildschirmrand', arabic: 'حافة الشاشة',
    sentences: [
      { german: 'Der Bildschirmrand ist dünn.', arabic: 'حافة الشاشة رفيعة.' },
      { german: 'Der Bildschirmrand ist schwarz.', arabic: 'حافة الشاشة سوداء.' },
      { german: 'Der Bildschirmrand passt.', arabic: 'الحافة مناسبة.' }
    ]
  },
  { id: 354, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Mauszeiger', arabic: 'مؤشر الفأرة',
    sentences: [
      { german: 'Der Mauszeiger ist klein.', arabic: 'المؤشر صغير.' },
      { german: 'Der Mauszeiger bewegt sich.', arabic: 'المؤشر يتحرك.' },
      { german: 'Der Mauszeiger ist sichtbar.', arabic: 'المؤشر ظاهر.' }
    ]
  },
  { id: 355, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Button', arabic: 'الزر',
    sentences: [
      { german: 'Der Button ist groß.', arabic: 'الزر كبير.' },
      { german: 'Der Button ist blau.', arabic: 'الزر أزرق.' },
      { german: 'Der Button funktioniert.', arabic: 'الزر شغال.' }
    ]
  },
  { id: 356, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Tab', arabic: 'التبويب',
    sentences: [
      { german: 'Der Tab ist offen.', arabic: 'التبويب مفتوح.' },
      { german: 'Der Tab ist neu.', arabic: 'التبويب جديد.' },
      { german: 'Der Tab lädt.', arabic: 'التبويب يحمّل.' }
    ]
  },
  { id: 357, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Verlauf', arabic: 'السجل أو المسار',
    sentences: [
      { german: 'Der Verlauf ist lang.', arabic: 'السجل طويل.' },
      { german: 'Der Verlauf ist klar.', arabic: 'المسار واضح.' },
      { german: 'Der Verlauf zeigt.', arabic: 'السجل يوضح.' }
    ]
  },
  { id: 358, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Download', arabic: 'التحميل',
    sentences: [
      { german: 'Der Download ist schnell.', arabic: 'التحميل سريع.' },
      { german: 'Der Download ist fertig.', arabic: 'التحميل خلص.' },
      { german: 'Der Download läuft.', arabic: 'التحميل شغال.' }
    ]
  },
  { id: 359, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Upload', arabic: 'الرفع',
    sentences: [
      { german: 'Der Upload ist schnell.', arabic: 'الرفع سريع.' },
      { german: 'Der Upload ist fertig.', arabic: 'الرفع خلص.' },
      { german: 'Der Upload läuft.', arabic: 'الرفع شغال.' }
    ]
  },
  { id: 360, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Zugang', arabic: 'الدخول أو الوصول',
    sentences: [
      { german: 'Der Zugang ist frei.', arabic: 'الدخول متاح.' },
      { german: 'Der Zugang ist sicher.', arabic: 'الوصول آمن.' },
      { german: 'Der Zugang klappt.', arabic: 'الدخول شغال.' }
    ]
  },
  { id: 361, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Zugriff', arabic: 'الاطلاع أو الصلاحية',
    sentences: [
      { german: 'Der Zugriff ist schnell.', arabic: 'الوصول سريع.' },
      { german: 'Der Zugriff ist erlaubt.', arabic: 'الصلاحية مسموحة.' },
      { german: 'Der Zugriff klappt.', arabic: 'الوصول شغال.' }
    ]
  },
  { id: 362, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Schutzschild', arabic: 'الدرع الواقي',
    sentences: [
      { german: 'Der Schutzschild ist stark.', arabic: 'الدرع قوي.' },
      { german: 'Der Schutzschild hilft.', arabic: 'الحماية قوية.' },
      { german: 'Der Schutzschild hält.', arabic: 'الدرع صامد.' }
    ]
  },
  { id: 363, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Filter', arabic: 'الفلتر أو المرشح',
    sentences: [
      { german: 'Der Filter ist neu.', arabic: 'الفلتر جديد.' },
      { german: 'Der Filter ist sauber.', arabic: 'الفلتر نظيف.' },
      { german: 'Der Filter hilft.', arabic: 'الفلتر ينقي.' }
    ]
  },
  { id: 364, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Suchbegriff', arabic: 'كلمة البحث',
    sentences: [
      { german: 'Der Suchbegriff ist kurz.', arabic: 'كلمة البحث قصيرة.' },
      { german: 'Der Suchbegriff ist klar.', arabic: 'كلمة البحث واضحة.' },
      { german: 'Der Suchbegriff passt.', arabic: 'كلمة البحث مناسبة.' }
    ]
  },
  { id: 365, categoryNum: 14, categoryTitle: 'كلمات إضافية متنوعة بأداة (der)', german: 'der Treffer', arabic: 'النتيجة المطابقة',
    sentences: [
      { german: 'Der Treffer ist gut.', arabic: 'النتيجة كويسة.' },
      { german: 'Der Treffer ist genau.', arabic: 'النتيجة دقيقة.' },
      { german: 'Der Treffer passt.', arabic: 'النتيجة مطابقة.' }
    ]
  },

  // الفئة 15: كلمات إضافية شائعة بأداة (der)
  { id: 366, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Anfangstag', arabic: 'اليوم الأول',
    sentences: [
      { german: 'Der Anfangstag ist neu.', arabic: 'اليوم الأول جديد.' },
      { german: 'Der Anfangstag ist schön.', arabic: 'اليوم الأول جميل.' },
      { german: 'Der Anfangstag beginnt.', arabic: 'اليوم الأول يبدأ.' }
    ]
  },
  { id: 367, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Arbeitstag', arabic: 'يوم العمل',
    sentences: [
      { german: 'Der Arbeitstag ist lang.', arabic: 'يوم العمل طويل.' },
      { german: 'Der Arbeitstag ist voll.', arabic: 'يوم العمل مليان.' },
      { german: 'Der Arbeitstag läuft.', arabic: 'يوم العمل شغال.' }
    ]
  },
  { id: 368, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Ruhetag', arabic: 'يوم الراحة',
    sentences: [
      { german: 'Der Ruhetag ist schön.', arabic: 'يوم الراحة جميل.' },
      { german: 'Der Ruhetag ist ruhig.', arabic: 'يوم الراحة هادئ.' },
      { german: 'Der Ruhetag hilft.', arabic: 'يوم الراحة يريح.' }
    ]
  },
  { id: 369, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Wochenanfang', arabic: 'بداية الأسبوع',
    sentences: [
      { german: 'Der Wochenanfang ist ruhig.', arabic: 'بداية الأسبوع هادئة.' },
      { german: 'Der Wochenanfang ist da.', arabic: 'بداية الأسبوع جاءت.' },
      { german: 'Der Wochenanfang beginnt.', arabic: 'بداية الأسبوع تبدأ.' }
    ]
  },
  { id: 370, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Monatsanfang', arabic: 'بداية الشهر',
    sentences: [
      { german: 'Der Monatsanfang ist neu.', arabic: 'بداية الشهر جديدة.' },
      { german: 'Der Monatsanfang ist klar.', arabic: 'بداية الشهر واضحة.' },
      { german: 'Der Monatsanfang beginnt.', arabic: 'بداية الشهر تبدأ.' }
    ]
  },
  { id: 371, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Jahresanfang', arabic: 'بداية السنة',
    sentences: [
      { german: 'Der Jahresanfang ist kalt.', arabic: 'بداية السنة باردة.' },
      { german: 'Der Jahresanfang ist neu.', arabic: 'بداية السنة جديدة.' },
      { german: 'Der Jahresanfang beginnt.', arabic: 'بداية السنة تبدأ.' }
    ]
  },
  { id: 372, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Monatserste', arabic: 'اليوم الأول من الشهر',
    sentences: [
      { german: 'Der Monatserste ist wichtig.', arabic: 'أول الشهر مهم.' },
      { german: 'Der Monatserste kommt.', arabic: 'أول الشهر جاي.' },
      { german: 'Der Monatserste ist da.', arabic: 'أول الشهر جاء.' }
    ]
  },
  { id: 373, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Zeitgeist', arabic: 'روح العصر',
    sentences: [
      { german: 'Der Zeitgeist ist modern.', arabic: 'روح العصر حديثة.' },
      { german: 'Der Zeitgeist ändert sich.', arabic: 'روح العصر تتغير.' },
      { german: 'Der Zeitgeist ist spürbar.', arabic: 'روح العصر واضحة.' }
    ]
  },
  { id: 374, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Lebensweg', arabic: 'مشوار الحياة',
    sentences: [
      { german: 'Der Lebensweg ist lang.', arabic: 'مشوار الحياة طويل.' },
      { german: 'Der Lebensweg ist bunt.', arabic: 'مشوار الحياة متنوع.' },
      { german: 'Der Lebensweg geht weiter.', arabic: 'المشوار مستمر.' }
    ]
  },
  { id: 375, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Werdegang', arabic: 'المسار المهني',
    sentences: [
      { german: 'Der Werdegang ist klar.', arabic: 'المسار واضح.' },
      { german: 'Der Werdegang ist gut.', arabic: 'المسار كويس.' },
      { german: 'Der Werdegang wächst.', arabic: 'المسار يتطور.' }
    ]
  },
  { id: 376, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Aufstieg', arabic: 'الصعود أو الترقي',
    sentences: [
      { german: 'Der Aufstieg ist steil.', arabic: 'الصعود حاد.' },
      { german: 'Der Aufstieg ist groß.', arabic: 'الصعود كبير.' },
      { german: 'Der Aufstieg gelingt.', arabic: 'الصعود ينجح.' }
    ]
  },
  { id: 377, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Abstieg', arabic: 'الهبوط أو التراجع',
    sentences: [
      { german: 'Der Abstieg ist steil.', arabic: 'النزول حاد.' },
      { german: 'Der Abstieg ist schwer.', arabic: 'الهبوط صعب.' },
      { german: 'Der Abstieg schmerzt.', arabic: 'التراجع مؤلم.' }
    ]
  },
  { id: 378, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Schritt', arabic: 'الخطوة',
    sentences: [
      { german: 'Der Schritt ist klein.', arabic: 'الخطوة صغيرة.' },
      { german: 'Der Schritt ist groß.', arabic: 'الخطوة كبيرة.' },
      { german: 'Der Schritt hilft.', arabic: 'الخطوة تقدم.' }
    ]
  },
  { id: 379, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Sprung', arabic: 'القفزة',
    sentences: [
      { german: 'Der Sprung ist hoch.', arabic: 'القفزة عالية.' },
      { german: 'Der Sprung ist weit.', arabic: 'القفزة بعيدة.' },
      { german: 'Der Sprung gelingt.', arabic: 'القفزة تنجح.' }
    ]
  },
  { id: 380, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Lauf', arabic: 'الجري أو المسار',
    sentences: [
      { german: 'Der Lauf ist schnell.', arabic: 'الجري سريع.' },
      { german: 'Der Lauf ist lang.', arabic: 'الجري طويل.' },
      { german: 'Der Lauf beginnt.', arabic: 'الجري يبدأ.' }
    ]
  },
  { id: 381, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Gang', arabic: 'المشي أو الترس',
    sentences: [
      { german: 'Der Gang ist ruhig.', arabic: 'المشي هادئ.' },
      { german: 'Der Gang ist lang.', arabic: 'الممر طويل.' },
      { german: 'Der Gang passt.', arabic: 'الوضع مضبوط.' }
    ]
  },
  { id: 382, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Stand', arabic: 'الموقف أو الوضع الحالي',
    sentences: [
      { german: 'Der Stand ist aktuell.', arabic: 'الوضع محدث.' },
      { german: 'Der Stand ist klar.', arabic: 'الموقف واضح.' },
      { german: 'Der Stand ist gut.', arabic: 'الوضع كويس.' }
    ]
  },
  { id: 383, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Blick', arabic: 'النظرة',
    sentences: [
      { german: 'Der Blick ist klar.', arabic: 'النظرة واضحة.' },
      { german: 'Der Blick ist kurz.', arabic: 'النظرة سريعة.' },
      { german: 'Der Blick hilft.', arabic: 'النظرة تكشف.' }
    ]
  },
  { id: 384, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Griff', arabic: 'المقبض أو الإمساك',
    sentences: [
      { german: 'Der Griff ist fest.', arabic: 'المقبض ثابت.' },
      { german: 'Der Griff ist bequem.', arabic: 'المقبض مريح.' },
      { german: 'Der Griff hält.', arabic: 'المقبض ماسك كويس.' }
    ]
  },
  { id: 385, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Halt', arabic: 'الثبات أو التوقف',
    sentences: [
      { german: 'Der Halt ist sicher.', arabic: 'الثبات مضمون.' },
      { german: 'Der Halt ist kurz.', arabic: 'التوقف قصير.' },
      { german: 'Der Halt hilft.', arabic: 'الثبات يريح.' }
    ]
  },
  { id: 386, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Zug', arabic: 'الدفعة أو النفس أو حركة الشطرنج',
    sentences: [
      { german: 'Der Zug ist stark.', arabic: 'النقلة قوية.' },
      { german: 'Der Zug ist schnell.', arabic: 'الدفعة سريعة.' },
      { german: 'Der Zug passt.', arabic: 'الحركة مناسبة.' }
    ]
  },
  { id: 387, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Druckpunkt', arabic: 'نقطة الضغط',
    sentences: [
      { german: 'Der Druckpunkt ist klar.', arabic: 'النقطة واضحة.' },
      { german: 'Der Druckpunkt ist fest.', arabic: 'النقطة ثابتة.' },
      { german: 'Der Druckpunkt passt.', arabic: 'النقطة مضبوطة.' }
    ]
  },
  { id: 388, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Mittelpunkt', arabic: 'المركز أو المنتصف',
    sentences: [
      { german: 'Der Mittelpunkt ist klar.', arabic: 'المركز واضح.' },
      { german: 'Der Mittelpunkt ist wichtig.', arabic: 'المنتصف مهم.' },
      { german: 'Der Mittelpunkt liegt hier.', arabic: 'المركز هنا.' }
    ]
  },
  { id: 389, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Rand', arabic: 'الحافة أو الطرف',
    sentences: [
      { german: 'Der Rand ist dünn.', arabic: 'الحافة رفيعة.' },
      { german: 'Der Rand ist rund.', arabic: 'الحافة مدورة.' },
      { german: 'Der Rand ist sauber.', arabic: 'الحافة نظيفة.' }
    ]
  },
  { id: 390, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Winkel', arabic: 'الزاوية',
    sentences: [
      { german: 'Der Winkel ist klein.', arabic: 'الزاوية صغيرة.' },
      { german: 'Der Winkel ist genau.', arabic: 'الزاوية دقيقة.' },
      { german: 'Der Winkel passt.', arabic: 'الزاوية مناسبة.' }
    ]
  },
  { id: 391, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Kreis', arabic: 'الدائرة',
    sentences: [
      { german: 'Der Kreis ist rund.', arabic: 'الدائرة مدورة.' },
      { german: 'Der Kreis ist groß.', arabic: 'الدائرة كبيرة.' },
      { german: 'Der Kreis schließt.', arabic: 'الدائرة تكتمل.' }
    ]
  },
  { id: 392, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Punkt', arabic: 'النقطة',
    sentences: [
      { german: 'Der Punkt ist klein.', arabic: 'النقطة صغيرة.' },
      { german: 'Der Punkt ist klar.', arabic: 'النقطة واضحة.' },
      { german: 'Der Punkt zählt.', arabic: 'النقطة مهمة.' }
    ]
  },
  { id: 393, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Strich', arabic: 'الخط أو الشَرطة',
    sentences: [
      { german: 'Der Strich ist kurz.', arabic: 'الخط قصير.' },
      { german: 'Der Strich ist gerade.', arabic: 'الخط مستقيم.' },
      { german: 'Der Strich ist klar.', arabic: 'الخط واضح.' }
    ]
  },
  { id: 394, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Bogen', arabic: 'القوس أو الكمان',
    sentences: [
      { german: 'Der Bogen ist groß.', arabic: 'القوس كبير.' },
      { german: 'Der Bogen ist rund.', arabic: 'القوس مقوس.' },
      { german: 'Der Bogen spannt.', arabic: 'القوس مشدود.' }
    ]
  },
  { id: 395, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Rahmen', arabic: 'الإطار',
    sentences: [
      { german: 'Der Rahmen ist neu.', arabic: 'الإطار جديد.' },
      { german: 'Der Rahmen ist fest.', arabic: 'الإطار ثابت.' },
      { german: 'Der Rahmen passt.', arabic: 'الإطار مناسب.' }
    ]
  },
  { id: 396, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Kasten', arabic: 'الصندوق',
    sentences: [
      { german: 'Der Kasten ist groß.', arabic: 'الصندوق كبير.' },
      { german: 'Der Kasten ist voll.', arabic: 'الصندوق مليان.' },
      { german: 'Der Kasten ist zu.', arabic: 'الصندوق مقفول.' }
    ]
  },
  { id: 397, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Sack', arabic: 'الكيس الكبير أو الجوال',
    sentences: [
      { german: 'Der Sack ist schwer.', arabic: 'الجوال ثقيل.' },
      { german: 'Der Sack ist voll.', arabic: 'الكيس مليان.' },
      { german: 'Der Sack steht da.', arabic: 'الكيس هناك.' }
    ]
  },
  { id: 398, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Beutel', arabic: 'الكيس',
    sentences: [
      { german: 'Der Beutel ist klein.', arabic: 'الكيس صغير.' },
      { german: 'Der Beutel ist leicht.', arabic: 'الكيس خفيف.' },
      { german: 'Der Beutel ist voll.', arabic: 'الكيس مليان.' }
    ]
  },
  { id: 399, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Schlauch', arabic: 'الخرطوم',
    sentences: [
      { german: 'Der Schlauch ist lang.', arabic: 'الخرطوم طويل.' },
      { german: 'Der Schlauch ist flexibel.', arabic: 'الخرطوم مرن.' },
      { german: 'Der Schlauch ist dicht.', arabic: 'الخرطوم سليم.' }
    ]
  },
  { id: 400, categoryNum: 15, categoryTitle: 'كلمات إضافية شائعة بأداة (der)', german: 'der Fächer', arabic: 'المروحة اليدوية أو التخصص',
    sentences: [
      { german: 'Der Fächer ist bunt.', arabic: 'المروحة ملونة.' },
      { german: 'Der Fächer ist leicht.', arabic: 'المروحة خفيفة.' },
      { german: 'Der Fächer hilft.', arabic: 'المروحة تلطّف الجو.' }
    ]
  },

  // الفئة 16: كلمات إضافية جديدة بأداة (der)
  { id: 401, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Anfangsblick', arabic: 'النظرة الأولى',
    sentences: [
      { german: 'Der Anfangsblick ist klar.', arabic: 'النظرة الأولى واضحة.' },
      { german: 'Der Anfangsblick ist gut.', arabic: 'الانطباع الأول كويس.' },
      { german: 'Der Anfangsblick hilft.', arabic: 'النظرة الأولى تفيد.' }
    ]
  },
  { id: 402, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Blickwinkel', arabic: 'زاوية النظر',
    sentences: [
      { german: 'Der Blickwinkel ist neu.', arabic: 'زاوية النظر جديدة.' },
      { german: 'Der Blickwinkel ist klar.', arabic: 'الزاوية واضحة.' },
      { german: 'Der Blickwinkel hilft.', arabic: 'تغيير الزاوية يفيد.' }
    ]
  },
  { id: 403, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lichtstrahl', arabic: 'شعاع الضوء',
    sentences: [
      { german: 'Der Lichtstrahl ist hell.', arabic: 'الشعاع منور.' },
      { german: 'Der Lichtstrahl ist dünn.', arabic: 'الشعاع رفيع.' },
      { german: 'Der Lichtstrahl leuchtet.', arabic: 'الشعاع يضيء.' }
    ]
  },
  { id: 404, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Schatten', arabic: 'الظل',
    sentences: [
      { german: 'Der Schatten ist lang.', arabic: 'الظل طويل.' },
      { german: 'Der Schatten ist kühl.', arabic: 'الظل طراوة.' },
      { german: 'Der Schatten folgt.', arabic: 'الظل يمشي معاك.' }
    ]
  },
  { id: 405, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Blitz', arabic: 'البرق أو الفلاش',
    sentences: [
      { german: 'Der Blitz ist schnell.', arabic: 'البرق سريع.' },
      { german: 'Der Blitz ist hell.', arabic: 'البرق منور.' },
      { german: 'Der Blitz zuckt.', arabic: 'البرق يلمع.' }
    ]
  },
  { id: 406, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Donner', arabic: 'الرعد',
    sentences: [
      { german: 'Der Donner ist laut.', arabic: 'الرعد صوته عالٍ.' },
      { german: 'Der Donner grollt.', arabic: 'الرعد يدوي.' },
      { german: 'Der Donner kommt.', arabic: 'الرعد جاي.' }
    ]
  },
  { id: 407, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Regenbogen', arabic: 'قوس قزح',
    sentences: [
      { german: 'Der Regenbogen ist bunt.', arabic: 'قوس قزح ملون.' },
      { german: 'Der Regenbogen ist schön.', arabic: 'قوس قزح جميل.' },
      { german: 'Der Regenbogen leuchtet.', arabic: 'قوس قزح ظاهر.' }
    ]
  },
  { id: 408, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Sonnenaufgang', arabic: 'شروق الشمس',
    sentences: [
      { german: 'Der Sonnenaufgang ist schön.', arabic: 'الشروق جميل.' },
      { german: 'Der Sonnenaufgang ist früh.', arabic: 'الشروق بدري.' },
      { german: 'Der Sonnenaufgang beginnt.', arabic: 'الشروق يبدأ.' }
    ]
  },
  { id: 409, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Sonnenuntergang', arabic: 'غروب الشمس',
    sentences: [
      { german: 'Der Sonnenuntergang ist rot.', arabic: 'الغروب محمر.' },
      { german: 'Der Sonnenuntergang ist schön.', arabic: 'الغروب جميل.' },
      { german: 'Der Sonnenuntergang naht.', arabic: 'الغروب قرب.' }
    ]
  },
  { id: 410, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Mondschein', arabic: 'ضوء القمر',
    sentences: [
      { german: 'Der Mondschein ist hell.', arabic: 'ضوء القمر منور.' },
      { german: 'Der Mondschein ist ruhig.', arabic: 'ضوء القمر هادئ.' },
      { german: 'Der Mondschein leuchtet.', arabic: 'ضوء القمر يسطع.' }
    ]
  },
  { id: 411, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Sternenhimmel', arabic: 'سماء مرصعة بالنجوم',
    sentences: [
      { german: 'Der Sternenhimmel ist klar.', arabic: 'سماء النجوم صافية.' },
      { german: 'Der Sternenhimmel ist schön.', arabic: 'سماء النجوم جميلة.' },
      { german: 'Der Sternenhimmel glänzt.', arabic: 'النجوم تلمع في السماء.' }
    ]
  },
  { id: 412, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Wasserfall', arabic: 'الشلال',
    sentences: [
      { german: 'Der Wasserfall ist hoch.', arabic: 'الشلال عالٍ.' },
      { german: 'Der Wasserfall ist laut.', arabic: 'الشلال صوته عالٍ.' },
      { german: 'Der Wasserfall fällt.', arabic: 'الشلال ينزل.' }
    ]
  },
  { id: 413, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Bach', arabic: 'الجدول أو المجرى المائي الصغير',
    sentences: [
      { german: 'Der Bach ist klar.', arabic: 'الجدول ميته صافية.' },
      { german: 'Der Bach ist klein.', arabic: 'الجدول صغير.' },
      { german: 'Der Bach fließt.', arabic: 'المجرى يجري.' }
    ]
  },
  { id: 414, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Teich', arabic: 'البركة',
    sentences: [
      { german: 'Der Teich ist ruhig.', arabic: 'البركة هادئة.' },
      { german: 'Der Teich ist klein.', arabic: 'البركة صغيرة.' },
      { german: 'Der Teich ist grün.', arabic: 'البركة خضراء.' }
    ]
  },
  { id: 415, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Ozean', arabic: 'المحيط',
    sentences: [
      { german: 'Der Ozean ist groß.', arabic: 'المحيط واسع.' },
      { german: 'Der Ozean ist tief.', arabic: 'المحيط عميق.' },
      { german: 'Der Ozean rauscht.', arabic: 'المحيط هائج.' }
    ]
  },
  { id: 416, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Vulkan', arabic: 'البركان',
    sentences: [
      { german: 'Der Vulkan ist hoch.', arabic: 'البركان عالٍ.' },
      { german: 'Der Vulkan ist heiß.', arabic: 'البركان حار.' },
      { german: 'Der Vulkan bricht aus.', arabic: 'البركان يثور.' }
    ]
  },
  { id: 417, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Gipfel', arabic: 'القمة',
    sentences: [
      { german: 'Der Gipfel ist hoch.', arabic: 'القمة عالية.' },
      { german: 'Der Gipfel ist kalt.', arabic: 'القمة باردة.' },
      { german: 'Der Gipfel lockt.', arabic: 'القمة جذابة.' }
    ]
  },
  { id: 418, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Hang', arabic: 'المنحدر',
    sentences: [
      { german: 'Der Hang ist steil.', arabic: 'المنحدر حاد.' },
      { german: 'Der Hang ist grün.', arabic: 'المنحدر أخضر.' },
      { german: 'Der Hang fällt ab.', arabic: 'المنحدر نازل.' }
    ]
  },
  { id: 419, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Bodenbelag', arabic: 'كسوة الأرضية',
    sentences: [
      { german: 'Der Bodenbelag ist neu.', arabic: 'الأرضية جديدة.' },
      { german: 'Der Bodenbelag ist weich.', arabic: 'الأرضية ناعمة.' },
      { german: 'Der Bodenbelag passt.', arabic: 'الأرضية مناسبة.' }
    ]
  },
  { id: 420, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Zaun', arabic: 'السياج أو السور',
    sentences: [
      { german: 'Der Zaun ist hoch.', arabic: 'السور عالٍ.' },
      { german: 'Der Zaun ist neu.', arabic: 'السياج جديد.' },
      { german: 'Der Zaun schützt.', arabic: 'السياج يحمي.' }
    ]
  },
  { id: 421, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Hof', arabic: 'الفناء أو الساحة',
    sentences: [
      { german: 'Der Hof ist groß.', arabic: 'الفناء واسع.' },
      { german: 'Der Hof ist ruhig.', arabic: 'الفناء هادئ.' },
      { german: 'Der Hof ist sauber.', arabic: 'الفناء نظيف.' }
    ]
  },
  { id: 422, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Brunnen', arabic: 'البئر أو النافورة',
    sentences: [
      { german: 'Der Brunnen ist alt.', arabic: 'البئر قديم.' },
      { german: 'Der Brunnen ist tief.', arabic: 'البئر عميق.' },
      { german: 'Der Brunnen sprudelt.', arabic: 'النافورة تنبع.' }
    ]
  },
  { id: 423, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Gehweg', arabic: 'الرصيف',
    sentences: [
      { german: 'Der Gehweg ist breit.', arabic: 'الرصيف واسع.' },
      { german: 'Der Gehweg ist frei.', arabic: 'الرصيف فاضي.' },
      { german: 'Der Gehweg ist sauber.', arabic: 'الرصيف نظيف.' }
    ]
  },
  { id: 424, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Radweg', arabic: 'مسار الدراجات',
    sentences: [
      { german: 'Der Radweg ist gerade.', arabic: 'المسار مستقيم.' },
      { german: 'Der Radweg ist frei.', arabic: 'المسار فاضي.' },
      { german: 'Der Radweg ist gut.', arabic: 'المسار كويس.' }
    ]
  },
  { id: 425, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Bürgersteig', arabic: 'الرصيف الجانبي',
    sentences: [
      { german: 'Der Bürgersteig ist breit.', arabic: 'الرصيف واسع.' },
      { german: 'Der Bürgersteig ist trocken.', arabic: 'الرصيف ناشف.' },
      { german: 'Der Bürgersteig ist nah.', arabic: 'الرصيف قريب.' }
    ]
  },
  { id: 426, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Zebrastreifen', arabic: 'ممر المشاة المخطط',
    sentences: [
      { german: 'Der Zebrastreifen ist weiß.', arabic: 'ممر المشاة أبيض.' },
      { german: 'Der Zebrastreifen ist klar.', arabic: 'الممر واضح.' },
      { german: 'Der Zebrastreifen hilft.', arabic: 'الممر يسهّل العبور.' }
    ]
  },
  { id: 427, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Kreisverkehr', arabic: 'الميدان الدائري',
    sentences: [
      { german: 'Der Kreisverkehr ist groß.', arabic: 'الصينية كبيرة.' },
      { german: 'Der Kreisverkehr ist frei.', arabic: 'الميدان فاضي.' },
      { german: 'Der Kreisverkehr läuft.', arabic: 'الحركة فيه منتظمة.' }
    ]
  },
  { id: 428, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Parkplatz', arabic: 'موقف السيارات',
    sentences: [
      { german: 'Der Parkplatz ist groß.', arabic: 'الموقف كبير.' },
      { german: 'Der Parkplatz ist voll.', arabic: 'الموقف مليان.' },
      { german: 'Der Parkplatz ist nah.', arabic: 'الموقف قريب.' }
    ]
  },
  { id: 429, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Spielplatz', arabic: 'ملعب الأطفال',
    sentences: [
      { german: 'Der Spielplatz ist bunt.', arabic: 'الملعب ملون.' },
      { german: 'Der Spielplatz ist nah.', arabic: 'الملعب قريب.' },
      { german: 'Der Spielplatz ist offen.', arabic: 'الملعب مفتوح.' }
    ]
  },
  { id: 430, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Sportplatz', arabic: 'الملعب الرياضي',
    sentences: [
      { german: 'Der Sportplatz ist groß.', arabic: 'الملعب واسع.' },
      { german: 'Der Sportplatz ist grün.', arabic: 'الملعب أخضر.' },
      { german: 'Der Sportplatz ist frei.', arabic: 'الملعب فاضي.' }
    ]
  },
  { id: 431, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Friedhof', arabic: 'المقبرة',
    sentences: [
      { german: 'Der Friedhof ist ruhig.', arabic: 'المقبرة هادئة.' },
      { german: 'Der Friedhof ist alt.', arabic: 'المقبرة قديمة.' },
      { german: 'Der Friedhof ist grün.', arabic: 'المقبرة خضراء.' }
    ]
  },
  { id: 432, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Dom', arabic: 'الكاتدرائية',
    sentences: [
      { german: 'Der Dom ist groß.', arabic: 'الكاتدرائية كبيرة.' },
      { german: 'Der Dom ist alt.', arabic: 'الكاتدرائية قديمة.' },
      { german: 'Der Dom ist hoch.', arabic: 'الكاتدرائية عالية.' }
    ]
  },
  { id: 433, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Palast', arabic: 'القصر',
    sentences: [
      { german: 'Der Palast ist groß.', arabic: 'القصر كبير.' },
      { german: 'Der Palast ist schön.', arabic: 'القصر جميل.' },
      { german: 'Der Palast ist alt.', arabic: 'القصر قديم.' }
    ]
  },
  { id: 434, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Tempel', arabic: 'المعبد',
    sentences: [
      { german: 'Der Tempel ist alt.', arabic: 'المعبد قديم.' },
      { german: 'Der Tempel ist ruhig.', arabic: 'المعبد هادئ.' },
      { german: 'Der Tempel ist groß.', arabic: 'المعبد كبير.' }
    ]
  },
  { id: 435, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Kellerraum', arabic: 'غرفة القبو',
    sentences: [
      { german: 'Der Kellerraum ist kühl.', arabic: 'الغرفة باردة.' },
      { german: 'Der Kellerraum ist klein.', arabic: 'الغرفة صغيرة.' },
      { german: 'Der Kellerraum ist trocken.', arabic: 'الغرفة ناشفة.' }
    ]
  },
  { id: 436, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Dachboden', arabic: 'العلية أو السطح الداخلي',
    sentences: [
      { german: 'Der Dachboden ist groß.', arabic: 'العلية واسعة.' },
      { german: 'Der Dachboden ist warm.', arabic: 'العلية دافئة.' },
      { german: 'Der Dachboden ist ruhig.', arabic: 'العلية هادئة.' }
    ]
  },
  { id: 437, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Schornstein', arabic: 'المدخنة',
    sentences: [
      { german: 'Der Schornstein ist hoch.', arabic: 'المدخنة عالية.' },
      { german: 'Der Schornstein ist alt.', arabic: 'المدخنة قديمة.' },
      { german: 'Der Schornstein raucht.', arabic: 'المدخنة تطلع دخان.' }
    ]
  },
  { id: 438, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Ofen', arabic: 'الفرن أو المدفأة',
    sentences: [
      { german: 'Der Ofen ist heiß.', arabic: 'الفرن سخن.' },
      { german: 'Der Ofen wärmt.', arabic: 'الفرن يدفئ.' },
      { german: 'Der Ofen ist an.', arabic: 'الفرن شغال.' }
    ]
  },
  { id: 439, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Herd', arabic: 'البوتاجاز أو الموقد',
    sentences: [
      { german: 'Der Herd ist heiß.', arabic: 'البوتاجاز سخن.' },
      { german: 'Der Herd ist sauber.', arabic: 'البوتاجاز نظيف.' },
      { german: 'Der Herd ist an.', arabic: 'البوتاجاز شغال.' }
    ]
  },
  { id: 440, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Toaster', arabic: 'محمصة الخبز',
    sentences: [
      { german: 'Der Toaster ist neu.', arabic: 'المحمصة جديدة.' },
      { german: 'Der Toaster ist heiß.', arabic: 'المحمصة سخنة.' },
      { german: 'Der Toaster funktioniert.', arabic: 'المحمصة شغالة.' }
    ]
  },
  { id: 441, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Wasserkocher', arabic: 'الغلاية الكهربائية',
    sentences: [
      { german: 'Der Wasserkocher ist schnell.', arabic: 'الغلاية سريعة.' },
      { german: 'Der Wasserkocher ist heiß.', arabic: 'الغلاية سخنة.' },
      { german: 'Der Wasserkocher kocht.', arabic: 'الغلاية تغلي.' }
    ]
  },
  { id: 442, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Mixer', arabic: 'الخلاط',
    sentences: [
      { german: 'Der Mixer ist laut.', arabic: 'الخلاط صوته عالٍ.' },
      { german: 'Der Mixer ist schnell.', arabic: 'الخلاط سريع.' },
      { german: 'Der Mixer läuft.', arabic: 'الخلاط شغال.' }
    ]
  },
  { id: 443, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Staubsauger', arabic: 'المكنسة الكهربائية',
    sentences: [
      { german: 'Der Staubsauger ist laut.', arabic: 'المكنسة صوتها عالٍ.' },
      { german: 'Der Staubsauger ist stark.', arabic: 'المكنسة شفطها قوي.' },
      { german: 'Der Staubsauger läuft.', arabic: 'المكنسة شغالة.' }
    ]
  },
  { id: 444, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Ventilator', arabic: 'المروحة',
    sentences: [
      { german: 'Der Ventilator ist leise.', arabic: 'المروحة هادئة.' },
      { german: 'Der Ventilator kühlt.', arabic: 'المروحة تطري.' },
      { german: 'Der Ventilator läuft.', arabic: 'المروحة شغالة.' }
    ]
  },
  { id: 445, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Föhn', arabic: 'مجفف الشعر',
    sentences: [
      { german: 'Der Föhn ist warm.', arabic: 'المجفف هواه دافئ.' },
      { german: 'Der Föhn ist laut.', arabic: 'المجفف صوته عالٍ.' },
      { german: 'Der Föhn trocknet.', arabic: 'المجفف ينشف الشعر.' }
    ]
  },
  { id: 446, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Rasierer', arabic: 'ماكينة الحلاقة',
    sentences: [
      { german: 'Der Rasierer ist neu.', arabic: 'الماكينة جديدة.' },
      { german: 'Der Rasierer ist scharf.', arabic: 'الماكينة حادة.' },
      { german: 'Der Rasierer funktioniert.', arabic: 'الماكينة شغالة.' }
    ]
  },
  { id: 447, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Kamm', arabic: 'المشط',
    sentences: [
      { german: 'Der Kamm ist klein.', arabic: 'المشط صغير.' },
      { german: 'Der Kamm ist sauber.', arabic: 'المشط نظيف.' },
      { german: 'Der Kamm hilft.', arabic: 'المشط يسرح الشعر.' }
    ]
  },
  { id: 448, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Wecker', arabic: 'المنبه',
    sentences: [
      { german: 'Der Wecker ist laut.', arabic: 'المنبه صوته عالٍ.' },
      { german: 'Der Wecker klingelt.', arabic: 'المنبه يرن.' },
      { german: 'Der Wecker weckt.', arabic: 'المنبه يصحّي.' }
    ]
  },
  { id: 449, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Schlüsselbund', arabic: 'ميدالية المفاتيح',
    sentences: [
      { german: 'Der Schlüsselbund ist schwer.', arabic: 'ميدالية المفاتيح ثقيلة.' },
      { german: 'Der Schlüsselbund ist hier.', arabic: 'المفاتيح هنا.' },
      { german: 'Der Schlüsselbund passt.', arabic: 'المفاتيح مضبوطة.' }
    ]
  },
  { id: 450, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Geldbeutel', arabic: 'المحفظة',
    sentences: [
      { german: 'Der Geldbeutel ist voll.', arabic: 'المحفظة مليانة.' },
      { german: 'Der Geldbeutel ist leer.', arabic: 'المحفظة فاضية.' },
      { german: 'Der Geldbeutel ist klein.', arabic: 'المحفظة صغيرة.' }
    ]
  },
  { id: 451, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Regelmantel', arabic: 'معطف المطر',
    sentences: [
      { german: 'Der Regelmantel ist lang.', arabic: 'معطف المطر طويل.' },
      { german: 'Der Regelmantel ist trocken.', arabic: 'المعطف مضاد للماء.' },
      { german: 'Der Regelmantel schützt.', arabic: 'المعطف يحمي من المطر.' }
    ]
  },
  { id: 452, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Pullover', arabic: 'البلوفر',
    sentences: [
      { german: 'Der Pullover ist warm.', arabic: 'البلوفر دافئ.' },
      { german: 'Der Pullover ist weich.', arabic: 'البلوفر ناعم.' },
      { german: 'Der Pullover passt.', arabic: 'البلوفر مناسب.' }
    ]
  },
  { id: 453, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Schal', arabic: 'الكوفية أو الوشاح',
    sentences: [
      { german: 'Der Schal ist warm.', arabic: 'الكوفية دافئة.' },
      { german: 'Der Schal ist lang.', arabic: 'الكوفية طويلة.' },
      { german: 'Der Schal wärmt.', arabic: 'الكوفية تدفئ.' }
    ]
  },
  { id: 454, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Handschuh', arabic: 'القفاز',
    sentences: [
      { german: 'Der Handschuh ist warm.', arabic: 'الجوانتي دافئ.' },
      { german: 'Der Handschuh ist weich.', arabic: 'الجوانتي ناعم.' },
      { german: 'Der Handschuh passt.', arabic: 'الجوانتي مناسب.' }
    ]
  },
  { id: 455, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Strumpf', arabic: 'الجورب الطويل',
    sentences: [
      { german: 'Der Strumpf ist warm.', arabic: 'الشراب دافئ.' },
      { german: 'Der Strumpf ist sauber.', arabic: 'الشراب نظيف.' },
      { german: 'Der Strumpf passt.', arabic: 'الشراب مناسب.' }
    ]
  },
  { id: 456, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Stiefel', arabic: 'الحذاء الطويل أو البوت',
    sentences: [
      { german: 'Der Stiefel ist hoch.', arabic: 'البوت طويل.' },
      { german: 'Der Stiefel ist warm.', arabic: 'البوت دافئ.' },
      { german: 'Der Stiefel passt.', arabic: 'البوت مناسب.' }
    ]
  },
  { id: 457, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Hausschuh', arabic: 'حذاء المنزل',
    sentences: [
      { german: 'Der Hausschuh ist bequem.', arabic: 'شبشب البيت مريح.' },
      { german: 'Der Hausschuh ist weich.', arabic: 'شبشب البيت طري.' },
      { german: 'Der Hausschuh passt.', arabic: 'شبشب البيت مناسب.' }
    ]
  },
  { id: 458, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Schlafanzug', arabic: 'البيجامة',
    sentences: [
      { german: 'Der Schlafanzug ist bequem.', arabic: 'البيجامة مريحة.' },
      { german: 'Der Schlafanzug ist weich.', arabic: 'البيجامة ناعمة.' },
      { german: 'Der Schlafanzug passt.', arabic: 'البيجامة مناسبة.' }
    ]
  },
  { id: 459, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Bademantel', arabic: 'روب الحمام',
    sentences: [
      { german: 'Der Bademantel ist weich.', arabic: 'الروب ناعم.' },
      { german: 'Der Bademantel ist warm.', arabic: 'الروب دافئ.' },
      { german: 'Der Bademantel ist groß.', arabic: 'الروب كبير.' }
    ]
  },
  { id: 460, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Gürtelclip', arabic: 'مشبك الحزام',
    sentences: [
      { german: 'Der Gürtelclip ist klein.', arabic: 'المشبك صغير.' },
      { german: 'Der Gürtelclip ist fest.', arabic: 'المشبك ثابت.' },
      { german: 'Der Gürtelclip hält.', arabic: 'المشبك ماسك.' }
    ]
  },
  { id: 461, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Anhänger', arabic: 'المعلقة أو المقطورة',
    sentences: [
      { german: 'Der Anhänger ist klein.', arabic: 'المعلقة صغيرة.' },
      { german: 'Der Anhänger ist schön.', arabic: 'المعلقة جميلة.' },
      { german: 'Der Anhänger glänzt.', arabic: 'المعلقة تلمع.' }
    ]
  },
  { id: 462, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Ohrring', arabic: 'القرط أو الحلق',
    sentences: [
      { german: 'Der Ohrring ist klein.', arabic: 'الحلق صغير.' },
      { german: 'Der Ohrring ist schön.', arabic: 'الحلق جميل.' },
      { german: 'Der Ohrring passt.', arabic: 'الحلق مناسب.' }
    ]
  },
  { id: 463, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Fingernagel', arabic: 'ظفر الإصبع',
    sentences: [
      { german: 'Der Fingernagel ist kurz.', arabic: 'الظفر قصير.' },
      { german: 'Der Fingernagel ist sauber.', arabic: 'الظفر نظيف.' },
      { german: 'Der Fingernagel wächst.', arabic: 'الظفر يطول.' }
    ]
  },
  { id: 464, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Ellbogen', arabic: 'الكوع',
    sentences: [
      { german: 'Der Ellbogen ist stark.', arabic: 'الكوع قوي.' },
      { german: 'Der Ellbogen tut weh.', arabic: 'الكوع يوجعني.' },
      { german: 'Der Ellbogen bewegt sich.', arabic: 'الكوع يتحرك.' }
    ]
  },
  { id: 465, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Daumen', arabic: 'الإبهام',
    sentences: [
      { german: 'Der Daumen ist stark.', arabic: 'الإبهام قوي.' },
      { german: 'Der Daumen ist kurz.', arabic: 'الإبهام قصير.' },
      { german: 'Der Daumen zeigt hoch.', arabic: 'الإبهام يشير للأعلى.' }
    ]
  },
  { id: 466, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Zeigefinger', arabic: 'السبابة',
    sentences: [
      { german: 'Der Zeigefinger ist beweglich.', arabic: 'السبابة مرنة.' },
      { german: 'Der Zeigefinger zeigt.', arabic: 'السبابة تشير.' },
      { german: 'Der Zeigefinger hilft.', arabic: 'السبابة تساعد.' }
    ]
  },
  { id: 467, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Mittelfinger', arabic: 'الإصبع الأوسط',
    sentences: [
      { german: 'Der Mittelfinger ist lang.', arabic: 'الإصبع الأوسط طويل.' },
      { german: 'Der Mittelfinger ist gesund.', arabic: 'الإصبع سليم.' },
      { german: 'Der Mittelfinger ist da.', arabic: 'الإصبع موجود.' }
    ]
  },
  { id: 468, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Ringfinger', arabic: 'البنصر',
    sentences: [
      { german: 'Der Ringfinger ist schlank.', arabic: 'البنصر نحيف.' },
      { german: 'Der Ringfinger trägt.', arabic: 'البنصر يلبس الخاتم.' },
      { german: 'Der Ringfinger ist gesund.', arabic: 'البنصر سليم.' }
    ]
  },
  { id: 469, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der kleine Finger', arabic: 'الخنصر',
    sentences: [
      { german: 'Der kleine Finger ist klein.', arabic: 'الخنصر صغير.' },
      { german: 'Der kleine Finger ist beweglich.', arabic: 'الخنصر يتحرك بسهولة.' },
      { german: 'Der kleine Finger ist gesund.', arabic: 'الخنصر سليم.' }
    ]
  },
  { id: 470, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Knöchel', arabic: 'الكاحل',
    sentences: [
      { german: 'Der Knöchel ist schmal.', arabic: 'الكاحل نحيف.' },
      { german: 'Der Knöchel tut weh.', arabic: 'الكاحل يوجعني.' },
      { german: 'Der Knöchel ist gesund.', arabic: 'الكاحل سليم.' }
    ]
  },
  { id: 471, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Muskel', arabic: 'العضلة',
    sentences: [
      { german: 'Der Muskel ist stark.', arabic: 'العضلة قوية.' },
      { german: 'Der Muskel ist angespannt.', arabic: 'العضلة مشدودة.' },
      { german: 'Der Muskel wächst.', arabic: 'العضلة تكبر.' }
    ]
  },
  { id: 472, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Knochen', arabic: 'العظم',
    sentences: [
      { german: 'Der Knochen ist hart.', arabic: 'العظم صلب.' },
      { german: 'Der Knochen ist stark.', arabic: 'العظم قوي.' },
      { german: 'Der Knochen ist gesund.', arabic: 'العظم سليم.' }
    ]
  },
  { id: 473, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Magen', arabic: 'المعدة',
    sentences: [
      { german: 'Der Magen ist voll.', arabic: 'المعدة مليانة.' },
      { german: 'Der Magen ist leer.', arabic: 'المعدة فاضية.' },
      { german: 'Der Magen tut weh.', arabic: 'المعدة توجعني.' }
    ]
  },
  { id: 474, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Darm', arabic: 'الأمعاء',
    sentences: [
      { german: 'Der Darm ist lang.', arabic: 'الأمعاء طويلة.' },
      { german: 'Der Darm arbeitet.', arabic: 'الأمعاء شغالة.' },
      { german: 'Der Darm ist gesund.', arabic: 'الأمعاء سليمة.' }
    ]
  },
  { id: 475, categoryNum: 16, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Nerv', arabic: 'العصب',
    sentences: [
      { german: 'Der Nerv ist dünn.', arabic: 'العصب رفيع.' },
      { german: 'Der Nerv reagiert.', arabic: 'العصب يستجيب.' },
      { german: 'Der Nerv ist ruhig.', arabic: 'الأعصاب هادية.' }
    ]
  },

  // الفئة 17: كلمات إضافية جديدة بأداة (der)
  { id: 476, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Anfangserfolg', arabic: 'النجاح الأولي',
    sentences: [
      { german: 'Der Anfangserfolg ist gut.', arabic: 'البداية الناجحة كويسة.' },
      { german: 'Der Anfangserfolg motiviert.', arabic: 'النجاح الأول يشجع.' },
      { german: 'Der Anfangserfolg ist da.', arabic: 'النجاح الأول تحقق.' }
    ]
  },
  { id: 477, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Durchbruch', arabic: 'الانطلاقة أو الإنجاز الكبير',
    sentences: [
      { german: 'Der Durchbruch ist groß.', arabic: 'الإنجاز كبير.' },
      { german: 'Der Durchbruch ist da.', arabic: 'الانطلاقة حصلت.' },
      { german: 'Der Durchbruch hilft.', arabic: 'الإنجاز يفتح الطريق.' }
    ]
  },
  { id: 478, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Meilenstein', arabic: 'محطة فارقة أو إنجاز مهم',
    sentences: [
      { german: 'Der Meilenstein ist wichtig.', arabic: 'المرحلة دي مهمة.' },
      { german: 'Der Meilenstein ist klar.', arabic: 'الإنجاز واضح.' },
      { german: 'Der Meilenstein steht.', arabic: 'الهدف اتحقق.' }
    ]
  },
  { id: 479, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Höheflug', arabic: 'الانطلاقة القوية أو النجاح السريع',
    sentences: [
      { german: 'Der Höheflug ist stark.', arabic: 'الانطلاقة قوية.' },
      { german: 'Der Höheflug dauert an.', arabic: 'النجاح مستمر.' },
      { german: 'Der Höheflug fällt auf.', arabic: 'التقدم واضح.' }
    ]
  },
  { id: 480, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lichtblick', arabic: 'بارقة أمل',
    sentences: [
      { german: 'Der Lichtblick ist gut.', arabic: 'بارقة الأمل كويسة.' },
      { german: 'Der Lichtblick hilft.', arabic: 'الأمل يريح.' },
      { german: 'Der Lichtblick ist da.', arabic: 'الأمل موجود.' }
    ]
  },
  { id: 481, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Hoffnungsschimmer', arabic: 'بصيص الأمل',
    sentences: [
      { german: 'Der Hoffnungsschimmer ist klein.', arabic: 'بصيص الأمل بسيط.' },
      { german: 'Der Hoffnungsschimmer wächst.', arabic: 'الأمل يزيد.' },
      { german: 'Der Hoffnungsschimmer bleibt.', arabic: 'الأمل باقٍ.' }
    ]
  },
  { id: 482, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Mutausbruch', arabic: 'اندفاع الشجاعة',
    sentences: [
      { german: 'Der Mutausbruch ist stark.', arabic: 'الشجاعة قوية.' },
      { german: 'Der Mutausbruch ist mutig.', arabic: 'الخطوة جريئة.' },
      { german: 'Der Mutausbruch hilft.', arabic: 'الجرأة تفيد.' }
    ]
  },
  { id: 483, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Tatendrang', arabic: 'حماس الإنجاز والعمل',
    sentences: [
      { german: 'Der Tatendrang ist groß.', arabic: 'حماس الشغل كبير.' },
      { german: 'Der Tatendrang ist da.', arabic: 'الطاقة والحماس موجودين.' },
      { german: 'Der Tatendrang treibt an.', arabic: 'الحماس يدفع للأمام.' }
    ]
  },
  { id: 484, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lerneifer', arabic: 'شغف التعلم والاجتهاد',
    sentences: [
      { german: 'Der Lerneifer ist groß.', arabic: 'حماس التعلم كبير.' },
      { german: 'Der Lerneifer hilft.', arabic: 'الاجتهاد ينفع.' },
      { german: 'Der Lerneifer wächst.', arabic: 'الشغف يزيد.' }
    ]
  },
  { id: 485, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Wissensdurst', arabic: 'حب المعرفة',
    sentences: [
      { german: 'Der Wissensdurst ist groß.', arabic: 'حب المعرفة كبير.' },
      { german: 'Der Wissensdurst ist wach.', arabic: 'الفضول المعرفي شغال.' },
      { german: 'Der Wissensdurst hilft.', arabic: 'حب التعلم يطورك.' }
    ]
  },
  { id: 486, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Einfall', arabic: 'فكرة مفاجئة',
    sentences: [
      { german: 'Der Einfall ist gut.', arabic: 'الفكرة حلوة.' },
      { german: 'Der Einfall ist neu.', arabic: 'الفكرة جديدة.' },
      { german: 'Der Einfall passt.', arabic: 'الفكرة مناسبة.' }
    ]
  },
  { id: 487, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Geistesblitz', arabic: 'ومضة ذكاء أو فكرة عبقرية',
    sentences: [
      { german: 'Der Geistesblitz ist schnell.', arabic: 'الفكرة جت بسرعة.' },
      { german: 'Der Geistesblitz ist gut.', arabic: 'الفكرة ذكية.' },
      { german: 'Der Geistesblitz hilft.', arabic: 'الفكرة تحل المشكلة.' }
    ]
  },
  { id: 488, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lösungsweg', arabic: 'طريق الحل',
    sentences: [
      { german: 'Der Lösungsweg ist klar.', arabic: 'طريق الحل واضح.' },
      { german: 'Der Lösungsweg ist gut.', arabic: 'الحل كويس.' },
      { german: 'Der Lösungsweg hilft.', arabic: 'الطريق ده يوصل للحل.' }
    ]
  },
  { id: 489, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Schlüsselpunkt', arabic: 'النقطة الجوهرية',
    sentences: [
      { german: 'Der Schlüsselpunkt ist klar.', arabic: 'النقطة الأساسية واضحة.' },
      { german: 'Der Schlüsselpunkt ist wichtig.', arabic: 'النقطة دي مهمة.' },
      { german: 'Der Schlüsselpunkt zählt.', arabic: 'النقطة مؤثرة.' }
    ]
  },
  { id: 490, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Hauptgrund', arabic: 'السبب الرئيسي',
    sentences: [
      { german: 'Der Hauptgrund ist klar.', arabic: 'السبب الرئيسي واضح.' },
      { german: 'Der Hauptgrund ist wichtig.', arabic: 'السبب الأساسي مهم.' },
      { german: 'Der Hauptgrund steht fest.', arabic: 'السبب الرئيسي معروف.' }
    ]
  },
  { id: 491, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Ausgangspunkt', arabic: 'نقطة الانطلاق',
    sentences: [
      { german: 'Der Ausgangspunkt ist klar.', arabic: 'نقطة الانطلاق واضحة.' },
      { german: 'Der Ausgangspunkt ist gut.', arabic: 'البداية كويسة.' },
      { german: 'Der Ausgangspunkt passt.', arabic: 'نقطة الانطلاق مناسبة.' }
    ]
  },
  { id: 492, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Endpunkt', arabic: 'نقطة النهاية',
    sentences: [
      { german: 'Der Endpunkt ist nah.', arabic: 'النهاية قريبة.' },
      { german: 'Der Endpunkt ist klar.', arabic: 'نقطة النهاية واضحة.' },
      { german: 'Der Endpunkt steht fest.', arabic: 'النقطة النهائية محددة.' }
    ]
  },
  { id: 493, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Treffpunkt', arabic: 'مكان اللقاء',
    sentences: [
      { german: 'Der Treffpunkt ist nah.', arabic: 'مكان اللقاء قريب.' },
      { german: 'Der Treffpunkt ist klar.', arabic: 'المكان واضح.' },
      { german: 'Der Treffpunkt passt.', arabic: 'المكان مناسب.' }
    ]
  },
  { id: 494, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Standort', arabic: 'الموقع',
    sentences: [
      { german: 'Der Standort ist gut.', arabic: 'الموقع كويس.' },
      { german: 'Der Standort ist zentral.', arabic: 'الموقع في الوسط.' },
      { german: 'Der Standort passt.', arabic: 'الموقع مناسب.' }
    ]
  },
  { id: 495, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Wohnort', arabic: 'محل الإقامة',
    sentences: [
      { german: 'Der Wohnort ist ruhig.', arabic: 'محل الإقامة هادئ.' },
      { german: 'Der Wohnort ist nah.', arabic: 'السكن قريب.' },
      { german: 'Der Wohnort passt.', arabic: 'السكن مناسب.' }
    ]
  },
  { id: 496, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Geburtsort', arabic: 'مسقط الرأس أو مكان الميلاد',
    sentences: [
      { german: 'Der Geburtsort ist bekannt.', arabic: 'مكان الميلاد معروف.' },
      { german: 'Der Geburtsort ist schön.', arabic: 'مكان الميلاد جميل.' },
      { german: 'Der Geburtsort bleibt.', arabic: 'مكان الميلاد محفور في الذاكرة.' }
    ]
  },
  { id: 497, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Heimatort', arabic: 'الموطن الأصلي',
    sentences: [
      { german: 'Der Heimatort ist nah.', arabic: 'البلد قريب.' },
      { german: 'Der Heimatort ist schön.', arabic: 'الموطن جميل.' },
      { german: 'Der Heimatort bleibt.', arabic: 'الموطن عزيز.' }
    ]
  },
  { id: 498, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Reisezielort', arabic: 'وجهة السفر',
    sentences: [
      { german: 'Der Reisezielort ist schön.', arabic: 'وجهة السفر جميلة.' },
      { german: 'Der Reisezielort ist weit.', arabic: 'الوجهة بعيدة.' },
      { german: 'Der Reisezielort lockt.', arabic: 'الوجهة مشجعة.' }
    ]
  },
  { id: 499, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Grenzübergang', arabic: 'المعبر الحدودي',
    sentences: [
      { german: 'Der Grenzübergang ist offen.', arabic: 'المعبر مفتوح.' },
      { german: 'Der Grenzübergang ist nah.', arabic: 'المعبر قريب.' },
      { german: 'Der Grenzübergang ist voll.', arabic: 'المعبر زحمة.' }
    ]
  },
  { id: 500, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Zollbeamte', arabic: 'موظف الجمارك',
    sentences: [
      { german: 'Der Zollbeamte ist streng.', arabic: 'الموظف حازم.' },
      { german: 'Der Zollbeamte prüft.', arabic: 'الموظف يراجع.' },
      { german: 'Der Zollbeamte fragt.', arabic: 'الموظف يسأل.' }
    ]
  },
  { id: 501, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Fahrgast', arabic: 'الراكب',
    sentences: [
      { german: 'Der Fahrgast ist pünktlich.', arabic: 'الراكب في موعده.' },
      { german: 'Der Fahrgast wartet.', arabic: 'الراكب مستني.' },
      { german: 'Der Fahrgast steigt ein.', arabic: 'الراكب يركب.' }
    ]
  },
  { id: 502, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Fußgänger', arabic: 'المشاة',
    sentences: [
      { german: 'Der Fußgänger ist vorsichtig.', arabic: 'المشاة حذر.' },
      { german: 'Der Fußgänger geht.', arabic: 'المشاة يمشي.' },
      { german: 'Der Fußgänger wartet.', arabic: 'المشاة ينتظر.' }
    ]
  },
  { id: 503, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Radfahrer', arabic: 'راكب الدراجة',
    sentences: [
      { german: 'Der Radfahrer ist schnell.', arabic: 'راكب العجلة سريع.' },
      { german: 'Der Radfahrer ist vorsichtig.', arabic: 'راكب الدراجة حذر.' },
      { german: 'Der Radfahrer fährt.', arabic: 'راكب الدراجة ماشي.' }
    ]
  },
  { id: 504, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Autofahrer', arabic: 'سائق السيارة',
    sentences: [
      { german: 'Der Autofahrer ist wach.', arabic: 'السائق منتبه.' },
      { german: 'Der Autofahrer fährt.', arabic: 'السائق يسوق.' },
      { german: 'Der Autofahrer hält.', arabic: 'السائق يقف.' }
    ]
  },
  { id: 505, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lokführer', arabic: 'سائق القطار',
    sentences: [
      { german: 'Der Lokführer ist pünktlich.', arabic: 'سائق القطار مضبوط.' },
      { german: 'Der Lokführer fährt.', arabic: 'سائق القطار يقود.' },
      { german: 'Der Lokführer bremst.', arabic: 'سائق القطار يهدي السرعة.' }
    ]
  },
  { id: 506, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Pilot', arabic: 'الطيار',
    sentences: [
      { german: 'Der Pilot ist mutig.', arabic: 'الطيار شجاع.' },
      { german: 'Der Pilot ist ruhig.', arabic: 'الطيار هادئ.' },
      { german: 'Der Pilot fliegt.', arabic: 'الطيار يقود الطائرة.' }
    ]
  },
  { id: 507, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Kapitän', arabic: 'القبطان',
    sentences: [
      { german: 'Der Kapitän ist stark.', arabic: 'القبطان قوي.' },
      { german: 'Der Kapitän ist erfahren.', arabic: 'القبطان خبير.' },
      { german: 'Der Kapitän steuert.', arabic: 'القبطان يقود السفينة.' }
    ]
  },
  { id: 508, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Schaffner', arabic: 'محصل التذاكر في القطار',
    sentences: [
      { german: 'Der Schaffner ist freundlich.', arabic: 'الموظف ودود.' },
      { german: 'Der Schaffner prüft.', arabic: 'الموظف يراجع التذاكر.' },
      { german: 'Der Schaffner hilft.', arabic: 'الموظف يساعد.' }
    ]
  },
  { id: 509, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Hausmeister', arabic: 'حارس العقار أو المسؤول عن الصيانة',
    sentences: [
      { german: 'Der Hausmeister ist fleißig.', arabic: 'المسؤول مجتهد.' },
      { german: 'Der Hausmeister hilft.', arabic: 'المسؤول يساعد.' },
      { german: 'Der Hausmeister ist da.', arabic: 'المسؤول موجود.' }
    ]
  },
  { id: 510, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Vermieter', arabic: 'المؤجر أو صاحب العقار',
    sentences: [
      { german: 'Der Vermieter ist nett.', arabic: 'صاحب العقار لطيف.' },
      { german: 'Der Vermieter ist fair.', arabic: 'المؤجر عادل.' },
      { german: 'Der Vermieter hilft.', arabic: 'صاحب العقار يتعاون.' }
    ]
  },
  { id: 511, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Mieter', arabic: 'المستأجر',
    sentences: [
      { german: 'Der Mieter ist pünktlich.', arabic: 'المستأجر ملتزم.' },
      { german: 'Der Mieter ist nett.', arabic: 'المستأجر لطيف.' },
      { german: 'Der Mieter wohnt hier.', arabic: 'المستأجر ساكن هنا.' }
    ]
  },
  { id: 512, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Nachmieter', arabic: 'المستأجر الجديد',
    sentences: [
      { german: 'Der Nachmieter ist neu.', arabic: 'المستأجر الجديد جاهز.' },
      { german: 'Der Nachmieter kommt.', arabic: 'المستأجر الجديد جاي.' },
      { german: 'Der Nachmieter passt.', arabic: 'المستأجر الجديد مناسب.' }
    ]
  },
  { id: 513, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Vormieter', arabic: 'المستأجر السابق',
    sentences: [
      { german: 'Der Vormieter ist ausgezogen.', arabic: 'المستأجر السابق خرج.' },
      { german: 'Der Vormieter war nett.', arabic: 'المستأجر السابق كان لطيف.' },
      { german: 'Der Vormieter hat aufgeräumt.', arabic: 'المستأجر السابق رتّب المكان.' }
    ]
  },
  { id: 514, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Mitbewohner', arabic: 'الزميل في السكن',
    sentences: [
      { german: 'Der Mitbewohner ist nett.', arabic: 'زميل السكن لطيف.' },
      { german: 'Der Mitbewohner hilft.', arabic: 'زميل السكن يساعد.' },
      { german: 'Der Mitbewohner ist da.', arabic: 'زميل السكن موجود.' }
    ]
  },
  { id: 515, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Gastarbeiter', arabic: 'العامل الأجنبي أو الضيف',
    sentences: [
      { german: 'Der Gastarbeiter ist fleißig.', arabic: 'العامل مجتهد.' },
      { german: 'Der Gastarbeiter arbeitet.', arabic: 'العامل شغال.' },
      { german: 'Der Gastarbeiter ist stark.', arabic: 'العامل قوي.' }
    ]
  },
  { id: 516, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Praktikant', arabic: 'المتدرب',
    sentences: [
      { german: 'Der Praktikant ist fleißig.', arabic: 'المتدرب مجتهد.' },
      { german: 'Der Praktikant lernt.', arabic: 'المتدرب يتعلم.' },
      { german: 'Der Praktikant hilft.', arabic: 'المتدرب يساعد.' }
    ]
  },
  { id: 517, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Azubi', arabic: 'المتدرب المهني',
    sentences: [
      { german: 'Der Azubi ist motiviert.', arabic: 'المتدرب متحمس.' },
      { german: 'Der Azubi lernt.', arabic: 'المتدرب يتدرب.' },
      { german: 'Der Azubi arbeitet.', arabic: 'المتدرب شغال.' }
    ]
  },
  { id: 518, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Meisterbrief', arabic: 'شهادة الأستاذية المهنية',
    sentences: [
      { german: 'Der Meisterbrief ist wichtig.', arabic: 'الشهادة مهمة.' },
      { german: 'Der Meisterbrief ist neu.', arabic: 'الشهادة جديدة.' },
      { german: 'Der Meisterbrief zählt.', arabic: 'الشهادة قوية.' }
    ]
  },
  { id: 519, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Abschlussbericht', arabic: 'التقرير النهائي',
    sentences: [
      { german: 'Der Abschlussbericht ist klar.', arabic: 'التقرير النهائي واضح.' },
      { german: 'Der Abschlussbericht ist fertig.', arabic: 'التقرير النهائي جاهز.' },
      { german: 'Der Abschlussbericht hilft.', arabic: 'التقرير يفيد.' }
    ]
  },
  { id: 520, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Wochenbericht', arabic: 'التقرير الأسبوعي',
    sentences: [
      { german: 'Der Wochenbericht ist kurz.', arabic: 'التقرير الأسبوعي قصير.' },
      { german: 'Der Wochenbericht ist klar.', arabic: 'التقرير واضح.' },
      { german: 'Der Wochenbericht ist da.', arabic: 'التقرير موجود.' }
    ]
  },
  { id: 521, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Tagesablauf', arabic: 'جدول اليوم أو الروتين اليومي',
    sentences: [
      { german: 'Der Tagesablauf ist klar.', arabic: 'نظام اليوم واضح.' },
      { german: 'Der Tagesablauf ist voll.', arabic: 'اليوم مليان.' },
      { german: 'Der Tagesablauf läuft.', arabic: 'اليوم ماشي.' }
    ]
  },
  { id: 522, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Morgenkaffee', arabic: 'قهوة الصباح',
    sentences: [
      { german: 'Der Morgenkaffee ist heiß.', arabic: 'قهوة الصباح سخنة.' },
      { german: 'Der Morgenkaffee ist stark.', arabic: 'قهوة الصباح قوية.' },
      { german: 'Der Morgenkaffee schmeckt.', arabic: 'قهوة الصباح لذيذة.' }
    ]
  },
  { id: 523, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Abendbrotzeitpunkt', arabic: 'وقت العشاء',
    sentences: [
      { german: 'Der Abendbrotzeitpunkt ist nah.', arabic: 'وقت العشاء قرب.' },
      { german: 'Der Abendbrotzeitpunkt ist fest.', arabic: 'الموعد ثابت.' },
      { german: 'Der Abendbrotzeitpunkt passt.', arabic: 'الوقت مناسب.' }
    ]
  },
  { id: 524, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Mittagsschlaf', arabic: 'قيلولة الظهر',
    sentences: [
      { german: 'Der Mittagsschlaf ist kurz.', arabic: 'القيلولة قصيرة.' },
      { german: 'Der Mittagsschlaf ist gut.', arabic: 'القيلولة مريحة.' },
      { german: 'Der Mittagsschlaf hilft.', arabic: 'القيلولة تجدد النشاط.' }
    ]
  },
  { id: 525, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Schlafplatz', arabic: 'مكان النوم',
    sentences: [
      { german: 'Der Schlafplatz ist ruhig.', arabic: 'مكان النوم هادئ.' },
      { german: 'Der Schlafplatz ist warm.', arabic: 'مكان النوم دافئ.' },
      { german: 'Der Schlafplatz ist bequem.', arabic: 'مكان النوم مريح.' }
    ]
  },
  { id: 526, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Sitzplatz', arabic: 'مكان الجلوس أو المقعد',
    sentences: [
      { german: 'Der Sitzplatz ist frei.', arabic: 'المكان فاضي.' },
      { german: 'Der Sitzplatz ist bequem.', arabic: 'المقعد مريح.' },
      { german: 'Der Sitzplatz passt.', arabic: 'المكان مناسب.' }
    ]
  },
  { id: 527, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Stehplatz', arabic: 'مكان الوقوف',
    sentences: [
      { german: 'Der Stehplatz ist frei.', arabic: 'المكان متاح.' },
      { german: 'Der Stehplatz ist nah.', arabic: 'المكان قريب.' },
      { german: 'Der Stehplatz reicht.', arabic: 'المكان يكفي.' }
    ]
  },
  { id: 528, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsplatz', arabic: 'المكان المفضل',
    sentences: [
      { german: 'Der Lieblingsplatz ist schön.', arabic: 'المكان المفضل جميل.' },
      { german: 'Der Lieblingsplatz ist ruhig.', arabic: 'المكان المفضل هادئ.' },
      { german: 'Der Lieblingsplatz bleibt.', arabic: 'المكان المفضل محبوب.' }
    ]
  },
  { id: 529, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsfilm', arabic: 'الفيلم المفضل',
    sentences: [
      { german: 'Der Lieblingsfilm ist gut.', arabic: 'الفيلم المفضل حلو.' },
      { german: 'Der Lieblingsfilm ist alt.', arabic: 'الفيلم المفضل قديم.' },
      { german: 'Der Lieblingsfilm läuft.', arabic: 'الفيلم المفضل شغال.' }
    ]
  },
  { id: 530, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingssong', arabic: 'الأغنية المفضلة',
    sentences: [
      { german: 'Der Lieblingssong ist schön.', arabic: 'الأغنية المفضلة جميلة.' },
      { german: 'Der Lieblingssong läuft.', arabic: 'الأغنية المفضلة شغالة.' },
      { german: 'Der Lieblingssong klingt gut.', arabic: 'الأغنية صوتها حلو.' }
    ]
  },
  { id: 531, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsort', arabic: 'المكان المفضل',
    sentences: [
      { german: 'Der Lieblingsort ist nah.', arabic: 'المكان المفضل قريب.' },
      { german: 'Der Lieblingsort ist schön.', arabic: 'المكان المفضل جميل.' },
      { german: 'Der Lieblingsort ist ruhig.', arabic: 'المكان المفضل هادئ.' }
    ]
  },
  { id: 532, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingswein', arabic: 'النبيذ المفضل',
    sentences: [
      { german: 'Der Lieblingswein ist rot.', arabic: 'النوع المفضل أحمر.' },
      { german: 'Der Lieblingswein ist gut.', arabic: 'النوع المفضل كويس.' },
      { german: 'Der Lieblingswein passt.', arabic: 'النوع المفضل مناسب.' }
    ]
  },
  { id: 533, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingskuchen', arabic: 'الكعكة المفضلة',
    sentences: [
      { german: 'Der Lieblingskuchen ist süß.', arabic: 'الكعكة المفضلة حلوة.' },
      { german: 'Der Lieblingskuchen ist frisch.', arabic: 'الكعكة المفضلة طازجة.' },
      { german: 'Der Lieblingskuchen schmeckt.', arabic: 'الكعكة طعمها حلو.' }
    ]
  },
  { id: 534, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblings Tee / der Lieblingstee', arabic: 'الشاي المفضل',
    sentences: [
      { german: 'Der Lieblingstee ist warm.', arabic: 'الشاي المفضل دافئ.' },
      { german: 'Der Lieblingstee ist süß.', arabic: 'الشاي المفضل حلو.' },
      { german: 'Der Lieblingstee schmeckt.', arabic: 'الشاي طعمه حلو.' }
    ]
  },
  { id: 535, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingskaffee', arabic: 'القهوة المفضلة',
    sentences: [
      { german: 'Der Lieblingskaffee ist heiß.', arabic: 'القهوة المفضلة سخنة.' },
      { german: 'Der Lieblingskaffee ist stark.', arabic: 'القهوة المفضلة قوية.' },
      { german: 'Der Lieblingskaffee schmeckt.', arabic: 'القهوة طعمها حلو.' }
    ]
  },
  { id: 536, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsapfel', arabic: 'التفاحة المفضلة',
    sentences: [
      { german: 'Der Lieblingsapfel ist rot.', arabic: 'التفاحة المفضلة حمراء.' },
      { german: 'Der Lieblingsapfel ist süß.', arabic: 'التفاحة المفضلة حلوة.' },
      { german: 'Der Lieblingsapfel schmeckt.', arabic: 'التفاحة طعمها حلو.' }
    ]
  },
  { id: 537, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingshund', arabic: 'الكلب المفضل',
    sentences: [
      { german: 'Der Lieblingshund ist treu.', arabic: 'الكلب المفضل وفي.' },
      { german: 'Der Lieblingshund ist jung.', arabic: 'الكلب المفضل صغير.' },
      { german: 'Der Lieblingshund bellt.', arabic: 'الكلب المفضل ينبح.' }
    ]
  },
  { id: 538, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsvogel', arabic: 'الطائر المفضل',
    sentences: [
      { german: 'Der Lieblingsvogel ist bunt.', arabic: 'الطائر المفضل ملون.' },
      { german: 'Der Lieblingsvogel ist klein.', arabic: 'الطائر المفضل صغير.' },
      { german: 'Der Lieblingsvogel singt.', arabic: 'الطائر المفضل يغرد.' }
    ]
  },
  { id: 539, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsfreund', arabic: 'الصديق المفضل',
    sentences: [
      { german: 'Der Lieblingsfreund ist treu.', arabic: 'الصديق المفضل مخلص.' },
      { german: 'Der Lieblingsfreund ist nett.', arabic: 'الصديق المفضل لطيف.' },
      { german: 'Der Lieblingsfreund hilft.', arabic: 'الصديق المفضل يساعد.' }
    ]
  },
  { id: 540, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingskollege', arabic: 'الزميل المفضل',
    sentences: [
      { german: 'Der Lieblingskollege ist nett.', arabic: 'الزميل المفضل لطيف.' },
      { german: 'Der Lieblingskollege hilft.', arabic: 'الزميل المفضل يساعد.' },
      { german: 'Der Lieblingskollege ist da.', arabic: 'الزميل المفضل موجود.' }
    ]
  },
  { id: 541, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingslehrer', arabic: 'المعلم المفضل',
    sentences: [
      { german: 'Der Lieblingslehrer ist geduldig.', arabic: 'المعلم المفضل صبور.' },
      { german: 'Der Lieblingslehrer erklärt gut.', arabic: 'المعلم المفضل يشرح كويس.' },
      { german: 'Der Lieblingslehrer hilft.', arabic: 'المعلم المفضل يساعد.' }
    ]
  },
  { id: 542, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsarzt', arabic: 'الطبيب المفضل',
    sentences: [
      { german: 'Der Lieblingsarzt ist ruhig.', arabic: 'الطبيب المفضل هادئ.' },
      { german: 'Der Lieblingsarzt hilft.', arabic: 'الطبيب المفضل يساعد.' },
      { german: 'Der Lieblingsarzt ist da.', arabic: 'الطبيب المفضل موجود.' }
    ]
  },
  { id: 543, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingskoch', arabic: 'الطباخ المفضل',
    sentences: [
      { german: 'Der Lieblingskoch ist schnell.', arabic: 'الطباخ المفضل سريع.' },
      { german: 'Der Lieblingskoch kocht gut.', arabic: 'الطباخ المفضل يطبخ حلو.' },
      { german: 'Der Lieblingskoch ist da.', arabic: 'الطباخ المفضل موجود.' }
    ]
  },
  { id: 544, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingskellner', arabic: 'النادل المفضل',
    sentences: [
      { german: 'Der Lieblingskellner ist nett.', arabic: 'النادل المفضل لطيف.' },
      { german: 'Der Lieblingskellner ist schnell.', arabic: 'النادل المفضل سريع.' },
      { german: 'Der Lieblingskellner hilft.', arabic: 'النادل المفضل يساعد.' }
    ]
  },
  { id: 545, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsverkäufer', arabic: 'البائع المفضل',
    sentences: [
      { german: 'Der Lieblingsverkäufer ist nett.', arabic: 'البائع المفضل لطيف.' },
      { german: 'Der Lieblingsverkäufer hilft.', arabic: 'البائع المفضل يساعد.' },
      { german: 'Der Lieblingsverkäufer ist da.', arabic: 'البائع المفضل موجود.' }
    ]
  },
  { id: 546, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsfahrer', arabic: 'السائق المفضل',
    sentences: [
      { german: 'Der Lieblingsfahrer ist ruhig.', arabic: 'السائق المفضل هادئ.' },
      { german: 'Der Lieblingsfahrer fährt gut.', arabic: 'السائق المفضل يسوق كويس.' },
      { german: 'Der Lieblingsfahrer ist da.', arabic: 'السائق المفضل موجود.' }
    ]
  },
  { id: 547, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingschef', arabic: 'المدير المفضل',
    sentences: [
      { german: 'Der Lieblingschef ist fair.', arabic: 'المدير المفضل عادل.' },
      { german: 'Der Lieblingschef hilft.', arabic: 'المدير المفضل يساعد.' },
      { german: 'Der Lieblingschef ist da.', arabic: 'المدير المفضل موجود.' }
    ]
  },
  { id: 548, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsnachbar', arabic: 'الجار المفضل',
    sentences: [
      { german: 'Der Lieblingsnachbar ist nett.', arabic: 'الجار المفضل لطيف.' },
      { german: 'Der Lieblingsnachbar hilft.', arabic: 'الجار المفضل يساعد.' },
      { german: 'Der Lieblingsnachbar ist da.', arabic: 'الجار المفضل موجود.' }
    ]
  },
  { id: 549, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Lieblingsgast', arabic: 'الضيف المفضل',
    sentences: [
      { german: 'Der Lieblingsgast ist nett.', arabic: 'الضيف المفضل لطيف.' },
      { german: 'Der Lieblingsgast kommt.', arabic: 'الضيف المفضل جاي.' },
      { german: 'Der Lieblingsgast ist da.', arabic: 'الضيف المفضل موجود.' }
    ]
  },
  {
    id: 550, categoryNum: 17, categoryTitle: 'كلمات إضافية جديدة بأداة (der)', german: 'der Arbeitsplatz', arabic: 'مكان العمل',
    sentences: [
      { german: 'Der Arbeitsplatz ist modern.', arabic: 'مكان العمل حديث.' },
      { german: 'Der Arbeitsplatz ist ruhig.', arabic: 'مكان العمل هادئ.' },
      { german: 'Der Arbeitsplatz ist nah.', arabic: 'مكان العمل قريب.' }
    ]
  }
];

export default function DerWordsPage() {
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

  const renderColoredDerWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      return (
        <span>
          <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          {parts.slice(1).join(' ')}
        </span>
      );
    }
    return germanStr;
  };

  const renderColoredSentence = (sentenceStr) => {
    return sentenceStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()]/g, '').toLowerCase();
      if (clean === 'der') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = derWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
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
          margin-bottom: 30px;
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
          // flex-direction: column;
          align-items: flex-start;
          gap: 6px;
          box-sizing: border-box;
        }
        .sentence-arabic {
          // width: 100%;
          direction: rtl;
          text-align: right;
          font-size: 0.92rem;
          font-weight: 800;
          line-height: 1.5;
        }
        .sentence-german {
          width: 100%;
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.5;
          word-break: break-word;
          overflow-wrap: anywhere;
          flex:1;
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
      `}
      </style>

      <h1 className="page-title">كلمات الأداة المذكرة (der)</h1>

      {/* حقل البحث */}
      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة ألمانية أو عربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* حاوية الكروت */}
      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          const sentences = buildDerSentences(item);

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
                  <div className="german-word">{renderColoredDerWord(item.german)}</div>
                </div>

                {/* الجمل الخاصة بالكلمة عند فتحها */}
                {isOpen && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <div
                        key={idx}
                        className="sentence-row"
                        onClick={() => speakGerman(s.german)}
                      >
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">
                          {renderColoredSentence(s.german)}
                        </div>
                      </div>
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
    </div>
  );
}
