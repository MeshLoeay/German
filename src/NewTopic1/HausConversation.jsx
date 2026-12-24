import React, { useState } from 'react';

const allConversationsData = [
  {
    id: 1,
    titleAr: 'الشقة',
    titleDe: 'Die Wohnung',
    lines: [
      { german: 'Wie gefällt dir die Wohnung?', arabic: 'كيف تجد الشقة؟' },
      { german: 'Sie ist hell und groß.', arabic: 'إنها مضيئة وواسعة.' },
      { german: 'Wie viele Zimmer hat sie?', arabic: 'كم غرفة فيها؟' },
      { german: 'Drei Zimmer.', arabic: 'ثلاث غرف.' }
    ]
  },
  {
    id: 2,
    titleAr: 'المنزل',
    titleDe: 'Das Haus',
    lines: [
      { german: 'Wohnt ihr in einem Haus?', arabic: 'هل تسكنون في منزل؟' },
      { german: 'Ja, mit einem Garten.', arabic: 'نعم، مع حديقة.' },
      { german: 'Wie schön!', arabic: 'ما أجمل ذلك!' },
      { german: 'Kommt uns besuchen!', arabic: 'زورونا!' }
    ]
  },
  {
    id: 3,
    titleAr: 'غرفة المعيشة',
    titleDe: 'Das Wohnzimmer',
    lines: [
      { german: 'Das ist unser Wohnzimmer.', arabic: 'هذه غرفة معيشتنا.' },
      { german: 'Es ist gemütlich.', arabic: 'إنها مريحة.' },
      { german: 'Wir sehen hier fern.', arabic: 'نشاهد التلفاز هنا.' },
      { german: 'Und lesen.', arabic: 'ونقرأ أيضًا.' }
    ]
  },
  {
    id: 4,
    titleAr: 'غرفة النوم',
    titleDe: 'Das Schlafzimmer',
    lines: [
      { german: 'Wo ist das Schlafzimmer?', arabic: 'أين غرفة النوم؟' },
      { german: 'Gleich links.', arabic: 'على اليسار مباشرة.' },
      { german: 'Es ist ruhig.', arabic: 'إنها هادئة.' },
      { german: 'Ja, zum Glück.', arabic: 'نعم، لحسن الحظ.' }
    ]
  },
  {
    id: 5,
    titleAr: 'المطبخ',
    titleDe: 'Die Küche',
    lines: [
      { german: 'Die Küche ist klein.', arabic: 'المطبخ صغير.' },
      { german: 'Aber sie ist modern.', arabic: 'لكنه عصري.' },
      { german: 'Kochst du gern?', arabic: 'هل تحب الطبخ؟' },
      { german: 'Ja, jeden Tag.', arabic: 'نعم، كل يوم.' }
    ]
  },
  {
    id: 6,
    titleAr: 'الحمام',
    titleDe: 'Das Badezimmer',
    lines: [
      { german: 'Wo ist das Bad, bitte?', arabic: 'أين الحمام من فضلك؟' },
      { german: 'Die zweite Tür rechts.', arabic: 'الباب الثاني على اليمين.' },
      { german: 'Danke.', arabic: 'شكرًا.' },
      { german: 'Bitte.', arabic: 'عفوًا.' }
    ]
  },
  {
    id: 7,
    titleAr: 'المرحاض',
    titleDe: 'Die Toilette',
    lines: [
      { german: 'Entschuldigung, wo ist die Toilette?', arabic: 'عذرًا، أين المرحاض؟' },
      { german: 'Im Flur, links.', arabic: 'في الممر، على اليسار.' },
      { german: 'Vielen Dank.', arabic: 'شكرًا جزيلًا.' },
      { german: 'Gern geschehen.', arabic: 'على الرحب والسعة.' }
    ]
  },
  {
    id: 8,
    titleAr: 'غرفة الأطفال',
    titleDe: 'Das Kinderzimmer',
    lines: [
      { german: 'Das ist das Kinderzimmer.', arabic: 'هذه غرفة الأطفال.' },
      { german: 'Es ist bunt!', arabic: 'إنها ملونة!' },
      { german: 'Die Kinder malen gern.', arabic: 'الأطفال يحبون الرسم.' },
      { german: 'Das sieht man.', arabic: 'هذا واضح.' }
    ]
  },
  {
    id: 9,
    titleAr: 'الشرفة',
    titleDe: 'Der Balkon',
    lines: [
      { german: 'Wir haben einen Balkon.', arabic: 'لدينا شرفة.' },
      { german: 'Darf ich rausgehen?', arabic: 'هل يمكنني الخروج إليها؟' },
      { german: 'Ja, bitte.', arabic: 'نعم، تفضل.' },
      { german: 'Was für eine Aussicht!', arabic: 'يا لها من إطلالة!' }
    ]
  },
  {
    id: 10,
    titleAr: 'الحديقة',
    titleDe: 'Der Garten',
    lines: [
      { german: 'Euer Garten ist wunderschön.', arabic: 'حديقتكم جميلة جدًا.' },
      { german: 'Danke, ich pflege ihn gern.', arabic: 'شكرًا، أحب العناية بها.' },
      { german: 'Was pflanzt du?', arabic: 'ماذا تزرع؟' },
      { german: 'Tomaten und Blumen.', arabic: 'طماطم وأزهارًا.' }
    ]
  },
  {
    id: 11,
    titleAr: 'الطاولة',
    titleDe: 'Der Tisch',
    lines: [
      { german: 'Stell das Glas auf den Tisch.', arabic: 'ضع الكأس على الطاولة.' },
      { german: 'Hier?', arabic: 'هنا؟' },
      { german: 'Ja, genau.', arabic: 'نعم، تمامًا.' },
      { german: 'Danke.', arabic: 'شكرًا.' }
    ]
  },
  {
    id: 12,
    titleAr: 'الكرسي',
    titleDe: 'Der Stuhl',
    lines: [
      { german: 'Hast du noch einen Stuhl?', arabic: 'هل لديك كرسي آخر؟' },
      { german: 'Ja, im Flur.', arabic: 'نعم، في الممر.' },
      { german: 'Kannst du ihn holen?', arabic: 'هل يمكنك إحضاره؟' },
      { german: 'Klar.', arabic: 'بالتأكيد.' }
    ]
  },
  {
    id: 13,
    titleAr: 'الأريكة',
    titleDe: 'Das Sofa',
    lines: [
      { german: 'Das Sofa ist sehr bequem.', arabic: 'الأريكة مريحة جدًا.' },
      { german: 'Es ist neu.', arabic: 'إنها جديدة.' },
      { german: 'Wo hast du es gekauft?', arabic: 'من أين اشتريتها؟' },
      { german: 'Im Möbelhaus.', arabic: 'من متجر الأثاث.' }
    ]
  },
  {
    id: 14,
    titleAr: 'السرير',
    titleDe: 'Das Bett',
    lines: [
      { german: 'Mein Bett ist sehr weich.', arabic: 'سريري ناعم جدًا.' },
      { german: 'Schläfst du gut?', arabic: 'هل تنام جيدًا؟' },
      { german: 'Ja, wie ein Baby.', arabic: 'نعم، كالرضيع.' },
      { german: 'Das freut mich.', arabic: 'هذا يسعدني.' }
    ]
  },
  {
    id: 15,
    titleAr: 'الخزانة',
    titleDe: 'Der Schrank',
    lines: [
      { german: 'Wo sind deine Kleider?', arabic: 'أين ملابسك؟' },
      { german: 'Im Schrank.', arabic: 'في الخزانة.' },
      { german: 'Ist er voll?', arabic: 'هل هي ممتلئة؟' },
      { german: 'Ja, ich brauche einen neuen.', arabic: 'نعم، أحتاج إلى خزانة جديدة.' }
    ]
  },
  {
    id: 16,
    titleAr: 'الرف',
    titleDe: 'Das Regal',
    lines: [
      { german: 'Die Bücher stehen im Regal.', arabic: 'الكتب موجودة على الرف.' },
      { german: 'Hast du so viele?', arabic: 'هل لديك كل هذا العدد؟' },
      { german: 'Ja, ich lese gern.', arabic: 'نعم، أحب القراءة.' },
      { german: 'Das ist viel!', arabic: 'هذا كثير!' }
    ]
  },
  {
    id: 17,
    titleAr: 'السجادة',
    titleDe: 'Der Teppich',
    lines: [
      { german: 'Der Teppich ist schön.', arabic: 'السجادة جميلة.' },
      { german: 'Er kommt aus der Türkei.', arabic: 'إنها من تركيا.' },
      { german: 'Er ist sehr weich.', arabic: 'إنها ناعمة جدًا.' },
      { german: 'Ja, und warm.', arabic: 'نعم، ودافئة.' }
    ]
  },
  {
    id: 18,
    titleAr: 'النافذة',
    titleDe: 'Das Fenster',
    lines: [
      { german: 'Kannst du das Fenster öffnen?', arabic: 'هل يمكنك فتح النافذة؟' },
      { german: 'Es ist zu warm hier.', arabic: 'الجو حار هنا.' },
      { german: 'Ja, sofort.', arabic: 'نعم، حالًا.' },
      { german: 'Danke.', arabic: 'شكرًا.' }
    ]
  },
  {
    id: 19,
    titleAr: 'الباب',
    titleDe: 'Die Tür',
    lines: [
      { german: 'Mach bitte die Tür zu.', arabic: 'أغلق الباب من فضلك.' },
      { german: 'Es zieht.', arabic: 'هناك تيار هواء.' },
      { german: 'Natürlich.', arabic: 'بالطبع.' },
      { german: 'Danke.', arabic: 'شكرًا.' }
    ]
  },
  {
    id: 20,
    titleAr: 'المفتاح',
    titleDe: 'Der Schlüssel',
    lines: [
      { german: 'Wo ist mein Schlüssel?', arabic: 'أين مفتاحي؟' },
      { german: 'Auf dem Regal.', arabic: 'على الرف.' },
      { german: 'Danke, ich habe ihn.', arabic: 'شكرًا، وجدته.' },
      { german: 'Pass gut auf ihn auf.', arabic: 'احرص عليه جيدًا.' }
    ]
  },
  {
    id: 21,
    titleAr: 'المصباح',
    titleDe: 'Die Lampe',
    lines: [
      { german: 'Die Lampe ist kaputt.', arabic: 'المصباح معطل.' },
      { german: 'Hast du eine neue?', arabic: 'هل لديك واحد جديد؟' },
      { german: 'Ja, in der Schublade.', arabic: 'نعم، في الدرج.' },
      { german: 'Ich wechsle sie.', arabic: 'سأغيره.' }
    ]
  },
  {
    id: 22,
    titleAr: 'تشغيل الضوء',
    titleDe: 'Licht an',
    lines: [
      { german: 'Mach bitte das Licht an.', arabic: 'شغّل الضوء من فضلك.' },
      { german: 'Es ist so dunkel.', arabic: 'الدنيا مظلمة جدًا.' },
      { german: 'Hier, der Schalter.', arabic: 'هذا هو المفتاح.' },
      { german: 'Jetzt ist es besser.', arabic: 'الآن أفضل.' }
    ]
  },
  {
    id: 23,
    titleAr: 'الثلاجة',
    titleDe: 'Der Kühlschrank',
    lines: [
      { german: 'Was ist im Kühlschrank?', arabic: 'ماذا يوجد في الثلاجة؟' },
      { german: 'Milch, Käse und Eier.', arabic: 'حليب وجبن وبيض.' },
      { german: 'Ich habe Hunger.', arabic: 'أنا جائع.' },
      { german: 'Nimm dir etwas.', arabic: 'خذ شيئًا.' }
    ]
  },
  {
    id: 24,
    titleAr: 'الموقد',
    titleDe: 'Der Herd',
    lines: [
      { german: 'Vorsicht, der Herd ist heiß!', arabic: 'احذر، الموقد ساخن!' },
      { german: 'Danke für die Warnung.', arabic: 'شكرًا على التحذير.' },
      { german: 'Ich koche gerade Suppe.', arabic: 'أطبخ حساءً الآن.' },
      { german: 'Riecht gut.', arabic: 'رائحته طيبة.' }
    ]
  },
  {
    id: 25,
    titleAr: 'الغسالة',
    titleDe: 'Die Waschmaschine',
    lines: [
      { german: 'Die Waschmaschine läuft.', arabic: 'الغسالة تعمل.' },
      { german: 'Wann ist sie fertig?', arabic: 'متى تنتهي؟' },
      { german: 'In einer Stunde.', arabic: 'بعد ساعة.' },
      { german: 'Dann hänge ich die Wäsche auf.', arabic: 'حينها أنشر الغسيل.' }
    ]
  },
  {
    id: 26,
    titleAr: 'غسل الأطباق',
    titleDe: 'Abwasch',
    lines: [
      { german: 'Wer macht den Abwasch?', arabic: 'من يغسل الأطباق؟' },
      { german: 'Heute bin ich dran.', arabic: 'اليوم دوري.' },
      { german: 'Ich helfe dir.', arabic: 'سأساعدك.' },
      { german: 'Das ist nett.', arabic: 'هذا لطف منك.' }
    ]
  },
  {
    id: 27,
    titleAr: 'الترتيب',
    titleDe: 'Aufräumen',
    lines: [
      { german: 'Räum bitte dein Zimmer auf.', arabic: 'رتّب غرفتك من فضلك.' },
      { german: 'Ich bin gleich fertig.', arabic: 'سأنتهي حالًا.' },
      { german: 'Es ist sehr unordentlich.', arabic: 'إنها فوضوية جدًا.' },
      { german: 'Ich weiß, ich mache es jetzt.', arabic: 'أعلم، سأفعل ذلك الآن.' }
    ]
  },
  {
    id: 28,
    titleAr: 'التنظيف',
    titleDe: 'Putzen',
    lines: [
      { german: 'Heute putzen wir die Wohnung.', arabic: 'اليوم ننظف الشقة.' },
      { german: 'Ich nehme den Staubsauger.', arabic: 'سآخذ المكنسة الكهربائية.' },
      { german: 'Und ich wische den Boden.', arabic: 'وأنا سأمسح الأرض.' },
      { german: 'Gut, dann geht es schnell.', arabic: 'جيد، هكذا ينتهي بسرعة.' }
    ]
  },
  {
    id: 29,
    titleAr: 'القمامة',
    titleDe: 'Müll',
    lines: [
      { german: 'Bringst du den Müll raus?', arabic: 'هل تُخرج القمامة؟' },
      { german: 'Ja, mache ich gleich.', arabic: 'نعم، سأفعل ذلك حالًا.' },
      { german: 'Vergiss die Flaschen nicht.', arabic: 'لا تنس الزجاجات.' },
      { german: 'Keine Sorge.', arabic: 'لا تقلق.' }
    ]
  },
  {
    id: 30,
    titleAr: 'الإيجار',
    titleDe: 'Miete',
    lines: [
      { german: 'Wie hoch ist die Miete?', arabic: 'كم الإيجار؟' },
      { german: 'Sechshundert Euro im Monat.', arabic: 'ستمئة يورو في الشهر.' },
      { german: 'Ist das mit Nebenkosten?', arabic: 'هل يشمل المصاريف الإضافية؟' },
      { german: 'Nein, die kommen dazu.', arabic: 'لا، تُضاف إليه.' }
    ]
  },
  {
    id: 31,
    titleAr: 'البحث عن شقة',
    titleDe: 'Wohnung suchen',
    lines: [
      { german: 'Ich suche eine Wohnung.', arabic: 'أبحث عن شقة.' },
      { german: 'Wie viele Zimmer brauchen Sie?', arabic: 'كم غرفة تحتاج؟' },
      { german: 'Zwei Zimmer.', arabic: 'غرفتين.' },
      { german: 'Ich habe etwas für Sie.', arabic: 'لدي شيء يناسبك.' }
    ]
  },
  {
    id: 32,
    titleAr: 'معاينة الشقة',
    titleDe: 'Besichtigung',
    lines: [
      { german: 'Wann kann ich die Wohnung sehen?', arabic: 'متى يمكنني رؤية الشقة؟' },
      { german: 'Morgen um fünf.', arabic: 'غدًا في الخامسة.' },
      { german: 'Das passt mir.', arabic: 'هذا يناسبني.' },
      { german: 'Dann bis morgen.', arabic: 'إذًا إلى الغد.' }
    ]
  },
  {
    id: 33,
    titleAr: 'الانتقال',
    titleDe: 'Umzug',
    lines: [
      { german: 'Wir ziehen nächste Woche um.', arabic: 'سننتقل الأسبوع القادم.' },
      { german: 'Soll ich helfen?', arabic: 'هل أساعدكم؟' },
      { german: 'Ja, gern! Wir brauchen Hilfe.', arabic: 'نعم بكل سرور! نحتاج إلى مساعدة.' },
      { german: 'Ich komme am Samstag.', arabic: 'سآتي يوم السبت.' }
    ]
  },
  {
    id: 34,
    titleAr: 'الشقة الجديدة',
    titleDe: 'Neue Wohnung',
    lines: [
      { german: 'Wie gefällt dir die neue Wohnung?', arabic: 'كيف تجد شقتك الجديدة؟' },
      { german: 'Sehr gut. Sie ist ruhig.', arabic: 'جيدة جدًا. إنها هادئة.' },
      { german: 'Und die Nachbarn?', arabic: 'والجيران؟' },
      { german: 'Sehr nett.', arabic: 'لطفاء جدًا.' }
    ]
  },
  {
    id: 35,
    titleAr: 'الجيران',
    titleDe: 'Nachbarn',
    lines: [
      { german: 'Kennst du deine Nachbarn?', arabic: 'هل تعرف جيرانك؟' },
      { german: 'Ja, wir grüßen uns jeden Tag.', arabic: 'نعم، نتبادل التحية كل يوم.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' },
      { german: 'Ja, man fühlt sich wohl.', arabic: 'نعم، يشعر المرء بالراحة.' }
    ]
  },
  {
    id: 36,
    titleAr: 'الضوضاء',
    titleDe: 'Lärm',
    lines: [
      { german: 'Die Musik ist zu laut.', arabic: 'الموسيقى عالية جدًا.' },
      { german: 'Entschuldigung, ich mache sie leiser.', arabic: 'آسف، سأخفضها.' },
      { german: 'Danke schön.', arabic: 'شكرًا جزيلًا.' },
      { german: 'Kein Problem.', arabic: 'لا مشكلة.' }
    ]
  },
  {
    id: 37,
    titleAr: 'الحيوان الأليف',
    titleDe: 'Haustier',
    lines: [
      { german: 'Hast du ein Haustier?', arabic: 'هل لديك حيوان أليف؟' },
      { german: 'Ja, eine Katze.', arabic: 'نعم، قطة.' },
      { german: 'Wie heißt sie?', arabic: 'ما اسمها؟' },
      { german: 'Sie heißt Mimi.', arabic: 'اسمها ميمي.' }
    ]
  },
  {
    id: 38,
    titleAr: 'الكلب',
    titleDe: 'Der Hund',
    lines: [
      { german: 'Das ist mein Hund.', arabic: 'هذا كلبي.' },
      { german: 'Ist er freundlich?', arabic: 'هل هو ودود؟' },
      { german: 'Ja, er beißt nicht.', arabic: 'نعم، إنه لا يعض.' },
      { german: 'Wie süß!', arabic: 'ما ألطفه!' }
    ]
  },
  {
    id: 39,
    titleAr: 'التنزه بالكلب',
    titleDe: 'Spazieren mit Hund',
    lines: [
      { german: 'Gehst du mit dem Hund spazieren?', arabic: 'هل تتنزه مع الكلب؟' },
      { german: 'Ja, dreimal am Tag.', arabic: 'نعم، ثلاث مرات في اليوم.' },
      { german: 'Das ist viel.', arabic: 'هذا كثير.' },
      { german: 'Er braucht Bewegung.', arabic: 'إنه يحتاج إلى الحركة.' }
    ]
  },
  {
    id: 40,
    titleAr: 'القطة',
    titleDe: 'Die Katze',
    lines: [
      { german: 'Die Katze schläft den ganzen Tag.', arabic: 'القطة تنام طوال اليوم.' },
      { german: 'Sie ist faul.', arabic: 'إنها كسولة.' },
      { german: 'Aber sehr lieb.', arabic: 'لكنها لطيفة جدًا.' },
      { german: 'Ja, sie schnurrt gern.', arabic: 'نعم، تحب الخرخرة.' }
    ]
  },
  {
    id: 41,
    titleAr: 'الطيور',
    titleDe: 'Die Vögel',
    lines: [
      { german: 'Ich höre Vögel im Garten.', arabic: 'أسمع طيورًا في الحديقة.' },
      { german: 'Es ist Frühling.', arabic: 'إنه الربيع.' },
      { german: 'Ich öffne das Fenster.', arabic: 'سأفتح النافذة.' },
      { german: 'Gute Idee.', arabic: 'فكرة جيدة.' }
    ]
  },
  {
    id: 42,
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
    id: 43,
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
    id: 44,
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
    id: 45,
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
    id: 46,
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
    id: 47,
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
    id: 48,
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
    id: 49,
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
    id: 50,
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
    id: 51,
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
    id: 52,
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
    id: 53,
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
    id: 54,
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
    id: 55,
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
    id: 56,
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
    id: 57,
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
    id: 58,
    titleAr: 'مصروف الجيب',
    titleDe: 'Taschengeld',
    lines: [
      { german: 'Bekommst du Taschengeld?', arabic: 'هل تحصل على مصروف؟' },
      { german: 'Ja, fünf Euro pro Woche.', arabic: 'نعم، خمسة يورو في الأسبوع.' },
      { german: 'Was kaufst du davon?', arabic: 'ماذا تشتري به؟' },
      { german: 'Süßigkeiten und Comics.', arabic: 'حلوى ومجلات مصورة.' }
    ]
  },
  {
    id: 59,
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
    id: 60,
    titleAr: 'نزهة طعام',
    titleDe: 'Picknick',
    lines: [
      { german: 'Packen wir ein Picknick ein?', arabic: 'هل نجهز نزهة طعام؟' },
      { german: 'Ja, mit Obst und Broten.', arabic: 'نعم، مع فاكهة وسندويشات.' },
      { german: 'Und Getränke.', arabic: 'ومشروبات.' },
      { german: 'Ich nehme die Decke mit.', arabic: 'سآخذ البطانية معي.' }
    ]
  },
  {
    id: 61,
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
    id: 62,
    titleAr: 'احتفال عائلي',
    titleDe: 'Familienfeier',
    lines: [
      { german: 'Alle sind gekommen!', arabic: 'الجميع جاؤوا!' },
      { german: 'Das freut mich sehr.', arabic: 'هذا يسعدني جدًا.' },
      { german: 'Wir sind eine große Familie.', arabic: 'نحن عائلة كبيرة.' },
      { german: 'Und eine glückliche.', arabic: 'وسعيدة أيضًا.' }
    ]
  },
  {
    id: 63,
    titleAr: 'التكاتف',
    titleDe: 'Zusammenhalt',
    lines: [
      { german: 'Die Familie ist wichtig.', arabic: 'الأسرة مهمة.' },
      { german: 'Ja, wir helfen einander.', arabic: 'نعم، نساعد بعضنا بعضًا.' },
      { german: 'In guten und schlechten Zeiten.', arabic: 'في الأوقات الجيدة والسيئة.' },
      { german: 'Das stimmt.', arabic: 'هذا صحيح.' }
    ]
  },
  {
    id: 64,
    titleAr: 'مكالمة مع أمي',
    titleDe: 'Telefon mit Mama',
    lines: [
      { german: "Hallo Mama, wie geht's?", arabic: 'مرحبًا يا أمي، كيف حالك؟' },
      { german: 'Gut, mein Schatz. Und dir?', arabic: 'بخير يا عزيزي. وأنت؟' },
      { german: "Mir geht's gut. Ich vermisse dich.", arabic: 'أنا بخير. أشتاق إليك.' },
      { german: 'Ich dich auch.', arabic: 'وأنا أشتاق إليك أيضًا.' }
    ]
  },
  {
    id: 65,
    titleAr: 'الزيارة',
    titleDe: 'Besuch',
    lines: [
      { german: 'Wann besuchst du uns?', arabic: 'متى ستزورنا؟' },
      { german: 'Im Sommer, wenn ich Urlaub habe.', arabic: 'في الصيف عندما تكون لدي إجازة.' },
      { german: 'Wir freuen uns.', arabic: 'نحن في انتظارك.' },
      { german: 'Ich auch.', arabic: 'وأنا كذلك.' }
    ]
  },
  {
    id: 66,
    titleAr: 'تغيير مكان السكن',
    titleDe: 'Wohnort wechseln',
    lines: [
      { german: 'Warum ziehst du nach Berlin?', arabic: 'لماذا تنتقل إلى برلين؟' },
      { german: 'Ich habe dort eine Arbeit.', arabic: 'لدي عمل هناك.' },
      { german: 'Wir werden dich vermissen.', arabic: 'سنشتاق إليك.' },
      { german: 'Ich komme oft zu Besuch.', arabic: 'سأزوركم كثيرًا.' }
    ]
  },
  {
    id: 67,
    titleAr: 'في المنزل',
    titleDe: 'Zu Hause',
    lines: [
      { german: 'Ich bin gern zu Hause.', arabic: 'أحب البقاء في المنزل.' },
      { german: 'Warum?', arabic: 'لماذا؟' },
      { german: 'Es ist ruhig und gemütlich.', arabic: 'إنه هادئ ومريح.' },
      { german: 'Da hast du recht.', arabic: 'معك حق.' }
    ]
  },
  {
    id: 68,
    titleAr: 'غرفتي',
    titleDe: 'Mein Zimmer',
    lines: [
      { german: 'Zeigst du mir dein Zimmer?', arabic: 'هل تريني غرفتك؟' },
      { german: 'Klar, komm mit.', arabic: 'بالتأكيد، تعال معي.' },
      { german: 'Es ist ziemlich klein.', arabic: 'إنها صغيرة نوعًا ما.' },
      { german: 'Aber sehr gemütlich.', arabic: 'لكنها مريحة جدًا.' }
    ]
  },
  {
    id: 69,
    titleAr: 'أحب أسرتي',
    titleDe: 'Meine Familie liebe ich',
    lines: [
      { german: 'Was ist dir am wichtigsten?', arabic: 'ما أهم شيء بالنسبة لك؟' },
      { german: 'Meine Familie.', arabic: 'أسرتي.' },
      { german: 'Mir auch.', arabic: 'وأنا كذلك.' },
      { german: 'Sie gibt uns Kraft.', arabic: 'إنها تمنحنا القوة.' }
    ]
  },
  {
    id: 70,
    titleAr: 'التلفاز',
    titleDe: 'Der Fernseher',
    lines: [
      { german: 'Was läuft im Fernsehen?', arabic: 'ماذا يُعرض على التلفاز؟' },
      { german: 'Ein Film.', arabic: 'فيلم.' },
      { german: 'Sollen wir ihn ansehen?', arabic: 'هل نشاهده؟' },
      { german: 'Ja, mach lauter.', arabic: 'نعم، ارفع الصوت.' }
    ]
  },
  {
    id: 71,
    titleAr: 'شبكة الواي فاي',
    titleDe: 'Das WLAN',
    lines: [
      { german: 'Hast du WLAN?', arabic: 'هل لديك واي فاي؟' },
      { german: 'Ja, das Passwort steht am Router.', arabic: 'نعم، كلمة المرور مكتوبة على الجهاز.' },
      { german: 'Danke.', arabic: 'شكرًا.' },
      { german: 'Gern.', arabic: 'بكل سرور.' }
    ]
  },
  {
    id: 72,
    titleAr: 'التدفئة',
    titleDe: 'Die Heizung',
    lines: [
      { german: 'Mir ist kalt.', arabic: 'أشعر بالبرد.' },
      { german: 'Mach die Heizung an.', arabic: 'شغّل التدفئة.' },
      { german: 'Ist sie kaputt?', arabic: 'هل هي معطلة؟' },
      { german: 'Nein, sie ist nur aus.', arabic: 'لا، هي مطفأة فقط.' }
    ]
  },
  {
    id: 73,
    titleAr: 'صندوق البريد',
    titleDe: 'Der Briefkasten',
    lines: [
      { german: 'Ist Post gekommen?', arabic: 'هل وصل بريد؟' },
      { german: 'Schau im Briefkasten nach.', arabic: 'انظر في صندوق البريد.' },
      { german: 'Ja, ein Brief für dich.', arabic: 'نعم، رسالة لك.' },
      { german: 'Von wem?', arabic: 'ممن؟' },
      { german: 'Von der Bank.', arabic: 'من البنك.' }
    ]
  },
  {
    id: 74,
    titleAr: 'الدرج',
    titleDe: 'Die Treppe',
    lines: [
      { german: 'Nimm die Treppe.', arabic: 'استخدم الدرج.' },
      { german: 'Der Aufzug ist kaputt.', arabic: 'المصعد معطل.' },
      { german: 'Oh nein, im fünften Stock!', arabic: 'أوه لا، في الطابق الخامس!' },
      { german: 'Das ist gut für die Fitness.', arabic: 'هذا جيد للياقة.' }
    ]
  },
  {
    id: 75,
    titleAr: 'القبو',
    titleDe: 'Der Keller',
    lines: [
      { german: 'Wo ist das Fahrrad?', arabic: 'أين الدراجة؟' },
      { german: 'Im Keller.', arabic: 'في القبو.' },
      { german: 'Hast du den Schlüssel?', arabic: 'هل معك المفتاح؟' },
      { german: 'Ja, hier.', arabic: 'نعم، تفضل.' }
    ]
  },
  {
    id: 76,
    titleAr: 'الكهرباء',
    titleDe: 'Strom',
    lines: [
      { german: 'Es gibt keinen Strom!', arabic: 'لا توجد كهرباء!' },
      { german: 'Prüf die Sicherung.', arabic: 'افحص القاطع الكهربائي.' },
      { german: 'Sie ist raus.', arabic: 'لقد انقطع.' },
      { german: 'Jetzt geht es wieder.', arabic: 'الآن عادت.' }
    ]
  },
  {
    id: 77,
    titleAr: 'الماء',
    titleDe: 'Wasser',
    lines: [
      { german: 'Es kommt kein Wasser.', arabic: 'لا يأتي ماء.' },
      { german: 'Ist der Hahn offen?', arabic: 'هل الصنبور مفتوح؟' },
      { german: 'Ja, aber nichts passiert.', arabic: 'نعم، لكن لا شيء يحدث.' },
      { german: 'Ich rufe den Hausmeister.', arabic: 'سأتصل بحارس العمارة.' }
    ]
  },
  {
    id: 78,
    titleAr: 'حارس العمارة',
    titleDe: 'Hausmeister',
    lines: [
      { german: 'Der Hausmeister kommt gleich.', arabic: 'حارس العمارة قادم حالًا.' },
      { german: 'Danke für die schnelle Hilfe.', arabic: 'شكرًا على المساعدة السريعة.' },
      { german: 'Das ist mein Job.', arabic: 'هذه وظيفتي.' },
      { german: 'Trotzdem, vielen Dank!', arabic: 'مع ذلك، شكرًا جزيلًا!' }
    ]
  },
  {
    id: 79,
    titleAr: 'السقف والجدران',
    titleDe: 'Dach und Wände',
    lines: [
      { german: 'Wie gefällt dir das Haus?', arabic: 'كيف تجد المنزل؟' },
      { german: 'Das Dach ist neu.', arabic: 'السقف جديد.' },
      { german: 'Und die Wände?', arabic: 'والجدران؟' },
      { german: 'Sie sind frisch gestrichen.', arabic: 'مدهونة حديثًا.' }
    ]
  }
];

export default function AlleGesprachePage() {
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

  const filteredData = allConversationsData.filter(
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

      <h1 className="page-title">محادثات الألمانية الكاملة</h1>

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