import React, { useState } from 'react';

const verkehrData = [
  { id: 1, sourceId: 501, titleAr: 'أين؟', titleDe: 'Wo ist?', lines: [
    { german: 'Entschuldigung, wo ist der Bahnhof?', arabic: 'عذرًا، أين محطة القطار؟' },
    { german: 'Gehen Sie geradeaus.', arabic: 'اذهب مباشرة.' },
    { german: 'Und dann?', arabic: 'وبعد ذلك؟' },
    { german: 'Dann links.', arabic: 'ثم يسارًا.' }
  ]},
  { id: 2, sourceId: 502, titleAr: 'اليمين', titleDe: 'Rechts', lines: [
    { german: 'Wo ist die Bank?', arabic: 'أين البنك؟' },
    { german: 'Biegen Sie rechts ab.', arabic: 'انعطف يمينًا.' },
    { german: 'Ist es weit?', arabic: 'هل هو بعيد؟' },
    { german: 'Nein, nur fünf Minuten.', arabic: 'لا، خمس دقائق فقط.' }
  ]},
  { id: 3, sourceId: 503, titleAr: 'اليسار', titleDe: 'Links', lines: [
    { german: 'Wo ist das Krankenhaus?', arabic: 'أين المستشفى؟' },
    { german: 'Nehmen Sie die zweite Straße links.', arabic: 'خذ الشارع الثاني على اليسار.' },
    { german: 'Danke sehr.', arabic: 'شكرًا جزيلًا.' },
    { german: 'Bitte sehr.', arabic: 'عفوًا.' }
  ]},
  { id: 4, sourceId: 504, titleAr: 'مباشرة', titleDe: 'Geradeaus', lines: [
    { german: 'Wie komme ich zum Park?', arabic: 'كيف أصل إلى الحديقة؟' },
    { german: 'Immer geradeaus.', arabic: 'دائمًا إلى الأمام.' },
    { german: 'Und dann?', arabic: 'وبعد ذلك؟' },
    { german: 'Dann sehen Sie ihn schon.', arabic: 'ستراها حينها.' }
  ]},
  { id: 5, sourceId: 505, titleAr: 'هل هو بعيد؟', titleDe: 'Ist es weit?', lines: [
    { german: 'Ist das Museum weit von hier?', arabic: 'هل المتحف بعيد من هنا؟' },
    { german: 'Etwa einen Kilometer.', arabic: 'حوالي كيلومتر.' },
    { german: 'Kann ich zu Fuß gehen?', arabic: 'هل يمكنني المشي؟' },
    { german: 'Ja, in fünfzehn Minuten.', arabic: 'نعم، في خمس عشرة دقيقة.' }
  ]},
  { id: 6, sourceId: 506, titleAr: 'بالقرب', titleDe: 'In der Nähe', lines: [
    { german: 'Gibt es hier eine Apotheke?', arabic: 'هل توجد صيدلية هنا؟' },
    { german: 'Ja, ganz in der Nähe.', arabic: 'نعم، قريبة جدًا.' },
    { german: 'Wo genau?', arabic: 'أين بالضبط؟' },
    { german: 'Neben dem Supermarkt.', arabic: 'بجانب السوبر ماركت.' }
  ]},
  { id: 7, sourceId: 507, titleAr: 'الزاوية', titleDe: 'Ecke', lines: [
    { german: 'Das Café ist an der Ecke.', arabic: 'المقهى عند الزاوية.' },
    { german: 'Wie heißt es?', arabic: 'ما اسمه؟' },
    { german: 'Café Central.', arabic: 'مقهى سنترال.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 8, sourceId: 508, titleAr: 'مقابل', titleDe: 'Gegenüber', lines: [
    { german: 'Die Post ist gegenüber der Bank.', arabic: 'البريد مقابل البنك.' },
    { german: 'Ah, jetzt sehe ich sie.', arabic: 'آه، الآن أراه.' },
    { german: 'Sie hat bis achtzehn Uhr offen.', arabic: 'مفتوح حتى السادسة مساءً.' },
    { german: 'Gut, danke.', arabic: 'جيد، شكرًا.' }
  ]},
  { id: 9, sourceId: 509, titleAr: 'بجانب', titleDe: 'Neben', lines: [
    { german: 'Die Bäckerei ist neben der Schule.', arabic: 'المخبز بجانب المدرسة.' },
    { german: 'Welche Schule?', arabic: 'أي مدرسة؟' },
    { german: 'Die große, gelbe.', arabic: 'الكبيرة الصفراء.' },
    { german: 'Ich verstehe.', arabic: 'فهمت.' }
  ]},
  { id: 10, sourceId: 510, titleAr: 'خلف', titleDe: 'Hinter', lines: [
    { german: 'Der Parkplatz ist hinter dem Haus.', arabic: 'موقف السيارات خلف المنزل.' },
    { german: 'Gibt es noch Plätze?', arabic: 'هل توجد أماكن؟' },
    { german: 'Ja, genug.', arabic: 'نعم، يكفي.' },
    { german: 'Gut.', arabic: 'جيد.' }
  ]},
  { id: 11, sourceId: 511, titleAr: 'أمام', titleDe: 'Vor', lines: [
    { german: 'Wir treffen uns vor dem Kino.', arabic: 'نلتقي أمام السينما.' },
    { german: 'Um wie viel Uhr?', arabic: 'في أي ساعة؟' },
    { german: 'Um sieben.', arabic: 'في السابعة.' },
    { german: 'Perfekt.', arabic: 'ممتاز.' }
  ]},
  { id: 12, sourceId: 512, titleAr: 'بين', titleDe: 'Zwischen', lines: [
    { german: 'Die Apotheke ist zwischen Bank und Café.', arabic: 'الصيدلية بين البنك والمقهى.' },
    { german: 'Danke, jetzt finde ich sie.', arabic: 'شكرًا، الآن سأجدها.' },
    { german: 'Viel Erfolg!', arabic: 'بالتوفيق!' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 13, sourceId: 513, titleAr: 'الشارع', titleDe: 'Die Straße', lines: [
    { german: 'Wie heißt diese Straße?', arabic: 'ما اسم هذا الشارع؟' },
    { german: 'Das ist die Hauptstraße.', arabic: 'هذا هو الشارع الرئيسي.' },
    { german: 'Ich suche die Gartenstraße.', arabic: 'أبحث عن شارع الحديقة.' },
    { german: 'Die ist die nächste.', arabic: 'هو التالي.' }
  ]},
  { id: 14, sourceId: 514, titleAr: 'التقاطع', titleDe: 'Kreuzung', lines: [
    { german: 'An der Kreuzung rechts.', arabic: 'عند التقاطع يمينًا.' },
    { german: 'Und dann?', arabic: 'وبعد ذلك؟' },
    { german: 'Bis zur Ampel.', arabic: 'حتى إشارة المرور.' },
    { german: 'Verstanden.', arabic: 'فهمت.' }
  ]},
  { id: 15, sourceId: 515, titleAr: 'إشارة المرور', titleDe: 'Ampel', lines: [
    { german: 'Die Ampel ist rot.', arabic: 'الإشارة حمراء.' },
    { german: 'Wir müssen warten.', arabic: 'يجب أن ننتظر.' },
    { german: 'Jetzt ist sie grün.', arabic: 'الآن أصبحت خضراء.' },
    { german: 'Wir können gehen.', arabic: 'يمكننا العبور.' }
  ]},
  { id: 16, sourceId: 516, titleAr: 'ممر المشاة', titleDe: 'Zebrastreifen', lines: [
    { german: 'Gehen Sie über den Zebrastreifen.', arabic: 'اعبر من ممر المشاة.' },
    { german: 'Danke.', arabic: 'شكرًا.' },
    { german: 'Achten Sie auf die Autos.', arabic: 'انتبه إلى السيارات.' },
    { german: 'Mache ich.', arabic: 'سأفعل.' }
  ]},
  { id: 17, sourceId: 517, titleAr: 'الجسر', titleDe: 'Brücke', lines: [
    { german: 'Wie komme ich über den Fluss?', arabic: 'كيف أعبر النهر؟' },
    { german: 'Über die Brücke dort.', arabic: 'عبر الجسر هناك.' },
    { german: 'Ist sie weit?', arabic: 'هل هو بعيد؟' },
    { german: 'Nein, gleich hier.', arabic: 'لا، هنا مباشرة.' }
  ]},
  { id: 18, sourceId: 518, titleAr: 'منطقة المشاة', titleDe: 'Fußgängerzone', lines: [
    { german: 'In der Fußgängerzone fahren keine Autos.', arabic: 'لا تسير السيارات في منطقة المشاة.' },
    { german: 'Das ist angenehm.', arabic: 'هذا مريح.' },
    { german: 'Man kann gut einkaufen.', arabic: 'يمكن التسوق بشكل جيد.' },
    { german: 'Ja, und bummeln.', arabic: 'نعم، والتجول.' }
  ]},
  { id: 19, sourceId: 519, titleAr: 'الحافلة', titleDe: 'Bus', lines: [
    { german: 'Welcher Bus fährt zum Zentrum?', arabic: 'أي حافلة تذهب إلى المركز؟' },
    { german: 'Die Linie fünf.', arabic: 'الخط خمسة.' },
    { german: 'Wo ist die Haltestelle?', arabic: 'أين المحطة؟' },
    { german: 'Gleich um die Ecke.', arabic: 'عند الزاوية.' }
  ]},
  { id: 20, sourceId: 520, titleAr: 'موقف الحافلة', titleDe: 'Haltestelle', lines: [
    { german: 'Wann kommt der nächste Bus?', arabic: 'متى تأتي الحافلة التالية؟' },
    { german: 'In sieben Minuten.', arabic: 'بعد سبع دقائق.' },
    { german: 'Danke.', arabic: 'شكرًا.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 21, sourceId: 521, titleAr: 'تذكرة الحافلة', titleDe: 'Busfahrkarte', lines: [
    { german: 'Eine Fahrkarte, bitte.', arabic: 'تذكرة من فضلك.' },
    { german: 'Einzelfahrt oder Tageskarte?', arabic: 'رحلة واحدة أم تذكرة يومية؟' },
    { german: 'Eine Tageskarte.', arabic: 'تذكرة يومية.' },
    { german: 'Fünf Euro.', arabic: 'خمسة يورو.' }
  ]},
  { id: 22, sourceId: 522, titleAr: 'تغيير الخط', titleDe: 'Umsteigen', lines: [
    { german: 'Muss ich umsteigen?', arabic: 'هل يجب أن أغيّر الخط؟' },
    { german: 'Ja, am Hauptbahnhof.', arabic: 'نعم، في المحطة الرئيسية.' },
    { german: 'In welche Linie?', arabic: 'إلى أي خط؟' },
    { german: 'In die U-Bahn.', arabic: 'إلى المترو.' }
  ]},
  { id: 23, sourceId: 523, titleAr: 'المترو', titleDe: 'U-Bahn', lines: [
    { german: 'Wo ist die nächste U-Bahn-Station?', arabic: 'أين أقرب محطة مترو؟' },
    { german: 'Dort, am Ende der Straße.', arabic: 'هناك في نهاية الشارع.' },
    { german: 'Wie oft fährt sie?', arabic: 'كم مرة تسير؟' },
    { german: 'Alle fünf Minuten.', arabic: 'كل خمس دقائق.' }
  ]},
  { id: 24, sourceId: 524, titleAr: 'القطار السريع', titleDe: 'S-Bahn', lines: [
    { german: 'Fährt die S-Bahn zum Flughafen?', arabic: 'هل يذهب القطار السريع إلى المطار؟' },
    { german: 'Ja, die S eins.', arabic: 'نعم، الخط S1.' },
    { german: 'Wie lange dauert die Fahrt?', arabic: 'كم تستغرق الرحلة؟' },
    { german: 'Etwa dreißig Minuten.', arabic: 'حوالي ثلاثين دقيقة.' }
  ]},
  { id: 25, sourceId: 525, titleAr: 'الترام', titleDe: 'Straßenbahn', lines: [
    { german: 'Ich fahre mit der Straßenbahn.', arabic: 'أسافر بالترام.' },
    { german: 'Ist das bequem?', arabic: 'هل هو مريح؟' },
    { german: 'Ja, und schnell.', arabic: 'نعم، وسريع.' },
    { german: 'Wie viel kostet es?', arabic: 'كم تكلفة؟' },
    { german: 'Drei Euro.', arabic: 'ثلاثة يورو.' }
  ]},
  { id: 26, sourceId: 526, titleAr: 'القطار', titleDe: 'Zug', lines: [
    { german: 'Wann fährt der Zug nach München?', arabic: 'متى يغادر القطار إلى ميونخ؟' },
    { german: 'Um zehn Uhr dreißig.', arabic: 'في العاشرة والنصف.' },
    { german: 'Von welchem Gleis?', arabic: 'من أي رصيف؟' },
    { german: 'Gleis sieben.', arabic: 'الرصيف السابع.' }
  ]},
  { id: 27, sourceId: 527, titleAr: 'محطة القطار', titleDe: 'Bahnhof', lines: [
    { german: 'Der Bahnhof ist sehr groß.', arabic: 'محطة القطار كبيرة جدًا.' },
    { german: 'Wo ist der Fahrkartenschalter?', arabic: 'أين شباك التذاكر؟' },
    { german: 'Gleich dort links.', arabic: 'هناك على اليسار مباشرة.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 28, sourceId: 528, titleAr: 'شراء التذكرة', titleDe: 'Fahrkarte kaufen', lines: [
    { german: 'Eine Fahrkarte nach Berlin, bitte.', arabic: 'تذكرة إلى برلين من فضلك.' },
    { german: 'Einfach oder hin und zurück?', arabic: 'ذهاب فقط أم ذهاب وعودة؟' },
    { german: 'Hin und zurück.', arabic: 'ذهاب وعودة.' },
    { german: 'Das macht neunzig Euro.', arabic: 'الحساب تسعون يورو.' }
  ]},
  { id: 29, sourceId: 529, titleAr: 'ذهاب وعودة', titleDe: 'Hin und zurück', lines: [
    { german: 'Wann möchten Sie zurückfahren?', arabic: 'متى تريد العودة؟' },
    { german: 'Am Sonntag.', arabic: 'يوم الأحد.' },
    { german: 'Dann gilt die Karte bis Sonntag.', arabic: 'إذًا التذكرة صالحة حتى الأحد.' },
    { german: 'Gut.', arabic: 'جيد.' }
  ]},
  { id: 30, sourceId: 530, titleAr: 'الدرجة الأولى', titleDe: 'Erste Klasse', lines: [
    { german: 'Erste oder zweite Klasse?', arabic: 'الدرجة الأولى أم الثانية؟' },
    { german: 'Zweite Klasse, bitte.', arabic: 'الثانية من فضلك.' },
    { german: 'Mit Sitzplatzreservierung?', arabic: 'مع حجز مقعد؟' },
    { german: 'Ja, bitte.', arabic: 'نعم من فضلك.' }
  ]},
  { id: 31, sourceId: 531, titleAr: 'المقعد', titleDe: 'Sitzplatz', lines: [
    { german: 'Ist dieser Platz frei?', arabic: 'هل هذا المقعد شاغر؟' },
    { german: 'Nein, er ist reserviert.', arabic: 'لا، إنه محجوز.' },
    { german: 'Oh, Entschuldigung.', arabic: 'آه، المعذرة.' },
    { german: 'Dort hinten ist noch einer frei.', arabic: 'هناك في الخلف يوجد واحد شاغر.' }
  ]},
  { id: 32, sourceId: 532, titleAr: 'الرصيف', titleDe: 'Gleis', lines: [
    { german: 'Auf welchem Gleis fährt er ab?', arabic: 'من أي رصيف يغادر؟' },
    { german: 'Auf Gleis vier.', arabic: 'من الرصيف الرابع.' },
    { german: 'Wo ist das?', arabic: 'أين هذا؟' },
    { german: 'Die Treppe runter.', arabic: 'انزل من الدرج.' }
  ]},
  { id: 33, sourceId: 533, titleAr: 'تأخر القطار', titleDe: 'Zugverspätung', lines: [
    { german: 'Der Zug hat zwanzig Minuten Verspätung.', arabic: 'القطار متأخر عشرين دقيقة.' },
    { german: 'Oh nein!', arabic: 'أوه لا!' },
    { german: 'Ich verpasse meinen Anschluss.', arabic: 'سأفوّت وصلتي.' },
    { german: 'Sie können den nächsten nehmen.', arabic: 'يمكنك أخذ التالي.' }
  ]},
  { id: 34, sourceId: 534, titleAr: 'الوصلة', titleDe: 'Anschluss', lines: [
    { german: 'Habe ich noch Anschluss?', arabic: 'هل ما زالت لدي وصلة؟' },
    { german: 'Ja, der Zug wartet.', arabic: 'نعم، القطار ينتظر.' },
    { german: 'Zum Glück!', arabic: 'لحسن الحظ!' },
    { german: 'Beeilen Sie sich.', arabic: 'أسرع.' }
  ]},
  { id: 35, sourceId: 535, titleAr: 'مراقب القطار', titleDe: 'Zugbegleiter', lines: [
    { german: 'Die Fahrkarten, bitte.', arabic: 'التذاكر من فضلك.' },
    { german: 'Hier ist meine.', arabic: 'تفضل تذكرتي.' },
    { german: 'Danke, gute Reise.', arabic: 'شكرًا، رحلة سعيدة.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 36, sourceId: 536, titleAr: 'سيارة الأجرة', titleDe: 'Taxi', lines: [
    { german: 'Ich brauche ein Taxi.', arabic: 'أحتاج إلى سيارة أجرة.' },
    { german: 'Wohin möchten Sie?', arabic: 'إلى أين تريد؟' },
    { german: 'Zum Flughafen, bitte.', arabic: 'إلى المطار من فضلك.' },
    { german: 'Steigen Sie ein.', arabic: 'تفضل بالركوب.' }
  ]},
  { id: 37, sourceId: 537, titleAr: 'سعر الأجرة', titleDe: 'Taxipreis', lines: [
    { german: 'Wie viel kostet die Fahrt?', arabic: 'كم تكلفة الرحلة؟' },
    { german: 'Etwa vierzig Euro.', arabic: 'حوالي أربعين يورو.' },
    { german: 'Das ist okay.', arabic: 'لا بأس.' },
    { german: 'Wir sind gleich da.', arabic: 'سنصل حالًا.' }
  ]},
  { id: 38, sourceId: 538, titleAr: 'التوقف هنا', titleDe: 'Hier anhalten', lines: [
    { german: 'Halten Sie bitte hier.', arabic: 'توقف هنا من فضلك.' },
    { german: 'Gern.', arabic: 'بكل سرور.' },
    { german: 'Wie viel macht das?', arabic: 'كم الحساب؟' },
    { german: 'Fünfzehn Euro.', arabic: 'خمسة عشر يورو.' }
  ]},
  { id: 39, sourceId: 539, titleAr: 'السيارة', titleDe: 'Auto', lines: [
    { german: 'Hast du ein Auto?', arabic: 'هل لديك سيارة؟' },
    { german: 'Ja, aber ich fahre selten.', arabic: 'نعم، لكنني نادرًا ما أقود.' },
    { german: 'Warum?', arabic: 'لماذا؟' },
    { german: 'Ich nehme lieber den Bus.', arabic: 'أفضل الحافلة.' }
  ]},
  { id: 40, sourceId: 540, titleAr: 'رخصة القيادة', titleDe: 'Führerschein', lines: [
    { german: 'Hast du einen Führerschein?', arabic: 'هل لديك رخصة قيادة؟' },
    { german: 'Ja, seit drei Jahren.', arabic: 'نعم، منذ ثلاث سنوات.' },
    { german: 'Fährst du gern?', arabic: 'هل تحب القيادة؟' },
    { german: 'Ja, sehr.', arabic: 'نعم، كثيرًا.' }
  ]},
  { id: 41, sourceId: 541, titleAr: 'تعبئة الوقود', titleDe: 'Tanken', lines: [
    { german: 'Ich muss tanken.', arabic: 'يجب أن أعبئ الوقود.' },
    { german: 'Dort ist eine Tankstelle.', arabic: 'هناك محطة وقود.' },
    { german: 'Wie viel Benzin brauchen Sie?', arabic: 'كم بنزينًا تحتاج؟' },
    { german: 'Volltanken, bitte.', arabic: 'املأ الخزان من فضلك.' }
  ]},
  { id: 42, sourceId: 542, titleAr: 'سعر البنزين', titleDe: 'Benzinpreis', lines: [
    { german: 'Das Benzin ist teuer.', arabic: 'البنزين غالٍ.' },
    { german: 'Ja, jeden Tag mehr.', arabic: 'نعم، كل يوم أكثر.' },
    { german: 'Ich nehme bald das Fahrrad.', arabic: 'قريبًا سأستخدم الدراجة.' },
    { german: 'Gute Idee.', arabic: 'فكرة جيدة.' }
  ]},
  { id: 43, sourceId: 543, titleAr: 'موقف السيارات', titleDe: 'Parkplatz', lines: [
    { german: 'Wo kann ich parken?', arabic: 'أين يمكنني الوقوف؟' },
    { german: 'Dort ist ein Parkplatz.', arabic: 'هناك موقف سيارات.' },
    { german: 'Kostet das etwas?', arabic: 'هل يكلف شيئًا؟' },
    { german: 'Zwei Euro pro Stunde.', arabic: 'يوران للساعة.' }
  ]},
  { id: 44, sourceId: 544, titleAr: 'قرص الوقوف', titleDe: 'Parkscheibe', lines: [
    { german: 'Hier brauche ich eine Parkscheibe.', arabic: 'هنا أحتاج إلى قرص الوقوف.' },
    { german: 'Haben Sie eine?', arabic: 'هل معك واحد؟' },
    { german: 'Ja, im Handschuhfach.', arabic: 'نعم، في الدرج الأمامي.' },
    { german: 'Gut.', arabic: 'جيد.' }
  ]},
  { id: 45, sourceId: 545, titleAr: 'حركة المرور', titleDe: 'Verkehr', lines: [
    { german: 'Heute ist viel Verkehr.', arabic: 'اليوم حركة المرور كثيفة.' },
    { german: 'Es gibt einen Stau.', arabic: 'هناك ازدحام.' },
    { german: 'Wie lange dauert das?', arabic: 'كم سيستغرق ذلك؟' },
    { german: 'Wahrscheinlich eine Stunde.', arabic: 'غالبًا ساعة.' }
  ]},
  { id: 46, sourceId: 546, titleAr: 'الازدحام', titleDe: 'Stau', lines: [
    { german: 'Wir stehen im Stau.', arabic: 'نحن عالقون في الازدحام.' },
    { german: 'Wir kommen zu spät.', arabic: 'سنتأخر.' },
    { german: 'Ruf an und sag Bescheid.', arabic: 'اتصل وأخبرهم.' },
    { german: 'Mache ich.', arabic: 'سأفعل.' }
  ]},
  { id: 47, sourceId: 547, titleAr: 'الحادث', titleDe: 'Unfall', lines: [
    { german: 'Da war ein Unfall.', arabic: 'كان هناك حادث.' },
    { german: 'Ist jemand verletzt?', arabic: 'هل أصيب أحد؟' },
    { german: 'Nein, zum Glück nicht.', arabic: 'لا، لحسن الحظ.' },
    { german: 'Die Polizei ist schon da.', arabic: 'الشرطة موجودة بالفعل.' }
  ]},
  { id: 48, sourceId: 548, titleAr: 'العطل', titleDe: 'Panne', lines: [
    { german: 'Das Auto hat eine Panne.', arabic: 'السيارة معطلة.' },
    { german: 'Rufst du den Pannendienst?', arabic: 'هل تتصل بخدمة الطوارئ؟' },
    { german: 'Ja, sofort.', arabic: 'نعم، حالًا.' },
    { german: 'Wie lange dauert es?', arabic: 'كم سيستغرق؟' },
    { german: 'Etwa eine halbe Stunde.', arabic: 'حوالي نصف ساعة.' }
  ]},
  { id: 49, sourceId: 549, titleAr: 'الورشة', titleDe: 'Werkstatt', lines: [
    { german: 'Mein Auto ist in der Werkstatt.', arabic: 'سيارتي في الورشة.' },
    { german: 'Was ist kaputt?', arabic: 'ما العطل؟' },
    { german: 'Die Bremsen.', arabic: 'الفرامل.' },
    { german: 'Das ist gefährlich.', arabic: 'هذا خطير.' }
  ]},
  { id: 50, sourceId: 550, titleAr: 'الإطار', titleDe: 'Reifen', lines: [
    { german: 'Der Reifen ist platt.', arabic: 'الإطار مثقوب.' },
    { german: 'Hast du einen Ersatzreifen?', arabic: 'هل لديك إطار احتياطي؟' },
    { german: 'Ja, im Kofferraum.', arabic: 'نعم، في الصندوق.' },
    { german: 'Ich helfe dir beim Wechseln.', arabic: 'سأساعدك في تغييره.' }
  ]},
  { id: 51, sourceId: 551, titleAr: 'الدراجة', titleDe: 'Fahrrad', lines: [
    { german: 'Ich fahre mit dem Fahrrad zur Arbeit.', arabic: 'أذهب إلى العمل بالدراجة.' },
    { german: 'Wie lange brauchst du?', arabic: 'كم تحتاج من الوقت؟' },
    { german: 'Zwanzig Minuten.', arabic: 'عشرون دقيقة.' },
    { german: 'Das ist gesund.', arabic: 'هذا صحي.' }
  ]},
  { id: 52, sourceId: 552, titleAr: 'مسار الدراجات', titleDe: 'Fahrradweg', lines: [
    { german: 'Hier ist ein Fahrradweg.', arabic: 'هنا مسار للدراجات.' },
    { german: 'Das ist sicher.', arabic: 'هذا آمن.' },
    { german: 'Ja, in Deutschland gibt es viele.', arabic: 'نعم، في ألمانيا يوجد الكثير.' },
    { german: 'Ich fahre gern darauf.', arabic: 'أحب القيادة عليها.' }
  ]},
  { id: 53, sourceId: 553, titleAr: 'الخوذة', titleDe: 'Helm', lines: [
    { german: 'Vergiss deinen Helm nicht.', arabic: 'لا تنسَ خوذتك.' },
    { german: 'Er ist im Flur.', arabic: 'إنها في الممر.' },
    { german: 'Sicherheit ist wichtig.', arabic: 'السلامة مهمة.' },
    { german: 'Du hast recht.', arabic: 'معك حق.' }
  ]},
  { id: 54, sourceId: 554, titleAr: 'مشيًا', titleDe: 'Zu Fuß', lines: [
    { german: 'Gehst du zu Fuß zur Schule?', arabic: 'هل تذهب إلى المدرسة مشيًا؟' },
    { german: 'Ja, es ist nicht weit.', arabic: 'نعم، ليست بعيدة.' },
    { german: 'Wie lange brauchst du?', arabic: 'كم تحتاج؟' },
    { german: 'Zehn Minuten.', arabic: 'عشر دقائق.' }
  ]},
  { id: 55, sourceId: 555, titleAr: 'التنزه', titleDe: 'Spazieren gehen', lines: [
    { german: 'Wollen wir spazieren gehen?', arabic: 'هل نذهب للتنزه؟' },
    { german: 'Ja, das Wetter ist schön.', arabic: 'نعم، الطقس جميل.' },
    { german: 'Gehen wir zum Park?', arabic: 'هل نذهب إلى الحديقة؟' },
    { german: 'Gute Idee.', arabic: 'فكرة جيدة.' }
  ]},
  { id: 56, sourceId: 556, titleAr: 'الضياع', titleDe: 'Verlaufen', lines: [
    { german: 'Ich habe mich verlaufen.', arabic: 'لقد ضللت الطريق.' },
    { german: 'Wohin müssen Sie?', arabic: 'إلى أين تريد الذهاب؟' },
    { german: 'Zum Hotel Sonne.', arabic: 'إلى فندق صن.' },
    { german: 'Folgen Sie mir, ich zeige es Ihnen.', arabic: 'اتبعني، سأريك الطريق.' }
  ]},
  { id: 57, sourceId: 557, titleAr: 'خريطة المدينة', titleDe: 'Stadtplan', lines: [
    { german: 'Haben Sie einen Stadtplan?', arabic: 'هل لديكم خريطة للمدينة؟' },
    { german: 'Ja, hier, kostenlos.', arabic: 'نعم، تفضل، مجانية.' },
    { german: 'Wo sind wir jetzt?', arabic: 'أين نحن الآن؟' },
    { german: 'Genau hier.', arabic: 'هنا تمامًا.' }
  ]},
  { id: 58, sourceId: 558, titleAr: 'نظام الملاحة', titleDe: 'Navi', lines: [
    { german: 'Mein Navi funktioniert nicht.', arabic: 'جهاز الملاحة لا يعمل.' },
    { german: 'Dann frage ich jemanden.', arabic: 'إذًا سأسأل أحدًا.' },
    { german: 'Gute Idee.', arabic: 'فكرة جيدة.' },
    { german: 'Die Leute sind nett.', arabic: 'الناس لطفاء.' }
  ]},
  { id: 59, sourceId: 559, titleAr: 'قراءة الخريطة', titleDe: 'Karte lesen', lines: [
    { german: 'Kannst du die Karte lesen?', arabic: 'هل تستطيع قراءة الخريطة؟' },
    { german: 'Ja, wir müssen nach Norden.', arabic: 'نعم، يجب أن نتجه شمالًا.' },
    { german: 'Wo ist Norden?', arabic: 'أين الشمال؟' },
    { german: 'Dort, schau.', arabic: 'هناك، انظر.' }
  ]},
  { id: 60, sourceId: 560, titleAr: 'المطار', titleDe: 'Flughafen', lines: [
    { german: 'Wie komme ich zum Flughafen?', arabic: 'كيف أصل إلى المطار؟' },
    { german: 'Mit der S-Bahn.', arabic: 'بالقطار السريع.' },
    { german: 'Wie oft fährt sie?', arabic: 'كم مرة تسير؟' },
    { german: 'Alle zwanzig Minuten.', arabic: 'كل عشرين دقيقة.' }
  ]},
  { id: 61, sourceId: 561, titleAr: 'تسجيل الوصول', titleDe: 'Einchecken', lines: [
    { german: 'Ich möchte einchecken.', arabic: 'أريد تسجيل الوصول.' },
    { german: 'Ihren Pass, bitte.', arabic: 'جواز سفرك من فضلك.' },
    { german: 'Hier ist er.', arabic: 'تفضل.' },
    { german: 'Möchten Sie Fenster oder Gang?', arabic: 'هل تريد مقعدًا بجانب النافذة أم الممر؟' },
    { german: 'Fenster, bitte.', arabic: 'بجانب النافذة من فضلك.' }
  ]},
  { id: 62, sourceId: 562, titleAr: 'الأمتعة', titleDe: 'Gepäck', lines: [
    { german: 'Wie viel Gepäck haben Sie?', arabic: 'كم حقيبة لديك؟' },
    { german: 'Einen Koffer und eine Tasche.', arabic: 'حقيبة سفر وحقيبة يد.' },
    { german: 'Der Koffer ist zu schwer.', arabic: 'الحقيبة ثقيلة جدًا.' },
    { german: 'Wie viel Übergewicht?', arabic: 'كم الوزن الزائد؟' },
    { german: 'Zwei Kilo.', arabic: 'كيلوغرامان.' }
  ]},
  { id: 63, sourceId: 563, titleAr: 'حقيبة اليد', titleDe: 'Handgepäck', lines: [
    { german: 'Ist das Handgepäck erlaubt?', arabic: 'هل حقيبة اليد مسموحة؟' },
    { german: 'Ja, bis acht Kilo.', arabic: 'نعم، حتى ثمانية كيلوغرامات.' },
    { german: 'Das passt.', arabic: 'هذا مناسب.' },
    { german: 'Gute Reise!', arabic: 'رحلة سعيدة!' }
  ]},
  { id: 64, sourceId: 564, titleAr: 'التفتيش الأمني', titleDe: 'Sicherheitskontrolle', lines: [
    { german: 'Bitte legen Sie die Tasche hier ab.', arabic: 'ضع الحقيبة هنا من فضلك.' },
    { german: 'Muss ich die Schuhe ausziehen?', arabic: 'هل يجب أن أخلع حذائي؟' },
    { german: 'Nein, das ist nicht nötig.', arabic: 'لا، هذا غير ضروري.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 65, sourceId: 565, titleAr: 'بوابة الصعود', titleDe: 'Gate', lines: [
    { german: 'Wo ist Gate zehn?', arabic: 'أين البوابة عشرة؟' },
    { german: 'Geradeaus und dann rechts.', arabic: 'مباشرة ثم يمينًا.' },
    { german: 'Wann beginnt das Boarding?', arabic: 'متى يبدأ الصعود؟' },
    { german: 'In zwanzig Minuten.', arabic: 'بعد عشرين دقيقة.' }
  ]},
  { id: 66, sourceId: 566, titleAr: 'الرحلة', titleDe: 'Flug', lines: [
    { german: 'Wann geht mein Flug?', arabic: 'متى تقلع رحلتي؟' },
    { german: 'Um vierzehn Uhr.', arabic: 'في الثانية ظهرًا.' },
    { german: 'Ist er pünktlich?', arabic: 'هل هي في موعدها؟' },
    { german: 'Ja, bis jetzt.', arabic: 'نعم، حتى الآن.' }
  ]},
  { id: 67, sourceId: 567, titleAr: 'تأخر الرحلة', titleDe: 'Flugverspätung', lines: [
    { german: 'Der Flug hat Verspätung.', arabic: 'الرحلة متأخرة.' },
    { german: 'Wie lange?', arabic: 'كم من الوقت؟' },
    { german: 'Eine Stunde.', arabic: 'ساعة.' },
    { german: 'Das ist ärgerlich.', arabic: 'هذا مزعج.' }
  ]},
  { id: 68, sourceId: 568, titleAr: 'في الطائرة', titleDe: 'Im Flugzeug', lines: [
    { german: 'Ist das mein Platz?', arabic: 'هل هذا مقعدي؟' },
    { german: 'Nein, Ihr Platz ist dort.', arabic: 'لا، مقعدك هناك.' },
    { german: 'Danke.', arabic: 'شكرًا.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 69, sourceId: 569, titleAr: 'الهبوط', titleDe: 'Landung', lines: [
    { german: 'Wir landen in zehn Minuten.', arabic: 'سنهبط بعد عشر دقائق.' },
    { german: 'Bitte anschnallen.', arabic: 'اربطوا أحزمة الأمان من فضلك.' },
    { german: 'Endlich!', arabic: 'أخيرًا!' },
    { german: 'Die Reise war lang.', arabic: 'كانت الرحلة طويلة.' }
  ]},
  { id: 70, sourceId: 570, titleAr: 'مراقبة الجوازات', titleDe: 'Passkontrolle', lines: [
    { german: 'Ihren Pass, bitte.', arabic: 'جواز سفرك من فضلك.' },
    { german: 'Hier.', arabic: 'تفضل.' },
    { german: 'Warum reisen Sie nach Deutschland?', arabic: 'لماذا تسافر إلى ألمانيا؟' },
    { german: 'Zum Studium.', arabic: 'للدراسة.' }
  ]},
  { id: 71, sourceId: 571, titleAr: 'الجمارك', titleDe: 'Zoll', lines: [
    { german: 'Haben Sie etwas zu verzollen?', arabic: 'هل لديك شيء للتصريح عنه؟' },
    { german: 'Nein, nur persönliche Sachen.', arabic: 'لا، أغراض شخصية فقط.' },
    { german: 'Gute Weiterreise.', arabic: 'رحلة موفقة.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 72, sourceId: 572, titleAr: 'سير الحقائب', titleDe: 'Gepäckband', lines: [
    { german: 'Wo ist mein Koffer?', arabic: 'أين حقيبتي؟' },
    { german: 'Am Gepäckband drei.', arabic: 'عند سير الحقائب رقم ثلاثة.' },
    { german: 'Da ist er!', arabic: 'ها هي!' },
    { german: 'Zum Glück.', arabic: 'لحسن الحظ.' }
  ]},
  { id: 73, sourceId: 573, titleAr: 'ضياع الحقيبة', titleDe: 'Koffer verloren', lines: [
    { german: 'Mein Koffer ist nicht da.', arabic: 'حقيبتي غير موجودة.' },
    { german: 'Füllen Sie bitte dieses Formular aus.', arabic: 'املأ هذا النموذج من فضلك.' },
    { german: 'Wann bekomme ich ihn?', arabic: 'متى سأستلمها؟' },
    { german: 'Wir rufen Sie an.', arabic: 'سنتصل بك.' }
  ]},
  { id: 74, sourceId: 574, titleAr: 'سيارة مستأجرة', titleDe: 'Mietwagen', lines: [
    { german: 'Ich möchte ein Auto mieten.', arabic: 'أريد استئجار سيارة.' },
    { german: 'Für wie viele Tage?', arabic: 'لكم يومًا؟' },
    { german: 'Für drei Tage.', arabic: 'لثلاثة أيام.' },
    { german: 'Haben Sie einen Führerschein?', arabic: 'هل لديك رخصة قيادة؟' },
    { german: 'Ja, hier ist er.', arabic: 'نعم، تفضل.' }
  ]},
  { id: 75, sourceId: 575, titleAr: 'لافتة الطريق', titleDe: 'Straßenschild', lines: [
    { german: 'Was bedeutet dieses Schild?', arabic: 'ماذا تعني هذه اللافتة؟' },
    { german: 'Hier darf man nicht parken.', arabic: 'ممنوع الوقوف هنا.' },
    { german: 'Danke.', arabic: 'شكرًا.' },
    { german: 'Gern geschehen.', arabic: 'عفوًا.' }
  ]},
  { id: 76, sourceId: 576, titleAr: 'شارع باتجاه واحد', titleDe: 'Einbahnstraße', lines: [
    { german: 'Das ist eine Einbahnstraße.', arabic: 'هذا شارع باتجاه واحد.' },
    { german: 'Wir müssen umdrehen.', arabic: 'يجب أن نعود.' },
    { german: 'Ich nehme die nächste Straße.', arabic: 'سأسلك الشارع التالي.' },
    { german: 'Gut.', arabic: 'جيد.' }
  ]},
  { id: 77, sourceId: 577, titleAr: 'السرعة', titleDe: 'Geschwindigkeit', lines: [
    { german: 'Hier gilt Tempo dreißig.', arabic: 'هنا الحد الأقصى ثلاثون.' },
    { german: 'Das ist langsam.', arabic: 'هذا بطيء.' },
    { german: 'Es gibt viele Kinder.', arabic: 'يوجد أطفال كثيرون.' },
    { german: 'Das verstehe ich.', arabic: 'أفهم ذلك.' }
  ]},
  { id: 78, sourceId: 578, titleAr: 'الطريق السريع', titleDe: 'Autobahn', lines: [
    { german: 'Auf der Autobahn gibt es kein Tempolimit.', arabic: 'لا يوجد حد للسرعة في الطريق السريع.' },
    { german: 'Wirklich?', arabic: 'حقًا؟' },
    { german: 'An manchen Stellen.', arabic: 'في بعض الأماكن.' },
    { german: 'Das ist interessant.', arabic: 'هذا مثير.' }
  ]},
  { id: 79, sourceId: 579, titleAr: 'رسوم الطريق', titleDe: 'Maut', lines: [
    { german: 'Muss ich Maut zahlen?', arabic: 'هل يجب أن أدفع رسوم الطريق؟' },
    { german: 'In Deutschland nicht für Autos.', arabic: 'في ألمانيا لا تُفرض على السيارات.' },
    { german: 'In anderen Ländern ja.', arabic: 'في دول أخرى نعم.' },
    { german: 'Danke für die Info.', arabic: 'شكرًا على المعلومة.' }
  ]},
  { id: 80, sourceId: 580, titleAr: 'وصف الطريق', titleDe: 'Wegbeschreibung', lines: [
    { german: 'Können Sie mir den Weg beschreiben?', arabic: 'هل يمكنك وصف الطريق لي؟' },
    { german: 'Ja, gern. Gehen Sie zuerst geradeaus.', arabic: 'نعم بكل سرور. اذهب أولًا مباشرة.' },
    { german: 'Dann biegen Sie links ab.', arabic: 'ثم انعطف يسارًا.' },
    { german: 'Und das Haus ist rechts.', arabic: 'والمنزل على اليمين.' }
  ]},
  { id: 81, sourceId: 581, titleAr: 'شكرًا على المساعدة', titleDe: 'Danke für die Hilfe', lines: [
    { german: 'Vielen Dank für die Hilfe!', arabic: 'شكرًا جزيلًا على المساعدة!' },
    { german: 'Keine Ursache.', arabic: 'لا شكر على واجب.' },
    { german: 'Ich hätte mich verlaufen.', arabic: 'كنت سأضيع.' },
    { german: 'Gute Weiterreise!', arabic: 'رحلة موفقة!' }
  ]},
  { id: 82, sourceId: 582, titleAr: 'الوصول', titleDe: 'Ankunft', lines: [
    { german: 'Wann kommen wir an?', arabic: 'متى نصل؟' },
    { german: 'In zehn Minuten.', arabic: 'بعد عشر دقائق.' },
    { german: 'Ich freue mich schon.', arabic: 'أنا متحمس بالفعل.' },
    { german: 'Ich auch.', arabic: 'وأنا كذلك.' }
  ]},
  { id: 83, sourceId: 583, titleAr: 'المغادرة', titleDe: 'Abfahrt', lines: [
    { german: 'Wann ist die Abfahrt?', arabic: 'متى المغادرة؟' },
    { german: 'Um acht Uhr früh.', arabic: 'في الثامنة صباحًا.' },
    { german: 'Dann stehe ich um sechs auf.', arabic: 'إذًا سأستيقظ في السادسة.' },
    { german: 'Gute Idee.', arabic: 'فكرة جيدة.' }
  ]},
  { id: 84, sourceId: 584, titleAr: 'رحلة سعيدة', titleDe: 'Gute Fahrt', lines: [
    { german: 'Gute Fahrt!', arabic: 'رحلة سعيدة!' },
    { german: 'Danke, bis bald!', arabic: 'شكرًا، إلى اللقاء قريبًا!' },
    { german: 'Fahr vorsichtig.', arabic: 'قُد بحذر.' },
    { german: 'Mache ich.', arabic: 'سأفعل.' }
  ]},
  { id: 85, sourceId: 585, titleAr: 'قراءة الجدول', titleDe: 'Fahrplan lesen', lines: [
    { german: 'Kannst du den Fahrplan lesen?', arabic: 'هل تستطيع قراءة جدول المواعيد؟' },
    { german: 'Ja, der Bus kommt um neun.', arabic: 'نعم، الحافلة تأتي في التاسعة.' },
    { german: 'Dann haben wir noch Zeit.', arabic: 'إذًا لدينا وقت.' },
    { german: 'Gut.', arabic: 'جيد.' }
  ]},
  { id: 86, sourceId: 586, titleAr: 'التذكرة الشهرية', titleDe: 'Monatskarte', lines: [
    { german: 'Ich möchte eine Monatskarte.', arabic: 'أريد تذكرة شهرية.' },
    { german: 'Für welche Zonen?', arabic: 'لأي مناطق؟' },
    { german: 'Für die Stadt.', arabic: 'للمدينة.' },
    { german: 'Fünfzig Euro.', arabic: 'خمسون يورو.' }
  ]},
  { id: 87, sourceId: 587, titleAr: 'تذكرة الطلاب', titleDe: 'Schüler-Ticket', lines: [
    { german: 'Gibt es einen Rabatt für Studenten?', arabic: 'هل يوجد خصم للطلاب؟' },
    { german: 'Ja, mit Studentenausweis.', arabic: 'نعم، ببطاقة الطالب.' },
    { german: 'Hier ist er.', arabic: 'تفضل.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 88, sourceId: 588, titleAr: 'النزول', titleDe: 'Aussteigen', lines: [
    { german: 'Wo muss ich aussteigen?', arabic: 'أين يجب أن أنزل؟' },
    { german: 'An der nächsten Haltestelle.', arabic: 'عند المحطة التالية.' },
    { german: 'Wie heißt sie?', arabic: 'ما اسمها؟' },
    { german: 'Marktplatz.', arabic: 'ماركت بلاتس.' }
  ]},
  { id: 89, sourceId: 589, titleAr: 'الصعود', titleDe: 'Einsteigen', lines: [
    { german: 'Bitte einsteigen!', arabic: 'الصعود من فضلك!' },
    { german: 'Zurückbleiben, bitte.', arabic: 'ابتعدوا عن الأبواب من فضلك.' },
    { german: 'Die Türen schließen.', arabic: 'الأبواب تُغلق.' },
    { german: 'Gute Fahrt!', arabic: 'رحلة سعيدة!' }
  ]},
  { id: 90, sourceId: 590, titleAr: 'إفساح المكان', titleDe: 'Platz machen', lines: [
    { german: 'Entschuldigung, darf ich vorbei?', arabic: 'عذرًا، هل يمكنني المرور؟' },
    { german: 'Ja, natürlich.', arabic: 'نعم، بالطبع.' },
    { german: 'Danke schön.', arabic: 'شكرًا جزيلًا.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 91, sourceId: 591, titleAr: 'تفتيش التذاكر', titleDe: 'Fahrkartenkontrolle', lines: [
    { german: 'Fahrkartenkontrolle!', arabic: 'تفتيش التذاكر!' },
    { german: 'Ich habe meine Karte.', arabic: 'معي تذكرتي.' },
    { german: 'Danke, alles in Ordnung.', arabic: 'شكرًا، كل شيء على ما يرام.' },
    { german: 'Schönen Tag noch.', arabic: 'يومًا سعيدًا.' }
  ]},
  { id: 92, sourceId: 592, titleAr: 'الاتجاه الخطأ', titleDe: 'Falsche Richtung', lines: [
    { german: 'Ich bin in die falsche Richtung gefahren.', arabic: 'ركبت في الاتجاه الخطأ.' },
    { german: 'Steigen Sie hier aus.', arabic: 'انزل هنا.' },
    { german: 'Dann nehme ich die andere Linie.', arabic: 'إذًا سآخذ الخط الآخر.' },
    { german: 'Genau.', arabic: 'بالضبط.' }
  ]},
  { id: 93, sourceId: 593, titleAr: 'السؤال عن الطريق', titleDe: 'Nach dem Weg fragen', lines: [
    { german: 'Entschuldigung, können Sie mir helfen?', arabic: 'عذرًا، هل يمكنك مساعدتي؟' },
    { german: 'Ja, was suchen Sie?', arabic: 'نعم، ماذا تبحث؟' },
    { german: 'Das Rathaus.', arabic: 'دار البلدية.' },
    { german: 'Es ist hinter der Kirche.', arabic: 'إنها خلف الكنيسة.' }
  ]},
  { id: 94, sourceId: 594, titleAr: 'المعلم السياحي', titleDe: 'Sehenswürdigkeit', lines: [
    { german: 'Wo ist die Sehenswürdigkeit?', arabic: 'أين المعلم السياحي؟' },
    { german: 'Am Ende dieser Straße.', arabic: 'في نهاية هذا الشارع.' },
    { german: 'Ist der Eintritt frei?', arabic: 'هل الدخول مجاني؟' },
    { german: 'Nein, fünf Euro.', arabic: 'لا، خمسة يورو.' }
  ]},
  { id: 95, sourceId: 595, titleAr: 'مكتب السياحة', titleDe: 'Touristeninformation', lines: [
    { german: 'Wo ist die Touristeninformation?', arabic: 'أين مكتب السياحة؟' },
    { german: 'Am Marktplatz.', arabic: 'في ساحة السوق.' },
    { german: 'Haben die einen Stadtplan?', arabic: 'هل لديهم خريطة؟' },
    { german: 'Ja, kostenlos.', arabic: 'نعم، مجانية.' }
  ]},
  { id: 96, sourceId: 596, titleAr: 'جولة في المدينة', titleDe: 'Stadtrundfahrt', lines: [
    { german: 'Gibt es eine Stadtrundfahrt?', arabic: 'هل توجد جولة في المدينة؟' },
    { german: 'Ja, jede Stunde.', arabic: 'نعم، كل ساعة.' },
    { german: 'Wie lange dauert sie?', arabic: 'كم تستغرق؟' },
    { german: 'Zwei Stunden.', arabic: 'ساعتان.' }
  ]},
  { id: 97, sourceId: 597, titleAr: 'الطريق إلى الفندق', titleDe: 'Weg zum Hotel', lines: [
    { german: 'Wie komme ich zum Hotel?', arabic: 'كيف أصل إلى الفندق؟' },
    { german: 'Nehmen Sie ein Taxi.', arabic: 'خذ سيارة أجرة.' },
    { german: 'Oder die Straßenbahn.', arabic: 'أو الترام.' },
    { german: 'Das ist günstiger.', arabic: 'هذا أرخص.' }
  ]},
  { id: 98, sourceId: 598, titleAr: 'توفير الوقت', titleDe: 'Zeit sparen', lines: [
    { german: 'Der schnellste Weg ist die U-Bahn.', arabic: 'أسرع طريق هو المترو.' },
    { german: 'Das spart Zeit.', arabic: 'هذا يوفر الوقت.' },
    { german: 'Und kein Stau.', arabic: 'ولا ازدحام.' },
    { german: 'Genau.', arabic: 'بالضبط.' }
  ]},
  { id: 99, sourceId: 599, titleAr: 'وسائل النقل', titleDe: 'Verkehrsmittel', lines: [
    { german: 'Welches Verkehrsmittel nutzt du?', arabic: 'أي وسيلة نقل تستخدم؟' },
    { german: 'Meistens den Bus.', arabic: 'غالبًا الحافلة.' },
    { german: 'Und am Wochenende?', arabic: 'وفي عطلة الأسبوع؟' },
    { german: 'Das Fahrrad.', arabic: 'الدراجة.' }
  ]},
  { id: 100, sourceId: 600, titleAr: 'وصلت', titleDe: 'Ich bin angekommen', lines: [
    { german: 'Ich bin gut angekommen!', arabic: 'وصلت بسلام!' },
    { german: 'Wie schön!', arabic: 'ما أجمل ذلك!' },
    { german: 'Danke für die Nachricht.', arabic: 'شكرًا على الرسالة.' },
    { german: 'Bis später!', arabic: 'إلى اللقاء لاحقًا!' }
  ]}
];

export default function VerkehrDialogePage() {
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

  const filteredData = verkehrData.filter(
    (conv) =>
      conv.titleAr.includes(searchTerm) ||
      conv.titleDe.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(conv.id).includes(searchTerm) ||
      String(conv.sourceId).includes(searchTerm) ||
      conv.lines.some(
        (line) =>
          line.arabic.includes(searchTerm) ||
          line.german.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 24px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { direction: ltr; position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 20px 16px; display: flex; flex-direction: column; justify-content: center; align-items: stretch; color: inherit; background: transparent; box-sizing: border-box; user-select: none; transition: border-color 0.2s ease; margin-bottom: 15px; cursor: pointer; }
        .vocab-card:hover { border-color: #00bfff; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; justify-content: center; z-index: 2; cursor: pointer; font-size: 24px; line-height: 1; }
        .item-number { position: absolute; top: -10px; left: 20px; min-width: 26px; height: 22px; padding: 0 6px; border-radius: 12px; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; z-index: 2; cursor: pointer; }
        .question-block { width: 100%; display: flex; flex-direction: row; flex-wrap: wrap-reverse; justify-content: space-between; align-items: center; gap: 8px 10px; cursor: pointer; }
        .question-german { flex: 9 1 auto; min-width: 0; direction: ltr; text-align: left; font-size: 1.0rem; font-weight: 800; line-height: 1.55; color: #ffffff; word-break: break-word; overflow-wrap: anywhere; }
        .question-arabic { margin-left: auto; min-width: 0; direction: rtl; text-align: right; font-size: 1.05rem; font-weight: 900; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
        .answers-box { width: 100%; margin-top: 10px; margin-bottom: 6px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 10px; }
        .answer-row { width: 100%; padding: 10px 14px; border-radius: 30px 6px; border: 1px solid rgba(0, 191, 255, 0.45); background: transparent; display: flex; flex-direction: row; flex-wrap: wrap-reverse; justify-content: space-between; align-items: center; gap: 8px 10px; box-sizing: border-box; cursor: pointer; transition: border-color 0.18s ease; }
        .answer-row:hover { border-color: #00bfff; }
        .answer-german { flex: 9 1 auto; min-width: 0; direction: ltr; text-align: left; font-size: 0.92rem; font-weight: 700; line-height: 1.55; color: #ffffff; word-break: break-word; overflow-wrap: anywhere; }
        .answer-arabic { margin-left: auto; min-width: 0; direction: rtl; text-align: right; font-size: 0.95rem; font-weight: 800; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
      `}</style>

      <h1 className="page-title">محادثات الاتجاهات والمواصلات والسفر باللغة الألمانية</h1>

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
          <div key={conv.id} className="vocab-card" onClick={() => speakGerman(conv.titleDe)}>
            <div className="item-number" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              {conv.id}
            </div>
            <div className="top-speaker-badge" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              <span>🔊</span>
            </div>
            <div className="question-block" onClick={(e) => { e.stopPropagation(); speakGerman(conv.titleDe); }}>
              <div className="question-german">{renderColoredGerman(conv.titleDe)}</div>
              <div className="question-arabic">{conv.titleAr}</div>
            </div>
            <div className="answers-box">
              {conv.lines.map((line, idx) => (
                <div key={idx} className="answer-row" onClick={(e) => { e.stopPropagation(); speakGerman(line.german); }}>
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