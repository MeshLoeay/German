import React, { useState } from 'react';

const allUniqueGermanCardsData = [
  // ================= مستوى A1 (1 - 66) =================
  { id: 1, level: "A1", german: "die Bank", meaning1: "المقعد", meaning2: "البنك", category: "معانٍ متعددة" },
  { id: 2, level: "A1", german: "das Schloss", meaning1: "القصر", meaning2: "القفل", category: "معانٍ متعددة" },
  { id: 3, level: "A1", german: "die Maus", meaning1: "الفأرة (حيوان)", meaning2: "فأرة الحاسوب", category: "معانٍ متعددة" },
  { id: 4, level: "A1", german: "die Birne", meaning1: "الكمثرى", meaning2: "المصباح الكهربائي", category: "معانٍ متعددة" },
  { id: 5, level: "A1", german: "der Hahn", meaning1: "الديك", meaning2: "صنبور الماء", category: "معانٍ متعددة" },
  { id: 6, level: "A1", german: "die Schlange", meaning1: "الأفعى", meaning2: "طابور الانتظار", category: "معانٍ متعددة" },
  { id: 7, level: "A1", german: "der Nagel", meaning1: "الظفر", meaning2: "المسمار", category: "معانٍ متعددة" },
  { id: 8, level: "A1", german: "das Blatt", meaning1: "الورقة (النبات)", meaning2: "الورقة (مستند)", category: "معانٍ متعددة" },
  { id: 9, level: "A1", german: "der Boden", meaning1: "الأرض / التربة", meaning2: "الأرضية", category: "معانٍ متعددة" },
  { id: 10, level: "A1", german: "der Stift", meaning1: "القلم", meaning2: "دبوس التثبيت / قلم التلوين", category: "معانٍ متعددة" },
  { id: 11, level: "A1", german: "die Mutter", meaning1: "الأم", meaning2: "صامولة", category: "معانٍ متعددة" },
  { id: 12, level: "A1", german: "der Schlüssel", meaning1: "المفتاح", meaning2: "مفتاح الحل", category: "معانٍ متعددة" },
  { id: 13, level: "A1", german: "der Stern", meaning1: "نجم في السماء", meaning2: "نجمة التقييم", category: "معانٍ متعددة" },
  { id: 14, level: "A1", german: "die Brücke", meaning1: "جسر", meaning2: "جسر الأسنان", category: "معانٍ متعددة" },
  { id: 15, level: "A1", german: "die Fliege", meaning1: "الذبابة", meaning2: "ربطة عنق فراشية", category: "معانٍ متعددة" },
  { id: 16, level: "A1", german: "der Zug", meaning1: "القطار", meaning2: "حركة في الشطرنج", category: "معانٍ متعددة" },
  { id: 17, level: "A1", german: "die Nadel", meaning1: "إبرة الخياطة", meaning2: "إبرة البوصلة", category: "معانٍ متعددة" },
  { id: 18, level: "A1", german: "der Kopf", meaning1: "الرأس", meaning2: "رأس الملفوف (الكرنب)", category: "معانٍ متعددة" },
  { id: 19, level: "A1", german: "der / das Messer", meaning1: "der Messer: عدّاد / مقياس", meaning2: "das Messer: السكين", category: "تختلف بالأداة" },
  { id: 20, level: "A1", german: "der Ball", meaning1: "الكرة", meaning2: "حفل رقص رسمي", category: "معانٍ متعددة" },
  { id: 21, level: "A1", german: "die Decke", meaning1: "البطانية / الغطاء", meaning2: "سقف الغرفة", category: "معانٍ متعددة" },
  { id: 22, level: "A1", german: "lernen × studieren", meaning1: "lernen: يتعلم (بشكل عام)", meaning2: "studieren: يدرس في الجامعة", category: "كلمات متشابهة" },
  { id: 23, level: "A1", german: "sprechen × sagen", meaning1: "sprechen: يتحدث", meaning2: "sagen: يقول", category: "كلمات متشابهة" },
  { id: 24, level: "A1", german: "hören × zuhören", meaning1: "hören: يسمع", meaning2: "zuhören: ينصت / يستمع بتركيز", category: "كلمات متشابهة" },
  { id: 25, level: "A1", german: "sehen × schauen", meaning1: "sehen: يرى", meaning2: "schauen: ينظر / يشاهد", category: "كلمات متشابهة" },
  { id: 26, level: "A1", german: "wohnen × leben", meaning1: "wohnen: يسكن (في مكان)", meaning2: "leben: يعيش (حياة)", category: "كلمات متشابهة" },
  { id: 27, level: "A1", german: "fragen × antworten", meaning1: "fragen: يسأل", meaning2: "antworten: يجيب", category: "كلمات متشابهة" },
  { id: 28, level: "A1", german: "fahren × gehen", meaning1: "fahren: يذهب بوسيلة نقل", meaning2: "gehen: يمشي / يذهب سيراً", category: "كلمات متشابهة" },
  { id: 29, level: "A1", german: "die Tasche", meaning1: "الحقيبة / الشنطة", meaning2: "جيب البنطال أو المعطف", category: "معانٍ متعددة" },
  { id: 30, level: "A1", german: "das Glas", meaning1: "الكوب الزجاجي", meaning2: "مادة الزجاج", category: "معانٍ متعددة" },
  { id: 31, level: "A1", german: "der Platz", meaning1: "المكان / المقعد", meaning2: "الميدان أو الساحة", category: "معانٍ متعددة" },
  { id: 32, level: "A1", german: "die Uhr", meaning1: "ساعة اليد أو الحائط", meaning2: "الوقت / الساعة الزمنية", category: "معانٍ متعددة" },
  { id: 33, level: "A1", german: "groß × hoch", meaning1: "groß: كبير (حجم / طول شخص)", meaning2: "hoch: عالٍ / مرتفع (مبنى / جبل)", category: "كلمات متشابهة" },
  { id: 34, level: "A1", german: "das Wasser", meaning1: "الماء (للشرب والاستخدام)", meaning2: "المسطح المائي أو البحر/النهر (في بعض التعبيرات)", category: "معانٍ متعددة" },
  { id: 35, level: "A1", german: "der Tisch", meaning1: "الطاولة أو المائدة", meaning2: "الوجبة على المائدة (في تعبيرات مثل bei Tisch)", category: "معانٍ متعددة" },
  { id: 36, level: "A1", german: "gut × schön", meaning1: "gut: جيد أو صالح أو مفيد", meaning2: "schön: جميل أو رائع أو لطيف", category: "كلمات متشابهة" },
  { id: 37, level: "A1", german: "das Fenster", meaning1: "النافذة أو الشباك", meaning2: "إطار أو نافذة على شاشة الحاسوب", category: "معانٍ متعددة" },
  { id: 38, level: "A1", german: "das Bild", meaning1: "الصورة أو اللوحة الفنية", meaning2: "المنظر أو المشهد البصري", category: "معانٍ متعددة" },
  { id: 39, level: "A1", german: "der Bus", meaning1: "الحافلة أو الأتوبيس", meaning2: "ناقل بيانات (في الحاسوب)", category: "معانٍ متعددة" },
  { id: 40, level: "A1", german: "trinken × essen", meaning1: "trinken: يشرب السوائل", meaning2: "essen: يأكل الطعام", category: "كلمات متشابهة" },
  { id: 41, level: "A1", german: "alt × jung", meaning1: "alt: كبير في السن أو قديم", meaning2: "jung: شاب أو صغير السن أو حديث", category: "كلمات متشابهة" },
  { id: 42, level: "A1", german: "richtig × falsch", meaning1: "richtig: صحيح أو صائب", meaning2: "falsch: خاطئ أو مزيف", category: "كلمات متشابهة" },
  { id: 43, level: "A1", german: "das Zimmer", meaning1: "الغرفة أو الحجرة", meaning2: "غرفة فندقية أو مستأجرة", category: "معانٍ متعددة" },
  { id: 44, level: "A1", german: "der Tag", meaning1: "النهار أو اليوم", meaning2: "فترة النهار مقابل الليل (bei Tag)", category: "معانٍ متعددة" },
  { id: 45, level: "A1", german: "das Wort", meaning1: "الكلمة (في اللغة)", meaning2: "الوعد أو الكلمة الشفهية (ein Wort halten)", category: "معانٍ متعددة" },
  { id: 46, level: "A1", german: "machen × tun", meaning1: "machen: يفعل أو يصنع (الأكثر شيوعاً في اليومي)", meaning2: "tun: يفعل أو يتصرف أو يقوم بعمل", category: "كلمات متشابهة" },
  { id: 47, level: "A1", german: "neu × altmodisch", meaning1: "neu: جديد أو حديث", meaning2: "altmodisch: قديم الطراز أو تقليدي في المظهر", category: "كلمات متشابهة" },
  { id: 48, level: "A1", german: "die Straße", meaning1: "الشارع أو الطريق المعبد داخل المدينة", meaning2: "المسافة أو الطريق (في بعض التعبيرات اليومية)", category: "معانٍ متعددة" },
  { id: 49, level: "A1", german: "der Name", meaning1: "الاسم الشخصي أو الكامل", meaning2: "السمعة أو الاسم التجاري (einen Namen machen)", category: "معانٍ متعددة" },
  { id: 50, level: "A1", german: "das Geld", meaning1: "النقود أو المال", meaning2: "الثروة أو رأس المال المتاح", category: "معانٍ متعددة" },
  { id: 51, level: "A1", german: "aufmachen × zumachen (Alltag)", meaning1: "aufmachen: يفتح (باباً أو نافذة أو علبة)", meaning2: "zumachen: يغلق أو يطوي (باباً أو كتاباً أو محلاً)", category: "كلمات متشابهة" },
  { id: 52, level: "A1", german: "hell × dunkel", meaning1: "hell: مضيء أو ساطع أو فاتح اللون", meaning2: "dunkel: مظلم أو قاتم أو داكن اللون", category: "كلمات متشابهة" },
  { id: 53, level: "A1", german: "das Buch", meaning1: "الكتاب (مطبوع أو رقمي)", meaning2: "دفتر الحسابات أو السجل (في بعض التعبيرات)", category: "معانٍ متعددة" },
  { id: 54, level: "A1", german: "der Freund", meaning1: "الصديق أو الرفيق", meaning2: "الحبيب أو الشريك العاطفي", category: "معانٍ متعددة" },
  { id: 55, level: "A1", german: "die Stadt", meaning1: "المدينة الكبيرة أو الحضرية", meaning2: "وسط المدينة (في تعبيرات مثل in die Stadt gehen)", category: "معانٍ متعددة" },
  { id: 56, level: "A1", german: "kommen × gehen", meaning1: "kommen: يأتي أو يحضر إلى مكان", meaning2: "gehen: يذهب أو يغادر مكاناً", category: "كلمات متشابهة" },
  { id: 57, level: "A1", german: "kalt × warm", meaning1: "kalt: بارد (طقس، مشروب، أو تعامل)", meaning2: "warm: دافئ أو حميمي (طقس أو مشاعر)", category: "كلمات متشابهة" },
  { id: 58, level: "A1", german: "das Auto", meaning1: "السيارة أو العربية", meaning2: "مركبة خاصة (مقابل النقل العام)", category: "معانٍ متعددة" },
  { id: 59, level: "A1", german: "die Schule", meaning1: "المدرسة (المبنى أو المؤسسة)", meaning2: "الدراسة أو الحصص المدرسية (in der Schule)", category: "معانٍ متعددة" },
  { id: 60, level: "A1", german: "das Brot", meaning1: "الخبز أو العيش", meaning2: "شطيرة أو وجبة خفيفة بالخبز (ein Brot essen)", category: "معانٍ متعددة" },
  { id: 61, level: "A1", german: "kaufen × bestellen", meaning1: "kaufen: يشتري شيئاً من متجر أو سوق", meaning2: "bestellen: يطلب (طعاماً في مطعم أو منتجاً أونلاين أو موعداً)", category: "كلمات متشابهة" },
  { id: 62, level: "A1", german: "nah × fern", meaning1: "nah: قريب (في المكان أو الزمن)", meaning2: "fern: بعيد أو ناءٍ", category: "كلمات متشابهة" },
  { id: 63, level: "A1", german: "die Tür", meaning1: "الباب (باب غرفة أو شقة أو سيارة)", meaning2: "المدخل أو المنفذ (vor der Tür)", category: "معانٍ متعددة" },
  { id: 64, level: "A1", german: "der Apfel", meaning1: "التفاحة (فاكهة)", meaning2: "شيء يشبه التفاحة في الشكل أو التسمية (مثل Erdapfel)", category: "معانٍ متعددة" },
  { id: 65, level: "A1", german: "die Zeit", meaning1: "الوقت أو الزمن أو الفترة", meaning2: "الموسم أو العصر (zu meiner Zeit)", category: "معانٍ متعددة" },
  { id: 66, level: "A1", german: "schlafen × einschlafen", meaning1: "schlafen: ينام (حالة النوم)", meaning2: "einschlafen: يخلد إلى النوم أو يغفو (بداية النوم)", category: "كلمات متشابهة" },

  // ================= مستوى A2 (67 - 134) =================
  { id: 67, level: "A2", german: "klein × niedrig", meaning1: "klein: صغير الحجم أو قصير القامة", meaning2: "niedrig: منخفض الارتفاع أو متدنٍ (سعر أو درجة)", category: "كلمات متشابهة" },
  { id: 68, level: "A2", german: "der Flügel", meaning1: "الجناح", meaning2: "البيانو الكبير", category: "معانٍ متعددة" },
  { id: 69, level: "A2", german: "die Krone", meaning1: "التاج", meaning2: "تاج السن", category: "معانٍ متعددة" },
  { id: 70, level: "A2", german: "die Wurzel", meaning1: "جذر النبات", meaning2: "الجذر التربيعي", category: "معانٍ متعددة" },
  { id: 71, level: "A2", german: "der Strahl", meaning1: "الشعاع (ضوء)", meaning2: "نفات الماء", category: "معانٍ متعددة" },
  { id: 72, level: "A2", german: "die Rinde", meaning1: "القشرة (شجرة)", meaning2: "القشرة (الخبز)", category: "معانٍ متعددة" },
  { id: 73, level: "A2", german: "der Schalter", meaning1: "مفتاح كهربائي", meaning2: "شباك الخدمة", category: "معانٍ متعددة" },
  { id: 74, level: "A2", german: "der Läufer", meaning1: "العدّاء", meaning2: "قطعة الفيل (في الشطرنج)", category: "معانٍ متعددة" },
  { id: 75, level: "A2", german: "die Batterie", meaning1: "بطارية كهربائية", meaning2: "بطارية المدفعية", category: "معانٍ متعددة" },
  { id: 76, level: "A2", german: "die Rolle", meaning1: "بكرة (خيط)", meaning2: "دور تمثيلي", category: "معانٍ متعددة" },
  { id: 77, level: "A2", german: "das Gericht", meaning1: "المحكمة", meaning2: "طبق الطعام", category: "معانٍ متعددة" },
  { id: 78, level: "A2", german: "die Schale", meaning1: "الوعاء", meaning2: "قشرة الفاكهة", category: "معانٍ متعددة" },
  { id: 79, level: "A2", german: "der Pass", meaning1: "جواز السفر", meaning2: "تمريرة الكرة", category: "معانٍ متعددة" },
  { id: 80, level: "A2", german: "die Kette", meaning1: "سلسلة معدنية", meaning2: "سلسلة متاجر", category: "معانٍ متعددة" },
  { id: 81, level: "A2", german: "das Netz", meaning1: "شبكة الصيد", meaning2: "شبكة الإنترنت", category: "معانٍ متعددة" },
  { id: 82, level: "A2", german: "die Note", meaning1: "العلامة (في المدرسة)", meaning2: "النغمة الموسيقية", category: "معانٍ متعددة" },
  { id: 83, level: "A2", german: "die Scheibe", meaning1: "لوح زجاجي (زجاج)", meaning2: "شريحة خبز", category: "معانٍ متعددة" },
  { id: 84, level: "A2", german: "der Block", meaning1: "دفتر الملاحظات", meaning2: "كتلة حجرية", category: "معانٍ متعددة" },
  { id: 85, level: "A2", german: "der Ring", meaning1: "الخاتم", meaning2: "حلبة الملاكمة", category: "معانٍ متعددة" },
  { id: 86, level: "A2", german: "die Wäsche", meaning1: "الملابس المراد غسلها", meaning2: "عملية الغسل (الغسيل)", category: "معانٍ متعددة" },
  { id: 87, level: "A2", german: "der Löffel", meaning1: "الملعقة", meaning2: "أذن الأرنب", category: "معانٍ متعددة" },
  { id: 88, level: "A2", german: "der Strom", meaning1: "التيار الكهربائي", meaning2: "نهر كبير", category: "معانٍ متعددة" },
  { id: 89, level: "A2", german: "der See / die See", meaning1: "der See: البحيرة", meaning2: "die See: البحر", category: "تختلف بالأداة" },
  { id: 90, level: "A2", german: "kennen × wissen", meaning1: "kennen: يعرف شخصاً أو مكاناً", meaning2: "wissen: يعرف معلومة أو حقيقة", category: "كلمات متشابهة" },
  { id: 91, level: "A2", german: "bringen × holen", meaning1: "bringen: يُحضر إلى", meaning2: "holen: يذهب ليجلب", category: "كلمات متشابهة" },
  { id: 92, level: "A2", german: "liegen × legen", meaning1: "liegen: يكون مستلقياً / موضوعاً", meaning2: "legen: يضع شيئاً (أفقياً)", category: "كلمات متشابهة" },
  { id: 93, level: "A2", german: "stehen × stellen", meaning1: "stehen: يقف", meaning2: "stellen: يضع واقفاً", category: "كلمات متشابهة" },
  { id: 94, level: "A2", german: "sitzen × setzen", meaning1: "sitzen: يجلس", meaning2: "setzen: يُجلس / يجلس شيئاً", category: "كلمات متشابهة" },
  { id: 95, level: "A2", german: "finden × suchen", meaning1: "finden: يجد", meaning2: "suchen: يبحث", category: "كلمات متشابهة" },
  { id: 96, level: "A2", german: "der Brief", meaning1: "الخطاب / الرسالة الورقية", meaning2: "ورقة اللعب (في بعض الألعاب)", category: "معانٍ متعددة" },
  { id: 97, level: "A2", german: "die Seite", meaning1: "الصفحة (في كتاب)", meaning2: "الجانب أو الاتجاه", category: "معانٍ متعددة" },
  { id: 98, level: "A2", german: "der Hafen", meaning1: "الميناء البحري", meaning2: "المرفأ أو المأوى (مجازياً)", category: "معانٍ متعددة" },
  { id: 99, level: "A2", german: "kurz × knapp", meaning1: "kurz: قصير (مدة أو مسافة)", meaning2: "knapp: شحيح / بالكاد يكفي", category: "كلمات متشابهة" },
  { id: 100, level: "A2", german: "lieb × nett", meaning1: "lieb: عزيز / حنون / لطيف", meaning2: "nett: مهذب / ظريف في التعامل", category: "كلمات متشابهة" },
  { id: 101, level: "A2", german: "das Licht", meaning1: "الضوء أو الإنارة", meaning2: "المصباح أو الشمعة (في تعبيرات معينة)", category: "معانٍ متعددة" },
  { id: 102, level: "A2", german: "die Luft", meaning1: "الهواء المحيط", meaning2: "المتنفس أو المساحة الحرة", category: "معانٍ متعددة" },
  { id: 103, level: "A2", german: "leicht × einfach", meaning1: "leicht: خفيف الوزن أو سهل", meaning2: "einfach: بسيط أو سهل أو بكل بساطة", category: "كلمات متشابهة" },
  { id: 104, level: "A2", german: "die Luftpost", meaning1: "البريد الجوي", meaning2: "طرد أو رسالة مرسلة جواً", category: "معانٍ متعددة" },
  { id: 105, level: "A2", german: "das Spiel", meaning1: "اللعبة أو اللعب", meaning2: "المباراة (في الرياضة)", category: "معانٍ متعددة" },
  { id: 106, level: "A2", german: "der Preis", meaning1: "السعر أو الثمن", meaning2: "الجائزة أو المكافأة", category: "معانٍ متعددة" },
  { id: 107, level: "A2", german: "schicken × senden", meaning1: "schicken: يرسل أو يبعث (شائع ويومي)", meaning2: "senden: يرسل أو يبث (رسمي أو إعلامي)", category: "كلمات متشابهة" },
  { id: 108, level: "A2", german: "helfen × helfen bei", meaning1: "helfen + Dativ: يساعد شخصاً مباشرة", meaning2: "helfen bei: يساعد في مهمة أو عمل معين", category: "كلمات متشابهة" },
  { id: 109, level: "A2", german: "sauber × rein", meaning1: "sauber: نظيف أو مرتب (خالي من الأوساخ)", meaning2: "rein: نقي أو صافي أو خالص", category: "كلمات متشابهة" },
  { id: 110, level: "A2", german: "die Karte (Fahrkarte)", meaning1: "تذكرة سفر أو دخول (Fahrkarte / Eintrittskarte)", meaning2: "بطاقة بريدية أو قائمة طعام (Speisekarte)", category: "معانٍ متعددة" },
  { id: 111, level: "A2", german: "die Kasse (Bank)", meaning1: "صندوق النقود أو الخزينة", meaning2: "شباك الدفع أو الصراف (في بنك أو متجر)", category: "معانٍ متعددة" },
  { id: 112, level: "A2", german: "der Urlaub × die Ferien", meaning1: "Urlaub: إجازة عمل أو راحة سنوية", meaning2: "Ferien: عطلة مدرسية أو جامعية", category: "كلمات متشابهة" },
  { id: 113, level: "A2", german: "bekannt × berühmt", meaning1: "bekannt: معروف أو مألوف أو مشهور نسبياً", meaning2: "berühmt: مشهور عالمياً أو ذائع الصيت جداً", category: "كلمات متشابهة" },
  { id: 114, level: "A2", german: "besuchen × besuchen gehen", meaning1: "besuchen: يزور شخصاً أو مكاناً", meaning2: "teilnehmen an: يشارك أو يحضر فعالية أو دورة", category: "كلمات متشابهة" },
  { id: 115, level: "A2", german: "der Termin", meaning1: "الموعد المحدد (طبيب، مقابلة، اجتماع)", meaning2: "المهلة النهائية أو التاريخ المقرر لإنجاز أمر", category: "معانٍ متعددة" },
  { id: 116, level: "A2", german: "die Prüfung", meaning1: "الامتحان أو الاختبار", meaning2: "الفحص أو التحقق أو التدقيق", category: "معانٍ متعددة" },
  { id: 117, level: "A2", german: "der Wunsch", meaning1: "الأمنية أو الرغبة", meaning2: "الطلب المهذب أو الاقتراح (auf Wunsch)", category: "معانٍ متعددة" },
  { id: 118, level: "A2", german: "aufpassen × aufpassen auf", meaning1: "aufpassen: ينتبه أو يحترس أو يركز", meaning2: "aufpassen auf: يعتني بـ أو يراقب (طفلاً أو حقيبة)", category: "كلمات متشابهة" },
  { id: 119, level: "A2", german: "freundlich × höflich", meaning1: "freundlich: ودود أو بشوش أو لطيف الطباع", meaning2: "höflich: مؤدب أو مراعٍ للآداب واللياقة", category: "كلمات متشابهة" },
  { id: 120, level: "A2", german: "die Reise", meaning1: "الرحلة أو السفر (غالباً لمسافة أو غرض معين)", meaning2: "الجولة أو التنقل عبر أماكن متعددة", category: "معانٍ متعددة" },
  { id: 121, level: "A2", german: "der Grundsatz", meaning1: "المبدأ الأساسي أو القاعدة الثابتة", meaning2: "النهج العام أو الأساس الذي يُبنى عليه رأي", category: "معانٍ متعددة" },
  { id: 122, level: "A2", german: "die Nachricht", meaning1: "الخبر (في الصحافة أو التلفاز)", meaning2: "الرسالة النصية أو البريدية القصيرة", category: "معانٍ متعددة" },
  { id: 123, level: "A2", german: "warten × warten auf", meaning1: "warten: ينتظر بشكل عام أو لفترة", meaning2: "warten auf: ينتظر شخصاً أو شيئاً محدداً", category: "كلمات متشابهة" },
  { id: 124, level: "A2", german: "teuer × billig", meaning1: "teuer: غالي الثمن أو مكلف", meaning2: "billig: رخيص الثمن أو زهيد (أحياناً دون جودة)", category: "كلمات متشابهة" },
  { id: 125, level: "A2", german: "der Plan", meaning1: "الخطة أو البرنامج الزمني", meaning2: "الخريطة أو المخطط (Stadtplan / Bauplan)", category: "معانٍ متعددة" },
  { id: 126, level: "A2", german: "die Stelle", meaning1: "الموضع أو المكان المحدد في نص أو جسم", meaning2: "الوظيفة أو المنصب الشاغر (Stellenangebot)", category: "معانٍ متعددة" },
  { id: 127, level: "A2", german: "der Rat", meaning1: "النصيحة أو المشورة", meaning2: "المجلس أو الهيئة الاستشارية (Stadtrat)", category: "معانٍ متعددة" },
  { id: 128, level: "A2", german: "helfen × helfen zu", meaning1: "helfen: يساعد شخصاً في فعل شيء", meaning2: "beitragen zu: يساهم في تحقيق نتيجة أو حل", category: "كلمات متشابهة" },
  { id: 129, level: "A2", german: "freundlich × herzlich", meaning1: "freundlich: لطيف أو بشوش في التعامل", meaning2: "herzlich: قلبي أو دافئ أو صادق في المشاعر", category: "كلمات متشابهة" },
  { id: 130, level: "A2", german: "die Sprache", meaning1: "اللغة (مثل الألمانية أو العربية)", meaning2: "أسلوب الكلام أو التعبير لدى شخص", category: "معانٍ متعددة" },
  { id: 131, level: "A2", german: "der Grund (A2)", meaning1: "السبب أو الدافع لفعل شيء", meaning2: "الأرض أو القاع (auf den Grund gehen)", category: "معانٍ متعددة" },
  { id: 132, level: "A2", german: "die Hilfe", meaning1: "المساعدة أو العون", meaning2: "أداة مساعدة أو وسيلة إرشاد (Lernhilfe)", category: "معانٍ متعددة" },
  { id: 133, level: "A2", german: "denken × nachdenken", meaning1: "denken: يفكر أو يظن أو يعتقد", meaning2: "nachdenken (über): يتأمل أو يفكر بعمق في أمر", category: "كلمات متشابهة" },
  { id: 134, level: "A2", german: "froh × glücklich", meaning1: "froh: مسرور أو مرتاح أو مطمئن", meaning2: "glücklich: سعيد للغاية أو محظوظ", category: "كلمات متشابهة" },

  // ================= مستوى B1 (135 - 202) =================
  { id: 135, level: "B1", german: "der Kiefer / die Kiefer", meaning1: "der Kiefer: الفك", meaning2: "die Kiefer: شجرة الصنوبر", category: "تختلف بالأداة" },
  { id: 136, level: "B1", german: "die Leitung", meaning1: "السلك / الخط", meaning2: "الإدارة / القيادة", category: "معانٍ متعددة" },
  { id: 137, level: "B1", german: "der Tau / das Tau", meaning1: "der Tau: الندى (قطرات الصباح)", meaning2: "das Tau: الحبل السميك", category: "تختلف بالأداة" },
  { id: 138, level: "B1", german: "die Bremse", meaning1: "المكبح (الفرامل)", meaning2: "ذبابة الخيل", category: "معانٍ متعددة" },
  { id: 139, level: "B1", german: "der Absatz", meaning1: "الكعب (الحذاء)", meaning2: "الفقرة (في النص)", category: "معانٍ متعددة" },
  { id: 140, level: "B1", german: "die Zelle", meaning1: "خلية (بيولوجية)", meaning2: "زنزانة", category: "معانٍ متعددة" },
  { id: 141, level: "B1", german: "der Schimmel", meaning1: "العفن", meaning2: "حصان أبيض", category: "معانٍ متعددة" },
  { id: 142, level: "B1", german: "der / das Schild", meaning1: "der Schild: الدرع", meaning2: "das Schild: اللافتة / العلامة", category: "تختلف بالأداة" },
  { id: 143, level: "B1", german: "der Bock", meaning1: "ذكر الماعز", meaning2: "حامل العمل (دعامة)", category: "معانٍ متعددة" },
  { id: 144, level: "B1", german: "die Pfeife", meaning1: "الصفارة", meaning2: "غليون التدخين", category: "معانٍ متعددة" },
  { id: 145, level: "B1", german: "der / das Golf", meaning1: "der Golf: الخليج", meaning2: "das Golf: رياضة الغولف", category: "تختلف بالأداة" },
  { id: 146, level: "B1", german: "der Haken", meaning1: "الخطاف", meaning2: "عقبة / مشكلة خفية", category: "معانٍ متعددة" },
  { id: 147, level: "B1", german: "die Welle", meaning1: "موجة البحر", meaning2: "عمود الدوران", category: "معانٍ متعددة" },
  { id: 148, level: "B1", german: "der Ton", meaning1: "الصوت", meaning2: "الطين (لصناعة الفخار)", category: "معانٍ متعددة" },
  { id: 149, level: "B1", german: "der Hammer", meaning1: "المطرقة", meaning2: "شيء مذهل (رائع)", category: "معانٍ متعددة" },
  { id: 150, level: "B1", german: "die Klammer", meaning1: "مشبك (لتثبيت الأوراق)", meaning2: "قوس كتابي (في الرياضيات)", category: "معانٍ متعددة" },
  { id: 151, level: "B1", german: "die Spitze", meaning1: "الطرف المدبب (رأس القلم)", meaning2: "الدانتيل (زخرفة من القماش)", category: "معانٍ متعددة" },
  { id: 152, level: "B1", german: "der Bauer", meaning1: "الفلاح", meaning2: "البيدق (في الشطرنج)", category: "معانٍ متعددة" },
  { id: 153, level: "B1", german: "die Mandel", meaning1: "حبة اللوز", meaning2: "اللوزة (في الحلق)", category: "معانٍ متعددة" },
  { id: 154, level: "B1", german: "die Leiter / der Leiter", meaning1: "die Leiter: السُّلَّم", meaning2: "der Leiter: المدير", category: "تختلف بالأداة" },
  { id: 155, level: "B1", german: "kaufen × verkaufen", meaning1: "kaufen: يشتري", meaning2: "verkaufen: يبيع", category: "كلمات متشابهة" },
  { id: 156, level: "B1", german: "mieten × vermieten", meaning1: "mieten: يستأجر", meaning2: "vermieten: يؤجّر", category: "كلمات متشابهة" },
  { id: 157, level: "B1", german: "bezahlen × zahlen", meaning1: "bezahlen: يدفع ثمن شيء", meaning2: "zahlen: يدفع عموماً", category: "كلمات متشابهة" },
  { id: 158, level: "B1", german: "Uhr × Stunde", meaning1: "Uhr: ساعة (وقت / عقارب)", meaning2: "Stunde: ساعة (60 دقيقة)", category: "كلمات متشابهة" },
  { id: 159, level: "B1", german: "Jahr × Jahre alt", meaning1: "Jahr: سنة", meaning2: "Jahre alt: العمر", category: "كلمات متشابهة" },
  { id: 160, level: "B1", german: "Land × Staat", meaning1: "Land: دولة / ريف", meaning2: "Staat: دولة (كيان سياسي)", category: "كلمات متشابهة" },
  { id: 161, level: "B1", german: "Haus × Zuhause", meaning1: "Haus: منزل (بناء)", meaning2: "Zuhause: في المنزل (موطن / بيت)", category: "كلمات متشابهة" },
  { id: 162, level: "B1", german: "schnell × früh", meaning1: "schnell: سريع", meaning2: "früh: مبكر", category: "كلمات متشابهة" },
  { id: 163, level: "B1", german: "die Folge", meaning1: "النتيجة أو العاقبة", meaning2: "الحلقة (في مسلسل أو برنامج)", category: "معانٍ متعددة" },
  { id: 164, level: "B1", german: "der Grund", meaning1: "السبب", meaning2: "القاع أو الأرضية", category: "معانٍ متعددة" },
  { id: 165, level: "B1", german: "die Richtung", meaning1: "الاتجاه", meaning2: "التيار أو النزعة الفكرية", category: "معانٍ متعددة" },
  { id: 166, level: "B1", german: "suchen × suchen nach", meaning1: "suchen (بدون حرف جر): يبحث عن شيء مفقود", meaning2: "suchen nach: يبحث عن حل أو فرصة أو عمل", category: "كلمات متشابهة" },
  { id: 167, level: "B1", german: "halten × anhalten", meaning1: "halten: يمسك أو يحافظ على", meaning2: "anhalten: يتوقف أو يوقف سيارة", category: "كلمات متشابهة" },
  { id: 168, level: "B1", german: "die Verbindung", meaning1: "الاتصال أو الرابطة", meaning2: "مواصلة أو خط نقل (قطار/حافلة)", category: "معانٍ متعددة" },
  { id: 169, level: "B1", german: "der Ausgang", meaning1: "المخرج أو باب الخروج", meaning2: "النتيجة أو مآل أمر ما", category: "معانٍ متعددة" },
  { id: 170, level: "B1", german: "dauern × brauchen", meaning1: "dauern: يستغرق زمناً", meaning2: "brauchen: يحتاج إلى أو يستغرق (مع زمن)", category: "كلمات متشابهة" },
  { id: 171, level: "B1", german: "die Leistung", meaning1: "الأداء أو الإنجاز", meaning2: "القدرة أو الخدمة المقدمة (مثل التأمين)", category: "معانٍ متعددة" },
  { id: 172, level: "B1", german: "der Antrag", meaning1: "الطلب الرسمي (لعمل أو إقامة أو منحة)", meaning2: "الاقتراح الرسمي (في اجتماع أو برلمان)", category: "معانٍ متعددة" },
  { id: 173, level: "B1", german: "die Lösung", meaning1: "الحل (لمشكلة أو لغز)", meaning2: "المحلول (في الكيمياء)", category: "معانٍ متعددة" },
  { id: 174, level: "B1", german: "erklären × erklären für", meaning1: "erklären: يشرح أو يوضح أمراً", meaning2: "erklären: يعلن أو يصرح رسمياً", category: "كلمات متشابهة" },
  { id: 175, level: "B1", german: "sich erinnern × sich vorstellen", meaning1: "sich erinnern (an): يتذكر", meaning2: "sich vorstellen: يتخيل أو يعرّف بنفسه", category: "كلمات متشابهة" },
  { id: 176, level: "B1", german: "genau × pünktlich", meaning1: "genau: دقيق أو مضبوط أو تماماً", meaning2: "pünktlich: دقيق في المواعيد أو في الوقت المحدد", category: "كلمات متشابهة" },
  { id: 177, level: "B1", german: "der Betrieb", meaning1: "الشركة أو المنشأة أو الورشة", meaning2: "التشغيل أو سير العمل (in Betrieb sein)", category: "معانٍ متعددة" },
  { id: 178, level: "B1", german: "die Erfahrung", meaning1: "الخبرة العملية أو الحياتية", meaning2: "التجربة أو ما يمر به الإنسان واقعياً", category: "معانٍ متعددة" },
  { id: 179, level: "B1", german: "die Aufgabe", meaning1: "المهمة أو الواجب أو التمرين", meaning2: "التخلي عن شيء أو التنازل عنه (Aufgabe eines Plans)", category: "معانٍ متعددة" },
  { id: 180, level: "B1", german: "wichtig × wesentlich", meaning1: "wichtig: مهم أو ذو أهمية", meaning2: "wesentlich: جوهري أو أساسي في صلب الموضوع", category: "كلمات متشابهة" },
  { id: 181, level: "B1", german: "erreichen × erzielen", meaning1: "erreichen: يصل إلى هدف أو يتواصل مع شخص", meaning2: "erzielen: يحقق نتيجة أو رقماً أو نجاحاً", category: "كلمات متشابهة" },
  { id: 182, level: "B1", german: "die Absicht", meaning1: "النية أو القصد", meaning2: "الهدف المراد تحقيقه من فعل ما", category: "معانٍ متعددة" },
  { id: 183, level: "B1", german: "der Eindruck", meaning1: "الانطباع الأول أو الشعور العام", meaning2: "الأثر أو الطابع المطبوع (في السياقات الفنية)", category: "معانٍ متعددة" },
  { id: 184, level: "B1", german: "die Bedingung", meaning1: "الشرط أو القيد", meaning2: "الظروف أو الأوضاع المحيطة (Arbeitsbedingungen)", category: "معانٍ متعددة" },
  { id: 185, level: "B1", german: "entwickeln × weiterentwickeln", meaning1: "entwickeln: يطوّر أو يبتكر أو يظهر", meaning2: "weiterentwickeln: يواصل التطوير أو يحسّن مرحلة سابقة", category: "كلمات متشابهة" },
  { id: 186, level: "B1", german: "einverstanden × einverstanden sein mit", meaning1: "einverstanden sein: موافق أو راضٍ عن قرار", meaning2: "sich einigen auf: يتفق مع طرف آخر على حل", category: "كلمات متشابهة" },
  { id: 187, level: "B1", german: "die Auskunft", meaning1: "المعلومة أو الاستعلام الرسمي", meaning2: "مكتب الاستعلامات (في محطة أو مطار)", category: "معانٍ متعددة" },
  { id: 188, level: "B1", german: "der Vorwurf", meaning1: "اللوم أو العتاب", meaning2: "الاتهام أو المآخذ الموجّهة لشخص", category: "معانٍ متعددة" },
  { id: 189, level: "B1", german: "die Unterstützung", meaning1: "الدعم أو المساندة (مادية أو معنوية)", meaning2: "المساعدة العملية في إنجاز عمل أو مشروع", category: "معانٍ متعددة" },
  { id: 190, level: "B1", german: "merken × sich merken", meaning1: "merken: يلاحظ أو يشعر بشيء", meaning2: "sich merken: يحفظ في الذاكرة أو يتذكر", category: "كلمات متشابهة" },
  { id: 191, level: "B1", german: "ähnlich × gleich", meaning1: "ähnlich: مشابه أو قريب الشبه في صفات معينة", meaning2: "gleich: متطابق أو متساوٍ تماماً أو فوراً", category: "كلمات متشابهة" },
  { id: 192, level: "B1", german: "die Hürde", meaning1: "العقبة أو الحاجز أو التحدي", meaning2: "حاجز القفز (في ألعاب القوى)", category: "معانٍ متعددة" },
  { id: 193, level: "B1", german: "der Überblick", meaning1: "نظرة عامة أو ملخص شامل", meaning2: "القدرة على متابعة الصورة الكاملة (den Überblick behalten)", category: "معانٍ متعددة" },
  { id: 194, level: "B1", german: "die Voraussetzung (B1)", meaning1: "متطلب أساسي قبل بدء خطوة", meaning2: "شرط لازم للقبول أو النجاح", category: "معانٍ متعددة" },
  { id: 195, level: "B1", german: "lösen × auflösen", meaning1: "lösen: يحل مشكلة أو يفك عقدة أو تذكرة", meaning2: "auflösen: يذيب مادة أو يحلّ شركة/اجتماعاً/عقداً", category: "كلمات متشابهة" },
  { id: 196, level: "B1", german: "sicher × gewiss", meaning1: "sicher: آمن أو متأكد أو مضمون", meaning2: "gewiss: مؤكد أو معين أو بدرجة ما (ein gewisses Risiko)", category: "كلمات متشابهة" },
  { id: 197, level: "B1", german: "die Lage", meaning1: "الوضع أو الحالة الراهنة (في عمل أو سوق أو صحة)", meaning2: "الموقع الجغرافي أو الإطلالة (ruhige Lage)", category: "معانٍ متعددة" },
  { id: 198, level: "B1", german: "der Eindruck (B1)", meaning1: "الأثر النفسي أو الانطباع الذي يتركه شخص أو مكان", meaning2: "صورة أولية غير نهائية عن أمر ما", category: "معانٍ متعددة" },
  { id: 199, level: "B1", german: "die Meinung", meaning1: "الرأي أو وجهة النظر الشخصية", meaning2: "التقييم العام أو الموقف من قضية", category: "معانٍ متعددة" },
  { id: 200, level: "B1", german: "vergleichen × gegenüberstellen", meaning1: "vergleichen: يقارن بين شيئين أو أكثر لبيان التشابه والاختلاف", meaning2: "gegenüberstellen: يقابل أو يضع أمرين جنباً إلى جنب للمقارنة المباشرة", category: "كلمات متشابهة" },
  { id: 201, level: "B1", german: "zuverlässig × verlässlich", meaning1: "zuverlässig: موثوق به أو يعتمد عليه في المواعيد والعمل", meaning2: "verlässig: أكيد أو صادق أو ثابت يمكن الركون إليه", category: "كلمات متشابهة" },

  // ================= مستوى B2 (202 - 269) =================
  { id: 202, level: "B2", german: "die Blüte", meaning1: "زهرة النبات", meaning2: "ورقة نقدية مزورة (عامية)", category: "معانٍ متعددة" },
  { id: 203, level: "B2", german: "die Fassung", meaning1: "قاعدة تثبيت المصباح (الحامل)", meaning2: "نسخة من نص (صيغة / إصدار)", category: "معانٍ متعددة" },
  { id: 204, level: "B2", german: "die Steuer / das Steuer", meaning1: "die Steuer: الضريبة", meaning2: "das Steuer: عجلة القيادة", category: "تختلف بالأداة" },
  { id: 205, level: "B2", german: "der Ballen", meaning1: "رزمة قش", meaning2: "وسادة القدم (مقدمة القدم)", category: "معانٍ متعددة" },
  { id: 206, level: "B2", german: "die Zange", meaning1: "الكماشة (الزردية)", meaning2: "مخلب السلطعون", category: "معانٍ متعددة" },
  { id: 207, level: "B2", german: "der Schirm", meaning1: "المظلة", meaning2: "شاشة العرض (الشاشة)", category: "معانٍ متعددة" },
  { id: 208, level: "B2", german: "die Quelle", meaning1: "منبع الماء (النبع)", meaning2: "مصدر المعلومات (المرجع)", category: "معانٍ متعددة" },
  { id: 209, level: "B2", german: "der Kater", meaning1: "القط الذكر", meaning2: "صداع (بعد الإفراط في شرب الكحول)", category: "معانٍ متعددة" },
  { id: 210, level: "B2", german: "die Gabel", meaning1: "الشوكة (أداة الأكل)", meaning2: "شوكة الدراجة (الجزء الأمامي)", category: "معانٍ متعددة" },
  { id: 211, level: "B2", german: "der Faden", meaning1: "الخيط", meaning2: "تسلسل الأفكار (الخط العام)", category: "معانٍ متعددة" },
  { id: 212, level: "B2", german: "der Gang", meaning1: "الممر", meaning2: "غيار السرعة (في السيارة)", category: "معانٍ متعددة" },
  { id: 213, level: "B2", german: "das Fach", meaning1: "مادة دراسية (في المدرسة)", meaning2: "خانة / رف (في الخزانة)", category: "معانٍ متعددة" },
  { id: 214, level: "B2", german: "der Mantel", meaning1: "المعطف", meaning2: "الغلاف الخارجي (للكتاب)", category: "معانٍ متعددة" },
  { id: 215, level: "B2", german: "die Karte", meaning1: "الخريطة", meaning2: "بطاقة اللعب (الكوتشينة)", category: "معانٍ متعددة" },
  { id: 216, level: "B2", german: "die Kammer", meaning1: "غرفة صغيرة (مخزن/حجرة)", meaning2: "هيئة مهنية (مثل غرفة التجارة IHK)", category: "معانٍ متعددة" },
  { id: 217, level: "B2", german: "das Band / die Band", meaning1: "das Band: الشريط (شريط لاصق)", meaning2: "die Band: فرقة موسيقية", category: "تختلف بالأداة" },
  { id: 218, level: "B2", german: "die Kasse", meaning1: "صندوق الدفع (في المتجر)", meaning2: "صندوق التأمين الصحي (مثل AOK)", category: "معانٍ متعددة" },
  { id: 219, level: "B2", german: "die Angel", meaning1: "صنارة الصيد", meaning2: "مفصلة الباب", category: "معانٍ متعددة" },
  { id: 220, level: "B2", german: "spät × spät dran", meaning1: "spät: متأخر", meaning2: "spät dran: متأخر عن الموعد", category: "كلمات متشابهة" },
  { id: 221, level: "B2", german: "müssen × sollen", meaning1: "müssen: يجب (إلزام)", meaning2: "sollen: من المفترض / يُنصح به", category: "كلمات متشابهة" },
  { id: 222, level: "B2", german: "können × dürfen", meaning1: "können: يستطيع / يقدر", meaning2: "dürfen: مسموح له", category: "كلمات متشابهة" },
  { id: 223, level: "B2", german: "mögen × möchten", meaning1: "mögen: يحب / يفضّل", meaning2: "möchten: يودّ / يرغب", category: "كلمات متشابهة" },
  { id: 224, level: "B2", german: "wissen × verstehen", meaning1: "wissen: يعرف", meaning2: "verstehen: يفهم", category: "كلمات متشابهة" },
  { id: 225, level: "B2", german: "viel × viele", meaning1: "viel: كثير (كمية / غير معدود)", meaning2: "viele: كثيرون / كثير من (جمع)", category: "كلمات متشابهة" },
  { id: 226, level: "B2", german: "schon × noch", meaning1: "schon: بالفعل / مسبقاً", meaning2: "noch: ما زال / إضافي", category: "كلمات متشابهة" },
  { id: 227, level: "B2", german: "immer × oft", meaning1: "immer: دائماً", meaning2: "oft: غالباً", category: "كلمات متشابهة" },
  { id: 228, level: "B2", german: "allein × einsam", meaning1: "allein: وحده (بمفرده)", meaning2: "einsam: وحيد (يشعر بالوحدة)", category: "كلمات متشابهة" },
  { id: 229, level: "B2", german: "kommen × ankommen", meaning1: "kommen: يأتي", meaning2: "ankommen: يصل", category: "كلمات متشابهة" },
  { id: 230, level: "B2", german: "die Anlage", meaning1: "المرفق أو المنشأة أو الحديقة", meaning2: "المرفق (في رسالة أو بريد إلكتروني)", category: "معانٍ متعددة" },
  { id: 231, level: "B2", german: "der Zug (Luftzug)", meaning1: "تيار هواء (في الغرفة)", meaning2: "سحب أو جرّ", category: "معانٍ متعددة" },
  { id: 232, level: "B2", german: "die Stütze", meaning1: "الدعامة أو المسند", meaning2: "شخص أو جهة يُعتمد عليها", category: "معانٍ متعددة" },
  { id: 233, level: "B2", german: "vermeiden × verhindern", meaning1: "vermeiden: يتجنب (خطأ أو موقفاً)", meaning2: "verhindern: يمنع حدوث أمر ما", category: "كلمات متشابهة" },
  { id: 234, level: "B2", german: "sinnvoll × wirkungsvoll", meaning1: "sinnvoll: ذو جدوى أو منطقي", meaning2: "wirkungsvoll: ذو تأثير فعال", category: "كلمات متشابهة" },
  { id: 235, level: "B2", german: "die Voraussetzung", meaning1: "الشرط المسبق أو الأساس اللازم", meaning2: "الافتراض أو المسلمة (في سياق تحليلي)", category: "معانٍ متعددة" },
  { id: 236, level: "B2", german: "der Eingriff", meaning1: "التدخل (في شأن أو قرار)", meaning2: "العملية أو التدخل الجراحي / التقني", category: "معانٍ متعددة" },
  { id: 237, level: "B2", german: "steigern × erhöhen", meaning1: "steigern: يرفع مستوى أو يزيد تدريجياً (الأداء/السرعة)", meaning2: "erhöhen: يرفع قيمة أو كمية أو سعراً", category: "كلمات متشابهة" },
  { id: 238, level: "B2", german: "die Haltung", meaning1: "الموقف أو التوجه أو السلوك", meaning2: "وضعية الجسم أو تربية الحيوانات (Tierhaltung)", category: "معانٍ متعددة" },
  { id: 239, level: "B2", german: "der Einsatz", meaning1: "الاستخدام أو التشغيل أو المشاركة", meaning2: "التضحية أو الجهد المبذول أو مهمة طوارئ", category: "معانٍ متعددة" },
  { id: 240, level: "B2", german: "die Umsetzung", meaning1: "التنفيذ أو التطبيق العملي (لفكرة أو خطة)", meaning2: "النقل أو التحويل المادي (في بعض السياقات)", category: "معانٍ متعددة" },
  { id: 241, level: "B2", german: "verändern × ändern", meaning1: "verändern: يغيّر مظهر أو طبيعة شيء (غالباً ملحوظ)", meaning2: "ändern: يعدّل أو يغيّر قراراً أو خطأ أو رأياً", category: "كلمات متشابهة" },
  { id: 242, level: "B2", german: "beeinflussen × auswirken auf", meaning1: "beeinflussen: يؤثر في شخص أو قرار أو نتيجة", meaning2: "sich auswirken auf: ينعكس أو يترك أثراً على أمر ما", category: "كلمات متشابهة" },
  { id: 243, level: "B2", german: "erforderlich × notwendig", meaning1: "erforderlich: مطلوب أو لازم لتحقيق غرض محدد", meaning2: "notwendig: ضروري أو حتمي لا غنى عنه", category: "كلمات متشابهة" },
  { id: 244, level: "B2", german: "der Anspruch", meaning1: "الاستحقاق أو المطالبة بحق", meaning2: "المستوى المطلوب أو الطموح أو المعيار", category: "معانٍ متعددة" },
  { id: 245, level: "B2", german: "die Einrichtung", meaning1: "المؤسسة أو المرفق أو المركز", meaning2: "تأثيث أو تجهيز مكان (Einrichtung einer Wohnung)", category: "معانٍ متعددة" },
  { id: 246, level: "B2", german: "die Auseinandersetzung", meaning1: "النقاش أو الجدال أو المواجهة الفكرية", meaning2: "التعامل الجاد مع قضية أو التعمق فيها", category: "معانٍ متعددة" },
  { id: 247, level: "B2", german: "voraussetzen × setzen auf", meaning1: "voraussetzen: يشترط أو يفترض مسبقاً", meaning2: "setzen auf: يراهن على أو يعتمد على خيار", category: "كلمات متشابهة" },
  { id: 248, level: "B2", german: "geeignet × passend", meaning1: "geeignet: مناسب أو مؤهل لغرض معين", meaning2: "passend: ملائم أو متوافق مع السياق أو المقاس", category: "كلمات متشابهة" },
  { id: 249, level: "B2", german: "der Maßstab", meaning1: "المقياس أو المعيار للمقارنة والتقييم", meaning2: "مقياس الرسم (على خريطة أو مخطط)", category: "معانٍ متعددة" },
  { id: 250, level: "B2", german: "die Rücksicht", meaning1: "المراعاة أو التقدير لظروف الآخرين", meaning2: "الاعتبار أو الانتباه (ohne Rücksicht auf)", category: "معانٍ متعددة" },
  { id: 251, level: "B2", german: "der Zugriff / der Zugang", meaning1: "der Zugriff: وصول سريع أو مباشر لبيانات/نظام", meaning2: "der Zugang: مدخل أو حق دخول إلى مكان أو خدمة", category: "كلمات متشابهة" },
  { id: 252, level: "B2", german: "umgehen × umgehen mit", meaning1: "umgehen mit: يتعامل مع (مشكلة، أداة، أو شخص)", meaning2: "umgehen: يلتف حول أو يتجاوز (عقبة أو قاعدة)", category: "معانٍ متعددة" },
  { id: 253, level: "B2", german: "überwiegend × vorwiegend", meaning1: "überwiegend: غالباً أو في الغالبية العظمى", meaning2: "vorwiegend: بشكل أساسي أو سائد في الغالب", category: "كلمات متشابهة" },
  { id: 254, level: "B2", german: "die Auswirkung", meaning1: "الأثر أو النتيجة المترتبة على حدث", meaning2: "الانعكاس طويل المدى لقرار أو سياسة", category: "معانٍ متعددة" },
  { id: 255, level: "B2", german: "der Schwerpunkt", meaning1: "المحور الرئيسي أو نقطة التركيز الأساسية", meaning2: "مركز الثقل (في الفيزياء أو التحليل)", category: "معانٍ متعددة" },
  { id: 256, level: "B2", german: "die Verpflichtung", meaning1: "الالتزام أو الواجب الملزم", meaning2: "التعيين أو التعاقد مع شخص لعمل", category: "معانٍ متعددة" },
  { id: 257, level: "B2", german: "einsetzen × sich einsetzen für", meaning1: "einsetzen: يوظّف أو يبدأ أو يضع في مكانه", meaning2: "sich einsetzen für: يناضل أو يبذل جهداً من أجل قضية/شخص", category: "كلمات متشابهة" },
  { id: 258, level: "B2", german: "deutlich × klar", meaning1: "deutlich: واضح وملموس ومباشر", meaning2: "klar: صافٍ أو جليّ أو لا لبس فيه", category: "كلمات متشابهة" },
  { id: 259, level: "B2", german: "der Bestand", meaning1: "المخزون أو الرصيد القائم (Waren Bestand)", meaning2: "الاستمرار أو الثبات أو البقاء (Bestand haben)", category: "معانٍ متعددة" },
  { id: 260, level: "B2", german: "die Beanstandung (B2)", meaning1: "اعتراض أو ملاحظة على جودة منتج/خدمة", meaning2: "إجراء فحص أو إثبات خلل رسمي", category: "معانٍ متعددة" },
  { id: 261, level: "B2", german: "die Vorgabe", meaning1: "توجيه أو شرط أو معيار محدد مسبقاً", meaning2: "الهدف أو الرقم المحدد للإنجاز (Vorgaben erfüllen)", category: "معانٍ متعددة" },
  { id: 262, level: "B2", german: "aufgreifen × aufnehmen", meaning1: "aufgreifen: يلتقط فكرة أو موضوعاً أو شكاية لبحثها", meaning2: "aufnehmen: يستقبل ضيفاً أو يسجل صوتاً/بيانات أو يستأنف عملاً", category: "كلمات متشابهة" },
  { id: 263, level: "B2", german: "nachhaltig × dauerhaft", meaning1: "nachhaltig: مستدام بيئياً أو ذو أثر عميق ومستمر", meaning2: "dauerhaft: دائم أو طويل الأمد أو مستقر", category: "كلمات متشابهة" },
  { id: 264, level: "B2", german: "die Maßnahme (B2)", meaning1: "إجراء أو خطوة عملية لمعالجة موقف أو مشكلة", meaning2: "تدبير تنظيمي أو وقائي يُتخذ وفق خطة", category: "معانٍ متعددة" },
  { id: 265, level: "B2", german: "der Aufwand", meaning1: "الجهد أو الوقت أو التكلفة المبذولة لإنجاز شيء", meaning2: "مستوى التجهيز أو الصرف في مشروع", category: "معانٍ متعددة" },
  { id: 266, level: "B2", german: "die Entwicklung", meaning1: "التطور أو النمو أو التغير التدريجي", meaning2: "تطوير منتج أو برمجية أو فكرة جديدة", category: "معانٍ متعددة" },
  { id: 267, level: "B2", german: "einleiten × anstoßen", meaning1: "einleiten: يستهل أو يبدأ إجراءً أو تحقيقاً أو مقدمة", meaning2: "anstoßen: يحرّك أو يطلق شرارة نقاش أو مبادرة أو تغيير", category: "كلمات متشابهة" },
  { id: 268, level: "B2", german: "wesentlich × maßgebend", meaning1: "wesentlich: أساسي أو جوهري في صلب المضمون", meaning2: "maßgebend: حاسم أو مؤثر بصفة مرجعية في القرار", category: "كلمات متشابهة" },

  // ================= مستوى C1 (269 - 334) =================
  { id: 269, level: "C1", german: "die Wanze", meaning1: "حشرة البق", meaning2: "جهاز التنصت (مُستمع خفي)", category: "معانٍ متعددة" },
  { id: 270, level: "C1", german: "der Bogen", meaning1: "القوس (أداة الرماية)", meaning2: "ورقة كبيرة (مثل ورقة عمل/ملصق)", category: "معانٍ متعددة" },
  { id: 271, level: "C1", german: "die Raupe", meaning1: "اليرقة (دودة الفراشة)", meaning2: "مركبة مجنزرة (مثل الجرافة)", category: "معانٍ متعددة" },
  { id: 272, level: "C1", german: "die Presse", meaning1: "الصحافة (وسائل الإعلام)", meaning2: "آلة الضغط (المكبس)", category: "معانٍ متعددة" },
  { id: 273, level: "C1", german: "die Röhre", meaning1: "الأنبوب (ماسورة)", meaning2: "الصمام الإلكتروني المفرغ", category: "معانٍ متعددة" },
  { id: 274, level: "C1", german: "der Schläger", meaning1: "مضرب رياضي (مثل مضرب التنس)", meaning2: "شخص عنيف (معتاد على الشجار)", category: "معانٍ متعددة" },
  { id: 275, level: "C1", german: "der Träger", meaning1: "حامل الشيء (مثل حامل الصندوق)", meaning2: "عارضة / كمرة (في البناء)", category: "معانٍ متعددة" },
  { id: 276, level: "C1", german: "der Föhn", meaning1: "مجفف الشعر", meaning2: "رياح جبلية دافئة (الفون)", category: "معانٍ متعددة" },
  { id: 277, level: "C1", german: "die Orange", meaning1: "البرتقالة", meaning2: "اللون البرتقالي", category: "معانٍ متعددة" },
  { id: 278, level: "C1", german: "die Perle", meaning1: "اللؤلؤة (حبة ثمينة)", meaning2: "شخص ثمين ومميز (مجازي)", category: "معانٍ متعددة" },
  { id: 279, level: "C1", german: "der Flur / die Flur", meaning1: "der Flur: ممر المنزل (الدهليز)", meaning2: "die Flur: الأراضي الزراعية (الحقول)", category: "تختلف بالأداة" },
  { id: 280, level: "C1", german: "die Kapsel", meaning1: "كبسولة دواء (حبة دوائية)", meaning2: "كبسولة فضائية (مركبة مأهولة)", category: "معانٍ متعددة" },
  { id: 281, level: "C1", german: "der Teller", meaning1: "طبق الطعام (الصحن)", meaning2: "قرص تشغيل الأسطوانات (Vinyl)", category: "معانٍ متعددة" },
  { id: 282, level: "C1", german: "der Drache", meaning1: "التنين (مخلوق خرافي)", meaning2: "الطائرة الورقية (لعبة طائرة)", category: "معانٍ متعددة" },
  { id: 283, level: "C1", german: "Chef (DE vs EN)", meaning1: "بالألمانية: المدير / رئيس العمل", meaning2: "بالإنجليزية: طباخ (بالألمانية: Koch / Köchin)", category: "كلمات قد تخدعك" },
  { id: 284, level: "C1", german: "nehmen × mitnehmen", meaning1: "nehmen: يأخذ", meaning2: "mitnehmen: يصحطب / يأخذ معه", category: "كلمات متشابهة" },
  { id: 285, level: "C1", german: "anziehen × ausziehen", meaning1: "anziehen: يرتدي", meaning2: "ausziehen: يخلع", category: "كلمات متشابهة" },
  { id: 286, level: "C1", german: "öffnen × aufmachen", meaning1: "öffnen: يفتح (رسمي)", meaning2: "aufmachen: يفتح (عامية)", category: "كلمات متشابهة" },
  { id: 287, level: "C1", german: "schließen × zumachen", meaning1: "schließen: يغلق (رسمي)", meaning2: "zumachen: يقفل (عامية)", category: "كلمات متشابهة" },
  { id: 288, level: "C1", german: "Job × Beruf", meaning1: "Job: وظيفة (عمل مؤقت)", meaning2: "Beruf: مهنة (عمل دائم / تخصص)", category: "كلمات متشابهة" },
  { id: 289, level: "C1", german: "Reise × Urlaub", meaning1: "Reise: رحلة (سفر)", meaning2: "Urlaub: إجازة (راحة)", category: "كلمات متشابهة" },
  { id: 290, level: "C1", german: "krank × verletzt", meaning1: "krank: مريض", meaning2: "verletzt: مصاب", category: "كلمات متشابهة" },
  { id: 291, level: "C1", german: "Rat (DE vs EN)", meaning1: "بالألمانية: نصيحة أو مجلس", meaning2: "بالإنجليزية: فأر (بالألمانية: Ratte)", category: "كلمات قد تخدعك" },
  { id: 292, level: "C1", german: "Handy (DE vs EN)", meaning1: "بالألمانية: هاتف محمول (موبايل)", meaning2: "بالإنجليزية: مفيد / في المتناول (بالألمانية: praktisch)", category: "كلمات قد تخدعك" },
  { id: 293, level: "C1", german: "die Instanz", meaning1: "الجهة أو الهيئة المختصة أو السلطة", meaning2: "درجة التقاضي (في القانون)", category: "معانٍ متعددة" },
  { id: 294, level: "C1", german: "der Ansatz", meaning1: "المدخل أو المقاربة أو الطرح", meaning2: "بداية الشيء أو نقطة الانطلاق", category: "معانٍ متعددة" },
  { id: 295, level: "C1", german: "die Maßnahme", meaning1: "الإجراء أو التدبير", meaning2: "القياس أو المقياس (في سياقات محددة)", category: "معانٍ متعددة" },
  { id: 296, level: "C1", german: "auslösen × hervorrufen", meaning1: "auslösen: يطلق شرارة أو يفعّل أو يسبب", meaning2: "hervorrufen: يستدعي أو يثير (رد فعل أو شعوراً)", category: "كلمات متشابهة" },
  { id: 297, level: "C1", german: "belegen × nachweisen", meaning1: "belegen: يثبت بدليل أو يحجز مقعداً/غرفة", meaning2: "nachweisen: يثبت أو يبرهن (بالوثائق أو الفحوصات)", category: "كلمات متشابهة" },
  { id: 298, level: "C1", german: "der Rahmen", meaning1: "الإطار (لصورة أو لوحة)", meaning2: "النطاق أو الحدود العامة لأمر ما", category: "معانٍ متعددة" },
  { id: 299, level: "C1", german: "die Position", meaning1: "الموقع أو المكانة أو الرأي", meaning2: "الوظيفة أو البند (في قائمة أو ميزانية)", category: "معانٍ متعددة" },
  { id: 300, level: "C1", german: "erfassen × erfassen im Sinne von begreifen", meaning1: "erfassen: يحصي أو يسجل أو يجمع بيانات", meaning2: "erfassen: يستوعب أو يدرك فكرة بعمق", category: "معانٍ متعددة" },
  { id: 301, level: "C1", german: "überzeugen × überreden", meaning1: "überzeugen: يقنع بالحجة والمنطق", meaning2: "überreden: يستميل أو يقنع شخصاً على فعل شيء", category: "كلمات متشابهة" },
  { id: 302, level: "C1", german: "gewährleisten × sicherstellen", meaning1: "gewährleisten: يكفل أو يضمن جودة أو استمرارية", meaning2: "sicherstellen: يضمن حدوث أمر أو يتحفظ على شيء", category: "كلمات متشابهة" },
  { id: 303, level: "C1", german: "Sympathie (DE vs EN)", meaning1: "بالألمانية: تعاطف أو مودة أو انسجام", meaning2: "بالإنجليزية: إظهار الأسف/المواساة (بالألمانية: Mitgefühl)", category: "كلمات قد تخدعك" },
  { id: 304, level: "C1", german: "konsequent × konsequent sein", meaning1: "konsequent: ثابت على المبدأ أو منطقي في التطبيق", meaning2: "hinterher sein: مثابر أو حازم في المتابعة", category: "كلمات متشابهة" },
  { id: 305, level: "C1", german: "der Eingriff / die Befugnis", meaning1: "der Eingriff: تدخل أو اختراق نطاق", meaning2: "die Befugnis: الصلاحية أو الاختصاص القانوني", category: "كلمات متشابهة" },
  { id: 306, level: "C1", german: "die Tragweite", meaning1: "المدى أو البعد الاستراتيجي لقرار أو حدث", meaning2: "خطورة أو أهمية العواقب المترتبة", category: "معانٍ متعددة" },
  { id: 307, level: "C1", german: "der Rückgriff", meaning1: "اللجوء إلى وسيلة أو مصدر عند الحاجة", meaning2: "الرجوع القانوني أو المطالبة بالاسترداد", category: "معانٍ متعددة" },
  { id: 308, level: "C1", german: "beanspruchen × in Anspruch nehmen", meaning1: "beanspruchen: يطالب بحق أو يستأثر بجزء من وقت/مورد", meaning2: "in Anspruch nehmen: يستفيد من خدمة أو يستغل طاقة/مرفقاً", category: "كلمات متشابهة" },
  { id: 309, level: "C1", german: "abwägen × erwägen", meaning1: "abwägen: يوازن بين إيجابيات وسلبيات أو حجج", meaning2: "erwägen: يدرس أو يفكر ملياً في إمكانية اتخاذ خطوة", category: "كلمات متشابهة" },
  { id: 310, level: "C1", german: "die Vorkehrung", meaning1: "التدبير الوقائي أو الإجراء الاحترازي", meaning2: "الاستعداد المسبق لمواجهة طارئ", category: "معانٍ متعددة" },
  { id: 311, level: "C1", german: "der Zugriff", meaning1: "الوصول أو النفاذ (إلى بيانات أو نظام)", meaning2: "الإمساك أو السيطرة المباشرة في سياق عملي", category: "معانٍ متعددة" },
  { id: 312, level: "C1", german: "die Handhabung", meaning1: "طريقة الاستخدام أو التعامل العملي مع أداة/نظام", meaning2: "تطبيق قاعدة أو معالجة مسألة عملياً", category: "معانٍ متعددة" },
  { id: 313, level: "C1", german: "herausstellen × hervorheben", meaning1: "herausstellen: يبرز أو يظهر بوضوح أو يثبت", meaning2: "hervorheben: يشدد على أو يسلط الضوء على نقطة مهمة", category: "كلمات متشابهة" },
  { id: 314, level: "C1", german: "umfassend × eingehend", meaning1: "umfassend: شامل أو واسع النطاق من كل الجوانب", meaning2: "eingehend: معمّق أو مفصّل بدقة في الفحص والبحث", category: "كلمات متشابهة" },
  { id: 315, level: "C1", german: "die Weiche", meaning1: "تحويلة السكة الحديدية (لتغيير مسار القطار)", meaning2: "نقطة تحول أو مسار حاسم (die Weichen stellen)", category: "معانٍ متعددة" },
  { id: 316, level: "C1", german: "das Gebilde", meaning1: "كيان أو بناء مركب أو معقد", meaning2: "تكوين أو شكل ذو بنية محددة", category: "معانٍ متعددة" },
  { id: 317, level: "C1", german: "die Schranke", meaning1: "حاجز أو بوابة مرور أو حد مانع", meaning2: "قيد أو عائق نفسي أو قانوني أو اجتماعي", category: "معانٍ متعددة" },
  { id: 318, level: "C1", german: "ausräumen × beseitigen", meaning1: "ausräumen: يزيل شكاً أو سوء فهم أو قلقاً", meaning2: "beseitigen: يزيل أو يقضي على عائق أو خلل أو مشكلة", category: "كلمات متشابهة" },
  { id: 319, level: "C1", german: "maßgeblich × ausschlaggebend", meaning1: "maßgeblich: حاسم أو مؤثر بشكل رئيسي ومرجعي", meaning2: "ausschlaggebend: العامل الفيصل الذي يرجّح كفة قرار", category: "كلمات متشابهة" },
  { id: 320, level: "C1", german: "der Spielraum", meaning1: "هامش المناورة أو حرية التصرف", meaning2: "المساحة الزمنية أو المادية المتاحة", category: "معانٍ متعددة" },
  { id: 321, level: "C1", german: "die Beanstandung", meaning1: "الاعتراض أو الشكوى على عيب أو خلل", meaning2: "الملاحظة النقدية الرسمية (في فحص أو تدقيق)", category: "معانٍ متعددة" },
  { id: 322, level: "C1", german: "der Missstand", meaning1: "خلل أو وضع غير سليم أو فساد إداري/اجتماعي", meaning2: "مشكلة مزمنة تحتاج إلى إصلاح", category: "معانٍ متعددة" },
  { id: 323, level: "C1", german: "veranschaulichen × verdeutlichen", meaning1: "veranschaulichen: يوضّح بمثال أو صورة أو رسم بياني", meaning2: "verdeutlichen: يبرز أو يجعل الأمر أكثر وضوحاً ودقة", category: "كلمات متشابهة" },
  { id: 324, level: "C1", german: "erheblich × beträchtlich", meaning1: "erheblich: كبير أو ملحوظ أو ذو شأن", meaning2: "beträchtlich: وافر أو كبير الحجم أو المقدار", category: "كلمات متشابهة" },
  { id: 325, level: "C1", german: "der Belang (C1)", meaning1: "مصلحة عامة أو خاصة جديرة بالاعتبار", meaning2: "عنصر مؤثر في تقييم أو قرار رسمي", category: "معانٍ متعددة" },
  { id: 326, level: "C1", german: "die Maßgabe (C1)", meaning1: "شرط أو ضابط يُراعى عند التطبيق", meaning2: "إطار تنظيمي أو معيار محدد لعمل", category: "معانٍ متعددة" },
  { id: 327, level: "C1", german: "das Gefälle", meaning1: "الميل أو الانحدار (في التضاريس أو الأنابيب)", meaning2: "الفارق أو التفاوت بين مستويين (Lohngefälle)", category: "معانٍ متعددة" },
  { id: 328, level: "C1", german: "herbeiführen × bewirken", meaning1: "herbeiführen: يحدث أو يرتّب وقوع نتيجة أو قرار أو حل", meaning2: "bewirken: يسبب أو يحقق أثراً أو تغييراً ملموساً", category: "كلمات متشابهة" },
  { id: 329, level: "C1", german: "einschlägig × fachspezifisch", meaning1: "einschlägig: ذو صلة مباشرة بالمجال أو السابقة المعروفة", meaning2: "fachspezifisch: متخصص أو خاص بمجال أو علم محدد", category: "كلمات متشابهة" },
  { id: 330, level: "C1", german: "der Belang (C1-2)", meaning1: "اعتبار أو شأن يُؤخذ في الحسبان أثناء الموازنة", meaning2: "مصلحة أو حق ذو صلة بقرار أو مصلحة عامة", category: "معانٍ متعددة" },
  { id: 331, level: "C1", german: "die Handhabe", meaning1: "أداة أو سند قانوني أو عملي للتصرف أو المحاسبة", meaning2: "وسيلة تمكّن من معالجة وضع أو مخالفة", category: "معانٍ متعددة" },
  { id: 332, level: "C1", german: "das Spannungsfeld", meaning1: "حقل التجاذب أو التوتر بين قوتين أو اعتبارين متنافسين", meaning2: "سياق معقد تتقاطع فيه مصالح أو تحديات متعددة", category: "معانٍ متعددة" },
  { id: 333, level: "C1", german: "aufzeigen × darlegen", meaning1: "aufzeigen: يبيّن أو يكشف أو يوضح ظاهرة أو إمكانية", meaning2: "darlegen: يعرض أو يشرح حجة أو خطة أو وجهة نظر بتفصيل ومنهجية", category: "كلمات متشابهة" },
  { id: 334, level: "C1", german: "stichhaltig × belastbar", meaning1: "stichhaltig: مقنع وقائم على أدلة أو حجج صامدة أمام النقد", meaning2: "belastbar: متين أو قابل للاعتماد عليه تحت الضغط أو في التطبيق", category: "كلمات متشابهة" },

  // ================= مستوى C2 (335 - 400) =================
  { id: 335, level: "C2", german: "die Dichtung", meaning1: "حشية مانعة للتسرب (جوان)", meaning2: "الشعر والأدب الشعري (قصيدة)", category: "معانٍ متعددة" },
  { id: 336, level: "C2", german: "der Lauf", meaning1: "الجري (سباق / ركض)", meaning2: "سبطانة السلاح (مجرى الإطلاق)", category: "معانٍ متعددة" },
  { id: 337, level: "C2", german: "die Wirtschaft", meaning1: "الاقتصاد (النشاط الاقتصادي)", meaning2: "الحانة / المقهى (مطعم شعبي)", category: "معانٍ متعددة" },
  { id: 338, level: "C2", german: "der / das Gehalt", meaning1: "der Gehalt: المحتوى / النسبة", meaning2: "das Gehalt: الراتب الشهري", category: "تختلف بالأداة" },
  { id: 339, level: "C2", german: "der / das Tor", meaning1: "der Tor: الأحمق", meaning2: "das Tor: البوابة / الهدف (في الكرة)", category: "تختلف بالأداة" },
  { id: 340, level: "C2", german: "der / das Moment", meaning1: "der Moment: اللحظة", meaning2: "das Moment: عزم الدوران / العامل المؤثر", category: "تختلف بالأداة" },
  { id: 341, level: "C2", german: "die / das Gift", meaning1: "die Gift: الموهبة / الهبة (قديمة)", meaning2: "das Gift: السُّم", category: "تختلف بالأداة" },
  { id: 342, level: "C2", german: "das Pflaster", meaning1: "لصقة الجروح الطبية", meaning2: "رصف الشارع (بلاط الأرضية)", category: "معانٍ متعددة" },
  { id: 343, level: "C2", german: "der Strauß", meaning1: "باقة زهور", meaning2: "طائر النعامة", category: "معانٍ متعددة" },
  { id: 344, level: "C2", german: "die Linse", meaning1: "حبة العدس", meaning2: "عدسة الكاميرا أو العين", category: "معانٍ متعددة" },
  { id: 345, level: "C2", german: "Gift (DE vs EN)", meaning1: "بالألمانية: سُمّ", meaning2: "بالإنجليزية: هدية (بالألمانية: Geschenk)", category: "كلمات قد تخدعك" },
  { id: 346, level: "C2", german: "denken × glauben × meinen", meaning1: "denken / glauben: يفكر / يعتقد أو يظن", meaning2: "meinen: يقصد أو يرى رأياً", category: "كلمات متشابهة" },
  { id: 347, level: "C2", german: "helfen × unterstützen", meaning1: "helfen: يساعد (مباشرة)", meaning2: "unterstützen: يدعم أو يساند", category: "كلمات متشابهة" },
  { id: 348, level: "C2", german: "beginnen × anfangen", meaning1: "beginnen: يبدأ (أكثر رسمية)", meaning2: "anfangen: يبدأ (يومي / شائع)", category: "كلمات متشابهة" },
  { id: 349, level: "C2", german: "bekommen × erhalten", meaning1: "bekommen: يحصل على (شائع)", meaning2: "erhalten: يستلم / يحصل على (رسمي)", category: "كلمات متشابهة" },
  { id: 350, level: "C2", german: "erzählen × berichten", meaning1: "erzählen: يحكي أو يروي قصة", meaning2: "berichten: يُبلّغ أو يقدّم تقريراً", category: "كلمات متشابهة" },
  { id: 351, level: "C2", german: "schenken × verleihen", meaning1: "schenken: يهدي (بلا مقابل)", meaning2: "verleihen: يُعير أو يمنح جائزة", category: "كلمات متشابهة" },
  { id: 352, level: "C2", german: "vergessen × verlieren", meaning1: "vergessen: ينسى", meaning2: "verlieren: يفقد أو يخسر", category: "كلمات متشابهة" },
  { id: 353, level: "C2", german: "warten × erwarten", meaning1: "warten: ينتظر", meaning2: "erwarten: يتوقع", category: "كلمات متشابهة" },
  { id: 354, level: "C2", german: "kennenlernen × treffen", meaning1: "kennenlernen: يتعرّف على شخص لأول مرة", meaning2: "treffen: يلتقي أو يقابل", category: "كلمات متشابهة" },
  { id: 355, level: "C2", german: "spülen × waschen", meaning1: "spülen: يشطف أو يغسل الصحون", meaning2: "waschen: يغسل (الملابس، الجسم، اليدين)", category: "كلمات متشابهة" },
  { id: 356, level: "C2", german: "kochen × backen", meaning1: "kochen: يطبخ أو يغلي", meaning2: "backen: يخبز (في الفرن)", category: "كلمات متشابهة" },
  { id: 357, level: "C2", german: "Fehler × Irrtum", meaning1: "Fehler: خطأ (تقني، لغوي، أو عيب)", meaning2: "Irrtum: التباس أو ظن خاطئ", category: "كلمات متشابهة" },
  { id: 358, level: "C2", german: "Zeit × Wetter", meaning1: "Zeit: الوقت / الزمن", meaning2: "Wetter: الطقس (كثيراً ما يخلط المبتدئون بينهما)", category: "كلمات متشابهة" },
  { id: 359, level: "C2", german: "der Belang", meaning1: "المصلحة أو الشأن أو الاعتبار", meaning2: "أهمية أو وزن مسألة ما", category: "معانٍ متعددة" },
  { id: 360, level: "C2", german: "die Gewähr", meaning1: "الضمان أو الكفالة", meaning2: "التعهد بالسلامة أو المطابقة", category: "معانٍ متعددة" },
  { id: 361, level: "C2", german: "das Gebot", meaning1: "الأمر أو الفريضة أو القاعدة الملزمة", meaning2: "العطاء أو العرض المالي (في مزاد أو مناقصة)", category: "معانٍ متعددة" },
  { id: 362, level: "C2", german: "entkräften × widerlegen", meaning1: "entkräften: يضعف حجة أو يفرغها من قوتها", meaning2: "widerlegen: يفند أو يثبت بطلان ادعاء بدليل", category: "كلمات متشابهة" },
  { id: 363, level: "C2", german: "beiläufig × nebenbei", meaning1: "beiläufig: عابر أو عرضي أو غير مقصود بالتفصيل", meaning2: "nebenbei: جانبياً أو أثناء القيام بأمر آخر", category: "كلمات متشابهة" },
  { id: 364, level: "C2", german: "der Niederschlag", meaning1: "الهطول (مطر أو ثلج أو برد)", meaning2: "الانعكاس أو الأثر الواضح (في نص أو واقع)", category: "معانٍ متعددة" },
  { id: 365, level: "C2", german: "das Gefüge", meaning1: "البنية أو التركيب الداخلي لنظام أو مجتمع", meaning2: "التناغم أو الانسجام القائم", category: "معانٍ متعددة" },
  { id: 366, level: "C2", german: "die Prägung", meaning1: "الطابع أو السمة المميزة لشخص أو حقبة", meaning2: "السكّ أو الدمغ أو التشكيل", category: "معانٍ متعددة" },
  { id: 367, level: "C2", german: "aufheben × aufheben im Sinne von abschaffen", meaning1: "aufheben: يرفع أو يلتقط أو يحفظ شيئاً", meaning2: "aufheben: يلغي أو يرفع حكماً أو قيداً أو قانوناً", category: "معانٍ متعددة" },
  { id: 368, level: "C2", german: "ausgehen × ausgehen von", meaning1: "ausgehen: يخرج للسهر أو ينفد (مثل نفاد الوقت/المال)", meaning2: "ausgehen von: ينطلق من فرضية أو معطى", category: "معانٍ متعددة" },
  { id: 369, level: "C2", german: "plausibel × schlüssig", meaning1: "plausibel: مقبول أو معقول منطقياً للوهلة الأولى", meaning2: "schlüssig: متماسك ومنطقي في تسلسل الاستدلال", category: "كلمات متشابهة" },
  { id: 370, level: "C2", german: "der Niederschlag / der Bodensatz", meaning1: "der Niederschlag: هطول أو أثر واضح", meaning2: "der Bodensatz: الرواسب أو الفئة الدنيا مجازياً", category: "كلمات متشابهة" },
  { id: 371, level: "C2", german: "die Ausprägung", meaning1: "الدرجة أو الشكل المحدد الذي يظهر به أمر ما", meaning2: "السمة أو التبلور الواضح لظاهرة أو صفة", category: "معانٍ متعددة" },
  { id: 372, level: "C2", german: "das Vergehen", meaning1: "انقضاء أو مرور الزمن (wie im Flug vergehen)", meaning2: "الجنحة أو المخالفة (في القانون)", category: "معانٍ متعددة" },
  { id: 373, level: "C2", german: "das Ausmaß", meaning1: "الحجم أو النطاق أو المدى الكلي لظاهرة", meaning2: "درجة الاتساع أو الفداحة", category: "معانٍ متعددة" },
  { id: 374, level: "C2", german: "untergraben × aushöhlen", meaning1: "untergraben: يقوّض أو يضعف أساس شيء تدريجياً", meaning2: "aushöhlen: يفرّغ مفهوماً أو نظاماً من مضمونه الحقيقي", category: "كلمات متشابهة" },
  { id: 375, level: "C2", german: "stichhaltig × tragfähig", meaning1: "stichhaltig: متماسك وقائم على أدلة أو حجج قوية", meaning2: "tragfähig: قابل للتطبيق والاستمرار أو عملي على المدى الطويل", category: "كلمات متشابهة" },
  { id: 376, level: "C2", german: "das Gepräge", meaning1: "الطابع المميز أو السمات الغالبة لمرحلة أو عمل", meaning2: "الصياغة أو التشكيل المميز", category: "معانٍ متعددة" },
  { id: 377, level: "C2", german: "die Obhut", meaning1: "الرعاية أو الحماية أو الكنف", meaning2: "الوصاية أو الإشراف المسؤول", category: "معانٍ متعددة" },
  { id: 378, level: "C2", german: "der Vorbehalt", meaning1: "التحفظ أو القيد (في رأي أو اتفاق)", meaning2: "الشرط أو الاستثناء المسبق", category: "معانٍ متعددة" },
  { id: 379, level: "C2", german: "aushebeln × unterlaufen", meaning1: "aushebeln: يعطّل أو يخرج قاعدة أو آلية عن مسارها", meaning2: "unterlaufen: يلتف على قرار أو قاعدة أو يقع خطأ غير مقصود", category: "كلمات متشابهة" },
  { id: 380, level: "C2", german: "wegweisend × bahnbrechend", meaning1: "wegweisend: رائد وموجّه للمستقبل أو مرجعي", meaning2: "bahnbrechend: ثوري أو غير مسبوق يفتح آفاقاً جديدة", category: "كلمات متشابهة" },
  { id: 381, level: "C2", german: "die Maßgabe", meaning1: "الضابط أو الشرط أو المقتضى المحدد", meaning2: "القاعدة الإرشادية للتنفيذ (nach Maßgabe)", category: "معانٍ متعددة" },
  { id: 382, level: "C2", german: "das Postulat", meaning1: "مطلب أساسي أو مبدأ يُفترض صحته", meaning2: "طرح مبدئي أو مسلمة نظرية", category: "معانٍ متعددة" },
  { id: 383, level: "C2", german: "der Konflikt / die Diskrepanz", meaning1: "der Konflikt: صراع أو تعارض مصالح أو مواقف", meaning2: "die Diskrepanz: تباين أو فجوة بين قول وفعل أو توقع وواقع", category: "كلمات متشابهة" },
  { id: 384, level: "C2", german: "verbrämen × beschönigen", meaning1: "verbrämen: يجمّل أو يغلف أمراً بعبارات مزخرفة أو موحية", meaning2: "beschönigen: يهوّن من خطأ أو يجمّل حقيقة مؤلمة لإخفاء سوئها", category: "كلمات متشابهة" },
  { id: 385, level: "C2", german: "unabdingbar × zwingend", meaning1: "unabdingbar: لا غنى عنه أو شرط أساسي لا يمكن التنازل عنه", meaning2: "zwingend: حتمي أو ملزم منطقياً وقانونياً", category: "كلمات متشابهة" },
  { id: 386, level: "C2", german: "die Prämisse", meaning1: "المقدمة المنطقية أو الفرضية الأساسية", meaning2: "الأساس الذي يُبنى عليه استنتاج أو قرار", category: "معانٍ متعددة" },
  { id: 387, level: "C2", german: "das Korrektiv", meaning1: "عامل تصحيح أو توازن يضبط مساراً منحرفاً", meaning2: "آلية رادعة أو مقوّمة لظاهرة سلبية", category: "معانٍ متعددة" },
  { id: 388, level: "C2", german: "die Divergenz", meaning1: "الاختلاف أو التباعد في الآراء أو المسارات", meaning2: "التباين الإحصائي أو الفكري بين طرفين", category: "معانٍ متعددة" },
  { id: 389, level: "C2", german: "umdeuten × uminterpretieren", meaning1: "umdeuten: يعيد تأويل أو إعطاء معنى جديد لشيء", meaning2: "uminterpretieren: يعيد تفسير حدث أو موقف بطريقة مختلفة", category: "كلمات متشابهة" },
  { id: 390, level: "C2", german: "substantiell × fundiert", meaning1: "substantiell: جوهري أو ذو مضمون حقيقي ملموس", meaning2: "fundiert: راسخ ومبني على أسس أو معرفة متينة", category: "كلمات متشابهة" },
  { id: 391, level: "C2", german: "die Prädisposition", meaning1: "الاستعداد المسبق أو القابلية الفطرية/الوراثية", meaning2: "الميل الكامن نحو حالة أو سلوك أو مرض معين", category: "معانٍ متعددة" },
  { id: 392, level: "C2", german: "das Korrelat", meaning1: "مقابل أو قرين مرتبط بظاهرة أو مفهوم آخر", meaning2: "عنصر متناظر أو مترابط في تحليل أو منظومة", category: "معانٍ متعددة" },
  { id: 393, level: "C2", german: "die Kontingenz", meaning1: "الإمكان أو الاحتمال غير الحتمي في الفلسفة والتحليل", meaning2: "عدم الضرورة المطلقة لوقوع حدث أو حالة", category: "معانٍ متعددة" },
  { id: 394, level: "C2", german: "relativieren × verharmlosen", meaning1: "relativieren: يضع أمراً في حجمه النسبي أو يبيّن أنه ليس مطلقاً", meaning2: "verharmlosen: يقلل من خطورة شيء أو يظهره أقل سوءاً مما هو", category: "كلمات متشابهة" },
  { id: 395, level: "C2", german: "stringent × kohärent", meaning1: "stringent: صارم المنطق ودقيق الاستنتاج بلا ثغرات", meaning2: "kohärent: مترابط ومتماسك الأجزاء في البناء أو الفكرة", category: "كلمات متشابهة" },
  { id: 396, level: "C2", german: "die Interdependenz", meaning1: "الاعتماد المتبادل أو الترابط الوثيق بين أطراف أو أنظمة", meaning2: "تأثر كل عنصر بتغيرات العناصر الأخرى في منظومة واحدة", category: "معانٍ متعددة" },
  { id: 397, level: "C2", german: "das Paradigma", meaning1: "نموذج فكري أو إطار مرجعي سائد في علم أو مرحلة", meaning2: "مثال نموذجي يُحتذى به في التحليل أو التفسير", category: "معانٍ متعددة" },
  { id: 398, level: "C2", german: "die Ambivalenz", meaning1: "ازدواجية المشاعر أو المواقف المتناقضة تجاه شيء واحد", meaning2: "تعدد الدلالات أو القابلية لتفسيرات متباينة", category: "معانٍ متعددة" },
  { id: 399, level: "C2", german: "konterkarieren × unterminieren", meaning1: "konterkarieren: يعاكس أو يبطل مفعول خطة أو توجه عملي", meaning2: "unterminieren: يضعف أو ينخر في أساس سلطة أو ثقة أو نظام خفيةً", category: "كلمات متشابهة" },
  { id: 400, level: "C2", german: "differenziert × nuanciert", meaning1: "differenziert: دقيق ومفصّل يراعي الفروق الدقيقة ولا يعمّم", meaning2: "nuanciert: متدرج الظلال أو غني بالتفاصيل والدلالات الدقيقة", category: "كلمات متشابهة" }
];

export default function DoubleMeaningsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const speakGerman = (text) => {
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const cleanText = text
        .replace(/\(DE vs EN\)/gi, '')
        .replace(/\(Luftzug\)/gi, '')
        .replace(/\(Fahrkarte\)/gi, '')
        .replace(/\(Bank\)/gi, '')
        .replace(/\(Alltag\)/gi, '')
        .replace(/\(A2\)/gi, '')
        .replace(/\(B1\)/gi, '')
        .replace(/\(B2\)/gi, '')
        .replace(/\(C1\)/gi, '')
        .replace(/\(C1-2\)/gi, '')
        .replace(/×/g, ' , ')
        .replace(/\//g, ' , ');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderGermanHeader = (germanText) => {
    if (!germanText.includes('×')) {
      return germanText;
    }
    const parts = germanText.split('×');
    return parts.map((part, idx) => (
      <React.Fragment key={idx}>
        {part}
        {idx < parts.length - 1 && (
          <span style={{ color: '#ff3333', fontWeight: 'bold', margin: '0 4px' }}>
            ×
          </span>
        )}
      </React.Fragment>
    ));
  };

  const filteredData = allUniqueGermanCardsData.filter((item) => {
    const matchesLevel = selectedLevel === 'ALL' || item.level === selectedLevel;
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch =
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.meaning1.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.meaning2.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.level.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLevel && matchesCategory && matchesSearch;
  });

  const levelsGrouped = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].reduce((acc, lvl) => {
    acc[lvl] = filteredData.filter((item) => item.level === lvl);
    return acc;
  }, {});

  const getBadgeColor = (category) => {
    if (category === 'تختلف بالأداة') return '#ec4899';
    if (category === 'كلمات قد تخدعك') return '#ef4444';
    if (category === 'كلمات متشابهة') return '#0ea5e9';
    return '#8b5cf6';
  };

  return (
    <div style={{ padding: '15px 15px 40px 15px', color: 'inherit', background: 'transparent' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: bold;
          margin-bottom: 6px;
          color: inherit;
        }
        .page-subtitle {
          text-align: center;
          font-size: 0.95rem;
          opacity: 0.85;
          margin-bottom: 20px;
          direction: ltr;
          font-weight: bold;
          color: #00bfff;
        }
        .levels-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
          width: 100%;
          max-width: 450px;
          margin-left: auto;
          margin-right: auto;
        }
        .all-btn-wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
        }
        .level-buttons-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          width: 100%;
        }
        .level-btn {
          width: 100%;
          padding: 8px 10px;
          border-radius: 20px;
          border: 1px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.9rem;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: center;
          box-sizing: border-box;
        }
        .all-btn {
          max-width: 250px;
        }
        .level-btn.active, .level-btn:hover {
          background-color: #00bfff;
          color: #fff;
          border-color: #00bfff;
        }
        .filter-container {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-bottom: 18px;
          flex-wrap: wrap;
          max-width: 520px;
          margin-left: auto;
          margin-right: auto;
        }
        .filter-btn {
          padding: 6px 12px;
          border-radius: 16px;
          border: 1px solid rgba(136, 136, 136, 0.6);
          background: transparent;
          color: inherit;
          font-size: 0.8rem;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .filter-btn.active, .filter-btn:hover {
          background-color: #8b5cf6;
          color: #fff;
          border-color: #8b5cf6;
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 15px;
        }
        .search-input {
          width: 100%;
          max-width: 400px;
          padding: 8px 12px;
          border-radius: 20px;
          border: 1px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.95rem;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }
        .stats-bar {
          text-align: center;
          font-size: 0.85rem;
          opacity: 0.8;
          margin-bottom: 20px;
          font-weight: bold;
        }
        .level-section-title {
          width: 100%;
          max-width: 450px;
          text-align: center;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 28px 0 12px 0;
          padding: 6px;
          border-bottom: 2px dashed currentColor;
          opacity: 0.92;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 25px;
          align-items: center;
          width: 100%;
          padding-top: 10px;
        }
        .vocab-card {
          position: relative;
          width: 100%;
          max-width: 450px;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 18px 16px 16px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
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
        .german-header {
          font-size: 1.3rem;
          font-weight: bold;
          color: #00bfff;
          direction: ltr;
          text-align: center;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px dashed rgba(136, 136, 136, 0.4);
          width: 100%;
        }
        .meanings-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          gap: 12px;
        }
        .meaning-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
        }
        .meaning-label {
          font-size: 0.75rem;
          opacity: 0.7;
          margin-bottom: 3px;
        }
        .meaning-text {
          font-size: 0.98rem;
          font-weight: bold;
        }
        .item-number {
          position: absolute;
          top: -10px;
          left: 20px;
          height: 22px;
          padding: 0 8px;
          border-radius: 12px;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.68rem;
          font-weight: bold;
          z-index: 2;
          gap: 4px;
        }
        .category-badge {
          position: absolute;
          top: -10px;
          right: 20px;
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
          font-size: 1.1rem;
          z-index: 2;
          pointer-events: none;
        }
        .divider-icon {
          font-weight: bold;
          color: #ec4899;
          font-size: 1.1rem;
          align-self: center;
        }
      `}</style>

      <h1 className="page-title">كلمات متعددة المعاني ومتشابهة (A1 - C2)</h1>
      <div className="page-subtitle">Ein Wort – zwei Bedeutungen &amp; Verwechslungsgefahr</div>

      <div className="levels-container">
        <div className="all-btn-wrapper">
          <button
            className={`level-btn all-btn ${selectedLevel === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedLevel('ALL')}
          >
            عرض الكل (ALL)
          </button>
        </div>
        <div className="level-buttons-grid">
          {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => (
            <button
              key={lvl}
              className={`level-btn ${selectedLevel === lvl ? 'active' : ''}`}
              onClick={() => setSelectedLevel(lvl)}
            >
              مستوى {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-container">
        <button
          className={`filter-btn ${selectedCategory === 'ALL' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('ALL')}
        >
          كل الأنواع
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'معانٍ متعددة' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('معانٍ متعددة')}
        >
          معانٍ متعددة
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'تختلف بالأداة' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('تختلف بالأداة')}
        >
          تختلف بالأداة
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'كلمات متشابهة' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('كلمات متشابهة')}
        >
          كلمات متشابهة
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'كلمات قد تخدعك' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('كلمات قد تخدعك')}
        >
          قد تخدعك
        </button>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث بالكلمة أو المعنى أو المستوى (A1 - C2)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="stats-bar">
        إجمالي البطاقات المعروضة حالياً: {filteredData.length}
      </div>

      <div className="cards-container">
        {Object.keys(levelsGrouped).map((lvl) => {
          const items = levelsGrouped[lvl];
          if (items.length === 0) return null;

          return (
            <React.Fragment key={lvl}>
              <div className="level-section-title">
                كلمات مستوى ({lvl}) — {items.length} بطاقة
              </div>
              {items.map((item) => (
                <div
                  key={item.id}
                  className="vocab-card"
                  onClick={() => speakGerman(item.german)}
                >
                  <div className="item-number">
                    <span>{item.id}</span>
                    <span>•</span>
                    <span>{item.level}</span>
                  </div>

                  <div
                    className="category-badge"
                    style={{
                      backgroundColor: getBadgeColor(item.category)
                    }}
                  >
                    {item.category}
                  </div>

                  <div className="audio-icon">🔊</div>

                  <div className="german-header">{renderGermanHeader(item.german)}</div>

                  <div className="meanings-row">
                    <div className="meaning-block">
                      <span className="meaning-label">الوجه الأول</span>
                      <div className="meaning-text" style={{ color: '#10b981' }}>
                        {item.meaning1}
                      </div>
                    </div>

                    <div className="divider-icon">⇄</div>

                    <div className="meaning-block">
                      <span className="meaning-label">الوجه الثاني</span>
                      <div className="meaning-text" style={{ color: '#f59e0b' }}>
                        {item.meaning2}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}