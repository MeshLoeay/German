import React, { useState } from 'react';

// قائمة بيانات Wohin + in die: كل كلمة ومعاها جملتها وأسئلتها في نفس السطر
const wohinInData = [
  // القسم 1: كلمات in die (مؤنث وجمع في حالة المفعول به Akkusativ)
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Küche', isPlural: false, german: 'in die Küche', pronunciation: 'إن دي كوشه', arabic: 'إلى المطبخ', speakText: 'in die Küche', sentence: { german: 'Ich gehe in die Küche.', arabic: 'أنا ذاهب إلى المطبخ.', speakText: 'Ich gehe in die Küche.' }, questions: [{ q: 'Wohin geht deine Mutter?', qa: 'إلى أين تذهب والدتك؟', a: 'Meine Mutter geht in die Küche.', aa: 'والدتي تذهب إلى المطبخ.' }, { q: 'Wohin stellst du die Tasse?', qa: 'إلى أين تضع الفنجان؟', a: 'Ich stelle die Tasse in die Küche.', aa: 'أنا أضع الفنجان في المطبخ.' }] },
  { id: 2, categoryNum: 1, categoryBadgeNum: 2, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schule', isPlural: false, german: 'in die Schule', pronunciation: 'إن دي شوله', arabic: 'إلى المدرسة', speakText: 'in die Schule', sentence: { german: 'Ich gehe in die Schule.', arabic: 'أنا ذاهب إلى المدرسة.', speakText: 'Ich gehe in die Schule.' }, questions: [{ q: 'Wohin gehen die Kinder?', qa: 'إلى أين يذهب الأطفال؟', a: 'Die Kinder gehen in die Schule.', aa: 'الأطفال يذهبون إلى المدرسة.' }, { q: 'Wohin fährst du um sieben Uhr?', qa: 'إلى أين تذهب في الساعة السابعة؟', a: 'Ich fahre um sieben Uhr in die Schule.', aa: 'أنا أذهب إلى المدرسة في الساعة السابعة.' }] },
  { id: 3, categoryNum: 1, categoryBadgeNum: 3, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Türkei', isPlural: false, german: 'in die Türkei', pronunciation: 'إن دي توركاي', arabic: 'إلى تركيا', speakText: 'in die Türkei', sentence: { german: 'Ich fliege in die Türkei.', arabic: 'أنا مسافر إلى تركيا.', speakText: 'Ich fliege in die Türkei.' }, questions: [{ q: 'Wohin fliegt ihr im Sommer?', qa: 'إلى أين تسافرون بالطائرة في الصيف؟', a: 'Wir fliegen im Sommer in die Türkei.', aa: 'نحن نسافر بالطائرة إلى تركيا في الصيف.' }, { q: 'Wohin reist dein Onkel?', qa: 'إلى أين يسافر خالك أو عمك؟', a: 'Mein Onkel reist in die Türkei.', aa: 'خالي أو عمي يسافر إلى تركيا.' }] },
  { id: 4, categoryNum: 1, categoryBadgeNum: 4, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Ukraine', isPlural: false, german: 'in die Ukraine', pronunciation: 'إن دي أوكراينه', arabic: 'إلى أوكرانيا', speakText: 'in die Ukraine', sentence: { german: 'Ich fahre in die Ukraine.', arabic: 'أنا متجه إلى أوكرانيا.', speakText: 'Ich fahre in die Ukraine.' }, questions: [{ q: 'Wohin fährt der Bus?', qa: 'إلى أين يتجه الباص؟', a: 'Der Bus fährt in die Ukraine.', aa: 'الباص يتجه إلى أوكرانيا.' }, { q: 'Wohin reist sie nächste Woche?', qa: 'إلى أين تسافر هي الأسبوع القادم؟', a: 'Sie reist nächste Woche in die Ukraine.', aa: 'هي تسافر إلى أوكرانيا الأسبوع القادم.' }] },
  { id: 5, categoryNum: 1, categoryBadgeNum: 5, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die USA', isPlural: true, german: 'in die USA', pronunciation: 'إن دي أو إس آه', arabic: 'إلى الولايات المتحدة الأمريكية', speakText: 'in die USA', sentence: { german: 'Ich fliege in die USA.', arabic: 'أنا مسافر إلى الولايات المتحدة.', speakText: 'Ich fliege in die USA.' }, questions: [{ q: 'Wohin fliegt dein Bruder?', qa: 'إلى أين يسافر أخوك بالطائرة؟', a: 'Mein Bruder fliegt in die USA.', aa: 'أخي يسافر بالطائرة إلى الولايات المتحدة.' }, { q: 'Wohin möchtest du reisen?', qa: 'إلى أين تود السفر؟', a: 'Ich möchte in die USA reisen.', aa: 'أنا أود السفر إلى الولايات المتحدة.' }] },
  { id: 6, categoryNum: 1, categoryBadgeNum: 6, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bank', isPlural: false, german: 'in die Bank', pronunciation: 'إن دي بانك', arabic: 'إلى البنك', speakText: 'in die Bank', sentence: { german: 'Ich gehe in die Bank.', arabic: 'أنا أذهب إلى البنك.', speakText: 'Ich gehe in die Bank.' }, questions: [{ q: 'Wohin gehst du jetzt?', qa: 'إلى أين تذهب الآن؟', a: 'Ich gehe jetzt in die Bank.', aa: 'أنا ذاهب إلى البنك الآن.' }, { q: 'Wohin muss er heute gehen?', qa: 'إلى أين يجب أن يذهب اليوم؟', a: 'Er muss heute in die Bank gehen.', aa: 'هو يجب أن يذهب إلى البنك اليوم.' }] },
  { id: 7, categoryNum: 1, categoryBadgeNum: 7, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Berge', isPlural: true, german: 'in die Berge', pronunciation: 'إن دي بيرغه', arabic: 'إلى الجبال', speakText: 'in die Berge', sentence: { german: 'Ich fahre in die Berge.', arabic: 'أنا ذاهب إلى الجبال.', speakText: 'Ich fahre in die Berge.' }, questions: [{ q: 'Wohin fahrt ihr im Winter?', qa: 'إلى أين تذهبون في الشتاء؟', a: 'Wir fahren im Winter in die Berge.', aa: 'نحن نذهب إلى الجبال في الشتاء.' }, { q: 'Wohin wandern sie am Sonntag?', qa: 'إلى أين يذهبون للتنزه مشياً يوم الأحد؟', a: 'Sie wandern am Sonntag in die Berge.', aa: 'هم يذهبون للتنزه مشياً في الجبال يوم الأحد.' }] },
  { id: 8, categoryNum: 1, categoryBadgeNum: 8, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bibliothek', isPlural: false, german: 'in die Bibliothek', pronunciation: 'إن دي بيبليوتيك', arabic: 'إلى المكتبة', speakText: 'in die Bibliothek', sentence: { german: 'Ich gehe in die Bibliothek.', arabic: 'أنا أذهب إلى المكتبة.', speakText: 'Ich gehe in die Bibliothek.' }, questions: [{ q: 'Wohin gehst du zum Lernen?', qa: 'إلى أين تذهب للمذاكرة؟', a: 'Ich gehe zum Lernen in die Bibliothek.', aa: 'أنا أذهب إلى المكتبة للمذاكرة.' }, { q: 'Wohin bringt sie die Bücher?', qa: 'إلى أين تأخذ الكتب؟', a: 'Sie bringt die Bücher in die Bibliothek.', aa: 'هي تأخذ الكتب إلى المكتبة.' }] },
  { id: 9, categoryNum: 1, categoryBadgeNum: 9, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Apotheke', isPlural: false, german: 'in die Apotheke', pronunciation: 'إن دي أبوتيكه', arabic: 'إلى الصيدلية', speakText: 'in die Apotheke', sentence: { german: 'Ich gehe in die Apotheke.', arabic: 'أنا أذهب إلى الصيدلية.', speakText: 'Ich gehe in die Apotheke.' }, questions: [{ q: 'Wohin gehst du schnell?', qa: 'إلى أين تذهب بسرعة؟', a: 'Ich gehe schnell in die Apotheke.', aa: 'أنا ذاهب إلى الصيدلية بسرعة.' }, { q: 'Wohin schickst du deinen Sohn?', qa: 'إلى أين ترسل ابنك؟', a: 'Ich schicke meinen Sohn in die Apotheke.', aa: 'أنا أرسل ابني إلى الصيدلية.' }] },
  { id: 10, categoryNum: 1, categoryBadgeNum: 10, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Stadt', isPlural: false, german: 'in die Stadt', pronunciation: 'إن دي شتات', arabic: 'إلى المدينة', speakText: 'in die Stadt', sentence: { german: 'Ich gehe in die Stadt.', arabic: 'أنا أذهب إلى المدينة.', speakText: 'Ich gehe in die Stadt.' }, questions: [{ q: 'Wohin fahrt ihr heute Nachmittag?', qa: 'إلى أين تذهبون بعد ظهر اليوم؟', a: 'Wir fahren heute Nachmittag in die Stadt.', aa: 'نحن نذهب إلى المدينة بعد ظهر اليوم.' }, { q: 'Wohin geht deine Schwester?', qa: 'إلى أين تذهب أختك؟', a: 'Meine Schwester geht in die Stadt.', aa: 'أختي تذهب إلى المدينة.' }] },
  { id: 11, categoryNum: 1, categoryBadgeNum: 11, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Firma', isPlural: false, german: 'in die Firma', pronunciation: 'إن دي فيرما', arabic: 'إلى الشركة', speakText: 'in die Firma', sentence: { german: 'Ich gehe in die Firma.', arabic: 'أنا أذهب إلى الشركة.', speakText: 'Ich gehe in die Firma.' }, questions: [{ q: 'Wohin fährt dein Vater jeden Morgen?', qa: 'إلى أين يذهب والدك كل صباح؟', a: 'Mein Vater fährt jeden Morgen in die Firma.', aa: 'والدي يذهب إلى الشركة كل صباح.' }, { q: 'Wohin gehst du um acht Uhr?', qa: 'إلى أين تذهب في الساعة الثامنة؟', a: 'Ich gehe um acht Uhr in die Firma.', aa: 'أنا أذهب إلى الشركة في الساعة الثامنة.' }] },
  { id: 12, categoryNum: 1, categoryBadgeNum: 12, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schweiz', isPlural: false, german: 'in die Schweiz', pronunciation: 'إن دي شفايتس', arabic: 'إلى سويسرا', speakText: 'in die Schweiz', sentence: { german: 'Ich fahre in die Schweiz.', arabic: 'أنا مسافر إلى سويسرا.', speakText: 'Ich fahre in die Schweiz.' }, questions: [{ q: 'Wohin fährst du im Urlaub?', qa: 'إلى أين تسافر في الإجازة؟', a: 'Ich fahre im Urlaub in die Schweiz.', aa: 'أنا أسافر إلى سويسرا في الإجازة.' }] },
  { id: 13, categoryNum: 1, categoryBadgeNum: 13, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Universität', isPlural: false, german: 'in die Universität', pronunciation: 'إن دي أونيفرزيتات', arabic: 'إلى الجامعة', speakText: 'in die Universität', sentence: { german: 'Ich gehe in die Universität.', arabic: 'أنا أذهب إلى الجامعة.', speakText: 'Ich gehe in die Universität.' }, questions: [{ q: 'Wohin geht dein Freund?', qa: 'إلى أين يذهب صديقك؟', a: 'Er geht in die Universität.', aa: 'هو ذاهب إلى الجامعة.' }] },
  { id: 14, categoryNum: 1, categoryBadgeNum: 14, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Post', isPlural: false, german: 'in die Post', pronunciation: 'إن دي بوست', arabic: 'إلى مكتب البريد', speakText: 'in die Post', sentence: { german: 'Ich gehe in die Post.', arabic: 'أنا أذهب إلى مكتب البريد.', speakText: 'Ich gehe in die Post.' }, questions: [{ q: 'Wohin bringst du den Brief?', qa: 'إلى أين تأخذ الخطاب؟', a: 'Ich bringe den Brief in die Post.', aa: 'أنا آخذ الخطاب إلى مكتب البريد.' }] },
  { id: 15, categoryNum: 1, categoryBadgeNum: 15, categoryTitle: 'كلمات auf die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Insel', isPlural: false, german: 'auf die Insel', pronunciation: 'آوف دي إنزل', arabic: 'إلى الجزيرة', speakText: 'auf die Insel', sentence: { german: 'Ich fahre auf die Insel.', arabic: 'أنا ذاهب إلى الجزيرة.', speakText: 'Ich fahre auf die Insel.' }, questions: [{ q: 'Wohin fahrt ihr mit dem Boot?', qa: 'إلى أين تذهبون بالقارب؟', a: 'Wir fahren auf die Insel.', aa: 'نحن نذهب إلى الجزيرة.' }] },
  { id: 16, categoryNum: 1, categoryBadgeNum: 16, categoryTitle: 'كلمات zur', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Haltestelle', isPlural: false, german: 'zur Haltestelle', pronunciation: 'تسور هالته شتيله', arabic: 'إلى محطة التوقف', speakText: 'zur Haltestelle', sentence: { german: 'Ich gehe zur Haltestelle.', arabic: 'أنا ذاهب إلى محطة التوقف.', speakText: 'Ich gehe zur Haltestelle.' }, questions: [{ q: 'Wohin läufst du jetzt?', qa: 'إلى أين تركض الآن؟', a: 'Ich laufe jetzt zur Haltestelle.', aa: 'أنا ذاهب إلى محطة التوقف الآن.' }] },
  { id: 17, categoryNum: 1, categoryBadgeNum: 17, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Oper', isPlural: false, german: 'in die Oper', pronunciation: 'إن دي أوبر', arabic: 'إلى الأوبرا', speakText: 'in die Oper', sentence: { german: 'Wir gehen heute Abend in die Oper.', arabic: 'نحن نذهب إلى الأوبرا الليلة.', speakText: 'Wir gehen heute Abend in die Oper.' }, questions: [{ q: 'Wohin geht ihr heute Abend?', qa: 'إلى أين تذهبون الليلة؟', a: 'Wir gehen in die Oper.', aa: 'نحن نذهب إلى الأوبرا.' }] },
  { id: 18, categoryNum: 1, categoryBadgeNum: 18, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bäckerei', isPlural: false, german: 'in die Bäckerei', pronunciation: 'إن دي بيكراي', arabic: 'إلى المخبز', speakText: 'in die Bäckerei', sentence: { german: 'Ich gehe morgens in die Bäckerei.', arabic: 'أذهب إلى المخبز صباحاً.', speakText: 'Ich gehe morgens in die Bäckerei.' }, questions: [{ q: 'Wohin gehst du für Brötchen?', qa: 'إلى أين تذهب لشراء الخبز الصغير؟', a: 'Ich gehe in die Bäckerei.', aa: 'أذهب إلى المخبز.' }] },
  { id: 19, categoryNum: 1, categoryBadgeNum: 19, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Mensa', isPlural: false, german: 'in die Mensa', pronunciation: 'إن دي مينزا', arabic: 'إلى مطعم الجامعة', speakText: 'in die Mensa', sentence: { german: 'Die Studenten gehen mittags in die Mensa.', arabic: 'يذهب الطلاب إلى مطعم الجامعة وقت الظهر.', speakText: 'Die Studenten gehen mittags in die Mensa.' }, questions: [{ q: 'Wohin esst ihr zu Mittag?', qa: 'إلى أين تذهبون لتناول الغداء؟', a: 'Wir gehen in die Mensa.', aa: 'نذهب إلى مطعم الجامعة.' }] },
  { id: 20, categoryNum: 1, categoryBadgeNum: 20, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Sporthalle', isPlural: false, german: 'in die Sporthalle', pronunciation: 'إن دي شبورت هاله', arabic: 'إلى الصالة الرياضية', speakText: 'in die Sporthalle', sentence: { german: 'Nach der Schule gehen wir in die Sporthalle.', arabic: 'بعد المدرسة نذهب إلى الصالة الرياضية.', speakText: 'Nach der Schule gehen wir in die Sporthalle.' }, questions: [{ q: 'Wohin geht ihr zum Training?', qa: 'إلى أين تذهبون للتدريب؟', a: 'Wir gehen in die Sporthalle.', aa: 'نذهب إلى الصالة الرياضية.' }] },
  { id: 21, categoryNum: 1, categoryBadgeNum: 21, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Ferien', isPlural: true, german: 'in die Ferien', pronunciation: 'إن دي فيرين', arabic: 'إلى العطلة المدرسية', speakText: 'in die Ferien', sentence: { german: 'Im Juli fahren wir in die Ferien.', arabic: 'في يوليو نسافر في العطلة المدرسية.', speakText: 'Im Juli fahren wir in die Ferien.' }, questions: [{ q: 'Wohin fahrt ihr im Sommer?', qa: 'إلى أين تسافرون في الصيف؟', a: 'Wir fahren in die Ferien.', aa: 'نسافر في العطلة.' }] },
  { id: 22, categoryNum: 1, categoryBadgeNum: 22, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Niederlande', isPlural: true, german: 'in die Niederlande', pronunciation: 'إن دي نيدرلنده', arabic: 'إلى هولندا', speakText: 'in die Niederlande', sentence: { german: 'Mein Kollege fliegt geschäftlich in die Niederlande.', arabic: 'زميلي يسافر إلى هولندا في رحلة عمل.', speakText: 'Mein Kollege fliegt geschäftlich in die Niederlande.' }, questions: [{ q: 'Wohin fliegt dein Kollege?', qa: 'إلى أين يسافر زميلك؟', a: 'Er fliegt in die Niederlande.', aa: 'يسافر إلى هولندا.' }] },
  { id: 23, categoryNum: 1, categoryBadgeNum: 23, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Disco', isPlural: false, german: 'in die Disco', pronunciation: 'إن دي ديسكو', arabic: 'إلى الديسكو', speakText: 'in die Disco', sentence: { german: 'Ich gehe gern in die Disco.', arabic: 'أحب الذهاب إلى الديسكو.', speakText: 'Ich gehe gern in die Disco.' }, questions: [{ q: 'Wohin geht ihr am Wochenende?', qa: 'إلى أين تذهبون في عطلة نهاية الأسبوع؟', a: 'Wir gehen am Wochenende in die Disco.', aa: 'نحن نذهب إلى الديسكو في عطلة نهاية الأسبوع.' }] },
  { id: 24, categoryNum: 1, categoryBadgeNum: 24, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Garage', isPlural: false, german: 'in die Garage', pronunciation: 'إن دي غاراج', arabic: 'إلى الجراج', speakText: 'in die Garage', sentence: { german: 'Ich fahre das Auto in die Garage.', arabic: 'أدخل السيارة إلى الجراج.', speakText: 'Ich fahre das Auto in die Garage.' }, questions: [{ q: 'Wohin stellst du das Auto?', qa: 'إلى أين تضع السيارة؟', a: 'Ich stelle es in die Garage.', aa: 'أضعها في الجراج.' }] },
  { id: 25, categoryNum: 1, categoryBadgeNum: 25, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Metzgerei', isPlural: false, german: 'in die Metzgerei', pronunciation: 'إن دي ميتسغراي', arabic: 'إلى الجزارة', speakText: 'in die Metzgerei', sentence: { german: 'Mein Vater geht für Fleisch in die Metzgerei.', arabic: 'والدي يذهب إلى الجزارة لشراء اللحم.', speakText: 'Mein Vater geht für Fleisch in die Metzgerei.' }, questions: [{ q: 'Wohin geht dein Vater?', qa: 'إلى أين يذهب والدك؟', a: 'Er geht in die Metzgerei.', aa: 'يذهب إلى الجزارة.' }] },
  { id: 26, categoryNum: 1, categoryBadgeNum: 26, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Wäscherei', isPlural: false, german: 'in die Wäscherei', pronunciation: 'إن دي فيشراي', arabic: 'إلى المغسلة', speakText: 'in die Wäscherei', sentence: { german: 'Ich bringe den Mantel in die Wäscherei.', arabic: 'أذهب بالمعطف إلى المغسلة.', speakText: 'Ich bringe den Mantel in die Wäscherei.' }, questions: [{ q: 'Wohin bringst du den Mantel?', qa: 'إلى أين تأخذ المعطف؟', a: 'Ich bringe ihn in die Wäscherei.', aa: 'أذهب به إلى المغسلة.' }] },
  { id: 27, categoryNum: 1, categoryBadgeNum: 27, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Pause', isPlural: false, german: 'in die Pause', pronunciation: 'إن دي باوزه', arabic: 'إلى الاستراحة', speakText: 'in die Pause', sentence: { german: 'Um zwölf Uhr gehen wir in die Pause.', arabic: 'في الثانية عشرة نخرج إلى الاستراحة.', speakText: 'Um zwölf Uhr gehen wir in die Pause.' }, questions: [{ q: 'Wohin gehen die Kollegen?', qa: 'إلى أين يذهب الزملاء؟', a: 'Sie gehen in die Pause.', aa: 'يذهبون إلى الاستراحة.' }] },
  { id: 28, categoryNum: 1, categoryBadgeNum: 28, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Kantine', isPlural: false, german: 'in die Kantine', pronunciation: 'إن دي كانتينه', arabic: 'إلى كافيتيريا العمل', speakText: 'in die Kantine', sentence: { german: 'In der Mittagspause gehe ich in die Kantine.', arabic: 'في استراحة الغداء أذهب إلى كافيتيريا العمل.', speakText: 'In der Mittagspause gehe ich in die Kantine.' }, questions: [{ q: 'Wohin gehst du in der Pause?', qa: 'إلى أين تذهب في الاستراحة؟', a: 'Ich gehe in die Kantine.', aa: 'أذهب إلى كافيتيريا العمل.' }] },
  { id: 29, categoryNum: 1, categoryBadgeNum: 29, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Wüste', isPlural: false, german: 'in die Wüste', pronunciation: 'إن دي فيوستّه', arabic: 'إلى الصحراء', speakText: 'in die Wüste', sentence: { german: 'Wir machen einen Ausflug in die Wüste.', arabic: 'نقوم برحلة إلى الصحراء.', speakText: 'Wir machen einen Ausflug in die Wüste.' }, questions: [{ q: 'Wohin fahrt ihr mit dem Jeep?', qa: 'إلى أين تذهبون بسيارة الجيب؟', a: 'Wir fahren in die Wüste.', aa: 'نذهب إلى الصحراء.' }] },
  { id: 30, categoryNum: 1, categoryBadgeNum: 30, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Ausstellung', isPlural: false, german: 'in die Ausstellung', pronunciation: 'إن دي أوس شتيلونغ', arabic: 'إلى المعرض', speakText: 'in die Ausstellung', sentence: { german: 'Am Sonntag gehen wir in die Ausstellung.', arabic: 'يوم الأحد نذهب إلى المعرض.', speakText: 'Am Sonntag gehen wir in die Ausstellung.' }, questions: [{ q: 'Wohin geht ihr am Sonntag?', qa: 'إلى أين تذهبون يوم الأحد؟', a: 'Wir gehen in die Ausstellung.', aa: 'نذهب إلى المعرض.' }] }
].map((item, index) => ({ ...item, id: index + 1 }));


export default function GermanWohinInDiePage() {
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

  const renderCategoryGermanWord = (wordStr, isPlural = false) => {
    const parts = wordStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'die') {
      const articleColor = isPlural ? '#f97316' : '#ec4899';
      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 900 }}>{parts[0]}</span>{' '}
          <span>{parts.slice(1).join(' ')}</span>
        </span>
      );
    }
    return renderColoredGermanWord(wordStr);
  };

  const renderColoredSubtitle = (subtitle) => {
    const marker = 'die';
    const idx = subtitle.indexOf(marker);
    if (idx === -1) return subtitle;

    return (
      <span>
        {subtitle.slice(0, idx)}
        <span style={{ color: '#ec4899', fontWeight: 900 }}>{marker}</span>
        {subtitle.slice(idx + marker.length)}
      </span>
    );
  };

  const filteredData = wohinInData.filter(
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

      <h1 className="page-title">Wohin و in die</h1>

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
                      {renderCategoryGermanWord(item.categoryGermanWord, item.isPlural)}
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