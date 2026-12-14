import React, { useState } from 'react';

const familyConversationsData = [
  {
    id: 1,
    titleAr: 'أفراد أسرتي',
    titleDe: 'Meine Familie',
    lines: [
      { german: 'Wie viele Personen sind in deiner Familie?', arabic: 'كم فردًا في أسرتك؟' },
      { german: 'Wir sind vier.', arabic: 'نحن أربعة.' },
      { german: 'Wer ist das?', arabic: 'من هم؟' },
      { german: 'Meine Eltern, mein Bruder und ich.', arabic: 'والداي وأخي وأنا.' }
    ]
  },
  {
    id: 2,
    titleAr: 'الأم',
    titleDe: 'Die Mutter',
    lines: [
      { german: 'Wie heißt deine Mutter?', arabic: 'ما اسم والدتك؟' },
      { german: 'Sie heißt Fatima.', arabic: 'اسمها فاطمة.' },
      { german: 'Was macht sie?', arabic: 'ماذا تعمل؟' },
      { german: 'Sie ist Ärztin.', arabic: 'هي طبيبة.' }
    ]
  },
  {
    id: 3,
    titleAr: 'الأب',
    titleDe: 'Der Vater',
    lines: [
      { german: 'Was macht dein Vater?', arabic: 'ماذا يعمل والدك؟' },
      { german: 'Er arbeitet als Ingenieur.', arabic: 'يعمل مهندسًا.' },
      { german: 'Gefällt ihm die Arbeit?', arabic: 'هل يعجبه عمله؟' },
      { german: 'Ja, sehr.', arabic: 'نعم، كثيرًا.' }
    ]
  },
  {
    id: 4,
    titleAr: 'الوالدان',
    titleDe: 'Die Eltern',
    lines: [
      { german: 'Wo wohnen deine Eltern?', arabic: 'أين يسكن والداك؟' },
      { german: 'In Alexandria.', arabic: 'في الإسكندرية.' },
      { german: 'Besuchst du sie oft?', arabic: 'هل تزورهما كثيرًا؟' },
      { german: 'Zweimal im Jahr.', arabic: 'مرتين في السنة.' }
    ]
  },
  {
    id: 5,
    titleAr: 'الأخ',
    titleDe: 'Der Bruder',
    lines: [
      { german: 'Hast du Geschwister?', arabic: 'هل لديك إخوة؟' },
      { german: 'Ja, einen Bruder.', arabic: 'نعم، أخ واحد.' },
      { german: 'Wie alt ist er?', arabic: 'كم عمره؟' },
      { german: 'Er ist zweiundzwanzig.', arabic: 'عمره اثنان وعشرون عامًا.' }
    ]
  },
  {
    id: 6,
    titleAr: 'الأخت',
    titleDe: 'Die Schwester',
    lines: [
      { german: 'Hast du eine Schwester?', arabic: 'هل لديك أخت؟' },
      { german: 'Ja, sie heißt Nada.', arabic: 'نعم، اسمها ندى.' },
      { german: 'Ist sie älter als du?', arabic: 'هل هي أكبر منك؟' },
      { german: 'Nein, sie ist jünger.', arabic: 'لا، هي أصغر.' }
    ]
  },
  {
    id: 7,
    titleAr: 'الابن الوحيد',
    titleDe: 'Einzelkind',
    lines: [
      { german: 'Hast du Geschwister?', arabic: 'هل لديك إخوة؟' },
      { german: 'Nein, ich bin Einzelkind.', arabic: 'لا، أنا الابن الوحيد.' },
      { german: 'Ist das langweilig?', arabic: 'هل هذا ممل؟' },
      { german: 'Manchmal, ja.', arabic: 'أحيانًا نعم.' }
    ]
  },
  {
    id: 8,
    titleAr: 'الجدّان',
    titleDe: 'Die Großeltern',
    lines: [
      { german: 'Wo wohnen deine Großeltern?', arabic: 'أين يسكن جداك؟' },
      { german: 'Auf dem Land.', arabic: 'في الريف.' },
      { german: 'Besuchst du sie gern?', arabic: 'هل تحب زيارتهما؟' },
      { german: 'Ja, sehr gern.', arabic: 'نعم، كثيرًا.' }
    ]
  },
  {
    id: 9,
    titleAr: 'الجدة',
    titleDe: 'Die Oma',
    lines: [
      { german: 'Meine Oma backt sehr gut.', arabic: 'جدتي تخبز بشكل رائع.' },
      { german: 'Was backt sie?', arabic: 'ماذا تخبز؟' },
      { german: 'Kuchen und Brot.', arabic: 'كعكًا وخبزًا.' },
      { german: 'Lecker!', arabic: 'لذيذ!' }
    ]
  },
  {
    id: 10,
    titleAr: 'الجد',
    titleDe: 'Der Opa',
    lines: [
      { german: 'Mein Opa erzählt gern Geschichten.', arabic: 'جدي يحب سرد القصص.' },
      { german: 'Hörst du ihm zu?', arabic: 'هل تستمع إليه؟' },
      { german: 'Ja, ich liebe seine Geschichten.', arabic: 'نعم، أحب قصصه.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' }
    ]
  },
  {
    id: 11,
    titleAr: 'العم والعمة',
    titleDe: 'Onkel und Tante',
    lines: [
      { german: 'Hast du einen Onkel?', arabic: 'هل لديك عم؟' },
      { german: 'Ja, und eine Tante.', arabic: 'نعم، وعمة أيضًا.' },
      { german: 'Wo wohnen sie?', arabic: 'أين يسكنان؟' },
      { german: 'In Hamburg.', arabic: 'في هامبورغ.' }
    ]
  },
  {
    id: 12,
    titleAr: 'ابن العم',
    titleDe: 'Cousin',
    lines: [
      { german: 'Ich habe viele Cousins.', arabic: 'لدي كثير من أبناء العم.' },
      { german: 'Seht ihr euch oft?', arabic: 'هل ترونهم كثيرًا؟' },
      { german: 'Nur an Feiertagen.', arabic: 'في الأعياد فقط.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' }
    ]
  },
  {
    id: 13,
    titleAr: 'الابن',
    titleDe: 'Der Sohn',
    lines: [
      { german: 'Das ist mein Sohn.', arabic: 'هذا ابني.' },
      { german: 'Wie heißt er?', arabic: 'ما اسمه؟' },
      { german: 'Er heißt Omar.', arabic: 'اسمه عمر.' },
      { german: 'Ein schöner Name.', arabic: 'اسم جميل.' }
    ]
  },
  {
    id: 14,
    titleAr: 'الابنة',
    titleDe: 'Die Tochter',
    lines: [
      { german: 'Meine Tochter geht in die Schule.', arabic: 'ابنتي تذهب إلى المدرسة.' },
      { german: 'Welche Klasse?', arabic: 'أي صف؟' },
      { german: 'Die dritte Klasse.', arabic: 'الصف الثالث.' },
      { german: 'Sie lernt gern.', arabic: 'إنها تحب التعلم.' }
    ]
  },
  {
    id: 15,
    titleAr: 'الرضيع',
    titleDe: 'Das Baby',
    lines: [
      { german: 'Wir bekommen ein Baby!', arabic: 'سيأتينا مولود!' },
      { german: 'Herzlichen Glückwunsch!', arabic: 'تهانينا القلبية!' },
      { german: 'Im Mai ist es soweit.', arabic: 'سيحدث ذلك في مايو.' },
      { german: 'Wie aufregend!', arabic: 'كم هذا مثير!' }
    ]
  },
  {
    id: 16,
    titleAr: 'الزوج',
    titleDe: 'Ehemann',
    lines: [
      { german: 'Das ist mein Mann.', arabic: 'هذا زوجي.' },
      { german: 'Freut mich!', arabic: 'تشرفت!' },
      { german: 'Er kocht sehr gern.', arabic: 'يحب الطبخ كثيرًا.' },
      { german: 'Wirklich? Toll!', arabic: 'حقًا؟ رائع!' }
    ]
  },
  {
    id: 17,
    titleAr: 'الزوجة',
    titleDe: 'Ehefrau',
    lines: [
      { german: 'Meine Frau arbeitet im Krankenhaus.', arabic: 'زوجتي تعمل في المستشفى.' },
      { german: 'Ist sie Krankenschwester?', arabic: 'هل هي ممرضة؟' },
      { german: 'Ja, seit zehn Jahren.', arabic: 'نعم، منذ عشر سنوات.' },
      { german: 'Das ist ein wichtiger Beruf.', arabic: 'هذه مهنة مهمة.' }
    ]
  },
  {
    id: 18,
    titleAr: 'مخطوبة',
    titleDe: 'Verlobt',
    lines: [
      { german: 'Bist du verlobt?', arabic: 'هل أنت مخطوبة؟' },
      { german: 'Ja, seit einem Monat.', arabic: 'نعم، منذ شهر.' },
      { german: 'Wann ist die Hochzeit?', arabic: 'متى الزفاف؟' },
      { german: 'Im Sommer.', arabic: 'في الصيف.' }
    ]
  },
  {
    id: 19,
    titleAr: 'الزفاف',
    titleDe: 'Hochzeit',
    lines: [
      { german: 'Kommst du zur Hochzeit?', arabic: 'هل ستحضر الزفاف؟' },
      { german: 'Ja, natürlich.', arabic: 'نعم، بالطبع.' },
      { german: 'Es gibt viel Essen und Musik.', arabic: 'سيكون هناك طعام كثير وموسيقى.' },
      { german: 'Ich freue mich schon.', arabic: 'أنا متحمس بالفعل.' }
    ]
  },
  {
    id: 20,
    titleAr: 'شجار الإخوة',
    titleDe: 'Geschwister streiten',
    lines: [
      { german: 'Ihr streitet schon wieder!', arabic: 'أنتما تتشاجران مرة أخرى!' },
      { german: 'Er hat mein Spielzeug genommen.', arabic: 'لقد أخذ لعبتي.' },
      { german: 'Gebt euch die Hand.', arabic: 'تصافحا.' },
      { german: 'Na gut.', arabic: 'حسنًا.' }
    ]
  },
  {
    id: 21,
    titleAr: 'صورة العائلة',
    titleDe: 'Familienfoto',
    lines: [
      { german: 'Zeigst du mir ein Foto?', arabic: 'هل تريني صورة؟' },
      { german: 'Hier ist meine Familie.', arabic: 'هذه عائلتي.' },
      { german: 'Wer ist der Mann links?', arabic: 'من الرجل على اليسار؟' },
      { german: 'Das ist mein Onkel.', arabic: 'هذا عمي.' }
    ]
  },
  {
    id: 22,
    titleAr: 'وجبة العائلة',
    titleDe: 'Familienessen',
    lines: [
      { german: 'Das Essen ist fertig!', arabic: 'الطعام جاهز!' },
      { german: 'Alle zum Tisch, bitte.', arabic: 'الجميع إلى المائدة من فضلك.' },
      { german: 'Wir kommen.', arabic: 'نحن قادمون.' },
      { german: 'Guten Appetit!', arabic: 'بالهناء والعافية!' }
    ]
  },
  {
    id: 23,
    titleAr: 'من يطبخ؟',
    titleDe: 'Wer kocht?',
    lines: [
      { german: 'Wer kocht heute?', arabic: 'من يطبخ اليوم؟' },
      { german: 'Meine Mutter.', arabic: 'أمي.' },
      { german: 'Was gibt es?', arabic: 'ماذا سنأكل؟' },
      { german: 'Reis mit Hähnchen.', arabic: 'أرزًا مع الدجاج.' }
    ]
  },
  {
    id: 24,
    titleAr: 'تجهيز المائدة',
    titleDe: 'Tisch decken',
    lines: [
      { german: 'Deckst du bitte den Tisch?', arabic: 'هل تجهز المائدة من فضلك؟' },
      { german: 'Gern. Wie viele Teller?', arabic: 'بكل سرور. كم طبقًا؟' },
      { german: 'Sechs.', arabic: 'ستة.' },
      { german: 'Und Gläser.', arabic: 'وكؤوسًا.' }
    ]
  },
  {
    id: 25,
    titleAr: 'سهرة العائلة',
    titleDe: 'Familienabend',
    lines: [
      { german: 'Am Freitag essen wir zusammen.', arabic: 'يوم الجمعة نأكل معًا.' },
      { german: 'Kommen alle?', arabic: 'هل سيأتي الجميع؟' },
      { german: 'Ja, auch die Oma.', arabic: 'نعم، وحتى الجدة.' },
      { german: 'Das wird schön.', arabic: 'سيكون ذلك جميلًا.' }
    ]
  },
  {
    id: 26,
    titleAr: 'الضيوف',
    titleDe: 'Gäste',
    lines: [
      { german: 'Wir bekommen Gäste.', arabic: 'سيأتينا ضيوف.' },
      { german: 'Wann kommen sie?', arabic: 'متى يأتون؟' },
      { german: 'Um sieben Uhr.', arabic: 'في السابعة.' },
      { german: 'Ich räume schnell auf.', arabic: 'سأرتب بسرعة.' }
    ]
  },
  {
    id: 27,
    titleAr: 'هدية الضيافة',
    titleDe: 'Gastgeschenk',
    lines: [
      { german: 'Das ist für dich.', arabic: 'هذه لك.' },
      { german: 'Oh, danke! Das wäre nicht nötig gewesen.', arabic: 'أوه، شكرًا! لم يكن ذلك ضروريًا.' },
      { german: 'Es ist nur eine Kleinigkeit.', arabic: 'إنها شيء بسيط فقط.' },
      { german: 'Sehr lieb von dir.', arabic: 'هذا لطف كبير منك.' }
    ]
  },
  {
    id: 28,
    titleAr: 'المبيت',
    titleDe: 'Übernachten',
    lines: [
      { german: 'Kannst du bei uns übernachten?', arabic: 'هل يمكنك المبيت عندنا؟' },
      { german: 'Gern, wenn es keine Mühe macht.', arabic: 'بكل سرور، إن لم يكن في ذلك عناء.' },
      { german: 'Gar keine.', arabic: 'أبدًا.' },
      { german: 'Danke dir.', arabic: 'شكرًا لك.' }
    ]
  },
  {
    id: 29,
    titleAr: 'حفل عيد الميلاد',
    titleDe: 'Geburtstagsfeier',
    lines: [
      { german: 'Heute feiern wir Omas Geburtstag.', arabic: 'اليوم نحتفل بعيد ميلاد الجدة.' },
      { german: 'Wie alt wird sie?', arabic: 'كم سيصبح عمرها؟' },
      { german: 'Siebzig.', arabic: 'سبعين عامًا.' },
      { german: 'Das ist ein großer Tag.', arabic: 'إنه يوم عظيم.' }
    ]
  },
  {
    id: 30,
    titleAr: 'هدية عيد الميلاد',
    titleDe: 'Geburtstagsgeschenk',
    lines: [
      { german: 'Was schenkst du ihr?', arabic: 'ماذا ستهديها؟' },
      { german: 'Ein Buch und Blumen.', arabic: 'كتابًا وزهورًا.' },
      { german: 'Das gefällt ihr bestimmt.', arabic: 'سيعجبها ذلك بالتأكيد.' },
      { german: 'Ich hoffe es.', arabic: 'آمل ذلك.' }
    ]
  },
  {
    id: 31,
    titleAr: 'لعب الأطفال',
    titleDe: 'Kinder spielen',
    lines: [
      { german: 'Die Kinder spielen im Garten.', arabic: 'الأطفال يلعبون في الحديقة.' },
      { german: 'Sie haben viel Spaß.', arabic: 'يستمتعون كثيرًا.' },
      { german: 'Das Wetter ist schön.', arabic: 'الطقس جميل.' },
      { german: 'Ja, perfekt zum Spielen.', arabic: 'نعم، مثالي للعب.' }
    ]
  },
  {
    id: 32,
    titleAr: 'الواجبات المنزلية',
    titleDe: 'Hausaufgaben',
    lines: [
      { german: 'Hast du deine Hausaufgaben gemacht?', arabic: 'هل أنجزت واجباتك؟' },
      { german: 'Fast fertig.', arabic: 'تقريبًا انتهيت.' },
      { german: 'Dann darfst du spielen.', arabic: 'إذًا يمكنك اللعب.' },
      { german: 'Super!', arabic: 'رائع!' }
    ]
  },
  {
    id: 33,
    titleAr: 'قصة قبل النوم',
    titleDe: 'Gute-Nacht-Geschichte',
    lines: [
      { german: 'Erzählst du mir eine Geschichte?', arabic: 'هل تحكي لي قصة؟' },
      { german: 'Ja, aber danach schläfst du.', arabic: 'نعم، لكن بعدها تنام.' },
      { german: 'Versprochen.', arabic: 'أعدك.' },
      { german: 'Es war einmal...', arabic: 'كان يا ما كان...' }
    ]
  },
  {
    id: 34,
    titleAr: 'إلى السرير',
    titleDe: 'Ins Bett',
    lines: [
      { german: 'Es ist spät, ab ins Bett!', arabic: 'الوقت متأخر، إلى السرير!' },
      { german: 'Noch fünf Minuten, bitte.', arabic: 'خمس دقائق أخرى من فضلك.' },
      { german: 'Nein, morgen ist Schule.', arabic: 'لا، غدًا مدرسة.' },
      { german: 'Na gut. Gute Nacht.', arabic: 'حسنًا. تصبح على خير.' }
    ]
  },
  {
    id: 35,
    titleAr: 'صباح في المنزل',
    titleDe: 'Morgens im Haus',
    lines: [
      { german: 'Guten Morgen, habt ihr gut geschlafen?', arabic: 'صباح الخير، هل نمتم جيدًا؟' },
      { german: 'Ja, danke.', arabic: 'نعم، شكرًا.' },
      { german: 'Das Frühstück ist fertig.', arabic: 'الفطور جاهز.' },
      { german: 'Wir kommen sofort.', arabic: 'سنأتي حالًا.' }
    ]
  },
  {
    id: 36,
    titleAr: 'حل الخلاف',
    titleDe: 'Streit schlichten',
    lines: [
      { german: 'Warum seid ihr so laut?', arabic: 'لماذا أنتم عاليو الصوت؟' },
      { german: 'Er will nicht teilen.', arabic: 'إنه لا يريد المشاركة.' },
      { german: 'Teilen ist wichtig.', arabic: 'المشاركة مهمة.' },
      { german: 'Es tut mir leid.', arabic: 'أنا آسف.' }
    ]
  },
  {
    id: 37,
    titleAr: 'المديح',
    titleDe: 'Lob',
    lines: [
      { german: 'Du hast das Zimmer sauber gemacht!', arabic: 'لقد نظفت الغرفة!' },
      { german: 'Ja, ganz allein.', arabic: 'نعم، وحدي تمامًا.' },
      { german: 'Das hast du toll gemacht.', arabic: 'لقد أحسنت صنعًا.' },
      { german: 'Danke, Mama!', arabic: 'شكرًا يا أمي!' }
    ]
  },
  {
    id: 38,
    titleAr: 'مصروف الجيب',
    titleDe: 'Taschengeld',
    lines: [
      { german: 'Bekommt du Taschengeld?', arabic: 'هل تحصل على مصروف؟' },
      { german: 'Ja, fünf Euro pro Woche.', arabic: 'نعم، خمسة يورو في الأسبوع.' },
      { german: 'Was kaufst du davon?', arabic: 'ماذا تشتري به؟' },
      { german: 'Süßigkeiten und Comics.', arabic: 'حلوى ومجلات مصورة.' }
    ]
  },
  {
    id: 39,
    titleAr: 'رحلة عائلية',
    titleDe: 'Familienausflug',
    lines: [
      { german: 'Am Sonntag machen wir einen Ausflug.', arabic: 'يوم الأحد نقوم برحلة.' },
      { german: 'Wohin fahren wir?', arabic: 'إلى أين نذهب؟' },
      { german: 'Zum See.', arabic: 'إلى البحيرة.' },
      { german: 'Juhu!', arabic: 'رائع!' }
    ]
  },
  {
    id: 40,
    titleAr: 'ألبوم الصور',
    titleDe: 'Fotoalbum',
    lines: [
      { german: 'Schau, ein altes Fotoalbum!', arabic: 'انظر، ألبوم صور قديم!' },
      { german: 'Das bin ich als Kind.', arabic: 'هذا أنا وأنا طفل.' },
      { german: 'Du siehst süß aus.', arabic: 'تبدو لطيفًا.' },
      { german: 'Damals war ich fünf.', arabic: 'كنت حينها في الخامسة.' }
    ]
  },
  {
    id: 41,
    titleAr: 'احتفال عائلي',
    titleDe: 'Familienfeier',
    lines: [
      { german: 'Alle sind gekommen!', arabic: 'الجميع جاؤوا!' },
      { german: 'Das freut mich sehr.', arabic: 'هذا يسعدني جدًا.' },
      { german: 'Wir sind eine große Familie.', arabic: 'نحن عائلة كبيرة.' },
      { german: 'Und eine glückliche.', arabic: 'وسعيدة أيضًا.' }
    ]
  },

  // ================= محادثات إضافية جديدة (42 - 46) =================
  {
    id: 42,
    titleAr: 'حجز التذاكر للرحلة',
    titleDe: 'Tickets buchen',
    lines: [
      { german: 'Hast du die Tickets schon gebucht?', arabic: 'هل حجزت التذاكر؟' },
      { german: 'Ja, für uns alle.', arabic: 'نعم، لنا جميعًا.' },
      { german: 'Wann fahren wir ab?', arabic: 'متى نتحرك؟' },
      { german: 'Morgen um acht Uhr.', arabic: 'غدًا الساعة الثامنة.' }
    ]
  },
  {
    id: 43,
    titleAr: 'تحضير شنطة السفر',
    titleDe: 'Koffer packen',
    lines: [
      { german: 'Hast du deinen Koffer gepackt?', arabic: 'هل جهزت شنطة السفر؟' },
      { german: 'Fast, nur noch die Zahnbürste.', arabic: 'تقريبًا، فاضل فرشاة الأسنان فقط.' },
      { german: 'Vergiss den Ausweis nicht!', arabic: 'لا تنسَ البطاقة أو الهوية!' },
      { german: 'Schon eingepackt.', arabic: 'وضعتها في الشنطة بالفعل.' }
    ]
  },
  {
    id: 44,
    titleAr: 'توزيع الأدوار في البيت',
    titleDe: 'Aufgaben im Haushalt',
    lines: [
      { german: 'Wer macht heute was?', arabic: 'مين هيعمل إيه النهاردة؟' },
      { german: 'Ich wische den Boden.', arabic: 'أنا همسح الأرضية.' },
      { german: 'Und ich bringe den Müll weg.', arabic: 'وأنا هرمي الزبالة.' },
      { german: 'Sehr fair, danke!', arabic: 'عادل جدًا، شكرًا!' }
    ]
  },
  {
    id: 45,
    titleAr: 'الاحتفال بنجاح في الامتحان',
    titleDe: 'Prüfung bestanden',
    lines: [
      { german: 'Ich habe die Prüfung bestanden!', arabic: 'أنا نجحت في الامتحان!' },
      { german: 'Herzlichen Glückwunsch! Super gemacht!', arabic: 'ألف مبروك! برافو عليك!' },
      { german: 'Heute Abend feiern wir zusammen.', arabic: 'الليلة هنحتفل مع بعض.' },
      { german: 'Das hast du dir verdient.', arabic: 'أنت تستحق ده.' }
    ]
  },
  {
    id: 46,
    titleAr: 'مكالمة فيديو مع العائلة',
    titleDe: 'Videoanruf mit der Familie',
    lines: [
      { german: 'Wollen wir einen Videoanruf machen?', arabic: 'نعمل مكالمة فيديو؟' },
      { german: 'Ja, ich sehe euch alle gern.', arabic: 'آه، نفسي أشوفكم كلكم.' },
      { german: 'Kannst du mich gut hören?', arabic: 'سامعني كويس؟' },
      { german: 'Ja, Bild und Ton sind super!', arabic: 'آه، الصورة والصوت ممتازين!' }
    ]
  }
];

export default function FamilieGesprachePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakFullConversation = (conv) => {
    const fullText = [conv.titleDe, ...conv.lines.map((line) => line.german)].join('. ');
    speakGerman(fullText);
  };

  const renderColoredGerman = (textStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      des: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    return textStr.split(' ').map((word, idx) => {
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

  const filteredData = familyConversationsData.filter(
    (conv) =>
      conv.titleAr.includes(searchTerm) ||
      conv.titleDe.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(conv.id).includes(searchTerm) ||
      conv.lines.some(
        (line) =>
          line.arabic.includes(searchTerm) ||
          line.german.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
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
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 28px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          direction: ltr;
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 20px 16px 20px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: stretch;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          user-select: none;
          transition: border-color 0.2s ease;
          margin-bottom: 15px;
          cursor: pointer;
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
          cursor: pointer;
          font-size: 24px;
          line-height: 1;
        }
        .speaker-flip-left {
          display: inline-block;
          transform: none;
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
          cursor: pointer;
        }
        .question-block {
          width: 100%;
          display: flex;
          flex-direction: row;
          flex-wrap: wrap-reverse;
          justify-content: space-between;
          align-items: center;
          gap: 8px 10px;
          cursor: pointer;
        }
        .question-german {
          flex: 9 1 auto;
          min-width: 0;
          direction: ltr;
          text-align: left;
          font-size: 1.0rem;
          font-weight: 800;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .question-arabic {
          margin-left: auto;
          min-width: 0;
          direction: rtl;
          text-align: right;
          font-size: 1.05rem;
          font-weight: 900;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .answers-box {
          width: 100%;
          margin-top: 10px;
          margin-bottom: 6px;
          padding-top: 10px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .answer-row {
          width: 100%;
          padding: 10px 14px;
          border-radius: 30px 6px;
          border: 1px solid rgba(0, 191, 255, 0.45);
          background: transparent;
          display: flex;
          flex-direction: row;
          flex-wrap: wrap-reverse;
          justify-content: space-between;
          align-items: center;
          gap: 8px 10px;
          box-sizing: border-box;
          cursor: pointer;
          transition: border-color 0.18s ease;
        }
        .answer-row:hover {
          border-color: #00bfff;
        }
        .answer-german {
          flex: 9 1 auto;
          min-width: 0;
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .answer-arabic {
          margin-left: auto;
          min-width: 0;
          direction: rtl;
          text-align: right;
          font-size: 0.95rem;
          font-weight: 800;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
      `}</style>

      <h1 className="page-title">محادثات العائلة باللغة الألمانية</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن محادثة أو جملة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((conv) => (
          <div
            key={conv.id}
            className="vocab-card"
            onClick={() => speakGerman(conv.titleDe)}
          >
            <div
              className="item-number"
              onClick={(e) => {
                e.stopPropagation();
                speakFullConversation(conv);
              }}
            >
              {conv.id}
            </div>

            <div
              className="top-speaker-badge"
              onClick={(e) => {
                e.stopPropagation();
                speakFullConversation(conv);
              }}
            >
              <span className="speaker-flip-left">🔊</span>
            </div>

            <div
              className="question-block"
              onClick={(e) => {
                e.stopPropagation();
                speakGerman(conv.titleDe);
              }}
            >
              <div className="question-german">{renderColoredGerman(conv.titleDe)}</div>
              <div className="question-arabic">{conv.titleAr}</div>
            </div>

            <div className="answers-box">
              {conv.lines.map((line, idx) => (
                <div
                  key={idx}
                  className="answer-row"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakGerman(line.german);
                  }}
                >
                  <div className="answer-german">{renderColoredGerman(line.german)}</div>
                  <div className="answer-arabic">{line.arabic}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}