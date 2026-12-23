import React, { useState } from 'react';

export const adjectivesFirst50 = [
{
    id: 1,
    level: 'A1',
    german1: 'gut',
    arabic1: 'جيد',
    german2: 'schlecht',
    arabic2: 'سيئ',
    sentences1: [
      { german: 'Es ist gut.', arabic: 'إنه جيد.' },
      { german: 'Das Essen ist gut.', arabic: 'الطعام جيد.' },
      { german: 'Der Film ist gut.', arabic: 'الفيلم جيد.' },
      { german: 'Die Prüfung lief heute wirklich gut.', arabic: 'سار الامتحان اليوم بشكل جيد للغاية.' },
      { german: 'Dieses Restaurant hat einen sehr guten Ruf.', arabic: 'يتمتع هذا المطعم بسمعة جيدة جداً.' }
    ],
    question1: {
      questionGerman: 'War der Kaffee heute gut?',
      questionArabic: 'هل كانت القهوة جيدة اليوم؟',
      answerGerman: 'Nein, leider war sie schlecht.',
      answerArabic: 'لا، للأسف كانت سيئة.'
    },
    sentences2: [
      { german: 'Es ist schlecht.', arabic: 'إنه سيئ.' },
      { german: 'Das Wetter ist schlecht.', arabic: 'الطقس سيئ.' },
      { german: 'Der Plan ist schlecht.', arabic: 'الخطة سيئة.' },
      { german: 'Auf diesem Stuhl sitzt man auf Dauer schlecht.', arabic: 'الجلوس على هذا الكرسي سيئ على المدى الطويل.' },
      { german: 'Eine schlechte Verbindung stört das Gespräch.', arabic: 'الاتصال السيئ يعيق المحادثة.' }
    ],
    question2: {
      questionGerman: 'Warum hast du den Film abgebrochen?',
      questionArabic: 'لماذا أوقفت الفيلم؟',
      answerGerman: 'Weil die Handlung ziemlich schlecht war.',
      answerArabic: 'لأن الحبكة كانت سيئة للغاية.'
    }
  },
  {
    id: 2,
    level: 'A1',
    german1: 'groß',
    arabic1: 'كبير',
    german2: 'klein',
    arabic2: 'صغير',
    sentences1: [
      { german: 'Es ist groß.', arabic: 'إنه كبير.' },
      { german: 'Das Haus ist groß.', arabic: 'المنزل كبير.' },
      { german: 'Der Tisch ist groß.', arabic: 'الطاولة كبيرة.' },
      { german: 'Berlin ist eine sehr große Stadt.', arabic: 'برلين مدينة كبيرة جداً.' },
      { german: 'Die Familie hat einen großen Garten.', arabic: 'تمتلك العائلة حديقة كبيرة.' }
    ],
    question1: {
      questionGerman: 'Ist die Wohnung groß genug?',
      questionArabic: 'هل الشقة كبيرة بما يكفي؟',
      answerGerman: 'Nein, sie ist ziemlich klein.',
      answerArabic: 'لا، إنها صغيرة إلى حد ما.'
    },
    sentences2: [
      { german: 'Es ist klein.', arabic: 'إنه صغير.' },
      { german: 'Das Zimmer ist klein.', arabic: 'الغرفة صغيرة.' },
      { german: 'Der Hund ist klein.', arabic: 'الكلب صغير.' },
      { german: 'Ein kleiner Fehler kann Folgen haben.', arabic: 'قد يكون للخطأ الصغير عواقب.' },
      { german: 'Auf dem Schreibtisch liegt ein kleines Notizbuch.', arabic: 'يوجد على المكتب دفتر ملاحظات صغير.' }
    ],
    question2: {
      questionGerman: 'Ist der Koffer klein?',
      questionArabic: 'هل الحقيبة صغيرة؟',
      answerGerman: 'Nein, der Koffer ist sehr groß.',
      answerArabic: 'لا، الحقيبة كبيرة جداً.'
    }
  },
  {
    id: 3,
    level: 'A1',
    german1: 'neu',
    arabic1: 'جديد',
    german2: 'alt',
    arabic2: 'قديم',
    sentences1: [
      { german: 'Es ist neu.', arabic: 'إنه جديد.' },
      { german: 'Das Auto ist neu.', arabic: 'السيارة جديدة.' },
      { german: 'Das Buch ist neu.', arabic: 'الكتاب جديد.' },
      { german: 'Morgen beginnt ein neuer Kurs.', arabic: 'تبدأ غداً دورة جديدة.' },
      { german: 'In der Straße öffnet ein neues Café.', arabic: 'يُفتتح في الشارع مقهى جديد.' }
    ],
    question1: {
      questionGerman: 'Ist das Handy neu?',
      questionArabic: 'هل الهاتف جديد؟',
      answerGerman: 'Nein, es ist schon ziemlich alt.',
      answerArabic: 'لا، لقد أصبح قديماً إلى حد ما.'
    },
    sentences2: [
      { german: 'Es ist alt.', arabic: 'إنه قديم.' },
      { german: 'Das Haus ist alt.', arabic: 'المنزل قديم.' },
      { german: 'Der Schuh ist alt.', arabic: 'الحذاء قديم.' },
      { german: 'Das alte Rathaus steht im Zentrum.', arabic: 'تقع دار البلدية القديمة في المركز.' },
      { german: 'Alte Gewohnheiten lassen sich schwer ändern.', arabic: 'يصعب تغيير العادات القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist der Mantel alt?',
      questionArabic: 'هل المعطف قديم؟',
      answerGerman: 'Nein, er ist ganz neu.',
      answerArabic: 'لا، إنه جديد تماماً.'
    }
  },
  {
    id: 4,
    level: 'A1',
    german1: 'jung',
    arabic1: 'شاب',
    german2: 'alt',
    arabic2: 'عجوز / مسن',
    sentences1: [
      { german: 'Er ist jung.', arabic: 'هو شاب.' },
      { german: 'Sie ist jung.', arabic: 'هي شابة.' },
      { german: 'Der Mann ist jung.', arabic: 'الرجل شاب.' },
      { german: 'Viele junge Leute lernen Sprachen.', arabic: 'يتعلم كثير من الشباب اللغات.' },
      { german: 'Die junge Ärztin arbeitet in der Klinik.', arabic: 'تعمل الطبيبة الشابة في العيادة.' }
    ],
    question1: {
      questionGerman: 'Ist der Nachbar jung?',
      questionArabic: 'هل الجار شاب؟',
      answerGerman: 'Nein, er ist schon alt.',
      answerArabic: 'لا، لقد أصبح مسناً.'
    },
    sentences2: [
      { german: 'Er ist alt.', arabic: 'هو مسن.' },
      { german: 'Sie ist alt.', arabic: 'هي مسنة.' },
      { german: 'Der Nachbar ist alt.', arabic: 'الجار مسن.' },
      { german: 'Die alte Frau spaziert jeden Morgen.', arabic: 'تتنزه السيدة المسنة كل صباح.' },
      { german: 'Alte Menschen brauchen oft Hilfe.', arabic: 'يحتاج كبار السن غالباً إلى المساعدة.' }
    ],
    question2: {
      questionGerman: 'Ist der Student alt?',
      questionArabic: 'هل الطالب مسن؟',
      answerGerman: 'Nein, er ist noch jung.',
      answerArabic: 'لا، إنه لا يزال شاباً.'
    }
  },
  {
    id: 5,
    level: 'A1',
    german1: 'lang',
    arabic1: 'طويل',
    german2: 'kurz',
    arabic2: 'قصير',
    sentences1: [
      { german: 'Es ist lang.', arabic: 'إنه طويل.' },
      { german: 'Der Weg ist lang.', arabic: 'الطريق طويل.' },
      { german: 'Der Tag ist lang.', arabic: 'اليوم طويل.' },
      { german: 'Die Zugfahrt dauert heute sehr lang.', arabic: 'تستغرق رحلة القطار اليوم وقتاً طويلاً جداً.' },
      { german: 'Vor dem Schalter steht eine lange Schlange.', arabic: 'يقف أمام الشباك طابور طويل.' }
    ],
    question1: {
      questionGerman: 'Ist der Weg lang?',
      questionArabic: 'هل الطريق طويل؟',
      answerGerman: 'Nein, er ist ziemlich kurz.',
      answerArabic: 'لا، إنه قصير إلى حد ما.'
    },
    sentences2: [
      { german: 'Es ist kurz.', arabic: 'إنه قصير.' },
      { german: 'Der Film ist kurz.', arabic: 'الفيلم قصير.' },
      { german: 'Die Pause ist kurz.', arabic: 'الاستراحة قصيرة.' },
      { german: 'Der Bericht ist kurz und klar.', arabic: 'التقرير قصير وواضح.' },
      { german: 'Zwischen den Sitzungen gibt es eine kurze Pause.', arabic: 'توجد بين الجلسات استراحة قصيرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Rede kurz?',
      questionArabic: 'هل الكلمة قصيرة؟',
      answerGerman: 'Nein, sie dauert sehr lang.',
      answerArabic: 'لا، إنها تستغرق وقتاً طويلاً جداً.'
    }
  },
  {
    id: 6,
    level: 'A1',
    german1: 'hoch',
    arabic1: 'مرتفع',
    german2: 'niedrig',
    arabic2: 'منخفض',
    sentences1: [
      { german: 'Es ist hoch.', arabic: 'إنه مرتفع.' },
      { german: 'Der Berg ist hoch.', arabic: 'الجبل مرتفع.' },
      { german: 'Der Preis ist hoch.', arabic: 'السعر مرتفع.' },
      { german: 'Die Mieten sind in der Stadt hoch.', arabic: 'الإيجارات مرتفعة في المدينة.' },
      { german: 'Die Nachfrage ist in diesem Monat hoch.', arabic: 'الطلب مرتفع في هذا الشهر.' }
    ],
    question1: {
      questionGerman: 'Sind die Temperaturen hoch?',
      questionArabic: 'هل درجات الحرارة مرتفعة؟',
      answerGerman: 'Nein, sie sind heute niedrig.',
      answerArabic: 'لا، إنها منخفضة اليوم.'
    },
    sentences2: [
      { german: 'Es ist niedrig.', arabic: 'إنه منخفض.' },
      { german: 'Der Preis ist niedrig.', arabic: 'السعر منخفض.' },
      { german: 'Die Decke ist niedrig.', arabic: 'السقف منخفض.' },
      { german: 'Bei niedrigem Druck sinkt der Wasserstand.', arabic: 'عند الضغط المنخفض ينخفض منسوب المياه.' },
      { german: 'Die Kosten bleiben hier niedrig.', arabic: 'تبقى التكاليف هنا منخفضة.' }
    ],
    question2: {
      questionGerman: 'Ist der Preis niedrig?',
      questionArabic: 'هل السعر منخفض؟',
      answerGerman: 'Nein, er ist zu hoch.',
      answerArabic: 'لا، إنه مرتفع جداً.'
    }
  },
  {
    id: 7,
    level: 'A1',
    german1: 'dick',
    arabic1: 'سمين / بدين',
    german2: 'dünn',
    arabic2: 'رفيع / نحيف',
    sentences1: [
      { german: 'Es ist dick.', arabic: 'إنه سميك.' },
      { german: 'Das Buch ist dick.', arabic: 'الكتاب سميك.' },
      { german: 'Der Kater ist dick.', arabic: 'القط سمين.' },
      { german: 'Im Januar trägt man dicke Jacken.', arabic: 'في يناير يرتدي الناس سترات سميكة.' },
      { german: 'Der Kater ist ziemlich dick geworden.', arabic: 'أصبح القط الذكر بديناً إلى حد ما.' }
    ],
    question1: {
      questionGerman: 'Ist die Decke dick?',
      questionArabic: 'هل البطانية سميكة؟',
      answerGerman: 'Nein, sie ist sehr dünn.',
      answerArabic: 'لا، إنها رفيعة جداً.'
    },
    sentences2: [
      { german: 'Es ist dünn.', arabic: 'إنه رفيع.' },
      { german: 'Das Papier ist dünn.', arabic: 'الورق رفيع.' },
      { german: 'Der Mann ist dünn.', arabic: 'الرجل نحيف.' },
      { german: 'Eine dünne Schicht Schnee bedeckt das Dach.', arabic: 'تغطي طبقة رفيعة من الثلج السطح.' },
      { german: 'Der Läufer ist schlank und dünn.', arabic: 'العدّاء رشيق ونحيف.' }
    ],
    question2: {
      questionGerman: 'Ist die Scheibe dünn?',
      questionArabic: 'هل الشريحة رفيعة؟',
      answerGerman: 'Nein, sie ist ziemlich dick.',
      answerArabic: 'لا، إنها سميكة إلى حد ما.'
    }
  },
  {
    id: 8,
    level: 'A1',
    german1: 'breit',
    arabic1: 'عريض',
    german2: 'schmal',
    arabic2: 'ضيق',
    sentences1: [
      { german: 'Es ist breit.', arabic: 'إنه عريض.' },
      { german: 'Der Fluss ist breit.', arabic: 'النهر عريض.' },
      { german: 'Die Straße ist breit.', arabic: 'الشارع عريض.' },
      { german: 'Durch das breite Tor passen zwei Wagen.', arabic: 'تمر عبر البوابة العريضة عربتان.' },
      { german: 'Ein breites Lächeln zeigt Freundlichkeit.', arabic: 'تدل الابتسامة العريضة على اللطف.' }
    ],
    question1: {
      questionGerman: 'Ist die Straße breit?',
      questionArabic: 'هل الشارع عريض؟',
      answerGerman: 'Nein, die Gasse ist schmal.',
      answerArabic: 'لا، الزقاق ضيق.'
    },
    sentences2: [
      { german: 'Es ist schmal.', arabic: 'إنه ضيق.' },
      { german: 'Die Treppe ist schmal.', arabic: 'الدرج ضيق.' },
      { german: 'Der Weg ist schmal.', arabic: 'الطريق ضيق.' },
      { german: 'Ein schmaler Streifen Licht fällt ins Zimmer.', arabic: 'يسقط شريط ضيق من الضوء داخل الغرفة.' },
      { german: 'Das Budget ist in diesem Jahr schmal.', arabic: 'الميزانية ضيقة في هذا العام.' }
    ],
    question2: {
      questionGerman: 'Ist der Balkon schmal?',
      questionArabic: 'هل الشرفة ضيقة؟',
      answerGerman: 'Nein, er ist recht breit.',
      answerArabic: 'لا، إنها عريضة إلى حد ما.'
    }
  },
  {
    id: 9,
    level: 'A1',
    german1: 'schwer',
    arabic1: 'ثقيل',
    german2: 'leicht',
    arabic2: 'خفيف',
    sentences1: [
      { german: 'Es ist schwer.', arabic: 'إنه ثقيل.' },
      { german: 'Der Koffer ist schwer.', arabic: 'الحقيبة ثقيلة.' },
      { german: 'Das Paket ist schwer.', arabic: 'الطرد ثقيل.' },
      { german: 'Schwere Möbel trägt man zu zweit.', arabic: 'يُحمل الأثاث الثقيل بواسطة شخصين.' },
      { german: 'Nach dem Unfall lastete eine schwere Stille.', arabic: 'خيّم صمت ثقيل بعد الحادث.' }
    ],
    question1: {
      questionGerman: 'Ist das Paket schwer?',
      questionArabic: 'هل الطرد ثقيل؟',
      answerGerman: 'Nein, es ist ganz leicht.',
      answerArabic: 'لا، إنه خفيف تماماً.'
    },
    sentences2: [
      { german: 'Es ist leicht.', arabic: 'إنه خفيف.' },
      { german: 'Die Tasche ist leicht.', arabic: 'الحقيبة خفيفة.' },
      { german: 'Der Wind ist leicht.', arabic: 'الرياح خفيفة.' },
      { german: 'Im Sommer bevorzugt man leichte Kleidung.', arabic: 'في الصيف يُفضّل ارتداء ملابس خفيفة.' },
      { german: 'Das Frühstück war heute leicht.', arabic: 'كان الإفطار اليوم خفيفاً.' }
    ],
    question2: {
      questionGerman: 'Ist die Tasche leicht?',
      questionArabic: 'هل الحقيبة خفيفة؟',
      answerGerman: 'Nein, sie ist ziemlich schwer.',
      answerArabic: 'لا، إنها ثقيلة إلى حد ما.'
    }
  },
  {
    id: 10,
    level: 'A1',
    german1: 'schwer',
    arabic1: 'صعب',
    german2: 'einfach',
    arabic2: 'سهل',
    sentences1: [
      { german: 'Es ist schwer.', arabic: 'إنه صعب.' },
      { german: 'Der Test ist schwer.', arabic: 'الاختبار صعب.' },
      { german: 'Die Frage ist schwer.', arabic: 'السؤال صعب.' },
      { german: 'Die Grammatik wirkt am Anfang schwer.', arabic: 'تبدو القواعد صعبة في البداية.' },
      { german: 'Eine solche Entscheidung fällt oft schwer.', arabic: 'غالباً ما يكون اتخاذ قرار كهذا صعباً.' }
    ],
    question1: {
      questionGerman: 'Ist die Aufgabe schwer?',
      questionArabic: 'هل المهمة صعبة؟',
      answerGerman: 'Nein, sie ist ziemlich einfach.',
      answerArabic: 'لا، إنها سهلة إلى حد ما.'
    },
    sentences2: [
      { german: 'Es ist einfach.', arabic: 'إنه سهل.' },
      { german: 'Die Aufgabe ist einfach.', arabic: 'المهمة سهلة.' },
      { german: 'Der Text ist einfach.', arabic: 'النص سهل.' },
      { german: 'Die Anleitung ist einfach zu verstehen.', arabic: 'التعليمات سهلة الفهم.' },
      { german: 'Der Test enthielt viele einfache Fragen.', arabic: 'احتوى الاختبار على أسئلة سهلة كثيرة.' }
    ],
    question2: {
      questionGerman: 'Ist der Weg einfach?',
      questionArabic: 'هل الطريق سهل؟',
      answerGerman: 'Nein, er ist ziemlich schwer.',
      answerArabic: 'لا، إنه صعب إلى حد ما.'
    }
  },
  {
    id: 11,
    level: 'A1',
    german1: 'schnell',
    arabic1: 'سريع',
    german2: 'langsam',
    arabic2: 'بطيء',
    sentences1: [
      { german: 'Es ist schnell.', arabic: 'إنه سريع.' },
      { german: 'Der Zug ist schnell.', arabic: 'القطار سريع.' },
      { german: 'Das Internet ist schnell.', arabic: 'الإنترنت سريع.' },
      { german: 'Eine schnelle Reaktion verhindert Schäden.', arabic: 'تمنع الاستجابة السريعة الأضرار.' },
      { german: 'Das Internet ist hier ziemlich schnell.', arabic: 'الإنترنت هنا سريع إلى حد ما.' }
    ],
    question1: {
      questionGerman: 'Ist der Service schnell?',
      questionArabic: 'هل الخدمة سريعة؟',
      answerGerman: 'Nein, er ist heute langsam.',
      answerArabic: 'لا، إنها بطيئة اليوم.'
    },
    sentences2: [
      { german: 'Es ist langsam.', arabic: 'إنه بطيء.' },
      { german: 'Der Bus ist langsam.', arabic: 'الحافلة بطيئة.' },
      { german: 'Der Service ist langsam.', arabic: 'الخدمة بطيئة.' },
      { german: 'Der Verkehr bewegt sich im Stau langsam.', arabic: 'تتحرك حركة المرور ببطء في الازدحام.' },
      { german: 'Bitte sprechen Sie etwas langsamer.', arabic: 'يرجى التحدث ببطء أكثر قليلاً.' }
    ],
    question2: {
      questionGerman: 'Ist der Bus langsam?',
      questionArabic: 'هل الحافلة بطيئة؟',
      answerGerman: 'Nein, sie ist recht schnell.',
      answerArabic: 'لا، إنها سريعة إلى حد ما.'
    }
  },
  {
    id: 12,
    level: 'A1',
    german1: 'stark',
    arabic1: 'قوي',
    german2: 'schwach',
    arabic2: 'ضعيف',
    sentences1: [
      { german: 'Er ist stark.', arabic: 'هو قوي.' },
      { german: 'Der Wind ist stark.', arabic: 'الرياح قوية.' },
      { german: 'Das Signal ist stark.', arabic: 'الإشارة قوية.' },
      { german: 'Ein starkes Team löst Probleme schneller.', arabic: 'يحل الفريق القوي المشكلات بشكل أسرع.' },
      { german: 'Die Nachfrage nach Energie bleibt stark.', arabic: 'يبقى الطلب على الطاقة قوياً.' }
    ],
    question1: {
      questionGerman: 'Ist das Signal stark?',
      questionArabic: 'هل الإشارة قوية؟',
      answerGerman: 'Nein, es ist sehr schwach.',
      answerArabic: 'لا، إنها ضعيفة جداً.'
    },
    sentences2: [
      { german: 'Es ist schwach.', arabic: 'إنه ضعيف.' },
      { german: 'Der Akku ist schwach.', arabic: 'البطارية ضعيفة.' },
      { german: 'Das Signal ist schwach.', arabic: 'الإشارة ضعيفة.' },
      { german: 'Nach der Krankheit fühlte sich der Patient schwach.', arabic: 'شعر المريض بالضعف بعد المرض.' },
      { german: 'Schwache Argumente überzeugen niemanden.', arabic: 'لا تقنع الحجج الضعيفة أحداً.' }
    ],
    question2: {
      questionGerman: 'Ist die Batterie schwach?',
      questionArabic: 'هل البطارية ضعيفة؟',
      answerGerman: 'Nein, sie ist noch stark.',
      answerArabic: 'لا، إنها لا تزال قوية.'
    }
  },
  {
    id: 13,
    level: 'A1',
    german1: 'reich',
    arabic1: 'غني',
    german2: 'arm',
    arabic2: 'فقير',
    sentences1: [
      { german: 'Er ist reich.', arabic: 'هو غني.' },
      { german: 'Das Land ist reich.', arabic: 'البلد غني.' },
      { german: 'Die Stadt ist reich.', arabic: 'المدينة غنية.' },
      { german: 'Reiche Regionen investieren oft in Forschung.', arabic: 'غالباً ما تستثمر المناطق الغنية في البحث العلمي.' },
      { german: 'Die Erfahrung macht das Leben reich.', arabic: 'تجعل الخبرة الحياة غنية.' }
    ],
    question1: {
      questionGerman: 'Ist die Ernte reich?',
      questionArabic: 'هل المحصول وفير وغني؟',
      answerGerman: 'Nein, sie fiel dieses Jahr arm aus.',
      answerArabic: 'لا، جاء ضعيفاً هذا العام.'
    },
    sentences2: [
      { german: 'Er ist arm.', arabic: 'هو فقير.' },
      { german: 'Der Boden ist arm.', arabic: 'التربة فقيرة.' },
      { german: 'Die Region ist arm.', arabic: 'المنطقة فقيرة.' },
      { german: 'Arme Familien brauchen verlässliche Unterstützung.', arabic: 'تحتاج الأسر الفقيرة إلى دعم موثوق.' },
      { german: 'Der Boden ist hier arm an Nährstoffen.', arabic: 'التربة هنا فقيرة بالعناصر الغذائية.' }
    ],
    question2: {
      questionGerman: 'Ist die Sammlung arm an Details?',
      questionArabic: 'هل المجموعة فقيرة بالتفاصيل؟',
      answerGerman: 'Nein, sie ist sehr reich daran.',
      answerArabic: 'لا، إنها غنية بها جداً.'
    }
  },
  {
    id: 14,
    level: 'A1',
    german1: 'teuer',
    arabic1: 'غالي',
    german2: 'billig',
    arabic2: 'رخيص',
    sentences1: [
      { german: 'Es ist teuer.', arabic: 'إنه غالٍ.' },
      { german: 'Das Hotel ist teuer.', arabic: 'الفندق غالٍ.' },
      { german: 'Das Ticket ist teuer.', arabic: 'التذكرة غالية.' },
      { german: 'Wohnungen im Zentrum sind sehr teuer.', arabic: 'الشقق في المركز غالية جداً.' },
      { german: 'Die Reparatur war teurer als erwartet.', arabic: 'كان الإصلاح أغلى من المتوقع.' }
    ],
    question1: {
      questionGerman: 'Ist das Ticket teuer?',
      questionArabic: 'هل التذكرة غالية؟',
      answerGerman: 'Nein, es ist ziemlich billig.',
      answerArabic: 'لا، إنها رخيصة إلى حد ما.'
    },
    sentences2: [
      { german: 'Es ist billig.', arabic: 'إنه رخيص.' },
      { german: 'Der Flug ist billig.', arabic: 'الرحلة رخيصة.' },
      { german: 'Das Obst ist billig.', arabic: 'الفاكهة رخيصة.' },
      { german: 'Billige Kopien halten selten lange.', arabic: 'نادراً ما تدوم النسخ الرخيصة طويلاً.' },
      { german: 'Der Flug war unerwartet billig.', arabic: 'كانت الرحلة الجوية رخيصة بشكل غير متوقع.' }
    ],
    question2: {
      questionGerman: 'Ist das Hotel billig?',
      questionArabic: 'هل الفندق رخيص؟',
      answerGerman: 'Nein, es ist recht teuer.',
      answerArabic: 'لا، إنه غالٍ إلى حد ما.'
    }
  },
  {
    id: 15,
    level: 'A1',
    german1: 'schön',
    arabic1: 'جميل',
    german2: 'hässlich',
    arabic2: 'قبيح',
    sentences1: [
      { german: 'Es ist schön.', arabic: 'إنه جميل.' },
      { german: 'Der Tag ist schön.', arabic: 'اليوم جميل.' },
      { german: 'Die Stadt ist schön.', arabic: 'المدينة جميلة.' },
      { german: 'Die Altstadt hat viele schöne Plätze.', arabic: 'تضم المدينة القديمة ساحات جميلة كثيرة.' },
      { german: 'Das Gedicht klingt sehr schön.', arabic: 'تبدو القصيدة جميلة جداً.' }
    ],
    question1: {
      questionGerman: 'Ist die Aussicht schön?',
      questionArabic: 'هل الإطلالة جميلة؟',
      answerGerman: 'Nein, der Bau davor ist hässlich.',
      answerArabic: 'لا، المبنى الذي أمامها قبيح.'
    },
    sentences2: [
      { german: 'Es ist hässlich.', arabic: 'إنه قبيح.' },
      { german: 'Das Bild ist hässlich.', arabic: 'الصورة قبيحة.' },
      { german: 'Der Bau ist hässlich.', arabic: 'المبنى قبيح.' },
      { german: 'Hässliche Gerüchte schaden dem Ruf.', arabic: 'تضر الشائعات القبيحة بالسمعة.' },
      { german: 'Nach der Renovierung verschwindet das hässliche Bild.', arabic: 'بعد الترميم يختفي المنظر القبيح.' }
    ],
    question2: {
      questionGerman: 'Ist das Poster hässlich?',
      questionArabic: 'هل الملصق قبيح؟',
      answerGerman: 'Nein, es ist sehr schön.',
      answerArabic: 'لا، إنه جميل جداً.'
    }
  },
  {
    id: 16,
    level: 'A1',
    german1: 'sauber',
    arabic1: 'نظيف',
    german2: 'schmutzig',
    arabic2: 'متسخ',
    sentences1: [
      { german: 'Es ist sauber.', arabic: 'إنه نظيف.' },
      { german: 'Das Zimmer ist sauber.', arabic: 'الغرفة نظيفة.' },
      { german: 'Das Wasser ist sauber.', arabic: 'الماء نظيف.' },
      { german: 'Die Küche ist nach dem Putzen sauber.', arabic: 'المطبخ نظيف بعد التنظيف.' },
      { german: 'Der Bericht ist sauber strukturiert.', arabic: 'التقرير منظم بشكل نظيف.' }
    ],
    question1: {
      questionGerman: 'Ist das Auto sauber?',
      questionArabic: 'هل السيارة نظيفة؟',
      answerGerman: 'Nein, nach der Fahrt ist es schmutzig.',
      answerArabic: 'لا، بعد القيادة أصبحت متسخة.'
    },
    sentences2: [
      { german: 'Es ist schmutzig.', arabic: 'إنه متسخ.' },
      { german: 'Die Schuhe sind schmutzig.', arabic: 'الأحذية متسخة.' },
      { german: 'Der Boden ist schmutzig.', arabic: 'الأرضية متسخة.' },
      { german: 'Der Fluss wurde durch Chemie schmutzig.', arabic: 'أصبح النهر متسخاً بسبب المواد الكيميائية.' },
      { german: 'Mit schmutzigen Händen kocht niemand gern.', arabic: 'لا يحب أحد الطهي بيدين متسختين.' }
    ],
    question2: {
      questionGerman: 'Ist der Boden schmutzig?',
      questionArabic: 'هل الأرضية متسخة؟',
      answerGerman: 'Nein, er ist ganz sauber.',
      answerArabic: 'لا، إنها نظيفة تماماً.'
    }
  },
  {
    id: 17,
    level: 'A1',
    german1: 'kühl',
    arabic1: 'بارد قليلاً',
    german2: 'warm',
    arabic2: 'دافئ',
    sentences1: [
      { german: 'Es ist kühl.', arabic: 'إنه بارد قليلاً.' },
      { german: 'Die Luft ist kühl.', arabic: 'الهواء بارد قليلاً.' },
      { german: 'Der Keller ist kühl.', arabic: 'القبو بارد قليلاً.' },
      { german: 'Ein kühles Getränk erfrischt im Sommer.', arabic: 'ينعش المشروب البارد قليلاً في الصيف.' },
      { german: 'Der Keller bleibt das ganze Jahr kühl.', arabic: 'يبقى القبو بارداً قليلاً طوال العام.' }
    ],
    question1: {
      questionGerman: 'Ist der Tee noch kühl?',
      questionArabic: 'هل الشاي لا يزال بارداً قليلاً؟',
      answerGerman: 'Nein, er ist jetzt warm.',
      answerArabic: 'لا، أصبح الآن دافئاً.'
    },
    sentences2: [
      { german: 'Es ist warm.', arabic: 'إنه دافئ.' },
      { german: 'Das Wasser ist warm.', arabic: 'الماء دافئ.' },
      { german: 'Der Sand ist warm.', arabic: 'الرمال دافئة.' },
      { german: 'Ein warmer Empfang schafft Vertrauen.', arabic: 'يخلق الاستقبال الدافئ الثقة.' },
      { german: 'In der Wohnung ist es angenehm warm.', arabic: 'في الشقة الجو دافئ ومريح.' }
    ],
    question2: {
      questionGerman: 'Ist das Wasser warm?',
      questionArabic: 'هل الماء دافئ؟',
      answerGerman: 'Nein, es ist ziemlich kühl.',
      answerArabic: 'لا، إنه بارد قليلاً إلى حد ما.'
    }
  },
  {
    id: 18,
    level: 'A1',
    german1: 'heiß',
    arabic1: 'ساخن',
    german2: 'kalt',
    arabic2: 'بارد',
    sentences1: [
      { german: 'Es ist heiß.', arabic: 'إنه ساخن.' },
      { german: 'Die Suppe ist heiß.', arabic: 'الحساء ساخن.' },
      { german: 'Der Kaffee ist heiß.', arabic: 'القهوة ساخنة.' },
      { german: 'Im Juli sind die Nachmittage oft heiß.', arabic: 'في يوليو غالباً ما تكون فترات الظهيرة ساخنة.' },
      { german: 'Die Diskussion wurde schnell heiß.', arabic: 'أصبح النقاش ساخناً بسرعة.' }
    ],
    question1: {
      questionGerman: 'Ist die Milch heiß?',
      questionArabic: 'هل الحليب ساخن؟',
      answerGerman: 'Nein, sie ist kalt.',
      answerArabic: 'لا، إنه بارد.'
    },
    sentences2: [
      { german: 'Es ist kalt.', arabic: 'إنه بارد.' },
      { german: 'Der Wind ist kalt.', arabic: 'الرياح باردة.' },
      { german: 'Das Zimmer ist kalt.', arabic: 'الغرفة باردة.' },
      { german: 'Kalte Getränke stehen im Kühlschrank.', arabic: 'توجد المشروبات الباردة في الثلاجة.' },
      { german: 'Der Ton im Gespräch war auffallend kalt.', arabic: 'كانت النبرة في الحديث باردة بشكل لافت.' }
    ],
    question2: {
      questionGerman: 'Ist das Zimmer kalt?',
      questionArabic: 'هل الغرفة باردة؟',
      answerGerman: 'Nein, die Heizung macht es heiß.',
      answerArabic: 'لا، التدفئة تجعلها ساخنة.'
    }
  },
  {
    id: 19,
    level: 'A1',
    german1: 'süß',
    arabic1: 'حلو',
    german2: 'sauer',
    arabic2: 'حامض',
    sentences1: [
      { german: 'Es ist süß.', arabic: 'إنه حلو.' },
      { german: 'Der Kuchen ist süß.', arabic: 'الكعكة حلوة.' },
      { german: 'Der Saft ist süß.', arabic: 'العصير حلو.' },
      { german: 'Reife Erdbeeren sind besonders süß.', arabic: 'الفراولة الناضجة حلوة بشكل خاص.' },
      { german: 'Nach dem Essen mögen viele etwas Süßes.', arabic: 'بعد الطعام يفضل كثيرون شيئاً حلواً.' }
    ],
    question1: {
      questionGerman: 'Ist die Orange süß?',
      questionArabic: 'هل البرتقالة حلوة؟',
      answerGerman: 'Nein, sie ist ziemlich sauer.',
      answerArabic: 'لا، إنها حامضة إلى حد ما.'
    },
    sentences2: [
      { german: 'Es ist sauer.', arabic: 'إنه حامض.' },
      { german: 'Die Zitrone ist sauer.', arabic: 'الليمونة حامضة.' },
      { german: 'Die Milch ist sauer.', arabic: 'الحليب حامض.' },
      { german: 'Die Milch ist abgelaufen und sauer.', arabic: 'انتهت صلاحية الحليب وأصبح حامضاً.' },
      { german: 'Ein saurer Blick verrät Ärger.', arabic: 'تشي النظرة العابسة بالانزعاج.' }
    ],
    question2: {
      questionGerman: 'Ist der Saft sauer?',
      questionArabic: 'هل العصير حامض؟',
      answerGerman: 'Nein, er ist sehr süß.',
      answerArabic: 'لا، إنه حلو جداً.'
    }
  },
  {
    id: 20,
    level: 'A1',
    german1: 'salzig',
    arabic1: 'مالح',
    german2: 'bitter',
    arabic2: 'مر',
    sentences1: [
      { german: 'Es ist salzig.', arabic: 'إنه مالح.' },
      { german: 'Die Suppe ist salzig.', arabic: 'الحساء مالح.' },
      { german: 'Der Käse ist salzig.', arabic: 'الجبن مالح.' },
      { german: 'Oliven schmecken oft salzig.', arabic: 'غالباً ما يكون مذاق الزيتون مالحاً.' },
      { german: 'Nach dem Training braucht der Körper Salz.', arabic: 'بعد التدريب يحتاج الجسم إلى الملح.' }
    ],
    question1: {
      questionGerman: 'Ist der Käse salzig?',
      questionArabic: 'هل الجبن مالح؟',
      answerGerman: 'Nein, der Espresso ist bitter.',
      answerArabic: 'لا، الإسبريسو هو الذي يبدو مرّاً.'
    },
    sentences2: [
      { german: 'Es ist bitter.', arabic: 'إنه مر.' },
      { german: 'Der Kaffee ist bitter.', arabic: 'القهوة مرة.' },
      { german: 'Die Medizin ist bitter.', arabic: 'الدواء مر.' },
      { german: 'Die Niederlage war besonders bitter.', arabic: 'كانت الهزيمة مريرة بشكل خاص.' },
      { german: 'Manche Kräuter wirken im Tee bitter.', arabic: 'تبدو بعض الأعشاب مرّة في الشاي.' }
    ],
    question2: {
      questionGerman: 'Ist die Medizin bitter?',
      questionArabic: 'هل الدواء مرّ؟',
      answerGerman: 'Ja, aber der Snack ist eher salzig.',
      answerArabic: 'نعم، لكن الوجبة الخفيفة أقرب إلى الملوحة.'
    }
  },
  {
    id: 21,
    level: 'A1',
    german1: 'scharf',
    arabic1: 'حار / حاد',
    german2: 'mild',
    arabic2: 'خفيف / غير حار',
    sentences1: [
      { german: 'Es ist scharf.', arabic: 'إنه حار.' },
      { german: 'Das Curry ist scharf.', arabic: 'الكاري حار.' },
      { german: 'Das Messer ist scharf.', arabic: 'السكين حادة.' },
      { german: 'Ein scharfes Messer schneidet sauber.', arabic: 'تقطع السكين الحادة بنظافة.' },
      { german: 'Scharfe Kritik erfordert Sachlichkeit.', arabic: 'يتطلب النقد الحاد موضوعية.' }
    ],
    question1: {
      questionGerman: 'Ist die Soße scharf?',
      questionArabic: 'هل الصلصة حارة؟',
      answerGerman: 'Nein, sie ist mild.',
      answerArabic: 'لا، إنها خفيفة وغير حارة.'
    },
    sentences2: [
      { german: 'Es ist mild.', arabic: 'إنه خفيف.' },
      { german: 'Der Käse ist mild.', arabic: 'الجبن خفيف.' },
      { german: 'Das Wetter ist mild.', arabic: 'الطقس معتدل.' },
      { german: 'Im April herrscht meist mildes Wetter.', arabic: 'يسود في أبريل طقس معتدل غالباً.' },
      { german: 'Die Strafe fiel überraschend mild aus.', arabic: 'جاءت العقوبة مخففة بشكل مفاجئ.' }
    ],
    question2: {
      questionGerman: 'Ist das Gewürz mild?',
      questionArabic: 'هل التابل خفيف؟',
      answerGerman: 'Nein, es ist sehr scharf.',
      answerArabic: 'لا، إنه حار جداً.'
    }
  },
  {
    id: 22,
    level: 'A1',
    german1: 'hart',
    arabic1: 'صلب / قاسي',
    german2: 'weich',
    arabic2: 'ناعم / لين',
    sentences1: [
      { german: 'Es ist hart.', arabic: 'إنه صلب.' },
      { german: 'Das Brot ist hart.', arabic: 'الخبز صلب.' },
      { german: 'Der Stein ist hart.', arabic: 'الحجر صلب.' },
      { german: 'Harte Arbeit zahlt sich langfristig aus.', arabic: 'يؤتي العمل الشاق ثماره على المدى الطويل.' },
      { german: 'Der Boden im Winter ist hart gefroren.', arabic: 'الأرض في الشتاء متجمدة وصلبة.' }
    ],
    question1: {
      questionGerman: 'Ist die Matratze hart?',
      questionArabic: 'هل المرتبة صلبة؟',
      answerGerman: 'Nein, sie ist weich.',
      answerArabic: 'لا، إنها لينة.'
    },
    sentences2: [
      { german: 'Es ist weich.', arabic: 'إنه لين.' },
      { german: 'Die Butter ist weich.', arabic: 'الزبدة لينة.' },
      { german: 'Der Stoff ist weich.', arabic: 'القماش ناعم.' },
      { german: 'Der Stoff fühlt sich angenehm weich an.', arabic: 'ملمس القماش ناعم ومريح.' },
      { german: 'Mit weichen Übergängen gelingt der Schnitt.', arabic: 'تنجح الانتقالات الناعمة في القص.' }
    ],
    question2: {
      questionGerman: 'Ist der Stein weich?',
      questionArabic: 'هل الحجر لين؟',
      answerGerman: 'Nein, er ist sehr hart.',
      answerArabic: 'لا، إنه صلب جداً.'
    }
  },
  {
    id: 23,
    level: 'A1',
    german1: 'voll',
    arabic1: 'ممتلئ',
    german2: 'leer',
    arabic2: 'فارغ',
    sentences1: [
      { german: 'Es ist voll.', arabic: 'إنه ممتلئ.' },
      { german: 'Der Zug ist voll.', arabic: 'القطار ممتلئ.' },
      { german: 'Der Tank ist voll.', arabic: 'الخزان ممتلئ.' },
      { german: 'Der Akku ist wieder voll.', arabic: 'أصبحت البطارية ممتلئة مجدداً.' },
      { german: 'Der Saal war bis auf den letzten Platz voll.', arabic: 'كانت القاعة ممتلئة حتى آخر مقعد.' }
    ],
    question1: {
      questionGerman: 'Ist der Tank voll?',
      questionArabic: 'هل الخزان ممتلئ؟',
      answerGerman: 'Nein, er ist fast leer.',
      answerArabic: 'لا، إنه شبه فارغ.'
    },
    sentences2: [
      { german: 'Es ist leer.', arabic: 'إنه فارغ.' },
      { german: 'Die Flasche ist leer.', arabic: 'الزجاجة فارغة.' },
      { german: 'Der Raum ist leer.', arabic: 'الغرفة فارغة.' },
      { german: 'Auf dem Konto ist es leider leer.', arabic: 'الرصيد في الحساب فارغ للأسف.' },
      { german: 'Leere Versprechen schaffen kein Vertrauen.', arabic: 'لا تبني الوعود الفارغة أي ثقة.' }
    ],
    question2: {
      questionGerman: 'Ist die Flasche leer?',
      questionArabic: 'هل الزجاجة فارغة؟',
      answerGerman: 'Nein, sie ist noch voll.',
      answerArabic: 'لا، إنها لا تزال ممتلئة.'
    }
  },
  {
    id: 24,
    level: 'A1',
    german1: 'offen',
    arabic1: 'مفتوح',
    german2: 'geschlossen',
    arabic2: 'مغلق',
    sentences1: [
      { german: 'Es ist offen.', arabic: 'إنه مفتوح.' },
      { german: 'Das Fenster ist offen.', arabic: 'النافذة مفتوحة.' },
      { german: 'Die Tür ist offen.', arabic: 'الباب مفتوح.' },
      { german: 'Die Bäckerei ist sonntags morgens offen.', arabic: 'المخبز مفتوح صباح يوم الأحد.' },
      { german: 'Ein offener Dialog hilft bei Konflikten.', arabic: 'يساعد الحوار المفتوح في حل النزاعات.' }
    ],
    question1: {
      questionGerman: 'Ist die Bibliothek offen?',
      questionArabic: 'هل المكتبة مفتوحة؟',
      answerGerman: 'Nein, sie ist heute geschlossen.',
      answerArabic: 'لا، إنها مغلقة اليوم.'
    },
    sentences2: [
      { german: 'Es ist geschlossen.', arabic: 'إنه مغلق.' },
      { german: 'Die Bank ist geschlossen.', arabic: 'البنك مغلق.' },
      { german: 'Der Laden ist geschlossen.', arabic: 'المتجر مغلق.' },
      { german: 'Die Akte bleibt vorerst geschlossen.', arabic: 'يبقى الملف مغلقاً في الوقت الحالي.' },
      { german: 'Bei geschlossener Tür hört man weniger.', arabic: 'عند إغلاق الباب يُسمع صوت أقل.' }
    ],
    question2: {
      questionGerman: 'Ist die Bank geschlossen?',
      questionArabic: 'هل البنك مغلق؟',
      answerGerman: 'Nein, sie ist noch offen.',
      answerArabic: 'لا، إنه لا يزال مفتوحاً.'
    }
  },
  {
    id: 25,
    level: 'A1',
    german1: 'richtig',
    arabic1: 'صحيح',
    german2: 'falsch',
    arabic2: 'خاطئ',
    sentences1: [
      { german: 'Es ist richtig.', arabic: 'إنه صحيح.' },
      { german: 'Die Antwort ist richtig.', arabic: 'الإجابة صحيحة.' },
      { german: 'Der Weg ist richtig.', arabic: 'الطريق صحيح.' },
      { german: 'Auf der Autobahn fahren viele richtig.', arabic: 'يلتزم كثيرون بالمسار الصحيح على الطريق السريع.' },
      { german: 'Der Zeitpunkt für den Start ist richtig.', arabic: 'توقيت البدء صحيح.' }
    ],
    question1: {
      questionGerman: 'Ist die Adresse richtig?',
      questionArabic: 'هل العنوان صحيح؟',
      answerGerman: 'Nein, die Hausnummer ist falsch.',
      answerArabic: 'لا، رقم المنزل خاطئ.'
    },
    sentences2: [
      { german: 'Es ist falsch.', arabic: 'إنه خاطئ.' },
      { german: 'Die Zahl ist falsch.', arabic: 'الرقم خاطئ.' },
      { german: 'Der Alarm ist falsch.', arabic: 'الإنذار خاطئ.' },
      { german: 'Der Alarm war zum Glück falsch.', arabic: 'كان الإنذار خاطئاً لحسن الحظ.' },
      { german: 'Falsche Informationen verbreiten sich rasch.', arabic: 'تنتشر المعلومات الخاطئة بسرعة.' }
    ],
    question2: {
      questionGerman: 'Ist die Vermutung falsch?',
      questionArabic: 'هل الافتراض خاطئ؟',
      answerGerman: 'Nein, sie erwies sich als richtig.',
      answerArabic: 'لا، لقد ثبت أنه صحيح.'
    }
  },
  {
    id: 26,
    level: 'A1',
    german1: 'ruhig',
    arabic1: 'هادئ',
    german2: 'laut',
    arabic2: 'صاخب',
    sentences1: [
      { german: 'Es ist ruhig.', arabic: 'إنه هادئ.' },
      { german: 'Der Ort ist ruhig.', arabic: 'المكان هادئ.' },
      { german: 'Der See ist ruhig.', arabic: 'البحيرة هادئة.' },
      { german: 'In ruhigen Stunden gelingt das Lernen.', arabic: 'تنجح الدراسة في الساعات الهادئة.' },
      { german: 'Der See liegt heute ganz ruhig da.', arabic: 'تبدو البحيرة اليوم هادئة تماماً.' }
    ],
    question1: {
      questionGerman: 'Ist die Straße ruhig?',
      questionArabic: 'هل الشارع هادئ؟',
      answerGerman: 'Nein, am Abend ist sie laut.',
      answerArabic: 'لا، في المساء يكون صاخباً.'
    },
    sentences2: [
      { german: 'Es ist laut.', arabic: 'إنه صاخب.' },
      { german: 'Die Musik ist laut.', arabic: 'الموسيقى صاخبة.' },
      { german: 'Der Flur ist laut.', arabic: 'الممر صاخب.' },
      { german: 'Laute Baustellen stören die Nachbarn.', arabic: 'تزعج مواقع البناء الصاخبة الجيران.' },
      { german: 'Ein lautes Signal warnte alle.', arabic: 'حذّر صوت مرتفع الجميع.' }
    ],
    question2: {
      questionGerman: 'Ist der Flur laut?',
      questionArabic: 'هل الممر صاخب؟',
      answerGerman: 'Nein, es ist angenehm ruhig.',
      answerArabic: 'لا، إنه هادئ ومريح.'
    }
  },
  {
    id: 27,
    level: 'A1',
    german1: 'leise',
    arabic1: 'منخفض الصوت',
    german2: 'lautstark',
    arabic2: 'مرتفع الصوت جداً',
    sentences1: [
      { german: 'Es ist leise.', arabic: 'صوته منخفض.' },
      { german: 'Der Lüfter ist leise.', arabic: 'المروحة منخفضة الصوت.' },
      { german: 'Die Schritte sind leise.', arabic: 'الخطوات هادئة.' },
      { german: 'Bitte sprechen Sie im Wartezimmer leise.', arabic: 'يرجى التحدث بصوت منخفض في غرفة الانتظار.' },
      { german: 'Der neue Kühlschrank arbeitet sehr leise.', arabic: 'تعمل الثلاجة الجديدة بهدوء شديد.' }
    ],
    question1: {
      questionGerman: 'Ist der Lüfter leise?',
      questionArabic: 'هل المروحة منخفضة الصوت؟',
      answerGerman: 'Nein, sie ist lautstark.',
      answerArabic: 'لا، صوتها مرتفع جداً.'
    },
    sentences2: [
      { german: 'Es ist lautstark.', arabic: 'صوته مرتفع جداً.' },
      { german: 'Die Gruppe ist lautstark.', arabic: 'المجموعة عالية الصوت.' },
      { german: 'Die Kritik ist lautstark.', arabic: 'النقد مرتفع الصوت.' },
      { german: 'Der Protest verlief lautstark vor dem Rathaus.', arabic: 'جرى الاحتجاج بصوت مرتفع جداً أمام البلدية.' },
      { german: 'Lautstarke Forderungen prägten die Debatte.', arabic: 'طبعت المطالب عالية الصوت النقاش.' }
    ],
    question2: {
      questionGerman: 'War die Kritik lautstark?',
      questionArabic: 'هل كان النقد مرتفع الصوت جداً؟',
      answerGerman: 'Nein, sie blieb leise.',
      answerArabic: 'لا، بل بقي خافتاً.'
    }
  },
  {
    id: 28,
    level: 'A1',
    german1: 'hell',
    arabic1: 'مضيء / فاتح',
    german2: 'dunkel',
    arabic2: 'مظلم / داكن',
    sentences1: [
      { german: 'Es ist hell.', arabic: 'إنه مضيء.' },
      { german: 'Der Raum ist hell.', arabic: 'الغرفة مضيئة.' },
      { german: 'Die Farbe ist hell.', arabic: 'اللون فاتح.' },
      { german: 'Große Fenster machen den Raum hell.', arabic: 'تجعل النوافذ الكبيرة الغرفة مضيئة.' },
      { german: 'Im Sommer wählt man helle Farben.', arabic: 'في الصيف تُختار الألوان الفاتحة.' }
    ],
    question1: {
      questionGerman: 'Ist der Flur hell?',
      questionArabic: 'هل الممر مضيء؟',
      answerGerman: 'Nein, ohne Lampe ist er dunkel.',
      answerArabic: 'لا، من دون مصباح يكون مظلماً.'
    },
    sentences2: [
      { german: 'Es ist dunkel.', arabic: 'إنه مظلم.' },
      { german: 'Der Keller ist dunkel.', arabic: 'القبو مظلم.' },
      { german: 'Der Anzug ist dunkel.', arabic: 'البدلة داكنة.' },
      { german: 'In der dunklen Gasse brennt kein Licht.', arabic: 'لا يشتعل أي ضوء في الزقاق المظلم.' },
      { german: 'Dunkle Wolken kündigen Regen an.', arabic: 'تنذر الغيوم الداكنة بهطول المطر.' }
    ],
    question2: {
      questionGerman: 'Ist der Anzug dunkel?',
      questionArabic: 'هل البدلة داكنة؟',
      answerGerman: 'Nein, der Stoff ist hell.',
      answerArabic: 'لا، القماش فاتح.'
    }
  },
  {
    id: 29,
    level: 'A1',
    german1: 'glücklich',
    arabic1: 'سعيد',
    german2: 'traurig',
    arabic2: 'حزين',
    sentences1: [
      { german: 'Er ist glücklich.', arabic: 'هو سعيد.' },
      { german: 'Sie ist glücklich.', arabic: 'هي سعيدة.' },
      { german: 'Alle sind glücklich.', arabic: 'الجميع سعداء.' },
      { german: 'Nach dem Erfolg waren alle glücklich.', arabic: 'كان الجميع سعداء بعد النجاح.' },
      { german: 'Eine gute Nachricht macht den Tag glücklich.', arabic: 'يجعل الخبر السار اليوم سعيداً.' }
    ],
    question1: {
      questionGerman: 'Wirkt das Ende glücklich?',
      questionArabic: 'هل تبدو النهاية سعيدة؟',
      answerGerman: 'Nein, sie ist eher traurig.',
      answerArabic: 'لا، إنها أقرب إلى الحزن.'
    },
    sentences2: [
      { german: 'Er ist traurig.', arabic: 'هو حزين.' },
      { german: 'Sie ist traurig.', arabic: 'هي حزينة.' },
      { german: 'Das Ende ist traurig.', arabic: 'النهاية حزينة.' },
      { german: 'Der Abschied fiel allen traurig.', arabic: 'كان الوداع حزيناً على الجميع.' },
      { german: 'Traurige Lieder passen zum Regen.', arabic: 'تناسب الأغاني الحزينة المطر.' }
    ],
    question2: {
      questionGerman: 'Ist die Geschichte traurig?',
      questionArabic: 'هل القصة حزينة؟',
      answerGerman: 'Nein, sie endet glücklich.',
      answerArabic: 'لا، تنتهي بسعادة.'
    }
  },
  {
    id: 30,
    level: 'A1',
    german1: 'müde',
    arabic1: 'متعب',
    german2: 'wach',
    arabic2: 'مستيقظ',
    sentences1: [
      { german: 'Ich bin müde.', arabic: 'أنا متعب.' },
      { german: 'Er ist müde.', arabic: 'هو متعب.' },
      { german: 'Alle sind müde.', arabic: 'الجميع متعبون.' },
      { german: 'Nach der langen Schicht sind alle müde.', arabic: 'يكون الجميع متعبين بعد المناوبة الطويلة.' },
      { german: 'Müde Augen brauchen dringend Schlaf.', arabic: 'تحتاج العيون المتعبة إلى النوم العاجل.' }
    ],
    question1: {
      questionGerman: 'Ist der Fahrer noch müde?',
      questionArabic: 'هل السائق لا يزال متعباً؟',
      answerGerman: 'Nein, nach dem Kaffee ist er wach.',
      answerArabic: 'لا، بعد القهوة أصبح مستيقظاً.'
    },
    sentences2: [
      { german: 'Ich bin wach.', arabic: 'أنا مستيقظ.' },
      { german: 'Er ist wach.', arabic: 'هو مستيقظ.' },
      { german: 'Das Kind ist wach.', arabic: 'الطفل مستيقظ.' },
      { german: 'Ein kurzer Spaziergang hält wach.', arabic: 'تبقي نزهة قصيرة الذهن مستيقظاً.' },
      { german: 'Die Nachtwache bleibt die ganze Zeit wach.', arabic: 'تبقى المناوبة الليلية مستيقظة طوال الوقت.' }
    ],
    question2: {
      questionGerman: 'Ist das Kind wach?',
      questionArabic: 'هل الطفل مستيقظ؟',
      answerGerman: 'Nein, es ist müde eingeschlafen.',
      answerArabic: 'لا، لقد غلب عليه التعب فنام.'
    }
  },
  {
    id: 31,
    level: 'A1',
    german1: 'hungrig',
    arabic1: 'جائع',
    german2: 'durstig',
    arabic2: 'عطشان',
    sentences1: [
      { german: 'Ich bin hungrig.', arabic: 'أنا جائع.' },
      { german: 'Der Gast ist hungrig.', arabic: 'الضيف جائع.' },
      { german: 'Viele sind hungrig.', arabic: 'كثيرون جائعون.' },
      { german: 'Nach dem Sport sind viele hungrig.', arabic: 'يكون كثيرون جائعين بعد الرياضة.' },
      { german: 'Hungrige Gäste warten auf das Essen.', arabic: 'ينتظر الضيوف الجائعون الطعام.' }
    ],
    question1: {
      questionGerman: 'Ist der Gast hungrig?',
      questionArabic: 'هل الضيف جائع؟',
      answerGerman: 'Nein, er ist eher durstig.',
      answerArabic: 'لا، إنه أقرب إلى العطش.'
    },
    sentences2: [
      { german: 'Ich bin durstig.', arabic: 'أنا عطشان.' },
      { german: 'Der Läufer ist durstig.', arabic: 'العدّاء عطشان.' },
      { german: 'Die Pflanzen sind durstig.', arabic: 'النباتات عطشى.' },
      { german: 'In der Hitze werden Wanderer durstig.', arabic: 'يشعر المتنزهون بالعطش في الحر.' },
      { german: 'Durstige Pflanzen brauchen sofort Wasser.', arabic: 'تحتاج النباتات العطشى إلى الماء فوراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Läufer durstig?',
      questionArabic: 'هل العدّاء عطشان؟',
      answerGerman: 'Ja, und auch ein wenig hungrig.',
      answerArabic: 'نعم، وهو جائع قليلاً أيضاً.'
    }
  },
  {
    id: 32,
    level: 'A1',
    german1: 'krank',
    arabic1: 'مريض',
    german2: 'gesund',
    arabic2: 'سليم / صحي',
    sentences1: [
      { german: 'Er ist krank.', arabic: 'هو مريض.' },
      { german: 'Sie ist krank.', arabic: 'هي مريضة.' },
      { german: 'Die Pflanze ist krank.', arabic: 'النبتة مريضة.' },
      { german: 'Bei Grippe bleibt man besser krank zu Hause.', arabic: 'عند الإنفلونزا يُفضل البقاء في المنزل بسبب المرض.' },
      { german: 'Kranke Tiere brauchen tierärztliche Hilfe.', arabic: 'تحتاج الحيوانات المريضة إلى رعاية بيطرية.' }
    ],
    question1: {
      questionGerman: 'Ist der Kollege noch krank?',
      questionArabic: 'هل الزميل لا يزال مريضاً؟',
      answerGerman: 'Nein, er ist wieder gesund.',
      answerArabic: 'لا، لقد عاد سليماً.'
    },
    sentences2: [
      { german: 'Er ist gesund.', arabic: 'هو سليم.' },
      { german: 'Das Kind ist gesund.', arabic: 'الطفل سليم.' },
      { german: 'Das Essen ist gesund.', arabic: 'الطعام صحي.' },
      { german: 'Ausgewogenes Essen hält den Körper gesund.', arabic: 'يحافظ الغذاء المتوازن على صحة الجسم.' },
      { german: 'Gesunde Gewohnheiten stärken die Abwehr.', arabic: 'تقوّي العادات الصحية المناعة.' }
    ],
    question2: {
      questionGerman: 'Ist die Pflanze gesund?',
      questionArabic: 'هل النبتة سليمة؟',
      answerGerman: 'Nein, sie wirkt krank.',
      answerArabic: 'لا، تبدو مريضة.'
    }
  },
  {
    id: 33,
    level: 'A1',
    german1: 'freundlich',
    arabic1: 'ودود',
    german2: 'unfreundlich',
    arabic2: 'غير ودود',
    sentences1: [
      { german: 'Er ist freundlich.', arabic: 'هو ودود.' },
      { german: 'Das Personal ist freundlich.', arabic: 'الطاقم ودود.' },
      { german: 'Die Nachbarn sind freundlich.', arabic: 'الجيران ودودون.' },
      { german: 'Das Personal im Hotel war sehr freundlich.', arabic: 'كان طاقم الفندق ودوداً جداً.' },
      { german: 'Ein freundlicher Gruß öffnet Türen.', arabic: 'تفتح التحية الودودة الأبواب.' }
    ],
    question1: {
      questionGerman: 'War die Auskunft freundlich?',
      questionArabic: 'هل كان الاستعلام ودوداً؟',
      answerGerman: 'Nein, der Ton war unfreundlich.',
      answerArabic: 'لا، كانت النبرة غير ودودة.'
    },
    sentences2: [
      { german: 'Er ist unfreundlich.', arabic: 'هو غير ودود.' },
      { german: 'Der Ton ist unfreundlich.', arabic: 'النبرة غير ودودة.' },
      { german: 'Die Antwort ist unfreundlich.', arabic: 'الرد غير ودود.' },
      { german: 'Unfreundliche Antworten verderben den Eindruck.', arabic: 'تفسد الردود غير الودودة الانطباع.' },
      { german: 'Eine unfreundliche Mail sorgte für Ärger.', arabic: 'تسبب بريد إلكتروني غير ودود في إزعاج.' }
    ],
    question2: {
      questionGerman: 'Ist der Empfang unfreundlich?',
      questionArabic: 'هل الاستقبال غير ودود؟',
      answerGerman: 'Nein, er ist sehr freundlich.',
      answerArabic: 'لا، إنه ودود جداً.'
    }
  },
  {
    id: 34,
    level: 'A1',
    german1: 'sonnig',
    arabic1: 'مشمس',
    german2: 'regnerisch',
    arabic2: 'ممطر',
    sentences1: [
      { german: 'Es ist sonnig.', arabic: 'إنه مشمس.' },
      { german: 'Der Tag ist sonnig.', arabic: 'اليوم مشمس.' },
      { german: 'Der Balkon ist sonnig.', arabic: 'الشرفة مشمسة.' },
      { german: 'Am Wochenende wird es sonnig und mild.', arabic: 'سيكون الطقس في عطلة نهاية الأسبوع مشمساً ومعتدلاً.' },
      { german: 'Sonnige Tage laden zum Spaziergang ein.', arabic: 'تشجع الأيام المشمسة على التنزه.' }
    ],
    question1: {
      questionGerman: 'Bleibt es heute sonnig?',
      questionArabic: 'هل يبقى الجو مشمساً اليوم؟',
      answerGerman: 'Nein, am Abend wird es regnerisch.',
      answerArabic: 'لا، في المساء يصبح ممطراً.'
    },
    sentences2: [
      { german: 'Es ist regnerisch.', arabic: 'إنه ممطر.' },
      { german: 'Der Herbst ist regnerisch.', arabic: 'الخريف ممطر.' },
      { german: 'Der Montag ist regnerisch.', arabic: 'الاثنين ممطر.' },
      { german: 'An regnerischen Tagen bleibt der Park leer.', arabic: 'في الأيام الممطرة تبقى الحديقة خالية.' },
      { german: 'Regnerisches Wetter bremst den Verkehr.', arabic: 'يبطئ الطقس الممطر حركة المرور.' }
    ],
    question2: {
      questionGerman: 'Ist der Montag regnerisch?',
      questionArabic: 'هل يوم الاثنين ممطر؟',
      answerGerman: 'Nein, die Prognose ist sonnig.',
      answerArabic: 'لا، التوقعات مشمسة.'
    }
  },
  {
    id: 35,
    level: 'A1',
    german1: 'windig',
    arabic1: 'عاصف',
    german2: 'windstill',
    arabic2: 'ساكن الرياح',
    sentences1: [
      { german: 'Es ist windig.', arabic: 'إنه عاصف.' },
      { german: 'Der Tag ist windig.', arabic: 'اليوم عاصف.' },
      { german: 'Die Küste ist windig.', arabic: 'الساحل عاصف.' },
      { german: 'Auf der Brücke ist es heute windig.', arabic: 'الجو عاصف اليوم فوق الجسر.' },
      { german: 'Windige Tage trocknen die Wäsche rasch.', arabic: 'تجفف الأيام العاصفة الغسيل بسرعة.' }
    ],
    question1: {
      questionGerman: 'Ist es am See windig?',
      questionArabic: 'هل الجو عاصف عند البحيرة؟',
      answerGerman: 'Nein, der Morgen ist windstill.',
      answerArabic: 'لا، الصباح ساكن الرياح.'
    },
    sentences2: [
      { german: 'Es ist windstill.', arabic: 'إنه ساكن الرياح.' },
      { german: 'Die Nacht ist windstill.', arabic: 'الليل ساكن الرياح.' },
      { german: 'Das Tal ist windstill.', arabic: 'الوادي ساكن الرياح.' },
      { german: 'In einer windstillen Nacht glänzt der See.', arabic: 'في ليلة ساكنة الرياح تلمع البحيرة.' },
      { german: 'Windstille Stunden eignen sich zum Rudern.', arabic: 'تصلح الساعات الساكنة للتجديف.' }
    ],
    question2: {
      questionGerman: 'War die Überfahrt windstill?',
      questionArabic: 'هل كانت الرحلة البحرية ساكنة الرياح؟',
      answerGerman: 'Nein, es war ziemlich windig.',
      answerArabic: 'لا، كان الجو عاصفاً إلى حد ما.'
    }
  },
  {
    id: 36,
    level: 'A1',
    german1: 'nass',
    arabic1: 'مبتل',
    german2: 'trocken',
    arabic2: 'جاف',
    sentences1: [
      { german: 'Es ist nass.', arabic: 'إنه مبتل.' },
      { german: 'Der Hund ist nass.', arabic: 'الكلب مبتل.' },
      { german: 'Die Wege sind nass.', arabic: 'الطرق مبتلة.' },
      { german: 'Nach dem Regen sind die Wege nass.', arabic: 'تكون الطرق مبتلة بعد المطر.' },
      { german: 'Nasse Kleidung sollte man sofort wechseln.', arabic: 'ينبغي تغيير الملابس المبتلة فوراً.' }
    ],
    question1: {
      questionGerman: 'Ist die Fahrbahn nass?',
      questionArabic: 'هل الطريق مبتل؟',
      answerGerman: 'Nein, sie ist bereits trocken.',
      answerArabic: 'لا، لقد أصبح جافاً.'
    },
    sentences2: [
      { german: 'Es ist trocken.', arabic: 'إنه جاف.' },
      { german: 'Das Holz ist trocken.', arabic: 'الخشب جاف.' },
      { german: 'Die Luft ist trocken.', arabic: 'الهواء جاف.' },
      { german: 'Trockenes Holz brennt deutlich besser.', arabic: 'يحترق الخشب الجاف بشكل أفضل بكثير.' },
      { german: 'Im Lager muss es kühl und trocken sein.', arabic: 'يجب أن يكون المستودع بارداً وجافاً.' }
    ],
    question2: {
      questionGerman: 'Ist der Handtuchstapel trocken?',
      questionArabic: 'هل كومة المناشف جافة؟',
      answerGerman: 'Nein, einige Tücher sind noch nass.',
      answerArabic: 'لا، بعض المناشف لا تزال مبتلة.'
    }
  },
  {
    id: 37,
    level: 'A1',
    german1: 'nah',
    arabic1: 'قريب',
    german2: 'weit',
    arabic2: 'بعيد',
    sentences1: [
      { german: 'Es ist nah.', arabic: 'إنه قريب.' },
      { german: 'Der Bahnhof ist nah.', arabic: 'المحطة قريبة.' },
      { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' },
      { german: 'Der Bahnhof liegt ganz nah am Hotel.', arabic: 'تقع المحطة قريبة جداً من الفندق.' },
      { german: 'Eine nahe Haltestelle spart viel Zeit.', arabic: 'توفر المحطة القريبة وقتاً كثيراً.' }
    ],
    question1: {
      questionGerman: 'Ist die Apotheke nah?',
      questionArabic: 'هل الصيدلية قريبة؟',
      answerGerman: 'Nein, die nächste ist ziemlich weit.',
      answerArabic: 'لا، الأقرب بعيدة إلى حد ما.'
    },
    sentences2: [
      { german: 'Es ist weit.', arabic: 'إنه بعيد.' },
      { german: 'Der Flughafen ist weit.', arabic: 'المطار بعيد.' },
      { german: 'Der Weg ist weit.', arabic: 'الطريق بعيد.' },
      { german: 'Die Verwandten wohnen weit im Norden.', arabic: 'يسكن الأقارب بعيداً في الشمال.' },
      { german: 'Weite Reisen erfordern gute Planung.', arabic: 'تتطلب الرحلات البعيدة تخطيطاً جيداً.' }
    ],
    question2: {
      questionGerman: 'Ist der Flughafen weit?',
      questionArabic: 'هل المطار بعيد؟',
      answerGerman: 'Nein, er liegt recht nah.',
      answerArabic: 'لا، يقع قريباً إلى حد ما.'
    }
  },
  {
    id: 38,
    level: 'A1',
    german1: 'Anfang',
    arabic1: 'البداية',
    german2: 'Ende',
    arabic2: 'النهاية',
    sentences1: [
      { german: 'Das ist der Anfang.', arabic: 'هذه البداية.' },
      { german: 'Der Anfang ist gut.', arabic: 'البداية جيدة.' },
      { german: 'Der Anfang ist schwer.', arabic: 'البداية صعبة.' },
      { german: 'Jeder Anfang verlangt Geduld und Mut.', arabic: 'تتطلب كل بداية صبراً وشجاعة.' },
      { german: 'Am Anfang des Kapitels steht eine Frage.', arabic: 'في بداية الفصل يرد سؤال.' }
    ],
    question1: {
      questionGerman: 'War der Anfang schwer?',
      questionArabic: 'هل كانت البداية صعبة؟',
      answerGerman: 'Ja, doch zum Ende wurde es klarer.',
      answerArabic: 'نعم، لكن عند النهاية أصبح الأمر أوضح.'
    },
    sentences2: [
      { german: 'Das ist das Ende.', arabic: 'هذه النهاية.' },
      { german: 'Das Ende ist nah.', arabic: 'النهاية قريبة.' },
      { german: 'Das Ende ist klar.', arabic: 'النهاية واضحة.' },
      { german: 'Das Ende des Films überraschte alle.', arabic: 'فاجأت نهاية الفيلم الجميع.' },
      { german: 'Bis zum Ende des Monats läuft die Frist.', arabic: 'تمتد المهلة حتى نهاية الشهر.' }
    ],
    question2: {
      questionGerman: 'Ist das Ende schon erreicht?',
      questionArabic: 'هل تم بلوغ النهاية بالفعل؟',
      answerGerman: 'Nein, dies ist erst der Anfang.',
      answerArabic: 'لا، هذه ليست سوى البداية.'
    }
  },
  {
    id: 39,
    level: 'A1',
    german1: 'immer',
    arabic1: 'دائماً',
    german2: 'nie',
    arabic2: 'أبداً',
    sentences1: [
      { german: 'Er kommt immer.', arabic: 'هو يأتي دائماً.' },
      { german: 'Das klappt immer.', arabic: 'هذا ينجح دائماً.' },
      { german: 'Ich bin immer da.', arabic: 'أنا موجود دائماً.' },
      { german: 'Pünktlichkeit zählt im Beruf immer.', arabic: 'تُعد الدقة في المواعيد مهمة دائماً في العمل.' },
      { german: 'Der Bäcker öffnet immer um sechs Uhr.', arabic: 'يفتح الخباز دائماً في السادسة.' }
    ],
    question1: {
      questionGerman: 'Kommt der Bus immer pünktlich?',
      questionArabic: 'هل تصل الحافلة دائماً في موعدها؟',
      answerGerman: 'Nein, bei Sturm fährt sie fast nie.',
      answerArabic: 'لا، أثناء العاصفة لا تسير أبداً تقريباً.'
    },
    sentences2: [
      { german: 'Er kommt nie.', arabic: 'هو لا يأتي أبداً.' },
      { german: 'Das passiert nie.', arabic: 'هذا لا يحدث أبداً.' },
      { german: 'Ich vergesse nie.', arabic: 'أنا لا أنسى أبداً.' },
      { german: 'Wichtige Daten speichert man nie ohne Backup.', arabic: 'لا تُحفظ البيانات المهمة أبداً من دون نسخة احتياطية.' },
      { german: 'Ein guter Plan lässt Chancen nie ungenutzt.', arabic: 'لا تترك الخطة الجيدة الفرص ضائعة أبداً.' }
    ],
    question2: {
      questionGerman: 'Vergisst das Team nie Termine?',
      questionArabic: 'هل لا ينسى الفريق المواعيد أبداً؟',
      answerGerman: 'Nein, ganz ohne Fehler klappt es nicht immer.',
      answerArabic: 'لا، لا ينجح الأمر دائماً من دون خطأ.'
    }
  },
  {
    id: 40,
    level: 'A1',
    german1: 'alle',
    arabic1: 'الجميع',
    german2: 'niemand',
    arabic2: 'لا أحد',
    sentences1: [
      { german: 'Alle sind da.', arabic: 'الجميع هنا.' },
      { german: 'Alle kommen.', arabic: 'الجميع قادمون.' },
      { german: 'Alle helfen.', arabic: 'الجميع يساعدون.' },
      { german: 'Alle Teilnehmer erhielten die Unterlagen.', arabic: 'حصل جميع المشاركين على الوثائق.' },
      { german: 'Alle Plätze im Saal waren besetzt.', arabic: 'كانت جميع المقاعد في القاعة محجوزة.' }
    ],
    question1: {
      questionGerman: 'Waren alle einverstanden?',
      questionArabic: 'هل وافق الجميع؟',
      answerGerman: 'Nein, niemand hat zugestimmt.',
      answerArabic: 'لا، لم يوافق أحد.'
    },
    sentences2: [
      { german: 'Niemand ist da.', arabic: 'لا أحد هنا.' },
      { german: 'Niemand kommt.', arabic: 'لا أحد قادم.' },
      { german: 'Niemand weiß es.', arabic: 'لا أحد يعرف.' },
      { german: 'Niemand kannte den genauen Grund.', arabic: 'لم يعرف أحد السبب الدقيق.' },
      { german: 'Niemand sollte ohne Schutz arbeiten.', arabic: 'لا ينبغي لأحد أن يعمل من دون وقاية.' }
    ],
    question2: {
      questionGerman: 'War niemand im Büro?',
      questionArabic: 'هل لم يكن أحد في المكتب؟',
      answerGerman: 'Nein, alle waren schon gegangen.',
      answerArabic: 'لا، كان الجميع قد غادروا.'
    }
  },
  {
    id: 41,
    level: 'A1',
    german1: 'alles',
    arabic1: 'كل شيء',
    german2: 'nichts',
    arabic2: 'لا شيء',
    sentences1: [
      { german: 'Alles ist gut.', arabic: 'كل شيء جيد.' },
      { german: 'Alles ist bereit.', arabic: 'كل شيء جاهز.' },
      { german: 'Alles ist klar.', arabic: 'كل شيء واضح.' },
      { german: 'Alles ist für den Start vorbereitet.', arabic: 'كل شيء مُعد للانطلاق.' },
      { german: 'Nach der Prüfung war alles klar.', arabic: 'بعد الامتحان أصبح كل شيء واضحاً.' }
    ],
    question1: {
      questionGerman: 'Ist alles erledigt?',
      questionArabic: 'هل أُنجز كل شيء؟',
      answerGerman: 'Nein, noch fehlt nichts Kleines, aber ein Teil.',
      answerArabic: 'لا، لا يزال هناك جزء ينقص.'
    },
    sentences2: [
      { german: 'Nichts ist da.', arabic: 'لا شيء هنا.' },
      { german: 'Ich weiß nichts.', arabic: 'لا أعرف شيئاً.' },
      { german: 'Das ist nichts.', arabic: 'هذا لا شيء.' },
      { german: 'Nichts ersetzt gründliche Vorbereitung.', arabic: 'لا شيء يحل محل التحضير الدقيق.' },
      { german: 'Aus nichts entsteht kein Ergebnis.', arabic: 'لا تنشأ نتيجة من لا شيء.' }
    ],
    question2: {
      questionGerman: 'Bleibt von dem Plan nichts übrig?',
      questionArabic: 'هل لا يتبقى شيء من الخطة؟',
      answerGerman: 'Nein, alles Wichtige bleibt erhalten.',
      answerArabic: 'لا، يبقى كل ما هو مهم محفوظاً.'
    }
  },
  {
    id: 42,
    level: 'A1',
    german1: 'früh',
    arabic1: 'مبكراً',
    german2: 'spät',
    arabic2: 'متأخراً',
    sentences1: [
      { german: 'Es ist früh.', arabic: 'الوقت مبكر.' },
      { german: 'Er kommt früh.', arabic: 'هو يأتي مبكراً.' },
      { german: 'Der Zug ist früh.', arabic: 'القطار مبكر.' },
      { german: 'Der erste Zug fährt sehr früh ab.', arabic: 'ينطلق القطار الأول مبكراً جداً.' },
      { german: 'Frühe Buchungen sparen oft Geld.', arabic: 'توفر الحجوزات المبكرة المال غالباً.' }
    ],
    question1: {
      questionGerman: 'Kam der Bericht früh?',
      questionArabic: 'هل وصل التقرير مبكراً؟',
      answerGerman: 'Nein, er traf spät ein.',
      answerArabic: 'لا، لقد وصل متأخراً.'
    },
    sentences2: [
      { german: 'Es ist spät.', arabic: 'الوقت متأخر.' },
      { german: 'Er kommt spät.', arabic: 'هو يأتي متأخراً.' },
      { german: 'Der Bus ist spät.', arabic: 'الحافلة متأخرة.' },
      { german: 'Späte Anrufe stören die Ruhe.', arabic: 'تزعج المكالمات المتأخرة الهدوء.' },
      { german: 'Zu spät erkannte Risiken kosten mehr.', arabic: 'تكلف المخاطر المكتشفة متأخراً أكثر.' }
    ],
    question2: {
      questionGerman: 'Ist es schon spät?',
      questionArabic: 'هل الوقت متأخر بالفعل؟',
      answerGerman: 'Nein, es ist noch früh.',
      answerArabic: 'لا، الوقت لا يزال مبكراً.'
    }
  },
  {
    id: 43,
    level: 'A1',
    german1: 'gebraucht',
    arabic1: 'مستعمل',
    german2: 'fabrikneu',
    arabic2: 'جديد تماماً',
    sentences1: [
      { german: 'Es ist gebraucht.', arabic: 'إنه مستعمل.' },
      { german: 'Das Rad ist gebraucht.', arabic: 'الدراجة مستعملة.' },
      { german: 'Der Wagen ist gebraucht.', arabic: 'السيارة مستعملة.' },
      { german: 'Viele kaufen ein gebrauchtes Fahrrad.', arabic: 'يشتري كثيرون دراجة مستعملة.' },
      { german: 'Gebrauchte Möbel sind oft günstiger.', arabic: 'غالباً ما يكون الأثاث المستعمل أوفر.' }
    ],
    question1: {
      questionGerman: 'Ist der Drucker gebraucht?',
      questionArabic: 'هل الطابعة مستعملة؟',
      answerGerman: 'Nein, das Gerät ist fabrikneu.',
      answerArabic: 'لا، الجهاز جديد تماماً من المصنع.'
    },
    sentences2: [
      { german: 'Es ist fabrikneu.', arabic: 'إنه جديد تماماً.' },
      { german: 'Das Gerät ist fabrikneu.', arabic: 'الجهاز جديد تماماً.' },
      { german: 'Die Maschine ist fabrikneu.', arabic: 'الآلة جديدة تماماً.' },
      { german: 'Fabrikneue Geräte haben volle Garantie.', arabic: 'تتمتع الأجهزة الجديدة تماماً بضمان كامل.' },
      { german: 'Fabrikneue Teile passen exakt.', arabic: 'تتطابق القطع الجديدة تماماً بدقة.' }
    ],
    question2: {
      questionGerman: 'Ist das Notebook fabrikneu?',
      questionArabic: 'هل الحاسوب المحمول جديد تماماً؟',
      answerGerman: 'Nein, es ist gebraucht.',
      answerArabic: 'لا، إنه مستعمل.'
    }
  },
  {
    id: 44,
    level: 'A1',
    german1: 'Tag',
    arabic1: 'نهار',
    german2: 'Nacht',
    arabic2: 'ليل',
    sentences1: [
      { german: 'Es ist Tag.', arabic: 'إنه نهار.' },
      { german: 'Der Tag ist lang.', arabic: 'النهار طويل.' },
      { german: 'Der Tag ist schön.', arabic: 'النهار جميل.' },
      { german: 'Am Tag herrscht reger Verkehr.', arabic: 'تسود في النهار حركة مرور نشطة.' },
      { german: 'Jeder Tag bietet neue Chancen.', arabic: 'يمنح كل يوم فرصاً جديدة.' }
    ],
    question1: {
      questionGerman: 'Wird am Tag gewartet?',
      questionArabic: 'هل تتم الصيانة في النهار؟',
      answerGerman: 'Nein, meist in der Nacht.',
      answerArabic: 'لا، غالباً في الليل.'
    },
    sentences2: [
      { german: 'Es ist Nacht.', arabic: 'إنه ليل.' },
      { german: 'Die Nacht ist ruhig.', arabic: 'الليل هادئ.' },
      { german: 'Die Nacht ist kalt.', arabic: 'الليل بارد.' },
      { german: 'In der Nacht sinkt die Temperatur.', arabic: 'تنخفض درجة الحرارة في الليل.' },
      { german: 'Nachts fahren weniger Züge.', arabic: 'تسير قطارات أقل ليلاً.' }
    ],
    question2: {
      questionGerman: 'Beginnt die Schicht in der Nacht?',
      questionArabic: 'هل تبدأ المناوبة في الليل؟',
      answerGerman: 'Nein, sie startet am Tag.',
      answerArabic: 'لا، تبدأ في النهار.'
    }
  },
  {
    id: 45,
    level: 'A1',
    german1: 'Mann',
    arabic1: 'رجل',
    german2: 'Frau',
    arabic2: 'امرأة',
    sentences1: [
      { german: 'Das ist ein Mann.', arabic: 'هذا رجل.' },
      { german: 'Der Mann kommt.', arabic: 'الرجل قادم.' },
      { german: 'Der Mann hilft.', arabic: 'الرجل يساعد.' },
      { german: 'Der Mann am Schalter half sofort.', arabic: 'ساعد الرجل عند الشباك فوراً.' },
      { german: 'Ein erfahrener Mann leitete das Team.', arabic: 'قاد رجل خبير الفريق.' }
    ],
    question1: {
      questionGerman: 'Spricht der Mann Deutsch?',
      questionArabic: 'هل يتحدث الرجل الألمانية؟',
      answerGerman: 'Ja, und die Frau spricht sie ebenfalls.',
      answerArabic: 'نعم، والمرأة تتحدثها أيضاً.'
    },
    sentences2: [
      { german: 'Das ist eine Frau.', arabic: 'هذه امرأة.' },
      { german: 'Die Frau kommt.', arabic: 'المرأة قادمة.' },
      { german: 'Die Frau spricht.', arabic: 'المرأة تتحدث.' },
      { german: 'Die Frau erklärte den Ablauf klar.', arabic: 'شرحت المرأة الإجراء بوضوح.' },
      { german: 'Eine junge Frau übernahm die Leitung.', arabic: 'تولت شابة القيادة.' }
    ],
    question2: {
      questionGerman: 'Leitet die Frau das Projekt?',
      questionArabic: 'هل تقود المرأة المشروع؟',
      answerGerman: 'Nein, der Mann übernimmt es.',
      answerArabic: 'لا، يتولاه الرجل.'
    }
  },
  {
    id: 46,
    level: 'A1',
    german1: 'Junge',
    arabic1: 'ولد',
    german2: 'Mädchen',
    arabic2: 'بنت',
    sentences1: [
      { german: 'Das ist ein Junge.', arabic: 'هذا ولد.' },
      { german: 'Der Junge spielt.', arabic: 'الولد يلعب.' },
      { german: 'Der Junge lernt.', arabic: 'الولد يتعلم.' },
      { german: 'Der Junge spielt im Hof Fußball.', arabic: 'يلعب الولد كرة القدم في الفناء.' },
      { german: 'Ein neugieriger Junge stellte Fragen.', arabic: 'طرح ولد فضولي أسئلة.' }
    ],
    question1: {
      questionGerman: 'Liest der Junge das Buch?',
      questionArabic: 'هل يقرأ الولد الكتاب؟',
      answerGerman: 'Nein, das Mädchen liest es.',
      answerArabic: 'لا، البنت هي التي تقرأه.'
    },
    sentences2: [
      { german: 'Das ist ein Mädchen.', arabic: 'هذه بنت.' },
      { german: 'Das Mädchen liest.', arabic: 'البنت تقرأ.' },
      { german: 'Das Mädchen malt.', arabic: 'البنت ترسم.' },
      { german: 'Das Mädchen übt Klavier am Nachmittag.', arabic: 'تتدرب البنت على البيانو بعد الظهر.' },
      { german: 'Ein kluges Mädchen löste das Rätsel.', arabic: 'حلت بنت ذكية اللغز.' }
    ],
    question2: {
      questionGerman: 'Malt das Mädchen die Karte?',
      questionArabic: 'هل ترسم البنت الخريطة؟',
      answerGerman: 'Nein, der Junge zeichnet sie.',
      answerArabic: 'لا، يرسمها الولد.'
    }
  },
  {
    id: 47,
    level: 'A1',
    german1: 'Leben',
    arabic1: 'حياة',
    german2: 'Tod',
    arabic2: 'موت',
    sentences1: [
      { german: 'Das ist Leben.', arabic: 'هذه حياة.' },
      { german: 'Das Leben ist schön.', arabic: 'الحياة جميلة.' },
      { german: 'Das Leben geht weiter.', arabic: 'الحياة مستمرة.' },
      { german: 'Das Leben in der Stadt ist schnell.', arabic: 'الحياة في المدينة سريعة.' },
      { german: 'Gesundheit prägt das tägliche Leben.', arabic: 'تطبع الصحة الحياة اليومية.' }
    ],
    question1: {
      questionGerman: 'Steht das Leben im Mittelpunkt?',
      questionArabic: 'هل تقف الحياة في صلب الاهتمام؟',
      answerGerman: 'Ja, im Gegensatz zum Tod.',
      answerArabic: 'نعم، على النقيض من الموت.'
    },
    sentences2: [
      { german: 'Das ist der Tod.', arabic: 'هذا موت.' },
      { german: 'Der Tod ist nah.', arabic: 'الموت قريب.' },
      { german: 'Der Tod kommt.', arabic: 'الموت آتٍ.' },
      { german: 'Der Tod gehört zum natürlichen Kreislauf.', arabic: 'يُعد الموت جزءاً من الدورة الطبيعية.' },
      { german: 'Nach dem Tod bleibt die Erinnerung.', arabic: 'بعد الموت تبقى الذكرى.' }
    ],
    question2: {
      questionGerman: 'Ist das Thema der Tod?',
      questionArabic: 'هل الموضوع هو الموت؟',
      answerGerman: 'Nein, es geht um das Leben.',
      answerArabic: 'لا، الأمر يتعلق بالحياة.'
    }
  },
  {
    id: 48,
    level: 'A1',
    german1: 'kaufen',
    arabic1: 'يشتري',
    german2: 'verkaufen',
    arabic2: 'يبيع',
    sentences1: [
      { german: 'Ich kaufe das.', arabic: 'أنا أشتري هذا.' },
      { german: 'Er kauft Brot.', arabic: 'هو يشتري خبزاً.' },
      { german: 'Wir kaufen Obst.', arabic: 'نحن نشتري فاكهة.' },
      { german: 'Viele Kunden kaufen online ein.', arabic: 'يشتري كثير من الزبائن عبر الإنترنت.' },
      { german: 'Auf dem Markt kaufen alle frisches Gemüse.', arabic: 'يشتري الجميع في السوق خضاراً طازجة.' }
    ],
    question1: {
      questionGerman: 'Will die Firma das Haus kaufen?',
      questionArabic: 'هل تريد الشركة شراء المنزل؟',
      answerGerman: 'Nein, sie möchte es verkaufen.',
      answerArabic: 'لا، تريد بيعه.'
    },
    sentences2: [
      { german: 'Ich verkaufe das.', arabic: 'أنا أبيع هذا.' },
      { german: 'Er verkauft Bücher.', arabic: 'هو يبيع كتباً.' },
      { german: 'Der Laden verkauft.', arabic: 'المتجر يبيع.' },
      { german: 'Gute Qualität verkauft sich leichter.', arabic: 'تُباع الجودة الجيدة بسهولة أكبر.' },
      { german: 'Der Verkauf startete am Morgen.', arabic: 'بدأ البيع في الصباح.' }
    ],
    question2: {
      questionGerman: 'Verkauft der Händler das Rad?',
      questionArabic: 'هل يبيع التاجر الدراجة؟',
      answerGerman: 'Nein, er kauft sie an.',
      answerArabic: 'لا، بل يشتريها.'
    }
  },
  {
    id: 49,
    level: 'A1',
    german1: 'lachen',
    arabic1: 'يضحك',
    german2: 'weinen',
    arabic2: 'يبكي',
    sentences1: [
      { german: 'Ich lache.', arabic: 'أنا أضحك.' },
      { german: 'Er lacht.', arabic: 'هو يضحك.' },
      { german: 'Alle lachen.', arabic: 'الجميع يضحكون.' },
      { german: 'Alle Gäste lachten über den Witz.', arabic: 'ضحك جميع الضيوف على النكتة.' },
      { german: 'Gemeinsames Lachen löst Spannungen.', arabic: 'يخفف الضحك المشترك التوتر.' }
    ],
    question1: {
      questionGerman: 'Lachen die Zuschauer am Ende?',
      questionArabic: 'هل يضحك المشاهدون في النهاية؟',
      answerGerman: 'Nein, einige weinen sogar.',
      answerArabic: 'لا، بل يبكي بعضهم.'
    },
    sentences2: [
      { german: 'Ich weine.', arabic: 'أنا أبكي.' },
      { german: 'Das Kind weint.', arabic: 'الطفل يبكي.' },
      { german: 'Sie weint.', arabic: 'هي تبكي.' },
      { german: 'Bei traurigen Szenen weinen manche.', arabic: 'يبكي بعضهم في المشاهد الحزينة.' },
      { german: 'Das Kind weinte wegen der Müdigkeit.', arabic: 'بكى الطفل بسبب التعب.' }
    ],
    question2: {
      questionGerman: 'Weint die Gruppe vor Freude?',
      questionArabic: 'هل تبكي المجموعة من الفرح؟',
      answerGerman: 'Nein, sie lacht laut.',
      answerArabic: 'لا، إنها تضحك بصوت مرتفع.'
    }
  },
  {
    id: 50,
    level: 'A1',
    german1: 'kommen',
    arabic1: 'يأتي',
    german2: 'gehen',
    arabic2: 'يذهب',
    sentences1: [
      { german: 'Ich komme.', arabic: 'أنا آتٍ.' },
      { german: 'Er kommt.', arabic: 'هو يأتي.' },
      { german: 'Alle kommen.', arabic: 'الجميع يأتون.' },
      { german: 'Die Gäste kommen pünktlich um acht.', arabic: 'يأتي الضيوف في الثامنة تماماً.' },
      { german: 'Hilfe kommt in solchen Fällen schnell.', arabic: 'تأتي المساعدة بسرعة في مثل هذه الحالات.' }
    ],
    question1: {
      questionGerman: 'Kommen die Kollegen noch?',
      questionArabic: 'هل سيأتي الزملاء بعد؟',
      answerGerman: 'Nein, die meisten gehen schon.',
      answerArabic: 'لا، معظمهم يذهبون بالفعل.'
    },
    sentences2: [
      { german: 'Ich gehe.', arabic: 'أنا أذهب.' },
      { german: 'Er geht.', arabic: 'هو يذهب.' },
      { german: 'Der Zug geht.', arabic: 'القطار يذهب.' },
      { german: 'Nach der Arbeit gehen viele zu Fuß.', arabic: 'يذهب كثيرون سيراً على الأقدام بعد العمل.' },
      { german: 'Der Zug geht vom Gleis vier.', arabic: 'ينطلق القطار من الرصيف الرابع.' }
    ],
    question2: {
      questionGerman: 'Gehen alle Gäste früh?',
      questionArabic: 'هل يذهب جميع الضيوف مبكراً؟',
      answerGerman: 'Nein, manche kommen erst später.',
      answerArabic: 'لا، يأتي بعضهم لاحقاً.'
    }
  }
  ,
 {
    id: 51,
    level: 'A1',
    german1: 'geben',
    arabic1: 'يعطي',
    german2: 'nehmen',
    arabic2: 'يأخذ',
    sentences1: [
      { german: 'Ich gebe das.', arabic: 'أنا أعطي هذا.' },
      { german: 'Sie gibt Hilfe.', arabic: 'هي تعطي مساعدة.' },
      { german: 'Der Schalter gibt Auskunft.', arabic: 'الشباك يعطي معلومة.' },
      { german: 'Die Lehrerin gibt den Schülern Aufgaben.', arabic: 'تعطي المعلمة الطلاب واجبات.' },
      { german: 'Gute Beratung gibt Sicherheit im Alltag.', arabic: 'تمنح الاستشارة الجيدة طمأنينة في الحياة اليومية.' }
    ],
    question1: {
      questionGerman: 'Gibt der Gast den Schlüssel ab?',
      questionArabic: 'هل يسلم الضيف المفتاح؟',
      answerGerman: 'Nein, der Empfang nimmt ihn entgegen.',
      answerArabic: 'لا، الاستقبال هو الذي يتسلمه.'
    },
    sentences2: [
      { german: 'Ich nehme das.', arabic: 'أنا آخذ هذا.' },
      { german: 'Er nimmt Kaffee.', arabic: 'هو يأخذ قهوة.' },
      { german: 'Wir nehmen den Bus.', arabic: 'نحن نأخذ الحافلة.' },
      { german: 'Viele nehmen morgens einen Kaffee mit.', arabic: 'يأخذ كثيرون قهوة معهم في الصباح.' },
      { german: 'Manchmal muss man eine Abkürzung nehmen.', arabic: 'أحياناً يضطر المرء إلى سلوك طريق مختصر.' }
    ],
    question2: {
      questionGerman: 'Nimmt der Kunde das Angebot an?',
      questionArabic: 'هل يقبل العميل العرض؟',
      answerGerman: 'Ja, und die Firma gibt Rabatt.',
      answerArabic: 'نعم، والشركة تمنح خصماً.'
    }
  },
  {
    id: 52,
    level: 'A1',
    german1: 'fragen',
    arabic1: 'يسأل',
    german2: 'antworten',
    arabic2: 'يجيب',
    sentences1: [
      { german: 'Ich frage dich.', arabic: 'أنا أسألك.' },
      { german: 'Er fragt nach.', arabic: 'هو يسأل.' },
      { german: 'Sie fragen viel.', arabic: 'هم يسألون كثيراً.' },
      { german: 'Studierende fragen oft nach der Frist.', arabic: 'يسأل الطلاب غالباً عن المهلة.' },
      { german: 'Vor dem Kauf fragen kluge Käufer nach.', arabic: 'يستفسر المشترون الأذكياء قبل الشراء.' }
    ],
    question1: {
      questionGerman: 'Fragt der Gast noch einmal?',
      questionArabic: 'هل يسأل الضيف مرة أخرى؟',
      answerGerman: 'Nein, der Berater antwortet bereits.',
      answerArabic: 'لا، المستشار يجيب بالفعل.'
    },
    sentences2: [
      { german: 'Ich antworte schnell.', arabic: 'أنا أجيب بسرعة.' },
      { german: 'Der Arzt antwortet.', arabic: 'الطبيب يجيب.' },
      { german: 'Sie antworten klar.', arabic: 'هم يجيبون بوضوح.' },
      { german: 'Der Arzt antwortet geduldig auf Sorgen.', arabic: 'يجيب الطبيب بصبر عن المخاوف.' },
      { german: 'Das Team antwortet meist innerhalb eines Tages.', arabic: 'يجيب الفريق غالباً خلال يوم واحد.' }
    ],
    question2: {
      questionGerman: 'Antwortet das Büro sofort?',
      questionArabic: 'هل يجيب المكتب فوراً؟',
      answerGerman: 'Manchmal fragen sie erst intern nach.',
      answerArabic: 'أحياناً يستفسرون داخلياً أولاً.'
    }
  },
  {
    id: 53,
    level: 'A1',
    german1: 'öffnen',
    arabic1: 'يفتح',
    german2: 'schließen',
    arabic2: 'يغلق',
    sentences1: [
      { german: 'Ich öffne die Tür.', arabic: 'أنا أفتح الباب.' },
      { german: 'Der Laden öffnet.', arabic: 'المتجر يفتح.' },
      { german: 'Das Fenster öffnet.', arabic: 'النافذة تفتح.' },
      { german: 'Die Apotheke öffnet um acht Uhr.', arabic: 'تفتح الصيدلية في الثامنة.' },
      { german: 'Bitte öffnen Sie das Fenster kurz.', arabic: 'يرجى فتح النافذة قليلاً.' }
    ],
    question1: {
      questionGerman: 'Öffnet der Laden heute früher?',
      questionArabic: 'هل يفتح المتجر اليوم أبكر؟',
      answerGerman: 'Nein, er bleibt heute geschlossen.',
      answerArabic: 'لا، يبقى اليوم مغلقاً.'
    },
    sentences2: [
      { german: 'Ich schließe die Tür.', arabic: 'أنا أغلق الباب.' },
      { german: 'Der Hausmeister schließt.', arabic: 'الحارس يغلق.' },
      { german: 'Das Büro schließt.', arabic: 'المكتب يغلق.' },
      { german: 'Der Hausmeister schließt das Tor abends.', arabic: 'يغلق الحارس البوابة مساءً.' },
      { german: 'Bitte schließen Sie die Tür leise.', arabic: 'يرجى إغلاق الباب بهدوء.' }
    ],
    question2: {
      questionGerman: 'Schließt die Bibliothek um sechs?',
      questionArabic: 'هل تغلق المكتبة في السادسة؟',
      answerGerman: 'Nein, sie öffnet bis acht.',
      answerArabic: 'لا، تظل مفتوحة حتى الثامنة.'
    }
  },
  {
    id: 54,
    level: 'A1',
    german1: 'stehen',
    arabic1: 'يقف',
    german2: 'sitzen',
    arabic2: 'يجلس',
    sentences1: [
      { german: 'Ich stehe hier.', arabic: 'أنا أقف هنا.' },
      { german: 'Er steht auf.', arabic: 'هو يقف.' },
      { german: 'Der Schrank steht.', arabic: 'الخزانة تقف.' },
      { german: 'Viele Fahrgäste stehen im vollen Bus.', arabic: 'يقف كثير من الركاب في الحافلة المزدحمة.' },
      { german: 'Der Schrank steht an der rechten Wand.', arabic: 'تقف الخزانة عند الجدار الأيمن.' }
    ],
    question1: {
      questionGerman: 'Stehen die Gäste im Flur?',
      questionArabic: 'هل يقف الضيوف في الممر؟',
      answerGerman: 'Nein, sie sitzen im Wartezimmer.',
      answerArabic: 'لا، يجلسون في غرفة الانتظار.'
    },
    sentences2: [
      { german: 'Ich sitze hier.', arabic: 'أنا أجلس هنا.' },
      { german: 'Sie sitzt am Tisch.', arabic: 'هي تجلس عند الطاولة.' },
      { german: 'Alle sitzen.', arabic: 'الجميع يجلسون.' },
      { german: 'Die Zuhörer sitzen in den vorderen Reihen.', arabic: 'يجلس المستمعون في الصفوف الأمامية.' },
      { german: 'Der Laptop sitzt fest in der Tasche.', arabic: 'يستقر الحاسوب المحمول بإحكام في الحقيبة.' }
    ],
    question2: {
      questionGerman: 'Sitzen alle am Tisch?',
      questionArabic: 'هل يجلس الجميع حول الطاولة؟',
      answerGerman: 'Nein, der Leiter steht vorn.',
      answerArabic: 'لا، يقف المدير في المقدمة.'
    }
  },
  {
    id: 55,
    level: 'A1',
    german1: 'schlafen',
    arabic1: 'ينام',
    german2: 'aufwachen',
    arabic2: 'يستيقظ',
    sentences1: [
      { german: 'Ich schlafe.', arabic: 'أنا أنام.' },
      { german: 'Das Kind schläft.', arabic: 'الطفل ينام.' },
      { german: 'Alle schlafen.', arabic: 'الجميع نائمون.' },
      { german: 'Erwachsene schlafen meist sieben Stunden.', arabic: 'ينام البالغون غالباً سبع ساعات.' },
      { german: 'Guter Schlaf stärkt die Konzentration.', arabic: 'يقوّي النوم الجيد التركيز.' }
    ],
    question1: {
      questionGerman: 'Schläft der Gast noch?',
      questionArabic: 'هل لا يزال الضيف نائماً؟',
      answerGerman: 'Nein, er ist gerade aufgewacht.',
      answerArabic: 'لا، لقد استيقظ للتو.'
    },
    sentences2: [
      { german: 'Ich wache auf.', arabic: 'أنا أستيقظ.' },
      { german: 'Er wacht auf.', arabic: 'هو يستيقظ.' },
      { german: 'Viele wachen auf.', arabic: 'كثيرون يستيقظون.' },
      { german: 'Viele wachen ohne Wecker früh auf.', arabic: 'يستيقظ كثيرون باكراً من دون منبه.' },
      { german: 'Durch den Lärm wachte das Haus auf.', arabic: 'استيقظ المنزل بسبب الضجيج.' }
    ],
    question2: {
      questionGerman: 'Wacht der Fahrer rechtzeitig auf?',
      questionArabic: 'هل يستيقظ السائق في الوقت المناسب؟',
      answerGerman: 'Ja, sonst schläft er den Termin weg.',
      answerArabic: 'نعم، وإلا فإنه يواصل النوم ويفوته الموعد.'
    }
  },
  {
    id: 56,
    level: 'A1',
    german1: 'leben',
    arabic1: 'يعيش',
    german2: 'sterben',
    arabic2: 'يموت',
    sentences1: [
      { german: 'Ich lebe hier.', arabic: 'أنا أعيش هنا.' },
      { german: 'Sie lebt dort.', arabic: 'هي تعيش هناك.' },
      { german: 'Die Familie lebt.', arabic: 'العائلة تعيش.' },
      { german: 'Immer mehr Menschen leben in Städten.', arabic: 'يعيش عدد متزايد من الناس في المدن.' },
      { german: 'Zusammenleben erfordert gegenseitigen Respekt.', arabic: 'يتطلب العيش المشترك احتراماً متبادلاً.' }
    ],
    question1: {
      questionGerman: 'Leben die Bäume nach dem Frost?',
      questionArabic: 'هل تبقى الأشجار حية بعد الصقيع؟',
      answerGerman: 'Nein, einige Zweige sterben ab.',
      answerArabic: 'لا، تموت بعض الأغصان.'
    },
    sentences2: [
      { german: 'Pflanzen sterben.', arabic: 'النباتات تموت.' },
      { german: 'Sprachen sterben.', arabic: 'اللغات تندثر.' },
      { german: 'Alles stirbt.', arabic: 'كل شيء يموت.' },
      { german: 'Ohne Wasser sterben Pflanzen rasch.', arabic: 'تموت النباتات بسرعة من دون ماء.' },
      { german: 'Die Hoffnung stirbt zuletzt.', arabic: 'الأمل يموت أخيراً.' }
    ],
    question2: {
      questionGerman: 'Stirbt die Tradition hier?',
      questionArabic: 'هل يموت التقليد هنا؟',
      answerGerman: 'Nein, sie lebt in Vereinen weiter.',
      answerArabic: 'لا، يظل حياً في الجمعيات.'
    }
  },
  {
    id: 57,
    level: 'A1',
    german1: 'finden',
    arabic1: 'يجد',
    german2: 'verlieren',
    arabic2: 'يفقد / يخسر',
    sentences1: [
      { german: 'Ich finde das.', arabic: 'أنا أجد هذا.' },
      { german: 'Er findet Hilfe.', arabic: 'هو يجد مساعدة.' },
      { german: 'Wir finden Zeit.', arabic: 'نحن نجد وقتاً.' },
      { german: 'Im Archiv findet man alte Akten.', arabic: 'يجد المرء في الأرشيف ملفات قديمة.' },
      { german: 'Das Team fand eine praktische Lösung.', arabic: 'وجد الفريق حلاً عملياً.' }
    ],
    question1: {
      questionGerman: 'Findet der Gast den Ausgang?',
      questionArabic: 'هل يجد الضيف المخرج؟',
      answerGerman: 'Hoffentlich nicht, sonst verliert er die Orientierung.',
      answerArabic: 'يُفترض أن يجده لئلا يفقد الاتجاه.'
    },
    sentences2: [
      { german: 'Ich verliere nichts.', arabic: 'أنا لا أفقد شيئاً.' },
      { german: 'Er verliert Zeit.', arabic: 'هو يخسر وقتاً.' },
      { german: 'Sie verlieren Punkte.', arabic: 'هم يخسرون نقاطاً.' },
      { german: 'Im Gedränge verlieren manche den Schlüssel.', arabic: 'يفقد بعضهم المفتاح في الزحام.' },
      { german: 'Ohne Sicherung verliert man Daten.', arabic: 'يفقد المرء البيانات من دون نسخ احتياطي.' }
    ],
    question2: {
      questionGerman: 'Verliert die Gruppe Zeit?',
      questionArabic: 'هل تخسر المجموعة الوقت؟',
      answerGerman: 'Nein, sie findet den Weg schnell.',
      answerArabic: 'لا، تجد الطريق بسرعة.'
    }
  },
  {
    id: 58,
    level: 'A1',
    german1: 'gewinnen',
    arabic1: 'يفوز / يربح',
    german2: 'verlieren',
    arabic2: 'يخسر',
    sentences1: [
      { german: 'Wir gewinnen.', arabic: 'نحن نفوز.' },
      { german: 'Das Team gewinnt.', arabic: 'الفريق يفوز.' },
      { german: 'Er gewinnt oft.', arabic: 'هو يفوز غالباً.' },
      { german: 'Die Mannschaft gewann das Finale klar.', arabic: 'فاز الفريق بالنهائي بوضوح.' },
      { german: 'Durch Übung gewinnt man Sicherheit.', arabic: 'يكتسب المرء الثقة بالتدريب.' }
    ],
    question1: {
      questionGerman: 'Gewinnt das Team heute?',
      questionArabic: 'هل يفوز الفريق اليوم؟',
      answerGerman: 'Nein, im Regen verliert es oft.',
      answerArabic: 'لا، يخسر غالباً تحت المطر.'
    },
    sentences2: [
      { german: 'Wir verlieren.', arabic: 'نحن نخسر.' },
      { german: 'Der Verein verliert.', arabic: 'النادي يخسر.' },
      { german: 'Sie verlieren Punkte.', arabic: 'هم يخسرون نقاطاً.' },
      { german: 'Bei Fehlern verliert man Punkte.', arabic: 'يخسر المرء نقاطاً عند الأخطاء.' },
      { german: 'Verlieren schmerzt, lehrt aber viel.', arabic: 'تؤلم الخسارة لكنها تعلّم كثيراً.' }
    ],
    question2: {
      questionGerman: 'Verliert die Firma Kunden?',
      questionArabic: 'هل تخسر الشركة عملاء؟',
      answerGerman: 'Nein, sie gewinnt neue dazu.',
      answerArabic: 'لا، بل تكسب عملاء جدداً.'
    }
  },
  {
    id: 59,
    level: 'A1',
    german1: 'lieben',
    arabic1: 'يحب',
    german2: 'hassen',
    arabic2: 'يكره',
    sentences1: [
      { german: 'Ich liebe Musik.', arabic: 'أنا أحب الموسيقى.' },
      { german: 'Sie liebt Reisen.', arabic: 'هي تحب السفر.' },
      { german: 'Viele lieben Ruhe.', arabic: 'كثيرون يحبون الهدوء.' },
      { german: 'Viele Menschen lieben ruhige Spaziergänge.', arabic: 'يحب كثير من الناس النزهات الهادئة.' },
      { german: 'Der Musiker liebt klassische Werke.', arabic: 'يحب الموسيقي الأعمال الكلاسيكية.' }
    ],
    question1: {
      questionGerman: 'Lieben alle diesen Lärm?',
      questionArabic: 'هل يحب الجميع هذه الضوضاء؟',
      answerGerman: 'Nein, die meisten hassen ihn.',
      answerArabic: 'لا، معظمهم يكرهونها.'
    },
    sentences2: [
      { german: 'Niemand hasst Lärm.', arabic: 'لا يكره أحد الضوضاء.' },
      { german: 'Viele hassen Stau.', arabic: 'كثيرون يكرهون الازدحام.' },
      { german: 'Er hasst Warten.', arabic: 'هو يكره الانتظار.' },
      { german: 'Unnötige Wartezeiten hassen viele.', arabic: 'يكره كثيرون فترات الانتظار غير الضرورية.' },
      { german: 'Hassen kostet unnötig Kraft.', arabic: 'يستنزف الكره طاقة بلا طائل.' }
    ],
    question2: {
      questionGerman: 'Hasst der Gast die Reise?',
      questionArabic: 'هل يكره الضيف السفر؟',
      answerGerman: 'Nein, er liebt neue Orte.',
      answerArabic: 'لا، إنه يحب الأماكن الجديدة.'
    }
  },
  {
    id: 60,
    level: 'A1',
    german1: 'anfangen',
    arabic1: 'يبدأ',
    german2: 'aufhören',
    arabic2: 'يتوقف / ينتهي',
    sentences1: [
      { german: 'Wir fangen an.', arabic: 'نحن نبدأ.' },
      { german: 'Der Kurs fängt an.', arabic: 'الدورة تبدأ.' },
      { german: 'Der Film fängt an.', arabic: 'الفيلم يبدأ.' },
      { german: 'Der Unterricht fängt um neun an.', arabic: 'تبدأ الحصة في التاسعة.' },
      { german: 'Jedes Projekt fängt mit einer Idee an.', arabic: 'يبدأ كل مشروع بفكرة.' }
    ],
    question1: {
      questionGerman: 'Fängt der Regen gerade an?',
      questionArabic: 'هل بدأ المطر للتو؟',
      answerGerman: 'Nein, er hört gleich auf.',
      answerArabic: 'لا، سيتوقف قريباً.'
    },
    sentences2: [
      { german: 'Der Regen hört auf.', arabic: 'المطر يتوقف.' },
      { german: 'Der Lärm hört auf.', arabic: 'الضوضاء تتوقف.' },
      { german: 'Ich höre auf.', arabic: 'أنا أتوقف.' },
      { german: 'Bitte hören Sie mit dem Stören auf.', arabic: 'يرجى التوقف عن الإزعاج.' },
      { german: 'Das Aufhören zur rechten Zeit hilft.', arabic: 'يساعد التوقف في الوقت المناسب.' }
    ],
    question2: {
      questionGerman: 'Hört die Sitzung früh auf?',
      questionArabic: 'هل تنتهي الجلسة مبكراً؟',
      answerGerman: 'Nein, sie fängt erst an.',
      answerArabic: 'لا، لقد بدأت للتو.'
    }
  },
  {
    id: 61,
    level: 'A1',
    german1: 'steigen',
    arabic1: 'يصعد / يرتفع',
    german2: 'sinken',
    arabic2: 'ينخفض / ينزل',
    sentences1: [
      { german: 'Die Preise steigen.', arabic: 'الأسعار ترتفع.' },
      { german: 'Die Werte steigen.', arabic: 'القيم ترتفع.' },
      { german: 'Wir steigen hoch.', arabic: 'نحن نصعد.' },
      { german: 'Die Wanderer steigen auf den Gipfel.', arabic: 'يصعد المتنزهون إلى القمة.' },
      { german: 'Steigende Kosten belasten Haushalte.', arabic: 'تثقل التكاليف المرتفعة كاهل الأسر.' }
    ],
    question1: {
      questionGerman: 'Steigt der Pegel weiter?',
      questionArabic: 'هل يرتفع المنسوب أكثر؟',
      answerGerman: 'Nein, er beginnt zu sinken.',
      answerArabic: 'لا، بدأ ينخفض.'
    },
    sentences2: [
      { german: 'Die Werte sinken.', arabic: 'القيم تنخفض.' },
      { german: 'Die Preise sinken.', arabic: 'الأسعار تنخفض.' },
      { german: 'Der Pegel sinkt.', arabic: 'المنسوب ينخفض.' },
      { german: 'Die Nachfrage sank nach der Aktion.', arabic: 'انخفض الطلب بعد الحملة.' },
      { german: 'Sinkende Emissionen schützen das Klima.', arabic: 'تحمي الانبعاثات المنخفضة المناخ.' }
    ],
    question2: {
      questionGerman: 'Sinkt die Qualität hier?',
      questionArabic: 'هل تنخفض الجودة هنا؟',
      answerGerman: 'Nein, sie steigt stetig.',
      answerArabic: 'لا، بل ترتفع باستمرار.'
    }
  },
  {
    id: 62,
    level: 'A1',
    german1: 'bringen',
    arabic1: 'يجلب / يحضر',
    german2: 'holen',
    arabic2: 'يجلب / يستحضر',
    sentences1: [
      { german: 'Ich bringe das.', arabic: 'أنا أحضر هذا.' },
      { german: 'Der Kurier bringt Post.', arabic: 'المندوب يحضر بريداً.' },
      { german: 'Er bringt Kaffee.', arabic: 'هو يحضر قهوة.' },
      { german: 'Der Kurier bringt das Paket heute.', arabic: 'يحضر المندوب الطرد اليوم.' },
      { german: 'Bitte bringen Sie den Ausweis mit.', arabic: 'يرجى إحضار بطاقة الهوية.' }
    ],
    question1: {
      questionGerman: 'Bringt der Kellner die Rechnung?',
      questionArabic: 'هل يحضر النادل الفاتورة؟',
      answerGerman: 'Ja, er holt sie gerade.',
      answerArabic: 'نعم، إنه يذهب لإحضارها الآن.'
    },
    sentences2: [
      { german: 'Ich hole Wasser.', arabic: 'أنا أحضر ماءً.' },
      { german: 'Sie holt das Kind.', arabic: 'هي تصطحب الطفل.' },
      { german: 'Er holt den Wagen.', arabic: 'هو يحضر السيارة.' },
      { german: 'Die Eltern holen das Kind ab.', arabic: 'يصطحب الوالدان الطفل.' },
      { german: 'Das Abholen spart Versandkosten.', arabic: 'يوفر الاستلام المباشر تكاليف الشحن.' }
    ],
    question2: {
      questionGerman: 'Holt der Fahrer den Wagen?',
      questionArabic: 'هل يحضر السائق السيارة؟',
      answerGerman: 'Nein, er bringt den Schlüssel.',
      answerArabic: 'لا، بل يحضر المفتاح.'
    }
  },
  {
    id: 63,
    level: 'A1',
    german1: 'suchen',
    arabic1: 'يبحث',
    german2: 'finden',
    arabic2: 'يجد',
    sentences1: [
      { german: 'Ich suche Hilfe.', arabic: 'أنا أبحث عن مساعدة.' },
      { german: 'Sie suchen Arbeit.', arabic: 'هم يبحثون عن عمل.' },
      { german: 'Er sucht den Weg.', arabic: 'هو يبحث عن الطريق.' },
      { german: 'Viele suchen eine ruhige Wohnung.', arabic: 'يبحث كثيرون عن شقة هادئة.' },
      { german: 'Suchen im Katalog spart Zeit.', arabic: 'يوفر البحث في الفهرس الوقت.' }
    ],
    question1: {
      questionGerman: 'Sucht der Gast noch den Platz?',
      questionArabic: 'هل لا يزال الضيف يبحث عن المقعد؟',
      answerGerman: 'Nein, er hat ihn gefunden.',
      answerArabic: 'لا، لقد وجده.'
    },
    sentences2: [
      { german: 'Ich finde das.', arabic: 'أنا أجد هذا.' },
      { german: 'Wir finden Wege.', arabic: 'نحن نجد طرقاً.' },
      { german: 'Sie findet Ruhe.', arabic: 'هي تجد راحة.' },
      { german: 'Auf der Karte findet man alle Wege.', arabic: 'تُوجد جميع الطرق على الخريطة.' },
      { german: 'Wer sucht, findet oft Antworten.', arabic: 'من يبحث يجد إجابات غالباً.' }
    ],
    question2: {
      questionGerman: 'Findet die Klasse den Raum?',
      questionArabic: 'هل يجد الصف القاعة؟',
      answerGerman: 'Ja, sie suchen nicht mehr.',
      answerArabic: 'نعم، لم يعودوا يبحثون.'
    }
  },
  {
    id: 64,
    level: 'A1',
    german1: 'schreiben',
    arabic1: 'يكتب',
    german2: 'lesen',
    arabic2: 'يقرأ',
    sentences1: [
      { german: 'Ich schreibe.', arabic: 'أنا أكتب.' },
      { german: 'Er schreibt Briefe.', arabic: 'هو يكتب رسائل.' },
      { german: 'Sie schreibt Notizen.', arabic: 'هي تكتب ملاحظات.' },
      { german: 'Der Autor schreibt ein neues Buch.', arabic: 'يكتب المؤلف كتاباً جديداً.' },
      { german: 'Bitte schreiben Sie deutlich.', arabic: 'يرجى الكتابة بوضوح.' }
    ],
    question1: {
      questionGerman: 'Schreibt der Student den Text?',
      questionArabic: 'هل يكتب الطالب النص؟',
      answerGerman: 'Nein, er liest ihn Korrektur.',
      answerArabic: 'لا، إنه يقرأه للتدقيق.'
    },
    sentences2: [
      { german: 'Ich lese.', arabic: 'أنا أقرأ.' },
      { german: 'Sie liest Bücher.', arabic: 'هي تقرأ كتباً.' },
      { german: 'Viele lesen.', arabic: 'كثيرون يقرأون.' },
      { german: 'Viele lesen morgens die Nachrichten.', arabic: 'يقرأ كثيرون الأخبار صباحاً.' },
      { german: 'Lesen erweitert den Wortschatz.', arabic: 'توسّع القراءة المفردات.' }
    ],
    question2: {
      questionGerman: 'Liest die Gruppe den Bericht?',
      questionArabic: 'هل تقرأ المجموعة التقرير؟',
      answerGerman: 'Ja, und danach schreiben sie Notizen.',
      answerArabic: 'نعم، وبعد ذلك يكتبون ملاحظات.'
    }
  },
  {
    id: 65,
    level: 'A1',
    german1: 'schalten',
    arabic1: 'يشغّل (جهاز)',
    german2: 'ausschalten',
    arabic2: 'يطفئ (جهاز)',
    sentences1: [
      { german: 'Er schaltet um.', arabic: 'هو يحوّل.' },
      { german: 'Das Licht schaltet.', arabic: 'الضوء يعمل.' },
      { german: 'Wir schalten ein.', arabic: 'نحن نشغّل.' },
      { german: 'Man schaltet das Licht am Eingang.', arabic: 'يُشغَّل الضوء عند المدخل.' },
      { german: 'Das System schaltet automatisch um.', arabic: 'يحوّل النظام تلقائياً.' }
    ],
    question1: {
      questionGerman: 'Schaltet der Techniker den Strom ein?',
      questionArabic: 'هل يشغّل الفني التيار؟',
      answerGerman: 'Nein, er schaltet ihn aus.',
      answerArabic: 'لا، إنه يطفئه.'
    },
    sentences2: [
      { german: 'Ich schalte aus.', arabic: 'أنا أطفئ.' },
      { german: 'Er schaltet aus.', arabic: 'هو يطفئ.' },
      { german: 'Das Gerät schaltet aus.', arabic: 'الجهاز ينطفئ.' },
      { german: 'Bitte schalten Sie das Handy aus.', arabic: 'يرجى إطفاء الهاتف.' },
      { german: 'Ausschalten spart Energie.', arabic: 'يوفر الإطفاء الطاقة.' }
    ],
    question2: {
      questionGerman: 'Schaltet der Motor sich aus?',
      questionArabic: 'هل ينطفئ المحرك؟',
      answerGerman: 'Nein, er schaltet erst auf Ruhe.',
      answerArabic: 'لا، ينتقل أولاً إلى وضع السكون.'
    }
  },
  {
    id: 66,
    level: 'A1',
    german1: 'helfen',
    arabic1: 'يساعد',
    german2: 'hindern',
    arabic2: 'يعيق / يمنع',
    sentences1: [
      { german: 'Ich helfe dir.', arabic: 'أنا أساعدك.' },
      { german: 'Sie hilft gern.', arabic: 'هي تساعد برحابة صدر.' },
      { german: 'Das hilft.', arabic: 'هذا يساعد.' },
      { german: 'Freiwillige helfen bei der Arbeit.', arabic: 'يساعد المتطوعون في العمل.' },
      { german: 'Ein Wörterbuch hilft beim Lernen.', arabic: 'يساعد المعجم في التعلم.' }
    ],
    question1: {
      questionGerman: 'Hilft die Regel dem Ablauf?',
      questionArabic: 'هل تساعد القاعدة سير العمل؟',
      answerGerman: 'Nein, in diesem Fall hindert sie.',
      answerArabic: 'لا، في هذه الحالة تعيقه.'
    },
    sentences2: [
      { german: 'Stau hindert.', arabic: 'الازدحام يعيق.' },
      { german: 'Regen hindert.', arabic: 'المطر يعيق.' },
      { german: 'Das hindert uns.', arabic: 'هذا يعيقنا.' },
      { german: 'Stau hindert den schnellen Transport.', arabic: 'يعيق الازدحام النقل السريع.' },
      { german: 'Fehlende Daten hindern die Analyse.', arabic: 'تمنع البيانات الناقصة التحليل.' }
    ],
    question2: {
      questionGerman: 'Hindert der Regen das Spiel?',
      questionArabic: 'هل يعيق المطر المباراة؟',
      answerGerman: 'Nein, das Dach hilft dabei.',
      answerArabic: 'لا، يساعد السقف في ذلك.'
    }
  },
  {
    id: 67,
    level: 'A1',
    german1: 'treffen',
    arabic1: 'يقابل',
    german2: 'verlassen',
    arabic2: 'يهجر / يغادر',
    sentences1: [
      { german: 'Wir treffen uns.', arabic: 'نحن نلتقي.' },
      { german: 'Er trifft Freunde.', arabic: 'هو يقابل أصدقاء.' },
      { german: 'Sie trifft Gäste.', arabic: 'هي تقابل ضيوفاً.' },
      { german: 'Wir treffen uns vor dem Museum.', arabic: 'نلتقي أمام المتحف.' },
      { german: 'Das Team trifft wichtige Entscheidungen.', arabic: 'يتخذ الفريق قرارات مهمة.' }
    ],
    question1: {
      questionGerman: 'Treffen sich die Gäste noch?',
      questionArabic: 'هل يلتقي الضيوف بعد؟',
      answerGerman: 'Nein, viele verlassen das Haus.',
      answerArabic: 'لا، يغادر كثيرون المنزل.'
    },
    sentences2: [
      { german: 'Ich verlasse das Haus.', arabic: 'أنا أغادر المنزل.' },
      { german: 'Sie verlassen den Zug.', arabic: 'هم يغادرون القطار.' },
      { german: 'Er verlässt das Büro.', arabic: 'هو يغادر المكتب.' },
      { german: 'Reisende verlassen den Zug am Ziel.', arabic: 'يغادر المسافرون القطار عند الوجهة.' },
      { german: 'Die Familie verließ das alte Dorf.', arabic: 'غادرت العائلة القرية القديمة.' }
    ],
    question2: {
      questionGerman: 'Verlässt der Leiter die Runde?',
      questionArabic: 'هل يغادر المدير الجلسة؟',
      answerGerman: 'Nein, er trifft noch einen Gast.',
      answerArabic: 'لا، سيقابل ضيفاً آخر.'
    }
  },
  {
    id: 68,
    level: 'A1',
    german1: 'schicken',
    arabic1: 'يرسل',
    german2: 'empfangen',
    arabic2: 'يستقبل / يتلقى',
    sentences1: [
      { german: 'Ich schicke das.', arabic: 'أنا أرسل هذا.' },
      { german: 'Das Büro schickt Post.', arabic: 'المكتب يرسل بريداً.' },
      { german: 'Sie schickt Grüße.', arabic: 'هي ترسل تحيات.' },
      { german: 'Das Büro schickt die Rechnung per Mail.', arabic: 'يرسل المكتب الفاتورة عبر البريد الإلكتروني.' },
      { german: 'Schicken Sie das Formular unterschrieben.', arabic: 'أرسلوا النموذج موقعاً.' }
    ],
    question1: {
      questionGerman: 'Schickt der Server die Daten?',
      questionArabic: 'هل يرسل الخادم البيانات؟',
      answerGerman: 'Ja, und das Gerät empfängt sie.',
      answerArabic: 'نعم، والجهاز يستقبلها.'
    },
    sentences2: [
      { german: 'Wir empfangen Gäste.', arabic: 'نحن نستقبل ضيوفاً.' },
      { german: 'Kunden empfangen Post.', arabic: 'العملاء يتلقون بريداً.' },
      { german: 'Das Gerät empfängt.', arabic: 'الجهاز يستقبل.' },
      { german: 'Der Gastgeber empfängt die Delegation.', arabic: 'يستقبل المضيف الوفد.' },
      { german: 'Das Empfangen von Signalen klappt gut.', arabic: 'يعمل استقبال الإشارات جيداً.' }
    ],
    question2: {
      questionGerman: 'Empfängt die Station Gäste?',
      questionArabic: 'هل تستقبل المحطة ضيوفاً؟',
      answerGerman: 'Nein, sie schickt nur Pakete.',
      answerArabic: 'لا، ترسل الطرود فقط.'
    }
  },
  {
    id: 69,
    level: 'A1',
    german1: 'sagen',
    arabic1: 'يقول',
    german2: 'schweigen',
    arabic2: 'يصمت',
    sentences1: [
      { german: 'Ich sage ja.', arabic: 'أنا أقول نعم.' },
      { german: 'Er sagt nichts.', arabic: 'هو لا يقول شيئاً.' },
      { german: 'Die Statistik sagt viel.', arabic: 'الإحصاءات تقول كثيراً.' },
      { german: 'Die Statistik sagt mehr als Meinungen.', arabic: 'تقول الإحصاءات أكثر من الآراء.' },
      { german: 'Bitte sagen Sie Ihren Namen.', arabic: 'يرجى ذكر اسمكم.' }
    ],
    question1: {
      questionGerman: 'Sagt der Zeuge etwas dazu?',
      questionArabic: 'هل يقول الشاهد شيئاً حيال ذلك؟',
      answerGerman: 'Nein, er schweigt vorerst.',
      answerArabic: 'لا، يصمت في الوقت الحالي.'
    },
    sentences2: [
      { german: 'Alle schweigen.', arabic: 'الجميع يصمتون.' },
      { german: 'Er schweigt.', arabic: 'هو يصمت.' },
      { german: 'Schweigen hilft.', arabic: 'الصمت يفيد.' },
      { german: 'Während des Vortrags schweigen alle.', arabic: 'يصمت الجميع أثناء المحاضرة.' },
      { german: 'Manchmal ist Schweigen die beste Wahl.', arabic: 'أحياناً يكون الصمت الخيار الأفضل.' }
    ],
    question2: {
      questionGerman: 'Schweigt der Sprecher heute?',
      questionArabic: 'هل يصمت المتحدث اليوم؟',
      answerGerman: 'Nein, er sagt seine Meinung.',
      answerArabic: 'لا، يقول رأيه.'
    }
  },
  {
    id: 70,
    level: 'A1',
    german1: 'singen',
    arabic1: 'يغني',
    german2: 'zuhören',
    arabic2: 'ينصت / يستمع',
    sentences1: [
      { german: 'Ich singe.', arabic: 'أنا أغني.' },
      { german: 'Kinder singen.', arabic: 'الأطفال يغنون.' },
      { german: 'Der Chor singt.', arabic: 'الجوقة تغني.' },
      { german: 'Der Chor singt am Ende des Konzerts.', arabic: 'تغني الجوقة في ختام الحفل.' },
      { german: 'Singen verbindet Menschen.', arabic: 'يجمع الغناء بين الناس.' }
    ],
    question1: {
      questionGerman: 'Singen alle im Saal?',
      questionArabic: 'هل يغني الجميع في القاعة؟',
      answerGerman: 'Nein, die meisten hören zu.',
      answerArabic: 'لا، معظمهم ينصتون.'
    },
    sentences2: [
      { german: 'Ich höre zu.', arabic: 'أنا أستمع.' },
      { german: 'Sie hören zu.', arabic: 'هم يستمعون.' },
      { german: 'Er hört genau zu.', arabic: 'هو ينصت بدقة.' },
      { german: 'Aufmerksames Zuhören löst Missverständnisse.', arabic: 'يحل الإنصات اليقظ سوء الفهم.' },
      { german: 'Die Gäste hören dem Vortrag zu.', arabic: 'يستمع الضيوف إلى المحاضرة.' }
    ],
    question2: {
      questionGerman: 'Hört der Gast nicht zu?',
      questionArabic: 'هل لا يستمع الضيف؟',
      answerGerman: 'Doch, er hört genau zu.',
      answerArabic: 'بلى، إنه ينصت بدقة.'
    }
  },
  {
    id: 71,
    level: 'A1',
    german1: 'treten',
    arabic1: 'يخطو / يدخل',
    german2: 'zurücktreten',
    arabic2: 'يتراجع / يستقيل',
    sentences1: [
      { german: 'Wir treten ein.', arabic: 'نحن ندخل.' },
      { german: 'Die Gäste treten ein.', arabic: 'الضيوف يدخلون.' },
      { german: 'Er tritt vor.', arabic: 'هو يتقدم.' },
      { german: 'Die Gäste treten in den Saal.', arabic: 'يدخل الضيوف إلى القاعة.' },
      { german: 'Bitte treten Sie einen Schritt vor.', arabic: 'يرجى التقدم خطوة إلى الأمام.' }
    ],
    question1: {
      questionGerman: 'Tritt der Leiter ans Pult?',
      questionArabic: 'هل يتقدم المدير إلى المنصة؟',
      answerGerman: 'Nein, er tritt vom Amt zurück.',
      answerArabic: 'لا، بل يستقيل من منصبه.'
    },
    sentences2: [
      { german: 'Er tritt zurück.', arabic: 'هو يستقيل.' },
      { german: 'Der Minister tritt zurück.', arabic: 'الوزير يستقيل.' },
      { german: 'Wir treten zurück.', arabic: 'نحن نتراجع.' },
      { german: 'Der Minister trat nach der Kritik zurück.', arabic: 'استقال الوزير بعد الانتقادات.' },
      { german: 'Bei Gefahr tritt man zurück.', arabic: 'عند الخطر يتراجع المرء.' }
    ],
    question2: {
      questionGerman: 'Tritt die Gruppe zurück?',
      questionArabic: 'هل تتراجع المجموعة؟',
      answerGerman: 'Nein, sie tritt geschlossen an.',
      answerArabic: 'لا، تتقدم مجتمعة.'
    }
  },
  {
    id: 72,
    level: 'A1',
    german1: 'treiben',
    arabic1: 'يمارس (رياضة)',
    german2: 'ruhen',
    arabic2: 'يستريح',
    sentences1: [
      { german: 'Ich treibe Sport.', arabic: 'أنا أمارس الرياضة.' },
      { german: 'Viele treiben Sport.', arabic: 'كثيرون يمارسون الرياضة.' },
      { german: 'Er treibt Jogging.', arabic: 'هو يمارس الركض.' },
      { german: 'Viele treiben dreimal die Woche Sport.', arabic: 'يمارس كثيرون الرياضة ثلاث مرات أسبوعياً.' },
      { german: 'Regelmäßiges Sporttreiben stärkt das Herz.', arabic: 'تقوّي ممارسة الرياضة المنتظمة القلب.' }
    ],
    question1: {
      questionGerman: 'Treiben alle heute Sport?',
      questionArabic: 'هل يمارس الجميع الرياضة اليوم؟',
      answerGerman: 'Nein, einige ruhen sich aus.',
      answerArabic: 'لا، يستريح بعضهم.'
    },
    sentences2: [
      { german: 'Wir ruhen uns aus.', arabic: 'نحن نستريح.' },
      { german: 'Die Arbeit ruht.', arabic: 'العمل متوقف للراحة.' },
      { german: 'Er ruht.', arabic: 'هو يستريح.' },
      { german: 'Nach der Tour ruhen die Wanderer.', arabic: 'يستريح المتنزهون بعد الجولة.' },
      { german: 'Ruhen hilft der Erholung.', arabic: 'تساعد الراحة على الاستشفاء.' }
    ],
    question2: {
      questionGerman: 'Ruht das System nachts?',
      questionArabic: 'هل يستريح النظام ليلاً؟',
      answerGerman: 'Nein, es treibt Updates voran.',
      answerArabic: 'لا، يدفع التحديثات قدماً.'
    }
  },
  {
    id: 73,
    level: 'A1',
    german1: 'glauben',
    arabic1: 'يعتقد / يصدق',
    german2: 'zweifeln',
    arabic2: 'يشك',
    sentences1: [
      { german: 'Ich glaube das.', arabic: 'أنا أصدق هذا.' },
      { german: 'Viele glauben.', arabic: 'كثيرون يعتقدون.' },
      { german: 'Er glaubt uns.', arabic: 'هو يصدقنا.' },
      { german: 'Viele glauben an den Erfolg des Plans.', arabic: 'يعتقد كثيرون بنجاح الخطة.' },
      { german: 'Glauben ohne Beweise reicht nicht.', arabic: 'لا يكفي الاعتقاد من دون أدلة.' }
    ],
    question1: {
      questionGerman: 'Glauben alle der Meldung?',
      questionArabic: 'هل يصدق الجميع الخبر؟',
      answerGerman: 'Nein, manche zweifeln daran.',
      answerArabic: 'لا، يشك بعضهم فيه.'
    },
    sentences2: [
      { german: 'Ich zweifle.', arabic: 'أنا أشك.' },
      { german: 'Experten zweifeln.', arabic: 'الخبراء يشككون.' },
      { german: 'Keiner zweifelt.', arabic: 'لا أحد يشك.' },
      { german: 'Experten zweifeln an der Prognose.', arabic: 'يشك الخبراء في التوقعات.' },
      { german: 'Zweifeln gehört zur Wissenschaft.', arabic: 'يُعد الشك جزءاً من العلم.' }
    ],
    question2: {
      questionGerman: 'Zweifelt das Team am Ziel?',
      questionArabic: 'هل يشك الفريق في الهدف؟',
      answerGerman: 'Nein, es glaubt an das Ergebnis.',
      answerArabic: 'لا، يؤمن بالنتيجة.'
    }
  },
  {
    id: 74,
    level: 'A1',
    german1: 'hoffen',
    arabic1: 'يأمل',
    german2: 'befürchten',
    arabic2: 'يخشى / يخاف',
    sentences1: [
      { german: 'Wir hoffen.', arabic: 'نحن نأمل.' },
      { german: 'Alle hoffen.', arabic: 'الجميع يأملون.' },
      { german: 'Sie hofft.', arabic: 'هي تأمل.' },
      { german: 'Alle hoffen auf besseres Wetter.', arabic: 'يأمل الجميع في طقس أفضل.' },
      { german: 'Hoffen allein ersetzt kein Handeln.', arabic: 'لا يغني الأمل وحده عن العمل.' }
    ],
    question1: {
      questionGerman: 'Hoffen die Händler auf Ruhe?',
      questionArabic: 'هل يأمل التجار في الهدوء؟',
      answerGerman: 'Ja, doch sie befürchten Engpässe.',
      answerArabic: 'نعم، لكنهم يخشون نقص الإمدادات.'
    },
    sentences2: [
      { german: 'Niemand befürchtet das.', arabic: 'لا أحد يخشى ذلك.' },
      { german: 'Viele befürchten Stau.', arabic: 'كثيرون يخشون الازدحام.' },
      { german: 'Wir befürchten nichts.', arabic: 'نحن لا نخشى شيئاً.' },
      { german: 'Anwohner befürchten mehr Verkehr.', arabic: 'يخشى السكان زيادة الازدحام.' },
      { german: 'Befürchten lässt sich durch Planung mindern.', arabic: 'يمكن تقليل المخاوف بالتخطيط.' }
    ],
    question2: {
      questionGerman: 'Befürchtet das Team Verzögerung?',
      questionArabic: 'هل يخشى الفريق تأخيراً؟',
      answerGerman: 'Nein, es hofft auf Pünktlichkeit.',
      answerArabic: 'لا، يأمل في الالتزام بالموعد.'
    }
  },
  {
    id: 75,
    level: 'A1',
    german1: 'essen',
    arabic1: 'يأكل',
    german2: 'fasten',
    arabic2: 'يصوم',
    sentences1: [
      { german: 'Ich esse.', arabic: 'أنا آكل.' },
      { german: 'Die Familie isst.', arabic: 'العائلة تأكل.' },
      { german: 'Viele essen Brot.', arabic: 'كثيرون يأكلون خبزاً.' },
      { german: 'Die Familie isst zusammen zu Abend.', arabic: 'تتناول العائلة العشاء معاً.' },
      { german: 'Bewusstes Essen fördert die Gesundheit.', arabic: 'يعزز الأكل الواعي الصحة.' }
    ],
    question1: {
      questionGerman: 'Essen die Gäste jetzt?',
      questionArabic: 'هل يأكل الضيوف الآن؟',
      answerGerman: 'Nein, einige fasten heute.',
      answerArabic: 'لا، يصوم بعضهم اليوم.'
    },
    sentences2: [
      { german: 'Ich faste.', arabic: 'أنا أصوم.' },
      { german: 'Viele fasten.', arabic: 'كثيرون يصومون.' },
      { german: 'Patienten fasten.', arabic: 'المرضى يصومون.' },
      { german: 'Vor der Untersuchung fasten Patienten.', arabic: 'يصوم المرضى قبل الفحص.' },
      { german: 'Fasten erfordert ausreichend Flüssigkeit.', arabic: 'يتطلب الصيام سوائل كافية.' }
    ],
    question2: {
      questionGerman: 'Fastet die Gruppe am Abend?',
      questionArabic: 'هل تصوم المجموعة في المساء؟',
      answerGerman: 'Nein, danach essen sie gemeinsam.',
      answerArabic: 'لا، يأكلون معاً بعد ذلك.'
    }
  },
  {
    id: 76,
    level: 'A1',
    german1: 'trinken',
    arabic1: 'يشرب',
    german2: 'dürsten',
    arabic2: 'يعطش',
    sentences1: [
      { german: 'Ich trinke Wasser.', arabic: 'أنا أشرب ماءً.' },
      { german: 'Alle trinken Tee.', arabic: 'الجميع يشربون شاياً.' },
      { german: 'Er trinkt Kaffee.', arabic: 'هو يشرب قهوة.' },
      { german: 'Sportler trinken viel Wasser.', arabic: 'يشرب الرياضيون ماءً كثيراً.' },
      { german: 'Trinken schützt vor Müdigkeit.', arabic: 'يقي الشرب من التعب.' }
    ],
    question1: {
      questionGerman: 'Trinken die Läufer schon?',
      questionArabic: 'هل يشرب العدّاؤون بالفعل؟',
      answerGerman: 'Nein, noch dürsten sie im Ziel.',
      answerArabic: 'لا، ما زالوا يعطشون حتى الوصول.'
    },
    sentences2: [
      { german: 'Pflanzen dürsten.', arabic: 'النباتات تعطش.' },
      { german: 'Die Gruppe dürstet.', arabic: 'المجموعة تعطش.' },
      { german: 'Er dürstet.', arabic: 'هو يعطش.' },
      { german: 'Im Sommer dürsten Pflanzen schnell.', arabic: 'تعطش النباتات بسرعة في الصيف.' },
      { german: 'Dürsten zeigt den Bedarf an Wasser.', arabic: 'يدل العطش على الحاجة إلى الماء.' }
    ],
    question2: {
      questionGerman: 'Dürstet der Gast nach Wasser?',
      questionArabic: 'هل يعطش الضيف إلى الماء؟',
      answerGerman: 'Ja, er trinkt gleich ein Glas.',
      answerArabic: 'نعم، سيشرب كوباً فوراً.'
    }
  },
  {
    id: 77,
    level: 'A1',
    german1: 'kommen',
    arabic1: 'يصل',
    german2: 'abfahren',
    arabic2: 'يغادر / ينطلق',
    sentences1: [
      { german: 'Der Zug kommt.', arabic: 'القطار يصل.' },
      { german: 'Die Gäste kommen.', arabic: 'الضيوف يصلون.' },
      { german: 'Ich komme gleich.', arabic: 'أنا قادم حالاً.' },
      { german: 'Der Zug kommt um zehn an.', arabic: 'يصل القطار في العاشرة.' },
      { german: 'Pünktliches Kommen erleichtert den Plan.', arabic: 'يسهل الوصول في الموعد الخطة.' }
    ],
    question1: {
      questionGerman: 'Kommt der Bus noch am Gleis?',
      questionArabic: 'هل تصل الحافلة إلى الرصيف بعد؟',
      answerGerman: 'Nein, sie ist gerade abgefahren.',
      answerArabic: 'لا، لقد انطلقت للتو.'
    },
    sentences2: [
      { german: 'Die Fähre fährt ab.', arabic: 'العبارة تنطلق.' },
      { german: 'Der Zug fährt ab.', arabic: 'القطار ينطلق.' },
      { german: 'Der Bus fährt ab.', arabic: 'الحافلة تنطلق.' },
      { german: 'Nach dem Halt fährt der Zug ab.', arabic: 'ينطلق القطار بعد التوقف.' },
      { german: 'Vor dem Abfahren prüfen alle Tickets.', arabic: 'يفحص الجميع التذاكر قبل المغادرة.' }
    ],
    question2: {
      questionGerman: 'Fährt der Flug früh ab?',
      questionArabic: 'هل تغادر الرحلة مبكراً؟',
      answerGerman: 'Nein, die Passagiere kommen erst an.',
      answerArabic: 'لا، المسافرون يصلون أولاً.'
    }
  },
  {
    id: 78,
    level: 'A1',
    german1: 'Sonne',
    arabic1: 'شمس',
    german2: 'Mond',
    arabic2: 'قمر',
    sentences1: [
      { german: 'Das ist die Sonne.', arabic: 'هذه الشمس.' },
      { german: 'Die Sonne scheint.', arabic: 'الشمس تشرق.' },
      { german: 'Die Sonne ist heiß.', arabic: 'الشمس حارة.' },
      { german: 'Die Sonne wärmt den Platz am Morgen.', arabic: 'تدفئ الشمس الساحة في الصباح.' },
      { german: 'Solarenergie nutzt die Sonne.', arabic: 'تستفيد الطاقة الشمسية من الشمس.' }
    ],
    question1: {
      questionGerman: 'Scheint die Sonne in der Nacht?',
      questionArabic: 'هل تشرق الشمس في الليل؟',
      answerGerman: 'Nein, am Himmel steht der Mond.',
      answerArabic: 'لا، في السماء يظهر القمر.'
    },
    sentences2: [
      { german: 'Das ist der Mond.', arabic: 'هذا القمر.' },
      { german: 'Der Mond leuchtet.', arabic: 'القمر يضيء.' },
      { german: 'Der Mond ist hell.', arabic: 'القمر مضيء.' },
      { german: 'Der Mond leuchtet über dem See.', arabic: 'يضيء القمر فوق البحيرة.' },
      { german: 'In klaren Nächten sieht man den Mond.', arabic: 'يُرى القمر في الليالي الصافية.' }
    ],
    question2: {
      questionGerman: 'Ist der Mond am Mittag sichtbar?',
      questionArabic: 'هل يظهر القمر في الظهيرة؟',
      answerGerman: 'Selten, meist dominiert die Sonne.',
      answerArabic: 'نادراً، فالشمس هي الغالبة.'
    }
  },
  {
    id: 79,
    level: 'A1',
    german1: 'Sommer',
    arabic1: 'صيف',
    german2: 'Winter',
    arabic2: 'شتاء',
    sentences1: [
      { german: 'Es ist Sommer.', arabic: 'إنه الصيف.' },
      { german: 'Der Sommer ist warm.', arabic: 'الصيف دافئ.' },
      { german: 'Der Sommer ist lang.', arabic: 'الصيف طويل.' },
      { german: 'Im Sommer sind die Tage lang.', arabic: 'في الصيف تكون الأيام طويلة.' },
      { german: 'Viele reisen im Sommer ans Meer.', arabic: 'يسافر كثيرون إلى البحر في الصيف.' }
    ],
    question1: {
      questionGerman: 'Herrscht im Dezember Sommer?',
      questionArabic: 'هل يسود الصيف في ديسمبر؟',
      answerGerman: 'Nein, dann beginnt der Winter.',
      answerArabic: 'لا، حينها يبدأ الشتاء.'
    },
    sentences2: [
      { german: 'Es ist Winter.', arabic: 'إنه الشتاء.' },
      { german: 'Der Winter ist kalt.', arabic: 'الشتاء بارد.' },
      { german: 'Der Winter kommt.', arabic: 'الشتاء قادم.' },
      { german: 'Im Winter schneit es in den Bergen.', arabic: 'في الشتاء يتساقط الثلج في الجبال.' },
      { german: 'Heizkosten steigen im Winter.', arabic: 'ترتفع تكاليف التدفئة في الشتاء.' }
    ],
    question2: {
      questionGerman: 'Ist der Winter hier trocken?',
      questionArabic: 'هل الشتاء هنا جاف؟',
      answerGerman: 'Manchmal, doch der Sommer ist wärmer.',
      answerArabic: 'أحياناً، لكن الصيف أدفأ.'
    }
  },
  {
    id: 80,
    level: 'A1',
    german1: 'Katze',
    arabic1: 'قطة',
    german2: 'Hund',
    arabic2: 'كلب',
    sentences1: [
      { german: 'Das ist eine Katze.', arabic: 'هذه قطة.' },
      { german: 'Die Katze schläft.', arabic: 'القطة تنام.' },
      { german: 'Die Katze ist klein.', arabic: 'القطة صغيرة.' },
      { german: 'Die Katze schläft auf dem Sofa.', arabic: 'تنام القطة على الأريكة.' },
      { german: 'Eine Katze fängt Mäuse im Hof.', arabic: 'تصطاد القطة الفئران في الفناء.' }
    ],
    question1: {
      questionGerman: 'Bellte die Katze vor dem Tor?',
      questionArabic: 'هل نبحت القطة أمام البوابة؟',
      answerGerman: 'Nein, das war der Hund.',
      answerArabic: 'لا، كان ذلك الكلب.'
    },
    sentences2: [
      { german: 'Das ist ein Hund.', arabic: 'هذا كلب.' },
      { german: 'Der Hund bellt.', arabic: 'الكلب ينبح.' },
      { german: 'Der Hund wartet.', arabic: 'الكلب ينتظر.' },
      { german: 'Der Hund braucht täglichen Auslauf.', arabic: 'يحتاج الكلب إلى نزهة يومية.' },
      { german: 'Hunde begleiten oft Blinde.', arabic: 'يرافق الكلاب المكفوفين غالباً.' }
    ],
    question2: {
      questionGerman: 'Ist der Hund im Haus erlaubt?',
      questionArabic: 'هل يُسمح للكلب داخل المنزل؟',
      answerGerman: 'Ja, ebenso wie die Katze.',
      answerArabic: 'نعم، وكذلك القطة.'
    }
  },
  {
    id: 81,
    level: 'A1',
    german1: 'Auto',
    arabic1: 'سيارة',
    german2: 'Fahrrad',
    arabic2: 'دراجة',
    sentences1: [
      { german: 'Das ist ein Auto.', arabic: 'هذه سيارة.' },
      { german: 'Das Auto ist neu.', arabic: 'السيارة جديدة.' },
      { german: 'Das Auto fährt.', arabic: 'السيارة تسير.' },
      { german: 'Das Auto steht in der Garage.', arabic: 'تقف السيارة في المرآب.' },
      { german: 'Viele fahren mit dem Auto zur Arbeit.', arabic: 'يذهب كثيرون إلى العمل بالسيارة.' }
    ],
    question1: {
      questionGerman: 'Fährt er mit dem Auto zum Park?',
      questionArabic: 'هل يذهب بالسيارة إلى الحديقة؟',
      answerGerman: 'Nein, er nimmt das Fahrrad.',
      answerArabic: 'لا، يأخذ الدراجة.'
    },
    sentences2: [
      { german: 'Das ist ein Fahrrad.', arabic: 'هذه دراجة.' },
      { german: 'Das Fahrrad ist schnell.', arabic: 'الدراجة سريعة.' },
      { german: 'Er fährt Fahrrad.', arabic: 'هو يركب الدراجة.' },
      { german: 'Das Fahrrad passt auf den Radweg.', arabic: 'تسير الدراجة على مسار الدراجات.' },
      { german: 'Ein Fahrrad braucht Licht am Abend.', arabic: 'تحتاج الدراجة إلى إضاءة في المساء.' }
    ],
    question2: {
      questionGerman: 'Parkt das Fahrrad im Hof?',
      questionArabic: 'هل تقف الدراجة في الفناء؟',
      answerGerman: 'Ja, und das Auto steht draußen.',
      answerArabic: 'نعم، والسيارة تقف في الخارج.'
    }
  },
  {
    id: 82,
    level: 'A1',
    german1: 'Wasser',
    arabic1: 'ماء',
    german2: 'Feuer',
    arabic2: 'نار',
    sentences1: [
      { german: 'Das ist Wasser.', arabic: 'هذا ماء.' },
      { german: 'Das Wasser ist kalt.', arabic: 'الماء بارد.' },
      { german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' },
      { german: 'Sauberes Wasser ist lebenswichtig.', arabic: 'الماء النظيف ضروري للحياة.' },
      { german: 'Auf dem Tisch steht eine Flasche Wasser.', arabic: 'توجد على الطاولة زجاجة ماء.' }
    ],
    question1: {
      questionGerman: 'Löscht Wasser das Feuer?',
      questionArabic: 'هل يطفئ الماء النار؟',
      answerGerman: 'Ja, in den meisten Fällen.',
      answerArabic: 'نعم، في أغلب الحالات.'
    },
    sentences2: [
      { german: 'Das ist Feuer.', arabic: 'هذه نار.' },
      { german: 'Das Feuer ist heiß.', arabic: 'النار حارة.' },
      { german: 'Das Feuer brennt.', arabic: 'النار مشتعلة.' },
      { german: 'Das Feuer wärmte die Hütte.', arabic: 'أدفأت النار الكوخ.' },
      { german: 'Offenes Feuer ist im Wald verboten.', arabic: 'تُمنع النار المكشوفة في الغابة.' }
    ],
    question2: {
      questionGerman: 'Ist das Feuer noch an?',
      questionArabic: 'هل لا تزال النار مشتعلة؟',
      answerGerman: 'Nein, Wasser hat es gelöscht.',
      answerArabic: 'لا، لقد أطفأها الماء.'
    }
  },
  {
    id: 83,
    level: 'A1',
    german1: 'Haus',
    arabic1: 'منزل',
    german2: 'Straße',
    arabic2: 'شارع',
    sentences1: [
      { german: 'Das ist ein Haus.', arabic: 'هذا منزل.' },
      { german: 'Das Haus ist groß.', arabic: 'المنزل كبير.' },
      { german: 'Das Haus ist alt.', arabic: 'المنزل قديم.' },
      { german: 'Das Haus hat einen kleinen Hof.', arabic: 'يضم المنزل فناءً صغيراً.' },
      { german: 'Nach der Arbeit gehen alle nach Haus.', arabic: 'يذهب الجميع إلى المنزل بعد العمل.' }
    ],
    question1: {
      questionGerman: 'Steht der Bus im Haus?',
      questionArabic: 'هل تقف الحافلة داخل المنزل؟',
      answerGerman: 'Nein, sie hält auf der Straße.',
      answerArabic: 'لا، تقف في الشارع.'
    },
    sentences2: [
      { german: 'Das ist eine Straße.', arabic: 'هذا شارع.' },
      { german: 'Die Straße ist breit.', arabic: 'الشارع عريض.' },
      { german: 'Die Straße ist lang.', arabic: 'الشارع طويل.' },
      { german: 'Die Straße führt direkt zum Bahnhof.', arabic: 'يؤدي الشارع مباشرة إلى المحطة.' },
      { german: 'Bäume säumen die breite Straße.', arabic: 'تظلل الأشجار الشارع العريض.' }
    ],
    question2: {
      questionGerman: 'Ist die Straße gesperrt?',
      questionArabic: 'هل الشارع مغلق؟',
      answerGerman: 'Nein, nur der Zugang zum Haus.',
      answerArabic: 'لا، بل المدخل إلى المنزل فقط.'
    }
  },
  {
    id: 84,
    level: 'A1',
    german1: 'Nord',
    arabic1: 'شمال',
    german2: 'Süd',
    arabic2: 'جنوب',
    sentences1: [
      { german: 'Das ist Nord.', arabic: 'هذا شمال.' },
      { german: 'Der Wind kommt aus Nord.', arabic: 'الرياح تأتي من الشمال.' },
      { german: 'Wir fahren nach Nord.', arabic: 'نحن نتجه شمالاً.' },
      { german: 'Der Wind weht heute aus Nord.', arabic: 'تهب الرياح اليوم من الشمال.' },
      { german: 'Im Nord des Landes liegt die Küste.', arabic: 'في شمال البلاد يقع الساحل.' }
    ],
    question1: {
      questionGerman: 'Liegt die Region im Nord?',
      questionArabic: 'هل تقع المنطقة في الشمال؟',
      answerGerman: 'Nein, sie liegt im Süd.',
      answerArabic: 'لا، تقع في الجنوب.'
    },
    sentences2: [
      { german: 'Das ist Süd.', arabic: 'هذا جنوب.' },
      { german: 'Der Zug fährt nach Süd.', arabic: 'القطار يتجه جنوباً.' },
      { german: 'Im Süd ist es warm.', arabic: 'في الجنوب الجو دافئ.' },
      { german: 'Im Süd ist es oft wärmer.', arabic: 'في الجنوب يكون الجو أدفأ غالباً.' },
      { german: 'Süd und Nord verbinden die Strecke.', arabic: 'يربط الجنوب والشمال المسار.' }
    ],
    question2: {
      questionGerman: 'Fährt die Linie nach Süd?',
      questionArabic: 'هل يتجه الخط نحو الجنوب؟',
      answerGerman: 'Nein, sie kehrt nach Nord um.',
      answerArabic: 'لا، يعود نحو الشمال.'
    }
  },
  {
    id: 85,
    level: 'A1',
    german1: 'Ost',
    arabic1: 'شرق',
    german2: 'West',
    arabic2: 'غرب',
    sentences1: [
      { german: 'Das ist Ost.', arabic: 'هذا شرق.' },
      { german: 'Die Sonne geht im Ost auf.', arabic: 'الشمس تشرق في الشرق.' },
      { german: 'Die Route geht nach Ost.', arabic: 'المسار يتجه شرقاً.' },
      { german: 'Im Ost liegt der alte Hafen.', arabic: 'في الشرق يقع الميناء القديم.' },
      { german: 'Die Straße verläuft nach Ost.', arabic: 'يمتد الشارع نحو الشرق.' }
    ],
    question1: {
      questionGerman: 'Geht die Sonne im Ost unter?',
      questionArabic: 'هل تغرب الشمس في الشرق؟',
      answerGerman: 'Nein, sie geht im West unter.',
      answerArabic: 'لا، تغرب في الغرب.'
    },
    sentences2: [
      { german: 'Das ist West.', arabic: 'هذا غرب.' },
      { german: 'Der Wind kommt aus West.', arabic: 'الرياح تأتي من الغرب.' },
      { german: 'Im West liegt die Strecke.', arabic: 'في الغرب يقع المسار.' },
      { german: 'Im West beginnt die neue Strecke.', arabic: 'في الغرب يبدأ المسار الجديد.' },
      { german: 'West und Ost treffen im Zentrum.', arabic: 'يلتقي الغرب والشرق في المركز.' }
    ],
    question2: {
      questionGerman: 'Liegt der Park im West?',
      questionArabic: 'هل تقع الحديقة في الغرب؟',
      answerGerman: 'Nein, er liegt im Ost.',
      answerArabic: 'لا، تقع في الشرق.'
    }
  },
  {
    id: 86,
    level: 'A1',
    german1: 'arbeiten',
    arabic1: 'يعمل',
    german2: 'ausruhen',
    arabic2: 'يستريح / يأخذ قسطاً من الراحة',
    sentences1: [
      { german: 'Ich arbeite.', arabic: 'أنا أعمل.' },
      { german: 'Er arbeitet viel.', arabic: 'هو يعمل كثيراً.' },
      { german: 'Das Team arbeitet.', arabic: 'الفريق يعمل.' },
      { german: 'Viele arbeiten im Homeoffice.', arabic: 'يعمل كثيرون عن بُعد من المنزل.' },
      { german: 'Arbeiten am Morgen fällt leichter.', arabic: 'يسهل العمل في الصباح.' }
    ],
    question1: {
      questionGerman: 'Arbeiten alle am Sonntag?',
      questionArabic: 'هل يعمل الجميع يوم الأحد؟',
      answerGerman: 'Nein, die meisten ruhen sich aus.',
      answerArabic: 'لا، معظمهم يستريحون.'
    },
    sentences2: [
      { german: 'Ich ruhe mich aus.', arabic: 'أنا أستريح.' },
      { german: 'Wir ruhen uns aus.', arabic: 'نحن نستريح.' },
      { german: 'Er ruht sich aus.', arabic: 'هو يستريح.' },
      { german: 'Nach der Schicht ruht man sich aus.', arabic: 'بعد المناوبة يأخذ المرء قسطاً من الراحة.' },
      { german: 'Kurzes Ausruhen stärkt den Fokus.', arabic: 'يقوّي الاسترخاء القصير التركيز.' }
    ],
    question2: {
      questionGerman: 'Ruht sich der Fahrer aus?',
      questionArabic: 'هل يستريح السائق؟',
      answerGerman: 'Nein, er arbeitet noch eine Stunde.',
      answerArabic: 'لا، يعمل ساعة أخرى.'
    }
  },
  {
    id: 87,
    level: 'A1',
    german1: 'oben',
    arabic1: 'في الأعلى',
    german2: 'unten',
    arabic2: 'في الأسفل',
    sentences1: [
      { german: 'Das Paket ist oben.', arabic: 'الطرد في الأعلى.' },
      { german: 'Oben ist es ruhig.', arabic: 'في الأعلى الجو هادئ.' },
      { german: 'Der Ordner liegt oben.', arabic: 'الملف في الأعلى.' },
      { german: 'Oben im Regal stehen Ordner.', arabic: 'في الأعلى على الرف تقف ملفات.' },
      { german: 'Der Ausgang liegt oben auf der Treppe.', arabic: 'يقع المخرج في أعلى الدرج.' }
    ],
    question1: {
      questionGerman: 'Liegt das Paket oben?',
      questionArabic: 'هل يقع الطرد في الأعلى؟',
      answerGerman: 'Nein, es steht unten.',
      answerArabic: 'لا، يقف في الأسفل.'
    },
    sentences2: [
      { german: 'Der Wagen ist unten.', arabic: 'السيارة في الأسفل.' },
      { german: 'Unten ist es kühl.', arabic: 'في الأسفل الجو بارد.' },
      { german: 'Die Halle liegt unten.', arabic: 'القاعة في الأسفل.' },
      { german: 'Unten im Haus befindet sich die Halle.', arabic: 'في أسفل المنزل تقع القاعة.' },
      { german: 'Unten auf der Seite steht die Fußnote.', arabic: 'في أسفل الصفحة يرد الهامش.' }
    ],
    question2: {
      questionGerman: 'Steht der Wagen unten?',
      questionArabic: 'هل تقف السيارة في الأسفل؟',
      answerGerman: 'Ja, und das Büro liegt oben.',
      answerArabic: 'نعم، والمكتب يقع في الأعلى.'
    }
  },
  {
    id: 88,
    level: 'A1',
    german1: 'vorn',
    arabic1: 'في الأمام',
    german2: 'hinten',
    arabic2: 'في الخلف',
    sentences1: [
      { german: 'Der Gast sitzt vorn.', arabic: 'الضيف يجلس في الأمام.' },
      { german: 'Vorn ist Platz.', arabic: 'في الأمام يوجد مكان.' },
      { german: 'Der Eingang ist vorn.', arabic: 'المدخل في الأمام.' },
      { german: 'Vorn im Saal sitzen die Gäste.', arabic: 'في مقدمة القاعة يجلس الضيوف.' },
      { german: 'Der Eingang liegt vorn an der Ecke.', arabic: 'يقع المدخل في الأمام عند الزاوية.' }
    ],
    question1: {
      questionGerman: 'Steht das Gepäck vorn?',
      questionArabic: 'هل تقف الأمتعة في الأمام؟',
      answerGerman: 'Nein, es liegt hinten.',
      answerArabic: 'لا، تقع في الخلف.'
    },
    sentences2: [
      { german: 'Das Gepäck ist hinten.', arabic: 'الأمتعة في الخلف.' },
      { german: 'Hinten sind Plätze.', arabic: 'في الخلف توجد مقاعد.' },
      { german: 'Er sitzt hinten.', arabic: 'هو يجلس في الخلف.' },
      { german: 'Hinten im Bus gibt es freie Plätze.', arabic: 'في مؤخرة الحافلة توجد مقاعد شاغرة.' },
      { german: 'Hinten auf dem Blatt steht die Summe.', arabic: 'في ظهر الورقة يرد المجموع.' }
    ],
    question2: {
      questionGerman: 'Sitzt der Gast hinten?',
      questionArabic: 'هل يجلس الضيف في الخلف؟',
      answerGerman: 'Nein, er sitzt vorn.',
      answerArabic: 'لا، يجلس في الأمام.'
    }
  },
  {
    id: 89,
    level: 'A1',
    german1: 'links',
    arabic1: 'يساراً',
    german2: 'rechts',
    arabic2: 'يميناً',
    sentences1: [
      { german: 'Die Bank ist links.', arabic: 'البنك يساراً.' },
      { german: 'Geh links.', arabic: 'اذهب يساراً.' },
      { german: 'Links ist der Weg.', arabic: 'الطريق يساراً.' },
      { german: 'Links an der Kreuzung steht die Bank.', arabic: 'يساراً عند التقاطع يقع البنك.' },
      { german: 'Bitte biegen Sie links ab.', arabic: 'يرجى الانعطاف يساراً.' }
    ],
    question1: {
      questionGerman: 'Liegt der Ausgang links?',
      questionArabic: 'هل يقع المخرج يساراً؟',
      answerGerman: 'Nein, er liegt rechts.',
      answerArabic: 'لا، يقع يميناً.'
    },
    sentences2: [
      { german: 'Der Park ist rechts.', arabic: 'الحديقة يميناً.' },
      { german: 'Geh rechts.', arabic: 'اذهب يميناً.' },
      { german: 'Rechts ist die Tür.', arabic: 'الباب يميناً.' },
      { german: 'Rechts am Weg beginnt der Park.', arabic: 'يميناً على الطريق تبدأ الحديقة.' },
      { german: 'Nach dem Kreis geht es rechts.', arabic: 'بعد الدوار يكون الاتجاه يميناً.' }
    ],
    question2: {
      questionGerman: 'Ist die Tür rechts?',
      questionArabic: 'هل الباب يميناً؟',
      answerGerman: 'Nein, sie befindet sich links.',
      answerArabic: 'لا، يقع يساراً.'
    }
  },
  {
    id: 90,
    level: 'A1',
    german1: 'hier',
    arabic1: 'هنا',
    german2: 'da / dort',
    arabic2: 'هناك',
    sentences1: [
      { german: 'Ich bin hier.', arabic: 'أنا هنا.' },
      { german: 'Hier ist der Empfang.', arabic: 'الاستقبال هنا.' },
      { german: 'Hier passt es.', arabic: 'هذا مناسب هنا.' },
      { german: 'Hier beginnt der geführte Rundgang.', arabic: 'هنا تبدأ الجولة الإرشادية.' },
      { german: 'Hier ist der Empfang rund um die Uhr.', arabic: 'هنا يعمل الاستقبال على مدار الساعة.' }
    ],
    question1: {
      questionGerman: 'Liegt der Schalter hier?',
      questionArabic: 'هل يقع الشباك هنا؟',
      answerGerman: 'Nein, er steht dort am Ende.',
      answerArabic: 'لا، يقف هناك في النهاية.'
    },
    sentences2: [
      { german: 'Der Zug ist dort.', arabic: 'القطار هناك.' },
      { german: 'Da ist der Eingang.', arabic: 'المدخل هناك.' },
      { german: 'Dort ist Schatten.', arabic: 'الظل هناك.' },
      { german: 'Dort hinten hält der Regionalzug.', arabic: 'هناك في الخلف يتوقف القطار الإقليمي.' },
      { german: 'Da drüben öffnet der neue Eingang.', arabic: 'هناك في الجانب الآخر يُفتح المدخل الجديد.' }
    ],
    question2: {
      questionGerman: 'Wartet der Bus dort?',
      questionArabic: 'هل تنتظر الحافلة هناك؟',
      answerGerman: 'Nein, sie hält genau hier.',
      answerArabic: 'لا، تقف هنا تحديداً.'
    }
  },
  {
    id: 91,
    level: 'A1',
    german1: 'Freund',
    arabic1: 'صديق',
    german2: 'Feind',
    arabic2: 'عدو',
    sentences1: [
      { german: 'Das ist ein Freund.', arabic: 'هذا صديق.' },
      { german: 'Der Freund hilft.', arabic: 'الصديق يساعد.' },
      { german: 'Er ist mein Freund.', arabic: 'هو صديقي.' },
      { german: 'Ein guter Freund hilft in der Not.', arabic: 'يساعد الصديق الجيد في الشدة.' },
      { german: 'Freundschaft braucht Ehrlichkeit.', arabic: 'تحتاج الصداقة إلى الصدق.' }
    ],
    question1: {
      questionGerman: 'Ist Geduld ein Feind des Erfolgs?',
      questionArabic: 'هل الصبر عدو للنجاح؟',
      answerGerman: 'Nein, sie ist eher ein Freund.',
      answerArabic: 'لا، بل هو أقرب إلى الصديق.'
    },
    sentences2: [
      { german: 'Das ist ein Feind.', arabic: 'هذا عدو.' },
      { german: 'Zeitdruck ist ein Feind.', arabic: 'ضغط الوقت عدو.' },
      { german: 'Regeln verhindern Feinde.', arabic: 'القواعد تمنع العداء.' },
      { german: 'Zeitdruck wird oft zum Feind der Qualität.', arabic: 'غالباً ما يصبح ضغط الوقت عدواً للجودة.' },
      { german: 'Klare Regeln verhindern Konflikte.', arabic: 'تمنع القواعد الواضحة النزاعات.' }
    ],
    question2: {
      questionGerman: 'Ist Übung der Feind der Routine?',
      questionArabic: 'هل التدريب عدو الروتين؟',
      answerGerman: 'Ja, sie löst starre Muster.',
      answerArabic: 'نعم، يكسر الأنماط الجامدة.'
    }
  },
  {
    id: 92,
    level: 'A1',
    german1: 'Himmel',
    arabic1: 'سماء',
    german2: 'Erde',
    arabic2: 'أرض',
    sentences1: [
      { german: 'Das ist der Himmel.', arabic: 'هذه السماء.' },
      { german: 'Der Himmel ist blau.', arabic: 'السماء زرقاء.' },
      { german: 'Der Himmel ist klar.', arabic: 'السماء صافية.' },
      { german: 'Der Himmel ist heute klar und blau.', arabic: 'السماء اليوم صافية وزرقاء.' },
      { german: 'Dunkle Wolken füllen den Himmel.', arabic: 'تملأ الغيوم الداكنة السماء.' }
    ],
    question1: {
      questionGerman: 'Steht der Turm am Himmel?',
      questionArabic: 'هل يقف البرج في السماء؟',
      answerGerman: 'Nein, sein Fundament ruht auf der Erde.',
      answerArabic: 'لا، أساسه مستقر على الأرض.'
    },
    sentences2: [
      { german: 'Das ist die Erde.', arabic: 'هذه الأرض.' },
      { german: 'Die Erde ist trocken.', arabic: 'الأرض جافة.' },
      { german: 'Regen fällt auf die Erde.', arabic: 'المطر يسقط على الأرض.' },
      { german: 'Die Erde braucht saubere Böden.', arabic: 'تحتاج الأرض إلى تربة نظيفة.' },
      { german: 'Auf der Erde leben Milliarden.', arabic: 'يعيش على الأرض مليارات البشر.' }
    ],
    question2: {
      questionGerman: 'Fällt der Regen auf die Erde?',
      questionArabic: 'هل يسقط المطر على الأرض؟',
      answerGerman: 'Ja, er kommt aus dem Himmel.',
      answerArabic: 'نعم، يأتي من السماء.'
    }
  },
  {
    id: 93,
    level: 'A1',
    german1: 'Morgen',
    arabic1: 'صباح',
    german2: 'Abend',
    arabic2: 'مساء',
    sentences1: [
      { german: 'Es ist Morgen.', arabic: 'إنه الصباح.' },
      { german: 'Der Morgen ist kühl.', arabic: 'الصباح بارد.' },
      { german: 'Am Morgen arbeite ich.', arabic: 'في الصباح أعمل.' },
      { german: 'Am Morgen beginnt die Arbeit frisch.', arabic: 'في الصباح يبدأ العمل بنشاط.' },
      { german: 'Viele lesen am Morgen Zeitung.', arabic: 'يقرأ كثيرون الصحيفة في الصباح.' }
    ],
    question1: {
      questionGerman: 'Findet das Konzert am Morgen statt?',
      questionArabic: 'هل يقام الحفل في الصباح؟',
      answerGerman: 'Nein, es beginnt am Abend.',
      answerArabic: 'لا، يبدأ في المساء.'
    },
    sentences2: [
      { german: 'Es ist Abend.', arabic: 'إنه المساء.' },
      { german: 'Der Abend ist ruhig.', arabic: 'المساء هادئ.' },
      { german: 'Am Abend komme ich.', arabic: 'في المساء آتي.' },
      { german: 'Am Abend kehrt Ruhe in die Gasse.', arabic: 'في المساء يسود الهدوء الزقاق.' },
      { german: 'Abends leuchten die Laternen.', arabic: 'تضيء المصابيح مساءً.' }
    ],
    question2: {
      questionGerman: 'Schließt das Café am Abend?',
      questionArabic: 'هل يغلق المقهى في المساء؟',
      answerGerman: 'Ja, nach dem Frühstück am Morgen bleibt es auf.',
      answerArabic: 'نعم، بعد أن يكون مفتوحاً في الصباح.'
    }
  },
  {
    id: 94,
    level: 'A1',
    german1: 'Licht',
    arabic1: 'ضوء',
    german2: 'Schatten',
    arabic2: 'ظل',
    sentences1: [
      { german: 'Das ist Licht.', arabic: 'هذا ضوء.' },
      { german: 'Das Licht ist hell.', arabic: 'الضوء ساطع.' },
      { german: 'Das Licht geht an.', arabic: 'الضوء يُضاء.' },
      { german: 'Helles Licht erleichtert das Lesen.', arabic: 'يسهل الضوء الساطع القراءة.' },
      { german: 'Natürliches Licht spart Strom.', arabic: 'يوفر الضوء الطبيعي الكهرباء.' }
    ],
    question1: {
      questionGerman: 'Liegt die Bank im Licht?',
      questionArabic: 'هل يقع المقعد في الضوء؟',
      answerGerman: 'Nein, sie steht im Schatten.',
      answerArabic: 'لا، يقع في الظل.'
    },
    sentences2: [
      { german: 'Das ist Schatten.', arabic: 'هذا ظل.' },
      { german: 'Der Schatten ist kühl.', arabic: 'الظل بارد.' },
      { german: 'Der Schatten ist kurz.', arabic: 'الظل قصير.' },
      { german: 'Im Schatten der Bäume ist es kühl.', arabic: 'في ظل الأشجار يكون الجو بارداً.' },
      { german: 'Schatten schützt vor starker Sonne.', arabic: 'يقي الظل من الشمس القوية.' }
    ],
    question2: {
      questionGerman: 'Fällt Schatten auf den Tisch?',
      questionArabic: 'هل يقع ظل على الطاولة؟',
      answerGerman: 'Nein, direktes Licht trifft ihn.',
      answerArabic: 'لا، يصيبه ضوء مباشر.'
    }
  },
  {
    id: 95,
    level: 'A1',
    german1: 'minus',
    arabic1: 'ناقص / سالب',
    german2: 'plus',
    arabic2: 'زائد / موجب',
    sentences1: [
      { german: 'Der Wert ist minus.', arabic: 'القيمة سالبة.' },
      { german: 'Zehn minus vier.', arabic: 'عشرة ناقص أربعة.' },
      { german: 'Es ist minus.', arabic: 'إنه سالب.' },
      { german: 'Im Januar liegen die Werte oft minus.', arabic: 'في يناير تكون القيم سالبة غالباً.' },
      { german: 'Ein Minus im Budget verlangt Sparen.', arabic: 'يتطلب العجز في الميزانية توفيراً.' }
    ],
    question1: {
      questionGerman: 'Zeigt das Konto minus?',
      questionArabic: 'هل يظهر الحساب سالباً؟',
      answerGerman: 'Nein, es steht im plus.',
      answerArabic: 'لا، يظهر موجباً.'
    },
    sentences2: [
      { german: 'Der Wert ist plus.', arabic: 'القيمة موجبة.' },
      { german: 'Acht plus zwei.', arabic: 'ثمانية زائد اثنين.' },
      { german: 'Es ist plus.', arabic: 'إنه موجب.' },
      { german: 'Ein Plus an Erfahrung hilft allen.', arabic: 'تفيد الزيادة في الخبرة الجميع.' },
      { german: 'Der Saldo weist ein plus aus.', arabic: 'يُظهر الرصيد فائضاً موجباً.' }
    ],
    question2: {
      questionGerman: 'Ist der Wert plus?',
      questionArabic: 'هل القيمة موجبة؟',
      answerGerman: 'Nein, sie liegt im minus.',
      answerArabic: 'لا، تقع في السالب.'
    }
  },
  {
    id: 96,
    level: 'A1',
    german1: 'gestern',
    arabic1: 'أمس',
    german2: 'morgen',
    arabic2: 'غداً',
    sentences1: [
      { german: 'Es war gestern.', arabic: 'كان ذلك أمس.' },
      { german: 'Gestern regnete es.', arabic: 'أمطرت أمس.' },
      { german: 'Ich kam gestern.', arabic: 'أتيت أمس.' },
      { german: 'Gestern fand die Besprechung statt.', arabic: 'عُقد الاجتماع أمس.' },
      { german: 'Die Daten von gestern sind gesichert.', arabic: 'بيانات الأمس محفوظة.' }
    ],
    question1: {
      questionGerman: 'War die Prüfung gestern?',
      questionArabic: 'هل كان الامتحان أمس؟',
      answerGerman: 'Nein, sie findet morgen statt.',
      answerArabic: 'لا، يُعقد غداً.'
    },
    sentences2: [
      { german: 'Es ist morgen.', arabic: 'إنه غداً.' },
      { german: 'Morgen komme ich.', arabic: 'غداً آتي.' },
      { german: 'Morgen ist es sonnig.', arabic: 'غداً الجو مشمس.' },
      { german: 'Morgen startet die neue Lieferung.', arabic: 'تبدأ الشحنة الجديدة غداً.' },
      { german: 'Auf morgen verschieben wir den Test.', arabic: 'نؤجل الاختبار إلى الغد.' }
    ],
    question2: {
      questionGerman: 'Kommt der Bericht morgen?',
      questionArabic: 'هل يصل التقرير غداً؟',
      answerGerman: 'Nein, er kam schon gestern.',
      answerArabic: 'لا، لقد وصل أمس.'
    }
  },
  {
    id: 97,
    level: 'A1',
    german1: 'gesund',
    arabic1: 'صحي',
    german2: 'ungesund',
    arabic2: 'غير صحي',
    sentences1: [
      { german: 'Das ist gesund.', arabic: 'هذا صحي.' },
      { german: 'Gemüse ist gesund.', arabic: 'الخضار صحية.' },
      { german: 'Schlaf ist gesund.', arabic: 'النوم صحي.' },
      { german: 'Frisches Gemüse ist gesund.', arabic: 'الخضار الطازجة صحية.' },
      { german: 'Gesunde Gewohnheiten wirken langfristig.', arabic: 'تؤثر العادات الصحية على المدى الطويل.' }
    ],
    question1: {
      questionGerman: 'Ist Fastfood in Mengen gesund?',
      questionArabic: 'هل الوجبات السريعة بكثرة صحية؟',
      answerGerman: 'Nein, das gilt als ungesund.',
      answerArabic: 'لا، يُعد ذلك غير صحي.'
    },
    sentences2: [
      { german: 'Das ist ungesund.', arabic: 'هذا غير صحي.' },
      { german: 'Zucker ist ungesund.', arabic: 'السكر غير صحي.' },
      { german: 'Rauch ist ungesund.', arabic: 'الدخان غير صحي.' },
      { german: 'Zu viel Zucker ist ungesund.', arabic: 'الإفراط في السكر غير صحي.' },
      { german: 'Ungesunde Luft belastet die Atemwege.', arabic: 'يرهق الهواء غير الصحي الجهاز التنفسي.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan ungesund?',
      questionArabic: 'هل الخطة غير صحية؟',
      answerGerman: 'Nein, sie ist sehr gesund.',
      answerArabic: 'لا، إنها صحية جداً.'
    }
  },
  {
    id: 98,
    level: 'A1',
    german1: 'viel',
    arabic1: 'كثير',
    german2: 'wenig',
    arabic2: 'قليل',
    sentences1: [
      { german: 'Das ist viel.', arabic: 'هذا كثير.' },
      { german: 'Ich habe viel Zeit.', arabic: 'لدي وقت كثير.' },
      { german: 'Hier ist viel Verkehr.', arabic: 'هنا حركة مرور كثيرة.' },
      { german: 'Viel Übung bringt Sicherheit.', arabic: 'يجلب التدريب الكثير الثقة.' },
      { german: 'Der Bericht enthält viele Details.', arabic: 'يتضمن التقرير تفاصيل كثيرة.' }
    ],
    question1: {
      questionGerman: 'Ist noch viel Zeit übrig?',
      questionArabic: 'هل بقي وقت كثير؟',
      answerGerman: 'Nein, nur noch wenig.',
      answerArabic: 'لا، لم يبقَ سوى القليل.'
    },
    sentences2: [
      { german: 'Das ist wenig.', arabic: 'هذا قليل.' },
      { german: 'Ich habe wenig Zeit.', arabic: 'لدي وقت قليل.' },
      { german: 'Hier ist wenig Wasser.', arabic: 'هنا ماء قليل.' },
      { german: 'Wenig Schlaf mindert die Leistung.', arabic: 'يقلل النوم القليل الأداء.' },
      { german: 'Mit wenig Aufwand gelingt der Start.', arabic: 'تنجح البداية بجهد قليل.' }
    ],
    question2: {
      questionGerman: 'Braucht das Gerät wenig Strom?',
      questionArabic: 'هل يحتاج الجهاز إلى كهرباء قليلة؟',
      answerGerman: 'Ja, im Gegensatz zu alten Modellen mit viel.',
      answerArabic: 'نعم، بخلاف الطرازات القديمة ذات الاستهلاك الكثير.'
    }
  },
  {
    id: 99,
    level: 'A1',
    german1: 'mehr',
    arabic1: 'أكثر',
    german2: 'weniger',
    arabic2: 'أقل',
    sentences1: [
      { german: 'Ich brauche mehr.', arabic: 'أنا أحتاج أكثر.' },
      { german: 'Mehr Zeit hilft.', arabic: 'وقت أكثر يفيد.' },
      { german: 'Das ist mehr.', arabic: 'هذا أكثر.' },
      { german: 'Das Team braucht mehr Zeit für den Test.', arabic: 'يحتاج الفريق إلى وقت أكثر للاختبار.' },
      { german: 'Mehr Transparenz stärkt das Vertrauen.', arabic: 'تقوّي الشفافية الأكثر الثقة.' }
    ],
    question1: {
      questionGerman: 'Entstehen mehr Fehler als früher?',
      questionArabic: 'هل تظهر أخطاء أكثر من ذي قبل؟',
      answerGerman: 'Nein, jetzt sind es weniger.',
      answerArabic: 'لا، أصبحت الآن أقل.'
    },
    sentences2: [
      { german: 'Das ist weniger.', arabic: 'هذا أقل.' },
      { german: 'Weniger Lärm hilft.', arabic: 'ضوضاء أقل تفيد.' },
      { german: 'Wir brauchen weniger.', arabic: 'نحن نحتاج أقل.' },
      { german: 'Die neue Anlage verbraucht weniger.', arabic: 'تستهلك المنظومة الجديدة أقل.' },
      { german: 'Mit weniger Schritten klappt der Ablauf.', arabic: 'ينجح الإجراء بخطوات أقل.' }
    ],
    question2: {
      questionGerman: 'Bleiben weniger Fragen offen?',
      questionArabic: 'هل تبقى أسئلة أقل بلا إجابة؟',
      answerGerman: 'Ja, und wir klären noch mehr.',
      answerArabic: 'نعم، ونوضح المزيد كذلك.'
    }
  },
  {
    id: 100,
    level: 'A1',
    german1: 'ganz',
    arabic1: 'كامل / كلياً',
    german2: 'halb',
    arabic2: 'نصف',
    sentences1: [
      { german: 'Das ist ganz.', arabic: 'هذا كامل.' },
      { german: 'Der Akku ist ganz voll.', arabic: 'البطارية ممتلئة بالكامل.' },
      { german: 'Der Tag ist ganz ruhig.', arabic: 'اليوم هادئ بالكامل.' },
      { german: 'Das ganze Team nahm an der Sitzung teil.', arabic: 'شارك الفريق بأكمله في الجلسة.' },
      { german: 'Den ganzen Tag lief die Anlage ruhig.', arabic: 'عملت المنظومة بهدوء طوال اليوم.' }
    ],
    question1: {
      questionGerman: 'Ist die Flasche ganz voll?',
      questionArabic: 'هل الزجاجة ممتلئة بالكامل؟',
      answerGerman: 'Nein, sie ist nur halb voll.',
      answerArabic: 'لا، هي نصف ممتلئة فقط.'
    },
    sentences2: [
      { german: 'Das ist halb.', arabic: 'هذا نصف.' },
      { german: 'Die Flasche ist halb voll.', arabic: 'الزجاجة نصف ممتلئة.' },
      { german: 'Der Weg ist halb.', arabic: 'الطريق في منتصفه.' },
      { german: 'Nach einer halben Stunde beginnt der Vortrag.', arabic: 'بعد نصف ساعة تبدأ المحاضرة.' },
      { german: 'Halbe Lösungen helfen selten.', arabic: 'نادراً ما تفيد الحلول الناقصة.' }
    ],
    question2: {
      questionGerman: 'Ist der Bericht nur halb fertig?',
      questionArabic: 'هل التقرير جاهز إلى نصفه فقط؟',
      answerGerman: 'Nein, er ist schon ganz fertig.',
      answerArabic: 'لا، لقد أصبح جاهزاً بالكامل.'
    }
  },
  {
    id: 621,
    level: 'A1',
    german1: 'schön',
    arabic1: 'جميل',
    german2: 'hässlich',
    arabic2: 'قبيح',
    sentences1: [
      { german: 'Das Wetter heute ist sehr schön.', arabic: 'الطقس اليوم جميل جداً.' },
      { german: 'Sie hat eine schöne Wohnung.', arabic: 'لديها شقة جميلة.' },
      { german: 'Ein schönes Bild hängt an der Wand.', arabic: 'لوحة جميلة معلقة على الحائط.' }
    ],
    question1: {
      questionGerman: 'Ist das Gebäude schön?',
      questionArabic: 'هل المبنى جميل؟',
      answerGerman: 'Nein, es sieht ziemlich hässlich aus.',
      answerArabic: 'لا، يبدو قبيحاً إلى حد ما.'
    },
    sentences2: [
      { german: 'Der alte Zaun wirkt hässlich.', arabic: 'يبدو السياج القديم قبيحاً.' },
      { german: 'Hässliche Flecken lassen sich entfernen.', arabic: 'يمكن إزالة البقع القبيحة.' },
      { german: 'Niemand mag hässliche Kommentare.', arabic: 'لا أحد يحب التعليقات القبيحة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Fassade hässlich?',
      questionArabic: 'هل تبقى الواجهة قبيحة؟',
      answerGerman: 'Nein, nach dem Streichen wird sie schön.',
      answerArabic: 'لا، بعد الدهان تصبح جميلة.'
    }
  },
  {
    id: 622,
    level: 'A1',
    german1: 'sauber',
    arabic1: 'نظيف',
    german2: 'schmutzig',
    arabic2: 'متسخ',
    sentences1: [
      { german: 'Die Küche ist nach dem Kochen sauber.', arabic: 'المطبخ نظيف بعد الطبخ.' },
      { german: 'Saubere Hände sind wichtig.', arabic: 'الأيدي النظيفة مهمة.' },
      { german: 'Das Zimmer sieht sauber aus.', arabic: 'الغرفة تبدو نظيفة.' }
    ],
    question1: {
      questionGerman: 'Ist dein Auto sauber?',
      questionArabic: 'هل سيارتك نظيفة؟',
      answerGerman: 'Nein, nach dem Regen ist sie schmutzig.',
      answerArabic: 'لا، بعد المطر أصبحت متسخة.'
    },
    sentences2: [
      { german: 'Schmutzige Schuhe bleiben vor der Tür.', arabic: 'الأحذية المتسخة تبقى خارج الباب.' },
      { german: 'Er wäscht die schmutzige Jacke.', arabic: 'هو يغسل الجاكيت المتسخ.' },
      { german: 'Schmutziges Wasser darf man nicht trinken.', arabic: 'لا يجوز شرب الماء المتسخ.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Boden schmutzig?',
      questionArabic: 'هل تبقى الأرضية متسخة؟',
      answerGerman: 'Nein, wir machen ihn gleich sauber.',
      answerArabic: 'لا، سننظفها حالاً.'
    }
  },
  {
    id: 623,
    level: 'A1',
    german1: 'einfach',
    arabic1: 'سهل / بسيط',
    german2: 'schwierig',
    arabic2: 'صعب للغاية',
    sentences1: [
      { german: 'Die Aufgabe ist heute einfach.', arabic: 'المهمة اليوم بسيطة.' },
      { german: 'Ein einfacher Plan hilft am Anfang.', arabic: 'الخطة البسيطة تساعد في البداية.' },
      { german: 'Das Rezept klingt ganz einfach.', arabic: 'الوصفة تبدو سهلة تماماً.' }
    ],
    question1: {
      questionGerman: 'Ist die Prüfung einfach?',
      questionArabic: 'هل الامتحان سهل؟',
      answerGerman: 'Nein, der letzte Teil ist schwierig.',
      answerArabic: 'لا، الجزء الأخير صعب.'
    },
    sentences2: [
      { german: 'Schwierige Wörter üben wir laut.', arabic: 'نتدرب على الكلمات الصعبة بصوت عالٍ.' },
      { german: 'Die Lage ist gerade schwierig.', arabic: 'الوضع صعب حالياً.' },
      { german: 'Schwierige Fragen brauchen Ruhe.', arabic: 'الأسئلة الصعبة تحتاج إلى هدوء.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Text schwierig?',
      questionArabic: 'هل يبقى النص صعباً؟',
      answerGerman: 'Nein, mit Übung wird er einfach.',
      answerArabic: 'لا، بالتدريب يصبح سهلاً.'
    }
  },
  {
    id: 624,
    level: 'A1',
    german1: 'gesund',
    arabic1: 'صحي / سليم',
    german2: 'ungesund',
    arabic2: 'غير صحي',
    sentences1: [
      { german: 'Frisches Gemüse ist sehr gesund.', arabic: 'الخضار الطازجة صحية جداً.' },
      { german: 'Er fühlt sich wieder gesund.', arabic: 'يشعر أنه بصحة جيدة مجدداً.' },
      { german: 'Gesunder Schlaf stärkt den Körper.', arabic: 'النوم الصحي يقوي الجسم.' }
    ],
    question1: {
      questionGerman: 'Ist Fast Food jeden Tag gesund?',
      questionArabic: 'هل الوجبات السريعة كل يوم صحية؟',
      answerGerman: 'Nein, das ist ungesund.',
      answerArabic: 'لا، هذا غير صحي.'
    },
    sentences2: [
      { german: 'Zu viel Zucker ist ungesund.', arabic: 'السكر الزائد غير صحي.' },
      { german: 'Ungesunde Gewohnheiten ändern wir.', arabic: 'نحن نغير العادات غير الصحية.' },
      { german: 'Die Luft hier wirkt ungesund.', arabic: 'الهواء هنا يبدو غير صحي.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Plan ungesund?',
      questionArabic: 'هل تبقى الخطة غير صحية؟',
      answerGerman: 'Nein, wir essen jetzt gesünder.',
      answerArabic: 'لا، نأكل الآن بشكل أصح.'
    }
  },
  {
    id: 666,
    level: 'A1',
    german1: 'frei',
    arabic1: 'متاح / حر',
    german2: 'besetzt',
    arabic2: 'مشغول',
    sentences1: [
      { german: 'Ist dieser Platz noch frei?', arabic: 'هل هذا المقعد ما زال شاغراً؟' },
      { german: 'Am Freitag habe ich frei.', arabic: 'يوم الجمعة عندي إجازة.' },
      { german: 'Ein freier Tisch steht am Fenster.', arabic: 'طاولة شاغرة تقف عند النافذة.' }
    ],
    question1: {
      questionGerman: 'Ist das Zimmer frei?',
      questionArabic: 'هل الغرفة متاحة؟',
      answerGerman: 'Nein, sie ist schon besetzt.',
      answerArabic: 'لا، مشغولة بالفعل.'
    },
    sentences2: [
      { german: 'Die Leitung ist gerade besetzt.', arabic: 'الخط مشغول حالياً.' },
      { german: 'Alle Plätze sind besetzt.', arabic: 'كل المقاعد مشغولة.' },
      { german: 'Das Bad ist besetzt.', arabic: 'الحمام مشغول.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Tisch besetzt?',
      questionArabic: 'هل تبقى الطاولة مشغولة؟',
      answerGerman: 'Nein, in zehn Minuten ist er frei.',
      answerArabic: 'لا، بعد عشر دقائق تصبح متاحة.'
    }
  },
  {
    id: 667,
    level: 'A1',
    german1: 'geöffnet',
    arabic1: 'مفتوح',
    german2: 'geschlossen',
    arabic2: 'مغلق',
    sentences1: [
      { german: 'Das Geschäft ist heute geöffnet.', arabic: 'المحل مفتوح اليوم.' },
      { german: 'Die Tür steht geöffnet.', arabic: 'الباب مفتوح.' },
      { german: 'Geöffnete Fenster bringen Luft.', arabic: 'النوافذ المفتوحة تجلب الهواء.' }
    ],
    question1: {
      questionGerman: 'Ist die Bank geöffnet?',
      questionArabic: 'هل البنك مفتوح؟',
      answerGerman: 'Nein, am Sonntag ist sie geschlossen.',
      answerArabic: 'لا، يوم الأحد مغلق.'
    },
    sentences2: [
      { german: 'Die Praxis bleibt heute geschlossen.', arabic: 'العيادة تبقى مغلقة اليوم.' },
      { german: 'Geschlossene Läden haben Schilder.', arabic: 'المحلات المغلقة عليها لافتات.' },
      { german: 'Das Fenster ist geschlossen.', arabic: 'النافذة مغلقة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Laden geschlossen?',
      questionArabic: 'هل يبقى المحل مغلقاً؟',
      answerGerman: 'Nein, um neun wird er geöffnet.',
      answerArabic: 'لا، في التاسعة يُفتح.'
    }
  },
  {
    id: 668,
    level: 'A1',
    german1: 'früh',
    arabic1: 'مبكر',
    german2: 'spät',
    arabic2: 'متأخر',
    sentences1: [
      { german: 'Ich stehe morgens früh auf.', arabic: 'أستيقظ صباحاً مبكراً.' },
      { german: 'Der frühe Zug ist leer.', arabic: 'القطار المبكر فارغ.' },
      { german: 'Wir kommen früh an.', arabic: 'نصل مبكراً.' }
    ],
    question1: {
      questionGerman: 'Ist es noch früh?',
      questionArabic: 'هل الوقت ما زال مبكراً؟',
      answerGerman: 'Nein, schon ziemlich spät.',
      answerArabic: 'لا، متأخر إلى حد ما.'
    },
    sentences2: [
      { german: 'Heute Abend wird es spät.', arabic: 'هذا المساء سيصبح متأخراً.' },
      { german: 'Der späte Bus fährt um elf.', arabic: 'الحافلة المتأخرة تتحرك في الحادية عشرة.' },
      { german: 'Entschuldige, ich bin spät.', arabic: 'عذراً، أنا متأخر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Termin spät?',
      questionArabic: 'هل يبقى الموعد متأخراً؟',
      answerGerman: 'Nein, wir legen ihn früh.',
      answerArabic: 'لا، نجعله مبكراً.'
    }
  },
  {
    id: 669,
    level: 'A1',
    german1: 'fremd',
    arabic1: 'غريب / أجنبي',
    german2: 'vertraut',
    arabic2: 'مألوف / قريب',
    sentences1: [
      { german: 'Die Stadt ist mir noch fremd.', arabic: 'المدينة ما زالت غريبة عليّ.' },
      { german: 'Fremde Wörter notiere ich.', arabic: 'أدوّن الكلمات الغريبة.' },
      { german: 'Ein fremder Gast klingelt.', arabic: 'ضيف غريب يرن الجرس.' }
    ],
    question1: {
      questionGerman: 'Ist der Name fremd?',
      questionArabic: 'هل الاسم غريب؟',
      answerGerman: 'Nein, er klingt sehr vertraut.',
      answerArabic: 'لا، يبدو مألوفاً جداً.'
    },
    sentences2: [
      { german: 'Vertraute Stimmen beruhigen.', arabic: 'الأصوات المألوفة تهدئ.' },
      { german: 'Das Lied ist mir vertraut.', arabic: 'الأغنية مألوفة لي.' },
      { german: 'Vertraute Orte helfen beim Start.', arabic: 'الأماكن المألوفة تساعد في البداية.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Weg vertraut?',
      questionArabic: 'هل يبقى الطريق مألوفاً؟',
      answerGerman: 'Nein, im Umbau wirkt er fremd.',
      answerArabic: 'لا، أثناء التعديل يبدو غريباً.'
    }
  },
  {
    id: 670,
    level: 'A1',
    german1: 'privat',
    arabic1: 'خاص',
    german2: 'öffentlich',
    arabic2: 'عام',
    sentences1: [
      { german: 'Das ist ein privates Gespräch.', arabic: 'هذا حديث خاص.' },
      { german: 'Privat arbeite ich lieber ruhig.', arabic: 'على المستوى الخاص أفضل العمل بهدوء.' },
      { german: 'Private Daten schützen wir.', arabic: 'نحمي البيانات الخاصة.' }
    ],
    question1: {
      questionGerman: 'Ist der Park privat?',
      questionArabic: 'هل الحديقة خاصة؟',
      answerGerman: 'Nein, sie ist öffentlich.',
      answerArabic: 'لا، عامة.'
    },
    sentences2: [
      { german: 'Öffentliche Verkehrsmittel sind praktisch.', arabic: 'المواصلات العامة عملية.' },
      { german: 'Der Platz ist öffentlich.', arabic: 'الساحة عامة.' },
      { german: 'Öffentliche Infos stehen online.', arabic: 'المعلومات العامة متاحة أونلاين.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Bereich öffentlich?',
      questionArabic: 'هل يبقى القسم عاماً؟',
      answerGerman: 'Nein, abends ist er privat.',
      answerArabic: 'لا، مساءً يكون خاصاً.'
    }
  },
  {
    id: 671,
    level: 'A1',
    german1: 'normal',
    arabic1: 'عادي / طبيعي',
    german2: 'seltsam',
    arabic2: 'عجيب / غريب الأطوار',
    sentences1: [
      { german: 'Das ist ein normaler Tag.', arabic: 'هذا يوم عادي.' },
      { german: 'Der Preis wirkt normal.', arabic: 'السعر يبدو طبيعياً.' },
      { german: 'Normale Zeiten stehen im Plan.', arabic: 'الأوقات العادية مكتوبة في الجدول.' }
    ],
    question1: {
      questionGerman: 'Klingt die Nachricht normal?',
      questionArabic: 'هل تبدو الرسالة عادية؟',
      answerGerman: 'Nein, sie ist ziemlich seltsam.',
      answerArabic: 'لا، غريبة إلى حد ما.'
    },
    sentences2: [
      { german: 'Seltsame Geräusche wecken uns.', arabic: 'الأصوات العجيبة توقظنا.' },
      { german: 'Die Idee war seltsam.', arabic: 'الفكرة كانت عجيبة.' },
      { german: 'Seltsame Fehler prüfen wir.', arabic: 'نفحص الأخطاء الغريبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Ergebnis seltsam?',
      questionArabic: 'هل تبقى النتيجة غريبة؟',
      answerGerman: 'Nein, nach Neustart ist es normal.',
      answerArabic: 'لا، بعد إعادة التشغيل تصبح طبيعية.'
    }
  },
  {
    id: 672,
    level: 'A1',
    german1: 'perfekt',
    arabic1: 'مثالي',
    german2: 'schrecklich',
    arabic2: 'فظيع / سيئ للغاية',
    sentences1: [
      { german: 'Das Timing ist perfekt.', arabic: 'التوقيت مثالي.' },
      { german: 'Perfekte Notizen sparen Zeit.', arabic: 'الملاحظات المثالية توفر الوقت.' },
      { german: 'Der Kaffee schmeckt perfekt.', arabic: 'القهوة مذاقها مثالي.' }
    ],
    question1: {
      questionGerman: 'War das Wetter perfekt?',
      questionArabic: 'هل كان الطقس مثالياً؟',
      answerGerman: 'Nein, der Sturm war schrecklich.',
      answerArabic: 'لا، العاصفة كانت فظيعة.'
    },
    sentences2: [
      { german: 'Schreckliche Kopfschmerzen nerven.', arabic: 'الصداع الفظيع يزعج.' },
      { german: 'Der Lärm war schrecklich.', arabic: 'الضجيج كان فظيعاً.' },
      { german: 'Schreckliche Nachrichten hören wir ungern.', arabic: 'لا نحب سماع الأخبار الفظيعة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Lage schrecklich?',
      questionArabic: 'هل يبقى الوضع فظيعاً؟',
      answerGerman: 'Nein, morgen wird es perfekt.',
      answerArabic: 'لا، غداً يصبح مثالياً.'
    }
  },
  {
    id: 673,
    level: 'A1',
    german1: 'wunderbar',
    arabic1: 'رائع',
    german2: 'furchtbar',
    arabic2: 'مريع / كريه',
    sentences1: [
      { german: 'Wir hatten einen wunderbaren Tag.', arabic: 'قضينا يوماً رائعاً.' },
      { german: 'Wunderbare Musik läuft leise.', arabic: 'موسيقى رائعة تعمل بهدوء.' },
      { german: 'Die Aussicht ist wunderbar.', arabic: 'الإطلالة رائعة.' }
    ],
    question1: {
      questionGerman: 'War der Film wunderbar?',
      questionArabic: 'هل كان الفيلم رائعاً؟',
      answerGerman: 'Nein, der Ton war furchtbar.',
      answerArabic: 'لا، الصوت كان مريعاً.'
    },
    sentences2: [
      { german: 'Furchtbare Staus kosten Stunden.', arabic: 'الازدحامات المريعة تكلف ساعات.' },
      { german: 'Das Wetter ist furchtbar.', arabic: 'الطقس مريع.' },
      { german: 'Furchtbare Fehler vermeiden wir.', arabic: 'نتجنب الأخطاء المريعة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Geruch furchtbar?',
      questionArabic: 'هل تبقى الرائحة كريهة؟',
      answerGerman: 'Nein, nach Lüften ist sie wunderbar.',
      answerArabic: 'لا، بعد التهوية تصبح رائعة.'
    }
  },
  {
    id: 674,
    level: 'A1',
    german1: 'lang',
    arabic1: 'طويل',
    german2: 'kurz',
    arabic2: 'قصير',
    sentences1: [
      { german: 'Der Weg ist heute lang.', arabic: 'الطريق اليوم طويل.' },
      { german: 'Lange Listen brauchen Struktur.', arabic: 'القوائم الطويلة تحتاج تنظيماً.' },
      { german: 'Wir warten schon lang.', arabic: 'ننتظر منذ وقت طويل.' }
    ],
    question1: {
      questionGerman: 'Ist die Pause lang?',
      questionArabic: 'هل الاستراحة طويلة؟',
      answerGerman: 'Nein, nur fünf Minuten kurz.',
      answerArabic: 'لا، قصيرة خمس دقائق فقط.'
    },
    sentences2: [
      { german: 'Kurze Sätze sind leicht.', arabic: 'الجمل القصيرة سهلة.' },
      { german: 'Der Text ist kurz.', arabic: 'النص قصير.' },
      { german: 'Kurze Wege sparen Zeit.', arabic: 'المسافات القصيرة توفر الوقت.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Film kurz?',
      questionArabic: 'هل يبقى الفيلم قصيراً؟',
      answerGerman: 'Nein, die Version ist lang.',
      answerArabic: 'لا، النسخة طويلة.'
    }
  },
  {
    id: 675,
    level: 'A1',
    german1: 'hoch',
    arabic1: 'مرتفع / عالٍ',
    german2: 'niedrig',
    arabic2: 'منخفض',
    sentences1: [
      { german: 'Die Berge hier sind hoch.', arabic: 'الجبال هنا عالية.' },
      { german: 'Hohe Kosten belasten.', arabic: 'التكاليف العالية تثقل.' },
      { german: 'Das Regal ist zu hoch.', arabic: 'الرف عالٍ جداً.' }
    ],
    question1: {
      questionGerman: 'Ist die Miete hoch?',
      questionArabic: 'هل الإيجار مرتفع؟',
      answerGerman: 'Nein, sie ist niedrig.',
      answerArabic: 'لا، منخفض.'
    },
    sentences2: [
      { german: 'Niedrige Preise ziehen Kunden an.', arabic: 'الأسعار المنخفضة تجذب العملاء.' },
      { german: 'Die Temperatur ist niedrig.', arabic: 'درجة الحرارة منخفضة.' },
      { german: 'Niedrige Risiken helfen.', arabic: 'المخاطر المنخفضة تساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Stand niedrig?',
      questionArabic: 'هل يبقى المستوى منخفضاً؟',
      answerGerman: 'Nein, im Sommer wird er hoch.',
      answerArabic: 'لا، في الصيف يصبح مرتفعاً.'
    }
  },
  {
    id: 676,
    level: 'A1',
    german1: 'breit',
    arabic1: 'عريض',
    german2: 'schmal',
    arabic2: 'ضيق',
    sentences1: [
      { german: 'Die Straße ist sehr breit.', arabic: 'الشارع عريض جداً.' },
      { german: 'Breite Tische bieten Platz.', arabic: 'الطاولات العريضة توفر مساحة.' },
      { german: 'Er hat breite Schultern.', arabic: 'لديه كتفان عريضان.' }
    ],
    question1: {
      questionGerman: 'Ist der Flur breit?',
      questionArabic: 'هل الممر عريض؟',
      answerGerman: 'Nein, er ist schmal.',
      answerArabic: 'لا، ضيق.'
    },
    sentences2: [
      { german: 'Schmale Gassen sind typisch.', arabic: 'الأزقة الضيقة مألوفة.' },
      { german: 'Der Streifen ist schmal.', arabic: 'الشريط ضيق.' },
      { german: 'Schmale Ränder sparen Platz.', arabic: 'الهوامش الضيقة توفر مساحة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Weg schmal?',
      questionArabic: 'هل يبقى الطريق ضيقاً؟',
      answerGerman: 'Nein, nach Ausbau ist er breit.',
      answerArabic: 'لا، بعد التوسعة يصبح عريضاً.'
    }
  },
  {
    id: 677,
    level: 'A1',
    german1: 'dick',
    arabic1: 'سميك',
    german2: 'dünn',
    arabic2: 'رقيق / نحيف',
    sentences1: [
      { german: 'Das Buch ist sehr dick.', arabic: 'الكتاب سميك جداً.' },
      { german: 'Dicke Jacken wärmen gut.', arabic: 'السترات السميكة تدفئ جيداً.' },
      { german: 'Die Wand ist dick.', arabic: 'الجدار سميك.' }
    ],
    question1: {
      questionGerman: 'Ist das Papier dick?',
      questionArabic: 'هل الورق سميك؟',
      answerGerman: 'Nein, es ist dünn.',
      answerArabic: 'لا، رقيق.'
    },
    sentences2: [
      { german: 'Dünne Seiten reißen leicht.', arabic: 'الصفحات الرقيقة تتمزق بسهولة.' },
      { german: 'Der Stoff ist dünn.', arabic: 'القماش رقيق.' },
      { german: 'Dünne Linien wirken fein.', arabic: 'الخطوط الرقيقة تبدو دقيقة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Schicht dünn?',
      questionArabic: 'هل تبقى الطبقة رقيقة؟',
      answerGerman: 'Nein, wir machen sie dick.',
      answerArabic: 'لا، نجعلها سميكة.'
    }
  },
  {
    id: 678,
    level: 'A1',
    german1: 'voll',
    arabic1: 'ممتلئ',
    german2: 'leer',
    arabic2: 'فارغ',
    sentences1: [
      { german: 'Der Bus ist morgens voll.', arabic: 'الحافلة ممتلئة صباحاً.' },
      { german: 'Mein Akku ist voll.', arabic: 'بطاريتي ممتلئة.' },
      { german: 'Volle Körbe sind schwer.', arabic: 'السلال الممتلئة ثقيلة.' }
    ],
    question1: {
      questionGerman: 'Ist die Flasche voll?',
      questionArabic: 'هل الزجاجة ممتلئة؟',
      answerGerman: 'Nein, sie ist leer.',
      answerArabic: 'لا، فارغة.'
    },
    sentences2: [
      { german: 'Leere Ordner löschen wir.', arabic: 'نحذف المجلدات الفارغة.' },
      { german: 'Der Raum ist leer.', arabic: 'الغرفة فارغة.' },
      { german: 'Leere Seiten füllen wir.', arabic: 'نملأ الصفحات الفارغة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Saal leer?',
      questionArabic: 'هل تبقى القاعة فارغة؟',
      answerGerman: 'Nein, gleich wird er voll.',
      answerArabic: 'لا، بعد قليل تمتلئ.'
    }
  },
  {
    id: 679,
    level: 'A1',
    german1: 'reich',
    arabic1: 'غني',
    german2: 'arm',
    arabic2: 'فقير',
    sentences1: [
      { german: 'Die Region ist reich an Kultur.', arabic: 'المنطقة غنية بالثقافة.' },
      { german: 'Reiche Daten helfen.', arabic: 'البيانات الغنية تساعد.' },
      { german: 'Er lebt reich an Erfahrung.', arabic: 'يعيش غنياً بالخبرة.' }
    ],
    question1: {
      questionGerman: 'Ist die Quelle reich an Details?',
      questionArabic: 'هل المصدر غني بالتفاصيل؟',
      answerGerman: 'Nein, der Entwurf ist arm daran.',
      answerArabic: 'لا، المسودة فقيرة فيها.'
    },
    sentences2: [
      { german: 'Arme Böden brauchen Pflege.', arabic: 'التربة الفقيرة تحتاج عناية.' },
      { german: 'Das Beispiel ist arm an Tiefe.', arabic: 'المثال فقير في العمق.' },
      { german: 'Arme Regionen fördern wir.', arabic: 'ندعم المناطق الفقيرة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Text arm an Infos?',
      questionArabic: 'هل يبقى النص فقيراً بالمعلومات؟',
      answerGerman: 'Nein, bald wird er reich.',
      answerArabic: 'لا، قريباً يصبح غنياً.'
    }
  },
  {
    id: 680,
    level: 'A1',
    german1: 'nass',
    arabic1: 'مبلل',
    german2: 'trocken',
    arabic2: 'جاف',
    sentences1: [
      { german: 'Die Straße ist nass.', arabic: 'الشارع مبلل.' },
      { german: 'Nasse Schuhe trocknen langsam.', arabic: 'الأحذية المبللة تجف ببطء.' },
      { german: 'Er kam nass nach Hause.', arabic: 'عاد إلى البيت مبللاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Wäsche nass?',
      questionArabic: 'هل الغسيل مبلل؟',
      answerGerman: 'Nein, schon trocken.',
      answerArabic: 'لا، جاف بالفعل.'
    },
    sentences2: [
      { german: 'Trockene Luft braucht Lüften.', arabic: 'الهواء الجاف يحتاج تهوية.' },
      { german: 'Der Boden ist trocken.', arabic: 'الأرضية جافة.' },
      { german: 'Trockene Notizen halten lange.', arabic: 'الملاحظات الجافة تدوم طويلاً.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Jacke trocken?',
      questionArabic: 'هل يبقى الجاكيت جافاً؟',
      answerGerman: 'Nein, im Regen wird sie nass.',
      answerArabic: 'لا، في المطر يصبح مبللاً.'
    }
  },
  {
    id: 681,
    level: 'A1',
    german1: 'hart',
    arabic1: 'قاسٍ / صلب',
    german2: 'weich',
    arabic2: 'لين / رطب',
    sentences1: [
      { german: 'Der Tisch ist hart.', arabic: 'الطاولة صلبة.' },
      { german: 'Harte Arbeit zahlt sich aus.', arabic: 'العمل الجاد يؤتي ثماره.' },
      { german: 'Das Brot ist hart.', arabic: 'الخبز قاسٍ.' }
    ],
    question1: {
      questionGerman: 'Ist das Kissen hart?',
      questionArabic: 'هل الوسادة قاسية؟',
      answerGerman: 'Nein, angenehm weich.',
      answerArabic: 'لا، لينة ومريحة.'
    },
    sentences2: [
      { german: 'Weiches Licht schont die Augen.', arabic: 'الضوء اللين يريح العينين.' },
      { german: 'Der Stoff ist weich.', arabic: 'القماش لين.' },
      { german: 'Weiche Übergänge wirken gut.', arabic: 'الانتقالات الناعمة تبدو جيدة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Butter weich?',
      questionArabic: 'هل تبقى الزبدة لينة؟',
      answerGerman: 'Nein, im Kühlschrank wird sie hart.',
      answerArabic: 'لا، في الثلاجة تصبح صلبة.'
    }
  },
  {
    id: 698,
    level: 'A1',
    german1: 'wichtig',
    arabic1: 'مهم',
    german2: 'unwichtig',
    arabic2: 'غير مهم',
    sentences1: [
      { german: 'Dieser Termin ist sehr wichtig.', arabic: 'هذا الموعد مهم جداً.' },
      { german: 'Wichtige Notizen speichere ich.', arabic: 'أحفظ الملاحظات المهمة.' },
      { german: 'Schlaf ist wichtig für uns.', arabic: 'النوم مهم لنا.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Punkt wichtig?',
      questionArabic: 'هل هذه النقطة مهمة؟',
      answerGerman: 'Nein, für heute ist er unwichtig.',
      answerArabic: 'لا، لليوم غير مهمة.'
    },
    sentences2: [
      { german: 'Unwichtige Details überspringen wir.', arabic: 'نتجاوز التفاصيل غير المهمة.' },
      { german: 'Der Kommentar war unwichtig.', arabic: 'التعليق كان غير مهم.' },
      { german: 'Unwichtige Mails löschen wir.', arabic: 'نحذف الرسائل غير المهمة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Frage unwichtig?',
      questionArabic: 'هل يبقى السؤال غير مهم؟',
      answerGerman: 'Nein, im Test wird sie wichtig.',
      answerArabic: 'لا، في الاختبار يصبح مهماً.'
    }
  },
  {
    id: 699,
    level: 'A1',
    german1: 'richtig',
    arabic1: 'صحيح',
    german2: 'falsch',
    arabic2: 'خاطئ',
    sentences1: [
      { german: 'Die Antwort ist richtig.', arabic: 'الإجابة صحيحة.' },
      { german: 'Richtige Daten helfen allen.', arabic: 'البيانات الصحيحة تساعد الجميع.' },
      { german: 'Wir nehmen den richtigen Weg.', arabic: 'نسلك الطريق الصحيح.' }
    ],
    question1: {
      questionGerman: 'Ist diese Zahl richtig?',
      questionArabic: 'هل هذا الرقم صحيح؟',
      answerGerman: 'Nein, sie ist falsch.',
      answerArabic: 'لا، خاطئ.'
    },
    sentences2: [
      { german: 'Falsche Links melden wir.', arabic: 'نبلّغ عن الروابط الخاطئة.' },
      { german: 'Der Satz war falsch.', arabic: 'الجملة كانت خاطئة.' },
      { german: 'Falsche Eingaben blockieren.', arabic: 'الإدخالات الخاطئة تمنع التقدم.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Kopie falsch?',
      questionArabic: 'هل تبقى النسخة خاطئة؟',
      answerGerman: 'Nein, nach Korrektur ist sie richtig.',
      answerArabic: 'لا، بعد التصحيح تصبح صحيحة.'
    }
  },
  {
    id: 700,
    level: 'A1',
    german1: 'teuer',
    arabic1: 'غالٍ',
    german2: 'billig',
    arabic2: 'رخيص',
    sentences1: [
      { german: 'Die Wohnung ist zu teuer.', arabic: 'الشقة غالية جداً.' },
      { german: 'Teure Geräte prüfen wir gut.', arabic: 'نفحص الأجهزة الغالية جيداً.' },
      { german: 'Der Kaffee war teuer.', arabic: 'القهوة كانت غالية.' }
    ],
    question1: {
      questionGerman: 'Ist das Ticket teuer?',
      questionArabic: 'هل التذكرة غالية؟',
      answerGerman: 'Nein, heute ist sie billig.',
      answerArabic: 'لا، اليوم رخيصة.'
    },
    sentences2: [
      { german: 'Billige Kabel halten oft kurz.', arabic: 'الكابلات الرخيصة غالباً لا تدوم.' },
      { german: 'Das Heft war billig.', arabic: 'الدفتر كان رخيصاً.' },
      { german: 'Billige Angebote vergleichen wir.', arabic: 'نقارن العروض الرخيصة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Preis billig?',
      questionArabic: 'هل يبقى السعر رخيصاً؟',
      answerGerman: 'Nein, nach Aktion wird er teuer.',
      answerArabic: 'لا، بعد العرض يصبح غالياً.'
    }
  },
  {
    id: 701,
    level: 'A1',
    german1: 'glücklich',
    arabic1: 'سعيد',
    german2: 'unglücklich',
    arabic2: 'تعيس / غير سعيد',
    sentences1: [
      { german: 'Sie ist heute sehr glücklich.', arabic: 'هي سعيدة جداً اليوم.' },
      { german: 'Glückliche Teams arbeiten gern.', arabic: 'الفرق السعيدة تعمل برغبة.' },
      { german: 'Ein glücklicher Moment bleibt.', arabic: 'اللحظة السعيدة تبقى.' }
    ],
    question1: {
      questionGerman: 'Ist er mit dem Ergebnis glücklich?',
      questionArabic: 'هل هو سعيد بالنتيجة؟',
      answerGerman: 'Nein, er wirkt unglücklich.',
      answerArabic: 'لا، يبدو غير سعيد.'
    },
    sentences2: [
      { german: 'Unglückliche Worte verletzen.', arabic: 'الكلمات غير الموفقة تجرح.' },
      { german: 'Der Start war unglücklich.', arabic: 'البداية كانت غير موفقة.' },
      { german: 'Unglückliche Zufälle passieren.', arabic: 'المصادفات السيئة تحدث.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Lage unglücklich?',
      questionArabic: 'هل يبقى الوضع غير سعيد؟',
      answerGerman: 'Nein, bald wird sie glücklich.',
      answerArabic: 'لا، قريباً تصبح سعيدة.'
    }
  },
  {
    id: 702,
    level: 'A1',
    german1: 'neu',
    arabic1: 'جديد',
    german2: 'gebraucht',
    arabic2: 'مستعمل',
    sentences1: [
      { german: 'Wir testen die neue Version.', arabic: 'نجرب النسخة الجديدة.' },
      { german: 'Neue Wörter üben wir laut.', arabic: 'نتدرب على الكلمات الجديدة بصوت عالٍ.' },
      { german: 'Das Handy ist neu.', arabic: 'الهاتف جديد.' }
    ],
    question1: {
      questionGerman: 'Ist das Fahrrad neu?',
      questionArabic: 'هل الدراجة جديدة؟',
      answerGerman: 'Nein, sie ist gebraucht.',
      answerArabic: 'لا، مستعملة.'
    },
    sentences2: [
      { german: 'Gebrauchte Bücher sind günstig.', arabic: 'الكتب المستعملة رخيصة.' },
      { german: 'Der Wagen ist gebraucht.', arabic: 'السيارة مستعملة.' },
      { german: 'Gebrauchte Teile prüfen wir.', arabic: 'نفحص القطع المستعملة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Schrank gebraucht?',
      questionArabic: 'هل تبقى الخزانة مستعملة؟',
      answerGerman: 'Nein, im Büro steht ein neuer.',
      answerArabic: 'لا، في المكتب توجد واحدة جديدة.'
    }
  },
  {
    id: 703,
    level: 'A1',
    german1: 'schwer',
    arabic1: 'ثقيل',
    german2: 'leicht',
    arabic2: 'خفيف',
    sentences1: [
      { german: 'Der Koffer ist sehr schwer.', arabic: 'الحقيبة ثقيلة جداً.' },
      { german: 'Schwere Pakete tragen wir.', arabic: 'نحمل الطرود الثقيلة.' },
      { german: 'Der Stein ist schwer.', arabic: 'الحجر ثقيل.' }
    ],
    question1: {
      questionGerman: 'Ist die Tasche schwer?',
      questionArabic: 'هل الحقيبة ثقيلة؟',
      answerGerman: 'Nein, sie ist leicht.',
      answerArabic: 'لا، خفيفة.'
    },
    sentences2: [
      { german: 'Leichte Jacken reichen im Frühling.', arabic: 'السترات الخفيفة تكفي في الربيع.' },
      { german: 'Der Rucksack ist leicht.', arabic: 'حقيبة الظهر خفيفة.' },
      { german: 'Leichte Schritte helfen.', arabic: 'الخطوات الخفيفة تساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Paket leicht?',
      questionArabic: 'هل يبقى الطرد خفيفاً؟',
      answerGerman: 'Nein, mit Büchern wird es schwer.',
      answerArabic: 'لا، مع الكتب يصبح ثقيلاً.'
    }
  },
  {
    id: 704,
    level: 'A1',
    german1: 'krank',
    arabic1: 'مريض',
    german2: 'fit',
    arabic2: 'لائق بدنياً / نشيط',
    sentences1: [
      { german: 'Er bleibt heute krank zu Hause.', arabic: 'يبقى اليوم في البيت مريضاً.' },
      { german: 'Kranke Kollegen entlasten wir.', arabic: 'نخفف عن الزملاء المرضى.' },
      { german: 'Sie fühlt sich krank.', arabic: 'تشعر أنها مريضة.' }
    ],
    question1: {
      questionGerman: 'Bist du noch krank?',
      questionArabic: 'هل ما زلت مريضاً؟',
      answerGerman: 'Nein, schon wieder fit.',
      answerArabic: 'لا، عدت لائقاً ونشيطاً.'
    },
    sentences2: [
      { german: 'Fitte Teams starten schnell.', arabic: 'الفرق النشيطة تبدأ سريعاً.' },
      { german: 'Ich bin morgens fit.', arabic: 'أكون نشيطاً في الصباح.' },
      { german: 'Fit bleiben lohnt sich.', arabic: 'البقاء لائقاً يستحق.' }
    ],
    question2: {
      questionGerman: 'Bleibt er fit?',
      questionArabic: 'هل يبقى نشيطاً؟',
      answerGerman: 'Nein, ohne Schlaf wird er krank.',
      answerArabic: 'لا، بدون نوم يمرض.'
    }
  },
  {
    id: 733,
    level: 'A1',
    german1: 'viel',
    arabic1: 'كثير',
    german2: 'wenig',
    arabic2: 'قليل',
    sentences1: [
      { german: 'Wir haben heute viel Zeit.', arabic: 'لدينا اليوم وقت كثير.' },
      { german: 'Viele Wörter sind leicht.', arabic: 'كلمات كثيرة سهلة.' },
      { german: 'Er trinkt viel Wasser.', arabic: 'يشرب ماءً كثيراً.' }
    ],
    question1: {
      questionGerman: 'Hast du viel Geld dabei?',
      questionArabic: 'هل معك مال كثير؟',
      answerGerman: 'Nein, nur wenig.',
      answerArabic: 'لا، قليل فقط.'
    },
    sentences2: [
      { german: 'Wenig Schlaf macht müde.', arabic: 'النوم القليل يسبب التعب.' },
      { german: 'Es gibt wenig Zucker im Tee.', arabic: 'يوجد سكر قليل في الشاي.' },
      { german: 'Wir machen wenig Fehler.', arabic: 'نرتكب أخطاءً قليلة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Zeit wenig?',
      questionArabic: 'هل يبقى الوقت قليلاً؟',
      answerGerman: 'Nein, später wird es viel.',
      answerArabic: 'لا، لاحقاً يصبح كثيراً.'
    }
  },
  {
    id: 734,
    level: 'A1',
    german1: 'nah',
    arabic1: 'قريب',
    german2: 'fern',
    arabic2: 'بعيد',
    sentences1: [
      { german: 'Der Bahnhof ist ganz nah.', arabic: 'المحطة قريبة جداً.' },
      { german: 'Nahe Ziele erreichen wir schnell.', arabic: 'الأهداف القريبة نصل إليها سريعاً.' },
      { german: 'Die Schule liegt nah.', arabic: 'المدرسة تقع قريباً.' }
    ],
    question1: {
      questionGerman: 'Ist das Ziel nah?',
      questionArabic: 'هل الهدف قريب؟',
      answerGerman: 'Nein, es liegt ziemlich fern.',
      answerArabic: 'لا، يقع بعيداً إلى حد ما.'
    },
    sentences2: [
      { german: 'Ferne Länder interessieren uns.', arabic: 'البلاد البعيدة تثير اهتمامنا.' },
      { german: 'Das Dorf ist fern.', arabic: 'القرية بعيدة.' },
      { german: 'Ferne Pläne warten noch.', arabic: 'الخطط البعيدة تنتظر بعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ort fern?',
      questionArabic: 'هل يبقى المكان بعيداً؟',
      answerGerman: 'Nein, mit Zug ist er nah.',
      answerArabic: 'لا، بالقطار يصبح قريباً.'
    }
  },
  {
    id: 735,
    level: 'A1',
    german1: 'sicher',
    arabic1: 'آمن / متأكد',
    german2: 'unsicher',
    arabic2: 'غير آمن / غير متأكد',
    sentences1: [
      { german: 'Der Weg ist jetzt sicher.', arabic: 'الطريق الآن آمن.' },
      { german: 'Sichere Passwörter schützen.', arabic: 'كلمات المرور الآمنة تحمي.' },
      { german: 'Ich bin mir sicher.', arabic: 'أنا متأكد.' }
    ],
    question1: {
      questionGerman: 'Ist die Antwort sicher?',
      questionArabic: 'هل الإجابة مؤكدة؟',
      answerGerman: 'Nein, noch unsicher.',
      answerArabic: 'لا، غير مؤكدة بعد.'
    },
    sentences2: [
      { german: 'Unsichere Links öffnen wir nicht.', arabic: 'لا نفتح الروابط غير الآمنة.' },
      { german: 'Die Lage war unsicher.', arabic: 'الوضع كان غير مستقر.' },
      { german: 'Unsichere Werte prüfen wir.', arabic: 'نفحص القيم غير المؤكدة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Plan unsicher?',
      questionArabic: 'هل تبقى الخطة غير مؤكدة؟',
      answerGerman: 'Nein, morgen ist sie sicher.',
      answerArabic: 'لا، غداً تصبح مؤكدة.'
    }
  }
,
 {
    id: 101,
    level: 'A2',
    german1: 'wichtig',
    arabic1: 'مهم',
    german2: 'unwichtig',
    arabic2: 'غير مهم',
    sentences1: [
      { german: 'Das ist wichtig.', arabic: 'هذا مهم.' },
      { german: 'Der Termin ist wichtig.', arabic: 'الموعد مهم.' },
      { german: 'Schlaf ist wichtig.', arabic: 'النوم مهم.' },
      { german: 'Eine klare Planung ist wichtig für das Team.', arabic: 'التخطيط الواضح مهم للفريق.' },
      { german: 'Wichtige Dokumente liegen im Ordner.', arabic: 'الوثائق المهمة محفوظة في الملف.' }
    ],
    question1: {
      questionGerman: 'Ist dieses Detail wichtig?',
      questionArabic: 'هل هذا التفصيل مهم؟',
      answerGerman: 'Nein, das ist eher unwichtig.',
      answerArabic: 'لا، هذا غير مهم إلى حد ما.'
    },
    sentences2: [
      { german: 'Das ist unwichtig.', arabic: 'هذا غير مهم.' },
      { german: 'Die Farbe ist unwichtig.', arabic: 'اللون غير مهم.' },
      { german: 'Der Streit ist unwichtig.', arabic: 'الخلاف غير مهم.' },
      { german: 'Unwichtige Fragen halten wir kurz.', arabic: 'نبقي الأسئلة غير المهمة مختصرة.' },
      { german: 'Für den Start ist das unwichtig.', arabic: 'هذا غير مهم للبداية.' }
    ],
    question2: {
      questionGerman: 'Ist die Nachricht unwichtig?',
      questionArabic: 'هل الرسالة غير مهمة؟',
      answerGerman: 'Nein, sie ist sehr wichtig.',
      answerArabic: 'لا، إنها مهمة جداً.'
    }
  },
  {
    id: 102,
    level: 'A2',
    german1: 'möglich',
    arabic1: 'ممكن',
    german2: 'unmöglich',
    arabic2: 'مستحيل',
    sentences1: [
      { german: 'Das ist möglich.', arabic: 'هذا ممكن.' },
      { german: 'Ein Start ist möglich.', arabic: 'البداية ممكنة.' },
      { german: 'Hilfe ist möglich.', arabic: 'المساعدة ممكنة.' },
      { german: 'Ein Termin am Morgen ist möglich.', arabic: 'موعد في الصباح ممكن.' },
      { german: 'Mögliche Risiken prüfen wir vorher.', arabic: 'نفحص المخاطر المحتملة مسبقاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Plan heute möglich?',
      questionArabic: 'هل الخطة ممكنة اليوم؟',
      answerGerman: 'Nein, ohne Daten ist es unmöglich.',
      answerArabic: 'لا، من دون بيانات يكون مستحيلاً.'
    },
    sentences2: [
      { german: 'Das ist unmöglich.', arabic: 'هذا مستحيل.' },
      { german: 'Der Weg ist unmöglich.', arabic: 'الطريق مستحيل.' },
      { german: 'Ein Sprung ist unmöglich.', arabic: 'القفزة مستحيلة.' },
      { german: 'Ohne Strom ist der Betrieb unmöglich.', arabic: 'من دون كهرباء يكون التشغيل مستحيلاً.' },
      { german: 'Unmögliche Ziele frustrieren das Team.', arabic: 'الأهداف المستحيلة تحبط الفريق.' }
    ],
    question2: {
      questionGerman: 'Ist die Lösung unmöglich?',
      questionArabic: 'هل الحل مستحيل؟',
      answerGerman: 'Nein, sie ist durchaus möglich.',
      answerArabic: 'لا، إنه ممكن تماماً.'
    }
  },
  {
    id: 103,
    level: 'A2',
    german1: 'nötig',
    arabic1: 'ضروري / لازم',
    german2: 'unnötig',
    arabic2: 'غير ضروري',
    sentences1: [
      { german: 'Das ist nötig.', arabic: 'هذا ضروري.' },
      { german: 'Hilfe ist nötig.', arabic: 'المساعدة ضرورية.' },
      { german: 'Pause ist nötig.', arabic: 'الراحة ضرورية.' },
      { german: 'Für den Zutritt ist ein Ausweis nötig.', arabic: 'للدخول يلزم إثبات هوية.' },
      { german: 'Nötige Änderungen setzen wir sofort um.', arabic: 'ننفذ التعديلات الضرورية فوراً.' }
    ],
    question1: {
      questionGerman: 'Ist eine Kopie nötig?',
      questionArabic: 'هل نسخة ضرورية؟',
      answerGerman: 'Nein, das wäre unnötig.',
      answerArabic: 'لا، سيكون ذلك غير ضروري.'
    },
    sentences2: [
      { german: 'Das ist unnötig.', arabic: 'هذا غير ضروري.' },
      { german: 'Stress ist unnötig.', arabic: 'التوتر غير ضروري.' },
      { german: 'Der Umweg ist unnötig.', arabic: 'الالتفاف غير ضروري.' },
      { german: 'Unnötige Kopien sparen wir uns.', arabic: 'نتجنب النسخ غير الضرورية.' },
      { german: 'Ein langer Streit ist unnötig.', arabic: 'الجدال الطويل غير ضروري.' }
    ],
    question2: {
      questionGerman: 'War der Schritt unnötig?',
      questionArabic: 'هل كانت الخطوة غير ضرورية؟',
      answerGerman: 'Nein, sie war absolut nötig.',
      answerArabic: 'لا، كانت ضرورية تماماً.'
    }
  },
  {
    id: 104,
    level: 'A2',
    german1: 'bekannt',
    arabic1: 'معروف',
    german2: 'unbekannt',
    arabic2: 'مجهول',
    sentences1: [
      { german: 'Das ist bekannt.', arabic: 'هذا معروف.' },
      { german: 'Der Ort ist bekannt.', arabic: 'المكان معروف.' },
      { german: 'Er ist bekannt.', arabic: 'هو معروف.' },
      { german: 'Die Regel ist allen bekannt.', arabic: 'القاعدة معروفة للجميع.' },
      { german: 'Bekannte Fehler vermeiden wir leicht.', arabic: 'نتجنب الأخطاء المعروفة بسهولة.' }
    ],
    question1: {
      questionGerman: 'Ist der Absender bekannt?',
      questionArabic: 'هل المرسل معروف؟',
      answerGerman: 'Nein, die Adresse ist unbekannt.',
      answerArabic: 'لا، العنوان مجهول.'
    },
    sentences2: [
      { german: 'Das ist unbekannt.', arabic: 'هذا مجهول.' },
      { german: 'Der Gast ist unbekannt.', arabic: 'الضيف مجهول.' },
      { german: 'Das Ziel ist unbekannt.', arabic: 'الوجهة مجهولة.' },
      { german: 'Unbekannte Anrufe nehme ich selten an.', arabic: 'نادراً ما أرد على المكالمات المجهولة.' },
      { german: 'Die Ursache blieb lange unbekannt.', arabic: 'ظل السبب مجهولاً لفترة طويلة.' }
    ],
    question2: {
      questionGerman: 'Ist der Name unbekannt?',
      questionArabic: 'هل الاسم مجهول؟',
      answerGerman: 'Nein, er ist hier bekannt.',
      answerArabic: 'لا، إنه معروف هنا.'
    }
  },
  {
    id: 105,
    level: 'A2',
    german1: 'bekannt',
    arabic1: 'مألوف',
    german2: 'fremd',
    arabic2: 'غريب',
    sentences1: [
      { german: 'Das klingt bekannt.', arabic: 'هذا يبدو مألوفاً.' },
      { german: 'Der Weg ist bekannt.', arabic: 'الطريق مألوف.' },
      { german: 'Das Lied ist bekannt.', arabic: 'الأغنية مألوفة.' },
      { german: 'Die Stimme kommt mir bekannt vor.', arabic: 'الصوت يبدو لي مألوفاً.' },
      { german: 'Bekannte Muster helfen beim Lesen.', arabic: 'تساعد الأنماط المألوفة في القراءة.' }
    ],
    question1: {
      questionGerman: 'Ist die Sprache bekannt?',
      questionArabic: 'هل اللغة مألوفة؟',
      answerGerman: 'Nein, sie ist mir völlig fremd.',
      answerArabic: 'لا، إنها غريبة عليّ تماماً.'
    },
    sentences2: [
      { german: 'Das ist fremd.', arabic: 'هذا غريب.' },
      { german: 'Der Ort ist fremd.', arabic: 'المكان غريب.' },
      { german: 'Die Regel ist fremd.', arabic: 'القاعدة غريبة.' },
      { german: 'In einer fremden Stadt fragt man oft.', arabic: 'في مدينة غريبة يسأل المرء غالباً.' },
      { german: 'Fremde Begriffe erklären wir kurz.', arabic: 'نشرح المصطلحات الغريبة باختصار.' }
    ],
    question2: {
      questionGerman: 'Wirkt der Brauch fremd?',
      questionArabic: 'هل يبدو العرف غريباً؟',
      answerGerman: 'Nein, er ist uns bekannt.',
      answerArabic: 'لا، إنه مألوف لدينا.'
    }
  },
  {
    id: 106,
    level: 'A2',
    german1: 'klar',
    arabic1: 'واضح',
    german2: 'unklar',
    arabic2: 'غير واضح',
    sentences1: [
      { german: 'Das ist klar.', arabic: 'هذا واضح.' },
      { german: 'Der Plan ist klar.', arabic: 'الخطة واضحة.' },
      { german: 'Die Luft ist klar.', arabic: 'الهواء صافٍ.' },
      { german: 'Die Ziele sind für alle klar.', arabic: 'الأهداف واضحة للجميع.' },
      { german: 'Klare Sätze vermeiden Missverständnisse.', arabic: 'تتجنب الجمل الواضحة سوء الفهم.' }
    ],
    question1: {
      questionGerman: 'Ist die Regel klar?',
      questionArabic: 'هل القاعدة واضحة؟',
      answerGerman: 'Nein, ein Punkt ist noch unklar.',
      answerArabic: 'لا، نقطة واحدة لا تزال غير واضحة.'
    },
    sentences2: [
      { german: 'Das ist unklar.', arabic: 'هذا غير واضح.' },
      { german: 'Der Grund ist unklar.', arabic: 'السبب غير واضح.' },
      { german: 'Die Lage ist unklar.', arabic: 'الوضع غير واضح.' },
      { german: 'Unklare Angaben verzögern den Antrag.', arabic: 'تؤخر البيانات غير الواضحة الطلب.' },
      { german: 'Noch ist unklar, wann wir starten.', arabic: 'لا يزال غير واضح متى نبدأ.' }
    ],
    question2: {
      questionGerman: 'Ist die Antwort unklar?',
      questionArabic: 'هل الإجابة غير واضحة؟',
      answerGerman: 'Nein, sie ist sehr klar.',
      answerArabic: 'لا، إنها واضحة جداً.'
    }
  },
  {
    id: 107,
    level: 'A2',
    german1: 'ehrlich',
    arabic1: 'صادق',
    german2: 'unehrlich',
    arabic2: 'غير صادق / كاذب',
    sentences1: [
      { german: 'Er ist ehrlich.', arabic: 'هو صادق.' },
      { german: 'Sie ist ehrlich.', arabic: 'هي صادقة.' },
      { german: 'Das ist ehrlich.', arabic: 'هذا صادق.' },
      { german: 'Ehrliche Antworten schaffen Vertrauen.', arabic: 'تخلق الإجابات الصادقة الثقة.' },
      { german: 'Ein ehrliches Feedback hilft weiter.', arabic: 'يساعد النقد الصادق على التطور.' }
    ],
    question1: {
      questionGerman: 'War die Ausrede ehrlich?',
      questionArabic: 'هل كان العذر صادقاً؟',
      answerGerman: 'Nein, sie wirkte unehrlich.',
      answerArabic: 'لا، بدا غير صادق.'
    },
    sentences2: [
      { german: 'Er ist unehrlich.', arabic: 'هو غير صادق.' },
      { german: 'Das ist unehrlich.', arabic: 'هذا غير صادق.' },
      { german: 'Die Tat ist unehrlich.', arabic: 'التصرف غير صادق.' },
      { german: 'Unehrliche Angaben schaden dem Ruf.', arabic: 'تضر البيانات غير الصادقة بالسمعة.' },
      { german: 'Mit unehrlichen Mitteln gewinnt man nicht.', arabic: 'لا يفوز المرء بوسائل غير صادقة.' }
    ],
    question2: {
      questionGerman: 'Ist der Bericht unehrlich?',
      questionArabic: 'هل التقرير غير صادق؟',
      answerGerman: 'Nein, er ist ehrlich.',
      answerArabic: 'لا، إنه صادق.'
    }
  },
  {
    id: 108,
    level: 'A2',
    german1: 'höflich',
    arabic1: 'مهذب',
    german2: 'unhöflich',
    arabic2: 'غير مهذب / فظ',
    sentences1: [
      { german: 'Er ist höflich.', arabic: 'هو مهذب.' },
      { german: 'Sie ist höflich.', arabic: 'هي مهذبة.' },
      { german: 'Der Ton ist höflich.', arabic: 'النبرة مهذبة.' },
      { german: 'Höfliche Gäste sind überall willkommen.', arabic: 'الضيوف المهذبون مرحب بهم في كل مكان.' },
      { german: 'Ein höflicher Gruß gehört dazu.', arabic: 'التحية المهذبة جزء من ذلك.' }
    ],
    question1: {
      questionGerman: 'War die Antwort höflich?',
      questionArabic: 'هل كان الرد مهذباً؟',
      answerGerman: 'Nein, sie klang unhöflich.',
      answerArabic: 'لا، بدا غير مهذب.'
    },
    sentences2: [
      { german: 'Er ist unhöflich.', arabic: 'هو غير مهذب.' },
      { german: 'Der Ton ist unhöflich.', arabic: 'النبرة غير مهذبة.' },
      { german: 'Das ist unhöflich.', arabic: 'هذا غير مهذب.' },
      { german: 'Unhöfliche Kommentare vermeiden wir.', arabic: 'نتجنب التعليقات غير المهذبة.' },
      { german: 'Am Telefon bleibt man unhöflich nie.', arabic: 'على الهاتف لا يكون المرء فظاً أبداً.' }
    ],
    question2: {
      questionGerman: 'Ist der Kommentar unhöflich?',
      questionArabic: 'هل التعليق غير مهذب؟',
      answerGerman: 'Nein, er ist höflich.',
      answerArabic: 'لا، إنه مهذب.'
    }
  },
  {
    id: 109,
    level: 'A2',
    german1: 'pünktlich',
    arabic1: 'دقيق في المواعيد',
    german2: 'unpünktlich',
    arabic2: 'متأخر عن الموعد',
    sentences1: [
      { german: 'Der Zug ist pünktlich.', arabic: 'القطار في موعده.' },
      { german: 'Er ist pünktlich.', arabic: 'هو دقيق في المواعيد.' },
      { german: 'Wir sind pünktlich.', arabic: 'نحن في الموعد.' },
      { german: 'Pünktliche Gäste erleichtern den Start.', arabic: 'الضيوف الملتزمون بالوقت يسهلون البداية.' },
      { german: 'Der Bus kommt meistens pünktlich.', arabic: 'تصل الحافلة غالباً في موعدها.' }
    ],
    question1: {
      questionGerman: 'Kam die Bahn pünktlich?',
      questionArabic: 'هل وصل القطار في موعده؟',
      answerGerman: 'Nein, heute war sie unpünktlich.',
      answerArabic: 'لا، اليوم كان متأخراً.'
    },
    sentences2: [
      { german: 'Er ist unpünktlich.', arabic: 'هو متأخر عن الموعد.' },
      { german: 'Der Bus ist unpünktlich.', arabic: 'الحافلة متأخرة.' },
      { german: 'Das ist unpünktlich.', arabic: 'هذا تأخر عن الموعد.' },
      { german: 'Sehr viele Gäste kamen unpünktlich.', arabic: 'حضر ضيوف كثيرون جداً متأخرين.' },
      { german: 'Unpünktliche Züge stören den Plan.', arabic: 'القطارات المتأخرة تربك الجدول.' }
    ],
    question2: {
      questionGerman: 'Ist der Lieferant unpünktlich?',
      questionArabic: 'هل المورد متأخر؟',
      answerGerman: 'Nein, er ist pünktlich.',
      answerArabic: 'لا، إنه في الموعد.'
    }
  },
  {
    id: 110,
    level: 'A2',
    german1: 'ordentlich',
    arabic1: 'منظم / مرتب',
    german2: 'unordentlich',
    arabic2: 'فوضوي / غير مرتب',
    sentences1: [
      { german: 'Der Tisch ist ordentlich.', arabic: 'الطاولة مرتبة.' },
      { german: 'Das Zimmer ist ordentlich.', arabic: 'الغرفة مرتبة.' },
      { german: 'Die Schrift ist ordentlich.', arabic: 'الخط مرتب.' },
      { german: 'Ein ordentlicher Schreibtisch hilft beim Lernen.', arabic: 'المكتب المرتب يساعد في الدراسة.' },
      { german: 'Ordentliche Akten findet man schnell.', arabic: 'الملفات المنظمة تُوجد بسرعة.' }
    ],
    question1: {
      questionGerman: 'Ist das Regal ordentlich?',
      questionArabic: 'هل الرف مرتب؟',
      answerGerman: 'Nein, es ist ziemlich unordentlich.',
      answerArabic: 'لا، إنه غير مرتب إلى حد ما.'
    },
    sentences2: [
      { german: 'Das Zimmer ist unordentlich.', arabic: 'الغرفة فوضوية.' },
      { german: 'Der Tisch ist unordentlich.', arabic: 'الطاولة غير مرتبة.' },
      { german: 'Das ist unordentlich.', arabic: 'هذا فوضوي.' },
      { german: 'Unordentliche Kabel stören die Arbeit.', arabic: 'الأسلاك غير المرتبة تعيق العمل.' },
      { german: 'Nach dem Umzug sah es unordentlich aus.', arabic: 'بعد الانتقال بدا المكان غير مرتب.' }
    ],
    question2: {
      questionGerman: 'Ist die Tasche unordentlich?',
      questionArabic: 'هل الحقيبة غير مرتبة؟',
      answerGerman: 'Nein, sie ist ordentlich.',
      answerArabic: 'لا، إنها مرتبة.'
    }
  },
  {
    id: 111,
    level: 'A2',
    german1: 'geduldig',
    arabic1: 'صبور',
    german2: 'ungeduldig',
    arabic2: 'نفد صبره / عجول',
    sentences1: [
      { german: 'Sie ist geduldig.', arabic: 'هي صبورة.' },
      { german: 'Er ist geduldig.', arabic: 'هو صبور.' },
      { german: 'Wir sind geduldig.', arabic: 'نحن صبورون.' },
      { german: 'Geduldige Lehrer erklären alles gern.', arabic: 'المعلمون الصبورون يشرحون كل شيء برحابة.' },
      { german: 'Beim Lernen braucht man geduldige Schritte.', arabic: 'في التعلم نحتاج خطوات صبورة.' }
    ],
    question1: {
      questionGerman: 'Bleiben die Gäste geduldig?',
      questionArabic: 'هل يبقى الضيوف صبورين؟',
      answerGerman: 'Nein, manche werden ungeduldig.',
      answerArabic: 'لا، ينفد صبر بعضهم.'
    },
    sentences2: [
      { german: 'Er ist ungeduldig.', arabic: 'هو عجول.' },
      { german: 'Sie ist ungeduldig.', arabic: 'هي نفد صبرها.' },
      { german: 'Alle sind ungeduldig.', arabic: 'الجميع نفد صبرهم.' },
      { german: 'Ungeduldige Kunden fragen oft nach.', arabic: 'العملاء العجولون يسألون كثيراً.' },
      { german: 'Im Stau wird man schnell ungeduldig.', arabic: 'في الزحام ينفد الصبر بسرعة.' }
    ],
    question2: {
      questionGerman: 'Ist das Kind ungeduldig?',
      questionArabic: 'هل الطفل عجول؟',
      answerGerman: 'Nein, es ist geduldig.',
      answerArabic: 'لا، إنه صبور.'
    }
  },
  {
    id: 112,
    level: 'A2',
    german1: 'fleißig',
    arabic1: 'مجتهد',
    german2: 'faul',
    arabic2: 'كسول',
    sentences1: [
      { german: 'Er ist fleißig.', arabic: 'هو مجتهد.' },
      { german: 'Sie ist fleißig.', arabic: 'هي مجتهدة.' },
      { german: 'Die Gruppe ist fleißig.', arabic: 'المجموعة مجتهدة.' },
      { german: 'Fleißige Schüler üben jeden Tag.', arabic: 'الطلاب المجتهدون يتدربون كل يوم.' },
      { german: 'Fleißige Arbeit bringt gute Ergebnisse.', arabic: 'العمل المجتهد يجلب نتائج جيدة.' }
    ],
    question1: {
      questionGerman: 'War der Azubi fleißig?',
      questionArabic: 'هل كان المتدرب مجتهداً؟',
      answerGerman: 'Nein, heute wirkte er faul.',
      answerArabic: 'لا، بدا اليوم كسولاً.'
    },
    sentences2: [
      { german: 'Er ist faul.', arabic: 'هو كسول.' },
      { german: 'Die Katze ist faul.', arabic: 'القطة كسولة.' },
      { german: 'Das ist faul.', arabic: 'هذا كسل.' },
      { german: 'An freien Tagen sind viele faul.', arabic: 'في أيام العطلة يكون كثيرون كسالى.' },
      { german: 'Faule Ausreden helfen niemandem.', arabic: 'الأعذار الكسولة لا تفيد أحداً.' }
    ],
    question2: {
      questionGerman: 'Ist das Team faul?',
      questionArabic: 'هل الفريق كسول؟',
      answerGerman: 'Nein, es ist sehr fleißig.',
      answerArabic: 'لا، إنه مجتهد جداً.'
    }
  },
  {
    id: 113,
    level: 'A2',
    german1: 'mutig',
    arabic1: 'شجاع',
    german2: 'feige',
    arabic2: 'جبان',
    sentences1: [
      { german: 'Sie ist mutig.', arabic: 'هي شجاعة.' },
      { german: 'Er ist mutig.', arabic: 'هو شجاع.' },
      { german: 'Der Schritt ist mutig.', arabic: 'الخطوة شجاعة.' },
      { german: 'Mutige Entscheidungen öffnen neue Wege.', arabic: 'القرارات الشجاعة تفتح طرقاً جديدة.' },
      { german: 'Eine mutige Frage klärt vieles.', arabic: 'السؤال الشجاع يوضح أموراً كثيرة.' }
    ],
    question1: {
      questionGerman: 'War der Rückzug mutig?',
      questionArabic: 'هل كان الانسحاب شجاعاً؟',
      answerGerman: 'Nein, manche nannten ihn feige.',
      answerArabic: 'لا، وصفه البعض بأنه جبان.'
    },
    sentences2: [
      { german: 'Er ist feige.', arabic: 'هو جبان.' },
      { german: 'Das ist feige.', arabic: 'هذا جبان.' },
      { german: 'Die Tat war feige.', arabic: 'التصرف كان جباناً.' },
      { german: 'Feige Ausreden vermeiden Verantwortung.', arabic: 'الأعذار الجبانة تتجنب المسؤولية.' },
      { german: 'Ein feiger Rückzug kostet Vertrauen.', arabic: 'التراجع الجبان يكلف الثقة.' }
    ],
    question2: {
      questionGerman: 'Ist die Reaktion feige?',
      questionArabic: 'هل رد الفعل جبان؟',
      answerGerman: 'Nein, sie ist mutig.',
      answerArabic: 'لا، إنه شجاع.'
    }
  },
  {
    id: 114,
    level: 'A2',
    german1: 'sicher',
    arabic1: 'آمن',
    german2: 'unsicher',
    arabic2: 'غير آمن / متردد',
    sentences1: [
      { german: 'Das ist sicher.', arabic: 'هذا آمن.' },
      { german: 'Der Weg ist sicher.', arabic: 'الطريق آمن.' },
      { german: 'Das Passwort ist sicher.', arabic: 'كلمة المرور آمنة.' },
      { german: 'Sichere Wege schützen Fußgänger.', arabic: 'الطرق الآمنة تحمي المشاة.' },
      { german: 'Eine sichere Verbindung ist wichtig.', arabic: 'الاتصال الآمن مهم.' }
    ],
    question1: {
      questionGerman: 'Ist der Plan sicher?',
      questionArabic: 'هل الخطة آمنة؟',
      answerGerman: 'Nein, der Ausgang ist unsicher.',
      answerArabic: 'لا، النتيجة غير مؤكدة.'
    },
    sentences2: [
      { german: 'Das ist unsicher.', arabic: 'هذا غير آمن.' },
      { german: 'Er ist unsicher.', arabic: 'هو متردد.' },
      { german: 'Die Lage ist unsicher.', arabic: 'الوضع غير مستقر.' },
      { german: 'Unsichere Links öffnen wir nicht.', arabic: 'الروابط غير الآمنة لا نفتحها.' },
      { german: 'Bei unsicherem Wetter bleiben wir drinnen.', arabic: 'عند الطقس غير المستقر نبقى في الداخل.' }
    ],
    question2: {
      questionGerman: 'Ist die Quelle unsicher?',
      questionArabic: 'هل المصدر غير موثوق؟',
      answerGerman: 'Nein, sie ist sicher.',
      answerArabic: 'لا، إنه آمن.'
    }
  },
  {
    id: 115,
    level: 'A2',
    german1: 'gefährlich',
    arabic1: 'خطير',
    german2: 'sicher',
    arabic2: 'آمن / سليم',
    sentences1: [
      { german: 'Das ist gefährlich.', arabic: 'هذا خطير.' },
      { german: 'Die Kurve ist gefährlich.', arabic: 'المنعطف خطير.' },
      { german: 'Eis ist gefährlich.', arabic: 'الجليد خطير.' },
      { german: 'Gefährliche Stellen sind markiert.', arabic: 'الأماكن الخطيرة محددة بعلامات.' },
      { german: 'Ohne Helm ist die Fahrt gefährlich.', arabic: 'من دون خوذة تكون القيادة خطيرة.' }
    ],
    question1: {
      questionGerman: 'Ist die Straße gefährlich?',
      questionArabic: 'هل الطريق خطير؟',
      answerGerman: 'Nein, nach dem Bau ist sie sicher.',
      answerArabic: 'لا، بعد البناء أصبح آمناً.'
    },
    sentences2: [
      { german: 'Das ist sicher.', arabic: 'هذا آمن.' },
      { german: 'Der Platz ist sicher.', arabic: 'المكان آمن.' },
      { german: 'Wir sind sicher.', arabic: 'نحن في أمان.' },
      { german: 'Sichere Geräte haben Prüfsiegel.', arabic: 'الأجهزة الآمنة تحمل ختم فحص.' },
      { german: 'Mit Schutz ist die Arbeit sicher.', arabic: 'مع الحماية يكون العمل آمناً.' }
    ],
    question2: {
      questionGerman: 'Ist die Brücke sicher?',
      questionArabic: 'هل الجسر آمن؟',
      answerGerman: 'Nein, sie ist gefährlich.',
      answerArabic: 'لا، إنه خطير.'
    }
  },
  {
    id: 116,
    level: 'A2',
    german1: 'nützlich',
    arabic1: 'مفيد',
    german2: 'nutzlos',
    arabic2: 'عديم الفائدة',
    sentences1: [
      { german: 'Das ist nützlich.', arabic: 'هذا مفيد.' },
      { german: 'Die App ist nützlich.', arabic: 'التطبيق مفيد.' },
      { german: 'Tipps sind nützlich.', arabic: 'النصائح مفيدة.' },
      { german: 'Nützliche Tools sparen täglich Zeit.', arabic: 'الأدوات المفيدة توفر الوقت يومياً.' },
      { german: 'Ein kurzes Glossar ist nützlich.', arabic: 'المسرد القصير مفيد.' }
    ],
    question1: {
      questionGerman: 'War die Liste nützlich?',
      questionArabic: 'هل كانت القائمة مفيدة؟',
      answerGerman: 'Nein, für uns war sie nutzlos.',
      answerArabic: 'لا، بالنسبة لنا كانت عديمة الفائدة.'
    },
    sentences2: [
      { german: 'Das ist nutzlos.', arabic: 'هذا عديم الفائدة.' },
      { german: 'Der Plan ist nutzlos.', arabic: 'الخطة عديمة الفائدة.' },
      { german: 'Alte Daten sind nutzlos.', arabic: 'البيانات القديمة عديمة الفائدة.' },
      { german: 'Nutzlose Schritte streichen wir.', arabic: 'نحذف الخطوات عديمة الفائدة.' },
      { german: 'Ohne Akku ist das Gerät nutzlos.', arabic: 'من دون بطارية يكون الجهاز بلا فائدة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis nutzlos?',
      questionArabic: 'هل الملاحظة عديمة الفائدة؟',
      answerGerman: 'Nein, sie ist nützlich.',
      answerArabic: 'لا، إنها مفيدة.'
    }
  },
  {
    id: 117,
    level: 'A2',
    german1: 'hilfreich',
    arabic1: 'متعاون / مفيد',
    german2: 'unhilfreich',
    arabic2: 'غير متعاون / غير مفيد',
    sentences1: [
      { german: 'Er ist hilfreich.', arabic: 'هو متعاون.' },
      { german: 'Das ist hilfreich.', arabic: 'هذا مفيد.' },
      { german: 'Die Info ist hilfreich.', arabic: 'المعلومة مفيدة.' },
      { german: 'Hilfreiche Beispiele erleichtern das Lernen.', arabic: 'الأمثلة المفيدة تسهل التعلم.' },
      { german: 'Das Team war sehr hilfreich.', arabic: 'كان الفريق متعاوناً جداً.' }
    ],
    question1: {
      questionGerman: 'War die Antwort hilfreich?',
      questionArabic: 'هل كان الرد مفيداً؟',
      answerGerman: 'Nein, sie war ziemlich unhilfreich.',
      answerArabic: 'لا، كان غير مفيد إلى حد ما.'
    },
    sentences2: [
      { german: 'Das ist unhilfreich.', arabic: 'هذا غير مفيد.' },
      { german: 'Der Ton ist unhilfreich.', arabic: 'النبرة غير مفيدة.' },
      { german: 'Die Antwort ist unhilfreich.', arabic: 'الرد غير مفيد.' },
      { german: 'Unhilfreiche Ausreden lösen nichts.', arabic: 'الأعذار غير المفيدة لا تحل شيئاً.' },
      { german: 'In der Krise ist das unhilfreich.', arabic: 'في الأزمة يكون هذا غير مفيد.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis unhilfreich?',
      questionArabic: 'هل التلميح غير مفيد؟',
      answerGerman: 'Nein, er ist hilfreich.',
      answerArabic: 'لا، إنه مفيد.'
    }
  },
  {
    id: 118,
    level: 'A2',
    german1: 'erfolgreich',
    arabic1: 'ناجح',
    german2: 'erfolglos',
    arabic2: 'غير ناجح / فاشل',
    sentences1: [
      { german: 'Das war erfolgreich.', arabic: 'كان ذلك ناجحاً.' },
      { german: 'Sie ist erfolgreich.', arabic: 'هي ناجحة.' },
      { german: 'Der Test ist erfolgreich.', arabic: 'الاختبار ناجح.' },
      { german: 'Erfolgreiche Projekte brauchen klare Ziele.', arabic: 'المشاريع الناجحة تحتاج أهدافاً واضحة.' },
      { german: 'Das Seminar verlief sehr erfolgreich.', arabic: 'سارت الندوة بنجاح كبير.' }
    ],
    question1: {
      questionGerman: 'War die Suche erfolgreich?',
      questionArabic: 'هل كان البحث ناجحاً؟',
      answerGerman: 'Nein, der Versuch blieb erfolglos.',
      answerArabic: 'لا، بقيت المحاولة بلا نجاح.'
    },
    sentences2: [
      { german: 'Das war erfolglos.', arabic: 'كان ذلك بلا نجاح.' },
      { german: 'Der Versuch ist erfolglos.', arabic: 'المحاولة غير ناجحة.' },
      { german: 'Die Suche ist erfolglos.', arabic: 'البحث غير ناجح.' },
      { german: 'Erfolglose Pläne prüfen wir neu.', arabic: 'نراجع الخطط غير الناجحة من جديد.' },
      { german: 'Nach drei Tagen blieb er erfolglos.', arabic: 'بعد ثلاثة أيام بقي دون نجاح.' }
    ],
    question2: {
      questionGerman: 'Ist die Kampagne erfolglos?',
      questionArabic: 'هل الحملة غير ناجحة؟',
      answerGerman: 'Nein, sie ist erfolgreich.',
      answerArabic: 'لا، إنها ناجحة.'
    }
  },
  {
    id: 119,
    level: 'A2',
    german1: 'fertig',
    arabic1: 'جاهز / منتهٍ',
    german2: 'unfertig',
    arabic2: 'غير مكتمل',
    sentences1: [
      { german: 'Ich bin fertig.', arabic: 'أنا انتهيت.' },
      { german: 'Das Essen ist fertig.', arabic: 'الطعام جاهز.' },
      { german: 'Der Text ist fertig.', arabic: 'النص جاهز.' },
      { german: 'Der Bericht ist fast fertig.', arabic: 'التقرير شبه جاهز.' },
      { german: 'Fertige Module testen wir heute.', arabic: 'نختبر الوحدات الجاهزة اليوم.' }
    ],
    question1: {
      questionGerman: 'Ist das Haus fertig?',
      questionArabic: 'هل المنزل جاهز؟',
      answerGerman: 'Nein, ein Teil ist noch unfertig.',
      answerArabic: 'لا، جزء منه لا يزال غير مكتمل.'
    },
    sentences2: [
      { german: 'Das ist unfertig.', arabic: 'هذا غير مكتمل.' },
      { german: 'Der Entwurf ist unfertig.', arabic: 'المسودة غير مكتملة.' },
      { german: 'Der Bau ist unfertig.', arabic: 'البناء غير مكتمل.' },
      { german: 'Unfertige Seiten veröffentlichen wir nicht.', arabic: 'الصفحات غير المكتملة لا ننشرها.' },
      { german: 'Der Plan wirkt noch unfertig.', arabic: 'تبدو الخطة غير مكتملة بعد.' }
    ],
    question2: {
      questionGerman: 'Ist die Liste unfertig?',
      questionArabic: 'هل القائمة غير مكتملة؟',
      answerGerman: 'Nein, sie ist fertig.',
      answerArabic: 'لا، إنها جاهزة.'
    }
  },
  {
    id: 120,
    level: 'A2',
    german1: 'vollständig',
    arabic1: 'كامل / مكتمل',
    german2: 'unvollständig',
    arabic2: 'ناقص / غير مكتمل',
    sentences1: [
      { german: 'Die Liste ist vollständig.', arabic: 'القائمة كاملة.' },
      { german: 'Das ist vollständig.', arabic: 'هذا مكتمل.' },
      { german: 'Die Daten sind vollständig.', arabic: 'البيانات كاملة.' },
      { german: 'Vollständige Angaben beschleunigen die Prüfung.', arabic: 'البيانات الكاملة تسرّع الفحص.' },
      { german: 'Der Ordner ist jetzt vollständig.', arabic: 'الملف مكتمل الآن.' }
    ],
    question1: {
      questionGerman: 'Ist der Antrag vollständig?',
      questionArabic: 'هل الطلب مكتمل؟',
      answerGerman: 'Nein, eine Seite ist unvollständig.',
      answerArabic: 'لا، صفحة واحدة ناقصة.'
    },
    sentences2: [
      { german: 'Das ist unvollständig.', arabic: 'هذا ناقص.' },
      { german: 'Die Datei ist unvollständig.', arabic: 'الملف ناقص.' },
      { german: 'Der Text ist unvollständig.', arabic: 'النص ناقص.' },
      { german: 'Unvollständige Berichte lehnen wir ab.', arabic: 'التقارير الناقصة نرفضها.' },
      { german: 'Die Kopie blieb unvollständig.', arabic: 'بقيت النسخة غير مكتملة.' }
    ],
    question2: {
      questionGerman: 'Ist die Sammlung unvollständig?',
      questionArabic: 'هل المجموعة ناقصة؟',
      answerGerman: 'Nein, sie ist vollständig.',
      answerArabic: 'لا، إنها مكتملة.'
    }
  },
  {
    id: 121,
    level: 'A2',
    german1: 'genau',
    arabic1: 'دقيق',
    german2: 'ungenau',
    arabic2: 'غير دقيق',
    sentences1: [
      { german: 'Das ist genau.', arabic: 'هذا دقيق.' },
      { german: 'Die Uhr ist genau.', arabic: 'الساعة دقيقة.' },
      { german: 'Die Zahl ist genau.', arabic: 'الرقم دقيق.' },
      { german: 'Genaue Messungen sind wichtig.', arabic: 'القياسات الدقيقة مهمة.' },
      { german: 'Bitte nennen Sie die genaue Zeit.', arabic: 'يرجى ذكر الوقت الدقيق.' }
    ],
    question1: {
      questionGerman: 'Ist die Schätzung genau?',
      questionArabic: 'هل التقدير دقيق؟',
      answerGerman: 'Nein, der Wert ist ungenau.',
      answerArabic: 'لا، القيمة غير دقيقة.'
    },
    sentences2: [
      { german: 'Das ist ungenau.', arabic: 'هذا غير دقيق.' },
      { german: 'Die Karte ist ungenau.', arabic: 'الخريطة غير دقيقة.' },
      { german: 'Die Angabe ist ungenau.', arabic: 'البيان غير دقيق.' },
      { german: 'Ungenaues Messen führt zu Fehlern.', arabic: 'القياس غير الدقيق يؤدي إلى أخطاء.' },
      { german: 'Die Kopie war etwas ungenau.', arabic: 'كانت النسخة غير دقيقة قليلاً.' }
    ],
    question2: {
      questionGerman: 'Ist die Prognose ungenau?',
      questionArabic: 'هل التوقعات غير دقيقة؟',
      answerGerman: 'Nein, sie ist genau.',
      answerArabic: 'لا، إنها دقيقة.'
    }
  },
  {
    id: 122,
    level: 'A2',
    german1: 'ähnlich',
    arabic1: 'مشابه',
    german2: 'unterschiedlich',
    arabic2: 'مختلف',
    sentences1: [
      { german: 'Das ist ähnlich.', arabic: 'هذا مشابه.' },
      { german: 'Die Fälle sind ähnlich.', arabic: 'الحالات متشابهة.' },
      { german: 'Der Ton ist ähnlich.', arabic: 'النبرة مشابهة.' },
      { german: 'Ähnliche Aufgaben lösen wir gleich.', arabic: 'المهام المتشابهة نحلها بنفس الطريقة.' },
      { german: 'Die Pläne sind sich sehr ähnlich.', arabic: 'الخطتان متشابهتان جداً.' }
    ],
    question1: {
      questionGerman: 'Sind die Preise ähnlich?',
      questionArabic: 'هل الأسعار متشابهة؟',
      answerGerman: 'Nein, sie sind sehr unterschiedlich.',
      answerArabic: 'لا، إنها مختلفة جداً.'
    },
    sentences2: [
      { german: 'Das ist unterschiedlich.', arabic: 'هذا مختلف.' },
      { german: 'Die Wege sind unterschiedlich.', arabic: 'الطرق مختلفة.' },
      { german: 'Die Meinungen sind unterschiedlich.', arabic: 'الآراء مختلفة.' },
      { german: 'Unterschiedliche Quellen prüfen wir.', arabic: 'نفحص المصادر المختلفة.' },
      { german: 'Die Ergebnisse fallen unterschiedlich aus.', arabic: 'تأتي النتائج مختلفة.' }
    ],
    question2: {
      questionGerman: 'Sind die Regeln unterschiedlich?',
      questionArabic: 'هل القواعد مختلفة؟',
      answerGerman: 'Nein, sie sind ähnlich.',
      answerArabic: 'لا، إنها متشابهة.'
    }
  },
  {
    id: 123,
    level: 'A2',
    german1: 'gleich',
    arabic1: 'متساوٍ / مماثل',
    german2: 'verschieden',
    arabic2: 'مختلف / متنوع',
    sentences1: [
      { german: 'Das ist gleich.', arabic: 'هذا مماثل.' },
      { german: 'Der Preis ist gleich.', arabic: 'السعر متساوٍ.' },
      { german: 'Beide sind gleich.', arabic: 'كلاهما متساوٍ.' },
      { german: 'Gleiche Rechte gelten für alle.', arabic: 'الحقوق المتساوية تسري على الجميع.' },
      { german: 'Die Größe ist fast gleich.', arabic: 'الحجم متساوٍ تقريباً.' }
    ],
    question1: {
      questionGerman: 'Sind die Modelle gleich?',
      questionArabic: 'هل الطرازان متماثلان؟',
      answerGerman: 'Nein, sie sind sehr verschieden.',
      answerArabic: 'لا، إنهما مختلفان جداً.'
    },
    sentences2: [
      { german: 'Das ist verschieden.', arabic: 'هذا مختلف.' },
      { german: 'Die Farben sind verschieden.', arabic: 'الألوان مختلفة.' },
      { german: 'Die Gründe sind verschieden.', arabic: 'الأسباب مختلفة.' },
      { german: 'Verschiedene Teams arbeiten parallel.', arabic: 'فرق مختلفة تعمل بالتوازي.' },
      { german: 'Wir testen verschiedene Wege.', arabic: 'نجرب طرقاً متنوعة.' }
    ],
    question2: {
      questionGerman: 'Sind die Texte verschieden?',
      questionArabic: 'هل النصوص مختلفة؟',
      answerGerman: 'Nein, sie sind gleich.',
      answerArabic: 'لا، إنها متماثلة.'
    }
  },
  {
    id: 124,
    level: 'A2',
    german1: 'öffentlich',
    arabic1: 'عام',
    german2: 'privat',
    arabic2: 'خاص',
    sentences1: [
      { german: 'Das ist öffentlich.', arabic: 'هذا عام.' },
      { german: 'Der Park ist öffentlich.', arabic: 'الحديقة عامة.' },
      { german: 'Der Zugang ist öffentlich.', arabic: 'الدخول عام.' },
      { german: 'Öffentliche Verkehrsmittel nutzen viele.', arabic: 'وسائل النقل العامة يستخدمها كثيرون.' },
      { german: 'Der Bericht ist öffentlich zugänglich.', arabic: 'التقرير متاح للعموم.' }
    ],
    question1: {
      questionGerman: 'Ist die Feier öffentlich?',
      questionArabic: 'هل الحفل عام؟',
      answerGerman: 'Nein, sie ist privat.',
      answerArabic: 'لا، إنه خاص.'
    },
    sentences2: [
      { german: 'Das ist privat.', arabic: 'هذا خاص.' },
      { german: 'Der Termin ist privat.', arabic: 'الموعد خاص.' },
      { german: 'Die Nummer ist privat.', arabic: 'الرقم خاص.' },
      { german: 'Private Daten schützen wir streng.', arabic: 'البيانات الخاصة نحميها بصرامة.' },
      { german: 'Am Abend habe ich private Zeit.', arabic: 'في المساء لدي وقت خاص.' }
    ],
    question2: {
      questionGerman: 'Ist der Raum privat?',
      questionArabic: 'هل الغرفة خاصة؟',
      answerGerman: 'Nein, er ist öffentlich.',
      answerArabic: 'لا، إنها عامة.'
    }
  },
  {
    id: 125,
    level: 'A2',
    german1: 'erlaubt',
    arabic1: 'مسموح',
    german2: 'verboten',
    arabic2: 'ممنوع',
    sentences1: [
      { german: 'Das ist erlaubt.', arabic: 'هذا مسموح.' },
      { german: 'Parken ist erlaubt.', arabic: 'الركن مسموح.' },
      { german: 'Fotos sind erlaubt.', arabic: 'الصور مسموحة.' },
      { german: 'Hier ist das Fotografieren erlaubt.', arabic: 'هنا التصوير مسموح.' },
      { german: 'Erlaubte Hilfsmittel stehen auf der Liste.', arabic: 'الأدوات المسموحة مذكورة في القائمة.' }
    ],
    question1: {
      questionGerman: 'Ist Rauchen hier erlaubt?',
      questionArabic: 'هل التدخين مسموح هنا؟',
      answerGerman: 'Nein, es ist streng verboten.',
      answerArabic: 'لا، إنه ممنوع تماماً.'
    },
    sentences2: [
      { german: 'Das ist verboten.', arabic: 'هذا ممنوع.' },
      { german: 'Rauchen ist verboten.', arabic: 'التدخين ممنوع.' },
      { german: 'Zutritt ist verboten.', arabic: 'الدخول ممنوع.' },
      { german: 'Verbotene Zonen bleiben gesperrt.', arabic: 'المناطق المحظورة تبقى مغلقة.' },
      { german: 'Das Parken vor dem Tor ist verboten.', arabic: 'الوقوف أمام البوابة ممنوع.' }
    ],
    question2: {
      questionGerman: 'Ist der Zugang verboten?',
      questionArabic: 'هل الدخول ممنوع؟',
      answerGerman: 'Nein, er ist erlaubt.',
      answerArabic: 'لا، إنه مسموح.'
    }
  },
  {
    id: 126,
    level: 'A2',
    german1: 'modern',
    arabic1: 'حديث / عصري',
    german2: 'altmodisch',
    arabic2: 'تقليدي / قديم الطراز',
    sentences1: [
      { german: 'Das ist modern.', arabic: 'هذا حديث.' },
      { german: 'Das Büro ist modern.', arabic: 'المكتب حديث.' },
      { german: 'Die Technik ist modern.', arabic: 'التقنية حديثة.' },
      { german: 'Moderne Geräte sparen oft Strom.', arabic: 'الأجهزة الحديثة توفر الكهرباء غالباً.' },
      { german: 'Die Klinik hat moderne Räume.', arabic: 'العيادة تضم غرفاً حديثة.' }
    ],
    question1: {
      questionGerman: 'Ist das Design modern?',
      questionArabic: 'هل التصميم حديث؟',
      answerGerman: 'Nein, es wirkt altmodisch.',
      answerArabic: 'لا، يبدو قديم الطراز.'
    },
    sentences2: [
      { german: 'Das ist altmodisch.', arabic: 'هذا قديم الطراز.' },
      { german: 'Der Stil ist altmodisch.', arabic: 'الأسلوب تقليدي.' },
      { german: 'Die Uhr ist altmodisch.', arabic: 'الساعة قديمة الطراز.' },
      { german: 'Altmodische Möbel passen gut zum Haus.', arabic: 'الأثاث قديم الطراز يناسب المنزل جيداً.' },
      { german: 'Manche finden den Brief altmodisch.', arabic: 'يجد البعض الرسالة قديمة الطراز.' }
    ],
    question2: {
      questionGerman: 'Ist die Methode altmodisch?',
      questionArabic: 'هل الطريقة قديمة الطراز؟',
      answerGerman: 'Nein, sie ist modern.',
      answerArabic: 'لا، إنها حديثة.'
    }
  },
  {
    id: 127,
    level: 'A2',
    german1: 'aktiv',
    arabic1: 'نشط',
    german2: 'passiv',
    arabic2: 'خامل / سلبي',
    sentences1: [
      { german: 'Er ist aktiv.', arabic: 'هو نشط.' },
      { german: 'Das Konto ist aktiv.', arabic: 'الحساب نشط.' },
      { german: 'Wir sind aktiv.', arabic: 'نحن نشطون.' },
      { german: 'Aktive Teams lösen Probleme schneller.', arabic: 'الفرق النشطة تحل المشكلات أسرع.' },
      { german: 'Im Verein sind viele aktiv.', arabic: 'في النادي كثيرون نشطون.' }
    ],
    question1: {
      questionGerman: 'Ist der Nutzer aktiv?',
      questionArabic: 'هل المستخدم نشط؟',
      answerGerman: 'Nein, das Konto ist passiv.',
      answerArabic: 'لا، الحساب خامل.'
    },
    sentences2: [
      { german: 'Das ist passiv.', arabic: 'هذا سلبي.' },
      { german: 'Der Modus ist passiv.', arabic: 'الوضع خامل.' },
      { german: 'Sie bleibt passiv.', arabic: 'هي تبقى سلبية.' },
      { german: 'Passive Nutzer lesen meist nur mit.', arabic: 'المستخدمون السلبيون يقرأون غالباً فقط.' },
      { german: 'Im Ruhemodus läuft alles passiv.', arabic: 'في وضع السكون يعمل كل شيء بسلبيّة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Dienst passiv?',
      questionArabic: 'هل تبقى الخدمة خاملة؟',
      answerGerman: 'Nein, er ist aktiv.',
      answerArabic: 'لا، إنها نشطة.'
    }
  },
  {
    id: 128,
    level: 'A2',
    german1: 'freundlich',
    arabic1: 'لطيف / بشوش',
    german2: 'streng',
    arabic2: 'صارم',
    sentences1: [
      { german: 'Sie ist freundlich.', arabic: 'هي لطيفة.' },
      { german: 'Der Empfang ist freundlich.', arabic: 'الاستقبال لطيف.' },
      { german: 'Das Lächeln ist freundlich.', arabic: 'الابتسامة لطيفة.' },
      { german: 'Freundliche Kollegen helfen gern.', arabic: 'الزملاء اللطفاء يساعدون برحابة.' },
      { german: 'Der Ton war heute freundlich.', arabic: 'النبرة كانت لطيفة اليوم.' }
    ],
    question1: {
      questionGerman: 'Ist die Leitung freundlich?',
      questionArabic: 'هل الإدارة لطيفة؟',
      answerGerman: 'Nein, bei Regeln ist sie streng.',
      answerArabic: 'لا، في القواعد هي صارمة.'
    },
    sentences2: [
      { german: 'Er ist streng.', arabic: 'هو صارم.' },
      { german: 'Die Regel ist streng.', arabic: 'القاعدة صارمة.' },
      { german: 'Der Plan ist streng.', arabic: 'الخطة صارمة.' },
      { german: 'Strenge Kontrollen sichern Qualität.', arabic: 'الرقابة الصارمة تضمن الجودة.' },
      { german: 'Der Lehrer wirkt manchmal streng.', arabic: 'يبدو المعلم صارماً أحياناً.' }
    ],
    question2: {
      questionGerman: 'Ist die Prüfung streng?',
      questionArabic: 'هل الامتحان صارم؟',
      answerGerman: 'Nein, der Ton ist freundlich.',
      answerArabic: 'لا، النبرة لطيفة.'
    }
  },
  {
    id: 129,
    level: 'A2',
    german1: 'ehrlich',
    arabic1: 'مباشر / صريح',
    german2: 'diplomatisch',
    arabic2: 'دبلوماسي',
    sentences1: [
      { german: 'Das ist ehrlich.', arabic: 'هذا صريح.' },
      { german: 'Er spricht ehrlich.', arabic: 'هو يتحدث بصراحة.' },
      { german: 'Die Kritik ist ehrlich.', arabic: 'النقد صريح.' },
      { german: 'Ehrliche Worte sparen lange Umwege.', arabic: 'الكلمات الصريحة توفر لفات طويلة.' },
      { german: 'Im Team schätzen wir ehrliche Kritik.', arabic: 'في الفريق نقدر النقد الصريح.' }
    ],
    question1: {
      questionGerman: 'War die Antwort ehrlich?',
      questionArabic: 'هل كان الجواب صريحاً؟',
      answerGerman: 'Nein, sie war sehr diplomatisch.',
      answerArabic: 'لا، كان دبلوماسياً جداً.'
    },
    sentences2: [
      { german: 'Das ist diplomatisch.', arabic: 'هذا دبلوماسي.' },
      { german: 'Sie antwortet diplomatisch.', arabic: 'هي تجيب بدبلوماسية.' },
      { german: 'Der Ton ist diplomatisch.', arabic: 'النبرة دبلوماسية.' },
      { german: 'Diplomatische Formulierungen helfen oft.', arabic: 'الصياغات الدبلوماسية تساعد غالباً.' },
      { german: 'Der Brief blieb bewusst diplomatisch.', arabic: 'بقي الخطاب دبلوماسياً عن قصد.' }
    ],
    question2: {
      questionGerman: 'Klingt die Rede diplomatisch?',
      questionArabic: 'هل تبدو الكلمة دبلوماسية؟',
      answerGerman: 'Nein, sie ist ehrlich.',
      answerArabic: 'لا، إنها صريحة.'
    }
  },
  {
    id: 130,
    level: 'A2',
    german1: 'praktisch',
    arabic1: 'عملي',
    german2: 'theoretisch',
    arabic2: 'نظري',
    sentences1: [
      { german: 'Das ist praktisch.', arabic: 'هذا عملي.' },
      { german: 'Die Tasche ist praktisch.', arabic: 'الحقيبة عملية.' },
      { german: 'Der Tipp ist praktisch.', arabic: 'النصيحة عملية.' },
      { german: 'Praktische Übungen festigen das Wissen.', arabic: 'التدريبات العملية ترسخ المعرفة.' },
      { german: 'Der Plan ist im Alltag praktisch.', arabic: 'الخطة عملية في الحياة اليومية.' }
    ],
    question1: {
      questionGerman: 'Ist der Test praktisch?',
      questionArabic: 'هل الاختبار عملي؟',
      answerGerman: 'Nein, zuerst ist er theoretisch.',
      answerArabic: 'لا، أولاً هو نظري.'
    },
    sentences2: [
      { german: 'Das ist theoretisch.', arabic: 'هذا نظري.' },
      { german: 'Der Teil ist theoretisch.', arabic: 'الجزء نظري.' },
      { german: 'Die Frage ist theoretisch.', arabic: 'السؤال نظري.' },
      { german: 'Theoretisches Wissen braucht Praxis.', arabic: 'المعرفة النظرية تحتاج تطبيقاً.' },
      { german: 'Der Kurs beginnt mit Theorie.', arabic: 'تبدأ الدورة بالجانب النظري.' }
    ],
    question2: {
      questionGerman: 'Ist die Frage theoretisch?',
      questionArabic: 'هل السؤال نظري؟',
      answerGerman: 'Nein, sie ist praktisch.',
      answerArabic: 'لا، إنه عملي.'
    }
  },
  {
    id: 131,
    level: 'A2',
    german1: 'billig',
    arabic1: 'زهيد / رخيص',
    german2: 'wertvoll',
    arabic2: 'ثمّين / قيّم',
    sentences1: [
      { german: 'Das ist billig.', arabic: 'هذا رخيص.' },
      { german: 'Der Kauf war billig.', arabic: 'الشراء كان رخيصاً.' },
      { german: 'Plastik ist billig.', arabic: 'البلاستيك رخيص.' },
      { german: 'Billige Teile gehen schneller kaputt.', arabic: 'القطع الرخيصة تتعطل أسرع.' },
      { german: 'Die Kopie war sehr billig.', arabic: 'النسخة كانت رخيصة جداً.' }
    ],
    question1: {
      questionGerman: 'Ist die Uhr billig?',
      questionArabic: 'هل الساعة رخيصة؟',
      answerGerman: 'Nein, sie ist sehr wertvoll.',
      answerArabic: 'لا، إنها ثمينة جداً.'
    },
    sentences2: [
      { german: 'Das ist wertvoll.', arabic: 'هذا ثمين.' },
      { german: 'Zeit ist wertvoll.', arabic: 'الوقت ثمين.' },
      { german: 'Das Stück ist wertvoll.', arabic: 'القطعة ثمينة.' },
      { german: 'Wertvolle Daten sichern wir täglich.', arabic: 'البيانات القيّمة نحفظها يومياً.' },
      { german: 'Erfahrung ist besonders wertvoll.', arabic: 'الخبرة ثمينة بشكل خاص.' }
    ],
    question2: {
      questionGerman: 'Ist das Bild wertvoll?',
      questionArabic: 'هل اللوحة ثمينة؟',
      answerGerman: 'Nein, es ist billig.',
      answerArabic: 'لا، إنها رخيصة.'
    }
  },
  {
    id: 132,
    level: 'A2',
    german1: 'frisch',
    arabic1: 'طازج',
    german2: 'alt',
    arabic2: 'بايت / قديم',
    sentences1: [
      { german: 'Das Brot ist frisch.', arabic: 'الخبز طازج.' },
      { german: 'Die Luft ist frisch.', arabic: 'الهواء منعش.' },
      { german: 'Obst ist frisch.', arabic: 'الفاكهة طازجة.' },
      { german: 'Frisches Gemüse kaufen wir am Markt.', arabic: 'الخضار الطازجة نشتريها من السوق.' },
      { german: 'Morgens ist die Luft frisch.', arabic: 'صباحاً يكون الهواء منعشاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Kuchen frisch?',
      questionArabic: 'هل الكعكة طازجة؟',
      answerGerman: 'Nein, er ist von gestern.',
      answerArabic: 'لا، إنها من الأمس.'
    },
    sentences2: [
      { german: 'Das Brot ist alt.', arabic: 'الخبز بايت.' },
      { german: 'Die Milch ist alt.', arabic: 'الحليب قديم.' },
      { german: 'Der Saft ist alt.', arabic: 'العصير قديم.' },
      { german: 'Altes Brot nutzen wir für Suppe.', arabic: 'الخبز البايت نستخدمه للحساء.' },
      { german: 'Alte Ware sortieren wir aus.', arabic: 'البضاعة القديمة نستبعدها.' }
    ],
    question2: {
      questionGerman: 'Ist die Ware alt?',
      questionArabic: 'هل البضاعة قديمة؟',
      answerGerman: 'Nein, sie ist frisch.',
      answerArabic: 'لا، إنها طازجة.'
    }
  },
  {
    id: 133,
    level: 'A2',
    german1: 'scharf',
    arabic1: 'واضح / حاد',
    german2: 'verschwommen',
    arabic2: 'مشوش / ضبابي',
    sentences1: [
      { german: 'Das Bild ist scharf.', arabic: 'الصورة واضحة.' },
      { german: 'Der Blick ist scharf.', arabic: 'النظرة حادة.' },
      { german: 'Die Kante ist scharf.', arabic: 'الحافة حادة.' },
      { german: 'Scharfe Fotos zeigen jedes Detail.', arabic: 'الصور الواضحة تُظهر كل تفصيل.' },
      { german: 'Die Kamera stellt scharf ein.', arabic: 'الكاميرا تضبط التركيز بوضوح.' }
    ],
    question1: {
      questionGerman: 'Ist das Foto scharf?',
      questionArabic: 'هل الصورة واضحة؟',
      answerGerman: 'Nein, im Dunkeln ist es verschwommen.',
      answerArabic: 'لا، في الظلام تكون مشوشة.'
    },
    sentences2: [
      { german: 'Das Bild ist verschwommen.', arabic: 'الصورة مشوشة.' },
      { german: 'Die Schrift ist verschwommen.', arabic: 'الكتابة ضبابية.' },
      { german: 'Alles ist verschwommen.', arabic: 'كل شيء مشوش.' },
      { german: 'Verschwommene Linien lesen wir schwer.', arabic: 'الخطوط الضبابية نقرأها بصعوبة.' },
      { german: 'Ohne Brille sehe ich verschwommen.', arabic: 'من دون نظارة أرى بشكل ضبابي.' }
    ],
    question2: {
      questionGerman: 'Ist die Sicht verschwommen?',
      questionArabic: 'هل الرؤية ضبابية؟',
      answerGerman: 'Nein, sie ist scharf.',
      answerArabic: 'لا، إنها واضحة.'
    }
  },
  {
    id: 134,
    level: 'A2',
    german1: 'glatt',
    arabic1: 'أملس / زلق',
    german2: 'rau',
    arabic2: 'خشن',
    sentences1: [
      { german: 'Der Boden ist glatt.', arabic: 'الأرضية زلقة.' },
      { german: 'Der Stein ist glatt.', arabic: 'الحجر أملس.' },
      { german: 'Die Fläche ist glatt.', arabic: 'السطح أملس.' },
      { german: 'Bei Frost werden Straßen glatt.', arabic: 'عند الصقيع تصبح الطرق زلقة.' },
      { german: 'Glattes Glas spiegelt stark.', arabic: 'الزجاج الأملس يعكس بقوة.' }
    ],
    question1: {
      questionGerman: 'Ist die Wand glatt?',
      questionArabic: 'هل الجدار أملس؟',
      answerGerman: 'Nein, der Putz ist rau.',
      answerArabic: 'لا، الطلاء خشن.'
    },
    sentences2: [
      { german: 'Der Stoff ist rau.', arabic: 'القماش خشن.' },
      { german: 'Die Rinde ist rau.', arabic: 'اللحاء خشن.' },
      { german: 'Der Wind ist rau.', arabic: 'الرياح قاسية.' },
      { german: 'Raue Hände cremen wir abends ein.', arabic: 'الأيدي الخشنة نرطبها مساءً.' },
      { german: 'Auf rauer Oberfläche hält Farbe gut.', arabic: 'على السطح الخشن يثبت الطلاء جيداً.' }
    ],
    question2: {
      questionGerman: 'Ist der Boden rau?',
      questionArabic: 'هل الأرضية خشنة؟',
      answerGerman: 'Nein, er ist glatt.',
      answerArabic: 'لا، إنها ملساء.'
    }
  },
  {
    id: 135,
    level: 'A2',
    german1: 'gerade',
    arabic1: 'مستقيم',
    german2: 'krumm',
    arabic2: 'معوج / منحني',
    sentences1: [
      { german: 'Die Linie ist gerade.', arabic: 'الخط مستقيم.' },
      { german: 'Der Weg ist gerade.', arabic: 'الطريق مستقيم.' },
      { german: 'Der Strich ist gerade.', arabic: 'الشرطة مستقيمة.' },
      { german: 'Gerade Linien wirken ruhig und klar.', arabic: 'الخطوط المستقيمة تبدو هادئة وواضحة.' },
      { german: 'Stellen Sie das Bild gerade.', arabic: 'اضبطوا الصورة بشكل مستقيم.' }
    ],
    question1: {
      questionGerman: 'Ist das Rohr gerade?',
      questionArabic: 'هل الأنبوب مستقيم؟',
      answerGerman: 'Nein, es ist leicht krumm.',
      answerArabic: 'لا، إنه معوج قليلاً.'
    },
    sentences2: [
      { german: 'Der Ast ist krumm.', arabic: 'الغصن معوج.' },
      { german: 'Die Linie ist krumm.', arabic: 'الخط معوج.' },
      { german: 'Der Nagel ist krumm.', arabic: 'المسمار معوج.' },
      { german: 'Krumme Nägel sortieren wir aus.', arabic: 'المسامير المعوجة نستبعدها.' },
      { german: 'Der Rahmen hängt etwas krumm.', arabic: 'الإطار معلق بشكل مائل قليلاً.' }
    ],
    question2: {
      questionGerman: 'Ist der Weg krumm?',
      questionArabic: 'هل الطريق معوج؟',
      answerGerman: 'Nein, er ist gerade.',
      answerArabic: 'لا، إنه مستقيم.'
    }
  },
  {
    id: 136,
    level: 'A2',
    german1: 'tief',
    arabic1: 'عميق',
    german2: 'flach',
    arabic2: 'ضحل / مسطح',
    sentences1: [
      { german: 'Der See ist tief.', arabic: 'البحيرة عميقة.' },
      { german: 'Das Loch ist tief.', arabic: 'الحفرة عميقة.' },
      { german: 'Der Schlaf ist tief.', arabic: 'النوم عميق.' },
      { german: 'Tiefe Gewässer sind oft kalt.', arabic: 'المياه العميقة غالباً باردة.' },
      { german: 'Wir atmen tief durch.', arabic: 'نتنفس بعمق.' }
    ],
    question1: {
      questionGerman: 'Ist das Becken tief?',
      questionArabic: 'هل الحوض عميق؟',
      answerGerman: 'Nein, am Rand ist es flach.',
      answerArabic: 'لا، عند الحافة هو ضحل.'
    },
    sentences2: [
      { german: 'Das Wasser ist flach.', arabic: 'الماء ضحل.' },
      { german: 'Der Teller ist flach.', arabic: 'الطبق مسطح.' },
      { german: 'Das Dach ist flach.', arabic: 'السقف مسطح.' },
      { german: 'Flache Schalen eignen sich gut.', arabic: 'الأطباق المسطحة مناسبة جداً.' },
      { german: 'Flaches Ufer hilft Kindern.', arabic: 'الشاطئ الضحل يساعد الأطفال.' }
    ],
    question2: {
      questionGerman: 'Ist der Fluss flach?',
      questionArabic: 'هل النهر ضحل؟',
      answerGerman: 'Nein, er ist tief.',
      answerArabic: 'لا، إنه عميق.'
    }
  },
  {
    id: 137,
    level: 'A2',
    german1: 'eng',
    arabic1: 'ضيق',
    german2: 'weit',
    arabic2: 'واسع / فضفاض',
    sentences1: [
      { german: 'Die Jacke ist eng.', arabic: 'السترة ضيقة.' },
      { german: 'Der Flur ist eng.', arabic: 'الممر ضيق.' },
      { german: 'Die Schuhe sind eng.', arabic: 'الأحذية ضيقة.' },
      { german: 'Enge Gassen sind im Sommer kühl.', arabic: 'الأزقة الضيقة تكون باردة في الصيف.' },
      { german: 'Zu enge Schuhe drücken.', arabic: 'الأحذية الضيقة جداً تضغط على القدم.' }
    ],
    question1: {
      questionGerman: 'Ist der Mantel eng?',
      questionArabic: 'هل المعطف ضيق؟',
      answerGerman: 'Nein, er sitzt ziemlich weit.',
      answerArabic: 'لا، مقاسه واسع إلى حد ما.'
    },
    sentences2: [
      { german: 'Der Raum ist weit.', arabic: 'المكان واسع.' },
      { german: 'Die Hose ist weit.', arabic: 'البنطال واسع.' },
      { german: 'Der Blick ist weit.', arabic: 'النظرة واسعة.' },
      { german: 'Weite Kleidung ist im Sommer angenehm.', arabic: 'الملابس الواسعة مريحة في الصيف.' },
      { german: 'Ein weiter Saal bietet viel Platz.', arabic: 'القاعة الواسعة توفر مساحة كبيرة.' }
    ],
    question2: {
      questionGerman: 'Ist der Schnitt weit?',
      questionArabic: 'هل القصة واسعة؟',
      answerGerman: 'Nein, sie ist eng.',
      answerArabic: 'لا، إنها ضيقة.'
    }
  },
  {
    id: 138,
    level: 'A2',
    german1: 'süß',
    arabic1: 'لطيف / جذاب',
    german2: 'streng',
    arabic2: 'جاد / قاسٍ',
    sentences1: [
      { german: 'Das Tier ist süß.', arabic: 'الحيوان لطيف.' },
      { german: 'Die Idee ist süß.', arabic: 'الفكرة لطيفة.' },
      { german: 'Das Bild ist süß.', arabic: 'الصورة لطيفة.' },
      { german: 'Süße Grüße stehen auf der Karte.', arabic: 'تحيات لطيفة مكتوبة على البطاقة.' },
      { german: 'Der Welpe wirkt sehr süß.', arabic: 'الجرو يبدو لطيفاً جداً.' }
    ],
    question1: {
      questionGerman: 'Ist der Ton süß?',
      questionArabic: 'هل النبرة لطيفة؟',
      answerGerman: 'Nein, der Text ist streng.',
      answerArabic: 'لا، النص صارم.'
    },
    sentences2: [
      { german: 'Die Regel ist streng.', arabic: 'القاعدة صارمة.' },
      { german: 'Der Blick ist streng.', arabic: 'النظرة صارمة.' },
      { german: 'Das Gesetz ist streng.', arabic: 'القانون صارم.' },
      { german: 'Strenge Regeln schützen alle.', arabic: 'القواعد الصارمة تحمي الجميع.' },
      { german: 'Der Rahmen bleibt streng.', arabic: 'الإطار يبقى صارماً.' }
    ],
    question2: {
      questionGerman: 'Ist die Linie streng?',
      questionArabic: 'هل الخط صارم؟',
      answerGerman: 'Nein, sie ist süß.',
      answerArabic: 'لا، إنها لطيفة.'
    }
  },
  {
    id: 139,
    level: 'A2',
    german1: 'ruhig',
    arabic1: 'هادئ',
    german2: 'nervös',
    arabic2: 'متوتر / عصبي',
    sentences1: [
      { german: 'Ich bin ruhig.', arabic: 'أنا هادئ.' },
      { german: 'Sie bleibt ruhig.', arabic: 'هي تبقى هادئة.' },
      { german: 'Der Tag ist ruhig.', arabic: 'اليوم هادئ.' },
      { german: 'Ruhige Musik hilft beim Einschlafen.', arabic: 'الموسيقى الهادئة تساعد على النوم.' },
      { german: 'Ein ruhiger Atem senkt Stress.', arabic: 'التنفس الهادئ يقلل التوتر.' }
    ],
    question1: {
      questionGerman: 'Bist du vor dem Test ruhig?',
      questionArabic: 'هل أنت هادئ قبل الاختبار؟',
      answerGerman: 'Nein, ein wenig bin ich nervös.',
      answerArabic: 'لا، أنا متوتر قليلاً.'
    },
    sentences2: [
      { german: 'Ich bin nervös.', arabic: 'أنا متوتر.' },
      { german: 'Er ist nervös.', arabic: 'هو متوتر.' },
      { german: 'Alle sind nervös.', arabic: 'الجميع متوترون.' },
      { german: 'Vor dem Vortrag sind viele nervös.', arabic: 'قبل المحاضرة يكون كثيرون متوترين.' },
      { german: 'Nervöse Hände zittern leicht.', arabic: 'الأيدي المتوترة ترتجف قليلاً.' }
    ],
    question2: {
      questionGerman: 'Ist die Gruppe nervös?',
      questionArabic: 'هل المجموعة متوترة؟',
      answerGerman: 'Nein, sie ist ruhig.',
      answerArabic: 'لا، إنها هادئة.'
    }
  },
  {
    id: 140,
    level: 'A2',
    german1: 'zufrieden',
    arabic1: 'راضٍ',
    german2: 'unzufrieden',
    arabic2: 'غير راضٍ',
    sentences1: [
      { german: 'Ich bin zufrieden.', arabic: 'أنا راضٍ.' },
      { german: 'Die Gäste sind zufrieden.', arabic: 'الضيوف راضون.' },
      { german: 'Das Team ist zufrieden.', arabic: 'الفريق راضٍ.' },
      { german: 'Zufriedene Kunden kommen gern wieder.', arabic: 'العملاء الراضون يعودون بسرور.' },
      { german: 'Mit dem Ergebnis bin ich zufrieden.', arabic: 'أنا راضٍ عن النتيجة.' }
    ],
    question1: {
      questionGerman: 'Sind alle zufrieden?',
      questionArabic: 'هل الجميع راضون؟',
      answerGerman: 'Nein, einige sind unzufrieden.',
      answerArabic: 'لا، بعضهم غير راضٍ.'
    },
    sentences2: [
      { german: 'Er ist unzufrieden.', arabic: 'هو غير راضٍ.' },
      { german: 'Sie ist unzufrieden.', arabic: 'هي غير راضية.' },
      { german: 'Viele sind unzufrieden.', arabic: 'كثيرون غير راضين.' },
      { german: 'Unzufriedene Gäste melden Probleme.', arabic: 'الضيوف غير الراضين يبلغون عن المشكلات.' },
      { german: 'Mit dem Tempo war sie unzufrieden.', arabic: 'لم تكن راضية عن السرعة.' }
    ],
    question2: {
      questionGerman: 'Ist der Kunde unzufrieden?',
      questionArabic: 'هل العميل غير راضٍ؟',
      answerGerman: 'Nein, er ist zufrieden.',
      answerArabic: 'لا، إنه راضٍ.'
    }
  },
  {
    id: 141,
    level: 'A2',
    german1: 'stolz',
    arabic1: 'فخور',
    german2: 'beschämt',
    arabic2: 'خجلان / محرج',
    sentences1: [
      { german: 'Ich bin stolz.', arabic: 'أنا فخور.' },
      { german: 'Sie ist stolz.', arabic: 'هي فخورة.' },
      { german: 'Alle sind stolz.', arabic: 'الجميع فخورون.' },
      { german: 'Eltern sind oft stolz auf Kinder.', arabic: 'الآباء غالباً فخورون بأبنائهم.' },
      { german: 'Auf das Team bin ich stolz.', arabic: 'أنا فخور بالفريق.' }
    ],
    question1: {
      questionGerman: 'Wirkt er stolz?',
      questionArabic: 'هل يبدو فخوراً؟',
      answerGerman: 'Nein, nach dem Fehler ist er beschämt.',
      answerArabic: 'لا، بعد الخطأ يشعر بالخجل.'
    },
    sentences2: [
      { german: 'Er ist beschämt.', arabic: 'هو خجلان.' },
      { german: 'Sie ist beschämt.', arabic: 'هي محرجة.' },
      { german: 'Ich bin beschämt.', arabic: 'أنا محرج.' },
      { german: 'Nach dem Irrtum schwieg er beschämt.', arabic: 'بعد الخطأ صمت وهو خجلان.' },
      { german: 'Beschämte Blicke sagen oft genug.', arabic: 'النظرات المحرجة تكفي غالباً.' }
    ],
    question2: {
      questionGerman: 'Ist sie beschämt?',
      questionArabic: 'هل هي محرجة؟',
      answerGerman: 'Nein, sie ist stolz.',
      answerArabic: 'لا، إنها فخورة.'
    }
  },
  {
    id: 142,
    level: 'A2',
    german1: 'dankbar',
    arabic1: 'ممتن / شاكر',
    german2: 'undankbar',
    arabic2: 'ناكر للجميل',
    sentences1: [
      { german: 'Ich bin dankbar.', arabic: 'أنا ممتن.' },
      { german: 'Wir sind dankbar.', arabic: 'نحن ممتنون.' },
      { german: 'Sie ist dankbar.', arabic: 'هي ممتنة.' },
      { german: 'Für jede Hilfe bin ich dankbar.', arabic: 'أنا ممتن لكل مساعدة.' },
      { german: 'Dankbare Worte freuen das Team.', arabic: 'الكلمات الممتنة تسعد الفريق.' }
    ],
    question1: {
      questionGerman: 'War die Reaktion dankbar?',
      questionArabic: 'هل كان رد الفعل شاكراً؟',
      answerGerman: 'Nein, das klang undankbar.',
      answerArabic: 'لا، بدا ناكراً للجميل.'
    },
    sentences2: [
      { german: 'Das ist undankbar.', arabic: 'هذا نكران للجميل.' },
      { german: 'Er ist undankbar.', arabic: 'هو ناكر للجميل.' },
      { german: 'Die Rolle ist undankbar.', arabic: 'الدور غير مقدّر.' },
      { german: 'Undankbare Worte verletzen schnell.', arabic: 'الكلمات الجاحدة تجرح بسرعة.' },
      { german: 'Diese Aufgabe ist oft undankbar.', arabic: 'هذه المهمة غالباً غير مقدّرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Antwort undankbar?',
      questionArabic: 'هل الجواب ناكر للجميل؟',
      answerGerman: 'Nein, sie ist dankbar.',
      answerArabic: 'لا، إنه ممتن.'
    }
  },
  {
    id: 143,
    level: 'A2',
    german1: 'bekannt',
    arabic1: 'مشهور',
    german2: 'unbekannt',
    arabic2: 'مغمور / غير معروف',
    sentences1: [
      { german: 'Der Ort ist bekannt.', arabic: 'المكان مشهور.' },
      { german: 'Das Buch ist bekannt.', arabic: 'الكتاب مشهور.' },
      { german: 'Sie ist bekannt.', arabic: 'هي مشهورة.' },
      { german: 'Bekannte Museen ziehen Gäste an.', arabic: 'المتاحف المشهورة تجذب الزوار.' },
      { german: 'Dieser Song ist weltweit bekannt.', arabic: 'هذه الأغنية مشهورة عالمياً.' }
    ],
    question1: {
      questionGerman: 'Ist die Band bekannt?',
      questionArabic: 'هل الفرقة مشهورة؟',
      answerGerman: 'Nein, hier ist sie noch unbekannt.',
      answerArabic: 'لا، هنا لا تزال غير معروفة.'
    },
    sentences2: [
      { german: 'Die Band ist unbekannt.', arabic: 'الفرقة مغمورة.' },
      { german: 'Der Autor ist unbekannt.', arabic: 'الكاتب غير معروف.' },
      { german: 'Das Lied ist unbekannt.', arabic: 'الأغنية غير معروفة.' },
      { german: 'Unbekannte Künstler spielen oft klein.', arabic: 'الفنانون المغمورون يعزفون غالباً في أماكن صغيرة.' },
      { german: 'Der Name blieb mir unbekannt.', arabic: 'بقي الاسم غير معروف لي.' }
    ],
    question2: {
      questionGerman: 'Ist der Film unbekannt?',
      questionArabic: 'هل الفيلم غير معروف؟',
      answerGerman: 'Nein, er ist bekannt.',
      answerArabic: 'لا، إنه مشهور.'
    }
  },
  {
    id: 144,
    level: 'A2',
    german1: 'beliebt',
    arabic1: 'محبوب',
    german2: 'unbeliebt',
    arabic2: 'غير محبوب',
    sentences1: [
      { german: 'Das Café ist beliebt.', arabic: 'المقهى محبوب.' },
      { german: 'Sie ist beliebt.', arabic: 'هي محبوبة.' },
      { german: 'Der Park ist beliebt.', arabic: 'الحديقة محبوبة.' },
      { german: 'Beliebte Kurse sind schnell voll.', arabic: 'الدورات المحبوبة تمتلئ بسرعة.' },
      { german: 'Der Lehrer ist sehr beliebt.', arabic: 'المعلم محبوب جداً.' }
    ],
    question1: {
      questionGerman: 'Ist die Regel beliebt?',
      questionArabic: 'هل القاعدة محبوبة؟',
      answerGerman: 'Nein, sie ist eher unbeliebt.',
      answerArabic: 'لا، إنها غير محبوبة إلى حد ما.'
    },
    sentences2: [
      { german: 'Die Regel ist unbeliebt.', arabic: 'القاعدة غير محبوبة.' },
      { german: 'Der Termin ist unbeliebt.', arabic: 'الموعد غير محبوب.' },
      { german: 'Das ist unbeliebt.', arabic: 'هذا غير محبوب.' },
      { german: 'Unbeliebte Aufgaben teilen wir fair.', arabic: 'المهام غير المحبوبة نوزعها بعدل.' },
      { german: 'Frühe Schichten sind oft unbeliebt.', arabic: 'المناوبات المبكرة غالباً غير محبوبة.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme unbeliebt?',
      questionArabic: 'هل الإجراء غير محبوب؟',
      answerGerman: 'Nein, er ist beliebt.',
      answerArabic: 'لا، إنه محبوب.'
    }
  },
  {
    id: 145,
    level: 'A2',
    german1: 'interessant',
    arabic1: 'مثير للاهتمام',
    german2: 'langweilig',
    arabic2: 'ممل',
    sentences1: [
      { german: 'Das Buch ist interessant.', arabic: 'الكتاب مثير للاهتمام.' },
      { german: 'Der Film ist interessant.', arabic: 'الفيلم مثير للاهتمام.' },
      { german: 'Das Thema ist interessant.', arabic: 'الموضوع مثير للاهتمام.' },
      { german: 'Interessante Vorträge halten wach.', arabic: 'المحاضرات الشيقة تبقي منتبهاً.' },
      { german: 'Die Frage ist sehr interessant.', arabic: 'السؤال مثير للاهتمام جداً.' }
    ],
    question1: {
      questionGerman: 'War die Sitzung interessant?',
      questionArabic: 'هل كانت الجلسة مثيرة للاهتمام؟',
      answerGerman: 'Nein, sie war ziemlich langweilig.',
      answerArabic: 'لا، كانت مملة إلى حد ما.'
    },
    sentences2: [
      { german: 'Der Film ist langweilig.', arabic: 'الفيلم ممل.' },
      { german: 'Das ist langweilig.', arabic: 'هذا ممل.' },
      { german: 'Die Pause ist langweilig.', arabic: 'الاستراحة مملة.' },
      { german: 'Langweilige Texte lesen wir ungern.', arabic: 'النصوص المملة نقرأها على مضض.' },
      { german: 'Ohne Beispiele wirkt es langweilig.', arabic: 'من دون أمثلة يبدو مملاً.' }
    ],
    question2: {
      questionGerman: 'Ist der Kurs langweilig?',
      questionArabic: 'هل الدورة مملة؟',
      answerGerman: 'Nein, er ist interessant.',
      answerArabic: 'لا، إنها مثيرة للاهتمام.'
    }
  },
  {
    id: 146,
    level: 'A2',
    german1: 'spannend',
    arabic1: 'مشوّق',
    german2: 'langweilig',
    arabic2: 'ممل',
    sentences1: [
      { german: 'Das Spiel ist spannend.', arabic: 'المباراة مشوّقة.' },
      { german: 'Das Buch ist spannend.', arabic: 'الكتاب مشوّق.' },
      { german: 'Der Anfang ist spannend.', arabic: 'البداية مشوّقة.' },
      { german: 'Spannende Geschichten fesseln Leser.', arabic: 'القصص المشوّقة تشد القراء.' },
      { german: 'Der Abend war sehr spannend.', arabic: 'المساء كان مشوّقاً جداً.' }
    ],
    question1: {
      questionGerman: 'Ist das Ende spannend?',
      questionArabic: 'هل النهاية مشوّقة؟',
      answerGerman: 'Nein, der Mittelteil war langweilig.',
      answerArabic: 'لا، الجزء الأوسط كان مملاً.'
    },
    sentences2: [
      { german: 'Das ist langweilig.', arabic: 'هذا ممل.' },
      { german: 'Der Weg ist langweilig.', arabic: 'الطريق ممل.' },
      { german: 'Die Wartezeit ist langweilig.', arabic: 'وقت الانتظار ممل.' },
      { german: 'Langweilige Routinen ändern wir.', arabic: 'الروتين الممل نغيّره.' },
      { german: 'Der Film zog sich langweilig hin.', arabic: 'امتد الفيلم بشكل ممل.' }
    ],
    question2: {
      questionGerman: 'Ist der Vortrag langweilig?',
      questionArabic: 'هل المحاضرة مملة؟',
      answerGerman: 'Nein, er ist spannend.',
      answerArabic: 'لا، إنها مشوّقة.'
    }
  },
  {
    id: 147,
    level: 'A2',
    german1: 'schwierig',
    arabic1: 'صعب / شاق',
    german2: 'leicht',
    arabic2: 'سهل / يسير',
    sentences1: [
      { german: 'Die Lage ist schwierig.', arabic: 'الوضع صعب.' },
      { german: 'Die Frage ist schwierig.', arabic: 'السؤال صعب.' },
      { german: 'Das ist schwierig.', arabic: 'هذا شاق.' },
      { german: 'Schwierige Fälle besprechen wir im Team.', arabic: 'الحالات الصعبة نناقشها في الفريق.' },
      { german: 'Der Start war etwas schwierig.', arabic: 'البداية كانت صعبة قليلاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Aufgabe schwierig?',
      questionArabic: 'هل المهمة صعبة؟',
      answerGerman: 'Nein, mit Übung ist sie leicht.',
      answerArabic: 'لا، بالتدريب تصبح سهلة.'
    },
    sentences2: [
      { german: 'Das ist leicht.', arabic: 'هذا سهل.' },
      { german: 'Der Text ist leicht.', arabic: 'النص سهل.' },
      { german: 'Die Übung ist leicht.', arabic: 'التمرين سهل.' },
      { german: 'Leichte Aufgaben wärmen uns auf.', arabic: 'المهام السهلة تهيئنا للبداية.' },
      { german: 'Der Weg fällt mir leicht.', arabic: 'الطريق يبدو لي يسيراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Test leicht?',
      questionArabic: 'هل الاختبار سهل؟',
      answerGerman: 'Nein, er ist schwierig.',
      answerArabic: 'لا، إنه صعب.'
    }
  },
  {
    id: 148,
    level: 'A2',
    german1: 'kompliziert',
    arabic1: 'معقد',
    german2: 'einfach',
    arabic2: 'بسيط',
    sentences1: [
      { german: 'Das ist kompliziert.', arabic: 'هذا معقد.' },
      { german: 'Der Plan ist kompliziert.', arabic: 'الخطة معقدة.' },
      { german: 'Die Lage ist kompliziert.', arabic: 'الوضع معقد.' },
      { german: 'Komplizierte Regeln erklären wir genau.', arabic: 'القواعد المعقدة نشرحها بدقة.' },
      { german: 'Der Vertrag wirkt kompliziert.', arabic: 'العقد يبدو معقداً.' }
    ],
    question1: {
      questionGerman: 'Ist die Lösung kompliziert?',
      questionArabic: 'هل الحل معقد؟',
      answerGerman: 'Nein, sie ist ganz einfach.',
      answerArabic: 'لا، إنه بسيط تماماً.'
    },
    sentences2: [
      { german: 'Das ist einfach.', arabic: 'هذا بسيط.' },
      { german: 'Der Weg ist einfach.', arabic: 'الطريق بسيط.' },
      { german: 'Die Idee ist einfach.', arabic: 'الفكرة بسيطة.' },
      { german: 'Einfache Schritte helfen beim Start.', arabic: 'الخطوات البسيطة تساعد في البداية.' },
      { german: 'Das Tool ist einfach gebaut.', arabic: 'الأداة مبنية ببساطة.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf einfach?',
      questionArabic: 'هل الإجراء بسيط؟',
      answerGerman: 'Nein, er ist kompliziert.',
      answerArabic: 'لا، إنه معقد.'
    }
  },
  {
    id: 149,
    level: 'A2',
    german1: 'selten',
    arabic1: 'نادر',
    german2: 'häufig',
    arabic2: 'متكرر / شائع',
    sentences1: [
      { german: 'Das ist selten.', arabic: 'هذا نادر.' },
      { german: 'Der Fehler ist selten.', arabic: 'الخطأ نادر.' },
      { german: 'Frost ist selten.', arabic: 'الصقيع نادر.' },
      { german: 'Seltene Arten schützen wir besonders.', arabic: 'الأنواع النادرة نحميها بشكل خاص.' },
      { german: 'Solche Fälle kommen selten vor.', arabic: 'حالات كهذه تحدث نادراً.' }
    ],
    question1: {
      questionGerman: 'Ist der Regen selten?',
      questionArabic: 'هل المطر نادر؟',
      answerGerman: 'Nein, im Herbst ist er häufig.',
      answerArabic: 'لا، في الخريف يكون متكرراً.'
    },
    sentences2: [
      { german: 'Das ist häufig.', arabic: 'هذا شائع.' },
      { german: 'Der Fehler ist häufig.', arabic: 'الخطأ متكرر.' },
      { german: 'Stau ist häufig.', arabic: 'الازدحام شائع.' },
      { german: 'Häufige Fragen sammeln wir hier.', arabic: 'الأسئلة الشائعة نجمعها هنا.' },
      { german: 'Er kommt häufig zu spät.', arabic: 'هو يتأخر بشكل متكرر.' }
    ],
    question2: {
      questionGerman: 'Ist das Problem häufig?',
      questionArabic: 'هل المشكلة شائعة؟',
      answerGerman: 'Nein, es ist selten.',
      answerArabic: 'لا، إنها نادرة.'
    }
  },
  {
    id: 150,
    level: 'A2',
    german1: 'normal',
    arabic1: 'عادي / طبيعي',
    german2: 'seltsam',
    arabic2: 'غريب / عجيب',
    sentences1: [
      { german: 'Das ist normal.', arabic: 'هذا عادي.' },
      { german: 'Der Tag ist normal.', arabic: 'اليوم عادي.' },
      { german: 'Das Tempo ist normal.', arabic: 'السرعة طبيعية.' },
      { german: 'Normale Schwankungen sind okay.', arabic: 'التقلبات الطبيعية مقبولة.' },
      { german: 'Alles läuft heute normal.', arabic: 'كل شيء يسير اليوم بشكل طبيعي.' }
    ],
    question1: {
      questionGerman: 'War der Ton normal?',
      questionArabic: 'هل كانت النبرة طبيعية؟',
      answerGerman: 'Nein, das klang seltsam.',
      answerArabic: 'لا، بدا ذلك غريباً.'
    },
    sentences2: [
      { german: 'Das ist seltsam.', arabic: 'هذا غريب.' },
      { german: 'Der Geruch ist seltsam.', arabic: 'الرائحة غريبة.' },
      { german: 'Der Plan ist seltsam.', arabic: 'الخطة غريبة.' },
      { german: 'Seltsame Geräusche prüfen wir.', arabic: 'الأصوات الغريبة نفحصها.' },
      { german: 'Die Nachricht wirkte seltsam.', arabic: 'الرسالة بدت غريبة.' }
    ],
    question2: {
      questionGerman: 'Ist das Verhalten seltsam?',
      questionArabic: 'هل السلوك غريب؟',
      answerGerman: 'Nein, es ist normal.',
      answerArabic: 'لا، إنه طبيعي.'
    }
  }
  ,
 {
    id: 151,
    level: 'A2',
    german1: 'ehrlich',
    arabic1: 'واضح / صريح',
    german2: 'zweideutig',
    arabic2: 'غامض / ذو وجهين',
    sentences1: [
      { german: 'Das ist ehrlich.', arabic: 'هذا صريح.' },
      { german: 'Er spricht ehrlich.', arabic: 'هو يتحدث بصراحة.' },
      { german: 'Der Ton ist ehrlich.', arabic: 'النبرة صريحة.' },
      { german: 'Ehrliche Worte klären den Streit.', arabic: 'الكلمات الصريحة تحسم الخلاف.' },
      { german: 'Wir mögen ehrliche Antworten.', arabic: 'نحن نحب الإجابات الصريحة.' }
    ],
    question1: {
      questionGerman: 'War die Antwort ehrlich?',
      questionArabic: 'هل كان الجواب صريحاً؟',
      answerGerman: 'Nein, sie blieb zweideutig.',
      answerArabic: 'لا، بقي ذا وجهين.'
    },
    sentences2: [
      { german: 'Das ist zweideutig.', arabic: 'هذا غامض.' },
      { german: 'Der Satz ist zweideutig.', arabic: 'الجملة ذات وجهين.' },
      { german: 'Die Antwort ist zweideutig.', arabic: 'الإجابة غامضة.' },
      { german: 'Zweideutige Sätze führen zu Fragen.', arabic: 'الجمل الغامضة تؤدي إلى تساؤلات.' },
      { german: 'Bitte vermeiden Sie zweideutige Worte.', arabic: 'يرجى تجنب الكلمات ذات الوجهين.' }
    ],
    question2: {
      questionGerman: 'Ist die Aussage zweideutig?',
      questionArabic: 'هل العبارة ذات وجهين؟',
      answerGerman: 'Nein, sie ist ehrlich.',
      answerArabic: 'لا، إنها صريحة.'
    }
  },
  {
    id: 152,
    level: 'A2',
    german1: 'zuverlässig',
    arabic1: 'موثوق',
    german2: 'riskant',
    arabic2: 'محفوف بالمخاطر',
    sentences1: [
      { german: 'Das ist zuverlässig.', arabic: 'هذا موثوق.' },
      { german: 'Der Dienst ist zuverlässig.', arabic: 'الخدمة موثوقة.' },
      { german: 'Er ist zuverlässig.', arabic: 'هو موثوق.' },
      { german: 'Zuverlässige Partner helfen im Alltag.', arabic: 'الشركاء الموثوقون يساعدون في الحياة اليومية.' },
      { german: 'Die Anlage läuft zuverlässig.', arabic: 'المنظومة تعمل بموثوقية.' }
    ],
    question1: {
      questionGerman: 'Ist die Route zuverlässig?',
      questionArabic: 'هل المسار موثوق؟',
      answerGerman: 'Nein, bei Sturm ist sie riskant.',
      answerArabic: 'لا، أثناء العاصفة يكون محفوفاً بالمخاطر.'
    },
    sentences2: [
      { german: 'Das ist riskant.', arabic: 'هذا محفوف بالمخاطر.' },
      { german: 'Der Schritt ist riskant.', arabic: 'الخطوة محفوفة بالمخاطر.' },
      { german: 'Die Fahrt ist riskant.', arabic: 'الرحلة خطرة.' },
      { german: 'Riskante Manöver vermeiden wir.', arabic: 'المناورات الخطرة نتجنبها.' },
      { german: 'Ohne Backup ist das riskant.', arabic: 'من دون نسخة احتياطية يكون ذلك خطراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan riskant?',
      questionArabic: 'هل الخطة محفوفة بالمخاطر؟',
      answerGerman: 'Nein, er ist zuverlässig.',
      answerArabic: 'لا، إنها موثوقة.'
    }
  },
  {
    id: 153,
    level: 'A2',
    german1: 'höflich',
    arabic1: 'لبق',
    german2: 'grob',
    arabic2: 'فظ / خشن',
    sentences1: [
      { german: 'Sie ist höflich.', arabic: 'هي لبقة.' },
      { german: 'Der Gruß ist höflich.', arabic: 'التحية لبقة.' },
      { german: 'Er antwortet höflich.', arabic: 'هو يجيب بلباقة.' },
      { german: 'Höfliche Gäste schaffen Ruhe.', arabic: 'الضيوف اللبقون يخلقون هدوءاً.' },
      { german: 'Ein höflicher Ton hilft immer.', arabic: 'النبرة اللطيفة تفيد دائماً.' }
    ],
    question1: {
      questionGerman: 'War der Ton höflich?',
      questionArabic: 'هل كانت النبرة لبقة؟',
      answerGerman: 'Nein, er wirkte grob.',
      answerArabic: 'لا، بدت فظة.'
    },
    sentences2: [
      { german: 'Er ist grob.', arabic: 'هو فظ.' },
      { german: 'Der Schnitt ist grob.', arabic: 'القطع خشن.' },
      { german: 'Das ist grob.', arabic: 'هذا فظ.' },
      { german: 'Grobe Fehler prüfen wir sofort.', arabic: 'الأخطاء الجسيمة نفحصها فوراً.' },
      { german: 'Ein grober Plan reicht nicht.', arabic: 'الخطة التقريبية لا تكفي.' }
    ],
    question2: {
      questionGerman: 'Ist die Kritik grob?',
      questionArabic: 'هل الانتقاد فظ؟',
      answerGerman: 'Nein, sie ist höflich.',
      answerArabic: 'لا، إنه لبق.'
    }
  },
  {
    id: 154,
    level: 'A2',
    german1: 'konstruktiv',
    arabic1: 'بنّاء',
    german2: 'destruktiv',
    arabic2: 'هدّام',
    sentences1: [
      { german: 'Das ist konstruktiv.', arabic: 'هذا بنّاء.' },
      { german: 'Die Kritik ist konstruktiv.', arabic: 'النقد بنّاء.' },
      { german: 'Der Vorschlag ist konstruktiv.', arabic: 'الاقتراح بنّاء.' },
      { german: 'Konstruktive Ideen bringen uns voran.', arabic: 'الأفكار البناءة تدفعنا للأمام.' },
      { german: 'Wir suchen konstruktive Lösungen.', arabic: 'نحن نبحث عن حلول بناءة.' }
    ],
    question1: {
      questionGerman: 'War die Debatte konstruktiv?',
      questionArabic: 'هل كان النقاش بنّاءً؟',
      answerGerman: 'Nein, einige Beiträge waren destruktiv.',
      answerArabic: 'لا، بعض المداخلات كانت هدامة.'
    },
    sentences2: [
      { german: 'Das ist destruktiv.', arabic: 'هذا هدام.' },
      { german: 'Die Kritik ist destruktiv.', arabic: 'النقد هدام.' },
      { german: 'Der Ton ist destruktiv.', arabic: 'النبرة هدامة.' },
      { german: 'Destruktive Kommentare helfen nicht.', arabic: 'التعليقات الهدامة لا تفيد.' },
      { german: 'Ein destruktiver Streit kostet Zeit.', arabic: 'الجدال الهدام يكلف وقتاً.' }
    ],
    question2: {
      questionGerman: 'Ist die Kritik destruktiv?',
      questionArabic: 'هل النقد هدام؟',
      answerGerman: 'Nein, sie ist konstruktiv.',
      answerArabic: 'لا، إنه بنّاء.'
    }
  },
  {
    id: 155,
    level: 'A2',
    german1: 'eindeutig',
    arabic1: 'واضح لا لبس فيه',
    german2: 'mehrdeutig',
    arabic2: 'متعدد المعاني / غامض',
    sentences1: [
      { german: 'Das ist eindeutig.', arabic: 'هذا واضح لا لبس فيه.' },
      { german: 'Die Antwort ist eindeutig.', arabic: 'الإجابة واضحة لا لبس فيها.' },
      { german: 'Das Signal ist eindeutig.', arabic: 'الإشارة واضحة.' },
      { german: 'Eindeutige Regeln sparen Streit.', arabic: 'القواعد الواضحة توفر الخلاف.' },
      { german: 'Das Ergebnis ist eindeutig.', arabic: 'النتيجة واضحة لا لبس فيها.' }
    ],
    question1: {
      questionGerman: 'Ist die Regel eindeutig?',
      questionArabic: 'هل القاعدة واضحة؟',
      answerGerman: 'Nein, der Satz ist mehrdeutig.',
      answerArabic: 'لا، الجملة متعددة المعاني.'
    },
    sentences2: [
      { german: 'Das ist mehrdeutig.', arabic: 'هذا غامض.' },
      { german: 'Der Begriff ist mehrdeutig.', arabic: 'المصطلح متعدد المعاني.' },
      { german: 'Die Formel ist mehrdeutig.', arabic: 'الصيغة غامضة.' },
      { german: 'Mehrdeutige Texte verzögern die Arbeit.', arabic: 'النصوص الغامضة تؤخر العمل.' },
      { german: 'Wir klären mehrdeutige Stellen.', arabic: 'نحن نوضح المواضع الغامضة.' }
    ],
    question2: {
      questionGerman: 'Ist die Frage mehrdeutig?',
      questionArabic: 'هل السؤال متعدد المعاني؟',
      answerGerman: 'Nein, sie ist eindeutig.',
      answerArabic: 'لا، إنه واضح لا لبس فيه.'
    }
  },
  {
    id: 156,
    level: 'A2',
    german1: 'sinnvoll',
    arabic1: 'ذو جدوى / منطقي',
    german2: 'sinnlos',
    arabic2: 'عبثي / بلا جدوى',
    sentences1: [
      { german: 'Das ist sinnvoll.', arabic: 'هذا منطقي.' },
      { german: 'Der Schritt ist sinnvoll.', arabic: 'الخطوة ذات جدوى.' },
      { german: 'Die Pause ist sinnvoll.', arabic: 'الراحة مفيدة.' },
      { german: 'Sinnvolle Regeln schützen alle.', arabic: 'القواعد المفيدة تحمي الجميع.' },
      { german: 'Eine Kopie ist hier sinnvoll.', arabic: 'النسخة هنا ذات جدوى.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung sinnvoll?',
      questionArabic: 'هل التغيير ذو جدوى؟',
      answerGerman: 'Nein, ohne Test ist sie sinnlos.',
      answerArabic: 'لا، من دون اختبار يكون بلا جدوى.'
    },
    sentences2: [
      { german: 'Das ist sinnlos.', arabic: 'هذا بلا جدوى.' },
      { german: 'Der Streit ist sinnlos.', arabic: 'الخلاف عبثي.' },
      { german: 'Die Fahrt ist sinnlos.', arabic: 'الرحلة بلا جدوى.' },
      { german: 'Sinnlose Aufgaben streichen wir.', arabic: 'المهام العبثية نحذفها.' },
      { german: 'Ein langer Streit ist sinnlos.', arabic: 'الجدال الطويل بلا جدوى.' }
    ],
    question2: {
      questionGerman: 'War der Versuch sinnlos?',
      questionArabic: 'هل كانت المحاولة بلا جدوى؟',
      answerGerman: 'Nein, er war sinnvoll.',
      answerArabic: 'لا، كانت ذات جدوى.'
    }
  },
  {
    id: 157,
    level: 'A2',
    german1: 'effektiv',
    arabic1: 'فعّال',
    german2: 'ineffektiv',
    arabic2: 'غير فعّال',
    sentences1: [
      { german: 'Das ist effektiv.', arabic: 'هذا فعّال.' },
      { german: 'Die Methode ist effektiv.', arabic: 'الطريقة فعّالة.' },
      { german: 'Der Plan ist effektiv.', arabic: 'الخطة فعّالة.' },
      { german: 'Effektive Übungen sparen Zeit.', arabic: 'التدريبات الفعّالة توفر الوقت.' },
      { german: 'Das Team arbeitet effektiv.', arabic: 'الفريق يعمل بفعالية.' }
    ],
    question1: {
      questionGerman: 'Ist der Prozess effektiv?',
      questionArabic: 'هل العملية فعّالة؟',
      answerGerman: 'Nein, aktuell ist er ineffektiv.',
      answerArabic: 'لا، حالياً هي غير فعّالة.'
    },
    sentences2: [
      { german: 'Das ist ineffektiv.', arabic: 'هذا غير فعّال.' },
      { german: 'Der Weg ist ineffektiv.', arabic: 'الطريق غير فعّال.' },
      { german: 'Die Methode ist ineffektiv.', arabic: 'الطريقة غير فعّالة.' },
      { german: 'Ineffektive Schritte ändern wir.', arabic: 'الخطوات غير الفعّالة نغيّرها.' },
      { german: 'Der Ablauf war zu ineffektiv.', arabic: 'الإجراء كان غير فعّال جداً.' }
    ],
    question2: {
      questionGerman: 'Ist die Lösung ineffektiv?',
      questionArabic: 'هل الحل غير فعّال؟',
      answerGerman: 'Nein, sie ist effektiv.',
      answerArabic: 'لا، إنه فعّال.'
    }
  },
  {
    id: 158,
    level: 'A2',
    german1: 'flexibel',
    arabic1: 'مرن',
    german2: 'starr',
    arabic2: 'جامد / متصلب',
    sentences1: [
      { german: 'Wir sind flexibel.', arabic: 'نحن مرنون.' },
      { german: 'Der Plan ist flexibel.', arabic: 'الخطة مرنة.' },
      { german: 'Sie ist flexibel.', arabic: 'هي مرنة.' },
      { german: 'Flexible Zeiten helfen Familien.', arabic: 'المواعيد المرنة تساعد العائلات.' },
      { german: 'Ein flexibles System passt sich an.', arabic: 'النظام المرن يتكيف.' }
    ],
    question1: {
      questionGerman: 'Ist die Regel flexibel?',
      questionArabic: 'هل القاعدة مرنة؟',
      answerGerman: 'Nein, in diesem Punkt ist sie starr.',
      answerArabic: 'لا، في هذه النقطة هي جامدة.'
    },
    sentences2: [
      { german: 'Das ist starr.', arabic: 'هذا جامد.' },
      { german: 'Die Regel ist starr.', arabic: 'القاعدة جامدة.' },
      { german: 'Der Plan ist starr.', arabic: 'الخطة جامدة.' },
      { german: 'Starre Vorgaben bremsen Ideen.', arabic: 'القيود الجامدة تعيق الأفكار.' },
      { german: 'Der Ablauf blieb starr.', arabic: 'بقي الإجراء جامداً.' }
    ],
    question2: {
      questionGerman: 'Ist das Modell starr?',
      questionArabic: 'هل النموذج جامد؟',
      answerGerman: 'Nein, es ist flexibel.',
      answerArabic: 'لا، إنه مرن.'
    }
  },
  {
    id: 159,
    level: 'A2',
    german1: 'offen',
    arabic1: 'منفتح',
    german2: 'verschlossen',
    arabic2: 'منغلق / كتوم',
    sentences1: [
      { german: 'Er ist offen.', arabic: 'هو منفتح.' },
      { german: 'Sie ist offen.', arabic: 'هي منفتحة.' },
      { german: 'Das Team ist offen.', arabic: 'الفريق منفتح.' },
      { german: 'Offene Gespräche lösen Konflikte.', arabic: 'الحوارات المنفتحة تحل الخلافات.' },
      { german: 'Wir bleiben offen für Tipps.', arabic: 'نبقى منفتحين على النصائح.' }
    ],
    question1: {
      questionGerman: 'Ist der Nachbar offen?',
      questionArabic: 'هل الجار منفتح؟',
      answerGerman: 'Nein, meistens wirkt er verschlossen.',
      answerArabic: 'لا، غالباً يبدو كتوماً.'
    },
    sentences2: [
      { german: 'Er ist verschlossen.', arabic: 'هو كتوم.' },
      { german: 'Die Tür ist verschlossen.', arabic: 'الباب مغلق.' },
      { german: 'Sie wirkt verschlossen.', arabic: 'هي تبدو منغلقة.' },
      { german: 'Verschlossene Türen öffnen wir später.', arabic: 'الأبواب المغلقة نفتحها لاحقاً.' },
      { german: 'Im Gespräch blieb er verschlossen.', arabic: 'في الحديث بقي كتوماً.' }
    ],
    question2: {
      questionGerman: 'Ist die Gruppe verschlossen?',
      questionArabic: 'هل المجموعة منغلقة؟',
      answerGerman: 'Nein, sie ist offen.',
      answerArabic: 'لا، إنها منفتحة.'
    }
  },
  {
    id: 160,
    level: 'A2',
    german1: 'optimistisch',
    arabic1: 'متفائل',
    german2: 'pessimistisch',
    arabic2: 'متشائم',
    sentences1: [
      { german: 'Ich bin optimistisch.', arabic: 'أنا متفائل.' },
      { german: 'Sie ist optimistisch.', arabic: 'هي متفائلة.' },
      { german: 'Wir sind optimistisch.', arabic: 'نحن متفائلون.' },
      { german: 'Optimistische Teams suchen Chancen.', arabic: 'الفرق المتفائلة تبحث عن الفرص.' },
      { german: 'Der Blick bleibt optimistisch.', arabic: 'النظرة تبقى متفائلة.' }
    ],
    question1: {
      questionGerman: 'Ist die Prognose optimistisch?',
      questionArabic: 'هل التوقعات متفائلة؟',
      answerGerman: 'Nein, manche sind pessimistisch.',
      answerArabic: 'لا، البعض متشائم.'
    },
    sentences2: [
      { german: 'Er ist pessimistisch.', arabic: 'هو متشائم.' },
      { german: 'Das klingt pessimistisch.', arabic: 'هذا يبدو متشائماً.' },
      { german: 'Viele sind pessimistisch.', arabic: 'كثيرون متشائمون.' },
      { german: 'Pessimistische Berichte schrecken ab.', arabic: 'التقارير المتشائمة تنفّر الناس.' },
      { german: 'Im Winter sind manche pessimistisch.', arabic: 'في الشتاء يكون البعض متشائماً.' }
    ],
    question2: {
      questionGerman: 'Ist die Stimmung pessimistisch?',
      questionArabic: 'هل الأجواء متشائمة؟',
      answerGerman: 'Nein, sie ist optimistisch.',
      answerArabic: 'لا، إنها متفائلة.'
    }
  },
  {
    id: 161,
    level: 'A2',
    german1: 'aktiv',
    arabic1: 'حيوي / نشط',
    german2: 'müde',
    arabic2: 'خامل / متعب',
    sentences1: [
      { german: 'Er ist aktiv.', arabic: 'هو نشط.' },
      { german: 'Die Gruppe ist aktiv.', arabic: 'المجموعة نشطة.' },
      { german: 'Ich bin aktiv.', arabic: 'أنا نشط.' },
      { german: 'Aktive Pausen helfen beim Lernen.', arabic: 'الفترات النشطة تساعد في التعلم.' },
      { german: 'Morgens sind viele aktiv.', arabic: 'صباحاً يكون كثيرون نشطين.' }
    ],
    question1: {
      questionGerman: 'Ist das Team noch aktiv?',
      questionArabic: 'هل لا يزال الفريق نشطاً؟',
      answerGerman: 'Nein, am Abend sind alle müde.',
      answerArabic: 'لا، في المساء الجميع متعبون.'
    },
    sentences2: [
      { german: 'Ich bin müde.', arabic: 'أنا متعب.' },
      { german: 'Alle sind müde.', arabic: 'الجميع متعبون.' },
      { german: 'Er wirkt müde.', arabic: 'هو يبدو متعباً.' },
      { german: 'Müde Gäste gehen früh heim.', arabic: 'الضيوف المتعبون يعودون مبكراً.' },
      { german: 'Nach der Reise bin ich müde.', arabic: 'بعد الرحلة أشعر بالتعب.' }
    ],
    question2: {
      questionGerman: 'Sind die Kinder müde?',
      questionArabic: 'هل الأطفال متعبون؟',
      answerGerman: 'Nein, sie sind noch aktiv.',
      answerArabic: 'لا، ما زالوا نشطين.'
    }
  },
  {
    id: 162,
    level: 'A2',
    german1: 'sparsam',
    arabic1: 'مقتصد / موفر',
    german2: 'verschwenderisch',
    arabic2: 'مبذر / مسرف',
    sentences1: [
      { german: 'Das Gerät ist sparsam.', arabic: 'الجهاز موفر.' },
      { german: 'Sie lebt sparsam.', arabic: 'هي تعيش باقتصاد.' },
      { german: 'Wir sind sparsam.', arabic: 'نحن مقتصدون.' },
      { german: 'Sparsame Motoren brauchen weniger.', arabic: 'المحركات الموفرة تستهلك أقل.' },
      { german: 'Sparsames Planen schützt das Budget.', arabic: 'التخطيط المقتصد يحمي الميزانية.' }
    ],
    question1: {
      questionGerman: 'Ist der Verbrauch sparsam?',
      questionArabic: 'هل الاستهلاك موفر؟',
      answerGerman: 'Nein, das Modell ist verschwenderisch.',
      answerArabic: 'لا، الطراز مسرف.'
    },
    sentences2: [
      { german: 'Das ist verschwenderisch.', arabic: 'هذا مسرف.' },
      { german: 'Der Plan ist verschwenderisch.', arabic: 'الخطة مبذرة.' },
      { german: 'Das wirkt verschwenderisch.', arabic: 'هذا يبدو مسرفاً.' },
      { german: 'Verschwenderischer Umgang kostet viel.', arabic: 'التعامل المسرف يكلف كثيراً.' },
      { german: 'Wir vermeiden verschwenderische Käufe.', arabic: 'نتجنب المشتريات المسرفة.' }
    ],
    question2: {
      questionGerman: 'Ist die Ausgabe verschwenderisch?',
      questionArabic: 'هل المصروف مسرف؟',
      answerGerman: 'Nein, sie ist sparsam.',
      answerArabic: 'لا، إنه مقتصد.'
    }
  },
  {
    id: 163,
    level: 'A2',
    german1: 'überflüssig',
    arabic1: 'زائد عن الحاجة',
    german2: 'unentbehrlich',
    arabic2: 'لا غنى عنه',
    sentences1: [
      { german: 'Das ist überflüssig.', arabic: 'هذا زائد عن الحاجة.' },
      { german: 'Der Schritt ist überflüssig.', arabic: 'الخطوة زائدة.' },
      { german: 'Stress ist überflüssig.', arabic: 'التوتر زائد.' },
      { german: 'Überflüssige Dateien löschen wir.', arabic: 'الملفات الزائدة نحذفها.' },
      { german: 'Dieser Hinweis ist überflüssig.', arabic: 'هذه الملاحظة زائدة عن الحاجة.' }
    ],
    question1: {
      questionGerman: 'Ist die Datei überflüssig?',
      questionArabic: 'هل الملف زائد عن الحاجة؟',
      answerGerman: 'Nein, für den Start ist sie unentbehrlich.',
      answerArabic: 'لا، للبداية لا غنى عنه.'
    },
    sentences2: [
      { german: 'Das ist unentbehrlich.', arabic: 'لا غنى عن هذا.' },
      { german: 'Wasser ist unentbehrlich.', arabic: 'لا غنى عن الماء.' },
      { german: 'Hilfe ist unentbehrlich.', arabic: 'المساعدة لا غنى عنها.' },
      { german: 'Unentbehrliche Tools sichern den Ablauf.', arabic: 'الأدوات الأساسية تضمن السير.' },
      { german: 'Der Ausweis ist unentbehrlich.', arabic: 'بطاقة الهوية لا غنى عنها.' }
    ],
    question2: {
      questionGerman: 'Ist das Tool unentbehrlich?',
      questionArabic: 'هل لا غنى عن الأداة؟',
      answerGerman: 'Nein, manches ist überflüssig.',
      answerArabic: 'لا، بعضها زائد عن الحاجة.'
    }
  },
  {
    id: 164,
    level: 'A2',
    german1: 'wahr',
    arabic1: 'صحيح / حقيقي',
    german2: 'falsch',
    arabic2: 'زائف / خاطئ',
    sentences1: [
      { german: 'Das ist wahr.', arabic: 'هذا صحيح.' },
      { german: 'Die Geschichte ist wahr.', arabic: 'القصة حقيقية.' },
      { german: 'Der Satz ist wahr.', arabic: 'الجملة صحيحة.' },
      { german: 'Wahre Berichte prüfen Quellen.', arabic: 'التقارير الحقيقية تتحقق من المصادر.' },
      { german: 'Das klingt sehr wahr.', arabic: 'هذا يبدو حقيقياً جداً.' }
    ],
    question1: {
      questionGerman: 'Ist die Nachricht wahr?',
      questionArabic: 'هل الخبر صحيح؟',
      answerGerman: 'Nein, die Angabe ist falsch.',
      answerArabic: 'لا، البيان خاطئ.'
    },
    sentences2: [
      { german: 'Das ist falsch.', arabic: 'هذا خاطئ.' },
      { german: 'Die Zahl ist falsch.', arabic: 'الرقم خاطئ.' },
      { german: 'Die Spur ist falsch.', arabic: 'الأثر خاطئ.' },
      { german: 'Falsche Gerüchte stoppen wir.', arabic: 'الشائعات الزائفة نوقفها.' },
      { german: 'Die Antwort war falsch.', arabic: 'الإجابة كانت خاطئة.' }
    ],
    question2: {
      questionGerman: 'Ist die Behauptung falsch?',
      questionArabic: 'هل الادعاء خاطئ؟',
      answerGerman: 'Nein, sie ist wahr.',
      answerArabic: 'لا، إنه صحيح.'
    }
  },
  {
    id: 165,
    level: 'A2',
    german1: 'sicher',
    arabic1: 'مؤكد / جازم',
    german2: 'zweifelhaft',
    arabic2: 'مشكوك فيه',
    sentences1: [
      { german: 'Das ist sicher.', arabic: 'هذا مؤكد.' },
      { german: 'Der Termin ist sicher.', arabic: 'الموعد مؤكد.' },
      { german: 'Wir sind sicher.', arabic: 'نحن متأكدون.' },
      { german: 'Sichere Daten helfen beim Planen.', arabic: 'البيانات المؤكدة تساعد في التخطيط.' },
      { german: 'Die Zusage ist sicher.', arabic: 'الموافقة مؤكدة.' }
    ],
    question1: {
      questionGerman: 'Ist die Quelle sicher?',
      questionArabic: 'هل المصدر مؤكد؟',
      answerGerman: 'Nein, der Nutzen ist zweifelhaft.',
      answerArabic: 'لا، الفائدة مشكوك فيها.'
    },
    sentences2: [
      { german: 'Das ist zweifelhaft.', arabic: 'هذا مشكوك فيه.' },
      { german: 'Die Quelle ist zweifelhaft.', arabic: 'المصدر مشكوك فيه.' },
      { german: 'Der Plan ist zweifelhaft.', arabic: 'الخطة مشكوك فيها.' },
      { german: 'Zweifelhafte Claims prüfen wir.', arabic: 'الادعاءات المشكوك فيها نفحصها.' },
      { german: 'Die Wirkung blieb zweifelhaft.', arabic: 'بقي التأثير مشكوكاً فيه.' }
    ],
    question2: {
      questionGerman: 'Ist die Aussage zweifelhaft?',
      questionArabic: 'هل العبارة مشكوك فيها؟',
      answerGerman: 'Nein, sie ist sicher.',
      answerArabic: 'لا، إنها مؤكدة.'
    }
  },
  {
    id: 166,
    level: 'A2',
    german1: 'positiv',
    arabic1: 'إيجابي',
    german2: 'negativ',
    arabic2: 'سلبي',
    sentences1: [
      { german: 'Das ist positiv.', arabic: 'هذا إيجابي.' },
      { german: 'Der Trend ist positiv.', arabic: 'الاتجاه إيجابي.' },
      { german: 'Die Antwort ist positiv.', arabic: 'الإجابة إيجابية.' },
      { german: 'Positive Rückmeldungen motivieren.', arabic: 'الردود الإيجابية تحفز الفريق.' },
      { german: 'Der Test war positiv.', arabic: 'الاختبار كان إيجابياً.' }
    ],
    question1: {
      questionGerman: 'Ist die Bilanz positiv?',
      questionArabic: 'هل الحصيلة إيجابية؟',
      answerGerman: 'Nein, in diesem Monat ist sie negativ.',
      answerArabic: 'لا، في هذا الشهر هي سلبية.'
    },
    sentences2: [
      { german: 'Das ist negativ.', arabic: 'هذا سلبي.' },
      { german: 'Der Trend ist negativ.', arabic: 'الاتجاه سلبي.' },
      { german: 'Die Folge ist negativ.', arabic: 'النتيجة سلبية.' },
      { german: 'Negative Folgen vermeiden wir.', arabic: 'الآثار السلبية نتجنبها.' },
      { german: 'Der Bericht klang negativ.', arabic: 'التقرير بدا سلبياً.' }
    ],
    question2: {
      questionGerman: 'Ist die Bewertung negativ?',
      questionArabic: 'هل التقييم سلبي؟',
      answerGerman: 'Nein, sie ist positiv.',
      answerArabic: 'لا، إنه إيجابي.'
    }
  },
  {
    id: 167,
    level: 'A2',
    german1: 'lokal',
    arabic1: 'محلي',
    german2: 'global',
    arabic2: 'عالمي',
    sentences1: [
      { german: 'Das ist lokal.', arabic: 'هذا محلي.' },
      { german: 'Der Markt ist lokal.', arabic: 'السوق محلي.' },
      { german: 'Die Hilfe ist lokal.', arabic: 'المساعدة محلية.' },
      { german: 'Lokale Märkte stärken Regionen.', arabic: 'الأسواق المحلية تقوّي المناطق.' },
      { german: 'Wir nutzen lokale Quellen.', arabic: 'نحن نستخدم مصادر محلية.' }
    ],
    question1: {
      questionGerman: 'Ist das Problem lokal?',
      questionArabic: 'هل المشكلة محلية؟',
      answerGerman: 'Nein, die Folgen sind global.',
      answerArabic: 'لا، الآثار عالمية.'
    },
    sentences2: [
      { german: 'Das ist global.', arabic: 'هذا عالمي.' },
      { german: 'Der Handel ist global.', arabic: 'التجارة عالمية.' },
      { german: 'Das Netz ist global.', arabic: 'الشبكة عالمية.' },
      { german: 'Globale Standards helfen allen.', arabic: 'المعايير العالمية تساعد الجميع.' },
      { german: 'Der Trend ist global.', arabic: 'الاتجاه عالمي.' }
    ],
    question2: {
      questionGerman: 'Ist die Wirkung global?',
      questionArabic: 'هل التأثير عالمي؟',
      answerGerman: 'Nein, sie ist lokal.',
      answerArabic: 'لا، إنه محلي.'
    }
  },
  {
    id: 168,
    level: 'A2',
    german1: 'öffentlich',
    arabic1: 'علني / عام',
    german2: 'vertraulich',
    arabic2: 'سري / خاص',
    sentences1: [
      { german: 'Das ist öffentlich.', arabic: 'هذا علني.' },
      { german: 'Der Platz ist öffentlich.', arabic: 'الساحة عامة.' },
      { german: 'Die Info ist öffentlich.', arabic: 'المعلومة عامة.' },
      { german: 'Öffentliche Berichte sind offen.', arabic: 'التقارير العامة متاحة.' },
      { german: 'Die Sitzung war öffentlich.', arabic: 'الجلسة كانت علنية.' }
    ],
    question1: {
      questionGerman: 'Ist die Akte öffentlich?',
      questionArabic: 'هل الملف علني؟',
      answerGerman: 'Nein, der Inhalt ist vertraulich.',
      answerArabic: 'لا، المحتوى سري.'
    },
    sentences2: [
      { german: 'Das ist vertraulich.', arabic: 'هذا سري.' },
      { german: 'Die Post ist vertraulich.', arabic: 'البريد سري.' },
      { german: 'Die Daten sind vertraulich.', arabic: 'البيانات سرية.' },
      { german: 'Vertrauliche Infos schützen wir.', arabic: 'المعلومات السرية نحميها.' },
      { german: 'Das Gespräch bleibt vertraulich.', arabic: 'الحديث يبقى سرياً.' }
    ],
    question2: {
      questionGerman: 'Ist die Nachricht vertraulich?',
      questionArabic: 'هل الرسالة سرية؟',
      answerGerman: 'Nein, sie ist öffentlich.',
      answerArabic: 'لا، إنها علنية.'
    }
  },
  {
    id: 169,
    level: 'A2',
    german1: 'mobil',
    arabic1: 'متنقل',
    german2: 'stationär',
    arabic2: 'ثابت / في مكان واحد',
    sentences1: [
      { german: 'Das Gerät ist mobil.', arabic: 'الجهاز متنقل.' },
      { german: 'Wir sind mobil.', arabic: 'نحن متنقلون.' },
      { german: 'Der Dienst ist mobil.', arabic: 'الخدمة متنقلة.' },
      { german: 'Mobile Teams helfen vor Ort.', arabic: 'الفرق المتنقلة تساعد في الموقع.' },
      { german: 'Eine mobile App ist praktisch.', arabic: 'تطبيق الهاتف المحمول عملي.' }
    ],
    question1: {
      questionGerman: 'Ist die Station mobil?',
      questionArabic: 'هل المحطة متنقلة؟',
      answerGerman: 'Nein, sie ist stationär gebaut.',
      answerArabic: 'لا، مبنية بشكل ثابت.'
    },
    sentences2: [
      { german: 'Das ist stationär.', arabic: 'هذا ثابت.' },
      { german: 'Die Anlage ist stationär.', arabic: 'المنظومة ثابتة.' },
      { german: 'Der Sensor ist stationär.', arabic: 'المستشعر ثابت.' },
      { german: 'Stationäre Geräte messen genau.', arabic: 'الأجهزة الثابتة تقيس بدقة.' },
      { german: 'Der Platz bleibt stationär.', arabic: 'المكان يبقى ثابتاً.' }
    ],
    question2: {
      questionGerman: 'Ist die Lösung stationär?',
      questionArabic: 'هل الحل ثابت؟',
      answerGerman: 'Nein, sie ist mobil.',
      answerArabic: 'لا، إنه متنقل.'
    }
  },
  {
    id: 170,
    level: 'A2',
    german1: 'digital',
    arabic1: 'رقمي',
    german2: 'analog',
    arabic2: 'تناظري / تقليدي',
    sentences1: [
      { german: 'Das ist digital.', arabic: 'هذا رقمي.' },
      { german: 'Die Karte ist digital.', arabic: 'البطاقة رقمية.' },
      { german: 'Der Dienst ist digital.', arabic: 'الخدمة رقمية.' },
      { german: 'Digitale Kopien teilen wir schnell.', arabic: 'النسخ الرقمية نشاركها بسرعة.' },
      { german: 'Der Antrag läuft digital.', arabic: 'الطلب يتم رقمياً.' }
    ],
    question1: {
      questionGerman: 'Ist die Uhr digital?',
      questionArabic: 'هل الساعة رقمية؟',
      answerGerman: 'Nein, sie ist analog.',
      answerArabic: 'لا، إنها تناظرية.'
    },
    sentences2: [
      { german: 'Das ist analog.', arabic: 'هذا تناظري.' },
      { german: 'Die Uhr ist analog.', arabic: 'الساعة تناظرية.' },
      { german: 'Der Weg ist analog.', arabic: 'الطريقة تقليدية.' },
      { german: 'Analoge Notizen helfen manchmal.', arabic: 'الملاحظات الورقية تفيد أحياناً.' },
      { german: 'Das Gerät arbeitet analog.', arabic: 'الجهاز يعمل بشكل تناظري.' }
    ],
    question2: {
      questionGerman: 'Ist das Signal analog?',
      questionArabic: 'هل الإشارة تناظرية؟',
      answerGerman: 'Nein, es ist digital.',
      answerArabic: 'لا، إنها رقمية.'
    }
  },
  {
    id: 171,
    level: 'A2',
    german1: 'frei',
    arabic1: 'متاح / فارغ',
    german2: 'belegt',
    arabic2: 'مشغول / محجوز',
    sentences1: [
      { german: 'Der Platz ist frei.', arabic: 'المقعد شاغر.' },
      { german: 'Das Zimmer ist frei.', arabic: 'الغرفة متاحة.' },
      { german: 'Ich bin frei.', arabic: 'أنا متفرغ.' },
      { german: 'Freie Plätze sind hinten.', arabic: 'المقاعد الشاغرة في الخلف.' },
      { german: 'Morgen habe ich frei.', arabic: 'غداً لدي عطلة.' }
    ],
    question1: {
      questionGerman: 'Ist der Tisch frei?',
      questionArabic: 'هل الطاولة متاحة؟',
      answerGerman: 'Nein, er ist belegt.',
      answerArabic: 'لا، إنها محجوزة.'
    },
    sentences2: [
      { german: 'Der Platz ist belegt.', arabic: 'المقعد محجوز.' },
      { german: 'Die Linie ist belegt.', arabic: 'الخط مشغول.' },
      { german: 'Der Raum ist belegt.', arabic: 'الغرفة مشغولة.' },
      { german: 'Belegte Zimmer reinigen wir später.', arabic: 'الغرف المشغولة ننظفها لاحقاً.' },
      { german: 'Die Leitung ist belegt.', arabic: 'الخط مشغول.' }
    ],
    question2: {
      questionGerman: 'Ist die Leitung belegt?',
      questionArabic: 'هل الخط مشغول؟',
      answerGerman: 'Nein, sie ist frei.',
      answerArabic: 'لا، إنه متاح.'
    }
  },
  {
    id: 172,
    level: 'A2',
    german1: 'stabil',
    arabic1: 'مستقر / ثابت',
    german2: 'instabil',
    arabic2: 'غير مستقر',
    sentences1: [
      { german: 'Das Netz ist stabil.', arabic: 'الشبكة مستقرة.' },
      { german: 'Der Tisch ist stabil.', arabic: 'الطاولة ثابتة.' },
      { german: 'Die Lage ist stabil.', arabic: 'الوضع مستقر.' },
      { german: 'Stabile Verbindungen sparen Zeit.', arabic: 'الاتصالات المستقرة توفر الوقت.' },
      { german: 'Der Wert bleibt stabil.', arabic: 'القيمة تبقى مستقرة.' }
    ],
    question1: {
      questionGerman: 'Ist das Signal stabil?',
      questionArabic: 'هل الإشارة مستقرة؟',
      answerGerman: 'Nein, heute ist es instabil.',
      answerArabic: 'لا، اليوم هي غير مستقرة.'
    },
    sentences2: [
      { german: 'Das Netz ist instabil.', arabic: 'الشبكة غير مستقرة.' },
      { german: 'Die Lage ist instabil.', arabic: 'الوضع غير مستقر.' },
      { german: 'Der Bau ist instabil.', arabic: 'البناء غير مستقر.' },
      { german: 'Instabile Netze brechen ab.', arabic: 'الشبكات غير المستقرة تنقطع.' },
      { german: 'Das Wetter ist instabil.', arabic: 'الطقس غير مستقر.' }
    ],
    question2: {
      questionGerman: 'Ist der Boden instabil?',
      questionArabic: 'هل الأرض غير مستقرة؟',
      answerGerman: 'Nein, er ist stabil.',
      answerArabic: 'لا، إنها مستقرة.'
    }
  },
  {
    id: 173,
    level: 'A2',
    german1: 'klar',
    arabic1: 'صريح / مباشر',
    german2: 'indirekt',
    arabic2: 'غير مباشر',
    sentences1: [
      { german: 'Der Wunsch ist klar.', arabic: 'الطلب واضح.' },
      { german: 'Die Frage ist klar.', arabic: 'السؤال واضح.' },
      { german: 'Das Ziel ist klar.', arabic: 'الهدف واضح.' },
      { german: 'Klare Antworten helfen allen.', arabic: 'الإجابات الواضحة تساعد الجميع.' },
      { german: 'Der Satz ist klar.', arabic: 'الجملة واضحة.' }
    ],
    question1: {
      questionGerman: 'War die Botschaft klar?',
      questionArabic: 'هل كانت الرسالة واضحة؟',
      answerGerman: 'Nein, der Hinweis war indirekt.',
      answerArabic: 'لا، التلميح كان غير مباشر.'
    },
    sentences2: [
      { german: 'Das ist indirekt.', arabic: 'هذا غير مباشر.' },
      { german: 'Die Frage ist indirekt.', arabic: 'السؤال غير مباشر.' },
      { german: 'Der Weg ist indirekt.', arabic: 'الطريق غير مباشر.' },
      { german: 'Indirekte Fragen klingen höflich.', arabic: 'الأسئلة غير المباشرة تبدو مهذبة.' },
      { german: 'Die Wirkung ist indirekt.', arabic: 'التأثير غير مباشر.' }
    ],
    question2: {
      questionGerman: 'Ist die Kritik indirekt?',
      questionArabic: 'هل الانتقاد غير مباشر؟',
      answerGerman: 'Nein, sie ist klar.',
      answerArabic: 'لا، إنه واضح.'
    }
  },
  {
    id: 174,
    level: 'A2',
    german1: 'gemeinsam',
    arabic1: 'مشترك / جماعي',
    german2: 'getrennt',
    arabic2: 'منفصل',
    sentences1: [
      { german: 'Wir lernen gemeinsam.', arabic: 'نحن نتعلم معاً.' },
      { german: 'Der Plan ist gemeinsam.', arabic: 'الخطة مشتركة.' },
      { german: 'Das Ziel ist gemeinsam.', arabic: 'الهدف مشترك.' },
      { german: 'Gemeinsame Arbeit spart Zeit.', arabic: 'العمل الجماعي يوفر الوقت.' },
      { german: 'Wir essen gemeinsam.', arabic: 'نحن نأكل معاً.' }
    ],
    question1: {
      questionGerman: 'Fahren beide gemeinsam?',
      questionArabic: 'هل يسافران معاً؟',
      answerGerman: 'Nein, sie reisen getrennt.',
      answerArabic: 'لا، يسافران بشكل منفصل.'
    },
    sentences2: [
      { german: 'Wir leben getrennt.', arabic: 'نحن نعيش منفصلين.' },
      { german: 'Die Wege sind getrennt.', arabic: 'الطرق منفصلة.' },
      { german: 'Das ist getrennt.', arabic: 'هذا منفصل.' },
      { german: 'Getrennte Listen sind übersichtlich.', arabic: 'القوائم المنفصلة واضحة.' },
      { german: 'Wir zahlen getrennt.', arabic: 'نحن ندفع بشكل منفصل.' }
    ],
    question2: {
      questionGerman: 'Sind die Konten getrennt?',
      questionArabic: 'هل الحسابات منفصلة؟',
      answerGerman: 'Nein, sie sind gemeinsam.',
      answerArabic: 'لا، إنها مشتركة.'
    }
  },
  {
    id: 175,
    level: 'A2',
    german1: 'wahr',
    arabic1: 'واقعي',
    german2: 'fiktiv',
    arabic2: 'خيالي / افتراضي',
    sentences1: [
      { german: 'Der Fall ist wahr.', arabic: 'الحالة واقعية.' },
      { german: 'Das ist wahr.', arabic: 'هذا واقعي.' },
      { german: 'Die Daten sind wahr.', arabic: 'البيانات واقعية.' },
      { german: 'Wahre Beispiele helfen im Kurs.', arabic: 'الأمثلة الواقعية تفيد في الدورة.' },
      { german: 'Der Bericht ist wahr.', arabic: 'التقرير واقعي.' }
    ],
    question1: {
      questionGerman: 'Ist die Figur wahr?',
      questionArabic: 'هل الشخصية واقعية؟',
      answerGerman: 'Nein, sie ist fiktiv.',
      answerArabic: 'لا، إنها خيالية.'
    },
    sentences2: [
      { german: 'Das ist fiktiv.', arabic: 'هذا خيالي.' },
      { german: 'Der Name ist fiktiv.', arabic: 'الاسم افتراضي.' },
      { german: 'Die Welt ist fiktiv.', arabic: 'العالم خيالي.' },
      { german: 'Fiktive Namen schützen Personen.', arabic: 'الأسماء الافتراضية تحمي الأشخاص.' },
      { german: 'Das Beispiel ist fiktiv.', arabic: 'المثال افتراضي.' }
    ],
    question2: {
      questionGerman: 'Ist die Geschichte fiktiv?',
      questionArabic: 'هل القصة خيالية؟',
      answerGerman: 'Nein, sie ist wahr.',
      answerArabic: 'لا، إنها واقعية.'
    }
  },
  {
    id: 176,
    level: 'A2',
    german1: 'sanft',
    arabic1: 'لطيف / رقيق',
    german2: 'brutal',
    arabic2: 'قاسٍ / وحشي',
    sentences1: [
      { german: 'Der Wind ist sanft.', arabic: 'النسيم رقيق.' },
      { german: 'Die Stimme ist sanft.', arabic: 'الصوت رقيق.' },
      { german: 'Es ist sanft.', arabic: 'إنه لطيف.' },
      { german: 'Ein sanfter Wind bewegt das Gras.', arabic: 'تحرك نسمة رقيقة العشب.' },
      { german: 'Sanfte Übergänge wirken ruhig.', arabic: 'تبدو الانتقالات اللطيفة هادئة.' }
    ],
    question1: {
      questionGerman: 'War der Eingriff sanft?',
      questionArabic: 'هل كان التدخل لطيفاً؟',
      answerGerman: 'Nein, der Schnitt war brutal.',
      answerArabic: 'لا، كان القطع قاسياً.'
    },
    sentences2: [
      { german: 'Es ist brutal.', arabic: 'إنه قاسٍ.' },
      { german: 'Der Schnitt ist brutal.', arabic: 'القطع قاسٍ.' },
      { german: 'Das ist brutal.', arabic: 'هذا وحشي.' },
      { german: 'Brutale Kürzungen schaden dem Dienst.', arabic: 'تضر التخفيضات القاسية بالخدمة.' },
      { german: 'Brutale Methoden meiden wir.', arabic: 'نتجنب الأساليب القاسية.' }
    ],
    question2: {
      questionGerman: 'Ist die Methode brutal?',
      questionArabic: 'هل الطريقة قاسية؟',
      answerGerman: 'Nein, sie ist sanft.',
      answerArabic: 'لا، إنها لطيفة.'
    }
  },
  {
    id: 177,
    level: 'A2',
    german1: 'schüchtern',
    arabic1: 'خجول',
    german2: 'selbstbewusst',
    arabic2: 'واثق بنفسه',
    sentences1: [
      { german: 'Sie ist schüchtern.', arabic: 'هي خجولة.' },
      { german: 'Er ist schüchtern.', arabic: 'هو خجول.' },
      { german: 'Das Kind ist schüchtern.', arabic: 'الطفل خجول.' },
      { german: 'Am Anfang wirkte sie schüchtern.', arabic: 'بدت في البداية خجولة.' },
      { german: 'Schüchterne Fragen brauchen Raum.', arabic: 'تحتاج الأسئلة الخجولة إلى مساحة.' }
    ],
    question1: {
      questionGerman: 'Ist der Sprecher schüchtern?',
      questionArabic: 'هل المتحدث خجول؟',
      answerGerman: 'Nein, er tritt selbstbewusst auf.',
      answerArabic: 'لا، يظهر واثقاً بنفسه.'
    },
    sentences2: [
      { german: 'Sie ist selbstbewusst.', arabic: 'هي واثقة بنفسها.' },
      { german: 'Er ist selbstbewusst.', arabic: 'هو واثق بنفسه.' },
      { german: 'Das Team ist selbstbewusst.', arabic: 'الفريق واثق بنفسه.' },
      { german: 'Selbstbewusste Teams führen gut.', arabic: 'تقود الفرق الواثقة بنفسها جيداً.' },
      { german: 'Sie antwortete selbstbewusst.', arabic: 'أجابت بثقة بالنفس.' }
    ],
    question2: {
      questionGerman: 'Wirkt die Gruppe selbstbewusst?',
      questionArabic: 'هل تبدو المجموعة واثقة بنفسها؟',
      answerGerman: 'Nein, einige sind schüchtern.',
      answerArabic: 'لا، بعضهم خجولون.'
    }
  },
  {
    id: 178,
    level: 'A2',
    german1: 'dicht',
    arabic1: 'كثيف / محكم',
    german2: 'dünn',
    arabic2: 'خفيف / متفرق',
    sentences1: [
      { german: 'Der Nebel ist dicht.', arabic: 'الضباب كثيف.' },
      { german: 'Das Dach ist dicht.', arabic: 'السقف محكم.' },
      { german: 'Der Wald ist dicht.', arabic: 'الغابة كثيفة.' },
      { german: 'Dichter Nebel bremst den Verkehr.', arabic: 'يبطئ الضباب الكثيف حركة المرور.' },
      { german: 'Dichte Wälder speichern Wasser.', arabic: 'تخزن الغابات الكثيفة المياه.' }
    ],
    question1: {
      questionGerman: 'Ist der Wald dicht?',
      questionArabic: 'هل الغابة كثيفة؟',
      answerGerman: 'Nein, oben wird er dünn.',
      answerArabic: 'لا، في الأعلى تصبح متفرقة.'
    },
    sentences2: [
      { german: 'Die Schicht ist dünn.', arabic: 'الطبقة رقيقة.' },
      { german: 'Die Wolken sind dünn.', arabic: 'الغيوم خفيفة.' },
      { german: 'Der Stoff ist dünn.', arabic: 'القماش خفيف.' },
      { german: 'Dünne Linien wirken fein.', arabic: 'تبدو الخطوط الرفيعة دقيقة.' },
      { german: 'Dünne Wolken lassen Licht durch.', arabic: 'تسمح الغيوم الخفيفة بمرور الضوء.' }
    ],
    question2: {
      questionGerman: 'Ist die Decke dünn?',
      questionArabic: 'هل الغطاء رقيق؟',
      answerGerman: 'Nein, das Gewebe ist dicht.',
      answerArabic: 'لا، النسيج كثيف.'
    }
  },
  {
    id: 179,
    level: 'A2',
    german1: 'künstlich',
    arabic1: 'اصطناعي',
    german2: 'natürlich',
    arabic2: 'طبيعي',
    sentences1: [
      { german: 'Das Licht ist künstlich.', arabic: 'الضوء اصطناعي.' },
      { german: 'Das ist künstlich.', arabic: 'هذا اصطناعي.' },
      { german: 'Die Farbe ist künstlich.', arabic: 'اللون اصطناعي.' },
      { german: 'Künstliches Licht ersetzt Sonne.', arabic: 'يعوض الضوء الاصطناعي الشمس.' },
      { german: 'Künstliche Aromen meiden viele.', arabic: 'يتجنب كثيرون النكهات الاصطناعية.' }
    ],
    question1: {
      questionGerman: 'Ist das Licht künstlich?',
      questionArabic: 'هل الضوء اصطناعي؟',
      answerGerman: 'Nein, es kommt natürlich herein.',
      answerArabic: 'لا، يدخل بشكل طبيعي.'
    },
    sentences2: [
      { german: 'Das ist natürlich.', arabic: 'هذا طبيعي.' },
      { german: 'Die Farbe ist natürlich.', arabic: 'اللون طبيعي.' },
      { german: 'Der Stoff ist natürlich.', arabic: 'القماش طبيعي.' },
      { german: 'Natürliche Materialien altern gut.', arabic: 'تشيخ المواد الطبيعية جيداً.' },
      { german: 'Natürliche Farben wirken ruhig.', arabic: 'تبدو الألوان الطبيعية هادئة.' }
    ],
    question2: {
      questionGerman: 'Ist der Stoff natürlich?',
      questionArabic: 'هل القماش طبيعي؟',
      answerGerman: 'Nein, die Faser ist künstlich.',
      answerArabic: 'لا، الألياف اصطناعية.'
    }
  },
  {
    id: 180,
    level: 'A2',
    german1: 'ehrenamtlich',
    arabic1: 'تطوعي',
    german2: 'bezahlt',
    arabic2: 'مدفوع الأجر',
    sentences1: [
      { german: 'Die Hilfe ist ehrenamtlich.', arabic: 'المساعدة تطوعية.' },
      { german: 'Das ist ehrenamtlich.', arabic: 'هذا تطوعي.' },
      { german: 'Die Leitung ist ehrenamtlich.', arabic: 'الإدارة تطوعية.' },
      { german: 'Viele helfen ehrenamtlich mit.', arabic: 'يساعد كثيرون تطوعاً.' },
      { german: 'Ehrenamtliche Arbeit stärkt Orte.', arabic: 'يقوّي العمل التطوعي المجتمعات.' }
    ],
    question1: {
      questionGerman: 'Ist die Stelle ehrenamtlich?',
      questionArabic: 'هل الوظيفة تطوعية؟',
      answerGerman: 'Nein, sie ist bezahlt.',
      answerArabic: 'لا، هي مدفوعة الأجر.'
    },
    sentences2: [
      { german: 'Die Arbeit ist bezahlt.', arabic: 'العمل مدفوع الأجر.' },
      { german: 'Die Schicht wird bezahlt.', arabic: 'تُدفع أجور المناوبة.' },
      { german: 'Das ist bezahlt.', arabic: 'هذا مدفوع الأجر.' },
      { german: 'Bezahlte Kräfte sichern Betrieb.', arabic: 'تضمن الكوادر المأجورة التشغيل.' },
      { german: 'Bezahlte Tests liefern Berichte.', arabic: 'توفر الاختبارات المدفوعة تقارير.' }
    ],
    question2: {
      questionGerman: 'Ist die Hilfe bezahlt?',
      questionArabic: 'هل المساعدة مدفوعة الأجر؟',
      answerGerman: 'Nein, sie erfolgt ehrenamtlich.',
      answerArabic: 'لا، تتم تطوعاً.'
    }
  },
  {
    id: 181,
    level: 'A2',
    german1: 'reif',
    arabic1: 'ناضج',
    german2: 'unreif',
    arabic2: 'غير ناضج',
    sentences1: [
      { german: 'Das Obst ist reif.', arabic: 'الفاكهة ناضجة.' },
      { german: 'Die Ernte ist reif.', arabic: 'المحصول ناضج.' },
      { german: 'Es ist reif.', arabic: 'إنه ناضج.' },
      { german: 'Reifes Obst schmeckt süßer.', arabic: 'للفاكهة الناضجة مذاق أحلى.' },
      { german: 'Reife Ideen brauchen Zeit.', arabic: 'تحتاج الأفكار الناضجة إلى وقت.' }
    ],
    question1: {
      questionGerman: 'Sind die Tomaten reif?',
      questionArabic: 'هل الطماطم ناضجة؟',
      answerGerman: 'Nein, einige sind noch unreif.',
      answerArabic: 'لا، بعضها لا يزال غير ناضج.'
    },
    sentences2: [
      { german: 'Das Obst ist unreif.', arabic: 'الفاكهة غير ناضجة.' },
      { german: 'Der Plan ist unreif.', arabic: 'الخطة غير ناضجة.' },
      { german: 'Es ist unreif.', arabic: 'إنه غير ناضج.' },
      { german: 'Unreife Früchte sind oft sauer.', arabic: 'غالباً ما تكون الثمار غير الناضجة حامضة.' },
      { german: 'Unreife Pläne scheitern früh.', arabic: 'تفشل الخطط غير الناضجة مبكراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Entwurf unreif?',
      questionArabic: 'هل المسودة غير ناضجة؟',
      answerGerman: 'Nein, er ist reif für den Test.',
      answerArabic: 'لا، أصبحت ناضجة للاختبار.'
    }
  },
  {
    id: 182,
    level: 'A2',
    german1: 'süßlich',
    arabic1: 'يميل إلى الحلاوة',
    german2: 'herb',
    arabic2: 'قابض / لاذع',
    sentences1: [
      { german: 'Der Saft ist süßlich.', arabic: 'العصير يميل للحلاوة.' },
      { german: 'Der Duft ist süßlich.', arabic: 'الرائحة تميل للحلاوة.' },
      { german: 'Es schmeckt süßlich.', arabic: 'مذاقه يميل للحلاوة.' },
      { german: 'Der Tee hat einen süßlichen Duft.', arabic: 'للشاي رائحة تميل إلى الحلاوة.' },
      { german: 'Süßliche Noten fallen auf.', arabic: 'تبرز النكهات المائلة للحلاوة.' }
    ],
    question1: {
      questionGerman: 'Schmeckt der Wein süßlich?',
      questionArabic: 'هل يميل مذاقه إلى الحلاوة؟',
      answerGerman: 'Nein, der Abgang ist herb.',
      answerArabic: 'لا، نهايته لاذعة وقابضة.'
    },
    sentences2: [
      { german: 'Der Geschmack ist herb.', arabic: 'المذاق لاذع.' },
      { german: 'Der Geruch ist herb.', arabic: 'الرائحة لاذعة.' },
      { german: 'Es schmeckt herb.', arabic: 'مذاقه قابض.' },
      { german: 'Herbe Kräuter passen zum Fleisch.', arabic: 'تناسب الأعشاب اللاذعة اللحم.' },
      { german: 'Ein herber Geruch stieg auf.', arabic: 'تصاعدت رائحة لاذعة.' }
    ],
    question2: {
      questionGerman: 'Ist die Note herb?',
      questionArabic: 'هل النكهة لاذعة؟',
      answerGerman: 'Nein, sie ist eher süßlich.',
      answerArabic: 'لا، تميل إلى الحلاوة.'
    }
  },
  {
    id: 183,
    level: 'A2',
    german1: 'flüssig',
    arabic1: 'سائل',
    german2: 'fest',
    arabic2: 'صلب',
    sentences1: [
      { german: 'Es ist flüssig.', arabic: 'إنه سائل.' },
      { german: 'Die Seife ist flüssig.', arabic: 'الصابون سائل.' },
      { german: 'Das Wachs ist flüssig.', arabic: 'الشمع سائل.' },
      { german: 'Flüssige Seife steht am Becken.', arabic: 'يوجد الصابون السائل عند الحوض.' },
      { german: 'Flüssige Texte lesen sich leicht.', arabic: 'تُقرأ النصوص السلسة بسهولة.' }
    ],
    question1: {
      questionGerman: 'Ist der Stoff flüssig?',
      questionArabic: 'هل المادة سائلة؟',
      answerGerman: 'Nein, bei Kälte ist er fest.',
      answerArabic: 'لا، عند البرودة تكون صلبة.'
    },
    sentences2: [
      { german: 'Es ist fest.', arabic: 'إنه صلب.' },
      { german: 'Der Boden ist fest.', arabic: 'الأرض صلبة.' },
      { german: 'Der Körper ist fest.', arabic: 'الجسم صلب.' },
      { german: 'Feste Körper behalten ihre Form.', arabic: 'تحافظ الأجسام الصلبة على شكلها.' },
      { german: 'Feste Böden tragen die Last.', arabic: 'تتحمل التربة الصلبة الحمل.' }
    ],
    question2: {
      questionGerman: 'Ist die Masse fest?',
      questionArabic: 'هل الكتلة صلبة؟',
      answerGerman: 'Nein, sie ist noch flüssig.',
      answerArabic: 'لا، لا تزال سائلة.'
    }
  },
  {
    id: 184,
    level: 'A2',
    german1: 'durchsichtig',
    arabic1: 'شفاف',
    german2: 'undurchsichtig',
    arabic2: 'معتم / غير شفاف',
    sentences1: [
      { german: 'Das Glas ist durchsichtig.', arabic: 'الزجاج شفاف.' },
      { german: 'Die Folie ist durchsichtig.', arabic: 'الرقاقة شفافة.' },
      { german: 'Es ist durchsichtig.', arabic: 'إنه شفاف.' },
      { german: 'Durchsichtiges Glas zeigt den Inhalt.', arabic: 'يظهر الزجاج الشفاف المحتوى.' },
      { german: 'Durchsichtige Regeln schaffen Vertrauen.', arabic: 'تخلق القواعد الشفافة ثقة.' }
    ],
    question1: {
      questionGerman: 'Ist die Scheibe durchsichtig?',
      questionArabic: 'هل اللوح شفاف؟',
      answerGerman: 'Nein, die Folie ist undurchsichtig.',
      answerArabic: 'لا، الرقاقة معتمة.'
    },
    sentences2: [
      { german: 'Der Stoff ist undurchsichtig.', arabic: 'القماش معتم.' },
      { german: 'Der Deckel ist undurchsichtig.', arabic: 'الغطاء معتم.' },
      { german: 'Es ist undurchsichtig.', arabic: 'إنه غير شفاف.' },
      { german: 'Undurchsichtige Behälter schützen.', arabic: 'تحمي الحاويات المعتمة المحتوى.' },
      { german: 'Undurchsichtige Abläufe wecken Fragen.', arabic: 'تثير الإجراءات المعتمة التساؤلات.' }
    ],
    question2: {
      questionGerman: 'Ist der Deckel undurchsichtig?',
      questionArabic: 'هل الغطاء معتم؟',
      answerGerman: 'Nein, er ist durchsichtig.',
      answerArabic: 'لا، إنه شفاف.'
    }
  },
  {
    id: 185,
    level: 'A2',
    german1: 'scharfkantig',
    arabic1: 'حاد الحواف',
    german2: 'abgerundet',
    arabic2: 'مستدير الحواف',
    sentences1: [
      { german: 'Die Kante ist scharfkantig.', arabic: 'الحافة حادة.' },
      { german: 'Das Teil ist scharfkantig.', arabic: 'الجزء حاد الحواف.' },
      { german: 'Es ist scharfkantig.', arabic: 'إنه حاد الحواف.' },
      { german: 'Scharfkantige Teile verletzen leicht.', arabic: 'تسبب الأجزاء حادة الحواف جروحاً.' },
      { german: 'Scharfkantige Bleche prüfen wir.', arabic: 'نفحص الألواح حادة الحواف.' }
    ],
    question1: {
      questionGerman: 'Ist die Ecke scharfkantig?',
      questionArabic: 'هل الزاوية حادة الحواف؟',
      answerGerman: 'Nein, sie ist abgerundet.',
      answerArabic: 'لا، إنها مستديرة الحواف.'
    },
    sentences2: [
      { german: 'Die Griffe sind abgerundet.', arabic: 'المقابض مستديرة.' },
      { german: 'Der Tisch ist abgerundet.', arabic: 'الطاولة مستديرة.' },
      { german: 'Es ist abgerundet.', arabic: 'إنه مستدير الحواف.' },
      { german: 'Abgerundete Tische sind sicherer.', arabic: 'تكون الطاولات مستديرة الحواف أأمن.' },
      { german: 'Abgerundete Formen wirken weich.', arabic: 'تبدو الأشكال المستديرة ناعمة.' }
    ],
    question2: {
      questionGerman: 'Ist der Rand abgerundet?',
      questionArabic: 'هل الطرف مستدير؟',
      answerGerman: 'Nein, er bleibt scharfkantig.',
      answerArabic: 'لا، يبقى حاد الحواف.'
    }
  },
  {
    id: 186,
    level: 'A2',
    german1: 'sorgfältig',
    arabic1: 'دقيق / متأنٍ',
    german2: 'flüchtig',
    arabic2: 'عابر / سريع غير متأنٍ',
    sentences1: [
      { german: 'Die Arbeit ist sorgfältig.', arabic: 'العمل دقيق.' },
      { german: 'Die Prüfung lief sorgfältig.', arabic: 'الفحص كان متأنياً.' },
      { german: 'Es ist sorgfältig.', arabic: 'إنه دقيق.' },
      { german: 'Sorgfältige Arbeit vermeidet Fehler.', arabic: 'يتجنب العمل الدقيق الأخطاء.' },
      { german: 'Sorgfältige Notizen helfen.', arabic: 'تساعد الملاحظات الدقيقة على المراجعة.' }
    ],
    question1: {
      questionGerman: 'War die Kontrolle sorgfältig?',
      questionArabic: 'هل كان التدقيق متأنياً؟',
      answerGerman: 'Nein, der Blick war flüchtig.',
      answerArabic: 'لا، كانت النظرة عابرة.'
    },
    sentences2: [
      { german: 'Die Korrektur war flüchtig.', arabic: 'التصحيح كان عابراً.' },
      { german: 'Der Blick war flüchtig.', arabic: 'النظرة كانت عابرة.' },
      { german: 'Es ist flüchtig.', arabic: 'إنه عابر.' },
      { german: 'Ein flüchtiger Blick übersieht Details.', arabic: 'تغفل النظرة العابرة التفاصيل.' },
      { german: 'Flüchtige Kontakte bleiben kurz.', arabic: 'تبقى الاتصالات العابرة قصيرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Prüfung flüchtig?',
      questionArabic: 'هل الفحص عابر؟',
      answerGerman: 'Nein, sie ist sorgfältig.',
      answerArabic: 'لا، إنه دقيق ومتأنٍ.'
    }
  },
  {
    id: 187,
    level: 'A2',
    german1: 'zufällig',
    arabic1: 'عرضي / بالصدفة',
    german2: 'absichtlich',
    arabic2: 'متعمد',
    sentences1: [
      { german: 'Der Treffer war zufällig.', arabic: 'الإصابة كانت بالصدفة.' },
      { german: 'Das war zufällig.', arabic: 'هذا كان بالصدفة.' },
      { german: 'Wir trafen uns zufällig.', arabic: 'التقينا بالصدفة.' },
      { german: 'Zufällige Funde überraschen Forscher.', arabic: 'تفاجئ الاكتشافات العرضية الباحثين.' },
      { german: 'Der Besuch war zufällig.', arabic: 'الزيارة كانت بالصدفة.' }
    ],
    question1: {
      questionGerman: 'War die Änderung zufällig?',
      questionArabic: 'هل كان التغيير بالصدفة؟',
      answerGerman: 'Nein, sie geschah absichtlich.',
      answerArabic: 'لا، حدث عمداً.'
    },
    sentences2: [
      { german: 'Der Schritt war absichtlich.', arabic: 'الخطوة كانت متعمدة.' },
      { german: 'Das war absichtlich.', arabic: 'هذا كان متعمداً.' },
      { german: 'Die Pause war absichtlich.', arabic: 'الراحة كانت متعمدة.' },
      { german: 'Absichtliche Fehler testen das System.', arabic: 'تختبر الأخطاء المتعمدة النظام.' },
      { german: 'Eine absichtliche Pause hilft.', arabic: 'يساعد التوقف المتعمد على التركيز.' }
    ],
    question2: {
      questionGerman: 'War der Abbruch absichtlich?',
      questionArabic: 'هل كان الإيقاف متعمداً؟',
      answerGerman: 'Nein, er war zufällig.',
      answerArabic: 'لا، كان عرضياً.'
    }
  },
  {
    id: 188,
    level: 'A2',
    german1: 'freiwillig',
    arabic1: 'طوعي / اختياري',
    german2: 'verpflichtend',
    arabic2: 'إلزامي',
    sentences1: [
      { german: 'Die Teilnahme ist freiwillig.', arabic: 'المشاركة اختيارية.' },
      { german: 'Das ist freiwillig.', arabic: 'هذا تطوعي.' },
      { german: 'Die Hilfe ist freiwillig.', arabic: 'المساعدة تطوعية.' },
      { german: 'Freiwillige Hilfe zählt viel.', arabic: 'للمساعدة الطوعية قيمة كبيرة.' },
      { german: 'Freiwillige Tests ergänzen den Plan.', arabic: 'تكمل الاختبارات الطوعية الفحص.' }
    ],
    question1: {
      questionGerman: 'Ist der Kurs freiwillig?',
      questionArabic: 'هل الدورة اختيارية؟',
      answerGerman: 'Nein, die Prüfung ist verpflichtend.',
      answerArabic: 'لا، الامتحان إلزامي.'
    },
    sentences2: [
      { german: 'Die Angabe ist verpflichtend.', arabic: 'البيان إلزامي.' },
      { german: 'Das ist verpflichtend.', arabic: 'هذا إلزامي.' },
      { german: 'Der Termin ist verpflichtend.', arabic: 'الموعد إلزامي.' },
      { german: 'Verpflichtende Regeln gelten für alle.', arabic: 'تسري القواعد الإلزامية على الجميع.' },
      { german: 'Eine verpflichtende Schulung startet.', arabic: 'تبدأ دورة إلزامية.' }
    ],
    question2: {
      questionGerman: 'Ist der Termin verpflichtend?',
      questionArabic: 'هل الموعد إلزامي؟',
      answerGerman: 'Nein, er ist freiwillig.',
      answerArabic: 'لا، إنه اختياري.'
    }
  },
  {
    id: 189,
    level: 'A2',
    german1: 'wahrscheinlich',
    arabic1: 'محتمل / مرجح',
    german2: 'unwahrscheinlich',
    arabic2: 'مستبعد',
    sentences1: [
      { german: 'Regen ist wahrscheinlich.', arabic: 'المطر مرجح.' },
      { german: 'Das ist wahrscheinlich.', arabic: 'هذا مرجح.' },
      { german: 'Der Ausgang ist wahrscheinlich.', arabic: 'النتيجة مرجحة.' },
      { german: 'Regen ist am Abend wahrscheinlich.', arabic: 'المطر مرجح في المساء.' },
      { german: 'Wahrscheinliche Szenarien planen wir.', arabic: 'نعد خططاً للسيناريوهات المرجحة.' }
    ],
    question1: {
      questionGerman: 'Ist ein Ausfall wahrscheinlich?',
      questionArabic: 'هل التعطل مرجح؟',
      answerGerman: 'Nein, das ist unwahrscheinlich.',
      answerArabic: 'لا، هذا مستبعد.'
    },
    sentences2: [
      { german: 'Das ist unwahrscheinlich.', arabic: 'هذا مستبعد.' },
      { german: 'Der Erfolg ist unwahrscheinlich.', arabic: 'النجاح مستبعد.' },
      { german: 'Die Wendung ist unwahrscheinlich.', arabic: 'التحول مستبعد.' },
      { german: 'Unwahrscheinliche Fälle prüfen wir.', arabic: 'نفحص الحالات المستبعدة في التقرير.' },
      { german: 'Der Erfolg galt als unwahrscheinlich.', arabic: 'عُد النجاح مستبعداً.' }
    ],
    question2: {
      questionGerman: 'Ist die Verzögerung unwahrscheinlich?',
      questionArabic: 'هل التأخير مستبعد؟',
      answerGerman: 'Nein, sie ist wahrscheinlich.',
      answerArabic: 'لا، إنه مرجح.'
    }
  },
  {
    id: 190,
    level: 'A2',
    german1: 'dauerhaft',
    arabic1: 'دائم',
    german2: 'vorübergehend',
    arabic2: 'مؤقت',
    sentences1: [
      { german: 'Das ist dauerhaft.', arabic: 'هذا دائم.' },
      { german: 'Die Ruhe ist dauerhaft.', arabic: 'الهدوء دائم.' },
      { german: 'Der Wert ist dauerhaft.', arabic: 'القيمة دائمة.' },
      { german: 'Dauerhafte Lösungen sparen Aufwand.', arabic: 'توفر الحلول الدائمة الجهد.' },
      { german: 'Dauerhafte Werte zählen.', arabic: 'تُعد القيم الدائمة معياراً.' }
    ],
    question1: {
      questionGerman: 'Ist der Schaden dauerhaft?',
      questionArabic: 'هل الضرر دائم؟',
      answerGerman: 'Nein, er ist vorübergehend.',
      answerArabic: 'لا، إنه مؤقت.'
    },
    sentences2: [
      { german: 'Die Regel gilt vorübergehend.', arabic: 'القاعدة مؤقتة.' },
      { german: 'Das ist vorübergehend.', arabic: 'هذا مؤقت.' },
      { german: 'Die Ruhe ist vorübergehend.', arabic: 'الهدوء مؤقت.' },
      { german: 'Vorübergehende Ausfälle kommen vor.', arabic: 'تحدث أعطال مؤقتة أثناء التحديث.' },
      { german: 'Eine vorübergehende Lösung hilft.', arabic: 'يساعد حل مؤقت حتى الصيانة.' }
    ],
    question2: {
      questionGerman: 'Ist die Ruhe vorübergehend?',
      questionArabic: 'هل الهدوء مؤقت؟',
      answerGerman: 'Nein, sie bleibt dauerhaft.',
      answerArabic: 'لا، يبقى دائماً.'
    }
  },
  {
    id: 191,
    level: 'A2',
    german1: 'selbstständig',
    arabic1: 'مستقل',
    german2: 'abhängig',
    arabic2: 'معتمد على غيره',
    sentences1: [
      { german: 'Sie arbeitet selbstständig.', arabic: 'هي تعمل مستقلة.' },
      { german: 'Das Modul ist selbstständig.', arabic: 'الوحدة مستقلة.' },
      { german: 'Wir sind selbstständig.', arabic: 'نحن مستقلون.' },
      { german: 'Selbstständige Arbeit stärkt Skills.', arabic: 'يقوّي العمل المستقل المهارات.' },
      { german: 'Selbstständige Teams handeln schnell.', arabic: 'تتصرف الفرق المستقلة بسرعة.' }
    ],
    question1: {
      questionGerman: 'Arbeitet das Modul selbstständig?',
      questionArabic: 'هل تعمل الوحدة بشكل مستقل؟',
      answerGerman: 'Nein, es ist von Daten abhängig.',
      answerArabic: 'لا، تعتمد على البيانات.'
    },
    sentences2: [
      { german: 'Das ist abhängig.', arabic: 'هذا تابع.' },
      { german: 'Die Stelle ist abhängig.', arabic: 'الوظيفة تابعة.' },
      { german: 'Der Erfolg ist abhängig.', arabic: 'النجاح معتمد.' },
      { german: 'Abhängige Systeme warten oft.', arabic: 'تنتظر الأنظمة التابعة التحديث.' },
      { german: 'Abhängige Werte sinken leicht.', arabic: 'تنخفض القيم التابعة.' }
    ],
    question2: {
      questionGerman: 'Ist die Stelle abhängig?',
      questionArabic: 'هل الوظيفة تابعة؟',
      answerGerman: 'Nein, sie ist selbstständig.',
      answerArabic: 'لا، إنها مستقلة.'
    }
  },
  {
    id: 192,
    level: 'A2',
    german1: 'verständlich',
    arabic1: 'مفهوم',
    german2: 'unverständlich',
    arabic2: 'غير مفهوم',
    sentences1: [
      { german: 'Die Erklärung ist verständlich.', arabic: 'الشرح مفهوم.' },
      { german: 'Der Wunsch ist verständlich.', arabic: 'الرغبة مفهومة.' },
      { german: 'Das ist verständlich.', arabic: 'هذا مفهوم.' },
      { german: 'Verständliche Texte helfen allen.', arabic: 'تساعد النصوص المفهومة المتعلمين.' },
      { german: 'Die Meldung ist verständlich.', arabic: 'الرسالة مفهومة.' }
    ],
    question1: {
      questionGerman: 'Ist die Anleitung verständlich?',
      questionArabic: 'هل التعليمات مفهومة؟',
      answerGerman: 'Nein, ein Teil ist unverständlich.',
      answerArabic: 'لا، جزء منها غير مفهوم.'
    },
    sentences2: [
      { german: 'Die Antwort ist unverständlich.', arabic: 'الجواب غير مفهوم.' },
      { german: 'Das ist unverständlich.', arabic: 'هذا غير مفهوم.' },
      { german: 'Die Meldung ist unverständlich.', arabic: 'الرسالة غير مفهومة.' },
      { german: 'Unverständliche Kürzel verwirren.', arabic: 'تربك الرموز غير المفهومة القراء.' },
      { german: 'Unverständliche Regeln stören.', arabic: 'تعيق القواعد غير المفهومة التنفيذ.' }
    ],
    question2: {
      questionGerman: 'Klingt die Meldung unverständlich?',
      questionArabic: 'هل تبدو الرسالة غير مفهومة؟',
      answerGerman: 'Nein, sie ist verständlich.',
      answerArabic: 'لا، إنها مفهومة.'
    }
  },
  {
    id: 193,
    level: 'A2',
    german1: 'angenehm',
    arabic1: 'مريح / لطيف',
    german2: 'unangenehm',
    arabic2: 'مزعج / غير مريح',
    sentences1: [
      { german: 'Die Temperatur ist angenehm.', arabic: 'درجة الحرارة مريحة.' },
      { german: 'Der Aufenthalt war angenehm.', arabic: 'الإقامة كانت مريحة.' },
      { german: 'Das ist angenehm.', arabic: 'هذا مريح.' },
      { german: 'Angenehme Stimmen beruhigen.', arabic: 'تهدئ الأصوات اللطيفة الحضور.' },
      { german: 'Die Lage ist angenehm.', arabic: 'الوضع مريح.' }
    ],
    question1: {
      questionGerman: 'War der Geruch angenehm?',
      questionArabic: 'هل كانت الرائحة لطيفة؟',
      answerGerman: 'Nein, der Rauch war unangenehm.',
      answerArabic: 'لا، كان الدخان مزعجاً.'
    },
    sentences2: [
      { german: 'Die Lage ist unangenehm.', arabic: 'الوضع مزعج.' },
      { german: 'Der Rauch war unangenehm.', arabic: 'الدخان كان مزعجاً.' },
      { german: 'Das ist unangenehm.', arabic: 'هذا مزعج.' },
      { german: 'Unangenehme Fragen weichen aus.', arabic: 'تتجنب الأسئلة المزعجة الحقيقة.' },
      { german: 'Unangenehme Folgen bleiben.', arabic: 'تبقى الآثار المزعجة.' }
    ],
    question2: {
      questionGerman: 'Ist die Lage unangenehm?',
      questionArabic: 'هل الوضع مزعج؟',
      answerGerman: 'Nein, sie ist angenehm.',
      answerArabic: 'لا، إنه مريح.'
    }
  },
  {
    id: 194,
    level: 'A2',
    german1: 'typisch',
    arabic1: 'نموذجي / مميز',
    german2: 'untypisch',
    arabic2: 'غير مألوف',
    sentences1: [
      { german: 'Das Wetter ist typisch.', arabic: 'الطقس نموذجي.' },
      { german: 'Der Ablauf ist typisch.', arabic: 'التسلسل نموذجي.' },
      { german: 'Das ist typisch.', arabic: 'هذا نموذجي.' },
      { german: 'Typische Fehler sammeln wir.', arabic: 'نجمع الأخطاء الشائعة للمراجعة.' },
      { german: 'Die Reaktion ist typisch.', arabic: 'رد الفعل نموذجي.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Wert typisch?',
      questionArabic: 'هل هذه القيمة نموذجية؟',
      answerGerman: 'Nein, das Verhalten ist untypisch.',
      answerArabic: 'لا، السلوك غير مألوف.'
    },
    sentences2: [
      { german: 'Die Reaktion ist untypisch.', arabic: 'رد الفعل غير مألوف.' },
      { german: 'Das Verhalten ist untypisch.', arabic: 'السلوك غير مألوف.' },
      { german: 'Das ist untypisch.', arabic: 'هذا غير مألوف.' },
      { german: 'Untypische Muster prüfen wir.', arabic: 'نفحص الأنماط غير المألوفة بدقة.' },
      { german: 'Untypische Daten fallen auf.', arabic: 'تبرز البيانات غير المألوفة.' }
    ],
    question2: {
      questionGerman: 'Ist die Reaktion untypisch?',
      questionArabic: 'هل رد الفعل غير مألوف؟',
      answerGerman: 'Nein, sie ist typisch.',
      answerArabic: 'لا، إنه نموذجي.'
    }
  },
  {
    id: 195,
    level: 'A2',
    german1: 'gesundheitsschädlich',
    arabic1: 'ضار بالصحة',
    german2: 'gesundheitsfördernd',
    arabic2: 'معزز للصحة',
    sentences1: [
      { german: 'Rauch ist schädlich.', arabic: 'الدخان ضار.' },
      { german: 'Der Lärm ist schädlich.', arabic: 'الضجيج ضار.' },
      { german: 'Das ist schädlich.', arabic: 'هذا ضار بالصحة.' },
      { german: 'Rauch ist gesundheitsschädlich.', arabic: 'الدخان ضار بالصحة.' },
      { german: 'Gesundheitsschädliche Stoffe meiden.', arabic: 'تُمنع المواد الضارة بالصحة.' }
    ],
    question1: {
      questionGerman: 'Ist die Gewohnheit schädlich?',
      questionArabic: 'هل العادة ضارة بالصحة؟',
      answerGerman: 'Nein, Bewegung ist fördernd.',
      answerArabic: 'لا، الحركة معززة للصحة.'
    },
    sentences2: [
      { german: 'Der Sport wirkt fördernd.', arabic: 'الرياضة مفيدة للصحة.' },
      { german: 'Die Maßnahme ist fördernd.', arabic: 'الإجراء معزز للصحة.' },
      { german: 'Das ist fördernd.', arabic: 'هذا معزز للصحة.' },
      { german: 'Gesundheitsfördernde Pausen helfen.', arabic: 'تحسن فترات الراحة الصحة.' },
      { german: 'Gesundheitsfördernde Kost stärkt.', arabic: 'يدعم الغذاء الصحي المناعة.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme fördernd?',
      questionArabic: 'هل الإجراء معزز للصحة؟',
      answerGerman: 'Ja, im Gegensatz zu schädlich.',
      answerArabic: 'نعم، على النقيض من الضار.'
    }
  },
  {
    id: 196,
    level: 'A2',
    german1: 'gedeihen',
    arabic1: 'يزدهر / ينمو',
    german2: 'verwelken',
    arabic2: 'يذبل',
    sentences1: [
      { german: 'Der Garten gedeiht.', arabic: 'الحديقة تزدهر.' },
      { german: 'Pflanzen gedeihen.', arabic: 'النباتات تزدهر.' },
      { german: 'Ideen gedeihen.', arabic: 'الأفكار تنمو.' },
      { german: 'Pflanzen gedeihen bei Licht.', arabic: 'تزدهر النباتات عند توفر الضوء.' },
      { german: 'Ideen gedeihen im Austausch.', arabic: 'تنمو الأفكار في الحوار.' }
    ],
    question1: {
      questionGerman: 'Gedeiht die Blume im Schatten?',
      questionArabic: 'هل تزدهر الزهرة في الظل؟',
      answerGerman: 'Nein, ohne Wasser verwelkt sie.',
      answerArabic: 'لا، من دون ماء تذبل.'
    },
    sentences2: [
      { german: 'Blätter verwelken.', arabic: 'الأوراق تذبل.' },
      { german: 'Die Blüten verwelken.', arabic: 'الأزهار تذبل.' },
      { german: 'Der Strauß verwelkt.', arabic: 'الباقة تذبل.' },
      { german: 'Im Herbst verwelken Blätter.', arabic: 'تذبل الأوراق في الخريف.' },
      { german: 'Ohne Pflege verwelkt der Strauß.', arabic: 'تذبل الباقة من دون عناية.' }
    ],
    question2: {
      questionGerman: 'Verwelkt der Baum hier?',
      questionArabic: 'هل تذبل الشجرة هنا؟',
      answerGerman: 'Nein, er gedeiht prächtig.',
      answerArabic: 'لا، بل تزدهر بشكل رائع.'
    }
  },
  {
    id: 197,
    level: 'A2',
    german1: 'geheim',
    arabic1: 'سري',
    german2: 'offenkundig',
    arabic2: 'ظاهر / جلي',
    sentences1: [
      { german: 'Der Code ist geheim.', arabic: 'الرمز سري.' },
      { german: 'Das ist geheim.', arabic: 'هذا سري.' },
      { german: 'Die Quelle ist geheim.', arabic: 'المصدر سري.' },
      { german: 'Geheime Akten bleiben zu.', arabic: 'تبقى الملفات السرية مغلقة.' },
      { german: 'Geheime Pläne schützen wir.', arabic: 'تحمي السرية الخطط الحساسة.' }
    ],
    question1: {
      questionGerman: 'Ist der Fehler geheim?',
      questionArabic: 'هل الخطأ سري؟',
      answerGerman: 'Nein, das Problem ist offenkundig.',
      answerArabic: 'لا، المشكلة جلية.'
    },
    sentences2: [
      { german: 'Der Nutzen ist offenkundig.', arabic: 'الفائدة جلية.' },
      { german: 'Das ist offenkundig.', arabic: 'هذا جلي.' },
      { german: 'Die Lücke ist offenkundig.', arabic: 'الفجوة جلية.' },
      { german: 'Offenkundige Mängel lösen wir.', arabic: 'نعالج العيوب الظاهرة فوراً.' },
      { german: 'Offenkundige Fakten reichen.', arabic: 'تكفي الوقائع الجلية للإثبات.' }
    ],
    question2: {
      questionGerman: 'Ist die Lücke offenkundig?',
      questionArabic: 'هل الفجوة جلية؟',
      answerGerman: 'Nein, die Quelle ist geheim.',
      answerArabic: 'لا، المصدر سري.'
    }
  },
  {
    id: 198,
    level: 'A2',
    german1: 'zuverlässig',
    arabic1: 'موثوق',
    german2: 'unzuverlässig',
    arabic2: 'غير موثوق',
    sentences1: [
      { german: 'Das System ist zuverlässig.', arabic: 'النظام موثوق.' },
      { german: 'Die Verbindung ist zuverlässig.', arabic: 'الاتصال موثوق.' },
      { german: 'Das ist zuverlässig.', arabic: 'هذا موثوق.' },
      { german: 'Zuverlässige Daten helfen.', arabic: 'تساعد البيانات الموثوقة القرار.' },
      { german: 'Zuverlässige Partner zählen.', arabic: 'تُعد الشراكات الموثوقة أساساً.' }
    ],
    question1: {
      questionGerman: 'Ist der Sensor zuverlässig?',
      questionArabic: 'هل المستشعر موثوق؟',
      answerGerman: 'Nein, die Anzeige ist unzuverlässig.',
      answerArabic: 'لا، المؤشر غير موثوق.'
    },
    sentences2: [
      { german: 'Der Dienst war unzuverlässig.', arabic: 'الخدمة كانت غير موثوقة.' },
      { german: 'Die Verbindung ist unzuverlässig.', arabic: 'الاتصال غير موثوق.' },
      { german: 'Das ist unzuverlässig.', arabic: 'هذا غير موثوق.' },
      { german: 'Unzuverlässige Quellen meiden.', arabic: 'نستبعد المصادر غير الموثوقة.' },
      { german: 'Unzuverlässige Zeiten stören.', arabic: 'تؤخر المواعيد غير الموثوقة السير.' }
    ],
    question2: {
      questionGerman: 'Ist die Verbindung unzuverlässig?',
      questionArabic: 'هل الاتصال غير موثوق؟',
      answerGerman: 'Nein, sie ist zuverlässig.',
      answerArabic: 'لا، إنه موثوق.'
    }
  },
  {
    id: 199,
    level: 'A2',
    german1: 'vorläufig',
    arabic1: 'مبدئي / مؤقت',
    german2: 'endgültig',
    arabic2: 'نهائي',
    sentences1: [
      { german: 'Der Plan ist vorläufig.', arabic: 'الخطة مبدئية.' },
      { german: 'Die Frist ist vorläufig.', arabic: 'المهلة مبدئية.' },
      { german: 'Das ist vorläufig.', arabic: 'هذا مبدئي.' },
      { german: 'Vorläufige Zahlen ändern sich.', arabic: 'تتغير الأرقام المبدئية لاحقاً.' },
      { german: 'Die Freigabe gilt vorläufig.', arabic: 'يسري الاعتماد مبدئياً.' }
    ],
    question1: {
      questionGerman: 'Ist das Ergebnis vorläufig?',
      questionArabic: 'هل النتيجة مبدئية؟',
      answerGerman: 'Nein, der Bericht ist endgültig.',
      answerArabic: 'لا، التقرير نهائي.'
    },
    sentences2: [
      { german: 'Die Entscheidung ist endgültig.', arabic: 'القرار نهائي.' },
      { german: 'Die Frist ist endgültig.', arabic: 'المهلة نهائية.' },
      { german: 'Das ist endgültig.', arabic: 'هذا نهائي.' },
      { german: 'Endgültige Texte gehen in Druck.', arabic: 'تُرسل النصوص النهائية للطباعة.' },
      { german: 'Endgültige Werte stehen fest.', arabic: 'استقرت القيم النهائية.' }
    ],
    question2: {
      questionGerman: 'Ist die Frist endgültig?',
      questionArabic: 'هل المهلة نهائية؟',
      answerGerman: 'Nein, sie ist vorläufig.',
      answerArabic: 'لا، إنها مبدئية.'
    }
  },
  {
    id: 200,
    level: 'A2',
    german1: 'freiwillig',
    arabic1: 'طوعي',
    german2: 'zwangsweise',
    arabic2: 'إجبارياً / قسراً',
    sentences1: [
      { german: 'Der Beitritt ist freiwillig.', arabic: 'الانضمام طوعي.' },
      { german: 'Der Dienst ist freiwillig.', arabic: 'الخدمة طوعية.' },
      { german: 'Das ist freiwillig.', arabic: 'هذا طوعي.' },
      { german: 'Freiwillige Spenden helfen.', arabic: 'تساعد التبرعات الطوعية الجمعيات.' },
      { german: 'Freiwillige Hilfe wächst.', arabic: 'تتسع المساعدة الطوعية.' }
    ],
    question1: {
      questionGerman: 'Erfolgt der Wechsel freiwillig?',
      questionArabic: 'هل يتم الانتقال طوعاً؟',
      answerGerman: 'Nein, er geschah zwangsweise.',
      answerArabic: 'لا، تم قسراً.'
    },
    sentences2: [
      { german: 'Die Räumung lief zwangsweise.', arabic: 'الإخلاء كان قسراً.' },
      { german: 'Der Dienst läuft zwangsweise.', arabic: 'الخدمة تعمل قسراً.' },
      { german: 'Das ist zwangsweise.', arabic: 'هذا قسري.' },
      { german: 'Zwangsweise Maßnahmen stören.', arabic: 'تثير الإجراءات القسرية اعتراضات.' },
      { german: 'Zwangsweise Vorgaben begrenzen.', arabic: 'تحد القيود القسرية المرونة.' }
    ],
    question2: {
      questionGerman: 'Läuft der Dienst zwangsweise?',
      questionArabic: 'هل تعمل الخدمة قسراً؟',
      answerGerman: 'Nein, er ist freiwillig.',
      answerArabic: 'لا، إنها طوعية.'
    }
  },
  {
    id: 625,
    level: 'A2',
    german1: 'hilfreich',
    arabic1: 'مفيد / مساعد',
    german2: 'nutzlos',
    arabic2: 'غير مفيد / بلا جدوى',
    sentences1: [
      { german: 'Deine Notizen sind sehr hilfreich.', arabic: 'ملاحظاتك مفيدة جداً.' },
      { german: 'Ein hilfreicher Tipp spart Zeit.', arabic: 'النصيحة المفيدة توفر الوقت.' },
      { german: 'Das Wörterbuch ist hilfreich.', arabic: 'القاموس مفيد.' }
    ],
    question1: {
      questionGerman: 'War der Link hilfreich?',
      questionArabic: 'هل كان الرابط مفيداً؟',
      answerGerman: 'Nein, für mein Ziel war er nutzlos.',
      answerArabic: 'لا، لهدفي كان بلا جدوى.'
    },
    sentences2: [
      { german: 'Alte Kabel sind oft nutzlos.', arabic: 'الكابلات القديمة غالباً بلا فائدة.' },
      { german: 'Nutzloser Streit kostet Kraft.', arabic: 'الجدال العقيم يستنزف الطاقة.' },
      { german: 'Der Versuch blieb nutzlos.', arabic: 'ظلت المحاولة غير مجدية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Datei nutzlos?',
      questionArabic: 'هل يبقى الملف بلا فائدة؟',
      answerGerman: 'Nein, als Vorlage ist sie hilfreich.',
      answerArabic: 'لا، كقالب هي مفيدة.'
    }
  },
  {
    id: 626,
    level: 'A2',
    german1: 'mühsam',
    arabic1: 'شاق / متعب',
    german2: 'mühelos',
    arabic2: 'بلا عناء / سهل',
    sentences1: [
      { german: 'Der Aufstieg war ziemlich mühsam.', arabic: 'كان الصعود شاقاً إلى حد ما.' },
      { german: 'Mühsame Arbeit braucht Geduld.', arabic: 'العمل الشاق يحتاج إلى صبر.' },
      { german: 'Die Suche verlief mühsam.', arabic: 'سار البحث بصعوبة.' }
    ],
    question1: {
      questionGerman: 'Ist die Übersetzung mühsam?',
      questionArabic: 'هل الترجمة شاقة؟',
      answerGerman: 'Nein, mit Wörterbuch geht es mühelos.',
      answerArabic: 'لا، بالقاموس تتم بلا عناء.'
    },
    sentences2: [
      { german: 'Sie löst die Aufgabe mühelos.', arabic: 'تحل المهمة دون عناء.' },
      { german: 'Mühelose Schritte sparen Energie.', arabic: 'الخطوات السهلة توفر الطاقة.' },
      { german: 'Der Start gelang mühelos.', arabic: 'نجحت البداية بسهولة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Weg mühelos?',
      questionArabic: 'هل يبقى الطريق سهلاً؟',
      answerGerman: 'Nein, im Regen wird er mühsam.',
      answerArabic: 'لا، في المطر يصبح شاقاً.'
    }
  },
  {
    id: 627,
    level: 'A2',
    german1: 'unterschiedlich',
    arabic1: 'مختلف / متنوع',
    german2: 'gleich',
    arabic2: 'متماثل / متساوٍ',
    sentences1: [
      { german: 'Wir haben unterschiedliche Meinungen.', arabic: 'لدينا آراء مختلفة.' },
      { german: 'Die Preise sind unterschiedlich.', arabic: 'الأسعار مختلفة.' },
      { german: 'Unterschiedliche Wege führen ans Ziel.', arabic: 'طرق مختلفة تؤدي إلى الهدف.' }
    ],
    question1: {
      questionGerman: 'Sind die Texte unterschiedlich?',
      questionArabic: 'هل النصوص مختلفة؟',
      answerGerman: 'Nein, sie sind fast gleich.',
      answerArabic: 'لا، متماثلة تقريباً.'
    },
    sentences2: [
      { german: 'Beide Karten haben den gleichen Wert.', arabic: 'البطاقتان لهما القيمة نفسها.' },
      { german: 'Gleiche Bedingungen gelten für alle.', arabic: 'تسري الشروط نفسها على الجميع.' },
      { german: 'Das Ergebnis blieb gleich.', arabic: 'بقيت النتيجة كما هي.' }
    ],
    question2: {
      questionGerman: 'Bleiben die Mengen gleich?',
      questionArabic: 'هل تبقى الكميات متساوية؟',
      answerGerman: 'Nein, ab morgen sind sie unterschiedlich.',
      answerArabic: 'لا، من الغد تصبح مختلفة.'
    }
  },
  {
    id: 628,
    level: 'A2',
    german1: 'gemeinsam',
    arabic1: 'مشترك / جماعي',
    german2: 'getrennt',
    arabic2: 'منفصل',
    sentences1: [
      { german: 'Wir lernen gemeinsam für den Test.', arabic: 'نذاكر معاً للاختبار.' },
      { german: 'Ein gemeinsames Ziel motiviert.', arabic: 'الهدف المشترك يحفز.' },
      { german: 'Gemeinsame Pausen tun gut.', arabic: 'الاستراحات المشتركة مفيدة.' }
    ],
    question1: {
      questionGerman: 'Zahlen wir gemeinsam?',
      questionArabic: 'هل ندفع معاً؟',
      answerGerman: 'Nein, wir zahlen getrennt.',
      answerArabic: 'لا، ندفع بشكل منفصل.'
    },
    sentences2: [
      { german: 'Die Gruppen arbeiten getrennt.', arabic: 'المجموعات تعمل منفصلة.' },
      { german: 'Getrennte Listen sind übersichtlicher.', arabic: 'القوائم المنفصلة أوضح.' },
      { german: 'Wir wohnen jetzt getrennt.', arabic: 'نسكن الآن منفصلين.' }
    ],
    question2: {
      questionGerman: 'Bleiben die Akten getrennt?',
      questionArabic: 'هل تبقى الملفات منفصلة؟',
      answerGerman: 'Nein, später fassen wir sie gemeinsam.',
      answerArabic: 'لا، لاحقاً نجمعها معاً.'
    }
  },
  {
    id: 629,
    level: 'A2',
    german1: 'beliebt',
    arabic1: 'محبوب / شائع',
    german2: 'unbeliebt',
    arabic2: 'غير محبوب',
    sentences1: [
      { german: 'Dieser Kurs ist sehr beliebt.', arabic: 'هذه الدورة محبوبة جداً.' },
      { german: 'Beliebte Orte sind oft voll.', arabic: 'الأماكن الشائعة غالباً مزدحمة.' },
      { german: 'Sie ist im Team beliebt.', arabic: 'هي محبوبة في الفريق.' }
    ],
    question1: {
      questionGerman: 'Ist die Regel beliebt?',
      questionArabic: 'هل القاعدة محبوبة؟',
      answerGerman: 'Nein, sie ist eher unbeliebt.',
      answerArabic: 'لا، غير محبوبة نسبياً.'
    },
    sentences2: [
      { german: 'Unbeliebte Aufgaben schiebt man auf.', arabic: 'المهام غير المحبوبة تُؤجَّل.' },
      { german: 'Der Vorschlag blieb unbeliebt.', arabic: 'ظل المقترح غير محبوب.' },
      { german: 'Unbeliebte Änderungen erklären wir gut.', arabic: 'نشرح التغييرات غير المحبوبة بوضوح.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Thema unbeliebt?',
      questionArabic: 'هل يبقى الموضوع غير محبوب؟',
      answerGerman: 'Nein, mit Praxis wird es beliebt.',
      answerArabic: 'لا، بالممارسة يصبح محبوباً.'
    }
  },
  {
    id: 630,
    level: 'A2',
    german1: 'nervös',
    arabic1: 'عصبي / متوتر',
    german2: 'gelassen',
    arabic2: 'هادئ الأعصاب / رزين',
    sentences1: [
      { german: 'Vor der Prüfung bin ich nervös.', arabic: 'قبل الامتحان أكون متوتراً.' },
      { german: 'Nervöse Hände machen mehr Fehler.', arabic: 'الأيدي المتوترة ترتكب أخطاء أكثر.' },
      { german: 'Er wirkte heute nervös.', arabic: 'بدا متوتراً اليوم.' }
    ],
    question1: {
      questionGerman: 'Bist du vor dem Gespräch nervös?',
      questionArabic: 'هل أنت متوتر قبل المقابلة؟',
      answerGerman: 'Nein, ich bleibe gelassen.',
      answerArabic: 'لا، أبقى هادئ الأعصاب.'
    },
    sentences2: [
      { german: 'Gelassene Antworten helfen allen.', arabic: 'الردود الهادئة تساعد الجميع.' },
      { german: 'Sie reagiert gelassen auf Kritik.', arabic: 'تستجيب بهدوء للنقد.' },
      { german: 'Gelassene Planung spart Stress.', arabic: 'التخطيط الهادئ يوفر التوتر.' }
    ],
    question2: {
      questionGerman: 'Bleibt er gelassen?',
      questionArabic: 'هل يبقى هادئاً؟',
      answerGerman: 'Nein, bei Verspätung wird er nervös.',
      answerArabic: 'لا، عند التأخير يتوتر.'
    }
  },
  {
    id: 682,
    level: 'A2',
    german1: 'genau',
    arabic1: 'دقيق',
    german2: 'ungenau',
    arabic2: 'غير دقيق',
    sentences1: [
      { german: 'Die Angabe ist sehr genau.', arabic: 'البيان دقيق جداً.' },
      { german: 'Genaue Zeiten helfen allen.', arabic: 'الأوقات الدقيقة تساعد الجميع.' },
      { german: 'Wir prüfen das genau.', arabic: 'نفحص ذلك بدقة.' }
    ],
    question1: {
      questionGerman: 'Ist die Messung genau?',
      questionArabic: 'هل القياس دقيق؟',
      answerGerman: 'Nein, noch ungenau.',
      answerArabic: 'لا، غير دقيق بعد.'
    },
    sentences2: [
      { german: 'Ungenaue Schätzungen irren.', arabic: 'التقديرات غير الدقيقة تخطئ.' },
      { german: 'Der Wert war ungenau.', arabic: 'القيمة كانت غير دقيقة.' },
      { german: 'Ungenaue Daten korrigieren wir.', arabic: 'نصحح البيانات غير الدقيقة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Plan ungenau?',
      questionArabic: 'هل تبقى الخطة غير دقيقة؟',
      answerGerman: 'Nein, nach Update ist er genau.',
      answerArabic: 'لا، بعد التحديث تصبح دقيقة.'
    }
  },
  {
    id: 683,
    level: 'A2',
    german1: 'spannend',
    arabic1: 'مشوّق',
    german2: 'langweilig',
    arabic2: 'ممل',
    sentences1: [
      { german: 'Das Buch ist sehr spannend.', arabic: 'الكتاب مشوّق جداً.' },
      { german: 'Spannende Themen fesseln.', arabic: 'المواضيع المشوّقة تجذب.' },
      { german: 'Der Vortrag war spannend.', arabic: 'المحاضرة كانت مشوّقة.' }
    ],
    question1: {
      questionGerman: 'War die Folge spannend?',
      questionArabic: 'هل كانت الحلقة مشوّقة؟',
      answerGerman: 'Nein, ziemlich langweilig.',
      answerArabic: 'لا، مملة إلى حد ما.'
    },
    sentences2: [
      { german: 'Langweilige Übungen kürzen wir.', arabic: 'نختصر التمارين المملة.' },
      { german: 'Der Film war langweilig.', arabic: 'الفيلم كان مملاً.' },
      { german: 'Langweilige Listen nerven.', arabic: 'القوائم المملة تزعج.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Kurs langweilig?',
      questionArabic: 'هل تبقى الدورة مملة؟',
      answerGerman: 'Nein, mit Praxis wird er spannend.',
      answerArabic: 'لا، بالممارسة تصبح مشوّقة.'
    }
  },
  {
    id: 684,
    level: 'A2',
    german1: 'kompliziert',
    arabic1: 'معقد',
    german2: 'unkompliziert',
    arabic2: 'غير معقد / سلس',
    sentences1: [
      { german: 'Die Regel klingt kompliziert.', arabic: 'القاعدة تبدو معقدة.' },
      { german: 'Komplizierte Wege dauern.', arabic: 'الطرق المعقدة تستغرق وقتاً.' },
      { german: 'Der Start war kompliziert.', arabic: 'البداية كانت معقدة.' }
    ],
    question1: {
      questionGerman: 'Ist die Anmeldung kompliziert?',
      questionArabic: 'هل التسجيل معقد؟',
      answerGerman: 'Nein, ganz unkompliziert.',
      answerArabic: 'لا، سلس تماماً.'
    },
    sentences2: [
      { german: 'Unkomplizierte Tools sparen Zeit.', arabic: 'الأدوات السلسة توفر الوقت.' },
      { german: 'Die Lösung ist unkompliziert.', arabic: 'الحل غير معقد.' },
      { german: 'Unkomplizierte Schritte helfen.', arabic: 'الخطوات البسيطة تساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ablauf unkompliziert?',
      questionArabic: 'هل يبقى السير سلساً؟',
      answerGerman: 'Nein, bei Ausnahmen wird er kompliziert.',
      answerArabic: 'لا، عند الاستثناءات يصبح معقداً.'
    }
  },
  {
    id: 685,
    level: 'A2',
    german1: 'wach',
    arabic1: 'مستيقظ / فايق',
    german2: 'müde',
    arabic2: 'متعب / نعسان',
    sentences1: [
      { german: 'Nach dem Kaffee bin ich wach.', arabic: 'بعد القهوة أكون مستيقظاً.' },
      { german: 'Wache Augen merken mehr.', arabic: 'العيون اليقظة تلاحظ أكثر.' },
      { german: 'Sie blieb lange wach.', arabic: 'بقيت مستيقظة طويلاً.' }
    ],
    question1: {
      questionGerman: 'Bist du noch wach?',
      questionArabic: 'هل ما زلت مستيقظاً؟',
      answerGerman: 'Nein, schon sehr müde.',
      answerArabic: 'لا، متعب جداً بالفعل.'
    },
    sentences2: [
      { german: 'Müde Fahrer brauchen Pause.', arabic: 'السائقون المتعبون يحتاجون راحة.' },
      { german: 'Ich bin heute müde.', arabic: 'أنا متعب اليوم.' },
      { german: 'Müde Köpfe machen Fehler.', arabic: 'الأذهان المتعبة تخطئ.' }
    ],
    question2: {
      questionGerman: 'Bleibt er müde?',
      questionArabic: 'هل يبقى متعباً؟',
      answerGerman: 'Nein, nach Schlaf ist er wach.',
      answerArabic: 'لا، بعد النوم يصبح مستيقظاً.'
    }
  },
  {
    id: 686,
    level: 'A2',
    german1: 'satt',
    arabic1: 'شبعان',
    german2: 'hungrig',
    arabic2: 'جائع',
    sentences1: [
      { german: 'Nach dem Essen bin ich satt.', arabic: 'بعد الأكل أكون شبعان.' },
      { german: 'Satte Gäste lächeln.', arabic: 'الضيوف الشبعانون يبتسمون.' },
      { german: 'Die Kinder sind satt.', arabic: 'الأطفال شبعانون.' }
    ],
    question1: {
      questionGerman: 'Bist du noch satt?',
      questionArabic: 'هل ما زلت شبعان؟',
      answerGerman: 'Nein, abends bin ich hungrig.',
      answerArabic: 'لا، مساءً أكون جائعاً.'
    },
    sentences2: [
      { german: 'Hungrige Gäste warten ungern.', arabic: 'الضيوف الجائعون لا يحبون الانتظار.' },
      { german: 'Ich bin hungrig.', arabic: 'أنا جائع.' },
      { german: 'Hungrige Teams brauchen Pause.', arabic: 'الفرق الجائعة تحتاج استراحة.' }
    ],
    question2: {
      questionGerman: 'Bleibt sie hungrig?',
      questionArabic: 'هل تبقى جائعة؟',
      answerGerman: 'Nein, nach Suppe ist sie satt.',
      answerArabic: 'لا، بعد الحساء تصبح شبعانة.'
    }
  },
  {
    id: 687,
    level: 'A2',
    german1: 'entspannt',
    arabic1: 'مسترخٍ',
    german2: 'gestresst',
    arabic2: 'مضغوط / متوتر',
    sentences1: [
      { german: 'Im Urlaub bin ich entspannt.', arabic: 'في الإجازة أكون مسترخياً.' },
      { german: 'Entspannte Gespräche helfen.', arabic: 'الحوارات الهادئة تساعد.' },
      { german: 'Sie wirkt entspannt.', arabic: 'تبدو مسترخية.' }
    ],
    question1: {
      questionGerman: 'Bist du entspannt?',
      questionArabic: 'هل أنت مسترخٍ؟',
      answerGerman: 'Nein, vor Abgabe gestresst.',
      answerArabic: 'لا، مضغوط قبل التسليم.'
    },
    sentences2: [
      { german: 'Gestresste Teams brauchen Ruhe.', arabic: 'الفرق المضغوطة تحتاج هدوءاً.' },
      { german: 'Er klingt gestresst.', arabic: 'يبدو متوتراً.' },
      { german: 'Gestresste Tage sind schwer.', arabic: 'الأيام المضغوطة صعبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Tag gestresst?',
      questionArabic: 'هل يبقى اليوم مضغوطاً؟',
      answerGerman: 'Nein, abends wird er entspannt.',
      answerArabic: 'لا، مساءً يصبح مسترخياً.'
    }
  },
  {
    id: 705,
    level: 'A2',
    german1: 'froh',
    arabic1: 'مسرور',
    german2: 'enttäuscht',
    arabic2: 'خائب الأمل',
    sentences1: [
      { german: 'Wir sind froh über die Hilfe.', arabic: 'نحن مسرورون بالمساعدة.' },
      { german: 'Frohe Nachrichten verbreiten sich.', arabic: 'الأخبار السارة تنتشر.' },
      { german: 'Sie klingt froh.', arabic: 'تبدو مسرورة.' }
    ],
    question1: {
      questionGerman: 'Warst du froh über den Preis?',
      questionArabic: 'هل كنت مسروراً بالسعر؟',
      answerGerman: 'Nein, eher enttäuscht.',
      answerArabic: 'لا، خائب الأمل نسبياً.'
    },
    sentences2: [
      { german: 'Enttäuschte Gäste kommen selten.', arabic: 'الضيوف المحبطون نادراً ما يعودون.' },
      { german: 'Er wirkte enttäuscht.', arabic: 'بدا خائب الأمل.' },
      { german: 'Enttäuschende Tests korrigieren wir.', arabic: 'نراجع الاختبارات المخيبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Team enttäuscht?',
      questionArabic: 'هل يبقى الفريق محبطاً؟',
      answerGerman: 'Nein, bald sind alle froh.',
      answerArabic: 'لا، قريباً يصبح الجميع مسرورين.'
    }
  },
  {
    id: 706,
    level: 'A2',
    german1: 'verärgert',
    arabic1: 'منزعج',
    german2: 'erleichtert',
    arabic2: 'مرتاح البال',
    sentences1: [
      { german: 'Sie war über den Fehler verärgert.', arabic: 'كانت منزعجة من الخطأ.' },
      { german: 'Verärgerte Mails prüfen wir erst.', arabic: 'نفحص الرسائل المنزعجة أولاً.' },
      { german: 'Er klingt verärgert.', arabic: 'يبدو منزعجاً.' }
    ],
    question1: {
      questionGerman: 'Bist du noch verärgert?',
      questionArabic: 'هل ما زلت منزعجاً؟',
      answerGerman: 'Nein, jetzt bin ich erleichtert.',
      answerArabic: 'لا، الآن أنا مرتاح البال.'
    },
    sentences2: [
      { german: 'Erleichterte Eltern atmen auf.', arabic: 'الأهالي المطمئنون يتنفسون الصعداء.' },
      { german: 'Wir waren erleichtert.', arabic: 'كنا مرتاحي البال.' },
      { german: 'Erleichterte Worte helfen.', arabic: 'الكلمات المطمئنة تساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt sie erleichtert?',
      questionArabic: 'هل تبقى مرتاحة البال؟',
      answerGerman: 'Nein, bei Verspätung verärgert.',
      answerArabic: 'لا، عند التأخير تنزعج.'
    }
  },
  {
    id: 707,
    level: 'A2',
    german1: 'überrascht',
    arabic1: 'متفاجئ',
    german2: 'erschrocken',
    arabic2: 'مذعور / فزع',
    sentences1: [
      { german: 'Ich war über den Besuch überrascht.', arabic: 'فوجئت بالزيارة.' },
      { german: 'Überraschte Blicke sind normal.', arabic: 'النظرات المتفاجئة طبيعية.' },
      { german: 'Sie wirkte überrascht.', arabic: 'بدت متفاجئة.' }
    ],
    question1: {
      questionGerman: 'Warst du nur überrascht?',
      questionArabic: 'هل كنت متفاجئاً فقط؟',
      answerGerman: 'Nein, kurz auch erschrocken.',
      answerArabic: 'لا، فزعت للحظة أيضاً.'
    },
    sentences2: [
      { german: 'Erschrockene Gäste stoppten.', arabic: 'الضيوف الفزعون توقفوا.' },
      { german: 'Er sah erschrocken aus.', arabic: 'بدا مذعوراً.' },
      { german: 'Erschrockene Reaktionen vergehen.', arabic: 'ردود الفعل الفزعة تزول.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Runde erschrocken?',
      questionArabic: 'هل تبقى المجموعة فزعة؟',
      answerGerman: 'Nein, nach Erklärung überrascht.',
      answerArabic: 'لا، بعد التوضيح تتفاجأ.'
    }
  },
  {
    id: 708,
    level: 'A2',
    german1: 'einsam',
    arabic1: 'وحيد',
    german2: 'gesellig',
    arabic2: 'اجتماعي / أنيس',
    sentences1: [
      { german: 'In der neuen Stadt fühlte er sich einsam.', arabic: 'شعر بالوحدة في المدينة الجديدة.' },
      { german: 'Einsame Abende sind lang.', arabic: 'الأمسيات الوحيدة طويلة.' },
      { german: 'Der Ort wirkt einsam.', arabic: 'المكان يبدو منعزلاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Gruppe einsam?',
      questionArabic: 'هل المجموعة منعزلة؟',
      answerGerman: 'Nein, sehr gesellig.',
      answerArabic: 'لا، اجتماعية جداً.'
    },
    sentences2: [
      { german: 'Gesellige Runden verbinden.', arabic: 'الجلسات الاجتماعية تقرّب.' },
      { german: 'Wir treffen uns gesellig.', arabic: 'نلتقي بشكل ودي واجتماعي.' },
      { german: 'Gesellige Nachbarn helfen.', arabic: 'الجيران الاجتماعيون يساعدون.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Abend gesellig?',
      questionArabic: 'هل تبقى الأمسية اجتماعية؟',
      answerGerman: 'Nein, später wird er einsam.',
      answerArabic: 'لا، لاحقاً تصبح هادئة ومنعزلة.'
    }
  },
  {
    id: 709,
    level: 'A2',
    german1: 'besorgt',
    arabic1: 'قلق',
    german2: 'unbesorgt',
    arabic2: 'مطمئن / بلا هم',
    sentences1: [
      { german: 'Die Eltern sind besorgt.', arabic: 'الوالدان قلقان.' },
      { german: 'Besorgte Fragen sind verständlich.', arabic: 'الأسئلة القلقة مفهومة.' },
      { german: 'Er klingt besorgt.', arabic: 'يبدو قلقاً.' }
    ],
    question1: {
      questionGerman: 'Bist du besorgt wegen der Reise?',
      questionArabic: 'هل أنت قلق بسبب الرحلة؟',
      answerGerman: 'Nein, ich reise unbesorgt.',
      answerArabic: 'لا، أسافر مطمئناً.'
    },
    sentences2: [
      { german: 'Unbesorgte Tage tun gut.', arabic: 'الأيام المطمئنة مفيدة.' },
      { german: 'Sie startet unbesorgt.', arabic: 'تبدأ بلا قلق.' },
      { german: 'Unbesorgte Planung hilft.', arabic: 'التخطيط المطمئن يساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Start unbesorgt?',
      questionArabic: 'هل تبقى البداية مطمئنة؟',
      answerGerman: 'Nein, bei Regen besorgt.',
      answerArabic: 'لا، مع المطر تصبح مقلقة.'
    }
  },
  {
    id: 710,
    level: 'A2',
    german1: 'motiviert',
    arabic1: 'متحفز',
    german2: 'demotiviert',
    arabic2: 'محبط / فاقد الحافز',
    sentences1: [
      { german: 'Motivierte Lernende üben täglich.', arabic: 'المتعلمون المتحفزون يتدربون يومياً.' },
      { german: 'Ich bin heute motiviert.', arabic: 'أنا متحفز اليوم.' },
      { german: 'Motivierende Ziele helfen.', arabic: 'الأهداف المحفزة تساعد.' }
    ],
    question1: {
      questionGerman: 'Ist die Gruppe motiviert?',
      questionArabic: 'هل المجموعة متحفزة؟',
      answerGerman: 'Nein, nach dem Fehler demotiviert.',
      answerArabic: 'لا، بعد الخطأ محبطة.'
    },
    sentences2: [
      { german: 'Demotivierte Teams bremsen.', arabic: 'الفرق المحبطة تبطئ التقدم.' },
      { german: 'Er wirkte demotiviert.', arabic: 'بدا فاقداً للحافز.' },
      { german: 'Demotivierende Kritik vermeiden wir.', arabic: 'نتجنب النقد المحبط.' }
    ],
    question2: {
      questionGerman: 'Bleibt er demotiviert?',
      questionArabic: 'هل يبقى فاقداً للحافز؟',
      answerGerman: 'Nein, mit Lob motiviert.',
      answerArabic: 'لا، بالثناء يتحفز.'
    }
  },
  {
    id: 711,
    level: 'A2',
    german1: 'dankbar',
    arabic1: 'ممتن',
    german2: 'undankbar',
    arabic2: 'ناكر للجميل',
    sentences1: [
      { german: 'Wir sind für den Tipp dankbar.', arabic: 'نحن ممتنون للنصيحة.' },
      { german: 'Dankbare Worte bleiben.', arabic: 'الكلمات الممتنة تبقى.' },
      { german: 'Sie zeigte sich dankbar.', arabic: 'أبدت امتنانها.' }
    ],
    question1: {
      questionGerman: 'War die Reaktion dankbar?',
      questionArabic: 'هل كان رد الفعل ممتناً؟',
      answerGerman: 'Nein, ziemlich undankbar.',
      answerArabic: 'لا، جاحداً إلى حد ما.'
    },
    sentences2: [
      { german: 'Undankbare Sprüche nerven.', arabic: 'العبارات الجاحدة تزعج.' },
      { german: 'Der Ton war undankbar.', arabic: 'النبرة كانت ناكرة للجميل.' },
      { german: 'Undankbares Verhalten schadet.', arabic: 'السلوك الجاحد يضر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ton undankbar?',
      questionArabic: 'هل تبقى النبرة ناكرة للجميل؟',
      answerGerman: 'Nein, später dankbar.',
      answerArabic: 'لا، لاحقاً تصبح ممتنة.'
    }
  },
  {
    id: 712,
    level: 'A2',
    german1: 'schlank',
    arabic1: 'رشيق',
    german2: 'kräftig',
    arabic2: 'ممتلئ البنية / قوي',
    sentences1: [
      { german: 'Ein schlankes Layout wirkt klar.', arabic: 'التصميم الرشيق يبدو واضحاً.' },
      { german: 'Schlanke Listen laden schnell.', arabic: 'القوائم الخفيفة تُحمَّل سريعاً.' },
      { german: 'Sie wirkt schlank.', arabic: 'تبدو رشيقة.' }
    ],
    question1: {
      questionGerman: 'Ist der Rahmen schlank?',
      questionArabic: 'هل الإطار نحيف؟',
      answerGerman: 'Nein, eher kräftig.',
      answerArabic: 'لا، قوي البنية نسبياً.'
    },
    sentences2: [
      { german: 'Kräftige Farben fallen auf.', arabic: 'الألوان القوية تلفت النظر.' },
      { german: 'Der Kaffee ist kräftig.', arabic: 'القهوة قوية المذاق.' },
      { german: 'Kräftige Linien stützen.', arabic: 'الخطوط القوية تدعم.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Linie kräftig?',
      questionArabic: 'هل يبقى الخط قوياً؟',
      answerGerman: 'Nein, im Druck schlank.',
      answerArabic: 'لا، في الطباعة يصبح رشيقاً.'
    }
  },
  {
    id: 736,
    level: 'A2',
    german1: 'gerade',
    arabic1: 'مستقيم',
    german2: 'krumm',
    arabic2: 'معوج / منحني',
    sentences1: [
      { german: 'Die Linie ist ganz gerade.', arabic: 'الخط مستقيم تماماً.' },
      { german: 'Gerade Wege sparen Zeit.', arabic: 'الطرق المستقيمة توفر الوقت.' },
      { german: 'Das Bild hängt gerade.', arabic: 'الصورة معلقة باستقامة.' }
    ],
    question1: {
      questionGerman: 'Ist der Ast gerade?',
      questionArabic: 'هل الغصن مستقيم؟',
      answerGerman: 'Nein, ziemlich krumm.',
      answerArabic: 'لا، معوج إلى حد ما.'
    },
    sentences2: [
      { german: 'Krumme Linien korrigieren wir.', arabic: 'نصحح الخطوط المعوجة.' },
      { german: 'Der Nagel ist krumm.', arabic: 'المسمار معوج.' },
      { german: 'Krumme Wege dauern länger.', arabic: 'الطرق الملتوية تستغرق وقتاً أطول.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Rahmen krumm?',
      questionArabic: 'هل يبقى الإطار معوجاً؟',
      answerGerman: 'Nein, gleich hängt er gerade.',
      answerArabic: 'لا، بعد قليل يُعلق باستقامة.'
    }
  },
  {
    id: 737,
    level: 'A2',
    german1: 'glatt',
    arabic1: 'أملس / ناعم',
    german2: 'rau',
    arabic2: 'خشن',
    sentences1: [
      { german: 'Der Stein ist oben glatt.', arabic: 'الحجر أملس من الأعلى.' },
      { german: 'Glatte Flächen sind leicht zu putzen.', arabic: 'الأسطح الملساء سهلة التنظيف.' },
      { german: 'Das Papier fühlt sich glatt an.', arabic: 'ملمس الورق أملس.' }
    ],
    question1: {
      questionGerman: 'Ist die Wand glatt?',
      questionArabic: 'هل الجدار أملس؟',
      answerGerman: 'Nein, ziemlich rau.',
      answerArabic: 'لا، خشن إلى حد ما.'
    },
    sentences2: [
      { german: 'Raue Hände brauchen Creme.', arabic: 'الأيدي الخشنة تحتاج كريماً.' },
      { german: 'Der Stoff ist rau.', arabic: 'القماش خشن.' },
      { german: 'Raue Oberflächen schleifen wir.', arabic: 'ننعم الأسطح الخشنة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Rand rau?',
      questionArabic: 'هل تبقى الحافة خشنة؟',
      answerGerman: 'Nein, nach Politur glatt.',
      answerArabic: 'لا، بعد الصقل تصبح ملساء.'
    }
  },
  {
    id: 738,
    level: 'A2',
    german1: 'bunt',
    arabic1: 'متعدد الألوان / ملون',
    german2: 'farblos',
    arabic2: 'عديم اللون',
    sentences1: [
      { german: 'Die Seite ist sehr bunt.', arabic: 'الصفحة ملونة جداً.' },
      { german: 'Bunte Karten helfen beim Lernen.', arabic: 'البطاقات الملونة تساعد في التعلم.' },
      { german: 'Das Bild wirkt bunt.', arabic: 'تبدو الصورة زاهية.' }
    ],
    question1: {
      questionGerman: 'Ist die Grafik bunt?',
      questionArabic: 'هل الرسم ملون؟',
      answerGerman: 'Nein, fast farblos.',
      answerArabic: 'لا، شبه عديم اللون.'
    },
    sentences2: [
      { german: 'Farblose Tabellen wirken trocken.', arabic: 'الجداول عديمة اللون تبدو جافة.' },
      { german: 'Das Glas ist farblos.', arabic: 'الزجاج عديم اللون.' },
      { german: 'Farblose Entwürfe ergänzen wir.', arabic: 'نكمل المسودات الباهتة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Ansicht farblos?',
      questionArabic: 'هل يبقى العرض باهتاً؟',
      answerGerman: 'Nein, im Theme wird sie bunt.',
      answerArabic: 'لا، في السمة يصبح ملوناً.'
    }
  },
  {
    id: 739,
    level: 'A2',
    german1: 'kaputt',
    arabic1: 'معطل / تالف',
    german2: 'heil',
    arabic2: 'سليم',
    sentences1: [
      { german: 'Das Ladegerät ist kaputt.', arabic: 'الشاحن معطل.' },
      { german: 'Kaputte Teile tauschen wir aus.', arabic: 'نستبدل القطع التالفة.' },
      { german: 'Der Link ist kaputt.', arabic: 'الرابط معطل.' }
    ],
    question1: {
      questionGerman: 'Ist das Paket kaputt?',
      questionArabic: 'هل الطرد متضرر؟',
      answerGerman: 'Nein, alles kam heil an.',
      answerArabic: 'لا، وصل كل شيء سليماً.'
    },
    sentences2: [
      { german: 'Heile Geräte sparen Kosten.', arabic: 'الأجهزة السليمة توفر التكاليف.' },
      { german: 'Die Datei ist heil.', arabic: 'الملف سليم.' },
      { german: 'Heile Gläser packen wir ein.', arabic: 'نغلف الأكواب السليمة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Box heil?',
      questionArabic: 'هل يبقى الصندوق سليماً؟',
      answerGerman: 'Nein, bei Sturz kaputt.',
      answerArabic: 'لا، عند السقوط يتلف.'
    }
  },
  {
    id: 740,
    level: 'A2',
    german1: 'kostenlos',
    arabic1: 'مجاني',
    german2: 'kostenpflichtig',
    arabic2: 'مدفوع',
    sentences1: [
      { german: 'Der Einstieg ist kostenlos.', arabic: 'البداية مجانية.' },
      { german: 'Kostenlose Tools testen viele.', arabic: 'الأدوات المجانية يجربها كثيرون.' },
      { german: 'Das WLAN ist kostenlos.', arabic: 'الواي فاي مجاني.' }
    ],
    question1: {
      questionGerman: 'Ist der Kurs kostenlos?',
      questionArabic: 'هل الدورة مجانية؟',
      answerGerman: 'Nein, das Modul ist kostenpflichtig.',
      answerArabic: 'لا، الوحدة مدفوعة.'
    },
    sentences2: [
      { german: 'Kostenpflichtige Extras sind markiert.', arabic: 'الإضافات المدفوعة محددة.' },
      { german: 'Der Export ist kostenpflichtig.', arabic: 'التصدير مدفوع.' },
      { german: 'Kostenpflichtige Pläne vergleichen wir.', arabic: 'نقارن الخطط المدفوعة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die App kostenpflichtig?',
      questionArabic: 'هل يبقى التطبيق مدفوعاً؟',
      answerGerman: 'Nein, die Basis ist kostenlos.',
      answerArabic: 'لا، النسخة الأساسية مجانية.'
    }
  },
  {
    id: 741,
    level: 'A2',
    german1: 'erlaubt',
    arabic1: 'مسموح',
    german2: 'verboten',
    arabic2: 'ممنوع',
    sentences1: [
      { german: 'Hier ist Fotografieren erlaubt.', arabic: 'التصوير مسموح هنا.' },
      { german: 'Erlaubte Schritte stehen im Plan.', arabic: 'الخطوات المسموحة مذكورة في الخطة.' },
      { german: 'Das ist erlaubt.', arabic: 'هذا مسموح.' }
    ],
    question1: {
      questionGerman: 'Ist Parken hier erlaubt?',
      questionArabic: 'هل الركن مسموح هنا؟',
      answerGerman: 'Nein, streng verboten.',
      answerArabic: 'لا، ممنوع منعاً باتاً.'
    },
    sentences2: [
      { german: 'Verbotene Zonen meiden wir.', arabic: 'نتجنب المناطق الممنوعة.' },
      { german: 'Rauchen ist verboten.', arabic: 'التدخين ممنوع.' },
      { german: 'Verbotene Eingaben blockieren.', arabic: 'الإدخالات الممنوعة تُحظر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Zutritt verboten?',
      questionArabic: 'هل يبقى الدخول ممنوعاً؟',
      answerGerman: 'Nein, mit Ausweis erlaubt.',
      answerArabic: 'لا، بالبطاقة مسموح.'
    }
  },
  {
    id: 742,
    level: 'A2',
    german1: 'lecker',
    arabic1: 'لذيذ',
    german2: 'fade',
    arabic2: 'باهت المذاق / بلا نكهة',
    sentences1: [
      { german: 'Die Suppe schmeckt sehr lecker.', arabic: 'الحساء مذاقه لذيذ جداً.' },
      { german: 'Leckere Gerichte sind beliebt.', arabic: 'الأطباق اللذيذة محبوبة.' },
      { german: 'Das Brot ist lecker.', arabic: 'الخبز لذيذ.' }
    ],
    question1: {
      questionGerman: 'War die Soße lecker?',
      questionArabic: 'هل كانت الصلصة لذيذة؟',
      answerGerman: 'Nein, ziemlich fade.',
      answerArabic: 'لا، باهتة إلى حد ما.'
    },
    sentences2: [
      { german: 'Fade Speisen würzen wir nach.', arabic: 'نضيف التوابل للأطعمة الباهتة.' },
      { german: 'Der Tee wirkte fade.', arabic: 'بدا الشاي بلا نكهة.' },
      { german: 'Fade Texte wirken langweilig.', arabic: 'النصوص الباهتة تبدو مملة.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Gericht fade?',
      questionArabic: 'هل يبقى الطبق باهتاً؟',
      answerGerman: 'Nein, mit Kräutern lecker.',
      answerArabic: 'لا، بالأعشاب يصبح لذيذاً.'
    }
  }

,
  {
    id: 201,
    level: 'B1',
    german1: 'nachhaltig',
    arabic1: 'مستدام',
    german2: 'kurzfristig',
    arabic2: 'قصير الأجل',
    sentences1: [
      { german: 'Nachhaltige Energie schützt das Klima.', arabic: 'تحمي الطاقة المستدامة المناخ.' },
      { german: 'Das Team plant nachhaltige Lösungen.', arabic: 'يخطط الفريق لحلول مستدامة.' },
      { german: 'Nachhaltiges Handeln spart Ressourcen.', arabic: 'يوفر التصرف المستدام الموارد.' }
    ],
    question1: {
      questionGerman: 'Ist diese Maßnahme nachhaltig?',
      questionArabic: 'هل هذا الإجراء مستدام؟',
      answerGerman: 'Nein, sie wirkt nur kurzfristig.',
      answerArabic: 'لا، تأثيره قصير الأجل فقط.'
    },
    sentences2: [
      { german: 'Kurzfristige Ziele helfen beim Start.', arabic: 'تساعد الأهداف قصيرة الأجل في البداية.' },
      { german: 'Kurzfristige Änderungen stören oft.', arabic: 'غالباً ما تربك التعديلات قصيرة الأجل السير.' },
      { german: 'Der Plan gilt nur kurzfristig.', arabic: 'تسري الخطة على المدى القصير فقط.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Effekt kurzfristig?',
      questionArabic: 'هل يبقى الأثر قصير الأجل؟',
      answerGerman: 'Nein, wir streben nachhaltige Werte an.',
      answerArabic: 'لا، نستهدف قيماً مستدامة.'
    }
  },
  {
    id: 202,
    level: 'B1',
    german1: 'objektiv',
    arabic1: 'موضوعي',
    german2: 'subjektiv',
    arabic2: 'ذاتي',
    sentences1: [
      { german: 'Eine objektive Prüfung schafft Klarheit.', arabic: 'يخلق الفحص الموضوعي وضوحاً.' },
      { german: 'Der Bericht bleibt streng objektiv.', arabic: 'يبقى التقرير موضوعياً بصرامة.' },
      { german: 'Objektive Kriterien erleichtern die Wahl.', arabic: 'تسهل المعايير الموضوعية الاختيار.' }
    ],
    question1: {
      questionGerman: 'Ist diese Bewertung objektiv?',
      questionArabic: 'هل هذا التقييم موضوعي؟',
      answerGerman: 'Nein, der Eindruck ist subjektiv.',
      answerArabic: 'لا، الانطباع ذاتي.'
    },
    sentences2: [
      { german: 'Subjektive Eindrücke ersetzen keine Daten.', arabic: 'لا تغني الانطباعات الذاتية عن البيانات.' },
      { german: 'Geschmack bleibt oft subjektiv.', arabic: 'غالباً ما يظل الذوق ذاتياً.' },
      { german: 'Subjektive Berichte weichen ab.', arabic: 'تتباين التقارير الذاتية.' }
    ],
    question2: {
      questionGerman: 'Ist die Kritik subjektiv?',
      questionArabic: 'هل النقد ذاتي؟',
      answerGerman: 'Nein, sie stützt sich auf objektive Fakten.',
      answerArabic: 'لا، يستند إلى وقائع موضوعية.'
    }
  },
  {
    id: 203,
    level: 'B1',
    german1: 'sachlich',
    arabic1: 'عملي / محايد',
    german2: 'emotional',
    arabic2: 'عاطفي',
    sentences1: [
      { german: 'Ein sachlicher Ton löst Konflikte.', arabic: 'تحل النبرة المحايدة النزاعات.' },
      { german: 'Sachliche Argumente überzeugen.', arabic: 'تقنع الحجج الموضوعية في النقاش.' },
      { german: 'Die Antwort fiel sachlich aus.', arabic: 'جاء الجواب محايداً.' }
    ],
    question1: {
      questionGerman: 'Verlief die Debatte sachlich?',
      questionArabic: 'هل جرى النقاش بشكل محايد؟',
      answerGerman: 'Nein, am Ende wurde sie emotional.',
      answerArabic: 'لا، أصبح في النهاية عاطفياً.'
    },
    sentences2: [
      { german: 'Emotionale Worte prägen die Rede.', arabic: 'تطبع الكلمات العاطفية الخطاب.' },
      { german: 'In Krisen reagieren viele emotional.', arabic: 'يتفاعل كثيرون بعاطفية في الأزمات.' },
      { german: 'Emotionale Bindung stärkt Teams.', arabic: 'يقوّي الارتباط العاطفي الفرق.' }
    ],
    question2: {
      questionGerman: 'Ist die Reaktion emotional?',
      questionArabic: 'هل رد الفعل عاطفي؟',
      answerGerman: 'Nein, der Bericht ist sachlich.',
      answerArabic: 'لا، التقرير محايد.'
    }
  },
  {
    id: 204,
    level: 'B1',
    german1: 'flexibel',
    arabic1: 'مرن',
    german2: 'starr',
    arabic2: 'جامد / متصلب',
    sentences1: [
      { german: 'Flexible Zeiten erleichtern den Alltag.', arabic: 'تسهل المواعيد المرنة الحياة اليومية.' },
      { german: 'Das System reagiert flexibel.', arabic: 'يستجيب النظام بمرونة.' },
      { german: 'Flexible Teams passen sich an.', arabic: 'تتكيف الفرق المرنة مع المتغيرات.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf flexibel?',
      questionArabic: 'هل سير العمل مرن؟',
      answerGerman: 'Nein, die Vorgaben sind starr.',
      answerArabic: 'لا، الاشتراطات جامدة.'
    },
    sentences2: [
      { german: 'Starre Regeln bremsen Innovation.', arabic: 'تعيق القواعد الجامدة الابتكار.' },
      { german: 'Ein starrer Plan scheitert bei Störungen.', arabic: 'تفشل الخطة الجامدة عند الأعطال.' },
      { german: 'Starre Strukturen ändern sich langsam.', arabic: 'تتغير الهياكل الجامدة ببطء.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Struktur starr?',
      questionArabic: 'هل تبقى البنية جامدة؟',
      answerGerman: 'Nein, sie wird flexibel angepasst.',
      answerArabic: 'لا، تُعدّل بمرونة.'
    }
  },
  {
    id: 205,
    level: 'B1',
    german1: 'konstruktiv',
    arabic1: 'بناء',
    german2: 'destruktiv',
    arabic2: 'هدام',
    sentences1: [
      { german: 'Konstruktive Kritik verbessert Entwürfe.', arabic: 'يحسّن النقد البناء المسودات.' },
      { german: 'Das Team sucht konstruktive Wege.', arabic: 'يبحث الفريق عن مسارات بناءة.' },
      { german: 'Konstruktive Gespräche bringen Ruhe.', arabic: 'تجلب الحوارات البناءة الهدوء.' }
    ],
    question1: {
      questionGerman: 'War der Beitrag konstruktiv?',
      questionArabic: 'هل كانت المساهمة بناءة؟',
      answerGerman: 'Nein, der Ton wirkte destruktiv.',
      answerArabic: 'لا، بدت النبرة هدامة.'
    },
    sentences2: [
      { german: 'Destruktive Kommentare blockieren.', arabic: 'تعيق التعليقات الهدامة التعاون.' },
      { german: 'Destruktives Verhalten schadet.', arabic: 'يضر السلوك الهدام بالمشروع.' },
      { german: 'Destruktive Muster meiden wir.', arabic: 'نتجنب الأنماط الهدامة.' }
    ],
    question2: {
      questionGerman: 'Ist die Kritik destruktiv?',
      questionArabic: 'هل النقد هدام؟',
      answerGerman: 'Nein, sie ist konstruktiv.',
      answerArabic: 'لا، إنه بناء.'
    }
  },
  {
    id: 206,
    level: 'B1',
    german1: 'transparent',
    arabic1: 'شفاف / واضح',
    german2: 'intransparent',
    arabic2: 'غير شفاف',
    sentences1: [
      { german: 'Transparente Preise stärken Vertrauen.', arabic: 'تقوّي الأسعار الشفافة الثقة.' },
      { german: 'Die Abläufe sind klar und transparent.', arabic: 'الإجراءات واضحة وشفافة.' },
      { german: 'Transparente Berichte helfen.', arabic: 'تساعد التقارير الشفافة على الفهم.' }
    ],
    question1: {
      questionGerman: 'Ist die Abrechnung transparent?',
      questionArabic: 'هل التسوية شفافة؟',
      answerGerman: 'Nein, die Gebühren sind intransparent.',
      answerArabic: 'لا، الرسوم غير شفافة.'
    },
    sentences2: [
      { german: 'Intransparente Regeln wecken Zweifel.', arabic: 'تثير القواعد غير الشفافة الشكوك.' },
      { german: 'Der Prozess wirkte intransparent.', arabic: 'بدت العملية غير شفافة.' },
      { german: 'Intransparente Quellen vermeiden wir.', arabic: 'نتجنب المصادر غير الشفافة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Vergabe intransparent?',
      questionArabic: 'هل يبقى الإسناد غير شفاف؟',
      answerGerman: 'Nein, sie wird transparent offengelegt.',
      answerArabic: 'لا، يُفصح عنها بشفافية.'
    }
  },
  {
    id: 207,
    level: 'B1',
    german1: 'effizient',
    arabic1: 'كفء / فعال',
    german2: 'ineffizient',
    arabic2: 'غير فعال',
    sentences1: [
      { german: 'Effiziente Prozesse sparen Energie.', arabic: 'توفر العمليات الفعالة الطاقة.' },
      { german: 'Das neue Tool arbeitet effizient.', arabic: 'تعمل الأداة الجديدة بكفاءة.' },
      { german: 'Effiziente Planung senkt Kosten.', arabic: 'يخفض التخطيط الفعال التكاليف.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf effizient?',
      questionArabic: 'هل الإجراء فعال؟',
      answerGerman: 'Nein, der alte Weg war ineffizient.',
      answerArabic: 'لا، كان المسار القديم غير فعال.'
    },
    sentences2: [
      { german: 'Ineffiziente Schritte verzögern.', arabic: 'تؤخر الخطوات غير الفعالة التسليم.' },
      { german: 'Die Anlage lief ineffizient.', arabic: 'عملت المنظومة بكفاءة منخفضة.' },
      { german: 'Ineffiziente Meetings kürzen wir.', arabic: 'نختصر الاجتماعات غير الفعالة.' }
    ],
    question2: {
      questionGerman: 'Ist die Methode ineffizient?',
      questionArabic: 'هل الطريقة غير فعالة؟',
      answerGerman: 'Nein, sie ist sehr effizient.',
      answerArabic: 'لا، إنها فعالة جداً.'
    }
  },
  {
    id: 208,
    level: 'B1',
    german1: 'effektiv',
    arabic1: 'مؤثر / منتج',
    german2: 'wirkungslos',
    arabic2: 'عديم الأثر',
    sentences1: [
      { german: 'Effektive Maßnahmen zeigen Wirkung.', arabic: 'تُظهر الإجراءات المؤثرة أثراً واضحاً.' },
      { german: 'Die Therapie erwies sich als effektiv.', arabic: 'ثبت أن العلاج مؤثر.' },
      { german: 'Effektives Lernen braucht Pausen.', arabic: 'يحتاج التعلم المؤثر إلى فترات راحة.' }
    ],
    question1: {
      questionGerman: 'War der Schutz effektiv?',
      questionArabic: 'هل كانت الحماية مؤثرة؟',
      answerGerman: 'Nein, ohne Filter blieb er wirkungslos.',
      answerArabic: 'لا، ظلت عديمة الأثر من دون مرشح.'
    },
    sentences2: [
      { german: 'Wirkungslose Regeln ändern wenig.', arabic: 'نادراً ما تغير القواعد عديمة الأثر.' },
      { german: 'Der Hinweis blieb wirkungslos.', arabic: 'بقي التنبيه عديم الأثر.' },
      { german: 'Wirkungslose Mittel ersetzen wir.', arabic: 'نستبدل الوسائل عديمة الأثر.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme wirkungslos?',
      questionArabic: 'هل الإجراء عديم الأثر؟',
      answerGerman: 'Nein, sie ist effektiv.',
      answerArabic: 'لا، إنه مؤثر.'
    }
  },
  {
    id: 209,
    level: 'B1',
    german1: 'relevant',
    arabic1: 'ذو صلة / مهم',
    german2: 'irrelevant',
    arabic2: 'غير ذي صلة',
    sentences1: [
      { german: 'Relevante Daten stehen oben.', arabic: 'ترد البيانات ذات الصلة في الأعلى.' },
      { german: 'Die Frage ist für das Thema relevant.', arabic: 'السؤال ذو صلة بالموضوع.' },
      { german: 'Relevante Quellen prüfen wir.', arabic: 'نفحص المصادر ذات الصلة.' }
    ],
    question1: {
      questionGerman: 'Ist diese Angabe relevant?',
      questionArabic: 'هل هذا البيان ذو صلة؟',
      answerGerman: 'Nein, für den Befund ist sie irrelevant.',
      answerArabic: 'لا، هو غير ذي صلة بالنتيجة.'
    },
    sentences2: [
      { german: 'Irrelevante Details kürzen wir.', arabic: 'نختصر التفاصيل غير ذات الصلة.' },
      { german: 'Der Punkt blieb irrelevant.', arabic: 'بقي البند غير ذي صلة.' },
      { german: 'Irrelevante Mails filtern wir.', arabic: 'نصفّي الرسائل غير ذات الصلة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis irrelevant?',
      questionArabic: 'هل التنبيه غير ذي صلة؟',
      answerGerman: 'Nein, er ist relevant.',
      answerArabic: 'لا، إنه ذو صلة.'
    }
  },
  {
    id: 210,
    level: 'B1',
    german1: 'plausibel',
    arabic1: 'معقول / مقنع',
    german2: 'unplausibel',
    arabic2: 'غير معقول',
    sentences1: [
      { german: 'Die Erklärung klingt plausibel.', arabic: 'يبدو التفسير معقولاً.' },
      { german: 'Plausible Werte bestehen den Test.', arabic: 'تجتاز القيم المعقولة الاختبار.' },
      { german: 'Ein plausibler Grund lag vor.', arabic: 'كان هناك سبب معقول.' }
    ],
    question1: {
      questionGerman: 'Ist die Begründung plausibel?',
      questionArabic: 'هل التعليل معقول؟',
      answerGerman: 'Nein, die Zahlen sind unplausibel.',
      answerArabic: 'لا، الأرقام غير معقولة.'
    },
    sentences2: [
      { german: 'Unplausible Angaben prüfen wir.', arabic: 'نفحص البيانات غير المعقولة.' },
      { german: 'Der Sprung wirkte unplausibel.', arabic: 'بدت القفزة غير معقولة.' },
      { german: 'Unplausible Annahmen verwerfen wir.', arabic: 'نرفض الافتراضات غير المعقولة.' }
    ],
    question2: {
      questionGerman: 'Ist die Schätzung unplausibel?',
      questionArabic: 'هل التقدير غير معقول؟',
      answerGerman: 'Nein, er ist plausibel.',
      answerArabic: 'لا، إنه معقول.'
    }
  },
  {
    id: 211,
    level: 'B1',
    german1: 'konsequent',
    arabic1: 'متسق / حازم',
    german2: 'inkonsequent',
    arabic2: 'متناقض / متراخٍ',
    sentences1: [
      { german: 'Konsequentes Handeln schafft.', arabic: 'يخلق التصرف الحازم مصداقية.' },
      { german: 'Sie verfolgt das Ziel konsequent.', arabic: 'تتابع الهدف باتساق.' },
      { german: 'Konsequente Regeln schützen.', arabic: 'تحمي القواعد المتسقة الجميع.' }
    ],
    question1: {
      questionGerman: 'Ist die Linie konsequent?',
      questionArabic: 'هل التوجه متسق؟',
      answerGerman: 'Nein, die Umsetzung war inkonsequent.',
      answerArabic: 'لا، كان التنفيذ متناقضاً.'
    },
    sentences2: [
      { german: 'Inkonsequente Schritte verwirren.', arabic: 'تربك الخطوات المتناقضة الفريق.' },
      { german: 'Die Haltung wirkte inkonsequent.', arabic: 'بدا الموقف متراخياً.' },
      { german: 'Inkonsequente Prüfungen schaden.', arabic: 'تضر الفحوصات المتراخية بالجودة.' }
    ],
    question2: {
      questionGerman: 'Ist die Entscheidung inkonsequent?',
      questionArabic: 'هل القرار متناقض؟',
      answerGerman: 'Nein, sie ist konsequent.',
      answerArabic: 'لا، إنه متسق.'
    }
  },
  {
    id: 212,
    level: 'B1',
    german1: 'präzise',
    arabic1: 'دقيق',
    german2: 'ungenau',
    arabic2: 'غير دقيق',
    sentences1: [
      { german: 'Präzise Angaben sparen Rückfragen.', arabic: 'توفر البيانات الدقيقة الاستفسارات.' },
      { german: 'Die Messung erfolgte präzise.', arabic: 'تم القياس بدقة.' },
      { german: 'Präzise Sprache vermeidet Streit.', arabic: 'تتجنب اللغة الدقيقة الخلاف.' }
    ],
    question1: {
      questionGerman: 'Ist die Skizze präzise?',
      questionArabic: 'هل الرسم دقيق؟',
      answerGerman: 'Nein, die Maße sind ungenau.',
      answerArabic: 'لا، القياسات غير دقيقة.'
    },
    sentences2: [
      { german: 'Ungenaue Schätzungen führen irre.', arabic: 'تضلل التقديرات غير الدقيقة التخطيط.' },
      { german: 'Der Bericht war ungenau.', arabic: 'كان التقرير غير دقيق.' },
      { german: 'Ungenaue Daten korrigieren wir.', arabic: 'نصحح البيانات غير الدقيقة.' }
    ],
    question2: {
      questionGerman: 'Ist der Wert ungenau?',
      questionArabic: 'هل القيمة غير دقيقة؟',
      answerGerman: 'Nein, sie ist präzise.',
      answerArabic: 'لا، إنها دقيقة.'
    }
  },
  {
    id: 213,
    level: 'B1',
    german1: 'kompakt',
    arabic1: 'مدمج / موجز',
    german2: 'umfangreich',
    arabic2: 'واسع / مطول',
    sentences1: [
      { german: 'Die Zusammenfassung ist kompakt.', arabic: 'الملخص موجز.' },
      { german: 'Kompakte Geräte passen leicht.', arabic: 'تناسب الأجهزة المدمجة المساحات بسهولة.' },
      { german: 'Kompakte Guides helfen unterwegs.', arabic: 'تساعد الأدلة الموجزة أثناء التنقل.' }
    ],
    question1: {
      questionGerman: 'Ist der Leitfaden kompakt?',
      questionArabic: 'هل الدليل موجز؟',
      answerGerman: 'Nein, die Studie ist umfangreich.',
      answerArabic: 'لا، الدراسة مطولة.'
    },
    sentences2: [
      { german: 'Umfangreiche Akten brauchen Zeit.', arabic: 'تحتاج الملفات المطولة إلى وقت.' },
      { german: 'Ein umfangreicher Katalog liegt vor.', arabic: 'يتوفر فهرس واسع.' },
      { german: 'Umfangreiche Tests sichern.', arabic: 'تضمن الاختبارات الواسعة الاستقرار.' }
    ],
    question2: {
      questionGerman: 'Ist die Anlage umfangreich?',
      questionArabic: 'هل المنظومة واسعة؟',
      answerGerman: 'Nein, sie ist kompakt.',
      answerArabic: 'لا، إنها مدمجة.'
    }
  },
  {
    id: 214,
    level: 'B1',
    german1: 'ergänzend',
    arabic1: 'تكميلي',
    german2: 'widersprüchlich',
    arabic2: 'متناقض',
    sentences1: [
      { german: 'Ergänzende Quellen vertiefen.', arabic: 'تعمّق المصادر التكميلية الفهم.' },
      { german: 'Der Anhang wirkt ergänzend.', arabic: 'يبدو الملحق تكميلياً.' },
      { german: 'Ergänzende Kurse helfen.', arabic: 'تساعد الدورات التكميلية المتعلمين.' }
    ],
    question1: {
      questionGerman: 'Sind die Berichte ergänzend?',
      questionArabic: 'هل التقارير تكميلية؟',
      answerGerman: 'Nein, zwei Aussagen sind widersprüchlich.',
      answerArabic: 'لا، تصريحان متناقضان.'
    },
    sentences2: [
      { german: 'Widersprüchliche Daten stoppen.', arabic: 'توقف البيانات المتناقضة النشر.' },
      { german: 'Die Angaben waren widersprüchlich.', arabic: 'كانت البيانات متناقضة.' },
      { german: 'Widersprüchliche Regeln verwirren.', arabic: 'تربك القواعد المتناقضة المستخدمين.' }
    ],
    question2: {
      questionGerman: 'Ist die Meldung widersprüchlich?',
      questionArabic: 'هل الخبر متناقض؟',
      answerGerman: 'Nein, sie wirkt ergänzend.',
      answerArabic: 'لا، يبدو تكميلياً.'
    }
  },
  {
    id: 215,
    level: 'B1',
    german1: 'verbindlich',
    arabic1: 'ملزم',
    german2: 'unverbindlich',
    arabic2: 'غير ملزم',
    sentences1: [
      { german: 'Verbindliche Fristen sichern.', arabic: 'تضمن المواعيد الملزمة التسليم.' },
      { german: 'Die Zusage gilt verbindlich.', arabic: 'يسري الالتزام بشكل ملزم.' },
      { german: 'Verbindliche Regeln schützen.', arabic: 'تحمي القواعد الملزمة الأطراف.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot verbindlich?',
      questionArabic: 'هل العرض ملزم؟',
      answerGerman: 'Nein, die Auskunft ist unverbindlich.',
      answerArabic: 'لا، الإفادة غير ملزمة.'
    },
    sentences2: [
      { german: 'Unverbindliche Tipps helfen oft.', arabic: 'غالباً ما تفيد النصائح غير الملزمة.' },
      { german: 'Eine unverbindliche Schätzung.', arabic: 'نقدم تقديراً أولياً غير ملزم.' },
      { german: 'Unverbindliche Zusagen ändern.', arabic: 'تتغير الوعود غير الملزمة بسهولة.' }
    ],
    question2: {
      questionGerman: 'Ist die Auskunft unverbindlich?',
      questionArabic: 'هل الإفادة غير ملزمة؟',
      answerGerman: 'Nein, der Vertrag ist verbindlich.',
      answerArabic: 'لا، العقد ملزم.'
    }
  },
  {
    id: 216,
    level: 'B1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'unglaubwürdig',
    arabic2: 'غير موثوق / غير مقنع',
    sentences1: [
      { german: 'Überzeugende Gründe liegen vor.', arabic: 'توجد أسباب مقنعة.' },
      { german: 'Der Vortrag wirkte überzeugend.', arabic: 'بدا العرض مقنعاً.' },
      { german: 'Überzeugende Beweise reichen.', arabic: 'تكفي الأدلة المقنعة للإثبات.' }
    ],
    question1: {
      questionGerman: 'Ist die Erklärung überzeugend?',
      questionArabic: 'هل التفسير مقنع؟',
      answerGerman: 'Nein, die Ausrede ist unglaubwürdig.',
      answerArabic: 'لا، العذر غير مقنع.'
    },
    sentences2: [
      { german: 'Unglaubwürdige Quellen meiden.', arabic: 'نتجنب المصادر غير الموثوقة.' },
      { german: 'Die Darstellung war unglaubwürdig.', arabic: 'كان العرض غير مقنع.' },
      { german: 'Unglaubwürdige Berichte schaden.', arabic: 'تضر التقارير غير الموثوقة بالثقة.' }
    ],
    question2: {
      questionGerman: 'Wirkt die Aussage unglaubwürdig?',
      questionArabic: 'هل يبدو التصريح غير مقنع؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 217,
    level: 'B1',
    german1: 'vielfältig',
    arabic1: 'متنوع',
    german2: 'eintönig',
    arabic2: 'رتيب / أحادي',
    sentences1: [
      { german: 'Vielfältige Aufgaben fördern.', arabic: 'تنمي المهام المتنوعة المهارات.' },
      { german: 'Das Angebot ist vielfältig.', arabic: 'العرض متنوع.' },
      { german: 'Vielfältige Texte erweitern.', arabic: 'توسع النصوص المتنوعة المفردات.' }
    ],
    question1: {
      questionGerman: 'Ist das Programm vielfältig?',
      questionArabic: 'هل البرنامج متنوع؟',
      answerGerman: 'Nein, der Ablauf war eintönig.',
      answerArabic: 'لا، كان السير رتيباً.'
    },
    sentences2: [
      { german: 'Eintönige Routinen ermüden.', arabic: 'تُتعب العادات الرتيبة الذهن.' },
      { german: 'Die Strecke wirkte eintönig.', arabic: 'بدا المسار رتيباً.' },
      { german: 'Eintönige Arbeit senkt Fokus.', arabic: 'يخفض العمل الرتيب التركيز.' }
    ],
    question2: {
      questionGerman: 'Ist die Aufgabe eintönig?',
      questionArabic: 'هل المهمة رتيبة؟',
      answerGerman: 'Nein, sie ist vielfältig.',
      answerArabic: 'لا، إنها متنوعة.'
    }
  },
  {
    id: 218,
    level: 'B1',
    german1: 'anspruchsvoll',
    arabic1: 'متطلب / رفيع المستوى',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Anspruchsvolle Ziele fordern.', arabic: 'تتطلب الأهداف الرفيعة جهداً.' },
      { german: 'Die Prüfung ist anspruchsvoll.', arabic: 'الامتحان متطلب.' },
      { german: 'Anspruchsvolle Texte lohnen.', arabic: 'تجدي النصوص العميقة في التعلم.' }
    ],
    question1: {
      questionGerman: 'Ist die Analyse anspruchsvoll?',
      questionArabic: 'هل التحليل رفيع المستوى؟',
      answerGerman: 'Nein, der Überblick blieb oberflächlich.',
      answerArabic: 'لا، بقي العرض سطحياً.'
    },
    sentences2: [
      { german: 'Oberflächliche Prüfungen.', arabic: 'تغفل الفحوصات السطحية الأعطال.' },
      { german: 'Der Bericht wirkte oberflächlich.', arabic: 'بدا التقرير سطحياً.' },
      { german: 'Oberflächliche Antworten helfen.', arabic: 'لا تفيد الإجابات السطحية كثيراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Beitrag oberflächlich?',
      questionArabic: 'هل المساهمة سطحية؟',
      answerGerman: 'Nein, sie ist anspruchsvoll.',
      answerArabic: 'لا، إنها رفيعة المستوى.'
    }
  },
  {
    id: 219,
    level: 'B1',
    german1: 'eigenständig',
    arabic1: 'مستقل بذاته',
    german2: 'fremdbestimmt',
    arabic2: 'مسيَّر من الخارج',
    sentences1: [
      { german: 'Eigenständige Lösungen helfen.', arabic: 'تساعد الحلول المستقلة على التطور.' },
      { german: 'Das Modul läuft eigenständig.', arabic: 'تعمل الوحدة بشكل مستقل.' },
      { german: 'Eigenständiges Lernen stärkt.', arabic: 'يقوّي التعلم المستقل الثقة.' }
    ],
    question1: {
      questionGerman: 'Arbeitet das Team eigenständig?',
      questionArabic: 'هل يعمل الفريق بشكل مستقل؟',
      answerGerman: 'Nein, der Zeitplan ist fremdbestimmt.',
      answerArabic: 'لا، الجدول مسيَّر من الخارج.'
    },
    sentences2: [
      { german: 'Fremdbestimmte Tage stressen.', arabic: 'ترهق الأيام المسيَّرة من الخارج.' },
      { german: 'Die Vorgabe wirkte fremdbestimmt.', arabic: 'بدا التوجيه مسيَّراً من الخارج.' },
      { german: 'Fremdbestimmte Ziele sinken.', arabic: 'تتراجع الأهداف غير الذاتية.' }
    ],
    question2: {
      questionGerman: 'Ist die Wahl fremdbestimmt?',
      questionArabic: 'هل الاختيار مسيَّر من الخارج؟',
      answerGerman: 'Nein, sie ist eigenständig.',
      answerArabic: 'لا، إنه مستقل بذاته.'
    }
  },
  {
    id: 220,
    level: 'B1',
    german1: 'zuversichtlich',
    arabic1: 'متفائل / واثق',
    german2: 'skeptisch',
    arabic2: 'متشكك',
    sentences1: [
      { german: 'Zuversichtliche Teams starten.', arabic: 'تنطلق الفرق المتفائلة بثبات.' },
      { german: 'Wir blicken zuversichtlich voran.', arabic: 'ننظر إلى الأمام بتفاؤل.' },
      { german: 'Zuversichtliche Worte helfen.', arabic: 'تساعد الكلمات الواثقة في الأزمات.' }
    ],
    question1: {
      questionGerman: 'Ist die Gruppe zuversichtlich?',
      questionArabic: 'هل المجموعة متفائلة؟',
      answerGerman: 'Nein, einige bleiben skeptisch.',
      answerArabic: 'لا، يظل بعضهم متشككين.'
    },
    sentences2: [
      { german: 'Skeptische Fragen prüfen.', arabic: 'تفحص الأسئلة المتشككة الفرضيات.' },
      { german: 'Der Markt reagierte skeptisch.', arabic: 'تفاعل السوق بتشكك.' },
      { german: 'Skeptische Stimmen mahnen.', arabic: 'تنبه الأصوات المتشككة للمخاطر.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Leitung skeptisch?',
      questionArabic: 'هل تبقى الإدارة متشككة؟',
      answerGerman: 'Nein, sie ist zuversichtlich.',
      answerArabic: 'لا، إنها متفائلة.'
    }
  },
  {
    id: 221,
    level: 'B1',
    german1: 'vorbildlich',
    arabic1: 'مثالي / قدوة',
    german2: 'mangelhaft',
    arabic2: 'ناقص / معيب',
    sentences1: [
      { german: 'Vorbildliche Pflege sichert.', arabic: 'تضمن العناية المثالية العمر الطويل.' },
      { german: 'Die Umsetzung war vorbildlich.', arabic: 'كان التنفيذ مثالياً.' },
      { german: 'Vorbildliche Regeln gelten.', arabic: 'تسري قواعد تُعد قدوة.' }
    ],
    question1: {
      questionGerman: 'Ist der Zustand vorbildlich?',
      questionArabic: 'هل الحالة مثالية؟',
      answerGerman: 'Nein, die Isolierung ist mangelhaft.',
      answerArabic: 'لا، العزل معيب.'
    },
    sentences2: [
      { german: 'Mangelhafte Berichte verzögern.', arabic: 'تؤخر التقارير الناقصة الاعتماد.' },
      { german: 'Die Prüfung fiel mangelhaft aus.', arabic: 'جاء الفحص ناقصاً.' },
      { german: 'Mangelhafte Teile ersetzen wir.', arabic: 'نستبدل الأجزاء المعيبة.' }
    ],
    question2: {
      questionGerman: 'Ist die Arbeit mangelhaft?',
      questionArabic: 'هل العمل معيب؟',
      answerGerman: 'Nein, sie ist vorbildlich.',
      answerArabic: 'لا، إنه مثالي.'
    }
  },
  {
    id: 222,
    level: 'B1',
    german1: 'solidarisch',
    arabic1: 'متضامن',
    german2: 'egoistisch',
    arabic2: 'أناني',
    sentences1: [
      { german: 'Solidarisches Handeln stärkt.', arabic: 'يقوّي التصرف المتضامن المجتمع.' },
      { german: 'Das Team zeigte sich solidarisch.', arabic: 'أظهر الفريق تضامناً.' },
      { german: 'Solidarische Hilfe zählt.', arabic: 'للمساعدة التضامنية أثر كبير.' }
    ],
    question1: {
      questionGerman: 'War die Reaktion solidarisch?',
      questionArabic: 'هل كان رد الفعل متضامناً؟',
      answerGerman: 'Nein, das Motiv war egoistisch.',
      answerArabic: 'لا، كان الدافع أنانياً.'
    },
    sentences2: [
      { german: 'Egoistische Ziele schaden.', arabic: 'تضر الأهداف الأنانية بالعمل الجماعي.' },
      { german: 'Egoistisches Verhalten stört.', arabic: 'يزعج السلوك الأناني المحيط.' },
      { german: 'Egoistische Pläne scheitern.', arabic: 'تتعثر الخطط الأنانية غالباً.' }
    ],
    question2: {
      questionGerman: 'Ist der Schritt egoistisch?',
      questionArabic: 'هل الخطوة أنانية؟',
      answerGerman: 'Nein, sie ist solidarisch.',
      answerArabic: 'لا، إنها متضامنة.'
    }
  },
  {
    id: 223,
    level: 'B1',
    german1: 'ausgewogen',
    arabic1: 'متوازن',
    german2: 'einseitig',
    arabic2: 'أحادي الجانب',
    sentences1: [
      { german: 'Ausgewogene Kost stärkt.', arabic: 'يدعم الغذاء المتوازن الصحة.' },
      { german: 'Der Bericht wirkt ausgewogen.', arabic: 'يبدو التقرير متوازناً.' },
      { german: 'Ausgewogene Teams arbeiten.', arabic: 'تعمل الفرق المتوازنة بكفاءة.' }
    ],
    question1: {
      questionGerman: 'Ist die Darstellung ausgewogen?',
      questionArabic: 'هل العرض متوازن؟',
      answerGerman: 'Nein, die Analyse ist einseitig.',
      answerArabic: 'لا، التحليل أحادي الجانب.'
    },
    sentences2: [
      { german: 'Einseitige Quellen verzerren.', arabic: 'تشوّه المصادر الأحادية الصورة.' },
      { german: 'Die Debatte verlief einseitig.', arabic: 'جرى النقاش من جانب واحد.' },
      { german: 'Einseitige Ziele bremsen.', arabic: 'تعيق الأهداف الأحادية التطور.' }
    ],
    question2: {
      questionGerman: 'Ist die Sicht einseitig?',
      questionArabic: 'هل الرؤية أحادية الجانب؟',
      answerGerman: 'Nein, sie ist ausgewogen.',
      answerArabic: 'لا، إنها متوازنة.'
    }
  },
  {
    id: 224,
    level: 'B1',
    german1: 'umstritten',
    arabic1: 'مثير للجدل',
    german2: 'unbestritten',
    arabic2: 'مسلّم به / لا خلاف عليه',
    sentences1: [
      { german: 'Umstrittene Pläne brauchen.', arabic: 'تحتاج الخطط المثيرة للجدل إلى نقاش.' },
      { german: 'Der Entwurf ist umstritten.', arabic: 'المسودة مثيرة للجدل.' },
      { german: 'Umstrittene Regeln prüfen wir.', arabic: 'نفحص القواعد المثيرة للجدل.' }
    ],
    question1: {
      questionGerman: 'Ist der Nutzen umstritten?',
      questionArabic: 'هل المنفعة مثيرة للجدل؟',
      answerGerman: 'Nein, der Wert ist unbestritten.',
      answerArabic: 'لا، القيمة لا خلاف عليها.'
    },
    sentences2: [
      { german: 'Unbestrittene Fakten helfen.', arabic: 'تساعد الوقائع المسلم بها في الحسم.' },
      { german: 'Die Qualität gilt als unbestritten.', arabic: 'تُعد الجودة مما لا خلاف عليه.' },
      { german: 'Unbestrittene Daten reichen.', arabic: 'تكفي البيانات المسلم بها.' }
    ],
    question2: {
      questionGerman: 'Ist die Tatsache unbestritten?',
      questionArabic: 'هل الحقيقة لا خلاف عليها؟',
      answerGerman: 'Nein, dieser Punkt ist umstritten.',
      answerArabic: 'لا، هذه النقطة مثيرة للجدل.'
    }
  },
  {
    id: 225,
    level: 'B1',
    german1: 'differenziert',
    arabic1: 'دقيق التمييز / متشعب',
    german2: 'pauschal',
    arabic2: 'إجمالي / تعميمي',
    sentences1: [
      { german: 'Differenzierte Urteile helfen.', arabic: 'تساعد الأحكام الدقيقة في الفهم.' },
      { german: 'Die Antwort fiel differenziert aus.', arabic: 'جاء الجواب متشعباً ودقيقاً.' },
      { german: 'Differenzierte Sichtweisen.', arabic: 'تمنح الرؤى المتشعبة عمقاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Kritik differenziert?',
      questionArabic: 'هل النقد دقيق التمييز؟',
      answerGerman: 'Nein, das Urteil war pauschal.',
      answerArabic: 'لا، كان الحكم تعميمياً.'
    },
    sentences2: [
      { german: 'Pauschale Aussagen täuschen.', arabic: 'تضلل العبارات التعميمية أحياناً.' },
      { german: 'Eine pauschale Ablehnung.', arabic: 'لا يفيد الرفض التعميمي.' },
      { german: 'Pauschale Werte prüfen wir.', arabic: 'نفحص القيم الإجمالية.' }
    ],
    question2: {
      questionGerman: 'Ist die Bewertung pauschal?',
      questionArabic: 'هل التقييم تعميمي؟',
      answerGerman: 'Nein, sie ist differenziert.',
      answerArabic: 'لا، إنه دقيق التمييز.'
    }
  },
  {
    id: 226,
    level: 'B1',
    german1: 'nachvollziehbar',
    arabic1: 'قابل للفهم / منطقي',
    german2: 'willkürlich',
    arabic2: 'تعسفي',
    sentences1: [
      { german: 'Nachvollziehbare Schritte.', arabic: 'تسهل الخطوات المنطقية المراجعة.' },
      { german: 'Die Logik ist nachvollziehbar.', arabic: 'المنطق قابل للفهم.' },
      { german: 'Nachvollziehbare Gründe.', arabic: 'تزيد الأسباب المنطقية القبول.' }
    ],
    question1: {
      questionGerman: 'Ist die Auswahl nachvollziehbar?',
      questionArabic: 'هل الاختيار منطقي؟',
      answerGerman: 'Nein, die Grenze wirkte willkürlich.',
      answerArabic: 'لا، بدا الحد تعسفياً.'
    },
    sentences2: [
      { german: 'Willkürliche Regeln wecken.', arabic: 'تثير القواعد التعسفية الاعتراض.' },
      { german: 'Die Entscheidung war willkürlich.', arabic: 'كان القرار تعسفياً.' },
      { german: 'Willkürliche Kürzungen.', arabic: 'تضر التخفيضات التعسفية بالجودة.' }
    ],
    question2: {
      questionGerman: 'Ist der Schnitt willkürlich?',
      questionArabic: 'هل القطع تعسفي؟',
      answerGerman: 'Nein, er ist nachvollziehbar.',
      answerArabic: 'لا، إنه منطقي.'
    }
  },
  {
    id: 227,
    level: 'B1',
    german1: 'realistisch',
    arabic1: 'واقعي',
    german2: 'utopisch',
    arabic2: 'مثالي بعيد المنال',
    sentences1: [
      { german: 'Realistische Ziele motivieren.', arabic: 'تحفز الأهداف الواقعية الفريق.' },
      { german: 'Der Zeitplan ist realistisch.', arabic: 'الجدول الزمني واقعي.' },
      { german: 'Realistische Tests sichern.', arabic: 'تضمن الاختبارات الواقعية النجاح.' }
    ],
    question1: {
      questionGerman: 'Ist die Prognose realistisch?',
      questionArabic: 'هل التوقعات واقعية؟',
      answerGerman: 'Nein, diese Frist ist utopisch.',
      answerArabic: 'لا، هذه المهلة بعيدة المنال.'
    },
    sentences2: [
      { german: 'Utopische Annahmen bremsen.', arabic: 'تعيق الافتراضات المثالية التنفيذ.' },
      { german: 'Der Plan wirkte utopisch.', arabic: 'بدت الخطة بعيدة المنال.' },
      { german: 'Utopische Preise schrecken.', arabic: 'تنفر الأسعار الخيالية المشترين.' }
    ],
    question2: {
      questionGerman: 'Ist der Wunsch utopisch?',
      questionArabic: 'هل الرغبة بعيدة المنال؟',
      answerGerman: 'Nein, sie ist realistisch.',
      answerArabic: 'لا، إنها واقعية.'
    }
  },
  {
    id: 228,
    level: 'B1',
    german1: 'fruchtbar',
    arabic1: 'مثمر',
    german2: 'ertraglos',
    arabic2: 'غير مثمر',
    sentences1: [
      { german: 'Fruchtbare Gespräche führen.', arabic: 'تقود الحوارات المثمرة إلى حلول.' },
      { german: 'Der Boden ist fruchtbar.', arabic: 'التربة خصبة.' },
      { german: 'Fruchtbare Ideen wachsen.', arabic: 'تنمو الأفكار المثمرة بالتعاون.' }
    ],
    question1: {
      questionGerman: 'War die Runde fruchtbar?',
      questionArabic: 'هل كانت الجلسة مثمرة؟',
      answerGerman: 'Nein, die Debatte blieb ertraglos.',
      answerArabic: 'لا، ظل النقاش غير مثمر.'
    },
    sentences2: [
      { german: 'Ertraglose Suchen kosten.', arabic: 'تستهلك عمليات البحث غير المثمرة الوقت.' },
      { german: 'Der Versuch war ertraglos.', arabic: 'كانت المحاولة غير مثمرة.' },
      { german: 'Ertraglose Wege ändern wir.', arabic: 'نغير المسارات غير المثمرة.' }
    ],
    question2: {
      questionGerman: 'Blieb der Test ertraglos?',
      questionArabic: 'هل بقي الاختبار غير مثمر؟',
      answerGerman: 'Nein, er war fruchtbar.',
      answerArabic: 'لا، كان مثمراً.'
    }
  },
  {
    id: 229,
    level: 'B1',
    german1: 'überregional',
    arabic1: 'عابر للمناطق',
    german2: 'rein örtlich',
    arabic2: 'محلي بحت',
    sentences1: [
      { german: 'Überregionale Netze verbinden.', arabic: 'تربط الشبكات العابرة للمناطق المدن.' },
      { german: 'Die Wirkung ist überregional.', arabic: 'الأثر عابر للمناطق.' },
      { german: 'Überregionale Regeln helfen.', arabic: 'تسهل القواعد الموحدة التنقل.' }
    ],
    question1: {
      questionGerman: 'Ist die Meldung überregional?',
      questionArabic: 'هل الخبر عابر للمناطق؟',
      answerGerman: 'Nein, die Sperrung ist rein örtlich.',
      answerArabic: 'لا، الإغلاق محلي بحت.'
    },
    sentences2: [
      { german: 'Rein örtliche Dienste helfen.', arabic: 'تخدم الخدمات المحلية الحي مباشرة.' },
      { german: 'Der Ausfall blieb rein örtlich.', arabic: 'بقي الانقطاع محلياً بحتاً.' },
      { german: 'Rein örtliche Regeln gelten.', arabic: 'تسري قواعد محلية بحتة هنا.' }
    ],
    question2: {
      questionGerman: 'Ist die Wirkung rein örtlich?',
      questionArabic: 'هل الأثر محلي بحت؟',
      answerGerman: 'Nein, sie ist überregional.',
      answerArabic: 'لا، إنه عابر للمناطق.'
    }
  },
  {
    id: 230,
    level: 'B1',
    german1: 'sinnvoll',
    arabic1: 'مجدٍ / ذو معنى',
    german2: 'sinnlos',
    arabic2: 'عبثي / بلا جدوى',
    sentences1: [
      { german: 'Sinnvolle Pausen stärken.', arabic: 'تقوّي الفترات المجدية التركيز.' },
      { german: 'Die Änderung ist sinnvoll.', arabic: 'التعديل مجدٍ.' },
      { german: 'Sinnvolle Schritte sparen.', arabic: 'توفر الخطوات المجدية الجهد.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Test sinnvoll?',
      questionArabic: 'هل هذا الاختبار مجدٍ؟',
      answerGerman: 'Nein, ohne Daten ist er sinnlos.',
      answerArabic: 'لا، من دون بيانات هو بلا جدوى.'
    },
    sentences2: [
      { german: 'Sinnlose Kopien vermeiden.', arabic: 'نتجنب النسخ العبثية.' },
      { german: 'Der Streit war sinnlos.', arabic: 'كان الخلاف بلا جدوى.' },
      { german: 'Sinnlose Schritte streichen.', arabic: 'نحذف الخطوات العبثية.' }
    ],
    question2: {
      questionGerman: 'Ist die Aktion sinnlos?',
      questionArabic: 'هل الإجراء بلا جدوى؟',
      answerGerman: 'Nein, er ist sinnvoll.',
      answerArabic: 'لا، إنه مجدٍ.'
    }
  },
  {
    id: 231,
    level: 'B1',
    german1: 'ausreichend',
    arabic1: 'كافٍ',
    german2: 'unzureichend',
    arabic2: 'غير كافٍ',
    sentences1: [
      { german: 'Ausreichende Mittel sichern.', arabic: 'تضمن الموارد الكافية التنفيذ.' },
      { german: 'Die Zeit ist ausreichend.', arabic: 'الوقت كافٍ.' },
      { german: 'Ausreichende Tests liegen vor.', arabic: 'تتوفر اختبارات كافية.' }
    ],
    question1: {
      questionGerman: 'Ist der Schutz ausreichend?',
      questionArabic: 'هل الحماية كافية؟',
      answerGerman: 'Nein, die Deckung ist unzureichend.',
      answerArabic: 'لا، التغطية غير كافية.'
    },
    sentences2: [
      { german: 'Unzureichende Daten bremsen.', arabic: 'تعيق البيانات غير الكافية التحليل.' },
      { german: 'Die Hilfe war unzureichend.', arabic: 'كانت المساعدة غير كافية.' },
      { german: 'Unzureichende Prüfungen.', arabic: 'تزيد الفحوصات غير الكافية المخاطر.' }
    ],
    question2: {
      questionGerman: 'Ist die Reserve unzureichend?',
      questionArabic: 'هل الاحتياطي غير كافٍ؟',
      answerGerman: 'Nein, er ist ausreichend.',
      answerArabic: 'لا، إنه كافٍ.'
    }
  },
  {
    id: 232,
    level: 'B1',
    german1: 'überflüssig',
    arabic1: 'زائد عن الحاجة',
    german2: 'unerlässlich',
    arabic2: 'لا غنى عنه',
    sentences1: [
      { german: 'Überflüssige Felder löschen.', arabic: 'نحذف الحقول الزائدة عن الحاجة.' },
      { german: 'Der Schritt war überflüssig.', arabic: 'كانت الخطوة زائدة عن الحاجة.' },
      { german: 'Überflüssige Wege entfallen.', arabic: 'تُستبعد المسارات الزائدة.' }
    ],
    question1: {
      questionGerman: 'Ist die Prüfung überflüssig?',
      questionArabic: 'هل الفحص زائد عن الحاجة؟',
      answerGerman: 'Nein, sie ist unerlässlich.',
      answerArabic: 'لا، إنه لا غنى عنه.'
    },
    sentences2: [
      { german: 'Unerlässliche Daten sichern.', arabic: 'نحفظ البيانات التي لا غنى عنها.' },
      { german: 'Eine unerlässliche Regel.', arabic: 'تمنع قاعدة لا غنى عنها الأعطال.' },
      { german: 'Unerlässliche Schritte prüfen.', arabic: 'نفحص الخطوات الضرورية.' }
    ],
    question2: {
      questionGerman: 'Ist der Test unerlässlich?',
      questionArabic: 'هل الاختبار لا غنى عنه؟',
      answerGerman: 'Ja, im Gegensatz zu überflüssig.',
      answerArabic: 'نعم، على عكس الزائد عن الحاجة.'
    }
  },
  {
    id: 233,
    level: 'B1',
    german1: 'einheitlich',
    arabic1: 'موحد',
    german2: 'uneinheitlich',
    arabic2: 'غير موحد / متباين',
    sentences1: [
      { german: 'Einheitliche Regeln helfen.', arabic: 'تسهل القواعد الموحدة العمل.' },
      { german: 'Das Layout ist einheitlich.', arabic: 'التنسيق موحد.' },
      { german: 'Einheitliche Begriffe klären.', arabic: 'توضح المصطلحات الموحدة النص.' }
    ],
    question1: {
      questionGerman: 'Sind die Angaben einheitlich?',
      questionArabic: 'هل البيانات موحدة؟',
      answerGerman: 'Nein, die Formate sind uneinheitlich.',
      answerArabic: 'لا، الصيغ متباينة.'
    },
    sentences2: [
      { german: 'Uneinheitliche Berichte.', arabic: 'تصعّب التقارير غير الموحدة المقارنة.' },
      { german: 'Die Werte wirkten uneinheitlich.', arabic: 'بدت القيم غير موحدة.' },
      { german: 'Uneinheitliche Regeln stören.', arabic: 'تزعج القواعد المتباينة الفريق.' }
    ],
    question2: {
      questionGerman: 'Ist die Linie uneinheitlich?',
      questionArabic: 'هل التوجه متباين؟',
      answerGerman: 'Nein, sie ist einheitlich.',
      answerArabic: 'لا، إنه موحد.'
    }
  },
  {
    id: 234,
    level: 'B1',
    german1: 'vorteilhaft',
    arabic1: 'مفيد / ذو ميزة',
    german2: 'nachteilig',
    arabic2: 'ضار / ذو عيب',
    sentences1: [
      { german: 'Vorteilhafte Fristen helfen.', arabic: 'تساعد المواعيد الملائمة على الإنجاز.' },
      { german: 'Die Lage ist vorteilhaft.', arabic: 'الموقع ذو ميزة.' },
      { german: 'Vorteilhafte Verträge schützen.', arabic: 'تحمي العقود الملائمة الأطراف.' }
    ],
    question1: {
      questionGerman: 'Ist die Klausel vorteilhaft?',
      questionArabic: 'هل البند مفيد؟',
      answerGerman: 'Nein, die Wirkung ist nachteilig.',
      answerArabic: 'لا، الأثر ضار.'
    },
    sentences2: [
      { german: 'Nachteilige Folgen prüfen wir.', arabic: 'نفحص الآثار الضارة مسبقاً.' },
      { german: 'Die Änderung wirkte nachteilig.', arabic: 'بدا التعديل ضاراً.' },
      { german: 'Nachteilige Bedingungen.', arabic: 'نرفض الشروط المجحفة.' }
    ],
    question2: {
      questionGerman: 'Ist die Regel nachteilig?',
      questionArabic: 'هل القاعدة ضارة؟',
      answerGerman: 'Nein, sie ist vorteilhaft.',
      answerArabic: 'لا، إنها مفيدة.'
    }
  },
  {
    id: 235,
    level: 'B1',
    german1: 'nachgiebig',
    arabic1: 'متساهل / لين',
    german2: 'unnachgiebig',
    arabic2: 'متشدد / غير متساهل',
    sentences1: [
      { german: 'Nachgiebige Regeln lösen.', arabic: 'تخفف القواعد المرنة التوتر.' },
      { german: 'Er reagierte nachgiebig.', arabic: 'استجاب بمرونة.' },
      { german: 'Nachgiebige Grenzen helfen.', arabic: 'تساعد الحدود المرنة في التفاوض.' }
    ],
    question1: {
      questionGerman: 'Ist die Leitung nachgiebig?',
      questionArabic: 'هل الإدارة متساهلة؟',
      answerGerman: 'Nein, bei Fristen ist sie unnachgiebig.',
      answerArabic: 'لا، هي متشددة في المواعيد.'
    },
    sentences2: [
      { german: 'Unnachgiebige Vorgaben.', arabic: 'تحد الاشتراطات المتشددة المرونة.' },
      { german: 'Die Haltung war unnachgiebig.', arabic: 'كان الموقف متشدداً.' },
      { german: 'Unnachgiebige Kontrollen.', arabic: 'تمنع الرقابة الصارمة التجاوزات.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Haltung unnachgiebig?',
      questionArabic: 'هل يبقى الموقف متشدداً؟',
      answerGerman: 'Nein, sie wirkt nachgiebig.',
      answerArabic: 'لا، يبدو متساهلاً.'
    }
  },
  {
    id: 236,
    level: 'B1',
    german1: 'schlüssig',
    arabic1: 'متماسك منطقياً',
    german2: 'brüchig',
    arabic2: 'هش / واهٍ',
    sentences1: [
      { german: 'Schlüssige Beweise überzeugen.', arabic: 'تقنع الأدلة المتماسكة المحكمة.' },
      { german: 'Die Argumentation ist schlüssig.', arabic: 'الحجة متماسكة منطقياً.' },
      { german: 'Schlüssige Modelle helfen.', arabic: 'تساعد النماذج المتماسكة على التنبؤ.' }
    ],
    question1: {
      questionGerman: 'Ist die Theorie schlüssig?',
      questionArabic: 'هل النظرية متماسكة؟',
      answerGerman: 'Nein, die Begründung ist brüchig.',
      answerArabic: 'لا، التعليل واهٍ.'
    },
    sentences2: [
      { german: 'Brüchige Annahmen scheitern.', arabic: 'تنهار الافتراضات الواهية سريعاً.' },
      { german: 'Der Beweis wirkte brüchig.', arabic: 'بدا الدليل هشاً.' },
      { german: 'Brüchige Brücken sperren.', arabic: 'تُغلق الجسور الهشة فوراً.' }
    ],
    question2: {
      questionGerman: 'Ist die Basis brüchig?',
      questionArabic: 'هل الأساس هش؟',
      answerGerman: 'Nein, sie ist schlüssig.',
      answerArabic: 'لا، إنه متماسك.'
    }
  },
  {
    id: 237,
    level: 'B1',
    german1: 'aufgeschlossen',
    arabic1: 'منفتح الذهن',
    german2: 'verschlossen',
    arabic2: 'منغلق / متحفظ',
    sentences1: [
      { german: 'Aufgeschlossene Teams lernen.', arabic: 'تتعلم الفرق المنفتحة بسرعة.' },
      { german: 'Sie reagierte aufgeschlossen.', arabic: 'استجابت بانفتاح.' },
      { german: 'Aufgeschlossene Gäste fragen.', arabic: 'يطرح الضيوف المنفتحون أسئلة.' }
    ],
    question1: {
      questionGerman: 'Ist die Gruppe aufgeschlossen?',
      questionArabic: 'هل المجموعة منفتحة؟',
      answerGerman: 'Nein, manche wirken verschlossen.',
      answerArabic: 'لا، يبدو بعضهم منغلقاً.'
    },
    sentences2: [
      { german: 'Verschlossene Türen bremsen.', arabic: 'تعيق الأبواب المغلقة التواصل.' },
      { german: 'Er blieb lange verschlossen.', arabic: 'بقي متحفظاً لفترة طويلة.' },
      { german: 'Verschlossene Haltungen.', arabic: 'تؤخر المواقف المنغلقة التوافق.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Kreis verschlossen?',
      questionArabic: 'هل تبقى الدائرة منغلقة؟',
      answerGerman: 'Nein, sie ist aufgeschlossen.',
      answerArabic: 'لا، إنها منفتحة.'
    }
  },
  {
    id: 238,
    level: 'B1',
    german1: 'verantwortungsbewusst',
    arabic1: 'واعي المسؤولية',
    german2: 'leichtsinnig',
    arabic2: 'مستهتر',
    sentences1: [
      { german: 'Verantwortungsbewusstes Handeln.', arabic: 'يحمي التصرف المسؤول البيانات.' },
      { german: 'Das Team plant verantwortungsbewusst.', arabic: 'يخطط الفريق بوعي للمسؤولية.' },
      { german: 'Verantwortungsbewusste Entscheider.', arabic: 'تزن القيادات المسؤولة المخاطر.' }
    ],
    question1: {
      questionGerman: 'War der Schritt verantwortungsbewusst?',
      questionArabic: 'هل كانت الخطوة مسؤولة؟',
      answerGerman: 'Nein, der Umgang war leichtsinnig.',
      answerArabic: 'لا، كان التعامل مستهتراً.'
    },
    sentences2: [
      { german: 'Leichtsinnige Fehler kosten.', arabic: 'تكلف الأخطاء المستهترة كثيراً.' },
      { german: 'Die Aktion wirkte leichtsinnig.', arabic: 'بدا الإجراء مستهتراً.' },
      { german: 'Leichtsinnige Zusagen meiden.', arabic: 'نتجنب الوعود المستهترة.' }
    ],
    question2: {
      questionGerman: 'Ist die Wahl leichtsinnig?',
      questionArabic: 'هل الاختيار مستهتر؟',
      answerGerman: 'Nein, sie ist verantwortungsbewusst.',
      answerArabic: 'لا، إنه مسؤول.'
    }
  },
  {
    id: 239,
    level: 'B1',
    german1: 'vielversprechend',
    arabic1: 'واعد',
    german2: 'ernüchternd',
    arabic2: 'مخيب للآمال / صادم للواقع',
    sentences1: [
      { german: 'Vielversprechende Ansätze.', arabic: 'تظهر مبادرات واعدة في المختبر.' },
      { german: 'Der Start war vielversprechend.', arabic: 'كانت البداية واعدة.' },
      { german: 'Vielversprechende Tests laufen.', arabic: 'تجري اختبارات واعدة.' }
    ],
    question1: {
      questionGerman: 'Ist das Ergebnis vielversprechend?',
      questionArabic: 'هل النتيجة واعدة؟',
      answerGerman: 'Nein, der Befund war ernüchternd.',
      answerArabic: 'لا، كانت النتيجة مخيبة للآمال.'
    },
    sentences2: [
      { german: 'Ernüchternde Zahlen dämpfen.', arabic: 'تخفف الأرقام المخيبة التوقعات.' },
      { german: 'Die Bilanz wirkte ernüchternd.', arabic: 'بدت الحصيلة صادمة للواقع.' },
      { german: 'Ernüchternde Tests klären.', arabic: 'توضح الاختبارات الصادمة الحدود.' }
    ],
    question2: {
      questionGerman: 'Ist die Bilanz ernüchternd?',
      questionArabic: 'هل الحصيلة مخيبة للآمال؟',
      answerGerman: 'Nein, sie ist vielversprechend.',
      answerArabic: 'لا، إنها واعدة.'
    }
  },
  {
    id: 240,
    level: 'B1',
    german1: 'überzeugt',
    arabic1: 'مقتنع',
    german2: 'zweifelnd',
    arabic2: 'مرتاب / متشكك',
    sentences1: [
      { german: 'Überzeugte Teams handeln.', arabic: 'تتحرك الفرق المقتنعة بسرعة.' },
      { german: 'Sie ist vom Plan überzeugt.', arabic: 'هي مقتنعة بالخطة.' },
      { german: 'Überzeugte Stimmen helfen.', arabic: 'تساعد الأصوات المقتنعة في الإقناع.' }
    ],
    question1: {
      questionGerman: 'Sind alle überzeugt?',
      questionArabic: 'هل الجميع مقتنعون؟',
      answerGerman: 'Nein, einige bleiben zweifelnd.',
      answerArabic: 'لا، يظل بعضهم مرتابين.'
    },
    sentences2: [
      { german: 'Zweifelnde Fragen prüfen.', arabic: 'تفحص الأسئلة المرتابة الفرضيات.' },
      { german: 'Er blickte zweifelnd auf.', arabic: 'نظر بارتياب إلى الجدول.' },
      { german: 'Zweifelnde Stimmen mahnen.', arabic: 'تنبه الأصوات المرتابة للمخاطر.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Gruppe zweifelnd?',
      questionArabic: 'هل تبقى المجموعة مرتابة؟',
      answerGerman: 'Nein, sie ist überzeugt.',
      answerArabic: 'لا، إنها مقتنعة.'
    }
  },
  {
    id: 241,
    level: 'B1',
    german1: 'zukunftssicher',
    arabic1: 'مؤمَّن للمستقبل',
    german2: 'veraltet',
    arabic2: 'متقادم',
    sentences1: [
      { german: 'Zukunftssichere Netze.', arabic: 'تتحمل الشبكات المؤمَّنة للمستقبل النمو.' },
      { german: 'Die Architektur ist zukunftssicher.', arabic: 'البنية مؤمَّنة للمستقبل.' },
      { german: 'Zukunftssichere Standards.', arabic: 'تطيل المعايير الحديثة العمر.' }
    ],
    question1: {
      questionGerman: 'Ist die Technik zukunftssicher?',
      questionArabic: 'هل التقنية مؤمَّنة للمستقبل؟',
      answerGerman: 'Nein, das Modul ist veraltet.',
      answerArabic: 'لا، الوحدة متقادمة.'
    },
    sentences2: [
      { german: 'Veraltete Systeme ersetzen.', arabic: 'نستبدل الأنظمة المتقادمة.' },
      { german: 'Die Liste wirkt veraltet.', arabic: 'تبدو القائمة متقادمة.' },
      { german: 'Veraltete Regeln bremsen.', arabic: 'تعيق القواعد المتقادمة التطوير.' }
    ],
    question2: {
      questionGerman: 'Ist die Software veraltet?',
      questionArabic: 'هل البرمجية متقادمة؟',
      answerGerman: 'Nein, sie ist zukunftssicher.',
      answerArabic: 'لا، إنها مؤمَّنة للمستقبل.'
    }
  },
  {
    id: 242,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'لا غنى عنه',
    german2: 'entbehrlich',
    arabic2: 'يمكن الاستغناء عنه',
    sentences1: [
      { german: 'Unverzichtbare Daten sichern.', arabic: 'نحفظ البيانات التي لا غنى عنها.' },
      { german: 'Der Filter ist unverzichtbar.', arabic: 'المرشح لا غنى عنه.' },
      { german: 'Unverzichtbare Kontrollen.', arabic: 'تمنع الرقابة الضرورية الأخطاء.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Schritt unverzichtbar?',
      questionArabic: 'هل هذه الخطوة لا غنى عنها؟',
      answerGerman: 'Nein, der Anhang ist entbehrlich.',
      answerArabic: 'لا، الملحق يمكن الاستغناء عنه.'
    },
    sentences2: [
      { german: 'Entbehrliche Felder streichen.', arabic: 'نحذف الحقول التي يمكن الاستغناء عنها.' },
      { german: 'Die Kopie war entbehrlich.', arabic: 'كان الاستغناء عن النسخة ممكناً.' },
      { german: 'Entbehrliche Schritte kürzen.', arabic: 'نختصر الخطوات القابلة للاستغناء.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz entbehrlich?',
      questionArabic: 'هل يمكن الاستغناء عن الملاحظة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها لا غنى عنها.'
    }
  },
  {
    id: 243,
    level: 'B1',
    german1: 'weitreichend',
    arabic1: 'بعيد المدى',
    german2: 'begrenzt',
    arabic2: 'محدود',
    sentences1: [
      { german: 'Weitreichende Folgen prüfen.', arabic: 'نفحص الآثار بعيدة المدى.' },
      { german: 'Die Reform ist weitreichend.', arabic: 'الإصلاح بعيد المدى.' },
      { german: 'Weitreichende Entscheidungen.', arabic: 'تتطلب القرارات الكبرى تنسيقاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Wirkung weitreichend?',
      questionArabic: 'هل التأثير بعيد المدى؟',
      answerGerman: 'Nein, der Einfluss ist begrenzt.',
      answerArabic: 'لا، التأثير محدود.'
    },
    sentences2: [
      { german: 'Begrenzte Mittel planen.', arabic: 'نخطط في حدود الموارد المحدودة.' },
      { german: 'Die Zeit bleibt begrenzt.', arabic: 'يبقى الوقت محدوداً.' },
      { german: 'Begrenzte Rechte schützen.', arabic: 'تحمي الصلاحيات المحدودة النظام.' }
    ],
    question2: {
      questionGerman: 'Ist die Reichweite begrenzt?',
      questionArabic: 'هل النطاق محدود؟',
      answerGerman: 'Nein, sie ist weitreichend.',
      answerArabic: 'لا، إنه بعيد المدى.'
    }
  },
  {
    id: 244,
    level: 'B1',
    german1: 'ausgereift',
    arabic1: 'ناضج مكتمل',
    german2: 'rudimentär',
    arabic2: 'بدائي / أولي',
    sentences1: [
      { german: 'Ausgereifte Konzepte sparen.', arabic: 'توفر المفاهيم المكتملة التعديلات.' },
      { german: 'Die Lösung ist ausgereift.', arabic: 'الحل مكتمل النضج.' },
      { german: 'Ausgereifte Tests sichern.', arabic: 'تضمن الاختبارات المكتملة الجودة.' }
    ],
    question1: {
      questionGerman: 'Ist die Version ausgereift?',
      questionArabic: 'هل النسخة مكتملة النضج؟',
      answerGerman: 'Nein, der Entwurf ist rudimentär.',
      answerArabic: 'لا، المسودة بدائية.'
    },
    sentences2: [
      { german: 'Rudimentäre Skizzen helfen.', arabic: 'تساعد الرسوم الأولية في البداية.' },
      { german: 'Die Funktion blieb rudimentär.', arabic: 'بقيت الوظيفة أولية.' },
      { german: 'Rudimentäre Daten prüfen.', arabic: 'نفحص البيانات الأولية.' }
    ],
    question2: {
      questionGerman: 'Ist der Stand rudimentär?',
      questionArabic: 'هل المستوى أولي؟',
      answerGerman: 'Nein, er ist ausgereift.',
      answerArabic: 'لا، إنه مكتمل النضج.'
    }
  },
  {
    id: 245,
    level: 'B1',
    german1: 'zielgerichtet',
    arabic1: 'موجَّه نحو الهدف',
    german2: 'planlos',
    arabic2: 'عشوائي / بلا خطة',
    sentences1: [
      { german: 'Zielgerichtete Übung hilft.', arabic: 'يساعد التدريب الموجَّه في التقدم.' },
      { german: 'Das Team arbeitet zielgerichtet.', arabic: 'يعمل الفريق بتوجيه نحو الهدف.' },
      { german: 'Zielgerichtete Fragen sparen.', arabic: 'توفر الأسئلة الموجهة الوقت.' }
    ],
    question1: {
      questionGerman: 'Verläuft die Suche zielgerichtet?',
      questionArabic: 'هل يسير البحث بتوجيه؟',
      answerGerman: 'Nein, der Start wirkte planlos.',
      answerArabic: 'لا، بدت البداية عشوائية.'
    },
    sentences2: [
      { german: 'Planlose Schritte kosten.', arabic: 'تستنزف الخطوات العشوائية الجهد.' },
      { german: 'Die Runde verlief planlos.', arabic: 'جرت الجلسة بلا خطة.' },
      { german: 'Planlose Käufe meiden.', arabic: 'نتجنب المشتريات العشوائية.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf planlos?',
      questionArabic: 'هل السير عشوائي؟',
      answerGerman: 'Nein, er ist zielgerichtet.',
      answerArabic: 'لا، إنه موجَّه نحو الهدف.'
    }
  },
  {
    id: 246,
    level: 'B1',
    german1: 'unerschütterlich',
    arabic1: 'راسخ لا يتزعزع',
    german2: 'wankelmütig',
    arabic2: 'متقلب الرأي',
    sentences1: [
      { german: 'Unerschütterliches Vertrauen.', arabic: 'تحمل الثقة الراسخة الفرق في الأزمات.' },
      { german: 'Die Haltung ist unerschütterlich.', arabic: 'الموقف راسخ لا يتزعزع.' },
      { german: 'Unerschütterliche Prinzipien.', arabic: 'تمنح المبادئ الراسخة ثباتاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Kurs unerschütterlich?',
      questionArabic: 'هل المسار راسخ؟',
      answerGerman: 'Nein, die Meinung war wankelmütig.',
      answerArabic: 'لا، كان الرأي متقلباً.'
    },
    sentences2: [
      { german: 'Wankelmütige Pläne stören.', arabic: 'تربك الخطط المتقلبة التنفيذ.' },
      { german: 'Er zeigte sich wankelmütig.', arabic: 'أظهر تقلباً في الرأي.' },
      { german: 'Wankelmütige Zusagen.', arabic: 'تؤخر الوعود المتقلبة القرار.' }
    ],
    question2: {
      questionGerman: 'Ist die Linie wankelmütig?',
      questionArabic: 'هل التوجه متقلب؟',
      answerGerman: 'Nein, sie ist unerschütterlich.',
      answerArabic: 'لا، إنه راسخ لا يتزعزع.'
    }
  },
  {
    id: 247,
    level: 'B1',
    german1: 'aufwendig',
    arabic1: 'مكلف / متطلب للجهد',
    german2: 'schlicht',
    arabic2: 'بسيط / متواضع',
    sentences1: [
      { german: 'Aufwendige Tests dauern.', arabic: 'تستغرق الاختبارات المكلفة وقتاً.' },
      { german: 'Der Umbau war aufwendig.', arabic: 'كان التعديل متطلباً للجهد.' },
      { german: 'Aufwendige Pflege lohnt.', arabic: 'تجدي العناية الدقيقة في المدى الطويل.' }
    ],
    question1: {
      questionGerman: 'Ist die Lösung aufwendig?',
      questionArabic: 'هل الحل مكلف؟',
      answerGerman: 'Nein, der Aufbau ist schlicht.',
      answerArabic: 'لا، البناء بسيط.'
    },
    sentences2: [
      { german: 'Schlichte Formen wirken ruhig.', arabic: 'تبدو الأشكال البسيطة هادئة.' },
      { german: 'Die Antwort blieb schlicht.', arabic: 'بقي الجواب بسيطاً.' },
      { german: 'Schlichte Texte lesen sich.', arabic: 'تُقرأ النصوص البسيطة بوضوح.' }
    ],
    question2: {
      questionGerman: 'Ist das Design schlicht?',
      questionArabic: 'هل التصميم بسيط؟',
      answerGerman: 'Nein, es ist aufwendig.',
      answerArabic: 'لا، إنه مكلف ومتطلب.'
    }
  },
  {
    id: 248,
    level: 'B1',
    german1: 'zwingend',
    arabic1: 'حتمي / قاطع',
    german2: 'optional',
    arabic2: 'اختياري',
    sentences1: [
      { german: 'Zwingende Gründe liegen vor.', arabic: 'توجد أسباب حتمية.' },
      { german: 'Die Regel gilt zwingend.', arabic: 'تسري القاعدة بشكل قاطع.' },
      { german: 'Zwingende Schritte prüfen.', arabic: 'نفحص الخطوات الحتمية.' }
    ],
    question1: {
      questionGerman: 'Ist die Angabe zwingend?',
      questionArabic: 'هل البيان حتمي؟',
      answerGerman: 'Nein, das Feld ist optional.',
      answerArabic: 'لا، الحقل اختياري.'
    },
    sentences2: [
      { german: 'Optionale Module ergänzen.', arabic: 'تكمل الوحدات الاختيارية المنهج.' },
      { german: 'Der Zusatz bleibt optional.', arabic: 'تبقى الإضافة اختيارية.' },
      { german: 'Optionale Tests helfen.', arabic: 'تساعد الاختبارات الاختيارية على المراجعة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis optional?',
      questionArabic: 'هل التنبيه اختياري؟',
      answerGerman: 'Nein, er ist zwingend.',
      answerArabic: 'لا، إنه حتمي.'
    }
  },
  {
    id: 249,
    level: 'B1',
    german1: 'unverkennbar',
    arabic1: 'واضح لا يخطئه البصر',
    german2: 'unscheinbar',
    arabic2: 'غير لافت للنظر',
    sentences1: [
      { german: 'Unverkennbare Spuren zeigen.', arabic: 'تظهر آثار واضحة لا تخطئها العين.' },
      { german: 'Der Fortschritt ist unverkennbar.', arabic: 'التقدم واضح لا يخطئه البصر.' },
      { german: 'Unverkennbare Merkmale.', arabic: 'تسهل السمات المميزة التعرف.' }
    ],
    question1: {
      questionGerman: 'Ist das Zeichen unverkennbar?',
      questionArabic: 'هل العلامة واضحة؟',
      answerGerman: 'Nein, der Eingang ist unscheinbar.',
      answerArabic: 'لا، المدخل غير لافت للنظر.'
    },
    sentences2: [
      { german: 'Unscheinbare Schalter liegen.', arabic: 'تقع المفاتيح غير اللافتة للجانب.' },
      { german: 'Die Tür wirkte unscheinbar.', arabic: 'بدا الباب غير لافت للنظر.' },
      { german: 'Unscheinbare Details zählen.', arabic: 'تُعد التفاصيل غير اللافتة مهمة.' }
    ],
    question2: {
      questionGerman: 'Ist die Marke unscheinbar?',
      questionArabic: 'هل العلامة غير لافتة؟',
      answerGerman: 'Nein, sie ist unverkennbar.',
      answerArabic: 'لا، إنها واضحة لا تخطئها العين.'
    }
  },
  {
    id: 250,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد / يرشد للطريق',
    german2: 'rückständig',
    arabic2: 'متخلف / متراجع',
    sentences1: [
      { german: 'Wegweisende Ideen prägen.', arabic: 'تطبع الأفكار الرائدة المستقبل.' },
      { german: 'Die Studie gilt als wegweisend.', arabic: 'تُعد الدراسة رائدة.' },
      { german: 'Wegweisende Entscheidungen.', arabic: 'تفتح القرارات الرائدة آفاقاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Ansatz wegweisend?',
      questionArabic: 'هل النهج رائد؟',
      answerGerman: 'Nein, diese Methode ist rückständig.',
      answerArabic: 'لا، هذه الطريقة متخلفة.'
    },
    sentences2: [
      { german: 'Rückständige Technik bremst.', arabic: 'تعيق التقنية المتخلفة النمو.' },
      { german: 'Die Regeln wirkten rückständig.', arabic: 'بدت القواعد متخلفة.' },
      { german: 'Rückständige Prozesse ändern.', arabic: 'نغير العمليات المتخلفة.' }
    ],
    question2: {
      questionGerman: 'Ist das System rückständig?',
      questionArabic: 'هل النظام متخلف؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  }
,
  {
    id: 251,
    level: 'B1',
    german1: 'zukunftsweisend',
    arabic1: 'مستقبلي رائد',
    german2: 'überholt',
    arabic2: 'متجاوز / عفا عليه الزمن',
    sentences1: [
      { german: 'Zukunftsweisende Projekte fördern.', arabic: 'تدعم المشاريع الرائدة الابتكار.' },
      { german: 'Die Lösung ist zukunftsweisend.', arabic: 'الحل رائد ومستقبلي.' },
      { german: 'Zukunftsweisende Standards helfen.', arabic: 'تساعد المعايير المستقبلية على النمو.' }
    ],
    question1: {
      questionGerman: 'Ist das Modell zukunftsweisend?',
      questionArabic: 'هل النموذج رائد؟',
      answerGerman: 'Nein, diese Methode ist überholt.',
      answerArabic: 'لا، هذه الطريقة عفا عليها الزمن.'
    },
    sentences2: [
      { german: 'Überholte Regeln bremsen.', arabic: 'تعيق القواعد المتجاوزة التنفيذ.' },
      { german: 'Die Liste wirkt überholt.', arabic: 'تبدو القائمة متجاوزة.' },
      { german: 'Überholte Systeme ersetzen.', arabic: 'نستبدل الأنظمة القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf überholt?',
      questionArabic: 'هل عفا الزمن على الإجراء؟',
      answerGerman: 'Nein, er ist zukunftsweisend.',
      answerArabic: 'لا، إنه رائد ومستقبلي.'
    }
  },
  {
    id: 252,
    level: 'B1',
    german1: 'glaubhaft',
    arabic1: 'مقنع / قابل للتصديق',
    german2: 'fragwürdig',
    arabic2: 'مشكوك فيه',
    sentences1: [
      { german: 'Glaubhafte Zeugen helfen.', arabic: 'تساعد الشهادات المقنعة في التحقيق.' },
      { german: 'Die Darstellung ist glaubhaft.', arabic: 'العرض قابل للتصديق.' },
      { german: 'Glaubhafte Berichte stärken.', arabic: 'تقوّي التقارير الموثوقة الثقة.' }
    ],
    question1: {
      questionGerman: 'Ist die Angabe glaubhaft?',
      questionArabic: 'هل البيان قابل للتصديق؟',
      answerGerman: 'Nein, die Quelle ist fragwürdig.',
      answerArabic: 'لا، المصدر مشكوك فيه.'
    },
    sentences2: [
      { german: 'Fragwürdige Methoden meiden.', arabic: 'نتجنب الأساليب المشكوك فيها.' },
      { german: 'Die Begründung war fragwürdig.', arabic: 'كان التعليل مشكوكاً فيه.' },
      { german: 'Fragwürdige Links prüfen.', arabic: 'نفحص الروابط المشكوك فيها.' }
    ],
    question2: {
      questionGerman: 'Ist die Behauptung fragwürdig?',
      questionArabic: 'هل الادعاء مشكوك فيه؟',
      answerGerman: 'Nein, sie ist glaubhaft.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 253,
    level: 'B1',
    german1: 'unaufhaltsam',
    arabic1: 'لا يمكن إيقافه',
    german2: 'ins Stocken geraten',
    arabic2: 'متعثر / متوقف',
    sentences1: [
      { german: 'Unaufhaltsamer Wandel prägt.', arabic: 'يطبع التغيير المتسارع الأسواق.' },
      { german: 'Der Trend wirkt unaufhaltsam.', arabic: 'يبدو الاتجاه متواصلاً لا يتوقف.' },
      { german: 'Unaufhaltsame Fortschritte.', arabic: 'تظهر تطورات متلاحقة.' }
    ],
    question1: {
      questionGerman: 'Verläuft der Ausbau unaufhaltsam?',
      questionArabic: 'هل يسير التوسع بلا توقف؟',
      answerGerman: 'Nein, das Projekt ist ins Stocken geraten.',
      answerArabic: 'لا، لقد تعثر المشروع.'
    },
    sentences2: [
      { german: 'Die Arbeit ist ins Stocken geraten.', arabic: 'تعثر العمل مؤقتاً.' },
      { german: 'Nach dem Ausfall geriet es ins Stocken.', arabic: 'توقف السير بعد العطل.' },
      { german: 'Der Plan darf nicht ins Stocken geraten.', arabic: 'لا ينبغي للخطة أن تتعثر.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf ins Stocken geraten?',
      questionArabic: 'هل تعثر الإجراء؟',
      answerGerman: 'Nein, er läuft unaufhaltsam weiter.',
      answerArabic: 'لا، يمضي قدماً بلا توقف.'
    }
  },
  {
    id: 254,
    level: 'B1',
    german1: 'tiefgreifend',
    arabic1: 'عميق الجذور',
    german2: 'kosmetisch',
    arabic2: 'شكلي / تجميلي',
    sentences1: [
      { german: 'Tiefgreifende Reformen wirken.', arabic: 'تحدث الإصلاحات الجذرية أثراً دائماً.' },
      { german: 'Die Änderung ist tiefgreifend.', arabic: 'التغيير عميق الجذور.' },
      { german: 'Tiefgreifende Analysen helfen.', arabic: 'تساعد التحليلات العميقة في الفهم.' }
    ],
    question1: {
      questionGerman: 'Ist der Umbau tiefgreifend?',
      questionArabic: 'هل التعديل جذري؟',
      answerGerman: 'Nein, die Anpassung ist kosmetisch.',
      answerArabic: 'لا، التعديل شكلي فقط.'
    },
    sentences2: [
      { german: 'Kosmetische Korrekturen reichen.', arabic: 'لا تكفي التعديلات الشكلية وحدها.' },
      { german: 'Der Eingriff blieb kosmetisch.', arabic: 'بقي التدخل شكلياً.' },
      { german: 'Kosmetische Änderungen helfen.', arabic: 'تحسّن التعديلات الشكلية المظهر.' }
    ],
    question2: {
      questionGerman: 'Ist die Korrektur kosmetisch?',
      questionArabic: 'هل التصحيح شكلي؟',
      answerGerman: 'Nein, sie ist tiefgreifend.',
      answerArabic: 'لا، إنه عميق الجذور.'
    }
  },
  {
    id: 255,
    level: 'B1',
    german1: 'unmissverständlich',
    arabic1: 'لا لبس فيه / قاطع',
    german2: 'zweideutig',
    arabic2: 'غامض / يحتمل معنيين',
    sentences1: [
      { german: 'Unmissverständliche Regeln.', arabic: 'تمنع القواعد القاطعة سوء الفهم.' },
      { german: 'Die Ansage war unmissverständlich.', arabic: 'كان التنبيه لا لبس فيه.' },
      { german: 'Unmissverständliche Texte.', arabic: 'تسهل النصوص الواضحة التنفيذ.' }
    ],
    question1: {
      questionGerman: 'Ist die Klausel unmissverständlich?',
      questionArabic: 'هل البند قاطع لا لبس فيه؟',
      answerGerman: 'Nein, die Formulierung ist zweideutig.',
      answerArabic: 'لا، الصياغة تحتمل معنيين.'
    },
    sentences2: [
      { german: 'Zweideutige Antworten wecken.', arabic: 'تثير الإجابات الغامضة الشكوك.' },
      { german: 'Der Satz klang zweideutig.', arabic: 'بدت الجملة غامضة.' },
      { german: 'Zweideutige Begriffe klären.', arabic: 'نوضح المصطلحات ذات المعاني المتعددة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis zweideutig?',
      questionArabic: 'هل التنبيه غامض؟',
      answerGerman: 'Nein, er ist unmissverständlich.',
      answerArabic: 'لا، إنه لا لبس فيه.'
    }
  },
  {
    id: 256,
    level: 'B1',
    german1: 'verhältnismäßig',
    arabic1: 'متناسب',
    german2: 'unverhältnismäßig',
    arabic2: 'غير متناسب',
    sentences1: [
      { german: 'Verhältnismäßige Schritte.', arabic: 'تتجنب الخطوات المتناسبة التصعيد.' },
      { german: 'Der Aufwand ist verhältnismäßig.', arabic: 'الجهد متناسب.' },
      { german: 'Verhältnismäßige Regeln.', arabic: 'تحافظ القواعد المتناسبة على التوازن.' }
    ],
    question1: {
      questionGerman: 'Ist die Strafe verhältnismäßig?',
      questionArabic: 'هل العقوبة متناسبة؟',
      answerGerman: 'Nein, die Reaktion ist unverhältnismäßig.',
      answerArabic: 'لا، رد الفعل غير متناسب.'
    },
    sentences2: [
      { german: 'Unverhältnismäßige Kosten.', arabic: 'تؤخر التكاليف غير المتناسبة القرار.' },
      { german: 'Der Einsatz war unverhältnismäßig.', arabic: 'كان التدخل غير متناسب.' },
      { german: 'Unverhältnismäßige Eingriffe.', arabic: 'نراجع التدخلات غير المتناسبة.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme unverhältnismäßig?',
      questionArabic: 'هل الإجراء غير متناسب؟',
      answerGerman: 'Nein, sie ist verhältnismäßig.',
      answerArabic: 'لا، إنه متناسب.'
    }
  },
  {
    id: 257,
    level: 'B1',
    german1: 'übertragbar',
    arabic1: 'قابل للنقل / للتطبيق',
    german2: 'einzigartig',
    arabic2: 'فريد من نوعه',
    sentences1: [
      { german: 'Übertragbare Konzepte sparen.', arabic: 'توفر المفاهيم القابلة للتطبيق الوقت.' },
      { german: 'Die Methode ist übertragbar.', arabic: 'الطريقة قابلة للتطبيق في مجالات أخرى.' },
      { german: 'Übertragbare Muster helfen.', arabic: 'تساعد الأنماط القابلة للنقل الفرق.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf übertragbar?',
      questionArabic: 'هل الإجراء قابل للنقل؟',
      answerGerman: 'Nein, dieser Fall ist einzigartig.',
      answerArabic: 'لا، هذه الحالة فريدة من نوعها.'
    },
    sentences2: [
      { german: 'Einzigartige Funde schützen.', arabic: 'نحمي الاكتشافات الفريدة.' },
      { german: 'Die Lage war einzigartig.', arabic: 'كان الوضع فريداً من نوعه.' },
      { german: 'Einzigartige Werke ziehen an.', arabic: 'تجذب الأعمال الفريدة الزوار.' }
    ],
    question2: {
      questionGerman: 'Ist das Modell einzigartig?',
      questionArabic: 'هل النموذج فريد؟',
      answerGerman: 'Nein, es ist übertragbar.',
      answerArabic: 'لا، إنه قابل للتطبيق.'
    }
  },
  {
    id: 258,
    level: 'B1',
    german1: 'unausweichlich',
    arabic1: 'حتمي لا مفر منه',
    german2: 'vermeidbar',
    arabic2: 'قابل للتجنب',
    sentences1: [
      { german: 'Unausweichliche Folgen planen.', arabic: 'نأخذ الآثار الحتمية في الحسبان.' },
      { german: 'Der Schritt war unausweichlich.', arabic: 'كانت الخطوة لا مفر منها.' },
      { german: 'Unausweichliche Änderungen.', arabic: 'تتطلب التعديلات الحتمية تنسيقاً.' }
    ],
    question1: {
      questionGerman: 'War der Ausfall unausweichlich?',
      questionArabic: 'هل كان الانقطاع لا مفر منه؟',
      answerGerman: 'Nein, der Fehler war vermeidbar.',
      answerArabic: 'لا، كان الخطأ قابلاً للتجنب.'
    },
    sentences2: [
      { german: 'Vermeidbare Kosten senken.', arabic: 'نخفض التكاليف القابلة للتجنب.' },
      { german: 'Die Verzögerung war vermeidbar.', arabic: 'كان التأخير قابلاً للتجنب.' },
      { german: 'Vermeidbare Risiken prüfen.', arabic: 'نفحص المخاطر القابلة للتجنب.' }
    ],
    question2: {
      questionGerman: 'Ist der Schaden vermeidbar?',
      questionArabic: 'هل الضرر قابل للتجنب؟',
      answerGerman: 'Ja, durch rechtzeitige Wartung.',
      answerArabic: 'نعم، بالصيانة في الوقت المناسب.'
    }
  },
  {
    id: 259,
    level: 'B1',
    german1: 'folgenreich',
    arabic1: 'ذو عواقب كبيرة',
    german2: 'belanglos',
    arabic2: 'تافه / لا أهمية له',
    sentences1: [
      { german: 'Folgenreiche Schritte prüfen.', arabic: 'نفحص الخطوات ذات العواقب الكبيرة.' },
      { german: 'Die Entscheidung war folgenreich.', arabic: 'كان القرار ذا عواقب كبيرة.' },
      { german: 'Folgenreiche Fehler meiden.', arabic: 'نتجنب الأخطاء ذات العواقب الكبيرة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Punkt folgenreich?',
      questionArabic: 'هل هذه النقطة ذات عواقب كبيرة؟',
      answerGerman: 'Nein, die Notiz ist belanglos.',
      answerArabic: 'لا، الملاحظة لا أهمية لها.'
    },
    sentences2: [
      { german: 'Belanglose Details kürzen.', arabic: 'نختصر التفاصيل التافهة.' },
      { german: 'Der Einwand blieb belanglos.', arabic: 'بقي الاعتراض بلا أهمية.' },
      { german: 'Belanglose Mails filtern.', arabic: 'نصفّي الرسائل غير المهمة.' }
    ],
    question2: {
      questionGerman: 'Ist die Angabe belanglos?',
      questionArabic: 'هل البيان لا أهمية له؟',
      answerGerman: 'Nein, sie ist folgenreich.',
      answerArabic: 'لا، إنه ذو عواقب كبيرة.'
    }
  },
  {
    id: 260,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'موجِّه للطريق',
    german2: 'orientierungslos',
    arabic2: 'تائه / فاقد للاتجاه',
    sentences1: [
      { german: 'Wegweisende Ziele leiten.', arabic: 'توجّه الأهداف الرائدة الفريق.' },
      { german: 'Der Leitfaden ist wegweisend.', arabic: 'الدليل يرشد إلى الطريق.' },
      { german: 'Wegweisende Tests helfen.', arabic: 'تساعد الاختبارات الرائدة في التخطيط.' }
    ],
    question1: {
      questionGerman: 'Ist der Plan wegweisend?',
      questionArabic: 'هل الخطة موجهة للطريق؟',
      answerGerman: 'Nein, ohne Karte wirkt er orientierungslos.',
      answerArabic: 'لا، من دون خريطة تبدو فاقدة للاتجاه.'
    },
    sentences2: [
      { german: 'Orientierungslose Schritte.', arabic: 'تؤخر الخطوات العشوائية الإنجاز.' },
      { german: 'Die Gruppe wirkte orientierungslos.', arabic: 'بدت المجموعة فاقدة للاتجاه.' },
      { german: 'Orientierungslose Suche.', arabic: 'نستبدل البحث العشوائي بفهرس.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Suche orientierungslos?',
      questionArabic: 'هل يبقى البحث فاقداً للاتجاه؟',
      answerGerman: 'Nein, der Leitfaden ist wegweisend.',
      answerArabic: 'لا، الدليل يحدد المسار.'
    }
  },
  {
    id: 261,
    level: 'B1',
    german1: 'uneingeschränkt',
    arabic1: 'غير مشروط / مطلق',
    german2: 'eingeschränkt',
    arabic2: 'مقيد / محدود',
    sentences1: [
      { german: 'Uneingeschränkte Freigabe.', arabic: 'نمنح صلاحية غير مشروطة بعد الفحص.' },
      { german: 'Der Zugang gilt uneingeschränkt.', arabic: 'يسري الوصول من دون قيود.' },
      { german: 'Uneingeschränktes Vertrauen.', arabic: 'تسهل الثقة الكاملة التعاون.' }
    ],
    question1: {
      questionGerman: 'Ist der Betrieb uneingeschränkt?',
      questionArabic: 'هل التشغيل غير مقيد؟',
      answerGerman: 'Nein, bei Wartung ist er eingeschränkt.',
      answerArabic: 'لا، يكون مقيداً أثناء الصيانة.'
    },
    sentences2: [
      { german: 'Eingeschränkte Sicht bremst.', arabic: 'تبطئ الرؤية المحدودة الحركة.' },
      { german: 'Die Nutzung bleibt eingeschränkt.', arabic: 'يبقى الاستخدام مقيداً.' },
      { german: 'Eingeschränkte Rechte schützen.', arabic: 'تحمي الصلاحيات المحدودة البيانات.' }
    ],
    question2: {
      questionGerman: 'Ist die Leistung eingeschränkt?',
      questionArabic: 'هل الأداء محدود؟',
      answerGerman: 'Nein, sie steht uneingeschränkt bereit.',
      answerArabic: 'لا، يتوفر بالكامل من دون قيود.'
    }
  },
  {
    id: 262,
    level: 'B1',
    german1: 'allgemeingültig',
    arabic1: 'عام التطبيق',
    german2: 'spezifisch',
    arabic2: 'محدد / خاص',
    sentences1: [
      { german: 'Allgemeingültige Regeln.', arabic: 'تسهل القواعد العامة الفهم.' },
      { german: 'Das Prinzip ist allgemeingültig.', arabic: 'المبدأ عام التطبيق.' },
      { german: 'Allgemeingültige Werte.', arabic: 'تجمع القيم المشتركة الأطراف.' }
    ],
    question1: {
      questionGerman: 'Ist diese Regel allgemeingültig?',
      questionArabic: 'هل هذه القاعدة عامة التطبيق؟',
      answerGerman: 'Nein, die Vorgabe ist spezifisch.',
      answerArabic: 'لا، الاشتراط خاص ومحدد.'
    },
    sentences2: [
      { german: 'Spezifische Tests prüfen.', arabic: 'تفحص الاختبارات الخاصة الحالة بدقة.' },
      { german: 'Die Anfrage war spezifisch.', arabic: 'كان الطلب محدداً.' },
      { german: 'Spezifische Daten helfen.', arabic: 'تساعد البيانات الخاصة في التشخيص.' }
    ],
    question2: {
      questionGerman: 'Ist die Lösung spezifisch?',
      questionArabic: 'هل الحل خاص؟',
      answerGerman: 'Nein, sie gilt allgemeingültig.',
      answerArabic: 'لا، يسري بشكل عام.'
    }
  },
  {
    id: 263,
    level: 'B1',
    german1: 'grundlegend',
    arabic1: 'أساسي / جوهري',
    german2: 'nebensächlich',
    arabic2: 'ثانوي',
    sentences1: [
      { german: 'Grundlegende Kenntnisse.', arabic: 'تمنح المعارف الأساسية ثقة.' },
      { german: 'Die Frage ist grundlegend.', arabic: 'السؤال جوهري.' },
      { german: 'Grundlegende Regeln sichern.', arabic: 'تضمن القواعد الأساسية الجودة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Punkt grundlegend?',
      questionArabic: 'هل هذه النقطة جوهرية؟',
      answerGerman: 'Nein, das Detail ist nebensächlich.',
      answerArabic: 'لا، التفصيل ثانوي.'
    },
    sentences2: [
      { german: 'Nebensächliche Aspekte.', arabic: 'نؤجل الجوانب الثانوية للمرحلة التالية.' },
      { german: 'Die Farbe blieb nebensächlich.', arabic: 'بقي اللون ثانوياً.' },
      { german: 'Nebensächliche Notizen.', arabic: 'نختصر الملاحظات الثانوية.' }
    ],
    question2: {
      questionGerman: 'Ist die Angabe nebensächlich?',
      questionArabic: 'هل البيان ثانوي؟',
      answerGerman: 'Nein, sie ist grundlegend.',
      answerArabic: 'لا، إنه جوهري.'
    }
  },
  {
    id: 264,
    level: 'B1',
    german1: 'umfassend',
    arabic1: 'شامل',
    german2: 'punktuell',
    arabic2: 'موضعي / جزئي',
    sentences1: [
      { german: 'Umfassende Berichte klären.', arabic: 'توضح التقارير الشاملة الصورة.' },
      { german: 'Die Prüfung war umfassend.', arabic: 'كان الفحص شاملاً.' },
      { german: 'Umfassende Hilfe sichert.', arabic: 'يضمن الدعم الشامل الاستقرار.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung umfassend?',
      questionArabic: 'هل التعديل شامل؟',
      answerGerman: 'Nein, der Eingriff ist punktuell.',
      answerArabic: 'لا، التدخل جزئي وموضعي.'
    },
    sentences2: [
      { german: 'Punktuelle Tests sparen.', arabic: 'توفر الاختبارات الجزئية الوقت.' },
      { german: 'Die Maßnahme blieb punktuell.', arabic: 'بقي الإجراء موضعياً.' },
      { german: 'Punktuelle Updates helfen.', arabic: 'تعالج التحديثات الجزئية خللاً محدداً.' }
    ],
    question2: {
      questionGerman: 'Ist die Pflege punktuell?',
      questionArabic: 'هل الصيانة جزئية؟',
      answerGerman: 'Nein, sie erfolgt umfassend.',
      answerArabic: 'لا، تتم بشكل شامل.'
    }
  },
  {
    id: 265,
    level: 'B1',
    german1: 'zielstrebig',
    arabic1: 'عازم على الهدف',
    german2: 'zögerlich',
    arabic2: 'متردد',
    sentences1: [
      { german: 'Zielstrebige Teams lösen.', arabic: 'تحل الفرق العازمة المشكلات بسرعة.' },
      { german: 'Sie arbeitete zielstrebig.', arabic: 'عملت بعزيمة نحو الهدف.' },
      { german: 'Zielstrebige Planung hilft.', arabic: 'يساعد التخطيط الحازم في الإنجاز.' }
    ],
    question1: {
      questionGerman: 'Handelt die Gruppe zielstrebig?',
      questionArabic: 'هل تتصرف المجموعة بعزيمة؟',
      answerGerman: 'Nein, am Start war sie zögerlich.',
      answerArabic: 'لا، كانت مترددة في البداية.'
    },
    sentences2: [
      { german: 'Zögerliche Schritte bremsen.', arabic: 'تبطئ الخطوات المترددة التقدم.' },
      { german: 'Er antwortete zögerlich.', arabic: 'أجاب بتردد.' },
      { german: 'Zögerliche Entscheidungen.', arabic: 'تؤخر القرارات المترددة التنفيذ.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Reaktion zögerlich?',
      questionArabic: 'هل يبقى رد الفعل متردداً؟',
      answerGerman: 'Nein, sie wird zielstrebig.',
      answerArabic: 'لا، يصبح حازماً وموجهاً.'
    }
  },
  {
    id: 266,
    level: 'B1',
    german1: 'zwingend',
    arabic1: 'ملزم قانوناً / قاطع',
    german2: 'empfehlenswert',
    arabic2: 'مستحسن / موصى به',
    sentences1: [
      { german: 'Zwingende Vorgaben gelten.', arabic: 'تسري الاشتراطات القاطعة فوراً.' },
      { german: 'Die Regel ist zwingend.', arabic: 'القاعدة قاطعة.' },
      { german: 'Zwingende Gründe prüfen.', arabic: 'نفحص الأسباب القاطعة.' }
    ],
    question1: {
      questionGerman: 'Ist die Maßnahme zwingend?',
      questionArabic: 'هل الإجراء قاطع؟',
      answerGerman: 'Nein, der Schritt ist empfehlenswert.',
      answerArabic: 'لا، الخطوة مستحسنة فقط.'
    },
    sentences2: [
      { german: 'Empfehlenswerte Tipps helfen.', arabic: 'تساعد النصائح المستحسنة في التحسين.' },
      { german: 'Ein Backup ist empfehlenswert.', arabic: 'يُستحسن عمل نسخة احتياطية.' },
      { german: 'Empfehlenswerte Kurse füllen.', arabic: 'تمتلئ الدورات الموصى بها سريعاً.' }
    ],
    question2: {
      questionGerman: 'Ist die Prüfung empfehlenswert?',
      questionArabic: 'هل الفحص مستحسن؟',
      answerGerman: 'Nein, bei Mängeln ist sie zwingend.',
      answerArabic: 'لا، يكون قاطعاً عند وجود عيوب.'
    }
  },
  {
    id: 267,
    level: 'B1',
    german1: 'unerschöpflich',
    arabic1: 'لا ينضب',
    german2: 'erschöpft',
    arabic2: 'منهك / مستنفد',
    sentences1: [
      { german: 'Unerschöpfliche Quellen.', arabic: 'تغذي المصادر الغنية البحث العلمي.' },
      { german: 'Die Geduld wirkte unerschöpflich.', arabic: 'بدا الصبر لا ينضب.' },
      { german: 'Unerschöpfliche Ideen.', arabic: 'تدعم الأفكار المتجددة الفريق.' }
    ],
    question1: {
      questionGerman: 'Ist der Vorrat unerschöpflich?',
      questionArabic: 'هل المخزون لا ينضب؟',
      answerGerman: 'Nein, der Akku ist erschöpft.',
      answerArabic: 'لا، البطارية مستنفدة.'
    },
    sentences2: [
      { german: 'Erschöpfte Teams brauchen.', arabic: 'تحتاج الفرق المنهكة إلى راحة.' },
      { german: 'Die Mittel waren erschöpft.', arabic: 'نفدت الموارد.' },
      { german: 'Erschöpfte Reserven prüfen.', arabic: 'نراجع الاحتياطيات المستنفدة.' }
    ],
    question2: {
      questionGerman: 'Ist die Kraft erschöpft?',
      questionArabic: 'هل استُنفدت الطاقة؟',
      answerGerman: 'Nein, die Motivation ist unerschöpflich.',
      answerArabic: 'لا، الحافز لا ينضب.'
    }
  },
  {
    id: 268,
    level: 'B1',
    german1: 'überzeugungskräftig',
    arabic1: 'ذو قدرة إقناع عالية',
    german2: 'kraftlos',
    arabic2: 'واهٍ / ضعيف التأثير',
    sentences1: [
      { german: 'Überzeugungskräftige Daten.', arabic: 'تقنع البيانات القوية اللجنة.' },
      { german: 'Die Rede war überzeugungskräftig.', arabic: 'كان الخطاب مقنعاً للغاية.' },
      { german: 'Überzeugungskräftige Argumente.', arabic: 'تدعم الحجج القوية القرار.' }
    ],
    question1: {
      questionGerman: 'Ist der Entwurf überzeugungskräftig?',
      questionArabic: 'هل المسودة مقنعة؟',
      answerGerman: 'Nein, der Schluss wirkte kraftlos.',
      answerArabic: 'لا، بدت الخاتمة ضعيفة التأثير.'
    },
    sentences2: [
      { german: 'Kraftlose Worte ändern wenig.', arabic: 'نادراً ما تغير الكلمات الواهية الواقع.' },
      { german: 'Der Appell blieb kraftlos.', arabic: 'بقي النداء ضعيف الأثر.' },
      { german: 'Kraftlose Argumente streichen.', arabic: 'نحذف الحجج الضعيفة.' }
    ],
    question2: {
      questionGerman: 'Ist die Begründung kraftlos?',
      questionArabic: 'هل التعليل واهٍ؟',
      answerGerman: 'Nein, sie ist überzeugungskräftig.',
      answerArabic: 'لا، إنه ذو قدرة إقناع عالية.'
    }
  },
  {
    id: 269,
    level: 'B1',
    german1: 'wettbewerbsfähig',
    arabic1: 'قادر على المنافسة',
    german2: 'nicht konkurrenzfähig',
    arabic2: 'غير قادر على المنافسة',
    sentences1: [
      { german: 'Wettbewerbsfähige Preise.', arabic: 'تجذب الأسعار التنافسية العملاء.' },
      { german: 'Das Produkt ist wettbewerbsfähig.', arabic: 'المنتج قادر على المنافسة.' },
      { german: 'Wettbewerbsfähige Qualität.', arabic: 'تضمن الجودة التنافسية البقاء.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot wettbewerbsfähig?',
      questionArabic: 'هل العرض قادر على المنافسة؟',
      answerGerman: 'Nein, ohne Update ist es nicht konkurrenzfähig.',
      answerArabic: 'لا، من دون تحديث ليس قادراً على المنافسة.'
    },
    sentences2: [
      { german: 'Veraltete Modelle sind nicht konkurrenzfähig.', arabic: 'الطرازات المتقادمة غير قادرة على المنافسة.' },
      { german: 'Hohe Kosten machen den Betrieb nicht konkurrenzfähig.', arabic: 'تجعل التكاليف المرتفعة التشغيل غير تنافسي.' },
      { german: 'Wir prüfen, warum es nicht konkurrenzfähig ist.', arabic: 'نفحص سبب ضعف القدرة التنافسية.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Markt nicht konkurrenzfähig?',
      questionArabic: 'هل يبقى غير تنافسي؟',
      answerGerman: 'Nein, mit Reform wird er wettbewerbsfähig.',
      answerArabic: 'لا، بالإصلاح يصبح قادراً على المنافسة.'
    }
  },
  {
    id: 270,
    level: 'B1',
    german1: 'unangefochten',
    arabic1: 'بلا منازع',
    german2: 'angefochten',
    arabic2: 'محل طعن / متنازع عليه',
    sentences1: [
      { german: 'Unangefochtene Standards.', arabic: 'تسهل المعايير الراسخة التكامل.' },
      { german: 'Die Führung ist unangefochten.', arabic: 'القيادة بلا منازع.' },
      { german: 'Unangefochtene Werte.', arabic: 'تمنح القيم الثابتة استقراراً.' }
    ],
    question1: {
      questionGerman: 'Ist die Entscheidung unangefochten?',
      questionArabic: 'هل القرار بلا منازع؟',
      answerGerman: 'Nein, der Bescheid ist angefochten.',
      answerArabic: 'لا، القرار محل طعن.'
    },
    sentences2: [
      { german: 'Angefochtene Urteile prüfen.', arabic: 'تفحص المحكمة الأحكام المطعون فيها.' },
      { german: 'Die Regel blieb angefochten.', arabic: 'بقيت القاعدة محل نزاع.' },
      { german: 'Angefochtene Zahlen klären.', arabic: 'نوضح الأرقام المتنازع عليها.' }
    ],
    question2: {
      questionGerman: 'Ist die Position angefochten?',
      questionArabic: 'هل الموقف متنازع عليه؟',
      answerGerman: 'Nein, sie ist unangefochten.',
      answerArabic: 'لا، إنه بلا منازع.'
    }
  },
  {
    id: 271,
    level: 'B1',
    german1: 'unwiderlegbar',
    arabic1: 'لا يُدحض',
    german2: 'widerlegbar',
    arabic2: 'قابل للدحض',
    sentences1: [
      { german: 'Unwiderlegbare Beweise.', arabic: 'تحسم الأدلة التي لا تُدحض القضية.' },
      { german: 'Der Befund ist unwiderlegbar.', arabic: 'النتيجة لا تُدحض.' },
      { german: 'Unwiderlegbare Fakten.', arabic: 'تمنح الوقائع الدامغة يقيناً.' }
    ],
    question1: {
      questionGerman: 'Ist die These unwiderlegbar?',
      questionArabic: 'هل الأطروحة لا تُدحض؟',
      answerGerman: 'Nein, die Annahme ist widerlegbar.',
      answerArabic: 'لا، الافتراض قابل للدحض.'
    },
    sentences2: [
      { german: 'Widerlegbare Hypothesen.', arabic: 'تخضع الفرضيات القابلة للدحض للاختبار.' },
      { german: 'Die Behauptung war widerlegbar.', arabic: 'كان الادعاء قابلاً للدحض.' },
      { german: 'Widerlegbare Quellen meiden.', arabic: 'نراجع المصادر القابلة للدحض.' }
    ],
    question2: {
      questionGerman: 'Ist der Beleg widerlegbar?',
      questionArabic: 'هل الدليل قابل للدحض؟',
      answerGerman: 'Nein, er ist unwiderlegbar.',
      answerArabic: 'لا، إنه لا يُدحض.'
    }
  },
  {
    id: 272,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد في مجاله',
    german2: 'nachahmend',
    arabic2: 'تقليدي / محاكٍ',
    sentences1: [
      { german: 'Wegweisende Forschung.', arabic: 'تفتح الأبحاث الرائدة آفاقاً.' },
      { german: 'Der Ansatz ist wegweisend.', arabic: 'النهج رائد.' },
      { german: 'Wegweisende Projekte.', arabic: 'تلهم المشاريع الرائدة غيرها.' }
    ],
    question1: {
      questionGerman: 'Ist der Entwurf wegweisend?',
      questionArabic: 'هل التصميم رائد؟',
      answerGerman: 'Nein, die Kopie wirkt nachahmend.',
      answerArabic: 'لا، تبدو النسخة تقليدية.'
    },
    sentences2: [
      { german: 'Nachahmende Schritte.', arabic: 'تفتقر الخطوات المحاكية إلى التجديد.' },
      { german: 'Der Stil blieb nachahmend.', arabic: 'بقي الأسلوب تقليدياً.' },
      { german: 'Nachahmende Modelle.', arabic: 'نستبدل النماذج المقلدة.' }
    ],
    question2: {
      questionGerman: 'Ist die Arbeit nachahmend?',
      questionArabic: 'هل العمل تقليدي؟',
      answerGerman: 'Nein, sie ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 273,
    level: 'B1',
    german1: 'unbeirrt',
    arabic1: 'ثابت لا ينثني',
    german2: 'beeinflussbar',
    arabic2: 'قابل للتأثر بسهولة',
    sentences1: [
      { german: 'Unbeirrte Arbeit zahlt sich.', arabic: 'يثمر العمل الثابت في النهاية.' },
      { german: 'Sie verfolgte das Ziel unbeirrt.', arabic: 'تابعت الهدف بثبات.' },
      { german: 'Unbeirrte Teams halten.', arabic: 'تحافظ الفرق الثابتة على المسار.' }
    ],
    question1: {
      questionGerman: 'Ist die Leitung unbeirrt?',
      questionArabic: 'هل الإدارة ثابتة؟',
      answerGerman: 'Nein, die Gruppe ist leicht beeinflussbar.',
      answerArabic: 'لا، المجموعة قابلة للتأثر بسهولة.'
    },
    sentences2: [
      { german: 'Beeinflussbare Stimmen.', arabic: 'تتغير الآراء القابلة للتأثر سريعاً.' },
      { german: 'Die Auswahl wirkte beeinflussbar.', arabic: 'بدا الاختيار متأثراً بسهولة.' },
      { german: 'Beeinflussbare Quellen.', arabic: 'نتحقق من المصادر غير المستقلة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Wahl beeinflussbar?',
      questionArabic: 'هل يبقى الاختيار متأثراً؟',
      answerGerman: 'Nein, sie erfolgt unbeirrt.',
      answerArabic: 'لا، يتم بثبات.'
    }
  },
  {
    id: 274,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'أساسي لا غنى عنه',
    german2: 'austauschbar',
    arabic2: 'قابل للاستبدال',
    sentences1: [
      { german: 'Unverzichtbare Module.', arabic: 'تحمي الوحدات الأساسية النظام.' },
      { german: 'Die Prüfung ist unverzichtbar.', arabic: 'الفحص لا غنى عنه.' },
      { german: 'Unverzichtbare Werte.', arabic: 'تثبت القيم الأساسية الهوية.' }
    ],
    question1: {
      questionGerman: 'Ist diese Rolle unverzichtbar?',
      questionArabic: 'هل هذا الدور لا غنى عنه؟',
      answerGerman: 'Nein, das Bauteil ist austauschbar.',
      answerArabic: 'لا، المكوّن قابل للاستبدال.'
    },
    sentences2: [
      { german: 'Austauschbare Teile sparen.', arabic: 'توفر الأجزاء القابلة للاستبدال الوقت.' },
      { german: 'Die Hülle wirkt austauschbar.', arabic: 'يبدو الغلاف قابلاً للاستبدال.' },
      { german: 'Austauschbare Formen.', arabic: 'تسهل الأشكال المتبادلة الصيانة.' }
    ],
    question2: {
      questionGerman: 'Ist der Sensor austauschbar?',
      questionArabic: 'هل المستشعر قابل للاستبدال؟',
      answerGerman: 'Ja, im Gegensatz zum Kern.',
      answerArabic: 'نعم، على عكس النواة الأساسية.'
    }
  },
  {
    id: 275,
    level: 'B1',
    german1: 'überlebensfähig',
    arabic1: 'قابل للاستمرار والبقاء',
    german2: 'zum Scheitern verurteilt',
    arabic2: 'محكوم عليه بالفشل',
    sentences1: [
      { german: 'Überlebensfähige Modelle.', arabic: 'تتكيف النماذج القابلة للاستمرار.' },
      { german: 'Das Konzept ist überlebensfähig.', arabic: 'المفهوم قابل للاستمرار.' },
      { german: 'Überlebensfähige Netze.', arabic: 'تتحمل الشبكات المرنة الأزمات.' }
    ],
    question1: {
      questionGerman: 'Ist der Plan überlebensfähig?',
      questionArabic: 'هل الخطة قابلة للاستمرار؟',
      answerGerman: 'Nein, ohne Budget ist er zum Scheitern verurteilt.',
      answerArabic: 'لا، من دون ميزانية هي محكومة بالفشل.'
    },
    sentences2: [
      { german: 'Ein Plan ohne Daten ist zum Scheitern verurteilt.', arabic: 'الخطة بلا بيانات محكومة بالفشل.' },
      { german: 'Der Versuch galt als zum Scheitern verurteilt.', arabic: 'عُدت المحاولة محكومة بالفشل.' },
      { german: 'Wir korrigieren, bevor es zum Scheitern verurteilt ist.', arabic: 'نصحح قبل أن يؤول إلى الفشل.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Versuch zum Scheitern verurteilt?',
      questionArabic: 'هل تبقى المحاولة فاشلة حتماً؟',
      answerGerman: 'Nein, mit Pflege ist sie überlebensfähig.',
      answerArabic: 'لا، بالرعاية تصبح قابلة للاستمرار.'
    }
  },
  {
    id: 276,
    level: 'B1',
    german1: 'tiefsinnig',
    arabic1: 'عميق المعنى',
    german2: 'seicht',
    arabic2: 'سطحي / ضحل',
    sentences1: [
      { german: 'Tiefsinnige Fragen fördern.', arabic: 'تعمّق الأسئلة العميقة النقاش.' },
      { german: 'Der Text wirkt tiefsinnig.', arabic: 'يبدو النص عميق المعنى.' },
      { german: 'Tiefsinnige Gedanken.', arabic: 'تفتح التأملات العميقة رؤى جديدة.' }
    ],
    question1: {
      questionGerman: 'Ist die Debatte tiefsinnig?',
      questionArabic: 'هل النقاش عميق المعنى؟',
      answerGerman: 'Nein, der Beitrag blieb seicht.',
      answerArabic: 'لا، بقي الطرح سطحياً.'
    },
    sentences2: [
      { german: 'Seichte Kommentare helfen.', arabic: 'لا تفيد التعليقات السطحية كثيراً.' },
      { german: 'Das Wasser ist hier seicht.', arabic: 'المياه هنا ضحلة.' },
      { german: 'Seichte Texte ermüden.', arabic: 'تفتقر النصوص السطحية إلى العمق.' }
    ],
    question2: {
      questionGerman: 'Ist die Analyse seicht?',
      questionArabic: 'هل التحليل ضحل؟',
      answerGerman: 'Nein, sie ist tiefsinnig.',
      answerArabic: 'لا، إنه عميق المعنى.'
    }
  },
  {
    id: 277,
    level: 'B1',
    german1: 'unverfälscht',
    arabic1: 'أصيل غير مزيف',
    german2: 'verfälscht',
    arabic2: 'مزيف / محرّف',
    sentences1: [
      { german: 'Unverfälschte Daten sichern.', arabic: 'تضمن البيانات الأصلية صحة القرار.' },
      { german: 'Der Bericht ist unverfälscht.', arabic: 'التقرير غير محرّف.' },
      { german: 'Unverfälschte Quellen.', arabic: 'تزيد المصادر الأصلية الموثوقية.' }
    ],
    question1: {
      questionGerman: 'Sind die Werte unverfälscht?',
      questionArabic: 'هل القيم غير محرّفة؟',
      answerGerman: 'Nein, die Kopie ist verfälscht.',
      answerArabic: 'لا، النسخة مزيفة.'
    },
    sentences2: [
      { german: 'Verfälschte Angaben stoppen.', arabic: 'توقف البيانات المزيفة الاعتماد.' },
      { german: 'Das Bild wirkte verfälscht.', arabic: 'بدت الصورة محرّفة.' },
      { german: 'Verfälschte Berichte prüfen.', arabic: 'نفحص التقارير المشكوك في صحتها.' }
    ],
    question2: {
      questionGerman: 'Ist das Ergebnis verfälscht?',
      questionArabic: 'هل النتيجة مزيفة؟',
      answerGerman: 'Nein, es ist unverfälscht.',
      answerArabic: 'لا، إنها أصلية وغير محرّفة.'
    }
  },
  {
    id: 278,
    level: 'B1',
    german1: 'verbindend',
    arabic1: 'جامع / رابط',
    german2: 'trennend',
    arabic2: 'مفرّق / فاصل',
    sentences1: [
      { german: 'Verbindende Ziele stärken.', arabic: 'تقوّي الأهداف الجامعة الفريق.' },
      { german: 'Der Dialog wirkt verbindend.', arabic: 'يبدو الحوار جامعاً.' },
      { german: 'Verbindende Regeln helfen.', arabic: 'تساعد القواعد الجامعة في التوافق.' }
    ],
    question1: {
      questionGerman: 'Ist der Ton verbindend?',
      questionArabic: 'هل النبرة جامعة؟',
      answerGerman: 'Nein, die Grenze wirkt trennend.',
      answerArabic: 'لا، يبدو الحد فاصلاً.'
    },
    sentences2: [
      { german: 'Trennende Begriffe meiden.', arabic: 'نتجنب المصطلحات المفرّقة.' },
      { german: 'Die Mauer wirkte trennend.', arabic: 'بدا الجدار فاصلاً.' },
      { german: 'Trennende Regeln prüfen.', arabic: 'نراجع القيود الفاصلة.' }
    ],
    question2: {
      questionGerman: 'Ist der Schritt trennend?',
      questionArabic: 'هل الخطوة مفرّقة؟',
      answerGerman: 'Nein, sie ist verbindend.',
      answerArabic: 'لا، إنها جامعة.'
    }
  },
  {
    id: 279,
    level: 'B1',
    german1: 'unerschütterlich',
    arabic1: 'ثابت راسخ',
    german2: 'erschüttert',
    arabic2: 'متزعزع / مصدوم',
    sentences1: [
      { german: 'Unerschütterlicher Mut.', arabic: 'تساعد الشجاعة الراسخة على الصمود.' },
      { german: 'Das Vertrauen ist unerschütterlich.', arabic: 'الثقة راسخة.' },
      { german: 'Unerschütterliche Prinzipien.', arabic: 'تحمي المبادئ الراسخة المسار.' }
    ],
    question1: {
      questionGerman: 'Ist die Basis unerschütterlich?',
      questionArabic: 'هل الأساس راسخ؟',
      answerGerman: 'Nein, nach dem Vorfall ist sie erschüttert.',
      answerArabic: 'لا، لقد تزعزع بعد الحادث.'
    },
    sentences2: [
      { german: 'Erschütterte Systeme prüfen.', arabic: 'نفحص الأنظمة المتزعزعة.' },
      { german: 'Die Lage war erschüttert.', arabic: 'كان الوضع متزعزعاً.' },
      { german: 'Erschütterte Pläne sichern.', arabic: 'نعيد ترتيب الخطط المتأثرة.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Vertrauen erschüttert?',
      questionArabic: 'هل تبقى الثقة متزعزعة؟',
      answerGerman: 'Nein, es wird wieder unerschütterlich.',
      answerArabic: 'لا، تعود راسخة مجدداً.'
    }
  },
  {
    id: 280,
    level: 'B1',
    german1: 'vorausschauend',
    arabic1: 'استباقي / بعيد النظر',
    german2: 'reaktiv',
    arabic2: 'ردّي / متأخر الاستجابة',
    sentences1: [
      { german: 'Vorausschauende Planung.', arabic: 'يمنع التخطيط الاستباقي الأعطال.' },
      { german: 'Das Team handelt vorausschauend.', arabic: 'يتصرف الفريق ببُعد نظر.' },
      { german: 'Vorausschauende Tests.', arabic: 'تكشف الاختبارات المبكرة الثغرات.' }
    ],
    question1: {
      questionGerman: 'Ist die Strategie vorausschauend?',
      questionArabic: 'هل الاستراتيجية استباقية؟',
      answerGerman: 'Nein, der Ablauf ist reaktiv.',
      answerArabic: 'لا، الإجراء ردّي.'
    },
    sentences2: [
      { german: 'Reaktive Schritte kosten.', arabic: 'تستنزف الخطوات المتأخرة الموارد.' },
      { german: 'Die Antwort blieb reaktiv.', arabic: 'بقي الرد ردّ فعل.' },
      { german: 'Reaktive Maßnahmen ändern.', arabic: 'نطور الإجراءات إلى وقائية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Leitung reaktiv?',
      questionArabic: 'هل تبقى الإدارة ردّية؟',
      answerGerman: 'Nein, sie plant vorausschauend.',
      answerArabic: 'لا، تخطط بشكل استباقي.'
    }
  },
  {
    id: 281,
    level: 'B1',
    german1: 'unverändert',
    arabic1: 'دون تغيير',
    german2: 'verändert',
    arabic2: 'متغير / معدّل',
    sentences1: [
      { german: 'Unveränderte Regeln gelten.', arabic: 'تسري القواعد من دون تغيير.' },
      { german: 'Die Lage ist unverändert.', arabic: 'الوضع كما هو من دون تغيير.' },
      { german: 'Unveränderte Werte liegen vor.', arabic: 'تتوفر القيم الأصلية.' }
    ],
    question1: {
      questionGerman: 'Ist der Plan unverändert?',
      questionArabic: 'هل الخطة من دون تغيير؟',
      answerGerman: 'Nein, die Frist ist verändert.',
      answerArabic: 'لا، المهلة معدّلة.'
    },
    sentences2: [
      { german: 'Veränderte Daten prüfen.', arabic: 'نفحص البيانات المعدّلة.' },
      { german: 'Der Ablauf wirkte verändert.', arabic: 'بدا الإجراء متغيراً.' },
      { german: 'Veränderte Bedingungen.', arabic: 'تتطلب الظروف الجديدة مراجعة.' }
    ],
    question2: {
      questionGerman: 'Ist das Ergebnis verändert?',
      questionArabic: 'هل النتيجة متغيرة؟',
      answerGerman: 'Nein, es bleibt unverändert.',
      answerArabic: 'لا، تبقى من دون تغيير.'
    }
  },
  {
    id: 282,
    level: 'B1',
    german1: 'unbestreitbar',
    arabic1: 'لا يُنكر',
    german2: 'bestreitbar',
    arabic2: 'قابل للإنكار / للجدال',
    sentences1: [
      { german: 'Unbestreitbare Fakten.', arabic: 'تنهي الوقائع التي لا تُنكر الخلاف.' },
      { german: 'Der Nutzen ist unbestreitbar.', arabic: 'المنفعة لا تُنكر.' },
      { german: 'Unbestreitbare Fortschritte.', arabic: 'تظهر تطورات واضحة.' }
    ],
    question1: {
      questionGerman: 'Ist die Wirkung unbestreitbar?',
      questionArabic: 'هل الأثر لا يُنكر؟',
      answerGerman: 'Nein, dieser Punkt ist bestreitbar.',
      answerArabic: 'لا، هذه النقطة قابلة للجدال.'
    },
    sentences2: [
      { german: 'Bestreitbare Annahmen.', arabic: 'نراجع الافتراضات القابلة للجدال.' },
      { german: 'Die These war bestreitbar.', arabic: 'كانت الأطروحة قابلة للإنكار.' },
      { german: 'Bestreitbare Zahlen klären.', arabic: 'نوضح الأرقام محل الجدل.' }
    ],
    question2: {
      questionGerman: 'Ist die Aussage bestreitbar?',
      questionArabic: 'هل التصريح قابل للجدال؟',
      answerGerman: 'Nein, sie ist unbestreitbar.',
      answerArabic: 'لا، إنه لا يُنكر.'
    }
  },
  {
    id: 283,
    level: 'B1',
    german1: 'zukunftsträchtig',
    arabic1: 'واعد بالمستقبل',
    german2: 'auslaufend',
    arabic2: 'آيل للانتهاء / متوقف تدريجياً',
    sentences1: [
      { german: 'Zukunftsträchtige Felder.', arabic: 'تجذب المجالات الواعدة الاستثمار.' },
      { german: 'Das Projekt ist zukunftsträchtig.', arabic: 'المشروع واعد بالمستقبل.' },
      { german: 'Zukunftsträchtige Ideen.', arabic: 'تفتح الأفكار الواعدة فرصاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Linie zukunftsträchtig?',
      questionArabic: 'هل الخط واعد؟',
      answerGerman: 'Nein, das Modell ist auslaufend.',
      answerArabic: 'لا، الطراز آيل للانتهاء.'
    },
    sentences2: [
      { german: 'Auslaufende Verträge prüfen.', arabic: 'نراجع العقود التي توشك على الانتهاء.' },
      { german: 'Die Serie gilt als auslaufend.', arabic: 'تُعد السلسلة متوقفة تدريجياً.' },
      { german: 'Auslaufende Dienste ersetzen.', arabic: 'نستبدل الخدمات المنتهية.' }
    ],
    question2: {
      questionGerman: 'Ist das Angebot auslaufend?',
      questionArabic: 'هل العرض آيل للانتهاء؟',
      answerGerman: 'Nein, es ist zukunftsträchtig.',
      answerArabic: 'لا، إنه واعد بالمستقبل.'
    }
  },
  {
    id: 284,
    level: 'B1',
    german1: 'unverbindlich',
    arabic1: 'غير ملزم',
    german2: 'rechtsverbindlich',
    arabic2: 'ملزم قانوناً',
    sentences1: [
      { german: 'Unverbindliche Hinweise.', arabic: 'تساعد الإرشادات غير الملزمة المبتدئين.' },
      { german: 'Die Auskunft ist unverbindlich.', arabic: 'الإفادة غير ملزمة.' },
      { german: 'Unverbindliche Schätzungen.', arabic: 'توضح التقديرات الأولية النطاق.' }
    ],
    question1: {
      questionGerman: 'Ist die Zusage unverbindlich?',
      questionArabic: 'هل الوعد غير ملزم؟',
      answerGerman: 'Nein, der Vertrag ist rechtsverbindlich.',
      answerArabic: 'لا، العقد ملزم قانوناً.'
    },
    sentences2: [
      { german: 'Rechtsverbindliche Fristen.', arabic: 'تحدد المواعيد الملزمة قانوناً الالتزام.' },
      { german: 'Die Regel gilt rechtsverbindlich.', arabic: 'تسري القاعدة إلزاماً قانونياً.' },
      { german: 'Rechtsverbindliche Texte.', arabic: 'نراجع النصوص الملزمة قانوناً.' }
    ],
    question2: {
      questionGerman: 'Ist die Klausel rechtsverbindlich?',
      questionArabic: 'هل البند ملزم قانوناً؟',
      answerGerman: 'Ja, im Gegensatz zu unverbindlich.',
      answerArabic: 'نعم، على عكس غير الملزم.'
    }
  },
  {
    id: 285,
    level: 'B1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'zweifelhaft',
    arabic2: 'مريب / مشكوك فيه',
    sentences1: [
      { german: 'Überzeugende Gründe.', arabic: 'توضح الأسباب المقنعة القرار.' },
      { german: 'Die Antwort war überzeugend.', arabic: 'كان الجواب مقنعاً.' },
      { german: 'Überzeugende Daten.', arabic: 'تدعم البيانات المقنعة التقرير.' }
    ],
    question1: {
      questionGerman: 'Ist die Quelle überzeugend?',
      questionArabic: 'هل المصدر مقنع؟',
      answerGerman: 'Nein, die Angabe ist zweifelhaft.',
      answerArabic: 'لا، البيان مشكوك فيه.'
    },
    sentences2: [
      { german: 'Zweifelhafte Meldungen.', arabic: 'نتحقق من الأخبار المشكوك فيها.' },
      { german: 'Der Befund wirkte zweifelhaft.', arabic: 'بدت النتيجة مريبة.' },
      { german: 'Zweifelhafte Werte streichen.', arabic: 'نستبعد القيم المشكوك فيها.' }
    ],
    question2: {
      questionGerman: 'Ist die Wirkung zweifelhaft?',
      questionArabic: 'هل الأثر مشكوك فيه؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 286,
    level: 'B1',
    german1: 'unerschütterlich',
    arabic1: 'راسخ',
    german2: 'fragil',
    arabic2: 'هش / قابل للانكسار',
    sentences1: [
      { german: 'Unerschütterlicher Halt.', arabic: 'يوفر الدعم الراسخ استقراراً.' },
      { german: 'Die Haltung ist unerschütterlich.', arabic: 'الموقف راسخ.' },
      { german: 'Unerschütterliche Ziele.', arabic: 'تحفظ الأهداف الراسخة التركيز.' }
    ],
    question1: {
      questionGerman: 'Ist die Struktur unerschütterlich?',
      questionArabic: 'هل البنية راسخة؟',
      answerGerman: 'Nein, das Gleichgewicht ist fragil.',
      answerArabic: 'لا، التوازن هش.'
    },
    sentences2: [
      { german: 'Fragile Netze schützen.', arabic: 'نحمي الشبكات الهشة بتكرار النسخ.' },
      { german: 'Die Lage wirkte fragil.', arabic: 'بدا الوضع هشاً.' },
      { german: 'Fragile Teile prüfen.', arabic: 'نفحص الأجزاء الهشة بعناية.' }
    ],
    question2: {
      questionGerman: 'Ist die Verbindung fragil?',
      questionArabic: 'هل الاتصال هش؟',
      answerGerman: 'Nein, sie ist unerschütterlich.',
      answerArabic: 'لا، إنه راسخ.'
    }
  },
  {
    id: 287,
    level: 'B1',
    german1: 'tiefgreifend',
    arabic1: 'جذري',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Tiefgreifende Fragen.', arabic: 'توضح الأسئلة الجذرية المشكلة.' },
      { german: 'Die Reform ist tiefgreifend.', arabic: 'الإصلاح جذري.' },
      { german: 'Tiefgreifende Prüfungen.', arabic: 'تكشف الفحوصات العميقة العيوب.' }
    ],
    question1: {
      questionGerman: 'Ist die Analyse tiefgreifend?',
      questionArabic: 'هل التحليل جذري؟',
      answerGerman: 'Nein, der Blick blieb oberflächlich.',
      answerArabic: 'لا، بقيت النظرة سطحية.'
    },
    sentences2: [
      { german: 'Oberflächliche Daten.', arabic: 'لا تكفي البيانات السطحية للحسم.' },
      { german: 'Der Bericht war oberflächlich.', arabic: 'كان التقرير سطحياً.' },
      { german: 'Oberflächliche Tests.', arabic: 'نستكمل الفحوصات السطحية.' }
    ],
    question2: {
      questionGerman: 'Ist die Korrektur oberflächlich?',
      questionArabic: 'هل التصحيح سطحي؟',
      answerGerman: 'Nein, sie ist tiefgreifend.',
      answerArabic: 'لا، إنه جذري.'
    }
  },
  {
    id: 288,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'ضروري لا غنى عنه',
    german2: 'verzichtsbar',
    arabic2: 'يمكن الاستغناء عنه',
    sentences1: [
      { german: 'Unverzichtbare Daten.', arabic: 'نحفظ البيانات الضرورية.' },
      { german: 'Der Schritt ist unverzichtbar.', arabic: 'الخطوة لا غنى عنها.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تحمي القواعد الأساسية النظام.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Schritt unverzichtbar?',
      questionArabic: 'هل هذه الخطوة ضرورية؟',
      answerGerman: 'Nein, der Zusatz ist verzichtsbar.',
      answerArabic: 'لا، الإضافة يمكن الاستغناء عنها.'
    },
    sentences2: [
      { german: 'Verzichtsbare Details.', arabic: 'نحذف التفاصيل القابلة للاستغناء.' },
      { german: 'Die Kopie war verzichtsbar.', arabic: 'كان الاستغناء عن النسخة ممكناً.' },
      { german: 'Verzichtsbare Felder.', arabic: 'نبسط الحقول غير الأساسية.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz verzichtsbar?',
      questionArabic: 'هل يمكن الاستغناء عن الملاحظة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها ضرورية.'
    }
  },
  {
    id: 289,
    level: 'B1',
    german1: 'zukunftssicher',
    arabic1: 'مؤمَّن للمستقبل',
    german2: 'kurzlebig',
    arabic2: 'قصير العمر',
    sentences1: [
      { german: 'Zukunftssichere Pläne.', arabic: 'تتحمل الخطط المستقبلية التوسع.' },
      { german: 'Die Lösung ist zukunftssicher.', arabic: 'الحل مؤمَّن للمستقبل.' },
      { german: 'Zukunftssichere Netze.', arabic: 'تطيل الشبكات الحديثة العمر.' }
    ],
    question1: {
      questionGerman: 'Ist der Trend zukunftssicher?',
      questionArabic: 'هل الاتجاه مؤمَّن للمستقبل؟',
      answerGerman: 'Nein, dieser Effekt ist kurzlebig.',
      answerArabic: 'لا، هذا الأثر قصير العمر.'
    },
    sentences2: [
      { german: 'Kurzlebige Moden.', arabic: 'تتغير الصيحات قصيرة العمر بسرعة.' },
      { german: 'Der Boom war kurzlebig.', arabic: 'كان الرواج قصير العمر.' },
      { german: 'Kurzlebige Lösungen.', arabic: 'نستبدل الحلول قصيرة العمر.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme kurzlebig?',
      questionArabic: 'هل الإجراء قصير العمر؟',
      answerGerman: 'Nein, sie ist zukunftssicher.',
      answerArabic: 'لا، إنه مؤمَّن للمستقبل.'
    }
  },
  {
    id: 290,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'herkömmlich',
    arabic2: 'تقليدي / مألوف',
    sentences1: [
      { german: 'Wegweisende Ideen.', arabic: 'تغير الأفكار الرائدة الممارسات.' },
      { german: 'Der Ansatz ist wegweisend.', arabic: 'النهج رائد.' },
      { german: 'Wegweisende Studien.', arabic: 'توجه الدراسات الرائدة البحث.' }
    ],
    question1: {
      questionGerman: 'Ist die Methode wegweisend?',
      questionArabic: 'هل الطريقة رائدة؟',
      answerGerman: 'Nein, der Weg ist herkömmlich.',
      answerArabic: 'لا، المسار تقليدي.'
    },
    sentences2: [
      { german: 'Herkömmliche Formen.', arabic: 'تعمل الأشكال التقليدية بثبات.' },
      { german: 'Die Technik blieb herkömmlich.', arabic: 'بقيت التقنية مألوفة.' },
      { german: 'Herkömmliche Regeln.', arabic: 'نراجع القواعد التقليدية.' }
    ],
    question2: {
      questionGerman: 'Ist das System herkömmlich?',
      questionArabic: 'هل النظام تقليدي؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 291,
    level: 'B1',
    german1: 'unangebracht',
    arabic1: 'غير ملائم',
    german2: 'angebracht',
    arabic2: 'ملائم / مناسب',
    sentences1: [
      { german: 'Unangebrachte Bemerkungen.', arabic: 'تفسد الملاحظات غير الملائمة الحوار.' },
      { german: 'Der Ton war unangebracht.', arabic: 'كانت النبرة غير ملائمة.' },
      { german: 'Unangebrachte Eile.', arabic: 'تزيد العجلة غير الملائمة الأخطاء.' }
    ],
    question1: {
      questionGerman: 'War die Frage unangebracht?',
      questionArabic: 'هل كان السؤال غير ملائم؟',
      answerGerman: 'Nein, der Hinweis war angebracht.',
      answerArabic: 'لا، كان التنبيه ملائماً.'
    },
    sentences2: [
      { german: 'Angebrachte Kritik hilft.', arabic: 'يساعد النقد المناسب في التحسين.' },
      { german: 'Die Pause ist angebracht.', arabic: 'الاستراحة مناسبة.' },
      { german: 'Angebrachte Worte.', arabic: 'تخفف الكلمات المناسبة التوتر.' }
    ],
    question2: {
      questionGerman: 'Ist der Einwand angebracht?',
      questionArabic: 'هل الاعتراض ملائم؟',
      answerGerman: 'Nein, er ist unangebracht.',
      answerArabic: 'لا، إنه غير ملائم.'
    }
  },
  {
    id: 292,
    level: 'B1',
    german1: 'unbestritten',
    arabic1: 'لا خلاف عليه',
    german2: 'umstritten',
    arabic2: 'مثير للجدل',
    sentences1: [
      { german: 'Unbestrittene Fakten.', arabic: 'تدعم الوقائع المتفق عليها التقرير.' },
      { german: 'Der Erfolg ist unbestritten.', arabic: 'النجاح لا خلاف عليه.' },
      { german: 'Unbestrittene Werte.', arabic: 'تمنح القيم الثابتة وضوحاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Befund unbestritten?',
      questionArabic: 'هل النتيجة لا خلاف عليها؟',
      answerGerman: 'Nein, die Folge ist umstritten.',
      answerArabic: 'لا، النتيجة مثيرة للجدل.'
    },
    sentences2: [
      { german: 'Umstrittene Schritte.', arabic: 'تحتاج الخطوات المثيرة للجدل إلى نقاش.' },
      { german: 'Der Entwurf blieb umstritten.', arabic: 'بقيت المسودة مثيرة للجدل.' },
      { german: 'Umstrittene Regeln prüfen.', arabic: 'نفحص القواعد الخلافية.' }
    ],
    question2: {
      questionGerman: 'Ist die Regel umstritten?',
      questionArabic: 'هل القاعدة مثيرة للجدل؟',
      answerGerman: 'Nein, sie ist unbestritten.',
      answerArabic: 'لا، لا خلاف عليها.'
    }
  },
  {
    id: 293,
    level: 'B1',
    german1: 'unmissverständlich',
    arabic1: 'واضح لا لبس فيه',
    german2: 'missverständlich',
    arabic2: 'ملتبس / يسبب سوء فهم',
    sentences1: [
      { german: 'Unmissverständliche Regeln.', arabic: 'تمنع القواعد القاطعة الالتباس.' },
      { german: 'Die Antwort war unmissverständlich.', arabic: 'كان الجواب واضحاً لا لبس فيه.' },
      { german: 'Unmissverständliche Texte.', arabic: 'تسهل النصوص الدقيقة العمل.' }
    ],
    question1: {
      questionGerman: 'Ist die Anleitung unmissverständlich?',
      questionArabic: 'هل التعليمات لا لبس فيها؟',
      answerGerman: 'Nein, der Satz ist missverständlich.',
      answerArabic: 'لا، الجملة تسبب سوء فهم.'
    },
    sentences2: [
      { german: 'Missverständliche Begriffe.', arabic: 'نستبدل المصطلحات الملتبسة.' },
      { german: 'Die Formulierung war missverständlich.', arabic: 'كانت الصياغة ملتبسة.' },
      { german: 'Missverständliche Hinweise.', arabic: 'نوضح الإرشادات الملتبسة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis missverständlich?',
      questionArabic: 'هل التنبيه ملتبس؟',
      answerGerman: 'Nein, er ist unmissverständlich.',
      answerArabic: 'لا، إنه واضح لا لبس فيه.'
    }
  },
  {
    id: 294,
    level: 'B1',
    german1: 'verantwortungsfähig',
    arabic1: 'أهل لتحمل المسؤولية',
    german2: 'unmündig',
    arabic2: 'قاصر / غير مؤهل قانونياً',
    sentences1: [
      { german: 'Verantwortungsfähige Teams.', arabic: 'تتخذ الفرق المؤهلة قرارات دقيقة.' },
      { german: 'Sie handelt verantwortungsfähig.', arabic: 'تتصرف بأهلية ومسؤولية.' },
      { german: 'Verantwortungsfähige Rollen.', arabic: 'توضح الأدوار الواضحة الالتزام.' }
    ],
    question1: {
      questionGerman: 'Ist die Vertretung verantwortungsfähig?',
      questionArabic: 'هل التمثيل أهل للمسؤولية؟',
      answerGerman: 'Nein, in diesem Fall gilt die Person als unmündig.',
      answerArabic: 'لا، يُعد الشخص في هذه الحالة غير مؤهل قانونياً.'
    },
    sentences2: [
      { german: 'Schutz für Unmündige.', arabic: 'توفر القوانين حماية للقُصّر.' },
      { german: 'Die Vollmacht greift nicht bei Unmündigen.', arabic: 'لا تنطبق الوكالة على غير المؤهلين قانونياً.' },
      { german: 'Klare Regeln sichern Vertretung.', arabic: 'تضمن القواعد الواضحة حسن التمثيل.' }
    ],
    question2: {
      questionGerman: 'Gilt die Regel für Unmündige?',
      questionArabic: 'هل تسري القاعدة على القُصّر؟',
      answerGerman: 'Nein, sie setzt verantwortungsfähiges Handeln voraus.',
      answerArabic: 'لا، تفترض تصرفاً أهلاً للمسؤولية.'
    }
  },
  {
    id: 295,
    level: 'B1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'unüberzeugend',
    arabic2: 'غير مقنع',
    sentences1: [
      { german: 'Überzeugende Argumente.', arabic: 'تدعم الحجج المقنعة الخطة.' },
      { german: 'Der Vortrag war überzeugend.', arabic: 'كان العرض مقنعاً.' },
      { german: 'Überzeugende Fakten.', arabic: 'توضح الوقائع المقنعة الصورة.' }
    ],
    question1: {
      questionGerman: 'Ist die Begründung überzeugend?',
      questionArabic: 'هل التعليل مقنع؟',
      answerGerman: 'Nein, der Schluss ist unüberzeugend.',
      answerArabic: 'لا، الاستنتاج غير مقنع.'
    },
    sentences2: [
      { german: 'Unüberzeugende Antworten.', arabic: 'تثير الإجابات غير المقنعة أسئلة.' },
      { german: 'Die Darstellung blieb unüberzeugend.', arabic: 'بقي العرض غير مقنع.' },
      { german: 'Unüberzeugende Daten prüfen.', arabic: 'نراجع البيانات غير المقنعة.' }
    ],
    question2: {
      questionGerman: 'Ist die Erklärung unüberzeugend?',
      questionArabic: 'هل التفسير غير مقنع؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 296,
    level: 'B1',
    german1: 'unerschütterlich',
    arabic1: 'راسخ',
    german2: 'unsicher',
    arabic2: 'متزعزع / غير مؤكد',
    sentences1: [
      { german: 'Unerschütterliches Vertrauen.', arabic: 'تمنح الثقة الراسخة استقراراً.' },
      { german: 'Die Haltung ist unerschütterlich.', arabic: 'الموقف راسخ.' },
      { german: 'Unerschütterliche Ziele.', arabic: 'تساعد الأهداف الثابتة على الإنجاز.' }
    ],
    question1: {
      questionGerman: 'Ist der Kurs unerschütterlich?',
      questionArabic: 'هل المسار راسخ؟',
      answerGerman: 'Nein, die Lage ist noch unsicher.',
      answerArabic: 'لا، الوضع لا يزال غير مؤكد.'
    },
    sentences2: [
      { german: 'Unsichere Daten prüfen.', arabic: 'نفحص البيانات غير المؤكدة.' },
      { german: 'Der Start war unsicher.', arabic: 'كانت البداية غير مؤكدة.' },
      { german: 'Unsichere Wege meiden.', arabic: 'نتجنب المسارات غير المؤكدة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Prognose unsicher?',
      questionArabic: 'هل تبقى التوقعات غير مؤكدة؟',
      answerGerman: 'Nein, die Basis ist unerschütterlich.',
      answerArabic: 'لا، الأساس راسخ.'
    }
  },
  {
    id: 297,
    level: 'B1',
    german1: 'zukunftssicher',
    arabic1: 'مؤمَّن للمستقبل',
    german2: 'überholt',
    arabic2: 'متجاوز',
    sentences1: [
      { german: 'Zukunftssichere Netze.', arabic: 'تتحمل الشبكات المستقبلية النمو.' },
      { german: 'Die Technik ist zukunftssicher.', arabic: 'التقنية مؤمَّنة للمستقبل.' },
      { german: 'Zukunftssichere Standards.', arabic: 'تطيل المعايير الحديثة العمر.' }
    ],
    question1: {
      questionGerman: 'Ist die Lösung zukunftssicher?',
      questionArabic: 'هل الحل مؤمَّن للمستقبل؟',
      answerGerman: 'Nein, diese Form ist überholt.',
      answerArabic: 'لا، هذا الشكل متجاوز.'
    },
    sentences2: [
      { german: 'Überholte Regeln ändern.', arabic: 'نغير القواعد المتجاوزة.' },
      { german: 'Der Ablauf wirkte überholt.', arabic: 'بدا الإجراء متجاوزاً.' },
      { german: 'Überholte Modelle ersetzen.', arabic: 'نستبدل الطرازات القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan überholt?',
      questionArabic: 'هل عفا الزمن على الخطة؟',
      answerGerman: 'Nein, er ist zukunftssicher.',
      answerArabic: 'لا، إنها مؤمَّنة للمستقبل.'
    }
  },
  {
    id: 298,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'لا غنى عنه',
    german2: 'überflüssig',
    arabic2: 'زائد عن الحاجة',
    sentences1: [
      { german: 'Unverzichtbare Daten.', arabic: 'نحمي البيانات الأساسية.' },
      { german: 'Die Prüfung ist unverzichtbar.', arabic: 'الفحص لا غنى عنه.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تمنع القواعد الأساسية الأخطاء.' }
    ],
    question1: {
      questionGerman: 'Ist der Schritt unverzichtbar?',
      questionArabic: 'هل الخطوة لا غنى عنها؟',
      answerGerman: 'Nein, die Kopie ist überflüssig.',
      answerArabic: 'لا، النسخة زائدة عن الحاجة.'
    },
    sentences2: [
      { german: 'Überflüssige Schritte streichen.', arabic: 'نحذف الخطوات الزائدة.' },
      { german: 'Der Zusatz war überflüssig.', arabic: 'كانت الإضافة زائدة عن الحاجة.' },
      { german: 'Überflüssige Felder kürzen.', arabic: 'نختصر الحقول الزائدة.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz überflüssig?',
      questionArabic: 'هل الملاحظة زائدة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها لا غنى عنها.'
    }
  },
  {
    id: 299,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'rückständig',
    arabic2: 'متخلف',
    sentences1: [
      { german: 'Wegweisende Ideen.', arabic: 'تطبع الأفكار الرائدة المستقبل.' },
      { german: 'Die Studie ist wegweisend.', arabic: 'الدراسة رائدة.' },
      { german: 'Wegweisende Schritte.', arabic: 'تفتح الخطوات الرائدة آفاقاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Ansatz wegweisend?',
      questionArabic: 'هل النهج رائد؟',
      answerGerman: 'Nein, die Methode ist rückständig.',
      answerArabic: 'لا، هذه الطريقة متخلفة.'
    },
    sentences2: [
      { german: 'Rückständige Technik bremst.', arabic: 'تعيق التقنية المتخلفة النمو.' },
      { german: 'Die Regeln wirkten rückständig.', arabic: 'بدت القواعد متخلفة.' },
      { german: 'Rückständige Prozesse ändern.', arabic: 'نغير العمليات المتخلفة.' }
    ],
    question2: {
      questionGerman: 'Ist das System rückständig?',
      questionArabic: 'هل النظام متخلف؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 300,
    level: 'B1',
    german1: 'zielgerichtet',
    arabic1: 'موجَّه نحو الهدف',
    german2: 'unstrukturiert',
    arabic2: 'غير منظم / عشوائي',
    sentences1: [
      { german: 'Zielgerichtete Übung.', arabic: 'يساعد التدريب الموجَّه على التقدم.' },
      { german: 'Das Team arbeitet zielgerichtet.', arabic: 'يعمل الفريق بتوجيه واضح.' },
      { german: 'Zielgerichtete Fragen.', arabic: 'توفر الأسئلة الموجهة الوقت.' }
    ],
    question1: {
      questionGerman: 'Verläuft die Suche zielgerichtet?',
      questionArabic: 'هل يسير البحث بتوجيه؟',
      answerGerman: 'Nein, die Notizen sind unstrukturiert.',
      answerArabic: 'لا، الملاحظات غير منظمة.'
    },
    sentences2: [
      { german: 'Unstrukturierte Texte.', arabic: 'تصعّب النصوص غير المنظمة القراءة.' },
      { german: 'Die Runde wirkte unstrukturiert.', arabic: 'بدت الجلسة غير منظمة.' },
      { german: 'Unstrukturierte Daten ordnen.', arabic: 'ننظم البيانات العشوائية.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf unstrukturiert?',
      questionArabic: 'هل السير غير منظم؟',
      answerGerman: 'Nein, er ist zielgerichtet.',
      answerArabic: 'لا، إنه موجَّه نحو الهدف.'
    }
  }
  ,
  {
    id: 301,
    level: 'B1',
    german1: 'zukunftsträchtig',
    arabic1: 'واعد مستقبلياً',
    german2: 'ausgereizt',
    arabic2: 'مستنفد الإمكانات',
    sentences1: [
      { german: 'Zukunftsträchtige Märkte.', arabic: 'تستقطب الأسواق الواعدة استثمارات طويلة الأمد.' },
      { german: 'Der Ansatz ist zukunftsträchtig.', arabic: 'النهج واعد مستقبلياً.' },
      { german: 'Zukunftsträchtige Projekte.', arabic: 'تدعم المشاريع الواعدة النمو.' }
    ],
    question1: {
      questionGerman: 'Ist das Feld zukunftsträchtig?',
      questionArabic: 'هل المجال واعد؟',
      answerGerman: 'Nein, dieses Modell ist ausgereizt.',
      answerArabic: 'لا، لقد استُنفدت إمكانات هذا النموذج.'
    },
    sentences2: [
      { german: 'Ausgereizte Systeme bremsen.', arabic: 'تعيق الأنظمة المستنفدة التوسع.' },
      { german: 'Die Kapazität war ausgereizt.', arabic: 'كانت السعة مستنفدة بالكامل.' },
      { german: 'Ausgereizte Grenzen prüfen.', arabic: 'نراجع الحدود القصوى للقدرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Reserve ausgereizt?',
      questionArabic: 'هل استُنفد الاحتياطي؟',
      answerGerman: 'Nein, der Bereich ist noch zukunftsträchtig.',
      answerArabic: 'لا، المجال لا يزال واعداً.'
    }
  },
  {
    id: 302,
    level: 'B1',
    german1: 'unerschöpflich',
    arabic1: 'لا ينضب',
    german2: 'begrenzt',
    arabic2: 'محدود',
    sentences1: [
      { german: 'Unerschöpfliche Quellen.', arabic: 'تغذي المصادر الغنية البحث المستمر.' },
      { german: 'Die Geduld wirkte unerschöpflich.', arabic: 'بدا الصبر لا ينضب.' },
      { german: 'Unerschöpfliche Ideen.', arabic: 'تثري الأفكار المتجددة الفريق.' }
    ],
    question1: {
      questionGerman: 'Ist der Vorrat unerschöpflich?',
      questionArabic: 'هل المخزون لا ينضب؟',
      answerGerman: 'Nein, das Budget ist begrenzt.',
      answerArabic: 'لا، الميزانية محدودة.'
    },
    sentences2: [
      { german: 'Begrenzte Mittel planen.', arabic: 'نخطط في حدود الموارد المحدودة.' },
      { german: 'Die Zeit bleibt begrenzt.', arabic: 'يبقى الوقت محدوداً.' },
      { german: 'Begrenzte Rechte schützen.', arabic: 'تحمي الصلاحيات المحدودة النظام.' }
    ],
    question2: {
      questionGerman: 'Ist die Reichweite begrenzt?',
      questionArabic: 'هل النطاق محدود؟',
      answerGerman: 'Nein, die Wirkung ist unerschöpflich.',
      answerArabic: 'لا، الأثر لا ينضب.'
    }
  },
  {
    id: 303,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'konventionell',
    arabic2: 'تقليدي',
    sentences1: [
      { german: 'Wegweisende Ideen prägen.', arabic: 'تطبع الأفكار الرائدة المستقبل.' },
      { german: 'Die Studie ist wegweisend.', arabic: 'الدراسة رائدة.' },
      { german: 'Wegweisende Entscheidungen.', arabic: 'تفتح القرارات الرائدة آفاقاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Ansatz wegweisend?',
      questionArabic: 'هل النهج رائد؟',
      answerGerman: 'Nein, die Lösung ist konventionell.',
      answerArabic: 'لا، الحل تقليدي.'
    },
    sentences2: [
      { german: 'Konventionelle Wege helfen.', arabic: 'تعمل المسارات التقليدية بثبات.' },
      { german: 'Der Stil blieb konventionell.', arabic: 'بقي الأسلوب تقليدياً.' },
      { german: 'Konventionelle Regeln prüfen.', arabic: 'نراجع القواعد التقليدية.' }
    ],
    question2: {
      questionGerman: 'Ist das Modell konventionell?',
      questionArabic: 'هل النموذج تقليدي؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 304,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'لا غنى عنه',
    german2: 'ersetzbar',
    arabic2: 'قابل للاستبدال',
    sentences1: [
      { german: 'Unverzichtbare Daten sichern.', arabic: 'نحفظ البيانات التي لا غنى عنها.' },
      { german: 'Die Prüfung ist unverzichtbar.', arabic: 'الفحص لا غنى عنه.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تحمي القواعد الأساسية النظام.' }
    ],
    question1: {
      questionGerman: 'Ist diese Rolle unverzichtbar?',
      questionArabic: 'هل هذا الدور لا غنى عنه؟',
      answerGerman: 'Nein, das Bauteil ist ersetzbar.',
      answerArabic: 'لا، المكوّن قابل للاستبدال.'
    },
    sentences2: [
      { german: 'Ersetzbare Teile sparen.', arabic: 'توفر الأجزاء القابلة للاستبدال الوقت.' },
      { german: 'Die Hülle wirkt ersetzbar.', arabic: 'يبدو الغلاف قابلاً للاستبدال.' },
      { german: 'Ersetzbare Formen helfen.', arabic: 'تسهل الأشكال المتبادلة الصيانة.' }
    ],
    question2: {
      questionGerman: 'Ist der Sensor ersetzbar?',
      questionArabic: 'هل المستشعر قابل للاستبدال؟',
      answerGerman: 'Ja, im Gegensatz zum Kern.',
      answerArabic: 'نعم، على عكس النواة الأساسية.'
    }
  },
  {
    id: 305,
    level: 'B1',
    german1: 'tiefgreifend',
    arabic1: 'عميق الجذور',
    german2: 'flüchtig',
    arabic2: 'عابر / زائل',
    sentences1: [
      { german: 'Tiefgreifende Reformen wirken.', arabic: 'تحدث الإصلاحات الجذرية أثراً دائماً.' },
      { german: 'Die Änderung ist tiefgreifend.', arabic: 'التغيير عميق الجذور.' },
      { german: 'Tiefgreifende Analysen helfen.', arabic: 'تساعد التحليلات العميقة في الفهم.' }
    ],
    question1: {
      questionGerman: 'Ist der Wandel tiefgreifend?',
      questionArabic: 'هل التحول جذري؟',
      answerGerman: 'Nein, der Effekt ist flüchtig.',
      answerArabic: 'لا، الأثر عابر.'
    },
    sentences2: [
      { german: 'Flüchtige Eindrücke täuschen.', arabic: 'قد تخدع الانطباعات العابرة أحياناً.' },
      { german: 'Die Spur blieb flüchtig.', arabic: 'بقي الأثر زائلاً.' },
      { german: 'Flüchtige Kontakte prüfen.', arabic: 'نراجع الاتصالات العابرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Wirkung flüchtig?',
      questionArabic: 'هل التأثير عابر؟',
      answerGerman: 'Nein, sie ist tiefgreifend.',
      answerArabic: 'لا، إنه عميق الجذور.'
    }
  },
  {
    id: 306,
    level: 'B1',
    german1: 'unmissverständlich',
    arabic1: 'قاطع لا لبس فيه',
    german2: 'mehrdeutig',
    arabic2: 'متعدد المعاني',
    sentences1: [
      { german: 'Unmissverständliche Regeln.', arabic: 'تمنع القواعد القاطعة الالتباس.' },
      { german: 'Die Ansage war unmissverständlich.', arabic: 'كان التنبيه لا لبس فيه.' },
      { german: 'Unmissverständliche Texte.', arabic: 'تسهل النصوص الدقيقة التنفيذ.' }
    ],
    question1: {
      questionGerman: 'Ist die Klausel unmissverständlich?',
      questionArabic: 'هل البند قاطع؟',
      answerGerman: 'Nein, der Begriff ist mehrdeutig.',
      answerArabic: 'لا، المصطلح متعدد المعاني.'
    },
    sentences2: [
      { german: 'Mehrdeutige Angaben klären.', arabic: 'نوضح البيانات متعددة المعاني.' },
      { german: 'Der Satz klang mehrdeutig.', arabic: 'بدت الجملة متعددة المعاني.' },
      { german: 'Mehrdeutige Hinweise meiden.', arabic: 'نتجنب الإرشادات الملتبسة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis mehrdeutig?',
      questionArabic: 'هل التنبيه متعدد المعاني؟',
      answerGerman: 'Nein, er ist unmissverständlich.',
      answerArabic: 'لا، إنه لا لبس فيه.'
    }
  },
  {
    id: 307,
    level: 'B1',
    german1: 'verhältnismäßig',
    arabic1: 'متناسب',
    german2: 'maßlos',
    arabic2: 'مفرط / بلا حدود',
    sentences1: [
      { german: 'Verhältnismäßige Schritte.', arabic: 'تتجنب الخطوات المتناسبة التصعيد.' },
      { german: 'Der Aufwand ist verhältnismäßig.', arabic: 'الجهد متناسب.' },
      { german: 'Verhältnismäßige Regeln.', arabic: 'تحافظ القواعد المتناسبة على التوازن.' }
    ],
    question1: {
      questionGerman: 'Ist die Forderung verhältnismäßig?',
      questionArabic: 'هل المطلب متناسب؟',
      answerGerman: 'Nein, die Reaktion war maßlos.',
      answerArabic: 'لا، كان رد الفعل مفرطاً.'
    },
    sentences2: [
      { german: 'Maßlose Kosten schaden.', arabic: 'تضر التكاليف المفرطة بالميزانية.' },
      { german: 'Die Kritik wirkte maßlos.', arabic: 'بدا النقد مفرطاً.' },
      { german: 'Maßlose Eingriffe prüfen.', arabic: 'نراجع التدخلات غير المنضبطة.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme maßlos?',
      questionArabic: 'هل الإجراء مفرط؟',
      answerGerman: 'Nein, sie ist verhältnismäßig.',
      answerArabic: 'لا، إنه متناسب.'
    }
  },
  {
    id: 308,
    level: 'B1',
    german1: 'übertragbar',
    arabic1: 'قابل للتطبيق',
    german2: 'ortsgebunden',
    arabic2: 'مرتبط بالمكان',
    sentences1: [
      { german: 'Übertragbare Konzepte sparen.', arabic: 'توفر المفاهيم القابلة للتطبيق الوقت.' },
      { german: 'Die Methode ist übertragbar.', arabic: 'الطريقة قابلة للتطبيق في مجالات أخرى.' },
      { german: 'Übertragbare Muster helfen.', arabic: 'تساعد الأنماط القابلة للنقل الفرق.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf übertragbar?',
      questionArabic: 'هل الإجراء قابل للنقل؟',
      answerGerman: 'Nein, dieser Dienst ist ortsgebunden.',
      answerArabic: 'لا، هذه الخدمة مرتبطة بالمكان.'
    },
    sentences2: [
      { german: 'Ortsgebundene Regeln gelten.', arabic: 'تسري القواعد المرتبطة بالمكان هنا.' },
      { german: 'Die Arbeit blieb ortsgebunden.', arabic: 'بقي العمل مرتبطاً بالموقع.' },
      { german: 'Ortsgebundene Daten prüfen.', arabic: 'نفحص البيانات المحلية.' }
    ],
    question2: {
      questionGerman: 'Ist die Nutzung ortsgebunden?',
      questionArabic: 'هل الاستخدام مرتبط بالمكان؟',
      answerGerman: 'Nein, sie ist übertragbar.',
      answerArabic: 'لا، إنه قابل للتطبيق.'
    }
  },
  {
    id: 309,
    level: 'B1',
    german1: 'unausweichlich',
    arabic1: 'حتمي لا مفر منه',
    german2: 'abwendbar',
    arabic2: 'يمكن تفاديه',
    sentences1: [
      { german: 'Unausweichliche Folgen planen.', arabic: 'نأخذ الآثار الحتمية في الحسبان.' },
      { german: 'Der Schritt war unausweichlich.', arabic: 'كانت الخطوة لا مفر منها.' },
      { german: 'Unausweichliche Änderungen.', arabic: 'تتطلب التعديلات الحتمية تنسيقاً.' }
    ],
    question1: {
      questionGerman: 'War der Ausfall unausweichlich?',
      questionArabic: 'هل كان الانقطاع لا مفر منه؟',
      answerGerman: 'Nein, der Schaden war abwendbar.',
      answerArabic: 'لا، كان يمكن تفادي الضرر.'
    },
    sentences2: [
      { german: 'Abwendbare Risiken senken.', arabic: 'نخفض المخاطر التي يمكن تفاديها.' },
      { german: 'Die Krise war abwendbar.', arabic: 'كان يمكن تفادي الأزمة.' },
      { german: 'Abwendbare Fehler prüfen.', arabic: 'نفحص الأخطاء القابلة للتفادي.' }
    ],
    question2: {
      questionGerman: 'Ist die Folge abwendbar?',
      questionArabic: 'هل يمكن تفادي النتيجة؟',
      answerGerman: 'Ja, durch rechtzeitige Prüfung.',
      answerArabic: 'نعم، بالفحص المبكر.'
    }
  },
  {
    id: 310,
    level: 'B1',
    german1: 'folgenreich',
    arabic1: 'ذو عواقب كبيرة',
    german2: 'harmlos',
    arabic2: 'غير ضار / بسيط',
    sentences1: [
      { german: 'Folgenreiche Schritte prüfen.', arabic: 'نفحص الخطوات ذات العواقب الكبيرة.' },
      { german: 'Die Entscheidung war folgenreich.', arabic: 'كان القرار ذا عواقب كبيرة.' },
      { german: 'Folgenreiche Fehler meiden.', arabic: 'نتجنب الأخطاء ذات العواقب الكبيرة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Eingriff folgenreich?',
      questionArabic: 'هل هذا التدخل ذو عواقب كبيرة؟',
      answerGerman: 'Nein, die Störung ist harmlos.',
      answerArabic: 'لا، الخلل بسيط وغير ضار.'
    },
    sentences2: [
      { german: 'Harmlose Hinweise stören nicht.', arabic: 'لا تزعج التنبيهات البسيطة العمل.' },
      { german: 'Der Fehler blieb harmlos.', arabic: 'بقي الخطأ غير ضار.' },
      { german: 'Harmlose Tests laufen zuerst.', arabic: 'تُجرى الاختبارات البسيطة أولاً.' }
    ],
    question2: {
      questionGerman: 'Ist die Abweichung harmlos?',
      questionArabic: 'هل الانحراف غير ضار؟',
      answerGerman: 'Nein, sie ist folgenreich.',
      answerArabic: 'لا، إنه ذو عواقب كبيرة.'
    }
  },
  {
    id: 311,
    level: 'B1',
    german1: 'uneingeschränkt',
    arabic1: 'غير مشروط',
    german2: 'bedingt',
    arabic2: 'مشروط',
    sentences1: [
      { german: 'Uneingeschränkte Freigabe.', arabic: 'نمنح صلاحية غير مشروطة بعد الفحص.' },
      { german: 'Der Zugang gilt uneingeschränkt.', arabic: 'يسري الوصول من دون قيود.' },
      { german: 'Uneingeschränktes Vertrauen.', arabic: 'تسهل الثقة الكاملة التعاون.' }
    ],
    question1: {
      questionGerman: 'Ist die Zusage uneingeschränkt?',
      questionArabic: 'هل التعهد غير مشروط؟',
      answerGerman: 'Nein, die Gültigkeit ist bedingt.',
      answerArabic: 'لا، الصلاحية مشروطة.'
    },
    sentences2: [
      { german: 'Bedingte Freigaben prüfen.', arabic: 'نفحص الموافقات المشروطة.' },
      { german: 'Der Erfolg bleibt bedingt.', arabic: 'يبقى النجاح مشروطاً بالالتزام.' },
      { german: 'Bedingte Werte markieren.', arabic: 'نميز القيم المشروطة.' }
    ],
    question2: {
      questionGerman: 'Ist die Regel bedingt?',
      questionArabic: 'هل القاعدة مشروطة؟',
      answerGerman: 'Nein, sie gilt uneingeschränkt.',
      answerArabic: 'لا، تسري من دون قيود.'
    }
  },
  {
    id: 312,
    level: 'B1',
    german1: 'allgemeingültig',
    arabic1: 'عام التطبيق',
    german2: 'ausnahmsweise',
    arabic2: 'استثنائياً',
    sentences1: [
      { german: 'Allgemeingültige Regeln.', arabic: 'تسهل القواعد العامة الفهم.' },
      { german: 'Das Prinzip ist allgemeingültig.', arabic: 'المبدأ عام التطبيق.' },
      { german: 'Allgemeingültige Werte.', arabic: 'تجمع القيم المشتركة الأطراف.' }
    ],
    question1: {
      questionGerman: 'Ist diese Ausnahme allgemeingültig?',
      questionArabic: 'هل هذا الاستثناء عام؟',
      answerGerman: 'Nein, die Regel gilt ausnahmsweise.',
      answerArabic: 'لا، تسري القاعدة استثنائياً.'
    },
    sentences2: [
      { german: 'Ausnahmsweise offene Türen.', arabic: 'تُفتح الأبواب استثنائياً عند الحاجة.' },
      { german: 'Der Termin fiel ausnahmsweise.', arabic: 'جاء الموعد استثنائياً في المساء.' },
      { german: 'Ausnahmsweise Fristen prüfen.', arabic: 'نراجع المهل الاستثنائية.' }
    ],
    question2: {
      questionGerman: 'Gilt der Schritt ausnahmsweise?',
      questionArabic: 'هل الخطوة استثنائية؟',
      answerGerman: 'Nein, sie ist allgemeingültig.',
      answerArabic: 'لا، إنها عامة التطبيق.'
    }
  },
  {
    id: 313,
    level: 'B1',
    german1: 'grundlegend',
    arabic1: 'أساسي',
    german2: 'ergänzend',
    arabic2: 'تكميلي',
    sentences1: [
      { german: 'Grundlegende Kenntnisse.', arabic: 'تمنح المعارف الأساسية ثقة.' },
      { german: 'Die Frage ist grundlegend.', arabic: 'السؤال جوهري.' },
      { german: 'Grundlegende Regeln sichern.', arabic: 'تضمن القواعد الأساسية الجودة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Teil grundlegend?',
      questionArabic: 'هل هذا الجزء أساسي؟',
      answerGerman: 'Nein, der Anhang ist ergänzend.',
      answerArabic: 'لا، الملحق تكميلي.'
    },
    sentences2: [
      { german: 'Ergänzende Quellen vertiefen.', arabic: 'تعمّق المصادر التكميلية الفهم.' },
      { german: 'Der Kurs wirkt ergänzend.', arabic: 'تبدو الدورة تكميلية.' },
      { german: 'Ergänzende Tests helfen.', arabic: 'تساعد الاختبارات التكميلية المتعلمين.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz ergänzend?',
      questionArabic: 'هل الملاحظة تكميلية؟',
      answerGerman: 'Nein, sie ist grundlegend.',
      answerArabic: 'لا، إنها أساسية.'
    }
  },
  {
    id: 314,
    level: 'B1',
    german1: 'umfassend',
    arabic1: 'شامل',
    german2: 'selektiv',
    arabic2: 'انتقائي',
    sentences1: [
      { german: 'Umfassende Berichte klären.', arabic: 'توضح التقارير الشاملة الصورة.' },
      { german: 'Die Prüfung war umfassend.', arabic: 'كان الفحص شاملاً.' },
      { german: 'Umfassende Hilfe sichert.', arabic: 'يضمن الدعم الشامل الاستقرار.' }
    ],
    question1: {
      questionGerman: 'Ist die Auswahl umfassend?',
      questionArabic: 'هل الاختيار شامل؟',
      answerGerman: 'Nein, die Prüfung ist selektiv.',
      answerArabic: 'لا، الفحص انتقائي.'
    },
    sentences2: [
      { german: 'Selektive Daten prüfen.', arabic: 'نفحص البيانات المنتقاة.' },
      { german: 'Der Blick blieb selektiv.', arabic: 'بقيت النظرة انتقائية.' },
      { german: 'Selektive Filter sparen.', arabic: 'توفر المرشحات الانتقائية الوقت.' }
    ],
    question2: {
      questionGerman: 'Ist die Liste selektiv?',
      questionArabic: 'هل القائمة انتقائية؟',
      answerGerman: 'Nein, sie ist umfassend.',
      answerArabic: 'لا، إنها شاملة.'
    }
  },
  {
    id: 315,
    level: 'B1',
    german1: 'zielstrebig',
    arabic1: 'عازم على الهدف',
    german2: 'sprunghaft',
    arabic2: 'متقلب / متذبذب',
    sentences1: [
      { german: 'Zielstrebige Teams lösen.', arabic: 'تحل الفرق العازمة المشكلات بسرعة.' },
      { german: 'Sie arbeitete zielstrebig.', arabic: 'عملت بعزيمة نحو الهدف.' },
      { german: 'Zielstrebige Planung hilft.', arabic: 'يساعد التخطيط الحازم في الإنجاز.' }
    ],
    question1: {
      questionGerman: 'Verläuft der Kurs zielstrebig?',
      questionArabic: 'هل يسير المسار بعزيمة؟',
      answerGerman: 'Nein, die Werte sind sprunghaft.',
      answerArabic: 'لا، القيم متذبذبة.'
    },
    sentences2: [
      { german: 'Sprunghafte Änderungen stören.', arabic: 'تربك التغييرات المتقلبة الخطة.' },
      { german: 'Die Nachfrage wirkte sprunghaft.', arabic: 'بدا الطلب متذبذباً.' },
      { german: 'Sprunghafte Kurven prüfen.', arabic: 'نراجع المنحنيات المتقلبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Kurve sprunghaft?',
      questionArabic: 'هل يبقى المنحنى متذبذباً؟',
      answerGerman: 'Nein, sie wird zielstrebig geglättet.',
      answerArabic: 'لا، يُضبط باتجاه واضح.'
    }
  },
  {
    id: 316,
    level: 'B1',
    german1: 'überzeugungskräftig',
    arabic1: 'مقنع بقوة',
    german2: 'unbegründet',
    arabic2: 'بلا مسوغ / غير مبرر',
    sentences1: [
      { german: 'Überzeugungskräftige Daten.', arabic: 'تقنع البيانات القوية اللجنة.' },
      { german: 'Die Rede war überzeugungskräftig.', arabic: 'كان الخطاب مقنعاً للغاية.' },
      { german: 'Überzeugungskräftige Argumente.', arabic: 'تدعم الحجج القوية القرار.' }
    ],
    question1: {
      questionGerman: 'Ist der Einwand überzeugungskräftig?',
      questionArabic: 'هل الاعتراض مقنع؟',
      answerGerman: 'Nein, die Sorge ist unbegründet.',
      answerArabic: 'لا، القلق غير مبرر.'
    },
    sentences2: [
      { german: 'Unbegründete Zweifel klären.', arabic: 'نبدد الشكوك غير المبررة.' },
      { german: 'Der Verdacht war unbegründet.', arabic: 'كان الاشتباه بلا مسوغ.' },
      { german: 'Unbegründete Schritte meiden.', arabic: 'نتجنب الخطوات غير المبررة.' }
    ],
    question2: {
      questionGerman: 'Ist die Warnung unbegründet?',
      questionArabic: 'هل التحذير غير مبرر؟',
      answerGerman: 'Nein, sie ist überzeugungskräftig.',
      answerArabic: 'لا، إنه مقنع بقوة.'
    }
  },
  {
    id: 317,
    level: 'B1',
    german1: 'wettbewerbsfähig',
    arabic1: 'قادر على المنافسة',
    german2: 'monopolartig',
    arabic2: 'احتكاري',
    sentences1: [
      { german: 'Wettbewerbsfähige Preise.', arabic: 'تجذب الأسعار التنافسية العملاء.' },
      { german: 'Das Produkt ist wettbewerbsfähig.', arabic: 'المنتج قادر على المنافسة.' },
      { german: 'Wettbewerbsfähige Qualität.', arabic: 'تضمن الجودة التنافسية البقاء.' }
    ],
    question1: {
      questionGerman: 'Ist der Markt wettbewerbsfähig?',
      questionArabic: 'هل السوق تنافسي؟',
      answerGerman: 'Nein, die Struktur wirkt monopolartig.',
      answerArabic: 'لا، تبدو البنية احتكارية.'
    },
    sentences2: [
      { german: 'Monopolartige Preise prüfen.', arabic: 'تراجع الهيئات الأسعار الاحتكارية.' },
      { german: 'Die Lage blieb monopolartig.', arabic: 'بقي الوضع احتكارياً.' },
      { german: 'Monopolartige Märkte öffnen.', arabic: 'تفتح القواعد المنافسة أمام الجميع.' }
    ],
    question2: {
      questionGerman: 'Ist das Angebot monopolartig?',
      questionArabic: 'هل العرض احتكاري؟',
      answerGerman: 'Nein, es ist wettbewerbsfähig.',
      answerArabic: 'لا، إنه قادر على المنافسة.'
    }
  },
  {
    id: 318,
    level: 'B1',
    german1: 'unangefochten',
    arabic1: 'بلا منازع',
    german2: 'umstritten',
    arabic2: 'مثير للجدل',
    sentences1: [
      { german: 'Unangefochtene Standards.', arabic: 'تسهل المعايير الراسخة التكامل.' },
      { german: 'Die Führung ist unangefochten.', arabic: 'القيادة بلا منازع.' },
      { german: 'Unangefochtene Werte.', arabic: 'تمنح القيم الثابتة استقراراً.' }
    ],
    question1: {
      questionGerman: 'Ist die Position unangefochten?',
      questionArabic: 'هل الموقف بلا منازع؟',
      answerGerman: 'Nein, die Regel ist umstritten.',
      answerArabic: 'لا، القاعدة مثيرة للجدل.'
    },
    sentences2: [
      { german: 'Umstrittene Schritte prüfen.', arabic: 'نفحص الخطوات المثيرة للجدل.' },
      { german: 'Der Entwurf blieb umstritten.', arabic: 'بقيت المسودة مثيرة للجدل.' },
      { german: 'Umstrittene Themen klären.', arabic: 'نوضح الموضوعات الخلافية.' }
    ],
    question2: {
      questionGerman: 'Ist die Entscheidung umstritten?',
      questionArabic: 'هل القرار مثير للجدل؟',
      answerGerman: 'Nein, sie ist unangefochten.',
      answerArabic: 'لا، إنه بلا منازع.'
    }
  },
  {
    id: 319,
    level: 'B1',
    german1: 'unwiderlegbar',
    arabic1: 'لا يُدحض',
    german2: 'strittig',
    arabic2: 'خلافي',
    sentences1: [
      { german: 'Unwiderlegbare Beweise.', arabic: 'تحسم الأدلة التي لا تُدحض القضية.' },
      { german: 'Der Befund ist unwiderlegbar.', arabic: 'النتيجة لا تُدحض.' },
      { german: 'Unwiderlegbare Fakten.', arabic: 'تمنح الوقائع الدامغة يقيناً.' }
    ],
    question1: {
      questionGerman: 'Ist der Beweis unwiderlegbar?',
      questionArabic: 'هل الدليل لا يُدحض؟',
      answerGerman: 'Nein, dieser Punkt ist strittig.',
      answerArabic: 'لا، هذه النقطة خلافية.'
    },
    sentences2: [
      { german: 'Strittige Fragen klären.', arabic: 'نوضح الأسئلة الخلافية.' },
      { german: 'Die Auslegung blieb strittig.', arabic: 'بقيت التأويلات خلافية.' },
      { german: 'Strittige Werte prüfen.', arabic: 'نفحص القيم المتنازع عليها.' }
    ],
    question2: {
      questionGerman: 'Ist die Angabe strittig?',
      questionArabic: 'هل البيان خلافي؟',
      answerGerman: 'Nein, sie ist unwiderlegbar.',
      answerArabic: 'لا، إنه لا يُدحض.'
    }
  },
  {
    id: 320,
    level: 'B1',
    german1: 'vorausschauend',
    arabic1: 'استباقي',
    german2: 'kurzsichtig',
    arabic2: 'قصير النظر',
    sentences1: [
      { german: 'Vorausschauende Planung.', arabic: 'يمنع التخطيط الاستباقي الأعطال.' },
      { german: 'Das Team handelt vorausschauend.', arabic: 'يتصرف الفريق ببُعد نظر.' },
      { german: 'Vorausschauende Tests.', arabic: 'تكشف الاختبارات المبكرة الثغرات.' }
    ],
    question1: {
      questionGerman: 'Ist die Strategie vorausschauend?',
      questionArabic: 'هل الاستراتيجية استباقية؟',
      answerGerman: 'Nein, der Schnitt war kurzsichtig.',
      answerArabic: 'لا، كان القطع قصير النظر.'
    },
    sentences2: [
      { german: 'Kurzsichtige Sparpläne.', arabic: 'تضر خطط التوفير قصيرة النظر بالجودة.' },
      { german: 'Die Wahl wirkte kurzsichtig.', arabic: 'بدا الاختيار قصير النظر.' },
      { german: 'Kurzsichtige Ziele meiden.', arabic: 'نتجنب الأهداف الضيقة.' }
    ],
    question2: {
      questionGerman: 'Ist die Entscheidung kurzsichtig?',
      questionArabic: 'هل القرار قصير النظر؟',
      answerGerman: 'Nein, sie ist vorausschauend.',
      answerArabic: 'لا، إنه استباقي.'
    }
  },
  {
    id: 321,
    level: 'B1',
    german1: 'unverfälscht',
    arabic1: 'أصيل غير مزيف',
    german2: 'gekünstelt',
    arabic2: 'متكلف / مصطنع',
    sentences1: [
      { german: 'Unverfälschte Daten sichern.', arabic: 'تضمن البيانات الأصلية صحة القرار.' },
      { german: 'Der Bericht ist unverfälscht.', arabic: 'التقرير غير محرّف.' },
      { german: 'Unverfälschte Quellen.', arabic: 'تزيد المصادر الأصلية الموثوقية.' }
    ],
    question1: {
      questionGerman: 'Ist der Ton unverfälscht?',
      questionArabic: 'هل النبرة أصيلة؟',
      answerGerman: 'Nein, die Szene wirkt gekünstelt.',
      answerArabic: 'لا، يبدو المشهد متكلفاً.'
    },
    sentences2: [
      { german: 'Gekünstelte Formeln streichen.', arabic: 'نحذف الصياغات المتكلفة.' },
      { german: 'Der Dialog klang gekünstelt.', arabic: 'بدا الحوار مصطنعاً.' },
      { german: 'Gekünstelte Pausen meiden.', arabic: 'نتجنب الوقفات المتكلفة.' }
    ],
    question2: {
      questionGerman: 'Wirkt der Ausdruck gekünstelt?',
      questionArabic: 'هل يبدو التعبير متكلفاً؟',
      answerGerman: 'Nein, er ist unverfälscht.',
      answerArabic: 'لا، إنه أصيل وطبيعي.'
    }
  },
  {
    id: 322,
    level: 'B1',
    german1: 'verbindend',
    arabic1: 'جامع',
    german2: 'ausgrenzend',
    arabic2: 'إقصائي',
    sentences1: [
      { german: 'Verbindende Ziele stärken.', arabic: 'تقوّي الأهداف الجامعة الفريق.' },
      { german: 'Der Dialog wirkt verbindend.', arabic: 'يبدو الحوار جامعاً.' },
      { german: 'Verbindende Regeln helfen.', arabic: 'تساعد القواعد الجامعة في التوافق.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot verbindend?',
      questionArabic: 'هل العرض جامع؟',
      answerGerman: 'Nein, die Regel wirkt ausgrenzend.',
      answerArabic: 'لا، تبدو القاعدة إقصائية.'
    },
    sentences2: [
      { german: 'Ausgrenzende Begriffe meiden.', arabic: 'نتجنب المصطلحات الإقصائية.' },
      { german: 'Die Hürde war ausgrenzend.', arabic: 'كان العائق إقصائياً.' },
      { german: 'Ausgrenzende Schritte prüfen.', arabic: 'نراجع القيود الإقصائية.' }
    ],
    question2: {
      questionGerman: 'Ist die Bedingung ausgrenzend?',
      questionArabic: 'هل الشرط إقصائي؟',
      answerGerman: 'Nein, sie ist verbindend.',
      answerArabic: 'لا، إنه جامع.'
    }
  },
  {
    id: 323,
    level: 'B1',
    german1: 'unbeirrt',
    arabic1: 'ثابت لا ينثني',
    german2: 'verunsichert',
    arabic2: 'مرتبك / فاقد للثقة',
    sentences1: [
      { german: 'Unbeirrte Arbeit zahlt sich.', arabic: 'يثمر العمل الثابت في النهاية.' },
      { german: 'Sie verfolgte das Ziel unbeirrt.', arabic: 'تابعت الهدف بثبات.' },
      { german: 'Unbeirrte Teams halten.', arabic: 'تحافظ الفرق الثابتة على المسار.' }
    ],
    question1: {
      questionGerman: 'Ist die Gruppe unbeirrt?',
      questionArabic: 'هل المجموعة ثابتة؟',
      answerGerman: 'Nein, nach dem Fehler ist sie verunsichert.',
      answerArabic: 'لا، أصبحت مرتبكة بعد الخطأ.'
    },
    sentences2: [
      { german: 'Verunsicherte Kunden beruhigen.', arabic: 'نطمئن العملاء المرتبكين.' },
      { german: 'Die Meldung wirkte verunsichert.', arabic: 'بدت الرسالة مهزوزة.' },
      { german: 'Verunsicherte Teams stärken.', arabic: 'ندعم الفرق بتوضيح المسار.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Team verunsichert?',
      questionArabic: 'هل يبقى الفريق مرتبكاً؟',
      answerGerman: 'Nein, es arbeitet unbeirrt weiter.',
      answerArabic: 'لا، يواصل العمل بثبات.'
    }
  },
  {
    id: 324,
    level: 'B1',
    german1: 'überlebensfähig',
    arabic1: 'قابل للاستمرار',
    german2: 'gefährdet',
    arabic2: 'مهدد',
    sentences1: [
      { german: 'Überlebensfähige Modelle.', arabic: 'تتكيف النماذج القابلة للاستمرار.' },
      { german: 'Das Konzept ist überlebensfähig.', arabic: 'المفهوم قابل للاستمرار.' },
      { german: 'Überlebensfähige Netze.', arabic: 'تتحمل الشبكات المرنة الأزمات.' }
    ],
    question1: {
      questionGerman: 'Ist der Betrieb überlebensfähig?',
      questionArabic: 'هل التشغيل قابل للاستمرار؟',
      answerGerman: 'Nein, ohne Rücklagen ist er gefährdet.',
      answerArabic: 'لا، هو مهدد من دون احتياطيات.'
    },
    sentences2: [
      { german: 'Gefährdete Arten schützen.', arabic: 'نحمي الأنواع المهددة.' },
      { german: 'Der Termin blieb gefährdet.', arabic: 'بقي الموعد مهدداً.' },
      { german: 'Gefährdete Daten sichern.', arabic: 'نحفظ البيانات المعرضة للخطر.' }
    ],
    question2: {
      questionGerman: 'Ist das Projekt gefährdet?',
      questionArabic: 'هل المشروع مهدد؟',
      answerGerman: 'Nein, es ist überlebensfähig.',
      answerArabic: 'لا، إنه قابل للاستمرار.'
    }
  },
  {
    id: 325,
    level: 'B1',
    german1: 'tiefsinnig',
    arabic1: 'عميق المعنى',
    german2: 'banal',
    arabic2: 'مبتذل / مألوف جداً',
    sentences1: [
      { german: 'Tiefsinnige Fragen fördern.', arabic: 'تعمّق الأسئلة العميقة النقاش.' },
      { german: 'Der Text wirkt tiefsinnig.', arabic: 'يبدو النص عميق المعنى.' },
      { german: 'Tiefsinnige Gedanken.', arabic: 'تفتح التأملات العميقة رؤى جديدة.' }
    ],
    question1: {
      questionGerman: 'Ist der Beitrag tiefsinnig?',
      questionArabic: 'هل المساهمة عميقة المعنى؟',
      answerGerman: 'Nein, der Spruch ist banal.',
      answerArabic: 'لا، العبارة مبتذلة.'
    },
    sentences2: [
      { german: 'Banale Antworten vermeiden.', arabic: 'نتجنب الإجابات المبتذلة.' },
      { german: 'Der Schluss wirkte banal.', arabic: 'بدت الخاتمة مألوفة جداً.' },
      { german: 'Banale Details kürzen.', arabic: 'نختصر التفاصيل البسيطة.' }
    ],
    question2: {
      questionGerman: 'Ist die These banal?',
      questionArabic: 'هل الأطروحة مبتذلة؟',
      answerGerman: 'Nein, sie ist tiefsinnig.',
      answerArabic: 'لا، إنها عميقة المعنى.'
    }
  },
  {
    id: 326,
    level: 'B1',
    german1: 'unverändert',
    arabic1: 'دون تغيير',
    german2: 'dynamisch',
    arabic2: 'ديناميكي / متغير باستمرار',
    sentences1: [
      { german: 'Unveränderte Regeln gelten.', arabic: 'تسري القواعد من دون تغيير.' },
      { german: 'Die Lage ist unverändert.', arabic: 'الوضع كما هو من دون تغيير.' },
      { german: 'Unveränderte Werte liegen vor.', arabic: 'تتوفر القيم الأصلية.' }
    ],
    question1: {
      questionGerman: 'Ist der Plan unverändert?',
      questionArabic: 'هل الخطة من دون تغيير؟',
      answerGerman: 'Nein, die Lage ist dynamisch.',
      answerArabic: 'لا، الوضع ديناميكي.'
    },
    sentences2: [
      { german: 'Dynamische Märkte prüfen.', arabic: 'نتابع الأسواق الديناميكية.' },
      { german: 'Der Ablauf blieb dynamisch.', arabic: 'بقي السير متغيراً باستمرار.' },
      { german: 'Dynamische Teams reagieren.', arabic: 'تستجيب الفرق المرنة سريعاً.' }
    ],
    question2: {
      questionGerman: 'Ist der Markt dynamisch?',
      questionArabic: 'هل السوق ديناميكي؟',
      answerGerman: 'Ja, im Gegensatz zu unverändert.',
      answerArabic: 'نعم، على عكس الثابت.'
    }
  },
  {
    id: 327,
    level: 'B1',
    german1: 'unbestreitbar',
    arabic1: 'لا يُنكر',
    german2: 'hypothetisch',
    arabic2: 'افتراضي',
    sentences1: [
      { german: 'Unbestreitbare Fakten.', arabic: 'تنهي الوقائع التي لا تُنكر الخلاف.' },
      { german: 'Der Nutzen ist unbestreitbar.', arabic: 'المنفعة لا تُنكر.' },
      { german: 'Unbestreitbare Fortschritte.', arabic: 'تظهر تطورات واضحة.' }
    ],
    question1: {
      questionGerman: 'Ist der Wert unbestreitbar?',
      questionArabic: 'هل القيمة لا تُنكر؟',
      answerGerman: 'Nein, der Fall ist hypothetisch.',
      answerArabic: 'لا، الحالة افتراضية.'
    },
    sentences2: [
      { german: 'Hypothetische Szenarien.', arabic: 'نناقش السيناريوهات الافتراضية.' },
      { german: 'Die Annahme blieb hypothetisch.', arabic: 'بقي الافتراض نظرياً.' },
      { german: 'Hypothetische Tests helfen.', arabic: 'تساعد النماذج الافتراضية في التخطيط.' }
    ],
    question2: {
      questionGerman: 'Ist das Beispiel hypothetisch?',
      questionArabic: 'هل المثال افتراضي؟',
      answerGerman: 'Nein, die Daten sind unbestreitbar.',
      answerArabic: 'لا، البيانات لا تُنكر.'
    }
  },
  {
    id: 328,
    level: 'B1',
    german1: 'zukunftsträchtig',
    arabic1: 'واعد بالمستقبل',
    german2: 'stagniert',
    arabic2: 'راكد / متوقف النمو',
    sentences1: [
      { german: 'Zukunftsträchtige Felder.', arabic: 'تجذب المجالات الواعدة الاستثمار.' },
      { german: 'Das Projekt ist zukunftsträchtig.', arabic: 'المشروع واعد بالمستقبل.' },
      { german: 'Zukunftsträchtige Ideen.', arabic: 'تفتح الأفكار الواعدة فرصاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Branche zukunftsträchtig?',
      questionArabic: 'هل القطاع واعد؟',
      answerGerman: 'Nein, der Umsatz stagniert.',
      answerArabic: 'لا، المبيعات راكدة.'
    },
    sentences2: [
      { german: 'Stagnierende Werte prüfen.', arabic: 'نفحص القيم الراكدة.' },
      { german: 'Die Nachfrage stagnierte.', arabic: 'ركد الطلب مؤقتاً.' },
      { german: 'Stagnierende Prozesse ändern.', arabic: 'نغير العمليات المتوقفة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Entwicklung stagniert?',
      questionArabic: 'هل يبقى التطور راكداً؟',
      answerGerman: 'Nein, der Bereich ist zukunftsträchtig.',
      answerArabic: 'لا، المجال واعد.'
    }
  },
  {
    id: 329,
    level: 'B1',
    german1: 'unverbindlich',
    arabic1: 'غير ملزم',
    german2: 'verbindlich',
    arabic2: 'ملزم',
    sentences1: [
      { german: 'Unverbindliche Hinweise.', arabic: 'تساعد الإرشادات غير الملزمة المبتدئين.' },
      { german: 'Die Auskunft ist unverbindlich.', arabic: 'الإفادة غير ملزمة.' },
      { german: 'Unverbindliche Schätzungen.', arabic: 'توضح التقديرات الأولية النطاق.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot unverbindlich?',
      questionArabic: 'هل العرض غير ملزم؟',
      answerGerman: 'Nein, der Vertrag ist verbindlich.',
      answerArabic: 'لا، العقد ملزم.'
    },
    sentences2: [
      { german: 'Verbindliche Fristen sichern.', arabic: 'تضمن المواعيد الملزمة التسليم.' },
      { german: 'Die Zusage gilt verbindlich.', arabic: 'يسري الالتزام بشكل ملزم.' },
      { german: 'Verbindliche Regeln schützen.', arabic: 'تحمي القواعد الملزمة الأطراف.' }
    ],
    question2: {
      questionGerman: 'Ist die Zusage verbindlich?',
      questionArabic: 'هل التعهد ملزم؟',
      answerGerman: 'Nein, die Auskunft ist unverbindlich.',
      answerArabic: 'لا، الإفادة غير ملزمة.'
    }
  },
  {
    id: 330,
    level: 'B1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'abwegig',
    arabic2: 'مستبعد / غير منطقي',
    sentences1: [
      { german: 'Überzeugende Gründe.', arabic: 'توضح الأسباب المقنعة القرار.' },
      { german: 'Die Antwort war überzeugend.', arabic: 'كان الجواب مقنعاً.' },
      { german: 'Überzeugende Daten.', arabic: 'تدعم البيانات المقنعة التقرير.' }
    ],
    question1: {
      questionGerman: 'Ist der Vorschlag überzeugend?',
      questionArabic: 'هل الاقتراح مقنع؟',
      answerGerman: 'Nein, dieser Gedanke ist abwegig.',
      answerArabic: 'لا، هذه الفكرة مستبعدة.'
    },
    sentences2: [
      { german: 'Abwegige Annahmen verwerfen.', arabic: 'نرفض الافتراضات غير المنطقية.' },
      { german: 'Die Idee wirkte abwegig.', arabic: 'بدت الفكرة مستبعدة.' },
      { german: 'Abwegige Lösungen streichen.', arabic: 'نستبعد الحلول غير العملية.' }
    ],
    question2: {
      questionGerman: 'Ist die Vermutung abwegig?',
      questionArabic: 'هل التخمين مستبعد؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 331,
    level: 'B1',
    german1: 'unerschütterlich',
    arabic1: 'راسخ',
    german2: 'schwankend',
    arabic2: 'متذبذب',
    sentences1: [
      { german: 'Unerschütterlicher Halt.', arabic: 'يوفر الدعم الراسخ استقراراً.' },
      { german: 'Die Haltung ist unerschütterlich.', arabic: 'الموقف راسخ.' },
      { german: 'Unerschütterliche Ziele.', arabic: 'تحفظ الأهداف الراسخة التركيز.' }
    ],
    question1: {
      questionGerman: 'Ist der Kurs unerschütterlich?',
      questionArabic: 'هل المسار راسخ؟',
      answerGerman: 'Nein, die Werte sind schwankend.',
      answerArabic: 'لا، القيم متذبذبة.'
    },
    sentences2: [
      { german: 'Schwankende Preise prüfen.', arabic: 'نراجع الأسعار المتذبذبة.' },
      { german: 'Die Stimmung war schwankend.', arabic: 'كان المزاج متقلباً.' },
      { german: 'Schwankende Kurven glätten.', arabic: 'نضبط المنحنيات المتذبذبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Qualität schwankend?',
      questionArabic: 'هل تبقى الجودة متذبذبة؟',
      answerGerman: 'Nein, sie ist unerschütterlich.',
      answerArabic: 'لا، إنها راسخة.'
    }
  },
  {
    id: 332,
    level: 'B1',
    german1: 'tiefgreifend',
    arabic1: 'جذري',
    german2: 'punktuell',
    arabic2: 'موضعي',
    sentences1: [
      { german: 'Tiefgreifende Fragen.', arabic: 'توضح الأسئلة الجذرية المشكلة.' },
      { german: 'Die Reform ist tiefgreifend.', arabic: 'الإصلاح جذري.' },
      { german: 'Tiefgreifende Prüfungen.', arabic: 'تكشف الفحوصات العميقة العيوب.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung tiefgreifend?',
      questionArabic: 'هل التعديل جذري؟',
      answerGerman: 'Nein, der Eingriff ist punktuell.',
      answerArabic: 'لا، التدخل موضعي.'
    },
    sentences2: [
      { german: 'Punktuelle Tests sparen.', arabic: 'توفر الاختبارات الموضعية الوقت.' },
      { german: 'Die Maßnahme blieb punktuell.', arabic: 'بقي الإجراء موضعياً.' },
      { german: 'Punktuelle Updates helfen.', arabic: 'تعالج التحديثات الموضعية خللاً محدداً.' }
    ],
    question2: {
      questionGerman: 'Ist die Pflege punktuell?',
      questionArabic: 'هل الصيانة موضعية؟',
      answerGerman: 'Nein, sie erfolgt tiefgreifend.',
      answerArabic: 'لا، تتم بشكل جذري.'
    }
  },
  {
    id: 333,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'ضروري لا غنى عنه',
    german2: 'entbehrlich',
    arabic2: 'يمكن الاستغناء عنه',
    sentences1: [
      { german: 'Unverzichtbare Daten.', arabic: 'نحفظ البيانات الضرورية.' },
      { german: 'Der Schritt ist unverzichtbar.', arabic: 'الخطوة لا غنى عنها.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تحمي القواعد الأساسية النظام.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Schritt unverzichtbar?',
      questionArabic: 'هل هذه الخطوة ضرورية؟',
      answerGerman: 'Nein, der Anhang ist entbehrlich.',
      answerArabic: 'لا، الملحق يمكن الاستغناء عنه.'
    },
    sentences2: [
      { german: 'Entbehrliche Felder streichen.', arabic: 'نحذف الحقول التي يمكن الاستغناء عنها.' },
      { german: 'Die Kopie war entbehrlich.', arabic: 'كان الاستغناء عن النسخة ممكناً.' },
      { german: 'Entbehrliche Schritte kürzen.', arabic: 'نختصر الخطوات القابلة للاستغناء.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz entbehrlich?',
      questionArabic: 'هل يمكن الاستغناء عن الملاحظة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها ضرورية.'
    }
  },
  {
    id: 334,
    level: 'B1',
    german1: 'zukunftssicher',
    arabic1: 'مؤمَّن للمستقبل',
    german2: 'veraltet',
    arabic2: 'متقادم',
    sentences1: [
      { german: 'Zukunftssichere Pläne.', arabic: 'تتحمل الخطط المستقبلية التوسع.' },
      { german: 'Die Lösung ist zukunftssicher.', arabic: 'الحل مؤمَّن للمستقبل.' },
      { german: 'Zukunftssichere Netze.', arabic: 'تطيل الشبكات الحديثة العمر.' }
    ],
    question1: {
      questionGerman: 'Ist die Technik zukunftssicher?',
      questionArabic: 'هل التقنية مؤمَّنة للمستقبل؟',
      answerGerman: 'Nein, das Modul ist veraltet.',
      answerArabic: 'لا، الوحدة متقادمة.'
    },
    sentences2: [
      { german: 'Veraltete Systeme ersetzen.', arabic: 'نستبدل الأنظمة المتقادمة.' },
      { german: 'Die Liste wirkt veraltet.', arabic: 'تبدو القائمة متقادمة.' },
      { german: 'Veraltete Regeln bremsen.', arabic: 'تعيق القواعد المتقادمة التطوير.' }
    ],
    question2: {
      questionGerman: 'Ist die Software veraltet?',
      questionArabic: 'هل البرمجية متقادمة؟',
      answerGerman: 'Nein, sie ist zukunftssicher.',
      answerArabic: 'لا، إنها مؤمَّنة للمستقبل.'
    }
  },
  {
    id: 335,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'rückständig',
    arabic2: 'متخلف',
    sentences1: [
      { german: 'Wegweisende Ideen.', arabic: 'تغير الأفكار الرائدة الممارسات.' },
      { german: 'Der Ansatz ist wegweisend.', arabic: 'النهج رائد.' },
      { german: 'Wegweisende Studien.', arabic: 'توجه الدراسات الرائدة البحث.' }
    ],
    question1: {
      questionGerman: 'Ist die Methode wegweisend?',
      questionArabic: 'هل الطريقة رائدة؟',
      answerGerman: 'Nein, der Weg ist rückständig.',
      answerArabic: 'لا، المسار متخلف.'
    },
    sentences2: [
      { german: 'Rückständige Technik bremst.', arabic: 'تعيق التقنية المتخلفة النمو.' },
      { german: 'Die Regeln wirkten rückständig.', arabic: 'بدت القواعد متخلفة.' },
      { german: 'Rückständige Prozesse ändern.', arabic: 'نغير العمليات المتخلفة.' }
    ],
    question2: {
      questionGerman: 'Ist das System rückständig?',
      questionArabic: 'هل النظام متخلف؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 336,
    level: 'B1',
    german1: 'unangebracht',
    arabic1: 'غير ملائم',
    german2: 'angemessen',
    arabic2: 'مناسب / متكافئ',
    sentences1: [
      { german: 'Unangebrachte Bemerkungen.', arabic: 'تفسد الملاحظات غير الملائمة الحوار.' },
      { german: 'Der Ton war unangebracht.', arabic: 'كانت النبرة غير ملائمة.' },
      { german: 'Unangebrachte Eile.', arabic: 'تزيد العجلة غير الملائمة الأخطاء.' }
    ],
    question1: {
      questionGerman: 'War die Frage unangebracht?',
      questionArabic: 'هل كان السؤال غير ملائم؟',
      answerGerman: 'Nein, die Reaktion war angemessen.',
      answerArabic: 'لا، كان رد الفعل مناسباً.'
    },
    sentences2: [
      { german: 'Angemessene Fristen helfen.', arabic: 'تساعد المهل المناسبة على الجودة.' },
      { german: 'Der Preis ist angemessen.', arabic: 'السعر مناسب.' },
      { german: 'Angemessene Schritte prüfen.', arabic: 'نفحص الخطوات المتكافئة.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme angemessen?',
      questionArabic: 'هل الإجراء مناسب؟',
      answerGerman: 'Nein, sie ist unangebracht.',
      answerArabic: 'لا، إنه غير ملائم.'
    }
  },
  {
    id: 337,
    level: 'B1',
    german1: 'unbestritten',
    arabic1: 'لا خلاف عليه',
    german2: 'strittig',
    arabic2: 'خلافي',
    sentences1: [
      { german: 'Unbestrittene Fakten.', arabic: 'تدعم الوقائع المتفق عليها التقرير.' },
      { german: 'Der Erfolg ist unbestritten.', arabic: 'النجاح لا خلاف عليه.' },
      { german: 'Unbestrittene Werte.', arabic: 'تمنح القيم الثابتة وضوحاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Befund unbestritten?',
      questionArabic: 'هل النتيجة لا خلاف عليها؟',
      answerGerman: 'Nein, der Punkt ist strittig.',
      answerArabic: 'لا، النقطة خلافية.'
    },
    sentences2: [
      { german: 'Strittige Fragen klären.', arabic: 'نوضح الأسئلة الخلافية.' },
      { german: 'Die Auslegung blieb strittig.', arabic: 'بقيت التأويلات خلافية.' },
      { german: 'Strittige Werte prüfen.', arabic: 'نفحص القيم المتنازع عليها.' }
    ],
    question2: {
      questionGerman: 'Ist die Angabe strittig?',
      questionArabic: 'هل البيان خلافي؟',
      answerGerman: 'Nein, sie ist unbestritten.',
      answerArabic: 'لا، لا خلاف عليه.'
    }
  },
  {
    id: 338,
    level: 'B1',
    german1: 'unmissverständlich',
    arabic1: 'واضح لا لبس فيه',
    german2: 'unklar',
    arabic2: 'غامض / غير واضح',
    sentences1: [
      { german: 'Unmissverständliche Regeln.', arabic: 'تمنع القواعد القاطعة الالتباس.' },
      { german: 'Die Antwort war unmissverständlich.', arabic: 'كان الجواب واضحاً لا لبس فيه.' },
      { german: 'Unmissverständliche Texte.', arabic: 'تسهل النصوص الدقيقة العمل.' }
    ],
    question1: {
      questionGerman: 'Ist die Anleitung unmissverständlich?',
      questionArabic: 'هل التعليمات لا لبس فيها؟',
      answerGerman: 'Nein, ein Punkt ist unklar.',
      answerArabic: 'لا، نقطة واحدة غير واضحة.'
    },
    sentences2: [
      { german: 'Unklare Formulierungen.', arabic: 'تؤخر الصياغات الغامضة التنفيذ.' },
      { german: 'Die Ursache ist noch unklar.', arabic: 'السبب لا يزال غير واضح.' },
      { german: 'Unklare Ziele bremsen.', arabic: 'تعيق الأهداف الغامضة الفريق.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis unklar?',
      questionArabic: 'هل التنبيه غير واضح؟',
      answerGerman: 'Nein, er ist unmissverständlich.',
      answerArabic: 'لا، إنه واضح لا لبس فيه.'
    }
  },
  {
    id: 339,
    level: 'B1',
    german1: 'verantwortungsbewusst',
    arabic1: 'واعي المسؤولية',
    german2: 'gleichgültig',
    arabic2: 'لامبالٍ',
    sentences1: [
      { german: 'Verantwortungsbewusstes Handeln.', arabic: 'يحمي التصرف المسؤول البيانات.' },
      { german: 'Das Team plant verantwortungsbewusst.', arabic: 'يخطط الفريق بوعي للمسؤولية.' },
      { german: 'Verantwortungsbewusste Entscheider.', arabic: 'تزن القيادات المسؤولة المخاطر.' }
    ],
    question1: {
      questionGerman: 'Handelt die Leitung verantwortungsbewusst?',
      questionArabic: 'هل تتصرف الإدارة بمسؤولية؟',
      answerGerman: 'Nein, die Reaktion war gleichgültig.',
      answerArabic: 'لا، كان رد الفعل لامبالياً.'
    },
    sentences2: [
      { german: 'Gleichgültige Antworten schaden.', arabic: 'تضر الإجابات اللامبالية بالثقة.' },
      { german: 'Der Ton wirkte gleichgültig.', arabic: 'بدت النبرة لامبالية.' },
      { german: 'Gleichgültigkeit bremst Teams.', arabic: 'تضعف اللامبالاة روح الفريق.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Haltung gleichgültig?',
      questionArabic: 'هل يبقى الموقف لامبالياً؟',
      answerGerman: 'Nein, sie ist verantwortungsbewusst.',
      answerArabic: 'لا، إنه واعٍ للمسؤولية.'
    }
  },
  {
    id: 340,
    level: 'B1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'schwach',
    arabic2: 'ضعيف',
    sentences1: [
      { german: 'Überzeugende Argumente.', arabic: 'تدعم الحجج المقنعة الخطة.' },
      { german: 'Der Vortrag war überzeugend.', arabic: 'كان العرض مقنعاً.' },
      { german: 'Überzeugende Fakten.', arabic: 'توضح الوقائع المقنعة الصورة.' }
    ],
    question1: {
      questionGerman: 'Ist die Begründung überzeugend?',
      questionArabic: 'هل التعليل مقنع؟',
      answerGerman: 'Nein, der Beleg ist schwach.',
      answerArabic: 'لا، الدليل ضعيف.'
    },
    sentences2: [
      { german: 'Schwache Signale prüfen.', arabic: 'نفحص الإشارات الضعيفة.' },
      { german: 'Die Wirkung blieb schwach.', arabic: 'بقي الأثر ضعيفاً.' },
      { german: 'Schwache Punkte stärken.', arabic: 'ندعم النقاط الضعيفة.' }
    ],
    question2: {
      questionGerman: 'Ist die Erklärung schwach?',
      questionArabic: 'هل التفسير ضعيف؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 341,
    level: 'B1',
    german1: 'unerschütterlich',
    arabic1: 'راسخ',
    german2: 'instabil',
    arabic2: 'غير مستقر',
    sentences1: [
      { german: 'Unerschütterliches Vertrauen.', arabic: 'تمنح الثقة الراسخة استقراراً.' },
      { german: 'Die Haltung ist unerschütterlich.', arabic: 'الموقف راسخ.' },
      { german: 'Unerschütterliche Ziele.', arabic: 'تساعد الأهداف الثابتة على الإنجاز.' }
    ],
    question1: {
      questionGerman: 'Ist das Netz unerschütterlich?',
      questionArabic: 'هل الشبكة راسخة؟',
      answerGerman: 'Nein, die Verbindung ist instabil.',
      answerArabic: 'لا، الاتصال غير مستقر.'
    },
    sentences2: [
      { german: 'Instabile Netze sichern.', arabic: 'نحمي الشبكات غير المستقرة.' },
      { german: 'Die Lage war instabil.', arabic: 'كان الوضع غير مستقر.' },
      { german: 'Instabile Werte prüfen.', arabic: 'نراجع القيم المتقلبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Basis instabil?',
      questionArabic: 'هل يبقى الأساس غير مستقر؟',
      answerGerman: 'Nein, sie ist unerschütterlich.',
      answerArabic: 'لا، إنه راسخ.'
    }
  },
  {
    id: 342,
    level: 'B1',
    german1: 'zukunftssicher',
    arabic1: 'مؤمَّن للمستقبل',
    german2: 'überholt',
    arabic2: 'متجاوز',
    sentences1: [
      { german: 'Zukunftssichere Netze.', arabic: 'تتحمل الشبكات المستقبلية النمو.' },
      { german: 'Die Technik ist zukunftssicher.', arabic: 'التقنية مؤمَّنة للمستقبل.' },
      { german: 'Zukunftssichere Standards.', arabic: 'تطيل المعايير الحديثة العمر.' }
    ],
    question1: {
      questionGerman: 'Ist die Lösung zukunftssicher?',
      questionArabic: 'هل الحل مؤمَّن للمستقبل؟',
      answerGerman: 'Nein, diese Form ist überholt.',
      answerArabic: 'لا، هذا الشكل متجاوز.'
    },
    sentences2: [
      { german: 'Überholte Regeln ändern.', arabic: 'نغير القواعد المتجاوزة.' },
      { german: 'Der Ablauf wirkte überholt.', arabic: 'بدا الإجراء متجاوزاً.' },
      { german: 'Überholte Modelle ersetzen.', arabic: 'نستبدل الطرازات القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan überholt?',
      questionArabic: 'هل عفا الزمن على الخطة؟',
      answerGerman: 'Nein, er ist zukunftssicher.',
      answerArabic: 'لا، إنها مؤمَّنة للمستقبل.'
    }
  },
  {
    id: 343,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'لا غنى عنه',
    german2: 'überflüssig',
    arabic2: 'زائد عن الحاجة',
    sentences1: [
      { german: 'Unverzichtbare Daten.', arabic: 'نحمي البيانات الأساسية.' },
      { german: 'Die Prüfung ist unverzichtbar.', arabic: 'الفحص لا غنى عنه.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تمنع القواعد الأساسية الأخطاء.' }
    ],
    question1: {
      questionGerman: 'Ist der Schritt unverzichtbar?',
      questionArabic: 'هل الخطوة لا غنى عنها؟',
      answerGerman: 'Nein, die Kopie ist überflüssig.',
      answerArabic: 'لا، النسخة زائدة عن الحاجة.'
    },
    sentences2: [
      { german: 'Überflüssige Schritte streichen.', arabic: 'نحذف الخطوات الزائدة.' },
      { german: 'Der Zusatz war überflüssig.', arabic: 'كانت الإضافة زائدة عن الحاجة.' },
      { german: 'Überflüssige Felder kürzen.', arabic: 'نختصر الحقول الزائدة.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz überflüssig?',
      questionArabic: 'هل الملاحظة زائدة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها لا غنى عنها.'
    }
  },
  {
    id: 344,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'rückständig',
    arabic2: 'متخلف',
    sentences1: [
      { german: 'Wegweisende Ideen.', arabic: 'تطبع الأفكار الرائدة المستقبل.' },
      { german: 'Die Studie ist wegweisend.', arabic: 'الدراسة رائدة.' },
      { german: 'Wegweisende Schritte.', arabic: 'تفتح الخطوات الرائدة آفاقاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Ansatz wegweisend?',
      questionArabic: 'هل النهج رائد؟',
      answerGerman: 'Nein, die Methode ist rückständig.',
      answerArabic: 'لا، هذه الطريقة متخلفة.'
    },
    sentences2: [
      { german: 'Rückständige Technik bremst.', arabic: 'تعيق التقنية المتخلفة النمو.' },
      { german: 'Die Regeln wirkten rückständig.', arabic: 'بدت القواعد متخلفة.' },
      { german: 'Rückständige Prozesse ändern.', arabic: 'نغير العمليات المتخلفة.' }
    ],
    question2: {
      questionGerman: 'Ist das System rückständig?',
      questionArabic: 'هل النظام متخلف؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 345,
    level: 'B1',
    german1: 'zielgerichtet',
    arabic1: 'موجَّه نحو الهدف',
    german2: 'unstrukturiert',
    arabic2: 'غير منظم',
    sentences1: [
      { german: 'Zielgerichtete Übung.', arabic: 'يساعد التدريب الموجَّه على التقدم.' },
      { german: 'Das Team arbeitet zielgerichtet.', arabic: 'يعمل الفريق بتوجيه واضح.' },
      { german: 'Zielgerichtete Fragen.', arabic: 'توفر الأسئلة الموجهة الوقت.' }
    ],
    question1: {
      questionGerman: 'Verläuft die Suche zielgerichtet?',
      questionArabic: 'هل يسير البحث بتوجيه؟',
      answerGerman: 'Nein, die Notizen sind unstrukturiert.',
      answerArabic: 'لا، الملاحظات غير منظمة.'
    },
    sentences2: [
      { german: 'Unstrukturierte Texte.', arabic: 'تصعّب النصوص غير المنظمة القراءة.' },
      { german: 'Die Runde wirkte unstrukturiert.', arabic: 'بدت الجلسة غير منظمة.' },
      { german: 'Unstrukturierte Daten ordnen.', arabic: 'ننظم البيانات العشوائية.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf unstrukturiert?',
      questionArabic: 'هل السير غير منظم؟',
      answerGerman: 'Nein, er ist zielgerichtet.',
      answerArabic: 'لا، إنه موجَّه نحو الهدف.'
    }
  },
  {
    id: 346,
    level: 'B1',
    german1: 'verbindlich',
    arabic1: 'ملزم',
    german2: 'unverbindlich',
    arabic2: 'غير ملزم',
    sentences1: [
      { german: 'Verbindliche Fristen sichern.', arabic: 'تضمن المواعيد الملزمة التسليم.' },
      { german: 'Die Zusage gilt verbindlich.', arabic: 'يسري الالتزام بشكل ملزم.' },
      { german: 'Verbindliche Regeln schützen.', arabic: 'تحمي القواعد الملزمة الأطراف.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot verbindlich?',
      questionArabic: 'هل العرض ملزم؟',
      answerGerman: 'Nein, die Auskunft ist unverbindlich.',
      answerArabic: 'لا، الإفادة غير ملزمة.'
    },
    sentences2: [
      { german: 'Unverbindliche Tipps helfen.', arabic: 'تفيد النصائح غير الملزمة غالباً.' },
      { german: 'Eine unverbindliche Schätzung.', arabic: 'نقدم تقديراً أولياً غير ملزم.' },
      { german: 'Unverbindliche Zusagen ändern.', arabic: 'تتغير الوعود غير الملزمة بسهولة.' }
    ],
    question2: {
      questionGerman: 'Ist die Auskunft unverbindlich?',
      questionArabic: 'هل الإفادة غير ملزمة؟',
      answerGerman: 'Nein, der Vertrag ist verbindlich.',
      answerArabic: 'لا، العقد ملزم.'
    }
  },
  {
    id: 347,
    level: 'B1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'unglaubwürdig',
    arabic2: 'غير موثوق',
    sentences1: [
      { german: 'Überzeugende Gründe liegen vor.', arabic: 'توجد أسباب مقنعة.' },
      { german: 'Der Vortrag wirkte überzeugend.', arabic: 'بدا العرض مقنعاً.' },
      { german: 'Überzeugende Beweise reichen.', arabic: 'تكفي الأدلة المقنعة للإثبات.' }
    ],
    question1: {
      questionGerman: 'Ist die Erklärung überzeugend?',
      questionArabic: 'هل التفسير مقنع؟',
      answerGerman: 'Nein, die Ausrede ist unglaubwürdig.',
      answerArabic: 'لا، العذر غير مقنع.'
    },
    sentences2: [
      { german: 'Unglaubwürdige Quellen meiden.', arabic: 'نتجنب المصادر غير الموثوقة.' },
      { german: 'Die Darstellung war unglaubwürdig.', arabic: 'كان العرض غير مقنع.' },
      { german: 'Unglaubwürdige Berichte schaden.', arabic: 'تضر التقارير غير الموثوقة بالثقة.' }
    ],
    question2: {
      questionGerman: 'Wirkt die Aussage unglaubwürdig?',
      questionArabic: 'هل يبدو التصريح غير مقنع؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 348,
    level: 'B1',
    german1: 'vielfältig',
    arabic1: 'متنوع',
    german2: 'eintönig',
    arabic2: 'رتيب',
    sentences1: [
      { german: 'Vielfältige Aufgaben fördern.', arabic: 'تنمي المهام المتنوعة المهارات.' },
      { german: 'Das Angebot ist vielfältig.', arabic: 'العرض متنوع.' },
      { german: 'Vielfältige Texte erweitern.', arabic: 'توسع النصوص المتنوعة المفردات.' }
    ],
    question1: {
      questionGerman: 'Ist das Programm vielfältig?',
      questionArabic: 'هل البرنامج متنوع؟',
      answerGerman: 'Nein, der Ablauf war eintönig.',
      answerArabic: 'لا، كان السير رتيباً.'
    },
    sentences2: [
      { german: 'Eintönige Routinen ermüden.', arabic: 'تُتعب العادات الرتيبة الذهن.' },
      { german: 'Die Strecke wirkte eintönig.', arabic: 'بدا المسار رتيباً.' },
      { german: 'Eintönige Arbeit senkt Fokus.', arabic: 'يخفض العمل الرتيب التركيز.' }
    ],
    question2: {
      questionGerman: 'Ist die Aufgabe eintönig?',
      questionArabic: 'هل المهمة رتيبة؟',
      answerGerman: 'Nein, sie ist vielfältig.',
      answerArabic: 'لا، إنها متنوعة.'
    }
  },
  {
    id: 349,
    level: 'B1',
    german1: 'anspruchsvoll',
    arabic1: 'رفيع المستوى',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Anspruchsvolle Ziele fordern.', arabic: 'تتطلب الأهداف الرفيعة جهداً.' },
      { german: 'Die Prüfung ist anspruchsvoll.', arabic: 'الامتحان متطلب.' },
      { german: 'Anspruchsvolle Texte lohnen.', arabic: 'تجدي النصوص العميقة في التعلم.' }
    ],
    question1: {
      questionGerman: 'Ist die Analyse anspruchsvoll?',
      questionArabic: 'هل التحليل رفيع المستوى؟',
      answerGerman: 'Nein, der Überblick blieb oberflächlich.',
      answerArabic: 'لا، بقي العرض سطحياً.'
    },
    sentences2: [
      { german: 'Oberflächliche Prüfungen.', arabic: 'تغفل الفحوصات السطحية الأعطال.' },
      { german: 'Der Bericht wirkte oberflächlich.', arabic: 'بدا التقرير سطحياً.' },
      { german: 'Oberflächliche Antworten helfen.', arabic: 'لا تفيد الإجابات السطحية كثيراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Beitrag oberflächlich?',
      questionArabic: 'هل المساهمة سطحية؟',
      answerGerman: 'Nein, sie ist anspruchsvoll.',
      answerArabic: 'لا، إنها رفيعة المستوى.'
    }
  },
  {
    id: 350,
    level: 'B1',
    german1: 'eigenständig',
    arabic1: 'مستقل بذاته',
    german2: 'fremdbestimmt',
    arabic2: 'مسيَّر من الخارج',
    sentences1: [
      { german: 'Eigenständige Lösungen helfen.', arabic: 'تساعد الحلول المستقلة على التطور.' },
      { german: 'Das Modul läuft eigenständig.', arabic: 'تعمل الوحدة بشكل مستقل.' },
      { german: 'Eigenständiges Lernen stärkt.', arabic: 'يقوّي التعلم المستقل الثقة.' }
    ],
    question1: {
      questionGerman: 'Arbeitet das Team eigenständig?',
      questionArabic: 'هل يعمل الفريق بشكل مستقل؟',
      answerGerman: 'Nein, der Zeitplan ist fremdbestimmt.',
      answerArabic: 'لا، الجدول مسيَّر من الخارج.'
    },
    sentences2: [
      { german: 'Fremdbestimmte Tage stressen.', arabic: 'ترهق الأيام المسيَّرة من الخارج.' },
      { german: 'Die Vorgabe wirkte fremdbestimmt.', arabic: 'بدا التوجيه مسيَّراً من الخارج.' },
      { german: 'Fremdbestimmte Ziele sinken.', arabic: 'تتراجع الأهداف غير الذاتية.' }
    ],
    question2: {
      questionGerman: 'Ist die Wahl fremdbestimmt?',
      questionArabic: 'هل الاختيار مسيَّر من الخارج؟',
      answerGerman: 'Nein, sie ist eigenständig.',
      answerArabic: 'لا، إنه مستقل بذاته.'
    }
  }
,
  {
    id: 351,
    level: 'B1',
    german1: 'zukunftsträchtig',
    arabic1: 'واعد مستقبلياً',
    german2: 'veraltet',
    arabic2: 'متقادم',
    sentences1: [
      { german: 'Zukunftsträchtige Märkte.', arabic: 'تستقطب الأسواق الواعدة استثمارات طويلة الأمد.' },
      { german: 'Der Ansatz ist zukunftsträchtig.', arabic: 'النهج واعد مستقبلياً.' },
      { german: 'Zukunftsträchtige Projekte.', arabic: 'تدعم المشاريع الواعدة النمو.' }
    ],
    question1: {
      questionGerman: 'Ist das Feld zukunftsträchtig?',
      questionArabic: 'هل المجال واعد؟',
      answerGerman: 'Nein, dieses System ist veraltet.',
      answerArabic: 'لا، هذا النظام متقادم.'
    },
    sentences2: [
      { german: 'Veraltete Regeln bremsen.', arabic: 'تعيق القواعد المتقادمة التطوير.' },
      { german: 'Die Liste wirkt veraltet.', arabic: 'تبدو القائمة متقادمة.' },
      { german: 'Veraltete Systeme ersetzen.', arabic: 'نستبدل الأنظمة القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist die Software veraltet?',
      questionArabic: 'هل البرمجية متقادمة؟',
      answerGerman: 'Nein, sie ist zukunftsträchtig.',
      answerArabic: 'لا، إنها واعدة مستقبلياً.'
    }
  },
  {
    id: 352,
    level: 'B1',
    german1: 'unerschöpflich',
    arabic1: 'لا ينضب',
    german2: 'erschöpflich',
    arabic2: 'قابل للنفاد',
    sentences1: [
      { german: 'Unerschöpfliche Quellen.', arabic: 'تغذي المصادر الغنية البحث المستمر.' },
      { german: 'Die Geduld wirkte unerschöpflich.', arabic: 'بدا الصبر لا ينضب.' },
      { german: 'Unerschöpfliche Ideen.', arabic: 'تثري الأفكار المتجددة الفريق.' }
    ],
    question1: {
      questionGerman: 'Ist der Vorrat unerschöpflich?',
      questionArabic: 'هل المخزون لا ينضب؟',
      answerGerman: 'Nein, fossile Energie ist erschöpflich.',
      answerArabic: 'لا، الطاقة الأحفورية قابلة للنفاد.'
    },
    sentences2: [
      { german: 'Erschöpfliche Ressourcen sparen.', arabic: 'نحافظ على الموارد القابلة للنفاد.' },
      { german: 'Der Speicher ist erschöpflich.', arabic: 'السعة التخزينية محدودة وقابلة للنفاد.' },
      { german: 'Erschöpfliche Mittel planen.', arabic: 'نخطط لاستخدام الموارد المحدودة بحكمة.' }
    ],
    question2: {
      questionGerman: 'Ist die Reserve erschöpflich?',
      questionArabic: 'هل الاحتياطي قابل للنفاد؟',
      answerGerman: 'Ja, im Gegensatz zu Solarenergie.',
      answerArabic: 'نعم، على عكس الطاقة الشمسية.'
    }
  },
  {
    id: 353,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'unbedeutend',
    arabic2: 'غير ذي أهمية',
    sentences1: [
      { german: 'Wegweisende Ideen prägen.', arabic: 'تطبع الأفكار الرائدة المستقبل.' },
      { german: 'Die Studie ist wegweisend.', arabic: 'الدراسة رائدة.' },
      { german: 'Wegweisende Entscheidungen.', arabic: 'تفتح القرارات الرائدة آفاقاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Ansatz wegweisend?',
      questionArabic: 'هل النهج رائد؟',
      answerGerman: 'Nein, diese Notiz ist unbedeutend.',
      answerArabic: 'لا، هذه الملاحظة غير ذات أهمية.'
    },
    sentences2: [
      { german: 'Unbedeutende Fehler stören selten.', arabic: 'نادراً ما تعطل الأخطاء الطفيفة السير.' },
      { german: 'Der Punkt blieb unbedeutend.', arabic: 'بقي البند غير ذي أهمية.' },
      { german: 'Unbedeutende Details kürzen.', arabic: 'نختصر التفاصيل الهامشية.' }
    ],
    question2: {
      questionGerman: 'Ist die Angabe unbedeutend?',
      questionArabic: 'هل البيان غير ذي أهمية؟',
      answerGerman: 'Nein, sie ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 354,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'لا غنى عنه',
    german2: 'überflüssig',
    arabic2: 'زائد عن الحاجة',
    sentences1: [
      { german: 'Unverzichtbare Daten sichern.', arabic: 'نحفظ البيانات التي لا غنى عنها.' },
      { german: 'Die Prüfung ist unverzichtbar.', arabic: 'الفحص لا غنى عنه.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تحمي القواعد الأساسية النظام.' }
    ],
    question1: {
      questionGerman: 'Ist diese Rolle unverzichtbar?',
      questionArabic: 'هل هذا الدور لا غنى عنه؟',
      answerGerman: 'Nein, die Kopie ist überflüssig.',
      answerArabic: 'لا، النسخة زائدة عن الحاجة.'
    },
    sentences2: [
      { german: 'Überflüssige Felder löschen.', arabic: 'نحذف الحقول الزائدة عن الحاجة.' },
      { german: 'Der Schritt war überflüssig.', arabic: 'كانت الخطوة زائدة عن الحاجة.' },
      { german: 'Überflüssige Wege entfallen.', arabic: 'تُستبعد المسارات الزائدة.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz überflüssig?',
      questionArabic: 'هل الملاحظة زائدة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها لا غنى عنها.'
    }
  },
  {
    id: 355,
    level: 'B1',
    german1: 'tiefgreifend',
    arabic1: 'عميق الجذور',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Tiefgreifende Reformen wirken.', arabic: 'تحدث الإصلاحات الجذرية أثراً دائماً.' },
      { german: 'Die Änderung ist tiefgreifend.', arabic: 'التغيير عميق الجذور.' },
      { german: 'Tiefgreifende Analysen helfen.', arabic: 'تساعد التحليلات العميقة في الفهم.' }
    ],
    question1: {
      questionGerman: 'Ist der Wandel tiefgreifend?',
      questionArabic: 'هل التحول جذري؟',
      answerGerman: 'Nein, der Blick blieb oberflächlich.',
      answerArabic: 'لا، بقيت النظرة سطحية.'
    },
    sentences2: [
      { german: 'Oberflächliche Prüfungen.', arabic: 'تغفل الفحوصات السطحية الأعطال.' },
      { german: 'Der Bericht wirkte oberflächlich.', arabic: 'بدا التقرير سطحياً.' },
      { german: 'Oberflächliche Antworten helfen.', arabic: 'لا تفيد الإجابات السطحية كثيراً.' }
    ],
    question2: {
      questionGerman: 'Ist die Korrektur oberflächlich?',
      questionArabic: 'هل التصحيح سطحي؟',
      answerGerman: 'Nein, sie ist tiefgreifend.',
      answerArabic: 'لا، إنه عميق الجذور.'
    }
  },
  {
    id: 356,
    level: 'B1',
    german1: 'unmissverständlich',
    arabic1: 'قاطع لا لبس فيه',
    german2: 'missverständlich',
    arabic2: 'ملتبس',
    sentences1: [
      { german: 'Unmissverständliche Regeln.', arabic: 'تمنع القواعد القاطعة الالتباس.' },
      { german: 'Die Ansage war unmissverständlich.', arabic: 'كان التنبيه لا لبس فيه.' },
      { german: 'Unmissverständliche Texte.', arabic: 'تسهل النصوص الدقيقة التنفيذ.' }
    ],
    question1: {
      questionGerman: 'Ist die Klausel unmissverständlich?',
      questionArabic: 'هل البند قاطع؟',
      answerGerman: 'Nein, der Satz ist missverständlich.',
      answerArabic: 'لا، الجملة ملتبسة.'
    },
    sentences2: [
      { german: 'Missverständliche Begriffe.', arabic: 'نستبدل المصطلحات الملتبسة.' },
      { german: 'Die Formulierung war missverständlich.', arabic: 'كانت الصياغة ملتبسة.' },
      { german: 'Missverständliche Hinweise.', arabic: 'نوضح الإرشادات الملتبسة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis missverständlich?',
      questionArabic: 'هل التنبيه ملتبس؟',
      answerGerman: 'Nein, er ist unmissverständlich.',
      answerArabic: 'لا، إنه لا لبس فيه.'
    }
  },
  {
    id: 357,
    level: 'B1',
    german1: 'verhältnismäßig',
    arabic1: 'متناسب',
    german2: 'unverhältnismäßig',
    arabic2: 'غير متناسب',
    sentences1: [
      { german: 'Verhältnismäßige Schritte.', arabic: 'تتجنب الخطوات المتناسبة التصعيد.' },
      { german: 'Der Aufwand ist verhältnismäßig.', arabic: 'الجهد متناسب.' },
      { german: 'Verhältnismäßige Regeln.', arabic: 'تحافظ القواعد المتناسبة على التوازن.' }
    ],
    question1: {
      questionGerman: 'Ist die Forderung verhältnismäßig?',
      questionArabic: 'هل المطلب متناسب؟',
      answerGerman: 'Nein, die Reaktion war unverhältnismäßig.',
      answerArabic: 'لا، كان رد الفعل غير متناسب.'
    },
    sentences2: [
      { german: 'Unverhältnismäßige Kosten.', arabic: 'تؤخر التكاليف غير المتناسبة القرار.' },
      { german: 'Der Einsatz war unverhältnismäßig.', arabic: 'كان التدخل غير متناسب.' },
      { german: 'Unverhältnismäßige Eingriffe.', arabic: 'نراجع التدخلات غير المتناسبة.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme unverhältnismäßig?',
      questionArabic: 'هل الإجراء غير متناسب؟',
      answerGerman: 'Nein, sie ist verhältnismäßig.',
      answerArabic: 'لا، إنه متناسب.'
    }
  },
  {
    id: 358,
    level: 'B1',
    german1: 'übertragbar',
    arabic1: 'قابل للتطبيق',
    german2: 'exklusiv',
    arabic2: 'حصري',
    sentences1: [
      { german: 'Übertragbare Konzepte sparen.', arabic: 'توفر المفاهيم القابلة للتطبيق الوقت.' },
      { german: 'Die Methode ist übertragbar.', arabic: 'الطريقة قابلة للتطبيق في مجالات أخرى.' },
      { german: 'Übertragbare Muster helfen.', arabic: 'تساعد الأنماط القابلة للنقل الفرق.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf übertragbar?',
      questionArabic: 'هل الإجراء قابل للنقل؟',
      answerGerman: 'Nein, dieser Zugang ist exklusiv.',
      answerArabic: 'لا، هذا الوصول حصري.'
    },
    sentences2: [
      { german: 'Exklusive Rechte prüfen.', arabic: 'نراجع الحقوق الحصرية في العقد.' },
      { german: 'Die Lizenz blieb exklusiv.', arabic: 'بقيت الرخصة حصرية.' },
      { german: 'Exklusive Inhalte sichern.', arabic: 'نحمي المحتوى الحصري.' }
    ],
    question2: {
      questionGerman: 'Ist die Nutzung exklusiv?',
      questionArabic: 'هل الاستخدام حصري؟',
      answerGerman: 'Nein, sie ist übertragbar.',
      answerArabic: 'لا، إنه قابل للتطبيق.'
    }
  },
  {
    id: 359,
    level: 'B1',
    german1: 'unausweichlich',
    arabic1: 'حتمي لا مفر منه',
    german2: 'vermeidbar',
    arabic2: 'قابل للتجنب',
    sentences1: [
      { german: 'Unausweichliche Folgen planen.', arabic: 'نأخذ الآثار الحتمية في الحسبان.' },
      { german: 'Der Schritt war unausweichlich.', arabic: 'كانت الخطوة لا مفر منها.' },
      { german: 'Unausweichliche Änderungen.', arabic: 'تتطلب التعديلات الحتمية تنسيقاً.' }
    ],
    question1: {
      questionGerman: 'War der Ausfall unausweichlich?',
      questionArabic: 'هل كان الانقطاع لا مفر منه؟',
      answerGerman: 'Nein, der Schaden war vermeidbar.',
      answerArabic: 'لا، كان الضرر قابلاً للتجنب.'
    },
    sentences2: [
      { german: 'Vermeidbare Kosten senken.', arabic: 'نخفض التكاليف القابلة للتجنب.' },
      { german: 'Die Verzögerung war vermeidbar.', arabic: 'كان التأخير قابلاً للتجنب.' },
      { german: 'Vermeidbare Risiken prüfen.', arabic: 'نفحص المخاطر القابلة للتجنب.' }
    ],
    question2: {
      questionGerman: 'Ist die Folge vermeidbar?',
      questionArabic: 'هل النتيجة قابلة للتجنب؟',
      answerGerman: 'Ja, durch rechtzeitige Prüfung.',
      answerArabic: 'نعم، بالفحص المبكر.'
    }
  },
  {
    id: 360,
    level: 'B1',
    german1: 'folgenreich',
    arabic1: 'ذو عواقب كبيرة',
    german2: 'nebensächlich',
    arabic2: 'ثانوي',
    sentences1: [
      { german: 'Folgenreiche Schritte prüfen.', arabic: 'نفحص الخطوات ذات العواقب الكبيرة.' },
      { german: 'Die Entscheidung war folgenreich.', arabic: 'كان القرار ذا عواقب كبيرة.' },
      { german: 'Folgenreiche Fehler meiden.', arabic: 'نتجنب الأخطاء ذات العواقب الكبيرة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Eingriff folgenreich?',
      questionArabic: 'هل هذا التدخل ذو عواقب كبيرة؟',
      answerGerman: 'Nein, die Farbe ist nebensächlich.',
      answerArabic: 'لا، اللون ثانوي.'
    },
    sentences2: [
      { german: 'Nebensächliche Aspekte.', arabic: 'نؤجل الجوانب الثانوية للمرحلة التالية.' },
      { german: 'Die Notiz blieb nebensächlich.', arabic: 'بقيت الملاحظة ثانوية.' },
      { german: 'Nebensächliche Details kürzen.', arabic: 'نختصر التفاصيل الثانوية.' }
    ],
    question2: {
      questionGerman: 'Ist die Abweichung nebensächlich?',
      questionArabic: 'هل الانحراف ثانوي؟',
      answerGerman: 'Nein, sie ist folgenreich.',
      answerArabic: 'لا، إنه ذو عواقب كبيرة.'
    }
  },
  {
    id: 361,
    level: 'B1',
    german1: 'uneingeschränkt',
    arabic1: 'غير مشروط',
    german2: 'eingeschränkt',
    arabic2: 'مقيد',
    sentences1: [
      { german: 'Uneingeschränkte Freigabe.', arabic: 'نمنح صلاحية غير مشروطة بعد الفحص.' },
      { german: 'Der Zugang gilt uneingeschränkt.', arabic: 'يسري الوصول من دون قيود.' },
      { german: 'Uneingeschränktes Vertrauen.', arabic: 'تسهل الثقة الكاملة التعاون.' }
    ],
    question1: {
      questionGerman: 'Ist die Zusage uneingeschränkt?',
      questionArabic: 'هل التعهد غير مشروط؟',
      answerGerman: 'Nein, die Nutzung ist eingeschränkt.',
      answerArabic: 'لا، الاستخدام مقيد.'
    },
    sentences2: [
      { german: 'Eingeschränkte Sicht bremst.', arabic: 'تبطئ الرؤية المحدودة الحركة.' },
      { german: 'Die Rechte bleiben eingeschränkt.', arabic: 'تبقى الصلاحيات مقيدة.' },
      { german: 'Eingeschränkte Tests prüfen.', arabic: 'نراجع الاختبارات المحدودة.' }
    ],
    question2: {
      questionGerman: 'Ist die Leistung eingeschränkt?',
      questionArabic: 'هل الأداء مقيد؟',
      answerGerman: 'Nein, sie gilt uneingeschränkt.',
      answerArabic: 'لا، يسري من دون قيود.'
    }
  },
  {
    id: 362,
    level: 'B1',
    german1: 'allgemeingültig',
    arabic1: 'عام التطبيق',
    german2: 'spezifisch',
    arabic2: 'محدد',
    sentences1: [
      { german: 'Allgemeingültige Regeln.', arabic: 'تسهل القواعد العامة الفهم.' },
      { german: 'Das Prinzip ist allgemeingültig.', arabic: 'المبدأ عام التطبيق.' },
      { german: 'Allgemeingültige Werte.', arabic: 'تجمع القيم المشتركة الأطراف.' }
    ],
    question1: {
      questionGerman: 'Ist diese Ausnahme allgemeingültig?',
      questionArabic: 'هل هذا الاستثناء عام؟',
      answerGerman: 'Nein, die Regel ist spezifisch.',
      answerArabic: 'لا، القاعدة محددة.'
    },
    sentences2: [
      { german: 'Spezifische Tests prüfen.', arabic: 'تفحص الاختبارات الخاصة الحالة بدقة.' },
      { german: 'Die Anfrage war spezifisch.', arabic: 'كان الطلب محدداً.' },
      { german: 'Spezifische Daten helfen.', arabic: 'تساعد البيانات الخاصة في التشخيص.' }
    ],
    question2: {
      questionGerman: 'Gilt der Schritt spezifisch?',
      questionArabic: 'هل الخطوة محددة؟',
      answerGerman: 'Ja, für diesen Fall.',
      answerArabic: 'نعم، لهذه الحالة تحديداً.'
    }
  },
  {
    id: 363,
    level: 'B1',
    german1: 'grundlegend',
    arabic1: 'أساسي',
    german2: 'zusätzlich',
    arabic2: 'إضافي',
    sentences1: [
      { german: 'Grundlegende Kenntnisse.', arabic: 'تمنح المعارف الأساسية ثقة.' },
      { german: 'Die Frage ist grundlegend.', arabic: 'السؤال جوهري.' },
      { german: 'Grundlegende Regeln sichern.', arabic: 'تضمن القواعد الأساسية الجودة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Teil grundlegend?',
      questionArabic: 'هل هذا الجزء أساسي؟',
      answerGerman: 'Nein, das Modul ist zusätzlich.',
      answerArabic: 'لا، الوحدة إضافية.'
    },
    sentences2: [
      { german: 'Zusätzliche Tests helfen.', arabic: 'تساعد الاختبارات الإضافية على التأكد.' },
      { german: 'Der Bonus gilt zusätzlich.', arabic: 'تُحتسب المكافأة إضافياً.' },
      { german: 'Zusätzliche Quellen prüfen.', arabic: 'نفحص المصادر الإضافية.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz zusätzlich?',
      questionArabic: 'هل الملاحظة إضافية؟',
      answerGerman: 'Nein, sie ist grundlegend.',
      answerArabic: 'لا، إنها أساسية.'
    }
  },
  {
    id: 364,
    level: 'B1',
    german1: 'umfassend',
    arabic1: 'شامل',
    german2: 'teilweise',
    arabic2: 'جزئي',
    sentences1: [
      { german: 'Umfassende Berichte klären.', arabic: 'توضح التقارير الشاملة الصورة.' },
      { german: 'Die Prüfung war umfassend.', arabic: 'كان الفحص شاملاً.' },
      { german: 'Umfassende Hilfe sichert.', arabic: 'يضمن الدعم الشامل الاستقرار.' }
    ],
    question1: {
      questionGerman: 'Ist die Auswahl umfassend?',
      questionArabic: 'هل الاختيار شامل؟',
      answerGerman: 'Nein, die Prüfung gilt teilweise.',
      answerArabic: 'لا، الفحص جزئي.'
    },
    sentences2: [
      { german: 'Teilweise Sperren prüfen.', arabic: 'نراجع الإغلاقات الجزئية.' },
      { german: 'Der Bericht war teilweise fertig.', arabic: 'كان التقرير مكتملاً جزئياً.' },
      { german: 'Teilweise Updates laufen.', arabic: 'تُنفذ تحديثات جزئية.' }
    ],
    question2: {
      questionGerman: 'Ist die Liste teilweise?',
      questionArabic: 'هل القائمة جزئية؟',
      answerGerman: 'Nein, sie ist umfassend.',
      answerArabic: 'لا، إنها شاملة.'
    }
  },
  {
    id: 365,
    level: 'B1',
    german1: 'zielstrebig',
    arabic1: 'عازم على الهدف',
    german2: 'planlos',
    arabic2: 'عشوائي',
    sentences1: [
      { german: 'Zielstrebige Teams lösen.', arabic: 'تحل الفرق العازمة المشكلات بسرعة.' },
      { german: 'Sie arbeitete zielstrebig.', arabic: 'عملت بعزيمة نحو الهدف.' },
      { german: 'Zielstrebige Planung hilft.', arabic: 'يساعد التخطيط الحازم في الإنجاز.' }
    ],
    question1: {
      questionGerman: 'Verläuft der Kurs zielstrebig?',
      questionArabic: 'هل يسير المسار بعزيمة؟',
      answerGerman: 'Nein, der Start wirkte planlos.',
      answerArabic: 'لا، بدت البداية عشوائية.'
    },
    sentences2: [
      { german: 'Planlose Schritte kosten.', arabic: 'تستنزف الخطوات العشوائية الجهد.' },
      { german: 'Die Runde verlief planlos.', arabic: 'جرت الجلسة بلا خطة.' },
      { german: 'Planlose Käufe meiden.', arabic: 'نتجنب المشتريات العشوائية.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ablauf planlos?',
      questionArabic: 'هل يبقى السير عشوائياً؟',
      answerGerman: 'Nein, er wird zielstrebig.',
      answerArabic: 'لا، يصبح موجهاً نحو الهدف.'
    }
  },
  {
    id: 366,
    level: 'B1',
    german1: 'überzeugungskräftig',
    arabic1: 'مقنع بقوة',
    german2: 'fragwürdig',
    arabic2: 'مشكوك فيه',
    sentences1: [
      { german: 'Überzeugungskräftige Daten.', arabic: 'تقنع البيانات القوية اللجنة.' },
      { german: 'Die Rede war überzeugungskräftig.', arabic: 'كان الخطاب مقنعاً للغاية.' },
      { german: 'Überzeugungskräftige Argumente.', arabic: 'تدعم الحجج القوية القرار.' }
    ],
    question1: {
      questionGerman: 'Ist der Einwand überzeugungskräftig?',
      questionArabic: 'هل الاعتراض مقنع؟',
      answerGerman: 'Nein, die Quelle ist fragwürdig.',
      answerArabic: 'لا، المصدر مشكوك فيه.'
    },
    sentences2: [
      { german: 'Fragwürdige Methoden meiden.', arabic: 'نتجنب الأساليب المشكوك فيها.' },
      { german: 'Die Begründung war fragwürdig.', arabic: 'كان التعليل مشكوكاً فيه.' },
      { german: 'Fragwürdige Links prüfen.', arabic: 'نفحص الروابط المشكوك فيها.' }
    ],
    question2: {
      questionGerman: 'Ist die Warnung fragwürdig?',
      questionArabic: 'هل التحذير مشكوك فيه؟',
      answerGerman: 'Nein, sie ist überzeugungskräftig.',
      answerArabic: 'لا، إنه مقنع بقوة.'
    }
  },
  {
    id: 367,
    level: 'B1',
    german1: 'wettbewerbsfähig',
    arabic1: 'قادر على المنافسة',
    german2: 'rückständig',
    arabic2: 'متخلف',
    sentences1: [
      { german: 'Wettbewerbsfähige Preise.', arabic: 'تجذب الأسعار التنافسية العملاء.' },
      { german: 'Das Produkt ist wettbewerbsfähig.', arabic: 'المنتج قادر على المنافسة.' },
      { german: 'Wettbewerbsfähige Qualität.', arabic: 'تضمن الجودة التنافسية البقاء.' }
    ],
    question1: {
      questionGerman: 'Ist der Markt wettbewerbsfähig?',
      questionArabic: 'هل السوق تنافسي؟',
      answerGerman: 'Nein, diese Technik ist rückständig.',
      answerArabic: 'لا، هذه التقنية متخلفة.'
    },
    sentences2: [
      { german: 'Rückständige Technik bremst.', arabic: 'تعيق التقنية المتخلفة النمو.' },
      { german: 'Die Regeln wirkten rückständig.', arabic: 'بدت القواعد متخلفة.' },
      { german: 'Rückständige Prozesse ändern.', arabic: 'نغير العمليات المتخلفة.' }
    ],
    question2: {
      questionGerman: 'Ist das Angebot rückständig?',
      questionArabic: 'هل العرض متخلف؟',
      answerGerman: 'Nein, es ist wettbewerbsfähig.',
      answerArabic: 'لا، إنه قادر على المنافسة.'
    }
  },
  {
    id: 368,
    level: 'B1',
    german1: 'unangefochten',
    arabic1: 'بلا منازع',
    german2: 'angefochten',
    arabic2: 'محل طعن',
    sentences1: [
      { german: 'Unangefochtene Standards.', arabic: 'تسهل المعايير الراسخة التكامل.' },
      { german: 'Die Führung ist unangefochten.', arabic: 'القيادة بلا منازع.' },
      { german: 'Unangefochtene Werte.', arabic: 'تمنح القيم الثابتة استقراراً.' }
    ],
    question1: {
      questionGerman: 'Ist die Position unangefochten?',
      questionArabic: 'هل الموقف بلا منازع؟',
      answerGerman: 'Nein, der Bescheid ist angefochten.',
      answerArabic: 'لا، القرار محل طعن.'
    },
    sentences2: [
      { german: 'Angefochtene Urteile prüfen.', arabic: 'تفحص المحكمة الأحكام المطعون فيها.' },
      { german: 'Die Regel blieb angefochten.', arabic: 'بقيت القاعدة محل نزاع.' },
      { german: 'Angefochtene Zahlen klären.', arabic: 'نوضح الأرقام المتنازع عليها.' }
    ],
    question2: {
      questionGerman: 'Ist die Entscheidung angefochten?',
      questionArabic: 'هل القرار محل طعن؟',
      answerGerman: 'Nein, sie ist unangefochten.',
      answerArabic: 'لا، إنه بلا منازع.'
    }
  },
  {
    id: 369,
    level: 'B1',
    german1: 'unwiderlegbar',
    arabic1: 'لا يُدحض',
    german2: 'widerlegbar',
    arabic2: 'قابل للدحض',
    sentences1: [
      { german: 'Unwiderlegbare Beweise.', arabic: 'تحسم الأدلة التي لا تُدحض القضية.' },
      { german: 'Der Befund ist unwiderlegbar.', arabic: 'النتيجة لا تُدحض.' },
      { german: 'Unwiderlegbare Fakten.', arabic: 'تمنح الوقائع الدامغة يقيناً.' }
    ],
    question1: {
      questionGerman: 'Ist der Beweis unwiderlegbar?',
      questionArabic: 'هل الدليل لا يُدحض؟',
      answerGerman: 'Nein, diese These ist widerlegbar.',
      answerArabic: 'لا، هذه الأطروحة قابلة للدحض.'
    },
    sentences2: [
      { german: 'Widerlegbare Hypothesen.', arabic: 'تخضع الفرضيات القابلة للدحض للاختبار.' },
      { german: 'Die Behauptung war widerlegbar.', arabic: 'كان الادعاء قابلاً للدحض.' },
      { german: 'Widerlegbare Quellen meiden.', arabic: 'نراجع المصادر القابلة للدحض.' }
    ],
    question2: {
      questionGerman: 'Ist die Angabe widerlegbar?',
      questionArabic: 'هل البيان قابل للدحض؟',
      answerGerman: 'Nein, sie ist unwiderlegbar.',
      answerArabic: 'لا، إنه لا يُدحض.'
    }
  },
  {
    id: 370,
    level: 'B1',
    german1: 'vorausschauend',
    arabic1: 'استباقي',
    german2: 'reaktiv',
    arabic2: 'ردّي',
    sentences1: [
      { german: 'Vorausschauende Planung.', arabic: 'يمنع التخطيط الاستباقي الأعطال.' },
      { german: 'Das Team handelt vorausschauend.', arabic: 'يتصرف الفريق ببُعد نظر.' },
      { german: 'Vorausschauende Tests.', arabic: 'تكشف الاختبارات المبكرة الثغرات.' }
    ],
    question1: {
      questionGerman: 'Ist die Strategie vorausschauend?',
      questionArabic: 'هل الاستراتيجية استباقية؟',
      answerGerman: 'Nein, der Ablauf ist reaktiv.',
      answerArabic: 'لا، الإجراء ردّي.'
    },
    sentences2: [
      { german: 'Reaktive Schritte kosten.', arabic: 'تستنزف الخطوات المتأخرة الموارد.' },
      { german: 'Die Antwort blieb reaktiv.', arabic: 'بقي الرد ردّ فعل.' },
      { german: 'Reaktive Maßnahmen ändern.', arabic: 'نطور الإجراءات إلى وقائية.' }
    ],
    question2: {
      questionGerman: 'Ist die Entscheidung reaktiv?',
      questionArabic: 'هل القرار ردّي؟',
      answerGerman: 'Nein, sie ist vorausschauend.',
      answerArabic: 'لا، إنه استباقي.'
    }
  },
  {
    id: 371,
    level: 'B1',
    german1: 'unverfälscht',
    arabic1: 'أصيل غير مزيف',
    german2: 'verfälscht',
    arabic2: 'مزيف',
    sentences1: [
      { german: 'Unverfälschte Daten sichern.', arabic: 'تضمن البيانات الأصلية صحة القرار.' },
      { german: 'Der Bericht ist unverfälscht.', arabic: 'التقرير غير محرّف.' },
      { german: 'Unverfälschte Quellen.', arabic: 'تزيد المصادر الأصلية الموثوقية.' }
    ],
    question1: {
      questionGerman: 'Ist der Ton unverfälscht?',
      questionArabic: 'هل النبرة أصيلة؟',
      answerGerman: 'Nein, die Kopie ist verfälscht.',
      answerArabic: 'لا، النسخة مزيفة.'
    },
    sentences2: [
      { german: 'Verfälschte Angaben stoppen.', arabic: 'توقف البيانات المزيفة الاعتماد.' },
      { german: 'Das Bild wirkte verfälscht.', arabic: 'بدت الصورة محرّفة.' },
      { german: 'Verfälschte Berichte prüfen.', arabic: 'نفحص التقارير المشكوك في صحتها.' }
    ],
    question2: {
      questionGerman: 'Wirkt der Ausdruck verfälscht?',
      questionArabic: 'هل يبدو التعبير مزيفاً؟',
      answerGerman: 'Nein, er ist unverfälscht.',
      answerArabic: 'لا، إنه أصيل وطبيعي.'
    }
  },
  {
    id: 372,
    level: 'B1',
    german1: 'verbindend',
    arabic1: 'جامع',
    german2: 'trennend',
    arabic2: 'مفرّق',
    sentences1: [
      { german: 'Verbindende Ziele stärken.', arabic: 'تقوّي الأهداف الجامعة الفريق.' },
      { german: 'Der Dialog wirkt verbindend.', arabic: 'يبدو الحوار جامعاً.' },
      { german: 'Verbindende Regeln helfen.', arabic: 'تساعد القواعد الجامعة في التوافق.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot verbindend?',
      questionArabic: 'هل العرض جامع؟',
      answerGerman: 'Nein, die Grenze wirkt trennend.',
      answerArabic: 'لا، يبدو الحد فاصلاً.'
    },
    sentences2: [
      { german: 'Trennende Begriffe meiden.', arabic: 'نتجنب المصطلحات المفرّقة.' },
      { german: 'Die Mauer wirkte trennend.', arabic: 'بدا الجدار فاصلاً.' },
      { german: 'Trennende Regeln prüfen.', arabic: 'نراجع القيود الفاصلة.' }
    ],
    question2: {
      questionGerman: 'Ist die Bedingung trennend?',
      questionArabic: 'هل الشرط مفرّق؟',
      answerGerman: 'Nein, sie ist verbindend.',
      answerArabic: 'لا، إنه جامع.'
    }
  },
  {
    id: 373,
    level: 'B1',
    german1: 'unbeirrt',
    arabic1: 'ثابت لا ينثني',
    german2: 'wankelmütig',
    arabic2: 'متقلب الرأي',
    sentences1: [
      { german: 'Unbeirrte Arbeit zahlt sich.', arabic: 'يثمر العمل الثابت في النهاية.' },
      { german: 'Sie verfolgte das Ziel unbeirrt.', arabic: 'تابعت الهدف بثبات.' },
      { german: 'Unbeirrte Teams halten.', arabic: 'تحافظ الفرق الثابتة على المسار.' }
    ],
    question1: {
      questionGerman: 'Ist die Gruppe unbeirrt?',
      questionArabic: 'هل المجموعة ثابتة؟',
      answerGerman: 'Nein, die Meinung war wankelmütig.',
      answerArabic: 'لا، كان الرأي متقلباً.'
    },
    sentences2: [
      { german: 'Wankelmütige Pläne stören.', arabic: 'تربك الخطط المتقلبة التنفيذ.' },
      { german: 'Er zeigte sich wankelmütig.', arabic: 'أظهر تقلباً في الرأي.' },
      { german: 'Wankelmütige Zusagen.', arabic: 'تؤخر الوعود المتقلبة القرار.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Team wankelmütig?',
      questionArabic: 'هل يبقى الفريق متقلباً؟',
      answerGerman: 'Nein, es arbeitet unbeirrt weiter.',
      answerArabic: 'لا، يواصل العمل بثبات.'
    }
  },
  {
    id: 374,
    level: 'B1',
    german1: 'überlebensfähig',
    arabic1: 'قابل للاستمرار',
    german2: 'lebensunfähig',
    arabic2: 'غير قابل للبقاء',
    sentences1: [
      { german: 'Überlebensfähige Modelle.', arabic: 'تتكيف النماذج القابلة للاستمرار.' },
      { german: 'Das Konzept ist überlebensfähig.', arabic: 'المفهوم قابل للاستمرار.' },
      { german: 'Überlebensfähige Netze.', arabic: 'تتحمل الشبكات المرنة الأزمات.' }
    ],
    question1: {
      questionGerman: 'Ist der Betrieb überlebensfähig?',
      questionArabic: 'هل التشغيل قابل للاستمرار؟',
      answerGerman: 'Nein, ohne Basis ist er lebensunfähig.',
      answerArabic: 'لا، هو غير قابل للبقاء من دون أساس.'
    },
    sentences2: [
      { german: 'Lebensunfähige Pläne ändern.', arabic: 'نعدل الخطط غير القابلة للاستمرار.' },
      { german: 'Der Entwurf war lebensunfähig.', arabic: 'كانت المسودة غير قابلة للتطبيق.' },
      { german: 'Lebensunfähige Modelle prüfen.', arabic: 'نراجع النماذج المتعثرة.' }
    ],
    question2: {
      questionGerman: 'Ist das Projekt lebensunfähig?',
      questionArabic: 'هل المشروع غير قابل للبقاء؟',
      answerGerman: 'Nein, es ist überlebensfähig.',
      answerArabic: 'لا، إنه قابل للاستمرار.'
    }
  },
  {
    id: 375,
    level: 'B1',
    german1: 'tiefsinnig',
    arabic1: 'عميق المعنى',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Tiefsinnige Fragen fördern.', arabic: 'تعمّق الأسئلة العميقة النقاش.' },
      { german: 'Der Text wirkt tiefsinnig.', arabic: 'يبدو النص عميق المعنى.' },
      { german: 'Tiefsinnige Gedanken.', arabic: 'تفتح التأملات العميقة رؤى جديدة.' }
    ],
    question1: {
      questionGerman: 'Ist der Beitrag tiefsinnig?',
      questionArabic: 'هل المساهمة عميقة المعنى؟',
      answerGerman: 'Nein, der Blick blieb oberflächlich.',
      answerArabic: 'لا، بقيت النظرة سطحية.'
    },
    sentences2: [
      { german: 'Oberflächliche Prüfungen.', arabic: 'تغفل الفحوصات السطحية الأعطال.' },
      { german: 'Der Bericht wirkte oberflächlich.', arabic: 'بدا التقرير سطحياً.' },
      { german: 'Oberflächliche Antworten helfen.', arabic: 'لا تفيد الإجابات السطحية كثيراً.' }
    ],
    question2: {
      questionGerman: 'Ist die These oberflächlich?',
      questionArabic: 'هل الأطروحة سطحية؟',
      answerGerman: 'Nein, sie ist tiefsinnig.',
      answerArabic: 'لا، إنها عميقة المعنى.'
    }
  },
  {
    id: 376,
    level: 'B1',
    german1: 'unverändert',
    arabic1: 'دون تغيير',
    german2: 'geändert',
    arabic2: 'معدّل',
    sentences1: [
      { german: 'Unveränderte Regeln gelten.', arabic: 'تسري القواعد من دون تغيير.' },
      { german: 'Die Lage ist unverändert.', arabic: 'الوضع كما هو من دون تغيير.' },
      { german: 'Unveränderte Werte liegen vor.', arabic: 'تتوفر القيم الأصلية.' }
    ],
    question1: {
      questionGerman: 'Ist der Plan unverändert?',
      questionArabic: 'هل الخطة من دون تغيير؟',
      answerGerman: 'Nein, die Frist ist geändert.',
      answerArabic: 'لا، المهلة معدّلة.'
    },
    sentences2: [
      { german: 'Geänderte Daten prüfen.', arabic: 'نفحص البيانات المعدّلة.' },
      { german: 'Der Ablauf wirkte geändert.', arabic: 'بدا الإجراء معدّلاً.' },
      { german: 'Geänderte Bedingungen.', arabic: 'تتطلب الظروف المعدّلة مراجعة.' }
    ],
    question2: {
      questionGerman: 'Ist das Ergebnis geändert?',
      questionArabic: 'هل النتيجة معدّلة؟',
      answerGerman: 'Nein, es bleibt unverändert.',
      answerArabic: 'لا، تبقى من دون تغيير.'
    }
  },
  {
    id: 377,
    level: 'B1',
    german1: 'unbestreitbar',
    arabic1: 'لا يُنكر',
    german2: 'fraglich',
    arabic2: 'مشكوك فيه',
    sentences1: [
      { german: 'Unbestreitbare Fakten.', arabic: 'تنهي الوقائع التي لا تُنكر الخلاف.' },
      { german: 'Der Nutzen ist unbestreitbar.', arabic: 'المنفعة لا تُنكر.' },
      { german: 'Unbestreitbare Fortschritte.', arabic: 'تظهر تطورات واضحة.' }
    ],
    question1: {
      questionGerman: 'Ist der Wert unbestreitbar?',
      questionArabic: 'هل القيمة لا تُنكر؟',
      answerGerman: 'Nein, der Nutzen ist fraglich.',
      answerArabic: 'لا، المنفعة مشكوك فيها.'
    },
    sentences2: [
      { german: 'Fragliche Werte prüfen.', arabic: 'نفحص القيم المشكوك فيها.' },
      { german: 'Der Erfolg blieb fraglich.', arabic: 'بقي النجاح مشكوكاً فيه.' },
      { german: 'Fragliche Quellen meiden.', arabic: 'نتجنب المصادر المشكوك فيها.' }
    ],
    question2: {
      questionGerman: 'Ist das Beispiel fraglich?',
      questionArabic: 'هل المثال مشكوك فيه؟',
      answerGerman: 'Nein, die Daten sind unbestreitbar.',
      answerArabic: 'لا، البيانات لا تُنكر.'
    }
  },
  {
    id: 378,
    level: 'B1',
    german1: 'zukunftsträchtig',
    arabic1: 'واعد بالمستقبل',
    german2: 'überholt',
    arabic2: 'متجاوز',
    sentences1: [
      { german: 'Zukunftsträchtige Felder.', arabic: 'تجذب المجالات الواعدة الاستثمار.' },
      { german: 'Das Projekt ist zukunftsträchtig.', arabic: 'المشروع واعد بالمستقبل.' },
      { german: 'Zukunftsträchtige Ideen.', arabic: 'تفتح الأفكار الواعدة فرصاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Branche zukunftsträchtig?',
      questionArabic: 'هل القطاع واعد؟',
      answerGerman: 'Nein, das Modell ist überholt.',
      answerArabic: 'لا، الطراز متجاوز.'
    },
    sentences2: [
      { german: 'Überholte Regeln bremsen.', arabic: 'تعيق القواعد المتجاوزة التنفيذ.' },
      { german: 'Die Liste wirkt überholt.', arabic: 'تبدو القائمة متجاوزة.' },
      { german: 'Überholte Systeme ersetzen.', arabic: 'نستبدل الأنظمة القديمة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Entwicklung überholt?',
      questionArabic: 'هل يبقى التطور متجاوزاً؟',
      answerGerman: 'Nein, der Bereich ist zukunftsträchtig.',
      answerArabic: 'لا، المجال واعد.'
    }
  },
  {
    id: 379,
    level: 'B1',
    german1: 'unverbindlich',
    arabic1: 'غير ملزم',
    german2: 'verbindlich',
    arabic2: 'ملزم',
    sentences1: [
      { german: 'Unverbindliche Hinweise.', arabic: 'تساعد الإرشادات غير الملزمة المبتدئين.' },
      { german: 'Die Auskunft ist unverbindlich.', arabic: 'الإفادة غير ملزمة.' },
      { german: 'Unverbindliche Schätzungen.', arabic: 'توضح التقديرات الأولية النطاق.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot unverbindlich?',
      questionArabic: 'هل العرض غير ملزم؟',
      answerGerman: 'Nein, der Vertrag ist verbindlich.',
      answerArabic: 'لا، العقد ملزم.'
    },
    sentences2: [
      { german: 'Verbindliche Fristen sichern.', arabic: 'تضمن المواعيد الملزمة التسليم.' },
      { german: 'Die Zusage gilt verbindlich.', arabic: 'يسري الالتزام بشكل ملزم.' },
      { german: 'Verbindliche Regeln schützen.', arabic: 'تحمي القواعد الملزمة الأطراف.' }
    ],
    question2: {
      questionGerman: 'Ist die Zusage verbindlich?',
      questionArabic: 'هل التعهد ملزم؟',
      answerGerman: 'Nein, die Auskunft ist unverbindlich.',
      answerArabic: 'لا، الإفادة غير ملزمة.'
    }
  },
  {
    id: 380,
    level: 'B1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'unglaubwürdig',
    arabic2: 'غير موثوق',
    sentences1: [
      { german: 'Überzeugende Gründe.', arabic: 'توضح الأسباب المقنعة القرار.' },
      { german: 'Die Antwort war überzeugend.', arabic: 'كان الجواب مقنعاً.' },
      { german: 'Überzeugende Daten.', arabic: 'تدعم البيانات المقنعة التقرير.' }
    ],
    question1: {
      questionGerman: 'Ist der Vorschlag überzeugend?',
      questionArabic: 'هل الاقتراح مقنع؟',
      answerGerman: 'Nein, die Ausrede ist unglaubwürdig.',
      answerArabic: 'لا، العذر غير مقنع.'
    },
    sentences2: [
      { german: 'Unglaubwürdige Quellen meiden.', arabic: 'نتجنب المصادر غير الموثوقة.' },
      { german: 'Die Darstellung war unglaubwürdig.', arabic: 'كان العرض غير مقنع.' },
      { german: 'Unglaubwürdige Berichte schaden.', arabic: 'تضر التقارير غير الموثوقة بالثقة.' }
    ],
    question2: {
      questionGerman: 'Ist die Vermutung unglaubwürdig?',
      questionArabic: 'هل التخمين غير موثوق؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 381,
    level: 'B1',
    german1: 'unerschütterlich',
    arabic1: 'راسخ',
    german2: 'unsicher',
    arabic2: 'غير مؤكد',
    sentences1: [
      { german: 'Unerschütterlicher Halt.', arabic: 'يوفر الدعم الراسخ استقراراً.' },
      { german: 'Die Haltung ist unerschütterlich.', arabic: 'الموقف راسخ.' },
      { german: 'Unerschütterliche Ziele.', arabic: 'تحفظ الأهداف الراسخة التركيز.' }
    ],
    question1: {
      questionGerman: 'Ist der Kurs unerschütterlich?',
      questionArabic: 'هل المسار راسخ؟',
      answerGerman: 'Nein, die Lage ist noch unsicher.',
      answerArabic: 'لا، الوضع لا يزال غير مؤكد.'
    },
    sentences2: [
      { german: 'Unsichere Daten prüfen.', arabic: 'نفحص البيانات غير المؤكدة.' },
      { german: 'Der Start war unsicher.', arabic: 'كانت البداية غير مؤكدة.' },
      { german: 'Unsichere Wege meiden.', arabic: 'نتجنب المسارات غير المؤكدة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Qualität unsicher?',
      questionArabic: 'هل تبقى الجودة غير مؤكدة؟',
      answerGerman: 'Nein, sie ist unerschütterlich.',
      answerArabic: 'لا، إنها راسخة.'
    }
  },
  {
    id: 382,
    level: 'B1',
    german1: 'tiefgreifend',
    arabic1: 'جذري',
    german2: 'punktuell',
    arabic2: 'موضعي',
    sentences1: [
      { german: 'Tiefgreifende Fragen.', arabic: 'توضح الأسئلة الجذرية المشكلة.' },
      { german: 'Die Reform ist tiefgreifend.', arabic: 'الإصلاح جذري.' },
      { german: 'Tiefgreifende Prüfungen.', arabic: 'تكشف الفحوصات العميقة العيوب.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung tiefgreifend?',
      questionArabic: 'هل التعديل جذري؟',
      answerGerman: 'Nein, der Eingriff ist punktuell.',
      answerArabic: 'لا، التدخل موضعي.'
    },
    sentences2: [
      { german: 'Punktuelle Tests sparen.', arabic: 'توفر الاختبارات الموضعية الوقت.' },
      { german: 'Die Maßnahme blieb punktuell.', arabic: 'بقي الإجراء موضعياً.' },
      { german: 'Punktuelle Updates helfen.', arabic: 'تعالج التحديثات الموضعية خللاً محدداً.' }
    ],
    question2: {
      questionGerman: 'Ist die Pflege punktuell?',
      questionArabic: 'هل الصيانة موضعية؟',
      answerGerman: 'Nein, sie erfolgt tiefgreifend.',
      answerArabic: 'لا، تتم بشكل جذري.'
    }
  },
  {
    id: 383,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'ضروري لا غنى عنه',
    german2: 'entbehrlich',
    arabic2: 'يمكن الاستغناء عنه',
    sentences1: [
      { german: 'Unverzichtbare Daten.', arabic: 'نحفظ البيانات الضرورية.' },
      { german: 'Der Schritt ist unverzichtbar.', arabic: 'الخطوة لا غنى عنها.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تحمي القواعد الأساسية النظام.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Schritt unverzichtbar?',
      questionArabic: 'هل هذه الخطوة ضرورية؟',
      answerGerman: 'Nein, der Anhang ist entbehrlich.',
      answerArabic: 'لا، الملحق يمكن الاستغناء عنه.'
    },
    sentences2: [
      { german: 'Entbehrliche Felder streichen.', arabic: 'نحذف الحقول التي يمكن الاستغناء عنها.' },
      { german: 'Die Kopie war entbehrlich.', arabic: 'كان الاستغناء عن النسخة ممكناً.' },
      { german: 'Entbehrliche Schritte kürzen.', arabic: 'نختصر الخطوات القابلة للاستغناء.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz entbehrlich?',
      questionArabic: 'هل يمكن الاستغناء عن الملاحظة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها ضرورية.'
    }
  },
  {
    id: 384,
    level: 'B1',
    german1: 'zukunftssicher',
    arabic1: 'مؤمَّن للمستقبل',
    german2: 'rückständig',
    arabic2: 'متخلف',
    sentences1: [
      { german: 'Zukunftssichere Pläne.', arabic: 'تتحمل الخطط المستقبلية التوسع.' },
      { german: 'Die Lösung ist zukunftssicher.', arabic: 'الحل مؤمَّن للمستقبل.' },
      { german: 'Zukunftssichere Netze.', arabic: 'تطيل الشبكات الحديثة العمر.' }
    ],
    question1: {
      questionGerman: 'Ist die Technik zukunftssicher?',
      questionArabic: 'هل التقنية مؤمَّنة للمستقبل؟',
      answerGerman: 'Nein, diese Methode ist rückständig.',
      answerArabic: 'لا، هذه الطريقة متخلفة.'
    },
    sentences2: [
      { german: 'Rückständige Technik bremst.', arabic: 'تعيق التقنية المتخلفة النمو.' },
      { german: 'Die Regeln wirkten rückständig.', arabic: 'بدت القواعد متخلفة.' },
      { german: 'Rückständige Prozesse ändern.', arabic: 'نغير العمليات المتخلفة.' }
    ],
    question2: {
      questionGerman: 'Ist die Software rückständig?',
      questionArabic: 'هل البرمجية متخلفة؟',
      answerGerman: 'Nein, sie ist zukunftssicher.',
      answerArabic: 'لا، إنها مؤمَّنة للمستقبل.'
    }
  },
  {
    id: 385,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'herkömmlich',
    arabic2: 'تقليدي',
    sentences1: [
      { german: 'Wegweisende Ideen.', arabic: 'تغير الأفكار الرائدة الممارسات.' },
      { german: 'Der Ansatz ist wegweisend.', arabic: 'النهج رائد.' },
      { german: 'Wegweisende Studien.', arabic: 'توجه الدراسات الرائدة البحث.' }
    ],
    question1: {
      questionGerman: 'Ist die Methode wegweisend?',
      questionArabic: 'هل الطريقة رائدة؟',
      answerGerman: 'Nein, der Weg ist herkömmlich.',
      answerArabic: 'لا، المسار تقليدي.'
    },
    sentences2: [
      { german: 'Herkömmliche Formen.', arabic: 'تعمل الأشكال التقليدية بثبات.' },
      { german: 'Die Technik blieb herkömmlich.', arabic: 'بقيت التقنية مألوفة.' },
      { german: 'Herkömmliche Regeln.', arabic: 'نراجع القواعد التقليدية.' }
    ],
    question2: {
      questionGerman: 'Ist das System herkömmlich?',
      questionArabic: 'هل النظام تقليدي؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 386,
    level: 'B1',
    german1: 'unangebracht',
    arabic1: 'غير ملائم',
    german2: 'angemessen',
    arabic2: 'مناسب',
    sentences1: [
      { german: 'Unangebrachte Bemerkungen.', arabic: 'تفسد الملاحظات غير الملائمة الحوار.' },
      { german: 'Der Ton war unangebracht.', arabic: 'كانت النبرة غير ملائمة.' },
      { german: 'Unangebrachte Eile.', arabic: 'تزيد العجلة غير الملائمة الأخطاء.' }
    ],
    question1: {
      questionGerman: 'War die Frage unangebracht?',
      questionArabic: 'هل كان السؤال غير ملائم؟',
      answerGerman: 'Nein, die Reaktion war angemessen.',
      answerArabic: 'لا، كان رد الفعل مناسباً.'
    },
    sentences2: [
      { german: 'Angemessene Fristen helfen.', arabic: 'تساعد المهل المناسبة على الجودة.' },
      { german: 'Der Preis ist angemessen.', arabic: 'السعر مناسب.' },
      { german: 'Angemessene Schritte prüfen.', arabic: 'نفحص الخطوات المتكافئة.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme angemessen?',
      questionArabic: 'هل الإجراء مناسب؟',
      answerGerman: 'Nein, sie ist unangebracht.',
      answerArabic: 'لا، إنه غير ملائم.'
    }
  },
  {
    id: 387,
    level: 'B1',
    german1: 'unbestritten',
    arabic1: 'لا خلاف عليه',
    german2: 'umstritten',
    arabic2: 'مثير للجدل',
    sentences1: [
      { german: 'Unbestrittene Fakten.', arabic: 'تدعم الوقائع المتفق عليها التقرير.' },
      { german: 'Der Erfolg ist unbestritten.', arabic: 'النجاح لا خلاف عليه.' },
      { german: 'Unbestrittene Werte.', arabic: 'تمنح القيم الثابتة وضوحاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Befund unbestritten?',
      questionArabic: 'هل النتيجة لا خلاف عليها؟',
      answerGerman: 'Nein, die Folge ist umstritten.',
      answerArabic: 'لا، النتيجة مثيرة للجدل.'
    },
    sentences2: [
      { german: 'Umstrittene Schritte.', arabic: 'تحتاج الخطوات المثيرة للجدل إلى نقاش.' },
      { german: 'Der Entwurf blieb umstritten.', arabic: 'بقيت المسودة مثيرة للجدل.' },
      { german: 'Umstrittene Regeln prüfen.', arabic: 'نفحص القواعد الخلافية.' }
    ],
    question2: {
      questionGerman: 'Ist die Regel umstritten?',
      questionArabic: 'هل القاعدة مثيرة للجدل؟',
      answerGerman: 'Nein, sie ist unbestritten.',
      answerArabic: 'لا، لا خلاف عليها.'
    }
  },
  {
    id: 388,
    level: 'B1',
    german1: 'unmissverständlich',
    arabic1: 'واضح لا لبس فيه',
    german2: 'unklar',
    arabic2: 'غير واضح',
    sentences1: [
      { german: 'Unmissverständliche Regeln.', arabic: 'تمنع القواعد القاطعة الالتباس.' },
      { german: 'Die Antwort war unmissverständlich.', arabic: 'كان الجواب واضحاً لا لبس فيه.' },
      { german: 'Unmissverständliche Texte.', arabic: 'تسهل النصوص الدقيقة العمل.' }
    ],
    question1: {
      questionGerman: 'Ist die Anleitung unmissverständlich?',
      questionArabic: 'هل التعليمات لا لبس فيها؟',
      answerGerman: 'Nein, ein Punkt ist unklar.',
      answerArabic: 'لا، نقطة واحدة غير واضحة.'
    },
    sentences2: [
      { german: 'Unklare Formulierungen.', arabic: 'تؤخر الصياغات الغامضة التنفيذ.' },
      { german: 'Die Ursache ist noch unklar.', arabic: 'السبب لا يزال غير واضح.' },
      { german: 'Unklare Ziele bremsen.', arabic: 'تعيق الأهداف الغامضة الفريق.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis unklar?',
      questionArabic: 'هل التنبيه غير واضح؟',
      answerGerman: 'Nein, er ist unmissverständlich.',
      answerArabic: 'لا، إنه واضح لا لبس فيه.'
    }
  },
  {
    id: 389,
    level: 'B1',
    german1: 'verantwortungsbewusst',
    arabic1: 'واعي المسؤولية',
    german2: 'leichtsinnig',
    arabic2: 'مستهتر',
    sentences1: [
      { german: 'Verantwortungsbewusstes Handeln.', arabic: 'يحمي التصرف المسؤول البيانات.' },
      { german: 'Das Team plant verantwortungsbewusst.', arabic: 'يخطط الفريق بوعي للمسؤولية.' },
      { german: 'Verantwortungsbewusste Entscheider.', arabic: 'تزن القيادات المسؤولة المخاطر.' }
    ],
    question1: {
      questionGerman: 'Handelt die Leitung verantwortungsbewusst?',
      questionArabic: 'هل تتصرف الإدارة بمسؤولية؟',
      answerGerman: 'Nein, der Umgang war leichtsinnig.',
      answerArabic: 'لا، كان التعامل مستهتراً.'
    },
    sentences2: [
      { german: 'Leichtsinnige Fehler kosten.', arabic: 'تكلف الأخطاء المستهترة كثيراً.' },
      { german: 'Die Aktion wirkte leichtsinnig.', arabic: 'بدا الإجراء مستهتراً.' },
      { german: 'Leichtsinnige Zusagen meiden.', arabic: 'نتجنب الوعود المستهترة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Haltung leichtsinnig?',
      questionArabic: 'هل يبقى الموقف مستهتراً؟',
      answerGerman: 'Nein, sie ist verantwortungsbewusst.',
      answerArabic: 'لا، إنه واعٍ للمسؤولية.'
    }
  },
  {
    id: 390,
    level: 'B1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'schwach',
    arabic2: 'ضعيف',
    sentences1: [
      { german: 'Überzeugende Argumente.', arabic: 'تدعم الحجج المقنعة الخطة.' },
      { german: 'Der Vortrag war überzeugend.', arabic: 'كان العرض مقنعاً.' },
      { german: 'Überzeugende Fakten.', arabic: 'توضح الوقائع المقنعة الصورة.' }
    ],
    question1: {
      questionGerman: 'Ist die Begründung überzeugend?',
      questionArabic: 'هل التعليل مقنع؟',
      answerGerman: 'Nein, der Beleg ist schwach.',
      answerArabic: 'لا، الدليل ضعيف.'
    },
    sentences2: [
      { german: 'Schwache Signale prüfen.', arabic: 'نفحص الإشارات الضعيفة.' },
      { german: 'Die Wirkung blieb schwach.', arabic: 'بقي الأثر ضعيفاً.' },
      { german: 'Schwache Punkte stärken.', arabic: 'ندعم النقاط الضعيفة.' }
    ],
    question2: {
      questionGerman: 'Ist die Erklärung schwach?',
      questionArabic: 'هل التفسير ضعيف؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 391,
    level: 'B1',
    german1: 'unerschütterlich',
    arabic1: 'راسخ',
    german2: 'instabil',
    arabic2: 'غير مستقر',
    sentences1: [
      { german: 'Unerschütterliches Vertrauen.', arabic: 'تمنح الثقة الراسخة استقراراً.' },
      { german: 'Die Haltung ist unerschütterlich.', arabic: 'الموقف راسخ.' },
      { german: 'Unerschütterliche Ziele.', arabic: 'تساعد الأهداف الثابتة على الإنجاز.' }
    ],
    question1: {
      questionGerman: 'Ist das Netz unerschütterlich?',
      questionArabic: 'هل الشبكة راسخة؟',
      answerGerman: 'Nein, die Verbindung ist instabil.',
      answerArabic: 'لا، الاتصال غير مستقر.'
    },
    sentences2: [
      { german: 'Instabile Netze sichern.', arabic: 'نحمي الشبكات غير المستقرة.' },
      { german: 'Die Lage war instabil.', arabic: 'كان الوضع غير مستقر.' },
      { german: 'Instabile Werte prüfen.', arabic: 'نراجع القيم المتقلبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Basis instabil?',
      questionArabic: 'هل يبقى الأساس غير مستقر؟',
      answerGerman: 'Nein, sie ist unerschütterlich.',
      answerArabic: 'لا، إنه راسخ.'
    }
  },
  {
    id: 392,
    level: 'B1',
    german1: 'zukunftssicher',
    arabic1: 'مؤمَّن للمستقبل',
    german2: 'überholt',
    arabic2: 'متجاوز',
    sentences1: [
      { german: 'Zukunftssichere Netze.', arabic: 'تتحمل الشبكات المستقبلية النمو.' },
      { german: 'Die Technik ist zukunftssicher.', arabic: 'التقنية مؤمَّنة للمستقبل.' },
      { german: 'Zukunftssichere Standards.', arabic: 'تطيل المعايير الحديثة العمر.' }
    ],
    question1: {
      questionGerman: 'Ist die Lösung zukunftssicher?',
      questionArabic: 'هل الحل مؤمَّن للمستقبل؟',
      answerGerman: 'Nein, diese Form ist überholt.',
      answerArabic: 'لا، هذا الشكل متجاوز.'
    },
    sentences2: [
      { german: 'Überholte Regeln ändern.', arabic: 'نغير القواعد المتجاوزة.' },
      { german: 'Der Ablauf wirkte überholt.', arabic: 'بدا الإجراء متجاوزاً.' },
      { german: 'Überholte Modelle ersetzen.', arabic: 'نستبدل الطرازات القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan überholt?',
      questionArabic: 'هل عفا الزمن على الخطة؟',
      answerGerman: 'Nein, er ist zukunftssicher.',
      answerArabic: 'لا، إنها مؤمَّنة للمستقبل.'
    }
  },
  {
    id: 393,
    level: 'B1',
    german1: 'unverzichtbar',
    arabic1: 'لا غنى عنه',
    german2: 'überflüssig',
    arabic2: 'زائد عن الحاجة',
    sentences1: [
      { german: 'Unverzichtbare Daten.', arabic: 'نحمي البيانات الأساسية.' },
      { german: 'Die Prüfung ist unverzichtbar.', arabic: 'الفحص لا غنى عنه.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تمنع القواعد الأساسية الأخطاء.' }
    ],
    question1: {
      questionGerman: 'Ist der Schritt unverzichtbar?',
      questionArabic: 'هل الخطوة لا غنى عنها؟',
      answerGerman: 'Nein, die Kopie ist überflüssig.',
      answerArabic: 'لا، النسخة زائدة عن الحاجة.'
    },
    sentences2: [
      { german: 'Überflüssige Schritte streichen.', arabic: 'نحذف الخطوات الزائدة.' },
      { german: 'Der Zusatz war überflüssig.', arabic: 'كانت الإضافة زائدة عن الحاجة.' },
      { german: 'Überflüssige Felder kürzen.', arabic: 'نختصر الحقول الزائدة.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz überflüssig?',
      questionArabic: 'هل الملاحظة زائدة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها لا غنى عنها.'
    }
  },
  {
    id: 394,
    level: 'B1',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'rückständig',
    arabic2: 'متخلف',
    sentences1: [
      { german: 'Wegweisende Ideen.', arabic: 'تطبع الأفكار الرائدة المستقبل.' },
      { german: 'Die Studie ist wegweisend.', arabic: 'الدراسة رائدة.' },
      { german: 'Wegweisende Schritte.', arabic: 'تفتح الخطوات الرائدة آفاقاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Ansatz wegweisend?',
      questionArabic: 'هل النهج رائد؟',
      answerGerman: 'Nein, die Methode ist rückständig.',
      answerArabic: 'لا، هذه الطريقة متخلفة.'
    },
    sentences2: [
      { german: 'Rückständige Technik bremst.', arabic: 'تعيق التقنية المتخلفة النمو.' },
      { german: 'Die Regeln wirkten rückständig.', arabic: 'بدت القواعد متخلفة.' },
      { german: 'Rückständige Prozesse ändern.', arabic: 'نغير العمليات المتخلفة.' }
    ],
    question2: {
      questionGerman: 'Ist das System rückständig?',
      questionArabic: 'هل النظام متخلف؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 395,
    level: 'B1',
    german1: 'zielgerichtet',
    arabic1: 'موجَّه نحو الهدف',
    german2: 'unstrukturiert',
    arabic2: 'غير منظم',
    sentences1: [
      { german: 'Zielgerichtete Übung.', arabic: 'يساعد التدريب الموجَّه على التقدم.' },
      { german: 'Das Team arbeitet zielgerichtet.', arabic: 'يعمل الفريق بتوجيه واضح.' },
      { german: 'Zielgerichtete Fragen.', arabic: 'توفر الأسئلة الموجهة الوقت.' }
    ],
    question1: {
      questionGerman: 'Verläuft die Suche zielgerichtet?',
      questionArabic: 'هل يسير البحث بتوجيه؟',
      answerGerman: 'Nein, die Notizen sind unstrukturiert.',
      answerArabic: 'لا، الملاحظات غير منظمة.'
    },
    sentences2: [
      { german: 'Unstrukturierte Texte.', arabic: 'تصعّب النصوص غير المنظمة القراءة.' },
      { german: 'Die Runde wirkte unstrukturiert.', arabic: 'بدت الجلسة غير منظمة.' },
      { german: 'Unstrukturierte Daten ordnen.', arabic: 'ننظم البيانات العشوائية.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf unstrukturiert?',
      questionArabic: 'هل السير غير منظم؟',
      answerGerman: 'Nein, er ist zielgerichtet.',
      answerArabic: 'لا، إنه موجَّه نحو الهدف.'
    }
  },
  {
    id: 396,
    level: 'B1',
    german1: 'verbindlich',
    arabic1: 'ملزم',
    german2: 'unverbindlich',
    arabic2: 'غير ملزم',
    sentences1: [
      { german: 'Verbindliche Fristen sichern.', arabic: 'تضمن المواعيد الملزمة التسليم.' },
      { german: 'Die Zusage gilt verbindlich.', arabic: 'يسري الالتزام بشكل ملزم.' },
      { german: 'Verbindliche Regeln schützen.', arabic: 'تحمي القواعد الملزمة الأطراف.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot verbindlich?',
      questionArabic: 'هل العرض ملزم؟',
      answerGerman: 'Nein, die Auskunft ist unverbindlich.',
      answerArabic: 'لا، الإفادة غير ملزمة.'
    },
    sentences2: [
      { german: 'Unverbindliche Tipps helfen.', arabic: 'تفيد النصائح غير الملزمة غالباً.' },
      { german: 'Eine unverbindliche Schätzung.', arabic: 'نقدم تقديراً أولياً غير ملزم.' },
      { german: 'Unverbindliche Zusagen ändern.', arabic: 'تتغير الوعود غير الملزمة بسهولة.' }
    ],
    question2: {
      questionGerman: 'Ist die Auskunft unverbindlich?',
      questionArabic: 'هل الإفادة غير ملزمة؟',
      answerGerman: 'Nein, der Vertrag ist verbindlich.',
      answerArabic: 'لا، العقد ملزم.'
    }
  },
  {
    id: 397,
    level: 'B1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'unglaubwürdig',
    arabic2: 'غير موثوق',
    sentences1: [
      { german: 'Überzeugende Gründe liegen vor.', arabic: 'توجد أسباب مقنعة.' },
      { german: 'Der Vortrag wirkte überzeugend.', arabic: 'بدا العرض مقنعاً.' },
      { german: 'Überzeugende Beweise reichen.', arabic: 'تكفي الأدلة المقنعة للإثبات.' }
    ],
    question1: {
      questionGerman: 'Ist die Erklärung überzeugend?',
      questionArabic: 'هل التفسير مقنع؟',
      answerGerman: 'Nein, die Ausrede ist unglaubwürdig.',
      answerArabic: 'لا، العذر غير مقنع.'
    },
    sentences2: [
      { german: 'Unglaubwürdige Quellen meiden.', arabic: 'نتجنب المصادر غير الموثوقة.' },
      { german: 'Die Darstellung war unglaubwürdig.', arabic: 'كان العرض غير مقنع.' },
      { german: 'Unglaubwürdige Berichte schaden.', arabic: 'تضر التقارير غير الموثوقة بالثقة.' }
    ],
    question2: {
      questionGerman: 'Wirkt die Aussage unglaubwürdig?',
      questionArabic: 'هل يبدو التصريح غير مقنع؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 398,
    level: 'B1',
    german1: 'vielfältig',
    arabic1: 'متنوع',
    german2: 'eintönig',
    arabic2: 'رتيب',
    sentences1: [
      { german: 'Vielfältige Aufgaben fördern.', arabic: 'تنمي المهام المتنوعة المهارات.' },
      { german: 'Das Angebot ist vielfältig.', arabic: 'العرض متنوع.' },
      { german: 'Vielfältige Texte erweitern.', arabic: 'توسع النصوص المتنوعة المفردات.' }
    ],
    question1: {
      questionGerman: 'Ist das Programm vielfältig?',
      questionArabic: 'هل البرنامج متنوع؟',
      answerGerman: 'Nein, der Ablauf war eintönig.',
      answerArabic: 'لا، كان السير رتيباً.'
    },
    sentences2: [
      { german: 'Eintönige Routinen ermüden.', arabic: 'تُتعب العادات الرتيبة الذهن.' },
      { german: 'Die Strecke wirkte eintönig.', arabic: 'بدا المسار رتيباً.' },
      { german: 'Eintönige Arbeit senkt Fokus.', arabic: 'يخفض العمل الرتيب التركيز.' }
    ],
    question2: {
      questionGerman: 'Ist die Aufgabe eintönig?',
      questionArabic: 'هل المهمة رتيبة؟',
      answerGerman: 'Nein, sie ist vielfältig.',
      answerArabic: 'لا، إنها متنوعة.'
    }
  },
  {
    id: 399,
    level: 'B1',
    german1: 'anspruchsvoll',
    arabic1: 'رفيع المستوى',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Anspruchsvolle Ziele fordern.', arabic: 'تتطلب الأهداف الرفيعة جهداً.' },
      { german: 'Die Prüfung ist anspruchsvoll.', arabic: 'الامتحان متطلب.' },
      { german: 'Anspruchsvolle Texte lohnen.', arabic: 'تجدي النصوص العميقة في التعلم.' }
    ],
    question1: {
      questionGerman: 'Ist die Analyse anspruchsvoll?',
      questionArabic: 'هل التحليل رفيع المستوى؟',
      answerGerman: 'Nein, der Überblick blieb oberflächlich.',
      answerArabic: 'لا، بقي العرض سطحياً.'
    },
    sentences2: [
      { german: 'Oberflächliche Prüfungen.', arabic: 'تغفل الفحوصات السطحية الأعطال.' },
      { german: 'Der Bericht wirkte oberflächlich.', arabic: 'بدا التقرير سطحياً.' },
      { german: 'Oberflächliche Antworten helfen.', arabic: 'لا تفيد الإجابات السطحية كثيراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Beitrag oberflächlich?',
      questionArabic: 'هل المساهمة سطحية؟',
      answerGerman: 'Nein, sie ist anspruchsvoll.',
      answerArabic: 'لا، إنها رفيعة المستوى.'
    }
  },
  {
    id: 400,
    level: 'B1',
    german1: 'eigenständig',
    arabic1: 'مستقل بذاته',
    german2: 'fremdbestimmt',
    arabic2: 'مسيَّر من الخارج',
    sentences1: [
      { german: 'Eigenständige Lösungen helfen.', arabic: 'تساعد الحلول المستقلة على التطور.' },
      { german: 'Das Modul läuft eigenständig.', arabic: 'تعمل الوحدة بشكل مستقل.' },
      { german: 'Eigenständiges Lernen stärkt.', arabic: 'يقوّي التعلم المستقل الثقة.' }
    ],
    question1: {
      questionGerman: 'Arbeitet das Team eigenständig?',
      questionArabic: 'هل يعمل الفريق بشكل مستقل؟',
      answerGerman: 'Nein, der Zeitplan ist fremdbestimmt.',
      answerArabic: 'لا، الجدول مسيَّر من الخارج.'
    },
    sentences2: [
      { german: 'Fremdbestimmte Tage stressen.', arabic: 'ترهق الأيام المسيَّرة من الخارج.' },
      { german: 'Die Vorgabe wirkte fremdbestimmt.', arabic: 'بدا التوجيه مسيَّراً من الخارج.' },
      { german: 'Fremdbestimmte Ziele sinken.', arabic: 'تتراجع الأهداف غير الذاتية.' }
    ],
    question2: {
      questionGerman: 'Ist die Wahl fremdbestimmt?',
      questionArabic: 'هل الاختيار مسيَّر من الخارج؟',
      answerGerman: 'Nein, sie ist eigenständig.',
      answerArabic: 'لا، إنه مستقل بذاته.'
    }
  },
  {
    id: 631,
    level: 'B1',
    german1: 'selbstständig',
    arabic1: 'مستقل / يعمل لحسابه',
    german2: 'abhängig',
    arabic2: 'معتمد على غيره / تابع',
    sentences1: [
      { german: 'Sie arbeitet seit Jahren selbstständig.', arabic: 'تعمل مستقلة منذ سنوات.' },
      { german: 'Selbstständiges Lernen lohnt sich.', arabic: 'التعلم المستقل يستحق.' },
      { german: 'Er löst Aufgaben selbstständig.', arabic: 'يحل المهام بشكل مستقل.' }
    ],
    question1: {
      questionGerman: 'Läuft das Modul selbstständig?',
      questionArabic: 'هل تعمل الوحدة بشكل مستقل؟',
      answerGerman: 'Nein, sie ist noch abhängig.',
      answerArabic: 'لا، ما زالت معتمدة على غيرها.'
    },
    sentences2: [
      { german: 'Abhängige Systeme brauchen Updates.', arabic: 'الأنظمة التابعة تحتاج تحديثات.' },
      { german: 'Der Erfolg ist vom Plan abhängig.', arabic: 'النجاح يعتمد على الخطة.' },
      { german: 'Abhängige Entscheidungen dauern länger.', arabic: 'القرارات التابعة تستغرق وقتاً أطول.' }
    ],
    question2: {
      questionGerman: 'Bleibt die App abhängig?',
      questionArabic: 'هل يبقى التطبيق معتمداً؟',
      answerGerman: 'Nein, bald arbeitet sie selbstständig.',
      answerArabic: 'لا، قريباً يعمل بشكل مستقل.'
    }
  },
  {
    id: 632,
    level: 'B1',
    german1: 'zuverlässig',
    arabic1: 'جدير بالثقة / موثوق',
    german2: 'unzuverlässig',
    arabic2: 'غير موثوق',
    sentences1: [
      { german: 'Eine zuverlässige Quelle ist Gold wert.', arabic: 'المصدر الموثوق يساوي ذهباً.' },
      { german: 'Er kommt immer zuverlässig.', arabic: 'يأتي دائماً بموثوقية.' },
      { german: 'Zuverlässige Daten sparen Arbeit.', arabic: 'البيانات الموثوقة توفر العمل.' }
    ],
    question1: {
      questionGerman: 'Ist die Verbindung zuverlässig?',
      questionArabic: 'هل الاتصال موثوق؟',
      answerGerman: 'Nein, im Keller ist sie unzuverlässig.',
      answerArabic: 'لا، في القبو غير موثوق.'
    },
    sentences2: [
      { german: 'Unzuverlässige Infos führen irre.', arabic: 'المعلومات غير الموثوقة تضلِّل.' },
      { german: 'Der Plan wirkte unzuverlässig.', arabic: 'بدت الخطة غير موثوقة.' },
      { german: 'Unzuverlässige Zeiten nerven.', arabic: 'المواعيد غير الموثوقة تزعج.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Antwort unzuverlässig?',
      questionArabic: 'هل تبقى الإجابة غير موثوقة؟',
      answerGerman: 'Nein, nach Prüfung ist sie zuverlässig.',
      answerArabic: 'لا، بعد الفحص تصبح موثوقة.'
    }
  },
  {
    id: 633,
    level: 'B1',
    german1: 'verantwortlich',
    arabic1: 'مسؤول',
    german2: 'unverantwortlich',
    arabic2: 'غير مسؤول / طائش',
    sentences1: [
      { german: 'Wer ist für das Projekt verantwortlich?', arabic: 'من المسؤول عن المشروع؟' },
      { german: 'Verantwortliches Handeln zählt.', arabic: 'التصرف المسؤول مهم.' },
      { german: 'Sie fühlt sich verantwortlich.', arabic: 'تشعر بالمسؤولية.' }
    ],
    question1: {
      questionGerman: 'War die Entscheidung verantwortlich?',
      questionArabic: 'هل كان القرار مسؤولاً؟',
      answerGerman: 'Nein, ohne Test war sie unverantwortlich.',
      answerArabic: 'لا، بدون اختبار كان غير مسؤول.'
    },
    sentences2: [
      { german: 'Unverantwortliche Risiken vermeiden wir.', arabic: 'نتجنب المخاطر غير المسؤولة.' },
      { german: 'Das Tempo wirkt unverantwortlich.', arabic: 'السرعة تبدو غير مسؤولة.' },
      { german: 'Unverantwortliche Aussagen schaden.', arabic: 'التصريحات غير المسؤولة تضر.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Verhalten unverantwortlich?',
      questionArabic: 'هل يبقى السلوك غير مسؤول؟',
      answerGerman: 'Nein, mit Regeln wird es verantwortlich.',
      answerArabic: 'لا، بالقواعد يصبح مسؤولاً.'
    }
  },
  {
    id: 634,
    level: 'B1',
    german1: 'notwendig',
    arabic1: 'ضروري',
    german2: 'überflüssig',
    arabic2: 'زائد عن الحاجة / غير ضروري',
    sentences1: [
      { german: 'Ein Passwort ist hier notwendig.', arabic: 'كلمة المرور ضرورية هنا.' },
      { german: 'Notwendige Schritte planen wir vorab.', arabic: 'نخطط للخطوات الضرورية مسبقاً.' },
      { german: 'Die Pause war notwendig.', arabic: 'الاستراحة كانت ضرورية.' }
    ],
    question1: {
      questionGerman: 'Ist diese Kopie notwendig?',
      questionArabic: 'هل هذه النسخة ضرورية؟',
      answerGerman: 'Nein, sie ist überflüssig.',
      answerArabic: 'لا، زائدة عن الحاجة.'
    },
    sentences2: [
      { german: 'Überflüssige Fragen kürzen wir.', arabic: 'نختصر الأسئلة الزائدة.' },
      { german: 'Der Zusatz war überflüssig.', arabic: 'الإضافة كانت غير ضرورية.' },
      { german: 'Überflüssiger Lärm stört.', arabic: 'الضجيج الزائد يزعج.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Schritt überflüssig?',
      questionArabic: 'هل تبقى الخطوة زائدة؟',
      answerGerman: 'Nein, später wird er notwendig.',
      answerArabic: 'لا، لاحقاً تصبح ضرورية.'
    }
  },
  {
    id: 635,
    level: 'B1',
    german1: 'freiwillig',
    arabic1: 'تطوعي / اختياري',
    german2: 'pflichtgemäß',
    arabic2: 'بحكم الواجب / إلزامي',
    sentences1: [
      { german: 'Die Teilnahme ist freiwillig.', arabic: 'المشاركة اختيارية.' },
      { german: 'Freiwillige Hilfe wird geschätzt.', arabic: 'المساعدة التطوعية مقدَّرة.' },
      { german: 'Er arbeitet freiwillig im Verein.', arabic: 'يعمل تطوعاً في النادي.' }
    ],
    question1: {
      questionGerman: 'Ist die Meldung freiwillig?',
      questionArabic: 'هل الإبلاغ تطوعي؟',
      answerGerman: 'Nein, sie erfolgt pflichtgemäß.',
      answerArabic: 'لا، يتم بحكم الواجب.'
    },
    sentences2: [
      { german: 'Pflichtgemäße Berichte kommen pünktlich.', arabic: 'التقارير الواجبة تصل في موعدها.' },
      { german: 'Er handelte pflichtgemäß.', arabic: 'تصرف وفق واجبه.' },
      { german: 'Pflichtgemäße Angaben prüfen wir.', arabic: 'نفحص البيانات الإلزامية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Angabe pflichtgemäß?',
      questionArabic: 'هل يبقى البيان إلزامياً؟',
      answerGerman: 'Nein, im Test ist sie freiwillig.',
      answerArabic: 'لا، في الاختبار اختياري.'
    }
  },
  {
    id: 636,
    level: 'B1',
    german1: 'erfolgreich',
    arabic1: 'ناجح',
    german2: 'erfolglos',
    arabic2: 'غير ناجح',
    sentences1: [
      { german: 'Das Projekt war sehr erfolgreich.', arabic: 'كان المشروع ناجحاً جداً.' },
      { german: 'Erfolgreiche Teams teilen Wissen.', arabic: 'الفرق الناجحة تشارك المعرفة.' },
      { german: 'Sie startete erfolgreich.', arabic: 'بدأت بنجاح.' }
    ],
    question1: {
      questionGerman: 'War die Suche erfolgreich?',
      questionArabic: 'هل كان البحث ناجحاً؟',
      answerGerman: 'Nein, der erste Versuch blieb erfolglos.',
      answerArabic: 'لا، المحاولة الأولى كانت غير ناجحة.'
    },
    sentences2: [
      { german: 'Erfolglose Wege brechen wir ab.', arabic: 'نوقف المسارات غير الناجحة.' },
      { german: 'Die Bitte blieb erfolglos.', arabic: 'بقي الطلب دون جدوى.' },
      { german: 'Erfolglose Tests dokumentieren wir.', arabic: 'نوثق الاختبارات غير الناجحة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Versuch erfolglos?',
      questionArabic: 'هل تبقى المحاولة غير ناجحة؟',
      answerGerman: 'Nein, mit neuem Plan wird er erfolgreich.',
      answerArabic: 'لا، بخطة جديدة تنجح.'
    }
  },
  {
    id: 637,
    level: 'B1',
    german1: 'bekannt',
    arabic1: 'معروف',
    german2: 'unbekannt',
    arabic2: 'مجهول',
    sentences1: [
      { german: 'Der Ort ist vielen bekannt.', arabic: 'المكان معروف لكثيرين.' },
      { german: 'Bekannte Regeln helfen schnell.', arabic: 'القواعد المعروفة تساعد سريعاً.' },
      { german: 'Das Problem ist bekannt.', arabic: 'المشكلة معروفة.' }
    ],
    question1: {
      questionGerman: 'Ist der Absender bekannt?',
      questionArabic: 'هل المرسل معروف؟',
      answerGerman: 'Nein, die Nummer ist unbekannt.',
      answerArabic: 'لا، الرقم مجهول.'
    },
    sentences2: [
      { german: 'Unbekannte Dateien öffne ich nicht.', arabic: 'لا أفتح الملفات المجهولة.' },
      { german: 'Die Ursache bleibt unbekannt.', arabic: 'السبب يبقى مجهولاً.' },
      { german: 'Unbekannte Begriffe schlage ich nach.', arabic: 'أبحث عن المصطلحات المجهولة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Quelle unbekannt?',
      questionArabic: 'هل يبقى المصدر مجهولاً؟',
      answerGerman: 'Nein, bald wird sie bekannt.',
      answerArabic: 'لا، قريباً يُعرف.'
    }
  },
  {
    id: 638,
    level: 'B1',
    german1: 'neugierig',
    arabic1: 'فضولي',
    german2: 'gleichgültig',
    arabic2: 'لامبالٍ',
    sentences1: [
      { german: 'Kinder sind oft sehr neugierig.', arabic: 'الأطفال غالباً فضوليون جداً.' },
      { german: 'Neugierige Fragen bringen weiter.', arabic: 'الأسئلة الفضولية تأخذنا أبعد.' },
      { german: 'Ich bin neugierig auf das Ergebnis.', arabic: 'أنا فضولي لمعرفة النتيجة.' }
    ],
    question1: {
      questionGerman: 'Bist du neugierig auf den Film?',
      questionArabic: 'هل أنت فضولي للفيلم؟',
      answerGerman: 'Nein, das Thema ist mir gleichgültig.',
      answerArabic: 'لا، الموضوع لا يعنيني.'
    },
    sentences2: [
      { german: 'Gleichgültige Reaktionen bremsen.', arabic: 'ردود الفعل اللامبالية تعيق.' },
      { german: 'Er bleibt bei Streit gleichgültig.', arabic: 'يبقى لامبالياً عند الخلاف.' },
      { german: 'Gleichgültiger Ton wirkt kalt.', arabic: 'النبرة اللامبالية تبدو باردة.' }
    ],
    question2: {
      questionGerman: 'Bleibt er gleichgültig?',
      questionArabic: 'هل يبقى لامبالياً؟',
      answerGerman: 'Nein, beim Projekt wird er neugierig.',
      answerArabic: 'لا، في المشروع يصبح فضولياً.'
    }
  },
  {
    id: 639,
    level: 'B1',
    german1: 'ängstlich',
    arabic1: 'خائف / قلق',
    german2: 'beherzt',
    arabic2: 'مقدام / جريء',
    sentences1: [
      { german: 'Sie wirkt im Dunkeln ängstlich.', arabic: 'تبدو خائفة في الظلام.' },
      { german: 'Ängstliche Blicke verraten Unsicherheit.', arabic: 'النظرات القلقة تكشف التردد.' },
      { german: 'Der Hund war anfangs ängstlich.', arabic: 'كان الكلب خائفاً في البداية.' }
    ],
    question1: {
      questionGerman: 'Ist die Reaktion ängstlich?',
      questionArabic: 'هل رد الفعل خائف؟',
      answerGerman: 'Nein, der Schritt war beherzt.',
      answerArabic: 'لا، الخطوة كانت جريئة.'
    },
    sentences2: [
      { german: 'Beherztes Eingreifen rettet Zeit.', arabic: 'التدخل الجريء يوفر الوقت.' },
      { german: 'Sie traf eine beherzte Wahl.', arabic: 'اتخذت اختياراً جريئاً.' },
      { german: 'Beherzte Worte klären die Lage.', arabic: 'الكلمات الجريئة توضح الموقف.' }
    ],
    question2: {
      questionGerman: 'Bleibt sie beherzt?',
      questionArabic: 'هل تبقى جريئة؟',
      answerGerman: 'Nein, bei Sturm wirkt sie ängstlich.',
      answerArabic: 'لا، في العاصفة تبدو خائفة.'
    }
  },
  {
    id: 640,
    level: 'B1',
    german1: 'geduldig',
    arabic1: 'صبور',
    german2: 'ungeduldig',
    arabic2: 'غير صبور / نفد صبره',
    sentences1: [
      { german: 'Geduldige Lehrer erklären ruhig.', arabic: 'المعلمون الصبورون يشرحون بهدوء.' },
      { german: 'Beim Lernen bin ich geduldig.', arabic: 'في التعلم أنا صبور.' },
      { german: 'Geduldige Planung zahlt sich aus.', arabic: 'التخطيط الصبور يؤتي ثماره.' }
    ],
    question1: {
      questionGerman: 'Bist du im Stau geduldig?',
      questionArabic: 'هل أنت صبور في الزحام؟',
      answerGerman: 'Nein, ich werde schnell ungeduldig.',
      answerArabic: 'لا، أصبح غير صبور بسرعة.'
    },
    sentences2: [
      { german: 'Ungeduldige Klicks lösen Fehler aus.', arabic: 'النقرات المتعجلة تسبب أخطاء.' },
      { german: 'Die Gruppe wartete ungeduldig.', arabic: 'انتظرت المجموعة بنفاد صبر.' },
      { german: 'Ungeduldige Fragen stören.', arabic: 'الأسئلة المتعجلة تزعج.' }
    ],
    question2: {
      questionGerman: 'Bleibt er ungeduldig?',
      questionArabic: 'هل يبقى نفد صبره؟',
      answerGerman: 'Nein, nach der Pause ist er geduldig.',
      answerArabic: 'لا، بعد الاستراحة يصبح صبوراً.'
    }
  },
  {
    id: 641,
    level: 'B1',
    german1: 'großzügig',
    arabic1: 'كريم / سخي',
    german2: 'geizig',
    arabic2: 'بخيل',
    sentences1: [
      { german: 'Großzügige Spenden helfen vielen.', arabic: 'التبرعات السخية تساعد كثيرين.' },
      { german: 'Er gibt großzügig Tipps weiter.', arabic: 'يشارك النصائح بكرم.' },
      { german: 'Eine großzügige Frist entlastet.', arabic: 'المهلة السخية تخفف الضغط.' }
    ],
    question1: {
      questionGerman: 'Ist das Budget großzügig?',
      questionArabic: 'هل الميزانية سخية؟',
      answerGerman: 'Nein, sie ist ziemlich geizig.',
      answerArabic: 'لا، بخيلة إلى حد ما.'
    },
    sentences2: [
      { german: 'Geizige Kürzungen schaden Qualität.', arabic: 'التخفيضات البخيلة تضر الجودة.' },
      { german: 'Er spart manchmal geizig.', arabic: 'يدخر أحياناً ببخل.' },
      { german: 'Geizige Antworten helfen kaum.', arabic: 'الإجابات البخيلة لا تكاد تفيد.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Rahmen geizig?',
      questionArabic: 'هل يبقى الإطار بخيلاً؟',
      answerGerman: 'Nein, bei Erfolg wird er großzügig.',
      answerArabic: 'لا، عند النجاح يصبح سخياً.'
    }
  },
  {
    id: 642,
    level: 'B1',
    german1: 'anstrengend',
    arabic1: 'مرهق / شاق',
    german2: 'erholsam',
    arabic2: 'مريح / مجدد للنشاط',
    sentences1: [
      { german: 'Der Arbeitstag war anstrengend.', arabic: 'كان يوم العمل مرهقاً.' },
      { german: 'Anstrengende Touren brauchen Wasser.', arabic: 'الجولات الشاقة تحتاج ماءً.' },
      { german: 'Die Debatte wirkte anstrengend.', arabic: 'بدا النقاش مرهقاً.' }
    ],
    question1: {
      questionGerman: 'War das Wochenende anstrengend?',
      questionArabic: 'هل كانت عطلة نهاية الأسبوع مرهقة؟',
      answerGerman: 'Nein, der Urlaub war erholsam.',
      answerArabic: 'لا، الإجازة كانت مريحة.'
    },
    sentences2: [
      { german: 'Ein erholsamer Schlaf hilft sofort.', arabic: 'النوم المريح يساعد فوراً.' },
      { german: 'Erholsame Pausen klären den Kopf.', arabic: 'الاستراحات المريحة تصفي الذهن.' },
      { german: 'Der Abend verlief erholsam.', arabic: 'مرت الأمسية بهدوء وراحة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Pause erholsam?',
      questionArabic: 'هل تبقى الاستراحة مريحة؟',
      answerGerman: 'Nein, bei Lärm wird sie anstrengend.',
      answerArabic: 'لا، مع الضجيج تصبح مرهقة.'
    }
  },
  {
    id: 643,
    level: 'B1',
    german1: 'ordentlich',
    arabic1: 'مرتب / منظم',
    german2: 'chaotisch',
    arabic2: 'فوضوي',
    sentences1: [
      { german: 'Dein Schreibtisch ist sehr ordentlich.', arabic: 'مكتبك مرتب جداً.' },
      { german: 'Ordentliche Ordner sparen Zeit.', arabic: 'الملفات المرتبة توفر الوقت.' },
      { german: 'Sie führt ihre Notizen ordentlich.', arabic: 'تنظم ملاحظاتها بترتيب.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf ordentlich?',
      questionArabic: 'هل السير مرتب؟',
      answerGerman: 'Nein, ohne Plan ist er chaotisch.',
      answerArabic: 'لا، بدون خطة يكون فوضوياً.'
    },
    sentences2: [
      { german: 'Chaotische Ordner erschweren die Suche.', arabic: 'الملفات الفوضوية تصعّب البحث.' },
      { german: 'Der Start verlief chaotisch.', arabic: 'سارت البداية بشكل فوضوي.' },
      { german: 'Chaotische Mails gehen unter.', arabic: 'الرسائل الفوضوية تضيع.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Archiv chaotisch?',
      questionArabic: 'هل يبقى الأرشيف فوضوياً؟',
      answerGerman: 'Nein, wir machen es ordentlich.',
      answerArabic: 'لا، سنرتبه.'
    }
  },
  {
    id: 644,
    level: 'B1',
    german1: 'pünktlich',
    arabic1: 'ملتزم بالمواعيد',
    german2: 'unpünktlich',
    arabic2: 'غير ملتزم بالمواعيد',
    sentences1: [
      { german: 'Der Zug fährt heute pünktlich.', arabic: 'القطار يتحرك اليوم في موعده.' },
      { german: 'Pünktliche Gäste zeigen Respekt.', arabic: 'الضيوف الملتزمون يظهرون احتراماً.' },
      { german: 'Sie kommt immer pünktlich.', arabic: 'تأتي دائماً في الموعد.' }
    ],
    question1: {
      questionGerman: 'War der Bus pünktlich?',
      questionArabic: 'هل كانت الحافلة في موعدها؟',
      answerGerman: 'Nein, wegen Stau war er unpünktlich.',
      answerArabic: 'لا، بسبب الزحام تأخرت.'
    },
    sentences2: [
      { german: 'Unpünktliche Meldungen stören.', arabic: 'البلاغات المتأخرة تزعج.' },
      { german: 'Er war gestern unpünktlich.', arabic: 'كان متأخراً بالأمس.' },
      { german: 'Unpünktliche Züge nerven Pendler.', arabic: 'القطارات المتأخرة تزعج المسافرين.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Lieferung unpünktlich?',
      questionArabic: 'هل يبقى التوصيل متأخراً؟',
      answerGerman: 'Nein, ab Montag ist sie pünktlich.',
      answerArabic: 'لا، من الاثنين يكون في موعده.'
    }
  },
  {
    id: 645,
    level: 'B1',
    german1: 'aufmerksam',
    arabic1: 'منتبه / يقظ',
    german2: 'unaufmerksam',
    arabic2: 'غافل / غير منتبه',
    sentences1: [
      { german: 'Aufmerksame Leser bemerken Details.', arabic: 'القراء المنتبهون يلاحظون التفاصيل.' },
      { german: 'Er hört sehr aufmerksam zu.', arabic: 'يستمع بانتباه شديد.' },
      { german: 'Eine aufmerksame Frage hilft.', arabic: 'السؤال اليقظ يساعد.' }
    ],
    question1: {
      questionGerman: 'War die Gruppe aufmerksam?',
      questionArabic: 'هل كانت المجموعة منتبهة؟',
      answerGerman: 'Nein, einige wirkten unaufmerksam.',
      answerArabic: 'لا، بدا البعض غير منتبه.'
    },
    sentences2: [
      { german: 'Unaufmerksames Lesen führt zu Fehlern.', arabic: 'القراءة الغافلة تؤدي لأخطاء.' },
      { german: 'Sie klickte unaufmerksam weiter.', arabic: 'تابعت النقر دون انتباه.' },
      { german: 'Unaufmerksame Fahrer übersehen Schilder.', arabic: 'السائقون الغافلون يتجاهلون اللافتات.' }
    ],
    question2: {
      questionGerman: 'Bleibt er unaufmerksam?',
      questionArabic: 'هل يبقى غير منتبه؟',
      answerGerman: 'Nein, mit Notizen wird er aufmerksam.',
      answerArabic: 'لا، بالملاحظات يصبح منتبهاً.'
    }
  },
  {
    id: 646,
    level: 'B1',
    german1: 'optimistisch',
    arabic1: 'متفائل',
    german2: 'pessimistisch',
    arabic2: 'متشائم',
    sentences1: [
      { german: 'Optimistische Pläne wecken Mut.', arabic: 'الخطط المتفائلة تبعث الشجاعة.' },
      { german: 'Wir bleiben optimistisch.', arabic: 'نبقى متفائلين.' },
      { german: 'Eine optimistische Schätzung hilft.', arabic: 'التقدير المتفائل يساعد.' }
    ],
    question1: {
      questionGerman: 'Ist die Prognose optimistisch?',
      questionArabic: 'هل التوقع متفائل؟',
      answerGerman: 'Nein, der Bericht ist pessimistisch.',
      answerArabic: 'لا، التقرير متشائم.'
    },
    sentences2: [
      { german: 'Pessimistische Töne bremsen oft.', arabic: 'النبرة المتشائمة غالباً ما تعيق.' },
      { german: 'Er klingt heute pessimistisch.', arabic: 'يبدو متشائماً اليوم.' },
      { german: 'Pessimistische Annahmen prüfen wir.', arabic: 'نفحص الافتراضات المتشائمة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Blick pessimistisch?',
      questionArabic: 'هل تبقى النظرة متشائمة؟',
      answerGerman: 'Nein, bei Erfolgen wird er optimistisch.',
      answerArabic: 'لا، بالنجاحات تصبح متفائلة.'
    }
  },
  {
    id: 647,
    level: 'B1',
    german1: 'aggressiv',
    arabic1: 'عدواني',
    german2: 'friedfertig',
    arabic2: 'مسالم / وديع',
    sentences1: [
      { german: 'Aggressiver Ton schadet Gesprächen.', arabic: 'النبرة العدوانية تضر الحوار.' },
      { german: 'Die Werbung wirkt aggressiv.', arabic: 'الإعلان يبدو عدوانياً.' },
      { german: 'Aggressive Werbung schreckt ab.', arabic: 'الإعلانات العدوانية تنفِّر.' }
    ],
    question1: {
      questionGerman: 'War die Debatte aggressiv?',
      questionArabic: 'هل كان النقاش عدوانياً؟',
      answerGerman: 'Nein, alle blieben friedfertig.',
      answerArabic: 'لا، بقي الجميع مسالمين.'
    },
    sentences2: [
      { german: 'Friedfertige Lösungen halten länger.', arabic: 'الحلول المسالمة تدوم أطول.' },
      { german: 'Der Ton blieb friedfertig.', arabic: 'ظلت النبرة مسالمة.' },
      { german: 'Friedfertige Nachbarn helfen gern.', arabic: 'الجيران المسالمون يساعدون برحابة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Runde friedfertig?',
      questionArabic: 'هل تبقى الجلسة مسالمة؟',
      answerGerman: 'Nein, bei Streit wird sie aggressiv.',
      answerArabic: 'لا، عند الخلاف تصبح عدوانية.'
    }
  },
  {
    id: 648,
    level: 'B1',
    german1: 'fair',
    arabic1: 'عادل ومنصف',
    german2: 'unfair',
    arabic2: 'غير منصف',
    sentences1: [
      { german: 'Ein fairer Preis überzeugt Kunden.', arabic: 'السعر العادل يقنع العملاء.' },
      { german: 'Die Regeln sind fair.', arabic: 'القواعد عادلة.' },
      { german: 'Faire Kritik hilft beim Wachsen.', arabic: 'النقد العادل يساعد على النمو.' }
    ],
    question1: {
      questionGerman: 'War die Bewertung fair?',
      questionArabic: 'هل كان التقييم عادلاً؟',
      answerGerman: 'Nein, der Vergleich war unfair.',
      answerArabic: 'لا، المقارنة كانت غير منصفة.'
    },
    sentences2: [
      { german: 'Unfaire Bedingungen lehnen wir ab.', arabic: 'نرفض الشروط غير المنصفة.' },
      { german: 'Der Kommentar wirkte unfair.', arabic: 'بدا التعليق غير منصف.' },
      { german: 'Unfaire Vergleiche verzerren.', arabic: 'المقارنات غير المنصفة تشوِّه.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Note unfair?',
      questionArabic: 'هل تبقى الدرجة غير منصفة؟',
      answerGerman: 'Nein, nach Prüfung ist sie fair.',
      answerArabic: 'لا، بعد المراجعة تصبح عادلة.'
    }
  },
  {
    id: 649,
    level: 'B1',
    german1: 'sparsam',
    arabic1: 'مقتصد / موفر',
    german2: 'verschwenderisch',
    arabic2: 'مسرف / مبذر',
    sentences1: [
      { german: 'Sparsamer Verbrauch schont das Netz.', arabic: 'الاستهلاك المقتصد يريح الشبكة.' },
      { german: 'Sie geht sparsam mit Zeit um.', arabic: 'تتعامل باقتصاد مع الوقت.' },
      { german: 'Ein sparsamer Modus verlängert Akku.', arabic: 'الوضع المقتصد يطيل عمر البطارية.' }
    ],
    question1: {
      questionGerman: 'Ist der Umgang sparsam?',
      questionArabic: 'هل التعامل مقتصد؟',
      answerGerman: 'Nein, er ist oft verschwenderisch.',
      answerArabic: 'لا، غالباً ما يكون مسرفاً.'
    },
    sentences2: [
      { german: 'Verschwenderische Kopien kosten viel.', arabic: 'النسخ المسرفة تكلف كثيراً.' },
      { german: 'Der Verbrauch war verschwenderisch.', arabic: 'كان الاستهلاك مبذراً.' },
      { german: 'Verschwenderische Pläne kürzen wir.', arabic: 'نختصر الخطط المسرفة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Modus verschwenderisch?',
      questionArabic: 'هل يبقى الوضع مسرفاً؟',
      answerGerman: 'Nein, ab heute ist er sparsam.',
      answerArabic: 'لا، من اليوم يصبح مقتصداً.'
    }
  },
  {
    id: 688,
    level: 'B1',
    german1: 'stolz',
    arabic1: 'فخور',
    german2: 'bescheiden',
    arabic2: 'متواضع',
    sentences1: [
      { german: 'Wir sind stolz auf das Team.', arabic: 'نحن فخورون بالفريق.' },
      { german: 'Stolze Ergebnisse zählen.', arabic: 'النتائج المشرفة تُحسب.' },
      { german: 'Er wirkt stolz.', arabic: 'يبدو فخوراً.' }
    ],
    question1: {
      questionGerman: 'Ist die Antwort stolz?',
      questionArabic: 'هل الإجابة متعالية فخورة؟',
      answerGerman: 'Nein, eher bescheiden.',
      answerArabic: 'لا، متواضعة نسبياً.'
    },
    sentences2: [
      { german: 'Bescheidene Ziele sind realistisch.', arabic: 'الأهداف المتواضعة واقعية.' },
      { german: 'Sie bleibt bescheiden.', arabic: 'تبقى متواضعة.' },
      { german: 'Bescheidene Wünsche helfen.', arabic: 'الرغبات المتواضعة تساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ton bescheiden?',
      questionArabic: 'هل تبقى النبرة متواضعة؟',
      answerGerman: 'Nein, bei Erfolg wird er stolz.',
      answerArabic: 'لا، عند النجاح تصبح فخورة.'
    }
  },
  {
    id: 689,
    level: 'B1',
    german1: 'ehrgeizig',
    arabic1: 'طموح',
    german2: 'antriebslos',
    arabic2: 'فاقد الدافع / فاتر',
    sentences1: [
      { german: 'Ehrgeizige Ziele brauchen Plan.', arabic: 'الأهداف الطموحة تحتاج خطة.' },
      { german: 'Sie lernt ehrgeizig Deutsch.', arabic: 'تتعلم الألمانية بطموح.' },
      { german: 'Der Plan ist ehrgeizig.', arabic: 'الخطة طموحة.' }
    ],
    question1: {
      questionGerman: 'Ist die Gruppe ehrgeizig?',
      questionArabic: 'هل المجموعة طموحة؟',
      answerGerman: 'Nein, heute antriebslos.',
      answerArabic: 'لا، اليوم فاقدة للدافع.'
    },
    sentences2: [
      { german: 'Antriebslose Tage kennen alle.', arabic: 'الأيام الفاترة يعرفها الجميع.' },
      { german: 'Er wirkte antriebslos.', arabic: 'بدا فاتر الهمة.' },
      { german: 'Antriebslose Phasen vergehen.', arabic: 'المراحل الفاترة تمر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Start antriebslos?',
      questionArabic: 'هل تبقى البداية فاترة؟',
      answerGerman: 'Nein, bald wird er ehrgeizig.',
      answerArabic: 'لا، قريباً تصبح طموحة.'
    }
  },
  {
    id: 690,
    level: 'B1',
    german1: 'treu',
    arabic1: 'وفي / مخلص',
    german2: 'untreu',
    arabic2: 'غير وفي / خائن للعهد',
    sentences1: [
      { german: 'Treue Kunden schätzen Service.', arabic: 'العملاء الأوفياء يقدرون الخدمة.' },
      { german: 'Er bleibt seinem Plan treu.', arabic: 'يبقى وفياً لخطته.' },
      { german: 'Treue Freunde helfen.', arabic: 'الأصدقاء الأوفياء يساعدون.' }
    ],
    question1: {
      questionGerman: 'Ist die Linie treu?',
      questionArabic: 'هل الخط ثابت وفي؟',
      answerGerman: 'Nein, manchmal untreu.',
      answerArabic: 'لا، أحياناً غير ثابت.'
    },
    sentences2: [
      { german: 'Untreue Zusagen schaden.', arabic: 'الوعود غير الوفية تضر.' },
      { german: 'Die Angabe war untreu.', arabic: 'البيان لم يكن دقيقاً.' },
      { german: 'Untreues Handeln kostet Vertrauen.', arabic: 'التصرف غير الوفي يكلف الثقة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Quelle untreu?',
      questionArabic: 'هل يبقى المصدر غير موفٍ؟',
      answerGerman: 'Nein, sie wird wieder treu.',
      answerArabic: 'لا، يعود موفياً.'
    }
  },
  {
    id: 691,
    level: 'B1',
    german1: 'frech',
    arabic1: 'وقح / جريء بوقاحة',
    german2: 'zurückhaltend',
    arabic2: 'متحفظ',
    sentences1: [
      { german: 'Ein frecher Spruch störte.', arabic: 'تعليق وقح أزعج.' },
      { german: 'Freche Werbung nervt.', arabic: 'الإعلانات الوقحة تزعج.' },
      { german: 'Er antwortete frech.', arabic: 'أجاب بوقاحة.' }
    ],
    question1: {
      questionGerman: 'War der Ton frech?',
      questionArabic: 'هل كانت النبرة وقحة؟',
      answerGerman: 'Nein, sehr zurückhaltend.',
      answerArabic: 'لا، متحفظة جداً.'
    },
    sentences2: [
      { german: 'Zurückhaltende Gäste prüfen erst.', arabic: 'الضيوف المتحفظون يفحصون أولاً.' },
      { german: 'Sie blieb zurückhaltend.', arabic: 'بقيت متحفظة.' },
      { german: 'Zurückhaltende Kritik hilft.', arabic: 'النقد المتحفظ يساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Antwort zurückhaltend?',
      questionArabic: 'هل تبقى الإجابة متحفظة؟',
      answerGerman: 'Nein, im Dialog wird sie frech.',
      answerArabic: 'لا، في الحوار تصبح جريئة.'
    }
  },
  {
    id: 692,
    level: 'B1',
    german1: 'weise',
    arabic1: 'حكيم',
    german2: 'töricht',
    arabic2: 'أحمق / طائش',
    sentences1: [
      { german: 'Eine weise Entscheidung spart Leid.', arabic: 'القرار الحكيم يوفر المتاعب.' },
      { german: 'Weise Worte bleiben.', arabic: 'الكلمات الحكيمة تبقى.' },
      { german: 'Er reagierte weise.', arabic: 'تصرف بحكمة.' }
    ],
    question1: {
      questionGerman: 'War der Schritt weise?',
      questionArabic: 'هل كانت الخطوة حكيمة؟',
      answerGerman: 'Nein, ziemlich töricht.',
      answerArabic: 'لا، طائشة إلى حد ما.'
    },
    sentences2: [
      { german: 'Törichte Wetten vermeiden wir.', arabic: 'نتجنب الرهانات الطائشة.' },
      { german: 'Der Einwand war töricht.', arabic: 'الاعتراض كان أحمق.' },
      { german: 'Törichte Eile schadet.', arabic: 'العجلة الطائشة تضر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Plan töricht?',
      questionArabic: 'هل تبقى الخطة طائشة؟',
      answerGerman: 'Nein, nach Prüfung wird er weise.',
      answerArabic: 'لا، بعد المراجعة تصبح حكيمة.'
    }
  },
  {
    id: 693,
    level: 'B1',
    german1: 'humorvoll',
    arabic1: 'مرح / فكاهي',
    german2: 'humorlos',
    arabic2: 'جاد بلا روح دعابة',
    sentences1: [
      { german: 'Humorvolle Texte lesen sich leicht.', arabic: 'النصوص المرحة تُقرأ بسهولة.' },
      { german: 'Sie erklärt humorvoll.', arabic: 'تشرح بروح مرحة.' },
      { german: 'Ein humorvoller Ton hilft.', arabic: 'النبرة المرحة تساعد.' }
    ],
    question1: {
      questionGerman: 'War die Rede humorvoll?',
      questionArabic: 'هل كانت الكلمة مرحة؟',
      answerGerman: 'Nein, völlig humorlos.',
      answerArabic: 'لا، خالية من الدعابة تماماً.'
    },
    sentences2: [
      { german: 'Humorlose Regeln wirken steif.', arabic: 'القواعد الجافة تبدو جامدة.' },
      { german: 'Der Kommentar war humorlos.', arabic: 'التعليق كان بلا دعابة.' },
      { german: 'Humorlose Debatten ermüden.', arabic: 'النقاشات الجافة ترهق.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Runde humorlos?',
      questionArabic: 'هل تبقى الجلسة جافة؟',
      answerGerman: 'Nein, später wird sie humorvoll.',
      answerArabic: 'لا، لاحقاً تصبح مرحة.'
    }
  },
  {
    id: 694,
    level: 'B1',
    german1: 'sympathisch',
    arabic1: 'محبوب / لطيف المعشر',
    german2: 'unsympathisch',
    arabic2: 'غير محبوب / منفر',
    sentences1: [
      { german: 'Die Stimme klingt sympathisch.', arabic: 'الصوت يبدو محبوباً.' },
      { german: 'Sympathische Teams arbeiten gern.', arabic: 'الفرق المحبوبة تعمل برغبة.' },
      { german: 'Er wirkte sympathisch.', arabic: 'بدا لطيف المعشر.' }
    ],
    question1: {
      questionGerman: 'Ist der Vorschlag sympathisch?',
      questionArabic: 'هل المقترح محبوب؟',
      answerGerman: 'Nein, eher unsympathisch.',
      answerArabic: 'لا، غير محبوب نسبياً.'
    },
    sentences2: [
      { german: 'Unsympathische Werbung meiden wir.', arabic: 'نتجنب الإعلانات المنفِّرة.' },
      { german: 'Der Ton war unsympathisch.', arabic: 'النبرة كانت منفِّرة.' },
      { german: 'Unsympathische Gesten stören.', arabic: 'الإيماءات المنفِّرة تزعج.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Eindruck unsympathisch?',
      questionArabic: 'هل يبقى الانطباع منفِّراً؟',
      answerGerman: 'Nein, im Gespräch wird er sympathisch.',
      answerArabic: 'لا، في الحديث يصبح محبوباً.'
    }
  },
  {
    id: 695,
    level: 'B1',
    german1: 'eifersüchtig',
    arabic1: 'غيور',
    german2: 'missgünstig',
    arabic2: 'حسود / حاقد على النجاح',
    sentences1: [
      { german: 'Eifersüchtige Reaktionen stören.', arabic: 'ردود الفعل الغيورة تزعج.' },
      { german: 'Er wirkte eifersüchtig.', arabic: 'بدا غيوراً.' },
      { german: 'Eifersüchtige Blicke helfen nicht.', arabic: 'النظرات الغيورة لا تفيد.' }
    ],
    question1: {
      questionGerman: 'War die Kritik eifersüchtig?',
      questionArabic: 'هل كان النقد بدافع الغيرة؟',
      answerGerman: 'Nein, eher missgünstig.',
      answerArabic: 'لا، بدافع الحسد نسبياً.'
    },
    sentences2: [
      { german: 'Missgünstige Kommentare ignorieren wir.', arabic: 'نتجاهل التعليقات الحسودة.' },
      { german: 'Der Ton war missgünstig.', arabic: 'النبرة كانت حسودة.' },
      { german: 'Missgünstige Haltungen schaden.', arabic: 'المواقف الحسودة تضر.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Haltung missgünstig?',
      questionArabic: 'هل يبقى الموقف حسوداً؟',
      answerGerman: 'Nein, mit Fairness wird sie offen.',
      answerArabic: 'لا، بالإنصاف يصبح منفتحاً.'
    }
  },
  {
    id: 713,
    level: 'B1',
    german1: 'verwirrt',
    arabic1: 'مرتبك',
    german2: 'orientiert',
    arabic2: 'واضح الرؤية / مدرك',
    sentences1: [
      { german: 'Nach der Änderung war er verwirrt.', arabic: 'بعد التغيير كان مرتبكاً.' },
      { german: 'Verwirrte Nutzer suchen Hilfe.', arabic: 'المستخدمون المرتبكون يطلبون مساعدة.' },
      { german: 'Die Nachricht wirkte verwirrt.', arabic: 'بدت الرسالة مشوشة.' }
    ],
    question1: {
      questionGerman: 'Bleibt das Team verwirrt?',
      questionArabic: 'هل يبقى الفريق مرتبكاً؟',
      answerGerman: 'Nein, mit Plan orientiert.',
      answerArabic: 'لا، بالخطة يصبح واضح الرؤية.'
    },
    sentences2: [
      { german: 'Gut orientierte Teams handeln.', arabic: 'الفرق الواضحة تتصرف بدقة.' },
      { german: 'Wir sind gut orientiert.', arabic: 'نحن ملمون بالاتجاه.' },
      { german: 'Orientierte Ziele helfen.', arabic: 'الأهداف الموجهة تساعد.' }
    ],
    question2: {
      questionGerman: 'Ist die Gruppe orientiert?',
      questionArabic: 'هل المجموعة مدركة؟',
      answerGerman: 'Nein, noch verwirrt.',
      answerArabic: 'لا، ما زالت مرتبكة.'
    }
  },
  {
    id: 714,
    level: 'B1',
    german1: 'beleidigt',
    arabic1: 'مستاء / مجروح الشعور',
    german2: 'versöhnlich',
    arabic2: 'تصالحِي / متسامح',
    sentences1: [
      { german: 'Er reagierte beleidigt auf den Scherz.', arabic: 'تفاعل باستياء مع المزحة.' },
      { german: 'Beleidigte Töne bremsen.', arabic: 'النبرة المستاءة تعيق.' },
      { german: 'Sie wirkte beleidigt.', arabic: 'بدت مستاءة.' }
    ],
    question1: {
      questionGerman: 'War der Schluss beleidigt?',
      questionArabic: 'هل كانت الخاتمة مستاءة؟',
      answerGerman: 'Nein, sehr versöhnlich.',
      answerArabic: 'لا، تصالحية جداً.'
    },
    sentences2: [
      { german: 'Versöhnliche Worte klären viel.', arabic: 'الكلمات المتسامحة تحل الكثير.' },
      { german: 'Der Ton blieb versöhnlich.', arabic: 'ظلت النبرة متسامحة.' },
      { german: 'Versöhnliche Lösungen halten.', arabic: 'الحلول التوافقية تدوم.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Runde versöhnlich?',
      questionArabic: 'هل تبقى الجلسة متسامحة؟',
      answerGerman: 'Nein, bei Streit beleidigt.',
      answerArabic: 'لا، عند الخلاف تصبح مستاءة.'
    }
  },
  {
    id: 715,
    level: 'B1',
    german1: 'verzweifelt',
    arabic1: 'يائس',
    german2: 'hoffnungsvoll',
    arabic2: 'متفائل / مفعم بالأمل',
    sentences1: [
      { german: 'Verzweifelte Suchen kosten Kraft.', arabic: 'البحث اليائس يستنزف القوة.' },
      { german: 'Er klang verzweifelt.', arabic: 'بدا يائساً.' },
      { german: 'Verzweifelte Versuche helfen kaum.', arabic: 'المحاولات اليائسة لا تكاد تفيد.' }
    ],
    question1: {
      questionGerman: 'Ist die Lage verzweifelt?',
      questionArabic: 'هل الوضع يائس؟',
      answerGerman: 'Nein, wir blicken hoffnungsvoll.',
      answerArabic: 'لا، ننظر بتفاؤل.'
    },
    sentences2: [
      { german: 'Hoffnungsvolle Pläne motivieren.', arabic: 'الخطط المفعمة بالأمل تحفز.' },
      { german: 'Sie startete hoffnungsvoll.', arabic: 'بدأت متفائلة.' },
      { german: 'Hoffnungsvolle Signale zeigen sich.', arabic: 'إشارات الأمل تظهر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Blick hoffnungsvoll?',
      questionArabic: 'هل تبقى النظرة متفائلة؟',
      answerGerman: 'Nein, ohne Plan verzweifelt.',
      answerArabic: 'لا، بدون خطة تصبح يائسة.'
    }
  },
  {
    id: 716,
    level: 'B1',
    german1: 'begeistert',
    arabic1: 'مبهور / متحمس بشدة',
    german2: 'unterkühlt',
    arabic2: 'فاتر / بارد العاطفة',
    sentences1: [
      { german: 'Alle waren vom Projekt begeistert.', arabic: 'انبهر الجميع بالمشروع.' },
      { german: 'Begeisterte Leser teilen Links.', arabic: 'القراء المتحمسون يشاركون الروابط.' },
      { german: 'Sie klingt begeistert.', arabic: 'تبدو متحمسة.' }
    ],
    question1: {
      questionGerman: 'War die Aufnahme begeistert?',
      questionArabic: 'هل كان الاستقبال حماسياً؟',
      answerGerman: 'Nein, ziemlich unterkühlt.',
      answerArabic: 'لا، فاتراً إلى حد ما.'
    },
    sentences2: [
      { german: 'Unterkühlte Reaktionen bremsen.', arabic: 'ردود الفعل الباردة تعيق.' },
      { german: 'Der Ton war unterkühlt.', arabic: 'النبرة كانت فاترة.' },
      { german: 'Unterkühlte Gespräche dauern.', arabic: 'الحوارات الباردة تستغرق وقتاً.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ton unterkühlt?',
      questionArabic: 'هل تبقى النبرة فاترة؟',
      answerGerman: 'Nein, bald begeistert.',
      answerArabic: 'لا، قريباً تصبح حماسية.'
    }
  },
  {
    id: 717,
    level: 'B1',
    german1: 'beschämt',
    arabic1: 'خجلان / محرج',
    german2: 'unbeschwert',
    arabic2: 'متحرّر من الحرج / خفيف البال',
    sentences1: [
      { german: 'Er senkte beschämt den Blick.', arabic: 'خفض نظره خجلاً.' },
      { german: 'Beschämte Pausen sind kurz.', arabic: 'لحظات الإحراج قصيرة.' },
      { german: 'Sie wirkte beschämt.', arabic: 'بدت محرجة.' }
    ],
    question1: {
      questionGerman: 'Bleibt die Stimmung beschämt?',
      questionArabic: 'هل يبقى الجو محرجاً؟',
      answerGerman: 'Nein, bald unbeschwert.',
      answerArabic: 'لا، قريباً يصبح خفيفاً.'
    },
    sentences2: [
      { german: 'Unbeschwerte Gespräche helfen.', arabic: 'الأحاديث العفوية تساعد.' },
      { german: 'Wir lachen unbeschwert.', arabic: 'نضحك بلا تكلف.' },
      { german: 'Unbeschwerte Tage erholen.', arabic: 'الأيام الخفيفة تريح.' }
    ],
    question2: {
      questionGerman: 'Ist der Start unbeschwert?',
      questionArabic: 'هل البداية بلا تكلف؟',
      answerGerman: 'Nein, am Anfang beschämt.',
      answerArabic: 'لا، في البداية محرجة.'
    }
  },
  {
    id: 718,
    level: 'B1',
    german1: 'angenehm',
    arabic1: 'ممتع / لطيف',
    german2: 'unangenehm',
    arabic2: 'غير سار / مزعج',
    sentences1: [
      { german: 'Das Klima ist sehr angenehm.', arabic: 'المناخ لطيف جداً.' },
      { german: 'Angenehme Töne beruhigen.', arabic: 'النغمات اللطيفة تهدئ.' },
      { german: 'Der Abend war angenehm.', arabic: 'الأمسية كانت ممتعة.' }
    ],
    question1: {
      questionGerman: 'War die Frage angenehm?',
      questionArabic: 'هل كان السؤال لطيفاً؟',
      answerGerman: 'Nein, ziemlich unangenehm.',
      answerArabic: 'لا، مزعجاً إلى حد ما.'
    },
    sentences2: [
      { german: 'Unangenehme Themen klären wir.', arabic: 'نحسم المواضيع غير السارة.' },
      { german: 'Der Geruch war unangenehm.', arabic: 'الرائحة كانت كريهة.' },
      { german: 'Unangenehme Pflichten erledigen wir.', arabic: 'ننجز الواجبات المزعجة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Lage unangenehm?',
      questionArabic: 'هل يبقى الوضع مزعجاً؟',
      answerGerman: 'Nein, bald angenehm.',
      answerArabic: 'لا، قريباً يصبح لطيفاً.'
    }
  },
  {
    id: 719,
    level: 'B1',
    german1: 'bewusst',
    arabic1: 'واعٍ / متعمد',
    german2: 'unbewusst',
    arabic2: 'لا واعٍ / غير مقصود',
    sentences1: [
      { german: 'Eine bewusste Wahl spart Zeit.', arabic: 'الاختيار الواعي يوفر الوقت.' },
      { german: 'Er handelt bewusst ruhig.', arabic: 'يتصرف بهدوء عن وعي.' },
      { german: 'Bewusste Pausen helfen.', arabic: 'الاستراحات الواعية تساعد.' }
    ],
    question1: {
      questionGerman: 'War der Fehler bewusst?',
      questionArabic: 'هل كان الخطأ متعمداً؟',
      answerGerman: 'Nein, völlig unbewusst.',
      answerArabic: 'لا، غير مقصود تماماً.'
    },
    sentences2: [
      { german: 'Unbewusste Gewohnheiten prägen.', arabic: 'العادات اللاواعية تؤثر.' },
      { german: 'Sie nickte unbewusst.', arabic: 'أومأت دون وعي.' },
      { german: 'Unbewusste Muster prüfen wir.', arabic: 'نفحص الأنماط غير المقصودة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Reaktion unbewusst?',
      questionArabic: 'هل يبقى رد الفعل غير مقصود؟',
      answerGerman: 'Nein, mit Training bewusst.',
      answerArabic: 'لا، بالتدريب يصبح واعياً.'
    }
  },
  {
    id: 720,
    level: 'B1',
    german1: 'deutlich',
    arabic1: 'واضح / جلي',
    german2: 'undeutlich',
    arabic2: 'غير واضح / مبهم',
    sentences1: [
      { german: 'Die Schrift ist sehr deutlich.', arabic: 'الخط واضح جداً.' },
      { german: 'Deutliche Signale helfen.', arabic: 'الإشارات الواضحة تساعد.' },
      { german: 'Er spricht deutlich.', arabic: 'يتحدث بوضوح.' }
    ],
    question1: {
      questionGerman: 'Ist das Foto deutlich?',
      questionArabic: 'هل الصورة واضحة؟',
      answerGerman: 'Nein, noch undeutlich.',
      answerArabic: 'لا، ما زالت غير واضحة.'
    },
    sentences2: [
      { german: 'Undeutliche Angaben prüfen wir.', arabic: 'نفحص البيانات المبهمة.' },
      { german: 'Der Ton war undeutlich.', arabic: 'الصوت كان غير واضح.' },
      { german: 'Undeutliche Regeln klären wir.', arabic: 'نوضح القواعد المبهمة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Rand undeutlich?',
      questionArabic: 'هل تبقى الحافة مبهمة؟',
      answerGerman: 'Nein, nach Schärfen deutlich.',
      answerArabic: 'لا، بعد الضبط تصبح واضحة.'
    }
  },
  {
    id: 721,
    level: 'B1',
    german1: 'gefährlich',
    arabic1: 'خطير',
    german2: 'ungefährlich',
    arabic2: 'غير خطير / مأمون',
    sentences1: [
      { german: 'Gefährliche Wege sperren wir.', arabic: 'نغلق الطرق الخطيرة.' },
      { german: 'Das Manöver ist gefährlich.', arabic: 'المناورة خطيرة.' },
      { german: 'Gefährliche Links meiden wir.', arabic: 'نتجنب الروابط الخطيرة.' }
    ],
    question1: {
      questionGerman: 'Ist der Stoff gefährlich?',
      questionArabic: 'هل المادة خطيرة؟',
      answerGerman: 'Nein, völlig ungefährlich.',
      answerArabic: 'لا، مأمونة تماماً.'
    },
    sentences2: [
      { german: 'Ungefährliche Tests laufen oft.', arabic: 'الاختبارات المأمونة تعمل كثيراً.' },
      { german: 'Der Fehler ist ungefährlich.', arabic: 'الخطأ غير خطير.' },
      { german: 'Ungefährliche Tipps helfen.', arabic: 'النصائح المأمونة تساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Lage ungefährlich?',
      questionArabic: 'هل يبقى الوضع مأموناً؟',
      answerGerman: 'Nein, bei Sturm gefährlich.',
      answerArabic: 'لا، في العاصفة يصبح خطيراً.'
    }
  },
  {
    id: 722,
    level: 'B1',
    german1: 'gewöhnlich',
    arabic1: 'معتاد / عادي',
    german2: 'ungewöhnlich',
    arabic2: 'غير مألوف / استثنائي',
    sentences1: [
      { german: 'Ein gewöhnlicher Tag beginnt.', arabic: 'يوم معتاد يبدأ.' },
      { german: 'Gewöhnliche Preise gelten.', arabic: 'الأسعار المعتادة سارية.' },
      { german: 'Das ist gewöhnlich.', arabic: 'هذا معتاد.' }
    ],
    question1: {
      questionGerman: 'Ist das Muster gewöhnlich?',
      questionArabic: 'هل النمط معتاد؟',
      answerGerman: 'Nein, ziemlich ungewöhnlich.',
      answerArabic: 'لا، غير مألوف إلى حد ما.'
    },
    sentences2: [
      { german: 'Ungewöhnliche Ideen fallen auf.', arabic: 'الأفكار غير المألوفة تلفت النظر.' },
      { german: 'Der Fall war ungewöhnlich.', arabic: 'الحالة كانت استثنائية.' },
      { german: 'Ungewöhnliche Werte prüfen wir.', arabic: 'نفحص القيم غير المألوفة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Fund ungewöhnlich?',
      questionArabic: 'هل يبقى الاكتشاف غير مألوف؟',
      answerGerman: 'Nein, bald gewöhnlich.',
      answerArabic: 'لا، قريباً يصبح معتاداً.'
    }
  },
  {
    id: 723,
    level: 'B1',
    german1: 'sinnvoll',
    arabic1: 'ذي جدوى / هادف',
    german2: 'sinnlos',
    arabic2: 'عبثي / بلا جدوى',
    sentences1: [
      { german: 'Sinnvolle Schritte sparen Zeit.', arabic: 'الخطوات الهادفة توفر الوقت.' },
      { german: 'Der Plan ist sinnvoll.', arabic: 'الخطة ذات جدوى.' },
      { german: 'Sinnvolle Pausen helfen.', arabic: 'الاستراحات الهادفة تساعد.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Streit sinnvoll?',
      questionArabic: 'هل هذا الجدال ذو جدوى؟',
      answerGerman: 'Nein, völlig sinnlos.',
      answerArabic: 'لا، عبثي تماماً.'
    },
    sentences2: [
      { german: 'Sinnlose Klicks vermeiden wir.', arabic: 'نتجنب النقرات العبثية.' },
      { german: 'Der Versuch war sinnlos.', arabic: 'المحاولة كانت بلا جدوى.' },
      { german: 'Sinnlose Kopien löschen wir.', arabic: 'نحذف النسخ غير المجدية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Aufgabe sinnlos?',
      questionArabic: 'هل تبقى المهمة بلا جدوى؟',
      answerGerman: 'Nein, mit Ziel sinnvoll.',
      answerArabic: 'لا، بهدف تصبح مجدية.'
    }
  },
  {
    id: 743,
    level: 'B1',
    german1: 'vollständig',
    arabic1: 'كامل / مكتمل',
    german2: 'unvollständig',
    arabic2: 'ناقص / غير مكتمل',
    sentences1: [
      { german: 'Die Liste ist jetzt vollständig.', arabic: 'القائمة الآن مكتملة.' },
      { german: 'Vollständige Daten sparen Rückfragen.', arabic: 'البيانات الكاملة توفر الاستفسارات.' },
      { german: 'Der Bericht ist vollständig.', arabic: 'التقرير كامل.' }
    ],
    question1: {
      questionGerman: 'Ist die Datei vollständig?',
      questionArabic: 'هل الملف مكتمل؟',
      answerGerman: 'Nein, noch unvollständig.',
      answerArabic: 'لا، ما زال ناقصاً.'
    },
    sentences2: [
      { german: 'Unvollständige Einträge markieren wir.', arabic: 'نعلِّم الإدخالات الناقصة.' },
      { german: 'Der Entwurf war unvollständig.', arabic: 'المسودة كانت ناقصة.' },
      { german: 'Unvollständige Listen prüfen wir.', arabic: 'نفحص القوائم الناقصة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Satz unvollständig?',
      questionArabic: 'هل تبقى الجملة ناقصة؟',
      answerGerman: 'Nein, nach Ergänzung vollständig.',
      answerArabic: 'لا، بعد الإضافة تصبح كاملة.'
    }
  },
  {
    id: 744,
    level: 'B1',
    german1: 'verfügbar',
    arabic1: 'متاح / متوفر',
    german2: 'ausverkauft',
    arabic2: 'نفدت الكمية',
    sentences1: [
      { german: 'Das Update ist verfügbar.', arabic: 'التحديث متاح.' },
      { german: 'Verfügbare Plätze zeigen wir an.', arabic: 'نعرض المقاعد المتاحة.' },
      { german: 'Der Termin ist verfügbar.', arabic: 'الموعد متاح.' }
    ],
    question1: {
      questionGerman: 'Ist das Buch verfügbar?',
      questionArabic: 'هل الكتاب متوفر؟',
      answerGerman: 'Nein, leider ausverkauft.',
      answerArabic: 'لا، للأسف نفدت الكمية.'
    },
    sentences2: [
      { german: 'Ausverkaufte Tickets warten auf Nachschub.', arabic: 'التذاكر المنتهية تنتظر دفعة جديدة.' },
      { german: 'Der Artikel ist ausverkauft.', arabic: 'المنتج نفد.' },
      { german: 'Ausverkaufte Größen blenden wir aus.', arabic: 'نخفي المقاسات المنتهية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Ware ausverkauft?',
      questionArabic: 'هل تبقى السلعة غير متوفرة؟',
      answerGerman: 'Nein, morgen verfügbar.',
      answerArabic: 'لا، غداً متاحة.'
    }
  },
  {
    id: 745,
    level: 'B1',
    german1: 'dringend',
    arabic1: 'عاجل / ملح',
    german2: 'aufschiebbar',
    arabic2: 'قابل للتأجيل',
    sentences1: [
      { german: 'Wir brauchen dringend Hilfe.', arabic: 'نحتاج مساعدة عاجلة.' },
      { german: 'Dringende Mails lesen wir zuerst.', arabic: 'نقرأ الرسائل العاجلة أولاً.' },
      { german: 'Der Fall ist dringend.', arabic: 'الحالة عاجلة.' }
    ],
    question1: {
      questionGerman: 'Ist diese Aufgabe dringend?',
      questionArabic: 'هل هذه المهمة عاجلة؟',
      answerGerman: 'Nein, sie ist aufschiebbar.',
      answerArabic: 'لا، قابلة للتأجيل.'
    },
    sentences2: [
      { german: 'Aufschiebbare Punkte warten bis Freitag.', arabic: 'النقاط القابلة للتأجيل تنتظر للجمعة.' },
      { german: 'Der Wunsch ist aufschiebbar.', arabic: 'الطلب قابل للتأجيل.' },
      { german: 'Aufschiebbare Tests planen wir später.', arabic: 'نخطط للاختبارات المؤجلة لاحقاً.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Schritt aufschiebbar?',
      questionArabic: 'هل تبقى الخطوة قابلة للتأجيل؟',
      answerGerman: 'Nein, bald dringend.',
      answerArabic: 'لا، قريباً تصبح عاجلة.'
    }
  },
  {
    id: 746,
    level: 'B1',
    german1: 'regelmäßig',
    arabic1: 'منتظم',
    german2: 'unregelmäßig',
    arabic2: 'غير منتظم',
    sentences1: [
      { german: 'Regelmäßiges Üben bringt Erfolg.', arabic: 'التدريب المنتظم يحقق النجاح.' },
      { german: 'Sie schreibt regelmäßig.', arabic: 'تكتب بانتظام.' },
      { german: 'Regelmäßige Pausen helfen.', arabic: 'الاستراحات المنتظمة تساعد.' }
    ],
    question1: {
      questionGerman: 'Kommt der Bus regelmäßig?',
      questionArabic: 'هل تأتي الحافلة بانتظام؟',
      answerGerman: 'Nein, sonntags unregelmäßig.',
      answerArabic: 'لا، أيام الأحد غير منتظمة.'
    },
    sentences2: [
      { german: 'Unregelmäßige Verben lernen wir extra.', arabic: 'الأفعال غير المنتظمة نذاكرها بشكل خاص.' },
      { german: 'Der Takt war unregelmäßig.', arabic: 'الإيقاع كان غير منتظم.' },
      { german: 'Unregelmäßige Updates nerven.', arabic: 'التحديثات غير المنتظمة تزعج.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Takt unregelmäßig?',
      questionArabic: 'هل يبقى النسق غير منتظم؟',
      answerGerman: 'Nein, ab Montag regelmäßig.',
      answerArabic: 'لا، من الاثنين منتظم.'
    }
  },
  {
    id: 747,
    level: 'B1',
    german1: 'täglich',
    arabic1: 'يومي',
    german2: 'selten',
    arabic2: 'نادر',
    sentences1: [
      { german: 'Tägliches Lesen stärkt Wortschatz.', arabic: 'القراءة اليومية تقوي المفردات.' },
      { german: 'Wir prüfen das täglich.', arabic: 'نفحص ذلك يومياً.' },
      { german: 'Tägliche Ziele sind klein.', arabic: 'الأهداف اليومية صغيرة.' }
    ],
    question1: {
      questionGerman: 'Passieren solche Fehler täglich?',
      questionArabic: 'هل تحدث مثل هذه الأخطاء يومياً؟',
      answerGerman: 'Nein, zum Glück selten.',
      answerArabic: 'لا، لحسن الحظ نادراً.'
    },
    sentences2: [
      { german: 'Seltene Fälle dokumentieren wir.', arabic: 'الحالات النادرة نوثقها.' },
      { german: 'Der Besuch war selten.', arabic: 'الزيارة كانت نادرة.' },
      { german: 'Seltene Wörter markieren wir.', arabic: 'الكلمات النادرة نعلّمها.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Fund selten?',
      questionArabic: 'هل يبقى الاكتشاف نادراً؟',
      answerGerman: 'Nein, später täglich.',
      answerArabic: 'لا، لاحقاً يصبح يومياً.'
    }
  },
  {
    id: 748,
    level: 'B1',
    german1: 'gleichzeitig',
    arabic1: 'متزامن',
    german2: 'nacheinander',
    arabic2: 'متتابع / واحداً تلو الآخر',
    sentences1: [
      { german: 'Zwei Tests laufen gleichzeitig.', arabic: 'اختباران يعملان في الوقت نفسه.' },
      { german: 'Gleichzeitige Klicks vermeiden wir.', arabic: 'نتجنب النقرات المتزامنة.' },
      { german: 'Sie starten gleichzeitig.', arabic: 'يبدآن معاً.' }
    ],
    question1: {
      questionGerman: 'Laden wir alle Bilder gleichzeitig?',
      questionArabic: 'هل نحمّل كل الصور في وقت واحد؟',
      answerGerman: 'Nein, lieber nacheinander.',
      answerArabic: 'لا، الأفضل بالتتابع.'
    },
    sentences2: [
      { german: 'Wir prüfen die Schritte nacheinander.', arabic: 'نفحص الخطوات واحدة تلو الأخرى.' },
      { german: 'Die Module folgen nacheinander.', arabic: 'الوحدات تتوالى تباعاً.' },
      { german: 'Nacheinander klappt es stabil.', arabic: 'بالتتابع يتم الأمر بثبات.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ablauf nacheinander?',
      questionArabic: 'هل يبقى التسلسل متتابعاً؟',
      answerGerman: 'Nein, im Batch gleichzeitig.',
      answerArabic: 'لا، في الدفعة متزامناً.'
    }
  },
  {
    id: 749,
    level: 'B1',
    german1: 'ähnlich',
    arabic1: 'متشابه',
    german2: 'unähnlich',
    arabic2: 'غير متشابه',
    sentences1: [
      { german: 'Die beiden Entwürfe sind ähnlich.', arabic: 'المسودتان متشابهتان.' },
      { german: 'Ähnliche Begriffe verwechselt man.', arabic: 'المصطلحات المتشابهة تُخلط أحياناً.' },
      { german: 'Das klingt ähnlich.', arabic: 'هذا يبدو مشابهاً.' }
    ],
    question1: {
      questionGerman: 'Sind die Texte ähnlich?',
      questionArabic: 'هل النصوص متشابهة؟',
      answerGerman: 'Nein, ziemlich unähnlich.',
      answerArabic: 'لا، مختلفة جداً.'
    },
    sentences2: [
      { german: 'Unähnliche Ziele trennen wir.', arabic: 'الأهداف غير المتشابهة نفصلها.' },
      { german: 'Die Ergebnisse waren unähnlich.', arabic: 'النتائج لم تكن متشابهة.' },
      { german: 'Unähnliche Formen fallen auf.', arabic: 'الأشكال المختلفة تلفت النظر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Stil unähnlich?',
      questionArabic: 'هل يبقى الأسلوب مختلفاً؟',
      answerGerman: 'Nein, nach Umbau ähnlich.',
      answerArabic: 'لا، بعد التعديل يصبح مشابهاً.'
    }
  },
  {
    id: 750,
    level: 'B1',
    german1: 'verständlich',
    arabic1: 'مفهوم',
    german2: 'unverständlich',
    arabic2: 'غير مفهوم',
    sentences1: [
      { german: 'Die Erklärung ist verständlich.', arabic: 'الشرح مفهوم.' },
      { german: 'Verständliche Beispiele helfen.', arabic: 'الأمثلة المفهومة تساعد.' },
      { german: 'Er schreibt verständlich.', arabic: 'يكتب بوضوح.' }
    ],
    question1: {
      questionGerman: 'Ist die Meldung verständlich?',
      questionArabic: 'هل الرسالة مفهومة؟',
      answerGerman: 'Nein, völlig unverständlich.',
      answerArabic: 'لا، غير مفهومة تماماً.'
    },
    sentences2: [
      { german: 'Unverständliche Texte kürzen wir.', arabic: 'نختصر النصوص غير المفهومة.' },
      { german: 'Der Hinweis war unverständlich.', arabic: 'التنويه كان غير مفهوم.' },
      { german: 'Unverständliche Fehler erklären wir.', arabic: 'الأخطاء غير المفهومة نشرحها.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Satz unverständlich?',
      questionArabic: 'هل تبقى الجملة غير مفهومة؟',
      answerGerman: 'Nein, mit Übersetzung verständlich.',
      answerArabic: 'لا، بالترجمة تصبح مفهومة.'
    }
  },
  {
    id: 751,
    level: 'B1',
    german1: 'schriftlich',
    arabic1: 'كتابي',
    german2: 'mündlich',
    arabic2: 'شفهي',
    sentences1: [
      { german: 'Wir brauchen eine schriftliche Zusage.', arabic: 'نحتاج تأكيداً كتابياً.' },
      { german: 'Schriftliche Notizen bleiben.', arabic: 'الملاحظات الكتابية تبقى.' },
      { german: 'Die Antwort kam schriftlich.', arabic: 'جاء الرد كتابياً.' }
    ],
    question1: {
      questionGerman: 'Ist die Prüfung schriftlich?',
      questionArabic: 'هل الامتحان كتابي؟',
      answerGerman: 'Nein, der Teil ist mündlich.',
      answerArabic: 'لا، هذا الجزء شفهي.'
    },
    sentences2: [
      { german: 'Mündliche Übungen trainieren Sprechen.', arabic: 'التمارين الشفهية تدرب على التحدث.' },
      { german: 'Der Test war mündlich.', arabic: 'الاختبار كان شفهياً.' },
      { german: 'Mündliche Zusagen sichern wir ab.', arabic: 'الوعود الشفهية نوثقها.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Rückmeldung mündlich?',
      questionArabic: 'هل يبقى الرد شفهياً؟',
      answerGerman: 'Nein, später schriftlich.',
      answerArabic: 'لا، لاحقاً يصبح كتابياً.'
    }
  },
  {
    id: 752,
    level: 'B1',
    german1: 'spontan',
    arabic1: 'عفوي',
    german2: 'geplant',
    arabic2: 'مخطط له',
    sentences1: [
      { german: 'Wir hatten eine spontane Idee.', arabic: 'كانت لدينا فكرة عفوية.' },
      { german: 'Spontane Treffen machen Spaß.', arabic: 'اللقاءات العفوية ممتعة.' },
      { german: 'Er antwortete spontan.', arabic: 'أجاب بعفوية.' }
    ],
    question1: {
      questionGerman: 'War die Reise spontan?',
      questionArabic: 'هل كانت الرحلة عفوية؟',
      answerGerman: 'Nein, lange geplant.',
      answerArabic: 'لا، مخطط لها منذ فترة.'
    },
    sentences2: [
      { german: 'Geplante Schritte sparen Zeit.', arabic: 'الخطوات المخططة توفر الوقت.' },
      { german: 'Der Start ist geplant.', arabic: 'البداية مخطط لها.' },
      { german: 'Geplante Pausen helfen.', arabic: 'الاستراحات المخططة تساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Termin geplant?',
      questionArabic: 'هل يبقى الموعد مخططاً له؟',
      answerGerman: 'Nein, manchmal spontan.',
      answerArabic: 'لا، أحياناً يصبح عفوياً.'
    }
  }
,
  {
    id: 401,
    level: 'B2',
    german1: 'nachvollziehbar',
    arabic1: 'قابل للتتبع / منطقي',
    german2: 'undurchschaubar',
    arabic2: 'غامض لا يُسبر غوره',
    sentences1: [
      { german: 'Nachvollziehbare Protokolle.', arabic: 'تسهل السجلات الواضحة مراجعة الأخطاء.' },
      { german: 'Die Entscheidung ist nachvollziehbar.', arabic: 'القرار منطقي وقابل للفهم.' },
      { german: 'Nachvollziehbare Schritte.', arabic: 'تمنح الخطوات الواضحة ثقة للمستخدم.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf nachvollziehbar?',
      questionArabic: 'هل سير العمل منطقي؟',
      answerGerman: 'Nein, die Logik wirkt undurchschaubar.',
      answerArabic: 'لا، يبدو المنطق غامضاً لا يُسبر غوره.'
    },
    sentences2: [
      { german: 'Undurchschaubare Regeln.', arabic: 'تثير القواعد الغامضة الارتباك.' },
      { german: 'Der Vorgang blieb undurchschaubar.', arabic: 'بقي الإجراء عصياً على الفهم.' },
      { german: 'Undurchschaubare Ketten prüfen.', arabic: 'نراجع السلاسل المعقدة.' }
    ],
    question2: {
      questionGerman: 'Ist das System undurchschaubar?',
      questionArabic: 'هل النظام غامض؟',
      answerGerman: 'Nein, es ist nachvollziehbar.',
      answerArabic: 'لا، إنه واضح ومنطقي.'
    }
  },
  {
    id: 402,
    level: 'B2',
    german1: 'belastbar',
    arabic1: 'متحمل للضغط',
    german2: 'empfindlich',
    arabic2: 'حساس / سريع التأثر',
    sentences1: [
      { german: 'Belastbare Systeme laufen.', arabic: 'تعمل الأنظمة القوية تحت الذروة.' },
      { german: 'Das Team ist belastbar.', arabic: 'الفريق قادر على تحمل الضغط.' },
      { german: 'Belastbare Daten sichern.', arabic: 'تضمن البيانات الموثوقة التحليل.' }
    ],
    question1: {
      questionGerman: 'Ist die Leitung belastbar?',
      questionArabic: 'هل الشبكة متحملة للضغط؟',
      answerGerman: 'Nein, der Sensor ist empfindlich.',
      answerArabic: 'لا، المستشعر حساس.'
    },
    sentences2: [
      { german: 'Empfindliche Bauteile schützen.', arabic: 'نحمي الأجزاء الحساسة من الحرارة.' },
      { german: 'Die Oberfläche ist empfindlich.', arabic: 'السطح سريع التأثر بالخدش.' },
      { german: 'Empfindliche Messungen prüfen.', arabic: 'نراجع القياسات الدقيقة.' }
    ],
    question2: {
      questionGerman: 'Ist das Gerät empfindlich?',
      questionArabic: 'هل الجهاز حساس؟',
      answerGerman: 'Ja, im Gegensatz zum Gehäuse.',
      answerArabic: 'نعم، على عكس الهيكل.'
    }
  },
  {
    id: 403,
    level: 'B2',
    german1: 'verbindlich',
    arabic1: 'ملزم',
    german2: 'dehnbar',
    arabic2: 'مرن التأويل / مطاطي',
    sentences1: [
      { german: 'Verbindliche Fristen gelten.', arabic: 'تسري المواعيد الملزمة من دون تأجيل.' },
      { german: 'Die Zusage ist verbindlich.', arabic: 'التعهد ملزم.' },
      { german: 'Verbindliche Normen sichern.', arabic: 'تحمي المعايير الملزمة الجودة.' }
    ],
    question1: {
      questionGerman: 'Ist die Klausel verbindlich?',
      questionArabic: 'هل البند ملزم؟',
      answerGerman: 'Nein, der Begriff ist dehnbar.',
      answerArabic: 'لا، المصطلح مطاطي التأويل.'
    },
    sentences2: [
      { german: 'Dehnbare Grenzen vermeiden.', arabic: 'نتجنب الحدود غير الدقيقة.' },
      { german: 'Die Definition blieb dehnbar.', arabic: 'بقي التعريف قابلاً لتأويلات متعددة.' },
      { german: 'Dehnbare Fristen klären.', arabic: 'نحدد المهل بدقة أكبر.' }
    ],
    question2: {
      questionGerman: 'Ist die Regel dehnbar?',
      questionArabic: 'هل القاعدة مرنة التأويل؟',
      answerGerman: 'Nein, sie ist verbindlich.',
      answerArabic: 'لا، إنها ملزمة.'
    }
  },
  {
    id: 404,
    level: 'B2',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'epigonal',
    arabic2: 'تقليدي تابع لغيره',
    sentences1: [
      { german: 'Wegweisende Ideen prägen.', arabic: 'تطبع الأفكار الرائدة المستقبل.' },
      { german: 'Die Studie ist wegweisend.', arabic: 'الدراسة رائدة.' },
      { german: 'Wegweisende Projekte.', arabic: 'تفتح المشاريع الرائدة آفاقاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Entwurf wegweisend?',
      questionArabic: 'هل التصميم رائد؟',
      answerGerman: 'Nein, die Arbeit wirkt epigonal.',
      answerArabic: 'لا، يبدو العمل تقليدياً تابعاً لغيره.'
    },
    sentences2: [
      { german: 'Epigonale Texte fehlen.', arabic: 'تفتقر النصوص التقليدية إلى الابتكار.' },
      { german: 'Der Stil blieb epigonal.', arabic: 'بقي الأسلوب محاكياً لغيره.' },
      { german: 'Epigonale Kopien meiden.', arabic: 'نتجنب النسخ غير المبتكرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Umsetzung epigonal?',
      questionArabic: 'هل التنفيذ تقليدي؟',
      answerGerman: 'Nein, sie ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 405,
    level: 'B2',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'fadenscheinig',
    arabic2: 'واهٍ / واهي الحجة',
    sentences1: [
      { german: 'Überzeugende Argumente.', arabic: 'تدعم الحجج المقنعة القرار.' },
      { german: 'Die Rede war überzeugend.', arabic: 'كان الخطاب مقنعاً.' },
      { german: 'Überzeugende Beweise.', arabic: 'تحسم الأدلة المقنعة النقاش.' }
    ],
    question1: {
      questionGerman: 'Ist die Erklärung überzeugend?',
      questionArabic: 'هل التفسير مقنع؟',
      answerGerman: 'Nein, die Ausrede ist fadenscheinig.',
      answerArabic: 'لا، العذر واهي الحجة.'
    },
    sentences2: [
      { german: 'Fadenscheinige Gründe prüfen.', arabic: 'نفحص الأعذار الواهية.' },
      { german: 'Die Begründung war fadenscheinig.', arabic: 'كان التعليل واهياً.' },
      { german: 'Fadenscheinige Argumente.', arabic: 'تضعف الحجج الواهية الموقف.' }
    ],
    question2: {
      questionGerman: 'Ist die Aussage fadenscheinig?',
      questionArabic: 'هل التصريح واهٍ؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 406,
    level: 'B2',
    german1: 'differenziert',
    arabic1: 'دقيق التمييز',
    german2: 'undifferenziert',
    arabic2: 'غير مميَّز / إجمالي',
    sentences1: [
      { german: 'Differenzierte Urteile helfen.', arabic: 'تساعد الأحكام الدقيقة على الفهم.' },
      { german: 'Die Antwort fiel differenziert aus.', arabic: 'جاء الجواب دقيق التمييز.' },
      { german: 'Differenzierte Modelle.', arabic: 'توضح النماذج الدقيقة الفروق.' }
    ],
    question1: {
      questionGerman: 'Ist die Analyse differenziert?',
      questionArabic: 'هل التحليل دقيق التمييز؟',
      answerGerman: 'Nein, die Kritik ist undifferenziert.',
      answerArabic: 'لا، النقد غير مميَّز.'
    },
    sentences2: [
      { german: 'Undifferenzierte Sätze.', arabic: 'تغفل العبارات العامة التفاصيل.' },
      { german: 'Das Lob wirkte undifferenziert.', arabic: 'بدا الثناء غير مميَّز.' },
      { german: 'Undifferenzierte Daten.', arabic: 'نعيد تصنيف البيانات غير المفصلة.' }
    ],
    question2: {
      questionGerman: 'Ist die Sicht undifferenziert?',
      questionArabic: 'هل الرؤية غير مميَّزة؟',
      answerGerman: 'Nein, sie ist differenziert.',
      answerArabic: 'لا، إنها دقيقة التمييز.'
    }
  },
  {
    id: 407,
    level: 'B2',
    german1: 'zwingend',
    arabic1: 'حتمي',
    german2: 'beliebig',
    arabic2: 'عشوائي / غير مقيد',
    sentences1: [
      { german: 'Zwingende Gründe liegen vor.', arabic: 'توجد أسباب حتمية.' },
      { german: 'Die Regel gilt zwingend.', arabic: 'تسري القاعدة بشكل حتمي.' },
      { german: 'Zwingende Schritte prüfen.', arabic: 'نفحص الخطوات الحتمية.' }
    ],
    question1: {
      questionGerman: 'Ist die Reihenfolge zwingend?',
      questionArabic: 'هل الترتيب حتمي؟',
      answerGerman: 'Nein, die Wahl ist beliebig.',
      answerArabic: 'لا، الاختيار غير مقيد.'
    },
    sentences2: [
      { german: 'Beliebige Beispiele reichen.', arabic: 'تكفي أمثلة عشوائية للتوضيح.' },
      { german: 'Die Reihenfolge war beliebig.', arabic: 'كان الترتيب غير مقيد.' },
      { german: 'Beliebige Werte meiden.', arabic: 'نتجنب القيم العشوائية في الاختبار.' }
    ],
    question2: {
      questionGerman: 'Ist der Schritt beliebig?',
      questionArabic: 'هل الخطوة عشوائية؟',
      answerGerman: 'Nein, sie ist zwingend.',
      answerArabic: 'لا، إنها حتمية.'
    }
  },
  {
    id: 408,
    level: 'B2',
    german1: 'ergiebig',
    arabic1: 'غني بالمعلومات / مثمر',
    german2: 'unergiebig',
    arabic2: 'شحيح الفائدة',
    sentences1: [
      { german: 'Ergiebige Quellen sparen.', arabic: 'توفر المصادر الغنية وقت البحث.' },
      { german: 'Das Gespräch war ergiebig.', arabic: 'كان الحوار مثمراً.' },
      { german: 'Ergiebige Tests klären.', arabic: 'توضح الاختبارات الغنية النتائج.' }
    ],
    question1: {
      questionGerman: 'War die Runde ergiebig?',
      questionArabic: 'هل كانت الجلسة مثمرة؟',
      answerGerman: 'Nein, die Suche blieb unergiebig.',
      answerArabic: 'لا، بقي البحث شحيح الفائدة.'
    },
    sentences2: [
      { german: 'Unergiebiege Berichte kürzen.', arabic: 'نختصر التقارير قليلة الفائدة.' },
      { german: 'Der Befund war unergiebig.', arabic: 'كانت النتيجة ضعيفة المحتوى.' },
      { german: 'Unergiebiege Wege ändern.', arabic: 'نستبدل المسارات غير المثمرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Quelle unergiebig?',
      questionArabic: 'هل المصدر شحيح الفائدة؟',
      answerGerman: 'Nein, sie ist ergiebig.',
      answerArabic: 'لا، إنه غني بالمعلومات.'
    }
  },
  {
    id: 409,
    level: 'B2',
    german1: 'verlässlich',
    arabic1: 'موثوق به',
    german2: 'unberechenbar',
    arabic2: 'غير متوقع التصرف',
    sentences1: [
      { german: 'Verlässliche Partner helfen.', arabic: 'يساعد الشركاء الموثوقون في الأزمات.' },
      { german: 'Die Prognose ist verlässlich.', arabic: 'التوقعات موثوقة.' },
      { german: 'Verlässliche Daten sichern.', arabic: 'تضمن البيانات الموثوقة القرار.' }
    ],
    question1: {
      questionGerman: 'Ist die Lieferung verlässlich?',
      questionArabic: 'هل التسليم موثوق؟',
      answerGerman: 'Nein, das Wetter ist unberechenbar.',
      answerArabic: 'لا، الطقس غير متوقع.'
    },
    sentences2: [
      { german: 'Unberechenbare Ausfälle prüfen.', arabic: 'نراجع الأعطال غير المتوقعة.' },
      { german: 'Die Lage wirkte unberechenbar.', arabic: 'بدا الوضع غير قابل للتنبؤ.' },
      { german: 'Unberechenbare Risiken puffern.', arabic: 'نواجه المخاطر المفاجئة باحتياطي.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Lage unberechenbar?',
      questionArabic: 'هل يبقى الوضع غير متوقع؟',
      answerGerman: 'Nein, sie wird verlässlich.',
      answerArabic: 'لا، يصبح مستقراً وموثوقاً.'
    }
  },
  {
    id: 410,
    level: 'B2',
    german1: 'schlüssig',
    arabic1: 'متماسك منطقياً',
    german2: 'abgegriffen',
    arabic2: 'مستهلك / مبتذل',
    sentences1: [
      { german: 'Schlüssige Beweise überzeugen.', arabic: 'تقنع الأدلة المتماسكة المحكمة.' },
      { german: 'Die Argumentation ist schlüssig.', arabic: 'الحجة متماسكة منطقياً.' },
      { german: 'Schlüssige Modelle helfen.', arabic: 'تساعد النماذج المتماسكة على التنبؤ.' }
    ],
    question1: {
      questionGerman: 'Ist die Begründung schlüssig?',
      questionArabic: 'هل التعليل متماسك؟',
      answerGerman: 'Nein, der Vergleich ist abgegriffen.',
      answerArabic: 'لا، التشبيه مستهلك.'
    },
    sentences2: [
      { german: 'Abgegriffene Phrasen meiden.', arabic: 'نتجنب العبارات المستهلكة.' },
      { german: 'Das Bild wirkte abgegriffen.', arabic: 'بدت الصورة مبتذلة.' },
      { german: 'Abgegriffene Beispiele ersetzen.', arabic: 'نستبدل الأمثلة المكررة.' }
    ],
    question2: {
      questionGerman: 'Ist die Formel abgegriffen?',
      questionArabic: 'هل الصيغة مستهلكة؟',
      answerGerman: 'Nein, der Beweis ist schlüssig.',
      answerArabic: 'لا، البرهان متماسك.'
    }
  },
  {
    id: 411,
    level: 'B2',
    german1: 'aufschlussreich',
    arabic1: 'كاشف / غني بالدلالات',
    german2: 'nichtssagend',
    arabic2: 'خالٍ من المعنى / باهت',
    sentences1: [
      { german: 'Aufschlussreiche Tabellen.', arabic: 'توضح الجداول الكاشفة الفروق.' },
      { german: 'Der Bericht war aufschlussreich.', arabic: 'كان التقرير غنياً بالدلالات.' },
      { german: 'Aufschlussreiche Tests helfen.', arabic: 'تساعد الاختبارات الكاشفة في التشخيص.' }
    ],
    question1: {
      questionGerman: 'Ist die Grafik aufschlussreich?',
      questionArabic: 'هل الرسم البياني كاشف؟',
      answerGerman: 'Nein, die Antwort blieb nichtssagend.',
      answerArabic: 'لا، بقي الجواب خالياً من المعنى.'
    },
    sentences2: [
      { german: 'Nichtssagende Sätze streichen.', arabic: 'نحذف الجمل الباهتة.' },
      { german: 'Der Titel wirkte nichtssagend.', arabic: 'بدا العنوان غير معبّر.' },
      { german: 'Nichtssagende Daten filtern.', arabic: 'نصفّي البيانات عديمة الدلالة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis nichtssagend?',
      questionArabic: 'هل التنبيه باهت؟',
      answerGerman: 'Nein, er ist aufschlussreich.',
      answerArabic: 'لا، إنه غني بالدلالات.'
    }
  },
  {
    id: 412,
    level: 'B2',
    german1: 'tragfähig',
    arabic1: 'قابل للاستمرار / متين',
    german2: 'unstimmig',
    arabic2: 'غير متسق',
    sentences1: [
      { german: 'Tragfähige Konzepte sichern.', arabic: 'تضمن المفاهيم المتينة الاستمرار.' },
      { german: 'Die Lösung ist tragfähig.', arabic: 'الحل متين وقابل للتطبيق.' },
      { german: 'Tragfähige Brücken helfen.', arabic: 'تتحمل الجسور المتينة الأحمال.' }
    ],
    question1: {
      questionGerman: 'Ist der Entwurf tragfähig?',
      questionArabic: 'هل المسودة متينة؟',
      answerGerman: 'Nein, die Zahlen sind unstimmig.',
      answerArabic: 'لا، الأرقام غير متسقة.'
    },
    sentences2: [
      { german: 'Unstimmige Angaben klären.', arabic: 'نوضح البيانات غير المتسقة.' },
      { german: 'Der Bericht wirkte unstimmig.', arabic: 'بدا التقرير متناقضاً.' },
      { german: 'Unstimmige Punkte prüfen.', arabic: 'نفحص النقاط غير المتوافقة.' }
    ],
    question2: {
      questionGerman: 'Ist die Summe unstimmig?',
      questionArabic: 'هل المجموع غير متسق؟',
      answerGerman: 'Nein, die Basis ist tragfähig.',
      answerArabic: 'لا، الأساس متين.'
    }
  },
  {
    id: 413,
    level: 'B2',
    german1: 'zeitgemäß',
    arabic1: 'مواكب للعصر',
    german2: 'antiquiert',
    arabic2: 'عتيق / بالٍ',
    sentences1: [
      { german: 'Zeitgemäße Tools helfen.', arabic: 'تسهل الأدوات العصرية العمل.' },
      { german: 'Die Methode ist zeitgemäß.', arabic: 'الطريقة مواكبة للعصر.' },
      { german: 'Zeitgemäße Regeln schützen.', arabic: 'تحمي القواعد الحديثة المستخدمين.' }
    ],
    question1: {
      questionGerman: 'Ist die Technik zeitgemäß?',
      questionArabic: 'هل التقنية مواكبة للعصر؟',
      answerGerman: 'Nein, das Formular ist antiquiert.',
      answerArabic: 'لا، النموذج عتيق.'
    },
    sentences2: [
      { german: 'Antiquierte Regeln ersetzen.', arabic: 'نستبدل القواعد البالية.' },
      { german: 'Der Ablauf wirkte antiquiert.', arabic: 'بدا الإجراء عتيقاً.' },
      { german: 'Antiquierte Systeme prüfen.', arabic: 'نراجع الأنظمة القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist das System antiquiert?',
      questionArabic: 'هل النظام عتيق؟',
      answerGerman: 'Nein, es ist zeitgemäß.',
      answerArabic: 'لا، إنه مواكب للعصر.'
    }
  },
  {
    id: 414,
    level: 'B2',
    german1: 'untrüglich',
    arabic1: 'قاطع الدلالة / لا يخطئ',
    german2: 'trügerisch',
    arabic2: 'خادع',
    sentences1: [
      { german: 'Untrügliche Zeichen helfen.', arabic: 'تساعد المؤشرات الواضحة في التشخيص.' },
      { german: 'Das Signal ist untrüglich.', arabic: 'الإشارة لا تخطئ.' },
      { german: 'Untrügliche Spuren sichern.', arabic: 'تثبت الآثار الواضحة الحدث.' }
    ],
    question1: {
      questionGerman: 'Ist der Eindruck untrüglich?',
      questionArabic: 'هل الانطباع قاطع الدلالة؟',
      answerGerman: 'Nein, die Ruhe ist trügerisch.',
      answerArabic: 'لا، الهدوء خادع.'
    },
    sentences2: [
      { german: 'Trügerische Werte prüfen.', arabic: 'نفحص القيم الخادعة.' },
      { german: 'Der Schein war trügerisch.', arabic: 'كان الظاهر خادعاً.' },
      { german: 'Trügerische Signale meiden.', arabic: 'نتجنب الاعتماد على إشارات مضللة.' }
    ],
    question2: {
      questionGerman: 'Ist das Zeichen trügerisch?',
      questionArabic: 'هل العلامة خادعة؟',
      answerGerman: 'Nein, sie ist untrüglich.',
      answerArabic: 'لا، إنها قاطعة الدلالة.'
    }
  },
  {
    id: 415,
    level: 'B2',
    german1: 'einleuchtend',
    arabic1: 'واضح مقنع',
    german2: 'verworren',
    arabic2: 'مشوش / متشابك',
    sentences1: [
      { german: 'Einleuchtende Beispiele helfen.', arabic: 'تسهل الأمثلة الواضحة الفهم.' },
      { german: 'Die Erklärung ist einleuchtend.', arabic: 'التفسير واضح ومقنع.' },
      { german: 'Einleuchtende Regeln sparen.', arabic: 'توفر القواعد الواضحة الشرح.' }
    ],
    question1: {
      questionGerman: 'Ist die Logik einleuchtend?',
      questionArabic: 'هل المنطق واضح؟',
      answerGerman: 'Nein, der Text ist verworren.',
      answerArabic: 'لا، النص مشوش.'
    },
    sentences2: [
      { german: 'Verworrene Notizen ordnen.', arabic: 'نرتب الملاحظات المتشابكة.' },
      { german: 'Die Lage wirkte verworren.', arabic: 'بدا الوضع مشوشاً.' },
      { german: 'Verworrene Pfade kürzen.', arabic: 'نبسط المسارات المعقدة.' }
    ],
    question2: {
      questionGerman: 'Ist der Bericht verworren?',
      questionArabic: 'هل التقرير مشوش؟',
      answerGerman: 'Nein, er ist einleuchtend.',
      answerArabic: 'لا، إنه واضح ومقنع.'
    }
  },
  {
    id: 416,
    level: 'B2',
    german1: 'erheblich',
    arabic1: 'كبير / ملحوظ',
    german2: 'geringfügig',
    arabic2: 'طفيف / ضئيل',
    sentences1: [
      { german: 'Erhebliche Fortschritte zeigen.', arabic: 'تظهر تطورات ملحوظة.' },
      { german: 'Der Aufwand war erheblich.', arabic: 'كان الجهد كبيراً.' },
      { german: 'Erhebliche Folgen prüfen.', arabic: 'نفحص الآثار الكبيرة.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung erheblich?',
      questionArabic: 'هل التغيير ملحوظ؟',
      answerGerman: 'Nein, die Abweichung ist geringfügig.',
      answerArabic: 'لا، الانحراف طفيف.'
    },
    sentences2: [
      { german: 'Geringfügige Fehler stören selten.', arabic: 'نادراً ما تعطل الأخطاء الطفيفة السير.' },
      { german: 'Der Betrag blieb geringfügig.', arabic: 'بقي المبلغ ضئيلاً.' },
      { german: 'Geringfügige Anpassungen.', arabic: 'تُجرى تعديلات طفيفة عند الحاجة.' }
    ],
    question2: {
      questionGerman: 'Ist der Schaden geringfügig?',
      questionArabic: 'هل الضرر طفيف؟',
      answerGerman: 'Nein, er ist erheblich.',
      answerArabic: 'لا، إنه كبير وملحوظ.'
    }
  },
  {
    id: 417,
    level: 'B2',
    german1: 'unantastbar',
    arabic1: 'مصون / غير قابل للمساس',
    german2: 'revidierbar',
    arabic2: 'قابل للمراجعة والتعديل',
    sentences1: [
      { german: 'Unantastbare Rechte schützen.', arabic: 'تحمي القوانين الحقوق المصونة.' },
      { german: 'Der Grundsatz ist unantastbar.', arabic: 'المبدأ مصون.' },
      { german: 'Unantastbare Werte sichern.', arabic: 'تثبت القيم الأساسية الهوية.' }
    ],
    question1: {
      questionGerman: 'Ist diese Regel unantastbar?',
      questionArabic: 'هل هذه القاعدة مصونة؟',
      answerGerman: 'Nein, der Entwurf ist revidierbar.',
      answerArabic: 'لا، المسودة قابلة للتعديل.'
    },
    sentences2: [
      { german: 'Revidierbare Pläne helfen.', arabic: 'تساعد الخطط القابلة للمراجعة على التكيف.' },
      { german: 'Die Entscheidung war revidierbar.', arabic: 'كان القرار قابلاً للمراجعة.' },
      { german: 'Revidierbare Ziele prüfen.', arabic: 'نراجع الأهداف القابلة للتحديث.' }
    ],
    question2: {
      questionGerman: 'Ist der Beschluss revidierbar?',
      questionArabic: 'هل القرار قابل للتعديل؟',
      answerGerman: 'Nein, er ist unantastbar.',
      answerArabic: 'لا، إنه غير قابل للمساس.'
    }
  },
  {
    id: 418,
    level: 'B2',
    german1: 'treffsicher',
    arabic1: 'مصيب / دقيق التقدير',
    german2: 'danebenliegend',
    arabic2: 'مخطئ / بعيد عن الصواب',
    sentences1: [
      { german: 'Treffsichere Prognosen helfen.', arabic: 'تساعد التوقعات الدقيقة في التخطيط.' },
      { german: 'Die Antwort war treffsicher.', arabic: 'كان الجواب مصيباً.' },
      { german: 'Treffsichere Tests sparen.', arabic: 'توفر الاختبارات الدقيقة الوقت.' }
    ],
    question1: {
      questionGerman: 'Ist die Schätzung treffsicher?',
      questionArabic: 'هل التقدير مصيب؟',
      answerGerman: 'Nein, die Annahme lag daneben.',
      answerArabic: 'لا، كان الافتراض بعيداً عن الصواب.'
    },
    sentences2: [
      { german: 'Danebenliegende Werte prüfen.', arabic: 'نراجع القيم الخارجة عن السياق.' },
      { german: 'Der Tipp lag daneben.', arabic: 'كان التوقع غير صائب.' },
      { german: 'Danebenliegende Annahmen.', arabic: 'نستبعد الفرضيات البعيدة.' }
    ],
    question2: {
      questionGerman: 'Ist der Befund treffsicher?',
      questionArabic: 'هل التشخيص مصيب؟',
      answerGerman: 'Ja, die Werte stimmen.',
      answerArabic: 'نعم، القيم متطابقة.'
    }
  },
  {
    id: 419,
    level: 'B2',
    german1: 'ausdauernd',
    arabic1: 'مثابر / طويل النفس',
    german2: 'sprunghaft',
    arabic2: 'متذبذب',
    sentences1: [
      { german: 'Ausdauernde Teams erreichen.', arabic: 'تبلغ الفرق المثابرة أهدافها.' },
      { german: 'Sie arbeitete ausdauernd.', arabic: 'عملت بمثابرة.' },
      { german: 'Ausdauernde Übung lohnt.', arabic: 'يثمر التدريب المتواصل.' }
    ],
    question1: {
      questionGerman: 'Ist der Lernplan ausdauernd?',
      questionArabic: 'هل خطة التعلم مثابرة؟',
      answerGerman: 'Nein, die Werte sind sprunghaft.',
      answerArabic: 'لا، القيم متذبذبة.'
    },
    sentences2: [
      { german: 'Sprunghafte Änderungen stören.', arabic: 'تربك التغييرات المتقلبة الخطة.' },
      { german: 'Die Nachfrage wirkte sprunghaft.', arabic: 'بدا الطلب متذبذباً.' },
      { german: 'Sprunghafte Kurven prüfen.', arabic: 'نراجع المنحنيات المتقلبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Kurve sprunghaft?',
      questionArabic: 'هل يبقى المنحنى متذبذباً؟',
      answerGerman: 'Nein, der Fortschritt ist ausdauernd.',
      answerArabic: 'لا، التقدم متواصل.'
    }
  },
  {
    id: 420,
    level: 'B2',
    german1: 'eigenverantwortlich',
    arabic1: 'مسؤول ذاتياً',
    german2: 'weisungsgebunden',
    arabic2: 'مرتبط بالتعليمات المباشرة',
    sentences1: [
      { german: 'Eigenverantwortliches Handeln.', arabic: 'يرفع التصرف المسؤول ذاتياً الجودة.' },
      { german: 'Das Team arbeitet eigenverantwortlich.', arabic: 'يعمل الفريق بمسؤولية ذاتية.' },
      { german: 'Eigenverantwortliche Ziele.', arabic: 'تزيد الأهداف الذاتية الالتزام.' }
    ],
    question1: {
      questionGerman: 'Entscheidet die Gruppe eigenverantwortlich?',
      questionArabic: 'هل تقرر المجموعة ذاتياً؟',
      answerGerman: 'Nein, der Dienst ist weisungsgebunden.',
      answerArabic: 'لا، الخدمة مرتبطة بتعليمات مباشرة.'
    },
    sentences2: [
      { german: 'Weisungsgebundene Abläufe.', arabic: 'تتبع الإجراءات الموجهة تسلسلاً واضحاً.' },
      { german: 'Die Aufgabe blieb weisungsgebunden.', arabic: 'بقيت المهمة خاضعة لتوجيه مباشر.' },
      { german: 'Weisungsgebundene Rollen klären.', arabic: 'نوضح حدود الصلاحيات المباشرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Rolle weisungsgebunden?',
      questionArabic: 'هل الدور مرتبط بالتعليمات؟',
      answerGerman: 'Nein, sie ist eigenverantwortlich.',
      answerArabic: 'لا، إنه مسؤول ذاتياً.'
    }
  },
  {
    id: 421,
    level: 'B2',
    german1: 'zielorientiert',
    arabic1: 'موجه نحو النتائج',
    german2: 'prozessvergessen',
    arabic2: 'غافل عن الإجراءات',
    sentences1: [
      { german: 'Zielorientierte Meetings sparen.', arabic: 'توفر الاجتماعات الموجهة الوقت.' },
      { german: 'Das Team handelt zielorientiert.', arabic: 'يتصرف الفريق بنهج موجه.' },
      { german: 'Zielorientierte Pläne helfen.', arabic: 'تساعد الخطط الواضحة في الإنجاز.' }
    ],
    question1: {
      questionGerman: 'Verläuft die Arbeit zielorientiert?',
      questionArabic: 'هل يسير العمل بتوجه واضح؟',
      answerGerman: 'Nein, die Prüfung war zu flüchtig.',
      answerArabic: 'لا، كان الفحص سريعاً ومختصراً.'
    },
    sentences2: [
      { german: 'Klare Schritte sichern Ziele.', arabic: 'تضمن الخطوات الواضحة بلوغ الهدف.' },
      { german: 'Ohne Plan droht Reibung.', arabic: 'من دون خطة يزداد الاحتكاك.' },
      { german: 'Wir verbinden Ziel und Ablauf.', arabic: 'نربط الهدف بالإجراء بدقة.' }
    ],
    question2: {
      questionGerman: 'Fehlt dem Plan der Fokus?',
      questionArabic: 'هل يفتقر التخطيط للتركيز؟',
      answerGerman: 'Nein, er ist zielorientiert.',
      answerArabic: 'لا، إنه موجه نحو النتائج.'
    }
  },
  {
    id: 422,
    level: 'B2',
    german1: 'unverkennbar',
    arabic1: 'واضح لا يخطئه البصر',
    german2: 'diffus',
    arabic2: 'مشتت / غير محدد المعالم',
    sentences1: [
      { german: 'Unverkennbare Spuren zeigen.', arabic: 'تظهر آثار واضحة لا تخطئها العين.' },
      { german: 'Der Fortschritt ist unverkennbar.', arabic: 'التقدم واضح لا يخطئه البصر.' },
      { german: 'Unverkennbare Merkmale.', arabic: 'تسهل السمات المميزة التعرف.' }
    ],
    question1: {
      questionGerman: 'Ist das Signal unverkennbar?',
      questionArabic: 'هل الإشارة واضحة؟',
      answerGerman: 'Nein, das Licht ist diffus.',
      answerArabic: 'لا، الضوء مشتت.'
    },
    sentences2: [
      { german: 'Diffuse Signale filtern.', arabic: 'نصفّي الإشارات غير الواضحة.' },
      { german: 'Die Angaben wirkten diffus.', arabic: 'بدت البيانات غير محددة المعالم.' },
      { german: 'Diffuse Ziele schärfen.', arabic: 'نحدد الأهداف بدقة أكبر.' }
    ],
    question2: {
      questionGerman: 'Ist das Muster diffus?',
      questionArabic: 'هل النمط مشتت؟',
      answerGerman: 'Nein, es ist unverkennbar.',
      answerArabic: 'لا، إنه واضح لا يخطئه البصر.'
    }
  },
  {
    id: 423,
    level: 'B2',
    german1: 'überschaubar',
    arabic1: 'سهل الحصر / محدود النطاق',
    german2: 'unüberschaubar',
    arabic2: 'متشعب يصعب حصره',
    sentences1: [
      { german: 'Überschaubare Risiken planen.', arabic: 'نخطط للمخاطر سهلة الحصر.' },
      { german: 'Der Umfang ist überschaubar.', arabic: 'النطاق محدود وواضح.' },
      { german: 'Überschaubare Module helfen.', arabic: 'تسهل الوحدات الصغيرة الصيانة.' }
    ],
    question1: {
      questionGerman: 'Ist die Liste überschaubar?',
      questionArabic: 'هل القائمة سهلة الحصر؟',
      answerGerman: 'Nein, das Archiv ist unüberschaubar.',
      answerArabic: 'لا، الأرشيف متشعب يصعب حصره.'
    },
    sentences2: [
      { german: 'Unüberschaubare Ordner gliedern.', arabic: 'ننظم المجلدات المتشعبة.' },
      { german: 'Die Lage wurde unüberschaubar.', arabic: 'أصبح الوضع متشعباً يصعب تتبعه.' },
      { german: 'Unüberschaubare Tabellen teilen.', arabic: 'نقسم الجداول الضخمة إلى أجزاء.' }
    ],
    question2: {
      questionGerman: 'Ist der Bestand unüberschaubar?',
      questionArabic: 'هل المخزون متشعب؟',
      answerGerman: 'Nein, er ist überschaubar.',
      answerArabic: 'لا، إنه سهل الحصر.'
    }
  },
  {
    id: 424,
    level: 'B2',
    german1: 'verbindlich',
    arabic1: 'ملزم',
    german2: 'fakultativ',
    arabic2: 'اختياري غير إلزامي',
    sentences1: [
      { german: 'Verbindliche Fristen sichern.', arabic: 'تضمن المواعيد الملزمة التسليم.' },
      { german: 'Die Zusage gilt verbindlich.', arabic: 'يسري الالتزام بشكل ملزم.' },
      { german: 'Verbindliche Regeln schützen.', arabic: 'تحمي القواعد الملزمة الأطراف.' }
    ],
    question1: {
      questionGerman: 'Ist die Teilnahme verbindlich?',
      questionArabic: 'هل المشاركة ملزمة؟',
      answerGerman: 'Nein, der Kurs ist fakultativ.',
      answerArabic: 'لا، الدورة اختيارية.'
    },
    sentences2: [
      { german: 'Fakultative Module ergänzen.', arabic: 'تكمل الوحدات الاختيارية المنهج.' },
      { german: 'Die Angabe bleibt fakultativ.', arabic: 'يبقى البيان غير إلزامي.' },
      { german: 'Fakultative Tests helfen.', arabic: 'تساعد الاختبارات الاختيارية في المراجعة.' }
    ],
    question2: {
      questionGerman: 'Ist der Zusatz fakultativ?',
      questionArabic: 'هل الإضافة اختيارية؟',
      answerGerman: 'Nein, die Kernregel ist verbindlich.',
      answerArabic: 'لا، القاعدة الأساسية ملزمة.'
    }
  },
  {
    id: 425,
    level: 'B2',
    german1: 'umsetzbar',
    arabic1: 'قابل للتنفيذ',
    german2: 'undurchführbar',
    arabic2: 'غير قابل للتنفيذ',
    sentences1: [
      { german: 'Umsetzbare Pläne motivieren.', arabic: 'تحفز الخطط القابلة للتنفيذ الفريق.' },
      { german: 'Der Vorschlag ist umsetzbar.', arabic: 'الاقتراح قابل للتنفيذ.' },
      { german: 'Umsetzbare Schritte sparen.', arabic: 'توفر الخطوات العملية الوقت.' }
    ],
    question1: {
      questionGerman: 'Ist das Konzept umsetzbar?',
      questionArabic: 'هل المفهوم قابل للتنفيذ؟',
      answerGerman: 'Nein, unter diesen Fristen ist es undurchführbar.',
      answerArabic: 'لا، في ظل هذه المهل هو غير قابل للتنفيذ.'
    },
    sentences2: [
      { german: 'Undurchführbare Pläne ändern.', arabic: 'نعدل الخطط غير القابلة للتنفيذ.' },
      { german: 'Der Schritt war undurchführbar.', arabic: 'كانت الخطوة متعذرة التنفيذ.' },
      { german: 'Undurchführbare Vorgaben prüfen.', arabic: 'نراجع الاشتراطات غير العملية.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan undurchführbar?',
      questionArabic: 'هل الخطة غير قابلة للتنفيذ؟',
      answerGerman: 'Nein, er ist umsetzbar.',
      answerArabic: 'لا، إنها قابلة للتنفيذ.'
    }
  },
  {
    id: 426,
    level: 'B2',
    german1: 'unerschütterlich',
    arabic1: 'راسخ',
    german2: 'brüchig',
    arabic2: 'هش',
    sentences1: [
      { german: 'Unerschütterliches Vertrauen.', arabic: 'تمنح الثقة الراسخة استقراراً.' },
      { german: 'Die Haltung ist unerschütterlich.', arabic: 'الموقف راسخ.' },
      { german: 'Unerschütterliche Ziele.', arabic: 'تساعد الأهداف الثابتة على الإنجاز.' }
    ],
    question1: {
      questionGerman: 'Ist die Basis unerschütterlich?',
      questionArabic: 'هل الأساس راسخ؟',
      answerGerman: 'Nein, die Begründung ist brüchig.',
      answerArabic: 'لا، التعليل هش.'
    },
    sentences2: [
      { german: 'Brüchige Annahmen scheitern.', arabic: 'تنهار الافتراضات الواهية سريعاً.' },
      { german: 'Der Beweis wirkte brüchig.', arabic: 'بدا الدليل هشاً.' },
      { german: 'Brüchige Brücken sperren.', arabic: 'تُغلق الجسور الهشة فوراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Halt brüchig?',
      questionArabic: 'هل الدعم هش؟',
      answerGerman: 'Nein, er ist unerschütterlich.',
      answerArabic: 'لا، إنه راسخ.'
    }
  },
  {
    id: 427,
    level: 'B2',
    german1: 'zukunftssicher',
    arabic1: 'مؤمَّن للمستقبل',
    german2: 'überholt',
    arabic2: 'متجاوز',
    sentences1: [
      { german: 'Zukunftssichere Netze.', arabic: 'تتحمل الشبكات المستقبلية النمو.' },
      { german: 'Die Technik ist zukunftssicher.', arabic: 'التقنية مؤمَّنة للمستقبل.' },
      { german: 'Zukunftssichere Standards.', arabic: 'تطيل المعايير الحديثة العمر.' }
    ],
    question1: {
      questionGerman: 'Ist die Lösung zukunftssicher?',
      questionArabic: 'هل الحل مؤمَّن للمستقبل؟',
      answerGerman: 'Nein, diese Form ist überholt.',
      answerArabic: 'لا، هذا الشكل متجاوز.'
    },
    sentences2: [
      { german: 'Überholte Regeln ändern.', arabic: 'نغير القواعد المتجاوزة.' },
      { german: 'Der Ablauf wirkte überholt.', arabic: 'بدا الإجراء متجاوزاً.' },
      { german: 'Überholte Modelle ersetzen.', arabic: 'نستبدل الطرازات القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan überholt?',
      questionArabic: 'هل عفا الزمن على الخطة؟',
      answerGerman: 'Nein, er ist zukunftssicher.',
      answerArabic: 'لا، إنها مؤمَّنة للمستقبل.'
    }
  },
  {
    id: 428,
    level: 'B2',
    german1: 'unverzichtbar',
    arabic1: 'لا غنى عنه',
    german2: 'überflüssig',
    arabic2: 'زائد عن الحاجة',
    sentences1: [
      { german: 'Unverzichtbare Daten.', arabic: 'نحمي البيانات الأساسية.' },
      { german: 'Die Prüfung ist unverzichtbar.', arabic: 'الفحص لا غنى عنه.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تمنع القواعد الأساسية الأخطاء.' }
    ],
    question1: {
      questionGerman: 'Ist der Schritt unverzichtbar?',
      questionArabic: 'هل الخطوة لا غنى عنها؟',
      answerGerman: 'Nein, die Kopie ist überflüssig.',
      answerArabic: 'لا، النسخة زائدة عن الحاجة.'
    },
    sentences2: [
      { german: 'Überflüssige Schritte streichen.', arabic: 'نحذف الخطوات الزائدة.' },
      { german: 'Der Zusatz war überflüssig.', arabic: 'كانت الإضافة زائدة عن الحاجة.' },
      { german: 'Überflüssige Felder kürzen.', arabic: 'نختصر الحقول الزائدة.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz überflüssig?',
      questionArabic: 'هل الملاحظة زائدة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها لا غنى عنها.'
    }
  },
  {
    id: 429,
    level: 'B2',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'rückständig',
    arabic2: 'متخلف',
    sentences1: [
      { german: 'Wegweisende Ideen.', arabic: 'تطبع الأفكار الرائدة المستقبل.' },
      { german: 'Die Studie ist wegweisend.', arabic: 'الدراسة رائدة.' },
      { german: 'Wegweisende Schritte.', arabic: 'تفتح الخطوات الرائدة آفاقاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Ansatz wegweisend?',
      questionArabic: 'هل النهج رائد؟',
      answerGerman: 'Nein, die Methode ist rückständig.',
      answerArabic: 'لا، هذه الطريقة متخلفة.'
    },
    sentences2: [
      { german: 'Rückständige Technik bremst.', arabic: 'تعيق التقنية المتخلفة النمو.' },
      { german: 'Die Regeln wirkten rückständig.', arabic: 'بدت القواعد متخلفة.' },
      { german: 'Rückständige Prozesse ändern.', arabic: 'نغير العمليات المتخلفة.' }
    ],
    question2: {
      questionGerman: 'Ist das System rückständig?',
      questionArabic: 'هل النظام متخلف؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 430,
    level: 'B2',
    german1: 'zielgerichtet',
    arabic1: 'موجَّه نحو الهدف',
    german2: 'unstrukturiert',
    arabic2: 'غير منظم',
    sentences1: [
      { german: 'Zielgerichtete Übung.', arabic: 'يساعد التدريب الموجَّه على التقدم.' },
      { german: 'Das Team arbeitet zielgerichtet.', arabic: 'يعمل الفريق بتوجيه واضح.' },
      { german: 'Zielgerichtete Fragen.', arabic: 'توفر الأسئلة الموجهة الوقت.' }
    ],
    question1: {
      questionGerman: 'Verläuft die Suche zielgerichtet?',
      questionArabic: 'هل يسير البحث بتوجيه؟',
      answerGerman: 'Nein, die Notizen sind unstrukturiert.',
      answerArabic: 'لا، الملاحظات غير منظمة.'
    },
    sentences2: [
      { german: 'Unstrukturierte Texte.', arabic: 'تصعّب النصوص غير المنظمة القراءة.' },
      { german: 'Die Runde wirkte unstrukturiert.', arabic: 'بدت الجلسة غير منظمة.' },
      { german: 'Unstrukturierte Daten ordnen.', arabic: 'ننظم البيانات العشوائية.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf unstrukturiert?',
      questionArabic: 'هل السير غير منظم؟',
      answerGerman: 'Nein, er ist zielgerichtet.',
      answerArabic: 'لا، إنه موجَّه نحو الهدف.'
    }
  },
  {
    id: 431,
    level: 'B2',
    german1: 'nachhaltig',
    arabic1: 'مستدام',
    german2: 'kurzfristig',
    arabic2: 'قصير الأجل',
    sentences1: [
      { german: 'Nachhaltige Energie schützt.', arabic: 'تحمي الطاقة المستدامة المناخ.' },
      { german: 'Das Team plant nachhaltig.', arabic: 'يخطط الفريق لحلول مستدامة.' },
      { german: 'Nachhaltiges Handeln spart.', arabic: 'يوفر التصرف المستدام الموارد.' }
    ],
    question1: {
      questionGerman: 'Ist diese Maßnahme nachhaltig?',
      questionArabic: 'هل هذا الإجراء مستدام؟',
      answerGerman: 'Nein, sie wirkt nur kurzfristig.',
      answerArabic: 'لا، تأثيره قصير الأجل فقط.'
    },
    sentences2: [
      { german: 'Kurzfristige Ziele helfen.', arabic: 'تساعد الأهداف قصيرة الأجل في البداية.' },
      { german: 'Kurzfristige Änderungen stören.', arabic: 'غالباً ما تربك التعديلات قصيرة الأجل السير.' },
      { german: 'Der Plan gilt kurzfristig.', arabic: 'تسري الخطة على المدى القصير فقط.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Effekt kurzfristig?',
      questionArabic: 'هل يبقى الأثر قصير الأجل؟',
      answerGerman: 'Nein, wir streben nachhaltige Werte an.',
      answerArabic: 'لا، نستهدف قيماً مستدامة.'
    }
  },
  {
    id: 432,
    level: 'B2',
    german1: 'objektiv',
    arabic1: 'موضوعي',
    german2: 'subjektiv',
    arabic2: 'ذاتي',
    sentences1: [
      { german: 'Eine objektive Prüfung hilft.', arabic: 'يخلق الفحص الموضوعي وضوحاً.' },
      { german: 'Der Bericht bleibt objektiv.', arabic: 'يبقى التقرير موضوعياً.' },
      { german: 'Objektive Kriterien helfen.', arabic: 'تسهل المعايير الموضوعية الاختيار.' }
    ],
    question1: {
      questionGerman: 'Ist diese Bewertung objektiv?',
      questionArabic: 'هل هذا التقييم موضوعي؟',
      answerGerman: 'Nein, der Eindruck ist subjektiv.',
      answerArabic: 'لا، الانطباع ذاتي.'
    },
    sentences2: [
      { german: 'Subjektive Eindrücke prüfen.', arabic: 'لا تغني الانطباعات الذاتية عن البيانات.' },
      { german: 'Geschmack bleibt subjektiv.', arabic: 'غالباً ما يظل الذوق ذاتياً.' },
      { german: 'Subjektive Berichte weichen ab.', arabic: 'تتباين التقارير الذاتية.' }
    ],
    question2: {
      questionGerman: 'Ist die Kritik subjektiv?',
      questionArabic: 'هل النقد ذاتي؟',
      answerGerman: 'Nein, sie stützt sich auf objektive Fakten.',
      answerArabic: 'لا، يستند إلى وقائع موضوعية.'
    }
  },
  {
    id: 433,
    level: 'B2',
    german1: 'sachlich',
    arabic1: 'محايد',
    german2: 'emotional',
    arabic2: 'عاطفي',
    sentences1: [
      { german: 'Ein sachlicher Ton hilft.', arabic: 'تحل النبرة المحايدة النزاعات.' },
      { german: 'Sachliche Argumente überzeugen.', arabic: 'تقنع الحجج الموضوعية في النقاش.' },
      { german: 'Die Antwort fiel sachlich aus.', arabic: 'جاء الجواب محايداً.' }
    ],
    question1: {
      questionGerman: 'Verlief die Debatte sachlich?',
      questionArabic: 'هل جرى النقاش بشكل محايد؟',
      answerGerman: 'Nein, am Ende wurde sie emotional.',
      answerArabic: 'لا، أصبح في النهاية عاطفياً.'
    },
    sentences2: [
      { german: 'Emotionale Worte prägen.', arabic: 'تطبع الكلمات العاطفية الخطاب.' },
      { german: 'In Krisen reagieren viele emotional.', arabic: 'يتفاعل كثيرون بعاطفية في الأزمات.' },
      { german: 'Emotionale Bindung stärkt.', arabic: 'يقوّي الارتباط العاطفي الفرق.' }
    ],
    question2: {
      questionGerman: 'Ist die Reaktion emotional?',
      questionArabic: 'هل رد الفعل عاطفي؟',
      answerGerman: 'Nein, der Bericht ist sachlich.',
      answerArabic: 'لا، التقرير محايد.'
    }
  },
  {
    id: 434,
    level: 'B2',
    german1: 'flexibel',
    arabic1: 'مرن',
    german2: 'starr',
    arabic2: 'جامد',
    sentences1: [
      { german: 'Flexible Zeiten erleichtern.', arabic: 'تسهل المواعيد المرنة الحياة اليومية.' },
      { german: 'Das System reagiert flexibel.', arabic: 'يستجيب النظام بمرونة.' },
      { german: 'Flexible Teams passen sich an.', arabic: 'تتكيف الفرق المرنة مع المتغيرات.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf flexibel?',
      questionArabic: 'هل سير العمل مرن؟',
      answerGerman: 'Nein, die Vorgaben sind starr.',
      answerArabic: 'لا، الاشتراطات جامدة.'
    },
    sentences2: [
      { german: 'Starre Regeln bremsen.', arabic: 'تعيق القواعد الجامدة الابتكار.' },
      { german: 'Ein starrer Plan scheitert.', arabic: 'تفشل الخطة الجامدة عند الأعطال.' },
      { german: 'Starre Strukturen ändern.', arabic: 'تتغير الهياكل الجامدة ببطء.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Struktur starr?',
      questionArabic: 'هل تبقى البنية جامدة؟',
      answerGerman: 'Nein, sie wird flexibel angepasst.',
      answerArabic: 'لا، تُعدّل بمرونة.'
    }
  },
  {
    id: 435,
    level: 'B2',
    german1: 'konstruktiv',
    arabic1: 'بناء',
    german2: 'destruktiv',
    arabic2: 'هدام',
    sentences1: [
      { german: 'Konstruktive Kritik hilft.', arabic: 'يحسّن النقد البناء المسودات.' },
      { german: 'Das Team sucht konstruktive Wege.', arabic: 'يبحث الفريق عن مسارات بناءة.' },
      { german: 'Konstruktive Gespräche helfen.', arabic: 'تجلب الحوارات البناءة الهدوء.' }
    ],
    question1: {
      questionGerman: 'War der Beitrag konstruktiv?',
      questionArabic: 'هل كانت المساهمة بناءة؟',
      answerGerman: 'Nein, der Ton wirkte destruktiv.',
      answerArabic: 'لا، بدت النبرة هدامة.'
    },
    sentences2: [
      { german: 'Destruktive Kommentare blockieren.', arabic: 'تعيق التعليقات الهدامة التعاون.' },
      { german: 'Destruktives Verhalten schadet.', arabic: 'يضر السلوك الهدام بالمشروع.' },
      { german: 'Destruktive Muster meiden.', arabic: 'نتجنب الأنماط الهدامة.' }
    ],
    question2: {
      questionGerman: 'Ist die Kritik destruktiv?',
      questionArabic: 'هل النقد هدام؟',
      answerGerman: 'Nein, sie ist konstruktiv.',
      answerArabic: 'لا، إنه بناء.'
    }
  },
  {
    id: 436,
    level: 'B2',
    german1: 'transparent',
    arabic1: 'شفاف',
    german2: 'intransparent',
    arabic2: 'غير شفاف',
    sentences1: [
      { german: 'Transparente Preise stärken.', arabic: 'تقوّي الأسعار الشفافة الثقة.' },
      { german: 'Die Abläufe sind transparent.', arabic: 'الإجراءات واضحة وشفافة.' },
      { german: 'Transparente Berichte helfen.', arabic: 'تساعد التقارير الشفافة على الفهم.' }
    ],
    question1: {
      questionGerman: 'Ist die Abrechnung transparent?',
      questionArabic: 'هل التسوية شفافة؟',
      answerGerman: 'Nein, die Gebühren sind intransparent.',
      answerArabic: 'لا، الرسوم غير شفافة.'
    },
    sentences2: [
      { german: 'Intransparente Regeln wecken.', arabic: 'تثير القواعد غير الشفافة الشكوك.' },
      { german: 'Der Prozess wirkte intransparent.', arabic: 'بدت العملية غير شفافة.' },
      { german: 'Intransparente Quellen meiden.', arabic: 'نتجنب المصادر غير الشفافة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Vergabe intransparent?',
      questionArabic: 'هل يبقى الإسناد غير شفاف؟',
      answerGerman: 'Nein, sie wird transparent offengelegt.',
      answerArabic: 'لا، يُفصح عنها بشفافية.'
    }
  },
  {
    id: 437,
    level: 'B2',
    german1: 'effizient',
    arabic1: 'فعال',
    german2: 'ineffizient',
    arabic2: 'غير فعال',
    sentences1: [
      { german: 'Effiziente Prozesse sparen.', arabic: 'توفر العمليات الفعالة الطاقة.' },
      { german: 'Das neue Tool arbeitet effizient.', arabic: 'تعمل الأداة الجديدة بكفاءة.' },
      { german: 'Effiziente Planung senkt.', arabic: 'يخفض التخطيط الفعال التكاليف.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf effizient?',
      questionArabic: 'هل الإجراء فعال؟',
      answerGerman: 'Nein, der alte Weg war ineffizient.',
      answerArabic: 'لا، كان المسار القديم غير فعال.'
    },
    sentences2: [
      { german: 'Ineffiziente Schritte verzögern.', arabic: 'تؤخر الخطوات غير الفعالة التسليم.' },
      { german: 'Die Anlage lief ineffizient.', arabic: 'عملت المنظومة بكفاءة منخفضة.' },
      { german: 'Ineffiziente Meetings kürzen.', arabic: 'نختصر الاجتماعات غير الفعالة.' }
    ],
    question2: {
      questionGerman: 'Ist die Methode ineffizient?',
      questionArabic: 'هل الطريقة غير فعالة؟',
      answerGerman: 'Nein, sie ist sehr effizient.',
      answerArabic: 'لا، إنها فعالة جداً.'
    }
  },
  {
    id: 438,
    level: 'B2',
    german1: 'effektiv',
    arabic1: 'مؤثر',
    german2: 'wirkungslos',
    arabic2: 'عديم الأثر',
    sentences1: [
      { german: 'Effektive Maßnahmen wirken.', arabic: 'تُظهر الإجراءات المؤثرة أثراً واضحاً.' },
      { german: 'Die Therapie ist effektiv.', arabic: 'ثبت أن العلاج مؤثر.' },
      { german: 'Effektives Lernen braucht Pausen.', arabic: 'يحتاج التعلم المؤثر إلى فترات راحة.' }
    ],
    question1: {
      questionGerman: 'War der Schutz effektiv?',
      questionArabic: 'هل كانت الحماية مؤثرة؟',
      answerGerman: 'Nein, ohne Filter blieb er wirkungslos.',
      answerArabic: 'لا، ظلت عديمة الأثر من دون مرشح.'
    },
    sentences2: [
      { german: 'Wirkungslose Regeln ändern.', arabic: 'نادراً ما تغير القواعد عديمة الأثر.' },
      { german: 'Der Hinweis blieb wirkungslos.', arabic: 'بقي التنبيه عديم الأثر.' },
      { german: 'Wirkungslose Mittel ersetzen.', arabic: 'نستبدل الوسائل عديمة الأثر.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme wirkungslos?',
      questionArabic: 'هل الإجراء عديم الأثر؟',
      answerGerman: 'Nein, sie ist effektiv.',
      answerArabic: 'لا، إنه مؤثر.'
    }
  },
  {
    id: 439,
    level: 'B2',
    german1: 'relevant',
    arabic1: 'ذو صلة',
    german2: 'irrelevant',
    arabic2: 'غير ذي صلة',
    sentences1: [
      { german: 'Relevante Daten stehen oben.', arabic: 'ترد البيانات ذات الصلة في الأعلى.' },
      { german: 'Die Frage ist relevant.', arabic: 'السؤال ذو صلة بالموضوع.' },
      { german: 'Relevante Quellen prüfen.', arabic: 'نفحص المصادر ذات الصلة.' }
    ],
    question1: {
      questionGerman: 'Ist diese Angabe relevant?',
      questionArabic: 'هل هذا البيان ذو صلة؟',
      answerGerman: 'Nein, für den Befund ist sie irrelevant.',
      answerArabic: 'لا، هو غير ذي صلة بالنتيجة.'
    },
    sentences2: [
      { german: 'Irrelevante Details kürzen.', arabic: 'نختصر التفاصيل غير ذات الصلة.' },
      { german: 'Der Punkt blieb irrelevant.', arabic: 'بقي البند غير ذي صلة.' },
      { german: 'Irrelevante Mails filtern.', arabic: 'نصفّي الرسائل غير ذات الصلة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis irrelevant?',
      questionArabic: 'هل التنبيه غير ذي صلة؟',
      answerGerman: 'Nein, er ist relevant.',
      answerArabic: 'لا، إنه ذو صلة.'
    }
  },
  {
    id: 440,
    level: 'B2',
    german1: 'plausibel',
    arabic1: 'معقول',
    german2: 'unplausibel',
    arabic2: 'غير معقول',
    sentences1: [
      { german: 'Die Erklärung klingt plausibel.', arabic: 'يبدو التفسير معقولاً.' },
      { german: 'Plausible Werte bestehen.', arabic: 'تجتاز القيم المعقولة الاختبار.' },
      { german: 'Ein plausibler Grund lag vor.', arabic: 'كان هناك سبب معقول.' }
    ],
    question1: {
      questionGerman: 'Ist die Begründung plausibel?',
      questionArabic: 'هل التعليل معقول؟',
      answerGerman: 'Nein, die Zahlen sind unplausibel.',
      answerArabic: 'لا، الأرقام غير معقولة.'
    },
    sentences2: [
      { german: 'Unplausible Angaben prüfen.', arabic: 'نفحص البيانات غير المعقولة.' },
      { german: 'Der Sprung wirkte unplausibel.', arabic: 'بدت القفزة غير معقولة.' },
      { german: 'Unplausible Annahmen verwerfen.', arabic: 'نرفض الافتراضات غير المعقولة.' }
    ],
    question2: {
      questionGerman: 'Ist die Schätzung unplausibel?',
      questionArabic: 'هل التقدير غير معقول؟',
      answerGerman: 'Nein, er ist plausibel.',
      answerArabic: 'لا، إنه معقول.'
    }
  },
  {
    id: 441,
    level: 'B2',
    german1: 'konsequent',
    arabic1: 'متسق',
    german2: 'inkonsequent',
    arabic2: 'متناقض',
    sentences1: [
      { german: 'Konsequentes Handeln hilft.', arabic: 'يخلق التصرف الحازم مصداقية.' },
      { german: 'Sie verfolgt das Ziel konsequent.', arabic: 'تتابع الهدف باتساق.' },
      { german: 'Konsequente Regeln schützen.', arabic: 'تحمي القواعد المتسقة الجميع.' }
    ],
    question1: {
      questionGerman: 'Ist die Linie konsequent?',
      questionArabic: 'هل التوجه متسق؟',
      answerGerman: 'Nein, die Umsetzung war inkonsequent.',
      answerArabic: 'لا، كان التنفيذ متناقضاً.'
    },
    sentences2: [
      { german: 'Inkonsequente Schritte verwirren.', arabic: 'تربك الخطوات المتناقضة الفريق.' },
      { german: 'Die Haltung wirkte inkonsequent.', arabic: 'بدا الموقف متراخياً.' },
      { german: 'Inkonsequente Prüfungen schaden.', arabic: 'تضر الفحوصات المتراخية بالجودة.' }
    ],
    question2: {
      questionGerman: 'Ist die Entscheidung inkonsequent?',
      questionArabic: 'هل القرار متناقض؟',
      answerGerman: 'Nein, sie ist konsequent.',
      answerArabic: 'لا، إنه متسق.'
    }
  },
  {
    id: 442,
    level: 'B2',
    german1: 'präzise',
    arabic1: 'دقيق',
    german2: 'ungenau',
    arabic2: 'غير دقيق',
    sentences1: [
      { german: 'Präzise Angaben sparen.', arabic: 'توفر البيانات الدقيقة الاستفسارات.' },
      { german: 'Die Messung erfolgte präzise.', arabic: 'تم القياس بدقة.' },
      { german: 'Präzise Sprache vermeidet Streit.', arabic: 'تتجنب اللغة الدقيقة الخلاف.' }
    ],
    question1: {
      questionGerman: 'Ist die Skizze präzise?',
      questionArabic: 'هل الرسم دقيق؟',
      answerGerman: 'Nein, die Maße sind ungenau.',
      answerArabic: 'لا، القياسات غير دقيقة.'
    },
    sentences2: [
      { german: 'Ungenaue Schätzungen führen irre.', arabic: 'تضلل التقديرات غير الدقيقة التخطيط.' },
      { german: 'Der Bericht war ungenau.', arabic: 'كان التقرير غير دقيق.' },
      { german: 'Ungenaue Daten korrigieren.', arabic: 'نصحح البيانات غير الدقيقة.' }
    ],
    question2: {
      questionGerman: 'Ist der Wert ungenau?',
      questionArabic: 'هل القيمة غير دقيقة؟',
      answerGerman: 'Nein, sie ist präzise.',
      answerArabic: 'لا، إنها دقيقة.'
    }
  },
  {
    id: 443,
    level: 'B2',
    german1: 'kompakt',
    arabic1: 'موجز',
    german2: 'umfangreich',
    arabic2: 'مطول',
    sentences1: [
      { german: 'Die Zusammenfassung ist kompakt.', arabic: 'الملخص موجز.' },
      { german: 'Kompakte Geräte passen leicht.', arabic: 'تناسب الأجهزة المدمجة المساحات بسهولة.' },
      { german: 'Kompakte Guides helfen.', arabic: 'تساعد الأدلة الموجزة أثناء التنقل.' }
    ],
    question1: {
      questionGerman: 'Ist der Leitfaden kompakt?',
      questionArabic: 'هل الدليل موجز؟',
      answerGerman: 'Nein, die Studie ist umfangreich.',
      answerArabic: 'لا، الدراسة مطولة.'
    },
    sentences2: [
      { german: 'Umfangreiche Akten brauchen Zeit.', arabic: 'تحتاج الملفات المطولة إلى وقت.' },
      { german: 'Ein umfangreicher Katalog liegt vor.', arabic: 'يتوفر فهرس واسع.' },
      { german: 'Umfangreiche Tests sichern.', arabic: 'تضمن الاختبارات الواسعة الاستقرار.' }
    ],
    question2: {
      questionGerman: 'Ist die Anlage umfangreich?',
      questionArabic: 'هل المنظومة واسعة؟',
      answerGerman: 'Nein, sie ist kompakt.',
      answerArabic: 'لا، إنها مدمجة.'
    }
  },
  {
    id: 444,
    level: 'B2',
    german1: 'ergänzend',
    arabic1: 'تكميلي',
    german2: 'widersprüchlich',
    arabic2: 'متناقض',
    sentences1: [
      { german: 'Ergänzende Quellen vertiefen.', arabic: 'تعمّق المصادر التكميلية الفهم.' },
      { german: 'Der Anhang wirkt ergänzend.', arabic: 'يبدو الملحق تكميلياً.' },
      { german: 'Ergänzende Kurse helfen.', arabic: 'تساعد الدورات التكميلية المتعلمين.' }
    ],
    question1: {
      questionGerman: 'Sind die Berichte ergänzend?',
      questionArabic: 'هل التقارير تكميلية؟',
      answerGerman: 'Nein, zwei Aussagen sind widersprüchlich.',
      answerArabic: 'لا، تصريحان متناقضان.'
    },
    sentences2: [
      { german: 'Widersprüchliche Daten stoppen.', arabic: 'توقف البيانات المتناقضة النشر.' },
      { german: 'Die Angaben waren widersprüchlich.', arabic: 'كانت البيانات متناقضة.' },
      { german: 'Widersprüchliche Regeln verwirren.', arabic: 'تربك القواعد المتناقضة المستخدمين.' }
    ],
    question2: {
      questionGerman: 'Ist die Meldung widersprüchlich?',
      questionArabic: 'هل الخبر متناقض؟',
      answerGerman: 'Nein, sie wirkt ergänzend.',
      answerArabic: 'لا، يبدو تكميلياً.'
    }
  },
  {
    id: 445,
    level: 'B2',
    german1: 'verbindlich',
    arabic1: 'ملزم',
    german2: 'unverbindlich',
    arabic2: 'غير ملزم',
    sentences1: [
      { german: 'Verbindliche Fristen sichern.', arabic: 'تضمن المواعيد الملزمة التسليم.' },
      { german: 'Die Zusage gilt verbindlich.', arabic: 'يسري الالتزام بشكل ملزم.' },
      { german: 'Verbindliche Regeln schützen.', arabic: 'تحمي القواعد الملزمة الأطراف.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot verbindlich?',
      questionArabic: 'هل العرض ملزم؟',
      answerGerman: 'Nein, die Auskunft ist unverbindlich.',
      answerArabic: 'لا، الإفادة غير ملزمة.'
    },
    sentences2: [
      { german: 'Unverbindliche Tipps helfen.', arabic: 'تفيد النصائح غير الملزمة غالباً.' },
      { german: 'Eine unverbindliche Schätzung.', arabic: 'نقدم تقديراً أولياً غير ملزم.' },
      { german: 'Unverbindliche Zusagen ändern.', arabic: 'تتغير الوعود غير الملزمة بسهولة.' }
    ],
    question2: {
      questionGerman: 'Ist die Auskunft unverbindlich?',
      questionArabic: 'هل الإفادة غير ملزمة؟',
      answerGerman: 'Nein, der Vertrag ist verbindlich.',
      answerArabic: 'لا، العقد ملزم.'
    }
  },
  {
    id: 446,
    level: 'B2',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'unglaubwürdig',
    arabic2: 'غير موثوق',
    sentences1: [
      { german: 'Überzeugende Gründe liegen vor.', arabic: 'توجد أسباب مقنعة.' },
      { german: 'Der Vortrag wirkte überzeugend.', arabic: 'بدا العرض مقنعاً.' },
      { german: 'Überzeugende Beweise reichen.', arabic: 'تكفي الأدلة المقنعة للإثبات.' }
    ],
    question1: {
      questionGerman: 'Ist die Erklärung überzeugend?',
      questionArabic: 'هل التفسير مقنع؟',
      answerGerman: 'Nein, die Ausrede ist unglaubwürdig.',
      answerArabic: 'لا، العذر غير مقنع.'
    },
    sentences2: [
      { german: 'Unglaubwürdige Quellen meiden.', arabic: 'نتجنب المصادر غير الموثوقة.' },
      { german: 'Die Darstellung war unglaubwürdig.', arabic: 'كان العرض غير مقنع.' },
      { german: 'Unglaubwürdige Berichte schaden.', arabic: 'تضر التقارير غير الموثوقة بالثقة.' }
    ],
    question2: {
      questionGerman: 'Wirkt die Aussage unglaubwürdig?',
      questionArabic: 'هل يبدو التصريح غير مقنع؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 447,
    level: 'B2',
    german1: 'vielfältig',
    arabic1: 'متنوع',
    german2: 'eintönig',
    arabic2: 'رتيب',
    sentences1: [
      { german: 'Vielfältige Aufgaben fördern.', arabic: 'تنمي المهام المتنوعة المهارات.' },
      { german: 'Das Angebot ist vielfältig.', arabic: 'العرض متنوع.' },
      { german: 'Vielfältige Texte erweitern.', arabic: 'توسع النصوص المتنوعة المفردات.' }
    ],
    question1: {
      questionGerman: 'Ist das Programm vielfältig?',
      questionArabic: 'هل البرنامج متنوع؟',
      answerGerman: 'Nein, der Ablauf war eintönig.',
      answerArabic: 'لا، كان السير رتيباً.'
    },
    sentences2: [
      { german: 'Eintönige Routinen ermüden.', arabic: 'تُتعب العادات الرتيبة الذهن.' },
      { german: 'Die Strecke wirkte eintönig.', arabic: 'بدا المسار رتيباً.' },
      { german: 'Eintönige Arbeit senkt Fokus.', arabic: 'يخفض العمل الرتيب التركيز.' }
    ],
    question2: {
      questionGerman: 'Ist die Aufgabe eintönig?',
      questionArabic: 'هل المهمة رتيبة؟',
      answerGerman: 'Nein, sie ist vielfältig.',
      answerArabic: 'لا، إنها متنوعة.'
    }
  },
  {
    id: 448,
    level: 'B2',
    german1: 'anspruchsvoll',
    arabic1: 'رفيع المستوى',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Anspruchsvolle Ziele fordern.', arabic: 'تتطلب الأهداف الرفيعة جهداً.' },
      { german: 'Die Prüfung ist anspruchsvoll.', arabic: 'الامتحان متطلب.' },
      { german: 'Anspruchsvolle Texte lohnen.', arabic: 'تجدي النصوص العميقة في التعلم.' }
    ],
    question1: {
      questionGerman: 'Ist die Analyse anspruchsvoll?',
      questionArabic: 'هل التحليل رفيع المستوى؟',
      answerGerman: 'Nein, der Überblick blieb oberflächlich.',
      answerArabic: 'لا، بقي العرض سطحياً.'
    },
    sentences2: [
      { german: 'Oberflächliche Prüfungen.', arabic: 'تغفل الفحوصات السطحية الأعطال.' },
      { german: 'Der Bericht wirkte oberflächlich.', arabic: 'بدا التقرير سطحياً.' },
      { german: 'Oberflächliche Antworten helfen.', arabic: 'لا تفيد الإجابات السطحية كثيراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Beitrag oberflächlich?',
      questionArabic: 'هل المساهمة سطحية؟',
      answerGerman: 'Nein, sie ist anspruchsvoll.',
      answerArabic: 'لا، إنها رفيعة المستوى.'
    }
  },
  {
    id: 449,
    level: 'B2',
    german1: 'eigenständig',
    arabic1: 'مستقل بذاته',
    german2: 'fremdbestimmt',
    arabic2: 'مسيَّر من الخارج',
    sentences1: [
      { german: 'Eigenständige Lösungen helfen.', arabic: 'تساعد الحلول المستقلة على التطور.' },
      { german: 'Das Modul läuft eigenständig.', arabic: 'تعمل الوحدة بشكل مستقل.' },
      { german: 'Eigenständiges Lernen stärkt.', arabic: 'يقوّي التعلم المستقل الثقة.' }
    ],
    question1: {
      questionGerman: 'Arbeitet das Team eigenständig?',
      questionArabic: 'هل يعمل الفريق بشكل مستقل؟',
      answerGerman: 'Nein, der Zeitplan ist fremdbestimmt.',
      answerArabic: 'لا، الجدول مسيَّر من الخارج.'
    },
    sentences2: [
      { german: 'Fremdbestimmte Tage stressen.', arabic: 'ترهق الأيام المسيَّرة من الخارج.' },
      { german: 'Die Vorgabe wirkte fremdbestimmt.', arabic: 'بدا التوجيه مسيَّراً من الخارج.' },
      { german: 'Fremdbestimmte Ziele sinken.', arabic: 'تتراجع الأهداف غير الذاتية.' }
    ],
    question2: {
      questionGerman: 'Ist die Wahl fremdbestimmt?',
      questionArabic: 'هل الاختيار مسيَّر من الخارج؟',
      answerGerman: 'Nein, sie ist eigenständig.',
      answerArabic: 'لا، إنه مستقل بذاته.'
    }
  },
  {
    id: 450,
    level: 'B2',
    german1: 'zuversichtlich',
    arabic1: 'متفائل / واثق',
    german2: 'skeptisch',
    arabic2: 'متشكك',
    sentences1: [
      { german: 'Zuversichtliche Teams starten.', arabic: 'تنطلق الفرق المتفائلة بثبات.' },
      { german: 'Wir blicken zuversichtlich voran.', arabic: 'ننظر إلى الأمام بتفاؤل.' },
      { german: 'Zuversichtliche Worte helfen.', arabic: 'تساعد الكلمات الواثقة في الأزمات.' }
    ],
    question1: {
      questionGerman: 'Ist die Gruppe zuversichtlich?',
      questionArabic: 'هل المجموعة متفائلة؟',
      answerGerman: 'Nein, einige bleiben skeptisch.',
      answerArabic: 'لا، يظل بعضهم متشككين.'
    },
    sentences2: [
      { german: 'Skeptische Fragen prüfen.', arabic: 'تفحص الأسئلة المتشككة الفرضيات.' },
      { german: 'Der Markt reagierte skeptisch.', arabic: 'تفاعل السوق بتشكك.' },
      { german: 'Skeptische Stimmen mahnen.', arabic: 'تنبه الأصوات المتشككة للمخاطر.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Leitung skeptisch?',
      questionArabic: 'هل تبقى الإدارة متشككة؟',
      answerGerman: 'Nein, sie ist zuversichtlich.',
      answerArabic: 'لا، إنها متفائلة.'
    }
  },
  {
    id: 650,
    level: 'B2',
    german1: 'anspruchsvoll',
    arabic1: 'متطلب مستوىً عالياً',
    german2: 'anspruchslos',
    arabic2: 'قليل المتطلبات / بسيط',
    sentences1: [
      { german: 'Anspruchsvolle Texte brauchen Ruhe.', arabic: 'النصوص المتطلبة تحتاج هدوءاً.' },
      { german: 'Die Aufgabe ist anspruchsvoll.', arabic: 'المهمة متطلبة لمستوى عالٍ.' },
      { german: 'Anspruchsvolle Kunden prüfen genau.', arabic: 'العملاء المتطلبون يفحصون بدقة.' }
    ],
    question1: {
      questionGerman: 'Ist das Modul anspruchsvoll?',
      questionArabic: 'هل الوحدة متطلبة؟',
      answerGerman: 'Nein, der Einstieg ist anspruchslos.',
      answerArabic: 'لا، البداية بسيطة قليلة المتطلبات.'
    },
    sentences2: [
      { german: 'Anspruchslose Tools laufen überall.', arabic: 'الأدوات البسيطة تعمل في كل مكان.' },
      { german: 'Die Lösung blieb anspruchslos.', arabic: 'ظل الحل بسيطاً.' },
      { german: 'Anspruchslose Tests reichen kaum.', arabic: 'الاختبارات البسيطة لا تكاد تكفي.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Aufgabe anspruchslos?',
      questionArabic: 'هل تبقى المهمة بسيطة؟',
      answerGerman: 'Nein, im Test wird sie anspruchsvoll.',
      answerArabic: 'لا، في الاختبار تصبح متطلبة.'
    }
  },
  {
    id: 651,
    level: 'B2',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'unüberzeugend',
    arabic2: 'غير مقنع',
    sentences1: [
      { german: 'Überzeugende Argumente gewinnen.', arabic: 'الحجج المقنعة تكسب.' },
      { german: 'Die Begründung klang überzeugend.', arabic: 'بدت الحجة مقنعة.' },
      { german: 'Überzeugende Beispiele helfen.', arabic: 'الأمثلة المقنعة تساعد.' }
    ],
    question1: {
      questionGerman: 'War der Vortrag überzeugend?',
      questionArabic: 'هل كان العرض مقنعاً؟',
      answerGerman: 'Nein, der Schluss war unüberzeugend.',
      answerArabic: 'لا، الخاتمة كانت غير مقنعة.'
    },
    sentences2: [
      { german: 'Unüberzeugende Antworten wecken Zweifel.', arabic: 'الإجابات غير المقنعة تثير الشك.' },
      { german: 'Der Entwurf blieb unüberzeugend.', arabic: 'ظلت المسودة غير مقنعة.' },
      { german: 'Unüberzeugende Belege streichen wir.', arabic: 'نحذف الأدلة غير المقنعة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die These unüberzeugend?',
      questionArabic: 'هل تبقى الأطروحة غير مقنعة؟',
      answerGerman: 'Nein, mit Daten wird sie überzeugend.',
      answerArabic: 'لا، بالبيانات تصبح مقنعة.'
    }
  },
  {
    id: 652,
    level: 'B2',
    german1: 'bedeutend',
    arabic1: 'ذو أهمية كبيرة / بارز',
    german2: 'unbedeutend',
    arabic2: 'غير ذي أهمية / ضئيل',
    sentences1: [
      { german: 'Eine bedeutende Studie erschien.', arabic: 'صدرت دراسة بارزة.' },
      { german: 'Der Fund ist bedeutend.', arabic: 'الاكتشاف ذو أهمية كبيرة.' },
      { german: 'Bedeutende Schritte dauern länger.', arabic: 'الخطوات المهمة تستغرق وقتاً أطول.' }
    ],
    question1: {
      questionGerman: 'Ist die Abweichung bedeutend?',
      questionArabic: 'هل الانحراف مهم؟',
      answerGerman: 'Nein, sie ist unbedeutend.',
      answerArabic: 'لا، غير ذي أهمية.'
    },
    sentences2: [
      { german: 'Unbedeutende Fehler korrigieren wir.', arabic: 'نصحح الأخطاء الطفيفة.' },
      { german: 'Der Punkt blieb unbedeutend.', arabic: 'بقي البند ضئيلاً.' },
      { german: 'Unbedeutende Details kürzen wir.', arabic: 'نختصر التفاصيل غير المهمة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Faktor unbedeutend?',
      questionArabic: 'هل يبقى العامل ضئيلاً؟',
      answerGerman: 'Nein, im Fazit wird er bedeutend.',
      answerArabic: 'لا، في الخلاصة يصبح مهماً.'
    }
  },
  {
    id: 653,
    level: 'B2',
    german1: 'umfangreich',
    arabic1: 'شامل / واسع النطاق',
    german2: 'knapp',
    arabic2: 'موجز / محدود',
    sentences1: [
      { german: 'Ein umfangreicher Bericht liegt vor.', arabic: 'تقرير شامل متوفر.' },
      { german: 'Umfangreiche Tests sichern Qualität.', arabic: 'الاختبارات الشاملة تضمن الجودة.' },
      { german: 'Die Sammlung ist umfangreich.', arabic: 'المجموعة واسعة النطاق.' }
    ],
    question1: {
      questionGerman: 'Ist die Zusammenfassung umfangreich?',
      questionArabic: 'هل الملخص شامل؟',
      answerGerman: 'Nein, sie ist bewusst knapp.',
      answerArabic: 'لا، موجز عن قصد.'
    },
    sentences2: [
      { german: 'Knappe Notizen reichen für den Start.', arabic: 'الملاحظات الموجزة تكفي للبداية.' },
      { german: 'Die Zeit blieb knapp.', arabic: 'بقي الوقت محدوداً.' },
      { german: 'Knappe Antworten sparen Raum.', arabic: 'الإجابات الموجزة توفر مساحة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Leitfaden knapp?',
      questionArabic: 'هل يبقى الدليل موجزاً؟',
      answerGerman: 'Nein, in Version 2 wird er umfangreich.',
      answerArabic: 'لا، في النسخة الثانية يصبح شاملاً.'
    }
  },
  {
    id: 654,
    level: 'B2',
    german1: 'erheblich',
    arabic1: 'كبير / ملحوظ',
    german2: 'geringfügig',
    arabic2: 'طفيف / طفيف الأثر',
    sentences1: [
      { german: 'Erhebliche Kosten fallen an.', arabic: 'تترتب تكاليف ملحوظة.' },
      { german: 'Der Fortschritt ist erheblich.', arabic: 'التقدم ملحوظ.' },
      { german: 'Erhebliche Änderungen prüfen wir.', arabic: 'نفحص التغييرات الكبيرة.' }
    ],
    question1: {
      questionGerman: 'Ist der Schaden erheblich?',
      questionArabic: 'هل الضرر كبير؟',
      answerGerman: 'Nein, er ist nur geringfügig.',
      answerArabic: 'لا، طفيف فقط.'
    },
    sentences2: [
      { german: 'Geringfügige Mängel beheben wir.', arabic: 'نعالج العيوب الطفيفة.' },
      { german: 'Die Änderung blieb geringfügig.', arabic: 'بقي التعديل طفيفاً.' },
      { german: 'Geringfügige Abweichungen stören kaum.', arabic: 'الانحرافات الطفيفة لا تكاد تزعج.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Wert geringfügig?',
      questionArabic: 'هل تبقى القيمة طفيفة؟',
      answerGerman: 'Nein, im Trend wird er erheblich.',
      answerArabic: 'لا، في الاتجاه تصبح ملحوظة.'
    }
  },
  {
    id: 655,
    level: 'B2',
    german1: 'offensichtlich',
    arabic1: 'واضح / جلي',
    german2: 'verborgen',
    arabic2: 'خفي / مستور',
    sentences1: [
      { german: 'Der Fehler ist offensichtlich.', arabic: 'الخطأ واضح وجلي.' },
      { german: 'Offensichtliche Gründe helfen.', arabic: 'الأسباب الواضحة تساعد.' },
      { german: 'Sie erkannte es offensichtlich.', arabic: 'أدركته بوضوح.' }
    ],
    question1: {
      questionGerman: 'Ist der Zusammenhang offensichtlich?',
      questionArabic: 'هل الصلة واضحة؟',
      answerGerman: 'Nein, er bleibt noch verborgen.',
      answerArabic: 'لا، ما زالت خفية.'
    },
    sentences2: [
      { german: 'Verborgene Muster zeigen Daten.', arabic: 'البيانات تكشف الأنماط الخفية.' },
      { german: 'Die Ursache lag verborgen.', arabic: 'كان السبب مستوراً.' },
      { german: 'Verborgene Risiken prüfen wir.', arabic: 'نفحص المخاطر الخفية.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Detail verborgen?',
      questionArabic: 'هل يبقى التفصيل خفياً؟',
      answerGerman: 'Nein, nach Analyse wird es offensichtlich.',
      answerArabic: 'لا، بعد التحليل يصبح واضحاً.'
    }
  },
  {
    id: 656,
    level: 'B2',
    german1: 'vermutlich',
    arabic1: 'محتمل / مرجح',
    german2: 'sicherlich',
    arabic2: 'بالتأكيد / مؤكد',
    sentences1: [
      { german: 'Vermutlich kommt der Bus später.', arabic: 'من المحتمل أن تصل الحافلة لاحقاً.' },
      { german: 'Die vermutliche Ursache testen wir.', arabic: 'نختبر السبب المرجح.' },
      { german: 'Vermutliche Werte markieren wir.', arabic: 'نعلِّم القيم المحتملة.' }
    ],
    question1: {
      questionGerman: 'Ist der Termin nur vermutlich?',
      questionArabic: 'هل الموعد محتمل فقط؟',
      answerGerman: 'Nein, er steht sicherlich fest.',
      answerArabic: 'لا، مؤكد بالتأكيد.'
    },
    sentences2: [
      { german: 'Das klappt sicherlich gut.', arabic: 'هذا ينجح بالتأكيد بشكل جيد.' },
      { german: 'Sicherliche Angaben sind markiert.', arabic: 'البيانات المؤكدة محددة.' },
      { german: 'Wir treffen uns sicherlich.', arabic: 'نلتقي بالتأكيد.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Zusage sicherlich?',
      questionArabic: 'هل يبقى التأكيد قطعياً؟',
      answerGerman: 'Nein, ohne Beleg bleibt sie vermutlich.',
      answerArabic: 'لا، بدون دليل يبقى محتملاً.'
    }
  },
  {
    id: 657,
    level: 'B2',
    german1: 'grundsätzlich',
    arabic1: 'جوهري / مبدئي',
    german2: 'ausnahmsweise',
    arabic2: 'استثنائياً',
    sentences1: [
      { german: 'Grundsätzliche Fragen klären wir zuerst.', arabic: 'الأسئلة الجوهرية نحسمها أولاً.' },
      { german: 'Das gilt grundsätzlich für alle.', arabic: 'هذا يسري مبدئياً على الجميع.' },
      { german: 'Grundsätzliche Regeln schützen.', arabic: 'القواعد الأساسية تحمي.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung grundsätzlich?',
      questionArabic: 'هل التغيير مبدئي؟',
      answerGerman: 'Nein, das gilt ausnahmsweise.',
      answerArabic: 'لا، هذا يسري استثنائياً.'
    },
    sentences2: [
      { german: 'Ausnahmsweise öffnen wir früher.', arabic: 'استثنائياً نفتح أبكر.' },
      { german: 'Ausnahmsweise Regeln begründen wir.', arabic: 'القواعد الاستثنائية نبررها.' },
      { german: 'Das klappt heute ausnahmsweise.', arabic: 'هذا ينجح اليوم استثنائياً.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Regel ausnahmsweise?',
      questionArabic: 'هل تبقى القاعدة استثنائية؟',
      answerGerman: 'Nein, später wird sie grundsätzlich.',
      answerArabic: 'لا، لاحقاً تصبح مبدئية.'
    }
  },
  {
    id: 658,
    level: 'B2',
    german1: 'wesentlich',
    arabic1: 'أساسي / جوهري',
    german2: 'nebensächlich',
    arabic2: 'ثانوي',
    sentences1: [
      { german: 'Der wesentliche Punkt steht oben.', arabic: 'النقطة الأساسية في الأعلى.' },
      { german: 'Wesentliche Daten sichern wir.', arabic: 'نؤمِّن البيانات الجوهرية.' },
      { german: 'Das ist wesentlich für den Plan.', arabic: 'هذا أساسي للخطة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Teil wesentlich?',
      questionArabic: 'هل هذا الجزء أساسي؟',
      answerGerman: 'Nein, er ist nebensächlich.',
      answerArabic: 'لا، ثانوي.'
    },
    sentences2: [
      { german: 'Nebensächliche Details kürzen wir.', arabic: 'نختصر التفاصيل الثانوية.' },
      { german: 'Der Hinweis blieb nebensächlich.', arabic: 'بقي التنويه ثانوياً.' },
      { german: 'Nebensächliche Fragen warten.', arabic: 'الأسئلة الثانوية تنتظر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Aspekt nebensächlich?',
      questionArabic: 'هل يبقى الجانب ثانوياً؟',
      answerGerman: 'Nein, im Test wird er wesentlich.',
      answerArabic: 'لا، في الاختبار يصبح أساسياً.'
    }
  },
  {
    id: 659,
    level: 'B2',
    german1: 'vielfältig',
    arabic1: 'متنوع / متعدد الأوجه',
    german2: 'einförmig',
    arabic2: 'أحادي النمط / رتيب',
    sentences1: [
      { german: 'Vielfältige Aufgaben fördern Lernen.', arabic: 'المهام المتنوعة تعزز التعلم.' },
      { german: 'Die Auswahl ist vielfältig.', arabic: 'الاختيارات متنوعة.' },
      { german: 'Vielfältige Quellen helfen.', arabic: 'المصادر المتنوعة تساعد.' }
    ],
    question1: {
      questionGerman: 'Ist das Programm vielfältig?',
      questionArabic: 'هل البرنامج متنوع؟',
      answerGerman: 'Nein, der Ablauf ist einförmig.',
      answerArabic: 'لا، السير أحادي النمط.'
    },
    sentences2: [
      { german: 'Einförmige Seiten ermüden schnell.', arabic: 'الصفحات الرتيبة ترهق سريعاً.' },
      { german: 'Der Ton wirkte einförmig.', arabic: 'بدت النبرة رتيبة.' },
      { german: 'Einförmige Übungen ändern wir.', arabic: 'نغير التمارين الرتيبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Liste einförmig?',
      questionArabic: 'هل تبقى القائمة رتيبة؟',
      answerGerman: 'Nein, mit Themen wird sie vielfältig.',
      answerArabic: 'لا، بالمواضيع تصبح متنوعة.'
    }
  },
  {
    id: 660,
    level: 'B2',
    german1: 'nachhaltig',
    arabic1: 'مستدام',
    german2: 'kurzlebig',
    arabic2: 'قصير العمر / زائل',
    sentences1: [
      { german: 'Nachhaltige Lösungen sparen Kosten.', arabic: 'الحلول المستدامة توفر التكاليف.' },
      { german: 'Nachhaltiges Lernen bleibt haften.', arabic: 'التعلم المستدام يبقى راسخاً.' },
      { german: 'Die Wirkung ist nachhaltig.', arabic: 'الأثر مستدام.' }
    ],
    question1: {
      questionGerman: 'Ist der Effekt nachhaltig?',
      questionArabic: 'هل الأثر مستدام؟',
      answerGerman: 'Nein, der Hype war kurzlebig.',
      answerArabic: 'لا، الضجة كانت قصيرة العمر.'
    },
    sentences2: [
      { german: 'Kurzlebige Trends wechseln oft.', arabic: 'الاتجاهات الزائلة تتغير كثيراً.' },
      { german: 'Der Erfolg blieb kurzlebig.', arabic: 'بقي النجاح مؤقتاً.' },
      { german: 'Kurzlebige Tipps helfen kaum.', arabic: 'النصائح المؤقتة لا تكاد تفيد.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Trend kurzlebig?',
      questionArabic: 'هل يبقى الاتجاه مؤقتاً؟',
      answerGerman: 'Nein, mit Pflege wird er nachhaltig.',
      answerArabic: 'لا، بالرعاية يصبح مستداماً.'
    }
  },
  {
    id: 661,
    level: 'B2',
    german1: 'umweltfreundlich',
    arabic1: 'صديق للبيئة',
    german2: 'umweltschädlich',
    arabic2: 'ضار بالبيئة',
    sentences1: [
      { german: 'Umweltfreundliche Verpackung spart Müll.', arabic: 'التغليف الصديق للبيئة يقلل النفايات.' },
      { german: 'Der Weg ist umweltfreundlich.', arabic: 'الطريق صديق للبيئة.' },
      { german: 'Umweltfreundliche Stoffe nutzen wir.', arabic: 'نستخدم مواد صديقة للبيئة.' }
    ],
    question1: {
      questionGerman: 'Ist der Stoff umweltfreundlich?',
      questionArabic: 'هل المادة صديقة للبيئة؟',
      answerGerman: 'Nein, der Abfall ist umweltschädlich.',
      answerArabic: 'لا، المخلفات ضارة بالبيئة.'
    },
    sentences2: [
      { german: 'Umweltschädliche Stoffe vermeiden wir.', arabic: 'نتجنب المواد الضارة بالبيئة.' },
      { german: 'Die Methode gilt als umweltschädlich.', arabic: 'الطريقة تُعد ضارة بالبيئة.' },
      { german: 'Umweltschädliche Reste entsorgen wir.', arabic: 'نتخلص من البقايا الضارة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Prozess umweltschädlich?',
      questionArabic: 'هل تبقى العملية ضارة بالبيئة؟',
      answerGerman: 'Nein, nach Umbau ist er umweltfreundlich.',
      answerArabic: 'لا، بعد التعديل تصبح صديقة للبيئة.'
    }
  },
  {
    id: 662,
    level: 'B2',
    german1: 'objektiv',
    arabic1: 'موضوعي',
    german2: 'subjektiv',
    arabic2: 'ذاتي',
    sentences1: [
      { german: 'Objektive Kriterien sind fair.', arabic: 'المعايير الموضوعية عادلة.' },
      { german: 'Die Messung bleibt objektiv.', arabic: 'القياس يبقى موضوعياً.' },
      { german: 'Objektive Berichte helfen.', arabic: 'التقارير الموضوعية تساعد.' }
    ],
    question1: {
      questionGerman: 'Ist der Eindruck objektiv?',
      questionArabic: 'هل الانطباع موضوعي؟',
      answerGerman: 'Nein, die Bewertung ist subjektiv.',
      answerArabic: 'لا، التقييم ذاتي.'
    },
    sentences2: [
      { german: 'Subjektive Eindrücke variieren.', arabic: 'الانطباعات الذاتية تختلف.' },
      { german: 'Der Kommentar klang subjektiv.', arabic: 'بدا التعليق ذاتياً.' },
      { german: 'Subjektive Ziele sind erlaubt.', arabic: 'الأهداف الذاتية مسموحة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Sicht subjektiv?',
      questionArabic: 'هل تبقى الرؤية ذاتية؟',
      answerGerman: 'Nein, mit Zahlen wird sie objektiv.',
      answerArabic: 'لا، بالأرقام تصبح موضوعية.'
    }
  },
  {
    id: 663,
    level: 'B2',
    german1: 'langfristig',
    arabic1: 'طويل الأمد',
    german2: 'kurzfristig',
    arabic2: 'قصير الأمد',
    sentences1: [
      { german: 'Langfristige Ziele brauchen Geduld.', arabic: 'الأهداف طويلة الأمد تحتاج صبراً.' },
      { german: 'Die Planung ist langfristig.', arabic: 'التخطيط طويل الأمد.' },
      { german: 'Langfristige Pflege lohnt sich.', arabic: 'العناية طويلة الأمد مجدية.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung langfristig?',
      questionArabic: 'هل التغيير طويل الأمد؟',
      answerGerman: 'Nein, sie gilt nur kurzfristig.',
      answerArabic: 'لا، يسري على المدى القصير فقط.'
    },
    sentences2: [
      { german: 'Kurzfristige Hilfen überbrücken.', arabic: 'المساعدات قصيرة الأمد تسد الفجوة.' },
      { german: 'Der Termin fiel kurzfristig.', arabic: 'الموعد جاء متأخراً بشكل مفاجئ.' },
      { german: 'Kurzfristige Ziele sind klar.', arabic: 'الأهداف قصيرة الأمد واضحة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Plan kurzfristig?',
      questionArabic: 'هل تبقى الخطة قصيرة الأمد؟',
      answerGerman: 'Nein, später wird er langfristig.',
      answerArabic: 'لا، لاحقاً تصبح طويلة الأمد.'
    }
  },
  {
    id: 664,
    level: 'B2',
    german1: 'angemessen',
    arabic1: 'مناسب / ملائم',
    german2: 'unangemessen',
    arabic2: 'غير مناسب / غير ملائم',
    sentences1: [
      { german: 'Ein angemessener Ton hilft.', arabic: 'النبرة المناسبة تساعد.' },
      { german: 'Die Reaktion war angemessen.', arabic: 'رد الفعل كان مناسباً.' },
      { german: 'Angemessene Preise überzeugen.', arabic: 'الأسعار المناسبة تقنع.' }
    ],
    question1: {
      questionGerman: 'Ist die Antwort angemessen?',
      questionArabic: 'هل الإجابة مناسبة؟',
      answerGerman: 'Nein, der Ton war unangemessen.',
      answerArabic: 'لا، النبرة كانت غير مناسبة.'
    },
    sentences2: [
      { german: 'Unangemessene Fragen vermeiden wir.', arabic: 'نتجنب الأسئلة غير المناسبة.' },
      { german: 'Das Tempo wirkte unangemessen.', arabic: 'السرعة بدت غير مناسبة.' },
      { german: 'Unangemessene Kritik schadet.', arabic: 'النقد غير المناسب يضر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Vorschlag unangemessen?',
      questionArabic: 'هل يبقى المقترح غير مناسب؟',
      answerGerman: 'Nein, nach Kürzung ist er angemessen.',
      answerArabic: 'لا، بعد الاختصار يصبح مناسباً.'
    }
  },
  {
    id: 665,
    level: 'B2',
    german1: 'entscheidend',
    arabic1: 'حاسم',
    german2: 'unentscheidend',
    arabic2: 'غير حاسم',
    sentences1: [
      { german: 'Der letzte Test ist entscheidend.', arabic: 'الاختبار الأخير حاسم.' },
      { german: 'Entscheidende Fragen klären wir.', arabic: 'الأسئلة الحاسمة نحسمها.' },
      { german: 'Das Tor war entscheidend.', arabic: 'الهدف كان حاسماً.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Schritt entscheidend?',
      questionArabic: 'هل هذه الخطوة حاسمة؟',
      answerGerman: 'Nein, für den Sieg ist er unentscheidend.',
      answerArabic: 'لا، للفوز غير حاسمة.'
    },
    sentences2: [
      { german: 'Unentscheidende Details warten.', arabic: 'التفاصيل غير الحاسمة تنتظر.' },
      { german: 'Die Runde blieb unentscheidend.', arabic: 'بقيت الجولة غير حاسمة.' },
      { german: 'Unentscheidende Faktoren zählen kaum.', arabic: 'العوامل غير الحاسمة لا تكاد تُحسب.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Faktor unentscheidend?',
      questionArabic: 'هل يبقى العامل غير حاسم؟',
      answerGerman: 'Nein, im Finale wird er entscheidend.',
      answerArabic: 'لا، في النهائي يصبح حاسماً.'
    }
  },
  {
    id: 696,
    level: 'B2',
    german1: 'arrogant',
    arabic1: 'متكبر / متعجرف',
    german2: 'demütig',
    arabic2: 'متواضع بخشوع',
    sentences1: [
      { german: 'Arrogante Antworten schaden Teams.', arabic: 'الإجابات المتكبرة تضر الفرق.' },
      { german: 'Der Ton wirkte arrogant.', arabic: 'بدت النبرة متعجرفة.' },
      { german: 'Arrogante Haltungen blockieren.', arabic: 'المواقف المتكبرة تعيق.' }
    ],
    question1: {
      questionGerman: 'Klang die Antwort arrogant?',
      questionArabic: 'هل بدت الإجابة متكبرة؟',
      answerGerman: 'Nein, erstaunlich demütig.',
      answerArabic: 'لا، متواضعة بشكل لافت.'
    },
    sentences2: [
      { german: 'Demütige Haltung öffnet Lernen.', arabic: 'الموقف المتواضع يفتح باب التعلم.' },
      { german: 'Sie blieb demütig.', arabic: 'بقيت متواضعة.' },
      { german: 'Demütige Worte wirken echt.', arabic: 'الكلمات المتواضعة تبدو صادقة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Haltung demütig?',
      questionArabic: 'هل يبقى الموقف متواضعاً؟',
      answerGerman: 'Nein, bei Macht wird sie arrogant.',
      answerArabic: 'لا، عند النفوذ يصبح متكبراً.'
    }
  },
  {
    id: 697,
    level: 'B2',
    german1: 'gemein',
    arabic1: 'خبيث / لئيم',
    german2: 'edel',
    arabic2: 'نبيل / كريم الخلق',
    sentences1: [
      { german: 'Ein gemeiner Trick zerstört Vertrauen.', arabic: 'الحيلة اللئيمة تدمر الثقة.' },
      { german: 'Gemeine Bemerkungen verletzen.', arabic: 'الملاحظات الخبيثة تجرح.' },
      { german: 'Die Tat war gemein.', arabic: 'الفعل كان لئيماً.' }
    ],
    question1: {
      questionGerman: 'War die Geste gemein?',
      questionArabic: 'هل كانت البادرة لئيمة؟',
      answerGerman: 'Nein, das Motiv war edel.',
      answerArabic: 'لا، الدافع كان نبيلاً.'
    },
    sentences2: [
      { german: 'Edle Ziele prägen die Arbeit.', arabic: 'الأهداف النبيلة تطبع العمل.' },
      { german: 'Eine edle Geste hilft.', arabic: 'البادرة النبيلة تساعد.' },
      { german: 'Edle Absichten zählen.', arabic: 'النوايا النبيلة تُحسب.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Motiv edel?',
      questionArabic: 'هل يبقى الدافع نبيلاً؟',
      answerGerman: 'Nein, im Streit wird es gemein.',
      answerArabic: 'لا، في الخلاف يصبح لئيماً.'
    }
  },
  {
    id: 724,
    level: 'B2',
    german1: 'demokratisch',
    arabic1: 'ديمقراطي',
    german2: 'diktatorisch',
    arabic2: 'ديكتاتوري / استبدادي',
    sentences1: [
      { german: 'Demokratische Runden hören alle.', arabic: 'الجلسات الديمقراطية تسمع الجميع.' },
      { german: 'Die Wahl verlief demokratisch.', arabic: 'سار الاختيار ديمقراطياً.' },
      { german: 'Demokratische Regeln schützen.', arabic: 'القواعد الديمقراطية تحمي.' }
    ],
    question1: {
      questionGerman: 'War der Beschluss demokratisch?',
      questionArabic: 'هل كان القرار ديمقراطياً؟',
      answerGerman: 'Nein, eher diktatorisch.',
      answerArabic: 'لا، استبدادياً نسبياً.'
    },
    sentences2: [
      { german: 'Diktatorische Vorgaben bremsen.', arabic: 'الإملاءات الاستبدادية تعيق.' },
      { german: 'Der Ton wirkte diktatorisch.', arabic: 'بدت النبرة استبدادية.' },
      { german: 'Diktatorische Macht weckt Widerstand.', arabic: 'السلطة الاستبدادية تثير الرفض.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Stil diktatorisch?',
      questionArabic: 'هل يبقى الأسلوب استبدادياً؟',
      answerGerman: 'Nein, bald demokratisch.',
      answerArabic: 'لا، قريباً يصبح ديمقراطياً.'
    }
  },
  {
    id: 725,
    level: 'B2',
    german1: 'legal',
    arabic1: 'قانوني / مشروع',
    german2: 'illegal',
    arabic2: 'غير قانوني / مخالف',
    sentences1: [
      { german: 'Legale Wege sichern Rechte.', arabic: 'الطرق القانونية تحفظ الحقوق.' },
      { german: 'Die Nutzung ist legal.', arabic: 'الاستخدام قانوني.' },
      { german: 'Legale Kopien reichen.', arabic: 'النسخ القانونية تكفي.' }
    ],
    question1: {
      questionGerman: 'Ist diese Quelle legal?',
      questionArabic: 'هل هذا المصدر قانوني؟',
      answerGerman: 'Nein, sie ist illegal.',
      answerArabic: 'لا، غير قانوني.'
    },
    sentences2: [
      { german: 'Illegale Schritte vermeiden wir.', arabic: 'نتجنب الخطوات غير القانونية.' },
      { german: 'Der Download war illegal.', arabic: 'التحميل كان مخالفاً.' },
      { german: 'Illegale Dateien löschen wir.', arabic: 'نحذف الملفات المخالفة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Aktion illegal?',
      questionArabic: 'هل يبقى الإجراء مخالفاً؟',
      answerGerman: 'Nein, mit Lizenz legal.',
      answerArabic: 'لا، بترخيص يصبح قانونياً.'
    }
  },
  {
    id: 726,
    level: 'B2',
    german1: 'logisch',
    arabic1: 'منطقي',
    german2: 'unlogisch',
    arabic2: 'غير منطقي',
    sentences1: [
      { german: 'Logische Schritte helfen schnell.', arabic: 'الخطوات المنطقية تساعد سريعاً.' },
      { german: 'Der Aufbau ist logisch.', arabic: 'البناء منطقي.' },
      { german: 'Logische Folgen prüfen wir.', arabic: 'نفحص النتائج المنطقية.' }
    ],
    question1: {
      questionGerman: 'Ist die Schlussfolgerung logisch?',
      questionArabic: 'هل الاستنتاج منطقي؟',
      answerGerman: 'Nein, völlig unlogisch.',
      answerArabic: 'لا، غير منطقي تماماً.'
    },
    sentences2: [
      { german: 'Unlogische Sprünge verwirren.', arabic: 'القفزات غير المنطقية تربك.' },
      { german: 'Die Antwort war unlogisch.', arabic: 'الإجابة كانت غير منطقية.' },
      { german: 'Unlogische Regeln ändern wir.', arabic: 'نغير القواعد غير المنطقية.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ablauf unlogisch?',
      questionArabic: 'هل يبقى التسلسل غير منطقي؟',
      answerGerman: 'Nein, nach Umbau logisch.',
      answerArabic: 'لا، بعد التعديل يصبح منطقياً.'
    }
  },
  {
    id: 727,
    level: 'B2',
    german1: 'sachlich',
    arabic1: 'موضوعي / عملي',
    german2: 'unsachlich',
    arabic2: 'غير موضوعي / انفعالي',
    sentences1: [
      { german: 'Sachliche Kritik bringt weiter.', arabic: 'النقد الموضوعي يأخذنا أبعد.' },
      { german: 'Der Bericht bleibt sachlich.', arabic: 'التقرير يبقى موضوعياً.' },
      { german: 'Sachliche Fragen helfen.', arabic: 'الأسئلة العملية تساعد.' }
    ],
    question1: {
      questionGerman: 'War die Debatte sachlich?',
      questionArabic: 'هل كان النقاش موضوعياً؟',
      answerGerman: 'Nein, ziemlich unsachlich.',
      answerArabic: 'لا، انفعالياً إلى حد ما.'
    },
    sentences2: [
      { german: 'Unsachliche Angriffe schaden.', arabic: 'الهجمات غير الموضوعية تضر.' },
      { german: 'Der Ton war unsachlich.', arabic: 'النبرة كانت غير موضوعية.' },
      { german: 'Unsachliche Punkte streichen wir.', arabic: 'نحذف النقاط غير العملية.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ton unsachlich?',
      questionArabic: 'هل تبقى النبرة غير موضوعية؟',
      answerGerman: 'Nein, bald sachlich.',
      answerArabic: 'لا، قريباً تصبح موضوعية.'
    }
  },
  {
    id: 728,
    level: 'B2',
    german1: 'veraltet',
    arabic1: 'متقادم / قديم العهد',
    german2: 'aktuell',
    arabic2: 'محدّث / حالي',
    sentences1: [
      { german: 'Veraltete Links führen ins Leere.', arabic: 'الروابط المتقادمة تؤدي للا شيء.' },
      { german: 'Die Liste ist veraltet.', arabic: 'القائمة متقادمة.' },
      { german: 'Veraltete Daten ersetzen wir.', arabic: 'نستبدل البيانات القديمة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Stand veraltet?',
      questionArabic: 'هل هذا الوضع متقادم؟',
      answerGerman: 'Nein, völlig aktuell.',
      answerArabic: 'لا، محدّث تماماً.'
    },
    sentences2: [
      { german: 'Aktuelle Quellen prüfen wir.', arabic: 'نفحص المصادر الحالية.' },
      { german: 'Der Plan ist aktuell.', arabic: 'الخطة حالية.' },
      { german: 'Aktuelle Trends helfen.', arabic: 'الاتجاهات الحالية تساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Info aktuell?',
      questionArabic: 'هل تبقى المعلومة محدّثة؟',
      answerGerman: 'Nein, ohne Update veraltet.',
      answerArabic: 'لا، بدون تحديث تتقادم.'
    }
  },
  {
    id: 729,
    level: 'B2',
    german1: 'vernünftig',
    arabic1: 'عاقل / منطقي',
    german2: 'unvernünftig',
    arabic2: 'غير عقلاني / طائش',
    sentences1: [
      { german: 'Vernünftige Ziele sind machbar.', arabic: 'الأهداف العقلانية قابلة للتنفيذ.' },
      { german: 'Er handelt vernünftig.', arabic: 'يتصرف بعقلانية.' },
      { german: 'Vernünftige Pausen schützen.', arabic: 'الاستراحات العقلانية تحمي.' }
    ],
    question1: {
      questionGerman: 'War der Kauf vernünftig?',
      questionArabic: 'هل كان الشراء عقلانياً؟',
      answerGerman: 'Nein, ziemlich unvernünftig.',
      answerArabic: 'لا، طائشاً إلى حد ما.'
    },
    sentences2: [
      { german: 'Unvernünftige Risiken meiden wir.', arabic: 'نتجنب المخاطر غير العقلانية.' },
      { german: 'Der Plan war unvernünftig.', arabic: 'الخطة كانت غير عقلانية.' },
      { german: 'Unvernünftige Eile schadet.', arabic: 'العجلة الطائشة تضر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Schritt unvernünftig?',
      questionArabic: 'هل تبقى الخطوة غير عقلانية؟',
      answerGerman: 'Nein, nach Pause vernünftig.',
      answerArabic: 'لا، بعد التمهل تصبح عقلانية.'
    }
  },
  {
    id: 730,
    level: 'B2',
    german1: 'vertrauenswürdig',
    arabic1: 'جدير بالثقة',
    german2: 'fragwürdig',
    arabic2: 'مشكوك فيه / محل تساؤل',
    sentences1: [
      { german: 'Vertrauenswürdige Quellen zählen.', arabic: 'المصادر الجديرة بالثقة تُحسب.' },
      { german: 'Der Bericht ist vertrauenswürdig.', arabic: 'التقرير جدير بالثقة.' },
      { german: 'Vertrauenswürdige Daten helfen.', arabic: 'البيانات الموثوقة تساعد.' }
    ],
    question1: {
      questionGerman: 'Ist die Behauptung vertrauenswürdig?',
      questionArabic: 'هل الادعاء جدير بالثقة؟',
      answerGerman: 'Nein, eher fragwürdig.',
      answerArabic: 'لا، مشكوك فيه نسبياً.'
    },
    sentences2: [
      { german: 'Fragwürdige Links öffnen wir nicht.', arabic: 'لا نفتح الروابط المشكوك فيها.' },
      { german: 'Die Methode war fragwürdig.', arabic: 'الطريقة كانت محل تساؤل.' },
      { german: 'Fragwürdige Belege prüfen wir.', arabic: 'نفحص الأدلة المشكوك فيها.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Quelle fragwürdig?',
      questionArabic: 'هل يبقى المصدر مشكوكاً فيه؟',
      answerGerman: 'Nein, nach Beleg vertrauenswürdig.',
      answerArabic: 'لا، بعد الدليل يصبح موثوقاً.'
    }
  },
  {
    id: 731,
    level: 'B2',
    german1: 'wackelig',
    arabic1: 'متزعزع / غير ثابت',
    german2: 'stabil',
    arabic2: 'ثابت / مستقر',
    sentences1: [
      { german: 'Der Tisch steht wackelig.', arabic: 'الطاولة تقف متزعزعة.' },
      { german: 'Wackelige Netze stören.', arabic: 'الشبكات غير الثابتة تزعج.' },
      { german: 'Die Verbindung war wackelig.', arabic: 'الاتصال كان متزعزعاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Basis wackelig?',
      questionArabic: 'هل القاعدة متزعزعة؟',
      answerGerman: 'Nein, sehr stabil.',
      answerArabic: 'لا، ثابتة جداً.'
    },
    sentences2: [
      { german: 'Stabile Systeme laufen ruhig.', arabic: 'الأنظمة المستقرة تعمل بسلاسة.' },
      { german: 'Der Plan ist stabil.', arabic: 'الخطة مستقرة.' },
      { german: 'Stabile Werte helfen.', arabic: 'القيم المستقرة تساعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Netz stabil?',
      questionArabic: 'هل تبقى الشبكة مستقرة؟',
      answerGerman: 'Nein, bei Sturm wackelig.',
      answerArabic: 'لا، في العاصفة تتزعزع.'
    }
  },
  {
    id: 732,
    level: 'B2',
    german1: 'süß',
    arabic1: 'حلو',
    german2: 'sauer',
    arabic2: 'حامض',
    sentences1: [
      { german: 'Der Kuchen schmeckt süß.', arabic: 'الكعكة مذاقها حلو.' },
      { german: 'Süße Früchte sind beliebt.', arabic: 'الفواكه الحلوة محبوبة.' },
      { german: 'Der Tee ist süß.', arabic: 'الشاي حلو.' }
    ],
    question1: {
      questionGerman: 'Ist die Zitrone süß?',
      questionArabic: 'هل الليمونة حلوة؟',
      answerGerman: 'Nein, ziemlich sauer.',
      answerArabic: 'لا، حامضة إلى حد ما.'
    },
    sentences2: [
      { german: 'Saure Soßen passen gut.', arabic: 'الصلصات الحامضة تناسب جيداً.' },
      { german: 'Die Milch ist sauer.', arabic: 'الحليب حامض.' },
      { german: 'Saure Noten nerven.', arabic: 'النغمات الحادة تزعج.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Frucht sauer?',
      questionArabic: 'هل تبقى الثمرة حامضة؟',
      answerGerman: 'Nein, reif wird sie süß.',
      answerArabic: 'لا، عندما تنضج تصبح حلوة.'
    }
  },
  {
    id: 753,
    level: 'B2',
    german1: 'eindeutig',
    arabic1: 'واضح لا لبس فيه',
    german2: 'mehrdeutig',
    arabic2: 'متعدد المعاني / غامض',
    sentences1: [
      { german: 'Die Regel ist eindeutig.', arabic: 'القاعدة واضحة لا لبس فيها.' },
      { german: 'Eindeutige Belege helfen.', arabic: 'الأدلة القاطعة تساعد.' },
      { german: 'Das Ergebnis war eindeutig.', arabic: 'النتيجة كانت حاسمة.' }
    ],
    question1: {
      questionGerman: 'Ist der Begriff eindeutig?',
      questionArabic: 'هل المصطلح واضح لا لبس فيه؟',
      answerGerman: 'Nein, eher mehrdeutig.',
      answerArabic: 'لا، يحتمل أكثر من معنى.'
    },
    sentences2: [
      { german: 'Mehrdeutige Wörter prüfen wir im Kontext.', arabic: 'نفحص الكلمات متعددة المعاني في السياق.' },
      { german: 'Der Satz klang mehrdeutig.', arabic: 'بدت الجملة غامضة.' },
      { german: 'Mehrdeutige Titel vermeiden wir.', arabic: 'نتجنب العناوين الملتبسة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Aussage mehrdeutig?',
      questionArabic: 'هل يبقى التصريح غامضاً؟',
      answerGerman: 'Nein, nach Präzisierung eindeutig.',
      answerArabic: 'لا، بعد التحديد يصبح واضحاً.'
    }
  },
  {
    id: 754,
    level: 'B2',
    german1: 'unzureichend',
    arabic1: 'غير كافٍ',
    german2: 'ausreichend',
    arabic2: 'كافٍ',
    sentences1: [
      { german: 'Die Zeit war unzureichend.', arabic: 'الوقت كان غير كافٍ.' },
      { german: 'Unzureichende Tests verdecken Fehler.', arabic: 'الاختبارات غير الكافية تخفي الأخطاء.' },
      { german: 'Der Beleg ist unzureichend.', arabic: 'الدليل غير كافٍ.' }
    ],
    question1: {
      questionGerman: 'Ist der Speicher unzureichend?',
      questionArabic: 'هل المساحة غير كافية؟',
      answerGerman: 'Nein, völlig ausreichend.',
      answerArabic: 'لا، كافية تماماً.'
    },
    sentences2: [
      { german: 'Ausreichende Pausen schützen.', arabic: 'الاستراحات الكافية تحمي.' },
      { german: 'Die Info ist ausreichend.', arabic: 'المعلومة كافية.' },
      { german: 'Ausreichende Mittel sichern den Start.', arabic: 'الإمكانات الكافية تضمن البداية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Menge ausreichend?',
      questionArabic: 'هل تبقى الكمية كافية؟',
      answerGerman: 'Nein, bei Wachstum unzureichend.',
      answerArabic: 'لا، مع التوسع تصبح غير كافية.'
    }
  },
  {
    id: 755,
    level: 'B2',
    german1: 'widerspruchsfrei',
    arabic1: 'خالٍ من التناقض',
    german2: 'widersprüchlich',
    arabic2: 'متناقض',
    sentences1: [
      { german: 'Das Konzept ist widerspruchsfrei.', arabic: 'المفهوم خالٍ من التناقض.' },
      { german: 'Widerspruchsfreie Regeln helfen.', arabic: 'القواعد المتسقة تساعد.' },
      { german: 'Der Plan wirkt widerspruchsfrei.', arabic: 'تبدو الخطة متماسكة.' }
    ],
    question1: {
      questionGerman: 'Sind die Angaben widerspruchsfrei?',
      questionArabic: 'هل البيانات خالية من التناقض؟',
      answerGerman: 'Nein, teilweise widersprüchlich.',
      answerArabic: 'لا، متناقضة جزئياً.'
    },
    sentences2: [
      { german: 'Widersprüchliche Quellen klären wir.', arabic: 'نحسم المصادر المتناقضة.' },
      { german: 'Der Bericht war widersprüchlich.', arabic: 'التقرير كان متناقضاً.' },
      { german: 'Widersprüchliche Werte fallen auf.', arabic: 'القيم المتناقضة تلفت النظر.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Aussage widersprüchlich?',
      questionArabic: 'هل يبقى التصريح متناقضاً؟',
      answerGerman: 'Nein, nach Abgleich widerspruchsfrei.',
      answerArabic: 'لا، بعد المطابقة يصبح متسقاً.'
    }
  },
  {
    id: 756,
    level: 'B2',
    german1: 'bemerkenswert',
    arabic1: 'جدير بالملاحظة',
    german2: 'unauffällig',
    arabic2: 'غير ملفت للنظر',
    sentences1: [
      { german: 'Ein bemerkenswerter Fortschritt.', arabic: 'تقدم جدير بالملاحظة.' },
      { german: 'Bemerkenswerte Details notieren wir.', arabic: 'ندوّن التفاصيل اللافتة.' },
      { german: 'Das Ergebnis ist bemerkenswert.', arabic: 'النتيجة لافتة.' }
    ],
    question1: {
      questionGerman: 'War die Änderung bemerkenswert?',
      questionArabic: 'هل كان التغيير لافتاً؟',
      answerGerman: 'Nein, ziemlich unauffällig.',
      answerArabic: 'لا، غير ملفت إلى حد ما.'
    },
    sentences2: [
      { german: 'Unauffällige Änderungen stören nicht.', arabic: 'التعديلات غير اللافتة لا تزعج.' },
      { german: 'Der Ton blieb unauffällig.', arabic: 'ظلت النبرة هادئة غير لافتة.' },
      { german: 'Unauffällige Muster prüfen wir.', arabic: 'نفحص الأنماط غير الظاهرة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Eintrag unauffällig?',
      questionArabic: 'هل يبقى الإدخال غير ملفت؟',
      answerGerman: 'Nein, im Test bemerkenswert.',
      answerArabic: 'لا، في الاختبار يصبح لافتاً.'
    }
  },
  {
    id: 757,
    level: 'B2',
    german1: 'beständig',
    arabic1: 'ثابت / مستمر',
    german2: 'schwankend',
    arabic2: 'متذبذب',
    sentences1: [
      { german: 'Beständige Arbeit zahlt sich aus.', arabic: 'العمل المستمر يؤتي ثماره.' },
      { german: 'Die Nachfrage ist beständig.', arabic: 'الطلب مستقر.' },
      { german: 'Beständige Werte helfen.', arabic: 'القيم الثابتة تساعد.' }
    ],
    question1: {
      questionGerman: 'Ist die Qualität beständig?',
      questionArabic: 'هل الجودة ثابتة؟',
      answerGerman: 'Nein, aktuell schwankend.',
      answerArabic: 'لا، حالياً متذبذبة.'
    },
    sentences2: [
      { german: 'Schwankende Preise erschweren Pläne.', arabic: 'الأسعار المتذبذبة تصعّب الخطط.' },
      { german: 'Die Werte waren schwankend.', arabic: 'القيم كانت متذبذبة.' },
      { german: 'Schwankende Netze nerven.', arabic: 'الشبكات المتذبذبة تزعج.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Trend schwankend?',
      questionArabic: 'هل يبقى الاتجاه متذبذباً؟',
      answerGerman: 'Nein, bald beständig.',
      answerArabic: 'لا، قريباً يصبح ثابتاً.'
    }
  },
  {
    id: 758,
    level: 'B2',
    german1: 'einseitig',
    arabic1: 'أحادي الجانب',
    german2: 'ausgewogen',
    arabic2: 'متوازن / شامل للطرفين',
    sentences1: [
      { german: 'Einseitige Berichte wirken eng.', arabic: 'التقارير أحادية الجانب تبدو ضيقة.' },
      { german: 'Die Kritik war einseitig.', arabic: 'النقد كان أحادي الجانب.' },
      { german: 'Einseitige Sichtweisen prüfen wir.', arabic: 'نفحص وجهات النظر الأحادية.' }
    ],
    question1: {
      questionGerman: 'Ist die Darstellung einseitig?',
      questionArabic: 'هل العرض أحادي الجانب؟',
      answerGerman: 'Nein, sehr ausgewogen.',
      answerArabic: 'لا، متوازن جداً.'
    },
    sentences2: [
      { german: 'Ausgewogene Quellen überzeugen.', arabic: 'المصادر المتوازنة تقنع.' },
      { german: 'Der Mix ist ausgewogen.', arabic: 'المزيج متوازن.' },
      { german: 'Ausgewogene Pläne halten länger.', arabic: 'الخطط المتوازنة تدوم أطول.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Sicht ausgewogen?',
      questionArabic: 'هل تبقى الرؤية متوازنة؟',
      answerGerman: 'Nein, bei Streit einseitig.',
      answerArabic: 'لا، عند الخلاف تصبح أحادية.'
    }
  },
  {
    id: 759,
    level: 'B2',
    german1: 'maßvoll',
    arabic1: 'معتدل',
    german2: 'übermäßig',
    arabic2: 'مفرط / زائد عن الحد',
    sentences1: [
      { german: 'Maßvolles Tempo schützt.', arabic: 'الوتيرة المعتدلة تحمي.' },
      { german: 'Er nutzt Tools maßvoll.', arabic: 'يستخدم الأدوات باعتدال.' },
      { german: 'Maßvolle Ziele sind realistisch.', arabic: 'الأهداف المعتدلة واقعية.' }
    ],
    question1: {
      questionGerman: 'Ist der Verbrauch maßvoll?',
      questionArabic: 'هل الاستهلاك معتدل؟',
      answerGerman: 'Nein, eher übermäßig.',
      answerArabic: 'لا، مفرط نسبياً.'
    },
    sentences2: [
      { german: 'Übermäßige Kosten bremsen.', arabic: 'التكاليف المفرطة تعيق.' },
      { german: 'Der Einsatz war übermäßig.', arabic: 'الاستخدام كان مفرطاً.' },
      { german: 'Übermäßige Details kürzen wir.', arabic: 'نختصر التفاصيل الزائدة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Menge übermäßig?',
      questionArabic: 'هل تبقى الكمية مفرطة؟',
      answerGerman: 'Nein, bald maßvoll.',
      answerArabic: 'لا، قريباً تصبح معتدلة.'
    }
  },
  {
    id: 760,
    level: 'B2',
    german1: 'giftig',
    arabic1: 'سام',
    german2: 'ungiftig',
    arabic2: 'غير سام',
    sentences1: [
      { german: 'Giftige Stoffe meiden wir.', arabic: 'نتجنب المواد السامة.' },
      { german: 'Die Pflanze ist giftig.', arabic: 'النبات سام.' },
      { german: 'Giftige Dämpfe sind gefährlich.', arabic: 'الأبخرة السامة خطيرة.' }
    ],
    question1: {
      questionGerman: 'Ist die Farbe giftig?',
      questionArabic: 'هل الطلاء سام؟',
      answerGerman: 'Nein, völlig ungiftig.',
      answerArabic: 'لا، غير سام تماماً.'
    },
    sentences2: [
      { german: 'Ungiftige Mittel sind sicherer.', arabic: 'المواد غير السامة أكثر أماناً.' },
      { german: 'Der Stoff ist ungiftig.', arabic: 'المادة غير سامة.' },
      { german: 'Ungiftige Farben nutzen wir.', arabic: 'نستخدم ألواناً غير سامة.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Mittel ungiftig?',
      questionArabic: 'هل تبقى المادة غير سامة؟',
      answerGerman: 'Nein, bei Erhitzen giftig.',
      answerArabic: 'لا، عند التسخين تصبح سامة.'
    }
  }
,
  {
    id: 451,
    level: 'C1',
    german1: 'wegweisend',
    arabic1: 'رائد / مؤثر في المسار',
    german2: 'rückständig',
    arabic2: 'متخلف / عتيق',
    sentences1: [
      { german: 'Wegweisende Studien prägen.', arabic: 'تطبع الدراسات الرائدة اتجاهات البحث.' },
      { german: 'Die Reform ist wegweisend.', arabic: 'الإصلاح رائد ومؤثر في المسار.' },
      { german: 'Wegweisende Entscheidungen.', arabic: 'تفتح القرارات الرائدة آفاقاً جديدة.' }
    ],
    question1: {
      questionGerman: 'Ist der Ansatz wegweisend?',
      questionArabic: 'هل النهج رائد؟',
      answerGerman: 'Nein, dieses Verfahren ist rückständig.',
      answerArabic: 'لا، هذا الإجراء متخلف.'
    },
    sentences2: [
      { german: 'Rückständige Regeln bremsen.', arabic: 'تعيق القواعد المتخلفة التطور.' },
      { german: 'Die Technik wirkte rückständig.', arabic: 'بدت التقنية عتيقة.' },
      { german: 'Rückständige Prozesse ändern.', arabic: 'نغير العمليات المتخلفة.' }
    ],
    question2: {
      questionGerman: 'Ist die Anlage rückständig?',
      questionArabic: 'هل المنظومة متخلفة؟',
      answerGerman: 'Nein, sie ist wegweisend.',
      answerArabic: 'لا، إنها رائدة.'
    }
  },
  {
    id: 452,
    level: 'C1',
    german1: 'stichhaltig',
    arabic1: 'متين الحجة / دامغ',
    german2: 'haltlos',
    arabic2: 'عارٍ من الصحة / واهٍ',
    sentences1: [
      { german: 'Stichhaltige Beweise reichen.', arabic: 'تكفي الأدلة الدامغة للإثبات.' },
      { german: 'Die Argumentation ist stichhaltig.', arabic: 'الحجة متينة ومقنعة.' },
      { german: 'Stichhaltige Gründe sichern.', arabic: 'تدعم الأسباب الدامغة القرار.' }
    ],
    question1: {
      questionGerman: 'Ist der Einwand stichhaltig?',
      questionArabic: 'هل الاعتراض متين الحجة؟',
      answerGerman: 'Nein, der Vorwurf ist haltlos.',
      answerArabic: 'لا، الاتهام عارٍ من الصحة.'
    },
    sentences2: [
      { german: 'Haltlose Behauptungen prüfen.', arabic: 'نفحص الادعاءات الواهية بدقة.' },
      { german: 'Die Annahme war haltlos.', arabic: 'كان الافتراض بلا أساس.' },
      { german: 'Haltlose Gerüchte stoppen.', arabic: 'نوقف الشائعات العارية من الصحة.' }
    ],
    question2: {
      questionGerman: 'Ist die These haltlos?',
      questionArabic: 'هل الأطروحة واهية؟',
      answerGerman: 'Nein, sie ist stichhaltig.',
      answerArabic: 'لا، إنها دامغة.'
    }
  },
  {
    id: 453,
    level: 'C1',
    german1: 'unausweichlich',
    arabic1: 'حتمي لا مفر منه',
    german2: 'abwendbar',
    arabic2: 'قابل للتفادي',
    sentences1: [
      { german: 'Unausweichliche Folgen planen.', arabic: 'نأخذ العواقب الحتمية في الحسبان.' },
      { german: 'Der Schritt war unausweichlich.', arabic: 'كانت الخطوة لا مفر منها.' },
      { german: 'Unausweichliche Änderungen.', arabic: 'تتطلب التعديلات الحتمية تنسيقاً.' }
    ],
    question1: {
      questionGerman: 'War der Ausfall unausweichlich?',
      questionArabic: 'هل كان الانقطاع حتمياً؟',
      answerGerman: 'Nein, der Schaden war abwendbar.',
      answerArabic: 'لا، كان الضرر قابلاً للتفادي.'
    },
    sentences2: [
      { german: 'Abwendbare Risiken senken.', arabic: 'نخفض المخاطر القابلة للتفادي.' },
      { german: 'Die Krise war abwendbar.', arabic: 'كان بالإمكان تفادي الأزمة.' },
      { german: 'Abwendbare Fehler prüfen.', arabic: 'نفحص الأخطاء التي يمكن تفاديها.' }
    ],
    question2: {
      questionGerman: 'Ist die Folge abwendbar?',
      questionArabic: 'هل النتيجة قابلة للتفادي؟',
      answerGerman: 'Ja, durch frühzeitige Wartung.',
      answerArabic: 'نعم، بالصيانة المبكرة.'
    }
  },
  {
    id: 454,
    level: 'C1',
    german1: 'treffend',
    arabic1: 'دقيق الوصف / مصيب',
    german2: 'verfehlt',
    arabic2: 'مجافٍ للصواب / فاشل',
    sentences1: [
      { german: 'Treffende Beispiele helfen.', arabic: 'تساعد الأمثلة الدقيقة في الإيضاح.' },
      { german: 'Die Formulierung ist treffend.', arabic: 'الصياغة دقيقة ومصيبة.' },
      { german: 'Treffende Urteile sparen.', arabic: 'توفر الأحكام الدقيقة الجدل.' }
    ],
    question1: {
      questionGerman: 'Ist der Begriff treffend?',
      questionArabic: 'هل المصطلح دقيق؟',
      answerGerman: 'Nein, der Vergleich ist verfehlt.',
      answerArabic: 'لا، التشبيه مجافٍ للصواب.'
    },
    sentences2: [
      { german: 'Verfehlte Ziele korrigieren.', arabic: 'نصحح الأهداف غير الصائبة.' },
      { german: 'Der Ansatz war verfehlt.', arabic: 'كان النهج غير موفق.' },
      { german: 'Verfehlte Annahmen meiden.', arabic: 'نتجنب الافتراضات الخاطئة.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan verfehlt?',
      questionArabic: 'هل الخطة فاشلة؟',
      answerGerman: 'Nein, die Wahl ist treffend.',
      answerArabic: 'لا، الاختيار مصيب.'
    }
  },
  {
    id: 455,
    level: 'C1',
    german1: 'tiefgreifend',
    arabic1: 'جذري / عميق الأثر',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Tiefgreifende Reformen wirken.', arabic: 'تحدث الإصلاحات الجذرية أثراً دائماً.' },
      { german: 'Die Änderung ist tiefgreifend.', arabic: 'التغيير عميق الأثر.' },
      { german: 'Tiefgreifende Analysen helfen.', arabic: 'تساعد التحليلات العميقة في الفهم.' }
    ],
    question1: {
      questionGerman: 'Ist der Wandel tiefgreifend?',
      questionArabic: 'هل التحول جذري؟',
      answerGerman: 'Nein, der Blick blieb oberflächlich.',
      answerArabic: 'لا، بقيت النظرة سطحية.'
    },
    sentences2: [
      { german: 'Oberflächliche Prüfungen.', arabic: 'تغفل الفحوصات السطحية الأعطال.' },
      { german: 'Der Bericht wirkte oberflächlich.', arabic: 'بدا التقرير سطحياً.' },
      { german: 'Oberflächliche Antworten helfen.', arabic: 'لا تفيد الإجابات السطحية كثيراً.' }
    ],
    question2: {
      questionGerman: 'Ist die Korrektur oberflächlich?',
      questionArabic: 'هل التصحيح سطحي؟',
      answerGerman: 'Nein, sie ist tiefgreifend.',
      answerArabic: 'لا، إنه جذري.'
    }
  },
  {
    id: 456,
    level: 'C1',
    german1: 'unmissverständlich',
    arabic1: 'قاطع لا لبس فيه',
    german2: 'zweideutig',
    arabic2: 'محتمل لمعنيين / ملتبس',
    sentences1: [
      { german: 'Unmissverständliche Regeln.', arabic: 'تمنع القواعد القاطعة الالتباس.' },
      { german: 'Die Ansage war unmissverständlich.', arabic: 'كان التنبيه لا لبس فيه.' },
      { german: 'Unmissverständliche Texte.', arabic: 'تسهل النصوص الدقيقة التنفيذ.' }
    ],
    question1: {
      questionGerman: 'Ist die Klausel unmissverständlich?',
      questionArabic: 'هل البند قاطع؟',
      answerGerman: 'Nein, der Satz ist zweideutig.',
      answerArabic: 'لا، الجملة تحتمل معنيين.'
    },
    sentences2: [
      { german: 'Zweideutige Begriffe klären.', arabic: 'نوضح المصطلحات الملتبسة.' },
      { german: 'Die Antwort war zweideutig.', arabic: 'كان الجواب يحتمل تأويلين.' },
      { german: 'Zweideutige Hinweise meiden.', arabic: 'نتجنب الإشارات الملتبسة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis zweideutig?',
      questionArabic: 'هل التنبيه ملتبس؟',
      answerGerman: 'Nein, er ist unmissverständlich.',
      answerArabic: 'لا، إنه قاطع لا لبس فيه.'
    }
  },
  {
    id: 457,
    level: 'C1',
    german1: 'verhältnismäßig',
    arabic1: 'متناسب',
    german2: 'unverhältnismäßig',
    arabic2: 'غير متناسب',
    sentences1: [
      { german: 'Verhältnismäßige Schritte.', arabic: 'تتجنب الخطوات المتناسبة التصعيد.' },
      { german: 'Der Aufwand ist verhältnismäßig.', arabic: 'الجهد متناسب.' },
      { german: 'Verhältnismäßige Regeln.', arabic: 'تحافظ القواعد المتناسبة على التوازن.' }
    ],
    question1: {
      questionGerman: 'Ist die Forderung verhältnismäßig?',
      questionArabic: 'هل المطلب متناسب؟',
      answerGerman: 'Nein, die Reaktion war unverhältnismäßig.',
      answerArabic: 'لا، كان رد الفعل غير متناسب.'
    },
    sentences2: [
      { german: 'Unverhältnismäßige Kosten.', arabic: 'تؤخر التكاليف غير المتناسبة القرار.' },
      { german: 'Der Einsatz war unverhältnismäßig.', arabic: 'كان التدخل غير متناسب.' },
      { german: 'Unverhältnismäßige Eingriffe.', arabic: 'نراجع التدخلات غير المتناسبة.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme unverhältnismäßig?',
      questionArabic: 'هل الإجراء غير متناسب؟',
      answerGerman: 'Nein, sie ist verhältnismäßig.',
      answerArabic: 'لا، إنه متناسب.'
    }
  },
  {
    id: 458,
    level: 'C1',
    german1: 'wegweisend',
    arabic1: 'رائد',
    german2: 'konventionell',
    arabic2: 'تقليدي مألوف',
    sentences1: [
      { german: 'Wegweisende Ideen.', arabic: 'تغير الأفكار الرائدة الممارسات.' },
      { german: 'Der Ansatz ist wegweisend.', arabic: 'النهج رائد.' },
      { german: 'Wegweisende Studien.', arabic: 'توجه الدراسات الرائدة البحث.' }
    ],
    question1: {
      questionGerman: 'Ist die Methode wegweisend?',
      questionArabic: 'هل الطريقة رائدة؟',
      answerGerman: 'Nein, der Weg ist konventionell.',
      answerArabic: 'لا، المسار تقليدي.'
    },
    sentences2: [
      { german: 'Konventionelle Formen.', arabic: 'تعمل الأشكال التقليدية بثبات.' },
      { german: 'Die Technik blieb konventionell.', arabic: 'بقيت التقنية مألوفة.' },
      { german: 'Konventionelle Regeln.', arabic: 'نراجع القواعد التقليدية.' }
    ],
    question2: {
      questionGerman: 'Ist das System konventionell?',
      questionArabic: 'هل النظام تقليدي؟',
      answerGerman: 'Nein, es ist wegweisend.',
      answerArabic: 'لا، إنه رائد.'
    }
  },
  {
    id: 459,
    level: 'C1',
    german1: 'unerschütterlich',
    arabic1: 'راسخ',
    german2: 'erschütterbar',
    arabic2: 'قابل للتزعزع',
    sentences1: [
      { german: 'Unerschütterlicher Halt.', arabic: 'يوفر الدعم الراسخ استقراراً.' },
      { german: 'Die Haltung ist unerschütterlich.', arabic: 'الموقف راسخ.' },
      { german: 'Unerschütterliche Ziele.', arabic: 'تحفظ الأهداف الراسخة التركيز.' }
    ],
    question1: {
      questionGerman: 'Ist der Kurs unerschütterlich?',
      questionArabic: 'هل المسار راسخ؟',
      answerGerman: 'Nein, die Annahme ist erschütterbar.',
      answerArabic: 'لا، الافتراض قابل للتزعزع.'
    },
    sentences2: [
      { german: 'Erschütterbare Werte prüfen.', arabic: 'نراجع القيم المعرضة للاهتزاز.' },
      { german: 'Der Glaube blieb unerschüttert.', arabic: 'بقي اليقين ثابتاً.' },
      { german: 'Erschütterbare Pläne sichern.', arabic: 'ندعم الخطط باحتياطي.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Basis erschütterbar?',
      questionArabic: 'هل يبقى الأساس قابلاً للتزعزع؟',
      answerGerman: 'Nein, sie ist unerschütterlich.',
      answerArabic: 'لا، إنه راسخ.'
    }
  },
  {
    id: 460,
    level: 'C1',
    german1: 'zukunftssicher',
    arabic1: 'مؤمَّن للمستقبل',
    german2: 'veraltet',
    arabic2: 'متقادم',
    sentences1: [
      { german: 'Zukunftssichere Netze.', arabic: 'تتحمل الشبكات المستقبلية النمو.' },
      { german: 'Die Technik ist zukunftssicher.', arabic: 'التقنية مؤمَّنة للمستقبل.' },
      { german: 'Zukunftssichere Standards.', arabic: 'تطيل المعايير الحديثة العمر.' }
    ],
    question1: {
      questionGerman: 'Ist die Lösung zukunftssicher?',
      questionArabic: 'هل الحل مؤمَّن للمستقبل؟',
      answerGerman: 'Nein, diese Form ist veraltet.',
      answerArabic: 'لا، هذا الشكل متقادم.'
    },
    sentences2: [
      { german: 'Veraltete Regeln ändern.', arabic: 'نغير القواعد المتقادمة.' },
      { german: 'Der Ablauf wirkte veraltet.', arabic: 'بدا الإجراء متقادماً.' },
      { german: 'Veraltete Modelle ersetzen.', arabic: 'نستبدل الطرازات القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan veraltet?',
      questionArabic: 'هل عفا الزمن على الخطة؟',
      answerGerman: 'Nein, er ist zukunftssicher.',
      answerArabic: 'لا، إنها مؤمَّنة للمستقبل.'
    }
  },
  {
    id: 461,
    level: 'C1',
    german1: 'unverzichtbar',
    arabic1: 'لا غنى عنه',
    german2: 'entbehrlich',
    arabic2: 'يمكن الاستغناء عنه',
    sentences1: [
      { german: 'Unverzichtbare Daten.', arabic: 'نحمي البيانات الأساسية.' },
      { german: 'Die Prüfung ist unverzichtbar.', arabic: 'الفحص لا غنى عنه.' },
      { german: 'Unverzichtbare Regeln.', arabic: 'تمنع القواعد الأساسية الأخطاء.' }
    ],
    question1: {
      questionGerman: 'Ist der Schritt unverzichtbar?',
      questionArabic: 'هل الخطوة لا غنى عنها؟',
      answerGerman: 'Nein, der Anhang ist entbehrlich.',
      answerArabic: 'لا، الملحق يمكن الاستغناء عنه.'
    },
    sentences2: [
      { german: 'Entbehrliche Schritte streichen.', arabic: 'نحذف الخطوات القابلة للاستغناء.' },
      { german: 'Der Zusatz war entbehrlich.', arabic: 'كان الاستغناء عن الإضافة ممكناً.' },
      { german: 'Entbehrliche Felder kürzen.', arabic: 'نختصر الحقول الزائدة.' }
    ],
    question2: {
      questionGerman: 'Ist die Notiz entbehrlich?',
      questionArabic: 'هل يمكن الاستغناء عن الملاحظة؟',
      answerGerman: 'Nein, sie ist unverzichtbar.',
      answerArabic: 'لا، إنها لا غنى عنها.'
    }
  },
  {
    id: 462,
    level: 'C1',
    german1: 'zielgerichtet',
    arabic1: 'موجَّه نحو الهدف',
    german2: 'planlos',
    arabic2: 'عشوائي',
    sentences1: [
      { german: 'Zielgerichtete Übung.', arabic: 'يساعد التدريب الموجَّه على التقدم.' },
      { german: 'Das Team arbeitet zielgerichtet.', arabic: 'يعمل الفريق بتوجيه واضح.' },
      { german: 'Zielgerichtete Fragen.', arabic: 'توفر الأسئلة الموجهة الوقت.' }
    ],
    question1: {
      questionGerman: 'Verläuft die Suche zielgerichtet?',
      questionArabic: 'هل يسير البحث بتوجيه؟',
      answerGerman: 'Nein, die Notizen sind planlos.',
      answerArabic: 'لا، الملاحظات عشوائية.'
    },
    sentences2: [
      { german: 'Planlose Schritte kosten.', arabic: 'تستنزف الخطوات العشوائية الجهد.' },
      { german: 'Die Runde wirkte planlos.', arabic: 'بدت الجلسة بلا خطة.' },
      { german: 'Planlose Käufe meiden.', arabic: 'نتجنب المشتريات العشوائية.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf planlos?',
      questionArabic: 'هل السير عشوائي؟',
      answerGerman: 'Nein, er ist zielgerichtet.',
      answerArabic: 'لا، إنه موجَّه نحو الهدف.'
    }
  },
  {
    id: 463,
    level: 'C1',
    german1: 'überzeugend',
    arabic1: 'مقنع',
    german2: 'unglaubwürdig',
    arabic2: 'غير موثوق',
    sentences1: [
      { german: 'Überzeugende Gründe liegen vor.', arabic: 'توجد أسباب مقنعة.' },
      { german: 'Der Vortrag wirkte überzeugend.', arabic: 'بدا العرض مقنعاً.' },
      { german: 'Überzeugende Beweise reichen.', arabic: 'تكفي الأدلة المقنعة للإثبات.' }
    ],
    question1: {
      questionGerman: 'Ist die Erklärung überzeugend?',
      questionArabic: 'هل التفسير مقنع؟',
      answerGerman: 'Nein, die Ausrede ist unglaubwürdig.',
      answerArabic: 'لا، العذر غير مقنع.'
    },
    sentences2: [
      { german: 'Unglaubwürdige Quellen meiden.', arabic: 'نتجنب المصادر غير الموثوقة.' },
      { german: 'Die Darstellung war unglaubwürdig.', arabic: 'كان العرض غير مقنع.' },
      { german: 'Unglaubwürdige Berichte schaden.', arabic: 'تضر التقارير غير الموثوقة بالثقة.' }
    ],
    question2: {
      questionGerman: 'Wirkt die Aussage unglaubwürdig?',
      questionArabic: 'هل يبدو التصريح غير مقنع؟',
      answerGerman: 'Nein, sie ist überzeugend.',
      answerArabic: 'لا، إنه مقنع.'
    }
  },
  {
    id: 464,
    level: 'C1',
    german1: 'vielfältig',
    arabic1: 'متنوع',
    german2: 'eintönig',
    arabic2: 'رتيب',
    sentences1: [
      { german: 'Vielfältige Aufgaben fördern.', arabic: 'تنمي المهام المتنوعة المهارات.' },
      { german: 'Das Angebot ist vielfältig.', arabic: 'العرض متنوع.' },
      { german: 'Vielfältige Texte erweitern.', arabic: 'توسع النصوص المتنوعة المفردات.' }
    ],
    question1: {
      questionGerman: 'Ist das Programm vielfältig?',
      questionArabic: 'هل البرنامج متنوع؟',
      answerGerman: 'Nein, der Ablauf war eintönig.',
      answerArabic: 'لا، كان السير رتيباً.'
    },
    sentences2: [
      { german: 'Eintönige Routinen ermüden.', arabic: 'تُتعب العادات الرتيبة الذهن.' },
      { german: 'Die Strecke wirkte eintönig.', arabic: 'بدا المسار رتيباً.' },
      { german: 'Eintönige Arbeit senkt Fokus.', arabic: 'يخفض العمل الرتيب التركيز.' }
    ],
    question2: {
      questionGerman: 'Ist die Aufgabe eintönig?',
      questionArabic: 'هل المهمة رتيبة؟',
      answerGerman: 'Nein, sie ist vielfältig.',
      answerArabic: 'لا، إنها متنوعة.'
    }
  },
  {
    id: 465,
    level: 'C1',
    german1: 'anspruchsvoll',
    arabic1: 'رفيع المستوى',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Anspruchsvolle Ziele fordern.', arabic: 'تتطلب الأهداف الرفيعة جهداً.' },
      { german: 'Die Prüfung ist anspruchsvoll.', arabic: 'الامتحان متطلب.' },
      { german: 'Anspruchsvolle Texte lohnen.', arabic: 'تجدي النصوص العميقة في التعلم.' }
    ],
    question1: {
      questionGerman: 'Ist die Analyse anspruchsvoll?',
      questionArabic: 'هل التحليل رفيع المستوى؟',
      answerGerman: 'Nein, der Überblick blieb oberflächlich.',
      answerArabic: 'لا، بقي العرض سطحياً.'
    },
    sentences2: [
      { german: 'Oberflächliche Prüfungen.', arabic: 'تغفل الفحوصات السطحية الأعطال.' },
      { german: 'Der Bericht wirkte oberflächlich.', arabic: 'بدا التقرير سطحياً.' },
      { german: 'Oberflächliche Antworten helfen.', arabic: 'لا تفيد الإجابات السطحية كثيراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Beitrag oberflächlich?',
      questionArabic: 'هل المساهمة سطحية؟',
      answerGerman: 'Nein, sie ist anspruchsvoll.',
      answerArabic: 'لا، إنها رفيعة المستوى.'
    }
  },
  {
    id: 466,
    level: 'C1',
    german1: 'eigenständig',
    arabic1: 'مستقل بذاته',
    german2: 'fremdbestimmt',
    arabic2: 'مسيَّر من الخارج',
    sentences1: [
      { german: 'Eigenständige Lösungen helfen.', arabic: 'تساعد الحلول المستقلة على التطور.' },
      { german: 'Das Modul läuft eigenständig.', arabic: 'تعمل الوحدة بشكل مستقل.' },
      { german: 'Eigenständiges Lernen stärkt.', arabic: 'يقوّي التعلم المستقل الثقة.' }
    ],
    question1: {
      questionGerman: 'Arbeitet das Team eigenständig?',
      questionArabic: 'هل يعمل الفريق بشكل مستقل؟',
      answerGerman: 'Nein, der Zeitplan ist fremdbestimmt.',
      answerArabic: 'لا، الجدول مسيَّر من الخارج.'
    },
    sentences2: [
      { german: 'Fremdbestimmte Tage stressen.', arabic: 'ترهق الأيام المسيَّرة من الخارج.' },
      { german: 'Die Vorgabe wirkte fremdbestimmt.', arabic: 'بدا التوجيه مسيَّراً من الخارج.' },
      { german: 'Fremdbestimmte Ziele sinken.', arabic: 'تتراجع الأهداف غير الذاتية.' }
    ],
    question2: {
      questionGerman: 'Ist die Wahl fremdbestimmt?',
      questionArabic: 'هل الاختيار مسيَّر من الخارج؟',
      answerGerman: 'Nein, sie ist eigenständig.',
      answerArabic: 'لا، إنه مستقل بذاته.'
    }
  },
  {
    id: 467,
    level: 'C1',
    german1: 'nachvollziehbar',
    arabic1: 'قابل للتتبع / منطقي',
    german2: 'undurchschaubar',
    arabic2: 'غامض لا يُسبر غوره',
    sentences1: [
      { german: 'Nachvollziehbare Protokolle.', arabic: 'تسهل السجلات الواضحة مراجعة الأخطاء.' },
      { german: 'Die Entscheidung ist nachvollziehbar.', arabic: 'القرار منطقي وقابل للفهم.' },
      { german: 'Nachvollziehbare Schritte.', arabic: 'تمنح الخطوات الواضحة ثقة للمستخدم.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf nachvollziehbar?',
      questionArabic: 'هل سير العمل منطقي؟',
      answerGerman: 'Nein, die Logik wirkt undurchschaubar.',
      answerArabic: 'لا، يبدو المنطق غامضاً لا يُسبر غوره.'
    },
    sentences2: [
      { german: 'Undurchschaubare Regeln.', arabic: 'تثير القواعد الغامضة الارتباك.' },
      { german: 'Der Vorgang blieb undurchschaubar.', arabic: 'بقي الإجراء عصياً على الفهم.' },
      { german: 'Undurchschaubare Ketten prüfen.', arabic: 'نراجع السلاسل المعقدة.' }
    ],
    question2: {
      questionGerman: 'Ist das System undurchschaubar?',
      questionArabic: 'هل النظام غامض؟',
      answerGerman: 'Nein, es ist nachvollziehbar.',
      answerArabic: 'لا، إنه واضح ومنطقي.'
    }
  },
  {
    id: 468,
    level: 'C1',
    german1: 'belastbar',
    arabic1: 'متحمل للضغط',
    german2: 'empfindlich',
    arabic2: 'حساس / سريع التأثر',
    sentences1: [
      { german: 'Belastbare Systeme laufen.', arabic: 'تعمل الأنظمة القوية تحت الذروة.' },
      { german: 'Das Team ist belastbar.', arabic: 'الفريق قادر على تحمل الضغط.' },
      { german: 'Belastbare Daten sichern.', arabic: 'تضمن البيانات الموثوقة التحليل.' }
    ],
    question1: {
      questionGerman: 'Ist die Leitung belastbar?',
      questionArabic: 'هل الشبكة متحملة للضغط؟',
      answerGerman: 'Nein, der Sensor ist empfindlich.',
      answerArabic: 'لا، المستشعر حساس.'
    },
    sentences2: [
      { german: 'Empfindliche Bauteile schützen.', arabic: 'نحمي الأجزاء الحساسة من الحرارة.' },
      { german: 'Die Oberfläche ist empfindlich.', arabic: 'السطح سريع التأثر بالخدش.' },
      { german: 'Empfindliche Messungen prüfen.', arabic: 'نراجع القياسات الدقيقة.' }
    ],
    question2: {
      questionGerman: 'Ist das Gerät empfindlich?',
      questionArabic: 'هل الجهاز حساس؟',
      answerGerman: 'Ja, im Gegensatz zum Gehäuse.',
      answerArabic: 'نعم، على عكس الهيكل.'
    }
  },
  {
    id: 469,
    level: 'C1',
    german1: 'verbindlich',
    arabic1: 'ملزم',
    german2: 'dehnbar',
    arabic2: 'مرن التأويل / مطاطي',
    sentences1: [
      { german: 'Verbindliche Fristen gelten.', arabic: 'تسري المواعيد الملزمة من دون تأجيل.' },
      { german: 'Die Zusage ist verbindlich.', arabic: 'التعهد ملزم.' },
      { german: 'Verbindliche Normen sichern.', arabic: 'تحمي المعايير الملزمة الجودة.' }
    ],
    question1: {
      questionGerman: 'Ist die Klausel verbindlich?',
      questionArabic: 'هل البند ملزم؟',
      answerGerman: 'Nein, der Begriff ist dehnbar.',
      answerArabic: 'لا، المصطلح مطاطي التأويل.'
    },
    sentences2: [
      { german: 'Dehnbare Grenzen vermeiden.', arabic: 'نتجنب الحدود غير الدقيقة.' },
      { german: 'Die Definition blieb dehnbar.', arabic: 'بقي التعريف قابلاً لتأويلات متعددة.' },
      { german: 'Dehnbare Fristen klären.', arabic: 'نحدد المهل بدقة أكبر.' }
    ],
    question2: {
      questionGerman: 'Ist die Regel dehnbar?',
      questionArabic: 'هل القاعدة مرنة التأويل؟',
      answerGerman: 'Nein, sie ist verbindlich.',
      answerArabic: 'لا، إنها ملزمة.'
    }
  },
  {
    id: 470,
    level: 'C1',
    german1: 'differenziert',
    arabic1: 'دقيق التمييز',
    german2: 'undifferenziert',
    arabic2: 'غير مميَّز / إجمالي',
    sentences1: [
      { german: 'Differenzierte Urteile helfen.', arabic: 'تساعد الأحكام الدقيقة على الفهم.' },
      { german: 'Die Antwort fiel differenziert aus.', arabic: 'جاء الجواب دقيق التمييز.' },
      { german: 'Differenzierte Modelle.', arabic: 'توضح النماذج الدقيقة الفروق.' }
    ],
    question1: {
      questionGerman: 'Ist die Analyse differenziert?',
      questionArabic: 'هل التحليل دقيق التمييز؟',
      answerGerman: 'Nein, die Kritik ist undifferenziert.',
      answerArabic: 'لا، النقد غير مميَّز.'
    },
    sentences2: [
      { german: 'Undifferenzierte Sätze.', arabic: 'تغفل العبارات العامة التفاصيل.' },
      { german: 'Das Lob wirkte undifferenziert.', arabic: 'بدا الثناء غير مميَّز.' },
      { german: 'Undifferenzierte Daten.', arabic: 'نعيد تصنيف البيانات غير المفصلة.' }
    ],
    question2: {
      questionGerman: 'Ist die Sicht undifferenziert?',
      questionArabic: 'هل الرؤية غير مميَّزة؟',
      answerGerman: 'Nein, sie ist differenziert.',
      answerArabic: 'لا، إنها دقيقة التمييز.'
    }
  },
  {
    id: 471,
    level: 'C1',
    german1: 'zwingend',
    arabic1: 'حتمي',
    german2: 'beliebig',
    arabic2: 'عشوائي / غير مقيد',
    sentences1: [
      { german: 'Zwingende Gründe liegen vor.', arabic: 'توجد أسباب حتمية.' },
      { german: 'Die Regel gilt zwingend.', arabic: 'تسري القاعدة بشكل حتمي.' },
      { german: 'Zwingende Schritte prüfen.', arabic: 'نفحص الخطوات الحتمية.' }
    ],
    question1: {
      questionGerman: 'Ist die Reihenfolge zwingend?',
      questionArabic: 'هل الترتيب حتمي؟',
      answerGerman: 'Nein, die Wahl ist beliebig.',
      answerArabic: 'لا، الاختيار غير مقيد.'
    },
    sentences2: [
      { german: 'Beliebige Beispiele reichen.', arabic: 'تكفي أمثلة عشوائية للتوضيح.' },
      { german: 'Die Reihenfolge war beliebig.', arabic: 'كان الترتيب غير مقيد.' },
      { german: 'Beliebige Werte meiden.', arabic: 'نتجنب القيم العشوائية في الاختبار.' }
    ],
    question2: {
      questionGerman: 'Ist der Schritt beliebig?',
      questionArabic: 'هل الخطوة عشوائية؟',
      answerGerman: 'Nein, sie ist zwingend.',
      answerArabic: 'لا، إنها حتمية.'
    }
  },
  {
    id: 472,
    level: 'C1',
    german1: 'ergiebig',
    arabic1: 'غني بالمعلومات / مثمر',
    german2: 'unergiebig',
    arabic2: 'شحيح الفائدة',
    sentences1: [
      { german: 'Ergiebige Quellen sparen.', arabic: 'توفر المصادر الغنية وقت البحث.' },
      { german: 'Das Gespräch war ergiebig.', arabic: 'كان الحوار مثمراً.' },
      { german: 'Ergiebige Tests klären.', arabic: 'توضح الاختبارات الغنية النتائج.' }
    ],
    question1: {
      questionGerman: 'War die Runde ergiebig?',
      questionArabic: 'هل كانت الجلسة مثمرة؟',
      answerGerman: 'Nein, die Suche blieb unergiebig.',
      answerArabic: 'لا، بقي البحث شحيح الفائدة.'
    },
    sentences2: [
      { german: 'Unergiebiege Berichte kürzen.', arabic: 'نختصر التقارير قليلة الفائدة.' },
      { german: 'Der Befund war unergiebig.', arabic: 'كانت النتيجة ضعيفة المحتوى.' },
      { german: 'Unergiebiege Wege ändern.', arabic: 'نستبدل المسارات غير المثمرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Quelle unergiebig?',
      questionArabic: 'هل المصدر شحيح الفائدة؟',
      answerGerman: 'Nein, sie ist ergiebig.',
      answerArabic: 'لا، إنه غني بالمعلومات.'
    }
  },
  {
    id: 473,
    level: 'C1',
    german1: 'verlässlich',
    arabic1: 'موثوق به',
    german2: 'unberechenbar',
    arabic2: 'غير متوقع التصرف',
    sentences1: [
      { german: 'Verlässliche Partner helfen.', arabic: 'يساعد الشركاء الموثوقون في الأزمات.' },
      { german: 'Die Prognose ist verlässlich.', arabic: 'التوقعات موثوقة.' },
      { german: 'Verlässliche Daten sichern.', arabic: 'تضمن البيانات الموثوقة القرار.' }
    ],
    question1: {
      questionGerman: 'Ist die Lieferung verlässlich?',
      questionArabic: 'هل التسليم موثوق؟',
      answerGerman: 'Nein, das Wetter ist unberechenbar.',
      answerArabic: 'لا، الطقس غير متوقع.'
    },
    sentences2: [
      { german: 'Unberechenbare Ausfälle prüfen.', arabic: 'نراجع الأعطال غير المتوقعة.' },
      { german: 'Die Lage wirkte unberechenbar.', arabic: 'بدا الوضع غير قابل للتنبؤ.' },
      { german: 'Unberechenbare Risiken puffern.', arabic: 'نواجه المخاطر المفاجئة باحتياطي.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Lage unberechenbar?',
      questionArabic: 'هل يبقى الوضع غير متوقع؟',
      answerGerman: 'Nein, sie wird verlässlich.',
      answerArabic: 'لا، يصبح مستقراً وموثوقاً.'
    }
  },
  {
    id: 474,
    level: 'C1',
    german1: 'schlüssig',
    arabic1: 'متماسك منطقياً',
    german2: 'abgegriffen',
    arabic2: 'مستهلك / مبتذل',
    sentences1: [
      { german: 'Schlüssige Beweise überzeugen.', arabic: 'تقنع الأدلة المتماسكة المحكمة.' },
      { german: 'Die Argumentation ist schlüssig.', arabic: 'الحجة متماسكة منطقياً.' },
      { german: 'Schlüssige Modelle helfen.', arabic: 'تساعد النماذج المتماسكة على التنبؤ.' }
    ],
    question1: {
      questionGerman: 'Ist die Begründung schlüssig?',
      questionArabic: 'هل التعليل متماسك؟',
      answerGerman: 'Nein, der Vergleich ist abgegriffen.',
      answerArabic: 'لا، التشبيه مستهلك.'
    },
    sentences2: [
      { german: 'Abgegriffene Phrasen meiden.', arabic: 'نتجنب العبارات المستهلكة.' },
      { german: 'Das Bild wirkte abgegriffen.', arabic: 'بدت الصورة مبتذلة.' },
      { german: 'Abgegriffene Beispiele ersetzen.', arabic: 'نستبدل الأمثلة المكررة.' }
    ],
    question2: {
      questionGerman: 'Ist die Formel abgegriffen?',
      questionArabic: 'هل الصيغة مستهلكة؟',
      answerGerman: 'Nein, der Beweis ist schlüssig.',
      answerArabic: 'لا، البرهان متماسك.'
    }
  },
  {
    id: 475,
    level: 'C1',
    german1: 'aufschlussreich',
    arabic1: 'كاشف / غني بالدلالات',
    german2: 'nichtssagend',
    arabic2: 'خالٍ من المعنى / باهت',
    sentences1: [
      { german: 'Aufschlussreiche Tabellen.', arabic: 'توضح الجداول الكاشفة الفروق.' },
      { german: 'Der Bericht war aufschlussreich.', arabic: 'كان التقرير غنياً بالدلالات.' },
      { german: 'Aufschlussreiche Tests helfen.', arabic: 'تساعد الاختبارات الكاشفة في التشخيص.' }
    ],
    question1: {
      questionGerman: 'Ist die Grafik aufschlussreich?',
      questionArabic: 'هل الرسم البياني كاشف؟',
      answerGerman: 'Nein, die Antwort blieb nichtssagend.',
      answerArabic: 'لا، بقي الجواب خالياً من المعنى.'
    },
    sentences2: [
      { german: 'Nichtssagende Sätze streichen.', arabic: 'نحذف الجمل الباهتة.' },
      { german: 'Der Titel wirkte nichtssagend.', arabic: 'بدا العنوان غير معبّر.' },
      { german: 'Nichtssagende Daten filtern.', arabic: 'نصفّي البيانات عديمة الدلالة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis nichtssagend?',
      questionArabic: 'هل التنبيه باهت؟',
      answerGerman: 'Nein, er ist aufschlussreich.',
      answerArabic: 'لا، إنه غني بالدلالات.'
    }
  },
  {
    id: 476,
    level: 'C1',
    german1: 'tragfähig',
    arabic1: 'قابل للاستمرار / متين',
    german2: 'unstimmig',
    arabic2: 'غير متسق',
    sentences1: [
      { german: 'Tragfähige Konzepte sichern.', arabic: 'تضمن المفاهيم المتينة الاستمرار.' },
      { german: 'Die Lösung ist tragfähig.', arabic: 'الحل متين وقابل للتطبيق.' },
      { german: 'Tragfähige Brücken helfen.', arabic: 'تتحمل الجسور المتينة الأحمال.' }
    ],
    question1: {
      questionGerman: 'Ist der Entwurf tragfähig?',
      questionArabic: 'هل المسودة متينة؟',
      answerGerman: 'Nein, die Zahlen sind unstimmig.',
      answerArabic: 'لا، الأرقام غير متسقة.'
    },
    sentences2: [
      { german: 'Unstimmige Angaben klären.', arabic: 'نوضح البيانات غير المتسقة.' },
      { german: 'Der Bericht wirkte unstimmig.', arabic: 'بدا التقرير متناقضاً.' },
      { german: 'Unstimmige Punkte prüfen.', arabic: 'نفحص النقاط غير المتوافقة.' }
    ],
    question2: {
      questionGerman: 'Ist die Summe unstimmig?',
      questionArabic: 'هل المجموع غير متسق؟',
      answerGerman: 'Nein, die Basis ist tragfähig.',
      answerArabic: 'لا، الأساس متين.'
    }
  },
  {
    id: 477,
    level: 'C1',
    german1: 'zeitgemäß',
    arabic1: 'مواكب للعصر',
    german2: 'antiquiert',
    arabic2: 'عتيق / بالٍ',
    sentences1: [
      { german: 'Zeitgemäße Tools helfen.', arabic: 'تسهل الأدوات العصرية العمل.' },
      { german: 'Die Methode ist zeitgemäß.', arabic: 'الطريقة مواكبة للعصر.' },
      { german: 'Zeitgemäße Regeln schützen.', arabic: 'تحمي القواعد الحديثة المستخدمين.' }
    ],
    question1: {
      questionGerman: 'Ist die Technik zeitgemäß?',
      questionArabic: 'هل التقنية مواكبة للعصر؟',
      answerGerman: 'Nein, das Formular ist antiquiert.',
      answerArabic: 'لا، النموذج عتيق.'
    },
    sentences2: [
      { german: 'Antiquierte Regeln ersetzen.', arabic: 'نستبدل القواعد البالية.' },
      { german: 'Der Ablauf wirkte antiquiert.', arabic: 'بدا الإجراء عتيقاً.' },
      { german: 'Antiquierte Systeme prüfen.', arabic: 'نراجع الأنظمة القديمة.' }
    ],
    question2: {
      questionGerman: 'Ist das System antiquiert?',
      questionArabic: 'هل النظام عتيق؟',
      answerGerman: 'Nein, es ist zeitgemäß.',
      answerArabic: 'لا، إنه مواكب للعصر.'
    }
  },
  {
    id: 478,
    level: 'C1',
    german1: 'untrüglich',
    arabic1: 'قاطع الدلالة / لا يخطئ',
    german2: 'trügerisch',
    arabic2: 'خادع',
    sentences1: [
      { german: 'Untrügliche Zeichen helfen.', arabic: 'تساعد المؤشرات الواضحة في التشخيص.' },
      { german: 'Das Signal ist untrüglich.', arabic: 'الإشارة لا تخطئ.' },
      { german: 'Untrügliche Spuren sichern.', arabic: 'تثبت الآثار الواضحة الحدث.' }
    ],
    question1: {
      questionGerman: 'Ist der Eindruck untrüglich?',
      questionArabic: 'هل الانطباع قاطع الدلالة؟',
      answerGerman: 'Nein, die Ruhe ist trügerisch.',
      answerArabic: 'لا، الهدوء خادع.'
    },
    sentences2: [
      { german: 'Trügerische Werte prüfen.', arabic: 'نفحص القيم الخادعة.' },
      { german: 'Der Schein war trügerisch.', arabic: 'كان الظاهر خادعاً.' },
      { german: 'Trügerische Signale meiden.', arabic: 'نتجنب الاعتماد على إشارات مضللة.' }
    ],
    question2: {
      questionGerman: 'Ist das Zeichen trügerisch?',
      questionArabic: 'هل العلامة خادعة؟',
      answerGerman: 'Nein, sie ist untrüglich.',
      answerArabic: 'لا، إنها قاطعة الدلالة.'
    }
  },
  {
    id: 479,
    level: 'C1',
    german1: 'einleuchtend',
    arabic1: 'واضح مقنع',
    german2: 'verworren',
    arabic2: 'مشوش / متشابك',
    sentences1: [
      { german: 'Einleuchtende Beispiele helfen.', arabic: 'تسهل الأمثلة الواضحة الفهم.' },
      { german: 'Die Erklärung ist einleuchtend.', arabic: 'التفسير واضح ومقنع.' },
      { german: 'Einleuchtende Regeln sparen.', arabic: 'توفر القواعد الواضحة الشرح.' }
    ],
    question1: {
      questionGerman: 'Ist die Logik einleuchtend?',
      questionArabic: 'هل المنطق واضح؟',
      answerGerman: 'Nein, der Text ist verworren.',
      answerArabic: 'لا، النص مشوش.'
    },
    sentences2: [
      { german: 'Verworrene Notizen ordnen.', arabic: 'نرتب الملاحظات المتشابكة.' },
      { german: 'Die Lage wirkte verworren.', arabic: 'بدا الوضع مشوشاً.' },
      { german: 'Verworrene Pfade kürzen.', arabic: 'نبسط المسارات المعقدة.' }
    ],
    question2: {
      questionGerman: 'Ist der Bericht verworren?',
      questionArabic: 'هل التقرير مشوش؟',
      answerGerman: 'Nein, er ist einleuchtend.',
      answerArabic: 'لا، إنه واضح ومقنع.'
    }
  },
  {
    id: 480,
    level: 'C1',
    german1: 'erheblich',
    arabic1: 'كبير / ملحوظ',
    german2: 'geringfügig',
    arabic2: 'طفيف / ضئيل',
    sentences1: [
      { german: 'Erhebliche Fortschritte zeigen.', arabic: 'تظهر تطورات ملحوظة.' },
      { german: 'Der Aufwand war erheblich.', arabic: 'كان الجهد كبيراً.' },
      { german: 'Erhebliche Folgen prüfen.', arabic: 'نفحص الآثار الكبيرة.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung erheblich?',
      questionArabic: 'هل التغيير ملحوظ؟',
      answerGerman: 'Nein, die Abweichung ist geringfügig.',
      answerArabic: 'لا، الانحراف طفيف.'
    },
    sentences2: [
      { german: 'Geringfügige Fehler stören selten.', arabic: 'نادراً ما تعطل الأخطاء الطفيفة السير.' },
      { german: 'Der Betrag blieb geringfügig.', arabic: 'بقي المبلغ ضئيلاً.' },
      { german: 'Geringfügige Anpassungen.', arabic: 'تُجرى تعديلات طفيفة عند الحاجة.' }
    ],
    question2: {
      questionGerman: 'Ist der Schaden geringfügig?',
      questionArabic: 'هل الضرر طفيف؟',
      answerGerman: 'Nein, er ist erheblich.',
      answerArabic: 'لا، إنه كبير وملحوظ.'
    }
  },
  {
    id: 481,
    level: 'C1',
    german1: 'unantastbar',
    arabic1: 'مصون / غير قابل للمساس',
    german2: 'revidierbar',
    arabic2: 'قابل للمراجعة والتعديل',
    sentences1: [
      { german: 'Unantastbare Rechte schützen.', arabic: 'تحمي القوانين الحقوق المصونة.' },
      { german: 'Der Grundsatz ist unantastbar.', arabic: 'المبدأ مصون.' },
      { german: 'Unantastbare Werte sichern.', arabic: 'تثبت القيم الأساسية الهوية.' }
    ],
    question1: {
      questionGerman: 'Ist diese Regel unantastbar?',
      questionArabic: 'هل هذه القاعدة مصونة؟',
      answerGerman: 'Nein, der Entwurf ist revidierbar.',
      answerArabic: 'لا، المسودة قابلة للتعديل.'
    },
    sentences2: [
      { german: 'Revidierbare Pläne helfen.', arabic: 'تساعد الخطط القابلة للمراجعة على التكيف.' },
      { german: 'Die Entscheidung war revidierbar.', arabic: 'كان القرار قابلاً للمراجعة.' },
      { german: 'Revidierbare Ziele prüfen.', arabic: 'نراجع الأهداف القابلة للتحديث.' }
    ],
    question2: {
      questionGerman: 'Ist der Beschluss revidierbar?',
      questionArabic: 'هل القرار قابل للتعديل؟',
      answerGerman: 'Nein, er ist unantastbar.',
      answerArabic: 'لا، إنه غير قابل للمساس.'
    }
  },
  {
    id: 482,
    level: 'C1',
    german1: 'treffsicher',
    arabic1: 'مصيب / دقيق التقدير',
    german2: 'danebenliegend',
    arabic2: 'مخطئ / بعيد عن الصواب',
    sentences1: [
      { german: 'Treffsichere Prognosen helfen.', arabic: 'تساعد التوقعات الدقيقة في التخطيط.' },
      { german: 'Die Antwort war treffsicher.', arabic: 'كان الجواب مصيباً.' },
      { german: 'Treffsichere Tests sparen.', arabic: 'توفر الاختبارات الدقيقة الوقت.' }
    ],
    question1: {
      questionGerman: 'Ist die Schätzung treffsicher?',
      questionArabic: 'هل التقدير مصيب؟',
      answerGerman: 'Nein, die Annahme lag daneben.',
      answerArabic: 'لا، كان الافتراض بعيداً عن الصواب.'
    },
    sentences2: [
      { german: 'Danebenliegende Werte prüfen.', arabic: 'نراجع القيم الخارجة عن السياق.' },
      { german: 'Der Tipp lag daneben.', arabic: 'كان التوقع غير صائب.' },
      { german: 'Danebenliegende Annahmen.', arabic: 'نستبعد الفرضيات البعيدة.' }
    ],
    question2: {
      questionGerman: 'Ist der Befund treffsicher?',
      questionArabic: 'هل التشخيص مصيب؟',
      answerGerman: 'Ja, die Werte stimmen.',
      answerArabic: 'نعم، القيم متطابقة.'
    }
  },
  {
    id: 483,
    level: 'C1',
    german1: 'ausdauernd',
    arabic1: 'مثابر / طويل النفس',
    german2: 'sprunghaft',
    arabic2: 'متذبذب',
    sentences1: [
      { german: 'Ausdauernde Teams erreichen.', arabic: 'تبلغ الفرق المثابرة أهدافها.' },
      { german: 'Sie arbeitete ausdauernd.', arabic: 'عملت بمثابرة.' },
      { german: 'Ausdauernde Übung lohnt.', arabic: 'يثمر التدريب المتواصل.' }
    ],
    question1: {
      questionGerman: 'Ist der Lernplan ausdauernd?',
      questionArabic: 'هل خطة التعلم مثابرة؟',
      answerGerman: 'Nein, die Werte sind sprunghaft.',
      answerArabic: 'لا، القيم متذبذبة.'
    },
    sentences2: [
      { german: 'Sprunghafte Änderungen stören.', arabic: 'تربك التغييرات المتقلبة الخطة.' },
      { german: 'Die Nachfrage wirkte sprunghaft.', arabic: 'بدا الطلب متذبذباً.' },
      { german: 'Sprunghafte Kurven prüfen.', arabic: 'نراجع المنحنيات المتقلبة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Kurve sprunghaft?',
      questionArabic: 'هل يبقى المنحنى متذبذباً؟',
      answerGerman: 'Nein, der Fortschritt ist ausdauernd.',
      answerArabic: 'لا، التقدم متواصل.'
    }
  },
  {
    id: 484,
    level: 'C1',
    german1: 'eigenverantwortlich',
    arabic1: 'مسؤول ذاتياً',
    german2: 'weisungsgebunden',
    arabic2: 'مرتبط بالتعليمات المباشرة',
    sentences1: [
      { german: 'Eigenverantwortliches Handeln.', arabic: 'يرفع التصرف المسؤول ذاتياً الجودة.' },
      { german: 'Das Team arbeitet eigenverantwortlich.', arabic: 'يعمل الفريق بمسؤولية ذاتية.' },
      { german: 'Eigenverantwortliche Ziele.', arabic: 'تزيد الأهداف الذاتية الالتزام.' }
    ],
    question1: {
      questionGerman: 'Entscheidet die Gruppe eigenverantwortlich?',
      questionArabic: 'هل تقرر المجموعة ذاتياً؟',
      answerGerman: 'Nein, der Dienst ist weisungsgebunden.',
      answerArabic: 'لا، الخدمة مرتبطة بتعليمات مباشرة.'
    },
    sentences2: [
      { german: 'Weisungsgebundene Abläufe.', arabic: 'تتبع الإجراءات الموجهة تسلسلاً واضحاً.' },
      { german: 'Die Aufgabe blieb weisungsgebunden.', arabic: 'بقيت المهمة خاضعة لتوجيه مباشر.' },
      { german: 'Weisungsgebundene Rollen klären.', arabic: 'نوضح حدود الصلاحيات المباشرة.' }
    ],
    question2: {
      questionGerman: 'Ist die Rolle weisungsgebunden?',
      questionArabic: 'هل الدور مرتبط بالتعليمات؟',
      answerGerman: 'Nein, sie ist eigenverantwortlich.',
      answerArabic: 'لا، إنه مسؤول ذاتياً.'
    }
  },
  {
    id: 485,
    level: 'C1',
    german1: 'unverkennbar',
    arabic1: 'واضح لا يخطئه البصر',
    german2: 'diffus',
    arabic2: 'مشتت / غير محدد المعالم',
    sentences1: [
      { german: 'Unverkennbare Spuren zeigen.', arabic: 'تظهر آثار واضحة لا تخطئها العين.' },
      { german: 'Der Fortschritt ist unverkennbar.', arabic: 'التقدم واضح لا يخطئه البصر.' },
      { german: 'Unverkennbare Merkmale.', arabic: 'تسهل السمات المميزة التعرف.' }
    ],
    question1: {
      questionGerman: 'Ist das Signal unverkennbar?',
      questionArabic: 'هل الإشارة واضحة؟',
      answerGerman: 'Nein, das Licht ist diffus.',
      answerArabic: 'لا، الضوء مشتت.'
    },
    sentences2: [
      { german: 'Diffuse Signale filtern.', arabic: 'نصفّي الإشارات غير الواضحة.' },
      { german: 'Die Angaben wirkten diffus.', arabic: 'بدت البيانات غير محددة المعالم.' },
      { german: 'Diffuse Ziele schärfen.', arabic: 'نحدد الأهداف بدقة أكبر.' }
    ],
    question2: {
      questionGerman: 'Ist das Muster diffus?',
      questionArabic: 'هل النمط مشتت؟',
      answerGerman: 'Nein, es ist unverkennbar.',
      answerArabic: 'لا، إنه واضح لا يخطئه البصر.'
    }
  },
  {
    id: 486,
    level: 'C1',
    german1: 'überschaubar',
    arabic1: 'سهل الحصر / محدود النطاق',
    german2: 'unüberschaubar',
    arabic2: 'متشعب يصعب حصره',
    sentences1: [
      { german: 'Überschaubare Risiken planen.', arabic: 'نخطط للمخاطر سهلة الحصر.' },
      { german: 'Der Umfang ist überschaubar.', arabic: 'النطاق محدود وواضح.' },
      { german: 'Überschaubare Module helfen.', arabic: 'تسهل الوحدات الصغيرة الصيانة.' }
    ],
    question1: {
      questionGerman: 'Ist die Liste überschaubar?',
      questionArabic: 'هل القائمة سهلة الحصر؟',
      answerGerman: 'Nein, das Archiv ist unüberschaubar.',
      answerArabic: 'لا، الأرشيف متشعب يصعب حصره.'
    },
    sentences2: [
      { german: 'Unüberschaubare Ordner gliedern.', arabic: 'ننظم المجلدات المتشعبة.' },
      { german: 'Die Lage wurde unüberschaubar.', arabic: 'أصبح الوضع متشعباً يصعب تتبعه.' },
      { german: 'Unüberschaubare Tabellen teilen.', arabic: 'نقسم الجداول الضخمة إلى أجزاء.' }
    ],
    question2: {
      questionGerman: 'Ist der Bestand unüberschaubar?',
      questionArabic: 'هل المخزون متشعب؟',
      answerGerman: 'Nein, er ist überschaubar.',
      answerArabic: 'لا، إنه سهل الحصر.'
    }
  },
  {
    id: 487,
    level: 'C1',
    german1: 'umsetzbar',
    arabic1: 'قابل للتنفيذ',
    german2: 'undurchführbar',
    arabic2: 'غير قابل للتنفيذ',
    sentences1: [
      { german: 'Umsetzbare Pläne motivieren.', arabic: 'تحفز الخطط القابلة للتنفيذ الفريق.' },
      { german: 'Der Vorschlag ist umsetzbar.', arabic: 'الاقتراح قابل للتنفيذ.' },
      { german: 'Umsetzbare Schritte sparen.', arabic: 'توفر الخطوات العملية الوقت.' }
    ],
    question1: {
      questionGerman: 'Ist das Konzept umsetzbar?',
      questionArabic: 'هل المفهوم قابل للتنفيذ؟',
      answerGerman: 'Nein, unter diesen Fristen ist es undurchführbar.',
      answerArabic: 'لا، في ظل هذه المهل هو غير قابل للتنفيذ.'
    },
    sentences2: [
      { german: 'Undurchführbare Pläne ändern.', arabic: 'نعدل الخطط غير القابلة للتنفيذ.' },
      { german: 'Der Schritt war undurchführbar.', arabic: 'كانت الخطوة متعذرة التنفيذ.' },
      { german: 'Undurchführbare Vorgaben prüfen.', arabic: 'نراجع الاشتراطات غير العملية.' }
    ],
    question2: {
      questionGerman: 'Ist der Plan undurchführbar?',
      questionArabic: 'هل الخطة غير قابلة للتنفيذ؟',
      answerGerman: 'Nein, er ist umsetzbar.',
      answerArabic: 'لا، إنها قابلة للتنفيذ.'
    }
  },
  {
    id: 488,
    level: 'C1',
    german1: 'nachhaltig',
    arabic1: 'مستدام',
    german2: 'kurzfristig',
    arabic2: 'قصير الأجل',
    sentences1: [
      { german: 'Nachhaltige Energie schützt.', arabic: 'تحمي الطاقة المستدامة المناخ.' },
      { german: 'Das Team plant nachhaltig.', arabic: 'يخطط الفريق لحلول مستدامة.' },
      { german: 'Nachhaltiges Handeln spart.', arabic: 'يوفر التصرف المستدام الموارد.' }
    ],
    question1: {
      questionGerman: 'Ist diese Maßnahme nachhaltig?',
      questionArabic: 'هل هذا الإجراء مستدام؟',
      answerGerman: 'Nein, sie wirkt nur kurzfristig.',
      answerArabic: 'لا، تأثيره قصير الأجل فقط.'
    },
    sentences2: [
      { german: 'Kurzfristige Ziele helfen.', arabic: 'تساعد الأهداف قصيرة الأجل في البداية.' },
      { german: 'Kurzfristige Änderungen stören.', arabic: 'غالباً ما تربك التعديلات قصيرة الأجل السير.' },
      { german: 'Der Plan gilt kurzfristig.', arabic: 'تسري الخطة على المدى القصير فقط.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Effekt kurzfristig?',
      questionArabic: 'هل يبقى الأثر قصير الأجل؟',
      answerGerman: 'Nein, wir streben nachhaltige Werte an.',
      answerArabic: 'لا، نستهدف قيماً مستدامة.'
    }
  },
  {
    id: 489,
    level: 'C1',
    german1: 'objektiv',
    arabic1: 'موضوعي',
    german2: 'subjektiv',
    arabic2: 'ذاتي',
    sentences1: [
      { german: 'Eine objektive Prüfung hilft.', arabic: 'يخلق الفحص الموضوعي وضوحاً.' },
      { german: 'Der Bericht bleibt objektiv.', arabic: 'يبقى التقرير موضوعياً.' },
      { german: 'Objektive Kriterien helfen.', arabic: 'تسهل المعايير الموضوعية الاختيار.' }
    ],
    question1: {
      questionGerman: 'Ist diese Bewertung objektiv?',
      questionArabic: 'هل هذا التقييم موضوعي؟',
      answerGerman: 'Nein, der Eindruck ist subjektiv.',
      answerArabic: 'لا، الانطباع ذاتي.'
    },
    sentences2: [
      { german: 'Subjektive Eindrücke prüfen.', arabic: 'لا تغني الانطباعات الذاتية عن البيانات.' },
      { german: 'Geschmack bleibt subjektiv.', arabic: 'غالباً ما يظل الذوق ذاتياً.' },
      { german: 'Subjektive Berichte weichen ab.', arabic: 'تتباين التقارير الذاتية.' }
    ],
    question2: {
      questionGerman: 'Ist die Kritik subjektiv?',
      questionArabic: 'هل النقد ذاتي؟',
      answerGerman: 'Nein, sie stützt sich auf objektive Fakten.',
      answerArabic: 'لا، يستند إلى وقائع موضوعية.'
    }
  },
  {
    id: 490,
    level: 'C1',
    german1: 'sachlich',
    arabic1: 'محايد',
    german2: 'emotional',
    arabic2: 'عاطفي',
    sentences1: [
      { german: 'Ein sachlicher Ton hilft.', arabic: 'تحل النبرة المحايدة النزاعات.' },
      { german: 'Sachliche Argumente überzeugen.', arabic: 'تقنع الحجج الموضوعية في النقاش.' },
      { german: 'Die Antwort fiel sachlich aus.', arabic: 'جاء الجواب محايداً.' }
    ],
    question1: {
      questionGerman: 'Verlief die Debatte sachlich?',
      questionArabic: 'هل جرى النقاش بشكل محايد؟',
      answerGerman: 'Nein, am Ende wurde sie emotional.',
      answerArabic: 'لا، أصبح في النهاية عاطفياً.'
    },
    sentences2: [
      { german: 'Emotionale Worte prägen.', arabic: 'تطبع الكلمات العاطفية الخطاب.' },
      { german: 'In Krisen reagieren viele emotional.', arabic: 'يتفاعل كثيرون بعاطفية في الأزمات.' },
      { german: 'Emotionale Bindung stärkt.', arabic: 'يقوّي الارتباط العاطفي الفرق.' }
    ],
    question2: {
      questionGerman: 'Ist die Reaktion emotional?',
      questionArabic: 'هل رد الفعل عاطفي؟',
      answerGerman: 'Nein, der Bericht ist sachlich.',
      answerArabic: 'لا، التقرير محايد.'
    }
  },
  {
    id: 491,
    level: 'C1',
    german1: 'flexibel',
    arabic1: 'مرن',
    german2: 'starr',
    arabic2: 'جامد',
    sentences1: [
      { german: 'Flexible Zeiten erleichtern.', arabic: 'تسهل المواعيد المرنة الحياة اليومية.' },
      { german: 'Das System reagiert flexibel.', arabic: 'يستجيب النظام بمرونة.' },
      { german: 'Flexible Teams passen sich an.', arabic: 'تتكيف الفرق المرنة مع المتغيرات.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf flexibel?',
      questionArabic: 'هل سير العمل مرن؟',
      answerGerman: 'Nein, die Vorgaben sind starr.',
      answerArabic: 'لا، الاشتراطات جامدة.'
    },
    sentences2: [
      { german: 'Starre Regeln bremsen.', arabic: 'تعيق القواعد الجامدة الابتكار.' },
      { german: 'Ein starrer Plan scheitert.', arabic: 'تفشل الخطة الجامدة عند الأعطال.' },
      { german: 'Starre Strukturen ändern.', arabic: 'تتغير الهياكل الجامدة ببطء.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Struktur starr?',
      questionArabic: 'هل تبقى البنية جامدة؟',
      answerGerman: 'Nein, sie wird flexibel angepasst.',
      answerArabic: 'لا، تُعدّل بمرونة.'
    }
  },
  {
    id: 492,
    level: 'C1',
    german1: 'konstruktiv',
    arabic1: 'بناء',
    german2: 'destruktiv',
    arabic2: 'هدام',
    sentences1: [
      { german: 'Konstruktive Kritik hilft.', arabic: 'يحسّن النقد البناء المسودات.' },
      { german: 'Das Team sucht konstruktive Wege.', arabic: 'يبحث الفريق عن مسارات بناءة.' },
      { german: 'Konstruktive Gespräche helfen.', arabic: 'تجلب الحوارات البناءة الهدوء.' }
    ],
    question1: {
      questionGerman: 'War der Beitrag konstruktiv?',
      questionArabic: 'هل كانت المساهمة بناءة؟',
      answerGerman: 'Nein, der Ton wirkte destruktiv.',
      answerArabic: 'لا، بدت النبرة هدامة.'
    },
    sentences2: [
      { german: 'Destruktive Kommentare blockieren.', arabic: 'تعيق التعليقات الهدامة التعاون.' },
      { german: 'Destruktives Verhalten schadet.', arabic: 'يضر السلوك الهدام بالمشروع.' },
      { german: 'Destruktive Muster meiden.', arabic: 'نتجنب الأنماط الهدامة.' }
    ],
    question2: {
      questionGerman: 'Ist die Kritik destruktiv?',
      questionArabic: 'هل النقد هدام؟',
      answerGerman: 'Nein, sie ist konstruktiv.',
      answerArabic: 'لا، إنه بناء.'
    }
  },
  {
    id: 493,
    level: 'C1',
    german1: 'transparent',
    arabic1: 'شفاف',
    german2: 'intransparent',
    arabic2: 'غير شفاف',
    sentences1: [
      { german: 'Transparente Preise stärken.', arabic: 'تقوّي الأسعار الشفافة الثقة.' },
      { german: 'Die Abläufe sind transparent.', arabic: 'الإجراءات واضحة وشفافة.' },
      { german: 'Transparente Berichte helfen.', arabic: 'تساعد التقارير الشفافة على الفهم.' }
    ],
    question1: {
      questionGerman: 'Ist die Abrechnung transparent?',
      questionArabic: 'هل التسوية شفافة؟',
      answerGerman: 'Nein, die Gebühren sind intransparent.',
      answerArabic: 'لا، الرسوم غير شفافة.'
    },
    sentences2: [
      { german: 'Intransparente Regeln wecken.', arabic: 'تثير القواعد غير الشفافة الشكوك.' },
      { german: 'Der Prozess wirkte intransparent.', arabic: 'بدت العملية غير شفافة.' },
      { german: 'Intransparente Quellen meiden.', arabic: 'نتجنب المصادر غير الشفافة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Vergabe intransparent?',
      questionArabic: 'هل يبقى الإسناد غير شفاف؟',
      answerGerman: 'Nein, sie wird transparent offengelegt.',
      answerArabic: 'لا، يُفصح عنها بشفافية.'
    }
  },
  {
    id: 494,
    level: 'C1',
    german1: 'effizient',
    arabic1: 'فعال',
    german2: 'ineffizient',
    arabic2: 'غير فعال',
    sentences1: [
      { german: 'Effiziente Prozesse sparen.', arabic: 'توفر العمليات الفعالة الطاقة.' },
      { german: 'Das neue Tool arbeitet effizient.', arabic: 'تعمل الأداة الجديدة بكفاءة.' },
      { german: 'Effiziente Planung senkt.', arabic: 'يخفض التخطيط الفعال التكاليف.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf effizient?',
      questionArabic: 'هل الإجراء فعال؟',
      answerGerman: 'Nein, der alte Weg war ineffizient.',
      answerArabic: 'لا، كان المسار القديم غير فعال.'
    },
    sentences2: [
      { german: 'Ineffiziente Schritte verzögern.', arabic: 'تؤخر الخطوات غير الفعالة التسليم.' },
      { german: 'Die Anlage lief ineffizient.', arabic: 'عملت المنظومة بكفاءة منخفضة.' },
      { german: 'Ineffiziente Meetings kürzen.', arabic: 'نختصر الاجتماعات غير الفعالة.' }
    ],
    question2: {
      questionGerman: 'Ist die Methode ineffizient?',
      questionArabic: 'هل الطريقة غير فعالة؟',
      answerGerman: 'Nein, sie ist sehr effizient.',
      answerArabic: 'لا، إنها فعالة جداً.'
    }
  },
  {
    id: 495,
    level: 'C1',
    german1: 'effektiv',
    arabic1: 'مؤثر',
    german2: 'wirkungslos',
    arabic2: 'عديم الأثر',
    sentences1: [
      { german: 'Effektive Maßnahmen wirken.', arabic: 'تُظهر الإجراءات المؤثرة أثراً واضحاً.' },
      { german: 'Die Therapie ist effektiv.', arabic: 'ثبت أن العلاج مؤثر.' },
      { german: 'Effektives Lernen braucht Pausen.', arabic: 'يحتاج التعلم المؤثر إلى فترات راحة.' }
    ],
    question1: {
      questionGerman: 'War der Schutz effektiv?',
      questionArabic: 'هل كانت الحماية مؤثرة؟',
      answerGerman: 'Nein, ohne Filter blieb er wirkungslos.',
      answerArabic: 'لا، ظلت عديمة الأثر من دون مرشح.'
    },
    sentences2: [
      { german: 'Wirkungslose Regeln ändern.', arabic: 'نادراً ما تغير القواعد عديمة الأثر.' },
      { german: 'Der Hinweis blieb wirkungslos.', arabic: 'بقي التنبيه عديم الأثر.' },
      { german: 'Wirkungslose Mittel ersetzen.', arabic: 'نستبدل الوسائل عديمة الأثر.' }
    ],
    question2: {
      questionGerman: 'Ist die Maßnahme wirkungslos?',
      questionArabic: 'هل الإجراء عديم الأثر؟',
      answerGerman: 'Nein, sie ist effektiv.',
      answerArabic: 'لا، إنه مؤثر.'
    }
  },
  {
    id: 496,
    level: 'C1',
    german1: 'relevant',
    arabic1: 'ذو صلة',
    german2: 'irrelevant',
    arabic2: 'غير ذي صلة',
    sentences1: [
      { german: 'Relevante Daten stehen oben.', arabic: 'ترد البيانات ذات الصلة في الأعلى.' },
      { german: 'Die Frage ist relevant.', arabic: 'السؤال ذو صلة بالموضوع.' },
      { german: 'Relevante Quellen prüfen.', arabic: 'نفحص المصادر ذات الصلة.' }
    ],
    question1: {
      questionGerman: 'Ist diese Angabe relevant?',
      questionArabic: 'هل هذا البيان ذو صلة؟',
      answerGerman: 'Nein, für den Befund ist sie irrelevant.',
      answerArabic: 'لا، هو غير ذي صلة بالنتيجة.'
    },
    sentences2: [
      { german: 'Irrelevante Details kürzen.', arabic: 'نختصر التفاصيل غير ذات الصلة.' },
      { german: 'Der Punkt blieb irrelevant.', arabic: 'بقي البند غير ذي صلة.' },
      { german: 'Irrelevante Mails filtern.', arabic: 'نصفّي الرسائل غير ذات الصلة.' }
    ],
    question2: {
      questionGerman: 'Ist der Hinweis irrelevant?',
      questionArabic: 'هل التنبيه غير ذي صلة؟',
      answerGerman: 'Nein, er ist relevant.',
      answerArabic: 'لا، إنه ذو صلة.'
    }
  },
  {
    id: 497,
    level: 'C1',
    german1: 'plausibel',
    arabic1: 'معقول',
    german2: 'unplausibel',
    arabic2: 'غير معقول',
    sentences1: [
      { german: 'Die Erklärung klingt plausibel.', arabic: 'يبدو التفسير معقولاً.' },
      { german: 'Plausible Werte bestehen.', arabic: 'تجتاز القيم المعقولة الاختبار.' },
      { german: 'Ein plausibler Grund lag vor.', arabic: 'كان هناك سبب معقول.' }
    ],
    question1: {
      questionGerman: 'Ist die Begründung plausibel?',
      questionArabic: 'هل التعليل معقول؟',
      answerGerman: 'Nein, die Zahlen sind unplausibel.',
      answerArabic: 'لا، الأرقام غير معقولة.'
    },
    sentences2: [
      { german: 'Unplausible Angaben prüfen.', arabic: 'نفحص البيانات غير المعقولة.' },
      { german: 'Der Sprung wirkte unplausibel.', arabic: 'بدت القفزة غير معقولة.' },
      { german: 'Unplausible Annahmen verwerfen.', arabic: 'نرفض الافتراضات غير المعقولة.' }
    ],
    question2: {
      questionGerman: 'Ist die Schätzung unplausibel?',
      questionArabic: 'هل التقدير غير معقول؟',
      answerGerman: 'Nein, er ist plausibel.',
      answerArabic: 'لا، إنه معقول.'
    }
  },
  {
    id: 498,
    level: 'C1',
    german1: 'konsequent',
    arabic1: 'متسق',
    german2: 'inkonsequent',
    arabic2: 'متناقض',
    sentences1: [
      { german: 'Konsequentes Handeln hilft.', arabic: 'يخلق التصرف الحازم مصداقية.' },
      { german: 'Sie verfolgt das Ziel konsequent.', arabic: 'تتابع الهدف باتساق.' },
      { german: 'Konsequente Regeln schützen.', arabic: 'تحمي القواعد المتسقة الجميع.' }
    ],
    question1: {
      questionGerman: 'Ist die Linie konsequent?',
      questionArabic: 'هل التوجه متسق؟',
      answerGerman: 'Nein, die Umsetzung war inkonsequent.',
      answerArabic: 'لا، كان التنفيذ متناقضاً.'
    },
    sentences2: [
      { german: 'Inkonsequente Schritte verwirren.', arabic: 'تربك الخطوات المتناقضة الفريق.' },
      { german: 'Die Haltung wirkte inkonsequent.', arabic: 'بدا الموقف متراخياً.' },
      { german: 'Inkonsequente Prüfungen schaden.', arabic: 'تضر الفحوصات المتراخية بالجودة.' }
    ],
    question2: {
      questionGerman: 'Ist die Entscheidung inkonsequent?',
      questionArabic: 'هل القرار متناقض؟',
      answerGerman: 'Nein, sie ist konsequent.',
      answerArabic: 'لا، إنه متسق.'
    }
  },
  {
    id: 499,
    level: 'C1',
    german1: 'präzise',
    arabic1: 'دقيق',
    german2: 'ungenau',
    arabic2: 'غير دقيق',
    sentences1: [
      { german: 'Präzise Angaben sparen.', arabic: 'توفر البيانات الدقيقة الاستفسارات.' },
      { german: 'Die Messung erfolgte präzise.', arabic: 'تم القياس بدقة.' },
      { german: 'Präzise Sprache vermeidet Streit.', arabic: 'تتجنب اللغة الدقيقة الخلاف.' }
    ],
    question1: {
      questionGerman: 'Ist die Skizze präzise?',
      questionArabic: 'هل الرسم دقيق؟',
      answerGerman: 'Nein, die Maße sind ungenau.',
      answerArabic: 'لا، القياسات غير دقيقة.'
    },
    sentences2: [
      { german: 'Ungenaue Schätzungen führen irre.', arabic: 'تضلل التقديرات غير الدقيقة التخطيط.' },
      { german: 'Der Bericht war ungenau.', arabic: 'كان التقرير غير دقيق.' },
      { german: 'Ungenaue Daten korrigieren.', arabic: 'نصحح البيانات غير الدقيقة.' }
    ],
    question2: {
      questionGerman: 'Ist der Wert ungenau?',
      questionArabic: 'هل القيمة غير دقيقة؟',
      answerGerman: 'Nein, sie ist präzise.',
      answerArabic: 'لا، إنها دقيقة.'
    }
  },
  {
    id: 500,
    level: 'C1',
    german1: 'zuversichtlich',
    arabic1: 'متفائل / واثق',
    german2: 'skeptisch',
    arabic2: 'متشكك',
    sentences1: [
      { german: 'Zuversichtliche Teams starten.', arabic: 'تنطلق الفرق المتفائلة بثبات.' },
      { german: 'Wir blicken zuversichtlich voran.', arabic: 'ننظر إلى الأمام بتفاؤل.' },
      { german: 'Zuversichtliche Worte helfen.', arabic: 'تساعد الكلمات الواثقة في الأزمات.' }
    ],
    question1: {
      questionGerman: 'Ist die Gruppe zuversichtlich?',
      questionArabic: 'هل المجموعة متفائلة؟',
      answerGerman: 'Nein, einige bleiben skeptisch.',
      answerArabic: 'لا، يظل بعضهم متشككين.'
    },
    sentences2: [
      { german: 'Skeptische Fragen prüfen.', arabic: 'تفحص الأسئلة المتشككة الفرضيات.' },
      { german: 'Der Markt reagierte skeptisch.', arabic: 'تفاعل السوق بتشكك.' },
      { german: 'Skeptische Stimmen mahnen.', arabic: 'تنبه الأصوات المتشككة للمخاطر.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Leitung skeptisch?',
      questionArabic: 'هل تبقى الإدارة متشككة؟',
      answerGerman: 'Nein, sie ist zuversichtlich.',
      answerArabic: 'لا، إنها متفائلة.'
    }
  },
{
    id: 501,
    level: 'C1',
    german1: 'plausibel',
    arabic1: 'مقنع / معقول منطقياً',
    german2: 'abwegig',
    arabic2: 'بعيد عن المنطق / مستبعد',
    sentences1: [
      { german: 'Die Begründung wirkt durchaus plausibel.', arabic: 'يبدو التبرير مقنعاً تماماً.' },
      { german: 'Plausible Hypothesen lassen sich gezielt prüfen.', arabic: 'يمكن اختبار الفرضيات المعقولة بشكل موجه.' },
      { german: 'Ohne plausible Daten fehlt dem Modell der Rückhalt.', arabic: 'دون بيانات معقولة يفتقر النموذج إلى السند.' }
    ],
    question1: {
      questionGerman: 'Hält der Ausschuss den Einwand für plausibel?',
      questionArabic: 'هل تعتبر اللجنة الاعتراض مقنعاً؟',
      answerGerman: 'Nein, die Gegenthese gilt als abwegig.',
      answerArabic: 'لا، يُعد الطرح المضاد بعيداً عن المنطق.'
    },
    sentences2: [
      { german: 'Dieser Verdacht ist keineswegs abwegig.', arabic: 'هذا الشك ليس بعيداً عن الصواب بأي حال.' },
      { german: 'Abwegige Deutungen verstellen den Blick auf die Fakten.', arabic: 'تحجب التأويلات المستبعدة النظر عن الحقائق.' },
      { german: 'Man sollte selbst abwegige Szenarien kurz durchdenken.', arabic: 'ينبغي التفكير سريعاً حتى في السيناريوهات المستبعدة.' }
    ],
    question2: {
      questionGerman: 'Verwerfen Sie den Vorschlag als abwegig?',
      questionArabic: 'هل ترفضون المقترح باعتباره غير منطقي؟',
      answerGerman: 'Nicht vollständig, ein Teil bleibt plausibel.',
      answerArabic: 'ليس بالكامل، يظل جزء منه معقولاً.'
    }
  },
  {
    id: 502,
    level: 'C1',
    german1: 'kohärent',
    arabic1: 'متماسك / مترابط',
    german2: 'inkohärent',
    arabic2: 'مفكك / غير مترابط',
    sentences1: [
      { german: 'Der Bericht folgt einer kohärenten Argumentation.', arabic: 'يتبع التقرير حجاجاً متماسكاً.' },
      { german: 'Kohärente Konzepte erleichtern die Umsetzung.', arabic: 'تسهل المفاهيم المترابطة التنفيذ.' },
      { german: 'Eine kohärente Strategie verbindet Ziele und Mittel.', arabic: 'تربط الاستراتيجية المتماسكة الأهداف بالوسائل.' }
    ],
    question1: {
      questionGerman: 'Wirkt der Entwurf insgesamt kohärent?',
      questionArabic: 'هل تبدو المسودة متماسكة ككل؟',
      answerGerman: 'Nein, einzelne Passagen sind inkohärent.',
      answerArabic: 'لا، بعض المقاطع مفككة.'
    },
    sentences2: [
      { german: 'Inkohärente Aussagen untergraben die Glaubwürdigkeit.', arabic: 'تقوّض التصريحات المفككة المصداقية.' },
      { german: 'Nach der Kürzung klang die Rede inkohärent.', arabic: 'بعد الحذف بدا الخطاب غير مترابط.' },
      { german: 'Inkohärente Vorgaben führen zu Reibungsverlusten.', arabic: 'تؤدي التوجيهات المتضاربة إلى فاقد في الأداء.' }
    ],
    question2: {
      questionGerman: 'Warum wurde der Text inkohärent?',
      questionArabic: 'لماذا أصبح النص مفككاً؟',
      answerGerman: 'Weil mehrere Quellen unverbunden blieben.',
      answerArabic: 'لأن عدة مصادر بقيت دون ربط.'
    }
  },
  {
    id: 503,
    level: 'C1',
    german1: 'nuanciert',
    arabic1: 'دقيق الفروق / متدرج',
    german2: 'pauschal',
    arabic2: 'تعميمي / إجمالي',
    sentences1: [
      { german: 'Die Studie bietet eine nuancierte Bewertung.', arabic: 'تقدم الدراسة تقييماً دقيقاً للتفاصيل.' },
      { german: 'Nuancierte Analysen vermeiden vorschnelle Urteile.', arabic: 'تتجنب التحليلات الدقيقة الأحكام المتسرعة.' },
      { german: 'Eine nuancierte Haltung wird der Lage gerechter.', arabic: 'الموقف المتدرج أكثر إنصافاً للوضع.' }
    ],
    question1: {
      questionGerman: 'Ist die Debatte hinreichend nuanciert?',
      questionArabic: 'هل النقاش دقيق بما يكفي؟',
      answerGerman: 'Zu oft bleibt sie pauschal.',
      answerArabic: 'غالباً ما يظل تعميمياً.'
    },
    sentences2: [
      { german: 'Pauschale Vorwürfe helfen der Sache nicht.', arabic: 'لا تخدم الاتهامات التعميمية القضية.' },
      { german: 'Pauschale Annahmen verzerren den Vergleich.', arabic: 'تشوّه الافتراضات الإجمالية المقارنة.' },
      { german: 'Man sollte pauschale Etiketten kritisch hinterfragen.', arabic: 'ينبغي مساءلة التصنيفات التعميمية نقدياً.' }
    ],
    question2: {
      questionGerman: 'Lässt sich das pauschal beantworten?',
      questionArabic: 'هل يمكن الإجابة عن ذلك بشكل إجمالي؟',
      answerGerman: 'Nein, es braucht eine nuancierte Antwort.',
      answerArabic: 'لا، الأمر يتطلب إجابة دقيقة.'
    }
  },
  {
    id: 504,
    level: 'C1',
    german1: 'nachhaltig',
    arabic1: 'مستدام / بعيد الأثر',
    german2: 'kurzfristig',
    arabic2: 'قصير الأمد / مؤقت',
    sentences1: [
      { german: 'Nachhaltige Reformen brauchen institutionelle Stärke.', arabic: 'تحتاج الإصلاحات المستدامة إلى قوة مؤسسية.' },
      { german: 'Der Schritt zeigt nachhaltige Wirkung.', arabic: 'تُظهر الخطوة أثراً مستداماً.' },
      { german: 'Nachhaltiges Lernen setzt auf Wiederholung.', arabic: 'يعتمد التعلم المستدام على التكرار.' }
    ],
    question1: {
      questionGerman: 'Erzielt die Maßnahme nachhaltige Effekte?',
      questionArabic: 'هل يحقق الإجراء آثاراً مستدامة؟',
      answerGerman: 'Bisher nur kurzfristige.',
      answerArabic: 'حتى الآن قصيرة الأمد فقط.'
    },
    sentences2: [
      { german: 'Kurzfristige Gewinne verdecken oft Risiken.', arabic: 'غالباً ما تخفي المكاسب قصيرة الأمد المخاطر.' },
      { german: 'Kurzfristige Maßnahmen lösen das Grundproblem nicht.', arabic: 'لا تحل الإجراءات المؤقتة المشكلة الجذرية.' },
      { german: 'Ein kurzfristiger Anstieg sagt wenig über den Trend.', arabic: 'لا يقول الارتفاع المؤقت الكثير عن الاتجاه.' }
    ],
    question2: {
      questionGerman: 'Reicht eine kurzfristige Lösung aus?',
      questionArabic: 'هل يكفي حل قصير الأمد؟',
      answerGerman: 'Nein, wir brauchen eine nachhaltige.',
      answerArabic: 'لا، نحتاج إلى حل مستدام.'
    }
  },
  {
    id: 505,
    level: 'C1',
    german1: 'ambivalent',
    arabic1: 'متضارب المشاعر / مزدوج',
    german2: 'eindeutig',
    arabic2: 'قاطع / لا لبس فيه',
    sentences1: [
      { german: 'Das Echo auf den Entwurf fiel ambivalent aus.', arabic: 'جاءت أصداء المسودة متباينة ومزدوجة.' },
      { german: 'Ambivalente Gefühle sind in Umbruchphasen normal.', arabic: 'المشاعر المزدوجة طبيعية في مراحل التحول.' },
      { german: 'Die Rolle der Technik bleibt ambivalent.', arabic: 'يظل دور التقنية ذا وجهين.' }
    ],
    question1: {
      questionGerman: 'Ist das Votum eindeutig ausgefallen?',
      questionArabic: 'هل جاء التصويت حاسماً؟',
      answerGerman: 'Nein, das Bild ist ambivalent.',
      answerArabic: 'لا، الصورة مزدوجة.'
    },
    sentences2: [
      { german: 'Eindeutige Kriterien verhindern Streitigkeiten.', arabic: 'تمنع المعايير القاطعة الخلافات.' },
      { german: 'Die Rechtslage ist hier eindeutig.', arabic: 'الوضع القانوني هنا لا لبس فيه.' },
      { german: 'Eindeutige Signale schaffen Verlässlichkeit.', arabic: 'تخلق الإشارات الواضحة موثوقية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Botschaft ambivalent?',
      questionArabic: 'هل تبقى الرسالة مزدوجة؟',
      answerGerman: 'Nein, der Schluss ist eindeutig.',
      answerArabic: 'لا، الخاتمة قاطعة.'
    }
  },
  {
    id: 506,
    level: 'C1',
    german1: 'pragmatisch',
    arabic1: 'عملي / واقعي',
    german2: 'dogmatisch',
    arabic2: 'جامد عقائدياً / متشدد',
    sentences1: [
      { german: 'Ein pragmatischer Ansatz beschleunigt die Arbeit.', arabic: 'يسرّع النهج العملي العمل.' },
      { german: 'Pragmatische Kompromisse sichern den Fortschritt.', arabic: 'تؤمن التسويات الواقعية التقدم.' },
      { german: 'Die Leitung entschied sich pragmatisch.', arabic: 'اختارت الإدارة حلاً واقعياً.' }
    ],
    question1: {
      questionGerman: 'Verläuft die Debatte pragmatisch?',
      questionArabic: 'هل يسير النقاش بشكل عملي؟',
      answerGerman: 'Teilweise zu dogmatisch.',
      answerArabic: 'أحياناً يتسم بالجمود.'
    },
    sentences2: [
      { german: 'Dogmatische Positionen blockieren den Dialog.', arabic: 'تعرقل المواقف الجامدة الحوار.' },
      { german: 'Eine dogmatische Lesart lässt wenig Spielraum.', arabic: 'تترك القراءة المتشددة هامشاً ضئيلاً.' },
      { german: 'Dogmatische Vorgaben passen selten zur Praxis.', arabic: 'نادراً ما تتناسب الإملاءات الجامدة مع الواقع.' }
    ],
    question2: {
      questionGerman: 'Wird der Streit dogmatisch geführt?',
      questionArabic: 'هل يُدار الخلاف بتشدد؟',
      answerGerman: 'Nein, man sucht pragmatische Wege.',
      answerArabic: 'لا، يُبحث عن مسارات عملية.'
    }
  },
  {
    id: 507,
    level: 'C1',
    german1: 'exemplarisch',
    arabic1: 'نموذجي / مثالي للتمثيل',
    german2: 'singulär',
    arabic2: 'منفرد / فريد الحالة',
    sentences1: [
      { german: 'Der Fall zeigt exemplarisch das Problem.', arabic: 'تُظهر الحالة المشكلة بشكل نموذجي.' },
      { german: 'Exemplarische Beispiele vertiefen das Verständnis.', arabic: 'تعمّق الأمثلة النموذجية الفهم.' },
      { german: 'Die Dokumentation ist exemplarisch aufgebaut.', arabic: 'بُني التوثيق بصورة يُحتذى بها.' }
    ],
    question1: {
      questionGerman: 'Ist der Vorfall exemplarisch für die Branche?',
      questionArabic: 'هل الحادثة نموذجية للقطاع؟',
      answerGerman: 'Eher singulär.',
      answerArabic: 'حالة منفردة نسبياً.'
    },
    sentences2: [
      { german: 'Singuläre Ereignisse lassen keinen Trend erkennen.', arabic: 'لا تتيح الأحداث المنفردة رصد اتجاه.' },
      { german: 'Ein singulärer Befund reicht nicht aus.', arabic: 'لا تكفي نتيجة منفردة.' },
      { german: 'Singuläre Ausnahmen bestätigen die Regel.', arabic: 'تؤكد الاستثناءات الفريدة القاعدة.' }
    ],
    question2: {
      questionGerman: 'Handelt es sich um ein singuläres Phänomen?',
      questionArabic: 'هل الأمر ظاهرة منفردة؟',
      answerGerman: 'Nein, es tritt exemplarisch häufiger auf.',
      answerArabic: 'لا، يظهر بشكل نموذجي أكثر تكراراً.'
    }
  },
  {
    id: 508,
    level: 'C1',
    german1: 'fundiert',
    arabic1: 'راسخ / مبني على أسس',
    german2: 'oberflächlich',
    arabic2: 'سطحي',
    sentences1: [
      { german: 'Eine fundierte Analyse braucht verlässliche Quellen.', arabic: 'يحتاج التحليل الراسخ إلى مصادر موثوقة.' },
      { german: 'Fundierte Kenntnisse stärken die Urteilskraft.', arabic: 'تقوّي المعارف الراسخة ملكة الحكم.' },
      { german: 'Die Kritik fällt fachlich fundiert aus.', arabic: 'يأتي النقد مبنياً على أسس مهنية.' }
    ],
    question1: {
      questionGerman: 'Ist das Gutachten fundiert genug?',
      questionArabic: 'هل التقرير مبني على أسس كافية؟',
      answerGerman: 'Nein, in Teilen zu oberflächlich.',
      answerArabic: 'لا، سطحي في بعض الأجزاء.'
    },
    sentences2: [
      { german: 'Oberflächliche Vergleiche führen in die Irre.', arabic: 'تضلّل المقارنات السطحية.' },
      { german: 'Eine oberflächliche Prüfung übersieht Details.', arabic: 'يغفل الفحص السطحي عن التفاصيل.' },
      { german: 'Oberflächliche Lösungen halten selten stand.', arabic: 'نادراً ما تصمد الحلول السطحية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Debatte oberflächlich?',
      questionArabic: 'هل يبقى النقاش سطحياً؟',
      answerGerman: 'Nein, die Argumente sind fundiert.',
      answerArabic: 'لا، الحجج راسخة.'
    }
  },
  {
    id: 509,
    level: 'C1',
    german1: 'elastisch',
    arabic1: 'مرن / قابل للتكيف',
    german2: 'starr',
    arabic2: 'جامد / غير مرن',
    sentences1: [
      { german: 'Elastische Strukturen fangen Spitzen ab.', arabic: 'تمتص الهياكل المرنة ذروات الضغط.' },
      { german: 'Ein elastischer Zeitplan schont Ressourcen.', arabic: 'يحافظ الجدول الزمني المرن على الموارد.' },
      { german: 'Die Nachfrage reagiert elastisch.', arabic: 'يستجيب الطلب بمرونة.' }
    ],
    question1: {
      questionGerman: 'Sind die Regeln elastisch genug?',
      questionArabic: 'هل القواعد مرنة بما يكفي؟',
      answerGerman: 'Nein, sie wirken zu starr.',
      answerArabic: 'لا، تبدو جامدة جداً.'
    },
    sentences2: [
      { german: 'Starre Vorgaben bremsen Innovationen.', arabic: 'تكبح الضوابط الجامدة الابتكار.' },
      { german: 'Ein starres System passt sich schwer an.', arabic: 'يصعب على النظام الجامد التكيف.' },
      { german: 'Starre Grenzen erschweren die Abstimmung.', arabic: 'تصعّب الحدود الجامدة التنسيق.' }
    ],
    question2: {
      questionGerman: 'Ist der Ablauf starr festgelegt?',
      questionArabic: 'هل المسار محدد بشكل جامد؟',
      answerGerman: 'Nein, er bleibt elastisch.',
      answerArabic: 'لا، يظل مرناً.'
    }
  },
  {
    id: 510,
    level: 'C1',
    german1: 'transparent',
    arabic1: 'شفاف / واضح الإجراءات',
    german2: 'intransparent',
    arabic2: 'غامض / غير شفاف',
    sentences1: [
      { german: 'Transparente Kriterien fördern das Vertrauen.', arabic: 'تعزز المعايير الشفافة الثقة.' },
      { german: 'Die Abrechnung ist nachvollziehbar und transparent.', arabic: 'التسوية واضحة وشفافة.' },
      { german: 'Transparente Prozesse erleichtern die Kontrolle.', arabic: 'تسهل العمليات الشفافة الرقابة.' }
    ],
    question1: {
      questionGerman: 'Ist die Vergabe transparent geregelt?',
      questionArabic: 'هل التخصيص منظم بشفافية؟',
      answerGerman: 'Bisher noch intransparent.',
      answerArabic: 'ما زال غير شفاف حتى الآن.'
    },
    sentences2: [
      { german: 'Intransparente Entscheidungen wecken Misstrauen.', arabic: 'تثير القرارات غير الشفافة الريبة.' },
      { german: 'Intransparente Gebühren schrecken Nutzer ab.', arabic: 'تنفر الرسوم غير الواضحة المستخدمين.' },
      { german: 'Intransparente Abläufe erschweren die Prüfung.', arabic: 'تصعّب الإجراءات الغامضة المراجعة.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Verfahren intransparent?',
      questionArabic: 'هل يظل الإجراء غامضاً؟',
      answerGerman: 'Nein, es wird transparent offengelegt.',
      answerArabic: 'لا، يتم الإفصاح عنه بشفافية.'
    }
  },
  {
    id: 511,
    level: 'C1',
    german1: 'verbindlich',
    arabic1: 'ملزم / قاطع',
    german2: 'unverbindlich',
    arabic2: 'غير ملزم / استرشادي',
    sentences1: [
      { german: 'Verbindliche Fristen schaffen Planungssicherheit.', arabic: 'تخلق المواعيد الملزمة أماناً تخطيطياً.' },
      { german: 'Die Zusage gilt ab sofort als verbindlich.', arabic: 'يُعد التعهد ملزماً اعتباراً من الآن.' },
      { german: 'Verbindliche Standards sichern die Qualität.', arabic: 'تضمن المعايير الملزمة الجودة.' }
    ],
    question1: {
      questionGerman: 'Ist das Angebot bereits verbindlich?',
      questionArabic: 'هل العرض ملزم بالفعل؟',
      answerGerman: 'Nein, es ist noch unverbindlich.',
      answerArabic: 'لا، ما زال غير ملزم.'
    },
    sentences2: [
      { german: 'Unverbindliche Hinweise ersetzen keine Prüfung.', arabic: 'لا تغني الإشارات الاسترشادية عن الفحص.' },
      { german: 'Die Auskunft blieb bewusst unverbindlich.', arabic: 'ظلت الإفادة غير ملزمة عمداً.' },
      { german: 'Unverbindliche Zusagen führen oft zu Enttäuschung.', arabic: 'تؤدي الوعود غير الملزمة غالباً إلى خيبة أمل.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Empfehlung unverbindlich?',
      questionArabic: 'هل تظل التوصية غير ملزمة؟',
      answerGerman: 'Nein, sie wird in den Vertrag verbindlich übernommen.',
      answerArabic: 'لا، تُدرج بشكل ملزم في العقد.'
    }
  },
  {
    id: 512,
    level: 'C1',
    german1: 'stichhaltig',
    arabic1: 'دامغ / متماسك الحجة',
    german2: 'fadenscheinig',
    arabic2: 'واهٍ / واهي الذريعة',
    sentences1: [
      { german: 'Nur stichhaltige Argumente überzeugen das Gremium.', arabic: 'الحجج الدامغة وحدها تقنع الهيئة.' },
      { german: 'Die Kritik stützt sich auf stichhaltige Belege.', arabic: 'يستند النقد إلى أدلة متماسكة.' },
      { german: 'Ohne stichhaltige Gründe wird der Antrag abgelehnt.', arabic: 'دون أسباب دامغة يُرفض الطلب.' }
    ],
    question1: {
      questionGerman: 'Klingt die Begründung stichhaltig?',
      questionArabic: 'هل يبدو التبرير دامغاً؟',
      answerGerman: 'Nein, sie wirkt ziemlich fadenscheinig.',
      answerArabic: 'لا، يبدو واهياً إلى حدٍ ما.'
    },
    sentences2: [
      { german: 'Fadenscheinige Ausreden halten keiner Nachfrage stand.', arabic: 'لا تصمد الأعذار الواهية أمام أي مساءلة.' },
      { german: 'Das Argument erwies sich als fadenscheinig.', arabic: 'اتضح أن الحجة واهية.' },
      { german: 'Fadenscheinige Erklärungen schaden dem Vertrauen.', arabic: 'تضر التفسيرات الواهية بالثقة.' }
    ],
    question2: {
      questionGerman: 'Akzeptieren Sie den Einwand als fadenscheinig?',
      questionArabic: 'هل تعتبرون الاعتراض واهياً؟',
      answerGerman: 'Noch nicht, wir prüfen ihn auf Stichhaltigkeit.',
      answerArabic: 'ليس بعد، نفحص مدى متانته.'
    }
  },
  {
    id: 513,
    level: 'C1',
    german1: 'wegweisend',
    arabic1: 'رائد / يرسم المسار',
    german2: 'rückständig',
    arabic2: 'متخلف / رجعي',
    sentences1: [
      { german: 'Die Studie gilt als wegweisend für das Fach.', arabic: 'تُعد الدراسة رائدة في التخصص.' },
      { german: 'Wegweisende Entscheidungen prägen ganze Jahrzehnte.', arabic: 'تشكل القرارات الرائدة عقوداً كاملة.' },
      { german: 'Das Institut entwickelt wegweisende Methoden.', arabic: 'يطور المعهد مناهج رائدة.' }
    ],
    question1: {
      questionGerman: 'Ist die Infrastruktur hier wegweisend?',
      questionArabic: 'هل البنية التحتية هنا رائدة؟',
      answerGerman: 'In Teilen noch rückständig.',
      answerArabic: 'ما زالت متأخرة في بعض الجوانب.'
    },
    sentences2: [
      { german: 'Rückständige Verfahren kosten unnötig Zeit.', arabic: 'تستهلك الإجراءات المتخلفة وقتاً بلا داعي.' },
      { german: 'Die Ausstattung wirkt in diesem Bereich rückständig.', arabic: 'يبدو التجهيز متأخراً في هذا المجال.' },
      { german: 'Rückständige Strukturen hemmen den Austausch.', arabic: 'تعوق الهياكل المتخلفة التبادل.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Modell rückständig?',
      questionArabic: 'هل يبقى النموذج متأخراً؟',
      answerGerman: 'Nein, eine Reform macht es wegweisend.',
      answerArabic: 'لا، إصلاحه يجعله رائداً.'
    }
  },
  {
    id: 514,
    level: 'C1',
    german1: 'ergiebig',
    arabic1: 'مثمر / غني بالمحتوى',
    german2: 'unergiebig',
    arabic2: 'عقيم / قليل الجدوى',
    sentences1: [
      { german: 'Das Gespräch war fachlich äußerst ergiebig.', arabic: 'كان الحوار مثمراً للغاية من الناحية المهنية.' },
      { german: 'Ergiebige Quellen sparen lange Recherchen.', arabic: 'توفر المصادر الغنية عناء البحث الطويل.' },
      { german: 'Die Sitzung lieferte ergiebige Ansätze.', arabic: 'قدمت الجلسة مداخل ثرية.' }
    ],
    question1: {
      questionGerman: 'War die Suche nach Daten ergiebig?',
      questionArabic: 'هل كان البحث عن البيانات مثمراً؟',
      answerGerman: 'Nein, der Ordner war völlig unergiebig.',
      answerArabic: 'لا، كان المجلد عديم الجدوى تماماً.'
    },
    sentences2: [
      { german: 'Unergiebige Debatten führen zu Erschöpfung.', arabic: 'تؤدي النقاشات العقيمة إلى الإرهاق.' },
      { german: 'Der erste Versuch blieb unergiebig.', arabic: 'ظلت المحاولة الأولى قليلة الجدوى.' },
      { german: 'Unergiebige Tabellen erschweren die Auswertung.', arabic: 'تصعّب الجداول الفقيرة التحليل.' }
    ],
    question2: {
      questionGerman: 'Brechen wir die Runde als unergiebig ab?',
      questionArabic: 'هل ننهي الجولة باعتبارها غير مجدية؟',
      answerGerman: 'Nein, mit neuen Fragen wird sie ergiebig.',
      answerArabic: 'لا، بأسئلة جديدة تصبح مثمرة.'
    }
  },
  {
    id: 515,
    level: 'C1',
    german1: 'differenziert',
    arabic1: 'متمايز / دقيق التفصيل',
    german2: 'undifferenziert',
    arabic2: 'غير متمايز / خلط عشوائي',
    sentences1: [
      { german: 'Eine differenzierte Sicht berücksichtigt Ausnahmen.', arabic: 'تأخذ الرؤية المتمايزة الاستثناءات في الحسبان.' },
      { german: 'Differenzierte Kennzahlen zeigen echte Trends.', arabic: 'تُظهر المؤشرات الدقيقة الاتجاهات الحقيقية.' },
      { german: 'Er antwortete überraschend differenziert.', arabic: 'أجاب بدقة وتمييز مفاجئ.' }
    ],
    question1: {
      questionGerman: 'Ist die Kritik differenziert formuliert?',
      questionArabic: 'هل صيغ النقد بدقة وتمييز؟',
      answerGerman: 'Nein, sie wirkt eher undifferenziert.',
      answerArabic: 'لا، يبدو غير متمايز نسبياً.'
    },
    sentences2: [
      { german: 'Undifferenzierte Urteile verfehlen den Kern.', arabic: 'تخطئ الأحكام العشوائية الجوهر.' },
      { german: 'Eine undifferenzierte Sammlung hilft kaum.', arabic: 'لا تفيد المجموعة غير المصنفة كثيراً.' },
      { german: 'Undifferenzierte Vergleiche erzeugen Missverständnisse.', arabic: 'تولّد المقارنات غير الدقيقة سوء فهم.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Bewertung undifferenziert?',
      questionArabic: 'هل يظل التقييم غير متمايز؟',
      answerGerman: 'Nein, sie wird nach Gruppen differenziert.',
      answerArabic: 'لا، يُصنف حسب الفئات.'
    }
  },
  {
    id: 516,
    level: 'C1',
    german1: 'substantiell',
    arabic1: 'جوهري / ملموس',
    german2: 'marginal',
    arabic2: 'هامشي / ضئيل الأثر',
    sentences1: [
      { german: 'Der Beitrag liefert substantielle Erkenntnisse.', arabic: 'تقدم المساهمة استنتاجات جوهرية.' },
      { german: 'Substantielle Änderungen erfordern Zeit.', arabic: 'تتطلب التعديلات الجوهرية وقتاً.' },
      { german: 'Es gab einen substantiellen Fortschritt.', arabic: 'كان هناك تقدم ملموس.' }
    ],
    question1: {
      questionGerman: 'Betrifft der Eingriff substantielle Teile?',
      questionArabic: 'هل يمس التدخل أجزاء جوهرية؟',
      answerGerman: 'Nein, der Effekt ist eher marginal.',
      answerArabic: 'لا، الأثر هامشي نسبياً.'
    },
    sentences2: [
      { german: 'Marginale Abweichungen fallen kaum ins Gewicht.', arabic: 'لا تكاد الفروق الهامشية تؤثر.' },
      { german: 'Die Rolle des Faktors blieb marginal.', arabic: 'ظل دور العامل هامشياً.' },
      { german: 'Marginale Verbesserungen reichen hier nicht.', arabic: 'لا تكفي التحسينات الهامشية هنا.' }
    ],
    question2: {
      questionGerman: 'Ist die Korrektur nur marginal?',
      questionArabic: 'هل التصحيح هامشي فقط؟',
      answerGerman: 'Nein, sie ist substantiell.',
      answerArabic: 'لا، إنه جوهري.'
    }
  },
  {
    id: 517,
    level: 'C1',
    german1: 'schlüssig',
    arabic1: 'منطقي متكامل / مقنع',
    german2: 'widersprüchlich',
    arabic2: 'متناقض',
    sentences1: [
      { german: 'Der Beweisgang ist in sich schlüssig.', arabic: 'مسار البرهان متكامل في ذاته.' },
      { german: 'Schlüssige Modelle lassen sich gut vermitteln.', arabic: 'يسهل نقل النماذج المتماسكة.' },
      { german: 'Ihre Darstellung klingt äußerst schlüssig.', arabic: 'يبدو عرضها مقنعاً للغاية.' }
    ],
    question1: {
      questionGerman: 'Ist die Chronologie schlüssig?',
      questionArabic: 'هل التسلسل الزمني منطقي؟',
      answerGerman: 'Nein, zwei Angaben sind widersprüchlich.',
      answerArabic: 'لا، بيانان متناقضان.'
    },
    sentences2: [
      { german: 'Widersprüchliche Signale verunsichern das Team.', arabic: 'تربك الإشارات المتناقضة الفريق.' },
      { german: 'Die Aussagen waren teilweise widersprüchlich.', arabic: 'كانت التصريحات متناقضة جزئياً.' },
      { german: 'Widersprüchliche Regeln blockieren den Ablauf.', arabic: 'تعرقل القواعد المتناقضة سير العمل.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Bericht widersprüchlich?',
      questionArabic: 'هل يبقى التقرير متناقضاً؟',
      answerGerman: 'Nein, nach dem Abgleich ist er schlüssig.',
      answerArabic: 'لا، بعد المطابقة يصبح متماسكاً.'
    }
  },
  {
    id: 518,
    level: 'C1',
    german1: 'konstruktiv',
    arabic1: 'بنّاء',
    german2: 'destruktiv',
    arabic2: 'هدّام / تخريبي',
    sentences1: [
      { german: 'Konstruktive Kritik fördert die Entwicklung.', arabic: 'يعزز النقد البنّاء التطور.' },
      { german: 'Das Gremium arbeitete konstruktiv zusammen.', arabic: 'تعاونت الهيئة بشكل بنّاء.' },
      { german: 'Konstruktive Vorschläge finden Gehör.', arabic: 'تجد المقترحات البنّاءة آذاناً صاغية.' }
    ],
    question1: {
      questionGerman: 'Wirkt der Ton in der Runde konstruktiv?',
      questionArabic: 'هل تبدو النبرة في الجلسة بنّاءة؟',
      answerGerman: 'Teilweise eher destruktiv.',
      answerArabic: 'أحياناً هدّامة نسبياً.'
    },
    sentences2: [
      { german: 'Destruktive Muster untergraben den Zusammenhalt.', arabic: 'تقوّض الأنماط الهدّامة التماسك.' },
      { german: 'Die Dynamik kippte ins Destruktive.', arabic: 'انقلب المسار نحو التخريب.' },
      { german: 'Destruktive Einwände liefern keine Alternative.', arabic: 'لا تقدم الاعتراضات الهدّامة بديلاً.' }
    ],
    question2: {
      questionGerman: 'War die Intervention destruktiv?',
      questionArabic: 'هل كان التدخل هدّاماً؟',
      answerGerman: 'Nein, sie war konstruktiv gemeint.',
      answerArabic: 'لا، كان المقصود به البناء.'
    }
  },
  {
    id: 519,
    level: 'C1',
    german1: 'tragfähig',
    arabic1: 'قابل للاستمرار / متين الأساس',
    german2: 'brüchig',
    arabic2: 'هش / متصدع',
    sentences1: [
      { german: 'Ein tragfähiger Konsens braucht Geduld.', arabic: 'يحتاج التوافق المتين إلى صبر.' },
      { german: 'Die Prognose ruht auf tragfähigen Daten.', arabic: 'يستند التوقع إلى بيانات متينة.' },
      { german: 'Nur tragfähige Konzepte überdauern Krisen.', arabic: 'المفاهيم القابلة للاستمرار وحدها تصمد أمام الأزمات.' }
    ],
    question1: {
      questionGerman: 'Ist die Vereinbarung tragfähig?',
      questionArabic: 'هل الاتفاق قابل للصمود؟',
      answerGerman: 'Nein, das Vertrauen ist brüchig.',
      answerArabic: 'لا، الثقة هشة.'
    },
    sentences2: [
      { german: 'Brüchige Allianzen zerfallen unter Druck.', arabic: 'تتفكك التحالفات الهشة تحت الضغط.' },
      { german: 'Die Begründung wurde zunehmend brüchig.', arabic: 'أصبح التبرير هشاً بشكل متزايد.' },
      { german: 'Brüchige Grundlagen gefährden das Ziel.', arabic: 'تهدد الأسس المتصدعة الهدف.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Basis brüchig?',
      questionArabic: 'هل تبقى القاعدة هشة؟',
      answerGerman: 'Nein, sie wird tragfähig ausgebaut.',
      answerArabic: 'لا، تُبنى لتكون متينة.'
    }
  },
  {
    id: 520,
    level: 'C1',
    german1: 'umfassend',
    arabic1: 'شامل / مستفيض',
    german2: 'lückenhaft',
    arabic2: 'ناقص / متقطع الثغرات',
    sentences1: [
      { german: 'Die Studie bietet einen umfassenden Überblick.', arabic: 'تقدم الدراسة نظرة شاملة.' },
      { german: 'Umfassende Reformen greifen ineinander.', arabic: 'تتكامل الإصلاحات الشاملة فيما بينها.' },
      { german: 'Eine umfassende Prüfung schützt vor Fehlern.', arabic: 'يقي الفحص الشامل من الأخطاء.' }
    ],
    question1: {
      questionGerman: 'Ist die Dokumentation umfassend?',
      questionArabic: 'هل التوثيق شامل؟',
      answerGerman: 'Nein, die Archive sind lückenhaft.',
      answerArabic: 'لا، الأرشيف مليء بالثغرات.'
    },
    sentences2: [
      { german: 'Lückenhafte Protokolle erschweren die Nachvollziehbarkeit.', arabic: 'تصعّب المحاضر الناقصة التتبع.' },
      { german: 'Die Überlieferung ist hier lückenhaft.', arabic: 'الرواية هنا متقطعة.' },
      { german: 'Lückenhafte Angaben verzögern die Freigabe.', arabic: 'تؤخر البيانات الناقصة الاعتماد.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Übersicht lückenhaft?',
      questionArabic: 'هل تظل النظرة ناقصة؟',
      answerGerman: 'Nein, sie wird umfassend ergänzt.',
      answerArabic: 'لا، تُستكمل بشكل شامل.'
    }
  },
  {
    id: 521,
    level: 'C1',
    german1: 'präzise',
    arabic1: 'دقيق / محدد بدقة',
    german2: 'diffus',
    arabic2: 'ضبابي / غير محدد المعالم',
    sentences1: [
      { german: 'Präzise Formulierungen vermeiden Missverständnisse.', arabic: 'تتجنب الصياغات الدقيقة سوء الفهم.' },
      { german: 'Das Gerät misst äußerst präzise.', arabic: 'يقيس الجهاز بدقة متناهية.' },
      { german: 'Präzise Ziele lenken die Anstrengung.', arabic: 'توجّه الأهداف المحددة الجهد.' }
    ],
    question1: {
      questionGerman: 'Ist der Auftrag präzise formuliert?',
      questionArabic: 'هل التكليف محدد بدقة؟',
      answerGerman: 'Nein, die Erwartungen sind diffus.',
      answerArabic: 'لا، التوقعات ضبابية.'
    },
    sentences2: [
      { german: 'Diffuse Ängste lassen sich schwer benennen.', arabic: 'يصعب تسمية المخاوف الضبابية.' },
      { german: 'Das Bild blieb im Randbereich diffus.', arabic: 'ظلت الصورة غير واضحة عند الأطراف.' },
      { german: 'Diffuse Forderungen schwächen die Verhandlung.', arabic: 'تضعف المطالب غير المحددة التفاوض.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Profil diffus?',
      questionArabic: 'هل يبقى التوصيف غامضاً؟',
      answerGerman: 'Nein, es wird präzise geschärft.',
      answerArabic: 'لا، يُحدد بدقة أكبر.'
    }
  },
  {
    id: 522,
    level: 'C1',
    german1: 'wegweisend',
    arabic1: 'سبّاق / مؤثر في المستقبل',
    german2: 'konventionell',
    arabic2: 'تقليدي / مألوف',
    sentences1: [
      { german: 'Ein wegweisender Entwurf verändert den Markt.', arabic: 'يغيّر تصميم سبّاق السوق.' },
      { german: 'Die Arbeitsgruppe verfolgt wegweisende Ziele.', arabic: 'تتبنى مجموعة العمل أهدافاً رائدة.' },
      { german: 'Wegweisende Forschung öffnet neue Felder.', arabic: 'يفتح البحث الرائد مجالات جديدة.' }
    ],
    question1: {
      questionGerman: 'Ist die Methode bereits wegweisend?',
      questionArabic: 'هل المنهج رائد بالفعل؟',
      answerGerman: 'Noch eher konventionell.',
      answerArabic: 'ما زال تقليدياً نسبياً.'
    },
    sentences2: [
      { german: 'Konventionelle Wege sind oft berechenbarer.', arabic: 'غالباً ما تكون المسارات التقليدية أكثر قابلية للتنبؤ.' },
      { german: 'Die Lösung wirkt durchaus konventionell.', arabic: 'يبدو الحل تقليدياً تماماً.' },
      { german: 'Konventionelle Formate stoßen an Grenzen.', arabic: 'تصطدم الصيغ التقليدية بحدود.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ansatz konventionell?',
      questionArabic: 'هل يبقى النهج تقليدياً؟',
      answerGerman: 'Nein, er entwickelt sich wegweisend.',
      answerArabic: 'لا، يتطور ليصبح رائداً.'
    }
  },
  {
    id: 523,
    level: 'C1',
    german1: 'unverzichtbar',
    arabic1: 'لا غنى عنه / أساسي',
    german2: 'entbehrlich',
    arabic2: 'يمكن الاستغناء عنه',
    sentences1: [
      { german: 'Kritische Quellen sind für die Arbeit unverzichtbar.', arabic: 'المصادر النقدية لا غنى عنها للعمل.' },
      { german: 'Unverzichtbare Grundlagen gehören an den Anfang.', arabic: 'الأسس الجوهرية مكانها في البداية.' },
      { german: 'Der Austausch bleibt unverzichtbar.', arabic: 'يظل التبادل ضرورياً.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Schritt unverzichtbar?',
      questionArabic: 'هل هذه الخطوة لا غنى عنها؟',
      answerGerman: 'Nein, in dieser Phase entbehrlich.',
      answerArabic: 'لا، يمكن الاستغناء عنها في هذه المرحلة.'
    },
    sentences2: [
      { german: 'Entbehrliche Details bremsen den Lesefluss.', arabic: 'تبطئ التفاصيل الزائدة سلاسة القراءة.' },
      { german: 'Einige Felder erwiesen sich als entbehrlich.', arabic: 'اتضح أن بعض الحقول قابلة للحذف.' },
      { german: 'Entbehrliche Kosten lassen sich streichen.', arabic: 'يمكن شطب التكاليف غير الضرورية.' }
    ],
    question2: {
      questionGerman: 'Ist der Anhang entbehrlich?',
      questionArabic: 'هل يمكن الاستغناء عن الملحق؟',
      answerGerman: 'Nein, er ist unverzichtbar.',
      answerArabic: 'لا، إنه ضروري.'
    }
  },
  {
    id: 524,
    level: 'C1',
    german1: 'verhältnismäßig',
    arabic1: 'متناسب / نسبي',
    german2: 'unverhältnismäßig',
    arabic2: 'غير متناسب / مفرط',
    sentences1: [
      { german: 'Die Reaktion fiel verhältnismäßig ruhig aus.', arabic: 'جاء رد الفعل هادئاً نسبياً.' },
      { german: 'Verhältnismäßige Auflagen erleichtern die Akzeptanz.', arabic: 'تسهل الشروط المتناسبة القبول.' },
      { german: 'Der Aufwand ist verhältnismäßig gering.', arabic: 'الجهد قليل نسبياً.' }
    ],
    question1: {
      questionGerman: 'War die Maßnahme verhältnismäßig?',
      questionArabic: 'هل كان الإجراء متناسباً؟',
      answerGerman: 'Nein, der Eingriff war unverhältnismäßig.',
      answerArabic: 'لا، كان التدخل مفرطاً.'
    },
    sentences2: [
      { german: 'Unverhältnismäßige Strafen schaden dem Rechtsfrieden.', arabic: 'تضر العقوبات غير المتناسبة بالسلم القانوني.' },
      { german: 'Die Kosten standen in keinem Verhältnis.', arabic: 'لم تكن التكاليف متناسبة بأي حال.' },
      { german: 'Unverhältnismäßige Reaktionen eskalieren Konflikte.', arabic: 'تصعّد ردود الفعل المفرطة النزاعات.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Forderung unverhältnismäßig?',
      questionArabic: 'هل يظل المطلب مفرطاً؟',
      answerGerman: 'Nein, sie wird verhältnismäßig angepasst.',
      answerArabic: 'لا، يُعدّل ليصبح متناسباً.'
    }
  },
  {
    id: 525,
    level: 'C1',
    german1: 'zwingend',
    arabic1: 'حتمي / لا مفر منه',
    german2: 'optional',
    arabic2: 'اختياري',
    sentences1: [
      { german: 'Zwingende Gründe rechtfertigen die Ausnahme.', arabic: 'تبرر الأسباب الحتمية الاستثناء.' },
      { german: 'Der Schluss folgt zwingend aus den Prämissen.', arabic: 'تترتب النتيجة حتماً على المقدمات.' },
      { german: 'Zwingende Vorgaben gelten für alle.', arabic: 'تسري الضوابط الملزمة على الجميع.' }
    ],
    question1: {
      questionGerman: 'Ist die Teilnahme zwingend?',
      questionArabic: 'هل المشاركة إلزامية؟',
      answerGerman: 'Nein, sie ist optional.',
      answerArabic: 'لا، إنها اختيارية.'
    },
    sentences2: [
      { german: 'Optionale Module erweitern das Angebot.', arabic: 'توسع الوحدات الاختيارية العرض.' },
      { german: 'Die Angabe bleibt freiwillig und optional.', arabic: 'يظل البيان طوعياً واختيارياً.' },
      { german: 'Optionale Felder lassen sich überspringen.', arabic: 'يمكن تجاوز الحقول الاختيارية.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Zusatz optional?',
      questionArabic: 'هل تبقى الإضافة اختيارية؟',
      answerGerman: 'Nein, sie ist zwingend erforderlich.',
      answerArabic: 'لا، إنها مطلوبة حتماً.'
    }
  },
  {
    id: 526,
    level: 'C2',
    german1: 'aporetisch',
    arabic1: 'مأزقي / بلا مخرج منطقي',
    german2: 'auflösbar',
    arabic2: 'قابل للحل / قابل للتفكيك',
    sentences1: [
      { german: 'Die Debatte geriet in eine aporetische Lage.', arabic: 'انزلق النقاش إلى مأزق منطقي.' },
      { german: 'Aporetische Fragestellungen entziehen sich schnellen Antworten.', arabic: 'تستعصي الإشكالات المأزقية على الإجابات السريعة.' },
      { german: 'Der Text legt das Aporetische offen.', arabic: 'يكشف النص الطابع المأزقي بوضوح.' }
    ],
    question1: {
      questionGerman: 'Ist der Widerspruch aporetisch?',
      questionArabic: 'هل التناقض مأزقي؟',
      answerGerman: 'Nein, er ist methodisch auflösbar.',
      answerArabic: 'لا، يمكن حله منهجياً.'
    },
    sentences2: [
      { german: 'Auflösbare Spannungen lassen sich neu ordnen.', arabic: 'يمكن إعادة ترتيب التوترات القابلة للحل.' },
      { german: 'Der Konflikt erwies sich als auflösbar.', arabic: 'اتضح أن النزاع قابل للتسوية.' },
      { german: 'Auflösbare Paradoxien klären den Begriff.', arabic: 'توضح المفارقات القابلة للحل المفهوم.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Aporie bestehen?',
      questionArabic: 'هل يبقى المأزق قائماً؟',
      answerGerman: 'Nein, durch Perspektivwechsel wird sie auflösbar.',
      answerArabic: 'لا، بتغيير المنظور يصبح قابلاً للحل.'
    }
  },
  {
    id: 527,
    level: 'C2',
    german1: 'ephemer',
    arabic1: 'زائل / عابر سريع الزوال',
    german2: 'beständig',
    arabic2: 'راسخ / دائم',
    sentences1: [
      { german: 'Ephemer wirken viele Moden im Netz.', arabic: 'تبدو صيحات كثيرة على الإنترنت زائلة.' },
      { german: 'Ephemere Eindrücke verblassen rasch.', arabic: 'تتلاشى الانطباعات العابرة سريعاً.' },
      { german: 'Das Phänomen blieb ephemer.', arabic: 'ظلت الظاهرة عابرة.' }
    ],
    question1: {
      questionGerman: 'Ist der Einfluss ephemer?',
      questionArabic: 'هل التأثير زائل؟',
      answerGerman: 'Nein, die Wirkung ist beständig.',
      answerArabic: 'لا، الأثر دائم.'
    },
    sentences2: [
      { german: 'Beständige Institutionen sichern Kontinuität.', arabic: 'تؤمن المؤسسات الراسخة الاستمرارية.' },
      { german: 'Beständige Werte tragen in Krisen.', arabic: 'تسند القيم الراسخة في الأزمات.' },
      { german: 'Beständige Arbeit zahlt sich aus.', arabic: 'يثمر العمل الدؤوب.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Trend ephemer?',
      questionArabic: 'هل يبقى الاتجاه عابراً؟',
      answerGerman: 'Nein, er verdichtet sich zu beständigen Formen.',
      answerArabic: 'لا، يتبلور في أشكال راسخة.'
    }
  },
  {
    id: 528,
    level: 'C2',
    german1: 'kontingent',
    arabic1: 'عرضي / غير حتمي',
    german2: 'notwendig',
    arabic2: 'ضروري / حتمي',
    sentences1: [
      { german: 'Historische Entwicklungen sind oft kontingent.', arabic: 'غالباً ما تكون التطورات التاريخية غير حتمية.' },
      { german: 'Kontingente Ereignisse hätten anders verlaufen können.', arabic: 'كان يمكن للأحداث العرضية أن تسير بشكل مختلف.' },
      { german: 'Die Zuordnung ist kontingent.', arabic: 'الإسناد غير حتمي.' }
    ],
    question1: {
      questionGerman: 'Ist diese Bedingung kontingent?',
      questionArabic: 'هل هذا الشرط عرضي؟',
      answerGerman: 'Nein, sie ist logisch notwendig.',
      answerArabic: 'لا، إنه ضروري منطقياً.'
    },
    sentences2: [
      { german: 'Notwendige Voraussetzungen lassen sich nicht umgehen.', arabic: 'لا يمكن تجاوز الشروط الضرورية.' },
      { german: 'Eine notwendige Folge steht fest.', arabic: 'النتيجة الحتمية مؤكدة.' },
      { german: 'Notwendige Korrekturen folgen sofort.', arabic: 'تأتي التصحيحات الضرورية فوراً.' }
    ],
    question2: {
      questionGerman: 'Gilt die Regel als notwendig?',
      questionArabic: 'هل تُعد القاعدة ضرورية؟',
      answerGerman: 'Nein, sie ist kontingent gesetzt.',
      answerArabic: 'لا، وُضعت بصورة عرضية.'
    }
  },
  {
    id: 529,
    level: 'C2',
    german1: 'lakonisch',
    arabic1: 'مقتضب بإيجاز شديد',
    german2: 'weitschweifig',
    arabic2: 'إسهابي / مطنب',
    sentences1: [
      { german: 'Der Kommentar fiel lakonisch aus.', arabic: 'جاء التعليق مقتضباً للغاية.' },
      { german: 'Lakonische Antworten verbergen oft Ironie.', arabic: 'غالباً ما تخفي الإجابات المقتضبة سخرية.' },
      { german: 'Er fasste den Befund lakonisch zusammen.', arabic: 'لخص النتيجة بإيجاز حاد.' }
    ],
    question1: {
      questionGerman: 'War die Stellungnahme lakonisch?',
      questionArabic: 'هل كان الموقف مقتضباً؟',
      answerGerman: 'Nein, sie war ausgesprochen weitschweifig.',
      answerArabic: 'لا، كان مطنباً إلى حدٍ لافت.'
    },
    sentences2: [
      { german: 'Weitschweifige Exkurse ermüden die Leser.', arabic: 'تُرهق الاستطرادات المطنبة القراء.' },
      { german: 'Weitschweifige Einleitungen verzögern den Kern.', arabic: 'تؤخر المقدمات الإسهابية الجوهر.' },
      { german: 'Der Bericht wirkte stellenweise weitschweifig.', arabic: 'بدا التقرير مطنباً في مواضع.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Antwort weitschweifig?',
      questionArabic: 'هل تبقى الإجابة مطنبة؟',
      answerGerman: 'Nein, sie wird lakonisch gekürzt.',
      answerArabic: 'لا، تُختصر بإيجاز شديد.'
    }
  },
  {
    id: 530,
    level: 'C2',
    german1: 'polemisch',
    arabic1: 'سجالي / حاد الجدل',
    german2: 'versöhnlich',
    arabic2: 'تصالحي / توفيقي',
    sentences1: [
      { german: 'Die Replik war scharf polemisch.', arabic: 'كان الرد سجالياً حاداً.' },
      { german: 'Polemische Zuspitzungen polarisieren das Publikum.', arabic: 'تستقطب التهويلات الجدلية الجمهور.' },
      { german: 'Der Aufsatz schlägt einen polemischen Ton an.', arabic: 'يعتمد المقال نبرة سجالية.' }
    ],
    question1: {
      questionGerman: 'Klang das Schlusswort polemisch?',
      questionArabic: 'هل بدت الكلمة الختامية سجالية؟',
      answerGerman: 'Nein, eher versöhnlich.',
      answerArabic: 'لا، تصالحية نسبياً.'
    },
    sentences2: [
      { german: 'Versöhnliche Gesten öffnen neue Gespräche.', arabic: 'تفتح البوادر التصالحية حوارات جديدة.' },
      { german: 'Ein versöhnlicher Ausklang beruhigt die Lage.', arabic: 'تهدئ الخاتمة التوفيقية الأوضاع.' },
      { german: 'Versöhnliche Worte bauen Brücken.', arabic: 'تبني الكلمات التصالحية جسوراً.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ton versöhnlich?',
      questionArabic: 'هل تبقى النبرة تصالحية؟',
      answerGerman: 'Nein, bei Streit wird er polemisch.',
      answerArabic: 'لا، عند الخلاف تصبح سجالية.'
    }
  },
  {
    id: 531,
    level: 'C2',
    german1: 'subtil',
    arabic1: 'دقيق خفي / لطيف المأخذ',
    german2: 'grob',
    arabic2: 'فظ / خشن التفاصيل',
    sentences1: [
      { german: 'Subtile Verschiebungen verändern den Sinn.', arabic: 'تغيّر التحولات الدقيقة المعنى.' },
      { german: 'Die Analyse arbeitet subtile Unterschiede heraus.', arabic: 'يستخرج التحليل فروقاً خفية.' },
      { german: 'Eine subtile Ironie durchzieht den Text.', arabic: 'تسري سخرية خفية في النص.' }
    ],
    question1: {
      questionGerman: 'Ist die Unterscheidung subtil?',
      questionArabic: 'هل التمييز دقيق وخفي؟',
      answerGerman: 'Nein, das Raster ist zu grob.',
      answerArabic: 'لا، الشبكة خشنة جداً.'
    },
    sentences2: [
      { german: 'Grobe Schätzungen genügen hier nicht.', arabic: 'لا تكفي التقديرات التقريبية الخشنة هنا.' },
      { german: 'Grobe Vereinfachungen verzerren das Bild.', arabic: 'تشوّه التبسيطات الفظة الصورة.' },
      { german: 'Der Eingriff erfolgte mit grobem Werkzeug.', arabic: 'تم التدخل بأداة خشنة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Einteilung grob?',
      questionArabic: 'هل يبقى التصنيف خشناً؟',
      answerGerman: 'Nein, sie wird subtil verfeinert.',
      answerArabic: 'لا، يُصقل بدقة خفية.'
    }
  },
  {
    id: 532,
    level: 'C2',
    german1: 'ubiquitär',
    arabic1: 'واسع الانتشار في كل مكان',
    german2: 'rar',
    arabic2: 'نادر / شحيح',
    sentences1: [
      { german: 'Digitale Schnittstellen sind heute ubiquitär.', arabic: 'الواجهات الرقمية منتشرة في كل مكان اليوم.' },
      { german: 'Ubiquitäre Daten werfen Datenschutzfragen auf.', arabic: 'تثير البيانات المنتشرة تساؤلات الخصوصية.' },
      { german: 'Das Motiv begegnet ubiquitär.', arabic: 'يتكرر الدافع في كل مكان.' }
    ],
    question1: {
      questionGerman: 'Ist diese Variante ubiquitär?',
      questionArabic: 'هل هذا النمط واسع الانتشار؟',
      answerGerman: 'Nein, in Archiven ist sie rar.',
      answerArabic: 'لا، في الأرشيف نادر.'
    },
    sentences2: [
      { german: 'Rare Quellen erfordern besondere Sorgfalt.', arabic: 'تتطلب المصادر النادرة عناية خاصة.' },
      { german: 'Rara Belege gelten als wertvoll.', arabic: 'تُعد الشواهد النادرة ثمينة.' },
      { german: 'Solche Befunde sind rar gesät.', arabic: 'هذه النتائج نادرة الوجود.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Material rar?',
      questionArabic: 'هل تبقى المادة شحيحة؟',
      answerGerman: 'Nein, durch Kopien wird sie ubiquitär.',
      answerArabic: 'لا، بالنسخ تصبح واسعة الانتشار.'
    }
  },
  {
    id: 533,
    level: 'C2',
    german1: 'vermeintlich',
    arabic1: 'مزعوم / مفترض خطأً',
    german2: 'tatsächlich',
    arabic2: 'فعلي / حقيقي',
    sentences1: [
      { german: 'Der vermeintliche Vorteil erwies sich als Risiko.', arabic: 'اتضح أن الميزة المفترضة مخاطرة.' },
      { german: 'Vermeintliche Gewissheiten gehören geprüft.', arabic: 'تستوجب اليقينيات المزعومة الفحص.' },
      { german: 'Die vermeintliche Lösung scheiterte.', arabic: 'فشل الحل المفترض.' }
    ],
    question1: {
      questionGerman: 'Ist der Befund nur vermeintlich?',
      questionArabic: 'هل النتيجة مفترضة فقط؟',
      answerGerman: 'Nein, er ist tatsächlich belegt.',
      answerArabic: 'لا، إنها مثبتة فعلياً.'
    },
    sentences2: [
      { german: 'Tatsächliche Ursachen liegen oft tiefer.', arabic: 'غالباً ما تكون الأسباب الفعلية أعمق.' },
      { german: 'Die tatsächliche Wirkung zeigte sich später.', arabic: 'ظهر الأثر الحقيقي لاحقاً.' },
      { german: 'Tatsächliche Zahlen korrigieren Annahmen.', arabic: 'تصحح الأرقام الفعلية الافتراضات.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Angabe vermeintlich?',
      questionArabic: 'هل يبقى البيان مزعوماً؟',
      answerGerman: 'Nein, die Messung ist tatsächlich.',
      answerArabic: 'لا، القياس فعلي.'
    }
  },
  {
    id: 534,
    level: 'C2',
    german1: 'exemplarisch',
    arabic1: 'تمثيلي رفيع المستوى',
    german2: 'idiosynkratisch',
    arabic2: 'فردي المزاج / خاص جداً',
    sentences1: [
      { german: 'Die Edition gilt als exemplarisch.', arabic: 'تُعد الطبعة نموذجية رفيعة.' },
      { german: 'Exemplarische Standards leiten die Forschung.', arabic: 'تقود المعايير النموذجية البحث.' },
      { german: 'Der Entwurf steht exemplarisch für die Epoche.', arabic: 'يمثل التصميم الحقبة بصورة نموذجية.' }
    ],
    question1: {
      questionGerman: 'Ist die Auswahl exemplarisch?',
      questionArabic: 'هل الاختيار نموذجي؟',
      answerGerman: 'Nein, sie wirkt eher idiosynkratisch.',
      answerArabic: 'لا، يبدو خاصاً ومزاجياً نسبياً.'
    },
    sentences2: [
      { german: 'Idiosynkratische Vorlieben erschweren Vergleiche.', arabic: 'تصعّب الميول الخاصة جداً المقارنات.' },
      { german: 'Die Notation blieb idiosynkratisch.', arabic: 'ظل التدوين خاصاً وفردياً.' },
      { german: 'Idiosynkratische Regeln irritieren Neue.', arabic: 'تربك القواعد الخاصة الجدد.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Deutung idiosynkratisch?',
      questionArabic: 'هل يبقى التأويل فردياً خاصاً؟',
      answerGerman: 'Nein, sie wird exemplarisch anschlussfähig.',
      answerArabic: 'لا، يصبح قابلاً للبناء عليه نموذجياً.'
    }
  },
  {
    id: 535,
    level: 'C2',
    german1: 'konkludent',
    arabic1: 'دال ضمناً / قاطع الاستنتاج',
    german2: 'ausdrücklich',
    arabic2: 'صريح / معلن بوضوح',
    sentences1: [
      { german: 'Das Verhalten gilt als konkludent.', arabic: 'يُعد السلوك دالاً ضمناً.' },
      { german: 'Konkludente Handlungen ersetzen oft Erklärungen.', arabic: 'تحل الأفعال الضمنية غالباً محل التصريحات.' },
      { german: 'Die Zustimmung erfolgte konkludent.', arabic: 'تمت الموافقة ضمناً.' }
    ],
    question1: {
      questionGerman: 'Reicht eine konkludente Erklärung?',
      questionArabic: 'هل يكفي إقرار ضمني؟',
      answerGerman: 'Nein, das Gesetz verlangt ausdrückliche Form.',
      answerArabic: 'لا، يشترط القانون صيغة صريحة.'
    },
    sentences2: [
      { german: 'Ausdrückliche Hinweise schützen vor Irrtum.', arabic: 'تقي التنبيهات الصريحة من الخطأ.' },
      { german: 'Die Klausel wurde ausdrücklich vereinbart.', arabic: 'تم الاتفاق على البند صراحة.' },
      { german: 'Ausdrückliche Vorbehalte sind zu protokollieren.', arabic: 'يجب تدوين التحفظات الصريحة في المحضر.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Vorbehalt ausdrücklich?',
      questionArabic: 'هل يبقى التحفظ صريحاً؟',
      answerGerman: 'Nein, im Alltag wirkt er konkludent.',
      answerArabic: 'لا، في التعامل اليومي يظهر ضمنياً.'
    }
  },
  {
    id: 536,
    level: 'C2',
    german1: 'obsolet',
    arabic1: 'متقادم / ساقط الصلاحية',
    german2: 'aktuell',
    arabic2: 'راهن / قائم الفاعلية',
    sentences1: [
      { german: 'Veraltete Normen werden rasch obsolet.', arabic: 'تصبح المعايير المتقادمة ساقطة الصلاحية سريعاً.' },
      { german: 'Der Paragraph ist inzwischen obsolet.', arabic: 'أصبح البند متقادماً في هذه الأثناء.' },
      { german: 'Obsolete Annahmen sind zu streichen.', arabic: 'يجب شطب الافتراضات المتقادمة.' }
    ],
    question1: {
      questionGerman: 'Ist die Richtlinie obsolet?',
      questionArabic: 'هل التوجيه متقادم؟',
      answerGerman: 'Nein, sie ist weiterhin aktuell.',
      answerArabic: 'لا، لا يزال سارياً وراهناً.'
    },
    sentences2: [
      { german: 'Aktuelle Befunde korrigieren den Stand.', arabic: 'تصحح النتائج الراهنة الوضع.' },
      { german: 'Aktuelle Debatten greifen das Thema auf.', arabic: 'تتناول النقاشات الراهنة الموضوع.' },
      { german: 'Aktuelle Leitlinien ersetzen ältere.', arabic: 'تحل الإرشادات الحالية محل القديمة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Auflage aktuell?',
      questionArabic: 'هل يبقى الشرط قائماً؟',
      answerGerman: 'Nein, nach der Reform wird sie obsolet.',
      answerArabic: 'لا، بعد الإصلاح يسقط.'
    }
  },
  {
    id: 537,
    level: 'C2',
    german1: 'prägnant',
    arabic1: 'موجز بليغ / مركز المعنى',
    german2: 'geschwätzig',
    arabic2: 'ثرثار / مفرط الكلام',
    sentences1: [
      { german: 'Prägnante Leitsätze prägen den Vortrag.', arabic: 'تطبع العبارات الموجزة البليغة المحاضرة.' },
      { german: 'Die Definition ist knapp und prägnant.', arabic: 'التعريف مختصر وبليغ.' },
      { german: 'Prägnante Titel erleichtern das Wiederfinden.', arabic: 'تسهل العناوين المركزة الاسترجاع.' }
    ],
    question1: {
      questionGerman: 'Wirkt die Zusammenfassung prägnant?',
      questionArabic: 'هل يبدو الملخص بليغاً وموجزاً؟',
      answerGerman: 'Nein, der Entwurf ist zu geschwätzig.',
      answerArabic: 'لا، المسودة مفرطة في الثرثرة.'
    },
    sentences2: [
      { german: 'Geschwätzige Passagen verwässern die These.', arabic: 'تُميّع المقاطع الثرثارة الأطروحة.' },
      { german: 'Ein geschwätziger Stil lenkt vom Inhalt ab.', arabic: 'يصرف الأسلوب الثرثار الانتباه عن المضمون.' },
      { german: 'Geschwätzige Kommentare stören die Sitzung.', arabic: 'تشوش التعليقات الثرثارة على الجلسة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Ton geschwätzig?',
      questionArabic: 'هل تبقى النبرة ثرثارة؟',
      answerGerman: 'Nein, durch Straffung wird er prägnant.',
      answerArabic: 'لا، بالتكثيف تصبح بليغة.'
    }
  },
  {
    id: 538,
    level: 'C2',
    german1: 'rudimentär',
    arabic1: 'بدائي / غير مكتمل التكوين',
    german2: 'ausgereift',
    arabic2: 'ناضج / مكتمل التطور',
    sentences1: [
      { german: 'Rudimentäre Ansätze zeigen erste Richtungen.', arabic: 'تُظهر البدايات الأولية اتجاهات أولى.' },
      { german: 'Die Unterstützung blieb rudimentär.', arabic: 'ظل الدعم بدائياً.' },
      { german: 'Rudimentäre Spuren lassen sich noch deuten.', arabic: 'يمكن تأويل الآثار الأولية بعد.' }
    ],
    question1: {
      questionGerman: 'Ist das Konzept noch rudimentär?',
      questionArabic: 'هل المفهوم ما زال بدائياً؟',
      answerGerman: 'Nein, es ist bereits ausgereift.',
      answerArabic: 'لا، أصبح ناضجاً ومكتملاً.'
    },
    sentences2: [
      { german: 'Ausgereifte Verfahren senken Fehlerquoten.', arabic: 'تخفض الإجراءات الناضجة معدلات الخطأ.' },
      { german: 'Eine ausgereifte Architektur trägt Lasten.', arabic: 'تتحمل البنية الناضجة الأحمال.' },
      { german: 'Ausgereifte Kriterien sichern Vergleiche.', arabic: 'تضمن المعايير الناضجة المقارنات.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Modell ausgereift?',
      questionArabic: 'هل يبقى النموذج ناضجاً؟',
      answerGerman: 'Nein, bei neuen Daten wird es rudimentär.',
      answerArabic: 'لا، أمام بيانات جديدة يبدو أولياً.'
    }
  },
  {
    id: 539,
    level: 'C2',
    german1: 'spekulativ',
    arabic1: 'تخميني / نظري غير مثبت',
    german2: 'empirisch',
    arabic2: 'تجريبي / قائم على الرصد',
    sentences1: [
      { german: 'Spekulative Deutungen bedürfen der Prüfung.', arabic: 'تحتاج التأويلات التخمينين إلى فحص.' },
      { german: 'Der Ausblick bleibt stark spekulativ.', arabic: 'تظل النظرة المستقبلية تخمينية بشدة.' },
      { german: 'Spekulative Annahmen tragen keinen Beweis.', arabic: 'لا تحمل الافتراضات التخمينين برهاناً.' }
    ],
    question1: {
      questionGerman: 'Ist die These rein spekulativ?',
      questionArabic: 'هل الأطروحة تخمينية محضة؟',
      answerGerman: 'Nein, sie ist empirisch untermauert.',
      answerArabic: 'لا، مدعومة تجريبياً.'
    },
    sentences2: [
      { german: 'Empirische Studien überprüfen Hypothesen.', arabic: 'تختبر الدراسات التجريبية الفرضيات.' },
      { german: 'Empirische Befunde stützen die Modellierung.', arabic: 'تدعم النتائج التجريبية النمذجة.' },
      { german: 'Empirische Grenzen sind offen zu benennen.', arabic: 'يجب تسمية الحدود التجريبية بصراحة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Nachweis empirisch?',
      questionArabic: 'هل يبقى الإثبات تجريبياً؟',
      answerGerman: 'Nein, ohne Daten wird er spekulativ.',
      answerArabic: 'لا، دون بيانات يصبح تخمينياً.'
    }
  },
  {
    id: 540,
    level: 'C2',
    german1: 'stringent',
    arabic1: 'صارم الاتساق / محكم المنطق',
    german2: 'inkonsequent',
    arabic2: 'متناقض في التطبيق / غير متسق',
    sentences1: [
      { german: 'Eine stringente Methodik schützt vor Verzerrung.', arabic: 'يقي المنهج الصارم من التحيز.' },
      { german: 'Die Beweisführung wirkt stringent.', arabic: 'يبدو الاستدلال محكم الاتساق.' },
      { german: 'Stringente Regeln verlangen klare Ausnahmen.', arabic: 'تتطلب القواعد الصارمة استثناءات واضحة.' }
    ],
    question1: {
      questionGerman: 'Wird die Linie stringent durchgehalten?',
      questionArabic: 'هل يُلتزم بالخط بصرامة؟',
      answerGerman: 'Nein, die Praxis ist inkonsequent.',
      answerArabic: 'لا، الممارسة غير متسقة.'
    },
    sentences2: [
      { german: 'Inkonsequente Entscheidungen untergraben Regeln.', arabic: 'تقوّض القرارات غير المتسقة القواعد.' },
      { german: 'Das Vorgehen erschien inkonsequent.', arabic: 'بدا المسلك غير متسق.' },
      { german: 'Inkonsequente Maßnahmen verpuffen.', arabic: 'تتلاشى الإجراءات غير المتسقة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Umsetzung inkonsequent?',
      questionArabic: 'هل يبقى التنفيذ غير متسق؟',
      answerGerman: 'Nein, sie wird stringent ausgerichtet.',
      answerArabic: 'لا، يُضبط بصرامة.'
    }
  },
  {
    id: 541,
    level: 'C2',
    german1: 'tendenziös',
    arabic1: 'موجّه / متحيز في العرض',
    german2: 'ausgewogen',
    arabic2: 'متوازن / منصف',
    sentences1: [
      { german: 'Tendenziöse Schlagzeilen verengen den Blick.', arabic: 'تضيّق العناوين الموجّهة الرؤية.' },
      { german: 'Die Auswahl wirkte tendenziös.', arabic: 'بدا الاختيار متحيزاً.' },
      { german: 'Tendenziöse Berichte verlieren an Gewicht.', arabic: 'تفقد التقارير الموجّهة وزنها.' }
    ],
    question1: {
      questionGerman: 'Ist die Darstellung tendenziös?',
      questionArabic: 'هل العرض متحيز؟',
      answerGerman: 'Nein, sie ist ausgewogen.',
      answerArabic: 'لا، إنه متوازن.'
    },
    sentences2: [
      { german: 'Ausgewogene Darstellungen nennen Gegenargumente.', arabic: 'تذكر العروض المتوازنة الحجج المضادة.' },
      { german: 'Ein ausgewogenes Gremium stärkt Vertrauen.', arabic: 'تعزز الهيئة المتوازنة الثقة.' },
      { german: 'Ausgewogene Berichte fördern Debatten.', arabic: 'تدعم التقارير المتوازنة النقاش.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Kritik ausgewogen?',
      questionArabic: 'هل يبقى النقد متوازناً؟',
      answerGerman: 'Nein, bei Zuspitzung wird sie tendenziös.',
      answerArabic: 'لا، عند التهويل يصبح متحيزاً.'
    }
  },
  {
    id: 542,
    level: 'C2',
    german1: 'unantastbar',
    arabic1: 'مصون / غير قابل للمساس',
    german2: 'disponibel',
    arabic2: 'قابل للتصرف أو التعديل',
    sentences1: [
      { german: 'Grundrechte gelten als unantastbar.', arabic: 'تُعد الحقوق الأساسية مصونة.' },
      { german: 'Unantastbare Standards sichern Stabilität.', arabic: 'تؤمن المعايير المصونة الاستقرار.' },
      { german: 'Die Würde bleibt unantastbar.', arabic: 'تبقى الكرامة مصونة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Termin unantastbar?',
      questionArabic: 'هل هذا الموعد غير قابل للتعديل؟',
      answerGerman: 'Nein, er ist durchaus disponibel.',
      answerArabic: 'لا، يمكن تعديله تماماً.'
    },
    sentences2: [
      { german: 'Disponible Mittel lassen sich umschichten.', arabic: 'يمكن إعادة توجيه الموارد المتاحة.' },
      { german: 'Die Reihenfolge blieb disponibel.', arabic: 'ظل الترتيب قابلاً للتغيير.' },
      { german: 'Disponible Zeitfenster erleichtern Planung.', arabic: 'تسهل النوافذ الزمنية المتاحة التخطيط.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Rahmen disponibel?',
      questionArabic: 'هل يبقى الإطار قابلاً للتعديل؟',
      answerGerman: 'Nein, der Kern ist unantastbar.',
      answerArabic: 'لا، الجوهر مصون.'
    }
  },
  {
    id: 543,
    level: 'C2',
    german1: 'unerschütterlich',
    arabic1: 'راسخ لا يتزعزع',
    german2: 'wankelmütig',
    arabic2: 'متقلب الرأي / متردد',
    sentences1: [
      { german: 'Unerschütterliches Vertrauen trägt Projekte.', arabic: 'تحمل الثقة الراسخة المشاريع.' },
      { german: 'Sie vertrat die Position unerschütterlich.', arabic: 'دافعت عن الموقف دون تزعزع.' },
      { german: 'Unerschütterliche Prinzipien geben Halt.', arabic: 'تمنح المبادئ الراسخة سنداً.' }
    ],
    question1: {
      questionGerman: 'Ist die Haltung unerschütterlich?',
      questionArabic: 'هل الموقف راسخ لا يتزعزع؟',
      answerGerman: 'Nein, sie wirkt wankelmütig.',
      answerArabic: 'لا، يبدو متقلباً.'
    },
    sentences2: [
      { german: 'Wankelmütige Zusagen erschweren Verträge.', arabic: 'تصعّب التعهدات المتقلبة العقود.' },
      { german: 'Die Mehrheit erwies sich als wankelmütig.', arabic: 'اتضح أن الأغلبية مترددة.' },
      { german: 'Wankelmütige Kurse verunsichern Partner.', arabic: 'تربك المسارات المتقلبة الشركاء.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Entscheidung wankelmütig?',
      questionArabic: 'هل يبقى القرار متقلباً؟',
      answerGerman: 'Nein, sie festigt sich unerschütterlich.',
      answerArabic: 'لا، يترسخ دون تزعزع.'
    }
  },
  {
    id: 544,
    level: 'C2',
    german1: 'vertrackt',
    arabic1: 'معقد متشابك / شائك',
    german2: 'geradlinig',
    arabic2: 'مباشر مستقيم / واضح',
    sentences1: [
      { german: 'Die Rechtsfrage ist ziemlich vertrackt.', arabic: 'المسألة القانونية شائكة إلى حدٍ ما.' },
      { german: 'Vertrackte Abhängigkeiten bremsen Tests.', arabic: 'تبطئ التبعيات المتشابكة الاختبارات.' },
      { german: 'Der Fall gestaltete sich vertrackt.', arabic: 'اتخذت القضية طابعاً معقداً.' }
    ],
    question1: {
      questionGerman: 'Ist der Ablauf vertrackt?',
      questionArabic: 'هل المسار معقد متشابك؟',
      answerGerman: 'Nein, er ist geradlinig.',
      answerArabic: 'لا، إنه مباشر.'
    },
    sentences2: [
      { german: 'Geradlinige Lösungen sparen Reibung.', arabic: 'توفر الحلول المباشرة الاحتكاك.' },
      { german: 'Eine geradlinige Begründung überzeugt.', arabic: 'يقنع التبرير المستقيم.' },
      { german: 'Geradlinige Schritte erleichtern Audits.', arabic: 'تسهل الخطوات المباشرة المراجعة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Route geradlinig?',
      questionArabic: 'هل يبقى المسار مستقيماً؟',
      answerGerman: 'Nein, bei Störungen wird er vertrackt.',
      answerArabic: 'لا، عند الأعطال يصبح شائكاً.'
    }
  },
  {
    id: 545,
    level: 'C2',
    german1: 'volatil',
    arabic1: 'متقلب سريع التذبذب',
    german2: 'stabil',
    arabic2: 'مستقر / ثابت',
    sentences1: [
      { german: 'Volatile Märkte erschweren Prognosen.', arabic: 'تصعّب الأسواق المتقلبة التنبؤات.' },
      { german: 'Die Nachfrage zeigte sich volatil.', arabic: 'أظهر الطلب تذبذباً سريعاً.' },
      { german: 'Volatile Kennzahlen erfordern Puffer.', arabic: 'تتطلب المؤشرات المتقلبة هوامش أمان.' }
    ],
    question1: {
      questionGerman: 'Ist die Lage volatil?',
      questionArabic: 'هل الوضع متقلب؟',
      answerGerman: 'Nein, die Werte sind stabil.',
      answerArabic: 'لا، القيم مستقرة.'
    },
    sentences2: [
      { german: 'Stabile Systeme fangen Stöße ab.', arabic: 'تمتص الأنظمة المستقرة الصدمات.' },
      { german: 'Eine stabile Basis trägt Wachstum.', arabic: 'تحمل القاعدة المستقرة النمو.' },
      { german: 'Stabile Schnittstellen senken Pflegeaufwand.', arabic: 'تخفض الواجهات المستقرة كلفة الصيانة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Kurve stabil?',
      questionArabic: 'هل يبقى المنحنى مستقراً؟',
      answerGerman: 'Nein, im Umbruch wird sie volatil.',
      answerArabic: 'لا، في التحول يصبح متقلباً.'
    }
  },
  {
    id: 546,
    level: 'C2',
    german1: 'zielführend',
    arabic1: 'مفضٍ إلى الهدف / مجدٍ',
    german2: 'kontraproduktiv',
    arabic2: 'عكسي الأثر / مضر بالهدف',
    sentences1: [
      { german: 'Zielführende Fragen klären den Kern.', arabic: 'توضح الأسئلة المجدية الجوهر.' },
      { german: 'Das Verfahren erwies sich als zielführend.', arabic: 'أثبت الإجراء جدواه في بلوغ الهدف.' },
      { german: 'Zielführende Kriterien lenken Auswahl.', arabic: 'توجّه المعايير المجدية الاختيار.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Eingriff zielführend?',
      questionArabic: 'هل هذا التدخل مجدٍ؟',
      answerGerman: 'Nein, er wirkt kontraproduktiv.',
      answerArabic: 'لا، أثره عكسي.'
    },
    sentences2: [
      { german: 'Kontraproduktive Vorgaben lähmen Teams.', arabic: 'تشل الضوابط ذات الأثر العكسي الفرق.' },
      { german: 'Die Maßnahme war kontraproduktiv.', arabic: 'كان الإجراء مضراً بالهدف.' },
      { german: 'Kontraproduktive Anreize verzerren Ziele.', arabic: 'تشوّه الحوافز العكسية الأهداف.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Taktik kontraproduktiv?',
      questionArabic: 'هل يظل التكتيك عكسياً؟',
      answerGerman: 'Nein, nach Korrektur wird sie zielführend.',
      answerArabic: 'لا، بعد التعديل يصبح مجدياً.'
    }
  },
  {
    id: 547,
    level: 'C2',
    german1: 'zukunftsfähig',
    arabic1: 'قابل للاستمرار مستقبلاً',
    german2: 'überholt',
    arabic2: 'متجاوز / عفا عليه الزمن',
    sentences1: [
      { german: 'Zukunftsfähige Modelle integrieren Wandel.', arabic: 'تدمج النماذج المستدامة التحول.' },
      { german: 'Die Strategie gilt als zukunftsfähig.', arabic: 'تُعد الاستراتيجية صالحة للمستقبل.' },
      { german: 'Zukunftsfähige Netze sind offen.', arabic: 'الشبكات القابلة للمستقبل مفتوحة.' }
    ],
    question1: {
      questionGerman: 'Ist das Format zukunftsfähig?',
      questionArabic: 'هل الصيغة صالحة للمستقبل؟',
      answerGerman: 'Nein, sie ist bereits überholt.',
      answerArabic: 'لا، عفا عليها الزمن بالفعل.'
    },
    sentences2: [
      { german: 'Überholte Annahmen bremsen Analysen.', arabic: 'تعيق الافتراضات المتجاوزة التحليلات.' },
      { german: 'Die Technik wirkt heute überholt.', arabic: 'تبدو التقنية متجاوزة اليوم.' },
      { german: 'Überholte Formen verlieren Nutzer.', arabic: 'تفقد الصيغ القديمة المستخدمين.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Struktur überholt?',
      questionArabic: 'هل تبقى البنية متجاوزة؟',
      answerGerman: 'Nein, sie wird zukunftsfähig erneuert.',
      answerArabic: 'لا، تُجدد لتكون قابلة للمستقبل.'
    }
  },
  {
    id: 548,
    level: 'C2',
    german1: 'zwiespältig',
    arabic1: 'منقسم داخلياً / مزدوج الدلالة',
    german2: 'einstimmig',
    arabic2: 'بالإجماع / متفق عليه',
    sentences1: [
      { german: 'Die Bilanz fällt zwiespältig aus.', arabic: 'تأتي الحصيلة مزدوجة ومقسمة.' },
      { german: 'Zwiespältige Gefühle begleiten Abschiede.', arabic: 'ترافق المشاعر المتنازعة لحظات الوداع.' },
      { german: 'Der Eindruck blieb zwiespältig.', arabic: 'ظل الانطباع متناقضاً.' }
    ],
    question1: {
      questionGerman: 'War das Urteil zwiespältig?',
      questionArabic: 'هل كان الحكم منقسماً؟',
      answerGerman: 'Nein, der Beschluss fiel einstimmig.',
      answerArabic: 'لا، صدر القرار بالإجماع.'
    },
    sentences2: [
      { german: 'Einstimmige Voten stärken Legitimität.', arabic: 'تعزز الأصوات المجمعة الشرعية.' },
      { german: 'Die Gruppe stimmte einstimmig zu.', arabic: 'وافقت المجموعة بالإجماع.' },
      { german: 'Einstimmige Empfehlungen erleichtern Start.', arabic: 'تسهل التوصيات المجمعة الانطلاق.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Linie einstimmig?',
      questionArabic: 'هل يبقى الخط متفقاً عليه؟',
      answerGerman: 'Nein, bei Details wird sie zwiespältig.',
      answerArabic: 'لا، في التفاصيل يصبح منقسماً.'
    }
  },
  {
    id: 549,
    level: 'C2',
    german1: 'unwiderlegbar',
    arabic1: 'لا يُدحض / قاطع البرهان',
    german2: 'widerlegbar',
    arabic2: 'قابل للتفنيد',
    sentences1: [
      { german: 'Unwiderlegbare Belege beenden den Streit.', arabic: 'تنهي الأدلة الدامغة الخلاف.' },
      { german: 'Die These galt als unwiderlegbar.', arabic: 'عُدت الأطروحة غير قابلة للدحض.' },
      { german: 'Unwiderlegbare Daten sichern das Urteil.', arabic: 'تؤمن البيانات القاطعة الحكم.' }
    ],
    question1: {
      questionGerman: 'Ist die Behauptung unwiderlegbar?',
      questionArabic: 'هل الادعاء غير قابل للدحض؟',
      answerGerman: 'Nein, sie ist leicht widerlegbar.',
      answerArabic: 'لا، يسهل تفنيده.'
    },
    sentences2: [
      { german: 'Widerlegbare Hypothesen sind wissenschaftlich.', arabic: 'الفرضيات القابلة للتفنيد علمية.' },
      { german: 'Der Einwand erwies sich als widerlegbar.', arabic: 'اتضح أن الاعتراض قابل للنقض.' },
      { german: 'Widerlegbare Annahmen erfordern Tests.', arabic: 'تتطلب الافتراضات القابلة للتفنيد اختبارات.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Befund widerlegbar?',
      questionArabic: 'هل تبقى النتيجة قابلة للتفنيد؟',
      answerGerman: 'Nein, durch Replikation wird er unwiderlegbar.',
      answerArabic: 'لا، بالتكرار يصبح غير قابل للدحض.'
    }
  },
  {
    id: 550,
    level: 'C2',
    german1: 'unerschöpflich',
    arabic1: 'لا ينضب / ثري بلا حدود',
    german2: 'erschöpflich',
    arabic2: 'قابل للنضوب / محدود',
    sentences1: [
      { german: 'Unerschöpfliche Quellen prägen das Werk.', arabic: 'تطبع المصادر التي لا تنضب العمل.' },
      { german: 'Die Beispiele scheinen unerschöpflich.', arabic: 'تبدو الأمثلة بلا حدود.' },
      { german: 'Unerschöpfliche Geduld hilft beim Lehren.', arabic: 'يساعد الصبر الذي لا ينفد في التعليم.' }
    ],
    question1: {
      questionGerman: 'Ist der Vorrat unerschöpflich?',
      questionArabic: 'هل الرصيد لا ينضب؟',
      answerGerman: 'Nein, die Mittel sind erschöpflich.',
      answerArabic: 'لا، الموارد قابلة للنضوب.'
    },
    sentences2: [
      { german: 'Erschöpfliche Ressourcen verlangen Haushalten.', arabic: 'تتطلب الموارد المحدودة حسن التدبير.' },
      { german: 'Die Kapazität erwies sich als erschöpflich.', arabic: 'اتضح أن السعة محدودة.' },
      { german: 'Erschöpfliche Reserven erfordern Planung.', arabic: 'تتطلب الاحتياطيات المحدودة تخطيطاً.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Energie erschöpflich?',
      questionArabic: 'هل تبقى الطاقة محدودة؟',
      answerGerman: 'Nein, bei Erneuerung wirkt sie unerschöpflich.',
      answerArabic: 'لا، بالتجدد تبدو لا تنضب.'
    }
  },
  {
    id: 551,
    level: 'C2',
    german1: 'akribisch',
    arabic1: 'دقيق للغاية / متأنٍ',
    german2: 'schlampig',
    arabic2: 'مهمل / رديء التنفيذ',
    sentences1: [
      { german: 'Akribische Quellenarbeit sichert die Studie ab.', arabic: 'يؤمّن العمل الدقيق على المصادر الدراسة.' },
      { german: 'Die Prüfung erfolgte mit akribischer Sorgfalt.', arabic: 'تم الفحص بعناية فائقة.' },
      { german: 'Akribische Notizen erleichtern die Auswertung.', arabic: 'تسهل الملاحظات الدقيقة التحليل.' }
    ],
    question1: {
      questionGerman: 'Wurde das Protokoll akribisch geführt?',
      questionArabic: 'هل دُوّن المحضر بدقة متناهية؟',
      answerGerman: 'Nein, die Mitschrift war leider schlampig.',
      answerArabic: 'لا، كان التدوين للأسف مهملاً.'
    },
    sentences2: [
      { german: 'Schlampige Recherchen führen zu Fehlschlüssen.', arabic: 'تؤدي الأبحاث المهملة إلى استنتاجات خاطئة.' },
      { german: 'Eine schlampige Übersetzung verfälscht den Sinn.', arabic: 'تحرف الترجمة الرديئة المعنى.' },
      { german: 'Schlampige Ablagen verzögern die Suche.', arabic: 'تؤخر الأرشفة المهملة عملية البحث.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Dokumentation schlampig?',
      questionArabic: 'هل يظل التوثيق مهملاً؟',
      answerGerman: 'Nein, sie wird akribisch überarbeitet.',
      answerArabic: 'لا، يُراجع بدقة متناهية.'
    }
  },
  {
    id: 552,
    level: 'C2',
    german1: 'autark',
    arabic1: 'مكتفٍ ذاتياً',
    german2: 'heteronom',
    arabic2: 'خاضع لتوجيه خارجي',
    sentences1: [
      { german: 'Autarke Systeme arbeiten unabhängig von Netzen.', arabic: 'تعمل الأنظمة المكتفية ذاتياً بمعزل عن الشبكات.' },
      { german: 'Die Region strebt eine autarke Versorgung an.', arabic: 'تسعى المنطقة إلى تأمين إمداد ذاتي.' },
      { german: 'Ein autarker Betrieb senkt Ausfallrisiken.', arabic: 'يخفض التشغيل الذاتي مخاطر التوقف.' }
    ],
    question1: {
      questionGerman: 'Agieren die Einrichtungen völlig autark?',
      questionArabic: 'هل تعمل المؤسسات باكتفاء ذاتي كامل؟',
      answerGerman: 'Nein, sie bleiben heteronom gesteuert.',
      answerArabic: 'لا، تبقى موجّهة من الخارج.'
    },
    sentences2: [
      { german: 'Heteronome Vorgaben engen den Spielraum ein.', arabic: 'تضيق الإملاءات الخارجية هامش الحركة.' },
      { german: 'Eine heteronome Entscheidung mindert Verantwortung.', arabic: 'يقلل القرار المفروض خارجياً من المسؤولية.' },
      { german: 'Heteronome Strukturen reagieren oft träge.', arabic: 'غالباً ما تستجيب الهياكل التابعة ببطء.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Gruppe heteronom abhängig?',
      questionArabic: 'هل تبقى المجموعة خاضعة لتوجيه خارجي؟',
      answerGerman: 'Nein, sie wird zunehmend autark.',
      answerArabic: 'لا، تصبح مكتفية ذاتياً بشكل متزايد.'
    }
  },
  {
    id: 553,
    level: 'C2',
    german1: 'bündig',
    arabic1: 'موجز ومقنع',
    german2: 'ausufernd',
    arabic2: 'متشعب / مفرط الامتداد',
    sentences1: [
      { german: 'Bündige Erklärungen sparen wertvolle Zeit.', arabic: 'توفر التفسيرات الموجزة وقتاً ثميناً.' },
      { german: 'Der Schlussatz fiel kurz und bündig aus.', arabic: 'جاءت الجملة الختامية قصيرة ومركزة.' },
      { german: 'Eine bündige Gliederung erleichtert Orientierung.', arabic: 'يسهل التقسيم الموجز التوجيه.' }
    ],
    question1: {
      questionGerman: 'Ist die Einführung bündig formuliert?',
      questionArabic: 'هل صيغت المقدمة بإيجاز؟',
      answerGerman: 'Nein, sie ist zu ausufernd geraten.',
      answerArabic: 'لا، جاءت متشعبة أكثر من اللازم.'
    },
    sentences2: [
      { german: 'Ausufernde Debatten verlieren den Fokus.', arabic: 'تفقد النقاشات المتشعبة التركيز.' },
      { german: 'Ausufernde Fußnoten stören den Lesefluss.', arabic: 'تشوش الهوامش المفرطة على سلاسة القراءة.' },
      { german: 'Der Entwurf wurde unnötig ausufernd.', arabic: 'أصبحت المسودة مطولة بلا داعي.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Abschnitt ausufernd?',
      questionArabic: 'هل يبقى المقطع متشعباً؟',
      answerGerman: 'Nein, er wird bündig zusammengefasst.',
      answerArabic: 'لا، يُلخص بإيجاز ووضوح.'
    }
  },
  {
    id: 554,
    level: 'C2',
    german1: 'definitiv',
    arabic1: 'نهائي / باتّ',
    german2: 'vorläufig',
    arabic2: 'مؤقت / أولي',
    sentences1: [
      { german: 'Die definitive Fassung erscheint am Montag.', arabic: 'تصدر النسخة النهائية يوم الاثنين.' },
      { german: 'Ein definitiver Beschluss beendet die Schwebe.', arabic: 'ينهي القرار الباتّ حالة التعليق.' },
      { german: 'Definitive Zahlen liegen erst nach Prüfung vor.', arabic: 'تتوفر الأرقام النهائية بعد المراجعة فقط.' }
    ],
    question1: {
      questionGerman: 'Ist der Terminplan schon definitiv?',
      questionArabic: 'هل الجدول الزمني نهائي بالفعل؟',
      answerGerman: 'Nein, er ist noch vorläufig.',
      answerArabic: 'لا، ما زال أولياً.'
    },
    sentences2: [
      { german: 'Vorläufige Ergebnisse deuten einen Trend an.', arabic: 'تشير النتائج الأولية إلى اتجاه معين.' },
      { german: 'Die Regelung gilt nur vorläufig.', arabic: 'يسري التنظيم بشكل مؤقت فقط.' },
      { german: 'Vorläufige Zusagen können sich ändern.', arabic: 'قد تتغير الوعود المؤقتة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Zusage vorläufig?',
      questionArabic: 'هل تبقى الموافقة مؤقتة؟',
      answerGerman: 'Nein, ab Freitag ist sie definitiv.',
      answerArabic: 'لا، اعتباراً من الجمعة تصبح نهائية.'
    }
  },
  {
    id: 555,
    level: 'C2',
    german1: 'dialektisch',
    arabic1: 'جدلي / قائم على التفاعل',
    german2: 'statisch',
    arabic2: 'ثابت / ساكن',
    sentences1: [
      { german: 'Dialektische Prozesse leben vom Widerspruch.', arabic: 'تتغذى العمليات الجدلية من التناقض.' },
      { german: 'Eine dialektische Sicht verbindet Gegensätze.', arabic: 'تربط الرؤية الجدلية الأضداد.' },
      { german: 'Die Argumentation verläuft dialektisch.', arabic: 'يسير الحجاج بصورة جدلية.' }
    ],
    question1: {
      questionGerman: 'Bleibt das Verhältnis statisch?',
      questionArabic: 'هل تبقى العلاقة ساكنة؟',
      answerGerman: 'Nein, sie entwickelt sich dialektisch.',
      answerArabic: 'لا، تتطور بصورة جدلية.'
    },
    sentences2: [
      { german: 'Statische Modelle übersehen Wechselwirkungen.', arabic: 'تغفل النماذج الساكنة التفاعلات المتبادلة.' },
      { german: 'Eine statische Ordnung wirkt oft starr.', arabic: 'يبدو الترتيب الثابت جامداً في الغالب.' },
      { german: 'Statische Annahmen passen selten zu Dynamik.', arabic: 'نادراً ما تلائم الافتراضات الثابتة الديناميكية.' }
    ],
    question2: {
      questionGerman: 'Wird der Begriff statisch verstanden?',
      questionArabic: 'هل يُفهم المصطلح بشكل ثابت؟',
      answerGerman: 'Nein, man fasst ihn dialektisch.',
      answerArabic: 'لا، يُفهم ضمن حركة جدلية.'
    }
  },
  {
    id: 556,
    level: 'C2',
    german1: 'eminent',
    arabic1: 'بالغ الأهمية / بارز',
    german2: 'belanglos',
    arabic2: 'تافه / عديم الأهمية',
    sentences1: [
      { german: 'Dieser Befund ist von eminenter Tragweite.', arabic: 'هذه النتيجة بالغة الأهمية والأثر.' },
      { german: 'Eminente Fragen dulden keinen Aufschub.', arabic: 'لا تحتمل القضايا البارزة التأجيل.' },
      { german: 'Die Rolle des Faktors bleibt eminent.', arabic: 'يظل دور العامل بالغ الأهمية.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung wirklich eminent?',
      questionArabic: 'هل التغيير بالغ الأهمية حقاً؟',
      answerGerman: 'Nein, sie erscheint eher belanglos.',
      answerArabic: 'لا، يبدو قليل الأهمية نسبياً.'
    },
    sentences2: [
      { german: 'Belanglose Nebensätze lenken vom Kern ab.', arabic: 'تصرف الجمل الثانوية التافهة الانتباه عن الجوهر.' },
      { german: 'Der Streit erwies sich als belanglos.', arabic: 'اتضح أن الخلاف بلا أهمية.' },
      { german: 'Belanglose Details lassen sich streichen.', arabic: 'يمكن شطب التفاصيل عديمة الأهمية.' }
    ],
    question2: {
      questionGerman: 'Ist der Einwand belanglos?',
      questionArabic: 'هل الاعتراض عديم الأهمية؟',
      answerGerman: 'Nein, er ist für den Schluss eminent.',
      answerArabic: 'لا، إنه بالغ الأهمية للخاتمة.'
    }
  },
  {
    id: 557,
    level: 'C2',
    german1: 'explizit',
    arabic1: 'صريح / واضح النص',
    german2: 'implizit',
    arabic2: 'ضمني / مضمر',
    sentences1: [
      { german: 'Explizite Regeln erleichtern die Kontrolle.', arabic: 'تسهل القواعد الصريحة الرقابة.' },
      { german: 'Der Text nennt das Ziel explizit.', arabic: 'يذكر النص الهدف صراحة.' },
      { german: 'Explizite Vereinbarungen beugen Streit vor.', arabic: 'تمنع الاتفاقات الصريحة النزاع.' }
    ],
    question1: {
      questionGerman: 'Steht die Warnung explizit im Text?',
      questionArabic: 'هل ورد التحذير صراحة في النص؟',
      answerGerman: 'Nein, sie ist nur implizit enthalten.',
      answerArabic: 'لا، ورد مضمراً فقط.'
    },
    sentences2: [
      { german: 'Implizite Erwartungen bleiben oft unausgesprochen.', arabic: 'غالباً ما تبقى التوقعات الضمنية غير مصرح بها.' },
      { german: 'Eine implizite Annahme prägt die Frage.', arabic: 'تطبع الفرضية الضمنية السؤال.' },
      { german: 'Implizites Wissen lässt sich schwer übertragen.', arabic: 'يصعب نقل المعرفة الضمنية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Klausel implizit?',
      questionArabic: 'هل يبقى البند ضمنياً؟',
      answerGerman: 'Nein, er wird explizit aufgenommen.',
      answerArabic: 'لا، يُدرج بصورة صريحة.'
    }
  },
  {
    id: 558,
    level: 'C2',
    german1: 'fakultativ',
    arabic1: 'اختياري / تطوعي',
    german2: 'obligatorisch',
    arabic2: 'إلزامي / إجباري',
    sentences1: [
      { german: 'Fakultative Seminare vertiefen Spezialwissen.', arabic: 'تعمق الندوات الاختيارية المعرفة المتخصصة.' },
      { german: 'Die Abgabe bleibt diesmal fakultativ.', arabic: 'يبقى التسليم اختيارياً هذه المرة.' },
      { german: 'Fakultative Angebote erhöhen die Flexibilität.', arabic: 'تزيد العروض الاختيارية المرونة.' }
    ],
    question1: {
      questionGerman: 'Ist das Modul fakultativ?',
      questionArabic: 'هل الوحدة اختيارية؟',
      answerGerman: 'Nein, es ist obligatorisch.',
      answerArabic: 'لا، إنها إلزامية.'
    },
    sentences2: [
      { german: 'Obligatorische Tests sichern den Mindeststandard.', arabic: 'تضمن الاختبارات الإلزامية الحد الأدنى.' },
      { german: 'Die Anmeldung ist für alle obligatorisch.', arabic: 'التسجيل إجباري للجميع.' },
      { german: 'Obligatorische Kurse finden regelmäßig statt.', arabic: 'تُعقد الدورات الإلزامية بانتظام.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Teilnahme obligatorisch?',
      questionArabic: 'هل تبقى المشاركة إلزامية؟',
      answerGerman: 'Nein, im zweiten Semester ist sie fakultativ.',
      answerArabic: 'لا، في الفصل الثاني تصبح اختيارية.'
    }
  },
  {
    id: 559,
    level: 'C2',
    german1: 'fiktiv',
    arabic1: 'خيالي / افتراضي',
    german2: 'real',
    arabic2: 'واقعي / فعلي',
    sentences1: [
      { german: 'Fiktive Beispiele veranschaulichen das Modell.', arabic: 'توضح الأمثلة الافتراضية النموذج.' },
      { german: 'Der Dialog ist bewusst fiktiv angelegt.', arabic: 'صُمم الحوار خيالياً عن قصد.' },
      { german: 'Fiktive Daten schützen echte Personen.', arabic: 'تحمي البيانات الافتراضية الأشخاص الحقيقيين.' }
    ],
    question1: {
      questionGerman: 'Ist der Fall rein fiktiv?',
      questionArabic: 'هل الحالة خيالية تماماً؟',
      answerGerman: 'Nein, die Ausgangslage ist real.',
      answerArabic: 'لا، الوضع الأصلي واقعي.'
    },
    sentences2: [
      { german: 'Reale Kosten weichen oft vom Plan ab.', arabic: 'غالباً ما تنحرف التكاليف الفعلية عن الخطة.' },
      { german: 'Reale Risiken verlangen rasche Reaktion.', arabic: 'تتطلب المخاطر الواقعية استجابة سريعة.' },
      { german: 'Die Gefahr bleibt durchaus real.', arabic: 'يظل الخطر واقعياً تماماً.' }
    ],
    question2: {
      questionGerman: 'Sind die Zahlen real?',
      questionArabic: 'هل الأرقام حقيقية؟',
      answerGerman: 'Nein, sie sind für die Übung fiktiv.',
      answerArabic: 'لا، إنها افتراضية للتدريب.'
    }
  },
  {
    id: 560,
    level: 'C2',
    german1: 'fragil',
    arabic1: 'هش / سريع الانكسار',
    german2: 'resilient',
    arabic2: 'مرن مقاوم للصدمات',
    sentences1: [
      { german: 'Fragile Lieferketten reagieren empfindlich auf Krisen.', arabic: 'تتأثر سلاسل الإمداد الهشة بشدة بالأزمات.' },
      { german: 'Der Frieden blieb lange fragil.', arabic: 'ظل السلام هشاً لفترة طويلة.' },
      { german: 'Fragile Balance erfordert stete Pflege.', arabic: 'يتطلب التوازن الهش عناية مستمرة.' }
    ],
    question1: {
      questionGerman: 'Ist das Netzwerk resilient genug?',
      questionArabic: 'هل الشبكة مقاومة بما يكفي؟',
      answerGerman: 'Nein, es wirkt noch fragil.',
      answerArabic: 'لا، ما زالت تبدو هشة.'
    },
    sentences2: [
      { german: 'Resiliente Strukturen überstehen Rückschläge.', arabic: 'تصمد الهياكل المقاومة أمام الانتكاسات.' },
      { german: 'Ein resilientes Team passt sich rasch an.', arabic: 'يتكيف الفريق المرن سريعاً.' },
      { german: 'Resiliente Planung baut Reserven ein.', arabic: 'يدمج التخطيط المقاوم احتياطيات.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Struktur fragil?',
      questionArabic: 'هل تبقى البنية هشة؟',
      answerGerman: 'Nein, sie wird schrittweise resilient.',
      answerArabic: 'لا، تصبح مقاومة تدريجياً.'
    }
  },
  {
    id: 561,
    level: 'C2',
    german1: 'homogen',
    arabic1: 'متجانس',
    german2: 'heterogen',
    arabic2: 'غير متجانس / متنوع العناصر',
    sentences1: [
      { german: 'Homogene Gruppen erzielen rascher Konsens.', arabic: 'تحقق المجموعات المتجانسة توافقاً أسرع.' },
      { german: 'Die Mischung erschien völlig homogen.', arabic: 'بدا المزيج متجانساً تماماً.' },
      { german: 'Homogene Kriterien vereinfachen Vergleiche.', arabic: 'تبسط المعايير المتجانسة المقارنات.' }
    ],
    question1: {
      questionGerman: 'Ist die Zielgruppe homogen?',
      questionArabic: 'هل الفئة المستهدفة متجانسة؟',
      answerGerman: 'Nein, sie ist stark heterogen.',
      answerArabic: 'لا، إنها غير متجانسة بشدة.'
    },
    sentences2: [
      { german: 'Heterogene Teams bringen mehr Perspektiven ein.', arabic: 'تجلب الفرق المتنوعة وجهات نظر أكثر.' },
      { german: 'Die Stichprobe blieb heterogen.', arabic: 'ظلت العينة غير متجانسة.' },
      { german: 'Heterogene Daten erschweren Aggregation.', arabic: 'تصعّب البيانات المتباينة التجميع.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Klasse heterogen?',
      questionArabic: 'هل يبقى الفصل غير متجانس؟',
      answerGerman: 'Nein, nach dem Kurs wird sie homogener.',
      answerArabic: 'لا، بعد الدورة يصبح أكثر تجانساً.'
    }
  },
  {
    id: 562,
    level: 'C2',
    german1: 'immanent',
    arabic1: 'كامن / ملازم للذات',
    german2: 'extern',
    arabic2: 'خارجي',
    sentences1: [
      { german: 'Immanente Kritik prüft Maßstäbe von innen.', arabic: 'يفحص النقد الكامن المعايير من الداخل.' },
      { german: 'Das Risiko ist dem System immanent.', arabic: 'الخطر ملازم للنظام نفسه.' },
      { german: 'Immanente Widersprüche zeigen Grenzen auf.', arabic: 'تكشف التناقضات الكامنة الحدود.' }
    ],
    question1: {
      questionGerman: 'Ist die Ursache extern bedingt?',
      questionArabic: 'هل السبب ناتج عن عامل خارجي؟',
      answerGerman: 'Nein, sie ist strukturell immanent.',
      answerArabic: 'لا، إنه كامن هيكلياً.'
    },
    sentences2: [
      { german: 'Externe Gutachter liefern frischen Blick.', arabic: 'يقدم المراجعون الخارجيون نظرة جديدة.' },
      { german: 'Externe Faktoren verzögerten den Start.', arabic: 'أخرت عوامل خارجية الانطلاق.' },
      { german: 'Externe Prüfungen sichern Akzeptanz.', arabic: 'تؤمّن المراجعات الخارجية القبول.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Impuls rein immanent?',
      questionArabic: 'هل يبقى الدافع كامناً فقط؟',
      answerGerman: 'Nein, er wird extern verstärkt.',
      answerArabic: 'لا، يُعزز خارجياً.'
    }
  },
  {
    id: 563,
    level: 'C2',
    german1: 'kongruent',
    arabic1: 'متطابق / متوافق',
    german2: 'diskrepant',
    arabic2: 'متفاوت / متباين',
    sentences1: [
      { german: 'Die Aussagen sind inhaltlich kongruent.', arabic: 'التصريحات متطابقة في المضمون.' },
      { german: 'Kongruente Ziele stärken die Kooperation.', arabic: 'تعزز الأهداف المتوافقة التعاون.' },
      { german: 'Beide Datensätze laufen kongruent.', arabic: 'تسير مجموعتا البيانات بتطابق.' }
    ],
    question1: {
      questionGerman: 'Sind die Berichte kongruent?',
      questionArabic: 'هل التقارير متطابقة؟',
      answerGerman: 'Nein, einige Werte sind diskrepant.',
      answerArabic: 'لا، بعض القيم متباينة.'
    },
    sentences2: [
      { german: 'Diskrepante Ergebnisse verlangen Nachprüfung.', arabic: 'تستدعي النتائج المتباينة إعادة فحص.' },
      { german: 'Die Angaben blieben diskrepant.', arabic: 'بقيت البيانات متفاوتة.' },
      { german: 'Diskrepante Erwartungen erzeugen Konflikte.', arabic: 'تولّد التوقعات المتباينة نزاعات.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Befund diskrepant?',
      questionArabic: 'هل تبقى النتيجة متباينة؟',
      answerGerman: 'Nein, nach Korrektur ist er kongruent.',
      answerArabic: 'لا، بعد التصحيح تصبح متطابقة.'
    }
  },
  {
    id: 564,
    level: 'C2',
    german1: 'latent',
    arabic1: 'كامن / غير ظاهر بعد',
    german2: 'manifest',
    arabic2: 'جَلِيّ / ظاهر للعيان',
    sentences1: [
      { german: 'Latente Konflikte schwelen oft jahrelang.', arabic: 'غالباً ما تشتعل النزاعات الكامنة خفية لسنوات.' },
      { german: 'Eine latente Gefahr bleibt leicht unbemerkt.', arabic: 'يسهل أن يمر الخطر الكامن دون ملاحظة.' },
      { german: 'Latente Muster zeigen sich in Daten.', arabic: 'تظهر الأنماط الكامنة في البيانات.' }
    ],
    question1: {
      questionGerman: 'Ist die Spannung noch latent?',
      questionArabic: 'هل التوتر ما زال كامناً؟',
      answerGerman: 'Nein, er ist längst manifest.',
      answerArabic: 'لا، أصبح جلياً منذ مدة.'
    },
    sentences2: [
      { german: 'Manifeste Krisen erfordern rasche Eingriffe.', arabic: 'تستدعي الأزمات الظاهرة تدخلات سريعة.' },
      { german: 'Der Mangel wurde nun manifest.', arabic: 'أصبح النقص جلياً الآن.' },
      { german: 'Manifeste Fehler lassen sich direkt beheben.', arabic: 'يمكن إصلاح الأخطاء الظاهرة مباشرة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Effekt manifest?',
      questionArabic: 'هل يبقى الأثر ظاهراً؟',
      answerGerman: 'Nein, vorerst wirkt er nur latent.',
      answerArabic: 'لا، حالياً يظهر كامناً فقط.'
    }
  },
  {
    id: 565,
    level: 'C2',
    german1: 'legitim',
    arabic1: 'مشروع / مبرر قانونياً أو أخلاقياً',
    german2: 'illegitim',
    arabic2: 'غير مشروع',
    sentences1: [
      { german: 'Legitime Interessen verdienen fairen Ausgleich.', arabic: 'تستحق المصالح المشروعة توازناً عادلاً.' },
      { german: 'Die Forderung erscheint durchaus legitim.', arabic: 'يبدو المطلب مشروعاً تماماً.' },
      { german: 'Legitime Verfahren sichern Akzeptanz.', arabic: 'تضمن الإجراءات المشروعة القبول.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Schritt legitim?',
      questionArabic: 'هل هذه الخطوة مشروعة؟',
      answerGerman: 'Nein, die Juristen halten ihn für illegitim.',
      answerArabic: 'لا، يعتبرها القانونيون غير مشروعة.'
    },
    sentences2: [
      { german: 'Illegitime Eingriffe untergraben das Vertrauen.', arabic: 'تقوّض التدخلات غير المشروعة الثقة.' },
      { german: 'Eine illegitime Praxis wird untersagt.', arabic: 'تُحظر الممارسة غير المشروعة.' },
      { german: 'Illegitime Ansprüche finden keine Stütze.', arabic: 'لا تجد المطالب غير المشروعة سنداً.' }
    ],
    question2: {
      questionGerman: 'Gilt das Verfahren als illegitim?',
      questionArabic: 'هل يُعد الإجراء غير مشروع؟',
      answerGerman: 'Nein, durch Beschluss wurde es legitim.',
      answerArabic: 'لا، بالقرار أصبح مشروعاً.'
    }
  },
  {
    id: 566,
    level: 'C2',
    german1: 'linear',
    arabic1: 'خطي / متدرج باستقامة',
    german2: 'rekursiv',
    arabic2: 'تكراري / عائد على ذاته',
    sentences1: [
      { german: 'Lineare Modelle sind einfach zu deuten.', arabic: 'يسهل تفسير النماذج الخطية.' },
      { german: 'Der Verlauf blieb nicht linear.', arabic: 'لم يبقَ المسار خطياً.' },
      { german: 'Lineare Planung übersieht Rückkopplungen.', arabic: 'يغفل التخطيط الخطي التغذية الراجعة.' }
    ],
    question1: {
      questionGerman: 'Läuft der Prozess linear ab?',
      questionArabic: 'هل تسير العملية خطياً؟',
      answerGerman: 'Nein, sie ist rekursiv angelegt.',
      answerArabic: 'لا، صُممت بصورة تكرارية.'
    },
    sentences2: [
      { german: 'Rekursive Abläufe nutzen frühere Ergebnisse.', arabic: 'تستخدم العمليات التكرارية النتائج السابقة.' },
      { german: 'Die Funktion ruft sich rekursiv auf.', arabic: 'تستدعي الدالة نفسها تكرارياً.' },
      { german: 'Rekursive Schleifen verlangen Abbruchbedingungen.', arabic: 'تتطلب الحلقات التكرارية شروط توقف.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Schleife rekursiv?',
      questionArabic: 'هل تبقى الحلقة تكرارية؟',
      answerGerman: 'Nein, sie wird linear umgeschrieben.',
      answerArabic: 'لا، يُعاد كتابتها بشكل خطي.'
    }
  },
  {
    id: 567,
    level: 'C2',
    german1: 'lukrativ',
    arabic1: 'مربح / مجزٍ مالياً',
    german2: 'defizitär',
    arabic2: 'خاسر / يعاني عجزاً',
    sentences1: [
      { german: 'Lukrativ wirkt das Geschäft nur langfristig.', arabic: 'يبدو العمل مربحاً على المدى البعيد فقط.' },
      { german: 'Ein lukrativer Auftrag stärkt das Budget.', arabic: 'يقوّي العقد المجزي الميزانية.' },
      { german: 'Lukrativere Wege sind selten risikofrei.', arabic: 'نادراً ما تخلو المسارات الأكثر ربحية من المخاطر.' }
    ],
    question1: {
      questionGerman: 'Ist die Sparte bereits lukrativ?',
      questionArabic: 'هل القطاع مربح بالفعل؟',
      answerGerman: 'Nein, derzeit ist sie defizitär.',
      answerArabic: 'لا، حالياً يعاني عجزاً.'
    },
    sentences2: [
      { german: 'Defizitäre Zweige belasten den Gesamthaushalt.', arabic: 'تثقل الفروع الخاسرة الميزانية العامة.' },
      { german: 'Der Betrieb blieb zwei Jahre defizitär.', arabic: 'بقي النشاط خاسراً لعامين.' },
      { german: 'Defizitäre Projekte werden neu bewertet.', arabic: 'تُعاد تقييم المشاريع ذات العجز.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Angebot defizitär?',
      questionArabic: 'هل يبقى العرض خاسراً؟',
      answerGerman: 'Nein, nach Umstellung wird es lukrativ.',
      answerArabic: 'لا، بعد التحويل يصبح مربحاً.'
    }
  },
  {
    id: 568,
    level: 'C2',
    german1: 'makellos',
    arabic1: 'لا تشوبه شائبة / متقن تماماً',
    german2: 'fehlerbehaftet',
    arabic2: 'معيب / كثير الأخطاء',
    sentences1: [
      { german: 'Makellose Verarbeitung rechtfertigt den Preis.', arabic: 'يبرر الإتقان الخالي من العيوب السعر.' },
      { german: 'Die Aufnahme klang technisch makellos.', arabic: 'بدا التسجيل خالياً من الشوائب تقنياً.' },
      { german: 'Makellose Bilanz stärkt die Stellung.', arabic: 'يعزز السجل الخالي من العيوب المكانة.' }
    ],
    question1: {
      questionGerman: 'Ist die Übersetzung makellos?',
      questionArabic: 'هل الترجمة خالية من العيوب؟',
      answerGerman: 'Nein, sie ist noch fehlerbehaftet.',
      answerArabic: 'لا، ما زالت مليئة بالأخطاء.'
    },
    sentences2: [
      { german: 'Fehlerbehaftete Dateien lassen sich kaum nutzen.', arabic: 'يصعب استخدام الملفات المعيبة.' },
      { german: 'Der Entwurf blieb fehlerbehaftet.', arabic: 'بقيت المسودة تحوي أخطاء.' },
      { german: 'Fehlerbehaftete Messungen verfälschen Trends.', arabic: 'تحرّف القياسات المعيبة الاتجاهات.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Datensatz fehlerbehaftet?',
      questionArabic: 'هل تبقى البيانات معيبة؟',
      answerGerman: 'Nein, nach Bereinigung ist er makellos.',
      answerArabic: 'لا، بعد التنقية تصبح خالية من العيوب.'
    }
  },
  {
    id: 569,
    level: 'C2',
    german1: 'marginal',
    arabic1: 'هامشي / ضئيل الأثر',
    german2: 'zentral',
    arabic2: 'مركزي / محوري',
    sentences1: [
      { german: 'Marginale Faktoren erklären den Umbruch nicht.', arabic: 'لا تفسر العوامل الهامشية التحول.' },
      { german: 'Die Differenz fiel marginal aus.', arabic: 'جاء الفارق ضئيلاً.' },
      { german: 'Marginale Anpassungen kosten wenig Zeit.', arabic: 'لا تستغرق التعديلات الهامشية وقتاً كثيراً.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Punkt nur marginal?',
      questionArabic: 'هل هذه النقطة هامشية فقط؟',
      answerGerman: 'Nein, sie ist für die These zentral.',
      answerArabic: 'لا، إنها محورية للأطروحة.'
    },
    sentences2: [
      { german: 'Zentrale Begriffe gehören klar definiert.', arabic: 'يجب تعريف المصطلحات المركزية بوضوح.' },
      { german: 'Die Frage bildet den zentralen Kern.', arabic: 'يشكل السؤال الجوهر المحوري.' },
      { german: 'Zentrale Aufgaben genießen Vorrang.', arabic: 'تحظى المهام المركزية بالأولوية.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Aspekt zentral?',
      questionArabic: 'هل يبقى الجانب محورياً؟',
      answerGerman: 'Nein, im Anhang wirkt er marginal.',
      answerArabic: 'لا، في الملحق يبدو هامشياً.'
    }
  },
  {
    id: 570,
    level: 'C2',
    german1: 'monokausal',
    arabic1: 'أحادي السبب',
    german2: 'multikausal',
    arabic2: 'متعدد الأسباب',
    sentences1: [
      { german: 'Monokausale Erklärungen greifen meist zu kurz.', arabic: 'غالباً ما تقصر التفسيرات أحادية السبب.' },
      { german: 'Das Problem lässt sich nicht monokausal deuten.', arabic: 'لا يمكن تأويل المشكلة بسبب واحد.' },
      { german: 'Monokausales Denken vereinfacht stark.', arabic: 'يبسّط التفكير أحادي السبب الأمور بشدة.' }
    ],
    question1: {
      questionGerman: 'Ist die Ursache monokausal?',
      questionArabic: 'هل السبب واحد فقط؟',
      answerGerman: 'Nein, der Verlauf ist multikausal.',
      answerArabic: 'لا، المسار متعدد الأسباب.'
    },
    sentences2: [
      { german: 'Multikausale Analysen wägen mehrere Faktoren ab.', arabic: 'توازن التحليلات متعددة الأسباب عدة عوامل.' },
      { german: 'Krisen entstehen meist multikausal.', arabic: 'تنشأ الأزمات غالباً عن أسباب متعددة.' },
      { german: 'Ein multikausaler Ansatz beugt Irrtümern vor.', arabic: 'يقي النهج متعدد الأسباب من الأخطاء.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Diagnose multikausal?',
      questionArabic: 'هل يبقى التشخيص متعدد الأسباب؟',
      answerGerman: 'Nein, hier reicht ein monokausaler Grund.',
      answerArabic: 'لا، يكفي هنا سبب واحد.'
    }
  },
  {
    id: 571,
    level: 'C2',
    german1: 'monoton',
    arabic1: 'رتيب / ممل الإيقاع',
    german2: 'abwechslungsreich',
    arabic2: 'متنوع / حيوي',
    sentences1: [
      { german: 'Monotone Wiederholung mindert die Aufmerksamkeit.', arabic: 'يقلل التكرار الرتيب من الانتباه.' },
      { german: 'Der Vortrag klang streckenweise monoton.', arabic: 'بدت المحاضرة رتيبة في مواضع.' },
      { german: 'Monotone Arbeit verlangt klare Pausen.', arabic: 'يتطلب العمل الرتيب استراحات واضحة.' }
    ],
    question1: {
      questionGerman: 'Ist der Kursaufbau monoton?',
      questionArabic: 'هل بناء الدورة رتيب؟',
      answerGerman: 'Nein, er ist sehr abwechslungsreich.',
      answerArabic: 'لا، إنه متنوع جداً.'
    },
    sentences2: [
      { german: 'Abwechslungsreiche Übungen fördern das Lernen.', arabic: 'تعزز التمارين المتنوعة التعلم.' },
      { german: 'Der Tagesablauf blieb abwechslungsreich.', arabic: 'بقي إيقاع اليوم متنوعاً.' },
      { german: 'Abwechslungsreiche Formate halten Interesse wach.', arabic: 'تحافظ الصيغ المتنوعة على الاهتمام.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Woche abwechslungsreich?',
      questionArabic: 'هل يبقى الأسبوع متنوعاً؟',
      answerGerman: 'Nein, durch Routine wird sie monoton.',
      answerArabic: 'لا، بالروتين يصبح رتيباً.'
    }
  },
  {
    id: 572,
    level: 'C2',
    german1: 'mutmaßlich',
    arabic1: 'مُفترَض / محتمل الحدوث',
    german2: 'erwiesen',
    arabic2: 'ثابت / مُبرهَن',
    sentences1: [
      { german: 'Die mutmaßliche Ursache wird noch untersucht.', arabic: 'ما زال السبب المفترض قيد التحقيق.' },
      { german: 'Mutmaßliche Täter gelten bis Urteil als unschuldig.', arabic: 'يُعد المتهمون المفترضون أبرياء حتى الحكم.' },
      { german: 'Das mutmaßliche Risiko bleibt hoch.', arabic: 'يظل الخطر المفترض مرتفعاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Zusammenhang nur mutmaßlich?',
      questionArabic: 'هل الصلة مفترضة فقط؟',
      answerGerman: 'Nein, sie gilt inzwischen als erwiesen.',
      answerArabic: 'لا، تُعد الآن ثابتة ومبرهنة.'
    },
    sentences2: [
      { german: 'Erwiesene Tatsachen tragen jede Beweisführung.', arabic: 'تحمل الحقائق الثابتة كل استدلال.' },
      { german: 'Die Wirksamkeit ist klinisch erwiesen.', arabic: 'الفعالية مثبتة سريرياً.' },
      { german: 'Erwiesene Mängel werden sofort abgestellt.', arabic: 'تُعالج العيوب الثابتة فوراً.' }
    ],
    question2: {
      questionGerman: 'Ist der Befund erwiesen?',
      questionArabic: 'هل النتيجة ثابتة؟',
      answerGerman: 'Noch nicht, er ist vorerst mutmaßlich.',
      answerArabic: 'ليس بعد، إنها مفترضة حالياً.'
    }
  },
  {
    id: 573,
    level: 'C2',
    german1: 'nichtssagend',
    arabic1: 'خاوٍ من المعنى / باهت',
    german2: 'aussagekräftig',
    arabic2: 'معبّر / غني بالدلالة',
    sentences1: [
      { german: 'Nichtssagende Floskeln ersetzen keine Antwort.', arabic: 'لا تغني العبارات الجوفاء عن الإجابة.' },
      { german: 'Der Kommentar blieb nichtssagend.', arabic: 'ظل التعليق باهتاً بلا معنى.' },
      { german: 'Nichtssagende Zahlen helfen bei Planung kaum.', arabic: 'لا تفيد الأرقام الخالية من الدلالة في التخطيط.' }
    ],
    question1: {
      questionGerman: 'Wirkt die Kennzahl nichtssagend?',
      questionArabic: 'هل يبدو المؤشر خاوياً من الدلالة؟',
      answerGerman: 'Nein, sie ist äußerst aussagekräftig.',
      answerArabic: 'لا، إنه غني جداً بالدلالة.'
    },
    sentences2: [
      { german: 'Aussagekräftige Grafiken zeigen Trends sofort.', arabic: 'تُظهر الرسوم المعبّرة الاتجاهات فوراً.' },
      { german: 'Eine aussagekräftige Probe reicht aus.', arabic: 'تكفي عينة معبرة.' },
      { german: 'Aussagekräftige Belege überzeugen Fachleute.', arabic: 'تقنع الأدلة الدالة المختصين.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Tabelle aussagekräftig?',
      questionArabic: 'هل يبقى الجدول معبراً؟',
      answerGerman: 'Nein, ohne Bezug wird sie nichtssagend.',
      answerArabic: 'لا، دون مرجع يصبح باهتاً.'
    }
  },
  {
    id: 574,
    level: 'C2',
    german1: 'normativ',
    arabic1: 'معياري / يقرر ما ينبغي',
    german2: 'deskriptiv',
    arabic2: 'وصفي / يرصد ما هو كائن',
    sentences1: [
      { german: 'Normative Aussagen formulieren Maßstäbe.', arabic: 'تصوغ العبارات المعيارية مقاييس.' },
      { german: 'Die Debatte hat einen normativen Kern.', arabic: 'للنقاش جوهر معياري.' },
      { german: 'Normative Ziele verlangen Begründung.', arabic: 'تتطلب الأهداف المعيارية تبريراً.' }
    ],
    question1: {
      questionGerman: 'Ist der Beitrag normativ ausgerichtet?',
      questionArabic: 'هل المساهمة ذات طابع معياري؟',
      answerGerman: 'Nein, sie bleibt strikt deskriptiv.',
      answerArabic: 'لا، تبقى وصفية بصرامة.'
    },
    sentences2: [
      { german: 'Deskriptive Studien bilden den Ist-Zustand ab.', arabic: 'تعكس الدراسات الوصفية الوضع الراهن.' },
      { german: 'Der Abschnitt ist rein deskriptiv.', arabic: 'المقطع وصفي محض.' },
      { german: 'Deskriptive Statistik fasst Daten zusammen.', arabic: 'تلخص الإحصاءات الوصفية البيانات.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Bericht deskriptiv?',
      questionArabic: 'هل يبقى التقرير وصفياً؟',
      answerGerman: 'Nein, im Fazit wird er normativ.',
      answerArabic: 'لا، في الخاتمة يصبح معيارياً.'
    }
  },
  {
    id: 575,
    level: 'C2',
    german1: 'opulent',
    arabic1: 'فخم / باذخ',
    german2: 'spartanisch',
    arabic2: 'متقشف / شديد البساطة',
    sentences1: [
      { german: 'Opulente Ausstattungen steigern die Kosten.', arabic: 'ترفع التجهيزات الفاخرة التكاليف.' },
      { german: 'Die Bühne wirkte fast opulent.', arabic: 'بدا المسرح فخماً للغاية.' },
      { german: 'Ein opulentes Mahl dauerte Stunden.', arabic: 'استغرقت الوليمة الباذخة ساعات.' }
    ],
    question1: {
      questionGerman: 'Ist der Raum opulent eingerichtet?',
      questionArabic: 'هل الغرفة مؤثثة بفخامة؟',
      answerGerman: 'Nein, sie wirkt eher spartanisch.',
      answerArabic: 'لا، تبدو متقشفة نسبياً.'
    },
    sentences2: [
      { german: 'Spartanische Zimmer beschränken sich aufs Nötigste.', arabic: 'تقتصر الغرف المتقشفة على الضروريات.' },
      { german: 'Die Oberfläche blieb bewusst spartanisch.', arabic: 'ظلت الواجهة بسيطة جداً عمداً.' },
      { german: 'Spartanische Mittel verlangen Einfallsreichtum.', arabic: 'تتطلب الموارد المحدودة إبداعاً.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Design spartanisch?',
      questionArabic: 'هل يبقى التصميم متقشفاً؟',
      answerGerman: 'Nein, die neue Version ist opulenter.',
      answerArabic: 'لا، النسخة الجديدة أكثر فخامة.'
    }
  },
  {
    id: 576,
    level: 'C2',
    german1: 'orthodox',
    arabic1: 'تقليدي متشدد / مأثور',
    german2: 'heterodox',
    arabic2: 'مخالف للسائد / غير تقليدي',
    sentences1: [
      { german: 'Orthodoxe Lesarten halten an Traditionen fest.', arabic: 'تتمسك القراءات التقليدية بالموروث.' },
      { german: 'Der Ansatz gilt als orthodox.', arabic: 'يُعد النهج تقليدياً.' },
      { german: 'Orthodoxe Schulen scheuen Brüche.', arabic: 'تتجنب المدارس التقليدية القطيعة.' }
    ],
    question1: {
      questionGerman: 'Ist diese Deutung orthodox?',
      questionArabic: 'هل هذا التأويل تقليدي؟',
      answerGerman: 'Nein, sie gilt als heterodox.',
      answerArabic: 'لا، يُعد مخالفاً للسائد.'
    },
    sentences2: [
      { german: 'Heterodoxe Theorien fordern den Konsens heraus.', arabic: 'تتحدى النظريات غير التقليدية الإجماع.' },
      { german: 'Eine heterodoxe Sicht öffnet Spielräume.', arabic: 'تفتح الرؤية المغايرة مساحات.' },
      { german: 'Heterodoxe Modelle stoßen zunächst auf Skepsis.', arabic: 'تصطدم النماذج المغايرة بتشكك في البداية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Schule heterodox?',
      questionArabic: 'هل تبقى المدرسة غير تقليدية؟',
      answerGerman: 'Nein, mit der Zeit wird sie orthodox.',
      answerArabic: 'لا، مع الوقت تصبح تقليدية.'
    }
  },
  {
    id: 577,
    level: 'C2',
    german1: 'paradox',
    arabic1: 'متناقض ظاهرياً / مفارق',
    german2: 'folgerichtig',
    arabic2: 'منطقي متسق / تالٍ بالضرورة',
    sentences1: [
      { german: 'Der Effekt wirkt zunächst paradox.', arabic: 'يبدو الأثر متناقضاً ظاهرياً في البداية.' },
      { german: 'Paradoxe Befunde wecken Forschungsinteresse.', arabic: 'تثير النتائج المفارقة اهتمام الباحثين.' },
      { german: 'Die Lage ist durchaus paradox.', arabic: 'الوضع مفارق تماماً.' }
    ],
    question1: {
      questionGerman: 'Erscheint das Ergebnis paradox?',
      questionArabic: 'هل تبدو النتيجة مفارقة؟',
      answerGerman: 'Nein, es ist völlig folgerichtig.',
      answerArabic: 'لا، إنها منطقية تماماً.'
    },
    sentences2: [
      { german: 'Folgerichtige Schritte ergeben ein Gesamtbild.', arabic: 'تشكل الخطوات المتسقة صورة كلية.' },
      { german: 'Die Konsequenz ist folgerichtig.', arabic: 'النتيجة منطقية ومتسقة.' },
      { german: 'Folgerichtiges Handeln schafft Berechenbarkeit.', arabic: 'يخلق التصرف المتسق قابلية للتنبؤ.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Folge folgerichtig?',
      questionArabic: 'هل تبقى النتيجة منطقية؟',
      answerGerman: 'Nein, unter anderen Bedingungen wirkt sie paradox.',
      answerArabic: 'لا، تحت ظروف أخرى تبدو مفارقة.'
    }
  },
  {
    id: 578,
    level: 'C2',
    german1: 'partiell',
    arabic1: 'جزئي',
    german2: 'total',
    arabic2: 'كلي / شامل بالكامل',
    sentences1: [
      { german: 'Partielle Erfolge rechtfertigen den Fortgang.', arabic: 'تبرر النجاحات الجزئية الاستمرار.' },
      { german: 'Die Sperrung gilt nur partiell.', arabic: 'يسري الإغلاق جزئياً فقط.' },
      { german: 'Partielle Ausfälle fangen Reserven ab.', arabic: 'تمتص الاحتياطيات الأعطال الجزئية.' }
    ],
    question1: {
      questionGerman: 'Ist die Änderung nur partiell?',
      questionArabic: 'هل التعديل جزئي فقط؟',
      answerGerman: 'Nein, der Umbau ist total.',
      answerArabic: 'لا، إعادة الهيكلة شاملة كلياً.'
    },
    sentences2: [
      { german: 'Totale Stillstände treffen ganze Betriebe.', arabic: 'تؤثر التوقفات الكلية في مؤسسات كاملة.' },
      { german: 'Der Ausfall war kurzzeitig total.', arabic: 'كان العطل كلياً لفترة وجيزة.' },
      { german: 'Totale Abschottung hemmt Austausch.', arabic: 'يعيق الانغلاق التام التبادل.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Verlust total?',
      questionArabic: 'هل تبقى الخسارة كلية؟',
      answerGerman: 'Nein, er ist nur partiell.',
      answerArabic: 'لا، إنها جزئية فقط.'
    }
  },
  {
    id: 579,
    level: 'C2',
    german1: 'penetrant',
    arabic1: 'حاد نافذ / مزعج الإلحاح',
    german2: 'dezent',
    arabic2: 'هادئ / غير مزعج',
    sentences1: [
      { german: 'Penetrante Werbung schreckt viele Nutzer ab.', arabic: 'تنفر الإعلانات المزعجة كثيراً من المستخدمين.' },
      { german: 'Der Geruch wirkte ziemlich penetrant.', arabic: 'بدت الرائحة نفاذة ومزعجة جداً.' },
      { german: 'Penetrante Hinweise stören die Konzentration.', arabic: 'تشوش التنبيهات الملحة على التركيز.' }
    ],
    question1: {
      questionGerman: 'Ist der Hinweis tonlich penetrant?',
      questionArabic: 'هل التنبيه مزعج الصوت؟',
      answerGerman: 'Nein, er bleibt angenehm dezent.',
      answerArabic: 'لا، يبقى هادئاً ولطيفاً.'
    },
    sentences2: [
      { german: 'Dezente Farben wirken im Alltag ruhig.', arabic: 'تبدو الألوان الهادئة مريحة يومياً.' },
      { german: 'Ein dezentes Symbol genügt hier.', arabic: 'يكفي رمز هادئ هنا.' },
      { german: 'Dezente Korrekturen wahren den Fluss.', arabic: 'تحافظ التصحيحات اللطيفة على السلاسة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Gestaltung dezent?',
      questionArabic: 'هل يبقى التصميم هادئاً؟',
      answerGerman: 'Nein, zu grelle Farben wirken penetrant.',
      answerArabic: 'لا، الألوان الفاقعة تبدو مزعجة.'
    }
  },
  {
    id: 580,
    level: 'C2',
    german1: 'peripher',
    arabic1: 'هامشي / طرفي',
    german2: 'kernrelevant',
    arabic2: 'متصل بالجوهر / أساسي',
    sentences1: [
      { german: 'Periphere Fragen können später folgen.', arabic: 'يمكن تأجيل الأسئلة الطرفية لاحقاً.' },
      { german: 'Das Problem lag eher peripher.', arabic: 'كانت المشكلة طرفية نسبياً.' },
      { german: 'Periphere Notizen ergänzen das Bild.', arabic: 'تكمل الملاحظات الجانبية الصورة.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Punkt nur peripher?',
      questionArabic: 'هل هذه النقطة طرفية فقط؟',
      answerGerman: 'Nein, er ist absolut kernrelevant.',
      answerArabic: 'لا، إنها متصلة بالجوهر تماماً.'
    },
    sentences2: [
      { german: 'Kernrelevante Daten gehören nach vorn.', arabic: 'مكان البيانات الجوهرية في المقدمة.' },
      { german: 'Die Schnittstelle bleibt kernrelevant.', arabic: 'تظل الواجهة أساسية للنظام.' },
      { german: 'Kernrelevante Risiken werden priorisiert.', arabic: 'تُعطى المخاطر الجوهرية الأولوية.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Modul kernrelevant?',
      questionArabic: 'هل تبقى الوحدة جوهرية؟',
      answerGerman: 'Nein, nach Umbau wirkt sie peripher.',
      answerArabic: 'لا، بعد التعديل تبدو طرفية.'
    }
  },
  {
    id: 581,
    level: 'C2',
    german1: 'persistent',
    arabic1: 'مستمر / ثابت الأثر',
    german2: 'flüchtig',
    arabic2: 'زائل / مؤقت في الذاكرة',
    sentences1: [
      { german: 'Persistente Speicher sichern Daten dauerhaft.', arabic: 'تحفظ الذاكرة الدائمة البيانات باستمرار.' },
      { german: 'Ein persistenter Trend lässt sich messen.', arabic: 'يمكن قياس الاتجاه المستمر.' },
      { german: 'Persistente Muster kehren wieder.', arabic: 'تتكرر الأنماط الثابتة.' }
    ],
    question1: {
      questionGerman: 'Werden die Einstellungen persistent abgelegt?',
      questionArabic: 'هل تُحفظ الإعدادات بشكل دائم؟',
      answerGerman: 'Nein, sie sind nur flüchtig gespeichert.',
      answerArabic: 'لا، تُحفظ مؤقتاً فقط.'
    },
    sentences2: [
      { german: 'Flüchtige Speicher leeren sich beim Neustart.', arabic: 'تُفرغ الذاكرة المؤقتة عند إعادة التشغيل.' },
      { german: 'Der Eindruck blieb flüchtig.', arabic: 'بقي الانطباع عابراً.' },
      { german: 'Flüchtige Fehler sind schwer reproduzierbar.', arabic: 'يصعب إعادة إنتاج الأخطاء العابرة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Zustand flüchtig?',
      questionArabic: 'هل يبقى الوضع مؤقتاً؟',
      answerGerman: 'Nein, über localStorage wird er persistent.',
      answerArabic: 'لا، عبر localStorage يصبح دائماً.'
    }
  },
  {
    id: 582,
    level: 'C2',
    german1: 'pompös',
    arabic1: 'فخم متكلف / طنان',
    german2: 'schlicht',
    arabic2: 'بسيط / متواضع الأسلوب',
    sentences1: [
      { german: 'Pompöse Reden verbergen oft wenig Inhalt.', arabic: 'غالباً ما تخفي الخطب الطنانة مضموناً قليلاً.' },
      { german: 'Der Rahmen wirkte unnötig pompös.', arabic: 'بدا الإطار متكلف الفخامة بلا داعي.' },
      { german: 'Pompöse Gesten wirken schnell überzogen.', arabic: 'تبدو الإيماءات المتكلفة مبالغاً فيها سريعاً.' }
    ],
    question1: {
      questionGerman: 'War der Auftritt pompös?',
      questionArabic: 'هل كان الحضور متكلف الفخامة؟',
      answerGerman: 'Nein, er blieb erfreulich schlicht.',
      answerArabic: 'لا، ظل بسيطاً على نحو مريح.'
    },
    sentences2: [
      { german: 'Schlichte Lösungen lassen sich leicht pflegen.', arabic: 'يسهل صيانة الحلول البسيطة.' },
      { german: 'Ein schlichtes Layout fördert Lesbarkeit.', arabic: 'يعزز التخطيط البسيط قابلية القراءة.' },
      { german: 'Schlichte Worte treffen oft am besten.', arabic: 'تصيب الكلمات البسيطة الهدف غالباً.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Aufmachung schlicht?',
      questionArabic: 'هل يبقى المظهر بسيطاً؟',
      answerGerman: 'Nein, zu viele Effekte machen sie pompös.',
      answerArabic: 'لا، كثرة المؤثرات تجعله متكلفاً.'
    }
  },
  {
    id: 583,
    level: 'C2',
    german1: 'profund',
    arabic1: 'عميق / متبحر',
    german2: 'seicht',
    arabic2: 'ضحل / سطحي المحتوى',
    sentences1: [
      { german: 'Profunde Kenntnisse zeigen sich in Details.', arabic: 'تظهر المعرفة المتعمقة في التفاصيل.' },
      { german: 'Die Studie bietet eine profunde Analyse.', arabic: 'تقدم الدراسة تحليلاً عميقاً.' },
      { german: 'Profundes Verständnis braucht Übung.', arabic: 'يتطلب الفهم العميق ممارسة.' }
    ],
    question1: {
      questionGerman: 'Ist die Darstellung profund?',
      questionArabic: 'هل العرض متعمق؟',
      answerGerman: 'Nein, der Artikel bleibt eher seicht.',
      answerArabic: 'لا، يبقى المقال سطحياً نسبياً.'
    },
    sentences2: [
      { german: 'Seichte Beiträge kratzen nur an der Fläche.', arabic: 'تلامس المقالات الضحلة السطح فقط.' },
      { german: 'Der Film wirkt inhaltlich seicht.', arabic: 'يبدو الفيلم ضحلاً في محتواه.' },
      { german: 'Seichte Antworten genügen selten.', arabic: 'نادراً ما تكفي الإجابات السطحية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Debatte seicht?',
      questionArabic: 'هل يبقى النقاش سطحياً؟',
      answerGerman: 'Nein, mit Fachbeiträgen wird sie profund.',
      answerArabic: 'لا، بالمداخلات المتخصصة يصبح عميقاً.'
    }
  },
  {
    id: 584,
    level: 'C2',
    german1: 'provisorisch',
    arabic1: 'مؤقت / ترقيعي',
    german2: 'dauerhaft',
    arabic2: 'دائم / مستقر',
    sentences1: [
      { german: 'Provisorische Brücken überbrücken Reparaturen.', arabic: 'تسد الجسور المؤقتة فترة الإصلاح.' },
      { german: 'Die Lösung gilt nur provisorisch.', arabic: 'الحل صالح بشكل مؤقت فقط.' },
      { german: 'Provisorische Regeln wecken Unsicherheit.', arabic: 'تثير القواعد المؤقتة عدم اليقين.' }
    ],
    question1: {
      questionGerman: 'Ist der Aufbau nur provisorisch?',
      questionArabic: 'هل البناء مؤقت فقط؟',
      answerGerman: 'Nein, er ist dauerhaft geplant.',
      answerArabic: 'لا، خُطط ليكون دائماً.'
    },
    sentences2: [
      { german: 'Dauerhafte Standards schaffen Ruhe.', arabic: 'تخلق المعايير الدائمة استقراراً.' },
      { german: 'Eine dauerhafte Lösung lohnt den Aufwand.', arabic: 'يستحق الحل الدائم الجهد المبذول.' },
      { german: 'Dauerhafte Fehler erfordern Umbau.', arabic: 'تتطلب الأخطاء الدائمة إعادة هيكلة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Sperre dauerhaft?',
      questionArabic: 'هل يبقى الإغلاق دائماً؟',
      answerGerman: 'Nein, sie ist nur provisorisch.',
      answerArabic: 'لا، إنه مؤقت فقط.'
    }
  },
  {
    id: 585,
    level: 'C2',
    german1: 'redundant',
    arabic1: 'زائد عن الحاجة / مكرر',
    german2: 'essenziell',
    arabic2: 'جوهري / ضروري',
    sentences1: [
      { german: 'Redundante Sätze blähen Texte unnötig auf.', arabic: 'تضخم الجمل المكررة النصوص بلا داعي.' },
      { german: 'Die Datei wurde redundant gespeichert.', arabic: 'حُفظ الملف بشكل مكرر.' },
      { german: 'Redundante Abfragen verlangsamen Systeme.', arabic: 'تبطئ الاستعلامات الزائدة الأنظمة.' }
    ],
    question1: {
      questionGerman: 'Ist diese Zeile redundant?',
      questionArabic: 'هل هذا السطر زائد مكرر؟',
      answerGerman: 'Nein, er ist für den Ablauf essenziell.',
      answerArabic: 'لا، إنه جوهري لسير العمل.'
    },
    sentences2: [
      { german: 'Essenzielle Daten gehören gesichert.', arabic: 'يجب تأمين البيانات الجوهرية.' },
      { german: 'Der Schritt bleibt essenziell.', arabic: 'تظل الخطوة ضرورية.' },
      { german: 'Essenzielle Begriffe klären Zusammenhänge.', arabic: 'توضح المصطلحات الجوهرية الروابط.' }
    ],
    question2: {
      questionGerman: 'Ist die Kopie essenziell?',
      questionArabic: 'هل النسخة ضرورية؟',
      answerGerman: 'Nein, ohne Nutzen wirkt sie redundant.',
      answerArabic: 'لا، دون فائدة تبدو زائدة.'
    }
  },
  {
    id: 586,
    level: 'C2',
    german1: 'relevant',
    arabic1: 'ذي صلة / مهم للموضوع',
    german2: 'irrelevant',
    arabic2: 'غير ذي صلة',
    sentences1: [
      { german: 'Relevante Quellen stützen das Argument.', arabic: 'تدعم المصادر ذات الصلة الحجة.' },
      { german: 'Der Hinweis ist äußerst relevant.', arabic: 'الملاحظة مهمة جداً للموضوع.' },
      { german: 'Relevante Daten filtern Rauschen heraus.', arabic: 'تصفي البيانات المهمة الضوضاء.' }
    ],
    question1: {
      questionGerman: 'Ist dieser Befund relevant?',
      questionArabic: 'هل هذه النتيجة ذات صلة؟',
      answerGerman: 'Nein, für den Fall ist er irrelevant.',
      answerArabic: 'لا، غير ذات صلة بالحالة.'
    },
    sentences2: [
      { german: 'Irrelevante Angaben kosten Aufmerksamkeit.', arabic: 'تستنزف البيانات غير المهمة الانتباه.' },
      { german: 'Das Detail erschien irrelevant.', arabic: 'بدا التفصيل غير ذي صلة.' },
      { german: 'Irrelevante Fragen lassen sich auslassen.', arabic: 'يمكن تجاوز الأسئلة غير المتصلة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Punkt irrelevant?',
      questionArabic: 'هل يبقى البند غير ذي صلة؟',
      answerGerman: 'Nein, im zweiten Teil wird er relevant.',
      answerArabic: 'لا، في الجزء الثاني يصبح مهماً.'
    }
  },
  {
    id: 587,
    level: 'C2',
    german1: 'renitent',
    arabic1: 'عنيد / متمرد على التوجيه',
    german2: 'fügsam',
    arabic2: 'مطيع / لين الانقياد',
    sentences1: [
      { german: 'Renitentes Verhalten erschwert die Abstimmung.', arabic: 'يصعّب السلوك العنيد التنسيق.' },
      { german: 'Der Zeuge blieb renitent.', arabic: 'بقي الشاهد معانداً.' },
      { german: 'Renitente Haltungen verlangsamen Prozesse.', arabic: 'تبطئ المواقف المتمردة العمليات.' }
    ],
    question1: {
      questionGerman: 'War die Gruppe fügsam?',
      questionArabic: 'هل كانت المجموعة مطيعة؟',
      answerGerman: 'Nein, sie zeigte sich renitent.',
      answerArabic: 'لا، أبدت عناداً.'
    },
    sentences2: [
      { german: 'Fügsame Mitarbeiter hinterfragen selten.', arabic: 'نادراً ما يسائل الموظفون المطيعون.' },
      { german: 'Das Tier blieb erstaunlich fügsam.', arabic: 'بقي الحيوان مطيعاً بشكل مدهش.' },
      { german: 'Fügsame Zustimmung prüft Risiken kaum.', arabic: 'لا تكاد الموافقة المطلقة تفحص المخاطر.' }
    ],
    question2: {
      questionGerman: 'Bleibt er renitent?',
      questionArabic: 'هل يبقى معانداً؟',
      answerGerman: 'Nein, nach dem Gespräch wird er fügsam.',
      answerArabic: 'لا، بعد الحديث يصبح ليناً.'
    }
  },
  {
    id: 588,
    level: 'C2',
    german1: 'reversibel',
    arabic1: 'قابل للعكس / يمكن التراجع عنه',
    german2: 'irreversibel',
    arabic2: 'لا رجعة فيه',
    sentences1: [
      { german: 'Reversible Änderungen lassen sich rückgängig machen.', arabic: 'يمكن التراجع عن التغييرات القابلة للعكس.' },
      { german: 'Der Prozess bleibt vorerst reversibel.', arabic: 'تبقى العملية قابلة للعكس حالياً.' },
      { german: 'Reversible Schritte senken das Risiko.', arabic: 'تخفض الخطوات القابلة للتراجع المخاطر.' }
    ],
    question1: {
      questionGerman: 'Ist die Löschung reversibel?',
      questionArabic: 'هل يمكن التراجع عن الحذف؟',
      answerGerman: 'Nein, sie ist leider irreversibel.',
      answerArabic: 'لا، للأسف لا رجعة فيه.'
    },
    sentences2: [
      { german: 'Irreversible Schäden verlangen höchste Vorsicht.', arabic: 'تتطلب الأضرار غير القابلة للإصلاح أقصى حذر.' },
      { german: 'Der Eingriff erwies sich als irreversibel.', arabic: 'اتضح أن التدخل لا رجعة فيه.' },
      { german: 'Irreversible Entscheidungen brauchen Prüfung.', arabic: 'تحتاج القرارات النهائية إلى فحص.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Fehler irreversibel?',
      questionArabic: 'هل يبقى الخطأ نهائياً؟',
      answerGerman: 'Nein, dank Backup ist er reversibel.',
      answerArabic: 'لا، بفضل النسخ الاحتياطي يمكن عكسه.'
    }
  },
  {
    id: 589,
    level: 'C2',
    german1: 'rigid',
    arabic1: 'متزمت / شديد الصرامة',
    german2: 'kulant',
    arabic2: 'متسامح / مرن التعامل',
    sentences1: [
      { german: 'Rigide Fristen lassen wenig Spielraum.', arabic: 'تترك المواعيد الصارمة هامشاً ضيقاً.' },
      { german: 'Eine rigide Auslegung wirkt oft hart.', arabic: 'يبدو التفسير المتزمت قاسياً غالباً.' },
      { german: 'Rigide Regeln erschweren Ausnahmen.', arabic: 'تصعّب القواعد المتزمتة الاستثناءات.' }
    ],
    question1: {
      questionGerman: 'Ist die Regelung rigid?',
      questionArabic: 'هل التنظيم متشدد؟',
      answerGerman: 'Nein, der Anbieter zeigt sich kulant.',
      answerArabic: 'لا، يبدي المزود مرونة وتسامحاً.'
    },
    sentences2: [
      { german: 'Kulante Lösungen stärken die Kundenbindung.', arabic: 'تعزز الحلول المرنة ولاء العملاء.' },
      { german: 'Die Frist wurde kulant verlängert.', arabic: 'مُدّد الموعد بتسامح.' },
      { german: 'Kulantes Verhalten entschärft Konflikte.', arabic: 'يخفف السلوك المرن النزاعات.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Verfahren kulant?',
      questionArabic: 'هل يبقى الإجراء مرناً؟',
      answerGerman: 'Nein, bei Missbrauch wird es rigid.',
      answerArabic: 'لا، عند إساءة الاستخدام يصبح صارماً.'
    }
  },
  {
    id: 590,
    level: 'C2',
    german1: 'sachlich',
    arabic1: 'موضوعي / رصين',
    german2: 'emotional',
    arabic2: 'عاطفي / انفعالي',
    sentences1: [
      { german: 'Sachliche Debatten führen schneller zu Lösungen.', arabic: 'تقود النقاشات الموضوعية إلى حلول أسرع.' },
      { german: 'Der Ton blieb angenehm sachlich.', arabic: 'ظلت النبرة موضوعية ومريحة.' },
      { german: 'Sachliche Kritik nimmt nichts persönlich.', arabic: 'لا يأخذ النقد الموضوعي الأمور بشكل شخصي.' }
    ],
    question1: {
      questionGerman: 'Verlief das Gespräch sachlich?',
      questionArabic: 'هل سار الحوار بموضوعية؟',
      answerGerman: 'Nein, es wurde zunehmend emotional.',
      answerArabic: 'لا، أصبح انفعالياً بشكل متزايد.'
    },
    sentences2: [
      { german: 'Emotionale Reaktionen verstellen oft Fakten.', arabic: 'غالباً ما تحجب ردود الفعل العاطفية الحقائق.' },
      { german: 'Die Rede klang stark emotional.', arabic: 'بدا الخطاب عاطفياً بشدة.' },
      { german: 'Emotionale Spannungen verlangen Pausen.', arabic: 'تتطلب التوترات الانفعالية استراحات.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Streit emotional?',
      questionArabic: 'هل يبقى الخلاف انفعالياً؟',
      answerGerman: 'Nein, er kehrt auf eine sachliche Ebene zurück.',
      answerArabic: 'لا، يعود إلى مستوى موضوعي.'
    }
  },
  {
    id: 591,
    level: 'C2',
    german1: 'schlüssig',
    arabic1: 'مبرهن / محكم التسلسل',
    german2: 'unstimmig',
    arabic2: 'غير متسق / متنافر',
    sentences1: [
      { german: 'Ein schlüssiger Aufbau überzeugt Leser sofort.', arabic: 'يقنع البناء المحكم القراء فوراً.' },
      { german: 'Die Kette bleibt logisch schlüssig.', arabic: 'تبقى السلسلة محكمة منطقياً.' },
      { german: 'Schlüssige Indizien stützen die These.', arabic: 'تدعم القرائن المتماسكة الأطروحة.' }
    ],
    question1: {
      questionGerman: 'Wirkt der Zeitplan schlüssig?',
      questionArabic: 'هل يبدو الجدول الزمني متماسكاً؟',
      answerGerman: 'Nein, zwei Termine sind unstimmig.',
      answerArabic: 'لا، موعدان غير متسقين.'
    },
    sentences2: [
      { german: 'Unstimmige Zahlen wecken Zweifel.', arabic: 'تثير الأرقام المتنافرة الشكوك.' },
      { german: 'Der Entwurf blieb stellenweise unstimmig.', arabic: 'ظلت المسودة غير متسقة في مواضع.' },
      { german: 'Unstimmige Angaben müssen geklärt werden.', arabic: 'يجب توضيح البيانات غير المتسقة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Bericht unstimmig?',
      questionArabic: 'هل يبقى التقرير متنافراً؟',
      answerGerman: 'Nein, nach Korrektur ist er schlüssig.',
      answerArabic: 'لا، بعد التصحيح يصبح محكماً.'
    }
  },
  {
    id: 592,
    level: 'C2',
    german1: 'selektiv',
    arabic1: 'انتقائي',
    german2: 'pauschal',
    arabic2: 'شامل بلا تمييز',
    sentences1: [
      { german: 'Selektive Wahrnehmung blendet Gegenbeispiele aus.', arabic: 'يحجب الإدراك الانتقائي الأمثلة المضادة.' },
      { german: 'Die Auswahl erfolgte bewusst selektiv.', arabic: 'تم الاختيار بصورة انتقائية عمداً.' },
      { german: 'Selektive Förderung setzt Schwerpunkte.', arabic: 'يضع الدعم الانتقائي أولويات.' }
    ],
    question1: {
      questionGerman: 'Wird der Filter selektiv eingesetzt?',
      questionArabic: 'هل يُستخدم الفلتر بشكل انتقائي؟',
      answerGerman: 'Nein, er greift momentan pauschal.',
      answerArabic: 'لا، يعمل حالياً بشكل شامل بلا تمييز.'
    },
    sentences2: [
      { german: 'Pauschale Regeln treffen auch Ausnahmen.', arabic: 'تطال القواعد التعميمية حتى الاستثناءات.' },
      { german: 'Das Urteil fiel zu pauschal aus.', arabic: 'جاء الحكم تعميمياً أكثر من اللازم.' },
      { german: 'Pauschale Kürzungen schaden Kernbereichen.', arabic: 'تضر التخفيضات الإجمالية بالمجالات الأساسية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Maßnahme pauschal?',
      questionArabic: 'هل يبقى الإجراء تعميمياً؟',
      answerGerman: 'Nein, sie wird selektiv verfeinert.',
      answerArabic: 'لا، يُصقل بشكل انتقائي.'
    }
  },
  {
    id: 593,
    level: 'C2',
    german1: 'seriös',
    arabic1: 'رصين / موثوق المهنية',
    german2: 'unseriös',
    arabic2: 'مشبوه / غير جاد',
    sentences1: [
      { german: 'Seriöse Medien prüfen Angaben doppelt.', arabic: 'تتحقق الوسائل الرصينة من البيانات مرتين.' },
      { german: 'Das Angebot wirkt durchweg seriös.', arabic: 'يبدو العرض موثوقاً تماماً.' },
      { german: 'Seriöse Partner kommunizieren offen.', arabic: 'يتواصل الشركاء الجادون بصراحة.' }
    ],
    question1: {
      questionGerman: 'Ist diese Quelle seriös?',
      questionArabic: 'هل هذا المصدر موثوق؟',
      answerGerman: 'Nein, der Auftritt wirkt unseriös.',
      answerArabic: 'لا، المظهر يبدو غير جاد.'
    },
    sentences2: [
      { german: 'Unseriöse Versprechen wecken sofort Skepsis.', arabic: 'تثير الوعود المشبوهة التشكك فوراً.' },
      { german: 'Die Berechnung schien unseriös.', arabic: 'بدا الحساب غير جاد.' },
      { german: 'Unseriöse Anzeigen gehören gemeldet.', arabic: 'يجب الإبلاغ عن الإعلانات المشبوهة.' }
    ],
    question2: {
      questionGerman: 'Wirkt der Kontakt unseriös?',
      questionArabic: 'هل يبدو جهة الاتصال مشبوهة؟',
      answerGerman: 'Nein, die Referenzen sind seriös.',
      answerArabic: 'لا، التزكيات رصينة وموثوقة.'
    }
  },
  {
    id: 594,
    level: 'C2',
    german1: 'signifikant',
    arabic1: 'دالّ إحصائياً / ملموس جداً',
    german2: 'unerheblich',
    arabic2: 'ضئيل / لا يُعتدّ به',
    sentences1: [
      { german: 'Der Anstieg ist statistisch signifikant.', arabic: 'الارتفاع دالّ إحصائياً.' },
      { german: 'Signifikante Unterschiede prägen das Ergebnis.', arabic: 'تطبع الفروق الملموسة النتيجة.' },
      { german: 'Die Methode brachte signifikante Vorteile.', arabic: 'جلب المنهج مزايا ملموسة.' }
    ],
    question1: {
      questionGerman: 'Ist der Effekt signifikant?',
      questionArabic: 'هل الأثر دالّ وملموس؟',
      answerGerman: 'Nein, die Abweichung ist unerheblich.',
      answerArabic: 'لا، الانحراف لا يُعتدّ به.'
    },
    sentences2: [
      { german: 'Unerhebliche Fehler lassen sich vernachlässigen.', arabic: 'يمكن تجاهل الأخطاء الضئيلة.' },
      { german: 'Der Zeitverlust blieb unerheblich.', arabic: 'بقي ضياع الوقت غير مؤثر.' },
      { german: 'Unerhebliche Reste werden verworfen.', arabic: 'تُهمل البقايا غير المؤثرة.' }
    ],
    question2: {
      questionGerman: 'Ist der Unterschied unerheblich?',
      questionArabic: 'هل الفرق ضئيل غير مؤثر؟',
      answerGerman: 'Nein, er ist im Test signifikant.',
      answerArabic: 'لا، إنه دالّ في الاختبار.'
    }
  },
  {
    id: 595,
    level: 'C2',
    german1: 'sukzessive',
    arabic1: 'تدريجي / متعاقب الخطوات',
    german2: 'abrupt',
    arabic2: 'مفاجئ / حاد التوقف',
    sentences1: [
      { german: 'Sukzessive Anpassungen schonen die Teams.', arabic: 'تريح التعديلات التدريجية الفرق.' },
      { german: 'Der Umbau erfolgt sukzessive.', arabic: 'تتم إعادة الهيكلة تدريجياً.' },
      { german: 'Sukzessive Fortschritte summieren sich.', arabic: 'تتراكم الخطوات التدريجية.' }
    ],
    question1: {
      questionGerman: 'Erfolgt der Wechsel sukzessive?',
      questionArabic: 'هل يتم التحول تدريجياً؟',
      answerGerman: 'Nein, der Schnitt fiel abrupt aus.',
      answerArabic: 'لا، جاء القطع مفاجئاً.'
    },
    sentences2: [
      { german: 'Abrupte Stopps belasten die Abläufe.', arabic: 'تثقل التوقفات المفاجئة سير العمل.' },
      { german: 'Das Gespräch endete abrupt.', arabic: 'انتهى الحوار بشكل مفاجئ.' },
      { german: 'Abrupte Wendungen irritieren Beteiligte.', arabic: 'تربك التحولات المفاجئة المشاركين.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Übergang abrupt?',
      questionArabic: 'هل يبقى الانتقال مفاجئاً؟',
      answerGerman: 'Nein, er wird sukzessive geglättet.',
      answerArabic: 'لا، يُسوى تدريجياً.'
    }
  },
  {
    id: 596,
    level: 'C2',
    german1: 'synthetisch',
    arabic1: 'تركيبي / اصطناعي',
    german2: 'natürlich',
    arabic2: 'طبيعي',
    sentences1: [
      { german: 'Synthetische Daten ergänzen fehlende Fälle.', arabic: 'تكمل البيانات الاصطناعية الحالات الناقصة.' },
      { german: 'Der Stoff wirkt rein synthetisch.', arabic: 'تبدو المادة اصطناعية خالصة.' },
      { german: 'Synthetische Tests simulieren Extremwerte.', arabic: 'تحاكي الاختبارات الاصطناعية القيم القصوى.' }
    ],
    question1: {
      questionGerman: 'Ist die Probe synthetisch erzeugt?',
      questionArabic: 'هل العينة مصنعة اصطناعياً؟',
      answerGerman: 'Nein, sie stammt aus natürlicher Quelle.',
      answerArabic: 'لا، مأخوذة من مصدر طبيعي.'
    },
    sentences2: [
      { german: 'Natürliche Abläufe variieren leicht.', arabic: 'تتنوع المسارات الطبيعية قليلاً.' },
      { german: 'Der Klang wirkt angenehm natürlich.', arabic: 'يبدو الصوت طبيعياً ومريحاً.' },
      { german: 'Natürliche Grenzen bestimmen das Wachstum.', arabic: 'تحدد الحدود الطبيعية النمو.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Text natürlich formuliert?',
      questionArabic: 'هل يبقى النص مصوغاً بشكل طبيعي؟',
      answerGerman: 'Nein, zu steife Muster wirken synthetisch.',
      answerArabic: 'لا، القوالب الجامدة تبدو مصطنعة.'
    }
  },
  {
    id: 597,
    level: 'C2',
    german1: 'triftig',
    arabic1: 'وجيه / مقنع قانونياً أو منطقياً',
    german2: 'nichtig',
    arabic2: 'باطل / واهٍ بلا قيمة',
    sentences1: [
      { german: 'Triftige Gründe rechtfertigen eine Fristverlängerung.', arabic: 'تبرر الأسباب الوجيهة تمديد المهلة.' },
      { german: 'Die Absage hatte triftige Ursachen.', arabic: 'كان للاعتذار أسباب وجيهة.' },
      { german: 'Ohne triftigen Anlass bleibt die Regel bestehen.', arabic: 'دون مسوغ وجيه تبقى القاعدة سارية.' }
    ],
    question1: {
      questionGerman: 'Liegt ein triftiger Grund vor?',
      questionArabic: 'هل يوجد سبب وجيه؟',
      answerGerman: 'Nein, der Vorwand ist nichtig.',
      answerArabic: 'لا، الذريعة واهية باطلة.'
    },
    sentences2: [
      { german: 'Nichtige Klauseln entfalten keine Wirkung.', arabic: 'لا تُرتب البنود الباطلة أي أثر.' },
      { german: 'Der Vertrag wurde für nichtig erklärt.', arabic: 'أُعلن العقد باطلاً.' },
      { german: 'Nichtige Streitigkeiten binden Energie.', arabic: 'تستنزف الخلافات التافهة الطاقة.' }
    ],
    question2: {
      questionGerman: 'Ist der Einwand nichtig?',
      questionArabic: 'هل الاعتراض باطل؟',
      answerGerman: 'Nein, er ist durchaus triftig.',
      answerArabic: 'لا، إنه وجيه تماماً.'
    }
  },
  {
    id: 598,
    level: 'C2',
    german1: 'unabdingbar',
    arabic1: 'لا مفر منه / شرط حتمي',
    german2: 'verzichtbar',
    arabic2: 'يمكن التخلي عنه',
    sentences1: [
      { german: 'Unabdingbare Standards gelten ohne Ausnahme.', arabic: 'تسري المعايير الحتمية دون استثناء.' },
      { german: 'Ehrliche Kommunikation bleibt unabdingbar.', arabic: 'يظل التواصل الصادق شرطاً أساسياً.' },
      { german: 'Unabdingbare Vorarbeiten sichern den Start.', arabic: 'تؤمّن التجهيزات الحتمية الانطلاق.' }
    ],
    question1: {
      questionGerman: 'Ist die Unterschrift unabdingbar?',
      questionArabic: 'هل التوقيع لا مفر منه؟',
      answerGerman: 'Nein, in diesem Schritt verzichtbar.',
      answerArabic: 'لا، يمكن التخلي عنه في هذه الخطوة.'
    },
    sentences2: [
      { german: 'Verzichtbare Extras erhöhen nur Komplexität.', arabic: 'لا تزيد الإضافات الزائدة سوى التعقيد.' },
      { german: 'Dieser Zusatz erwies sich als verzichtbar.', arabic: 'اتضح أن هذه الإضافة غير ضرورية.' },
      { german: 'Verzichtbare Termine schaffen Luft im Kalender.', arabic: 'يوفر حذف المواعيد غير الضرورية مساحة في التقويم.' }
    ],
    question2: {
      questionGerman: 'Ist die Prüfung verzichtbar?',
      questionArabic: 'هل يمكن التخلي عن الفحص؟',
      answerGerman: 'Nein, sie ist unabdingbar.',
      answerArabic: 'لا، إنه حتمي لا مفر منه.'
    }
  },
  {
    id: 599,
    level: 'C2',
    german1: 'unverblümt',
    arabic1: 'صريح دون مواربة',
    german2: 'verklausuliert',
    arabic2: 'ملتوٍ / مثقل بالتحفظات',
    sentences1: [
      { german: 'Unverblümte Kritik trifft zwar hart, klärt aber.', arabic: 'النقد الصريح مؤلم لكنه يوضّح الأمور.' },
      { german: 'Sie nannte den Fehler unverblümt.', arabic: 'ذكرت الخطأ دون مواربة.' },
      { german: 'Unverblümte Worte vermeiden Illusionen.', arabic: 'تمنع الكلمات المباشرة الأوهام.' }
    ],
    question1: {
      questionGerman: 'War die Botschaft unverblümt?',
      questionArabic: 'هل كانت الرسالة صريحة دون مواربة؟',
      answerGerman: 'Nein, sie klang sehr verklausuliert.',
      answerArabic: 'لا، بدت ملتوية مثقلة بالتحفظات.'
    },
    sentences2: [
      { german: 'Verklausulierte Zusagen lassen viele Hintertüren.', arabic: 'تترك الوعود الملتوية مخارج كثيرة.' },
      { german: 'Die Antwort blieb bewusst verklausuliert.', arabic: 'ظلت الإجابة غامضة ملتوية عمداً.' },
      { german: 'Verklausulierte Texte erschweren Verständnis.', arabic: 'تصعّب النصوص المعقدة الملتوية الفهم.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Antwort verklausuliert?',
      questionArabic: 'هل تبقى الإجابة ملتوية؟',
      answerGerman: 'Nein, im Gespräch wird sie unverblümt.',
      answerArabic: 'لا، في الحديث تصبح صريحة تماماً.'
    }
  },
  {
    id: 600,
    level: 'C2',
    german1: 'valid',
    arabic1: 'سليم المنهج / صالح القياس',
    german2: 'invalid',
    arabic2: 'غير صالح / باطل القياس',
    sentences1: [
      { german: 'Valide Messungen bilden den Sachverhalt ab.', arabic: 'تعكس القياسات الصالحة الواقع بدقة.' },
      { german: 'Der Befund gilt als methodisch valide.', arabic: 'تُعد النتيجة سليمة منهجياً.' },
      { german: 'Valide Kriterien sichern faire Vergleiche.', arabic: 'تضمن المعايير السليمة مقارنات عادلة.' }
    ],
    question1: {
      questionGerman: 'Ist die Stichprobe valide?',
      questionArabic: 'هل العينة صالحة منهجياً؟',
      answerGerman: 'Nein, durch Verzerrung ist sie invalid.',
      answerArabic: 'لا، بسبب التحيز أصبحت غير صالحة.'
    },
    sentences2: [
      { german: 'Invalide Eingaben fängt das Formular sofort ab.', arabic: 'تلتقط الاستمارة المدخلات غير الصالحة فوراً.' },
      { german: 'Der Link wurde inzwischen invalid.', arabic: 'أصبح الرابط غير صالح الآن.' },
      { german: 'Invalide Codes lösen eine Fehlermeldung aus.', arabic: 'تثير الرموز غير الصالحة رسالة خطأ.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Nachweis invalid?',
      questionArabic: 'هل يبقى الدليل غير صالح؟',
      answerGerman: 'Nein, mit neuen Daten wird er valide.',
      answerArabic: 'لا، ببيانات جديدة يصبح صالحاً.'
    }
  },
  {
    id: 601,
    level: 'C2',
    german1: 'ambivalent',
    arabic1: 'مزدوج الدلالة / متضارب',
    german2: 'eindeutig',
    arabic2: 'قاطع / لا لبس فيه',
    sentences1: [
      { german: 'Die Wirkung des Entwurfs blieb ambivalent.', arabic: 'بقي أثر المسودة مزدوج الدلالة.' },
      { german: 'Ambivalente Befunde erschweren ein schnelles Urteil.', arabic: 'تصعّب النتائج المتضاربة إصدار حكم سريع.' },
      { german: 'Ambivalente Gefühle begleiten oft große Umbrüche.', arabic: 'غالباً ما ترافق المشاعر المزدوجة التحولات الكبرى.' }
    ],
    question1: {
      questionGerman: 'Ist die Bewertung ambivalent?',
      questionArabic: 'هل التقييم مزدوج الدلالة؟',
      answerGerman: 'Nein, das Ergebnis ist eindeutig.',
      answerArabic: 'لا، النتيجة قاطعة.'
    },
    sentences2: [
      { german: 'Eindeutige Grenzen schützen vor Missverständnissen.', arabic: 'تحمي الحدود الواضحة من سوء الفهم.' },
      { german: 'Die Klausel formuliert den Anspruch eindeutig.', arabic: 'يصوغ البند الاستحقاق بوضوح لا لبس فيه.' },
      { german: 'Eindeutige Signale erleichtern die Abstimmung.', arabic: 'تسهل الإشارات القاطعة التنسيق.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Lage eindeutig?',
      questionArabic: 'هل يبقى الوضع واضحاً لا لبس فيه؟',
      answerGerman: 'Nein, bei Ausnahmen wird sie ambivalent.',
      answerArabic: 'لا، عند الاستثناءات يصبح مزدوجاً.'
    }
  },
  {
    id: 602,
    level: 'C2',
    german1: 'arbiträr',
    arabic1: 'تعسفي / اعتباطي',
    german2: 'systematisch',
    arabic2: 'منهجي / منظم',
    sentences1: [
      { german: 'Arbiträre Kriterien untergraben das Vertrauen.', arabic: 'تقوّض المعايير التعسفية الثقة.' },
      { german: 'Die Auswahl wirkte auf viele arbiträr.', arabic: 'بدا الاختيار اعتباطياً لكثيرين.' },
      { german: 'Arbiträre Grenzen lassen sich schwer begründen.', arabic: 'يصعب تبرير الحدود التعسفية.' }
    ],
    question1: {
      questionGerman: 'Erfolgte die Einteilung arbiträr?',
      questionArabic: 'هل تم التقسيم بشكل تعسفي؟',
      answerGerman: 'Nein, sie folgt einem systematischen Raster.',
      answerArabic: 'لا، يتبع شبكة منهجية.'
    },
    sentences2: [
      { german: 'Systematische Tests decken Randfälle auf.', arabic: 'تكشف الاختبارات المنهجية الحالات الحدية.' },
      { german: 'Eine systematische Archivierung spart Zeit.', arabic: 'توفر الأرشفة المنهجية الوقت.' },
      { german: 'Systematische Vergleiche sichern Objektivität.', arabic: 'تضمن المقارنات المنهجية الموضوعية.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Prüfung systematisch?',
      questionArabic: 'هل تبقى المراجعة منهجية؟',
      answerGerman: 'Nein, unter Zeitdruck wird sie arbiträr.',
      answerArabic: 'لا، تحت ضغط الوقت تصبح اعتباطية.'
    }
  },
  {
    id: 603,
    level: 'C2',
    german1: 'doktrinär',
    arabic1: 'عقائدي جامد',
    german2: 'offen',
    arabic2: 'منفتح / قابل للمراجعة',
    sentences1: [
      { german: 'Doktrinäre Positionen blockieren Kompromisse.', arabic: 'تعرقل المواقف العقائدية التسويات.' },
      { german: 'Der Ton wirkte unnötig doktrinär.', arabic: 'بدت النبرة جامدة عقائدياً بلا داعي.' },
      { german: 'Doktrinäre Vorgaben ignorieren Praxisdaten.', arabic: 'تتجاهل الإملاءات الجامدة بيانات الواقع.' }
    ],
    question1: {
      questionGerman: 'Ist die Debatte doktrinär?',
      questionArabic: 'هل النقاش عقائدي جامد؟',
      answerGerman: 'Nein, das Gremium zeigt sich offen.',
      answerArabic: 'لا، تبدي الهيئة انفتاحاً.'
    },
    sentences2: [
      { german: 'Offene Verfahren fördern neue Ideen.', arabic: 'تحفز الإجراءات المنفتحة أفكاراً جديدة.' },
      { german: 'Ein offener Austausch klärt Vorbehalte.', arabic: 'يوضح الحوار المنفتح التحفظات.' },
      { german: 'Offene Schnittstellen erleichtern Integration.', arabic: 'تسهل الواجهات المفتوحة التكامل.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Runde offen?',
      questionArabic: 'هل تبقى الجلسة منفتحة؟',
      answerGerman: 'Nein, bei Dogmen kippt sie ins Doktrinäre.',
      answerArabic: 'لا، عند التمسك بالجمود تميل للتعصب.'
    }
  },
  {
    id: 604,
    level: 'C2',
    german1: 'eklektisch',
    arabic1: 'انتقائي المزج من مدارس متعددة',
    german2: 'einheitlich',
    arabic2: 'موحّد / متجانس الشكل',
    sentences1: [
      { german: 'Eklektische Ansätze verbinden verschiedene Schulen.', arabic: 'تجمع المقاربات الانتقائية بين مدارس متعددة.' },
      { german: 'Die Auswahl wirkte bewusst eklektisch.', arabic: 'بدا الاختيار انتقائياً عن قصد.' },
      { german: 'Eklektische Sammlungen brauchen klaren Rahmen.', arabic: 'تحتاج المجموعات المتنوعة إلى إطار واضح.' }
    ],
    question1: {
      questionGerman: 'Ist der Stil einheitlich?',
      questionArabic: 'هل الأسلوب موحّد؟',
      answerGerman: 'Nein, er ist eklektisch zusammengesetzt.',
      answerArabic: 'لا، مركب بشكل انتقائي.'
    },
    sentences2: [
      { german: 'Einheitliche Standards vereinfachen Wartung.', arabic: 'تبسط المعايير الموحدة الصيانة.' },
      { german: 'Der Aufbau blieb durchweg einheitlich.', arabic: 'ظل البناء موحداً بالكامل.' },
      { german: 'Einheitliche Begriffe vermeiden Reibung.', arabic: 'تتجنب المصطلحات الموحدة الاحتكاك.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Struktur einheitlich?',
      questionArabic: 'هل تبقى البنية موحدة؟',
      answerGerman: 'Nein, durch Zitate wird sie eklektisch.',
      answerArabic: 'لا، بالاقتباسات تصبح انتقائية.'
    }
  },
  {
    id: 605,
    level: 'C2',
    german1: 'figürlich',
    arabic1: 'مجازي / تصويري',
    german2: 'wörtlich',
    arabic2: 'حرفي',
    sentences1: [
      { german: 'Figürliche Wendungen prägen literarische Texte.', arabic: 'تطبع التعبيرات المجازية النصوص الأدبية.' },
      { german: 'Der Begriff ist hier figürlich gemeint.', arabic: 'المصطلح مقصود هنا بمعنى مجازي.' },
      { german: 'Figürliche Bilder verdichten den Sinn.', arabic: 'تكثف الصور المجازية المعنى.' }
    ],
    question1: {
      questionGerman: 'Ist die Aussage wörtlich zu nehmen?',
      questionArabic: 'هل يُؤخذ القول حرفياً؟',
      answerGerman: 'Nein, sie ist figürlich zu verstehen.',
      answerArabic: 'لا، يُفهم مجازياً.'
    },
    sentences2: [
      { german: 'Wörtliche Übersetzungen klingen oft fremd.', arabic: 'غالباً ما تبدو الترجمات الحرفية غريبة.' },
      { german: 'Der Gesetzestext gilt wörtlich.', arabic: 'يسري نص القانون حرفياً.' },
      { german: 'Wörtliche Zitate erfordern genaue Angabe.', arabic: 'تتطلب الاقتباسات الحرفية إسناداً دقيقاً.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Deutung wörtlich?',
      questionArabic: 'هل يبقى التأويل حرفياً؟',
      answerGerman: 'Nein, im Kontext wirkt sie figürlich.',
      answerArabic: 'لا، في السياق يبدو مجازياً.'
    }
  },
  {
    id: 606,
    level: 'C2',
    german1: 'hermetisch',
    arabic1: 'مغلق بإحكام / مستعصٍ على الخارج',
    german2: 'durchlässig',
    arabic2: 'منفذ / قابل للاختراق',
    sentences1: [
      { german: 'Hermetische Systeme verhindern äußere Eingriffe.', arabic: 'تمنع الأنظمة المغلقة بإحكام التدخل الخارجي.' },
      { german: 'Die Argumentation wirkte hermetisch.', arabic: 'بدا الحجاج مغلقاً على ذاته.' },
      { german: 'Hermetische Zirkel erschweren Zugang.', arabic: 'تصعّب الدوائر المغلقة الوصول.' }
    ],
    question1: {
      questionGerman: 'Ist das Modell hermetisch?',
      questionArabic: 'هل النموذج مغلق بإحكام؟',
      answerGerman: 'Nein, die Grenzen sind durchlässig.',
      answerArabic: 'لا، الحدود منفذة.'
    },
    sentences2: [
      { german: 'Durchlässige Strukturen fördern Austausch.', arabic: 'تعزز الهياكل المنفذة التبادل.' },
      { german: 'Die Schicht blieb durchlässig.', arabic: 'ظلت الطبقة قابلة للنفاذ.' },
      { german: 'Durchlässige Übergänge erleichtern Wechsel.', arabic: 'تسهل المراحل الانتقالية المرنة التحول.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Rahmen durchlässig?',
      questionArabic: 'هل يبقى الإطار منفذاً؟',
      answerGerman: 'Nein, nach Sperrung wird er hermetisch.',
      answerArabic: 'لا، بعد الإغلاق يصبح محكماً.'
    }
  },
  {
    id: 607,
    level: 'C2',
    german1: 'kursorisch',
    arabic1: 'عابر سريع / استعراضي',
    german2: 'eingehend',
    arabic2: 'متعمق / مستفيض',
    sentences1: [
      { german: 'Eine kursorische Durchsicht genügt für den Anfang.', arabic: 'تكفي نظرة استعراضية سريعة للبداية.' },
      { german: 'Der Text wurde nur kursorisch geprüft.', arabic: 'فُحص النص بشكل سريع فقط.' },
      { german: 'Kursorische Hinweise ersetzen keine Analyse.', arabic: 'لا تغني الإشارات العابرة عن التحليل.' }
    ],
    question1: {
      questionGerman: 'War die Prüfung kursorisch?',
      questionArabic: 'هل كانت المراجعة سريعة؟',
      answerGerman: 'Nein, die Kommission prüfte eingehend.',
      answerArabic: 'لا، راجعت اللجنة باستفاضة.'
    },
    sentences2: [
      { german: 'Eingehende Studien klären Ursachen.', arabic: 'توضح الدراسات المستفيضة الأسباب.' },
      { german: 'Eine eingehende Beratung schafft Klarheit.', arabic: 'تخلق الاستشارة المتعمقة وضوحاً.' },
      { german: 'Eingehende Tests sichern Qualität.', arabic: 'تضمن الاختبارات المتعمقة الجودة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Bewertung eingehend?',
      questionArabic: 'هل يبقى التقييم مستفيضاً؟',
      answerGerman: 'Nein, bei Routine wird sie kursorisch.',
      answerArabic: 'لا، في الروتين يصبح سريعاً.'
    }
  },
  {
    id: 608,
    level: 'C2',
    german1: 'lapidar',
    arabic1: 'موجز جاف / مقتضب جداً',
    german2: 'ausführlich',
    arabic2: 'مفصل / وافٍ',
    sentences1: [
      { german: 'Der Hinweis lautete lapidar: abgelehnt.', arabic: 'جاء التنبيه مقتضباً: مرفوض.' },
      { german: 'Lapidare Antworten lassen Fragen offen.', arabic: 'تترك الإجابات المقتضبة أسئلة مفتوحة.' },
      { german: 'Sein Eintrag blieb lapidar.', arabic: 'ظل قيده شديد الإيجاز.' }
    ],
    question1: {
      questionGerman: 'Ist die Begründung lapidar?',
      questionArabic: 'هل التبرير مقتضب جداً؟',
      answerGerman: 'Nein, der Bericht ist ausführlich.',
      answerArabic: 'لا، التقرير مفصل.'
    },
    sentences2: [
      { german: 'Ausführliche Belege stützen das Fazit.', arabic: 'تدعم الأدلة المفصلة الخلاصة.' },
      { german: 'Eine ausführliche Einleitung hilft Einsteigern.', arabic: 'تساعد المقدمة الوافية المبتدئين.' },
      { german: 'Ausführliche Antworten vermeiden Rückfragen.', arabic: 'تتجنب الإجابات المفصلة كثرة الاستفسار.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Erläuterung ausführlich?',
      questionArabic: 'هل يبقى الشرح مفصلاً؟',
      answerGerman: 'Nein, im Anhang wird sie lapidar.',
      answerArabic: 'لا، في الملحق يصبح مقتضباً.'
    }
  },
  {
    id: 609,
    level: 'C2',
    german1: 'marginalisierend',
    arabic1: 'مهمِّش / مقصٍ للهامش',
    german2: 'integrierend',
    arabic2: 'دامج / جامع',
    sentences1: [
      { german: 'Marginalisierende Praktiken verengen Teilhabe.', arabic: 'تضيّق الممارسات المهمِّشة المشاركة.' },
      { german: 'Die Formulierung wirkte marginalisierend.', arabic: 'بدت الصياغة ذات أثر إقصائي.' },
      { german: 'Marginalisierende Muster sind zu benennen.', arabic: 'يجب تسمية الأنماط المهمِّشة.' }
    ],
    question1: {
      questionGerman: 'Wirkt der Ansatz marginalisierend?',
      questionArabic: 'هل يبدو النهج مهمِّشاً؟',
      answerGerman: 'Nein, das Konzept ist integrierend.',
      answerArabic: 'لا، المفهوم دامج.'
    },
    sentences2: [
      { german: 'Integrierende Modelle stärken Zusammenhalt.', arabic: 'تعزز النماذج الدامجة التماسك.' },
      { german: 'Eine integrierende Politik öffnet Zugänge.', arabic: 'تفتح السياسة الدامجة المنافذ.' },
      { german: 'Integrierende Maßnahmen mindern Brüche.', arabic: 'تخفف الإجراءات الدامجة الانقسامات.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Strategie integrierend?',
      questionArabic: 'هل تبقى الاستراتيجية دامجة؟',
      answerGerman: 'Nein, bei Ausschluss wird sie marginalisierend.',
      answerArabic: 'لا، عند الإقصاء تصبح مهمِّشة.'
    }
  },
  {
    id: 610,
    level: 'C2',
    german1: 'reaktionär',
    arabic1: 'رجعي مناهض للتغيير',
    german2: 'emanzipatorisch',
    arabic2: 'تحرري / دافع للتمكين',
    sentences1: [
      { german: 'Reaktionäre Impulse richten sich gegen Wandel.', arabic: 'تناهض الدوافع الرجعية التحول.' },
      { german: 'Die Forderung galt als reaktionär.', arabic: 'عُد المطلب رجعياً.' },
      { german: 'Reaktionäre Kräfte blockieren Reformen.', arabic: 'تعرقل القوى الرجعية الإصلاحات.' }
    ],
    question1: {
      questionGerman: 'Ist der Vorschlag reaktionär?',
      questionArabic: 'هل المقترح رجعي؟',
      answerGerman: 'Nein, er wirkt emanzipatorisch.',
      answerArabic: 'لا، يبدو تحررياً.'
    },
    sentences2: [
      { german: 'Emanzipatorische Ideen erweitern Spielräume.', arabic: 'توسع الأفكار التحررية هوامش الحركة.' },
      { german: 'Die Bewegung verfolgte emanzipatorische Ziele.', arabic: 'تبنت الحركة أهدافاً تحررية.' },
      { german: 'Emanzipatorische Bildung stärkt Selbstbestimmung.', arabic: 'يقوي التعليم التحرري تقرير المصير.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Strömung emanzipatorisch?',
      questionArabic: 'هل يبقى التيار تحررياً؟',
      answerGerman: 'Nein, in der Rückwendung wird sie reaktionär.',
      answerArabic: 'لا، بالارتداد يصبح رجعياً.'
    }
  },
  {
    id: 611,
    level: 'C2',
    german1: 'restriktiv',
    arabic1: 'تقييدي / صارم القيود',
    german2: 'permissiv',
    arabic2: 'متساهل / واسع السماح',
    sentences1: [
      { german: 'Restriktive Vorgaben bremsen Experimente.', arabic: 'تبطئ الضوابط التقييدية التجارب.' },
      { german: 'Die Richtlinie gilt als restriktiv.', arabic: 'تُعد اللائحة تقييدية.' },
      { german: 'Restriktive Zugänge schützen sensible Daten.', arabic: 'تحمي الصلاحيات المقيدة البيانات الحساسة.' }
    ],
    question1: {
      questionGerman: 'Ist die Regelung restriktiv?',
      questionArabic: 'هل التنظيم تقييدي؟',
      answerGerman: 'Nein, sie ist eher permissiv.',
      answerArabic: 'لا، يميل للتساهل.'
    },
    sentences2: [
      { german: 'Permissive Regeln lassen viele Freiheiten.', arabic: 'تتيح القواعد المتساهلة حريات واسعة.' },
      { german: 'Ein permissives Umfeld senkt Hürden.', arabic: 'تخفض البيئة المتساهلة العوائق.' },
      { german: 'Permissive Standards erschweren Kontrolle.', arabic: 'تصعّب المعايير المتساهلة الرقابة.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Rahmen permissiv?',
      questionArabic: 'هل يبقى الإطار متساهلاً؟',
      answerGerman: 'Nein, bei Risiken wird er restriktiv.',
      answerArabic: 'لا، عند المخاطر يصبح تقييدياً.'
    }
  },
  {
    id: 612,
    level: 'C2',
    german1: 'retrospektiv',
    arabic1: 'استعادي / بأثر رجعي للنظر',
    german2: 'prospektiv',
    arabic2: 'استشرافي / متطلع للمستقبل',
    sentences1: [
      { german: 'Retrospektive Analysen deuten vergangene Krisen.', arabic: 'تفسر التحليلات الاستعادية الأزمات الماضية.' },
      { german: 'Der Blick fällt hier retrospektiv aus.', arabic: 'تأتي النظرة هنا استعادية.' },
      { german: 'Retrospektive Daten zeigen Langzeitmuster.', arabic: 'تُظهر البيانات الاستعادية أنماطاً طويلة المدى.' }
    ],
    question1: {
      questionGerman: 'Ist die Studie retrospektiv angelegt?',
      questionArabic: 'هل صُممت الدراسة استعادياً؟',
      answerGerman: 'Nein, sie ist prospektiv ausgerichtet.',
      answerArabic: 'لا، تتجه استشرافياً.'
    },
    sentences2: [
      { german: 'Prospektive Modelle schätzen Risiken ab.', arabic: 'تقدر النماذج الاستشرافية المخاطر.' },
      { german: 'Eine prospektive Planung schafft Puffer.', arabic: 'يخلق التخطيط الاستشرافي هوامش أمان.' },
      { german: 'Prospektive Studien begleiten Verläufe.', arabic: 'تواكب الدراسات الاستشرافية المسارات.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Auswertung prospektiv?',
      questionArabic: 'هل يبقى التقييم استشرافياً؟',
      answerGerman: 'Nein, im Rückblick wird sie retrospektiv.',
      answerArabic: 'لا، في الاسترجاع يصبح استعادياً.'
    }
  },
  {
    id: 613,
    level: 'C2',
    german1: 'rudimentär',
    arabic1: 'أولي غير مكتمل',
    german2: 'ausdifferenziert',
    arabic2: 'متمايز متطور التفاصيل',
    sentences1: [
      { german: 'Rudimentäre Entwürfe zeigen nur Umrisse.', arabic: 'تُظهر المسودات الأولية الخطوط العريضة فقط.' },
      { german: 'Die Schnittstelle blieb rudimentär.', arabic: 'ظلت الواجهة بدائية.' },
      { german: 'Rudimentäre Kenntnisse reichen kaum.', arabic: 'لا تكاد تكفي المعارف الأولية.' }
    ],
    question1: {
      questionGerman: 'Ist das System noch rudimentär?',
      questionArabic: 'هل النظام ما زال بدائياً؟',
      answerGerman: 'Nein, es ist stark ausdifferenziert.',
      answerArabic: 'لا، أصبح متمايزاً ومتطوراً.'
    },
    sentences2: [
      { german: 'Ausdifferenzierte Rollen klären Zuständigkeiten.', arabic: 'توضح الأدوار المتمايزة الاختصاصات.' },
      { german: 'Eine ausdifferenzierte Skala misst fein.', arabic: 'يقيس المقياس المتطور بدقة.' },
      { german: 'Ausdifferenzierte Regeln passen zu Vielfalt.', arabic: 'تلائم القواعد المتمايزة التنوع.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Gliederung ausdifferenziert?',
      questionArabic: 'هل يبقى التقسيم متطوراً؟',
      answerGerman: 'Nein, bei Kürzung wird sie rudimentär.',
      answerArabic: 'لا، عند الاختصار يصبح أولياً.'
    }
  },
  {
    id: 614,
    level: 'C2',
    german1: 'solide',
    arabic1: 'متين رصين',
    german2: 'marode',
    arabic2: 'متهالك / متداعٍ',
    sentences1: [
      { german: 'Solide Grundlagen tragen lange Projekte.', arabic: 'تحمل الأسس المتينة المشاريع الطويلة.' },
      { german: 'Die Finanzierung wirkt solide.', arabic: 'يبدو التمويل رصيناً.' },
      { german: 'Solide Arbeit schafft Glaubwürdigkeit.', arabic: 'يخلق العمل المتين المصداقية.' }
    ],
    question1: {
      questionGerman: 'Ist die Infrastruktur solide?',
      questionArabic: 'هل البنية التحتية متينة؟',
      answerGerman: 'Nein, Teile sind inzwischen marode.',
      answerArabic: 'لا، أجزاء أصبحت متهالكة.'
    },
    sentences2: [
      { german: 'Marode Leitungen verursachen Ausfälle.', arabic: 'تسبب التمديدات المتهالكة أعطالاً.' },
      { german: 'Der Bestand gilt als marode.', arabic: 'يُعد الرصيد متداعياً.' },
      { german: 'Marode Strukturen brauchen Sanierung.', arabic: 'تحتاج الهياكل المتهالكة إلى تأهيل.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Zustand marode?',
      questionArabic: 'هل يبقى الوضع متهالكاً؟',
      answerGerman: 'Nein, nach Sanierung ist er solide.',
      answerArabic: 'لا، بعد التأهيل يصبح متيناً.'
    }
  },
  {
    id: 615,
    level: 'C2',
    german1: 'souverän',
    arabic1: 'متمكن واثق القيادة',
    german2: 'überfordert',
    arabic2: 'مثقل عاجز عن الاستيعاب',
    sentences1: [
      { german: 'Souveräne Moderation beruhigt Konflikte.', arabic: 'تهدئ الإدارة المتمكنة النزاعات.' },
      { german: 'Sie löste die Frage souverän.', arabic: 'حسمت المسألة باقتدار.' },
      { german: 'Souveräne Teams reagieren gelassen.', arabic: 'تستجيب الفرق المتمكنة بهدوء.' }
    ],
    question1: {
      questionGerman: 'Wirkt die Leitung souverän?',
      questionArabic: 'هل تبدو القيادة متمكنة؟',
      answerGerman: 'Nein, sie ist zeitweise überfordert.',
      answerArabic: 'لا، تبدو مثقلة في بعض الفترات.'
    },
    sentences2: [
      { german: 'Überforderte Systeme verlangsamen Antworten.', arabic: 'تبطئ الأنظمة المثقلة الاستجابات.' },
      { german: 'Viele Nutzer fühlten sich überfordert.', arabic: 'شعر كثير من المستخدمين بالإرهاق.' },
      { german: 'Überforderte Abläufe erhöhen Fehler.', arabic: 'ترفع المسارات المثقلة الأخطاء.' }
    ],
    question2: {
      questionGerman: 'Bleibt das Team überfordert?',
      questionArabic: 'هل يبقى الفريق مثقلاً؟',
      answerGerman: 'Nein, mit Klarheit agiert es souverän.',
      answerArabic: 'لا، بالوضوح يتصرف باقتدار.'
    }
  },
  {
    id: 616,
    level: 'C2',
    german1: 'supponiert',
    arabic1: 'مفترض ضمناً',
    german2: 'ausgewiesen',
    arabic2: 'مصرّح به رسمياً',
    sentences1: [
      { german: 'Supponierte Motive lassen sich schwer belegen.', arabic: 'يصعب إثبات الدوافع المفترضة.' },
      { german: 'Die Annahme blieb supponiert.', arabic: 'ظلت الفرضية مفترضة فقط.' },
      { german: 'Supponierte Ziele verzerren Kritik.', arabic: 'تشوّه الأهداف المفترضة النقد.' }
    ],
    question1: {
      questionGerman: 'Ist der Wert nur supponiert?',
      questionArabic: 'هل القيمة مفترضة فقط؟',
      answerGerman: 'Nein, sie ist offiziell ausgewiesen.',
      answerArabic: 'لا، معلنة رسمياً.'
    },
    sentences2: [
      { german: 'Ausgewiesene Kosten sind transparent.', arabic: 'التكاليف المعلنة شفافة.' },
      { german: 'Der Betrag ist klar ausgewiesen.', arabic: 'المبلغ موضح بوضوح.' },
      { german: 'Ausgewiesene Risiken werden geprüft.', arabic: 'تُفحص المخاطر المعلنة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Angabe ausgewiesen?',
      questionArabic: 'هل يبقى البيان معلناً؟',
      answerGerman: 'Nein, ohne Beleg wirkt sie supponiert.',
      answerArabic: 'لا، دون دليل يبدو مفترضاً.'
    }
  },
  {
    id: 617,
    level: 'C2',
    german1: 'tautologisch',
    arabic1: 'تحصيلي مكرر المعنى',
    german2: 'informativ',
    arabic2: 'إخباري غني بالمعلومة',
    sentences1: [
      { german: 'Tautologische Sätze liefern keinen Mehrwert.', arabic: 'لا تقدم الجمل التكرارية قيمة مضافة.' },
      { german: 'Die Definition klang tautologisch.', arabic: 'بدا التعريف تكرارياً.' },
      { german: 'Tautologische Formeln klären nichts.', arabic: 'لا توضح الصيغ التكرارية شيئاً.' }
    ],
    question1: {
      questionGerman: 'Ist der Satz tautologisch?',
      questionArabic: 'هل الجملة تكرارية المعنى؟',
      answerGerman: 'Nein, die Erklärung ist informativ.',
      answerArabic: 'لا، الشرح غني بالمعلومة.'
    },
    sentences2: [
      { german: 'Informative Übersichten sparen Lesezeit.', arabic: 'توفر الملخصات الغنية وقت القراءة.' },
      { german: 'Der Beitrag blieb sachlich informativ.', arabic: 'بقي الإسهام مفيداً وموضوعياً.' },
      { german: 'Informative Beispiele stützen Regeln.', arabic: 'تدعم الأمثلة المفيدة القواعد.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Abschnitt informativ?',
      questionArabic: 'هل يبقى المقطع غنياً بالمعلومة؟',
      answerGerman: 'Nein, bei Wiederholung wird er tautologisch.',
      answerArabic: 'لا، بالتكرار يصبح تحصيل حاصل.'
    }
  },
  {
    id: 618,
    level: 'C2',
    german1: 'unverbindlich',
    arabic1: 'غير ملزم',
    german2: 'rechtsverbindlich',
    arabic2: 'ملزم قانوناً',
    sentences1: [
      { german: 'Unverbindliche Entwürfe dienen der Orientierung.', arabic: 'تخدم المسودات غير الملزمة الاسترشاد.' },
      { german: 'Die Auskunft war unverbindlich.', arabic: 'كانت الإفادة غير ملزمة.' },
      { german: 'Unverbindliche Notizen ändern nichts.', arabic: 'لا تغير الملاحظات غير الملزمة شيئاً.' }
    ],
    question1: {
      questionGerman: 'Ist die Zusage unverbindlich?',
      questionArabic: 'هل التعهد غير ملزم؟',
      answerGerman: 'Nein, der Vertrag ist rechtsverbindlich.',
      answerArabic: 'لا، العقد ملزم قانوناً.'
    },
    sentences2: [
      { german: 'Rechtsverbindliche Fristen erfordern Schriftform.', arabic: 'تتطلب المواعيد الملزمة قانوناً صيغة خطية.' },
      { german: 'Die Entscheidung gilt rechtsverbindlich.', arabic: 'يسري القرار بإلزام قانوني.' },
      { german: 'Rechtsverbindliche Texte sind exakt zu prüfen.', arabic: 'يجب فحص النصوص الملزمة بدقة.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Klausel rechtsverbindlich?',
      questionArabic: 'هل يبقى البند ملزماً قانوناً؟',
      answerGerman: 'Nein, nach Aufhebung wird sie unverbindlich.',
      answerArabic: 'لا، بعد الإلغاء يصبح غير ملزم.'
    }
  },
  {
    id: 619,
    level: 'C2',
    german1: 'verbindend',
    arabic1: 'جامع / رابط',
    german2: 'spaltend',
    arabic2: 'مفرِّق / مثير للانقسام',
    sentences1: [
      { german: 'Verbindende Ziele stärken Kooperation.', arabic: 'تعزز الأهداف الجامعة التعاون.' },
      { german: 'Der Ton wirkte verbindend.', arabic: 'بدت النبرة جامعة.' },
      { german: 'Verbindende Werte tragen Gemeinschaften.', arabic: 'تحمل القيم الجامعة المجتمعات.' }
    ],
    question1: {
      questionGerman: 'Wirkt die Botschaft verbindend?',
      questionArabic: 'هل تبدو الرسالة جامعة؟',
      answerGerman: 'Nein, die Rhetorik ist spaltend.',
      answerArabic: 'لا، الخطاب مفرِّق.'
    },
    sentences2: [
      { german: 'Spaltende Parolen erschweren Ausgleich.', arabic: 'تصعّب الشعارات المفرِّقة التسوية.' },
      { german: 'Die Debatte verlief spaltend.', arabic: 'سار النقاش بشكل مثير للانقسام.' },
      { german: 'Spaltende Muster schwächen Teams.', arabic: 'تضعف الأنماط المفرِّقة الفرق.' }
    ],
    question2: {
      questionGerman: 'Bleibt der Kurs spaltend?',
      questionArabic: 'هل يبقى المسار مفرِّقاً؟',
      answerGerman: 'Nein, durch Dialog wird er verbindend.',
      answerArabic: 'لا، بالحوار يصبح جامعاً.'
    }
  },
  {
    id: 620,
    level: 'C2',
    german1: 'zwingend',
    arabic1: 'حتمي الاستنتاج',
    german2: 'beliebig',
    arabic2: 'عشوائي / غير مقيّد',
    sentences1: [
      { german: 'Zwingende Logik lässt kaum Zweifel.', arabic: 'لا يترك المنطق الحتمي مجالاً للشك.' },
      { german: 'Der Schluss folgt zwingend.', arabic: 'تترتب النتيجة حتماً.' },
      { german: 'Zwingende Gründe sichern die Ausnahme.', arabic: 'تؤمّن الأسباب الحتمية الاستثناء.' }
    ],
    question1: {
      questionGerman: 'Ist die Folge zwingend?',
      questionArabic: 'هل النتيجة حتمية؟',
      answerGerman: 'Nein, die Auswahl bleibt beliebig.',
      answerArabic: 'لا، الاختيار يظل غير مقيّد.'
    },
    sentences2: [
      { german: 'Beliebige Beispiele schwächen den Beweis.', arabic: 'تضعف الأمثلة العشوائية البرهان.' },
      { german: 'Die Reihenfolge war beliebig.', arabic: 'كان الترتيب غير مقيّد.' },
      { german: 'Beliebige Kriterien führen zu Streit.', arabic: 'تؤدي المعايير العشوائية إلى الخلاف.' }
    ],
    question2: {
      questionGerman: 'Bleibt die Wahl beliebig?',
      questionArabic: 'هل يبقى الاختيار غير مقيّد؟',
      answerGerman: 'Nein, nach Vorgabe wird sie zwingend.',
      answerArabic: 'لا، وفق الضابط يصبح حتمياً.'
    }
  }
];

const stripArticle = (word = '') => word.replace(/^(der|die|das)\s+/i, '').trim();

const renderHighlightedGerman = (sentence, targetWord, color) => {
  const clean = stripArticle(targetWord);
  if (!clean) return sentence;
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = sentence.split(regex);

  return parts.map((part, i) =>
    part.toLowerCase() === clean.toLowerCase() ? (
      <span key={i} style={{ color, fontWeight: 'bold' }}>
        {part}
      </span>
    ) : (
      <span key={i} style={{ color: '#ffffff' }}>
        {part}
      </span>
    )
  );
};

export const stylesCss = `
  .page-shell {
    width: 100%;
    max-width: 100%;
    padding: 15px 12px 44px 12px;
    box-sizing: border-box;
    overflow-x: clip;
  }
  .page-title {
    text-align: center;
    font-size: clamp(1.25rem, 4.8vw, 1.6rem);
    font-weight: bold;
    margin: 0 0 18px 0;
    color: inherit;
    line-height: 1.35;
  }
  .search-container {
    display: flex;
    justify-content: center;
    margin-bottom: 16px;
    width: 100%;
  }
  .search-input {
    width: 100%;
    max-width: 450px;
    padding: 10px 14px;
    border-radius: 20px;
    border: 1px solid currentColor;
    background: transparent;
    color: inherit;
    font-size: 16px;
    outline: none;
    box-sizing: border-box;
    direction: rtl;
  }
  .stats-bar {
    text-align: center;
    font-size: 0.85rem;
    opacity: 0.85;
    margin-bottom: 20px;
    font-weight: bold;
  }
  .cards-container {
    display: flex;
    flex-direction: column;
    gap: 32px;
    align-items: center;
    width: 100%;
    padding-top: 10px;
  }
  .vocab-card {
    position: relative;
    width: 100%;
    max-width: 450px;
    min-width: 0;
    border: 2px solid currentColor;
    border-radius: 30px 6px;
    padding: 20px 14px 30px 14px;
    display: flex;
    flex-direction: column;
    color: inherit;
    background: transparent;
    box-sizing: border-box;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    transition: border-color 0.2s ease;
  }
  .vocab-card.is-open {
    border-color: #00bfff;
  }
  .words-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    gap: 10px;
    min-width: 0;
  }
  .word-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    flex: 1 1 0;
    min-width: 0;
  }
  .german-word {
    font-size: clamp(0.95rem, 3.8vw, 1.15rem);
    font-weight: bold;
    direction: ltr;
    overflow-wrap: anywhere;
    word-break: break-word;
    line-height: 1.25;
  }
  .arabic-word {
    font-size: clamp(0.82rem, 3.2vw, 0.95rem);
    font-weight: bold;
    margin-top: 3px;
    opacity: 0.92;
    overflow-wrap: anywhere;
    line-height: 1.3;
  }
  .item-number {
    position: absolute;
    top: -10px;
    left: 16px;
    min-width: 28px;
    padding: 0 6px;
    height: 20px;
    border-radius: 999px;
    background-color: #ef4444;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.65rem;
    font-weight: bold;
    z-index: 2;
    box-sizing: border-box;
  }
  .level-badge {
    position: absolute;
    top: -10px;
    right: 16px;
    padding: 0 8px;
    height: 20px;
    border-radius: 10px;
    background-color: #8b5cf6;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.65rem;
    font-weight: bold;
    z-index: 2;
  }
  .audio-icon {
    position: absolute;
    top: -11px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 1.05rem;
    z-index: 2;
    pointer-events: none;
  }
  .vs-divider {
    font-weight: bold;
    color: #888;
    font-size: 0.88rem;
    align-self: center;
    flex-shrink: 0;
  }
  .border-toggle-btn {
    position: absolute;
    bottom: -14px;
    left: 50%;
    transform: translateX(-50%);
    padding: 5px 18px;
    border-radius: 999px;
    border: none;
    color: #fff;
    font-size: 0.82rem;
    font-weight: bold;
    cursor: pointer;
    z-index: 3;
    white-space: nowrap;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
    -webkit-tap-highlight-color: transparent;
  }
  .border-toggle-btn.closed {
    background-color: #16a34a;
    border-radius: 30px 6px;
  }
  .border-toggle-btn.open {
    background-color: #ef4444;
  }
  .sentences-panel {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px dashed rgba(148, 163, 184, 0.55);
    display: flex;
    flex-direction: column;
    gap: 16px;
    cursor: default;
    min-width: 0;
  }
  .word-group-title {
    font-size: clamp(0.86rem, 3.4vw, 0.95rem);
    font-weight: bold;
    text-align: center;
    padding: 5px 10px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.06);
    overflow-wrap: anywhere;
  }
  .sentence-box {
    position: relative;
    border: 1.5px solid rgba(148, 163, 184, 0.5);
    border-radius: 22px 6px;
    padding: 16px 12px 12px 12px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
    min-width: 0;
  }
  .box-speaker {
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
    padding: 0 10px;
    border-radius: 999px;
    background: #0f172a;
    font-size: 0.95rem;
    line-height: 1.3;
  }
  .sentence-ar {
    direction: rtl;
    text-align: right;
    font-size: clamp(0.86rem, 3.4vw, 0.94rem);
    font-weight: bold;
    color: #ffffff;
    overflow-wrap: anywhere;
    line-height: 1.45;
  }
  .sentence-de {
    direction: ltr;
    text-align: left;
    font-size: clamp(0.88rem, 3.5vw, 0.98rem);
    font-weight: bold;
    color: #ffffff;
    overflow-wrap: anywhere;
    line-height: 1.4;
  }
  .quiz-box {
    position: relative;
    border: 1.5px solid rgba(236, 72, 153, 0.55);
    border-radius: 22px 6px;
    padding: 16px 12px 12px 12px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
    min-width: 0;
  }
  .quiz-answer-box {
    margin-top: 6px;
    padding-top: 6px;
    border-top: 1px dashed rgba(148, 163, 184, 0.35);
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  @media (max-width: 480px) {
    .page-shell {
      padding: 12px 10px 42px 10px;
    }
    .cards-container {
      gap: 28px;
    }
    .vocab-card {
      border-radius: 24px 6px;
      padding: 20px 10px 28px 10px;
    }
    .words-row {
      flex-direction: row;
      align-items: stretch;
      gap: 8px;
    }
    .vs-divider {
      align-self: center;
      font-size: 0.78rem;
      line-height: 1;
    }
    .item-number {
      left: 12px;
    }
    .level-badge {
      right: 12px;
    }
    .sentence-box,
    .quiz-box {
      border-radius: 18px 6px;
      padding: 15px 10px 11px 10px;
    }
  }
`;

export default function AllAdjectivesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

  const speakGerman = (text) => {
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleCardSentences = (id) => {
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const q = searchTerm.trim().toLowerCase();
  const filtered = adjectivesFirst50.filter(
    (item) =>
      !q ||
      item.german1.toLowerCase().includes(q) ||
      item.arabic1.includes(searchTerm.trim()) ||
      item.german2.toLowerCase().includes(q) ||
      item.arabic2.includes(searchTerm.trim())
  );

  return (
    <div className="page-shell" style={{ color: 'inherit', background: 'transparent' }}>
      <style>{stylesCss}</style>
      <h1 className="page-title">قائمة المتضادات (1 - 760)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة ألمانية أو عربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="stats-bar">إجمالي المتضادات المعروضة: {filtered.length}</div>

      <div className="cards-container">
        {filtered.map((item) => {
          const isOpen = !!openCards[item.id];
          return (
            <div
              key={item.id}
              className={`vocab-card ${isOpen ? 'is-open' : ''}`}
              onClick={() => speakGerman(item.german1)}
            >
              <div className="item-number">{item.id}</div>
              <div className="level-badge">{item.level}</div>
              <div className="audio-icon">🔊</div>

              <div className="words-row">
                <div
                  className="word-block"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakGerman(item.german1);
                  }}
                >
                  <div className="german-word" style={{ color: '#00bfff' }}>{item.german1}</div>
                  <div className="arabic-word">{item.arabic1}</div>
                </div>
                <div className="vs-divider">⚡</div>
                <div
                  className="word-block"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakGerman(item.german2);
                  }}
                >
                  <div className="german-word" style={{ color: '#ec4899' }}>{item.german2}</div>
                  <div className="arabic-word">{item.arabic2}</div>
                </div>
              </div>

              {isOpen && (
                <div className="sentences-panel" onClick={(e) => e.stopPropagation()}>
                  <div className="word-group-title" style={{ color: '#00bfff' }}>
                    {item.german1} — {item.arabic1}
                  </div>
                  {item.sentences1.map((s, idx) => (
                    <div key={`w1-${idx}`} className="sentence-box" onClick={() => speakGerman(s.german)}>
                      <span className="box-speaker">🔊</span>
                      <div className="sentence-ar">{s.arabic}</div>
                      <div className="sentence-de">{renderHighlightedGerman(s.german, item.german1, '#00bfff')}</div>
                    </div>
                  ))}
                  <div
                    className="quiz-box"
                    onClick={() => speakGerman(`${item.question1.questionGerman} ${item.question1.answerGerman}`)}
                  >
                    <span className="box-speaker">🔊</span>
                    <div className="sentence-ar">{item.question1.questionArabic}</div>
                    <div className="sentence-de">
                      {renderHighlightedGerman(item.question1.questionGerman, item.german1, '#00bfff')}
                    </div>
                    <div className="quiz-answer-box">
                      <div className="sentence-ar">{item.question1.answerArabic}</div>
                      <div className="sentence-de">
                        {renderHighlightedGerman(item.question1.answerGerman, item.german2, '#ec4899')}
                      </div>
                    </div>
                  </div>

                  <div className="word-group-title" style={{ color: '#ec4899' }}>
                    {item.german2} — {item.arabic2}
                  </div>
                  {item.sentences2.map((s, idx) => (
                    <div key={`w2-${idx}`} className="sentence-box" onClick={() => speakGerman(s.german)}>
                      <span className="box-speaker">🔊</span>
                      <div className="sentence-ar">{s.arabic}</div>
                      <div className="sentence-de">{renderHighlightedGerman(s.german, item.german2, '#ec4899')}</div>
                    </div>
                  ))}
                  <div
                    className="quiz-box"
                    onClick={() => speakGerman(`${item.question2.questionGerman} ${item.question2.answerGerman}`)}
                  >
                    <span className="box-speaker">🔊</span>
                    <div className="sentence-ar">{item.question2.questionArabic}</div>
                    <div className="sentence-de">
                      {renderHighlightedGerman(item.question2.questionGerman, item.german2, '#ec4899')}
                    </div>
                    <div className="quiz-answer-box">
                      <div className="sentence-ar">{item.question2.answerArabic}</div>
                      <div className="sentence-de">
                        {renderHighlightedGerman(item.question2.answerGerman, item.german1, '#00bfff')}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="button"
                className={`border-toggle-btn ${isOpen ? 'open' : 'closed'}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleCardSentences(item.id);
                }}
              >
                {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}