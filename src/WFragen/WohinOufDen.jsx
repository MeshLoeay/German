import React, { useState } from 'react';

// قائمة بيانات Wohin + auf den (المذكر المنصوب Akkusativ): الكلمات أولاً، ثم "أنا ذاهب إلى / أنا أذهب إلى"، ثم الأسئلة بـ Wohin، ثم لكل كلمة جملها وأسئلتها
const wohinAufDenData = [
  // القسم 1: كلمات auf den (الأسماء المذكرة في حالة المفعول به Akkusativ مع الحركة)
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tisch', german: 'auf den Tisch', pronunciation: 'آوف دين تيش', arabic: 'على الطاولة', speakText: 'auf den Tisch' },
  { id: 2, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Stuhl', german: 'auf den Stuhl', pronunciation: 'آوف دين شتول', arabic: 'على الكرسي', speakText: 'auf den Stuhl' },
  { id: 3, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Boden', german: 'auf den Boden', pronunciation: 'آوف دين بودن', arabic: 'على الأرضية', speakText: 'auf den Boden' },
  { id: 4, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Balkon', german: 'auf den Balkon', pronunciation: 'آوف دين بالكون', arabic: 'على الشرفة', speakText: 'auf den Balkon' },
  { id: 5, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'auf den Berg', pronunciation: 'آوف دين بيرغ', arabic: 'على الجبل', speakText: 'auf den Berg' },
  { id: 6, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Platz', german: 'auf den Platz', pronunciation: 'آوف دين بلاتس', arabic: 'على الساحة', speakText: 'auf den Platz' },
  { id: 7, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Schrank', german: 'auf den Schrank', pronunciation: 'آوف دين شرانك', arabic: 'على الخزانة', speakText: 'auf den Schrank' },
  { id: 8, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Weg', german: 'auf den Weg', pronunciation: 'آوف دين فيغ', arabic: 'على الطريق', speakText: 'auf den Weg' },
  { id: 9, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Sportplatz', german: 'auf den Sportplatz', pronunciation: 'آوف دين شبورت بلاتس', arabic: 'على الملعب الرياضي', speakText: 'auf den Sportplatz' },
  { id: 10, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'auf den Markt', pronunciation: 'آوف دين ماركت', arabic: 'إلى السوق', speakText: 'auf den Markt' },
  // كلمات إضافية أداتها der مع auf den
  { id: 11, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Mond', german: 'auf den Mond', pronunciation: 'آوف دين موند', arabic: 'إلى القمر', speakText: 'auf den Mond' },
  { id: 12, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Turm', german: 'auf den Turm', pronunciation: 'آوف دين تورم', arabic: 'إلى البرج', speakText: 'auf den Turm' },
  { id: 13, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hügel', german: 'auf den Hügel', pronunciation: 'آوف دين هيوغل', arabic: 'إلى التل', speakText: 'auf den Hügel' },
  { id: 14, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Strand', german: 'auf den Strand', pronunciation: 'آوف دين شتراند', arabic: 'إلى الشاطئ', speakText: 'auf den Strand' },
  { id: 15, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات auf den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hof', german: 'auf den Hof', pronunciation: 'آوف دين هوف', arabic: 'إلى الفناء', speakText: 'auf den Hof' },

  // القسم 1.5: أنا ذاهب إلى ... / أنا أذهب إلى ... (auf den ...)
  { id: 16, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tisch', german: 'Ich gehe auf den Tisch.', pronunciation: 'إش غيه آوف دين تيش', arabic: 'أنا أذهب إلى الطاولة.', speakText: 'Ich gehe auf den Tisch.' },
  { id: 17, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Stuhl', german: 'Ich gehe auf den Stuhl.', pronunciation: 'إش غيه آوف دين شتول', arabic: 'أنا أذهب إلى الكرسي.', speakText: 'Ich gehe auf den Stuhl.' },
  { id: 18, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Boden', german: 'Ich gehe auf den Boden.', pronunciation: 'إش غيه آوف دين بودن', arabic: 'أنا أذهب إلى الأرضية.', speakText: 'Ich gehe auf den Boden.' },
  { id: 19, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Balkon', german: 'Ich gehe auf den Balkon.', pronunciation: 'إش غيه آوف دين بالكون', arabic: 'أنا ذاهب إلى الشرفة.', speakText: 'Ich gehe auf den Balkon.' },
  { id: 20, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'Ich gehe auf den Berg.', pronunciation: 'إش غيه آوف دين بيرغ', arabic: 'أنا ذاهب إلى الجبل.', speakText: 'Ich gehe auf den Berg.' },
  { id: 21, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Platz', german: 'Ich gehe auf den Platz.', pronunciation: 'إش غيه آوف دين بلاتس', arabic: 'أنا ذاهب إلى الساحة.', speakText: 'Ich gehe auf den Platz.' },
  { id: 22, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Schrank', german: 'Ich gehe auf den Schrank.', pronunciation: 'إش غيه آوف دين شرانك', arabic: 'أنا أذهب إلى الخزانة.', speakText: 'Ich gehe auf den Schrank.' },
  { id: 23, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Weg', german: 'Ich gehe auf den Weg.', pronunciation: 'إش غيه آوف دين فيغ', arabic: 'أنا ذاهب إلى الطريق.', speakText: 'Ich gehe auf den Weg.' },
  { id: 24, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Sportplatz', german: 'Ich gehe auf den Sportplatz.', pronunciation: 'إش غيه آوف دين شبورت بلاتس', arabic: 'أنا ذاهب إلى الملعب الرياضي.', speakText: 'Ich gehe auf den Sportplatz.' },
  { id: 25, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'Ich gehe auf den Markt.', pronunciation: 'إش غيه آوف دين ماركت', arabic: 'أنا ذاهب إلى السوق.', speakText: 'Ich gehe auf den Markt.' },
  { id: 26, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Mond', german: 'Ich fliege auf den Mond.', pronunciation: 'إش فليغه آوف دين موند', arabic: 'أنا ذاهب إلى القمر.', speakText: 'Ich fliege auf den Mond.' },
  { id: 27, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Turm', german: 'Ich gehe auf den Turm.', pronunciation: 'إش غيه آوف دين تورم', arabic: 'أنا ذاهب إلى البرج.', speakText: 'Ich gehe auf den Turm.' },
  { id: 28, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hügel', german: 'Ich gehe auf den Hügel.', pronunciation: 'إش غيه آوف دين هيوغل', arabic: 'أنا ذاهب إلى التل.', speakText: 'Ich gehe auf den Hügel.' },
  { id: 29, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Strand', german: 'Ich gehe auf den Strand.', pronunciation: 'إش غيه آوف دين شتراند', arabic: 'أنا ذاهب إلى الشاطئ.', speakText: 'Ich gehe auf den Strand.' },
  { id: 30, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (auf den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hof', german: 'Ich gehe auf den Hof.', pronunciation: 'إش غيه آوف دين هوف', arabic: 'أنا ذاهب إلى الفناء.', speakText: 'Ich gehe auf den Hof.' },

  // القسم 2: أسئلة بـ Wohin
  { id: 31, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin legst du das Buch?', pronunciation: 'فوهين ليغست دو داس بوخ', arabic: 'إلى أين تضع الكتاب؟', speakText: 'Wohin legst du das Buch?' },
  { id: 32, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin setzt du dich?', pronunciation: 'فوهين زتست دو ديش', arabic: 'إلى أين تجلس؟', speakText: 'Wohin setzt du dich?' },
  { id: 33, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 34, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin stellst du die Tasche?', pronunciation: 'فوهين شتيلست دو دي تاشه', arabic: 'إلى أين تضع الحقيبة؟', speakText: 'Wohin stellst du die Tasche?' },
  { id: 35, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin wandert ihr am Wochenende?', pronunciation: 'فوهين فاندرت إير أم فوخن إنده', arabic: 'إلى أين تذهبون للتنزه مشياً في عطلة نهاية الأسبوع؟', speakText: 'Wohin wandert ihr am Wochenende?' },

  // القسم 3: لكل كلمة جملها وأسئلتها على auf den
  // 1. auf den Tisch
  { id: 36, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. auf den Tisch — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tisch', german: 'Wohin legst du den Schlüssel?', pronunciation: 'فوهين ليغست دو دين شلوسل', arabic: 'إلى أين تضع المفتاح؟', speakText: 'Wohin legst du den Schlüssel?' },
  { id: 37, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. auf den Tisch — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tisch', german: 'Ich lege ihn auf den Tisch.', pronunciation: 'إش ليغه إين آوف دين تيش', arabic: 'أنا أضعه على الطاولة.', speakText: 'Ich lege ihn auf den Tisch.' },
  { id: 38, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. auf den Tisch — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tisch', german: 'Wohin stellt sie das Glas?', pronunciation: 'فوهين شتيلت زي داس غلاس', arabic: 'إلى أين تضع هي الكوب؟', speakText: 'Wohin stellt sie das Glas?' },
  { id: 39, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. auf den Tisch — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Tisch', german: 'Sie stellt es auf den Tisch.', pronunciation: 'زي شتيلت إس آوف دين تيش', arabic: 'هي تضعه على الطاولة.', speakText: 'Sie stellt es auf den Tisch.' },

  // 2. auf den Stuhl
  { id: 40, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. auf den Stuhl — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Stuhl', german: 'Wohin setzt du dich?', pronunciation: 'فوهين زتست دو ديش', arabic: 'إلى أين تجلس؟', speakText: 'Wohin setzt du dich?' },
  { id: 41, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. auf den Stuhl — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Stuhl', german: 'Ich setze mich auf den Stuhl.', pronunciation: 'إش زتسه ميش آوف دين شتول', arabic: 'أنا أجلس على الكرسي.', speakText: 'Ich setze mich auf den Stuhl.' },
  { id: 42, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. auf den Stuhl — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Stuhl', german: 'Wohin legst du deine Jacke?', pronunciation: 'فوهين ليغست دو داينه ياكه', arabic: 'إلى أين تضع سترتك؟', speakText: 'Wohin legst du deine Jacke?' },
  { id: 43, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. auf den Stuhl — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Stuhl', german: 'Ich lege sie auf den Stuhl.', pronunciation: 'إش ليغه زي آوف دين شتول', arabic: 'أنا أضعها على الكرسي.', speakText: 'Ich lege sie auf den Stuhl.' },

  // 3. auf den Boden
  { id: 44, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. auf den Boden — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Boden', german: 'Wohin fällt das Handy?', pronunciation: 'فوهين فيلت داس هيندي', arabic: 'إلى أين يقع الهاتف؟', speakText: 'Wohin fällt das Handy?' },
  { id: 45, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. auf den Boden — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Boden', german: 'Es fällt auf den Boden.', pronunciation: 'إس فيلت آوف دين بودن', arabic: 'هو يقع على الأرضية.', speakText: 'Es fällt auf den Boden.' },
  { id: 46, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. auf den Boden — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Boden', german: 'Wohin legst du den Teppich?', pronunciation: 'فوهين ليغست دو دين تبيش', arabic: 'إلى أين تضع السجادة؟', speakText: 'Wohin legst du den Teppich?' },
  { id: 47, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. auf den Boden — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Boden', german: 'Ich lege ihn auf den Boden.', pronunciation: 'إش ليغه إين آوف دين بودن', arabic: 'أنا أضعه على الأرضية.', speakText: 'Ich lege ihn auf den Boden.' },

  // 4. auf den Balkon
  { id: 48, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. auf den Balkon — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Balkon', german: 'Wohin gehst du telefonieren?', pronunciation: 'فوهين غيست دو تليفونيرن', arabic: 'إلى أين تذهب للاتصال بالهاتف؟', speakText: 'Wohin gehst du telefonieren?' },
  { id: 49, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. auf den Balkon — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Balkon', german: 'Ich gehe auf den Balkon.', pronunciation: 'إش غيه آوف دين بالكون', arabic: 'أنا أذهب إلى الشرفة.', speakText: 'Ich gehe auf den Balkon.' },
  { id: 50, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. auf den Balkon — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Balkon', german: 'Wohin stellst du die Blumen?', pronunciation: 'فوهين شتيلست دو دي بلومن', arabic: 'إلى أين تضع الزهور؟', speakText: 'Wohin stellst du die Blumen?' },
  { id: 51, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. auf den Balkon — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Balkon', german: 'Ich stelle sie auf den Balkon.', pronunciation: 'إش شتيله زي آوف دين بالكون', arabic: 'أنا أضعها على الشرفة.', speakText: 'Ich stelle sie auf den Balkon.' },

  // 5. auf den Berg
  { id: 52, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. auf den Berg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'Wohin wandert ihr morgen?', pronunciation: 'فوهين فاندرت إير مورغن', arabic: 'إلى أين تتنزهون مشياً غداً؟', speakText: 'Wohin wandert ihr morgen?' },
  { id: 53, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. auf den Berg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'Wir wandern auf den Berg.', pronunciation: 'فير فاندرن آوف دين بيرغ', arabic: 'نحن نتنزه مشياً إلى الجبل.', speakText: 'Wir wandern auf den Berg.' },
  { id: 54, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. auf den Berg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'Wohin steigt er heute?', pronunciation: 'فوهين شتايغت إير هويته', arabic: 'إلى أين يصعد هو اليوم؟', speakText: 'Wohin steigt er heute?' },
  { id: 55, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. auf den Berg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'Er steigt auf den Berg.', pronunciation: 'إير شتايغت آوف دين بيرغ', arabic: 'هو يصعد إلى الجبل.', speakText: 'Er steigt auf den Berg.' },

  // 6. auf den Platz
  { id: 56, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. auf den Platz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Platz', german: 'Wohin gehen die Leute?', pronunciation: 'فوهين غين دي لويته', arabic: 'إلى أين يذهب الناس؟', speakText: 'Wohin gehen die Leute?' },
  { id: 57, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. auf den Platz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Platz', german: 'Sie gehen auf den Platz.', pronunciation: 'زي غين آوف دين بلاتس', arabic: 'هم يذهبون إلى الساحة.', speakText: 'Sie gehen auf den Platz.' },
  { id: 58, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. auf den Platz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Platz', german: 'Wohin parkst du das Auto?', pronunciation: 'فوهين باركست دو داس آوتو', arabic: 'إلى أين تركن السيارة؟', speakText: 'Wohin parkst du das Auto?' },
  { id: 59, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. auf den Platz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Platz', german: 'Ich parke es auf den Platz.', pronunciation: 'إش باركه إس آوف دين بلاتس', arabic: 'أنا أركنها في الساحة.', speakText: 'Ich parke es auf den Platz.' },

  // 7. auf den Schrank
  { id: 60, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. auf den Schrank — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Schrank', german: 'Wohin stellst du den Koffer?', pronunciation: 'فوهين شتيلست دو دين كوفر', arabic: 'إلى أين تضع الحقيبة؟', speakText: 'Wohin stellst du den Koffer?' },
  { id: 61, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. auf den Schrank — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Schrank', german: 'Ich stelle ihn auf den Schrank.', pronunciation: 'إش شتيله إين آوف دين شرانك', arabic: 'أنا أضعها على الخزانة.', speakText: 'Ich stelle ihn auf den Schrank.' },
  { id: 62, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. auf den Schrank — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Schrank', german: 'Wohin springt die Katze?', pronunciation: 'فوهين شبرينغت دي كاتسه', arabic: 'إلى أين تقفز القطة؟', speakText: 'Wohin springt die Katze?' },
  { id: 63, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. auf den Schrank — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Schrank', german: 'Sie springt auf den Schrank.', pronunciation: 'زي شبرينغت آوف دين شرانك', arabic: 'هي تقفز على الخزانة.', speakText: 'Sie springt auf den Schrank.' },

  // 8. auf den Weg
  { id: 64, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. auf den Weg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Weg', german: 'Wohin machst du dich jetzt?', pronunciation: 'فوهين ماخست دو ديش يتست', arabic: 'إلى أين تنطلق الآن؟', speakText: 'Wohin machst du dich jetzt?' },
  { id: 65, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. auf den Weg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Weg', german: 'Ich mache mich auf den Weg.', pronunciation: 'إش ماخه ميش آوف دين فيغ', arabic: 'أنا أنطلق إلى الطريق.', speakText: 'Ich mache mich auf den Weg.' },
  { id: 66, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. auf den Weg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Weg', german: 'Wohin fahren wir um sechs Uhr?', pronunciation: 'فوهين فارن فير أوم زيكس أور', arabic: 'إلى أين ننطلق في الساعة السادسة؟', speakText: 'Wohin fahren wir um sechs Uhr?' },
  { id: 67, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. auf den Weg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Weg', german: 'Wir machen uns auf den Weg.', pronunciation: 'فير ماخن أونس آوف دين فيغ', arabic: 'نحن ننطلق إلى الطريق.', speakText: 'Wir machen uns auf den Weg.' },

  // 9. auf den Sportplatz
  { id: 68, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. auf den Sportplatz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Sportplatz', german: 'Wohin gehen die Jungen?', pronunciation: 'فوهين غين دي يونغن', arabic: 'إلى أين يذهب الأولاد؟', speakText: 'Wohin gehen die Jungen?' },
  { id: 69, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. auf den Sportplatz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Sportplatz', german: 'Sie gehen auf den Sportplatz.', pronunciation: 'زي غين آوف دين شبورت بلاتس', arabic: 'هم يذهبون إلى الملعب الرياضي.', speakText: 'Sie gehen auf den Sportplatz.' },
  { id: 70, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. auf den Sportplatz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Sportplatz', german: 'Wohin läufst du am Nachmittag?', pronunciation: 'فوهين لويفست دو أم ناخ ميتاغ', arabic: 'إلى أين تركض بعد الظهر؟', speakText: 'Wohin läufst du am Nachmittag?' },
  { id: 71, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. auf den Sportplatz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Sportplatz', german: 'Ich laufe auf den Sportplatz.', pronunciation: 'إش لاوفه آوف دين شبورت بلاتس', arabic: 'أنا أركض إلى الملعب الرياضي.', speakText: 'Ich laufe auf den Sportplatz.' },

  // 10. auf den Markt
  { id: 72, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. auf den Markt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'Wohin gehst du am Samstag?', pronunciation: 'فوهين غيست دو أم زامستاغ', arabic: 'إلى أين تذهب يوم السبت؟', speakText: 'Wohin gehst du am Samstag?' },
  { id: 73, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. auf den Markt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'Ich gehe auf den Markt.', pronunciation: 'إش غيه آوف دين ماركت', arabic: 'أنا أذهب إلى السوق.', speakText: 'Ich gehe auf den Markt.' },
  { id: 74, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. auf den Markt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'Wohin fährt deine Oma?', pronunciation: 'فوهين فيرت داينه أوما', arabic: 'إلى أين تذهب جدتك؟', speakText: 'Wohin fährt deine Oma?' },
  { id: 75, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. auf den Markt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'Sie fährt auf den Markt.', pronunciation: 'زي فيرت آوف دين ماركت', arabic: 'هي تذهب إلى السوق.', speakText: 'Sie fährt auf den Markt.' },

  // 11. auf den Mond
  { id: 76, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. auf den Mond — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Mond', german: 'Wohin fliegt das Raumschiff?', pronunciation: 'فوهين فليغت داس راومشيف', arabic: 'إلى أين تطير مركبة الفضاء؟', speakText: 'Wohin fliegt das Raumschiff?' },
  { id: 77, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. auf den Mond — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Mond', german: 'Es fliegt auf den Mond.', pronunciation: 'إس فليغت آوف دين موند', arabic: 'هي تطير إلى القمر.', speakText: 'Es fliegt auf den Mond.' },

  // 12. auf den Turm
  { id: 78, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. auf den Turm — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Turm', german: 'Wohin steigt ihr heute?', pronunciation: 'فوهين شتايغت إير هويته', arabic: 'إلى أين تصعدون اليوم؟', speakText: 'Wohin steigt ihr heute?' },
  { id: 79, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. auf den Turm — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Turm', german: 'Wir steigen auf den Turm.', pronunciation: 'فير شتايغن آوف دين تورم', arabic: 'نحن نصعد إلى البرج.', speakText: 'Wir steigen auf den Turm.' },

  // 13. auf den Hügel
  { id: 80, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. auf den Hügel — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hügel', german: 'Wohin laufen die Kinder?', pronunciation: 'فوهين لاوفن دي كيندر', arabic: 'إلى أين يركض الأطفال؟', speakText: 'Wohin laufen die Kinder?' },
  { id: 81, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. auf den Hügel — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hügel', german: 'Sie laufen auf den Hügel.', pronunciation: 'زي لاوفن آوف دين هيوغل', arabic: 'هم يركضون إلى التل.', speakText: 'Sie laufen auf den Hügel.' },

  // 14. auf den Strand
  { id: 82, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. auf den Strand — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Strand', german: 'Wohin gehst du am Morgen?', pronunciation: 'فوهين غيست دو أم مورغن', arabic: 'إلى أين تذهب في الصباح؟', speakText: 'Wohin gehst du am Morgen?' },
  { id: 83, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. auf den Strand — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Strand', german: 'Ich gehe am Morgen auf den Strand.', pronunciation: 'إش غيه أم مورغن آوف دين شتراند', arabic: 'أنا أذهب إلى الشاطئ في الصباح.', speakText: 'Ich gehe am Morgen auf den Strand.' },

  // 15. auf den Hof
  { id: 84, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. auf den Hof — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hof', german: 'Wohin geht der Hund?', pronunciation: 'فوهين غيت در هوند', arabic: 'إلى أين يذهب الكلب؟', speakText: 'Wohin geht der Hund?' },
  { id: 85, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. auf den Hof — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Hof', german: 'Er geht auf den Hof.', pronunciation: 'إير غيت آوف دين هوف', arabic: 'هو يذهب إلى الفناء.', speakText: 'Er geht auf den Hof.' }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanWohinAufDenPage() {
  const [searchTerm, setSearchTerm] = useState('');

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
          gap: 25px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 14px 16px 14px 16px;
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
          min-height: 55px;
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
        .pronunciation-wrapper {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #ffffff;
          color: #ff3333;
          border: 1px solid #ffffff;
          padding: 2px 14px;
          border-radius: 14px;
          font-size: 0.78rem;
          font-weight: 900;
          z-index: 2;
          white-space: nowrap;
          pointer-events: none;
        }
        .speaker-left {
          position: absolute;
          left: -20px;
          top: 20%;
          transform: translateY(-50%) rotate(-130deg);
          font-size: 0.78rem;
          display: inline-block;
        }
        .speaker-right {
          position: absolute;
          right: -20px;
          top: 20%;
          transform: translateY(-50%) rotate(-50deg);
          font-size: 0.78rem;
          display: inline-block;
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

                {/* شريط النطق */}
                <div className="pronunciation-wrapper">
                  <span className="speaker-left">🔊</span>
                  <span>{item.pronunciation}</span>
                  <span className="speaker-right">🔊</span>
                </div>

                {/* الكلمات */}
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}