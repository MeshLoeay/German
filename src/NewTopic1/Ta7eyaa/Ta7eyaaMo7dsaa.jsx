import React, { useState } from 'react';

const begruessungConversationsData = [
  {
    id: 1,
    titleAr: 'صباح الخير',
    titleDe: 'Guten Morgen',
    lines: [
      { german: 'Guten Morgen!', arabic: 'صباح الخير!' },
      { german: "Guten Morgen! Wie geht's?", arabic: 'صباح النور! كيف حالك؟' },
      { german: 'Gut, danke. Und dir?', arabic: 'بخير، شكرًا. وأنت؟' },
      { german: 'Auch gut, danke.', arabic: 'بخير أيضًا، شكرًا.' }
    ]
  },
  {
    id: 2,
    titleAr: 'نهارك سعيد',
    titleDe: 'Guten Tag',
    lines: [
      { german: 'Guten Tag, Frau Müller.', arabic: 'نهارك سعيد يا سيدة مولر.' },
      { german: 'Guten Tag, Herr Schmidt.', arabic: 'نهارك سعيد يا سيد شميت.' },
      { german: 'Wie geht es Ihnen?', arabic: 'كيف حالك؟' },
      { german: 'Sehr gut, danke.', arabic: 'بخير تمامًا، شكرًا.' }
    ]
  },
  {
    id: 3,
    titleAr: 'مساء الخير',
    titleDe: 'Guten Abend',
    lines: [
      { german: 'Guten Abend!', arabic: 'مساء الخير!' },
      { german: 'Guten Abend! Schön, dich zu sehen.', arabic: 'مساء النور! يسعدني رؤيتك.' },
      { german: 'Ich freue mich auch.', arabic: 'وأنا سعيد أيضًا.' },
      { german: 'Wie war dein Tag?', arabic: 'كيف كان يومك؟' },
      { german: 'Sehr gut, danke.', arabic: 'جيد جدًا، شكرًا.' }
    ]
  },
  {
    id: 4,
    titleAr: 'تصبح على خير',
    titleDe: 'Gute Nacht',
    lines: [
      { german: 'Ich bin müde.', arabic: 'أنا متعب.' },
      { german: 'Dann geh ins Bett.', arabic: 'إذًا اذهب إلى النوم.' },
      { german: 'Gute Nacht!', arabic: 'تصبح على خير!' },
      { german: 'Schlaf gut!', arabic: 'نومًا هنيئًا!' }
    ]
  },
  {
    id: 5,
    titleAr: 'مرحبًا',
    titleDe: 'Hallo',
    lines: [
      { german: 'Hallo!', arabic: 'مرحبًا!' },
      { german: 'Hallo! Ich bin Lena.', arabic: 'مرحبًا! أنا لينا.' },
      { german: 'Ich bin Tom.', arabic: 'أنا توم.' },
      { german: 'Freut mich!', arabic: 'تشرفت بمعرفتك!' }
    ]
  },
  {
    id: 6,
    titleAr: 'ما اسمك؟',
    titleDe: 'Wie heißt du?',
    lines: [
      { german: 'Wie heißt du?', arabic: 'ما اسمك؟' },
      { german: 'Ich heiße Anna. Und du?', arabic: 'اسمي آنا. وأنت؟' },
      { german: 'Ich heiße Max.', arabic: 'اسمي ماكس.' },
      { german: 'Nett, dich kennenzulernen.', arabic: 'سررت بلقائك.' }
    ]
  },
  {
    id: 7,
    titleAr: 'من أين أنت؟',
    titleDe: 'Woher kommst du?',
    lines: [
      { german: 'Woher kommst du?', arabic: 'من أين أنت؟' },
      { german: 'Ich komme aus Ägypten.', arabic: 'أنا من مصر.' },
      { german: 'Aus welcher Stadt?', arabic: 'من أي مدينة؟' },
      { german: 'Aus Kairo.', arabic: 'من القاهرة.' }
    ]
  },
  {
    id: 8,
    titleAr: 'أين تسكن؟',
    titleDe: 'Wo wohnst du?',
    lines: [
      { german: 'Wo wohnst du?', arabic: 'أين تسكن؟' },
      { german: 'Ich wohne in Berlin.', arabic: 'أسكن في برلين.' },
      { german: 'Gefällt es dir dort?', arabic: 'هل أعجبتك هناك؟' },
      { german: 'Ja, sehr.', arabic: 'نعم، كثيرًا.' }
    ]
  },
  {
    id: 9,
    titleAr: 'كم عمرك؟',
    titleDe: 'Wie alt bist du?',
    lines: [
      { german: 'Wie alt bist du?', arabic: 'كم عمرك؟' },
      { german: 'Ich bin 25 Jahre alt.', arabic: 'عمري 25 سنة.' },
      { german: 'Und dein Bruder?', arabic: 'وأخوك؟' },
      { german: 'Er ist 20.', arabic: 'عمره 20 سنة.' }
    ]
  },
  {
    id: 10,
    titleAr: 'ماذا تعمل؟',
    titleDe: 'Was machst du beruflich?',
    lines: [
      { german: 'Was machst du beruflich?', arabic: 'ما هي مهنتك؟' },
      { german: 'Ich bin Lehrerin.', arabic: 'أنا معلمة.' },
      { german: 'Das ist toll!', arabic: 'هذا رائع!' },
      { german: 'Ja, ich liebe meinen Beruf.', arabic: 'نعم، أحب مهنتي.' }
    ]
  },
  {
    id: 11,
    titleAr: 'هل تتكلم الألمانية؟',
    titleDe: 'Sprichst du Deutsch?',
    lines: [
      { german: 'Sprichst du Deutsch?', arabic: 'هل تتكلم الألمانية؟' },
      { german: 'Ein bisschen.', arabic: 'قليلًا.' },
      { german: 'Dein Deutsch ist gut!', arabic: 'لغتك الألمانية جيدة!' },
      { german: 'Danke, ich lerne noch.', arabic: 'شكرًا، ما زلت أتعلم.' }
    ]
  },
  {
    id: 12,
    titleAr: 'عذرًا',
    titleDe: 'Entschuldigung',
    lines: [
      { german: 'Entschuldigung, das war ich.', arabic: 'عذرًا، كان ذلك أنا.' },
      { german: 'Kein Problem.', arabic: 'لا مشكلة.' },
      { german: 'Es tut mir leid.', arabic: 'أنا آسف.' },
      { german: 'Alles gut!', arabic: 'لا بأس!' }
    ]
  },
  {
    id: 13,
    titleAr: 'شكرًا',
    titleDe: 'Danke',
    lines: [
      { german: 'Hier, bitte.', arabic: 'تفضل.' },
      { german: 'Vielen Dank!', arabic: 'شكرًا جزيلًا!' },
      { german: 'Gern geschehen.', arabic: 'عفوًا.' },
      { german: 'Das ist sehr nett.', arabic: 'هذا لطف منك.' }
    ]
  },
  {
    id: 14,
    titleAr: 'من فضلك',
    titleDe: 'Bitte',
    lines: [
      { german: 'Möchtest du Tee?', arabic: 'هل تريد شايًا؟' },
      { german: 'Ja, bitte.', arabic: 'نعم، من فضلك.' },
      { german: 'Mit Zucker?', arabic: 'مع سكر؟' },
      { german: 'Nein, danke.', arabic: 'لا، شكرًا.' }
    ]
  },
  {
    id: 15,
    titleAr: 'إلى اللقاء',
    titleDe: 'Tschüss',
    lines: [
      { german: 'Ich muss gehen.', arabic: 'يجب أن أذهب.' },
      { german: 'Schon? Schade!', arabic: 'الآن؟ يا للأسف!' },
      { german: 'Tschüss! Bis bald!', arabic: 'إلى اللقاء! أراك قريبًا!' },
      { german: 'Tschüss!', arabic: 'مع السلامة!' }
    ]
  },
  {
    id: 16,
    titleAr: 'أراك غدًا',
    titleDe: 'Bis morgen',
    lines: [
      { german: 'Bis morgen!', arabic: 'أراك غدًا!' },
      { german: 'Ja, bis morgen.', arabic: 'نعم، إلى الغد.' },
      { german: 'Um wie viel Uhr?', arabic: 'في أي ساعة؟' },
      { german: 'Um neun Uhr.', arabic: 'في الساعة التاسعة.' }
    ]
  },
  {
    id: 17,
    titleAr: 'مع السلامة',
    titleDe: 'Auf Wiedersehen',
    lines: [
      { german: 'Auf Wiedersehen, Herr Braun!', arabic: 'مع السلامة يا سيد براون!' },
      { german: 'Auf Wiedersehen!', arabic: 'مع السلامة!' },
      { german: 'Einen schönen Tag noch!', arabic: 'أتمنى لك يومًا سعيدًا!' },
      { german: 'Danke, gleichfalls!', arabic: 'شكرًا، وأنت كذلك!' }
    ]
  },
  {
    id: 18,
    titleAr: 'عائلتي',
    titleDe: 'Das ist meine Familie',
    lines: [
      { german: 'Das ist meine Mutter.', arabic: 'هذه أمي.' },
      { german: 'Freut mich, Sie kennenzulernen.', arabic: 'تشرفت بمعرفتك.' },
      { german: 'Und das ist mein Vater.', arabic: 'وهذا أبي.' },
      { german: 'Guten Tag!', arabic: 'نهاركم سعيد!' }
    ]
  },
  {
    id: 19,
    titleAr: 'صديقي',
    titleDe: 'Mein Freund',
    lines: [
      { german: 'Das ist mein Freund Karim.', arabic: 'هذا صديقي كريم.' },
      { german: 'Hallo Karim!', arabic: 'مرحبًا يا كريم!' },
      { german: 'Er kommt aus Kairo.', arabic: 'إنه من القاهرة.' },
      { german: 'Oh, wie schön!', arabic: 'يا له من أمر جميل!' }
    ]
  },
  {
    id: 20,
    titleAr: 'لست بخير',
    titleDe: 'Nicht so gut',
    lines: [
      { german: "Wie geht's dir?", arabic: 'كيف حالك؟' },
      { german: 'Nicht so gut.', arabic: 'لست بخير تمامًا.' },
      { german: 'Was ist los?', arabic: 'ماذا حدث؟' },
      { german: 'Ich bin krank.', arabic: 'أنا مريض.' }
    ]
  },
  {
    id: 21,
    titleAr: 'مدة طويلة',
    titleDe: 'Lange nicht gesehen',
    lines: [
      { german: 'Lange nicht gesehen!', arabic: 'لم أرك منذ مدة طويلة!' },
      { german: "Ja, wie geht's dir?", arabic: 'نعم، كيف حالك؟' },
      { german: 'Super! Und dir?', arabic: 'رائع! وأنت؟' },
      { german: "Mir geht's prima.", arabic: 'أنا بخير تمامًا.' }
    ]
  },
  {
    id: 22,
    titleAr: 'التهجئة',
    titleDe: 'Buchstabieren',
    lines: [
      { german: 'Wie schreibt man deinen Namen?', arabic: 'كيف يُكتب اسمك؟' },
      { german: 'A-N-N-A.', arabic: 'A-N-N-A.' },
      { german: 'Danke. Und dein Nachname?', arabic: 'شكرًا. وما اسم عائلتك؟' },
      { german: 'Schmidt, mit S-C-H.', arabic: 'شميت، بحرف S-C-H.' }
    ]
  },
  {
    id: 23,
    titleAr: 'عفوًا؟',
    titleDe: 'Wie bitte?',
    lines: [
      { german: 'Wie bitte?', arabic: 'عفوًا؟ هل يمكن أن تعيد؟' },
      { german: 'Ich heiße Laila.', arabic: 'اسمي ليلى.' },
      { german: 'Können Sie das wiederholen?', arabic: 'هل يمكنك تكرار ذلك؟' },
      { german: 'Natürlich. Laila.', arabic: 'بالطبع. ليلى.' }
    ]
  },
  {
    id: 24,
    titleAr: 'لا أفهم',
    titleDe: 'Ich verstehe nicht',
    lines: [
      { german: 'Ich verstehe nicht.', arabic: 'أنا لا أفهم.' },
      { german: 'Soll ich langsamer sprechen?', arabic: 'هل أتكلم ببطء أكثر؟' },
      { german: 'Ja, bitte.', arabic: 'نعم، من فضلك.' },
      { german: 'Kein Problem.', arabic: 'لا مشكلة.' }
    ]
  },
  {
    id: 25,
    titleAr: 'بالتوفيق',
    titleDe: 'Viel Glück',
    lines: [
      { german: 'Morgen habe ich eine Prüfung.', arabic: 'عندي غدًا امتحان.' },
      { german: 'Viel Glück!', arabic: 'بالتوفيق!' },
      { german: 'Danke!', arabic: 'شكرًا!' },
      { german: 'Du schaffst das!', arabic: 'ستنجح في ذلك!' }
    ]
  },
  {
    id: 26,
    titleAr: 'الجنسية',
    titleDe: 'Nationalität',
    lines: [
      { german: 'Bist du Deutscher?', arabic: 'هل أنت ألماني؟' },
      { german: 'Nein, ich bin Ägypter.', arabic: 'لا، أنا مصري.' },
      { german: 'Und du?', arabic: 'وأنتِ؟' },
      { german: 'Ich bin Österreicherin.', arabic: 'أنا نمساوية.' }
    ]
  },
  {
    id: 27,
    titleAr: 'اللغات',
    titleDe: 'Sprachen',
    lines: [
      { german: 'Welche Sprachen sprichst du?', arabic: 'ما اللغات التي تتكلمها؟' },
      { german: 'Ich spreche Arabisch und Englisch.', arabic: 'أتكلم العربية والإنجليزية.' },
      { german: 'Und Deutsch?', arabic: 'والألمانية؟' },
      { german: 'Ja, ein bisschen Deutsch.', arabic: 'نعم، قليلًا من الألمانية.' }
    ]
  },
  {
    id: 28,
    titleAr: 'رقم الهاتف',
    titleDe: 'Telefonnummer',
    lines: [
      { german: 'Wie ist deine Telefonnummer?', arabic: 'ما رقم هاتفك؟' },
      { german: 'Meine Nummer ist 0151 234 567.', arabic: 'رقمي هو 0151 234 567.' },
      { german: 'Kannst du das wiederholen?', arabic: 'هل يمكنك أن تكرر ذلك؟' },
      { german: 'Gern.', arabic: 'بكل سرور.' }
    ]
  },
  {
    id: 29,
    titleAr: 'البريد الإلكتروني',
    titleDe: 'E-Mail',
    lines: [
      { german: 'Hast du eine E-Mail-Adresse?', arabic: 'هل لديك بريد إلكتروني؟' },
      { german: 'Ja, sie ist anna@mail.de.', arabic: 'نعم، هو anna@mail.de.' },
      { german: 'Ich schreibe dir morgen.', arabic: 'سأكتب لك غدًا.' },
      { german: 'Gut, danke!', arabic: 'حسنًا، شكرًا!' }
    ]
  },
  {
    id: 30,
    titleAr: 'العنوان',
    titleDe: 'Adresse',
    lines: [
      { german: 'Wie ist deine Adresse?', arabic: 'ما عنوانك؟' },
      { german: 'Ich wohne in der Bahnhofstraße 5.', arabic: 'أسكن في شارع المحطة رقم 5.' },
      { german: 'In welcher Stadt?', arabic: 'في أي مدينة؟' },
      { german: 'In Hamburg.', arabic: 'في هامبورغ.' }
    ]
  },
  {
    id: 31,
    titleAr: 'عيد الميلاد',
    titleDe: 'Geburtstag',
    lines: [
      { german: 'Wann hast du Geburtstag?', arabic: 'متى عيد ميلادك؟' },
      { german: 'Am 3. Mai.', arabic: 'في الثالث من مايو.' },
      { german: 'Alles Gute zum Geburtstag!', arabic: 'عيد ميلاد سعيد!' },
      { german: 'Danke schön!', arabic: 'شكرًا جزيلًا!' }
    ]
  },
  {
    id: 32,
    titleAr: 'متزوج',
    titleDe: 'Verheiratet',
    lines: [
      { german: 'Bist du verheiratet?', arabic: 'هل أنت متزوج؟' },
      { german: 'Ja, ich habe eine Frau.', arabic: 'نعم، لدي زوجة.' },
      { german: 'Habt ihr Kinder?', arabic: 'هل لديكما أطفال؟' },
      { german: 'Ja, zwei Kinder.', arabic: 'نعم، طفلان.' }
    ]
  },
  {
    id: 33,
    titleAr: 'الأطفال',
    titleDe: 'Kinder',
    lines: [
      { german: 'Hast du Kinder?', arabic: 'هل لديك أطفال؟' },
      { german: 'Ja, einen Sohn und eine Tochter.', arabic: 'نعم، ابن وابنة.' },
      { german: 'Wie alt sind sie?', arabic: 'كم عمرهما؟' },
      { german: 'Acht und fünf.', arabic: 'ثماني سنوات وخمس سنوات.' }
    ]
  },
  {
    id: 34,
    titleAr: 'الهواية',
    titleDe: 'Hobby',
    lines: [
      { german: 'Was ist dein Hobby?', arabic: 'ما هوايتك؟' },
      { german: 'Ich lese gern.', arabic: 'أحب القراءة.' },
      { german: 'Ich spiele gern Fußball.', arabic: 'أحب لعب كرة القدم.' },
      { german: 'Das ist toll!', arabic: 'هذا رائع!' }
    ]
  },
  {
    id: 35,
    titleAr: 'طقس جميل',
    titleDe: 'Schönes Wetter',
    lines: [
      { german: 'Schönes Wetter heute!', arabic: 'الطقس جميل اليوم!' },
      { german: 'Ja, die Sonne scheint.', arabic: 'نعم، الشمس مشرقة.' },
      { german: 'Aber es ist ein bisschen kalt.', arabic: 'لكنه بارد قليلًا.' },
      { german: 'Ja, nimm eine Jacke mit.', arabic: 'نعم، خذ معك سترة.' }
    ]
  },
  {
    id: 36,
    titleAr: 'في حفلة',
    titleDe: 'Auf einer Party',
    lines: [
      { german: 'Hallo, kennen wir uns?', arabic: 'مرحبًا، هل نعرف بعضنا؟' },
      { german: 'Nein, ich bin neu hier.', arabic: 'لا، أنا جديد هنا.' },
      { german: 'Ich heiße Paul.', arabic: 'اسمي بول.' },
      { german: 'Ich bin Sara.', arabic: 'أنا سارة.' }
    ]
  },
  {
    id: 37,
    titleAr: 'زميلي',
    titleDe: 'Mein Kollege',
    lines: [
      { german: 'Das ist mein Kollege Ali.', arabic: 'هذا زميلي علي.' },
      { german: 'Hallo Ali, freut mich!', arabic: 'مرحبًا يا علي، تشرفت!' },
      { german: 'Er arbeitet im Büro.', arabic: 'هو يعمل في المكتب.' },
      { german: 'Ich auch.', arabic: 'وأنا كذلك.' }
    ]
  },
  {
    id: 38,
    titleAr: 'مديري',
    titleDe: 'Mein Chef',
    lines: [
      { german: 'Guten Morgen, Chef!', arabic: 'صباح الخير يا سيدي المدير!' },
      { german: 'Guten Morgen! Alles in Ordnung?', arabic: 'صباح الخير! هل كل شيء على ما يرام؟' },
      { german: 'Ja, alles gut.', arabic: 'نعم، كل شيء بخير.' },
      { german: 'Dann fangen wir an.', arabic: 'إذًا لنبدأ.' }
    ]
  },
  {
    id: 39,
    titleAr: 'الجار الجديد',
    titleDe: 'Neuer Nachbar',
    lines: [
      { german: 'Guten Tag, ich bin Ihr neuer Nachbar.', arabic: 'نهارك سعيد، أنا جاركم الجديد.' },
      { german: 'Willkommen im Haus!', arabic: 'أهلًا بك في العمارة!' },
      { german: 'Ich wohne im dritten Stock.', arabic: 'أسكن في الطابق الثالث.' },
      { german: 'Ich im ersten.', arabic: 'وأنا في الأول.' }
    ]
  },
  {
    id: 40,
    titleAr: 'المساعدة',
    titleDe: 'Hilfe',
    lines: [
      { german: 'Kannst du mir helfen?', arabic: 'هل تستطيع مساعدتي؟' },
      { german: 'Ja, gern. Was brauchst du?', arabic: 'نعم، بكل سرور. ماذا تحتاج؟' },
      { german: 'Ich suche meinen Schlüssel.', arabic: 'أبحث عن مفتاحي.' },
      { german: 'Er liegt auf dem Tisch.', arabic: 'إنه على الطاولة.' }
    ]
  },
  {
    id: 41,
    titleAr: 'الأسرة',
    titleDe: 'Die Familie',
    lines: [
      { german: 'Wie geht es deiner Familie?', arabic: 'كيف حال أسرتك؟' },
      { german: 'Danke, allen geht es gut.', arabic: 'شكرًا، الجميع بخير.' },
      { german: 'Das freut mich.', arabic: 'هذا يسعدني.' },
      { german: 'Grüß sie von mir!', arabic: 'سلّم عليهم من أجلي!' }
    ]
  },
  {
    id: 42,
    titleAr: 'التحيات',
    titleDe: 'Grüße',
    lines: [
      { german: 'Grüß deine Mutter von mir!', arabic: 'سلّم على والدتك من أجلي!' },
      { german: 'Das mache ich.', arabic: 'سأفعل ذلك.' },
      { german: 'Danke dir!', arabic: 'شكرًا لك!' },
      { german: 'Gern.', arabic: 'بكل سرور.' }
    ]
  },
  {
    id: 43,
    titleAr: 'أهلًا وسهلًا',
    titleDe: 'Willkommen',
    lines: [
      { german: 'Herzlich willkommen!', arabic: 'أهلًا وسهلًا بك!' },
      { german: 'Danke für die Einladung.', arabic: 'شكرًا على الدعوة.' },
      { german: 'Komm herein!', arabic: 'تفضل بالدخول!' },
      { german: 'Gern.', arabic: 'بكل سرور.' }
    ]
  },
  {
    id: 44,
    titleAr: 'الدعوة',
    titleDe: 'Einladung',
    lines: [
      { german: 'Möchtest du zum Essen kommen?', arabic: 'هل تريد أن تأتي إلى العشاء؟' },
      { german: 'Ja, gern! Wann?', arabic: 'نعم، بكل سرور! متى؟' },
      { german: 'Am Samstag um sieben.', arabic: 'يوم السبت في السابعة.' },
      { german: 'Perfekt, ich komme.', arabic: 'رائع، سآتي.' }
    ]
  },
  {
    id: 45,
    titleAr: 'شكرًا على الحضور',
    titleDe: 'Danke fürs Kommen',
    lines: [
      { german: 'Danke, dass du gekommen bist.', arabic: 'شكرًا لأنك أتيت.' },
      { german: 'Gern geschehen!', arabic: 'على الرحب والسعة!' },
      { german: 'Es war ein schöner Abend.', arabic: 'كانت أمسية جميلة.' },
      { german: 'Ja, das finde ich auch.', arabic: 'نعم، أراها كذلك أيضًا.' }
    ]
  },
  {
    id: 46,
    titleAr: 'رحلة سعيدة',
    titleDe: 'Gute Reise',
    lines: [
      { german: 'Morgen fahre ich nach Berlin.', arabic: 'غدًا أسافر إلى برلين.' },
      { german: 'Gute Reise!', arabic: 'رحلة سعيدة!' },
      { german: 'Danke!', arabic: 'شكرًا!' },
      { german: 'Melde dich, wenn du da bist.', arabic: 'أخبرني عندما تصل.' }
    ]
  },
  {
    id: 47,
    titleAr: 'الشفاء العاجل',
    titleDe: 'Gute Besserung',
    lines: [
      { german: 'Ich habe Fieber.', arabic: 'عندي حمى.' },
      { german: 'Oh nein! Gute Besserung!', arabic: 'يا للأسف! الشفاء العاجل!' },
      { german: 'Danke schön.', arabic: 'شكرًا جزيلًا.' },
      { german: 'Ruh dich gut aus.', arabic: 'استرح جيدًا.' }
    ]
  },
  {
    id: 48,
    titleAr: 'عافاك الله',
    titleDe: 'Gesundheit',
    lines: [
      { german: 'Hatschi!', arabic: 'عطسة!' },
      { german: 'Gesundheit!', arabic: 'عافاك الله!' },
      { german: 'Danke.', arabic: 'شكرًا.' },
      { german: 'Bist du erkältet?', arabic: 'هل أصبت بالزكام؟' },
      { german: 'Ja, ein bisschen.', arabic: 'نعم، قليلًا.' }
    ]
  },
  {
    id: 49,
    titleAr: 'التهنئة',
    titleDe: 'Glückwunsch',
    lines: [
      { german: 'Ich habe die Prüfung bestanden!', arabic: 'نجحت في الامتحان!' },
      { german: 'Herzlichen Glückwunsch!', arabic: 'تهانينا القلبية!' },
      { german: 'Danke, ich bin so froh.', arabic: 'شكرًا، أنا سعيد جدًا.' },
      { german: 'Das hast du verdient.', arabic: 'أنت تستحق ذلك.' }
    ]
  },
  {
    id: 50,
    titleAr: 'عيد الميلاد',
    titleDe: 'Frohe Weihnachten',
    lines: [
      { german: 'Frohe Weihnachten!', arabic: 'عيد ميلاد مجيد!' },
      { german: 'Danke, dir auch!', arabic: 'شكرًا، وأنت كذلك!' },
      { german: 'Habt ihr Pläne?', arabic: 'هل لديكم خطط؟' },
      { german: 'Wir feiern mit der Familie.', arabic: 'سنحتفل مع العائلة.' }
    ]
  },
  {
    id: 51,
    titleAr: 'السنة الجديدة',
    titleDe: 'Neues Jahr',
    lines: [
      { german: 'Frohes neues Jahr!', arabic: 'سنة جديدة سعيدة!' },
      { german: 'Dir auch, alles Gute!', arabic: 'وأنت أيضًا، كل التوفيق!' },
      { german: 'Viel Gesundheit!', arabic: 'تمنياتي لك بالصحة!' },
      { german: 'Und viel Glück!', arabic: 'وبالحظ السعيد!' }
    ]
  },
  {
    id: 52,
    titleAr: 'بالهناء والعافية',
    titleDe: 'Guten Appetit',
    lines: [
      { german: 'Das Essen ist fertig.', arabic: 'الطعام جاهز.' },
      { german: 'Guten Appetit!', arabic: 'بالهناء والعافية!' },
      { german: 'Danke, gleichfalls.', arabic: 'شكرًا، وأنت كذلك.' },
      { german: 'Es riecht lecker.', arabic: 'رائحته طيبة.' }
    ]
  },
  {
    id: 53,
    titleAr: 'في صحتك',
    titleDe: 'Prost',
    lines: [
      { german: 'Prost!', arabic: 'في صحتك!' },
      { german: 'Zum Wohl!', arabic: 'بالعافية!' },
      { german: 'Auf deine Gesundheit!', arabic: 'نخب صحتك!' },
      { german: 'Auf uns!', arabic: 'نخبنا!' }
    ]
  },
  {
    id: 54,
    titleAr: 'تكلم ببطء',
    titleDe: 'Langsamer sprechen',
    lines: [
      { german: 'Sprechen Sie bitte langsamer.', arabic: 'تكلم ببطء من فضلك.' },
      { german: 'Natürlich. Verstehen Sie jetzt?', arabic: 'بالطبع. هل تفهم الآن؟' },
      { german: 'Ja, viel besser.', arabic: 'نعم، أفضل بكثير.' },
      { german: 'Gut.', arabic: 'حسنًا.' }
    ]
  },
  {
    id: 55,
    titleAr: 'المعنى',
    titleDe: 'Bedeutung',
    lines: [
      { german: 'Was bedeutet das Wort?', arabic: 'ما معنى هذه الكلمة؟' },
      { german: 'Es bedeutet "Haus".', arabic: 'معناها "منزل".' },
      { german: 'Wie schreibt man es?', arabic: 'كيف تُكتب؟' },
      { german: 'H-A-U-S.', arabic: 'H-A-U-S.' }
    ]
  },
  {
    id: 56,
    titleAr: 'كيف نقول',
    titleDe: 'Wie sagt man',
    lines: [
      { german: 'Wie sagt man "Thank you" auf Deutsch?', arabic: 'كيف نقول "Thank you" بالألمانية؟' },
      { german: 'Man sagt "Danke".', arabic: 'نقول "Danke".' },
      { german: 'Und "Please"?', arabic: 'و"Please"؟' },
      { german: 'Man sagt "Bitte".', arabic: 'نقول "Bitte".' }
    ]
  },
  {
    id: 57,
    titleAr: 'ما هذا؟',
    titleDe: 'Was ist das?',
    lines: [
      { german: 'Was ist das?', arabic: 'ما هذا؟' },
      { german: 'Das ist ein Buch.', arabic: 'هذا كتاب.' },
      { german: 'Und das?', arabic: 'وهذا؟' },
      { german: 'Das ist ein Stift.', arabic: 'هذا قلم.' }
    ]
  },
  {
    id: 58,
    titleAr: 'من هذه؟',
    titleDe: 'Wer ist das?',
    lines: [
      { german: 'Wer ist das?', arabic: 'من هذه؟' },
      { german: 'Das ist meine Schwester.', arabic: 'هذه أختي.' },
      { german: 'Wie heißt sie?', arabic: 'ما اسمها؟' },
      { german: 'Sie heißt Mona.', arabic: 'اسمها منى.' }
    ]
  },
  {
    id: 59,
    titleAr: 'الهاتف',
    titleDe: 'Das Telefon',
    lines: [
      { german: 'Ist das dein Telefon?', arabic: 'هل هذا هاتفك؟' },
      { german: 'Ja, das ist meins.', arabic: 'نعم، هو لي.' },
      { german: 'Es ist neu.', arabic: 'إنه جديد.' },
      { german: 'Es sieht schön aus.', arabic: 'يبدو جميلًا.' }
    ]
  },
  {
    id: 60,
    titleAr: 'طالب',
    titleDe: 'Student',
    lines: [
      { german: 'Bist du Student?', arabic: 'هل أنت طالب؟' },
      { german: 'Ja, ich studiere Medizin.', arabic: 'نعم، أدرس الطب.' },
      { german: 'Gefällt dir das Studium?', arabic: 'هل تعجبك الدراسة؟' },
      { german: 'Ja, aber es ist schwer.', arabic: 'نعم، لكنها صعبة.' }
    ]
  },
  {
    id: 61,
    titleAr: 'التأخير',
    titleDe: 'Ich bin spät dran',
    lines: [
      { german: 'Entschuldigung für die Verspätung.', arabic: 'أعتذر عن التأخير.' },
      { german: 'Kein Problem, komm rein.', arabic: 'لا مشكلة، تفضل بالدخول.' },
      { german: 'Der Bus war spät.', arabic: 'تأخرت الحافلة.' },
      { german: 'Setz dich bitte.', arabic: 'اجلس من فضلك.' }
    ]
  },
  {
    id: 62,
    titleAr: 'هل المكان شاغر؟',
    titleDe: 'Ist hier frei?',
    lines: [
      { german: 'Ist hier noch frei?', arabic: 'هل هذا المكان شاغر؟' },
      { german: 'Ja, bitte setzen Sie sich.', arabic: 'نعم، تفضل بالجلوس.' },
      { german: 'Danke schön.', arabic: 'شكرًا جزيلًا.' },
      { german: 'Gern.', arabic: 'بكل سرور.' }
    ]
  },
  {
    id: 63,
    titleAr: 'لحظة من فضلك',
    titleDe: 'Einen Moment',
    lines: [
      { german: 'Einen Moment, bitte.', arabic: 'لحظة من فضلك.' },
      { german: 'Ich warte gern.', arabic: 'سأنتظر بكل سرور.' },
      { german: 'Danke für Ihre Geduld.', arabic: 'شكرًا على صبرك.' },
      { german: 'Kein Problem.', arabic: 'لا مشكلة.' }
    ]
  },
  {
    id: 64,
    titleAr: 'على الهاتف',
    titleDe: 'Am Telefon',
    lines: [
      { german: 'Hallo, hier ist Anna.', arabic: 'مرحبًا، أنا آنا.' },
      { german: "Hallo Anna! Wie geht's?", arabic: 'مرحبًا يا آنا! كيف حالك؟' },
      { german: 'Gut. Hast du Zeit?', arabic: 'بخير. هل لديك وقت؟' },
      { german: 'Ja, sicher.', arabic: 'نعم، بالتأكيد.' }
    ]
  },
  {
    id: 65,
    titleAr: 'رقم خاطئ',
    titleDe: 'Falsch verbunden',
    lines: [
      { german: 'Ist dort Herr Weber?', arabic: 'هل هذا السيد فيبر؟' },
      { german: 'Nein, Sie sind falsch verbunden.', arabic: 'لا، لقد اتصلت بالرقم الخطأ.' },
      { german: 'Oh, Entschuldigung!', arabic: 'أوه، المعذرة!' },
      { german: 'Kein Problem.', arabic: 'لا مشكلة.' }
    ]
  },
  {
    id: 66,
    titleAr: 'معاودة الاتصال',
    titleDe: 'Rückruf',
    lines: [
      { german: 'Er ist gerade nicht da.', arabic: 'إنه غير موجود الآن.' },
      { german: 'Kann er mich zurückrufen?', arabic: 'هل يمكنه أن يعاود الاتصال بي؟' },
      { german: 'Natürlich. Wie ist Ihr Name?', arabic: 'بالطبع. ما اسمك؟' },
      { german: 'Mein Name ist Hassan.', arabic: 'اسمي حسن.' }
    ]
  },
  {
    id: 67,
    titleAr: 'رسالة',
    titleDe: 'Nachricht',
    lines: [
      { german: 'Bis später!', arabic: 'إلى اللقاء لاحقًا!' },
      { german: 'Ich schreibe dir eine Nachricht.', arabic: 'سأرسل لك رسالة.' },
      { german: 'Gut, bis dann!', arabic: 'حسنًا، إلى اللقاء!' },
      { german: 'Tschüss!', arabic: 'مع السلامة!' }
    ]
  },
  {
    id: 68,
    titleAr: 'اللقاء القادم',
    titleDe: 'Wiedersehen',
    lines: [
      { german: 'Wann sehen wir uns wieder?', arabic: 'متى نلتقي مرة أخرى؟' },
      { german: 'Nächste Woche vielleicht.', arabic: 'ربما الأسبوع القادم.' },
      { german: 'Das wäre schön.', arabic: 'سيكون ذلك جميلًا.' },
      { german: 'Ich rufe dich an.', arabic: 'سأتصل بك.' }
    ]
  },
  {
    id: 69,
    titleAr: 'التعريف بالنفس',
    titleDe: 'Sich vorstellen',
    lines: [
      { german: 'Darf ich mich vorstellen?', arabic: 'هل يمكنني أن أعرّف بنفسي؟' },
      { german: 'Ja, bitte.', arabic: 'نعم، تفضل.' },
      { german: 'Mein Name ist Ahmed Samir.', arabic: 'اسمي أحمد سمير.' },
      { german: 'Sehr erfreut.', arabic: 'تشرفت جدًا.' }
    ]
  },
  {
    id: 70,
    titleAr: 'تحية الطبيب',
    titleDe: 'Beim Arzt begrüßen',
    lines: [
      { german: 'Guten Tag, Herr Doktor.', arabic: 'نهارك سعيد يا دكتور.' },
      { german: 'Guten Tag! Was kann ich für Sie tun?', arabic: 'نهارك سعيد! بماذا يمكنني أن أخدمك؟' },
      { german: 'Ich habe eine Frage.', arabic: 'عندي سؤال.' },
      { german: 'Bitte, fragen Sie.', arabic: 'تفضل، اسأل.' }
    ]
  },
  {
    id: 71,
    titleAr: 'أنت أم حضرتك',
    titleDe: 'Du oder Sie',
    lines: [
      { german: 'Darf ich du sagen?', arabic: 'هل يمكنني أن أخاطبك بصيغة "أنت"؟' },
      { german: 'Ja, natürlich.', arabic: 'نعم، بالطبع.' },
      { german: 'Ich bin Jan.', arabic: 'أنا يان.' },
      { german: 'Und ich bin Eva.', arabic: 'وأنا إيفا.' }
    ]
  },
  {
    id: 72,
    titleAr: 'الدراسة',
    titleDe: 'Studium',
    lines: [
      { german: 'Was machst du?', arabic: 'ماذا تفعل؟' },
      { german: 'Ich bin Student.', arabic: 'أنا طالب.' },
      { german: 'Was studierst du?', arabic: 'ماذا تدرس؟' },
      { german: 'Ich studiere Informatik.', arabic: 'أدرس علوم الحاسوب.' }
    ]
  },
  {
    id: 73,
    titleAr: 'هل تعمل هنا؟',
    titleDe: 'Arbeitest du hier?',
    lines: [
      { german: 'Arbeitest du hier?', arabic: 'هل تعمل هنا؟' },
      { german: 'Ja, seit zwei Jahren.', arabic: 'نعم، منذ سنتين.' },
      { german: 'Gefällt dir die Arbeit?', arabic: 'هل يعجبك العمل؟' },
      { german: 'Ja, sehr.', arabic: 'نعم، كثيرًا.' }
    ]
  },
  {
    id: 74,
    titleAr: 'لماذا الألمانية؟',
    titleDe: 'Warum Deutsch?',
    lines: [
      { german: 'Warum lernst du Deutsch?', arabic: 'لماذا تتعلم الألمانية؟' },
      { german: 'Ich möchte in Deutschland arbeiten.', arabic: 'أريد أن أعمل في ألمانيا.' },
      { german: 'Das ist ein guter Plan.', arabic: 'هذه خطة جيدة.' },
      { german: 'Danke.', arabic: 'شكرًا.' }
    ]
  },
  {
    id: 75,
    titleAr: 'منذ متى',
    titleDe: 'Seit wann',
    lines: [
      { german: 'Wie lange lernst du schon Deutsch?', arabic: 'منذ متى تتعلم الألمانية؟' },
      { german: 'Seit einem Jahr.', arabic: 'منذ سنة.' },
      { german: 'Das ist super!', arabic: 'هذا رائع!' },
      { german: 'Ich übe jeden Tag.', arabic: 'أتدرب كل يوم.' }
    ]
  },
  {
    id: 76,
    titleAr: 'التدرب معًا',
    titleDe: 'Zusammen üben',
    lines: [
      { german: 'Wollen wir zusammen üben?', arabic: 'هل نتدرب معًا؟' },
      { german: 'Ja, gute Idee!', arabic: 'نعم، فكرة جيدة!' },
      { german: 'Wann hast du Zeit?', arabic: 'متى يكون لديك وقت؟' },
      { german: 'Heute Abend.', arabic: 'هذا المساء.' }
    ]
  },
  {
    id: 77,
    titleAr: 'هل فهمت؟',
    titleDe: 'Verstanden?',
    lines: [
      { german: 'Hast du das verstanden?', arabic: 'هل فهمت ذلك؟' },
      { german: 'Ja, jetzt ist es klar.', arabic: 'نعم، أصبح الأمر واضحًا الآن.' },
      { german: 'Sehr gut!', arabic: 'ممتاز!' },
      { german: 'Danke für die Erklärung.', arabic: 'شكرًا على الشرح.' }
    ]
  },
  {
    id: 78,
    titleAr: 'هل هذا صحيح؟',
    titleDe: 'Richtig?',
    lines: [
      { german: 'Ist das richtig?', arabic: 'هل هذا صحيح؟' },
      { german: 'Ja, das ist richtig.', arabic: 'نعم، هذا صحيح.' },
      { german: 'Super!', arabic: 'رائع!' },
      { german: 'Gut gemacht!', arabic: 'أحسنت!' }
    ]
  },
  {
    id: 79,
    titleAr: 'مرة أخرى',
    titleDe: 'Noch einmal',
    lines: [
      { german: 'Noch einmal, bitte.', arabic: 'مرة أخرى من فضلك.' },
      { german: 'Gern. Ich heiße Nora.', arabic: 'بكل سرور. اسمي نورا.' },
      { german: 'Nora?', arabic: 'نورا؟' },
      { german: 'Ja, genau.', arabic: 'نعم، تمامًا.' }
    ]
  },
  {
    id: 80,
    titleAr: 'الاختبار',
    titleDe: 'Der Test',
    lines: [
      { german: 'Wie war dein Test?', arabic: 'كيف كان اختبارك؟' },
      { german: 'Sehr gut! Ich habe eine Eins.', arabic: 'ممتاز! حصلت على أعلى درجة.' },
      { german: 'Wow, gratuliere!', arabic: 'رائع، أهنئك!' },
      { german: 'Danke!', arabic: 'شكرًا!' }
    ]
  },
  {
    id: 81,
    titleAr: 'النسيان',
    titleDe: 'Vergessen',
    lines: [
      { german: 'Ich habe deinen Namen vergessen.', arabic: 'لقد نسيت اسمك.' },
      { german: 'Kein Problem. Ich bin Yasmin.', arabic: 'لا مشكلة. أنا ياسمين.' },
      { german: 'Danke, Yasmin.', arabic: 'شكرًا يا ياسمين.' },
      { german: 'Gern.', arabic: 'بكل سرور.' }
    ]
  },
  {
    id: 82,
    titleAr: 'عطلة أسبوع سعيدة',
    titleDe: 'Schönes Wochenende',
    lines: [
      { german: 'Schönes Wochenende!', arabic: 'عطلة أسبوع سعيدة!' },
      { german: 'Danke, gleichfalls!', arabic: 'شكرًا، وأنت كذلك!' },
      { german: 'Was machst du?', arabic: 'ماذا ستفعل؟' },
      { german: 'Ich besuche meine Eltern.', arabic: 'سأزور والديّ.' }
    ]
  },
  {
    id: 83,
    titleAr: 'يوم سعيد',
    titleDe: 'Schönen Tag',
    lines: [
      { german: 'Einen schönen Tag!', arabic: 'يومًا سعيدًا!' },
      { german: 'Danke, dir auch!', arabic: 'شكرًا، وأنت كذلك!' },
      { german: 'Bis später.', arabic: 'إلى اللقاء لاحقًا.' },
      { german: 'Bis dann!', arabic: 'إلى اللقاء!' }
    ]
  },
  {
    id: 84,
    titleAr: 'إجازة سعيدة',
    titleDe: 'Schöne Ferien',
    lines: [
      { german: 'Schöne Ferien!', arabic: 'إجازة سعيدة!' },
      { german: 'Danke! Ich fahre ans Meer.', arabic: 'شكرًا! سأذهب إلى البحر.' },
      { german: 'Wie schön!', arabic: 'ما أجمل ذلك!' },
      { german: 'Ich schicke dir ein Foto.', arabic: 'سأرسل لك صورة.' }
    ]
  },
  {
    id: 85,
    titleAr: 'إلى اللقاء لاحقًا',
    titleDe: 'Bis später',
    lines: [
      { german: 'Ich gehe jetzt einkaufen.', arabic: 'سأذهب الآن للتسوق.' },
      { german: 'Okay, bis später!', arabic: 'حسنًا، إلى اللقاء لاحقًا!' },
      { german: 'Brauchst du etwas?', arabic: 'هل تحتاج إلى شيء؟' },
      { german: 'Nein, danke.', arabic: 'لا، شكرًا.' }
    ]
  },
  {
    id: 86,
    titleAr: 'هل ما زلت هناك؟',
    titleDe: 'Bist du noch da?',
    lines: [
      { german: 'Bist du noch da?', arabic: 'هل ما زلت هناك؟' },
      { german: 'Ja, ich bin hier.', arabic: 'نعم، أنا هنا.' },
      { german: 'Ich komme gleich.', arabic: 'سأصل حالًا.' },
      { german: 'Ich warte.', arabic: 'سأنتظر.' }
    ]
  },
  {
    id: 87,
    titleAr: 'هل كل شيء بخير؟',
    titleDe: 'Alles klar?',
    lines: [
      { german: 'Alles klar?', arabic: 'هل كل شيء بخير؟' },
      { german: 'Ja, alles klar.', arabic: 'نعم، كل شيء بخير.' },
      { german: 'Und bei dir?', arabic: 'وأنت؟' },
      { german: 'Auch alles klar.', arabic: 'وأنا كذلك.' }
    ]
  },
  {
    id: 88,
    titleAr: 'ما الجديد؟',
    titleDe: "Was gibt's Neues?",
    lines: [
      { german: 'Was gibt es Neues?', arabic: 'ما الجديد؟' },
      { german: 'Nicht viel. Und bei dir?', arabic: 'ليس كثيرًا. وأنت؟' },
      { german: 'Ich habe eine neue Arbeit.', arabic: 'حصلت على عمل جديد.' },
      { german: 'Das freut mich für dich!', arabic: 'هذا يسعدني من أجلك!' }
    ]
  },
  {
    id: 89,
    titleAr: 'كيف تسير الأمور؟',
    titleDe: "Wie läuft's?",
    lines: [
      { german: 'Wie läuft die Arbeit?', arabic: 'كيف يسير العمل؟' },
      { german: 'Ganz gut, aber viel zu tun.', arabic: 'جيد جدًا، لكن لدي الكثير من العمل.' },
      { german: 'Das kenne ich.', arabic: 'أعرف هذا الشعور.' },
      { german: 'Hoffentlich wird es bald ruhiger.', arabic: 'آمل أن تهدأ الأمور قريبًا.' }
    ]
  },
  {
    id: 90,
    titleAr: 'متعب',
    titleDe: 'Müde',
    lines: [
      { german: 'Du siehst müde aus.', arabic: 'تبدو متعبًا.' },
      { german: 'Ja, ich habe schlecht geschlafen.', arabic: 'نعم، لم أنم جيدًا.' },
      { german: 'Trink einen Kaffee.', arabic: 'اشرب فنجان قهوة.' },
      { german: 'Gute Idee.', arabic: 'فكرة جيدة.' }
    ]
  },
  {
    id: 91,
    titleAr: 'سعيد',
    titleDe: 'Glücklich',
    lines: [
      { german: 'Du lachst so viel!', arabic: 'أنت تضحك كثيرًا!' },
      { german: 'Ja, ich bin glücklich.', arabic: 'نعم، أنا سعيد.' },
      { german: 'Warum?', arabic: 'لماذا؟' },
      { german: 'Ich habe eine neue Wohnung.', arabic: 'حصلت على شقة جديدة.' }
    ]
  },
  {
    id: 92,
    titleAr: 'حزين',
    titleDe: 'Traurig',
    lines: [
      { german: 'Du bist traurig, oder?', arabic: 'أنت حزين، أليس كذلك؟' },
      { german: 'Ja, ein bisschen.', arabic: 'نعم، قليلًا.' },
      { german: 'Möchtest du reden?', arabic: 'هل تريد أن تتحدث؟' },
      { german: 'Danke, das ist nett.', arabic: 'شكرًا، هذا لطف منك.' }
    ]
  },
  {
    id: 93,
    titleAr: 'الجوع',
    titleDe: 'Hunger',
    lines: [
      { german: 'Ich habe Hunger.', arabic: 'أنا جائع.' },
      { german: 'Ich auch. Gehen wir essen?', arabic: 'وأنا أيضًا. هل نذهب لنأكل؟' },
      { german: 'Gern. Was möchtest du?', arabic: 'بكل سرور. ماذا تريد؟' },
      { german: 'Eine Suppe.', arabic: 'حساء.' }
    ]
  },
  {
    id: 94,
    titleAr: 'العطش',
    titleDe: 'Durst',
    lines: [
      { german: 'Ich habe Durst.', arabic: 'أنا عطشان.' },
      { german: 'Hier ist Wasser.', arabic: 'هذا ماء.' },
      { german: 'Danke schön.', arabic: 'شكرًا جزيلًا.' },
      { german: 'Bitte sehr.', arabic: 'عفوًا.' }
    ]
  },
  {
    id: 95,
    titleAr: 'برد',
    titleDe: 'Kalt',
    lines: [
      { german: 'Mir ist kalt.', arabic: 'أشعر بالبرد.' },
      { german: 'Mach das Fenster zu.', arabic: 'أغلق النافذة.' },
      { german: 'Gut, jetzt ist es besser.', arabic: 'جيد، الآن أفضل.' },
      { german: 'Willst du einen Tee?', arabic: 'هل تريد شايًا؟' },
      { german: 'Ja, gern.', arabic: 'نعم بكل سرور.' }
    ]
  },
  {
    id: 96,
    titleAr: 'حر',
    titleDe: 'Heiß',
    lines: [
      { german: 'Mir ist heiß.', arabic: 'أشعر بالحر.' },
      { german: 'Mach das Fenster auf.', arabic: 'افتح النافذة.' },
      { german: 'Gute Idee.', arabic: 'فكرة جيدة.' },
      { german: 'Und trink Wasser.', arabic: 'واشرب ماءً.' }
    ]
  },
  {
    id: 97,
    titleAr: 'الموافقة',
    titleDe: 'Zustimmen',
    lines: [
      { german: 'Wollen wir gehen?', arabic: 'هل نذهب؟' },
      { german: 'Ja, gern.', arabic: 'نعم، بكل سرور.' },
      { german: 'Ich hole meine Jacke.', arabic: 'سأحضر سترتي.' },
      { german: 'Ich warte draußen.', arabic: 'سأنتظر في الخارج.' }
    ]
  },
  {
    id: 98,
    titleAr: 'الاعتذار',
    titleDe: 'Ablehnen',
    lines: [
      { german: 'Kommst du mit ins Kino?', arabic: 'هل تأتي معي إلى السينما؟' },
      { german: 'Heute leider nicht.', arabic: 'اليوم للأسف لا.' },
      { german: 'Schade! Vielleicht morgen?', arabic: 'يا للأسف! ربما غدًا؟' },
      { german: 'Ja, morgen gern.', arabic: 'نعم، غدًا بكل سرور.' }
    ]
  },
  {
    id: 99,
    titleAr: 'ربما',
    titleDe: 'Vielleicht',
    lines: [
      { german: 'Kommst du am Samstag?', arabic: 'هل ستأتي يوم السبت؟' },
      { german: 'Vielleicht. Ich weiß es noch nicht.', arabic: 'ربما. لا أعرف بعد.' },
      { german: 'Sag mir bitte Bescheid.', arabic: 'أخبرني من فضلك.' },
      { german: 'Mache ich.', arabic: 'سأفعل.' }
    ]
  },
  {
    id: 100,
    titleAr: 'الختام',
    titleDe: 'Zum Abschluss',
    lines: [
      { german: 'Du sprichst schon gut Deutsch!', arabic: 'أنت تتكلم الألمانية جيدًا بالفعل!' },
      { german: 'Danke, du bist sehr nett.', arabic: 'شكرًا، أنت لطيف جدًا.' },
      { german: 'Wir sehen uns bald.', arabic: 'سنلتقي قريبًا.' },
      { german: 'Ja, bis bald!', arabic: 'نعم، إلى اللقاء قريبًا!' }
    ]
  }
];

export default function BegruessungGesprachePage() {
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
      das: '#ffffff',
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
      return (
        <React.Fragment key={idx}>
          <span style={{ color: '#ffffff' }}>{word}</span>{' '}
        </React.Fragment>
      );
    });
  };

  const filteredData = begruessungConversationsData.filter(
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
          min-width: 26px;
          height: 22px;
          padding: 0 6px;
          border-radius: 12px;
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
          color: #ffffff;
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
          color: #ffffff;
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

      <h1 className="page-title">محادثات التحية والتعارف باللغة الألمانية</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن محادثة، رقم، أو جملة..."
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