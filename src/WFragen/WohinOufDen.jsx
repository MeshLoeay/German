import React, { useState } from 'react';

// قائمة بيانات Wohin + auf den: كل كلمة ومعاها جملتها وأسئلتها في نفس السطر
const wohinAufDenData = [
  // القسم 1: كلمات auf den (الأسماء المذكرة في حالة المفعول به Akkusativ مع الحركة)
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tisch', german: 'auf den Tisch', pronunciation: 'آوف دين تيش', arabic: 'على الطاولة', speakText: 'auf den Tisch', sentence: { german: 'Ich stelle das Glas auf den Tisch.', arabic: 'أضع الكوب على الطاولة.', speakText: 'Ich stelle das Glas auf den Tisch.' }, questions: [{ q: 'Wohin legst du den Schlüssel?', qa: 'إلى أين تضع المفتاح؟', a: 'Ich lege ihn auf den Tisch.', aa: 'أنا أضعه على الطاولة.' }, { q: 'Wohin stellt sie das Glas?', qa: 'إلى أين تضع هي الكوب؟', a: 'Sie stellt es auf den Tisch.', aa: 'هي تضعه على الطاولة.' }] },
  { id: 2, categoryNum: 1, categoryBadgeNum: 2, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Stuhl', german: 'auf den Stuhl', pronunciation: 'آوف دين شتول', arabic: 'على الكرسي', speakText: 'auf den Stuhl', sentence: { german: 'Ich setze mich auf den Stuhl.', arabic: 'أجلس على الكرسي.', speakText: 'Ich setze mich auf den Stuhl.' }, questions: [{ q: 'Wohin setzt du dich?', qa: 'إلى أين تجلس؟', a: 'Ich setze mich auf den Stuhl.', aa: 'أنا أجلس على الكرسي.' }, { q: 'Wohin legst du deine Jacke?', qa: 'إلى أين تضع سترتك؟', a: 'Ich lege sie auf den Stuhl.', aa: 'أنا أضعها على الكرسي.' }] },
  { id: 3, categoryNum: 1, categoryBadgeNum: 3, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Boden', german: 'auf den Boden', pronunciation: 'آوف دين بودن', arabic: 'على الأرضية', speakText: 'auf den Boden', sentence: { german: 'Das Handy fällt auf den Boden.', arabic: 'الهاتف يقع على الأرضية.', speakText: 'Das Handy fällt auf den Boden.' }, questions: [{ q: 'Wohin fällt das Handy?', qa: 'إلى أين يقع الهاتف؟', a: 'Es fällt auf den Boden.', aa: 'هو يقع على الأرضية.' }, { q: 'Wohin legst du den Teppich?', qa: 'إلى أين تضع السجادة؟', a: 'Ich lege ihn auf den Boden.', aa: 'أنا أضعه على الأرضية.' }] },
  { id: 4, categoryNum: 1, categoryBadgeNum: 4, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Balkon', german: 'auf den Balkon', pronunciation: 'آوف دين بالكون', arabic: 'على الشرفة', speakText: 'auf den Balkon', sentence: { german: 'Ich gehe auf den Balkon.', arabic: 'أنا ذاهب إلى الشرفة.', speakText: 'Ich gehe auf den Balkon.' }, questions: [{ q: 'Wohin gehst du telefonieren?', qa: 'إلى أين تذهب للاتصال بالهاتف؟', a: 'Ich gehe auf den Balkon.', aa: 'أنا أذهب إلى الشرفة.' }, { q: 'Wohin stellst du die Blumen?', qa: 'إلى أين تضع الزهور؟', a: 'Ich stelle sie auf den Balkon.', aa: 'أنا أضعها على الشرفة.' }] },
  { id: 5, categoryNum: 1, categoryBadgeNum: 5, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'auf den Berg', pronunciation: 'آوف دين بيرغ', arabic: 'على الجبل', speakText: 'auf den Berg', sentence: { german: 'Ich gehe auf den Berg.', arabic: 'أنا ذاهب إلى الجبل.', speakText: 'Ich gehe auf den Berg.' }, questions: [{ q: 'Wohin wandert ihr morgen?', qa: 'إلى أين تتنزهون مشياً غداً؟', a: 'Wir wandern auf den Berg.', aa: 'نحن نتنزه مشياً إلى الجبل.' }, { q: 'Wohin steigt er heute?', qa: 'إلى أين يصعد هو اليوم؟', a: 'Er steigt auf den Berg.', aa: 'هو يصعد إلى الجبل.' }] },
  { id: 6, categoryNum: 1, categoryBadgeNum: 6, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Platz', german: 'auf den Platz', pronunciation: 'آوف دين بلاتس', arabic: 'على الساحة', speakText: 'auf den Platz', sentence: { german: 'Ich gehe auf den Platz.', arabic: 'أنا ذاهب إلى الساحة.', speakText: 'Ich gehe auf den Platz.' }, questions: [{ q: 'Wohin gehen die Leute?', qa: 'إلى أين يذهب الناس؟', a: 'Sie gehen auf den Platz.', aa: 'هم يذهبون إلى الساحة.' }, { q: 'Wohin parkst du das Auto?', qa: 'إلى أين تركن السيارة؟', a: 'Ich parke es auf den Platz.', aa: 'أنا أركنها في الساحة.' }] },
  { id: 7, categoryNum: 1, categoryBadgeNum: 7, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Schrank', german: 'auf den Schrank', pronunciation: 'آوف دين شرانك', arabic: 'على الخزانة', speakText: 'auf den Schrank', sentence: { german: 'Ich stelle den Koffer auf den Schrank.', arabic: 'أضع الحقيبة على الخزانة.', speakText: 'Ich stelle den Koffer auf den Schrank.' }, questions: [{ q: 'Wohin stellst du den Koffer?', qa: 'إلى أين تضع الحقيبة؟', a: 'Ich stelle ihn auf den Schrank.', aa: 'أنا أضعها على الخزانة.' }, { q: 'Wohin springt die Katze?', qa: 'إلى أين تقفز القطة؟', a: 'Sie springt auf den Schrank.', aa: 'هي تقفز على الخزانة.' }] },
  { id: 8, categoryNum: 1, categoryBadgeNum: 8, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Weg', german: 'auf den Weg', pronunciation: 'آوف دين فيغ', arabic: 'على الطريق', speakText: 'auf den Weg', sentence: { german: 'Ich mache mich auf den Weg.', arabic: 'أنا أنطلق إلى الطريق.', speakText: 'Ich mache mich auf den Weg.' }, questions: [{ q: 'Wohin machst du dich jetzt?', qa: 'إلى أين تنطلق الآن؟', a: 'Ich mache mich auf den Weg.', aa: 'أنا أنطلق إلى الطريق.' }, { q: 'Wohin fahren wir um sechs Uhr?', qa: 'إلى أين ننطلق في الساعة السادسة؟', a: 'Wir machen uns auf den Weg.', aa: 'نحن ننطلق إلى الطريق.' }] },
  { id: 9, categoryNum: 1, categoryBadgeNum: 9, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Sportplatz', german: 'auf den Sportplatz', pronunciation: 'آوف دين شبورت بلاتس', arabic: 'على الملعب الرياضي', speakText: 'auf den Sportplatz', sentence: { german: 'Ich gehe auf den Sportplatz.', arabic: 'أنا ذاهب إلى الملعب الرياضي.', speakText: 'Ich gehe auf den Sportplatz.' }, questions: [{ q: 'Wohin gehen die Jungen?', qa: 'إلى أين يذهب الأولاد؟', a: 'Sie gehen auf den Sportplatz.', aa: 'هم يذهبون إلى الملعب الرياضي.' }, { q: 'Wohin läufst du am Nachmittag?', qa: 'إلى أين تركض بعد الظهر؟', a: 'Ich laufe auf den Sportplatz.', aa: 'أنا أركض إلى الملعب الرياضي.' }] },
  { id: 10, categoryNum: 1, categoryBadgeNum: 10, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'auf den Markt', pronunciation: 'آوف دين ماركت', arabic: 'إلى السوق', speakText: 'auf den Markt', sentence: { german: 'Ich gehe auf den Markt.', arabic: 'أنا ذاهب إلى السوق.', speakText: 'Ich gehe auf den Markt.' }, questions: [{ q: 'Wohin gehst du am Samstag?', qa: 'إلى أين تذهب يوم السبت؟', a: 'Ich gehe auf den Markt.', aa: 'أنا أذهب إلى السوق.' }, { q: 'Wohin fährt deine Oma?', qa: 'إلى أين تذهب جدتك؟', a: 'Sie fährt auf den Markt.', aa: 'هي تذهب إلى السوق.' }] },
  // كلمات إضافية أداتها der مع auf den
  { id: 11, categoryNum: 1, categoryBadgeNum: 11, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Mond', german: 'auf den Mond', pronunciation: 'آوف دين موند', arabic: 'إلى القمر', speakText: 'auf den Mond', sentence: { german: 'Ich fliege auf den Mond.', arabic: 'أنا ذاهب إلى القمر.', speakText: 'Ich fliege auf den Mond.' }, questions: [{ q: 'Wohin fliegt das Raumschiff?', qa: 'إلى أين تطير مركبة الفضاء؟', a: 'Es fliegt auf den Mond.', aa: 'هي تطير إلى القمر.' }] },
  { id: 12, categoryNum: 1, categoryBadgeNum: 12, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Turm', german: 'auf den Turm', pronunciation: 'آوف دين تورم', arabic: 'إلى البرج', speakText: 'auf den Turm', sentence: { german: 'Ich gehe auf den Turm.', arabic: 'أنا ذاهب إلى البرج.', speakText: 'Ich gehe auf den Turm.' }, questions: [{ q: 'Wohin steigt ihr heute?', qa: 'إلى أين تصعدون اليوم؟', a: 'Wir steigen auf den Turm.', aa: 'نحن نصعد إلى البرج.' }] },
  { id: 13, categoryNum: 1, categoryBadgeNum: 13, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hügel', german: 'auf den Hügel', pronunciation: 'آوف دين هيغل', arabic: 'إلى التل', speakText: 'auf den Hügel', sentence: { german: 'Ich gehe auf den Hügel.', arabic: 'أنا ذاهب إلى التل.', speakText: 'Ich gehe auf den Hügel.' }, questions: [{ q: 'Wohin laufen die Kinder?', qa: 'إلى أين يركض الأطفال؟', a: 'Sie laufen auf den Hügel.', aa: 'هم يركضون إلى التل.' }] },
  { id: 14, categoryNum: 1, categoryBadgeNum: 14, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Strand', german: 'auf den Strand', pronunciation: 'آوف دين شتراند', arabic: 'إلى الشاطئ', speakText: 'auf den Strand', sentence: { german: 'Ich gehe auf den Strand.', arabic: 'أنا ذاهب إلى الشاطئ.', speakText: 'Ich gehe auf den Strand.' }, questions: [{ q: 'Wohin gehst du am Morgen?', qa: 'إلى أين تذهب في الصباح؟', a: 'Ich gehe am Morgen auf den Strand.', aa: 'أنا أذهب إلى الشاطئ في الصباح.' }] },
  { id: 15, categoryNum: 1, categoryBadgeNum: 15, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hof', german: 'auf den Hof', pronunciation: 'آوف دين هوف', arabic: 'إلى الفناء', speakText: 'auf den Hof', sentence: { german: 'Ich gehe auf den Hof.', arabic: 'أنا ذاهب إلى الفناء.', speakText: 'Ich gehe auf den Hof.' }, questions: [{ q: 'Wohin geht der Hund?', qa: 'إلى أين يذهب الكلب؟', a: 'Er geht auf den Hof.', aa: 'هو يذهب إلى الفناء.' }] },
  // تكملة الكلمات حتى 30
  { id: 16, categoryNum: 1, categoryBadgeNum: 16, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tischtennisplatz', german: 'auf den Tischtennisplatz', pronunciation: 'آوف دين تيش تنس بلاتس', arabic: 'إلى ملعب كرة الطاولة', speakText: 'auf den Tischtennisplatz', sentence: { german: 'Wir gehen auf den Tischtennisplatz.', arabic: 'نذهب إلى ملعب كرة الطاولة.', speakText: 'Wir gehen auf den Tischtennisplatz.' }, questions: [{ q: 'Wohin geht ihr?', qa: 'إلى أين تذهبون؟', a: 'Auf den Tischtennisplatz.', aa: 'إلى ملعب كرة الطاولة.' }] },
  { id: 17, categoryNum: 1, categoryBadgeNum: 17, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tennisplatz', german: 'auf den Tennisplatz', pronunciation: 'آوف دين تنس بلاتس', arabic: 'إلى ملعب التنس', speakText: 'auf den Tennisplatz', sentence: { german: 'Ich gehe am Nachmittag auf den Tennisplatz.', arabic: 'أذهب بعد الظهر إلى ملعب التنس.', speakText: 'Ich gehe am Nachmittag auf den Tennisplatz.' }, questions: [{ q: 'Wohin gehst du?', qa: 'إلى أين تذهب؟', a: 'Auf den Tennisplatz.', aa: 'إلى ملعب التنس.' }] },
  { id: 18, categoryNum: 1, categoryBadgeNum: 18, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Fußballplatz', german: 'auf den Fußballplatz', pronunciation: 'آوف دين فوسبال بلاتس', arabic: 'إلى ملعب كرة القدم', speakText: 'auf den Fußballplatz', sentence: { german: 'Die Jungen laufen auf den Fußballplatz.', arabic: 'يركض الأولاد إلى ملعب كرة القدم.', speakText: 'Die Jungen laufen auf den Fußballplatz.' }, questions: [{ q: 'Wohin laufen sie?', qa: 'إلى أين يركضون؟', a: 'Auf den Fußballplatz.', aa: 'إلى ملعب كرة القدم.' }] },
  { id: 19, categoryNum: 1, categoryBadgeNum: 19, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Spielplatz', german: 'auf den Spielplatz', pronunciation: 'آوف دين شبيل بلاتس', arabic: 'إلى ساحة اللعب', speakText: 'auf den Spielplatz', sentence: { german: 'Nachmittags gehen wir auf den Spielplatz.', arabic: 'بعد الظهر نذهب إلى ساحة اللعب.', speakText: 'Nachmittags gehen wir auf den Spielplatz.' }, questions: [{ q: 'Wohin geht ihr mit den Kindern?', qa: 'إلى أين تذهبون بالأطفال؟', a: 'Auf den Spielplatz.', aa: 'إلى ساحة اللعب.' }] },
  { id: 20, categoryNum: 1, categoryBadgeNum: 20, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Parkplatz', german: 'auf den Parkplatz', pronunciation: 'آوف دين بارك بلاتس', arabic: 'إلى موقف السيارات', speakText: 'auf den Parkplatz', sentence: { german: 'Ich fahre auf den Parkplatz.', arabic: 'أدخل إلى موقف السيارات.', speakText: 'Ich fahre auf den Parkplatz.' }, questions: [{ q: 'Wohin fährst du?', qa: 'إلى أين تتجه؟', a: 'Auf den Parkplatz.', aa: 'إلى موقف السيارات.' }] },
  { id: 21, categoryNum: 1, categoryBadgeNum: 21, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Gehweg', german: 'auf den Gehweg', pronunciation: 'آوف دين غيه فيغ', arabic: 'على الرصيف', speakText: 'auf den Gehweg', sentence: { german: 'Der Radfahrer fährt auf den Gehweg.', arabic: 'راكب الدراجة يصعد على الرصيف.', speakText: 'Der Radfahrer fährt auf den Gehweg.' }, questions: [{ q: 'Wohin fährt er?', qa: 'إلى أين يتجه؟', a: 'Auf den Gehweg.', aa: 'على الرصيف.' }] },
  { id: 22, categoryNum: 1, categoryBadgeNum: 22, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bürgersteig', german: 'auf den Bürgersteig', pronunciation: 'آوف دين بيرغر شتايغ', arabic: 'على الرصيف', speakText: 'auf den Bürgersteig', sentence: { german: 'Wir gehen auf den Bürgersteig.', arabic: 'ننتقل إلى الرصيف.', speakText: 'Wir gehen auf den Bürgersteig.' }, questions: [{ q: 'Wohin geht ihr?', qa: 'إلى أين تذهبون؟', a: 'Auf den Bürgersteig.', aa: 'على الرصيف.' }] },
  { id: 23, categoryNum: 1, categoryBadgeNum: 23, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zaun', german: 'auf den Zaun', pronunciation: 'آوف دين تساون', arabic: 'على السياج', speakText: 'auf den Zaun', sentence: { german: 'Der Vogel fliegt auf den Zaun.', arabic: 'يطير العصفور إلى السياج.', speakText: 'Der Vogel fliegt auf den Zaun.' }, questions: [{ q: 'Wohin fliegt er?', qa: 'إلى أين يطير؟', a: 'Auf den Zaun.', aa: 'إلى السياج.' }] },
  { id: 24, categoryNum: 1, categoryBadgeNum: 24, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Baum', german: 'auf den Baum', pronunciation: 'آوف دين باوم', arabic: 'على الشجرة', speakText: 'auf den Baum', sentence: { german: 'Die Katze klettert auf den Baum.', arabic: 'تتسلق القطة الشجرة.', speakText: 'Die Katze klettert auf den Baum.' }, questions: [{ q: 'Wohin klettert sie?', qa: 'إلى أين تتسلق؟', a: 'Auf den Baum.', aa: 'على الشجرة.' }] },
  { id: 25, categoryNum: 1, categoryBadgeNum: 25, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Felsen', german: 'auf den Felsen', pronunciation: 'آوف دين فيلسن', arabic: 'على الصخرة', speakText: 'auf den Felsen', sentence: { german: 'Wir steigen auf den Felsen.', arabic: 'نصعد إلى الصخرة.', speakText: 'Wir steigen auf den Felsen.' }, questions: [{ q: 'Wohin steigt ihr?', qa: 'إلى أين تصعدون؟', a: 'Auf den Felsen.', aa: 'إلى الصخرة.' }] },
  { id: 26, categoryNum: 1, categoryBadgeNum: 26, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Gipfel', german: 'auf den Gipfel', pronunciation: 'آوف دين غيبفل', arabic: 'إلى القمة', speakText: 'auf den Gipfel', sentence: { german: 'Morgen wandern wir auf den Gipfel.', arabic: 'غداً نتنزه إلى القمة.', speakText: 'Morgen wandern wir auf den Gipfel.' }, questions: [{ q: 'Wohin wandert ihr?', qa: 'إلى أين تتنزهون؟', a: 'Auf den Gipfel.', aa: 'إلى القمة.' }] },
  { id: 27, categoryNum: 1, categoryBadgeNum: 27, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Sessel', german: 'auf den Sessel', pronunciation: 'آوف دين زيسل', arabic: 'على المقعد الوثير', speakText: 'auf den Sessel', sentence: { german: 'Ich lege das Buch auf den Sessel.', arabic: 'أضع الكتاب على المقعد.', speakText: 'Ich lege das Buch auf den Sessel.' }, questions: [{ q: 'Wohin legst du das Buch?', qa: 'إلى أين تضع الكتاب؟', a: 'Auf den Sessel.', aa: 'على المقعد.' }] },
  { id: 28, categoryNum: 1, categoryBadgeNum: 28, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Herd', german: 'auf den Herd', pronunciation: 'آوف دين هيرد', arabic: 'على الموقد', speakText: 'auf den Herd', sentence: { german: 'Ich stelle den Topf auf den Herd.', arabic: 'أضع القدر على الموقد.', speakText: 'Ich stelle den Topf auf den Herd.' }, questions: [{ q: 'Wohin stellst du den Topf?', qa: 'إلى أين تضع القدر؟', a: 'Auf den Herd.', aa: 'على الموقد.' }] },
  { id: 29, categoryNum: 1, categoryBadgeNum: 29, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Teller', german: 'auf den Teller', pronunciation: 'آوف دين تلر', arabic: 'على الطبق', speakText: 'auf den Teller', sentence: { german: 'Ich lege das Brot auf den Teller.', arabic: 'أضع الخبز على الطبق.', speakText: 'Ich lege das Brot auf den Teller.' }, questions: [{ q: 'Wohin legst du das Brot?', qa: 'إلى أين تضع الخبز؟', a: 'Auf den Teller.', aa: 'على الطبق.' }] },
  { id: 30, categoryNum: 1, categoryBadgeNum: 30, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Deckel', german: 'auf den Deckel', pronunciation: 'آوف دين ديكل', arabic: 'على الغطاء', speakText: 'auf den Deckel', sentence: { german: 'Ich lege den Löffel auf den Deckel.', arabic: 'أضع الملعقة على الغطاء.', speakText: 'Ich lege den Löffel auf den Deckel.' }, questions: [{ q: 'Wohin legst du den Löffel?', qa: 'إلى أين تضع الملعقة؟', a: 'Auf den Deckel.', aa: 'على الغطاء.' }] }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanWohinAufDenPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

  const toggleCardSentences = (e, id) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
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

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0) {
      const firstWord = parts[0].toLowerCase();
      let wordColor = 'inherit';

      if (firstWord === 'der') wordColor = '#00bfff';
      else if (firstWord === 'das') wordColor = '#22c55e';
      else if (firstWord === 'die') wordColor = '#ec4899';

      if (wordColor !== 'inherit') {
        return (
          <span>
            <span style={{ color: wordColor, fontWeight: 'bold' }}>{parts[0]}</span> {parts.slice(1).join(' ')}
          </span>
        );
      }
    }
    return germanStr;
  };

  const renderColoredSubtitle = (subtitle) => {
    const marker = 'der';
    const idx = subtitle.indexOf(marker);
    if (idx === -1) return subtitle;

    return (
      <span>
        {subtitle.slice(0, idx)}
        <span style={{ color: '#00bfff', fontWeight: 900 }}>{marker}</span>
        {subtitle.slice(idx + marker.length)}
      </span>
    );
  };

  const filteredData = wohinAufDenData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.pronunciation.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.categorySubtitle && item.categorySubtitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.categoryGermanWord && item.categoryGermanWord.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  let lastCategoryKey = null;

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
        .category-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 30px 0 15px 0;
          gap: 6px;
          width: 100%;
        }
        .category-heading {
          text-align: center;
          font-size: 1.0rem;
          font-weight: 900;
          color: #00bfff;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
        }
        .category-subtitle {
          text-align: center;
          font-size: 0.88rem;
          font-weight: 800;
          color: inherit;
          direction: rtl;
        }
        .category-german-word {
          text-align: center;
          font-size: 0.92rem;
          font-weight: 800;
          color: inherit;
          direction: ltr;
        }
        .category-badge {
          background-color: #ff3333;
          color: #ffffff;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          margin-bottom: 25px;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 20px 16px 26px 16px;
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
          min-height: 75px;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .vocab-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          width: 100%;
          gap: 8px 12px;
        }
        .item-number {
          position: absolute;
          top: -11px;
          left: 20px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 2;
        }
        .center-speaker {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 1.15rem;
          line-height: 1;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          padding: 0;
        }
        .sentences-section {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-top: 14px;
        }
        .base-sentence-box {
          border: 1px solid rgba(34, 197, 94, 0.65);
          border-radius: 22px 6px;
          padding: 10px 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px 12px;
          background: transparent;
        }
        .qa-pairs-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .qa-pair-box {
          border: 1px solid rgba(0, 191, 255, 0.55);
          border-radius: 22px 6px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          background: transparent;
        }
        .qa-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px 12px;
          cursor: pointer;
        }
        .qa-row + .qa-row {
          border-top: 1px dashed rgba(148, 163, 184, 0.4);
          padding-top: 8px;
        }
        .toggle-sentences-btn {
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 18px;
          padding: 5px 22px;
          font-size: 0.85rem;
          font-weight: 900;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          transition: transform 0.15s ease, opacity 0.15s ease;
        }
        .toggle-sentences-btn.show-btn {
          background-color: #16a34a;
          border-radius: 30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
        }
        .toggle-sentences-btn:hover {
          transform: translateX(-50%) scale(1.04);
        }
        .arabic-word {
          font-size: 1.05rem;
          font-weight: 900;
          text-align: right;
          display: flex;
          align-items: center;
          direction: rtl;
        }
        .german-word {
          font-size: 0.98rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          display: flex;
          align-items: center;
          margin-right: auto;
        }
      `}</style>

      <h1 className="page-title">Wohin و auf den</h1>

      {/* حقل البحث */}
      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة أو سؤال أو إجابة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* حاوية الكروت */}
      <div className="cards-container">
        {filteredData.map((item) => {
          const categoryKey = `${item.categoryNum}-${item.categoryTitle}`;
          const showHeading = categoryKey !== lastCategoryKey;
          lastCategoryKey = categoryKey;

          const baseSentence = item.sentence || null;
          const qaPairs = item.questions || [];
          const hasExtraContent = !!baseSentence || qaPairs.length > 0;
          const isOpen = !!openCards[item.id];

          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-block">
                  <div className="category-heading">
                    <span className="category-badge">{item.categoryBadgeNum}</span>
                    <span>{item.categoryTitle}</span>
                  </div>
                  {item.categorySubtitle && (
                    <div className="category-subtitle">
                      {renderColoredSubtitle(item.categorySubtitle)}
                    </div>
                  )}
                  {item.categoryGermanWord && (
                    <div className="category-german-word">
                      {renderColoredGermanWord(item.categoryGermanWord)}
                    </div>
                  )}
                </div>
              )}
              <div
                className="vocab-card"
                onClick={() => speakGerman(item.speakText)}
              >
                {/* رقم الكارت */}
                <div className="item-number">{item.id}</div>

                {/* السماعة نصها برّا ونصها جوّا */}
                <span
                  className="center-speaker"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakGerman(item.speakText);
                  }}
                  title="استمع للنطق"
                >
                  🔊
                </span>

                {/* الكلمات */}
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                </div>

                {/* الجملة الخاصة بالكلمة ثم السؤال والإجابة في بوردر واحد */}
                {hasExtraContent && isOpen && (
                  <div className="sentences-section">
                    {baseSentence && (
                      <div
                        className="base-sentence-box"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakGerman(baseSentence.speakText || baseSentence.german);
                        }}
                      >
                        <div className="arabic-word">{baseSentence.arabic}</div>
                        <div className="german-word">{renderColoredGermanWord(baseSentence.german)}</div>
                      </div>
                    )}

                    {qaPairs.length > 0 && (
                      <div className="qa-pairs-container">
                        {qaPairs.map((pair, idx) => (
                          <div key={idx} className="qa-pair-box">
                            <div
                              className="qa-row"
                              onClick={(e) => {
                                e.stopPropagation();
                                speakGerman(pair.q);
                              }}
                            >
                              <div className="arabic-word">{pair.qa}</div>
                              <div className="german-word">{renderColoredGermanWord(pair.q)}</div>
                            </div>
                            {pair.a && (
                              <div
                                className="qa-row"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speakGerman(pair.a);
                                }}
                              >
                                <div className="arabic-word">{pair.aa}</div>
                                <div className="german-word">{renderColoredGermanWord(pair.a)}</div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* زر إظهار / إخفاء الجمل */}
                {hasExtraContent && (
                  <button
                    type="button"
                    className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                    onClick={(e) => toggleCardSentences(e, item.id)}
                  >
                    {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                  </button>
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}