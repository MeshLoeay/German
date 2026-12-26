import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'family',
    sentences: [
      // 1. التعريف بالعائلة وأفرادها الأساسيين
      { id: 1, german: "Das ist meine Familie.", arabic: "هذه عائلتي." },
      { id: 2, german: "Meine Familie ist sehr groß.", arabic: "عائلتي كبيرة جدًا." },
      { id: 3, german: "Meine Familie ist sehr nett.", arabic: "عائلتي لطيفة جدًا." },
      { id: 4, german: "Ich liebe meine Familie.", arabic: "أنا أحب عائلتي." },
      { id: 5, german: "Wie viele Personen gibt es in deiner Familie?", arabic: "كم عدد أفراد عائلتك؟" },
      { id: 6, german: "Wir sind fünf Personen in der Familie.", arabic: "نحن خمسة أفراد في العائلة." },
      { id: 7, german: "Ich habe einen Vater und eine Mutter.", arabic: "لدي أب وأم." },
      { id: 8, german: "Mein Vater heißt Loeay", arabic: "اسم أبي لؤى." },
      { id: 9, german: "Meine Mutter heißt Noor.", arabic: "اسم أمي نور." },
      { id: 10, german: "Mein Vater ist vierzig Jahre alt.", arabic: "عمر أبي أربعون عامًا." },
      { id: 11, german: "Meine Mutter ist sehr freundlich.", arabic: "أمي ودودة جدًا." },
      { id: 12, german: "Mein Vater arbeitet in einem Büro.", arabic: "يعمل أبي في مكتب." },
      { id: 13, german: "Meine Mutter ist Lehrerin.", arabic: "أمي معلمة." },
      { id: 14, german: "Mein Vater ist Lehrer und meine Mutter ist Ärztin.", arabic: "والدي معلم ووالدتي طبيبة." },
      { id: 15, german: "Mein Vater ist Lehrer von Beruf.", arabic: "والدي معلم بالمهنة." },
      { id: 16, german: "Meine Eltern wohnen in Kairo.", arabic: "والداي يعيشان في القاهرة." },
      { id: 17, german: "Ich wohne mit meinen Eltern zusammen.", arabic: "أعيش مع والدي." },
      { id: 18, german: "Ich wohne zusammen mit meiner Familie.", arabic: "أنا أسكن مع عائلتي." },
      { id: 19, german: "Unsere Familie wohnt in einem großen Haus.", arabic: "عائلتنا تسكن في منزل كبير." },
      { id: 20, german: "Meine Eltern sind sehr lieb.", arabic: "والداي طيبان جدًا." },
      { id: 21, german: "Meine Eltern sind sehr stolz auf mich.", arabic: "والداي فخوران بي جدًا." },
      { id: 22, german: "Ich sehe meinem Vater sehr ähnlich.", arabic: "أنا أشبه أبي كثيرًا." },
      { id: 23, german: "Ich sehe meiner Mutter ähnlich.", arabic: "أنا أشبه أمي." },

      // 2. الإخوة والأخوات
      { id: 24, german: "Hast du Geschwister?", arabic: "هل لديك إخوة؟" },
      { id: 25, german: "Nein, ich bin ein Einzelkind.", arabic: "لا، أنا طفل وحيد." },
      { id: 26, german: "Ja, ich habe eine Schwester.", arabic: "نعم، لدي أخت واحدة." },
      { id: 27, german: "Ich habe einen älteren Bruder.", arabic: "لدي أخ أكبر." },
      { id: 28, german: "Mein Bruder ist zwei Jahre älter als ich.", arabic: "أخي أكبر مني بسنتين." },
      { id: 29, german: "Mein Bruder studiert Medizin.", arabic: "أخي يدرس الطب." },
      { id: 30, german: "Mein Bruder spielt gern Fußball.", arabic: "أخي يحب لعب كرة القدم." },
      { id: 31, german: "Mein Bruder hilft mir oft.", arabic: "أخي يساعدني كثيرًا." },
      { id: 32, german: "Mein Bruder lernt auch in der Schule.", arabic: "أخي يتعلم أيضاً في المدرسة." },
      { id: 33, german: "Ich habe eine jüngere Schwester.", arabic: "لدي أخت أصغر." },
      { id: 34, german: "Meine Schwester geht noch zur Schule.", arabic: "أختي ما زالت تذهب إلى المدرسة." },
      { id: 35, german: "Meine Schwester ist sehr intelligent.", arabic: "أختي ذكية جدًا." },
      { id: 36, german: "Meine Schwester hört gern Musik.", arabic: "أختي تحب الاستماع إلى الموسيقى." },
      { id: 37, german: "Meine Schwester spielt mit mir.", arabic: "أختي تلعب معي." },
      { id: 38, german: "Ich habe eine jüngere Schwester und einen älteren Bruder.", arabic: "لدي أخت أصغر وأخ أكبر." },
      { id: 39, german: "Ich habe zwei Brüder und eine Schwester.", arabic: "لدي أخوان وأخت واحدة." },
      { id: 40, german: "Mein Bruder und ich verstehen uns sehr gut.", arabic: "أنا وأخي نتفاهم جيدًا جدًا." },
      { id: 41, german: "Manchmal streite ich mit meiner Schwester.", arabic: "أحيانًا أتشاجر مع أختي." },

      // 3. الأجداد والأقارب والأصدقاء والجيران
      { id: 42, german: "Heute besuchen wir meine Großeltern.", arabic: "سنزور أجدادي اليوم." },
      { id: 43, german: "Meine Großeltern sind sehr nett.", arabic: "جداي لطيفان جدًا." },
      { id: 44, german: "Meine Großmutter wohnt auf dem Land.", arabic: "جدتي تعيش في الريف." },
      { id: 45, german: "Mein Großvater ist schon alt.", arabic: "جدي كبير في السن بالفعل." },
      { id: 46, german: "Ich besuche meine Oma jeden Freitag.", arabic: "أزور جدتي كل يوم جمعة." },
      { id: 47, german: "Mein Opa erzählt gern Geschichten.", arabic: "جدي يحب رواية القصص." },
      { id: 48, german: "Mein Opa erzählt uns immer spannende Geschichten.", arabic: "جدي يحكي لنا دائمًا قصصًا ممتعة." },
      { id: 49, german: "Mein Opa erzählt immer schöne Geschichten.", arabic: "جدي يحكي دائمًا قصصاً جميلة." },
      { id: 50, german: "Meine Oma macht leckeren Kuchen.", arabic: "جدتي تحضر كعكًا لذيذًا." },
      { id: 51, german: "Meine Oma kocht das leckerste Essen der Welt.", arabic: "جدتي تطبخ ألذ طعام في العالم." },
      { id: 52, german: "Meine Oma kocht das beste Essen.", arabic: "جدتي تطبخ أفضل طعام." },
      { id: 53, german: "Ich liebe meine Großeltern sehr.", arabic: "أنا أحب جدي وجدتي كثيرًا." },
      { id: 54, german: "Mein Großvater hat uns viele Ratschläge gegeben.", arabic: "أعطانا جدي الكثير من النصائح." },
      { id: 55, german: "Hast du einen Onkel?", arabic: "هل لديك عم أو خال؟" },
      { id: 56, german: "Ja, mein Onkel wohnt in Berlin.", arabic: "نعم، عمي يعيش في برلين." },
      { id: 57, german: "Mein Onkel arbeitet als Arzt.", arabic: "يعمل عمي طبيبًا." },
      { id: 58, german: "Mein Onkel arbeitet bei einer großen Firma.", arabic: "عمي/خالي يعمل بشركة كبيرة." },
      { id: 59, german: "Ich habe zwei Onkel und eine Tante.", arabic: "لدي خالان (أو عمّان) وعمة (أو خالة) واحدة." },
      { id: 60, german: "Meine Tante hat zwei Kinder.", arabic: "عمتي لديها طفلان." },
      { id: 61, german: "Meine Tante ist sehr freundlich.", arabic: "عمتي ودودة جدًا." },
      { id: 62, german: "Meine Tante wohnt in einer anderen Stadt.", arabic: "عمتي/خالتي تسكن في مدينة أخرى." },
      { id: 63, german: "Heute kommt meine Tante zu Besuch.", arabic: "ستأتي عمتي للزيارة اليوم." },
      { id: 64, german: "Meine Tante hat uns gestern besucht.", arabic: "زارتنا عمتي/خالتي بالأمس." },
      { id: 65, german: "Ich habe viele Cousins und Cousinen.", arabic: "لدي العديد من أبناء وبنات عمي وخالي." },
      { id: 66, german: "Mein Cousin ist mein bester Freund.", arabic: "ابن عمي هو أفضل أصدقائي." },
      { id: 67, german: "Meine Cousine ist sehr nett.", arabic: "ابنة عمي لطيفة جدًا." },
      { id: 68, german: "Meine Cousine studiert Medizin an der Universität.", arabic: "ابنة عمي تدرس الطب في الجامعة." },
      { id: 69, german: "Meine Cousine studiert Medizin.", arabic: "ابنة عمي/خالي تدرس الطب." },
      { id: 70, german: "Ich habe Verwandte in der Schweiz.", arabic: "لدي أقارب في سويسرا." },
      { id: 71, german: "Wir besuchen unsere Verwandten am Wochenende.", arabic: "نزور أقاربنا في عطلة نهاية الأسبوع." },
      { id: 72, german: "Ich habe viele gute Freunde aus der Schulzeit.", arabic: "لدي أصدقاء كثيرون من المدرسة." },
      { id: 73, german: "Unsere Nachbarn sind sehr freundlich und hilfsbereit.", arabic: "جيراننا لطيفون ومتعاونون جدًا." },
      { id: 74, german: "Meine Nachbarn sind sehr nett.", arabic: "جيراني لطيفون جداً." },

      // 4. الحياة الزوجية والأبناء والعلاقات العائلية
      { id: 75, german: "Ich bin verheiratet und habe zwei Kinder.", arabic: "أنا متزوج ولدي طفلان." },
      { id: 76, german: "Mein Mann arbeitet als Ingenieur.", arabic: "زوجي يعمل كمهندس." },
      { id: 77, german: "Meine Frau ist sehr geduldig.", arabic: "زوجتي صبورة جدًا." },
      { id: 78, german: "Wir haben einen Sohn und eine Tochter.", arabic: "لدينا ابن وابنة." },
      { id: 79, german: "Mein Sohn ist noch ein Baby.", arabic: "ابني ما زال رضيعًا." },
      { id: 80, german: "Meine Tochter geht in den Kindergarten.", arabic: "ابنتي تذهب إلى الروضة." },
      { id: 81, german: "Mein Schwiegervater ist sehr freundlich.", arabic: "حماي (والد زوجتي/زوجي) لطيف جداً." },
      { id: 82, german: "Meine Schwiegereltern sind sehr gastfreundlich.", arabic: "حماي وحماتي مضيافان جدًا." },
      { id: 83, german: "Mein Schwager wohnt in Berlin.", arabic: "زوج أختي/أخو زوجتي يسكن في برلين." },
      { id: 84, german: "Mein Neffe ist drei Jahre alt.", arabic: "ابن أخي (أو أختي) يبلغ من العمر ثلاث سنوات." },
      { id: 85, german: "Meine Nichte lernt gerade laufen.", arabic: "ابنة أخي (أو أختي) تتعلم المشي حاليًا." },
      { id: 86, german: "Ich habe zwei Neffen und eine Nichte.", arabic: "لدي ابنا أخ/أخت وابنة أخ/أخت." },
      { id: 87, german: "Wir verbringen viel Zeit zusammen.", arabic: "نحن نقضي الكثير من الوقت معًا." },
      { id: 88, german: "Wir essen jeden Abend zusammen.", arabic: "نتناول الطعام معًا كل مساء." },
      { id: 89, german: "Wir feiern Geburtstage immer alle zusammen.", arabic: "نحتفل بأعياد الميلاد جميعًا معًا دائمًا." },
      { id: 90, german: "Wir feiern alle Feste zusammen.", arabic: "نحتفل بجميع الأعياد معًا." },
      { id: 91, german: "Am Sonntag machen wir einen Familienausflug.", arabic: "يوم الأحد نقوم برحلة عائلية." },
      { id: 92, german: "Wir haben eine glückliche Familie.", arabic: "لدينا عائلة سعيدة." },
      { id: 93, german: "Wir sind eine große und glückliche Familie.", arabic: "نحن عائلة كبيرة وسعيدة." },
      { id: 94, german: "Ich bin stolz auf meine kleine Familie.", arabic: "أنا فخور بعائلتي الصغيرة." },
      { id: 95, german: "Wir verstehen uns alle sehr gut miteinander.", arabic: "نتفاهم جميعًا مع بعضنا جيدًا." },
      { id: 96, german: "Unsere Familie hält immer zusammen.", arabic: "عائلتنا متماسكة دائمًا." },
      { id: 97, german: "Wir halten immer zusammen.", arabic: "نحن نتصرف دائماً ونتكاتف معاً." },
      { id: 98, german: "Meine Familie steht immer hinter mir.", arabic: "عائلتي تقف دائمًا بجانبي." },
      { id: 99, german: "Meine Familie gibt mir immer Kraft und Unterstützung.", arabic: "عائلتي تمنحني القوة والدعم دائمًا." },
      { id: 100, german: "Die Familie ist das Wichtigste im Leben.", arabic: "العائلة هي أهم شيء في الحياة." },
      { id: 101, german: "Ich helfe meiner Mutter im Haushalt.", arabic: "أساعد أمي في أعمال المنزل." },
      { id: 102, german: "Mein Vater liest jeden Morgen Zeitung.", arabic: "يقرأ أبي الجريدة كل صباح." },
      { id: 103, german: "Meine Mutter kocht sehr gut.", arabic: "أمي تطبخ جيدًا جدًا." },
      { id: 104, german: "Ich rufe meine Mutter jeden Tag an.", arabic: "أتصل بأمي كل يوم." },
      { id: 105, german: "Ich vermisse meine Familie sehr.", arabic: "أفتقد عائلتي كثيرًا." },
      { id: 106, german: "Ich bin stolz auf meine Herkunft und Familie.", arabic: "أنا فخور بأصلي وعائلتي." },
      { id: 107, german: "Wir helfen uns gegenseitig in schwierigen Zeiten.", arabic: "نساعد بعضنا البعض في الأوقات الصعبة." },
      { id: 108, german: "Der Zusammenhalt in unserer Familie ist stark.", arabic: "الترابط في عائلتنا قوي." },
      { id: 109, german: "Ein gemütlicher Abend mit der Familie tut gut.", arabic: "الأمسية الهادئة مع العائلة تبعث على الراحة." },
      { id: 110, german: "Wir trinken nachmittags oft zusammen Kaffee.", arabic: "غالبًا ما نشرب القهوة معًا بعد الظهر." },
      { id: 111, german: "Meine Familie unterstützt mich bei meinen Zielen.", arabic: "عائلتي تدعمني في تحقيق أهدافي." },
      { id: 112, german: "Zu Hause fühle ich mich am wohlsten.", arabic: "في المنزل أشعر بالراحة أكثر من أي مكان." },
      { id: 113, german: "Ich heiße Loeay und verbringe gern Zeit mit meiner Familie.", arabic: "اسمي لؤي وأحب قضاء الوقت مع عائلتي." },

      // 5. حدود الخصوصية والسؤال عن اسم الأم أو الأخت
      { id: 114, german: "Nach dem Namen meiner Mutter oder Schwester zu fragen, ist Privatsache.", arabic: "السؤال عن اسم أمي أو أختي يُعد أمرًا شخصيًا." },
      { id: 115, german: "Der Name meiner Mutter oder Schwester ist eine private Angelegenheit.", arabic: "اسم أمي أو أختي أمر شخصي." },
      { id: 116, german: "Ich möchte den Namen meiner Mutter oder Schwester nicht nennen – das ist Privatsphäre.", arabic: "لا أريد ذكر اسم أمي أو أختي، فهذا أمر شخصي وخصوصية." },
      { id: 117, german: "Fragen nach dem Namen meiner Mutter sind persönlich.", arabic: "الأسئلة حول اسم أمي تُعد أمرًا شخصيًا." },
      { id: 118, german: "Fragen nach dem Namen meiner Schwester sind persönlich.", arabic: "الأسئلة حول اسم أختي تُعد أمرًا شخصيًا." },
      { id: 119, german: "Das ist eine persönliche Frage, die ich nicht beantworte.", arabic: "هذا سؤال شخصي لا أجيب عنه." },
      { id: 120, german: "Persönliche Familiendaten teile ich nicht öffentlich.", arabic: "لا أشارك البيانات العائلية الشخصية علنًا." },
      { id: 121, german: "Bitte respektiere meine Privatsphäre in Familienfragen.", arabic: "من فضلك احترم خصوصيتي في الأمور العائلية." },
      { id: 122, german: "Wie heißt du mit Nachnamen?", arabic: "ما هو اسم عائلتك؟" },
      { id: 123, german: "Ich bin eine sehr geduldige Person.", arabic: "هي شخصية صبورة للغاية." },

      // 6. إضافات جديدة من الصور (501 - 550 بدون تكرار)
      { id: 124, german: "Ich habe zwei Brüder.", arabic: "لدي أخوان." },
      { id: 125, german: "Meine Schwester wohnt in Berlin.", arabic: "أختي تسكن في برلين." },
      { id: 126, german: "Meine Eltern leben in Ägypten.", arabic: "والداي يعيشان في مصر." },
      { id: 127, german: "Mein Vater ist Lehrer.", arabic: "أبي مدرّس." },
      { id: 128, german: "Meine Mutter arbeitet als Ärztin.", arabic: "أمي تعمل طبيبة." },
      { id: 129, german: "Ich bin der Älteste.", arabic: "أنا الأكبر." },
      { id: 130, german: "Sie ist meine jüngere Schwester.", arabic: "هي أختي الصغرى." },
      { id: 131, german: "Mein Bruder ist verheiratet.", arabic: "أخي متزوج." },
      { id: 132, german: "Ich bin Einzelkind.", arabic: "أنا الابن الوحيد." },
      { id: 133, german: "Meine Großmutter ist achtzig Jahre alt.", arabic: "جدتي عمرها ثمانون سنة." },
      { id: 134, german: "Mein Großvater kommt aus Hamburg.", arabic: "جدي من هامبورغ." },
      { id: 135, german: "Ich habe viele Cousins.", arabic: "لدي الكثير من أبناء العم." },
      { id: 136, german: "Meine Tante besucht uns oft.", arabic: "خالتي تزورنا كثيرًا." },
      { id: 137, german: "Mein Onkel wohnt nebenan.", arabic: "عمي يسكن بالجوار." },
      { id: 138, german: "Das ist mein Sohn.", arabic: "هذا ابني." },
      { id: 139, german: "Meine Tochter geht in die Schule.", arabic: "ابنتي تذهب إلى المدرسة." },
      { id: 140, german: "Wie alt ist dein Kind?", arabic: "كم عمر طفلك؟" },
      { id: 141, german: "Wir haben drei Kinder.", arabic: "لدينا ثلاثة أطفال." },
      { id: 142, german: "Mein Neffe ist fünf Jahre alt.", arabic: "ابن أخي عمره خمس سنوات." },
      { id: 143, german: "Meine Nichte lernt Deutsch.", arabic: "ابنة أختي تتعلم الألمانية." },
      { id: 144, german: "Er ist mein Schwager.", arabic: "هو زوج أختي." },
      { id: 145, german: "Sie ist meine Schwägerin.", arabic: "هي زوجة أخي." },
      { id: 146, german: "Wir wohnen mit den Kindern zusammen.", arabic: "نحن نسكن مع الأطفال معًا." },
      { id: 147, german: "Mein Bruder wohnt noch bei meinen Eltern.", arabic: "أخي لا يزال يسكن مع والدي." },
      { id: 148, german: "Ich besuche meine Eltern jeden Sonntag.", arabic: "أزور والداي كل أحد." },
      { id: 149, german: "Mein Bruder und ich telefonieren täglich.", arabic: "أخي وأنا نتكلم في الهاتف يوميًا." },
      { id: 150, german: "Wie heißt deine Schwester?", arabic: "ما اسم أختك؟" },
      { id: 151, german: "Ich habe eine kleine Familie.", arabic: "لدي عائلة صغيرة." },
      { id: 152, german: "Er sieht seinem Vater ähnlich.", arabic: "هو يشبه أباه." },
      { id: 153, german: "Sie hat die Augen von ihrer Mutter.", arabic: "عيناها مثل عيني أمها." },
      { id: 154, german: "Mein Vater ist seit zwanzig Jahren Lehrer.", arabic: "والدي مدرس منذ عشرين سنة." },
      { id: 155, german: "Meine Schwester wohnt in einer anderen Stadt.", arabic: "أختي تسكن في مدينة أخرى." },
      { id: 156, german: "Wir feiern Geburtstage zusammen.", arabic: "نحتفل بأعياد الميلاد معًا." },
      { id: 157, german: "Der Bruder meiner Frau ist Arzt.", arabic: "أخو زوجتي طبيب." },
      { id: 158, german: "Die Eltern meiner Frau wohnen in Bonn.", arabic: "والدا زوجتي يسكنان في بون." },
      { id: 159, german: "Mein Sohn ist zwölf Jahre alt.", arabic: "ابني عمره اثنا عشر عامًا." },
      { id: 160, german: "Er hat keine Geschwister.", arabic: "ليس لديه إخوة." },
      { id: 161, german: "Wir sind vier Personen im Haus.", arabic: "نحن أربعة أشخاص في البيت." },
      { id: 162, german: "Meine Schwester hat zwei Kinder.", arabic: "أختي لديها طفلان." },
      { id: 163, german: "Das ist ein Foto von meiner Familie.", arabic: "هذه صورة لعائلتي." },
      { id: 164, german: "Ich verstehe mich gut mit meinem Bruder.", arabic: "أنا على وفاق مع أخي." },
      { id: 165, german: "Sie streiten oft, aber sie mögen sich.", arabic: "يتشاجران كثيرًا، لكنهما يحبان بعضهما." },
      { id: 166, german: "Wir treffen uns nur selten.", arabic: "نلتقي نادرًا فقط." },
      { id: 167, german: "Er wohnt weit weg von seiner Familie.", arabic: "هو يسكن بعيدًا عن عائلته." },
      { id: 168, german: "Familienfotos hängen im Wohnzimmer.", arabic: "صور العائلة معلقة في غرفة المعيشة." }
    ]
  }
];

export default function SentencesFamily() {
  const [searchTerm, setSearchTerm] = useState('');

  // حساب إجمالي عدد الجمل في كل المجموعات تلقائيًا
  const totalSentencesCount = categoriesData.reduce(
    (acc, cat) => acc + cat.sentences.length,
    0
  );

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
  };

  return (
    <div style={{ padding: '15px 10px 40px 10px', color: 'inherit', background: 'transparent', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: bold;
          margin-bottom: 8px;
          color: inherit;
        }
        .total-count-badge {
          text-align: center;
          font-size: 1.15rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #22c55e;
          direction: rtl;
        }
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 35px 0 15px 0;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          direction: rtl;
          scroll-margin-top: 20px;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 25px;
          align-items: center;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .vocab-card {
          position: relative;
          width: 100%;
          max-width: 500px;
          border: 2px solid currentColor;
          border-radius: 25px 8px;
          padding: 16px 18px 14px 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .item-number {
          position: absolute;
          top: -11px;
          left: 20px;
          min-width: 24px;
          height: 22px;
          padding: 0 5px;
          border-radius: 12px;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 2;
        }
        .audio-icon {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.15rem;
          z-index: 2;
          pointer-events: none;
        }
        .sentence-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 8px;
        }
        .german-sentence {
          font-size: 1.05rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          flex: 1 1 auto;
          word-break: break-word;
        }
        .arabic-sentence {
          font-size: 1.05rem;
          font-weight: bold;
          text-align: right;
          direction: rtl;
          flex: 1 1 auto;
          word-break: break-word;
        }
      `}</style>

      {/* عنوان الصفحة الرئيسي */}
      <h1 className="page-title">الأسرة والعائلة والأقارب باللغة الألمانية</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* عرض المجموعات والمرشحات */}
      {categoriesData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm)
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            {/* كروت المجموعة */}
            <div className="cards-container">
              {filteredSentences.map((item) => (
                <div
                  key={item.id}
                  className="vocab-card"
                  onClick={() => speakGerman(item.german)}
                >
                  <div className="item-number">{item.id}</div>
                  <div className="audio-icon">🔊</div>
                  <div className="sentence-row">
                    <div className="arabic-sentence">{item.arabic}</div>
                    <div className="german-sentence">{renderColoredGermanWord(item.german)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}