import React, { useState } from 'react';

// قائمة بيانات nach: كل كلمة ومعاها جملتها وأسئلتها في نفس السطر
const nachStudyData = [
  // القسم 1: كلمات nach
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach links', german: 'nach links', pronunciation: 'ناخ لينكس', arabic: 'إلى اليسار', speakText: 'nach links', sentence: { german: 'Ich gehe nach links.', arabic: 'أنا ذاهب إلى اليسار.', speakText: 'Ich gehe nach links.' }, questions: [{ q: 'Wohin biege ich ab?', qa: 'إلى أين أنعطف؟', a: 'Du biegst nach links ab.', aa: 'أنت تنعطف إلى اليسار.' }, { q: 'Wohin muss ich gehen?', qa: 'إلى أين يجب أن أذهب؟', a: 'Geh bitte nach links.', aa: 'اذهب إلى اليسار من فضلك.' }] },
  { id: 2, categoryNum: 1, categoryBadgeNum: 2, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach rechts', german: 'nach rechts', pronunciation: 'ناخ ريختس', arabic: 'إلى اليمين', speakText: 'nach rechts', sentence: { german: 'Ich gehe nach rechts.', arabic: 'أنا ذاهب إلى اليمين.', speakText: 'Ich gehe nach rechts.' }, questions: [{ q: 'Wohin fährt das Auto?', qa: 'إلى أين تتجه السيارة؟', a: 'Es fährt nach rechts.', aa: 'هي تتجه إلى اليمين.' }, { q: 'Wohin soll ich schauen?', qa: 'إلى أين يجب أن أنظر؟', a: 'Schau nach rechts.', aa: 'انظر إلى اليمين.' }] },
  { id: 3, categoryNum: 1, categoryBadgeNum: 3, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach draußen', german: 'nach draußen', pronunciation: 'ناخ دراوسن', arabic: 'إلى الخارج', speakText: 'nach draußen', sentence: { german: 'Ich gehe nach draußen.', arabic: 'أنا ذاهب إلى الخارج.', speakText: 'Ich gehe nach draußen.' }, questions: [{ q: 'Wohin gehst du jetzt?', qa: 'إلى أين تذهب الآن؟', a: 'Ich gehe nach draußen.', aa: 'أنا ذاهب إلى الخارج.' }, { q: 'Wohin laufen die Kinder?', qa: 'إلى أين يركض الأطفال؟', a: 'Sie laufen nach draußen.', aa: 'هم يركضون إلى الخارج.' }] },
  { id: 4, categoryNum: 1, categoryBadgeNum: 4, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Süden', german: 'nach Süden', pronunciation: 'ناخ زودن', arabic: 'إلى الجنوب', speakText: 'nach Süden', sentence: { german: 'Ich fahre nach Süden.', arabic: 'أنا ذاهب إلى الجنوب.', speakText: 'Ich fahre nach Süden.' }, questions: [{ q: 'Wohin fliegen die Vögel?', qa: 'إلى أين تطير الطيور؟', a: 'Sie fliegen nach Süden.', aa: 'تطير إلى الجنوب.' }, { q: 'Wohin fahrt ihr im Winter?', qa: 'إلى أين تسافرون في الشتاء؟', a: 'Wir fahren nach Süden.', aa: 'نحن نسافر إلى الجنوب.' }] },
  { id: 5, categoryNum: 1, categoryBadgeNum: 5, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Osten', german: 'nach Osten', pronunciation: 'ناخ أوستن', arabic: 'إلى الشرق', speakText: 'nach Osten', sentence: { german: 'Ich fahre nach Osten.', arabic: 'أنا ذاهب إلى الشرق.', speakText: 'Ich fahre nach Osten.' }, questions: [{ q: 'Wohin fährt der Zug?', qa: 'إلى أين يسير القطار؟', a: 'Er fährt nach Osten.', aa: 'هو يسير إلى الشرق.' }, { q: 'Wohin reist ihr morgen?', qa: 'إلى أين تسافرون غداً؟', a: 'Wir reisen nach Osten.', aa: 'نحن نسافر إلى الشرق.' }] },
  { id: 6, categoryNum: 1, categoryBadgeNum: 6, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Westen', german: 'nach Westen', pronunciation: 'ناخ فيستن', arabic: 'إلى الغرب', speakText: 'nach Westen', sentence: { german: 'Ich fahre nach Westen.', arabic: 'أنا ذاهب إلى الغرب.', speakText: 'Ich fahre nach Westen.' }, questions: [{ q: 'Wohin fahrt ihr am Wochenende?', qa: 'إلى أين تسافرون في عطلة نهاية الأسبوع؟', a: 'Wir fahren nach Westen.', aa: 'نحن نسافر إلى الغرب.' }, { q: 'Wohin geht die Reise?', qa: 'إلى أين تتجه الرحلة؟', a: 'Sie geht nach Westen.', aa: 'هي تتجه إلى الغرب.' }] },
  { id: 7, categoryNum: 1, categoryBadgeNum: 7, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Norden', german: 'nach Norden', pronunciation: 'ناخ نوردن', arabic: 'إلى الشمال', speakText: 'nach Norden', sentence: { german: 'Ich fahre nach Norden.', arabic: 'أنا ذاهب إلى الشمال.', speakText: 'Ich fahre nach Norden.' }, questions: [{ q: 'Wohin fährt der Bus?', qa: 'إلى أين يتجه الباص؟', a: 'Er fährt nach Norden.', aa: 'هو يتجه إلى الشمال.' }, { q: 'Wohin reist du im Sommer?', qa: 'إلى أين تسافر في الصيف؟', a: 'Ich reise nach Norden.', aa: 'أنا أسافر إلى الشمال.' }] },
  { id: 8, categoryNum: 1, categoryBadgeNum: 8, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Europa', german: 'nach Europa', pronunciation: 'ناخ أويوروبا', arabic: 'إلى أوروبا', speakText: 'nach Europa', sentence: { german: 'Ich fliege nach Europa.', arabic: 'أنا أذهب إلى أوروبا.', speakText: 'Ich fliege nach Europa.' }, questions: [{ q: 'Wohin fliegst du nächste Woche?', qa: 'إلى أين تسافر بالطائرة الأسبوع القادم؟', a: 'Ich fliege nach Europa.', aa: 'أنا أسافر بالطائرة إلى أوروبا.' }, { q: 'Wohin reist er beruflich?', qa: 'إلى أين يسافر للعمل؟', a: 'Er reist nach Europa.', aa: 'هو يسافر إلى أوروبا.' }] },
  { id: 9, categoryNum: 1, categoryBadgeNum: 9, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Asien', german: 'nach Asien', pronunciation: 'ناخ أزين', arabic: 'إلى آسيا', speakText: 'nach Asien', sentence: { german: 'Ich fliege nach Asien.', arabic: 'أنا أذهب إلى آسيا.', speakText: 'Ich fliege nach Asien.' }, questions: [{ q: 'Wohin möchtest du reisen?', qa: 'إلى أين تود السفر؟', a: 'Ich möchte nach Asien reisen.', aa: 'أود السفر إلى آسيا.' }, { q: 'Wohin fliegen sie im Herbst?', qa: 'إلى أين يسافرون بالطائرة في الخريف؟', a: 'Sie fliegen nach Asien.', aa: 'هم يسافرون إلى آسيا.' }] },
  { id: 10, categoryNum: 1, categoryBadgeNum: 10, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Amerika', german: 'nach Amerika', pronunciation: 'ناخ أمريكا', arabic: 'إلى أمريكا', speakText: 'nach Amerika', sentence: { german: 'Ich fliege nach Amerika.', arabic: 'أنا أذهب إلى أمريكا.', speakText: 'Ich fliege nach Amerika.' }, questions: [{ q: 'Wohin fliegt dein Bruder?', qa: 'إلى أين يسافر أخوك بالطائرة؟', a: 'Er fliegt nach Amerika.', aa: 'هو يسافر بالطائرة إلى أمريكا.' }, { q: 'Wohin willst du auswandern?', qa: 'إلى أين تريد أن تهاجر؟', a: 'Ich will nach Amerika auswandern.', aa: 'أريد أن أهاجر إلى أمريكا.' }] },
  { id: 11, categoryNum: 1, categoryBadgeNum: 11, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Deutschland', german: 'nach Deutschland', pronunciation: 'ناخ دويتشلاند', arabic: 'إلى ألمانيا', speakText: 'nach Deutschland', sentence: { german: 'Ich fahre nach Deutschland.', arabic: 'أنا أذهب إلى ألمانيا.', speakText: 'Ich fahre nach Deutschland.' }, questions: [{ q: 'Wohin fährst du im August?', qa: 'إلى أين تسافر في شهر أغسطس؟', a: 'Ich fahre nach Deutschland.', aa: 'أنا أسافر إلى ألمانيا.' }, { q: 'Wohin zieht deine Freundin?', qa: 'إلى أين تنتقل صديقتك للسكن؟', a: 'Sie zieht nach Deutschland.', aa: 'هي تنتقل إلى ألمانيا.' }] },
  { id: 12, categoryNum: 1, categoryBadgeNum: 12, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kroatien', german: 'nach Kroatien', pronunciation: 'ناخ كرواتسين', arabic: 'إلى كرواتيا', speakText: 'nach Kroatien', sentence: { german: 'Ich fahre nach Kroatien.', arabic: 'أنا أذهب إلى كرواتيا.', speakText: 'Ich fahre nach Kroatien.' }, questions: [{ q: 'Wohin fahrt ihr in den Ferien?', qa: 'إلى أين تسافرون في العطلة؟', a: 'Wir fahren nach Kroatien.', aa: 'نحن نسافر إلى كرواتيا.' }, { q: 'Wohin fährt er mit dem Auto?', qa: 'إلى أين يذهب بالسيارة؟', a: 'Er fährt nach Kroatien.', aa: 'هو يذهب إلى كرواتيا.' }] },
  { id: 13, categoryNum: 1, categoryBadgeNum: 13, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach vorne', german: 'nach vorne', pronunciation: 'ناخ فورنه', arabic: 'إلى الأمام', speakText: 'nach vorne', sentence: { german: 'Ich gehe nach vorne.', arabic: 'أنا ذاهب إلى الأمام.', speakText: 'Ich gehe nach vorne.' }, questions: [{ q: 'Wohin soll ich gehen?', qa: 'إلى أين يجب أن أذهب؟', a: 'Geh bitte nach vorne.', aa: 'اذهب إلى الأمام من فضلك.' }, { q: 'Wohin rücken wir?', qa: 'إلى أين نتحرك؟', a: 'Wir rücken nach vorne.', aa: 'نحن نتحرك إلى الأمام.' }] },
  { id: 14, categoryNum: 1, categoryBadgeNum: 14, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach hinten', german: 'nach hinten', pronunciation: 'ناخ هينتن', arabic: 'إلى الخلف', speakText: 'nach hinten', sentence: { german: 'Ich gehe nach hinten.', arabic: 'أنا ذاهب إلى الخلف.', speakText: 'Ich gehe nach hinten.' }, questions: [{ q: 'Wohin soll ich mich setzen?', qa: 'إلى أين يجب أن أجلس؟', a: 'Setz dich nach hinten.', aa: 'اجلس إلى الخلف.' }, { q: 'Wohin geht er?', qa: 'إلى أين يذهب هو؟', a: 'Er geht nach hinten.', aa: 'هو يذهب إلى الخلف.' }] },
  { id: 15, categoryNum: 1, categoryBadgeNum: 15, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach unten', german: 'nach unten', pronunciation: 'ناخ أونتن', arabic: 'إلى الأسفل', speakText: 'nach unten', sentence: { german: 'Ich gehe nach unten.', arabic: 'أنا ذاهب إلى الأسفل.', speakText: 'Ich gehe nach unten.' }, questions: [{ q: 'Wohin gehst du?', qa: 'إلى أين تذهب؟', a: 'Ich gehe nach unten.', aa: 'أنا ذاهب إلى الأسفل.' }, { q: 'Wohin fällt der Ball?', qa: 'إلى أين تقع الكرة؟', a: 'Er fällt nach unten.', aa: 'هو يقع إلى الأسفل.' }] },
  { id: 16, categoryNum: 1, categoryBadgeNum: 16, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach oben', german: 'nach oben', pronunciation: 'ناخ أوبن', arabic: 'إلى الأعلى', speakText: 'nach oben', sentence: { german: 'Ich gehe nach oben.', arabic: 'أنا ذاهب إلى الأعلى.', speakText: 'Ich gehe nach oben.' }, questions: [{ q: 'Wohin gehst du mit den Taschen?', qa: 'إلى أين تذهب بالحقائب؟', a: 'Ich gehe nach oben.', aa: 'أنا ذاهب إلى الأعلى.' }, { q: 'Wohin steigt der Aufzug?', qa: 'إلى أين يصعد المصعد؟', a: 'Er fährt nach oben.', aa: 'هو يصعد إلى الأعلى.' }] },
  { id: 17, categoryNum: 1, categoryBadgeNum: 17, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Hause', german: 'nach Hause', pronunciation: 'ناخ هاوزه', arabic: 'إلى المنزل', speakText: 'nach Hause', sentence: { german: 'Ich gehe nach Hause.', arabic: 'أنا ذاهب إلى المنزل.', speakText: 'Ich gehe nach Hause.' }, questions: [{ q: 'Wohin gehst du nach der Arbeit?', qa: 'إلى أين تذهب بعد العمل؟', a: 'Ich gehe nach Hause.', aa: 'أنا ذاهب إلى المنزل.' }, { q: 'Wohin fahrt ihr jetzt?', qa: 'إلى أين تذهبون الآن؟', a: 'Wir fahren nach Hause.', aa: 'نحن نذهب إلى المنزل.' }] },
  { id: 18, categoryNum: 1, categoryBadgeNum: 18, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Berlin', german: 'nach Berlin', pronunciation: 'ناخ برلين', arabic: 'إلى برلين', speakText: 'nach Berlin', sentence: { german: 'Ich fahre nach Berlin.', arabic: 'أنا أذهب إلى برلين.', speakText: 'Ich fahre nach Berlin.' }, questions: [{ q: 'Wohin fährst du am Freitag?', qa: 'إلى أين تسافر يوم الجمعة؟', a: 'Ich fahre nach Berlin.', aa: 'أنا أسافر إلى برلين.' }, { q: 'Wohin fliegt sie morgen?', qa: 'إلى أين تسافر بالطائرة غداً؟', a: 'Sie fliegt nach Berlin.', aa: 'هي تسافر بالطائرة إلى برلين.' }] },
  { id: 19, categoryNum: 1, categoryBadgeNum: 19, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach München', german: 'nach München', pronunciation: 'ناخ ميونشن', arabic: 'إلى ميونشن', speakText: 'nach München', sentence: { german: 'Ich fahre nach München.', arabic: 'أنا أذهب إلى ميونشن.', speakText: 'Ich fahre nach München.' }, questions: [{ q: 'Wohin fährt der Zug?', qa: 'إلى أين يتجه القطار؟', a: 'Er fährt nach München.', aa: 'هو يتجه إلى ميونشن.' }, { q: 'Wohin reist ihr im Mai?', qa: 'إلى أين تسافرون في شهر مايو؟', a: 'Wir reisen nach München.', aa: 'نحن نسافر إلى ميونشن.' }] },
  { id: 20, categoryNum: 1, categoryBadgeNum: 20, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Paris', german: 'nach Paris', pronunciation: 'ناخ باريس', arabic: 'إلى باريس', speakText: 'nach Paris', sentence: { german: 'Ich fliege nach Paris.', arabic: 'أنا أذهب إلى باريس.', speakText: 'Ich fliege nach Paris.' }, questions: [{ q: 'Wohin fliegst du im Urlaub?', qa: 'إلى أين تسافر بالطائرة في الإجازة؟', a: 'Ich fliege nach Paris.', aa: 'أنا أسافر بالطائرة إلى باريس.' }, { q: 'Wohin fahren sie zusammen?', qa: 'إلى أين يذهبون معاً؟', a: 'Sie fahren nach Paris.', aa: 'هم يذهبون إلى باريس.' }] },
  // كلمات إضافية مع nach
  { id: 21, categoryNum: 1, categoryBadgeNum: 21, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Italien', german: 'nach Italien', pronunciation: 'ناخ إيتالين', arabic: 'إلى إيطاليا', speakText: 'nach Italien', sentence: { german: 'Ich fahre nach Italien.', arabic: 'أنا أذهب إلى إيطاليا.', speakText: 'Ich fahre nach Italien.' }, questions: [{ q: 'Wohin fahrt ihr im Sommer?', qa: 'إلى أين تسافرون في الصيف؟', a: 'Wir fahren im Sommer nach Italien.', aa: 'نحن نسافر إلى إيطاليا في الصيف.' }] },
  { id: 22, categoryNum: 1, categoryBadgeNum: 22, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Spanien', german: 'nach Spanien', pronunciation: 'ناخ شبانين', arabic: 'إلى إسبانيا', speakText: 'nach Spanien', sentence: { german: 'Ich fliege nach Spanien.', arabic: 'أنا أذهب إلى إسبانيا.', speakText: 'Ich fliege nach Spanien.' }, questions: [{ q: 'Wohin fliegt sie im Urlaub?', qa: 'إلى أين تسافر بالطائرة في الإجازة؟', a: 'Sie fliegt im Urlaub nach Spanien.', aa: 'هي تسافر بالطائرة إلى إسبانيا في الإجازة.' }] },
  { id: 23, categoryNum: 1, categoryBadgeNum: 23, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach London', german: 'nach London', pronunciation: 'ناخ لندن', arabic: 'إلى لندن', speakText: 'nach London', sentence: { german: 'Ich fliege nach London.', arabic: 'أنا أذهب إلى لندن.', speakText: 'Ich fliege nach London.' }, questions: [{ q: 'Wohin fährst du nächste Woche?', qa: 'إلى أين تسافر الأسبوع القادم؟', a: 'Ich fahre nächste Woche nach London.', aa: 'أنا أسافر إلى لندن الأسبوع القادم.' }] },
  { id: 24, categoryNum: 1, categoryBadgeNum: 24, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Wien', german: 'nach Wien', pronunciation: 'ناخ فين', arabic: 'إلى فيينا', speakText: 'nach Wien', sentence: { german: 'Ich fahre nach Wien.', arabic: 'أنا أذهب إلى فيينا.', speakText: 'Ich fahre nach Wien.' }, questions: [{ q: 'Wohin reist ihr im Dezember?', qa: 'إلى أين تسافرون في شهر ديسمبر؟', a: 'Wir reisen im Dezember nach Wien.', aa: 'نحن نسافر إلى فيينا في شهر ديسمبر.' }] },
  { id: 25, categoryNum: 1, categoryBadgeNum: 25, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kairo', german: 'nach Kairo', pronunciation: 'ناخ كايرو', arabic: 'إلى القاهرة', speakText: 'nach Kairo', sentence: { german: 'Ich fliege nach Kairo.', arabic: 'أنا أذهب إلى القاهرة.', speakText: 'Ich fliege nach Kairo.' }, questions: [{ q: 'Wohin fliegst du morgen?', qa: 'إلى أين تسافر بالطائرة غداً؟', a: 'Ich fliege morgen nach Kairo.', aa: 'أنا أسافر بالطائرة إلى القاهرة غداً.' }] },
  // تكملة الكلمات حتى 30
  { id: 26, categoryNum: 1, categoryBadgeNum: 26, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Hamburg', german: 'nach Hamburg', pronunciation: 'ناخ هامبورغ', arabic: 'إلى هامبورغ', speakText: 'nach Hamburg', sentence: { german: 'Morgen fahre ich nach Hamburg.', arabic: 'غداً أسافر إلى هامبورغ.', speakText: 'Morgen fahre ich nach Hamburg.' }, questions: [{ q: 'Wohin fährst du morgen?', qa: 'إلى أين تسافر غداً؟', a: 'Ich fahre nach Hamburg.', aa: 'أسافر إلى هامبورغ.' }] },
  { id: 27, categoryNum: 1, categoryBadgeNum: 27, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Frankfurt', german: 'nach Frankfurt', pronunciation: 'ناخ فرانكفورت', arabic: 'إلى فرانكفورت', speakText: 'nach Frankfurt', sentence: { german: 'Der Flug geht nach Frankfurt.', arabic: 'الرحلة متجهة إلى فرانكفورت.', speakText: 'Der Flug geht nach Frankfurt.' }, questions: [{ q: 'Wohin fliegt das Flugzeug?', qa: 'إلى أين تتجه الطائرة؟', a: 'Es fliegt nach Frankfurt.', aa: 'تتجه إلى فرانكفورت.' }] },
  { id: 28, categoryNum: 1, categoryBadgeNum: 28, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Zürich', german: 'nach Zürich', pronunciation: 'ناخ تسوريخ', arabic: 'إلى زيورخ', speakText: 'nach Zürich', sentence: { german: 'Wir fahren mit dem Zug nach Zürich.', arabic: 'نسافر بالقطار إلى زيورخ.', speakText: 'Wir fahren mit dem Zug nach Zürich.' }, questions: [{ q: 'Wohin fahrt ihr mit dem Zug?', qa: 'إلى أين تسافرون بالقطار؟', a: 'Wir fahren nach Zürich.', aa: 'نسافر إلى زيورخ.' }] },
  { id: 29, categoryNum: 1, categoryBadgeNum: 29, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Ägypten', german: 'nach Ägypten', pronunciation: 'ناخ إيغوبتن', arabic: 'إلى مصر', speakText: 'nach Ägypten', sentence: { german: 'Im Winter fliegen wir nach Ägypten.', arabic: 'في الشتاء نسافر إلى مصر.', speakText: 'Im Winter fliegen wir nach Ägypten.' }, questions: [{ q: 'Wohin fliegt ihr im Winter?', qa: 'إلى أين تسافرون في الشتاء؟', a: 'Wir fliegen nach Ägypten.', aa: 'نسافر إلى مصر.' }] },
  { id: 30, categoryNum: 1, categoryBadgeNum: 30, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Afrika', german: 'nach Afrika', pronunciation: 'ناخ أفريكا', arabic: 'إلى أفريقيا', speakText: 'nach Afrika', sentence: { german: 'Mein Freund reist nach Afrika.', arabic: 'صديقي يسافر إلى أفريقيا.', speakText: 'Mein Freund reist nach Afrika.' }, questions: [{ q: 'Wohin reist dein Freund?', qa: 'إلى أين يسافر صديقك؟', a: 'Er reist nach Afrika.', aa: 'يسافر إلى أفريقيا.' }] }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanNachWohinPage() {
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

  const filteredData = nachStudyData.filter(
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

      <h1 className="page-title">Nach و Wohin</h1>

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
                      {item.categorySubtitle}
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