import React, { useState } from "react";

const dasWordsData = [
  // الفئة 1: الألوان
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Rot",
    arabic: "اللون الأحمر",
    sentences: [
      { german: "Das Rot ist schön.", arabic: "اللون الأحمر جميل." },
      { german: "Ich mag das Rot.", arabic: "أنا أحب اللون الأحمر." }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Blau",
    arabic: "اللون الأزرق",
    sentences: [
      { german: "Das Blau ist hell.", arabic: "اللون الأزرق فاتح." },
      { german: "Sie mag das Blau.", arabic: "هي تحب اللون الأزرق." }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Gelb",
    arabic: "اللون الأصفر",
    sentences: [
      { german: "Das Gelb ist sehr hell.", arabic: "اللون الأصفر فاتح جداً." },
      { german: "Er mag das Gelb.", arabic: "هو يحب اللون الأصفر." }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Weiß",
    arabic: "اللون الأبيض",
    sentences: [
      { german: "Das Weiß ist sauber.", arabic: "اللون الأبيض نظيف." },
      { german: "Wir mögen das Weiß.", arabic: "نحن نحب اللون الأبيض." }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Schwarz",
    arabic: "اللون الأسود",
    sentences: [
      { german: "Das Schwarz ist dunkel.", arabic: "اللون الأسود داكن." },
      { german: "Ich trage gern das Schwarz.", arabic: "أحب ارتداء اللون الأسود." }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Grün",
    arabic: "اللون الأخضر",
    sentences: [
      { german: "Das Grün ist frisch.", arabic: "اللون الأخضر منعش." },
      { german: "Das Kind mag das Grün.", arabic: "الطفل يحب اللون الأخضر." }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Grau",
    arabic: "اللون الرمادي",
    sentences: [
      { german: "Das Grau ist ruhig.", arabic: "اللون الرمادي هادئ." },
      { german: "Das Zimmer hat das Grau.", arabic: "الغرفة لها اللون الرمادي." }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Braun",
    arabic: "اللون البني",
    sentences: [
      { german: "Das Braun ist warm.", arabic: "اللون البني دافئ." },
      { german: "Ich sehe das Braun.", arabic: "أرى اللون البني." }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Orange",
    arabic: "اللون البرتقالي",
    sentences: [
      { german: "Das Orange ist fröhlich.", arabic: "اللون البرتقالي مبهج." },
      { german: "Sie findet das Orange gut.", arabic: "هي تجد اللون البرتقالي جيداً." }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Rosa",
    arabic: "اللون الوردي",
    sentences: [
      { german: "Das Rosa ist weich.", arabic: "اللون الوردي ناعم." },
      { german: "Das Mädchen mag das Rosa.", arabic: "الفتاة تحب اللون الوردي." }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Lila",
    arabic: "اللون البنفسجي",
    sentences: [
      { german: "Das Lila ist modern.", arabic: "اللون البنفسجي عصري." },
      { german: "Ich mag das Lila.", arabic: "أحب اللون البنفسجي." }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Violett",
    arabic: "اللون الأرجواني",
    sentences: [
      { german: "Das Violett sieht toll aus.", arabic: "اللون الأرجواني يبدو رائعاً." },
      { german: "Wir sehen das Violett.", arabic: "نحن نرى اللون الأرجواني." }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Türkis",
    arabic: "اللون الفيروزي",
    sentences: [
      { german: "Das Türkis ist wie das Meer.", arabic: "اللون الفيروزي مثل البحر." },
      { german: "Ich liebe das Türkis.", arabic: "أحب اللون الفيروزي." }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Gold",
    arabic: "اللون الذهبي",
    sentences: [
      { german: "Das Gold glänzt.", arabic: "اللون الذهبي يلمع." },
      { german: "Das Gold ist teuer.", arabic: "الذهب غالي." }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Silber",
    arabic: "اللون الفضي",
    sentences: [
      { german: "Das Silber ist schön.", arabic: "اللون الفضي جميل." },
      { german: "Das Silber glänzt auch.", arabic: "الفضة تلمع أيضاً." }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Beige",
    arabic: "اللون البيج",
    sentences: [
      { german: "Das Beige ist schlicht.", arabic: "اللون البيج بسيط." },
      { german: "Viele mögen das Beige.", arabic: "كثيرون يحبون اللون البيج." }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Hellblau",
    arabic: "اللون الأزرق الفاتح",
    sentences: [
      { german: "Das Hellblau ist freundlich.", arabic: "اللون الأزرق الفاتح ودود." },
      { german: "Ich nehme das Hellblau.", arabic: "سآخذ اللون الأزرق الفاتح." }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Dunkelblau",
    arabic: "اللون الأزرق الداكن",
    sentences: [
      { german: "Das Dunkelblau ist ernst.", arabic: "اللون الأزرق الداكن جاد." },
      { german: "Er trägt das Dunkelblau.", arabic: "هو يرتدي اللون الأزرق الداكن." }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Hellgrün",
    arabic: "اللون الأخضر الفاتح",
    sentences: [
      { german: "Das Hellgrün wirkt frisch.", arabic: "اللون الأخضر الفاتح يبدو منعشاً." },
      { german: "Sie mag das Hellgrün.", arabic: "هي تحب اللون الأخضر الفاتح." }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Dunkelgrün",
    arabic: "اللون الأخضر الداكن",
    sentences: [
      { german: "Das Dunkelgrün ist tief.", arabic: "اللون الأخضر الداكن عميق." },
      { german: "Der Wald hat das Dunkelgrün.", arabic: "الغابة لها اللون الأخضر الداكن." }
    ]
  },
  {
    id: 21,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Hellrot",
    arabic: "اللون الأحمر الفاتح",
    sentences: [
      { german: "Das Hellrot ist weich.", arabic: "اللون الأحمر الفاتح ناعم." },
      { german: "Ich sehe das Hellrot.", arabic: "أرى اللون الأحمر الفاتح." }
    ]
  },
  {
    id: 22,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Dunkelrot",
    arabic: "اللون الأحمر الداكن",
    sentences: [
      { german: "Das Dunkelrot ist stark.", arabic: "اللون الأحمر الداكن قوي." },
      { german: "Sie mag das Dunkelrot.", arabic: "هي تحب اللون الأحمر الداكن." }
    ]
  },
  {
    id: 23,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Hellgelb",
    arabic: "اللون الأصفر الفاتح",
    sentences: [
      { german: "Das Hellgelb ist freundlich.", arabic: "اللون الأصفر الفاتح لطيف." },
      { german: "Das Zimmer hat das Hellgelb.", arabic: "الغرفة لها اللون الأصفر الفاتح." }
    ]
  },
  {
    id: 24,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Dunkelgelb",
    arabic: "اللون الأصفر الداكن",
    sentences: [
      { german: "Das Dunkelgelb ist warm.", arabic: "اللون الأصفر الداكن دافئ." },
      { german: "Ich kenne das Dunkelgelb.", arabic: "أعرف اللون الأصفر الداكن." }
    ]
  },
  {
    id: 25,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Dunkelbraun",
    arabic: "اللون البني الداكن",
    sentences: [
      { german: "Das Dunkelbraun ist wie Kaffee.", arabic: "اللون البني الداكن مثل القهوة." },
      { german: "Er mag das Dunkelbraun.", arabic: "هو يحب اللون البني الداكن." }
    ]
  },
  {
    id: 26,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Hellbraun",
    arabic: "اللون البني الفاتح",
    sentences: [
      { german: "Das Hellbraun ist hell.", arabic: "اللون البني الفاتح فاتح." },
      { german: "Ich mag das Hellbraun.", arabic: "أحب اللون البني الفاتح." }
    ]
  },
  {
    id: 27,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Dunkelgrau",
    arabic: "اللون الرمادي الداكن",
    sentences: [
      { german: "Das Dunkelgrau ist ruhig.", arabic: "اللون الرمادي الداكن هادئ." },
      { german: "Wir sehen das Dunkelgrau.", arabic: "نحن نرى اللون الرمادي الداكن." }
    ]
  },
  {
    id: 28,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Hellgrau",
    arabic: "اللون الرمادي الفاتح",
    sentences: [
      { german: "Das Hellgrau passt gut.", arabic: "اللون الرمادي الفاتح مناسب." },
      { german: "Sie wählt das Hellgrau.", arabic: "هي تختار اللون الرمادي الفاتح." }
    ]
  },
  {
    id: 29,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Bordeaux",
    arabic: "اللون العنابي / النبيذي",
    sentences: [
      { german: "Das Bordeaux ist sehr schön.", arabic: "اللون العنابي جميل جداً." },
      { german: "Ich mag das Bordeaux.", arabic: "أحب اللون العنابي." }
    ]
  },
  {
    id: 30,
    categoryNum: 1,
    categoryTitle: "الألوان (أسماء الألوان)",
    german: "das Olive",
    arabic: "اللون الزيتوني",
    sentences: [
      { german: "Das Olive ist natürlich.", arabic: "اللون الزيتوني طبيعي." },
      { german: "Er trägt gern das Olive.", arabic: "هو يحب ارتداء اللون الزيتوني." }
    ]
  },

  // الفئة 2: الأفعال (في صورة أسماء)
  {
    id: 31,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Lesen",
    arabic: "القراءة",
    sentences: [
      { german: "Das Lesen macht Spaß.", arabic: "القراءة ممتعة." },
      { german: "Ich mag das Lesen am Abend.", arabic: "أحب القراءة في المساء." }
    ]
  },
  {
    id: 32,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Schreiben",
    arabic: "الكتابة",
    sentences: [
      { german: "Das Schreiben ist wichtig.", arabic: "الكتابة مهمة." },
      { german: "Sie übt das Schreiben.", arabic: "هي تتدرب على الكتابة." }
    ]
  },
  {
    id: 33,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Schlafen",
    arabic: "النوم",
    sentences: [
      { german: "Das Schlafen ist gesund.", arabic: "النوم صحي." },
      { german: "Ich brauche das Schlafen.", arabic: "أنا أحتاج إلى النوم." }
    ]
  },
  {
    id: 34,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Spielen",
    arabic: "اللعب",
    sentences: [
      { german: "Das Spielen macht Freude.", arabic: "اللعب يجلب الفرح." },
      { german: "Die Kinder lieben das Spielen.", arabic: "الأطفال يحبون اللعب." }
    ]
  },
  {
    id: 35,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Lernen",
    arabic: "التعلم / الدراسة",
    sentences: [
      { german: "Das Lernen braucht Zeit.", arabic: "التعلم يحتاج إلى وقت." },
      { german: "Ich finde das Lernen gut.", arabic: "أجد الدراسة جيدة." }
    ]
  },
  {
    id: 36,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Essen",
    arabic: "الأكل / الطعام",
    sentences: [
      { german: "Das Essen ist fertig.", arabic: "الطعام جاهز." },
      { german: "Das Essen schmeckt gut.", arabic: "الأكل طعمه لذيذ." }
    ]
  },
  {
    id: 37,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Trinken",
    arabic: "الشرب / المشروب",
    sentences: [
      { german: "Das Trinken ist wichtig.", arabic: "الشرب مهم." },
      { german: "Ich hole das Trinken.", arabic: "سأحضر المشروب." }
    ]
  },
  {
    id: 38,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Gehen",
    arabic: "المشي / الذهاب",
    sentences: [
      { german: "Das Gehen ist gesund.", arabic: "المشي صحي." },
      { german: "Wir üben das Gehen.", arabic: "نحن نتدرب على المشي." }
    ]
  },
  {
    id: 39,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Kommen",
    arabic: "القدوم / المجيء",
    sentences: [
      { german: "Das Kommen ist leicht.", arabic: "المجيء سهل." },
      { german: "Wir erwarten dein Kommen.", arabic: "نحن ننتظر مجيئك." }
    ]
  },
  {
    id: 40,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Arbeiten",
    arabic: "العمل",
    sentences: [
      { german: "Das Arbeiten ist heute ruhig.", arabic: "العمل اليوم هادئ." },
      { german: "Ich mag das Arbeiten im Team.", arabic: "أحب العمل ضمن فريق." }
    ]
  },
  {
    id: 41,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Reisen",
    arabic: "السفر",
    sentences: [
      { german: "Das Reisen ist schön.", arabic: "السفر جميل." },
      { german: "Sie liebt das Reisen.", arabic: "هي تحب السفر." }
    ]
  },
  {
    id: 42,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Sprechen",
    arabic: "التحدث / الكلام",
    sentences: [
      { german: "Das Sprechen hilft beim Lernen.", arabic: "التحدث يساعد في التعلم." },
      { german: "Wir üben das Sprechen.", arabic: "نحن نتدرب على التحدث." }
    ]
  },
  {
    id: 43,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Hören",
    arabic: "الاستماع / السمع",
    sentences: [
      { german: "Das Hören ist wichtig.", arabic: "الاستماع مهم." },
      { german: "Ich trainiere das Hören.", arabic: "أتدرب على الاستماع." }
    ]
  },
  {
    id: 44,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Sehen",
    arabic: "الرؤية / النظر",
    sentences: [
      { german: "Das Sehen ist klar.", arabic: "الرؤية واضحة." },
      { german: "Das Sehen fällt ihm leicht.", arabic: "الرؤية سهلة عليه." }
    ]
  },
  {
    id: 45,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Denken",
    arabic: "التفكير",
    sentences: [
      { german: "Das Denken hilft oft.", arabic: "التفكير يساعد كثيراً." },
      { german: "Ich mag das ruhige Denken.", arabic: "أحب التفكير الهادئ." }
    ]
  },
  {
    id: 46,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Fühlen",
    arabic: "الشعور / الإحساس",
    sentences: [
      { german: "Das Fühlen ist menschlich.", arabic: "الشعور إنساني." },
      { german: "Sie beschreibt das Fühlen.", arabic: "هي تصف الشعور." }
    ]
  },
  {
    id: 47,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Lachen",
    arabic: "الضحك",
    sentences: [
      { german: "Das Lachen ist gesund.", arabic: "الضحك صحي." },
      { german: "Ich höre das Lachen.", arabic: "أسمع الضحك." }
    ]
  },
  {
    id: 48,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Weinen",
    arabic: "البكاء",
    sentences: [
      { german: "Das Weinen ist selten.", arabic: "البكاء نادر." },
      { german: "Das Kind hört das Weinen.", arabic: "الطفل يسمع البكاء." }
    ]
  },
  {
    id: 49,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Leben",
    arabic: "الحياة / المعيشة",
    sentences: [
      { german: "Das Leben ist schön.", arabic: "الحياة جميلة." },
      { german: "Das Leben hier ist ruhig.", arabic: "الحياة هنا هادئة." }
    ]
  },
  {
    id: 50,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Sterben",
    arabic: "الموت / الوفاة",
    sentences: [
      { german: "Das Sterben gehört zum Leben.", arabic: "الموت جزء من الحياة." },
      { german: "Das ist ein ernstes Thema.", arabic: "هذا موضوع جاد." }
    ]
  },
  {
    id: 51,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Kochen",
    arabic: "الطبخ / الطهي",
    sentences: [
      { german: "Das Kochen macht Spaß.", arabic: "الطبخ ممتع." },
      { german: "Er mag das Kochen.", arabic: "هو يحب الطبخ." }
    ]
  },
  {
    id: 52,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Einkaufen",
    arabic: "التسوق",
    sentences: [
      { german: "Das Einkaufen dauert kurz.", arabic: "التسوق يستغرق وقتاً قصيراً." },
      { german: "Wir machen das Einkaufen.", arabic: "نحن نقوم بالتسوق." }
    ]
  },
  {
    id: 53,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Schwimmen",
    arabic: "السباحة",
    sentences: [
      { german: "Das Schwimmen ist gut.", arabic: "السباحة جيدة." },
      { german: "Ich lerne das Schwimmen.", arabic: "أنا أتعلم السباحة." }
    ]
  },
  {
    id: 54,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Laufen",
    arabic: "الجري / الركض",
    sentences: [
      { german: "Das Laufen hält fit.", arabic: "الجري يحافظ على اللياقة." },
      { german: "Sie mag das Laufen.", arabic: "هي تحب الجري." }
    ]
  },
  {
    id: 55,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Fahren",
    arabic: "القيادة / السفر بالمركبة",
    sentences: [
      { german: "Das Fahren macht Spaß.", arabic: "القيادة ممتعة." },
      { german: "Er übt das Fahren.", arabic: "هو يتدرب على القيادة." }
    ]
  },
  {
    id: 56,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Fliegen",
    arabic: "الطيران",
    sentences: [
      { german: "Das Fliegen geht schnell.", arabic: "الطيران سريع." },
      { german: "Ich mag das Fliegen.", arabic: "أحب الطيران." }
    ]
  },
  {
    id: 57,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Tanzen",
    arabic: "الرقص",
    sentences: [
      { german: "Das Tanzen macht froh.", arabic: "الرقص يجعلنا سعداء." },
      { german: "Sie mag das Tanzen.", arabic: "هي تحب الرقص." }
    ]
  },
  {
    id: 58,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Singen",
    arabic: "الغناء",
    sentences: [
      { german: "Das Singen ist schön.", arabic: "الغناء جميل." },
      { german: "Er mag das Singen.", arabic: "هو يحب الغناء." }
    ]
  },
  {
    id: 59,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Zeichnen",
    arabic: "الرسم",
    sentences: [
      { german: "Das Zeichnen macht Spaß.", arabic: "الرسم ممتع." },
      { german: "Das Kind mag das Zeichnen.", arabic: "الطفل يحب الرسم." }
    ]
  },
  {
    id: 60,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Malen",
    arabic: "التلوين / الرسم الزيتي",
    sentences: [
      { german: "Das Malen ist kreativ.", arabic: "التلوين إبداعي." },
      { german: "Ich mag das Malen.", arabic: "أحب التلوين." }
    ]
  },
  {
    id: 61,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Fotografieren",
    arabic: "التصوير",
    sentences: [
      { german: "Das Fotografieren macht Spaß.", arabic: "التصوير ممتع." },
      { german: "Ich mag das Fotografieren.", arabic: "أحب التصوير." }
    ]
  },
  {
    id: 62,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Programmieren",
    arabic: "البرمجة",
    sentences: [
      { german: "Das Programmieren ist spannend.", arabic: "البرمجة ممتعة." },
      { german: "Ich übe das Programmieren.", arabic: "أتدرب على البرمجة." }
    ]
  },
  {
    id: 63,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Surfen",
    arabic: "تصفح الإنترنت / ركوب الأمواج",
    sentences: [
      { german: "Das Surfen ist leicht.", arabic: "التصفح سهل." },
      { german: "Er mag das Surfen.", arabic: "هو يحب التصفح." }
    ]
  },
  {
    id: 64,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Telefonieren",
    arabic: "الاتصال الهاتفي",
    sentences: [
      { german: "Das Telefonieren ist praktisch.", arabic: "الاتصال الهاتفي عملي." },
      { german: "Sie mag das Telefonieren.", arabic: "هي تحب الاتصال الهاتفي." }
    ]
  },
  {
    id: 65,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Warten",
    arabic: "الانتظار",
    sentences: [
      { german: "Das Warten ist langweilig.", arabic: "الانتظار ممل." },
      { german: "Ich hasse das Warten.", arabic: "أكره الانتظار." }
    ]
  },
  {
    id: 66,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Suchen",
    arabic: "البحث",
    sentences: [
      { german: "Das Suchen dauert manchmal.", arabic: "البحث يستغرق وقتاً أحياناً." },
      { german: "Das Suchen hat ein Ende.", arabic: "البحث له نهاية." }
    ]
  },
  {
    id: 67,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Finden",
    arabic: "العثور / الإيجاد",
    sentences: [
      { german: "Das Finden ist gut.", arabic: "العثور جيد." },
      { german: "Das Finden war leicht.", arabic: "الإيجاد كان سهلاً." }
    ]
  },
  {
    id: 68,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Helfen",
    arabic: "المساعدة",
    sentences: [
      { german: "Das Helfen ist wichtig.", arabic: "المساعدة مهمة." },
      { german: "Ich mag das Helfen.", arabic: "أحب المساعدة." }
    ]
  },
  {
    id: 69,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Danken",
    arabic: "الشكر",
    sentences: [
      { german: "Das Danken ist schön.", arabic: "الشكر جميل." },
      { german: "Das Danken gehört dazu.", arabic: "الشكر من الآداب." }
    ]
  },
  {
    id: 70,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Grüßen",
    arabic: "إلقاء التحية",
    sentences: [
      { german: "Das Grüßen ist höflich.", arabic: "إلقاء التحية مهذب." },
      { german: "Ich mag das Grüßen.", arabic: "أحب إلقاء التحية." }
    ]
  },
  {
    id: 71,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Feiern",
    arabic: "الاحتفال",
    sentences: [
      { german: "Das Feiern macht Spaß.", arabic: "الاحتفال ممتع." },
      { german: "Wir mögen das Feiern.", arabic: "نحن نحب الاحتفال." }
    ]
  },
  {
    id: 72,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Gewinnen",
    arabic: "الفوز / الكسب",
    sentences: [
      { german: "Das Gewinnen ist toll.", arabic: "الفوز رائع." },
      { german: "Alle wollen das Gewinnen.", arabic: "الجميع يريد الفوز." }
    ]
  },
  {
    id: 73,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Verlieren",
    arabic: "الخسارة / الفقدان",
    sentences: [
      { german: "Das Verlieren ist schwer.", arabic: "الخسارة صعبة." },
      { german: "Niemand mag das Verlieren.", arabic: "لا أحد يحب الخسارة." }
    ]
  },
  {
    id: 74,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Beginnen",
    arabic: "البدء / الافتتاح",
    sentences: [
      { german: "Das Beginnen ist wichtig.", arabic: "البدء مهم." },
      { german: "Das Beginnen ist leicht.", arabic: "البدء سهل." }
    ]
  },
  {
    id: 75,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Enden",
    arabic: "الانتهاء / الختام",
    sentences: [
      { german: "Das Enden ist pünktlich.", arabic: "الانتهاء في الموعد." },
      { german: "Wir warten auf das Enden.", arabic: "نحن ننتظر الانتهاء." }
    ]
  },
  {
    id: 76,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Öffnen",
    arabic: "الفتح",
    sentences: [
      { german: "Das Öffnen ist einfach.", arabic: "الفتح بسيط." },
      { german: "Das Öffnen geht schnell.", arabic: "الفتح يتم بسرعة." }
    ]
  },
  {
    id: 77,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Schließen",
    arabic: "الإغلاق",
    sentences: [
      { german: "Das Schließen ist wichtig.", arabic: "الإغلاق مهم." },
      { german: "Bitte prüfe das Schließen.", arabic: "من فضلك تأكد من الإغلاق." }
    ]
  },
  {
    id: 78,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Putzen",
    arabic: "التنظيف",
    sentences: [
      { german: "Das Putzen dauert eine Stunde.", arabic: "التنظيف يستغرق ساعة." },
      { german: "Ich mache das Putzen.", arabic: "أنا أقوم بالتنظيف." }
    ]
  },
  {
    id: 79,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Waschen",
    arabic: "الغسيل",
    sentences: [
      { german: "Das Waschen ist nötig.", arabic: "الغسيل ضروري." },
      { german: "Sie macht das Waschen.", arabic: "هي تقوم بالغسيل." }
    ]
  },
  {
    id: 80,
    categoryNum: 2,
    categoryTitle: "الأفعال (في صورة أسماء)",
    german: "das Aufräumen",
    arabic: "الترتيب / التنظيم",
    sentences: [
      { german: "Das Aufräumen hilft.", arabic: "الترتيب يساعد." },
      { german: "Wir machen das Aufräumen.", arabic: "نحن نقوم بالترتيب." }
    ]
  },

  // الفئة 3: نهايات الكلمات (-chen) مجمعة تحت بعضها
  {
    id: 81,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Mädchen",
    arabic: "الفتاة / البنت",
    sentences: [
      { german: "Das Mädchen liest ein Buch.", arabic: "الفتاة تقرأ كتاباً." },
      { german: "Das Mädchen ist nett.", arabic: "الفتاة لطيفة." }
    ]
  },
  {
    id: 82,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Kaninchen",
    arabic: "الأرنب",
    sentences: [
      { german: "Das Kaninchen ist weiß.", arabic: "الأرنب أبيض." },
      { german: "Das Kaninchen frisst Karotten.", arabic: "الأرنب يأكل الجزر." }
    ]
  },
  {
    id: 83,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Brötchen",
    arabic: "خبز الفينو / الخبز الصغير",
    sentences: [
      { german: "Das Brötchen ist frisch.", arabic: "خبز الفينو طازج." },
      { german: "Ich esse ein Brötchen.", arabic: "آكل قطعة خبز صغيرة." }
    ]
  },
  {
    id: 84,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Hündchen",
    arabic: "الكلب الصغير",
    sentences: [
      { german: "Das Hündchen ist süß.", arabic: "الكلب الصغير ظريف." },
      { german: "Das Hündchen bellt.", arabic: "الكلب الصغير ينبح." }
    ]
  },
  {
    id: 85,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Kätzchen",
    arabic: "القطة الصغيرة",
    sentences: [
      { german: "Das Kätzchen schläft.", arabic: "القطة الصغيرة تنام." },
      { german: "Das Kätzchen ist klein.", arabic: "القطة الصغيرة صغيرة." }
    ]
  },
  {
    id: 86,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Häuschen",
    arabic: "المنزل الصغير / الكوخ",
    sentences: [
      { german: "Das Häuschen steht im Garten.", arabic: "المنزل الصغير يقع في الحديقة." },
      { german: "Das Häuschen ist gemütlich.", arabic: "المنزل الصغير مريح." }
    ]
  },
  {
    id: 87,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Tischchen",
    arabic: "الطاولة الصغيرة",
    sentences: [
      { german: "Das Tischchen steht hier.", arabic: "الطاولة الصغيرة هنا." },
      { german: "Das Tischchen ist rund.", arabic: "الطاولة الصغيرة مستديرة." }
    ]
  },
  {
    id: 88,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Stühlchen",
    arabic: "الكرسي الصغير",
    sentences: [
      { german: "Das Stühlchen ist aus Holz.", arabic: "الكرسي الصغير مصنوع من الخشب." },
      { german: "Das Kind sitzt auf dem Stühlchen.", arabic: "الطفل يجلس على الكرسي الصغير." }
    ]
  },
  {
    id: 89,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Kindchen",
    arabic: "الطفل الصغير",
    sentences: [
      { german: "Das Kindchen lacht.", arabic: "الطفل الصغير يضحك." },
      { german: "Das Kindchen ist müde.", arabic: "الطفل الصغير متعب." }
    ]
  },
  {
    id: 90,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Brüderchen",
    arabic: "الأخ الصغير",
    sentences: [
      { german: "Mein Brüderchen spielt.", arabic: "أخي الصغير يلعب." },
      { german: "Das Brüderchen ist fünf Jahre alt.", arabic: "الأخ الصغير عمره خمس سنوات." }
    ]
  },
  {
    id: 91,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Schwesterchen",
    arabic: "الأخت الصغيرة",
    sentences: [
      { german: "Mein Schwesterchen malt.", arabic: "أختي الصغيرة ترسم." },
      { german: "Das Schwesterchen ist lieb.", arabic: "الأخت الصغيرة لطيفة." }
    ]
  },
  {
    id: 92,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Blümchen",
    arabic: "الزهرة الصغيرة",
    sentences: [
      { german: "Das Blümchen ist gelb.", arabic: "الزهرة الصغيرة صفراء." },
      { german: "Ich sehe ein Blümchen.", arabic: "أرى زهرة صغيرة." }
    ]
  },
  {
    id: 93,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Bäumchen",
    arabic: "الشجرة الصغيرة",
    sentences: [
      { german: "Das Bäumchen wächst schnell.", arabic: "الشجرة الصغيرة تنمو بسرعة." },
      { german: "Das Bäumchen ist grün.", arabic: "الشجرة الصغيرة خضراء." }
    ]
  },
  {
    id: 94,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Vögelchen",
    arabic: "الطائر الصغير",
    sentences: [
      { german: "Das Vögelchen singt.", arabic: "الطائر الصغير يغرد." },
      { german: "Das Vögelchen sitzt im Baum.", arabic: "الطائر الصغير يجلس على الشجرة." }
    ]
  },
  {
    id: 95,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Gläschen",
    arabic: "الكأس الصغير",
    sentences: [
      { german: "Das Gläschen ist voll.", arabic: "الكأس الصغير ممتلئ." },
      { german: "Ich trinke ein Gläschen Wasser.", arabic: "أشرب كأساً صغيراً من الماء." }
    ]
  },
  {
    id: 96,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Tässchen",
    arabic: "الفنجان الصغير",
    sentences: [
      { german: "Das Tässchen ist heiß.", arabic: "الفنجان الصغير ساخن." },
      { german: "Ich trinke ein Tässchen Tee.", arabic: "أشرب فنجاناً صغيراً من الشاي." }
    ]
  },
  {
    id: 97,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Stückchen",
    arabic: "القطعة الصغيرة",
    sentences: [
      { german: "Das Stückchen schmeckt gut.", arabic: "القطعة الصغيرة لذيذة." },
      { german: "Gib mir ein Stückchen Brot.", arabic: "أعطني قطعة صغيرة من الخبز." }
    ]
  },
  {
    id: 98,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Päckchen",
    arabic: "الطرد الصغير",
    sentences: [
      { german: "Das Päckchen ist für dich.", arabic: "الطرد الصغير لك." },
      { german: "Das Päckchen liegt auf dem Tisch.", arabic: "الطرد الصغير على الطاولة." }
    ]
  },
  {
    id: 99,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Küsschen",
    arabic: "القبلة الصغيرة",
    sentences: [
      { german: "Das Küsschen ist lieb.", arabic: "القبلة الصغيرة لطيفة." },
      { german: "Sie gibt ein Küsschen.", arabic: "هي تعطي قبلة صغيرة." }
    ]
  },
  {
    id: 100,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Würstchen",
    arabic: "النقانق الصغيرة",
    sentences: [
      { german: "Das Würstchen ist warm.", arabic: "النقانق الصغيرة دافئة." },
      { german: "Ich esse ein Würstchen.", arabic: "آكل قطعة نقانق صغيرة." }
    ]
  },
  {
    id: 101,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Eichhörnchen",
    arabic: "السنجاب",
    sentences: [
      { german: "Das Eichhörnchen ist schnell.", arabic: "السنجاب سريع." },
      { german: "Das Eichhörnchen klettert.", arabic: "السنجاب يتسلق." }
    ]
  },
  {
    id: 102,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Hähnchen",
    arabic: "الدجاج",
    sentences: [
      { german: "Das Hähnchen schmeckt gut.", arabic: "الدجاج طعمه لذيذ." },
      { german: "Wir essen Hähnchen heute.", arabic: "نحن نأكل الدجاج اليوم." }
    ]
  },
  {
    id: 103,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Büchlein",
    arabic: "الكتيب الصغير",
    sentences: [
      { german: "Das Büchlein ist dünn.", arabic: "الكتيب الصغير رفيع." },
      { german: "Ich lese das Büchlein.", arabic: "أقرأ الكتيب الصغير." }
    ]
  },
  {
    id: 104,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Stündchen",
    arabic: "الساعة الصغيرة / فترة قصيرة",
    sentences: [
      { german: "Wir warten ein Stündchen.", arabic: "نحن ننتظر لفترة قصيرة." },
      { german: "Das Stündchen vergeht schnell.", arabic: "الوقت القصير يمر بسرعة." }
    ]
  },
  {
    id: 105,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Wölkchen",
    arabic: "السحابة الصغيرة",
    sentences: [
      { german: "Das Wölkchen ist weiß.", arabic: "السحابة الصغيرة بيضاء." },
      { german: "Am Himmel ist ein Wölkchen.", arabic: "في السماء سحابة صغيرة." }
    ]
  },
  {
    id: 106,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Sternchen",
    arabic: "النجمة الصغيرة",
    sentences: [
      { german: "Das Sternchen leuchtet.", arabic: "النجمة الصغيرة تلمع." },
      { german: "Ich sehe ein Sternchen.", arabic: "أرى نجمة صغيرة." }
    ]
  },
  {
    id: 107,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Herzchen",
    arabic: "القلب الصغير",
    sentences: [
      { german: "Das Herzchen ist rot.", arabic: "القلب الصغير أحمر." },
      { german: "Das Bild hat ein Herzchen.", arabic: "الصورة بها قلب صغير." }
    ]
  },
  {
    id: 108,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Köpfchen",
    arabic: "الرأس الصغير",
    sentences: [
      { german: "Das Köpfchen ist klein.", arabic: "الرأس الصغير صغير." },
      { german: "Das Baby dreht das Köpfchen.", arabic: "الرضيع يحرك رأسه الصغير." }
    ]
  },
  {
    id: 109,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Äuglein",
    arabic: "العين الصغيرة",
    sentences: [
      { german: "Das Äuglein ist offen.", arabic: "العين الصغيرة مفتوحة." },
      { german: "Das Kind schließt das Äuglein.", arabic: "الطفل يغمض عينه الصغيرة." }
    ]
  },
  {
    id: 110,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Öhrchen",
    arabic: "الأذن الصغيرة",
    sentences: [
      { german: "Das Öhrchen hört gut.", arabic: "الأذن الصغيرة تسمع جيداً." },
      { german: "Das Kaninchen hat ein Öhrchen.", arabic: "الأرنب له أذن صغيرة." }
    ]
  },
  {
    id: 111,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Näschen",
    arabic: "الأنف الصغير",
    sentences: [
      { german: "Das Näschen ist kalt.", arabic: "الأنف الصغير بارد." },
      { german: "Das Kind hat ein Näschen.", arabic: "الطفل له أنف صغير." }
    ]
  },
  {
    id: 112,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Mündchen",
    arabic: "الفم الصغير",
    sentences: [
      { german: "Das Mündchen lächelt.", arabic: "الفم الصغير يبتسم." },
      { german: "Das Baby öffnet das Mündchen.", arabic: "الرضيع يفتح فمه الصغير." }
    ]
  },
  {
    id: 113,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Händchen",
    arabic: "اليد الصغيرة",
    sentences: [
      { german: "Das Händchen ist warm.", arabic: "اليد الصغيرة دافئة." },
      { german: "Ich halte das Händchen.", arabic: "أمسك اليد الصغيرة." }
    ]
  },
  {
    id: 114,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Füßchen",
    arabic: "القدم الصغيرة",
    sentences: [
      { german: "Das Füßchen ist klein.", arabic: "القدم الصغيرة صغيرة." },
      { german: "Das Baby bewegt das Füßchen.", arabic: "الرضيع يحرك قدمه الصغيرة." }
    ]
  },
  {
    id: 115,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Wörtchen",
    arabic: "الكلمة الصغيرة",
    sentences: [
      { german: "Das Wörtchen ist einfach.", arabic: "الكلمة الصغيرة بسيطة." },
      { german: "Ich lerne ein neues Wörtchen.", arabic: "أتعلم كلمة صغيرة جديدة." }
    ]
  },
  {
    id: 116,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Süppchen",
    arabic: "الحساء الصغير / الشوربة الخفيفة",
    sentences: [
      { german: "Das Süppchen ist warm.", arabic: "الحساء الصغير دافئ." },
      { german: "Ich esse ein Süppchen.", arabic: "آكل شوربة خفيفة." }
    ]
  },
  {
    id: 117,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Kuchenstückchen",
    arabic: "قطعة الكيك الصغيرة",
    sentences: [
      { german: "Das Kuchenstückchen ist süß.", arabic: "قطعة الكيك الصغيرة حلوة." },
      { german: "Möchtest du ein Kuchenstückchen?", arabic: "هل تريد قطعة كيك صغيرة؟" }
    ]
  },
  {
    id: 118,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Dörfchen",
    arabic: "القرية الصغيرة",
    sentences: [
      { german: "Das Dörfchen liegt in den Bergen.", arabic: "القرية الصغيرة تقع في الجبال." },
      { german: "Das Dörfchen ist ruhig.", arabic: "القرية الصغيرة هادئة." }
    ]
  },
  {
    id: 119,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Städtchen",
    arabic: "البلدة الصغيرة",
    sentences: [
      { german: "Das Städtchen ist alt.", arabic: "البلدة الصغيرة قديمة." },
      { german: "Das Städtchen ist schön.", arabic: "البلدة الصغيرة جميلة." }
    ]
  },
  {
    id: 120,
    categoryNum: 3,
    categoryTitle: "نهايات الكلمات (-chen)",
    german: "das Bächlein",
    arabic: "الجدول الصغير",
    sentences: [
      { german: "Das Bächlein fließt schnell.", arabic: "الجدول الصغير يجري بسرعة." },
      { german: "Das Wasser im Bächlein ist klar.", arabic: "الماء في الجدول الصغير صافٍ." }
    ]
  },

  // الفئة 4: نهايات الكلمات (-ment) مجمعة تحت بعضها
  {
    id: 121,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Dokument",
    arabic: "الوثيقة / المستند",
    sentences: [
      { german: "Das Dokument ist wichtig.", arabic: "المستند مهم." },
      { german: "Ich lese das Dokument.", arabic: "أقرأ المستند." }
    ]
  },
  {
    id: 122,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Medikament",
    arabic: "الدواء",
    sentences: [
      { german: "Das Medikament hilft schnell.", arabic: "الدواء يساعد بسرعة." },
      { german: "Ich nehme das Medikament.", arabic: "أتناول الدواء." }
    ]
  },
  {
    id: 123,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Parlament",
    arabic: "البرلمان",
    sentences: [
      { german: "Das Parlament tagt heute.", arabic: "البرلمان ينعقد اليوم." },
      { german: "Das Parlament ist groß.", arabic: "البرلمان كبير." }
    ]
  },
  {
    id: 124,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Apartment",
    arabic: "الشقة السكنية",
    sentences: [
      { german: "Das Apartment ist hell.", arabic: "الشقة مضيئة." },
      { german: "Das Apartment liegt zentral.", arabic: "الشقة تقع في الوسط." }
    ]
  },
  {
    id: 125,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Appartement",
    arabic: "الشقة المفروشة",
    sentences: [
      { german: "Das Appartement ist modern.", arabic: "الشقة المفروشة حديثة." },
      { german: "Wir mieten das Appartement.", arabic: "نحن نستأجر الشقة المفروشة." }
    ]
  },
  {
    id: 126,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Engagement",
    arabic: "الالتزام / المشاركة الفعالة",
    sentences: [
      { german: "Das Engagement ist groß.", arabic: "الالتزام كبير." },
      { german: "Ich lobe dein Engagement.", arabic: "أمدح التزامك." }
    ]
  },
  {
    id: 127,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Experiment",
    arabic: "التجربة العلمية",
    sentences: [
      { german: "Das Experiment ist spannend.", arabic: "التجربة العلمية ممتعة." },
      { german: "Wir machen ein Experiment.", arabic: "نحن نجري تجربة." }
    ]
  },
  {
    id: 128,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Instrument",
    arabic: "الآلة / الأداة",
    sentences: [
      { german: "Das Instrument klingt gut.", arabic: "الآلة صوتها جميل." },
      { german: "Er spielt ein Instrument.", arabic: "هو يعزف على آلة." }
    ]
  },
  {
    id: 129,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Element",
    arabic: "العنصر",
    sentences: [
      { german: "Das Element ist wichtig.", arabic: "العنصر مهم." },
      { german: "Jedes Element hat eine Rolle.", arabic: "كل عنصر له دور." }
    ]
  },
  {
    id: 130,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Monument",
    arabic: "النصب التذكاري",
    sentences: [
      { german: "Das Monument ist alt.", arabic: "النصب التذكاري قديم." },
      { german: "Viele besuchen das Monument.", arabic: "كثيرون يزورون النصب التذكاري." }
    ]
  },
  {
    id: 131,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Fundament",
    arabic: "الأساس / القاعدة",
    sentences: [
      { german: "Das Fundament ist stark.", arabic: "الأساس قوي." },
      { german: "Das Fundament ist wichtig.", arabic: "الأساس مهم." }
    ]
  },
  {
    id: 132,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Dokumentarfilmment",
    arabic: "إنتاج وثائقي",
    sentences: [
      { german: "Das Projekt ist interessant.", arabic: "المشروع مثير للاهتمام." },
      { german: "Wir arbeiten daran.", arabic: "نحن نعمل عليه." }
    ]
  },
  {
    id: 133,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Management",
    arabic: "الإدارة",
    sentences: [
      { german: "Das Management plant gut.", arabic: "الإدارة تخطط جيداً." },
      { german: "Das Management ist klar.", arabic: "الإدارة واضحة." }
    ]
  },
  {
    id: 134,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Statement",
    arabic: "التصريح / البيان",
    sentences: [
      { german: "Das Statement ist kurz.", arabic: "التصريح قصير." },
      { german: "Ich höre das Statement.", arabic: "أستمع إلى التصريح." }
    ]
  },
  {
    id: 135,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Kompliment",
    arabic: "المجاملة / الإطراء",
    sentences: [
      { german: "Das Kompliment ist nett.", arabic: "الإطراء لطيف." },
      { german: "Danke für das Kompliment!", arabic: "شكراً على الإطراء!" }
    ]
  },
  {
    id: 136,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Supplement",
    arabic: "الملحق / المكمل",
    sentences: [
      { german: "Das Supplement ist nützlich.", arabic: "الملحق مفيد." },
      { german: "Das Buch hat ein Supplement.", arabic: "الكتاب له ملحق." }
    ]
  },
  {
    id: 137,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Testament",
    arabic: "الوصية",
    sentences: [
      { german: "Das Testament ist klar.", arabic: "الوصية واضحة." },
      { german: "Das Dokument liegt sicher.", arabic: "المستند محفوظ بأمان." }
    ]
  },
  {
    id: 138,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Regiment",
    arabic: "الفوج / النظام",
    sentences: [
      { german: "Das Regiment ist bekannt.", arabic: "الفوج معروف." },
      { german: "Das Wort hat eine Geschichte.", arabic: "للكلمة تاريخ." }
    ]
  },
  {
    id: 139,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Department",
    arabic: "القسم / الإدارة",
    sentences: [
      { german: "Das Department ist groß.", arabic: "القسم كبير." },
      { german: "Ich arbeite im Department.", arabic: "أعمل في القسم." }
    ]
  },
  {
    id: 140,
    categoryNum: 4,
    categoryTitle: "نهايات الكلمات (-ment)",
    german: "das Arrangement",
    arabic: "الترتيب / التسوية",
    sentences: [
      { german: "Das Arrangement passt gut.", arabic: "الترتيب مناسب جداً." },
      { german: "Wir finden ein Arrangement.", arabic: "نجد تسوية مناسبة." }
    ]
  },

  // الفئة 5: نهايات الكلمات (-um) مجمعة تحت بعضها
  {
    id: 141,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Museum",
    arabic: "المتحف",
    sentences: [
      { german: "Das Museum ist groß.", arabic: "المتحف كبير." },
      { german: "Wir besuchen das Museum.", arabic: "نحن نزور المتحف." }
    ]
  },
  {
    id: 142,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Zentrum",
    arabic: "المركز / وسط المدينة",
    sentences: [
      { german: "Das Zentrum ist nah.", arabic: "المركز قريب." },
      { german: "Ich fahre ins Zentrum.", arabic: "أذهب إلى وسط المدينة." }
    ]
  },
  {
    id: 143,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Album",
    arabic: "الألبوم",
    sentences: [
      { german: "Das Album ist neu.", arabic: "الألبوم جديد." },
      { german: "Ich sehe das Album an.", arabic: "أنظر إلى الألبوم." }
    ]
  },
  {
    id: 144,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Datum",
    arabic: "التاريخ",
    sentences: [
      { german: "Welches Datum ist heute?", arabic: "ما تاريخ اليوم؟" },
      { german: "Das Datum ist wichtig.", arabic: "التاريخ مهم." }
    ]
  },
  {
    id: 145,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Forum",
    arabic: "المنتدى",
    sentences: [
      { german: "Das Forum ist offen.", arabic: "المنتدى مفتوح." },
      { german: "Wir diskutieren im Forum.", arabic: "نتناقش في المنتدى." }
    ]
  },
  {
    id: 146,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Visum",
    arabic: "التأشيرة / الفيزا",
    sentences: [
      { german: "Das Visum ist fertig.", arabic: "التأشيرة جاهزة." },
      { german: "Ich brauche ein Visum.", arabic: "أحتاج إلى تأشيرة." }
    ]
  },
  {
    id: 147,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Studium",
    arabic: "الدراسة الجامعية",
    sentences: [
      { german: "Das Studium beginnt bald.", arabic: "الدراسة الجامعية تبدأ قريباً." },
      { german: "Das Studium ist interessant.", arabic: "الدراسة الجامعية ممتعة." }
    ]
  },
  {
    id: 148,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Gymnasium",
    arabic: "المدرسة الثانوية العليا",
    sentences: [
      { german: "Das Gymnasium ist hier.", arabic: "المدرسة الثانوية هنا." },
      { german: "Sie geht ins Gymnasium.", arabic: "هي تذهب إلى المدرسة الثانوية." }
    ]
  },
  {
    id: 149,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Podium",
    arabic: "المنصة",
    sentences: [
      { german: "Das Podium ist hoch.", arabic: "المنصة مرتفعة." },
      { german: "Er steht auf dem Podium.", arabic: "هو يقف على المنصة." }
    ]
  },
  {
    id: 150,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Auditorium",
    arabic: "قاعة المحاضرات",
    sentences: [
      { german: "Das Auditorium ist voll.", arabic: "قاعة المحاضرات ممتلئة." },
      { german: "Wir sitzen im Auditorium.", arabic: "نجلس في قاعة المحاضرات." }
    ]
  },
  {
    id: 151,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Spektrum",
    arabic: "الطيف",
    sentences: [
      { german: "Das Spektrum ist breit.", arabic: "الطيف واسع." },
      { german: "Das Licht hat ein Spektrum.", arabic: "للضوء طيف." }
    ]
  },
  {
    id: 152,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Vakuum",
    arabic: "الفراغ",
    sentences: [
      { german: "Im Vakuum gibt es keine Luft.", arabic: "في الفراغ لا يوجد هواء." },
      { german: "Das Wort ist einfach.", arabic: "الكلمة بسيطة." }
    ]
  },
  {
    id: 153,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Praktikum",
    arabic: "التدريب العملي",
    sentences: [
      { german: "Das Praktikum macht Spaß.", arabic: "التدريب العملي ممتع." },
      { german: "Ich mache ein Praktikum.", arabic: "أقوم بتدريب عملي." }
    ]
  },
  {
    id: 154,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Stipendium",
    arabic: "المنحة الدراسية",
    sentences: [
      { german: "Das Stipendium hilft sehr.", arabic: "المنحة الدراسية تساعد كثيراً." },
      { german: "Sie bekommt ein Stipendium.", arabic: "هي تحصل على منحة دراسية." }
    ]
  },
  {
    id: 155,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Publikum",
    arabic: "الجمهور",
    sentences: [
      { german: "Das Publikum klatscht.", arabic: "الجمهور يصفق." },
      { german: "Das Publikum ist groß.", arabic: "الجمهور كبير." }
    ]
  },
  {
    id: 156,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Aquarium",
    arabic: "حوض الأسماك المائي",
    sentences: [
      { german: "Das Aquarium ist schön.", arabic: "حوض الأسماك جميل." },
      { german: "Im Aquarium sind Fische.", arabic: "في الحوض توجد أسماك." }
    ]
  },
  {
    id: 157,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Planetarium",
    arabic: "القبة السماوية",
    sentences: [
      { german: "Das Planetarium ist spannend.", arabic: "القبة السماوية ممتعة." },
      { german: "Wir gehen ins Planetarium.", arabic: "نذهب إلى القبة السماوية." }
    ]
  },
  {
    id: 158,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Terrarium",
    arabic: "حوض الزواحف",
    sentences: [
      { german: "Das Terrarium ist aus Glas.", arabic: "حوض الزواحف من الزجاج." },
      { german: "Das Terrarium ist sauber.", arabic: "حوض الزواحف نظيف." }
    ]
  },
  {
    id: 159,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Templum",
    arabic: "المعبد",
    sentences: [
      { german: "Das Gebäude ist alt.", arabic: "البناء قديم." },
      { german: "Wir sehen das Bauwerk.", arabic: "نحن نرى البناء." }
    ]
  },
  {
    id: 160,
    categoryNum: 5,
    categoryTitle: "نهايات الكلمات (-um)",
    german: "das Kollegium",
    arabic: "هيئة التدريس / الزملاء",
    sentences: [
      { german: "Das Kollegium ist nett.", arabic: "الزملاء لطفاء." },
      { german: "Das Kollegium trifft sich.", arabic: "الزملاء يجتمعون." }
    ]
  },

  // الفئة 6: كلمات من لغات أخرى
  {
    id: 161,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Baby",
    arabic: "الرضيع / البيبي",
    sentences: [
      { german: "Das Baby schläft.", arabic: "الرضيع نائم." },
      { german: "Das Baby ist klein.", arabic: "الرضيع صغير." }
    ]
  },
  {
    id: 162,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Hotel",
    arabic: "الفندق",
    sentences: [
      { german: "Das Hotel ist nah.", arabic: "الفندق قريب." },
      { german: "Wir wohnen im Hotel.", arabic: "نحن نقيم في الفندق." }
    ]
  },
  {
    id: 163,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Taxi",
    arabic: "التاكسي / سيارة الأجرة",
    sentences: [
      { german: "Das Taxi kommt sofort.", arabic: "التاكسي يأتي فوراً." },
      { german: "Ich nehme ein Taxi.", arabic: "آخذ سيارة أجرة." }
    ]
  },
  {
    id: 164,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Sandwich",
    arabic: "الساندويتش",
    sentences: [
      { german: "Das Sandwich ist lecker.", arabic: "الساندويتش لذيذ." },
      { german: "Ich esse ein Sandwich.", arabic: "آكل ساندويتش." }
    ]
  },
  {
    id: 165,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Auto",
    arabic: "السيارة",
    sentences: [
      { german: "Das Auto ist neu.", arabic: "السيارة جديدة." },
      { german: "Ich fahre mit dem Auto.", arabic: "أسافر بالسيارة." }
    ]
  },
  {
    id: 166,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Handy",
    arabic: "الهاتف المحمول / الموبايل",
    sentences: [
      { german: "Mein Handy klingelt.", arabic: "هاتفي يرن." },
      { german: "Das Handy liegt hier.", arabic: "الهاتف هنا." }
    ]
  },
  {
    id: 167,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Hobby",
    arabic: "الهواية",
    sentences: [
      { german: "Lesen ist mein Hobby.", arabic: "القراءة هوايتي." },
      { german: "Das Hobby macht Spaß.", arabic: "الهواية ممتعة." }
    ]
  },
  {
    id: 168,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Ticket",
    arabic: "التذكرة",
    sentences: [
      { german: "Das Ticket ist teuer.", arabic: "التذكرة غالية." },
      { german: "Ich habe ein Ticket.", arabic: "معي تذكرة." }
    ]
  },
  {
    id: 169,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Team",
    arabic: "الفريق",
    sentences: [
      { german: "Das Team arbeitet gut.", arabic: "الفريق يعمل جيداً." },
      { german: "Wir sind ein Team.", arabic: "نحن فريق واحد." }
    ]
  },
  {
    id: 170,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Sofa",
    arabic: "الأريكة / الكنبة",
    sentences: [
      { german: "Das Sofa ist bequem.", arabic: "الأريكة مريحة." },
      { german: "Ich sitze auf dem Sofa.", arabic: "أجلس على الأريكة." }
    ]
  },
  {
    id: 171,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Radio",
    arabic: "الراديو / المذياع",
    sentences: [
      { german: "Das Radio läuft.", arabic: "الراديو يعمل." },
      { german: "Ich höre gern Radio.", arabic: "أحب الاستماع للراديو." }
    ]
  },
  {
    id: 172,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Video",
    arabic: "الفيديو",
    sentences: [
      { german: "Das Video ist kurz.", arabic: "الفيديو قصير." },
      { german: "Ich sehe das Video.", arabic: "أشاهد الفيديو." }
    ]
  },
  {
    id: 173,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Foto",
    arabic: "الصورة الفوتوغرافية",
    sentences: [
      { german: "Das Foto ist schön.", arabic: "الصورة جميلة." },
      { german: "Ich mache ein Foto.", arabic: "ألتقط صورة." }
    ]
  },
  {
    id: 174,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Café",
    arabic: "المقهى",
    sentences: [
      { german: "Das Café ist gemütlich.", arabic: "المقهى مريح." },
      { german: "Wir gehen ins Café.", arabic: "نذهب إلى المقهى." }
    ]
  },
  {
    id: 175,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Restaurant",
    arabic: "المطعم",
    sentences: [
      { german: "Das Restaurant ist gut.", arabic: "المطعم جيد." },
      { german: "Wir essen im Restaurant.", arabic: "نأكل في المطعم." }
    ]
  },
  {
    id: 176,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Konzert",
    arabic: "الحفل الموسيقي",
    sentences: [
      { german: "Das Konzert beginnt um acht.", arabic: "الحفل يبدأ في الثامنة." },
      { german: "Das Konzert ist toll.", arabic: "الحفل رائع." }
    ]
  },
  {
    id: 177,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Theater",
    arabic: "المسرح",
    sentences: [
      { german: "Das Theater ist alt.", arabic: "المسرح قديم." },
      { german: "Ich gehe ins Theater.", arabic: "أذهب إلى المسرح." }
    ]
  },
  {
    id: 178,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Kino",
    arabic: "السينما",
    sentences: [
      { german: "Das Kino ist nicht weit.", arabic: "السينما ليست بعيدة." },
      { german: "Wir gehen ins Kino.", arabic: "نذهب إلى السينما." }
    ]
  },
  {
    id: 179,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Büro",
    arabic: "المكتب",
    sentences: [
      { german: "Das Büro ist hell.", arabic: "المكتب مضيء." },
      { german: "Ich bin im Büro.", arabic: "أنا في المكتب." }
    ]
  },
  {
    id: 180,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Konto",
    arabic: "الحساب البنكي",
    sentences: [
      { german: "Das Konto ist aktiv.", arabic: "الحساب نشط." },
      { german: "Ich prüfe mein Konto.", arabic: "أراجع حسابي." }
    ]
  },
  {
    id: 181,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Projekt",
    arabic: "المشروع",
    sentences: [
      { german: "Das Projekt ist groß.", arabic: "المشروع كبير." },
      { german: "Wir starten das Projekt.", arabic: "نحن نبدأ المشروع." }
    ]
  },
  {
    id: 182,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Training",
    arabic: "التدريب",
    sentences: [
      { german: "Das Training ist hart.", arabic: "التدريب شاق." },
      { german: "Das Training fängt an.", arabic: "التدريب يبدأ." }
    ]
  },
  {
    id: 183,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Interview",
    arabic: "المقابلة",
    sentences: [
      { german: "Das Interview ist morgen.", arabic: "المقابلة غداً." },
      { german: "Das Interview lief gut.", arabic: "المقابلة سارت جيداً." }
    ]
  },
  {
    id: 184,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Puzzle",
    arabic: "الأحجية / البازل",
    sentences: [
      { german: "Das Puzzle ist schwer.", arabic: "البازل صعب." },
      { german: "Wir machen ein Puzzle.", arabic: "نحن نركب بازل." }
    ]
  },
  {
    id: 185,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Camp",
    arabic: "المخيم",
    sentences: [
      { german: "Das Camp liegt im Wald.", arabic: "المخيم في الغابة." },
      { german: "Das Camp ist groß.", arabic: "المخيم كبير." }
    ]
  },
  {
    id: 186,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Match",
    arabic: "المباراة",
    sentences: [
      { german: "Das Match beginnt bald.", arabic: "المباراة تبدأ قريباً." },
      { german: "Das Match ist spannend.", arabic: "المباراة مثيرة." }
    ]
  },
  {
    id: 187,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Goal",
    arabic: "الهدف الرياضي",
    sentences: [
      { german: "Das Goal war schön.", arabic: "الهدف كان جميلاً." },
      { german: "Wir feiern das Goal.", arabic: "نحن نحتفل بالهدف." }
    ]
  },
  {
    id: 188,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Comic",
    arabic: "القصص المصورة / الكوميكس",
    sentences: [
      { german: "Das Comic ist lustig.", arabic: "الكوميكس مضحك." },
      { german: "Ich lese das Comic.", arabic: "أقرأ الكوميكس." }
    ]
  },
  {
    id: 189,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Manga",
    arabic: "المانجا",
    sentences: [
      { german: "Das Manga ist spannend.", arabic: "المانجا مشوقة." },
      { german: "Er liest ein Manga.", arabic: "هو يقرأ مانجا." }
    ]
  },
  {
    id: 190,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Tablet",
    arabic: "الجهاز اللوحي / التابلت",
    sentences: [
      { german: "Das Tablet ist leicht.", arabic: "التابلت خفيف." },
      { german: "Ich nutze mein Tablet.", arabic: "أستخدم التابلت الخاص بي." }
    ]
  },
  {
    id: 191,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Laptop",
    arabic: "الحاسوب المحمول / اللابتوب",
    sentences: [
      { german: "Mein Laptop ist schnell.", arabic: "لابتوبي سريع." },
      { german: "Ich arbeite am Laptop.", arabic: "أعمل على اللابتوب." }
    ]
  },
  {
    id: 192,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Smartphone",
    arabic: "الهاتف الذكي",
    sentences: [
      { german: "Das Smartphone ist modern.", arabic: "الهاتف الذكي حديث." },
      { german: "Ich habe ein Smartphone.", arabic: "لدي هاتف ذكي." }
    ]
  },
  {
    id: 193,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Modem",
    arabic: "المودم",
    sentences: [
      { german: "Das Modem blinkt.", arabic: "المودم يومض." },
      { german: "Das Modem steht am Tisch.", arabic: "المودم على الطاولة." }
    ]
  },
  {
    id: 194,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Profil",
    arabic: "الملف الشخصي",
    sentences: [
      { german: "Mein Profil ist fertig.", arabic: "ملفي الشخصي جاهز." },
      { german: "Ich ändere mein Profil.", arabic: "أعدل ملفي الشخصي." }
    ]
  },
  {
    id: 195,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Passwort",
    arabic: "كلمة المرور",
    sentences: [
      { german: "Das Passwort ist geheim.", arabic: "كلمة المرور سرية." },
      { german: "Ich vergesse das Passwort nicht.", arabic: "لا أنسى كلمة المرور." }
    ]
  },
  {
    id: 196,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Login",
    arabic: "تسجيل الدخول",
    sentences: [
      { german: "Das Login klappt gut.", arabic: "تسجيل الدخول يعمل جيداً." },
      { german: "Das Login ist einfach.", arabic: "تسجيل الدخول سهل." }
    ]
  },
  {
    id: 197,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Update",
    arabic: "التحديث",
    sentences: [
      { german: "Das Update ist klein.", arabic: "التحديث صغير." },
      { german: "Ich lade das Update.", arabic: "أحمل التحديث." }
    ]
  },
  {
    id: 198,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Download",
    arabic: "التحميل / التنزيل",
    sentences: [
      { german: "Der Download ist fertig.", arabic: "التنزيل انتهى." },
      { german: "Das geht ganz schnell.", arabic: "هذا يتم بسرعة." }
    ]
  },
  {
    id: 199,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Upload",
    arabic: "الرفع",
    sentences: [
      { german: "Das Hochladen läuft.", arabic: "الرفع جارٍ." },
      { german: "Das geht schnell.", arabic: "هذا يتم بسرعة." }
    ]
  },
  {
    id: 200,
    categoryNum: 6,
    categoryTitle: "أخرى (كلمات من لغات أخرى)",
    german: "das Startup",
    arabic: "الشركة الناشئة",
    sentences: [
      { german: "Das Startup ist jung.", arabic: "الشركة الناشئة جديدة." },
      { german: "Das Startup wächst.", arabic: "الشركة الناشئة تنمو." }
    ]
  },

  // الفئة 7: المنزل والغرف والأثاث بأداة das
  {
    id: 201,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Haus",
    arabic: "المنزل / البيت",
    sentences: [
      { german: "Das Haus ist groß.", arabic: "المنزل كبير." },
      { german: "Wir wohnen in dem Haus.", arabic: "نحن نسكن في المنزل." }
    ]
  },
  {
    id: 202,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Zimmer",
    arabic: "الغرفة",
    sentences: [
      { german: "Das Zimmer ist hell.", arabic: "الغرفة مضيئة." },
      { german: "Mein Zimmer ist klein.", arabic: "غرفتي صغيرة." }
    ]
  },
  {
    id: 203,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Wohnzimmer",
    arabic: "غرفة المعيشة",
    sentences: [
      { german: "Das Wohnzimmer ist groß.", arabic: "غرفة المعيشة كبيرة." },
      { german: "Wir sitzen im Wohnzimmer.", arabic: "نجلس في غرفة المعيشة." }
    ]
  },
  {
    id: 204,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Schlafzimmer",
    arabic: "غرفة النوم",
    sentences: [
      { german: "Das Schlafzimmer ist ruhig.", arabic: "غرفة النوم هادئة." },
      { german: "Das Bett steht im Schlafzimmer.", arabic: "السرير في غرفة النوم." }
    ]
  },
  {
    id: 205,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Kinderzimmer",
    arabic: "غرفة الأطفال",
    sentences: [
      { german: "Das Kinderzimmer ist bunt.", arabic: "غرفة الأطفال ملونة." },
      { german: "Die Kinder spielen im Kinderzimmer.", arabic: "الأطفال يلعبون في غرفة الأطفال." }
    ]
  },
  {
    id: 206,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Arbeitszimmer",
    arabic: "غرفة المكتب / الدراسة",
    sentences: [
      { german: "Das Arbeitszimmer ist ruhig.", arabic: "غرفة الدراسة هادئة." },
      { german: "Ich lerne im Arbeitszimmer.", arabic: "أذاكر في غرفة الدراسة." }
    ]
  },
  {
    id: 207,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Badezimmer",
    arabic: "الحمام",
    sentences: [
      { german: "Das Badezimmer ist sauber.", arabic: "الحمام نظيف." },
      { german: "Das Badezimmer ist klein.", arabic: "الحمام صغير." }
    ]
  },
  {
    id: 208,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Bad",
    arabic: "الحمام / الاستحمام",
    sentences: [
      { german: "Ich gehe ins Bad.", arabic: "أذهب إلى الحمام." },
      { german: "Das Bad ist warm.", arabic: "الحمام دافئ." }
    ]
  },
  {
    id: 209,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Esszimmer",
    arabic: "غرفة الطعام",
    sentences: [
      { german: "Das Esszimmer ist groß.", arabic: "غرفة الطعام كبيرة." },
      { german: "Wir essen im Esszimmer.", arabic: "نأكل في غرفة الطعام." }
    ]
  },
  {
    id: 210,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Gästezimmer",
    arabic: "غرفة الضيوف",
    sentences: [
      { german: "Das Gästezimmer ist bereit.", arabic: "غرفة الضيوف جاهزة." },
      { german: "Der Gast schläft im Gästezimmer.", arabic: "الضيف ينام في غرفة الضيوف." }
    ]
  },
  {
    id: 211,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Dach",
    arabic: "السقف / السطح",
    sentences: [
      { german: "Das Dach ist rot.", arabic: "السقف أحمر." },
      { german: "Der Regen fällt aufs Dach.", arabic: "المطر يسقط على السقف." }
    ]
  },
  {
    id: 212,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Fenster",
    arabic: "النافذة / الشباك",
    sentences: [
      { german: "Das Fenster ist offen.", arabic: "النافذة مفتوحة." },
      { german: "Ich mache das Fenster zu.", arabic: "أغلق النافذة." }
    ]
  },
  {
    id: 213,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Bett",
    arabic: "السرير",
    sentences: [
      { german: "Das Bett ist groß.", arabic: "السرير كبير." },
      { german: "Ich gehe ins Bett.", arabic: "أذهب إلى السرير." }
    ]
  },
  {
    id: 214,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Kissen",
    arabic: "الوسادة / المخدة",
    sentences: [
      { german: "Das Kissen ist weich.", arabic: "الوسادة ناعمة." },
      { german: "Das Kissen ist weiß.", arabic: "الوسادة بيضاء." }
    ]
  },
  {
    id: 215,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Regal",
    arabic: "الرف",
    sentences: [
      { german: "Das Regal ist voll.", arabic: "الرف ممتلئ." },
      { german: "Die Bücher stehen im Regal.", arabic: "الكتب على الرف." }
    ]
  },
  {
    id: 216,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Waschbecken",
    arabic: "حوض الغسيل",
    sentences: [
      { german: "Das Waschbecken ist sauber.", arabic: "حوض الغسيل نظيف." },
      { german: "Ich wasche meine Hände.", arabic: "أغسل يدي." }
    ]
  },
  {
    id: 217,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Klo",
    arabic: "المرحاض",
    sentences: [
      { german: "Wo ist das Klo?", arabic: "أين المرحاض؟" },
      { german: "Das Klo ist hier links.", arabic: "المرحاض هنا على اليسار." }
    ]
  },
  {
    id: 218,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Handtuch",
    arabic: "المنشفة / الفوطة",
    sentences: [
      { german: "Das Handtuch ist trocken.", arabic: "المنشفة جافة." },
      { german: "Wo ist mein Handtuch?", arabic: "أين منشفتي؟" }
    ]
  },
  {
    id: 219,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Badetuch",
    arabic: "منشفة الاستحمام",
    sentences: [
      { german: "Das Badetuch ist groß.", arabic: "منشفة الاستحمام كبيرة." },
      { german: "Das Badetuch ist weich.", arabic: "منشفة الاستحمام ناعمة." }
    ]
  },
  {
    id: 220,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Geschirrtuch",
    arabic: "فوطة المطبخ / الأطباق",
    sentences: [
      { german: "Das Geschirrtuch ist sauber.", arabic: "فوطة المطبخ نظيفة." },
      { german: "Das Geschirrtuch hängt dort.", arabic: "فوطة المطبخ معلقة هناك." }
    ]
  },
  {
    id: 221,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Messer",
    arabic: "السكين",
    sentences: [
      { german: "Das Messer ist scharf.", arabic: "السكين حاد." },
      { german: "Ich brauche ein Messer.", arabic: "أحتاج إلى سكين." }
    ]
  },
  {
    id: 222,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Glas",
    arabic: "الكوب الزجاجي / الزجاج",
    sentences: [
      { german: "Das Glas ist voll.", arabic: "الكوب ممتلئ." },
      { german: "Ich trinke aus dem Glas.", arabic: "أشرب من الكوب." }
    ]
  },
  {
    id: 223,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Besteck",
    arabic: "أدوات المائدة",
    sentences: [
      { german: "Das Besteck liegt auf dem Tisch.", arabic: "أدوات المائدة على الطاولة." },
      { german: "Das Besteck ist sauber.", arabic: "أدوات المائدة نظيفة." }
    ]
  },
  {
    id: 224,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Geschirr",
    arabic: "الأواني / الصحون",
    sentences: [
      { german: "Das Geschirr ist neu.", arabic: "الأواني جديدة." },
      { german: "Wir spülen das Geschirr.", arabic: "نحن نغسل الصحون." }
    ]
  },
  {
    id: 225,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Tablett",
    arabic: "الصينية",
    sentences: [
      { german: "Das Tablett ist rund.", arabic: "الصينية مستديرة." },
      { german: "Der Tee steht auf dem Tablett.", arabic: "الشاي على الصينية." }
    ]
  },
  {
    id: 226,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Bügeleisen",
    arabic: "المكواة",
    sentences: [
      { german: "Das Bügeleisen ist heiß.", arabic: "المكواة ساخنة." },
      { german: "Ich stelle das Bügeleisen ab.", arabic: "أضع المكواة جانباً." }
    ]
  },
  {
    id: 227,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Kabel",
    arabic: "الكابل / السلك",
    sentences: [
      { german: "Das Kabel ist lang.", arabic: "الكابل طويل." },
      { german: "Wo ist das Kabel?", arabic: "أين الكابل؟" }
    ]
  },
  {
    id: 228,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Schloss",
    arabic: "القفل / القصر",
    sentences: [
      { german: "Das Schloss ist alt.", arabic: "القصر قديم." },
      { german: "Das Schloss ist groß.", arabic: "القصر كبير." }
    ]
  },
  {
    id: 229,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Tor",
    arabic: "البوابة",
    sentences: [
      { german: "Das Tor ist offen.", arabic: "البوابة مفتوحة." },
      { german: "Das Tor ist groß.", arabic: "البوابة كبيرة." }
    ]
  },
  {
    id: 230,
    categoryNum: 7,
    categoryTitle: "المنزل والغرف والأثاث بأداة (das)",
    german: "das Stockwerk",
    arabic: "الطابق / الدور",
    sentences: [
      { german: "Das Haus hat drei Stockwerke.", arabic: "المنزل له ثلاثة طوابق." },
      { german: "Wir wohnen im zweiten Stock.", arabic: "نسكن في الطابق الثاني." }
    ]
  },

  // الفئة 8: الطعام والمشروبات والمواد بأداة das
  {
    id: 231,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Brot",
    arabic: "الخبز",
    sentences: [
      { german: "Das Brot ist frisch.", arabic: "الخبز طازج." },
      { german: "Ich kaufe Brot.", arabic: "أشتري خبزاً." }
    ]
  },
  {
    id: 232,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Wasser",
    arabic: "الماء",
    sentences: [
      { german: "Das Wasser ist kalt.", arabic: "الماء بارد." },
      { german: "Ich trinke Wasser.", arabic: "أشرب ماءً." }
    ]
  },
  {
    id: 233,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Bier",
    arabic: "الجعة / البيرة",
    sentences: [
      { german: "Das Bier ist kalt.", arabic: "البيرة باردة." },
      { german: "Er bestellt ein Bier.", arabic: "هو يطلب بيرة." }
    ]
  },
  {
    id: 234,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Fleisch",
    arabic: "اللحم",
    sentences: [
      { german: "Das Fleisch ist gut.", arabic: "اللحم جيد." },
      { german: "Ich esse gern Fleisch.", arabic: "أحب أكل اللحم." }
    ]
  },
  {
    id: 235,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Rindfleisch",
    arabic: "لحم البقر",
    sentences: [
      { german: "Das Rindfleisch ist frisch.", arabic: "لحم البقر طازج." },
      { german: "Wir kaufen Rindfleisch.", arabic: "نشتري لحم بقر." }
    ]
  },
  {
    id: 236,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Schweinefleisch",
    arabic: "لحم الخنزير",
    sentences: [
      { german: "Das Wort ist bekannt.", arabic: "الكلمة معروفة." },
      { german: "Ich esse kein Schweinefleisch.", arabic: "لا آكل لحم الخنزير." }
    ]
  },
  {
    id: 237,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Lammfleisch",
    arabic: "لحم الضأن / الخروف",
    sentences: [
      { german: "Das Lammfleisch schmeckt gut.", arabic: "لحم الضأن طعمه لذيذ." },
      { german: "Wir essen Lammfleisch.", arabic: "نأكل لحم ضأن." }
    ]
  },
  {
    id: 238,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Ei",
    arabic: "البيضة",
    sentences: [
      { german: "Das Ei ist frisch.", arabic: "البيضة طازجة." },
      { german: "Ich esse ein Ei zum Frühstück.", arabic: "آكل بيضة في الإفطار." }
    ]
  },
  {
    id: 239,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Salz",
    arabic: "الملح",
    sentences: [
      { german: "Das Salz steht hier.", arabic: "الملح هنا." },
      { german: "Gib mir bitte das Salz.", arabic: "أعطني الملح من فضلك." }
    ]
  },
  {
    id: 240,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Öl",
    arabic: "الزيت",
    sentences: [
      { german: "Das Öl ist gut.", arabic: "الزيت جيد." },
      { german: "Wir brauchen Öl.", arabic: "نحتاج إلى زيت." }
    ]
  },
  {
    id: 241,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Olivenöl",
    arabic: "زيت الزيتون",
    sentences: [
      { german: "Das Olivenöl ist gesund.", arabic: "زيت الزيتون صحي." },
      { german: "Ich mag Olivenöl.", arabic: "أحب زيت الزيتون." }
    ]
  },
  {
    id: 242,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Mehl",
    arabic: "الدقيق / الطحين",
    sentences: [
      { german: "Das Mehl ist weiß.", arabic: "الدقيق أبيض." },
      { german: "Wir kaufen Mehl.", arabic: "نشتري دقيقاً." }
    ]
  },
  {
    id: 243,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Obst",
    arabic: "الفاكهة",
    sentences: [
      { german: "Das Obst ist frisch.", arabic: "الفاكهة طازجة." },
      { german: "Ich esse gern Obst.", arabic: "أحب أكل الفاكهة." }
    ]
  },
  {
    id: 244,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Gemüse",
    arabic: "الخضروات",
    sentences: [
      { german: "Das Gemüse ist gesund.", arabic: "الخضروات صحية." },
      { german: "Wir kaufen Gemüse.", arabic: "نشتري خضروات." }
    ]
  },
  {
    id: 245,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Eis",
    arabic: "الآيس كريم / الثلج",
    sentences: [
      { german: "Das Eis ist kalt.", arabic: "الآيس كريم بارد." },
      { german: "Ich esse ein Eis.", arabic: "آكل آيس كريم." }
    ]
  },
  {
    id: 246,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Frühstück",
    arabic: "الإفطار / الفطور",
    sentences: [
      { german: "Das Frühstück ist fertig.", arabic: "الإفطار جاهز." },
      { german: "Wir essen Frühstück.", arabic: "نتناول الإفطار." }
    ]
  },
  {
    id: 247,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Mittagessen",
    arabic: "وجبة الغداء",
    sentences: [
      { german: "Das Mittagessen ist um eins.", arabic: "الغداء في الواحدة." },
      { german: "Das Mittagessen schmeckt gut.", arabic: "الغداء طعمه لذيذ." }
    ]
  },
  {
    id: 248,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Abendessen",
    arabic: "وجبة العشاء",
    sentences: [
      { german: "Das Abendessen ist warm.", arabic: "العشاء دافئ." },
      { german: "Wir essen Abendessen.", arabic: "نتناول العشاء." }
    ]
  },
  {
    id: 249,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Abendbrot",
    arabic: "عشاء خفيف (خبز)",
    sentences: [
      { german: "Das Abendbrot ist einfach.", arabic: "العشاء الخفيف بسيط." },
      { german: "Wir essen Abendbrot.", arabic: "نتناول عشاءً خفيفاً." }
    ]
  },
  {
    id: 250,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Gericht",
    arabic: "الطبق / الوجبة",
    sentences: [
      { german: "Das Gericht ist lecker.", arabic: "الطبق لذيذ." },
      { german: "Ich bestelle ein Gericht.", arabic: "أطلب طبقاً." }
    ]
  },
  {
    id: 251,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Getränk",
    arabic: "المشروب",
    sentences: [
      { german: "Das Getränk ist kalt.", arabic: "المشروب بارد." },
      { german: "Möchtest du ein Getränk?", arabic: "هل تريد مشروباً؟" }
    ]
  },
  {
    id: 252,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Mineralwasser",
    arabic: "المياه المعدنية",
    sentences: [
      { german: "Das Mineralwasser ist frisch.", arabic: "المياه المعدنية منعشة." },
      { german: "Ich trinke Mineralwasser.", arabic: "أشرب مياهاً معدنية." }
    ]
  },
  {
    id: 253,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Leitungswasser",
    arabic: "ماء الصنبور / الحنفية",
    sentences: [
      { german: "Das Leitungswasser ist sauber.", arabic: "ماء الصنبور نظيف." },
      { german: "Ich trinke Leitungswasser.", arabic: "أشرب ماء الصنبور." }
    ]
  },
  {
    id: 254,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Steak",
    arabic: "شريحة لحم / ستيك",
    sentences: [
      { german: "Das Steak ist heiß.", arabic: "الستيك ساخن." },
      { german: "Er mag das Steak.", arabic: "هو يحب الستيك." }
    ]
  },
  {
    id: 255,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Schnitzel",
    arabic: "شريحة لحم مقلية",
    sentences: [
      { german: "Das Schnitzel schmeckt gut.", arabic: "الشنوتسل طعمه لذيذ." },
      { german: "Ich esse ein Schnitzel.", arabic: "آكل شنوتسل." }
    ]
  },
  {
    id: 256,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Popcorn",
    arabic: "الفشار",
    sentences: [
      { german: "Das Popcorn ist warm.", arabic: "الفشار دافئ." },
      { german: "Wir essen Popcorn im Kino.", arabic: "نأكل الفشار في السينما." }
    ]
  },
  {
    id: 257,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Müsli",
    arabic: "رقائق الحبوب / موسلي",
    sentences: [
      { german: "Das Müsli ist gesund.", arabic: "الموسلي صحي." },
      { german: "Ich esse Müsli morgens.", arabic: "آكل الموسلي صباحاً." }
    ]
  },
  {
    id: 258,
    categoryNum: 8,
    categoryTitle: "الطعام والمشروبات والمواد بأداة (das)",
    german: "das Gewürz",
    arabic: "التابل / البهار",
    sentences: [
      { german: "Das Gewürz riecht gut.", arabic: "البهار رائحته طيبة." },
      { german: "Wir brauchen ein Gewürz.", arabic: "نحتاج إلى بهار." }
    ]
  },

  // الفئة 9: المدرسة والتعليم واللغة بأداة das
  {
    id: 259,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Buch",
    arabic: "الكتاب",
    sentences: [
      { german: "Das Buch ist neu.", arabic: "الكتاب جديد." },
      { german: "Ich lese das Buch.", arabic: "أقرأ الكتاب." }
    ]
  },
  {
    id: 260,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Heft",
    arabic: "الكراسة / الدفتر",
    sentences: [
      { german: "Das Heft liegt hier.", arabic: "الكراسة هنا." },
      { german: "Ich schreibe ins Heft.", arabic: "أكتب في الكراسة." }
    ]
  },
  {
    id: 261,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Blatt",
    arabic: "الورقة / ورقة الشجر",
    sentences: [
      { german: "Das Blatt ist grün.", arabic: "الورقة خضراء." },
      { german: "Ich habe ein Blatt Papier.", arabic: "معي ورقة." }
    ]
  },
  {
    id: 262,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Papier",
    arabic: "الورق",
    sentences: [
      { german: "Das Papier ist weiß.", arabic: "الورق أبيض." },
      { german: "Wir brauchen Papier.", arabic: "نحتاج إلى ورق." }
    ]
  },
  {
    id: 263,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Wort",
    arabic: "الكلمة",
    sentences: [
      { german: "Das Wort ist kurz.", arabic: "الكلمة قصيرة." },
      { german: "Ich kenne das Wort.", arabic: "أعرف الكلمة." }
    ]
  },
  {
    id: 264,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Verb",
    arabic: "الفعل",
    sentences: [
      { german: "Das Verb steht hier.", arabic: "الفعل هنا." },
      { german: "Wir lernen ein Verb.", arabic: "نتعلم فعلاً." }
    ]
  },
  {
    id: 265,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Substantiv",
    arabic: "الاسم",
    sentences: [
      { german: "Das Substantiv hat einen Artikel.", arabic: "الاسم له أداة تعريف." },
      { german: "Das Substantiv ist großgeschrieben.", arabic: "الاسم يبدأ بحرف كبير." }
    ]
  },
  {
    id: 266,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Adjektiv",
    arabic: "الصفة",
    sentences: [
      { german: "Das Adjektiv beschreibt das Nomen.", arabic: "الصفة تصف الاسم." },
      { german: "Das Adjektiv ist neu.", arabic: "الصفة جديدة." }
    ]
  },
  {
    id: 267,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Adverb",
    arabic: "الظرف / الحال",
    sentences: [
      { german: "Das Adverb steht oft vorn.", arabic: "الظرف يأتي غالباً في البداية." },
      { german: "Das Wort ist ein Adverb.", arabic: "الكلمة ظرف." }
    ]
  },
  {
    id: 268,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Pronomen",
    arabic: "الضمير",
    sentences: [
      { german: "Das Pronomen ist kurz.", arabic: "الضمير قصير." },
      { german: "Ich übe das Pronomen.", arabic: "أتدرب على الضمير." }
    ]
  },
  {
    id: 269,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Thema",
    arabic: "الموضوع",
    sentences: [
      { german: "Das Thema ist interessant.", arabic: "الموضوع ممتع." },
      { german: "Wir sprechen über das Thema.", arabic: "نتحدث عن الموضوع." }
    ]
  },
  {
    id: 270,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Beispiel",
    arabic: "المثال",
    sentences: [
      { german: "Das Beispiel ist klar.", arabic: "المثال واضح." },
      { german: "Hier ist ein Beispiel.", arabic: "إليك مثالاً." }
    ]
  },
  {
    id: 271,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Ergebnis",
    arabic: "النتيجة",
    sentences: [
      { german: "Das Ergebnis ist gut.", arabic: "النتيجة جيدة." },
      { german: "Wir warten auf das Ergebnis.", arabic: "ننتظر النتيجة." }
    ]
  },
  {
    id: 272,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Problem",
    arabic: "المشكلة",
    sentences: [
      { german: "Das Problem ist klein.", arabic: "المشكلة صغيرة." },
      { german: "Wir lösen das Problem.", arabic: "نحن نحل المشكلة." }
    ]
  },
  {
    id: 273,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Rätsel",
    arabic: "اللغز",
    sentences: [
      { german: "Das Rätsel ist schwer.", arabic: "اللغز صعب." },
      { german: "Ich löse das Rätsel.", arabic: "أحل اللغز." }
    ]
  },
  {
    id: 274,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Wörterbuch",
    arabic: "القاموس / المعجم",
    sentences: [
      { german: "Das Wörterbuch ist dick.", arabic: "القاموس سميك." },
      { german: "Ich suche im Wörterbuch.", arabic: "أبحث في القاموس." }
    ]
  },
  {
    id: 275,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Lineal",
    arabic: "المسطرة",
    sentences: [
      { german: "Das Lineal ist lang.", arabic: "المسطرة طويلة." },
      { german: "Wo ist mein Lineal?", arabic: "أين مسطرتي؟" }
    ]
  },
  {
    id: 276,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Klassenzimmer",
    arabic: "الفصل الدراسي",
    sentences: [
      { german: "Das Klassenzimmer ist groß.", arabic: "الفصل الدراسي كبير." },
      { german: "Wir sind im Klassenzimmer.", arabic: "نحن في الفصل الدراسي." }
    ]
  },
  {
    id: 277,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Fach",
    arabic: "المادة الدراسية / التخصص",
    sentences: [
      { german: "Deutsch ist mein Lieblingsfach.", arabic: "الألمانية مادتي المفضلة." },
      { german: "Das Fach ist interessant.", arabic: "المادة ممتعة." }
    ]
  },
  {
    id: 278,
    categoryNum: 9,
    categoryTitle: "المدرسة والتعليم واللغة بأداة (das)",
    german: "das Wissen",
    arabic: "المعرفة / العلم",
    sentences: [
      { german: "Das Wissen hilft uns.", arabic: "المعرفة تساعدنا." },
      { german: "Er hat viel Wissen.", arabic: "لديه معرفة كثيرة." }
    ]
  },

  // الفئة 10: الطبيعة والحيوانات والجسم بأداة das
  {
    id: 279,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Tier",
    arabic: "الحيوان",
    sentences: [
      { german: "Das Tier ist klein.", arabic: "الحيوان صغير." },
      { german: "Ich mag Tiere.", arabic: "أحب الحيوانات." }
    ]
  },
  {
    id: 280,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Pferd",
    arabic: "الحصان",
    sentences: [
      { german: "Das Pferd läuft schnell.", arabic: "الحصان يجري بسرعة." },
      { german: "Das Pferd ist braun.", arabic: "الحصان بني." }
    ]
  },
  {
    id: 281,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Schaf",
    arabic: "الخروف / الغنم",
    sentences: [
      { german: "Das Schaf ist weiß.", arabic: "الخروف أبيض." },
      { german: "Das Schaf steht auf der Wiese.", arabic: "الخروف يقف في المرج." }
    ]
  },
  {
    id: 282,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Schwein",
    arabic: "الخنزير",
    sentences: [
      { german: "Das Schwein ist rosa.", arabic: "الخنزير وردي." },
      { german: "Das Schwein lebt auf dem Bauernhof.", arabic: "الخنزير يعيش في المزرعة." }
    ]
  },
  {
    id: 283,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Huhn",
    arabic: "الدجاجة",
    sentences: [
      { german: "Das Huhn legt Eier.", arabic: "الدجاجة تبيض." },
      { german: "Das Huhn ist klein.", arabic: "الدجاجة صغيرة." }
    ]
  },
  {
    id: 284,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Kamel",
    arabic: "الجمل",
    sentences: [
      { german: "Das Kamel ist groß.", arabic: "الجمل كبير." },
      { german: "Das Kamel lebt in der Wüste.", arabic: "الجمل يعيش في الصحراء." }
    ]
  },
  {
    id: 285,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Krokodil",
    arabic: "التمساح",
    sentences: [
      { german: "Das Krokodil ist grün.", arabic: "التمساح أخضر." },
      { german: "Das Krokodil schwimmt.", arabic: "التمساح يسبح." }
    ]
  },
  {
    id: 286,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Nilpferd",
    arabic: "فرس النهر",
    sentences: [
      { german: "Das Nilpferd ist schwer.", arabic: "فرس النهر ثقيل." },
      { german: "Das Nilpferd mag Wasser.", arabic: "فرس النهر يحب الماء." }
    ]
  },
  {
    id: 287,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Nashorn",
    arabic: "وحيد القرن",
    sentences: [
      { german: "Das Nashorn ist stark.", arabic: "وحيد القرن قوي." },
      { german: "Das Nashorn ist grau.", arabic: "وحيد القرن رمادي." }
    ]
  },
  {
    id: 288,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Reh",
    arabic: "الأيل الصغير / الظبي",
    sentences: [
      { german: "Das Reh ist scheu.", arabic: "الظبي خجول." },
      { german: "Das Reh lebt im Wald.", arabic: "الظبي يعيش في الغابة." }
    ]
  },
  {
    id: 289,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Insekt",
    arabic: "الحشرة",
    sentences: [
      { german: "Das Insekt ist sehr klein.", arabic: "الحشرة صغيرة جداً." },
      { german: "Das Insekt fliegt.", arabic: "الحشرة تطير." }
    ]
  },
  {
    id: 290,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Meer",
    arabic: "البحر",
    sentences: [
      { german: "Das Meer ist blau.", arabic: "البحر أزرق." },
      { german: "Wir schwimmen im Meer.", arabic: "نحن نسبح في البحر." }
    ]
  },
  {
    id: 291,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Land",
    arabic: "البلد / الريف / الأرض",
    sentences: [
      { german: "Das Land ist schön.", arabic: "البلد جميل." },
      { german: "Wir fahren aufs Land.", arabic: "نحن نذهب إلى الريف." }
    ]
  },
  {
    id: 292,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Feld",
    arabic: "الحقل",
    sentences: [
      { german: "Das Feld ist groß.", arabic: "الحقل كبير." },
      { german: "Das Feld ist grün.", arabic: "الحقل أخضر." }
    ]
  },
  {
    id: 293,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Gras",
    arabic: "العشب",
    sentences: [
      { german: "Das Gras ist grün.", arabic: "العشب أخضر." },
      { german: "Wir sitzen auf dem Gras.", arabic: "نجلس على العشب." }
    ]
  },
  {
    id: 294,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Feuer",
    arabic: "النار / الحريق",
    sentences: [
      { german: "Das Feuer ist heiß.", arabic: "النار ساخنة." },
      { german: "Das Feuer wärmt uns.", arabic: "النار تدفئنا." }
    ]
  },
  {
    id: 295,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Licht",
    arabic: "الضوء / النور",
    sentences: [
      { german: "Das Licht ist hell.", arabic: "الضوء ساطع." },
      { german: "Ich mache das Licht an.", arabic: "أشغل النور." }
    ]
  },
  {
    id: 296,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Wetter",
    arabic: "الطقس",
    sentences: [
      { german: "Das Wetter ist heute gut.", arabic: "الطقس اليوم جيد." },
      { german: "Wie ist das Wetter?", arabic: "كيف الطقس؟" }
    ]
  },
  {
    id: 297,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Gewitter",
    arabic: "العاصفة الرعدية",
    sentences: [
      { german: "Das Gewitter kommt bald.", arabic: "العاصفة الرعدية قادمة قريباً." },
      { german: "Das Gewitter ist laut.", arabic: "العاصفة الرعدية صاخبة." }
    ]
  },
  {
    id: 298,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Klima",
    arabic: "المناخ",
    sentences: [
      { german: "Das Klima ist hier warm.", arabic: "المناخ هنا دافئ." },
      { german: "Das Klima ändert sich.", arabic: "المناخ يتغير." }
    ]
  },
  {
    id: 299,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Auge",
    arabic: "العين",
    sentences: [
      { german: "Das Auge ist braun.", arabic: "العين بنية." },
      { german: "Ich habe zwei Augen.", arabic: "لدي عينان." }
    ]
  },
  {
    id: 300,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Ohr",
    arabic: "الأذن",
    sentences: [
      { german: "Das Ohr hört gut.", arabic: "الأذن تسمع جيداً." },
      { german: "Ich habe zwei Ohren.", arabic: "لدي أذنان." }
    ]
  },
  {
    id: 301,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Gesicht",
    arabic: "الوجه",
    sentences: [
      { german: "Das Gesicht lächelt.", arabic: "الوجه يبتسم." },
      { german: "Ich wasche mein Gesicht.", arabic: "أغسل وجهي." }
    ]
  },
  {
    id: 302,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Haar",
    arabic: "الشعر",
    sentences: [
      { german: "Das Haar ist schwarz.", arabic: "الشعر أسود." },
      { german: "Das Haar ist kurz.", arabic: "الشعر قصير." }
    ]
  },
  {
    id: 303,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Herz",
    arabic: "القلب",
    sentences: [
      { german: "Das Herz schlägt schnell.", arabic: "القلب ينبض بسرعة." },
      { german: "Das Herz ist stark.", arabic: "القلب قوي." }
    ]
  },
  {
    id: 304,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Gehirn",
    arabic: "الدماغ / المخ",
    sentences: [
      { german: "Das Gehirn denkt.", arabic: "الدماغ يفكر." },
      { german: "Das Gehirn ist wichtig.", arabic: "الدماغ مهم." }
    ]
  },
  {
    id: 305,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Blut",
    arabic: "الدم",
    sentences: [
      { german: "Das Blut ist rot.", arabic: "الدم أحمر." },
      { german: "Das Blut fließt.", arabic: "الدم يجري." }
    ]
  },
  {
    id: 306,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Bein",
    arabic: "الساق / الرجل",
    sentences: [
      { german: "Mein Bein tut weh.", arabic: "ساقي تؤلمني." },
      { german: "Ich habe zwei Beine.", arabic: "لدي ساقان." }
    ]
  },
  {
    id: 307,
    categoryNum: 10,
    categoryTitle: "الطبيعة والحيوانات والجسم بأداة (das)",
    german: "das Knie",
    arabic: "الركبة",
    sentences: [
      { german: "Das Knie ist gesund.", arabic: "الركبة سليمة." },
      { german: "Ich beuge das Knie.", arabic: "أثني الركبة." }
    ]
  },

  // الفئة 11: مفاهيم وأوقات وأشياء يومية بأداة das
  {
    id: 308,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Jahr",
    arabic: "السنة / العام",
    sentences: [
      { german: "Das Jahr hat zwölf Monate.", arabic: "السنة بها اثنا عشر شهراً." },
      { german: "Dieses Jahr ist gut.", arabic: "هذا العام جيد." }
    ]
  },
  {
    id: 309,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Wochenende",
    arabic: "عطلة نهاية الأسبوع",
    sentences: [
      { german: "Das Wochenende beginnt bald.", arabic: "عطلة نهاية الأسبوع تبدأ قريباً." },
      { german: "Am Wochenende habe ich frei.", arabic: "في عطلة نهاية الأسبوع أكون متفرغاً." }
    ]
  },
  {
    id: 310,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Viertel",
    arabic: "الربع",
    sentences: [
      { german: "Es ist Viertel nach drei.", arabic: "الساعة الثالثة والربع." },
      { german: "Ein Viertel ist genug.", arabic: "الربع كافٍ." }
    ]
  },
  {
    id: 311,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Geld",
    arabic: "المال / النقود",
    sentences: [
      { german: "Ich habe Geld dabei.", arabic: "معي نقود." },
      { german: "Das Geld liegt im Portemonnaie.", arabic: "النقود في المحفظة." }
    ]
  },
  {
    id: 312,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Geschenk",
    arabic: "الهدية",
    sentences: [
      { german: "Das Geschenk ist schön.", arabic: "الهدية جميلة." },
      { german: "Das Geschenk ist für dich.", arabic: "الهدية لك." }
    ]
  },
  {
    id: 313,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Kleid",
    arabic: "الفستان",
    sentences: [
      { german: "Das Kleid ist blau.", arabic: "الفستان أزرق." },
      { german: "Sie trägt ein neues Kleid.", arabic: "هي ترتدي فستاناً جديداً." }
    ]
  },
  {
    id: 314,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Hemd",
    arabic: "القميص",
    sentences: [
      { german: "Das Hemd ist weiß.", arabic: "القميص أبيض." },
      { german: "Ich kaufe ein Hemd.", arabic: "أشتري قميصاً." }
    ]
  },
  {
    id: 315,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das T-Shirt",
    arabic: "التيشيرت",
    sentences: [
      { german: "Das T-Shirt ist bequem.", arabic: "التيشيرت مريح." },
      { german: "Er trägt ein T-Shirt.", arabic: "هو يرتدي تيشيرت." }
    ]
  },
  {
    id: 316,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Fahrrad",
    arabic: "الدراجة الهوائية",
    sentences: [
      { german: "Mein Fahrrad ist neu.", arabic: "دراجتي جديدة." },
      { german: "Ich fahre mit dem Fahrrad.", arabic: "أركب الدراجة." }
    ]
  },
  {
    id: 317,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Schiff",
    arabic: "السفينة",
    sentences: [
      { german: "Das Schiff ist groß.", arabic: "السفينة كبيرة." },
      { german: "Das Schiff fährt auf dem Meer.", arabic: "السفينة تبحر في البحر." }
    ]
  },
  {
    id: 318,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Flugzeug",
    arabic: "الطائرة",
    sentences: [
      { german: "Das Flugzeug fliegt hoch.", arabic: "الطائرة تطير عالياً." },
      { german: "Das Flugzeug startet pünktlich.", arabic: "الطائرة تقلع في موعدها." }
    ]
  },
  {
    id: 319,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Motorrad",
    arabic: "الدراجة النارية",
    sentences: [
      { german: "Das Motorrad ist schnell.", arabic: "الدراجة النارية سريعة." },
      { german: "Er fährt Motorrad.", arabic: "هو يقود دراجة نارية." }
    ]
  },
  {
    id: 320,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Boot",
    arabic: "القارب",
    sentences: [
      { german: "Das Boot ist klein.", arabic: "القارب صغير." },
      { german: "Wir fahren mit dem Boot.", arabic: "نحن نركب القارب." }
    ]
  },
  {
    id: 321,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Werk",
    arabic: "العمل / المصنع / المؤلف",
    sentences: [
      { german: "Das Werk ist bekannt.", arabic: "العمل معروف." },
      { german: "Das Werk ist groß.", arabic: "المصنع كبير." }
    ]
  },
  {
    id: 322,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Stück",
    arabic: "القطعة",
    sentences: [
      { german: "Das Stück ist klein.", arabic: "القطعة صغيرة." },
      { german: "Ich möchte ein Stück Kuchen.", arabic: "أريد قطعة كيك." }
    ]
  },
  {
    id: 323,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Paar",
    arabic: "الزوج (من شيئين)",
    sentences: [
      { german: "Das Paar ist neu.", arabic: "الزوج جديد." },
      { german: "Ich kaufe ein Paar Schuhe.", arabic: "أشتري زوجاً من الأحذية." }
    ]
  },
  {
    id: 324,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Ende",
    arabic: "النهاية",
    sentences: [
      { german: "Das Ende ist nah.", arabic: "النهاية قريبة." },
      { german: "Das ist das Ende.", arabic: "هذه هي النهاية." }
    ]
  },
  {
    id: 325,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Ziel",
    arabic: "الهدف / الوجهة",
    sentences: [
      { german: "Mein Ziel ist klar.", arabic: "هدفي واضح." },
      { german: "Wir erreichen das Ziel.", arabic: "نحن نصل إلى الهدف." }
    ]
  },
  {
    id: 326,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Glück",
    arabic: "السعادة / الحظ",
    sentences: [
      { german: "Viel Glück!", arabic: "حظاً سعيداً!" },
      { german: "Das Glück ist groß.", arabic: "السعادة كبيرة." }
    ]
  },
  {
    id: 327,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Pech",
    arabic: "سوء الحظ",
    sentences: [
      { german: "Das war Pech.", arabic: "كان هذا سوء حظ." },
      { german: "Heute habe ich Pech.", arabic: "اليوم حظي سيئ." }
    ]
  },
  {
    id: 328,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Recht",
    arabic: "الحق / القانون",
    sentences: [
      { german: "Du hast recht.", arabic: "أنت محق." },
      { german: "Das Recht ist wichtig.", arabic: "الحق مهم." }
    ]
  },
  {
    id: 329,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Gesetz",
    arabic: "القانون / التشريع",
    sentences: [
      { german: "Das Gesetz gilt für alle.", arabic: "القانون يسري على الجميع." },
      { german: "Das Gesetz ist klar.", arabic: "القانون واضح." }
    ]
  },
  {
    id: 330,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Volk",
    arabic: "الشعب",
    sentences: [
      { german: "Das Volk feiert heute.", arabic: "الشعب يحتفل اليوم." },
      { german: "Das Volk ist friedlich.", arabic: "الشعب مسالم." }
    ]
  },
  {
    id: 331,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Amt",
    arabic: "المصلحة / الدائرة الحكومية",
    sentences: [
      { german: "Das Amt öffnet um acht.", arabic: "الدائرة تفتح في الثامنة." },
      { german: "Ich gehe zum Amt.", arabic: "أذهب إلى الدائرة." }
    ]
  },
  {
    id: 332,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Geschäft",
    arabic: "المحل / العمل التجاري",
    sentences: [
      { german: "Das Geschäft ist offen.", arabic: "المحل مفتوح." },
      { german: "Das Geschäft läuft gut.", arabic: "العمل يسير جيداً." }
    ]
  },
  {
    id: 333,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Kaufhaus",
    arabic: "المتجر الكبير",
    sentences: [
      { german: "Das Kaufhaus ist groß.", arabic: "المتجر الكبير ضخم." },
      { german: "Wir gehen ins Kaufhaus.", arabic: "نذهب إلى المتجر الكبير." }
    ]
  },
  {
    id: 334,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Krankenhaus",
    arabic: "المستشفى",
    sentences: [
      { german: "Das Krankenhaus ist nah.", arabic: "المستشفى قريب." },
      { german: "Das Krankenhaus ist groß.", arabic: "المستشفى كبير." }
    ]
  },
  {
    id: 335,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Rathaus",
    arabic: "دار البلدية",
    sentences: [
      { german: "Das Rathaus steht im Zentrum.", arabic: "دار البلدية في الوسط." },
      { german: "Das Rathaus ist alt.", arabic: "دار البلدية قديمة." }
    ]
  },
  {
    id: 336,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Schwimmbad",
    arabic: "المسبح",
    sentences: [
      { german: "Das Schwimmbad ist offen.", arabic: "المسبح مفتوح." },
      { german: "Wir gehen ins Schwimmbad.", arabic: "نذهب إلى المسبح." }
    ]
  },
  {
    id: 337,
    categoryNum: 11,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Stadion",
    arabic: "الملعب / الاستاد",
    sentences: [
      { german: "Das Stadion ist voll.", arabic: "الاستاد ممتلئ." },
      { german: "Das Stadion ist riesig.", arabic: "الاستاد ضخم جداً." }
    ]
  },

  // الفئة 12: كلمات إضافية شائعة بأداة das
  {
    id: 338,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Programm",
    arabic: "البرنامج",
    sentences: [
      { german: "Das Programm ist gut.", arabic: "البرنامج جيد." },
      { german: "Ich starte das Programm.", arabic: "أشغل البرنامج." }
    ]
  },
  {
    id: 339,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das System",
    arabic: "النظام",
    sentences: [
      { german: "Das System funktioniert.", arabic: "النظام يعمل." },
      { german: "Das System ist einfach.", arabic: "النظام بسيط." }
    ]
  },
  {
    id: 340,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Modell",
    arabic: "النموذج / الطراز",
    sentences: [
      { german: "Das Modell ist neu.", arabic: "الطراز جديد." },
      { german: "Ich mag das Modell.", arabic: "أحب هذا الطراز." }
    ]
  },
  {
    id: 341,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Produkt",
    arabic: "المنتج",
    sentences: [
      { german: "Das Produkt ist gut.", arabic: "المنتج جيد." },
      { german: "Wir testen das Produkt.", arabic: "نجرب المنتج." }
    ]
  },
  {
    id: 342,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Angebot",
    arabic: "العرض",
    sentences: [
      { german: "Das Angebot ist gut.", arabic: "العرض جيد." },
      { german: "Ich nehme das Angebot.", arabic: "أقبل العرض." }
    ]
  },
  {
    id: 343,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gebot",
    arabic: "الأمر / الفريضة",
    sentences: [
      { german: "Das Gebot ist klar.", arabic: "الأمر واضح." },
      { german: "Wir achten das Gebot.", arabic: "نحن نحترم الأمر." }
    ]
  },
  {
    id: 344,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Verbot",
    arabic: "الحظر / المنع",
    sentences: [
      { german: "Das Verbot gilt hier.", arabic: "الحظر سارٍ هنا." },
      { german: "Das Verbot ist klar.", arabic: "الحظر واضح." }
    ]
  },
  {
    id: 345,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Signal",
    arabic: "الإشارة",
    sentences: [
      { german: "Das Signal ist stark.", arabic: "الإشارة قوية." },
      { german: "Ich sehe das Signal.", arabic: "أرى الإشارة." }
    ]
  },
  {
    id: 346,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Symbol",
    arabic: "الرمز",
    sentences: [
      { german: "Das Symbol ist bekannt.", arabic: "الرمز معروف." },
      { german: "Ich sehe ein Symbol.", arabic: "أرى رمزاً." }
    ]
  },
  {
    id: 347,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Zeichen",
    arabic: "العلامة / الإشارة",
    sentences: [
      { german: "Das Zeichen ist klar.", arabic: "العلامة واضحة." },
      { german: "Das ist ein gutes Zeichen.", arabic: "هذه علامة جيدة." }
    ]
  },
  {
    id: 348,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Wunder",
    arabic: "الأعجوبة / المعجزة",
    sentences: [
      { german: "Das ist ein Wunder!", arabic: "هذه معجزة!" },
      { german: "Das Wunder ist groß.", arabic: "المعجزة عظيمة." }
    ]
  },
  {
    id: 349,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Geheimnis",
    arabic: "السر",
    sentences: [
      { german: "Das ist ein Geheimnis.", arabic: "هذا سر." },
      { german: "Ich bewahre das Geheimnis.", arabic: "أحفظ السر." }
    ]
  },
  {
    id: 350,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Ereignis",
    arabic: "الحدث",
    sentences: [
      { german: "Das Ereignis ist groß.", arabic: "الحدث كبير." },
      { german: "Das Ereignis war schön.", arabic: "الحدث كان جميلاً." }
    ]
  },
  {
    id: 351,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Erlebnis",
    arabic: "التجربة الحياتية / المغامرة",
    sentences: [
      { german: "Das Erlebnis war toll.", arabic: "التجربة كانت رائعة." },
      { german: "Ich vergesse das Erlebnis nicht.", arabic: "لا أنسى التجربة." }
    ]
  },
  {
    id: 352,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Verhältnis",
    arabic: "العلاقة / النسبة",
    sentences: [
      { german: "Das Verhältnis ist gut.", arabic: "العلاقة جيدة." },
      { german: "Das Verhältnis ist klar.", arabic: "النسبة واضحة." }
    ]
  },
  {
    id: 353,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gedächtnis",
    arabic: "الذاكرة",
    sentences: [
      { german: "Mein Gedächtnis ist gut.", arabic: "ذاكرتي جيدة." },
      { german: "Das Gedächtnis trainieren hilft.", arabic: "تدريب الذاكرة يساعد." }
    ]
  },
  {
    id: 354,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Bedürfnis",
    arabic: "الحاجة / المتطلب",
    sentences: [
      { german: "Das Bedürfnis ist normal.", arabic: "الحاجة طبيعية." },
      { german: "Jeder hat ein Bedürfnis.", arabic: "كل شخص لديه حاجة." }
    ]
  },
  {
    id: 355,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Hindernis",
    arabic: "العقبة / العائق",
    sentences: [
      { german: "Das Hindernis ist klein.", arabic: "العقبة صغيرة." },
      { german: "Wir schaffen das.", arabic: "سننجح في ذلك." }
    ]
  },
  {
    id: 356,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Bündnis",
    arabic: "التحالف",
    sentences: [
      { german: "Das Bündnis ist stark.", arabic: "التحالف قوي." },
      { german: "Das Bündnis hält.", arabic: "التحالف مستمر." }
    ]
  },
  {
    id: 357,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Zeugnis",
    arabic: "الشهادة المدرسية / الشهادة",
    sentences: [
      { german: "Das Zeugnis ist gut.", arabic: "الشهادة جيدة." },
      { german: "Ich bekomme mein Zeugnis.", arabic: "أستلم شهادتي." }
    ]
  },
  {
    id: 358,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Bild",
    arabic: "الصورة / اللوحة",
    sentences: [
      { german: "Das Bild ist schön.", arabic: "الصورة جميلة." },
      { german: "Das Bild hängt an der Wand.", arabic: "الصورة معلقة على الحائط." }
    ]
  },
  {
    id: 359,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gemälde",
    arabic: "اللوحة الفنية",
    sentences: [
      { german: "Das Gemälde ist alt.", arabic: "اللوحة الفنية قديمة." },
      { german: "Das Gemälde ist teuer.", arabic: "اللوحة الفنية غالية." }
    ]
  },
  {
    id: 360,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Lied",
    arabic: "الأغنية",
    sentences: [
      { german: "Das Lied ist schön.", arabic: "الأغنية جميلة." },
      { german: "Ich höre das Lied gern.", arabic: "أحب سماع الأغنية." }
    ]
  },
  {
    id: 361,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gedicht",
    arabic: "القصيدة الشعرية",
    sentences: [
      { german: "Das Gedicht ist kurz.", arabic: "القصيدة قصيرة." },
      { german: "Er liest ein Gedicht.", arabic: "هو يقرأ قصيدة." }
    ]
  },
  {
    id: 362,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Märchen",
    arabic: "الحكاية الخيالية",
    sentences: [
      { german: "Das Märchen ist schön.", arabic: "الحكاية الخيالية جميلة." },
      { german: "Das Kind hört ein Märchen.", arabic: "الطفل يسمع حكاية." }
    ]
  },
  {
    id: 363,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Spiel",
    arabic: "اللعبة / اللعب",
    sentences: [
      { german: "Das Spiel ist spannend.", arabic: "اللعبة مشوقة." },
      { german: "Wir spielen ein Spiel.", arabic: "نلعب لعبة." }
    ]
  },
  {
    id: 364,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Fest",
    arabic: "العيد / الاحتفال",
    sentences: [
      { german: "Das Fest ist morgen.", arabic: "الاحتفال غداً." },
      { german: "Wir feiern ein Fest.", arabic: "نحتفل بعيد." }
    ]
  },
  {
    id: 365,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Treffen",
    arabic: "اللقاء / الاجتماع",
    sentences: [
      { german: "Das Treffen ist heute.", arabic: "اللقاء اليوم." },
      { german: "Das Treffen ist um fünf.", arabic: "اللقاء في الخامسة." }
    ]
  },
  {
    id: 366,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gespräch",
    arabic: "المحادثة / الحوار",
    sentences: [
      { german: "Das Gespräch war gut.", arabic: "المحادثة كانت جيدة." },
      { german: "Wir führen ein Gespräch.", arabic: "نجري محادثة." }
    ]
  },
  {
    id: 367,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Wortspiel",
    arabic: "التلاعب بالألفاظ",
    sentences: [
      { german: "Das Wortspiel ist lustig.", arabic: "التلاعب بالألفاظ ظريف." },
      { german: "Ich verstehe das Wortspiel.", arabic: "أفهم التلاعب بالألفاظ." }
    ]
  },
  {
    id: 368,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Dachgeschoss",
    arabic: "الطابق العلوي / العلية",
    sentences: [
      { german: "Das Dachgeschoss ist gemütlich.", arabic: "العلية مريحة." },
      { german: "Er wohnt im Dachgeschoss.", arabic: "هو يسكن في العلية." }
    ]
  },
  {
    id: 369,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Erdgeschoss",
    arabic: "الطابق الأرضي",
    sentences: [
      { german: "Das Büro ist im Erdgeschoss.", arabic: "المكتب في الطابق الأرضي." },
      { german: "Das Erdgeschoss ist groß.", arabic: "الطابق الأرضي كبير." }
    ]
  },
  {
    id: 370,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Obergeschoss",
    arabic: "الطابق العلوي",
    sentences: [
      { german: "Das Zimmer ist im Obergeschoss.", arabic: "الغرفة في الطابق العلوي." },
      { german: "Das Obergeschoss ist hell.", arabic: "الطابق العلوي مضيء." }
    ]
  },
  {
    id: 371,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Untergeschoss",
    arabic: "الطابق السفلي",
    sentences: [
      { german: "Das Untergeschoss ist kühl.", arabic: "الطابق السفلي بارد." },
      { german: "Wir gehen ins Untergeschoss.", arabic: "ننزل إلى الطابق السفلي." }
    ]
  },
  {
    id: 372,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Treppenhaus",
    arabic: "بيت الدرج / السلم",
    sentences: [
      { german: "Das Treppenhaus ist sauber.", arabic: "بيت الدرج نظيف." },
      { german: "Das Licht im Treppenhaus brennt.", arabic: "الضوء في بيت الدرج يعمل." }
    ]
  },
  {
    id: 373,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Wohngebiet",
    arabic: "المنطقة السكنية",
    sentences: [
      { german: "Das Wohngebiet ist ruhig.", arabic: "المنطقة السكنية هادئة." },
      { german: "Das Wohngebiet ist grün.", arabic: "المنطقة السكنية خضراء." }
    ]
  },
  {
    id: 374,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Industriegebiet",
    arabic: "المنطقة الصناعية",
    sentences: [
      { german: "Das Industriegebiet liegt außerhalb.", arabic: "المنطقة الصناعية خارج المدينة." },
      { german: "Das Industriegebiet ist groß.", arabic: "المنطقة الصناعية كبيرة." }
    ]
  },
  {
    id: 375,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Stadtzentrum",
    arabic: "وسط المدينة",
    sentences: [
      { german: "Das Stadtzentrum ist belebt.", arabic: "وسط المدينة حيوي." },
      { german: "Wir fahren ins Stadtzentrum.", arabic: "نذهب إلى وسط المدينة." }
    ]
  },
  {
    id: 376,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Ausland",
    arabic: "الخارج / بلد أجنبي",
    sentences: [
      { german: "Er arbeitet im Ausland.", arabic: "هو يعمل في الخارج." },
      { german: "Reisen ins Ausland macht Spaß.", arabic: "السفر للخارج ممتع." }
    ]
  },
  {
    id: 377,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Inland",
    arabic: "الداخل / الوطن",
    sentences: [
      { german: "Wir reisen im Inland.", arabic: "نسافر داخل الوطن." },
      { german: "Das Inland ist schön.", arabic: "الداخل جميل." }
    ]
  },
  {
    id: 378,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Dorf",
    arabic: "القرية",
    sentences: [
      { german: "Das Dorf ist klein.", arabic: "القرية صغيرة." },
      { german: "Das Dorf ist ruhig.", arabic: "القرية هادئة." }
    ]
  },
  {
    id: 379,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Tal",
    arabic: "الوادي",
    sentences: [
      { german: "Das Tal ist grün.", arabic: "الوادي أخضر." },
      { german: "Das Tal liegt zwischen Bergen.", arabic: "الوادي يقع بين الجبال." }
    ]
  },
  {
    id: 380,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gebirge",
    arabic: "سلسلة جبال",
    sentences: [
      { german: "Das Gebirge ist hoch.", arabic: "سلسلة الجبال مرتفعة." },
      { german: "Wir sehen das Gebirge.", arabic: "نحن نرى سلسلة الجبال." }
    ]
  },
  {
    id: 381,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Ufer",
    arabic: "الشاطئ / الضفة",
    sentences: [
      { german: "Das Ufer ist nah.", arabic: "الضفة قريبة." },
      { german: "Wir sitzen am Ufer.", arabic: "نجلس على الضفة." }
    ]
  },
  {
    id: 382,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Weltall",
    arabic: "الفضاء الخارجي / الكون",
    sentences: [
      { german: "Das Weltall ist riesig.", arabic: "الفضاء الخارجي واسع جداً." },
      { german: "Sterne sind im Weltall.", arabic: "النجوم في الفضاء." }
    ]
  },
  {
    id: 383,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Universum",
    arabic: "الكون",
    sentences: [
      { german: "Das Universum ist groß.", arabic: "الكون واسع." },
      { german: "Wir lernen über das Universum.", arabic: "نتعلم عن الكون." }
    ]
  },
  {
    id: 384,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Sonnensystem",
    arabic: "النظام الشمسي",
    sentences: [
      { german: "Die Erde ist im Sonnensystem.", arabic: "الأرض في النظام الشمسي." },
      { german: "Das Sonnensystem ist spannend.", arabic: "النظام الشمسي ممتع." }
    ]
  },
  {
    id: 385,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gewächshaus",
    arabic: "الدفيئة / الصوبة الزجاجية",
    sentences: [
      { german: "Das Gewächshaus ist warm.", arabic: "الصوبة الزجاجية دافئة." },
      { german: "Dort wachsen Pflanzen.", arabic: "تنمو هناك نباتات." }
    ]
  },
  {
    id: 386,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Unkraut",
    arabic: "الأعشاب الضارة",
    sentences: [
      { german: "Wir entfernen das Unkraut.", arabic: "نزيل الأعشاب الضارة." },
      { german: "Im Garten wächst Unkraut.", arabic: "تنمو أعشاب ضارة في الحديقة." }
    ]
  },
  {
    id: 387,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Blattwerk",
    arabic: "أوراق الشجر",
    sentences: [
      { german: "Das Blattwerk ist dicht.", arabic: "أوراق الشجر كثيفة." },
      { german: "Das Blattwerk ist grün.", arabic: "أوراق الشجر خضراء." }
    ]
  },
  {
    id: 388,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Eisen",
    arabic: "الحديد",
    sentences: [
      { german: "Das Eisen ist schwer.", arabic: "الحديد ثقيل." },
      { german: "Das Eisen ist hart.", arabic: "الحديد صلب." }
    ]
  },
  {
    id: 389,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Kupfer",
    arabic: "النحاس",
    sentences: [
      { german: "Das Kupfer glänzt.", arabic: "النحاس يلمع." },
      { german: "Das Kabel ist aus Kupfer.", arabic: "الكابل مصنوع من النحاس." }
    ]
  },
  {
    id: 390,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Holz",
    arabic: "الخشب",
    sentences: [
      { german: "Das Holz ist warm.", arabic: "الخشب دافئ." },
      { german: "Der Tisch ist aus Holz.", arabic: "الطاولة من الخشب." }
    ]
  },
  {
    id: 391,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Metall",
    arabic: "المعدن",
    sentences: [
      { german: "Das Metall ist fest.", arabic: "المعدن صلب." },
      { german: "Das Metall ist kalt.", arabic: "المعدن بارد." }
    ]
  },
  {
    id: 392,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Plastik",
    arabic: "البلاستيك",
    sentences: [
      { german: "Das Plastik ist leicht.", arabic: "البلاستيك خفيف." },
      { german: "Die Flasche ist aus Plastik.", arabic: "الزجاجة من البلاستيك." }
    ]
  },
  {
    id: 393,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Leder",
    arabic: "الجلد",
    sentences: [
      { german: "Das Leder ist weich.", arabic: "الجلد ناعم." },
      { german: "Die Tasche ist aus Leder.", arabic: "الحقيبة من الجلد." }
    ]
  },
  {
    id: 394,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Wachs",
    arabic: "الشمع",
    sentences: [
      { german: "Das Wachs schmilzt.", arabic: "الشمع يذوب." },
      { german: "Die Kerze ist aus Wachs.", arabic: "الشمعة من الشمع." }
    ]
  },
  {
    id: 395,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gummi",
    arabic: "المطاط",
    sentences: [
      { german: "Das Gummi ist flexibel.", arabic: "المطاط مرن." },
      { german: "Der Ball ist aus Gummi.", arabic: "الكرة من المطاط." }
    ]
  },
  {
    id: 396,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Porzellan",
    arabic: "الخزف / البورسلين",
    sentences: [
      { german: "Das Porzellan ist weiß.", arabic: "البورسلين أبيض." },
      { german: "Die Tasse ist aus Porzellan.", arabic: "الفنجان من البورسلين." }
    ]
  },
  {
    id: 397,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Pulver",
    arabic: "المسحوق / البودرة",
    sentences: [
      { german: "Das Pulver ist fein.", arabic: "المسحوق ناعم." },
      { german: "Das Pulver ist weiß.", arabic: "المسحوق أبيض." }
    ]
  },
  {
    id: 398,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gift",
    arabic: "السم",
    sentences: [
      { german: "Das Gift ist gefährlich.", arabic: "السم خطير." },
      { german: "Das ist kein Spielzeug.", arabic: "هذه ليست لعبة." }
    ]
  },
  {
    id: 399,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Mittel",
    arabic: "الوسيلة / العلاج",
    sentences: [
      { german: "Das Mittel hilft gut.", arabic: "العلاج يساعد جيداً." },
      { german: "Das Mittel ist einfach.", arabic: "الوسيلة بسيطة." }
    ]
  },
  {
    id: 400,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Werkzeug",
    arabic: "الأداة / العدة",
    sentences: [
      { german: "Das Werkzeug liegt hier.", arabic: "العدة هنا." },
      { german: "Ich brauche Werkzeug.", arabic: "أحتاج إلى أداة." }
    ]
  },
  {
    id: 401,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gerät",
    arabic: "الجهاز / المعدة",
    sentences: [
      { german: "Das Gerät ist neu.", arabic: "الجهاز جديد." },
      { german: "Das Gerät funktioniert gut.", arabic: "الجهاز يعمل جيداً." }
    ]
  },
  {
    id: 402,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Fahrzeug",
    arabic: "المركبة",
    sentences: [
      { german: "Das Fahrzeug ist groß.", arabic: "المركبة كبيرة." },
      { german: "Das Fahrzeug fährt schnell.", arabic: "المركبة تسير بسرعة." }
    ]
  },
  {
    id: 403,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Raumschiff",
    arabic: "المركبة الفضائية",
    sentences: [
      { german: "Das Raumschiff fliegt ins All.", arabic: "المركبة الفضائية تطير للفضاء." },
      { german: "Das Raumschiff ist modern.", arabic: "المركبة الفضائية حديثة." }
    ]
  },
  {
    id: 404,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das U-Boot",
    arabic: "الغواصة",
    sentences: [
      { german: "Das U-Boot taucht tief.", arabic: "الغواصة تغوص عميقاً." },
      { german: "Das U-Boot ist unter Wasser.", arabic: "الغواصة تحت الماء." }
    ]
  },
  {
    id: 405,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Steuer",
    arabic: "عجلة القيادة / الضريبة",
    sentences: [
      { german: "Er sitzt am Steuer.", arabic: "هو يجلس خلف عجلة القيادة." },
      { german: "Das Steuer ist rund.", arabic: "عجلة القيادة مستديرة." }
    ]
  },
  {
    id: 406,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Bremslicht",
    arabic: "ضوء الفرامل",
    sentences: [
      { german: "Das Bremslicht ist rot.", arabic: "ضوء الفرامل أحمر." },
      { german: "Das Bremslicht leuchtet.", arabic: "ضوء الفرامل يضيء." }
    ]
  },
  {
    id: 407,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Kennzeichen",
    arabic: "لوحة الأرقام / العلامة المميزة",
    sentences: [
      { german: "Das Kennzeichen ist neu.", arabic: "اللوحة جديدة." },
      { german: "Ich sehe das Kennzeichen.", arabic: "أرى لوحة الأرقام." }
    ]
  },
  {
    id: 408,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Tempo",
    arabic: "السرعة / الإيقاع",
    sentences: [
      { german: "Das Tempo ist hoch.", arabic: "السرعة عالية." },
      { german: "Wir halten das Tempo.", arabic: "نحن نحافظ على السرعة." }
    ]
  },
  {
    id: 409,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Risiko",
    arabic: "المخاطرة / الخطر",
    sentences: [
      { german: "Das Risiko ist klein.", arabic: "المخاطرة صغيرة." },
      { german: "Wir prüfen das Risiko.", arabic: "نحن ندرس المخاطرة." }
    ]
  },
  {
    id: 410,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Abenteuer",
    arabic: "المغامرة",
    sentences: [
      { german: "Das Abenteuer beginnt.", arabic: "المغامرة تبدأ." },
      { german: "Das Abenteuer ist spannend.", arabic: "المغامرة مشوقة." }
    ]
  },
  {
    id: 411,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Geheimfach",
    arabic: "الدرج السري",
    sentences: [
      { german: "Das Geheimfach ist klein.", arabic: "الدرج السري صغير." },
      { german: "Niemand kennt das Geheimfach.", arabic: "لا أحد يعرف الدرج السري." }
    ]
  },
  {
    id: 412,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Pfand",
    arabic: "الرهن / وديعة الزجاجات",
    sentences: [
      { german: "Ich bringe das Pfand zurück.", arabic: "أعيد وديعة الزجاجات." },
      { german: "Das Pfand ist hier.", arabic: "الوديعة هنا." }
    ]
  },
  {
    id: 413,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Guthaben",
    arabic: "الرصيد",
    sentences: [
      { german: "Mein Guthaben reicht.", arabic: "رصيدي يكفي." },
      { german: "Ich prüfe mein Guthaben.", arabic: "أتحقق من رصيدي." }
    ]
  },
  {
    id: 414,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Darlehen",
    arabic: "القرض",
    sentences: [
      { german: "Das Darlehen ist klar.", arabic: "القرض واضح." },
      { german: "Das Darlehen läuft gut.", arabic: "القرض يسير جيداً." }
    ]
  },
  {
    id: 415,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Gehalt",
    arabic: "الراتب الشهري",
    sentences: [
      { german: "Das Gehalt kommt pünktlich.", arabic: "الراتب يأتي في موعده." },
      { german: "Das Gehalt ist gut.", arabic: "الراتب جيد." }
    ]
  },
  {
    id: 416,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Honorar",
    arabic: "الأتعاب المهنية",
    sentences: [
      { german: "Das Honorar ist fair.", arabic: "الأتعاب عادلة." },
      { german: "Wir zahlen das Honorar.", arabic: "ندفع الأتعاب." }
    ]
  },
  {
    id: 417,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Trinkgeld",
    arabic: "البقشيش / الإكرامية",
    sentences: [
      { german: "Das Trinkgeld ist nett.", arabic: "الإكرامية لطيفة." },
      { german: "Ich gebe Trinkgeld.", arabic: "أعطي إكرامية." }
    ]
  },
  {
    id: 418,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Kleingeld",
    arabic: "الفكة / العملات المعدنية",
    sentences: [
      { german: "Hast du Kleingeld?", arabic: "هل معك فكة؟" },
      { german: "Ich habe Kleingeld.", arabic: "معي فكة." }
    ]
  },
  {
    id: 419,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Scheinwerferlicht",
    arabic: "ضوء المصباح الأمامي",
    sentences: [
      { german: "Das Scheinwerferlicht ist hell.", arabic: "ضوء المصباح الأمامي ساطع." },
      { german: "Das Scheinwerferlicht hilft.", arabic: "ضوء المصباح الأمامي يساعد." }
    ]
  },
  {
    id: 420,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Tageslicht",
    arabic: "ضوء النهار",
    sentences: [
      { german: "Das Tageslicht ist hell.", arabic: "ضوء النهار ساطع." },
      { german: "Das Zimmer hat Tageslicht.", arabic: "الغرفة بها ضوء نهار." }
    ]
  },
  {
    id: 421,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Mondlicht",
    arabic: "ضوء القمر",
    sentences: [
      { german: "Das Mondlicht ist ruhig.", arabic: "ضوء القمر هادئ." },
      { german: "Das Mondlicht leuchtet.", arabic: "ضوء القمر يلمع." }
    ]
  },
  {
    id: 422,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Sternenlicht",
    arabic: "ضوء النجوم",
    sentences: [
      { german: "Das Sternenlicht ist schön.", arabic: "ضوء النجوم جميل." },
      { german: "In der Nacht gibt es Sternenlicht.", arabic: "في الليل يوجد ضوء النجوم." }
    ]
  },
  {
    id: 423,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Frühjahrsputz",
    arabic: "تنظيف الربيع",
    sentences: [
      { german: "Der Frühjahrsputz beginnt heute.", arabic: "تنظيف الربيع يبدأ اليوم." },
      { german: "Wir machen Frühjahrsputz.", arabic: "نقوم بتنظيف الربيع." }
    ]
  },
  {
    id: 424,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Neujahr",
    arabic: "رأس السنة الجديدة",
    sentences: [
      { german: "Frohes Neujahr!", arabic: "سنة جديدة سعيدة!" },
      { german: "Wir feiern Neujahr.", arabic: "نحتفل برأس السنة." }
    ]
  },
  {
    id: 425,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Jubiläum",
    arabic: "الذكرى السنوية / اليوبيل",
    sentences: [
      { german: "Das Jubiläum ist groß.", arabic: "الذكرى السنوية كبيرة." },
      { german: "Wir feiern das Jubiläum.", arabic: "نحتفل بالذكرى السنوية." }
    ]
  },
  {
    id: 426,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Frühstücksei",
    arabic: "بيضة الإفطار",
    sentences: [
      { german: "Das Frühstücksei ist warm.", arabic: "بيضة الإفطار دافئة." },
      { german: "Ich esse ein Frühstücksei.", arabic: "آكل بيضة إفطار." }
    ]
  },
  {
    id: 427,
    categoryNum: 12,
    categoryTitle: "كلمات إضافية شائعة بأداة (das)",
    german: "das Weltwunder",
    arabic: "أعجوبة الدنيا",
    sentences: [
      { german: "Das ist ein Weltwunder.", arabic: "هذه أعجوبة دنيا." },
      { german: "Das Weltwunder ist berühmt.", arabic: "أعجوبة الدنيا مشهورة." }
    ]
  },

  // الفئة 13: كلمات إضافية جديدة بأداة das (من 428 إلى 500)
  {
    id: 428,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Rathausplatz",
    arabic: "ساحة دار البلدية",
    sentences: [
      { german: "Der Platz ist groß.", arabic: "الساحة كبيرة." },
      { german: "Wir treffen uns dort.", arabic: "نلتقي هناك." }
    ]
  },
  {
    id: 429,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Kaufhausgebäude",
    arabic: "مبنى المتجر الكبير",
    sentences: [
      { german: "Das Gebäude ist hoch.", arabic: "المبنى مرتفع." },
      { german: "Das Gebäude ist modern.", arabic: "المبنى حديث." }
    ]
  },
  {
    id: 430,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Reisebüro",
    arabic: "وكالة السفر / السياحة",
    sentences: [
      { german: "Das Reisebüro ist offen.", arabic: "وكالة السفر مفتوحة." },
      { german: "Wir buchen im Reisebüro.", arabic: "نحجز في وكالة السفر." }
    ]
  },
  {
    id: 431,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Postamt",
    arabic: "مكتب البريد",
    sentences: [
      { german: "Das Postamt ist nah.", arabic: "مكتب البريد قريب." },
      { german: "Ich gehe zum Postamt.", arabic: "أذهب إلى مكتب البريد." }
    ]
  },
  {
    id: 432,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Finanzamt",
    arabic: "مكتب الضرائب / المالية",
    sentences: [
      { german: "Das Finanzamt ist hier.", arabic: "مكتب المالية هنا." },
      { german: "Das Finanzamt öffnet früh.", arabic: "مكتب المالية يفتح مبكراً." }
    ]
  },
  {
    id: 433,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Arbeitsamt",
    arabic: "مكتب العمل",
    sentences: [
      { german: "Das Arbeitsamt hilft.", arabic: "مكتب العمل يساعد." },
      { german: "Ich habe einen Termin.", arabic: "لدي موعد." }
    ]
  },
  {
    id: 434,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Jugendamt",
    arabic: "مكتب رعاية الشباب",
    sentences: [
      { german: "Das Jugendamt ist zuständig.", arabic: "مكتب رعاية الشباب مختص." },
      { german: "Das Amt ist in der Stadt.", arabic: "المكتب في المدينة." }
    ]
  },
  {
    id: 435,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Gesundheitsamt",
    arabic: "مكتب الصحة العامة",
    sentences: [
      { german: "Das Gesundheitsamt ist wichtig.", arabic: "مكتب الصحة مهم." },
      { german: "Das Amt ist geöffnet.", arabic: "المكتب مفتوح." }
    ]
  },
  {
    id: 436,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Sozialamt",
    arabic: "مكتب الشؤون الاجتماعية",
    sentences: [
      { german: "Das Sozialamt hilft Familien.", arabic: "مكتب الشؤون الاجتماعية يساعد الأسر." },
      { german: "Ich gehe zum Sozialamt.", arabic: "أذهب إلى مكتب الشؤون الاجتماعية." }
    ]
  },
  {
    id: 437,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Standesamt",
    arabic: "مكتب الأحوال المدنية / الزواج",
    sentences: [
      { german: "Das Standesamt ist im Zentrum.", arabic: "المكتب في الوسط." },
      { german: "Wir haben einen Termin.", arabic: "لدينا موعد." }
    ]
  },
  {
    id: 438,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Gericht",
    arabic: "المحكمة",
    sentences: [
      { german: "Das Gericht ist groß.", arabic: "المحكمة كبيرة." },
      { german: "Das Gericht entscheidet.", arabic: "المحكمة تقرر." }
    ]
  },
  {
    id: 439,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Gefängnis",
    arabic: "السجن",
    sentences: [
      { german: "Das Gefängnis ist sicher.", arabic: "السجن مؤمّن." },
      { german: "Das Gebäude ist groß.", arabic: "المبنى كبير." }
    ]
  },
  {
    id: 440,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Kloster",
    arabic: "الدير",
    sentences: [
      { german: "Das Kloster ist alt.", arabic: "الدير قديم." },
      { german: "Das Kloster ist ruhig.", arabic: "الدير هادئ." }
    ]
  },
  {
    id: 441,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Grab",
    arabic: "القبر",
    sentences: [
      { german: "Das Grab ist ruhig.", arabic: "القبر هادئ." },
      { german: "Wir besuchen das Grab.", arabic: "نزور القبر." }
    ]
  },
  {
    id: 442,
    categoryNum: 13,
    categoryTitle: "مفاهيم وأوقات وأشياء يومية بأداة (das)",
    german: "das Denkmal",
    arabic: "النصب التذكاري",
    sentences: [
      { german: "Das Denkmal ist alt.", arabic: "النصب التذكاري قديم." },
      { german: "Wir sehen das Denkmal.", arabic: "نرى النصب التذكاري." }
    ]
  },
  {
    id: 443,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Wahrzeichen",
    arabic: "المَعلم البارز / الرمز المميز",
    sentences: [
      { german: "Das Wahrzeichen ist berühmt.", arabic: "المعلم مشهور." },
      { german: "Jede Stadt hat ein Wahrzeichen.", arabic: "لكل مدينة معلماً بارزاً." }
    ]
  },
  {
    id: 444,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Königreich",
    arabic: "المملكة",
    sentences: [
      { german: "Das Königreich ist alt.", arabic: "المملكة قديمة." },
      { german: "Das Königreich war groß.", arabic: "المملكة كانت كبيرة." }
    ]
  },
  {
    id: 445,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Kaiserreich",
    arabic: "الإمبراطورية",
    sentences: [
      { german: "Das Kaiserreich ist Geschichte.", arabic: "الإمبراطورية أصبحت تاريخاً." },
      { german: "Das Kaiserreich war groß.", arabic: "الإمبراطورية كانت كبيرة." }
    ]
  },
  {
    id: 446,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Fürstentum",
    arabic: "الإمارة",
    sentences: [
      { german: "Das Fürstentum ist klein.", arabic: "الإمارة صغيرة." },
      { german: "Das Fürstentum liegt in Europa.", arabic: "الإمارة تقع في أوروبا." }
    ]
  },
  {
    id: 447,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Herzogtum",
    arabic: "الدوقية",
    sentences: [
      { german: "Das Herzogtum ist historisch.", arabic: "الدوقية تاريخية." },
      { german: "Das ist ein altes Wort.", arabic: "هذه كلمة قديمة." }
    ]
  },
  {
    id: 448,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Eigentum",
    arabic: "الملكية الخاصة",
    sentences: [
      { german: "Das ist mein Eigentum.", arabic: "هذه ملكيتي." },
      { german: "Wir achten fremdes Eigentum.", arabic: "نحترم ملكية الآخرين." }
    ]
  },
  {
    id: 449,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Heiligtum",
    arabic: "المقدس / المزار",
    sentences: [
      { german: "Das Heiligtum ist ruhig.", arabic: "المزار هادئ." },
      { german: "Das Heiligtum ist alt.", arabic: "المزار قديم." }
    ]
  },
  {
    id: 450,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Altertum",
    arabic: "العصور القديمة",
    sentences: [
      { german: "Das Altertum ist spannend.", arabic: "العصور القديمة مشوقة." },
      { german: "Wir lernen über das Altertum.", arabic: "نتعلم عن العصور القديمة." }
    ]
  },
  {
    id: 451,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Christentum",
    arabic: "المسيحية",
    sentences: [
      { german: "Das ist ein wichtiges Thema.", arabic: "هذا موضوع مهم." },
      { german: "Wir lernen darüber.", arabic: "نتعلم عنه." }
    ]
  },
  {
    id: 452,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Judentum",
    arabic: "اليهودية",
    sentences: [
      { german: "Das ist ein historisches Thema.", arabic: "هذا موضوع تاريخي." },
      { german: "Wir lesen darüber.", arabic: "نقرأ عنه." }
    ]
  },
  {
    id: 453,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Bürgertum",
    arabic: "البرجوازية / طبقة المواطنين",
    sentences: [
      { german: "Das Wort ist aus der Geschichte.", arabic: "الكلمة من التاريخ." },
      { german: "Wir besprechen das Thema.", arabic: "نناقش الموضوع." }
    ]
  },
  {
    id: 454,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Wachstum",
    arabic: "النمو",
    sentences: [
      { german: "Das Wachstum ist gut.", arabic: "النمو جيد." },
      { german: "Das Wachstum ist sichtbar.", arabic: "النمو واضح." }
    ]
  },
  {
    id: 455,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Brautpaar",
    arabic: "العروسان",
    sentences: [
      { german: "Das Brautpaar ist glücklich.", arabic: "العروسان سعيدان." },
      { german: "Wir gratulieren dem Brautpaar.", arabic: "نبارك للعروسين." }
    ]
  },
  {
    id: 456,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Ehepaar",
    arabic: "الزوجان",
    sentences: [
      { german: "Das Ehepaar ist nett.", arabic: "الزوجان لطيفان." },
      { german: "Das Ehepaar wohnt hier.", arabic: "الزوجان يسكنا هنا." }
    ]
  },
  {
    id: 457,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Liebespaar",
    arabic: "العاشقان",
    sentences: [
      { german: "Das Paar geht spazieren.", arabic: "الزوجان يتنزهان." },
      { german: "Das Paar ist fröhlich.", arabic: "الزوجان سعيدان." }
    ]
  },
  {
    id: 458,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Elternpaar",
    arabic: "الوالدان",
    sentences: [
      { german: "Das Elternpaar hilft.", arabic: "الوالدان يساعدان." },
      { german: "Das Elternpaar ist stolz.", arabic: "الوالدان فخوران." }
    ]
  },
  {
    id: 459,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Schuljahr",
    arabic: "السنة الدراسية",
    sentences: [
      { german: "Das Schuljahr beginnt bald.", arabic: "السنة الدراسية تبدأ قريباً." },
      { german: "Das Schuljahr ist lang.", arabic: "السنة الدراسية طويلة." }
    ]
  },
  {
    id: 460,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Kalenderjahr",
    arabic: "السنة الميلادية / التقويمية",
    sentences: [
      { german: "Das Kalenderjahr hat zwölf Monate.", arabic: "السنة الميلادية بها اثنا عشر شهراً." },
      { german: "Das Kalenderjahr endet im Dezember.", arabic: "السنة تنتهي في ديسمبر." }
    ]
  },
  {
    id: 461,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Jahrhundert",
    arabic: "القرن",
    sentences: [
      { german: "Ein Jahrhundert hat hundert Jahre.", arabic: "القرن مئة عام." },
      { german: "Das ist ein neues Jahrhundert.", arabic: "هذا قرن جديد." }
    ]
  },
  {
    id: 462,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Jahrtausend",
    arabic: "الألفية",
    sentences: [
      { german: "Ein Jahrtausend hat tausend Jahre.", arabic: "الألفية ألف عام." },
      { german: "Das Wort ist groß.", arabic: "الكلمة كبيرة." }
    ]
  },
  {
    id: 463,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Halbjahr",
    arabic: "نصف السنة",
    sentences: [
      { german: "Ein Halbjahr hat sechs Monate.", arabic: "نصف السنة ستة أشهر." },
      { german: "Das Halbjahr ist vorbei.", arabic: "نصف السنة انتهى." }
    ]
  },
  {
    id: 464,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Quartal",
    arabic: "الربع السنوي",
    sentences: [
      { german: "Ein Quartal hat drei Monate.", arabic: "الربع ثلاثة أشهر." },
      { german: "Das Quartal beginnt jetzt.", arabic: "الربع يبدأ الآن." }
    ]
  },
  {
    id: 465,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Semester",
    arabic: "الفصل الدراسي الجامعي",
    sentences: [
      { german: "Das Semester fängt an.", arabic: "الفصل الدراسي يبدأ." },
      { german: "Das Semester ist spannend.", arabic: "الفصل الدراسي ممتع." }
    ]
  },
  {
    id: 466,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Frühstücksbuffet",
    arabic: "بوفيه الإفطار",
    sentences: [
      { german: "Das Frühstücksbuffet ist groß.", arabic: "بوفيه الإفطار كبير." },
      { german: "Das Frühstücksbuffet ist lecker.", arabic: "بوفيه الإفطار لذيذ." }
    ]
  },
  {
    id: 467,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Abendbuffet",
    arabic: "بوفيه العشاء",
    sentences: [
      { german: "Das Abendbuffet ist warm.", arabic: "بوفيه العشاء دافئ." },
      { german: "Wir essen am Abendbuffet.", arabic: "نأكل من بوفيه العشاء." }
    ]
  },
  {
    id: 468,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Menü",
    arabic: "قائمة الطعام / الوجبة المتكاملة",
    sentences: [
      { german: "Das Menü ist gut.", arabic: "قائمة الطعام جيدة." },
      { german: "Ich wähle das Menü.", arabic: "أختار الوجبة المتكاملة." }
    ]
  },
  {
    id: 469,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Rezept",
    arabic: "الوصفة الطبية / وصفة الطبخ",
    sentences: [
      { german: "Das Rezept ist einfach.", arabic: "الوصفة بسيطة." },
      { german: "Ich habe ein gutes Rezept.", arabic: "لدي وصفة جيدة." }
    ]
  },
  {
    id: 470,
    categoryNum: 13,
    categoryTitle: "مجموعة إضافية جديدة بأداة (das)",
    german: "das Kochbuch",
    arabic: "كتاب الطبخ",
    sentences: [
      { german: "Das Kochbuch ist neu.", arabic: "كتاب الطبخ جديد." },
      { german: "Ich lese das Kochbuch.", arabic: "أقرأ كتاب الطبخ." }
    ]
  }
];

export default function DasWordsPage() {
  const firstItemId = dasWordsData[0]?.id;
  const [searchTerm, setSearchTerm] = useState("");
  const [openCardIds, setOpenCardIds] = useState(() =>
    firstItemId !== undefined ? { [firstItemId]: true } : {}
  );

  const speakGerman = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCardIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredWords = dasWordsData.filter((item) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      item.german.toLowerCase().includes(q) ||
      item.arabic.toLowerCase().includes(q) ||
      item.categoryTitle.toLowerCase().includes(q) ||
      String(item.id).includes(q)
    );
  });

  const groupedCategories = filteredWords.reduce((acc, item) => {
    const key = `${item.categoryNum}-${item.categoryTitle}`;
    if (!acc[key]) {
      acc[key] = {
        categoryNum: item.categoryNum,
        categoryTitle: item.categoryTitle,
        items: []
      };
    }
    acc[key].items.push(item);
    return acc;
  }, {});

  return (
    <div style={{ width: "100%", padding: 0, margin: 0, boxSizing: "border-box" }}>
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
          padding: 0;
        }
        .search-input {
          width: 100%;
          max-width: 100%;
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
          color: #22c55e;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 0;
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
          align-items: stretch;
          width: 100%;
          padding: 0;
          margin: 0;
          box-sizing: border-box;
        }
        .vocab-card {
          position: relative;
          width: 100%;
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
          margin: 0 auto 15px;
        }
        .vocab-card:hover,
        .vocab-card:active,
        .vocab-card:focus {
          border-color: #22c55e;
          width: 100%;
          max-width: 90%;
          transform: none;
          margin: 0 auto;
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
          direction: ltr;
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
          color: #22c55e;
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
          border: 1px solid rgba(34, 197, 94, 0.45);
          background: transparent;
          display: flex;
          align-items: stretch;
          gap: 6px;
          box-sizing: border-box;
          direction: ltr;
        }
        .sentence-arabic {
          width: 100%;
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
        .toggle-sentences-btn,
        .toggle-sentences-btn:hover,
        .toggle-sentences-btn:active,
        .toggle-sentences-btn:focus {
          transform: translateX(-50%);
        }
        .toggle-sentences-btn.show-btn {
          background-color: #16a34a;
          border-radius: 30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
          border-radius: 30px 6px;
        }
      `}</style>

      <h1 className="page-title">كلمات بأداة (das)</h1>

      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="ابحث بكلمة ألمانية أو عربية أو رقم أو فئة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {Object.values(groupedCategories).map((group) => (
        <div
          key={`${group.categoryNum}-${group.categoryTitle}`}
          style={{ width: "100%", padding: 0, margin: 0, boxSizing: "border-box" }}
        >
          <div className="category-heading">
            <span className="category-badge">{group.items.length}</span>
            <span>
              {group.categoryNum}. {group.categoryTitle}
            </span>
          </div>

          <div className="cards-container">
            {group.items.map((item) => {
              const isOpen = !!openCardIds[item.id];
              return (
                <div
                  key={item.id}
                  className="vocab-card"
                  onClick={() => speakGerman(item.german)}
                  title="اضغط للاستماع للنطق"
                >
                  <span className="item-number">{item.id}</span>

                  <span className="top-speaker-badge">
                    <span className="speaker-flip-left">🔊</span>
                  </span>

                  <div className="vocab-main-row">
                    <span className="german-word">{item.german}</span>
                    <span className="arabic-word">{item.arabic}</span>
                  </div>

                  {isOpen && (
                    <div
                      className="sentences-box"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.sentences.map((s, idx) => (
                        <div
                          key={idx}
                          className="sentence-row"
                          onClick={() => speakGerman(s.german)}
                          style={{ cursor: "pointer" }}
                          title="اضغط للاستماع للجملة"
                        >
                          <div className="sentence-german">{s.german}</div>
                          <div className="sentence-arabic">{s.arabic}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    className={`toggle-sentences-btn ${
                      isOpen ? "hide-btn" : "show-btn"
                    }`}
                    onClick={(e) => toggleCardSentences(item.id, e)}
                  >
                    {isOpen ? "إخفاء الجمل" : "عرض الجمل"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}