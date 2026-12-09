import React, { useState } from "react";
export const defaultDieWords = [
  // الفئة 1: الأسماء المؤنثة (العائلة والوظائف)
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Frau",
    arabic: "المرأة",
    sentences: [
      { german: "Die Frau liest.", arabic: "المرأة تقرأ." },
      { german: "Die Frau kommt.", arabic: "المرأة تأتي." },
      { german: "Das ist die Frau.", arabic: "هذه هي المرأة." }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Mutter",
    arabic: "الأم",
    sentences: [
      { german: "Die Mutter kocht.", arabic: "الأم تطبخ." },
      { german: "Die Mutter ist da.", arabic: "الأم هنا." },
      { german: "Ich liebe die Mutter.", arabic: "أحب الأم." }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Oma",
    arabic: "الجدة",
    sentences: [
      { german: "Die Oma lacht.", arabic: "الجدة تضحك." },
      { german: "Die Oma trinkt Tee.", arabic: "الجدة تشرب الشاي." },
      { german: "Die Oma ist nett.", arabic: "الجدة لطيفة." }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Schwester",
    arabic: "الأخت",
    sentences: [
      { german: "Die Schwester lernt.", arabic: "الأخت تتعلم." },
      { german: "Die Schwester geht.", arabic: "الأخت تذهب." },
      { german: "Ich sehe die Schwester.", arabic: "أرى الأخت." }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Tante",
    arabic: "العمة / الخالة",
    sentences: [
      { german: "Die Tante kommt heute.", arabic: "العمة تأتي اليوم." },
      { german: "Die Tante ist hier.", arabic: "العمة هنا." },
      { german: "Wir besuchen die Tante.", arabic: "نزور العمة." }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Lehrerin",
    arabic: "المعلمة",
    sentences: [
      { german: "Die Lehrerin spricht.", arabic: "المعلمة تتحدث." },
      { german: "Die Lehrerin hilft.", arabic: "المعلمة تساعد." },
      { german: "Die Lehrerin ist gut.", arabic: "المعلمة جيدة." }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Mechanikerin",
    arabic: "الميكانيكية",
    sentences: [
      { german: "Die Mechanikerin arbeitet.", arabic: "الميكانيكية تعمل." },
      { german: "Die Mechanikerin hilft.", arabic: "الميكانيكية تساعد." },
      { german: "Die Mechanikerin ist schnell.", arabic: "الميكانيكية سريعة." }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Verkäuferin",
    arabic: "البائعة",
    sentences: [
      { german: "Die Verkäuferin fragt.", arabic: "البائعة تسأل." },
      { german: "Die Verkäuferin ist nett.", arabic: "البائعة لطيفة." },
      { german: "Ich frage die Verkäuferin.", arabic: "أسأل البائعة." }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Kellnerin",
    arabic: "النادلة",
    sentences: [
      { german: "Die Kellnerin kommt.", arabic: "النادلة تأتي." },
      { german: "Die Kellnerin bringt Kaffee.", arabic: "النادلة تحضر القهوة." },
      { german: "Die Kellnerin lächelt.", arabic: "النادلة تبتسم." }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Fahrerin",
    arabic: "السائقة",
    sentences: [
      { german: "Die Fahrerin fährt.", arabic: "السائقة تقود." },
      { german: "Die Fahrerin wartet.", arabic: "السائقة تنتظر." },
      { german: "Die Fahrerin ist ruhig.", arabic: "السائقة هادئة." }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Tochter",
    arabic: "الابنة",
    sentences: [
      { german: "Die Tochter spielt.", arabic: "الابنة تلعب." },
      { german: "Die Tochter singt.", arabic: "الابنة تغني." },
      { german: "Die Tochter ist klein.", arabic: "الابنة صغيرة." }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Enkelin",
    arabic: "الحفيدة",
    sentences: [
      { german: "Die Enkelin kommt.", arabic: "الحفيدة تأتي." },
      { german: "Die Enkelin malt.", arabic: "الحفيدة ترسم." },
      { german: "Die Enkelin ist froh.", arabic: "الحفيدة سعيدة." }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Cousine",
    arabic: "ابنة العم / الخال",
    sentences: [
      { german: "Die Cousine studiert.", arabic: "ابنة العم تدرس." },
      { german: "Die Cousine wohnt hier.", arabic: "ابنة العم تسكن هنا." },
      { german: "Ich rufe die Cousine an.", arabic: "أتصل بابنة العم." }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Nichte",
    arabic: "ابنة الأخ أو الأخت",
    sentences: [
      { german: "Die Nichte liest.", arabic: "ابنة الأخ تقرأ." },
      { german: "Die Nichte ist jung.", arabic: "ابنة الأخ شابة." },
      { german: "Wir sehen die Nichte.", arabic: "نرى ابنة الأخ." }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Ehefrau",
    arabic: "الزوجة",
    sentences: [
      { german: "Die Ehefrau arbeitet.", arabic: "الزوجة تعمل." },
      { german: "Die Ehefrau kocht.", arabic: "الزوجة تطبخ." },
      { german: "Die Ehefrau ist da.", arabic: "الزوجة هنا." }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Freundin",
    arabic: "الصديقة / الحبيبة",
    sentences: [
      { german: "Die Freundin hilft.", arabic: "الصديقة تساعد." },
      { german: "Die Freundin kommt mit.", arabic: "الصديقة تأتي." },
      { german: "Das ist meine Freundin.", arabic: "هذه صديقتي." }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Nachbarin",
    arabic: "الجارة",
    sentences: [
      { german: "Die Nachbarin grüßt.", arabic: "الجارة تلقي التحية." },
      { german: "Die Nachbarin ist nett.", arabic: "الجارة لطيفة." },
      { german: "Wir kennen die Nachbarin.", arabic: "نعرف الجارة." }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Ärztin",
    arabic: "الطبيبة",
    sentences: [
      { german: "Die Ärztin hilft.", arabic: "الطبيبة تساعد." },
      { german: "Die Ärztin untersucht.", arabic: "الطبيبة تفحص." },
      { german: "Die Ärztin ist da.", arabic: "الطبيبة موجودة." }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Ingenieurin",
    arabic: "المهندسة",
    sentences: [
      { german: "Die Ingenieurin plant.", arabic: "المهندسة تخطط." },
      { german: "Die Ingenieurin arbeitet.", arabic: "المهندسة تعمل." },
      { german: "Die Ingenieurin ist klug.", arabic: "المهندسة ذكية." }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Köchin",
    arabic: "الطباخة",
    sentences: [
      { german: "Die Köchin kocht.", arabic: "الطباخة تطبخ." },
      { german: "Die Köchin macht Suppe.", arabic: "الطباخة تعد حساءً." },
      { german: "Die Köchin ist gut.", arabic: "الطباخة ماهرة." }
    ]
  },
  {
    id: 21,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Bäckerin",
    arabic: "الخبازة",
    sentences: [
      { german: "Die Bäckerin bäckt.", arabic: "الخبازة تخبز." },
      { german: "Die Bäckerin verkauft Brot.", arabic: "الخبازة تبيع الخبز." },
      { german: "Die Bäckerin ist früh da.", arabic: "الخبازة تأتي مبكرًا." }
    ]
  },
  {
    id: 22,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Polizistin",
    arabic: "شرطية",
    sentences: [
      { german: "Die Polizistin hilft.", arabic: "الشرطية تساعد." },
      { german: "Die Polizistin steht dort.", arabic: "الشرطية تقف هناك." },
      { german: "Wir fragen die Polizistin.", arabic: "نسأل الشرطية." }
    ]
  },
  {
    id: 23,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Studentin",
    arabic: "طالبة الجامعة",
    sentences: [
      { german: "Die Studentin lernt.", arabic: "طالبة الجامعة تدرس." },
      { german: "Die Studentin schreibt.", arabic: "طالبة الجامعة تكتب." },
      { german: "Die Studentin hat Bücher.", arabic: "طالبة الجامعة لديها كتب." }
    ]
  },
  {
    id: 24,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Schülerin",
    arabic: "التلميذة / الطالبة",
    sentences: [
      { german: "Die Schülerin lernt Deutsch.", arabic: "التلميذة تتعلم الألمانية." },
      { german: "Die Schülerin geht.", arabic: "التلميذة تذهب." },
      { german: "Die Schülerin ist fleißig.", arabic: "التلميذة مجتهدة." }
    ]
  },
  {
    id: 25,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Kollegin",
    arabic: "الزميلة في العمل",
    sentences: [
      { german: "Die Kollegin hilft mir.", arabic: "الزميلة تساعدني." },
      { german: "Die Kollegin ist nett.", arabic: "الزميلة لطيفة." },
      { german: "Ich sehe die Kollegin.", arabic: "أرى الزميلة." }
    ]
  },
  {
    id: 26,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Kundin",
    arabic: "الزبونة / العميلة",
    sentences: [
      { german: "Die Kundin kauft.", arabic: "الزبونة تشتري." },
      { german: "Die Kundin wartet.", arabic: "الزبونة تنتظر." },
      { german: "Die Kundin bezahlt.", arabic: "الزبونة تدفع." }
    ]
  },
  {
    id: 27,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Direktorin",
    arabic: "المديرة",
    sentences: [
      { german: "Die Direktorin spricht.", arabic: "المديرة تتحدث." },
      { german: "Die Direktorin ist da.", arabic: "المديرة موجودة." },
      { german: "Wir treffen die Direktorin.", arabic: "نقابل المديرة." }
    ]
  },
  {
    id: 28,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Chefärztin",
    arabic: "رئيسة الأطباء",
    sentences: [
      { german: "Die Chefärztin arbeitet.", arabic: "رئيسة الأطباء تعمل." },
      { german: "Die Chefärztin prüft.", arabic: "رئيسة الأطباء تفحص." },
      { german: "Die Chefärztin hilft.", arabic: "رئيسة الأطباء تساعد." }
    ]
  },
  {
    id: 29,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Krankenpflegerin",
    arabic: "الممرضة",
    sentences: [
      { german: "Die Krankenpflegerin hilft.", arabic: "الممرضة تساعد." },
      { german: "Die Krankenpflegerin ist nett.", arabic: "الممرضة لطيفة." },
      { german: "Die Krankenpflegerin kommt.", arabic: "الممرضة تأتي." }
    ]
  },
  {
    id: 30,
    categoryNum: 1,
    categoryTitle: "الأسماء المؤنثة (العائلة والوظائف)",
    german: "die Künstlerin",
    arabic: "الفنانة",
    sentences: [
      { german: "Die Künstlerin malt.", arabic: "الفنانة ترسم." },
      { german: "Die Künstlerin ist kreativ.", arabic: "الفنانة مبدعة." },
      { german: "Ich mag die Künstlerin.", arabic: "أحب الفنانة." }
    ]
  },

  // الفئة 2: أنواع الفاكهة
  {
    id: 31,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Banane",
    arabic: "الموزة",
    sentences: [
      { german: "Die Banane ist gelb.", arabic: "الموزة صفراء." },
      { german: "Ich esse eine Banane.", arabic: "آكل موزة." },
      { german: "Die Banane ist süß.", arabic: "الموزة حلوة." }
    ]
  },
  {
    id: 32,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Wassermelone",
    arabic: "البطيخ",
    sentences: [
      { german: "Die Wassermelone ist groß.", arabic: "البطيخ كبير." },
      { german: "Wir essen Wassermelone.", arabic: "نأكل البطيخ." },
      { german: "Die Wassermelone ist rot.", arabic: "البطيخ أحمر." }
    ]
  },
  {
    id: 33,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Orange",
    arabic: "البرتقالة",
    sentences: [
      { german: "Die Orange ist rund.", arabic: "البرتقالة مستديرة." },
      { german: "Ich kaufe eine Orange.", arabic: "أشتري برتقالة." },
      { german: "Die Orange ist frisch.", arabic: "البرتقالة طازجة." }
    ]
  },
  {
    id: 34,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Ananas",
    arabic: "الأناناس",
    sentences: [
      { german: "Die Ananas ist lecker.", arabic: "الأناناس لذيذ." },
      { german: "Wir kaufen eine Ananas.", arabic: "نشتري أناناسة." },
      { german: "Die Ananas ist süß.", arabic: "الأناناس حلو." }
    ]
  },
  {
    id: 35,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Birne",
    arabic: "الكمثرى",
    sentences: [
      { german: "Die Birne ist grün.", arabic: "الكمثرى خضراء." },
      { german: "Er isst eine Birne.", arabic: "هو يأكل كمثرى." },
      { german: "Die Birne ist weich.", arabic: "الكمثرى طرية." }
    ]
  },
  {
    id: 36,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Traube",
    arabic: "حبة العنب / العنب",
    sentences: [
      { german: "Die Traube ist süß.", arabic: "حبة العنب حلوة." },
      { german: "Die Traube ist klein.", arabic: "حبة العنب صغيرة." },
      { german: "Wir waschen Trauben.", arabic: "نغسل العنب." }
    ]
  },
  {
    id: 37,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Erdbeere",
    arabic: "الفراولة",
    sentences: [
      { german: "Die Erdbeere ist rot.", arabic: "الفراولة حمراء." },
      { german: "Ich mag Erdbeeren.", arabic: "أحب الفراولة." },
      { german: "Die Erdbeere ist süß.", arabic: "الفراولة حلوة." }
    ]
  },
  {
    id: 38,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Kirsche",
    arabic: "الكرز",
    sentences: [
      { german: "Die Kirsche ist rot.", arabic: "الكرز أحمر." },
      { german: "Sie isst Kirschen.", arabic: "هي تأكل الكرز." },
      { german: "Die Kirsche ist klein.", arabic: "الكرز صغير." }
    ]
  },
  {
    id: 39,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Zitrone",
    arabic: "الليمون",
    sentences: [
      { german: "Die Zitrone ist gelb.", arabic: "الليمون أصفر." },
      { german: "Die Zitrone ist sauer.", arabic: "الليمون حامض." },
      { german: "Ich nehme eine Zitrone.", arabic: "آخذ ليمونة." }
    ]
  },
  {
    id: 40,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Mango",
    arabic: "المانجو",
    sentences: [
      { german: "Die Mango ist süß.", arabic: "المانجو حلوة." },
      { german: "Ich mag Mango.", arabic: "أحب المانجو." },
      { german: "Die Mango ist lecker.", arabic: "المانجو لذيذة." }
    ]
  },
  {
    id: 41,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Kiwi",
    arabic: "الكيوي",
    sentences: [
      { german: "Die Kiwi ist grün.", arabic: "الكيوي أخضر." },
      { german: "Ich esse eine Kiwi.", arabic: "آكل حبة كيوي." },
      { german: "Die Kiwi ist frisch.", arabic: "الكيوي طازج." }
    ]
  },
  {
    id: 42,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Melone",
    arabic: "الشمام / البطيخ الأصفر",
    sentences: [
      { german: "Die Melone ist süß.", arabic: "الشمام حلو." },
      { german: "Wir essen Melone.", arabic: "نأكل الشمام." },
      { german: "Die Melone ist frisch.", arabic: "الشمام طازج." }
    ]
  },
  {
    id: 43,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Pflaume",
    arabic: "البرقوق / الخوخ",
    sentences: [
      { german: "Die Pflaume ist süß.", arabic: "البرقوق حلو." },
      { german: "Sie kauft Pflaumen.", arabic: "هي تشتري برقوقًا." },
      { german: "Die Pflaume ist klein.", arabic: "البرقوق صغير." }
    ]
  },
  {
    id: 44,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Feige",
    arabic: "التين",
    sentences: [
      { german: "Die Feige ist weich.", arabic: "التين طري." },
      { german: "Wir essen Feigen.", arabic: "نأكل التين." },
      { german: "Die Feige ist süß.", arabic: "التين حلو." }
    ]
  },
  {
    id: 45,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Olive",
    arabic: "الزيتون",
    sentences: [
      { german: "Die Olive ist grün.", arabic: "الزيتون أخضر." },
      { german: "Die Olive ist schwarz.", arabic: "الزيتون أسود." },
      { german: "Wir essen Oliven.", arabic: "نأكل الزيتون." }
    ]
  },
  {
    id: 46,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Kokosnuss",
    arabic: "جوز الهند",
    sentences: [
      { german: "Die Kokosnuss ist hart.", arabic: "جوز الهند صلب." },
      { german: "Die Kokosnuss schmeckt gut.", arabic: "جوز الهند طعمه جيد." },
      { german: "Wir kaufen Kokosnüsse.", arabic: "نشتري جوز الهند." }
    ]
  },
  {
    id: 47,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Papaya",
    arabic: "البابايا",
    sentences: [
      { german: "Die Papaya ist weich.", arabic: "البابايا طرية." },
      { german: "Die Papaya ist süß.", arabic: "البابايا حلوة." },
      { german: "Ich esse Papaya.", arabic: "آكل البابايا." }
    ]
  },
  {
    id: 48,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Himbeere",
    arabic: "التوت الأحمر",
    sentences: [
      { german: "Die Himbeere ist rot.", arabic: "التوت الأحمر أحمر." },
      { german: "Die Himbeere ist klein.", arabic: "التوت الأحمر صغير." },
      { german: "Kinder mögen Himbeeren.", arabic: "الأطفال يحبون التوت الأحمر." }
    ]
  },
  {
    id: 49,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Brombeere",
    arabic: "التوت الأسود",
    sentences: [
      { german: "Die Brombeere ist dunkel.", arabic: "التوت الأسود داكن." },
      { german: "Die Brombeere ist süß.", arabic: "التوت الأسود حلو." },
      { german: "Wir sammeln Brombeeren.", arabic: "نجمع التوت الأسود." }
    ]
  },
  {
    id: 50,
    categoryNum: 2,
    categoryTitle: "أنواع الفاكهة (معظم أسماء الفواكه)",
    german: "die Blaubeere",
    arabic: "التوت الأزرق",
    sentences: [
      { german: "Die Blaubeere ist blau.", arabic: "التوت الأزرق أزرق." },
      { german: "Die Blaubeere ist gesund.", arabic: "التوت الأزرق صحي." },
      { german: "Ich esse Blaubeeren.", arabic: "آكل التوت الأزرق." }
    ]
  },

  // الفئة 3: نهايات الكلمات (-e) مجمعة تحت بعضها
  {
    id: 51,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Katze",
    arabic: "القطة",
    sentences: [
      { german: "Die Katze schläft.", arabic: "القطة تنام." },
      { german: "Die Katze ist klein.", arabic: "القطة صغيرة." },
      { german: "Ich sehe die Katze.", arabic: "أرى القطة." }
    ]
  },
  {
    id: 52,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Reise",
    arabic: "الرحلة",
    sentences: [
      { german: "Die Reise beginnt.", arabic: "الرحلة تبدأ." },
      { german: "Die Reise ist lang.", arabic: "الرحلة طويلة." },
      { german: "Wir planen die Reise.", arabic: "نخطط للرحلة." }
    ]
  },
  {
    id: 53,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Maschine",
    arabic: "الآلة / الماكينة",
    sentences: [
      { german: "Die Maschine läuft.", arabic: "الآلة تعمل." },
      { german: "Die Maschine ist neu.", arabic: "الآلة جديدة." },
      { german: "Er startet die Maschine.", arabic: "هو يشغل الآلة." }
    ]
  },
  {
    id: 54,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Lampe",
    arabic: "المصباح / اللمبة",
    sentences: [
      { german: "Die Lampe ist hell.", arabic: "المصباح مضيء." },
      { german: "Die Lampe steht hier.", arabic: "المصباح هنا." },
      { german: "Ich mache die Lampe an.", arabic: "أشغل المصباح." }
    ]
  },
  {
    id: 55,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Gruppe",
    arabic: "المجموعة",
    sentences: [
      { german: "Die Gruppe lernt.", arabic: "المجموعة تتعلم." },
      { german: "Die Gruppe ist klein.", arabic: "المجموعة صغيرة." },
      { german: "Wir sind eine Gruppe.", arabic: "نحن مجموعة." }
    ]
  },
  {
    id: 56,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Blume",
    arabic: "الزهرة",
    sentences: [
      { german: "Die Blume ist schön.", arabic: "الزهرة جميلة." },
      { german: "Ich gieße die Blume.", arabic: "أسقي الزهرة." },
      { german: "Die Blume riecht gut.", arabic: "الزهرة رائحتها طيبة." }
    ]
  },
  {
    id: 57,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Sonne",
    arabic: "الشمس",
    sentences: [
      { german: "Die Sonne scheint.", arabic: "الشمس مشرقة." },
      { german: "Die Sonne ist warm.", arabic: "الشمس دافئة." },
      { german: "Wir sehen die Sonne.", arabic: "نرى الشمس." }
    ]
  },
  {
    id: 58,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Straße",
    arabic: "الشارع",
    sentences: [
      { german: "Die Straße ist breit.", arabic: "الشارع واسع." },
      { german: "Die Straße ist lang.", arabic: "الشارع طويل." },
      { german: "Wir gehen auf die Straße.", arabic: "نخرج إلى الشارع." }
    ]
  },
  {
    id: 59,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Schule",
    arabic: "المدرسة",
    sentences: [
      { german: "Die Schule beginnt.", arabic: "المدرسة تبدأ." },
      { german: "Die Schule ist groß.", arabic: "المدرسة كبيرة." },
      { german: "Ich gehe zur Schule.", arabic: "أذهب إلى المدرسة." }
    ]
  },
  {
    id: 60,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Sprache",
    arabic: "اللغة",
    sentences: [
      { german: "Deutsch ist eine Sprache.", arabic: "الألمانية لغة." },
      { german: "Ich lerne die Sprache.", arabic: "أتعلم اللغة." },
      { german: "Die Sprache ist schön.", arabic: "اللغة جميلة." }
    ]
  },
  {
    id: 61,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Frage",
    arabic: "السؤال",
    sentences: [
      { german: "Ich habe eine Frage.", arabic: "لدي سؤال." },
      { german: "Die Frage ist leicht.", arabic: "السؤال سهل." },
      { german: "Er fragt eine Frage.", arabic: "هو يطرح سؤالًا." }
    ]
  },
  {
    id: 62,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Antwort",
    arabic: "الإجابة",
    sentences: [
      { german: "Die Antwort ist richtig.", arabic: "الإجابة صحيحة." },
      { german: "Ich kenne die Antwort.", arabic: "أعرف الإجابة." },
      { german: "Die Antwort ist kurz.", arabic: "الإجابة قصيرة." }
    ]
  },
  {
    id: 63,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Aufgabe",
    arabic: "المهمة / الواجب",
    sentences: [
      { german: "Die Aufgabe ist klar.", arabic: "المهمة واضحة." },
      { german: "Ich mache die Aufgabe.", arabic: "أقوم بالمهمة." },
      { german: "Die Aufgabe ist leicht.", arabic: "المهمة سهلة." }
    ]
  },
  {
    id: 64,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Klasse",
    arabic: "الفصل / الصف",
    sentences: [
      { german: "Die Klasse ist klein.", arabic: "الفصل صغير." },
      { german: "Wir sind in der Klasse.", arabic: "نحن في الفصل." },
      { german: "Die Klasse lernt.", arabic: "الفصل يتعلم." }
    ]
  },
  {
    id: 65,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Stunde",
    arabic: "الساعة الزمنية",
    sentences: [
      { german: "Ich warte eine Stunde.", arabic: "أنتظر ساعة." },
      { german: "Die Stunde ist vorbei.", arabic: "الساعة انتهت." },
      { german: "Eine Stunde hat sechzig Minuten.", arabic: "الساعة ستون دقيقة." }
    ]
  },
  {
    id: 66,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Woche",
    arabic: "الأسبوع",
    sentences: [
      { german: "Diese Woche arbeite ich.", arabic: "هذا الأسبوع أعمل." },
      { german: "Die Woche ist schnell.", arabic: "الأسبوع سريع." },
      { german: "Eine Woche hat sieben Tage.", arabic: "الأسبوع سبعة أيام." }
    ]
  },
  {
    id: 67,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Minute",
    arabic: "الدقيقة",
    sentences: [
      { german: "Warte eine Minute!", arabic: "انتظر دقيقة!" },
      { german: "Ich komme in einer Minute.", arabic: "سآتي بعد دقيقة." },
      { german: "Eine Minute ist kurz.", arabic: "الدقيقة قصيرة." }
    ]
  },
  {
    id: 68,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Sekunde",
    arabic: "الثانية",
    sentences: [
      { german: "Nur eine Sekunde!", arabic: "ثانية واحدة فقط!" },
      { german: "Die Sekunde vergeht.", arabic: "الثانية تمر." },
      { german: "Ich bin in einer Sekunde da.", arabic: "سأكون هناك في ثانية." }
    ]
  },
  {
    id: 69,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Nacht",
    arabic: "الليل (استثناء بدون -e)",
    sentences: [
      { german: "Gute Nacht!", arabic: "ليلة سعيدة!" },
      { german: "Die Nacht ist dunkel.", arabic: "الليل مظلم." },
      { german: "In der Nacht schlafe ich.", arabic: "في الليل أنام." }
    ]
  },
  {
    id: 70,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Tür",
    arabic: "الباب (استثناء بدون -e)",
    sentences: [
      { german: "Die Tür ist offen.", arabic: "الباب مفتوح." },
      { german: "Ich öffne die Tür.", arabic: "أفتح الباب." },
      { german: "Mach die Tür zu.", arabic: "أغلق الباب." }
    ]
  },
  {
    id: 71,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Karte",
    arabic: "البطاقة / الخريطة",
    sentences: [
      { german: "Ich habe eine Karte.", arabic: "معي بطاقة." },
      { german: "Die Karte liegt hier.", arabic: "البطاقة هنا." },
      { german: "Zeig mir die Karte.", arabic: "أرني الخريطة." }
    ]
  },
  {
    id: 72,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Tasse",
    arabic: "الفنجان / الكوب",
    sentences: [
      { german: "Die Tasse ist weiß.", arabic: "الفنجان أبيض." },
      { german: "Ich trinke eine Tasse.", arabic: "أشرب فنجانًا." },
      { german: "Die Tasse ist voll.", arabic: "الفنجان ممتلئ." }
    ]
  },
  {
    id: 73,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Flasche",
    arabic: "الزجاجة",
    sentences: [
      { german: "Die Flasche ist leer.", arabic: "الزجاجة فارغة." },
      { german: "Ich kaufe eine Flasche.", arabic: "أشتري زجاجة." },
      { german: "Die Flasche steht dort.", arabic: "الزجاجة هناك." }
    ]
  },
  {
    id: 74,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Suppe",
    arabic: "الحساء / الشوربة",
    sentences: [
      { german: "Die Suppe ist warm.", arabic: "الحساء دافئ." },
      { german: "Wir essen Suppe.", arabic: "نأكل حساءً." },
      { german: "Die Suppe ist gut.", arabic: "الحساء جيد." }
    ]
  },
  {
    id: 75,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Pizza",
    arabic: "البيتزا",
    sentences: [
      { german: "Die Pizza ist heiß.", arabic: "البيتزا ساخنة." },
      { german: "Ich mag Pizza.", arabic: "أحب البيتزا." },
      { german: "Wir essen Pizza.", arabic: "نأكل بيتزا." }
    ]
  },
  {
    id: 76,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Butter",
    arabic: "الزبدة",
    sentences: [
      { german: "Die Butter ist weich.", arabic: "الزبدة طرية." },
      { german: "Ich nehme Butter.", arabic: "آخذ زبدة." },
      { german: "Die Butter ist kalt.", arabic: "الزبدة باردة." }
    ]
  },
  {
    id: 77,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Milch",
    arabic: "الحليب / اللبن",
    sentences: [
      { german: "Die Milch ist frisch.", arabic: "الحليب طازج." },
      { german: "Das Kind trinkt Milch.", arabic: "الطفل يشرب حليبًا." },
      { german: "Die Milch ist kalt.", arabic: "الحليب بارد." }
    ]
  },
  {
    id: 78,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Tasche",
    arabic: "الحقيبة / الجيب",
    sentences: [
      { german: "Die Tasche ist schwer.", arabic: "الحقيبة ثقيلة." },
      { german: "Ich trage die Tasche.", arabic: "أحمل الحقيبة." },
      { german: "Die Tasche ist neu.", arabic: "الحقيبة جديدة." }
    ]
  },
  {
    id: 79,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Jacke",
    arabic: "السترة / الجاكيت",
    sentences: [
      { german: "Die Jacke ist warm.", arabic: "السترة دافئة." },
      { german: "Ich ziehe die Jacke an.", arabic: "أرتدي السترة." },
      { german: "Die Jacke ist schwarz.", arabic: "السترة سوداء." }
    ]
  },
  {
    id: 80,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-e)",
    german: "die Hose",
    arabic: "البنطال / البنطلون",
    sentences: [
      { german: "Die Hose ist blau.", arabic: "البنطال أزرق." },
      { german: "Die Hose passt.", arabic: "البنطال مناسب." },
      { german: "Er trägt die Hose.", arabic: "هو يرتدي البنطال." }
    ]
  },

  // الفئة 4: نهايات الكلمات (-ung) مجمعة تحت بعضها
  {
    id: 81,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Zeitung",
    arabic: "الجريدة / الصحيفة",
    sentences: [
      { german: "Er liest die Zeitung.", arabic: "هو يقرأ الجريدة." },
      { german: "Die Zeitung ist neu.", arabic: "الجريدة جديدة." },
      { german: "Die Zeitung liegt hier.", arabic: "الجريدة هنا." }
    ]
  },
  {
    id: 82,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Meinung",
    arabic: "الرأي",
    sentences: [
      { german: "Das ist meine Meinung.", arabic: "هذا رأيي." },
      { german: "Wie ist deine Meinung?", arabic: "ما رأيك؟" },
      { german: "Die Meinung zählt.", arabic: "الرأي مهم." }
    ]
  },
  {
    id: 83,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Wohnung",
    arabic: "الشقة السكنية",
    sentences: [
      { german: "Die Wohnung ist hell.", arabic: "الشقة مشرقة." },
      { german: "Die Wohnung ist groß.", arabic: "الشقة كبيرة." },
      { german: "Wir suchen eine Wohnung.", arabic: "نبحث عن شقة." }
    ]
  },
  {
    id: 84,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Übung",
    arabic: "التمرين / التدريب",
    sentences: [
      { german: "Die Übung ist leicht.", arabic: "التمرين سهل." },
      { german: "Wir machen eine Übung.", arabic: "نقوم بتمرين." },
      { german: "Die Übung hilft.", arabic: "التمرين يساعد." }
    ]
  },
  {
    id: 85,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Prüfung",
    arabic: "الامتحان / الفحص",
    sentences: [
      { german: "Die Prüfung ist morgen.", arabic: "الامتحان غدًا." },
      { german: "Ich lerne für die Prüfung.", arabic: "أذاكر للامتحان." },
      { german: "Die Prüfung kommt bald.", arabic: "الامتحان قريب." }
    ]
  },
  {
    id: 86,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Lösung",
    arabic: "الحل",
    sentences: [
      { german: "Hier ist die Lösung.", arabic: "هنا الحل." },
      { german: "Die Lösung ist einfach.", arabic: "الحل بسيط." },
      { german: "Wir finden die Lösung.", arabic: "نجد الحل." }
    ]
  },
  {
    id: 87,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Richtung",
    arabic: "الاتجاه",
    sentences: [
      { german: "Die Richtung stimmt.", arabic: "الاتجاه صحيح." },
      { german: "Welche Richtung?", arabic: "أي اتجاه؟" },
      { german: "Wir gehen in die Richtung.", arabic: "نسير في الاتجاه." }
    ]
  },
  {
    id: 88,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Einladung",
    arabic: "الدعوة",
    sentences: [
      { german: "Danke für die Einladung!", arabic: "شكرًا على الدعوة!" },
      { german: "Ich schreibe eine Einladung.", arabic: "أكتب دعوة." },
      { german: "Die Einladung ist da.", arabic: "الدعوة وصلت." }
    ]
  },
  {
    id: 89,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Begrüßung",
    arabic: "الترحيب / التحية",
    sentences: [
      { german: "Die Begrüßung ist nett.", arabic: "التحية لطيفة." },
      { german: "Wir üben die Begrüßung.", arabic: "نتدرب على التحية." },
      { german: "Die Begrüßung ist kurz.", arabic: "التحية قصيرة." }
    ]
  },
  {
    id: 90,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Verabschiedung",
    arabic: "الوداع",
    sentences: [
      { german: "Die Verabschiedung ist kurz.", arabic: "الوداع قصير." },
      { german: "Die Verabschiedung ist herzlich.", arabic: "الوداع ودي." },
      { german: "Wir sagen Tschüss.", arabic: "نقول إلى اللقاء." }
    ]
  },
  {
    id: 91,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Erfahrung",
    arabic: "الخبرة / التجربة",
    sentences: [
      { german: "Er hat Erfahrung.", arabic: "لديه خبرة." },
      { german: "Das ist eine Erfahrung.", arabic: "هذه تجربة." },
      { german: "Erfahrung hilft.", arabic: "الخبرة تساعد." }
    ]
  },
  {
    id: 92,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Entwicklung",
    arabic: "التطور / التنمية",
    sentences: [
      { german: "Die Entwicklung ist gut.", arabic: "التطور جيد." },
      { german: "Wir sehen die Entwicklung.", arabic: "نرى التطور." },
      { german: "Es gibt Entwicklung.", arabic: "يوجد تطور." }
    ]
  },
  {
    id: 93,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Entscheidung",
    arabic: "القرار",
    sentences: [
      { german: "Die Entscheidung ist klar.", arabic: "القرار واضح." },
      { german: "Ich treffe die Entscheidung.", arabic: "أتخذ القرار." },
      { german: "Die Entscheidung ist wichtig.", arabic: "القرار مهم." }
    ]
  },
  {
    id: 94,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Bedeutung",
    arabic: "المعنى / الدلالة",
    sentences: [
      { german: "Die Bedeutung ist klar.", arabic: "المعنى واضح." },
      { german: "Ich kenne die Bedeutung.", arabic: "أعرف المعنى." },
      { german: "Das Wort hat Bedeutung.", arabic: "الكلمة لها معنى." }
    ]
  },
  {
    id: 95,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Anmeldung",
    arabic: "التسجيل",
    sentences: [
      { german: "Die Anmeldung ist online.", arabic: "التسجيل عبر الإنترنت." },
      { german: "Ich mache die Anmeldung.", arabic: "أقوم بالتسجيل." },
      { german: "Die Anmeldung ist fertig.", arabic: "التسجيل جاهز." }
    ]
  },
  {
    id: 96,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Abmeldung",
    arabic: "إلغاء التسجيل",
    sentences: [
      { german: "Die Abmeldung ist leicht.", arabic: "إلغاء التسجيل سهل." },
      { german: "Er schickt die Abmeldung.", arabic: "هو يرسل إلغاء التسجيل." },
      { german: "Die Abmeldung passt.", arabic: "إلغاء التسجيل مناسب." }
    ]
  },
  {
    id: 97,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Verbindung",
    arabic: "الاتصال / الربط",
    sentences: [
      { german: "Die Verbindung ist gut.", arabic: "الاتصال جيد." },
      { german: "Wir prüfen die Verbindung.", arabic: "نفحص الاتصال." },
      { german: "Es gibt eine Verbindung.", arabic: "يوجد اتصال." }
    ]
  },
  {
    id: 98,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Warnung",
    arabic: "التحذير",
    sentences: [
      { german: "Die Warnung ist wichtig.", arabic: "التحذير مهم." },
      { german: "Wir lesen die Warnung.", arabic: "نقرأ التحذير." },
      { german: "Das ist eine Warnung.", arabic: "هذا تحذير." }
    ]
  },
  {
    id: 99,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Bewegung",
    arabic: "الحركة",
    sentences: [
      { german: "Bewegung ist gesund.", arabic: "الحركة صحية." },
      { german: "Die Bewegung ist ruhig.", arabic: "الحركة هادئة." },
      { german: "Wir machen Bewegung.", arabic: "نتحرك." }
    ]
  },
  {
    id: 100,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ung)",
    german: "die Hoffnung",
    arabic: "الأمل / الرجاء",
    sentences: [
      { german: "Wir haben Hoffnung.", arabic: "لدينا أمل." },
      { german: "Hoffnung hilft.", arabic: "الأمل يساعد." },
      { german: "Die Hoffnung bleibt.", arabic: "الأمل باقٍ." }
    ]
  },

  // الفئة 5: نهايات الكلمات (-heit / -keit) مجمعة تحت بعضها
  {
    id: 101,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Freiheit",
    arabic: "الحرية",
    sentences: [
      { german: "Freiheit ist wichtig.", arabic: "الحرية مهمة." },
      { german: "Wir lieben Freiheit.", arabic: "نحب الحرية." },
      { german: "Die Freiheit ist schön.", arabic: "الحرية جميلة." }
    ]
  },
  {
    id: 102,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Gelegenheit",
    arabic: "الفرصة / المناسبة",
    sentences: [
      { german: "Das ist eine Gelegenheit.", arabic: "هذه فرصة." },
      { german: "Die Gelegenheit ist gut.", arabic: "الفرصة جيدة." },
      { german: "Ich nutze die Gelegenheit.", arabic: "أستغل الفرصة." }
    ]
  },
  {
    id: 103,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Krankheit",
    arabic: "المرض",
    sentences: [
      { german: "Die Krankheit ist vorbei.", arabic: "المرض انتهى." },
      { german: "Der Arzt hilft.", arabic: "الطبيب يساعد." },
      { german: "Niemand mag Krankheit.", arabic: "لا أحد يحب المرض." }
    ]
  },
  {
    id: 104,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Möglichkeit",
    arabic: "الإمكانية / الاحتمال",
    sentences: [
      { german: "Es gibt eine Möglichkeit.", arabic: "توجد إمكانية." },
      { german: "Die Möglichkeit ist gut.", arabic: "الإمكانية جيدة." },
      { german: "Wir prüfen die Möglichkeit.", arabic: "نفحص الإمكانية." }
    ]
  },
  {
    id: 105,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Sauberkeit",
    arabic: "النظافة",
    sentences: [
      { german: "Sauberkeit ist wichtig.", arabic: "النظافة مهمة." },
      { german: "Das Zimmer ist sauber.", arabic: "الغرفة نظيفة." },
      { german: "Wir mögen Sauberkeit.", arabic: "نحب النظافة." }
    ]
  },
  {
    id: 106,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Gesundheit",
    arabic: "الصحة",
    sentences: [
      { german: "Gesundheit ist wichtig.", arabic: "الصحة مهمة." },
      { german: "Viel Gesundheit!", arabic: "صحة وافرة!" },
      { german: "Sport hilft der Gesundheit.", arabic: "الرياضة تفيد الصحة." }
    ]
  },
  {
    id: 107,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Sicherheit",
    arabic: "الأمان / السلامة",
    sentences: [
      { german: "Sicherheit ist wichtig.", arabic: "الأمان مهم." },
      { german: "Die Sicherheit ist hoch.", arabic: "الأمان مرتفع." },
      { german: "Wir fühlen Sicherheit.", arabic: "نشعر بالأمان." }
    ]
  },
  {
    id: 108,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Wahrheit",
    arabic: "الحقيقة / الصدق",
    sentences: [
      { german: "Das ist die Wahrheit.", arabic: "هذه هي الحقيقة." },
      { german: "Er sagt die Wahrheit.", arabic: "هو يقول الحقيقة." },
      { german: "Die Wahrheit ist klar.", arabic: "الحقيقة واضحة." }
    ]
  },
  {
    id: 109,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Schönheit",
    arabic: "الجمال",
    sentences: [
      { german: "Die Natur hat Schönheit.", arabic: "الطبيعة فيها جمال." },
      { german: "Wir sehen die Schönheit.", arabic: "نرى الجمال." },
      { german: "Schönheit ist überall.", arabic: "الجمال في كل مكان." }
    ]
  },
  {
    id: 110,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Kindheit",
    arabic: "الطفولة",
    sentences: [
      { german: "Die Kindheit ist schön.", arabic: "الطفولة جميلة." },
      { german: "Ich denke an die Kindheit.", arabic: "أتذكر الطفولة." },
      { german: "Kindheit vergeht schnell.", arabic: "الطفولة تمر سريعًا." }
    ]
  }
,

  // تكملة الفئة 5: نهايات الكلمات (-heit / -keit)
  {
    id: 111,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Menschheit",
    arabic: "البشرية / الإنسانية",
    sentences: [
      { german: "Frieden hilft der Menschheit.", arabic: "السلام يفيد البشرية." },
      { german: "Wir denken an die Menschheit.", arabic: "نفكر في البشرية." },
      { german: "Menschheit ist wichtig.", arabic: "الإنسانية مهمة." }
    ]
  },
  {
    id: 112,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Geschwindigkeit",
    arabic: "السرعة",
    sentences: [
      { german: "Die Geschwindigkeit ist hoch.", arabic: "السرعة عالية." },
      { german: "Die Geschwindigkeit ist gut.", arabic: "السرعة جيدة." },
      { german: "Ich sehe die Geschwindigkeit.", arabic: "أرى السرعة." }
    ]
  },
  {
    id: 113,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Schwierigkeit",
    arabic: "الصعوبة",
    sentences: [
      { german: "Die Schwierigkeit ist klein.", arabic: "الصعوبة صغيرة." },
      { german: "Wir lösen die Schwierigkeit.", arabic: "نحل الصعوبة." },
      { german: "Es gibt keine Schwierigkeit.", arabic: "لا توجد صعوبة." }
    ]
  },
  {
    id: 114,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Freundlichkeit",
    arabic: "اللطف / الود",
    sentences: [
      { german: "Freundlichkeit ist schön.", arabic: "اللطف جميل." },
      { german: "Danke für Freundlichkeit!", arabic: "شكرًا على اللطف!" },
      { german: "Sie zeigt Freundlichkeit.", arabic: "هي تظهر اللطف." }
    ]
  },
  {
    id: 115,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Höflichkeit",
    arabic: "الأدب / التهذيب",
    sentences: [
      { german: "Höflichkeit ist wichtig.", arabic: "الأدب مهم." },
      { german: "Er spricht mit Höflichkeit.", arabic: "هو يتحدث بأدب." },
      { german: "Höflichkeit hilft.", arabic: "الأدب يساعد." }
    ]
  },
  {
    id: 116,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Dankbarkeit",
    arabic: "الامتنان / الشكر",
    sentences: [
      { german: "Dankbarkeit ist schön.", arabic: "الامتنان جميل." },
      { german: "Ich fühle Dankbarkeit.", arabic: "أشعر بالامتنان." },
      { german: "Wir zeigen Dankbarkeit.", arabic: "نظهر الامتنان." }
    ]
  },
  {
    id: 117,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Aufmerksamkeit",
    arabic: "الانتباه / التركيز",
    sentences: [
      { german: "Danke für Aufmerksamkeit!", arabic: "شكرًا على الانتباه!" },
      { german: "Ich brauche Aufmerksamkeit.", arabic: "أحتاج إلى انتباه." },
      { german: "Sie hört mit Aufmerksamkeit.", arabic: "هي تستمع بانتباه." }
    ]
  },
  {
    id: 118,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Wirklichkeit",
    arabic: "الواقعية / الحقيقة",
    sentences: [
      { german: "Das ist Wirklichkeit.", arabic: "هذا واقع." },
      { german: "Wir sehen die Wirklichkeit.", arabic: "نرى الواقع." },
      { german: "Wirklichkeit ist klar.", arabic: "الواقع واضح." }
    ]
  },
  {
    id: 119,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Einsamkeit",
    arabic: "الوحدة / العزلة",
    sentences: [
      { german: "Freunde helfen.", arabic: "الأصدقاء يساعدون." },
      { german: "Niemand mag Einsamkeit.", arabic: "لا أحد يحب الوحدة." },
      { german: "Wir sind zusammen.", arabic: "نحن معًا." }
    ]
  },
  {
    id: 120,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-heit / -keit)",
    german: "die Dunkelheit",
    arabic: "الظلام",
    sentences: [
      { german: "In der Nacht ist Dunkelheit.", arabic: "في الليل يوجد ظلام." },
      { german: "Das Licht hilft.", arabic: "النور يساعد." },
      { german: "Wir sehen Dunkelheit.", arabic: "نرى الظلام." }
    ]
  },

  // الفئة 6: نهايات الكلمات (-schaft / -ei / -ie)
  {
    id: 121,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Freundschaft",
    arabic: "الصداقة",
    sentences: [
      { german: "Unsere Freundschaft ist gut.", arabic: "صداقتنا جيدة." },
      { german: "Freundschaft ist wichtig.", arabic: "الصداقة مهمة." },
      { german: "Wir mögen Freundschaft.", arabic: "نحب الصداقة." }
    ]
  },
  {
    id: 122,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Bäckerei",
    arabic: "المخبز",
    sentences: [
      { german: "Ich gehe in die Bäckerei.", arabic: "أذهب إلى المخبز." },
      { german: "Die Bäckerei ist offen.", arabic: "المخبز مفتوح." },
      { german: "Da gibt es Brot.", arabic: "هناك يوجد خبز." }
    ]
  },
  {
    id: 123,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Kopie",
    arabic: "النسخة / الصورة",
    sentences: [
      { german: "Ich mache eine Kopie.", arabic: "أعمل نسخة." },
      { german: "Die Kopie ist klar.", arabic: "النسخة واضحة." },
      { german: "Hier ist die Kopie.", arabic: "هنا النسخة." }
    ]
  },
  {
    id: 124,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Mannschaft",
    arabic: "الفريق الرياضي",
    sentences: [
      { german: "Die Mannschaft spielt gut.", arabic: "الفريق يلعب جيدًا." },
      { german: "Die Mannschaft trainiert.", arabic: "الفريق يتدرب." },
      { german: "Wir sehen die Mannschaft.", arabic: "نرى الفريق." }
    ]
  },
  {
    id: 125,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Gesellschaft",
    arabic: "المجتمع / الشركة",
    sentences: [
      { german: "Wir leben in Gesellschaft.", arabic: "نعيش في مجتمع." },
      { german: "Respekt ist wichtig.", arabic: "الاحترام مهم." },
      { german: "Die Gesellschaft hilft.", arabic: "المجتمع يساعد." }
    ]
  },
  {
    id: 126,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Wissenschaft",
    arabic: "العلم",
    sentences: [
      { german: "Wissenschaft ist interessant.", arabic: "العلم ممتع." },
      { german: "Sie lernt Wissenschaft.", arabic: "هي تتعلم العلم." },
      { german: "Wissenschaft hilft.", arabic: "العلم يساعد." }
    ]
  },
  {
    id: 127,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Wirtschaft",
    arabic: "الاقتصاد",
    sentences: [
      { german: "Die Wirtschaft wächst.", arabic: "الاقتصاد ينمو." },
      { german: "Arbeit ist wichtig.", arabic: "العمل مهم." },
      { german: "Wir lernen Wirtschaft.", arabic: "نتعلم الاقتصاد." }
    ]
  },
  {
    id: 128,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Landschaft",
    arabic: "المنظر الطبيعي",
    sentences: [
      { german: "Die Landschaft ist schön.", arabic: "المنظر الطبيعي جميل." },
      { german: "Die Landschaft ist grün.", arabic: "المنظر الطبيعي أخضر." },
      { german: "Wir sehen die Landschaft.", arabic: "نرى المنظر الطبيعي." }
    ]
  },
  {
    id: 129,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Nachbarschaft",
    arabic: "الجوار / الحي المجاور",
    sentences: [
      { german: "Die Nachbarschaft ist nett.", arabic: "الجيران لطفاء." },
      { german: "Hier ist es ruhig.", arabic: "هنا الجو هادئ." },
      { german: "Wir kennen die Nachbarn.", arabic: "نعرف الجيران." }
    ]
  },
  {
    id: 130,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Meisterschaft",
    arabic: "البطولة",
    sentences: [
      { german: "Die Meisterschaft beginnt.", arabic: "البطولة تبدأ." },
      { german: "Das Spiel ist gut.", arabic: "المباراة جيدة." },
      { german: "Wir schauen das Spiel.", arabic: "نشاهد المباراة." }
    ]
  },
  {
    id: 131,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Metzgerei",
    arabic: "محل الجزارة",
    sentences: [
      { german: "Die Metzgerei ist nah.", arabic: "محل الجزارة قريب." },
      { german: "Er kauft Fleisch.", arabic: "هو يشتري لحمًا." },
      { german: "Die Metzgerei ist sauber.", arabic: "محل الجزارة نظيف." }
    ]
  },
  {
    id: 132,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Konditorei",
    arabic: "محل الحلويات والمعجنات",
    sentences: [
      { german: "Die Konditorei hat Kuchen.", arabic: "محل الحلويات فيه كيك." },
      { german: "Ich mag Kuchen.", arabic: "أحب الكيك." },
      { german: "Wir gehen dort hin.", arabic: "نذهب إلى هناك." }
    ]
  },
  {
    id: 133,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Polizei",
    arabic: "الشرطة",
    sentences: [
      { german: "Die Polizei hilft.", arabic: "الشرطة تساعد." },
      { german: "Die Polizei kommt schnell.", arabic: "الشرطة تأتي بسرعة." },
      { german: "Wir rufen die Polizei.", arabic: "نتصل بالشرطة." }
    ]
  },
  {
    id: 134,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Fantasie",
    arabic: "الخيال",
    sentences: [
      { german: "Kinder haben Fantasie.", arabic: "الأطفال لديهم خيال." },
      { german: "Fantasie ist schön.", arabic: "الخيال جميل." },
      { german: "Wir lesen eine Geschichte.", arabic: "نقرأ قصة." }
    ]
  },
  {
    id: 135,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Energie",
    arabic: "الطاقة",
    sentences: [
      { german: "Ich habe Energie.", arabic: "لدي طاقة." },
      { german: "Die Sonne gibt Energie.", arabic: "الشمس تعطي طاقة." },
      { german: "Energie ist wichtig.", arabic: "الطاقة مهمة." }
    ]
  },
  {
    id: 136,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Theorie",
    arabic: "النظرية",
    sentences: [
      { german: "Die Theorie ist klar.", arabic: "النظرية واضحة." },
      { german: "Wir lernen die Theorie.", arabic: "نتعلم النظرية." },
      { german: "Die Theorie ist leicht.", arabic: "النظرية سهلة." }
    ]
  },
  {
    id: 137,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Strategie",
    arabic: "الاستراتيجية",
    sentences: [
      { german: "Wir haben eine Strategie.", arabic: "لدينا استراتيجية." },
      { german: "Die Strategie ist gut.", arabic: "الاستراتيجية جيدة." },
      { german: "Sie hilft uns.", arabic: "هي تساعدنا." }
    ]
  },
  {
    id: 138,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Galerie",
    arabic: "المعرض الفني",
    sentences: [
      { german: "Die Galerie ist hell.", arabic: "المعرض مضيء." },
      { german: "Da sind Bilder.", arabic: "هناك توجد لوحات." },
      { german: "Wir besuchen die Galerie.", arabic: "نزور المعرض." }
    ]
  },
  {
    id: 139,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Serie",
    arabic: "السلسلة / المسلسل",
    sentences: [
      { german: "Ich sehe eine Serie.", arabic: "أشاهد مسلسلًا." },
      { german: "Die Serie ist gut.", arabic: "المسلسل جيد." },
      { german: "Wir schauen die Serie.", arabic: "نشاهد المسلسل." }
    ]
  },
  {
    id: 140,
    categoryNum: 6,
    categoryTitle: "نهايات الكلمات (-schaft / -ei / -ie)",
    german: "die Melodie",
    arabic: "اللحن / النغمة",
    sentences: [
      { german: "Die Melodie ist schön.", arabic: "اللحن جميل." },
      { german: "Ich höre die Melodie.", arabic: "أسمع اللحن." },
      { german: "Die Melodie ist ruhig.", arabic: "اللحن هادئ." }
    ]
  },

  // الفئة 7: نهايات الكلمات (-ion / -tät)
  {
    id: 141,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Religion",
    arabic: "الدين",
    sentences: [
      { german: "Respekt ist wichtig.", arabic: "الاحترام مهم." },
      { german: "Wir sprechen ruhig.", arabic: "نتحدث بهدوء." },
      { german: "Das Thema ist wichtig.", arabic: "الموضوع مهم." }
    ]
  },
  {
    id: 142,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Universität",
    arabic: "الجامعة",
    sentences: [
      { german: "Die Universität ist groß.", arabic: "الجامعة كبيرة." },
      { german: "Sie studiert hier.", arabic: "هي تدرس هنا." },
      { german: "Ich gehe zur Universität.", arabic: "أذهب إلى الجامعة." }
    ]
  },
  {
    id: 143,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Realität",
    arabic: "الواقع",
    sentences: [
      { german: "Das ist Realität.", arabic: "هذا واقع." },
      { german: "Die Realität ist klar.", arabic: "الواقع واضح." },
      { german: "Wir sehen Realität.", arabic: "نرى الواقع." }
    ]
  },
  {
    id: 144,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Information",
    arabic: "المعلومة",
    sentences: [
      { german: "Ich habe eine Information.", arabic: "لدي معلومة." },
      { german: "Die Information ist gut.", arabic: "المعلومة جيدة." },
      { german: "Hier ist Information.", arabic: "هنا معلومة." }
    ]
  },
  {
    id: 145,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Situation",
    arabic: "الموقف / الحالة",
    sentences: [
      { german: "Die Situation ist ruhig.", arabic: "الموقف هادئ." },
      { german: "Wir sehen die Situation.", arabic: "نرى الموقف." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 146,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Station",
    arabic: "المحطة",
    sentences: [
      { german: "Die Station ist nah.", arabic: "المحطة قريبة." },
      { german: "Der Zug hält hier.", arabic: "القطار يتوقف هنا." },
      { german: "Wir gehen zur Station.", arabic: "نذهب إلى المحطة." }
    ]
  },
  {
    id: 147,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Diskussion",
    arabic: "النقاش",
    sentences: [
      { german: "Die Diskussion ist gut.", arabic: "النقاش جيد." },
      { german: "Wir hören zu.", arabic: "نحن نستمع." },
      { german: "Alle sprechen.", arabic: "الجميع يتحدث." }
    ]
  },
  {
    id: 148,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Funktion",
    arabic: "الوظيفة / الدالة",
    sentences: [
      { german: "Die Funktion ist leicht.", arabic: "الوظيفة سهلة." },
      { german: "Ich teste die Funktion.", arabic: "أختبر الوظيفة." },
      { german: "Es funktioniert gut.", arabic: "يعمل بشكل جيد." }
    ]
  },
  {
    id: 149,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Nation",
    arabic: "الأمة",
    sentences: [
      { german: "Kultur ist wichtig.", arabic: "الثقافة مهمة." },
      { german: "Wir lernen viel.", arabic: "نتعلم كثيرًا." },
      { german: "Respekt hilft.", arabic: "الاحترام يساعد." }
    ]
  },
  {
    id: 150,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Region",
    arabic: "المنطقة / الإقليم",
    sentences: [
      { german: "Die Region ist grün.", arabic: "المنطقة خضراء." },
      { german: "Die Region ist schön.", arabic: "المنطقة جميلة." },
      { german: "Wir reisen dort.", arabic: "نسافر هناك." }
    ]
  },
  {
    id: 151,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Qualität",
    arabic: "الجودة",
    sentences: [
      { german: "Die Qualität ist gut.", arabic: "الجودة جيدة." },
      { german: "Qualität ist wichtig.", arabic: "الجودة مهمة." },
      { german: "Das Produkt ist gut.", arabic: "المنتج جيد." }
    ]
  },
  {
    id: 152,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Aktivität",
    arabic: "النشاط",
    sentences: [
      { german: "Sport ist eine Aktivität.", arabic: "الرياضة نشاط." },
      { german: "Das macht Spaß.", arabic: "هذا ممتع." },
      { german: "Wir sind aktiv.", arabic: "نحن نشيطون." }
    ]
  },
  {
    id: 153,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Identität",
    arabic: "الهوية",
    sentences: [
      { german: "Sprache ist wichtig.", arabic: "اللغة مهمة." },
      { german: "Wir prüfen die Daten.", arabic: "نفحص البيانات." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 154,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Kapazität",
    arabic: "السعة / القدرة",
    sentences: [
      { german: "Die Kapazität ist groß.", arabic: "السعة كبيرة." },
      { german: "Das reicht gut.", arabic: "هذا يكفي جيدًا." },
      { german: "Wir sehen den Platz.", arabic: "نرى المكان." }
    ]
  },
  {
    id: 155,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Spezialität",
    arabic: "التخصص / طبق مميز",
    sentences: [
      { german: "Das Essen ist gut.", arabic: "الطعام جيد." },
      { german: "Wir probieren das.", arabic: "نجرب ذلك." },
      { german: "Es schmeckt lecker.", arabic: "طعمه لذيذ." }
    ]
  },
  {
    id: 156,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Nationalität",
    arabic: "الجنسية",
    sentences: [
      { german: "Ich bin Ägypter.", arabic: "أنا مصري." },
      { german: "Woher kommst du?", arabic: "من أين أنت؟" },
      { german: "Das ist wichtig.", arabic: "هذا مهم." }
    ]
  },
  {
    id: 157,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Kreativität",
    arabic: "الإبداع",
    sentences: [
      { german: "Kreativität ist schön.", arabic: "الإبداع جميل." },
      { german: "Sie malt gern.", arabic: "هي تحب الرسم." },
      { german: "Wir haben Ideen.", arabic: "لدينا أفكار." }
    ]
  },
  {
    id: 158,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Persönlichkeit",
    arabic: "الشخصية",
    sentences: [
      { german: "Sie ist sehr nett.", arabic: "هي لطيفة جدًا." },
      { german: "Jeder ist anders.", arabic: "كل شخص مختلف." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 159,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Tradition",
    arabic: "التقليد / العرف",
    sentences: [
      { german: "Das ist eine Tradition.", arabic: "هذا تقليد." },
      { german: "Wir feiern gern.", arabic: "نحب الاحتفال." },
      { german: "Kultur ist schön.", arabic: "الثقافة جميلة." }
    ]
  },
  {
    id: 160,
    categoryNum: 7,
    categoryTitle: "نهايات الكلمات (-ion / -tät)",
    german: "die Kommunikation",
    arabic: "التواصل",
    sentences: [
      { german: "Kommunikation ist wichtig.", arabic: "التواصل مهم." },
      { german: "Wir sprechen Deutsch.", arabic: "نتحدث الألمانية." },
      { german: "Das hilft uns.", arabic: "هذا يساعدنا." }
    ]
  },

  // الفئة 8: نهايات الكلمات (-in للمؤنث)
  {
    id: 161,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Ärztin",
    arabic: "طبيبة",
    sentences: [
      { german: "Die Ärztin hilft.", arabic: "الطبيبة تساعد." },
      { german: "Die Ärztin ist nett.", arabic: "الطبيبة لطيفة." },
      { german: "Ich sehe die Ärztin.", arabic: "أرى الطبيبة." }
    ]
  },
  {
    id: 162,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Autorin",
    arabic: "المؤلفة / الكاتبة",
    sentences: [
      { german: "Die Autorin schreibt.", arabic: "المؤلفة تكتب." },
      { german: "Das Buch ist gut.", arabic: "الكتاب جيد." },
      { german: "Ich lese das Buch.", arabic: "أقرأ الكتاب." }
    ]
  },
  {
    id: 163,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Musikerin",
    arabic: "الموسيقية",
    sentences: [
      { german: "Die Musikerin spielt.", arabic: "الموسيقية تعزف." },
      { german: "Die Musik ist schön.", arabic: "الموسيقى جميلة." },
      { german: "Sie übt jeden Tag.", arabic: "هي تتدرب كل يوم." }
    ]
  },
  {
    id: 164,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Schauspielerin",
    arabic: "الممثلة",
    sentences: [
      { german: "Die Schauspielerin spielt.", arabic: "الممثلة تمثل." },
      { german: "Der Film ist gut.", arabic: "الفيلم جيد." },
      { german: "Wir sehen den Film.", arabic: "نشاهد الفيلم." }
    ]
  },
  {
    id: 165,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Sängerin",
    arabic: "المغنية",
    sentences: [
      { german: "Die Sängerin singt.", arabic: "المغنية تغني." },
      { german: "Das Lied ist schön.", arabic: "الأغنية جميلة." },
      { german: "Ich höre das Lied.", arabic: "أسمع الأغنية." }
    ]
  },
  {
    id: 166,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Tänzerin",
    arabic: "الراقصة",
    sentences: [
      { german: "Die Tänzerin tanzt.", arabic: "الراقصة ترقص." },
      { german: "Sie ist schnell.", arabic: "هي سريعة." },
      { german: "Die Musik läuft.", arabic: "الموسيقى تعمل." }
    ]
  },
  {
    id: 167,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Programmiererin",
    arabic: "المبرمجة",
    sentences: [
      { german: "Die Programmiererin arbeitet.", arabic: "المبرمجة تعمل." },
      { german: "Sie schreibt Code.", arabic: "هي تكتب كودًا." },
      { german: "Das Projekt ist gut.", arabic: "المشروع جيد." }
    ]
  },
  {
    id: 168,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Designerin",
    arabic: "المصممة",
    sentences: [
      { german: "Die Designerin malt.", arabic: "المصممة ترسم." },
      { german: "Die Farben sind schön.", arabic: "الألوان جميلة." },
      { german: "Das Design ist neu.", arabic: "التصميم جديد." }
    ]
  },
  {
    id: 169,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Journalistin",
    arabic: "الصحفية",
    sentences: [
      { german: "Die Journalistin schreibt.", arabic: "الصحفية تكتب." },
      { german: "Sie fragt viel.", arabic: "هي تسأل كثيرًا." },
      { german: "Der Text ist klar.", arabic: "النص واضح." }
    ]
  },
  {
    id: 170,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Anwältin",
    arabic: "المحامية",
    sentences: [
      { german: "Die Anwältin hilft.", arabic: "المحامية تساعد." },
      { german: "Sie arbeitet im Büro.", arabic: "هي تعمل في المكتب." },
      { german: "Sie kennt Regeln.", arabic: "هي تعرف القواعد." }
    ]
  },
  {
    id: 171,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Richterin",
    arabic: "القاضية",
    sentences: [
      { german: "Die Richterin hört zu.", arabic: "القاضية تستمع." },
      { german: "Sie arbeitet ernst.", arabic: "هي تعمل بجدية." },
      { german: "Alles ist ruhig.", arabic: "كل شيء هادئ." }
    ]
  },
  {
    id: 172,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Pilotin",
    arabic: "الطيارة",
    sentences: [
      { german: "Die Pilotin fliegt.", arabic: "الطيارة تطير." },
      { german: "Das Flugzeug ist groß.", arabic: "الطائرة كبيرة." },
      { german: "Wir fliegen bald.", arabic: "نسافر قريبًا." }
    ]
  },
  {
    id: 173,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Sportlerin",
    arabic: "الرياضية",
    sentences: [
      { german: "Die Sportlerin läuft.", arabic: "الرياضية تركض." },
      { german: "Sie trainiert oft.", arabic: "هي تتدرب كثيرًا." },
      { german: "Sport ist gesund.", arabic: "الرياضة صحية." }
    ]
  },
  {
    id: 174,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Trainerin",
    arabic: "المدربة",
    sentences: [
      { german: "Die Trainerin hilft.", arabic: "المدربة تساعد." },
      { german: "Wir trainieren gut.", arabic: "نتدرب جيدًا." },
      { german: "Das Team ist froh.", arabic: "الفريق سعيد." }
    ]
  },
  {
    id: 175,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Gärtnerin",
    arabic: "البستانية",
    sentences: [
      { german: "Die Gärtnerin arbeitet.", arabic: "البستانية تعمل." },
      { german: "Die Blumen sind schön.", arabic: "الأزهار جميلة." },
      { german: "Der Garten ist grün.", arabic: "الحديقة خضراء." }
    ]
  },
  {
    id: 176,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Friseurin",
    arabic: "مصففة الشعر",
    sentences: [
      { german: "Die Friseurin ist nett.", arabic: "مصففة الشعر لطيفة." },
      { german: "Ich habe einen Termin.", arabic: "لدي موعد." },
      { german: "Sie arbeitet gut.", arabic: "هي تعمل جيدًا." }
    ]
  },
  {
    id: 177,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Schneiderin",
    arabic: "الخياطة",
    sentences: [
      { german: "Die Schneiderin näht.", arabic: "الخياطة تخيط." },
      { german: "Die Jacke ist neu.", arabic: "السترة جديدة." },
      { german: "Sie arbeitet genau.", arabic: "هي تعمل بدقة." }
    ]
  },
  {
    id: 178,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Architektin",
    arabic: "المهندسة المعمارية",
    sentences: [
      { german: "Die Architektin plant.", arabic: "المهندسة تخطط." },
      { german: "Das Haus ist groß.", arabic: "المنزل كبير." },
      { german: "Der Plan ist gut.", arabic: "المخطط جيد." }
    ]
  },
  {
    id: 179,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Übersetzerin",
    arabic: "المترجمة",
    sentences: [
      { german: "Die Übersetzerin hilft.", arabic: "المترجمة تساعد." },
      { german: "Sie spricht Deutsch.", arabic: "هي تتحدث الألمانية." },
      { german: "Der Text ist klar.", arabic: "النص واضح." }
    ]
  },
  {
    id: 180,
    categoryNum: 8,
    categoryTitle: "نهايات الكلمات (-in للمؤنث)",
    german: "die Bibliothekarin",
    arabic: "أمينة المكتبة",
    sentences: [
      { german: "Die Bibliothekarin hilft.", arabic: "أمينة المكتبة تساعد." },
      { german: "Hier gibt es Bücher.", arabic: "هنا توجد كتب." },
      { german: "Es ist ruhig.", arabic: "الجو هادئ." }
    ]
  },

  // الفئة 9: أخرى (ماركات الموتوسيكل والمواصلات)
  {
    id: 181,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die Harley",
    arabic: "دراجة هارلي النارية",
    sentences: [
      { german: "Die Harley ist laut.", arabic: "دراجة هارلي صوتها عالٍ." },
      { german: "Er fährt die Harley.", arabic: "هو يقود دراجة هارلي." },
      { german: "Die Harley steht hier.", arabic: "دراجة هارلي هنا." }
    ]
  },
  {
    id: 182,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die Yamaha",
    arabic: "دراجة ياماها النارية",
    sentences: [
      { german: "Die Yamaha ist schnell.", arabic: "دراجة ياماها سريعة." },
      { german: "Die Yamaha ist schwarz.", arabic: "دراجة ياماها سوداء." },
      { german: "Sie fährt gern.", arabic: "هي تحب القيادة." }
    ]
  },
  {
    id: 183,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die Suzuki",
    arabic: "دراجة سوزوكي النارية",
    sentences: [
      { german: "Die Suzuki ist blau.", arabic: "دراجة سوزوكي زرقاء." },
      { german: "Er putzt die Suzuki.", arabic: "هو ينظف دراجة سوزوكي." },
      { german: "Sie läuft gut.", arabic: "هي تعمل جيدًا." }
    ]
  },
  {
    id: 184,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die Kawasaki",
    arabic: "دراجة كاواساكي النارية",
    sentences: [
      { german: "Die Kawasaki ist grün.", arabic: "دراجة كاواساكي خضراء." },
      { german: "Wir sehen sie.", arabic: "نحن نراها." },
      { german: "Sie ist schnell.", arabic: "هي سريعة." }
    ]
  },
  {
    id: 185,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die Ducati",
    arabic: "دراجة دوكاتي النارية",
    sentences: [
      { german: "Die Ducati ist rot.", arabic: "دراجة دوكاتي حمراء." },
      { german: "Er fährt vorsichtig.", arabic: "هو يقود بحذر." },
      { german: "Sie ist schön.", arabic: "هي جميلة." }
    ]
  },
  {
    id: 186,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die Vespa",
    arabic: "سكوتر فيسبا",
    sentences: [
      { german: "Die Vespa ist klein.", arabic: "سكوتر فيسبا صغير." },
      { german: "Ich fahre Vespa.", arabic: "أقود فيسبا." },
      { german: "Die Vespa parkt hier.", arabic: "الفيسبا متوقفة هنا." }
    ]
  },
  {
    id: 187,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die Straßenbahn",
    arabic: "الترام",
    sentences: [
      { german: "Die Straßenbahn kommt.", arabic: "الترام يأتي." },
      { german: "Wir fahren Tram.", arabic: "نركب الترام." },
      { german: "Sie hält hier.", arabic: "هو يتوقف هنا." }
    ]
  },
  {
    id: 188,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die U-Bahn",
    arabic: "مترو الأنفاق",
    sentences: [
      { german: "Die U-Bahn ist schnell.", arabic: "مترو الأنفاق سريع." },
      { german: "Ich nehme die U-Bahn.", arabic: "أركب مترو الأنفاق." },
      { german: "Sie kommt bald.", arabic: "هو يأتي قريبًا." }
    ]
  },
  {
    id: 189,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die S-Bahn",
    arabic: "قطار المدينة السريع",
    sentences: [
      { german: "Wir warten auf S-Bahn.", arabic: "ننتظر القطار السريع." },
      { german: "Die S-Bahn fährt.", arabic: "القطار السريع يتحرك." },
      { german: "Er fährt zum Bahnhof.", arabic: "هو يذهب للمحطة." }
    ]
  },
  {
    id: 190,
    categoryNum: 9,
    categoryTitle: "أخرى (ماركات الموتوسيكل والمواصلات)",
    german: "die Fähre",
    arabic: "العبارة البحرية",
    sentences: [
      { german: "Die Fähre ist groß.", arabic: "العبارة كبيرة." },
      { german: "Wir nehmen die Fähre.", arabic: "نركب العبارة." },
      { german: "Sie fährt über Wasser.", arabic: "هي تعبر فوق الماء." }
    ]
  },

  // الفئة 10: المنزل والمطبخ والأشياء اليومية بأداة die
  {
    id: 191,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Küche",
    arabic: "المطبخ",
    sentences: [
      { german: "Die Küche ist sauber.", arabic: "المطبخ نظيف." },
      { german: "Wir kochen dort.", arabic: "نحن نطبخ هناك." },
      { german: "Die Küche ist hell.", arabic: "المطبخ مشرق." }
    ]
  },
  {
    id: 192,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Wand",
    arabic: "الحائط / الجدار",
    sentences: [
      { german: "Die Wand ist weiß.", arabic: "الحائط أبيض." },
      { german: "Das Bild hängt hier.", arabic: "اللوحة معلقة هنا." },
      { german: "Die Uhr ist dort.", arabic: "الساعة هناك." }
    ]
  },
  {
    id: 193,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Decke",
    arabic: "البطانية / السقف الداخلي",
    sentences: [
      { german: "Die Decke ist warm.", arabic: "البطانية دافئة." },
      { german: "Die Decke ist weich.", arabic: "البطانية ناعمة." },
      { german: "Ich nehme eine Decke.", arabic: "آخذ بطانية." }
    ]
  },
  {
    id: 194,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Treppe",
    arabic: "الدرج / السلم",
    sentences: [
      { german: "Die Treppe ist breit.", arabic: "الدرج واسع." },
      { german: "Wir gehen hoch.", arabic: "نحن نصعد." },
      { german: "Geh langsam.", arabic: "امشِ ببطء." }
    ]
  },
  {
    id: 195,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Uhr",
    arabic: "الساعة",
    sentences: [
      { german: "Die Uhr ist neu.", arabic: "الساعة جديدة." },
      { german: "Ich sehe auf die Uhr.", arabic: "أنظر إلى الساعة." },
      { german: "Wie spät ist es?", arabic: "كم الساعة؟" }
    ]
  },
  {
    id: 196,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Gabel",
    arabic: "الشوكة",
    sentences: [
      { german: "Die Gabel ist sauber.", arabic: "الشوكة نظيفة." },
      { german: "Ich esse mit Gabel.", arabic: "آكل بالشوكة." },
      { german: "Die Gabel liegt hier.", arabic: "الشوكة هنا." }
    ]
  },
  {
    id: 197,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Schüssel",
    arabic: "الوعاء / السلطانية",
    sentences: [
      { german: "Die Schüssel ist tief.", arabic: "الوعاء عميق." },
      { german: "Der Salat ist drin.", arabic: "السلطة بداخله." },
      { german: "Ich stelle sie ab.", arabic: "أضعه." }
    ]
  },
  {
    id: 198,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Pfanne",
    arabic: "المقلاة",
    sentences: [
      { german: "Die Pfanne ist heiß.", arabic: "المقلاة ساخنة." },
      { german: "Wir braten Gemüse.", arabic: "نشوح الخضروات." },
      { german: "Sie steht hier.", arabic: "هي هنا." }
    ]
  },
  {
    id: 199,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Seife",
    arabic: "الصابون",
    sentences: [
      { german: "Die Seife riecht gut.", arabic: "الصابون رائحته طيبة." },
      { german: "Ich wasche Hände.", arabic: "أغسل اليدين." },
      { german: "Die Seife ist neu.", arabic: "الصابون جديد." }
    ]
  },
  {
    id: 200,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Bürste",
    arabic: "الفرشاة",
    sentences: [
      { german: "Die Bürste ist klein.", arabic: "الفرشاة صغيرة." },
      { german: "Wo ist die Bürste?", arabic: "أين الفرشاة؟" },
      { german: "Ich nehme sie.", arabic: "آخذها." }
    ]
  },
  {
    id: 201,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Zahnbürste",
    arabic: "فرشاة الأسنان",
    sentences: [
      { german: "Die Zahnbürste ist neu.", arabic: "فرشاة الأسنان جديدة." },
      { german: "Ich putze Zähne.", arabic: "أنظف الأسنان." },
      { german: "Sie liegt im Bad.", arabic: "هي في الحمام." }
    ]
  },
  {
    id: 202,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Schere",
    arabic: "المقص",
    sentences: [
      { german: "Die Schere ist scharf.", arabic: "المقص حاد." },
      { german: "Ich schneide Papier.", arabic: "أقص الورق." },
      { german: "Die Schere liegt hier.", arabic: "المقص هنا." }
    ]
  },
  {
    id: 203,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Kerze",
    arabic: "الشمعة",
    sentences: [
      { german: "Die Kerze brennt.", arabic: "الشمعة مشتعلة." },
      { german: "Das Licht ist warm.", arabic: "النور دافئ." },
      { german: "Die Kerze ist klein.", arabic: "الشمعة صغيرة." }
    ]
  },
  {
    id: 204,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Münze",
    arabic: "العملة المعدنية",
    sentences: [
      { german: "Ich habe eine Münze.", arabic: "معي عملة معدنية." },
      { german: "Die Münze ist klein.", arabic: "العملة المعدنية صغيرة." },
      { german: "Sie liegt hier.", arabic: "هي هنا." }
    ]
  },
  {
    id: 205,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Kreditkarte",
    arabic: "بطاقة الائتمان",
    sentences: [
      { german: "Ich zahle mit Karte.", arabic: "أدفع بالبطاقة." },
      { german: "Die Karte ist gültig.", arabic: "البطاقة سارية." },
      { german: "Sie ist in der Tasche.", arabic: "هي في الحقيبة." }
    ]
  },
  {
    id: 206,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Brille",
    arabic: "النظارة",
    sentences: [
      { german: "Er trägt eine Brille.", arabic: "هو يرتدي نظارة." },
      { german: "Die Brille ist neu.", arabic: "النظارة جديدة." },
      { german: "Sie liegt hier.", arabic: "هي هنا." }
    ]
  },
  {
    id: 207,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Sonnenbrille",
    arabic: "النظارة الشمسية",
    sentences: [
      { german: "Sie trägt Sonnenbrille.", arabic: "هي ترتدي نظارة شمسية." },
      { german: "Die Brille ist dunkel.", arabic: "النظارة داكنة." },
      { german: "Die Sonne scheint.", arabic: "الشمس مشرقة." }
    ]
  },
  {
    id: 208,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Mütze",
    arabic: "القبعة الصوفية / الطاقية",
    sentences: [
      { german: "Die Mütze ist warm.", arabic: "القبعة دافئة." },
      { german: "Ich trage eine Mütze.", arabic: "أرتدي قبعة." },
      { german: "Die Mütze ist grau.", arabic: "القبعة رمادية." }
    ]
  },
  {
    id: 209,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Socke",
    arabic: "الجورب / الشراب",
    sentences: [
      { german: "Die Socke ist weich.", arabic: "الجورب ناعم." },
      { german: "Ich suche Socken.", arabic: "أبحث عن جوارب." },
      { german: "Sie sind warm.", arabic: "هم دافئون." }
    ]
  },
  {
    id: 210,
    categoryNum: 10,
    categoryTitle: "المنزل والمطبخ والأشياء اليومية بأداة (die)",
    german: "die Krawatte",
    arabic: "ربطة العنق / الكرافتة",
    sentences: [
      { german: "Er trägt Krawatte.", arabic: "هو يرتدي ربطة عنق." },
      { german: "Die Krawatte ist blau.", arabic: "ربطة العنق زرقاء." },
      { german: "Sie sieht gut aus.", arabic: "هي تبدو جيدة." }
    ]
  },

  // الفئة 11: الطبيعة والطقس والحيوانات بأداة die
  {
    id: 211,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Erde",
    arabic: "الأرض / الكوكب",
    sentences: [
      { german: "Die Erde dreht sich.", arabic: "الأرض تدور." },
      { german: "Wir leben hier.", arabic: "نحن نعيش هنا." },
      { german: "Die Erde ist schön.", arabic: "الأرض جميلة." }
    ]
  },
  {
    id: 212,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Luft",
    arabic: "الهواء",
    sentences: [
      { german: "Die Luft ist frisch.", arabic: "الهواء منعش." },
      { german: "Wir öffnen das Fenster.", arabic: "نفتح النافذة." },
      { german: "Die Luft ist gut.", arabic: "الهواء جيد." }
    ]
  },
  {
    id: 213,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Wolke",
    arabic: "السحابة",
    sentences: [
      { german: "Die Wolke ist weiß.", arabic: "السحابة بيضاء." },
      { german: "Am Himmel sind Wolken.", arabic: "في السماء سحب." },
      { german: "Die Wolke ist groß.", arabic: "السحابة كبيرة." }
    ]
  },
  {
    id: 214,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Insel",
    arabic: "الجزيرة",
    sentences: [
      { german: "Die Insel ist klein.", arabic: "الجزيرة صغيرة." },
      { german: "Die Insel ist ruhig.", arabic: "الجزيرة هادئة." },
      { german: "Wir sehen die Insel.", arabic: "نرى الجزيرة." }
    ]
  },
  {
    id: 215,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Wüste",
    arabic: "الصحراء",
    sentences: [
      { german: "Die Wüste ist heiß.", arabic: "الصحراء حارة." },
      { german: "Da gibt es Sand.", arabic: "هناك يوجد رمل." },
      { german: "Die Wüste ist groß.", arabic: "الصحراء كبيرة." }
    ]
  },
  {
    id: 216,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Pflanze",
    arabic: "النبات",
    sentences: [
      { german: "Die Pflanze ist grün.", arabic: "النبات أخضر." },
      { german: "Ich gieße die Pflanze.", arabic: "أسقي النبات." },
      { german: "Sie wächst gut.", arabic: "هو ينمو جيدًا." }
    ]
  },
  {
    id: 217,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Rose",
    arabic: "الوردة",
    sentences: [
      { german: "Die Rose ist rot.", arabic: "الوردة حمراء." },
      { german: "Die Rose riecht gut.", arabic: "الوردة رائحتها طيبة." },
      { german: "Ich sehe eine Rose.", arabic: "أرى وردة." }
    ]
  },
  {
    id: 218,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Wiese",
    arabic: "المرج / الحقل العشبي",
    sentences: [
      { german: "Die Wiese ist grün.", arabic: "المرج أخضر." },
      { german: "Wir sitzen hier.", arabic: "نجلس هنا." },
      { german: "Die Wiese ist groß.", arabic: "المرج كبير." }
    ]
  },
  {
    id: 219,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Kuh",
    arabic: "البقرة",
    sentences: [
      { german: "Die Kuh ist groß.", arabic: "البقرة كبيرة." },
      { german: "Die Kuh gibt Milch.", arabic: "البقرة تعطي حليبًا." },
      { german: "Wir sehen die Kuh.", arabic: "نرى البقرة." }
    ]
  },
  {
    id: 220,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Ziege",
    arabic: "الماعز",
    sentences: [
      { german: "Die Ziege ist klein.", arabic: "الماعز صغير." },
      { german: "Die Ziege läuft.", arabic: "الماعز يمشي." },
      { german: "Wir sehen eine Ziege.", arabic: "نرى ماعزًا." }
    ]
  }
,

  // تكملة الفئة 11: الطبيعة والطقس والحيوانات بأداة die
  {
    id: 221,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Maus",
    arabic: "الفأر",
    sentences: [
      { german: "Die Maus ist klein.", arabic: "الفأر صغير." },
      { german: "Die Maus läuft schnell.", arabic: "الفأر يجري بسرعة." },
      { german: "Ich sehe die Maus.", arabic: "أرى الفأر." }
    ]
  },
  {
    id: 222,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Ente",
    arabic: "البطة",
    sentences: [
      { german: "Die Ente ist weiß.", arabic: "البطة بيضاء." },
      { german: "Die Ente schwimmt.", arabic: "البطة تسبح." },
      { german: "Wir sehen die Ente.", arabic: "نرى البطة." }
    ]
  },
  {
    id: 223,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Gans",
    arabic: "الإوزة",
    sentences: [
      { german: "Die Gans ist groß.", arabic: "الإوزة كبيرة." },
      { german: "Die Gans geht.", arabic: "الإوزة تمشي." },
      { german: "Wir sehen eine Gans.", arabic: "نرى إوزة." }
    ]
  },
  {
    id: 224,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Biene",
    arabic: "النحلة",
    sentences: [
      { german: "Die Biene ist klein.", arabic: "النحلة صغيرة." },
      { german: "Die Biene fliegt.", arabic: "النحلة تطير." },
      { german: "Sie macht Honig.", arabic: "هي تصنع عسلًا." }
    ]
  },
  {
    id: 225,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Spinne",
    arabic: "العنكبوت",
    sentences: [
      { german: "Die Spinne ist klein.", arabic: "العنكبوت صغير." },
      { german: "Die Spinne ist hier.", arabic: "العنكبوت هنا." },
      { german: "Ich sehe sie.", arabic: "أنا أراه." }
    ]
  },
  {
    id: 226,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Schlange",
    arabic: "الثعبان / الأفعى",
    sentences: [
      { german: "Die Schlange ist lang.", arabic: "الثعبان طويل." },
      { german: "Sie geht leise.", arabic: "هو يتحرك بهدوء." },
      { german: "Wir sehen die Schlange.", arabic: "نرى الثعبان." }
    ]
  },
  {
    id: 227,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Schildkröte",
    arabic: "السلحفاة",
    sentences: [
      { german: "Die Schildkröte ist klein.", arabic: "السلحفاة صغيرة." },
      { german: "Sie geht langsam.", arabic: "هي تمشي ببطء." },
      { german: "Wir sehen sie.", arabic: "نحن نراها." }
    ]
  },
  {
    id: 228,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Eule",
    arabic: "البومة",
    sentences: [
      { german: "Die Eule sitzt hier.", arabic: "البومة تجلس هنا." },
      { german: "Die Eule ist ruhig.", arabic: "البومة هادئة." },
      { german: "Sie hat große Augen.", arabic: "لها عيون كبيرة." }
    ]
  },
  {
    id: 229,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Möwe",
    arabic: "النورس",
    sentences: [
      { german: "Die Möwe ist weiß.", arabic: "النورس أبيض." },
      { german: "Die Möwe fliegt.", arabic: "النورس يطير." },
      { german: "Das Meer ist nah.", arabic: "البحر قريب." }
    ]
  },
  {
    id: 230,
    categoryNum: 11,
    categoryTitle: "الطبيعة والطقس والحيوانات بأداة (die)",
    german: "die Giraffe",
    arabic: "الزرافة",
    sentences: [
      { german: "Die Giraffe ist groß.", arabic: "الزرافة طويلة." },
      { german: "Sie frisst Blätter.", arabic: "هي تأكل أوراقًا." },
      { german: "Wir sehen die Giraffe.", arabic: "نرى الزرافة." }
    ]
  },

  // الفئة 12: الخضروات والمأكولات بأداة die
  {
    id: 231,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Tomate",
    arabic: "الطماطم",
    sentences: [
      { german: "Die Tomate ist rot.", arabic: "الطماطم حمراء." },
      { german: "Die Tomate ist frisch.", arabic: "الطماطم طازجة." },
      { german: "Ich kaufe Tomaten.", arabic: "أشتري طماطم." }
    ]
  },
  {
    id: 232,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Gurke",
    arabic: "الخيار",
    sentences: [
      { german: "Die Gurke ist grün.", arabic: "الخيار أخضر." },
      { german: "Die Gurke ist frisch.", arabic: "الخيار طازج." },
      { german: "Wir essen Gurken.", arabic: "نأكل الخيار." }
    ]
  },
  {
    id: 233,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Kartoffel",
    arabic: "البطاطس",
    sentences: [
      { german: "Wir kochen Kartoffeln.", arabic: "نسلق البطاطس." },
      { german: "Sie schmecken gut.", arabic: "طعمها جيد." },
      { german: "Ich mag Kartoffeln.", arabic: "أحب البطاطس." }
    ]
  },
  {
    id: 234,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Zwiebel",
    arabic: "البصل",
    sentences: [
      { german: "Ich schneide Zwiebeln.", arabic: "أقطع بصلًا." },
      { german: "Die Zwiebel ist klein.", arabic: "البصلة صغيرة." },
      { german: "Das Essen schmeckt.", arabic: "الطعام لذيذ." }
    ]
  },
  {
    id: 235,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Karotte",
    arabic: "الجزر",
    sentences: [
      { german: "Die Karotte ist orange.", arabic: "الجزر برتقالي." },
      { german: "Ich esse eine Karotte.", arabic: "آكل جزرة." },
      { german: "Sie ist gesund.", arabic: "هو صحي." }
    ]
  },
  {
    id: 236,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Möhre",
    arabic: "الجزر (تسمية شائعة)",
    sentences: [
      { german: "Die Möhre ist süß.", arabic: "الجزر حلو." },
      { german: "Wir kaufen Möhren.", arabic: "نشتري جزرًا." },
      { german: "Die Möhre ist frisch.", arabic: "الجزر طازج." }
    ]
  },
  {
    id: 237,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Paprika",
    arabic: "الفلفل الرومي / الحلو",
    sentences: [
      { german: "Die Paprika ist rot.", arabic: "الفلفل أحمر." },
      { german: "Die Paprika ist gelb.", arabic: "الفلفل أصفر." },
      { german: "Ich kaufe Paprika.", arabic: "أشتري فلفلًا." }
    ]
  },
  {
    id: 238,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Aubergine",
    arabic: "الباذنجان",
    sentences: [
      { german: "Die Aubergine ist weich.", arabic: "الباذنجان طري." },
      { german: "Wir kochen gern.", arabic: "نحب الطبخ." },
      { german: "Sie ist dunkel.", arabic: "هو داكن." }
    ]
  },
  {
    id: 239,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Bohne",
    arabic: "الفاصوليا / الحبة",
    sentences: [
      { german: "Die Bohne ist grün.", arabic: "الفاصوليا خضراء." },
      { german: "Wir kochen Bohnen.", arabic: "نطبخ الفاصوليا." },
      { german: "Das ist gesund.", arabic: "هذا صحي." }
    ]
  },
  {
    id: 240,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Erbse",
    arabic: "البازلاء",
    sentences: [
      { german: "Die Erbse ist grün.", arabic: "البازلاء خضراء." },
      { german: "Die Erbse ist klein.", arabic: "البازلاء صغيرة." },
      { german: "Wir essen Erbsen.", arabic: "نأكل البازلاء." }
    ]
  },
  {
    id: 241,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Nudel",
    arabic: "المعكرونة / النودلز",
    sentences: [
      { german: "Wir kochen Nudeln.", arabic: "نسلق المعكرونة." },
      { german: "Ich mag Nudeln.", arabic: "أحب المعكرونة." },
      { german: "Sie sind warm.", arabic: "هي دافئة." }
    ]
  },
  {
    id: 242,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Sahne",
    arabic: "الكريمة",
    sentences: [
      { german: "Die Sahne ist süß.", arabic: "الكريمة حلوة." },
      { german: "Die Sahne ist kalt.", arabic: "الكريمة باردة." },
      { german: "Ich mag Sahne.", arabic: "أحب الكريمة." }
    ]
  },
  {
    id: 243,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Marmelade",
    arabic: "المربى",
    sentences: [
      { german: "Die Marmelade ist süß.", arabic: "المربى حلوة." },
      { german: "Ich esse Brot.", arabic: "آكل خبزًا." },
      { german: "Sie schmeckt gut.", arabic: "طعمها جيد." }
    ]
  },
  {
    id: 244,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Schokolade",
    arabic: "الشوكولاتة",
    sentences: [
      { german: "Die Schokolade ist lecker.", arabic: "الشوكولاتة لذيذة." },
      { german: "Ich mag Schokolade.", arabic: "أحب الشوكولاتة." },
      { german: "Sie ist süß.", arabic: "هي حلوة." }
    ]
  },
  {
    id: 245,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Torte",
    arabic: "التورتة / الكيكة",
    sentences: [
      { german: "Die Torte ist schön.", arabic: "التورتة جميلة." },
      { german: "Die Torte ist süß.", arabic: "التورتة حلوة." },
      { german: "Wir essen Torte.", arabic: "نأكل تورتة." }
    ]
  },
  {
    id: 246,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Wurst",
    arabic: "النقانق / السجق",
    sentences: [
      { german: "Die Wurst schmeckt gut.", arabic: "النقانق طعمها جيد." },
      { german: "Er kauft Wurst.", arabic: "هو يشتري نقانق." },
      { german: "Wir grillen gern.", arabic: "نحب الشواء." }
    ]
  },
  {
    id: 247,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Pommes",
    arabic: "البطاطس المقلية",
    sentences: [
      { german: "Ich bestelle Pommes.", arabic: "أطلب بطاطس مقلية." },
      { german: "Sie sind warm.", arabic: "هي دافئة." },
      { german: "Pommes schmecken gut.", arabic: "البطاطس المقلية لذيذة." }
    ]
  },
  {
    id: 248,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Soße",
    arabic: "الصلصة",
    sentences: [
      { german: "Die Soße ist warm.", arabic: "الصلصة دافئة." },
      { german: "Sie schmeckt gut.", arabic: "طعمها جيد." },
      { german: "Wir nehmen Soße.", arabic: "نأخذ صلصة." }
    ]
  },
  {
    id: 249,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Gewürzgurke",
    arabic: "الخيار المخلل",
    sentences: [
      { german: "Die Gurke ist sauer.", arabic: "الخيار حامض." },
      { german: "Ich esse eine Gurke.", arabic: "آكل خيارًا." },
      { german: "Das passt gut.", arabic: "هذا مناسب جيدًا." }
    ]
  },
  {
    id: 250,
    categoryNum: 12,
    categoryTitle: "الخضروات والمأكولات بأداة (die)",
    german: "die Nuss",
    arabic: "الجوز / المكسرات",
    sentences: [
      { german: "Die Nuss ist gesund.", arabic: "الجوز صحي." },
      { german: "Nüsse sind lecker.", arabic: "المكسرات لذيذة." },
      { german: "Ich esse Nüsse.", arabic: "آكل مكسرات." }
    ]
  },

  // الفئة 13: المدينة والأماكن والمؤسسات بأداة die
  {
    id: 251,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Stadt",
    arabic: "المدينة",
    sentences: [
      { german: "Die Stadt ist groß.", arabic: "المدينة كبيرة." },
      { german: "Wir fahren in die Stadt.", arabic: "نذهب إلى المدينة." },
      { german: "Die Stadt ist schön.", arabic: "المدينة جميلة." }
    ]
  },
  {
    id: 252,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Bank",
    arabic: "البنك / المقعد",
    sentences: [
      { german: "Ich gehe zur Bank.", arabic: "أذهب إلى البنك." },
      { german: "Die Bank ist offen.", arabic: "البنك مفتوح." },
      { german: "Wir sitzen hier.", arabic: "نجلس هنا." }
    ]
  },
  {
    id: 253,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Post",
    arabic: "البريد",
    sentences: [
      { german: "Die Post ist nah.", arabic: "البريد قريب." },
      { german: "Ich gehe zur Post.", arabic: "أذهب إلى البريد." },
      { german: "Die Post ist offen.", arabic: "البريد مفتوح." }
    ]
  },
  {
    id: 254,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Apotheke",
    arabic: "الصيدلية",
    sentences: [
      { german: "Die Apotheke ist offen.", arabic: "الصيدلية مفتوحة." },
      { german: "Wo ist die Apotheke?", arabic: "أين الصيدلية؟" },
      { german: "Ich kaufe Medizin.", arabic: "أشتري دواءً." }
    ]
  },
  {
    id: 255,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Bibliothek",
    arabic: "المكتبة العامة",
    sentences: [
      { german: "Die Bibliothek ist ruhig.", arabic: "المكتبة هادئة." },
      { german: "Ich lese hier.", arabic: "أقرأ هنا." },
      { german: "Da sind viele Bücher.", arabic: "هناك كتب كثيرة." }
    ]
  },
  {
    id: 256,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Kirche",
    arabic: "الكنيسة",
    sentences: [
      { german: "Die Kirche ist alt.", arabic: "الكنيسة قديمة." },
      { german: "Die Kirche ist groß.", arabic: "الكنيسة كبيرة." },
      { german: "Wir sehen die Kirche.", arabic: "نرى الكنيسة." }
    ]
  },
  {
    id: 257,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Moschee",
    arabic: "المسجد",
    sentences: [
      { german: "Die Moschee ist groß.", arabic: "المسجد كبير." },
      { german: "Die Moschee ist ruhig.", arabic: "المسجد هادئ." },
      { german: "Wir gehen dort hin.", arabic: "نذهب إلى هناك." }
    ]
  },
  {
    id: 258,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Brücke",
    arabic: "الجسر / الكوبري",
    sentences: [
      { german: "Die Brücke ist lang.", arabic: "الجسر طويل." },
      { german: "Wir gehen darüber.", arabic: "نعبر فوقه." },
      { german: "Die Brücke ist neu.", arabic: "الجسر جديد." }
    ]
  },
  {
    id: 259,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Kreuzung",
    arabic: "التقاطع المروري",
    sentences: [
      { german: "Die Kreuzung ist groß.", arabic: "التقاطع كبير." },
      { german: "Wir warten hier.", arabic: "نحن ننتظر هنا." },
      { german: "Sei vorsichtig.", arabic: "كن حذرًا." }
    ]
  },
  {
    id: 260,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Haltestelle",
    arabic: "موقف الحافلة / المحطة",
    sentences: [
      { german: "Die Haltestelle ist nah.", arabic: "الموقف قريب." },
      { german: "Ich warte hier.", arabic: "أنتظر هنا." },
      { german: "Der Bus kommt.", arabic: "الحافلة تأتي." }
    ]
  },
  {
    id: 261,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Tankstelle",
    arabic: "محطة الوقود / البنزين",
    sentences: [
      { german: "Die Tankstelle ist offen.", arabic: "المحطة مفتوحة." },
      { german: "Wir fahren dorthin.", arabic: "نذهب إلى هناك." },
      { german: "Sie ist an der Straße.", arabic: "هي على الشارع." }
    ]
  },
  {
    id: 262,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Praxis",
    arabic: "العيادة الطبية",
    sentences: [
      { german: "Die Praxis ist offen.", arabic: "العيادة مفتوحة." },
      { german: "Ich habe einen Termin.", arabic: "لدي موعد." },
      { german: "Die Praxis ist ruhig.", arabic: "العيادة هادئة." }
    ]
  },
  {
    id: 263,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Klinik",
    arabic: "المستشفى التخصصي / العيادة",
    sentences: [
      { german: "Die Klinik ist groß.", arabic: "المستشفى كبير." },
      { german: "Sie arbeitet dort.", arabic: "هي تعمل هناك." },
      { german: "Die Klinik ist modern.", arabic: "المستشفى حديث." }
    ]
  },
  {
    id: 264,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Fabrik",
    arabic: "المصنع",
    sentences: [
      { german: "Die Fabrik ist groß.", arabic: "المصنع كبير." },
      { german: "Er arbeitet dort.", arabic: "هو يعمل هناك." },
      { german: "Die Arbeit beginnt.", arabic: "العمل يبدأ." }
    ]
  },
  {
    id: 265,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Firma",
    arabic: "الشركة",
    sentences: [
      { german: "Die Firma ist gut.", arabic: "الشركة جيدة." },
      { german: "Ich arbeite hier.", arabic: "أعمل هنا." },
      { german: "Die Firma ist groß.", arabic: "الشركة كبيرة." }
    ]
  },
  {
    id: 266,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Kasse",
    arabic: "صندوق الدفع / الكاشير",
    sentences: [
      { german: "Wir zahlen an der Kasse.", arabic: "ندفع عند الكاشير." },
      { german: "Die Kasse ist vorn.", arabic: "الكاشير في الأمام." },
      { german: "Hier ist die Kasse.", arabic: "هنا الكاشير." }
    ]
  },
  {
    id: 267,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Bühne",
    arabic: "خشبة المسرح",
    sentences: [
      { german: "Die Bühne ist groß.", arabic: "خشبة المسرح كبيرة." },
      { german: "Das Licht ist hell.", arabic: "الإضاءة ساطعة." },
      { german: "Wir schauen zu.", arabic: "نحن نشاهد." }
    ]
  },
  {
    id: 268,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Inselgruppe",
    arabic: "مجموعة الجزر / الأرخبيل",
    sentences: [
      { german: "Das Meer ist blau.", arabic: "البحر أزرق." },
      { german: "Das Wasser ist klar.", arabic: "الماء صافٍ." },
      { german: "Es ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 269,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Hauptstadt",
    arabic: "العاصمة",
    sentences: [
      { german: "Berlin ist Hauptstadt.", arabic: "برلين عاصمة." },
      { german: "Die Stadt ist groß.", arabic: "المدينة كبيرة." },
      { german: "Ich kenne Berlin.", arabic: "أعرف برلين." }
    ]
  },
  {
    id: 270,
    categoryNum: 13,
    categoryTitle: "المدينة والأماكن والمؤسسات بأداة (die)",
    german: "die Heimat",
    arabic: "الوطن / الموطن",
    sentences: [
      { german: "Heimat ist wichtig.", arabic: "الوطن مهم." },
      { german: "Ich liebe meine Heimat.", arabic: "أحب وطني." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },

  // الفئة 14: جسم الإنسان والصحة بأداة die
  {
    id: 271,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Hand",
    arabic: "اليد",
    sentences: [
      { german: "Ich wasche die Hand.", arabic: "أغسل اليد." },
      { german: "Die Hand ist warm.", arabic: "اليد دافئة." },
      { german: "Das ist meine Hand.", arabic: "هذه يدي." }
    ]
  },
  {
    id: 272,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Nase",
    arabic: "الأنف",
    sentences: [
      { german: "Das riecht gut.", arabic: "هذا رائحته طيبة." },
      { german: "Die Nase ist kalt.", arabic: "الأنف بارد." },
      { german: "Wir riechen gern.", arabic: "نحب الشم." }
    ]
  },
  {
    id: 273,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Lippe",
    arabic: "الشفة",
    sentences: [
      { german: "Er lächelt.", arabic: "هو يبتسم." },
      { german: "Trink Wasser.", arabic: "اشرب ماءً." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 274,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Zunge",
    arabic: "اللسان",
    sentences: [
      { german: "Wir sprechen Deutsch.", arabic: "نتحدث الألمانية." },
      { german: "Das Essen schmeckt.", arabic: "الطعام لذيذ." },
      { german: "Es ist warm.", arabic: "الجو دافئ." }
    ]
  },
  {
    id: 275,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Stirn",
    arabic: "الجبهة",
    sentences: [
      { german: "Alles ist ruhig.", arabic: "كل شيء هادئ." },
      { german: "Ich bin müde.", arabic: "أنا متعب." },
      { german: "Ruhe hilft.", arabic: "الراحة تساعد." }
    ]
  },
  {
    id: 276,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Brust",
    arabic: "الصدر",
    sentences: [
      { german: "Wir atmen ruhig.", arabic: "نتنفس بهدوء." },
      { german: "Ruhe ist gut.", arabic: "الراحة جيدة." },
      { german: "Alles passt.", arabic: "كل شيء مناسب." }
    ]
  },
  {
    id: 277,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Schulter",
    arabic: "الكتف",
    sentences: [
      { german: "Die Tasche ist hier.", arabic: "الحقيبة هنا." },
      { german: "Ich bin entspannt.", arabic: "أنا مسترخٍ." },
      { german: "Alles ist leicht.", arabic: "كل شيء سهل." }
    ]
  },
  {
    id: 278,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Haut",
    arabic: "الجلد / البشرة",
    sentences: [
      { german: "Die Sonne scheint.", arabic: "الشمس مشرقة." },
      { german: "Pflege ist gut.", arabic: "العناية جيدة." },
      { german: "Wasser hilft.", arabic: "الماء يساعد." }
    ]
  },
  {
    id: 279,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Wunde",
    arabic: "الجرح",
    sentences: [
      { german: "Die Wunde ist klein.", arabic: "الجرح صغير." },
      { german: "Wir helfen.", arabic: "نحن نساعد." },
      { german: "Es wird gut.", arabic: "سيصبح جيدًا." }
    ]
  },
  {
    id: 280,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Grippe",
    arabic: "الإنفلونزا",
    sentences: [
      { german: "Ich trinke Tee.", arabic: "أشرب شايًا." },
      { german: "Ich bleibe zu Hause.", arabic: "أبقى في المنزل." },
      { german: "Der Tee ist warm.", arabic: "الشاي دافئ." }
    ]
  },
  {
    id: 281,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Allergie",
    arabic: "الحساسية",
    sentences: [
      { german: "Der Arzt hilft.", arabic: "الطبيب يساعد." },
      { german: "Wir achten darauf.", arabic: "نحن ننتبه لذلك." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 282,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Impfung",
    arabic: "التطعيم / اللقاح",
    sentences: [
      { german: "Das ist wichtig.", arabic: "هذا مهم." },
      { german: "Ich habe einen Termin.", arabic: "لدي موعد." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 283,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Medizin",
    arabic: "الطب / الدواء",
    sentences: [
      { german: "Die Medizin hilft.", arabic: "الدواء يساعد." },
      { german: "Ich nehme Medizin.", arabic: "أتناول الدواء." },
      { german: "Medizin ist wichtig.", arabic: "الطب مهم." }
    ]
  },
  {
    id: 284,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Tablette",
    arabic: "قرص الدواء / الحبة",
    sentences: [
      { german: "Ich trinke Wasser.", arabic: "أشرب ماءً." },
      { german: "Die Tablette ist klein.", arabic: "القرص صغير." },
      { german: "Das hilft.", arabic: "هذا يساعد." }
    ]
  },
  {
    id: 285,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Spritze",
    arabic: "الحقنة",
    sentences: [
      { german: "Es geht schnell.", arabic: "الأمر سريع." },
      { german: "Die Schwester hilft.", arabic: "الممرضة تساعد." },
      { german: "Alles ist ruhig.", arabic: "كل شيء هادئ." }
    ]
  },
  {
    id: 286,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Gesundheitspraxis",
    arabic: "عيادة صحية",
    sentences: [
      { german: "Die Praxis ist modern.", arabic: "العيادة حديثة." },
      { german: "Das Team ist nett.", arabic: "الفريق لطيف." },
      { german: "Wir gehen dort hin.", arabic: "نذهب إلى هناك." }
    ]
  },
  {
    id: 287,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Kraft",
    arabic: "القوة / الطاقة",
    sentences: [
      { german: "Schlaf gibt Kraft.", arabic: "النوم يعطي قوة." },
      { german: "Ich habe Kraft.", arabic: "لدي قوة." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 288,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Ruhe",
    arabic: "الهدوء / الراحة",
    sentences: [
      { german: "Hier ist Ruhe.", arabic: "هنا يوجد هدوء." },
      { german: "Ruhe ist gut.", arabic: "الراحة جيدة." },
      { german: "Ich brauche Ruhe.", arabic: "أحتاج راحة." }
    ]
  },
  {
    id: 289,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Müdigkeit",
    arabic: "التعب / النعاس",
    sentences: [
      { german: "Ich bin müde.", arabic: "أنا متعب." },
      { german: "Ich gehe schlafen.", arabic: "أذهب للنوم." },
      { german: "Schlaf hilft.", arabic: "النوم يساعد." }
    ]
  },
  {
    id: 290,
    categoryNum: 14,
    categoryTitle: "جسم الإنسان والصحة بأداة (die)",
    german: "die Geduld",
    arabic: "الصبر",
    sentences: [
      { german: "Geduld ist wichtig.", arabic: "الصبر مهم." },
      { german: "Wir lernen Deutsch.", arabic: "نتعلم الألمانية." },
      { german: "Das wird gut.", arabic: "سيكون جيدًا." }
    ]
  },

  // الفئة 15: مفاهيم وحياة يومية وعمل بأداة die
  {
    id: 291,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Arbeit",
    arabic: "العمل",
    sentences: [
      { german: "Die Arbeit beginnt.", arabic: "العمل يبدأ." },
      { german: "Ich mag die Arbeit.", arabic: "أحب العمل." },
      { german: "Die Arbeit ist gut.", arabic: "العمل جيد." }
    ]
  },
  {
    id: 292,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Zeit",
    arabic: "الوقت",
    sentences: [
      { german: "Ich habe Zeit.", arabic: "لدي وقت." },
      { german: "Die Zeit ist kurz.", arabic: "الوقت قصير." },
      { german: "Wir haben Zeit.", arabic: "لدينا وقت." }
    ]
  },
  {
    id: 293,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Welt",
    arabic: "العالم",
    sentences: [
      { german: "Die Welt ist groß.", arabic: "العالم كبير." },
      { german: "Wir reisen gern.", arabic: "نحب السفر." },
      { german: "Die Welt ist schön.", arabic: "العالم جميل." }
    ]
  },
  {
    id: 294,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Musik",
    arabic: "الموسيقى",
    sentences: [
      { german: "Ich höre Musik.", arabic: "أسمع موسيقى." },
      { german: "Die Musik ist schön.", arabic: "الموسيقى جميلة." },
      { german: "Ich mag Musik.", arabic: "أحب الموسيقى." }
    ]
  },
  {
    id: 295,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Kunst",
    arabic: "الفن",
    sentences: [
      { german: "Kunst ist schön.", arabic: "الفن جميل." },
      { german: "Ich mag Kunst.", arabic: "أحب الفن." },
      { german: "Das Bild ist Kunst.", arabic: "اللوحة فن." }
    ]
  },
  {
    id: 296,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Kultur",
    arabic: "الثقافة",
    sentences: [
      { german: "Kultur ist wichtig.", arabic: "الثقافة مهمة." },
      { german: "Wir lernen viel.", arabic: "نتعلم كثيرًا." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 297,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Geschichte",
    arabic: "التاريخ / القصة",
    sentences: [
      { german: "Die Geschichte ist gut.", arabic: "القصة جيدة." },
      { german: "Ich lese gern.", arabic: "أحب القراءة." },
      { german: "Sie ist kurz.", arabic: "هي قصيرة." }
    ]
  },
  {
    id: 298,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Natur",
    arabic: "الطبيعة",
    sentences: [
      { german: "Die Natur ist schön.", arabic: "الطبيعة جميلة." },
      { german: "Die Natur ist grün.", arabic: "الطبيعة خضراء." },
      { german: "Wir gehen raus.", arabic: "نحن نخرج." }
    ]
  },
  {
    id: 299,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Umwelt",
    arabic: "البيئة",
    sentences: [
      { german: "Umwelt ist wichtig.", arabic: "البيئة مهمة." },
      { german: "Wir helfen gern.", arabic: "نحن نساعد." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 300,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Zukunft",
    arabic: "المستقبل",
    sentences: [
      { german: "Die Zukunft ist gut.", arabic: "المستقبل جيد." },
      { german: "Wir lernen fleißig.", arabic: "نتعلم بجد." },
      { german: "Alles wird gut.", arabic: "كل شيء سيكون جيدًا." }
    ]
  },
  {
    id: 301,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Vergangenheit",
    arabic: "الماضي",
    sentences: [
      { german: "Wir lernen daraus.", arabic: "نحن نتعلم من ذلك." },
      { german: "Heute ist wichtig.", arabic: "اليوم مهم." },
      { german: "Wir gehen weiter.", arabic: "نحن نستمر." }
    ]
  },
  {
    id: 302,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Gegenwart",
    arabic: "الحاضر",
    sentences: [
      { german: "Wir leben heute.", arabic: "نحن نعيش اليوم." },
      { german: "Heute ist gut.", arabic: "اليوم جيد." },
      { german: "Wir arbeiten gern.", arabic: "نحب العمل." }
    ]
  },
  {
    id: 303,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Idee",
    arabic: "الفكرة",
    sentences: [
      { german: "Das ist eine Idee.", arabic: "هذه فكرة." },
      { german: "Die Idee ist gut.", arabic: "الفكرة جيدة." },
      { german: "Ich habe eine Idee.", arabic: "لدي فكرة." }
    ]
  },
  {
    id: 304,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Hilfe",
    arabic: "المساعدة",
    sentences: [
      { german: "Danke für Hilfe!", arabic: "شكرًا على المساعدة!" },
      { german: "Ich brauche Hilfe.", arabic: "أحتاج مساعدة." },
      { german: "Wir helfen gern.", arabic: "نحن نساعد." }
    ]
  },
  {
    id: 305,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Liebe",
    arabic: "الحب",
    sentences: [
      { german: "Liebe ist schön.", arabic: "الحب جميل." },
      { german: "Familie ist wichtig.", arabic: "العائلة مهمة." },
      { german: "Wir sind froh.", arabic: "نحن سعداء." }
    ]
  },
  {
    id: 306,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Freude",
    arabic: "الفرح / السعادة",
    sentences: [
      { german: "Das macht Freude.", arabic: "هذا يسبب فرحًا." },
      { german: "Wir sind froh.", arabic: "نحن سعداء." },
      { german: "Freude ist schön.", arabic: "الفرح جميل." }
    ]
  },
  {
    id: 307,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Angst",
    arabic: "الخوف",
    sentences: [
      { german: "Wir bleiben ruhig.", arabic: "نحن نبقى هادئين." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." },
      { german: "Ich helfe dir.", arabic: "أنا أساعدك." }
    ]
  },
  {
    id: 308,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Sorge",
    arabic: "القلق / الهم",
    sentences: [
      { german: "Keine Sorge!", arabic: "لا تقلق!" },
      { german: "Alles wird gut.", arabic: "كل شيء سيكون جيدًا." },
      { german: "Wir sprechen.", arabic: "نحن نتحدث." }
    ]
  },
  {
    id: 309,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Lust",
    arabic: "الرغبة / الشغف",
    sentences: [
      { german: "Hast du Lust?", arabic: "هل لديك رغبة؟" },
      { german: "Ich habe Lust.", arabic: "لدي رغبة." },
      { german: "Das macht Spaß.", arabic: "هذا ممتع." }
    ]
  },
  {
    id: 310,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Laune",
    arabic: "المزاج",
    sentences: [
      { german: "Ich bin gut drauf.", arabic: "مزاجي جيد." },
      { german: "Die Musik ist gut.", arabic: "الموسيقى جيدة." },
      { german: "Alles passt.", arabic: "كل شيء مناسب." }
    ]
  },
  {
    id: 311,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Stimmung",
    arabic: "الحالة المزاجية / الأجواء",
    sentences: [
      { german: "Die Stimmung ist gut.", arabic: "الأجواء جيدة." },
      { german: "Alle sind froh.", arabic: "الجميع سعيد." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 312,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Atmosphäre",
    arabic: "الجو العام / الغلاف الجوي",
    sentences: [
      { german: "Es ist nett hier.", arabic: "الجو لطيف هنا." },
      { german: "Wir lernen gern.", arabic: "نحب التعلم." },
      { german: "Alles ist ruhig.", arabic: "كل شيء هادئ." }
    ]
  },
  {
    id: 313,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Regel",
    arabic: "القاعدة",
    sentences: [
      { german: "Die Regel ist klar.", arabic: "القاعدة واضحة." },
      { german: "Wir lernen Regeln.", arabic: "نتعلم القواعد." },
      { german: "Das ist leicht.", arabic: "هذا سهل." }
    ]
  },
  {
    id: 314,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Ausnahme",
    arabic: "الاستثناء",
    sentences: [
      { german: "Das ist eine Ausnahme.", arabic: "هذا استثناء." },
      { german: "Wir merken uns das.", arabic: "نحن نحفظ ذلك." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 315,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Grammatik",
    arabic: "القواعد النحوية",
    sentences: [
      { german: "Wir üben Grammatik.", arabic: "نتدرب على القواعد." },
      { german: "Das ist wichtig.", arabic: "هذا مهم." },
      { german: "Ich lerne gern.", arabic: "أحب التعلم." }
    ]
  },
  {
    id: 316,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Vokabel",
    arabic: "المفردة اللغوية",
    sentences: [
      { german: "Ich lerne Vokabeln.", arabic: "أتعلم مفردات." },
      { german: "Das Wort ist neu.", arabic: "الكلمة جديدة." },
      { german: "Ich übe heute.", arabic: "أتدرب اليوم." }
    ]
  },
  {
    id: 317,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Seite",
    arabic: "الصفحة / الجانب",
    sentences: [
      { german: "Die Seite ist klar.", arabic: "الصفحة واضحة." },
      { german: "Ich lese hier.", arabic: "أقرأ هنا." },
      { german: "Seite zehn bitte.", arabic: "الصفحة العاشرة من فضلك." }
    ]
  },
  {
    id: 318,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Zeile",
    arabic: "السطر",
    sentences: [
      { german: "Die Zeile ist kurz.", arabic: "السطر قصير." },
      { german: "Ich lese den Satz.", arabic: "أقرأ الجملة." },
      { german: "Das ist klar.", arabic: "هذا واضح." }
    ]
  },
  {
    id: 319,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Nummer",
    arabic: "الرقم",
    sentences: [
      { german: "Wie ist die Nummer?", arabic: "ما الرقم؟" },
      { german: "Die Nummer ist neu.", arabic: "الرقم جديد." },
      { german: "Ich schreibe das.", arabic: "أكتب ذلك." }
    ]
  },
  {
    id: 320,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Zahl",
    arabic: "العدد",
    sentences: [
      { german: "Wir lernen Zahlen.", arabic: "نتعلم الأعداد." },
      { german: "Die Zahl ist groß.", arabic: "العدد كبير." },
      { german: "Das ist leicht.", arabic: "هذا سهل." }
    ]
  },
  {
    id: 321,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Liste",
    arabic: "القائمة",
    sentences: [
      { german: "Ich schreibe eine Liste.", arabic: "أكتب قائمة." },
      { german: "Die Liste ist kurz.", arabic: "القائمة قصيرة." },
      { german: "Hier ist die Liste.", arabic: "هنا القائمة." }
    ]
  },
  {
    id: 322,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Tabelle",
    arabic: "الجدول",
    sentences: [
      { german: "Die Tabelle ist klar.", arabic: "الجدول واضح." },
      { german: "Wir sehen die Tabelle.", arabic: "نرى الجدول." },
      { german: "Das hilft uns.", arabic: "هذا يساعدنا." }
    ]
  },
  {
    id: 323,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Kartei",
    arabic: "بطاقات الفهرسة / الاستذكار",
    sentences: [
      { german: "Ich lerne mit Karten.", arabic: "أتعلم بالبطاقات." },
      { german: "Das ist gut.", arabic: "هذا جيد." },
      { german: "Ich übe gern.", arabic: "أحب التدريب." }
    ]
  },
  {
    id: 324,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Notiz",
    arabic: "الملاحظة",
    sentences: [
      { german: "Ich schreibe Notizen.", arabic: "أكتب ملاحظات." },
      { german: "Die Notiz ist kurz.", arabic: "الملاحظة قصيرة." },
      { german: "Das ist wichtig.", arabic: "هذا مهم." }
    ]
  },
  {
    id: 325,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Nachricht",
    arabic: "الرسالة / الخبر",
    sentences: [
      { german: "Ich habe eine Nachricht.", arabic: "لدي رسالة." },
      { german: "Die Nachricht ist gut.", arabic: "الخبر جيد." },
      { german: "Ich lese sie.", arabic: "أقرأها." }
    ]
  },
  {
    id: 326,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die E-Mail",
    arabic: "البريد الإلكتروني",
    sentences: [
      { german: "Ich schreibe eine E-Mail.", arabic: "أكتب بريدًا إلكترونيًا." },
      { german: "Die E-Mail ist kurz.", arabic: "الرسالة قصيرة." },
      { german: "Sie ist da.", arabic: "هي وصلت." }
    ]
  },
  {
    id: 327,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Adresse",
    arabic: "العنوان",
    sentences: [
      { german: "Wie ist die Adresse?", arabic: "ما العنوان؟" },
      { german: "Die Adresse ist klar.", arabic: "العنوان واضح." },
      { german: "Ich notiere sie.", arabic: "أسجله." }
    ]
  },
  {
    id: 328,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Telefonnummer",
    arabic: "رقم الهاتف",
    sentences: [
      { german: "Hast du die Nummer?", arabic: "هل معك الرقم؟" },
      { german: "Die Nummer ist neu.", arabic: "الرقم جديد." },
      { german: "Ich rufe an.", arabic: "أتصل." }
    ]
  },
  {
    id: 329,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Sprachecke",
    arabic: "ركن اللغة",
    sentences: [
      { german: "Wir lernen Deutsch.", arabic: "نتعلم الألمانية." },
      { german: "Das macht Spaß.", arabic: "هذا ممتع." },
      { german: "Ich übe jeden Tag.", arabic: "أتدرب كل يوم." }
    ]
  },
  {
    id: 330,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Aussprache",
    arabic: "النطق",
    sentences: [
      { german: "Wir üben Aussprache.", arabic: "نتدرب على النطق." },
      { german: "Ich spreche langsam.", arabic: "أتحدث ببطء." },
      { german: "Das hilft mir.", arabic: "هذا يساعدني." }
    ]
  },
  // تكملة الفئة 15: مفاهيم وحياة يومية وعمل بأداة die
  {
    id: 331,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Rechtschreibung",
    arabic: "الإملاء",
    sentences: [
      { german: "Wir üben Schreiben.", arabic: "نتدرب على الكتابة." },
      { german: "Das Wort ist klar.", arabic: "الكلمة واضحة." },
      { german: "Ich lerne gern.", arabic: "أحب التعلم." }
    ]
  },
  {
    id: 332,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Überschrift",
    arabic: "العنوان الرئيسي",
    sentences: [
      { german: "Der Titel ist kurz.", arabic: "العنوان قصير." },
      { german: "Ich lese den Titel.", arabic: "أقرأ العنوان." },
      { german: "Das ist klar.", arabic: "هذا واضح." }
    ]
  },
  {
    id: 333,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Quelle",
    arabic: "المصدر",
    sentences: [
      { german: "Das Wasser ist klar.", arabic: "الماء صافٍ." },
      { german: "Wir prüfen die Info.", arabic: "نفحص المعلومة." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 334,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Methode",
    arabic: "الطريقة / المنهج",
    sentences: [
      { german: "Die Methode ist gut.", arabic: "الطريقة جيدة." },
      { german: "Wir lernen leicht.", arabic: "نتعلم بسهولة." },
      { german: "Das hilft uns.", arabic: "هذا يساعدنا." }
    ]
  },
  {
    id: 335,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Technik",
    arabic: "التقنية / الأسلوب",
    sentences: [
      { german: "Technik ist modern.", arabic: "التقنية حديثة." },
      { german: "Ich nutze Technik.", arabic: "أستخدم التقنية." },
      { german: "Das ist schnell.", arabic: "هذا سريع." }
    ]
  },
  {
    id: 336,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die App",
    arabic: "التطبيق",
    sentences: [
      { german: "Die App ist neu.", arabic: "التطبيق جديد." },
      { german: "Ich öffne die App.", arabic: "أفتح التطبيق." },
      { german: "Die App ist gut.", arabic: "التطبيق جيد." }
    ]
  },
  {
    id: 337,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Website",
    arabic: "الموقع الإلكتروني",
    sentences: [
      { german: "Die Website ist klar.", arabic: "الموقع واضح." },
      { german: "Ich besuche die Seite.", arabic: "أزور الموقع." },
      { german: "Sie lädt schnell.", arabic: "هو يحمل بسرعة." }
    ]
  },
  {
    id: 338,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Kamera",
    arabic: "الكاميرا",
    sentences: [
      { german: "Die Kamera ist neu.", arabic: "الكاميرا جديدة." },
      { german: "Ich mache ein Foto.", arabic: "ألتقط صورة." },
      { german: "Die Kamera ist gut.", arabic: "الكاميرا جيدة." }
    ]
  },
  {
    id: 339,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Batterie",
    arabic: "البطارية",
    sentences: [
      { german: "Die Batterie ist voll.", arabic: "البطارية ممتلئة." },
      { german: "Ich lade das Handy.", arabic: "أشحن الهاتف." },
      { german: "Alles läuft gut.", arabic: "كل شيء يعمل جيدًا." }
    ]
  },
  {
    id: 340,
    categoryNum: 15,
    categoryTitle: "مفاهيم وحياة يومية وعمل بأداة (die)",
    german: "die Taste",
    arabic: "الزر / المفتاح",
    sentences: [
      { german: "Ich drücke die Taste.", arabic: "أضغط على الزر." },
      { german: "Die Taste ist klein.", arabic: "الزر صغير." },
      { german: "Es geht leicht.", arabic: "الأمر سهل." }
    ]
  },

  // الفئة 16: السفر والسياحة والمواعيد بأداة die
  {
    id: 341,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Ferien",
    arabic: "الإجازة المدرسية / العطلة",
    sentences: [
      { german: "Wir haben Ferien.", arabic: "لدينا إجازة." },
      { german: "Ferien sind schön.", arabic: "الإجازة جميلة." },
      { german: "Wir fahren weg.", arabic: "نحن نسافر." }
    ]
  },
  {
    id: 342,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Urlaubsreise",
    arabic: "رحلة العطلة",
    sentences: [
      { german: "Die Reise ist schön.", arabic: "الرحلة جميلة." },
      { german: "Wir packen Taschen.", arabic: "نحزم الحقائب." },
      { german: "Wir freuen uns.", arabic: "نحن سعداء." }
    ]
  },
  {
    id: 343,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Fahrkarte",
    arabic: "تذكرة السفر",
    sentences: [
      { german: "Ich kaufe eine Karte.", arabic: "أشتري تذكرة." },
      { german: "Hier ist die Karte.", arabic: "هنا التذكرة." },
      { german: "Wir fahren ab.", arabic: "نحن ننطلق." }
    ]
  },
  {
    id: 344,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Abfahrt",
    arabic: "الانطلاق / المغادرة",
    sentences: [
      { german: "Wann ist Abfahrt?", arabic: "متى المغادرة؟" },
      { german: "Der Zug fährt ab.", arabic: "القطار ينطلق." },
      { german: "Wir sind pünktlich.", arabic: "نحن في الموعد." }
    ]
  },
  {
    id: 345,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Ankunft",
    arabic: "الوصول",
    sentences: [
      { german: "Wann ist Ankunft?", arabic: "متى الوصول؟" },
      { german: "Wir kommen bald an.", arabic: "نحن نصل قريبًا." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 346,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Verspätung",
    arabic: "التأخير",
    sentences: [
      { german: "Der Zug hat Verspätung.", arabic: "القطار متأخر." },
      { german: "Wir warten kurz.", arabic: "ننتظر قليلًا." },
      { german: "Kein Problem.", arabic: "لا مشكلة." }
    ]
  },
  {
    id: 347,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Reservierung",
    arabic: "الحجز",
    sentences: [
      { german: "Ich habe Reservierung.", arabic: "لدي حجز." },
      { german: "Der Tisch ist frei.", arabic: "الطاولة متاحة." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },
  {
    id: 348,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Buchung",
    arabic: "الحجز السياحي / الفندقي",
    sentences: [
      { german: "Die Buchung ist da.", arabic: "الحجز موجود." },
      { german: "Das Zimmer ist gut.", arabic: "الغرفة جيدة." },
      { german: "Wir reisen morgen.", arabic: "نسافر غدًا." }
    ]
  },
  {
    id: 349,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Rechnung",
    arabic: "الفاتورة / الحساب",
    sentences: [
      { german: "Die Rechnung bitte!", arabic: "الحساب من فضلك!" },
      { german: "Ich zahle bar.", arabic: "أدفع نقدًا." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },
  {
    id: 350,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Quittung",
    arabic: "الإيصال",
    sentences: [
      { german: "Hier ist die Quittung.", arabic: "هنا الإيصال." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 351,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Gebühr",
    arabic: "الرسوم",
    sentences: [
      { german: "Ich zahle heute.", arabic: "أدفع اليوم." },
      { german: "Das ist klar.", arabic: "هذا واضح." },
      { german: "Alles passt.", arabic: "كل شيء مناسب." }
    ]
  },
  {
    id: 352,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Grenze",
    arabic: "الحدود",
    sentences: [
      { german: "Wir zeigen Pässe.", arabic: "نحن نظهر الجوازات." },
      { german: "Alles ist ruhig.", arabic: "كل شيء هادئ." },
      { german: "Gute Reise!", arabic: "رحلة سعيدة!" }
    ]
  },
  {
    id: 353,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Botschaft",
    arabic: "السفارة / الرسالة",
    sentences: [
      { german: "Das Büro ist offen.", arabic: "المكتب مفتوح." },
      { german: "Ich habe einen Termin.", arabic: "لدي موعد." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 354,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Sehenswürdigkeit",
    arabic: "المعلم السياحي",
    sentences: [
      { german: "Der Turm ist alt.", arabic: "البرج قديم." },
      { german: "Wir machen Fotos.", arabic: "نحن نلتقط صورًا." },
      { german: "Es ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 355,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Auskunft",
    arabic: "الاستعلام / المعلومة",
    sentences: [
      { german: "Ich frage kurz.", arabic: "أسأل سريعًا." },
      { german: "Sie hilft gern.", arabic: "هي تساعد بسرور." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },
  {
    id: 356,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Durchsage",
    arabic: "الإعلان الصوتي",
    sentences: [
      { german: "Ich höre gut zu.", arabic: "أستمع جيدًا." },
      { german: "Der Zug kommt.", arabic: "القطار يأتي." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 357,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Versammlung",
    arabic: "الاجتماع / التجمع",
    sentences: [
      { german: "Das Treffen beginnt.", arabic: "الاجتماع يبدأ." },
      { german: "Wir sind hier.", arabic: "نحن هنا." },
      { german: "Alles ist ruhig.", arabic: "كل شيء هادئ." }
    ]
  },
  {
    id: 358,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Feier",
    arabic: "الاحتفال / الحفلة",
    sentences: [
      { german: "Die Feier ist schön.", arabic: "الحفلة جميلة." },
      { german: "Alle sind froh.", arabic: "الجميع سعيد." },
      { german: "Wir feiern gern.", arabic: "نحب الاحتفال." }
    ]
  },
  {
    id: 359,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Party",
    arabic: "الحفلة",
    sentences: [
      { german: "Die Party ist lustig.", arabic: "الحفلة مرحة." },
      { german: "Die Musik ist gut.", arabic: "الموسيقى جيدة." },
      { german: "Wir tanzen gern.", arabic: "نحب الرقص." }
    ]
  },
  {
    id: 360,
    categoryNum: 16,
    categoryTitle: "السفر والسياحة والمواعيد بأداة (die)",
    german: "die Hochzeit",
    arabic: "حفل الزفاف",
    sentences: [
      { german: "Die Hochzeit ist schön.", arabic: "الزفاف جميل." },
      { german: "Alle gratulieren.", arabic: "الجميع يهنئ." },
      { german: "Wir sind froh.", arabic: "نحن سعداء." }
    ]
  },

  // الفئة 17: الصفات المحولة لأسماء والمجردات بأداة die
  {
    id: 361,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Länge",
    arabic: "الطول",
    sentences: [
      { german: "Der Weg ist lang.", arabic: "الطريق طويل." },
      { german: "Das ist klar.", arabic: "هذا واضح." },
      { german: "Wir messen das.", arabic: "نحن نقيس ذلك." }
    ]
  },
  {
    id: 362,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Breite",
    arabic: "العرض",
    sentences: [
      { german: "Der Tisch ist breit.", arabic: "الطاولة عريضة." },
      { german: "Das passt gut.", arabic: "هذا مناسب جيدًا." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 363,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Höhe",
    arabic: "الارتفاع",
    sentences: [
      { german: "Der Berg ist hoch.", arabic: "الجبل مرتفع." },
      { german: "Die Sicht ist gut.", arabic: "الرؤية جيدة." },
      { german: "Es ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 364,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Tiefe",
    arabic: "العمق",
    sentences: [
      { german: "Das Wasser ist tief.", arabic: "الماء عميق." },
      { german: "Sei vorsichtig.", arabic: "كن حذرًا." },
      { german: "Wir sehen gut.", arabic: "نحن نرى جيدًا." }
    ]
  },
  {
    id: 365,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Größe",
    arabic: "الحجم / المقاس",
    sentences: [
      { german: "Welche Größe?", arabic: "أي مقاس؟" },
      { german: "Die Größe passt.", arabic: "المقاس مناسب." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 366,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Wärme",
    arabic: "الدفء / الحرارة",
    sentences: [
      { german: "Die Sonne gibt Wärme.", arabic: "الشمس تعطي دفئًا." },
      { german: "Es ist warm hier.", arabic: "الجو دافئ هنا." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 367,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Kälte",
    arabic: "البرودة",
    sentences: [
      { german: "Im Winter ist Kälte.", arabic: "في الشتاء يوجد برد." },
      { german: "Ich ziehe Jacke an.", arabic: "أرتدي سترة." },
      { german: "Es ist kalt.", arabic: "الجو بارد." }
    ]
  },
  {
    id: 368,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Hitze",
    arabic: "الحر الشديد",
    sentences: [
      { german: "Im Sommer ist Hitze.", arabic: "في الصيف يوجد حر." },
      { german: "Ich trinke Wasser.", arabic: "أشرب ماءً." },
      { german: "Es ist sehr heiß.", arabic: "الجو حار جدًا." }
    ]
  },
  {
    id: 369,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Nähe",
    arabic: "القرب",
    sentences: [
      { german: "Der Park ist nah.", arabic: "الحديقة قريبة." },
      { german: "Wir gehen zu Fuß.", arabic: "نحن نمشي." },
      { german: "Es ist nah.", arabic: "هذا قريب." }
    ]
  },
  {
    id: 370,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Ferne",
    arabic: "البعد",
    sentences: [
      { german: "Das Ziel ist weit.", arabic: "الهدف بعيد." },
      { german: "Wir fahren bald.", arabic: "نسافر قريبًا." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 371,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Stille",
    arabic: "السكون / الصمت",
    sentences: [
      { german: "Hier ist es still.", arabic: "هنا المكان هادئ." },
      { german: "Ich lese gern.", arabic: "أحب القراءة." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 372,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Menge",
    arabic: "الكمية / العدد الكبير",
    sentences: [
      { german: "Das ist viel.", arabic: "هذا كثير." },
      { german: "Wir zählen das.", arabic: "نحن نعد ذلك." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 373,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Summe",
    arabic: "المجموع",
    sentences: [
      { german: "Die Summe ist klar.", arabic: "المجموع واضح." },
      { german: "Wir rechnen das.", arabic: "نحن نحسب ذلك." },
      { german: "Alles stimmt.", arabic: "كل شيء صحيح." }
    ]
  },
  {
    id: 374,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Hälfte",
    arabic: "النصف",
    sentences: [
      { german: "Das ist die Hälfte.", arabic: "هذا هو النصف." },
      { german: "Wir teilen das.", arabic: "نحن نقسم ذلك." },
      { german: "Das ist fair.", arabic: "هذا عادل." }
    ]
  },
  {
    id: 375,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Ruhepause",
    arabic: "فترة الاستراحة",
    sentences: [
      { german: "Wir machen Pause.", arabic: "نأخذ استراحة." },
      { german: "Ich trinke Tee.", arabic: "أشرب شايًا." },
      { german: "Pause ist gut.", arabic: "الاستراحة جيدة." }
    ]
  },
  {
    id: 376,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Stärke",
    arabic: "القوة / المتانة",
    sentences: [
      { german: "Er ist stark.", arabic: "هو قوي." },
      { german: "Das hilft uns.", arabic: "هذا يساعدنا." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 377,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Schwäche",
    arabic: "الضعف",
    sentences: [
      { german: "Wir üben weiter.", arabic: "نحن نتدرب أكثر." },
      { german: "Das hilft uns.", arabic: "هذا يساعدنا." },
      { german: "Alles wird gut.", arabic: "كل شيء سيكون جيدًا." }
    ]
  },
  {
    id: 378,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Güte",
    arabic: "الكرم / الطيبة",
    sentences: [
      { german: "Sie ist sehr gut.", arabic: "هي طيبة جدًا." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 379,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Treue",
    arabic: "الوفاء / الإخلاص",
    sentences: [
      { german: "Freunde sind treu.", arabic: "الأصدقاء أوفياء." },
      { german: "Das ist wichtig.", arabic: "هذا مهم." },
      { german: "Wir helfen uns.", arabic: "نحن نساعد بعضنا." }
    ]
  },
  {
    id: 380,
    categoryNum: 17,
    categoryTitle: "الصفات المحولة لأسماء والمجردات بأداة (die)",
    german: "die Ehre",
    arabic: "الشرف / الفخر",
    sentences: [
      { german: "Das ist schön.", arabic: "هذا جميل." },
      { german: "Wir freuen uns.", arabic: "نحن سعداء." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },

  // الفئة 18: الكلمات الألمانية الشائعة جداً بأداة die
  {
    id: 381,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Musikschule",
    arabic: "مدرسة الموسيقى",
    sentences: [
      { german: "Sie spielt Klavier.", arabic: "هي تعزف البيانو." },
      { german: "Die Musik ist schön.", arabic: "الموسيقى جميلة." },
      { german: "Ich übe gern.", arabic: "أحب التدريب." }
    ]
  },
  {
    id: 382,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Sprachschule",
    arabic: "مدرسة اللغات",
    sentences: [
      { german: "Wir lernen Deutsch.", arabic: "نتعلم الألمانية." },
      { german: "Die Lehrerin hilft.", arabic: "المعلمة تساعد." },
      { german: "Das macht Spaß.", arabic: "هذا ممتع." }
    ]
  },
  {
    id: 383,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Hochschule",
    arabic: "الكلية / الجامعة التطبيقية",
    sentences: [
      { german: "Er studiert dort.", arabic: "هو يدرس هناك." },
      { german: "Das Gebäude ist groß.", arabic: "المبنى كبير." },
      { german: "Er lernt viel.", arabic: "هو يتعلم كثيرًا." }
    ]
  },
  {
    id: 384,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Volkshochschule",
    arabic: "جامعة الشعب لتعليم الكبار",
    sentences: [
      { german: "Der Kurs ist gut.", arabic: "الدورة جيدة." },
      { german: "Wir lernen Deutsch.", arabic: "نتعلم الألمانية." },
      { german: "Alle sind nett.", arabic: "الجميع لطيف." }
    ]
  },
  {
    id: 385,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Hausaufgabe",
    arabic: "الواجب المنزلي",
    sentences: [
      { german: "Ich mache Hausaufgaben.", arabic: "أحل الواجبات." },
      { german: "Das ist leicht.", arabic: "هذا سهل." },
      { german: "Ich bin fertig.", arabic: "أنا انتهيت." }
    ]
  },
  {
    id: 386,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Prüfungsvorbereitung",
    arabic: "التحضير للامتحان",
    sentences: [
      { german: "Wir lernen heute.", arabic: "نحن نذاكر اليوم." },
      { german: "Das hilft uns.", arabic: "هذا يساعدنا." },
      { german: "Alles wird gut.", arabic: "كل شيء سيكون جيدًا." }
    ]
  },
  {
    id: 387,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Sprachkenntnis",
    arabic: "المعرفة اللغوية",
    sentences: [
      { german: "Ich spreche Deutsch.", arabic: "أتحدث الألمانية." },
      { german: "Das ist gut.", arabic: "هذا جيد." },
      { german: "Ich übe gern.", arabic: "أحب التدريب." }
    ]
  },
  {
    id: 388,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Arbeitszeit",
    arabic: "وقت العمل",
    sentences: [
      { german: "Die Arbeit beginnt.", arabic: "العمل يبدأ." },
      { german: "Ich arbeite gern.", arabic: "أحب العمل." },
      { german: "Dann habe ich frei.", arabic: "ثم أكون متفرغًا." }
    ]
  },
  {
    id: 389,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Freizeit",
    arabic: "وقت الفراغ",
    sentences: [
      { german: "In der Freizeit lese ich.", arabic: "في وقت الفراغ أقرأ." },
      { german: "Freizeit ist schön.", arabic: "وقت الفراغ جميل." },
      { german: "Ich spiele Fußball.", arabic: "ألعب كرة القدم." }
    ]
  },
  {
    id: 390,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Öffnungszeit",
    arabic: "ساعة الفتح / مواعيد العمل",
    sentences: [
      { german: "Der Laden ist offen.", arabic: "المتجر مفتوح." },
      { german: "Wir gehen rein.", arabic: "نحن ندخل." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 391,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Tageszeit",
    arabic: "وقت من اليوم",
    sentences: [
      { german: "Guten Morgen!", arabic: "صباح الخير!" },
      { german: "Guten Tag!", arabic: "نهارك سعيد!" },
      { german: "Guten Abend!", arabic: "مساء الخير!" }
    ]
  },
  {
    id: 392,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Jahreszeit",
    arabic: "الفصل السنوي",
    sentences: [
      { german: "Der Sommer ist warm.", arabic: "الصيف دافئ." },
      { german: "Der Winter ist kalt.", arabic: "الشتاء بارد." },
      { german: "Ich mag Frühling.", arabic: "أحب الربيع." }
    ]
  },
  {
    id: 393,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Uhrzeit",
    arabic: "الوقت بالساعة",
    sentences: [
      { german: "Wie spät ist es?", arabic: "كم الساعة؟" },
      { german: "Es ist acht Uhr.", arabic: "الساعة الثامنة." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },
  {
    id: 394,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Lebensweise",
    arabic: "أسلوب الحياة",
    sentences: [
      { german: "Sport ist gesund.", arabic: "الرياضة صحية." },
      { german: "Wir essen Obst.", arabic: "نأكل فاكهة." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 395,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Speisekarte",
    arabic: "قائمة الطعام",
    sentences: [
      { german: "Die Karte bitte!", arabic: "القائمة من فضلك!" },
      { german: "Ich lese die Karte.", arabic: "أقرأ القائمة." },
      { german: "Das Essen ist gut.", arabic: "الطعام جيد." }
    ]
  },
  {
    id: 396,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Einkaufsliste",
    arabic: "قائمة التسوق",
    sentences: [
      { german: "Ich schreibe eine Liste.", arabic: "أكتب قائمة." },
      { german: "Wir kaufen Obst.", arabic: "نشتري فاكهة." },
      { german: "Alles ist da.", arabic: "كل شيء موجود." }
    ]
  },
  {
    id: 397,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Preisliste",
    arabic: "قائمة الأسعار",
    sentences: [
      { german: "Ich sehe die Preise.", arabic: "أرى الأسعار." },
      { german: "Das ist günstig.", arabic: "هذا رخيص." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 398,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Währung",
    arabic: "العملة",
    sentences: [
      { german: "Der Euro ist bekannt.", arabic: "اليورو معروف." },
      { german: "Ich zahle hier.", arabic: "أدفع هنا." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 399,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Miete",
    arabic: "الإيجار",
    sentences: [
      { german: "Die Wohnung ist schön.", arabic: "الشقة جميلة." },
      { german: "Ich zahle pünktlich.", arabic: "أدفع في الموعد." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 400,
    categoryNum: 18,
    categoryTitle: "الكلمات الألمانية الشائعة جداً بأداة (die)",
    german: "die Kaution",
    arabic: "التأمين / العربون",
    sentences: [
      { german: "Der Vertrag ist klar.", arabic: "العقد واضح." },
      { german: "Wir sprechen ruhig.", arabic: "نتحدث بهدوء." },
      { german: "Alles passt.", arabic: "كل شيء مناسب." }
    ]
  },

  // الفئة 19: مفردات إضافية شائعة بأداة die
  {
    id: 401,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Wolke",
    arabic: "سحابة",
    sentences: [
      { german: "Die Wolke ist hell.", arabic: "السحابة فاتحة." },
      { german: "Es regnet nicht.", arabic: "لا تمطر." },
      { german: "Der Tag ist schön.", arabic: "اليوم جميل." }
    ]
  },
  {
    id: 402,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Welle",
    arabic: "الموجة",
    sentences: [
      { german: "Das Meer ist blau.", arabic: "البحر أزرق." },
      { german: "Wir schwimmen gern.", arabic: "نحب السباحة." },
      { german: "Es macht Spaß.", arabic: "هذا ممتع." }
    ]
  },
  {
    id: 403,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Küste",
    arabic: "الساحل",
    sentences: [
      { german: "Die Küste ist schön.", arabic: "الساحل جميل." },
      { german: "Wir gehen spazieren.", arabic: "نحن نتمشى." },
      { german: "Die Luft ist frisch.", arabic: "الهواء منعش." }
    ]
  },
  {
    id: 404,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Spitze",
    arabic: "القمة / الطرف",
    sentences: [
      { german: "Der Berg ist hoch.", arabic: "الجبل مرتفع." },
      { german: "Wir sehen weit.", arabic: "نحن نرى بعيدًا." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 405,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Mitte",
    arabic: "المنتصف / الوسط",
    sentences: [
      { german: "Der Tisch ist hier.", arabic: "الطاولة هنا." },
      { german: "Wir sitzen zusammen.", arabic: "نجلس معًا." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 406,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Ecke",
    arabic: "الزاوية / الركن",
    sentences: [
      { german: "Der Stuhl steht dort.", arabic: "الكرسي هناك." },
      { german: "Das Zimmer ist groß.", arabic: "الغرفة كبيرة." },
      { german: "Alles passt.", arabic: "كل شيء مناسب." }
    ]
  },
  {
    id: 407,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Kante",
    arabic: "الحافة",
    sentences: [
      { german: "Der Tisch ist glatt.", arabic: "الطاولة ناعمة." },
      { german: "Sei vorsichtig.", arabic: "كن حذرًا." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 408,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Linie",
    arabic: "الخط",
    sentences: [
      { german: "Die Linie ist gerade.", arabic: "الخط مستقيم." },
      { german: "Ich zeichne das.", arabic: "أرسم ذلك." },
      { german: "Das ist klar.", arabic: "هذا واضح." }
    ]
  },
  {
    id: 409,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Kurve",
    arabic: "المنحنى",
    sentences: [
      { german: "Wir fahren langsam.", arabic: "نسير ببطء." },
      { german: "Die Straße ist frei.", arabic: "الشارع خالٍ." },
      { german: "Alles ist sicher.", arabic: "كل شيء آمن." }
    ]
  },
  {
    id: 410,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Spur",
    arabic: "الأثر / المسار",
    sentences: [
      { german: "Wir folgen dem Weg.", arabic: "نتبع الطريق." },
      { german: "Der Weg ist klar.", arabic: "الطريق واضح." },
      { german: "Wir gehen weiter.", arabic: "نحن نستمر." }
    ]
  },
  {
    id: 411,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Farbe",
    arabic: "اللون",
    sentences: [
      { german: "Blau ist eine Farbe.", arabic: "الأزرق لون." },
      { german: "Die Farbe ist schön.", arabic: "اللون جميل." },
      { german: "Ich mag Rot.", arabic: "أحب الأحمر." }
    ]
  },
  {
    id: 412,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Form",
    arabic: "الشكل",
    sentences: [
      { german: "Der Ball ist rund.", arabic: "الكرة مستديرة." },
      { german: "Die Form ist klar.", arabic: "الشكل واضح." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 413,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Art",
    arabic: "النوع / الأسلوب",
    sentences: [
      { german: "Das ist nett.", arabic: "هذا لطيف." },
      { german: "Wir lernen viel.", arabic: "نتعلم كثيرًا." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 414,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Sorte",
    arabic: "الصنف / النوع",
    sentences: [
      { german: "Wir haben Obst.", arabic: "لدينا فاكهة." },
      { german: "Es schmeckt gut.", arabic: "طعمه جيد." },
      { german: "Ich kaufe Äpfel.", arabic: "أشتري تفاحًا." }
    ]
  },
  {
    id: 415,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Weise",
    arabic: "الطريقة / الأسلوب",
    sentences: [
      { german: "Wir üben gern.", arabic: "نحب التدريب." },
      { german: "Das ist einfach.", arabic: "هذا بسيط." },
      { german: "Alles klappt.", arabic: "كل شيء يسير جيدًا." }
    ]
  },
  {
    id: 416,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Rolle",
    arabic: "الدور",
    sentences: [
      { german: "Jeder hilft mit.", arabic: "الجميع يساعد." },
      { german: "Das ist gut.", arabic: "هذا جيد." },
      { german: "Wir sind ein Team.", arabic: "نحن فريق." }
    ]
  },
  {
    id: 417,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Aufgabe",
    arabic: "الواجب / الدور",
    sentences: [
      { german: "Ich mache das gern.", arabic: "أفعل ذلك بسرور." },
      { german: "Das ist klar.", arabic: "هذا واضح." },
      { german: "Ich bin bereit.", arabic: "أنا مستعد." }
    ]
  },
  {
    id: 418,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Pflicht",
    arabic: "الواجب / الالتزام",
    sentences: [
      { german: "Ich bin pünktlich.", arabic: "أنا في الموعد." },
      { german: "Das ist wichtig.", arabic: "هذا مهم." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 419,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Regelung",
    arabic: "التنظيم / القاعدة",
    sentences: [
      { german: "Die Regel ist klar.", arabic: "القاعدة واضحة." },
      { german: "Wir halten uns dran.", arabic: "نحن نلتزم بها." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 420,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Ordnung",
    arabic: "النظام / الترتيب",
    sentences: [
      { german: "Das Zimmer ist sauber.", arabic: "الغرفة نظيفة." },
      { german: "Ordnung ist gut.", arabic: "النظام جيد." },
      { german: "Alles liegt hier.", arabic: "كل شيء هنا." }
    ]
  },
  {
    id: 421,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Kontrolle",
    arabic: "الفحص / المراقبة",
    sentences: [
      { german: "Wir prüfen das.", arabic: "نحن نفحص ذلك." },
      { german: "Alles ist in Ordnung.", arabic: "كل شيء على ما يرام." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 422,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Prüfung",
    arabic: "الاختبار / التقييم",
    sentences: [
      { german: "Ich lerne heute.", arabic: "أذاكر اليوم." },
      { german: "Das Wort ist klar.", arabic: "الكلمة واضحة." },
      { german: "Ich bin ruhig.", arabic: "أنا هادئ." }
    ]
  },
  {
    id: 423,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Note",
    arabic: "الدرجة الدراسية / النوتة",
    sentences: [
      { german: "Die Note ist gut.", arabic: "الدرجة جيدة." },
      { german: "Ich freue mich.", arabic: "أنا سعيد." },
      { german: "Das ist toll.", arabic: "هذا رائع." }
    ]
  },
  {
    id: 424,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Leistung",
    arabic: "الأداء / الإنجاز",
    sentences: [
      { german: "Die Arbeit ist gut.", arabic: "العمل جيد." },
      { german: "Wir lernen viel.", arabic: "نتعلم كثيرًا." },
      { german: "Das ist super.", arabic: "هذا ممتاز." }
    ]
  },
  {
    id: 425,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Wirkung",
    arabic: "التأثير",
    sentences: [
      { german: "Der Tee hilft.", arabic: "الشاي يساعد." },
      { german: "Das ist gut.", arabic: "هذا جيد." },
      { german: "Ich fühle mich gut.", arabic: "أشعر أنني بخير." }
    ]
  },
  {
    id: 426,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Folge",
    arabic: "النتيجة / الحلقة",
    sentences: [
      { german: "Ich sehe die Folge.", arabic: "أشاهد الحلقة." },
      { german: "Sie ist kurz.", arabic: "هي قصيرة." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 427,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Ursache",
    arabic: "السبب",
    sentences: [
      { german: "Wir suchen den Grund.", arabic: "نحن نبحث عن السبب." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." },
      { german: "Wir helfen gern.", arabic: "نحن نساعد." }
    ]
  },
  {
    id: 428,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Wirkungweise",
    arabic: "آلية العمل",
    sentences: [
      { german: "Das ist klar.", arabic: "هذا واضح." },
      { german: "Wir verstehen das.", arabic: "نحن نفهم ذلك." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 429,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Bedingung",
    arabic: "الشرط",
    sentences: [
      { german: "Alles ist klar.", arabic: "كل شيء واضح." },
      { german: "Wir sind einverstanden.", arabic: "نحن موافقون." },
      { german: "Das passt gut.", arabic: "هذا مناسب جيدًا." }
    ]
  },
  {
    id: 430,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Voraussetzung",
    arabic: "المتطلب الأساسي",
    sentences: [
      { german: "Deutsch ist wichtig.", arabic: "الألمانية مهمة." },
      { german: "Wir lernen gern.", arabic: "نحب التعلم." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 431,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Unterstützung",
    arabic: "الدعم / المساندة",
    sentences: [
      { german: "Danke für Hilfe!", arabic: "شكرًا على المساعدة!" },
      { german: "Wir helfen uns.", arabic: "نحن نساعد بعضنا." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 432,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Zusammenarbeit",
    arabic: "التعاون",
    sentences: [
      { german: "Wir arbeiten gern.", arabic: "نحب العمل." },
      { german: "Das Team ist gut.", arabic: "الفريق جيد." },
      { german: "Alles klappt.", arabic: "كل شيء يسير جيدًا." }
    ]
  },
  {
    id: 433,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Begegnung",
    arabic: "اللقاء",
    sentences: [
      { german: "Das Treffen ist schön.", arabic: "اللقاء جميل." },
      { german: "Wir freuen uns.", arabic: "نحن سعداء." },
      { german: "Hallo zusammen!", arabic: "مرحبًا جميعًا!" }
    ]
  },
  {
    id: 434,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Beziehung",
    arabic: "العلاقة",
    sentences: [
      { german: "Wir sind Freunde.", arabic: "نحن أصدقاء." },
      { german: "Das ist schön.", arabic: "هذا جميل." },
      { german: "Wir helfen uns.", arabic: "نحن نساعد بعضنا." }
    ]
  },
  {
    id: 435,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Familie",
    arabic: "العائلة",
    sentences: [
      { german: "Die Familie ist groß.", arabic: "العائلة كبيرة." },
      { german: "Ich liebe Familie.", arabic: "أحب العائلة." },
      { german: "Wir sind zusammen.", arabic: "نحن معًا." }
    ]
  },
  {
    id: 436,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Verwandtschaft",
    arabic: "القرابة / الأقارب",
    sentences: [
      { german: "Wir besuchen sie.", arabic: "نحن نزورهم." },
      { german: "Alle sind nett.", arabic: "الجميع لطيف." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 437,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Generation",
    arabic: "الجيل",
    sentences: [
      { german: "Wir lernen viel.", arabic: "نتعلم كثيرًا." },
      { german: "Respekt ist wichtig.", arabic: "الاحترام مهم." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 438,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Bevölkerung",
    arabic: "السكان",
    sentences: [
      { german: "Die Stadt ist groß.", arabic: "المدينة كبيرة." },
      { german: "Hier leben viele.", arabic: "هنا يعيش الكثيرون." },
      { german: "Das ist normal.", arabic: "هذا طبيعي." }
    ]
  },
  {
    id: 439,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Mehrheit",
    arabic: "الأغلبية",
    sentences: [
      { german: "Die meisten kommen.", arabic: "الأغلبية تأتي." },
      { german: "Das ist klar.", arabic: "هذا واضح." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 440,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Minderheit",
    arabic: "الأقلية",
    sentences: [
      { german: "Respekt ist wichtig.", arabic: "الاحترام مهم." },
      { german: "Alle sind gleich.", arabic: "الجميع سواسية." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  // تكملة الفئة 19: مفردات إضافية شائعة بأداة die
  {
    id: 441,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Regierung",
    arabic: "الحكومة",
    sentences: [
      { german: "Die Regeln sind klar.", arabic: "القواعد واضحة." },
      { german: "Wir lesen Nachrichten.", arabic: "نحن نقرأ الأخبار." },
      { german: "Alles ist ruhig.", arabic: "كل شيء هادئ." }
    ]
  },
  {
    id: 442,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Wahl",
    arabic: "الانتخابات / الاختيار",
    sentences: [
      { german: "Das ist eine gute Wahl.", arabic: "هذا اختيار جيد." },
      { german: "Ich wähle das.", arabic: "أختار ذلك." },
      { german: "Alles passt.", arabic: "كل شيء مناسب." }
    ]
  },
  {
    id: 443,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Politik",
    arabic: "السياسة",
    sentences: [
      { german: "Wir sprechen ruhig.", arabic: "نتحدث بهدوء." },
      { german: "Respekt ist wichtig.", arabic: "الاحترام مهم." },
      { german: "Das ist klar.", arabic: "هذا واضح." }
    ]
  },
  {
    id: 444,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Demokratie",
    arabic: "الديمقراطية",
    sentences: [
      { german: "Freiheit ist wichtig.", arabic: "الحرية مهمة." },
      { german: "Alle sprechen mit.", arabic: "الجميع يشارك." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 445,
    categoryNum: 19,
    categoryTitle: "مفردات إضافية شائعة بأداة (die)",
    german: "die Gemeinschaft",
    arabic: "المجتمع / الجماعة",
    sentences: [
      { german: "Wir helfen uns.", arabic: "نحن نساعد بعضنا." },
      { german: "Das ist schön.", arabic: "هذا جميل." },
      { german: "Wir sind zusammen.", arabic: "نحن معًا." }
    ]
  },

  // الفئة 20: كلمات إضافية متنوعة بأداة die
  {
    id: 446,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Ausrüstung",
    arabic: "المعدات / التجهيزات",
    sentences: [
      { german: "Die Ausrüstung ist neu.", arabic: "المعدات جديدة." },
      { german: "Wir prüfen alles.", arabic: "نفحص كل شيء." },
      { german: "Alles ist bereit.", arabic: "كل شيء جاهز." }
    ]
  },
  {
    id: 447,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Kleidung",
    arabic: "الملابس",
    sentences: [
      { german: "Die Kleidung ist sauber.", arabic: "الملابس نظيفة." },
      { german: "Ich kaufe Kleidung.", arabic: "أشتري ملابس." },
      { german: "Sie passt gut.", arabic: "هي مناسبة جيدًا." }
    ]
  },
  {
    id: 448,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Mode",
    arabic: "الموضة",
    sentences: [
      { german: "Die Jacke ist modern.", arabic: "السترة عصرية." },
      { german: "Sie mag Mode.", arabic: "هي تحب الموضة." },
      { german: "Das sieht gut aus.", arabic: "هذا يبدو جيدًا." }
    ]
  },
  {
    id: 449,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Tasche",
    arabic: "حقيبة اليد / الكيس",
    sentences: [
      { german: "Die Tasche ist klein.", arabic: "الحقيبة صغيرة." },
      { german: "Ich trage sie.", arabic: "أنا أحملها." },
      { german: "Sie ist schwarz.", arabic: "هي سوداء." }
    ]
  },
  {
    id: 450,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Geldbörse",
    arabic: "المحفظة",
    sentences: [
      { german: "Die Geldbörse ist hier.", arabic: "المحفظة هنا." },
      { german: "Ich habe Geld drin.", arabic: "معي نقود بداخلها." },
      { german: "Sie ist klein.", arabic: "هي صغيرة." }
    ]
  },
  {
    id: 451,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Brieftasche",
    arabic: "محفظة النقود والبطاقات",
    sentences: [
      { german: "Ich nehme sie mit.", arabic: "آخذها معي." },
      { german: "Die Karte ist drin.", arabic: "البطاقة بداخلها." },
      { german: "Alles ist sicher.", arabic: "كل شيء آمن." }
    ]
  },
  {
    id: 452,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Uhrzeit",
    arabic: "الوقت / الساعة",
    sentences: [
      { german: "Wie spät ist es?", arabic: "كم الساعة؟" },
      { german: "Es ist zehn Uhr.", arabic: "الساعة العاشرة." },
      { german: "Ich bin pünktlich.", arabic: "أنا في الموعد." }
    ]
  },
  {
    id: 453,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Armbanduhr",
    arabic: "ساعة اليد",
    sentences: [
      { german: "Die Uhr ist neu.", arabic: "الساعة جديدة." },
      { german: "Ich sehe die Uhr.", arabic: "أرى الساعة." },
      { german: "Sie läuft gut.", arabic: "هي تعمل جيدًا." }
    ]
  },
  {
    id: 454,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Wanduhr",
    arabic: "ساعة الحائط",
    sentences: [
      { german: "Die Uhr hängt hier.", arabic: "الساعة معلقة هنا." },
      { german: "Sie ist groß.", arabic: "هي كبيرة." },
      { german: "Ich sehe sie gut.", arabic: "أراها جيدًا." }
    ]
  },
  {
    id: 455,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Klingel",
    arabic: "الجرس",
    sentences: [
      { german: "Die Klingel ist laut.", arabic: "الجرس صوته عالٍ." },
      { german: "Jemand kommt.", arabic: "شخص ما يأتي." },
      { german: "Ich öffne die Tür.", arabic: "أفتح الباب." }
    ]
  },
  {
    id: 456,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Steckdose",
    arabic: "مقبس الكهرباء",
    sentences: [
      { german: "Das Kabel ist hier.", arabic: "الكابل هنا." },
      { german: "Ich lade das Handy.", arabic: "أشحن الهاتف." },
      { german: "Alles ist sicher.", arabic: "كل شيء آمن." }
    ]
  },
  {
    id: 457,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Waschmaschine",
    arabic: "الغسالة",
    sentences: [
      { german: "Die Maschine läuft.", arabic: "الغسالة تعمل." },
      { german: "Die Wäsche ist sauber.", arabic: "الغسيل نظيف." },
      { german: "Das ist praktisch.", arabic: "هذا عملي." }
    ]
  },
  {
    id: 458,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Spülmaschine",
    arabic: "غسالة الأطباق",
    sentences: [
      { german: "Die Teller sind sauber.", arabic: "الأطباق نظيفة." },
      { german: "Das spart Zeit.", arabic: "هذا يوفر الوقت." },
      { german: "Sie läuft leise.", arabic: "هي تعمل بهدوء." }
    ]
  },
  {
    id: 459,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Mikrowelle",
    arabic: "الميكروويف",
    sentences: [
      { german: "Das Essen ist warm.", arabic: "الطعام دافئ." },
      { german: "Es geht schnell.", arabic: "الأمر سريع." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 460,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Kaffeemaschine",
    arabic: "ماكينة القهوة",
    sentences: [
      { german: "Der Kaffee ist heiß.", arabic: "القهوة ساخنة." },
      { german: "Ich trinke Kaffee.", arabic: "أشرب قهوة." },
      { german: "Er schmeckt gut.", arabic: "طعمها جيد." }
    ]
  },
  {
    id: 461,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Teekanne",
    arabic: "إبريق الشاي",
    sentences: [
      { german: "Der Tee ist warm.", arabic: "الشاي دافئ." },
      { german: "Wir trinken Tee.", arabic: "نشرب الشاي." },
      { german: "Das ist gemütlich.", arabic: "هذا مريح." }
    ]
  },
  {
    id: 462,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Serviette",
    arabic: "المنديل الورقي / الفوطة",
    sentences: [
      { german: "Die Serviette liegt hier.", arabic: "المنديل هنا." },
      { german: "Der Tisch ist sauber.", arabic: "الطاولة نظيفة." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },
  {
    id: 463,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Kerze",
    arabic: "شمعة",
    sentences: [
      { german: "Die Kerze ist klein.", arabic: "الشمعة صغيرة." },
      { german: "Das Licht ist schön.", arabic: "النور جميل." },
      { german: "Es ist ruhig.", arabic: "الجو هادئ." }
    ]
  },
  {
    id: 464,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Blume",
    arabic: "زهرة",
    sentences: [
      { german: "Die Blume ist gelb.", arabic: "الزهرة صفراء." },
      { german: "Sie steht hier.", arabic: "هي هنا." },
      { german: "Sie ist schön.", arabic: "هي جميلة." }
    ]
  },
  {
    id: 465,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Pflanze",
    arabic: "نبتة",
    sentences: [
      { german: "Die Pflanze ist klein.", arabic: "النبتة صغيرة." },
      { german: "Sie braucht Wasser.", arabic: "هو يحتاج ماءً." },
      { german: "Sie ist grün.", arabic: "هو أخضر." }
    ]
  },
  {
    id: 466,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Frucht",
    arabic: "الثمرة / الفاكهة",
    sentences: [
      { german: "Die Frucht ist süß.", arabic: "الثمرة حلوة." },
      { german: "Sie ist gesund.", arabic: "هي صحية." },
      { german: "Wir essen Obst.", arabic: "نأكل فاكهة." }
    ]
  },
  {
    id: 467,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Wurzel",
    arabic: "الجذر",
    sentences: [
      { german: "Der Baum ist groß.", arabic: "الشجرة كبيرة." },
      { german: "Die Natur ist stark.", arabic: "الطبيعة قوية." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 468,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Rinde",
    arabic: "اللحاء / القشرة الخشبية",
    sentences: [
      { german: "Der Baum ist alt.", arabic: "الشجرة قديمة." },
      { german: "Wir gehen im Wald.", arabic: "نحن نمشي في الغابة." },
      { german: "Die Luft ist gut.", arabic: "الهواء جيد." }
    ]
  },
  {
    id: 469,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Saat",
    arabic: "البذور / الزراعة",
    sentences: [
      { german: "Im Frühling säen wir.", arabic: "في الربيع نزرع." },
      { german: "Die Sonne hilft.", arabic: "الشمس تساعد." },
      { german: "Alles wächst.", arabic: "كل شيء ينمو." }
    ]
  },
  {
    id: 470,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Ernte",
    arabic: "الحصاد",
    sentences: [
      { german: "Das Obst ist reif.", arabic: "الفاكهة ناضجة." },
      { german: "Wir sind froh.", arabic: "نحن سعداء." },
      { german: "Es schmeckt gut.", arabic: "طعمه جيد." }
    ]
  },
  {
    id: 471,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Weintraube",
    arabic: "عنقود العنب / العنب",
    sentences: [
      { german: "Die Trauben sind süß.", arabic: "العنب حلو." },
      { german: "Ich esse Trauben.", arabic: "آكل عنبًا." },
      { german: "Sie sind frisch.", arabic: "هو طازج." }
    ]
  },
  {
    id: 472,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Apfelsine",
    arabic: "البرتقالة (تسمية إقليمية)",
    sentences: [
      { german: "Sie ist rund.", arabic: "هي مستديرة." },
      { german: "Sie schmeckt gut.", arabic: "طعمها جيد." },
      { german: "Ich esse sie.", arabic: "آكلها." }
    ]
  },
  {
    id: 473,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Limette",
    arabic: "الليمون الأخضر",
    sentences: [
      { german: "Sie ist grün.", arabic: "هي خضراء." },
      { german: "Sie ist sauer.", arabic: "هي حامضة." },
      { german: "Das passt gut.", arabic: "هذا مناسب جيدًا." }
    ]
  },
  {
    id: 474,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Mandarine",
    arabic: "اليوسفي",
    sentences: [
      { german: "Sie ist klein.", arabic: "هي صغيرة." },
      { german: "Sie ist süß.", arabic: "هي حلوة." },
      { german: "Ich mag sie.", arabic: "أحبها." }
    ]
  },
  {
    id: 475,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Grapefruit",
    arabic: "الجريب فروت",
    sentences: [
      { german: "Wir kaufen Obst.", arabic: "نشتري فاكهة." },
      { german: "Es ist frisch.", arabic: "هذا طازج." },
      { german: "Das ist gesund.", arabic: "هذا صحي." }
    ]
  },
  {
    id: 476,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Avocado",
    arabic: "الأفوكادو",
    sentences: [
      { german: "Sie ist grün.", arabic: "هي خضراء." },
      { german: "Sie ist weich.", arabic: "هي طرية." },
      { german: "Wir essen sie.", arabic: "نأكلها." }
    ]
  },
  {
    id: 477,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Zwiebelsuppe",
    arabic: "حساء البصل",
    sentences: [
      { german: "Die Suppe ist warm.", arabic: "الحساء دافئ." },
      { german: "Sie schmeckt gut.", arabic: "طعمه جيد." },
      { german: "Wir essen sie.", arabic: "نأكله." }
    ]
  },
  {
    id: 478,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Tomatensuppe",
    arabic: "حساء الطماطم",
    sentences: [
      { german: "Die Suppe ist rot.", arabic: "الحساء أحمر." },
      { german: "Sie ist warm.", arabic: "هو دافئ." },
      { german: "Ich mag Suppe.", arabic: "أحب الحساء." }
    ]
  },
  {
    id: 479,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Gemüsesuppe",
    arabic: "حساء الخضروات",
    sentences: [
      { german: "Die Suppe ist gesund.", arabic: "الحساء صحي." },
      { german: "Wir kochen Suppe.", arabic: "نطبخ حساءً." },
      { german: "Sie schmeckt gut.", arabic: "طعمه جيد." }
    ]
  },
  {
    id: 480,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Hühnersuppe",
    arabic: "حساء الدجاج",
    sentences: [
      { german: "Die Suppe ist warm.", arabic: "الحساء دافئ." },
      { german: "Das ist gut.", arabic: "هذا جيد." },
      { german: "Wir essen gern.", arabic: "نحن نحب الأكل." }
    ]
  },
  {
    id: 481,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Fleischwurst",
    arabic: "نقانق اللحم",
    sentences: [
      { german: "Wir kaufen Wurst.", arabic: "نشتري نقانق." },
      { german: "Sie schmeckt gut.", arabic: "طعمها جيد." },
      { german: "Das Brot ist frisch.", arabic: "الخبز طازج." }
    ]
  },
  {
    id: 482,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Bratwurst",
    arabic: "نقانق مشوية / مقلية",
    sentences: [
      { german: "Sie ist warm.", arabic: "هي دافئة." },
      { german: "Wir essen sie.", arabic: "نأكلها." },
      { german: "Das schmeckt gut.", arabic: "هذا لذيذ." }
    ]
  },
  {
    id: 483,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Schokoladentorte",
    arabic: "تورتة الشوكولاتة",
    sentences: [
      { german: "Sie ist süß.", arabic: "هي حلوة." },
      { german: "Sie ist lecker.", arabic: "هي لذيذة." },
      { german: "Wir feiern heute.", arabic: "نحن نحتفل اليوم." }
    ]
  },
  {
    id: 484,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Erdbeertorte",
    arabic: "تورتة الفراولة",
    sentences: [
      { german: "Sie sieht schön aus.", arabic: "هي تبدو جميلة." },
      { german: "Sie schmeckt gut.", arabic: "طعمها جيد." },
      { german: "Ich mag sie.", arabic: "أحبها." }
    ]
  },
  {
    id: 485,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Apfeltorte",
    arabic: "تورتة التفاح",
    sentences: [
      { german: "Sie ist warm.", arabic: "هي دافئة." },
      { german: "Der Kaffee ist da.", arabic: "القهوة جاهزة." },
      { german: "Das schmeckt gut.", arabic: "هذا لذيذ." }
    ]
  },
  {
    id: 486,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Milchstraße",
    arabic: "مجرة درب التبانة",
    sentences: [
      { german: "Die Nacht ist klar.", arabic: "الليل صافٍ." },
      { german: "Wir sehen Sterne.", arabic: "نحن نرى نجومًا." },
      { german: "Es ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 487,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Sternschnuppe",
    arabic: "الشهاب",
    sentences: [
      { german: "Ich sehe den Himmel.", arabic: "أنظر إلى السماء." },
      { german: "Es ist dunkel.", arabic: "الجو مظلم." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 488,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Sonnebrille",
    arabic: "نظارة شمسية",
    sentences: [
      { german: "Die Sonne scheint.", arabic: "الشمس مشرقة." },
      { german: "Ich trage sie.", arabic: "أرتديها." },
      { german: "Sie ist schwarz.", arabic: "هي سوداء." }
    ]
  },
  {
    id: 489,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Regenjacke",
    arabic: "سترة المطر",
    sentences: [
      { german: "Es regnet heute.", arabic: "تمطر اليوم." },
      { german: "Ich trage die Jacke.", arabic: "أرتدي السترة." },
      { german: "Sie ist trocken.", arabic: "هي جافة." }
    ]
  },
  {
    id: 490,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Winterjacke",
    arabic: "سترة الشتاء",
    sentences: [
      { german: "Es ist kalt.", arabic: "الجو بارد." },
      { german: "Sie ist warm.", arabic: "هي دافئة." },
      { german: "Ich ziehe sie an.", arabic: "أرتديها." }
    ]
  },
  {
    id: 491,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Sporttasche",
    arabic: "حقيبة الرياضة",
    sentences: [
      { german: "Ich gehe zum Sport.", arabic: "أذهب للرياضة." },
      { german: "Die Tasche ist hier.", arabic: "الحقيبة هنا." },
      { german: "Ich bin bereit.", arabic: "أنا مستعد." }
    ]
  },
  {
    id: 492,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Schultasche",
    arabic: "الحقيبة المدرسية",
    sentences: [
      { german: "Die Bücher sind drin.", arabic: "الكتب بداخلها." },
      { german: "Sie geht zur Schule.", arabic: "هي تذهب للمدرسة." },
      { german: "Sie ist neu.", arabic: "هي جديدة." }
    ]
  },
  {
    id: 493,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Reisetasche",
    arabic: "حقيبة السفر",
    sentences: [
      { german: "Wir reisen bald.", arabic: "نسافر قريبًا." },
      { german: "Die Tasche ist groß.", arabic: "الحقيبة كبيرة." },
      { german: "Alles ist fertig.", arabic: "كل شيء جاهز." }
    ]
  },
  {
    id: 494,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Handtasche",
    arabic: "حقيبة اليد",
    sentences: [
      { german: "Sie ist klein.", arabic: "هي صغيرة." },
      { german: "Sie liegt hier.", arabic: "هي هنا." },
      { german: "Sie ist schön.", arabic: "هي جميلة." }
    ]
  },
  {
    id: 495,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Zeitung",
    arabic: "صحيفة يومية",
    sentences: [
      { german: "Ich lese morgens.", arabic: "أقرأ في الصباح." },
      { german: "Die Zeitung ist da.", arabic: "الصحيفة موجودة." },
      { german: "Das ist interessant.", arabic: "هذا ممتع." }
    ]
  },
  {
    id: 496,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Zeitschrift",
    arabic: "المجلة",
    sentences: [
      { german: "Die Zeitschrift ist bunt.", arabic: "المجلة ملونة." },
      { german: "Ich lese gern.", arabic: "أحب القراءة." },
      { german: "Sie liegt hier.", arabic: "هي هنا." }
    ]
  },
  {
    id: 497,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Broschüre",
    arabic: "الكتيب التعريفي",
    sentences: [
      { german: "Hier ist Info.", arabic: "هنا توجد معلومات." },
      { german: "Der Text ist kurz.", arabic: "النص قصير." },
      { german: "Das ist klar.", arabic: "هذا واضح." }
    ]
  },
  {
    id: 498,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Werbung",
    arabic: "الإعلان / الدعاية",
    sentences: [
      { german: "Das Angebot ist gut.", arabic: "العرض جيد." },
      { german: "Wir sehen das.", arabic: "نحن نرى ذلك." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 499,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Anzeige",
    arabic: "الإعلان المبسط",
    sentences: [
      { german: "Ich lese die Anzeige.", arabic: "أقرأ الإعلان." },
      { german: "Der Text ist klar.", arabic: "النص واضح." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 500,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Postkarte",
    arabic: "البطاقة البريدية",
    sentences: [
      { german: "Ich schreibe eine Karte.", arabic: "أكتب بطاقة." },
      { german: "Das Bild ist schön.", arabic: "الصورة جميلة." },
      { german: "Ich schicke sie ab.", arabic: "أرسلها." }
    ]
  },
  {
    id: 501,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Briefmarke",
    arabic: "طابع البريد",
    sentences: [
      { german: "Der Brief ist fertig.", arabic: "الخطاب جاهز." },
      { german: "Wir gehen zur Post.", arabic: "نذهب إلى البريد." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 502,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Fahrplan",
    arabic: "جدول المواعيد (مرتبط بـ die Fahrplanänderung)",
    sentences: [
      { german: "Der Zug kommt bald.", arabic: "القطار يأتي قريبًا." },
      { german: "Wir prüfen die Zeit.", arabic: "نفحص الوقت." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 503,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Fahrplanänderung",
    arabic: "تغيير جدول المواعيد",
    sentences: [
      { german: "Wir hören die Info.", arabic: "نسمع المعلومة." },
      { german: "Wir sind flexibel.", arabic: "نحن مرنون." },
      { german: "Alles wird gut.", arabic: "كل شيء سيكون جيدًا." }
    ]
  },
  {
    id: 504,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Verbindung",
    arabic: "خط المواصلات",
    sentences: [
      { german: "Der Bus fährt gut.", arabic: "الحافلة تسير جيدًا." },
      { german: "Wir kommen an.", arabic: "نحن نصل." },
      { german: "Das ist super.", arabic: "هذا ممتاز." }
    ]
  },
  {
    id: 505,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Autobahn",
    arabic: "الطريق السريع",
    sentences: [
      { german: "Das Auto fährt schnell.", arabic: "السيارة تسير بسرعة." },
      { german: "Die Straße ist lang.", arabic: "الطريق طويل." },
      { german: "Gute Fahrt!", arabic: "رحلة موفقة!" }
    ]
  },
  {
    id: 506,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Landstraße",
    arabic: "الطريق الريفي / البري",
    sentences: [
      { german: "Die Natur ist grün.", arabic: "الطبيعة خضراء." },
      { german: "Wir fahren ruhig.", arabic: "نسير بهدوء." },
      { german: "Es ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 507,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Fußgängerzone",
    arabic: "منطقة المشاة",
    sentences: [
      { german: "Hier gibt es keine Autos.", arabic: "هنا لا توجد سيارات." },
      { german: "Wir gehen zu Fuß.", arabic: "نحن نمشي." },
      { german: "Es ist ruhig hier.", arabic: "الجو هادئ هنا." }
    ]
  },
  {
    id: 508,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Altstadt",
    arabic: "المدينة القديمة",
    sentences: [
      { german: "Die Häuser sind alt.", arabic: "المنازل قديمة." },
      { german: "Es ist sehr schön.", arabic: "هذا جميل جدًا." },
      { german: "Wir machen Fotos.", arabic: "نحن نلتقط صورًا." }
    ]
  },
  {
    id: 509,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Innenstadt",
    arabic: "وسط المدينة",
    sentences: [
      { german: "Hier sind viele Läden.", arabic: "هنا متاجر كثيرة." },
      { german: "Wir gehen einkaufen.", arabic: "نذهب للتسوق." },
      { german: "Es ist lebendig.", arabic: "المكان حيوي." }
    ]
  },
  {
    id: 510,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Vorstadt",
    arabic: "الضاحية",
    sentences: [
      { german: "Hier ist es ruhig.", arabic: "هنا الجو هادئ." },
      { german: "Wir wohnen hier.", arabic: "نحن نسكن هنا." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 511,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Gegend",
    arabic: "المنطقة / النواحي",
    sentences: [
      { german: "Die Gegend ist grün.", arabic: "المنطقة خضراء." },
      { german: "Wir gehen spazieren.", arabic: "نحن نتمشى." },
      { german: "Es ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 512,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Richtung",
    arabic: "وجهة السير",
    sentences: [
      { german: "Wir gehen geradeaus.", arabic: "نسير للأمام." },
      { german: "Der Weg ist klar.", arabic: "الطريق واضح." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 513,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Linke",
    arabic: "الجهة اليسرى",
    sentences: [
      { german: "Links ist der Park.", arabic: "على اليسار الحديقة." },
      { german: "Wir gehen links.", arabic: "نحن نذهب يسارًا." },
      { german: "Das ist nah.", arabic: "هذا قريب." }
    ]
  },
  {
    id: 514,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Rechte",
    arabic: "الجهة اليمنى",
    sentences: [
      { german: "Rechts ist der Bus.", arabic: "على اليمين الحافلة." },
      { german: "Wir gehen rechts.", arabic: "نحن نذهب يمينًا." },
      { german: "Das ist klar.", arabic: "هذا واضح." }
    ]
  },
  {
    id: 515,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Mitteilung",
    arabic: "الإبلاغ / الإفادة",
    sentences: [
      { german: "Ich habe eine Info.", arabic: "لدي معلومة." },
      { german: "Der Text ist kurz.", arabic: "النص قصير." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 516,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Erlaubnis",
    arabic: "الإذن / السماح",
    sentences: [
      { german: "Wir fragen kurz.", arabic: "نسأل سريعًا." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },
  {
    id: 517,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Genehmigung",
    arabic: "التصريح / الموافقة الرسمية",
    sentences: [
      { german: "Das Dokument ist da.", arabic: "المستند موجود." },
      { german: "Wir prüfen das.", arabic: "نحن نفحص ذلك." },
      { german: "Alles passt.", arabic: "كل شيء مناسب." }
    ]
  },
  {
    id: 518,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Versicherung",
    arabic: "التأمين",
    sentences: [
      { german: "Das ist wichtig.", arabic: "هذا مهم." },
      { german: "Wir prüfen alles.", arabic: "نفحص كل شيء." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 519,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Krankenversicherung",
    arabic: "التأمين الصحي",
    sentences: [
      { german: "Gesundheit ist wichtig.", arabic: "الصحة مهمة." },
      { german: "Die Karte ist hier.", arabic: "البطاقة هنا." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 520,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Steuer",
    arabic: "الضريبة",
    sentences: [
      { german: "Das ist ein Thema.", arabic: "هذا موضوع." },
      { german: "Wir rechnen das.", arabic: "نحن نحسب ذلك." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 521,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Rente",
    arabic: "المعاش التقاعدي",
    sentences: [
      { german: "Der Opa ist ruhig.", arabic: "الجد هادئ." },
      { german: "Er hat Zeit.", arabic: "لديه وقت." },
      { german: "Das ist schön.", arabic: "هذا جميل." }
    ]
  },
  {
    id: 522,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Bewerbung",
    arabic: "طلب التقدم للوظيفة",
    sentences: [
      { german: "Ich schreibe Bewerbung.", arabic: "أكتب طلب توظيف." },
      { german: "Der Text ist gut.", arabic: "النص جيد." },
      { german: "Ich bin bereit.", arabic: "أنا مستعد." }
    ]
  },
  {
    id: 523,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Ausbildung",
    arabic: "التدريب المهني / التأهيل",
    sentences: [
      { german: "Ich lerne gern.", arabic: "أحب التعلم." },
      { german: "Die Arbeit hilft.", arabic: "العمل يساعد." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 524,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Stelle",
    arabic: "الوظيفة / المكان",
    sentences: [
      { german: "Der Job ist gut.", arabic: "الوظيفة جيدة." },
      { german: "Ich arbeite gern.", arabic: "أحب العمل." },
      { german: "Alles passt.", arabic: "كل شيء مناسب." }
    ]
  },
  {
    id: 525,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Abteilung",
    arabic: "القسم الإداري أو المهني",
    sentences: [
      { german: "Die Firma ist groß.", arabic: "الشركة كبيرة." },
      { german: "Wir arbeiten hier.", arabic: "نحن نعمل هنا." },
      { german: "Das Team ist nett.", arabic: "الفريق لطيف." }
    ]
  },
  {
    id: 526,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Leitung",
    arabic: "الإدارة / القيادة",
    sentences: [
      { german: "Der Plan ist klar.", arabic: "الخطة واضحة." },
      { german: "Wir arbeiten gut.", arabic: "نحن نعمل جيدًا." },
      { german: "Alles läuft.", arabic: "كل شيء يسير." }
    ]
  },
  {
    id: 527,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Besprechung",
    arabic: "الاجتماع / المداولة",
    sentences: [
      { german: "Das Treffen beginnt.", arabic: "الاجتماع يبدأ." },
      { german: "Wir hören zu.", arabic: "نحن نستمع." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." }
    ]
  },
  {
    id: 528,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Konferenz",
    arabic: "المؤتمر",
    sentences: [
      { german: "Viele Menschen kommen.", arabic: "ناس كثيرون يأتون." },
      { german: "Wir lernen viel.", arabic: "نتعلم كثيرًا." },
      { german: "Das ist interessant.", arabic: "هذا ممتع." }
    ]
  },
  {
    id: 529,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Präsentation",
    arabic: "العرض التقديمي",
    sentences: [
      { german: "Ich zeige den Plan.", arabic: "أعرض الخطة." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },
  {
    id: 530,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Idee",
    arabic: "فكرة جديدة",
    sentences: [
      { german: "Das ist eine gute Idee.", arabic: "هذه فكرة جيدة." },
      { german: "Wir probieren das.", arabic: "نجرب ذلك." },
      { german: "Das macht Spaß.", arabic: "هذا ممتع." }
    ]
  },
  {
    id: 531,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Lösung",
    arabic: "حل عملي",
    sentences: [
      { german: "Wir haben eine Lösung.", arabic: "لدينا حل." },
      { german: "Das ist einfach.", arabic: "هذا بسيط." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 532,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Chance",
    arabic: "الفرصة",
    sentences: [
      { german: "Das ist eine Chance.", arabic: "هذه فرصة." },
      { german: "Wir lernen gern.", arabic: "نحب التعلم." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 533,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Gefahr",
    arabic: "الخطر",
    sentences: [
      { german: "Wir sind vorsichtig.", arabic: "نحن حذرون." },
      { german: "Alles ist sicher.", arabic: "كل شيء آمن." },
      { german: "Wir passen auf.", arabic: "نحن ننتبه." }
    ]
  },
  {
    id: 534,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Rettung",
    arabic: "الإنقاذ",
    sentences: [
      { german: "Hilfe kommt schnell.", arabic: "المساعدة تأتي بسرعة." },
      { german: "Wir helfen uns.", arabic: "نحن نساعد بعضنا." },
      { german: "Alles wird gut.", arabic: "كل شيء سيكون جيدًا." }
    ]
  },
  {
    id: 535,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Hilfeleistung",
    arabic: "تقديم المساعدة",
    sentences: [
      { german: "Wir helfen gern.", arabic: "نحن نساعد بسرور." },
      { german: "Das ist wichtig.", arabic: "هذا مهم." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },
  {
    id: 536,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Pflege",
    arabic: "الرعاية / العناية",
    sentences: [
      { german: "Wir helfen Patienten.", arabic: "نساعد المرضى." },
      { german: "Das ist wichtig.", arabic: "هذا مهم." },
      { german: "Wir sind nett.", arabic: "نحن لطفاء." }
    ]
  },
  {
    id: 537,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Altenpflege",
    arabic: "رعاية كبار السن",
    sentences: [
      { german: "Wir helfen gern.", arabic: "نحن نساعد بسرور." },
      { german: "Geduld ist wichtig.", arabic: "الصبر مهم." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 538,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Krankenpflege",
    arabic: "التمريض / رعاية المرضى",
    sentences: [
      { german: "Die Arbeit ist wichtig.", arabic: "العمل مهم." },
      { german: "Wir helfen jeden Tag.", arabic: "نساعد كل يوم." },
      { german: "Das Team hilft.", arabic: "الفريق يساعد." }
    ]
  },
  {
    id: 539,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Station",
    arabic: "جناح المستشفى / القسم الطبي",
    sentences: [
      { german: "Das Zimmer ist ruhig.", arabic: "الغرفة هادئة." },
      { german: "Wir arbeiten hier.", arabic: "نحن نعمل هنا." },
      { german: "Alles ist sauber.", arabic: "كل شيء نظيف." }
    ]
  },
  {
    id: 540,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Notaufnahme",
    arabic: "قسم الطوارئ",
    sentences: [
      { german: "Hilfe ist schnell da.", arabic: "المساعدة هناك بسرعة." },
      { german: "Das Team ist bereit.", arabic: "الفريق جاهز." },
      { german: "Das ist wichtig.", arabic: "هذا مهم." }
    ]
  },
  {
    id: 541,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Untersuchung",
    arabic: "الفحص الطبي",
    sentences: [
      { german: "Die Ärztin prüft.", arabic: "الطبيبة تفحص." },
      { german: "Alles ist ruhig.", arabic: "كل شيء هادئ." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 542,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Diagnose",
    arabic: "التشخيص الطبي",
    sentences: [
      { german: "Der Arzt erklärt.", arabic: "الطبيب يشرح." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." },
      { german: "Wir helfen gern.", arabic: "نحن نساعد بسرور." }
    ]
  },
  {
    id: 543,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Therapie",
    arabic: "العلاج / الجلسة العلاجية",
    sentences: [
      { german: "Das hilft gut.", arabic: "هذا يساعد جيدًا." },
      { german: "Wir üben ruhig.", arabic: "نتدرب بهدوء." },
      { german: "Alles wird gut.", arabic: "كل شيء سيكون جيدًا." }
    ]
  },
  {
    id: 544,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Genesung",
    arabic: "الشفاء / التعافي",
    sentences: [
      { german: "Gute Besserung!", arabic: "أتمنى لك الشفاء العاجل!" },
      { german: "Ruhe hilft.", arabic: "الراحة تساعد." },
      { german: "Alles wird gut.", arabic: "كل شيء سيكون جيدًا." }
    ]
  },
  {
    id: 545,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Praxisgebühr",
    arabic: "رسوم العيادة",
    sentences: [
      { german: "Wir fragen kurz.", arabic: "نسأل سريعًا." },
      { german: "Alles ist klar.", arabic: "كل شيء واضح." },
      { german: "Danke schön.", arabic: "شكرًا جزيلًا." }
    ]
  },
  {
    id: 546,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Apotheke",
    arabic: "صيدلية الحي",
    sentences: [
      { german: "Sie ist offen.", arabic: "هي مفتوحة." },
      { german: "Ich kaufe Tee.", arabic: "أشتري شايًا." },
      { german: "Das ist nah.", arabic: "هذا قريب." }
    ]
  },
  {
    id: 547,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Gesundheit",
    arabic: "صحة الإنسان",
    sentences: [
      { german: "Gesundheit ist wichtig.", arabic: "الصحة مهمة." },
      { german: "Wir schlafen gut.", arabic: "نحن ننام جيدًا." },
      { german: "Das ist gut.", arabic: "هذا جيد." }
    ]
  },
  {
    id: 548,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Lebensfreude",
    arabic: "بهجة الحياة",
    sentences: [
      { german: "Wir lachen gern.", arabic: "نحن نحب الضحك." },
      { german: "Das ist schön.", arabic: "هذا جميل." },
      { german: "Alles ist gut.", arabic: "كل شيء جيد." }
    ]
  },
  {
    id: 549,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Zuversicht",
    arabic: "الثقة والتفاؤل",
    sentences: [
      { german: "Wir sind optimistisch.", arabic: "نحن متفائلون." },
      { german: "Alles wird gut.", arabic: "كل شيء سيكون جيدًا." },
      { german: "Wir lernen gern.", arabic: "نحب التعلم." }
    ]
  },
  {
    id: 550,
    categoryNum: 20,
    categoryTitle: "كلمات إضافية متنوعة بأداة (die)",
    german: "die Erfolgswelle",
    arabic: "موجة النجاح",
    sentences: [
      { german: "Wir lernen fleißig.", arabic: "نتعلم بجد." },
      { german: "Das ist super.", arabic: "هذا ممتاز." },
      { german: "Viel Erfolg!", arabic: "بالتوفيق!" }
    ]
  }
];

export default function DieWordsPage({ wordsData = defaultDieWords }) {
  const [searchTerm, setSearchTerm] = useState("");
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
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredDieWord = (germanStr) => {
    const parts = germanStr.split(" ");
    if (parts.length > 0 && parts[0].toLowerCase() === "die") {
      return (
        <span>
          <span style={{ color: "#ec4899", fontWeight: "bold" }}>{parts[0]}</span>{" "}
          {parts.slice(1).join(" ")}
        </span>
      );
    }
    return germanStr;
  };

  const renderColoredSentence = (sentenceStr) => {
    return sentenceStr.split(" ").map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()]/g, "").toLowerCase();
      if (clean === "die") {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: "#ec4899", fontWeight: "bold" }}>{word}</span>{" "}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = wordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let lastCategoryNum = null;

  return (
    <div
      style={{
        width: "100%",
        padding: "15px 0 40px 0",
        color: "inherit",
        background: "transparent",
        boxSizing: "border-box"
      }}
    >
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
          color: #ec4899;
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
          border-color: #ec4899;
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
          border: 1px solid rgba(236, 72, 153, 0.45);
          background: transparent;
          display: flex;
          align-items: flex-start;
          gap: 6px;
          box-sizing: border-box;
        }
        .sentence-arabic {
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
          flex: 1;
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die)</h1>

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
                  <div className="german-word">{renderColoredDieWord(item.german)}</div>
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
                  className={`toggle-sentences-btn ${isOpen ? "hide-btn" : "show-btn"}`}
                >
                  {isOpen ? "إخفاء الجمل" : "إظهار الجمل"}
                </button>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}