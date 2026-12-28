import React, { useState } from 'react';

// قائمة بيانات Wohin + ins: كل كلمة ومعاها جملتها وأسئلتها في نفس السطر
const wohinInsData = [
  // القسم 1: كلمات ins
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Restaurant', german: 'ins Restaurant', pronunciation: 'إنس ريستورانت', arabic: 'إلى المطعم', speakText: 'ins Restaurant', sentence: { german: 'Wir gehen heute Abend ins Restaurant.', arabic: 'نحن نذهب إلى المطعم هذا المساء.', speakText: 'Wir gehen heute Abend ins Restaurant.' }, questions: [{ q: 'Wohin gehen wir heute Abend?', qa: 'إلى أين نذهب هذا المساء؟', a: 'Wir gehen heute Abend ins Restaurant.', aa: 'نحن نذهب إلى المطعم هذا المساء.' }, { q: 'Wohin fährt dein Vater?', qa: 'إلى أين يذهب والدك؟', a: 'Mein Vater fährt ins Restaurant.', aa: 'والدي يذهب إلى المطعم.' }] },
  { id: 2, categoryNum: 1, categoryBadgeNum: 2, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Krankenhaus', german: 'ins Krankenhaus', pronunciation: 'إنس كرانكن هاوس', arabic: 'إلى المستشفى', speakText: 'ins Krankenhaus', sentence: { german: 'Der Krankenwagen bringt ihn ins Krankenhaus.', arabic: 'سيارة الإسعاف تنقله إلى المستشفى.', speakText: 'Der Krankenwagen bringt ihn ins Krankenhaus.' }, questions: [{ q: 'Wohin bringt der Krankenwagen ihn?', qa: 'إلى أين تنقله سيارة الإسعاف؟', a: 'Der Krankenwagen bringt ihn ins Krankenhaus.', aa: 'سيارة الإسعاف تنقله إلى المستشفى.' }, { q: 'Wohin musst du jetzt gehen?', qa: 'إلى أين يجب أن تذهب الآن؟', a: 'Ich muss jetzt ins Krankenhaus gehen.', aa: 'أنا يجب أن أذهب إلى المستشفى الآن.' }] },
  { id: 3, categoryNum: 1, categoryBadgeNum: 3, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Haus', german: 'ins Haus', pronunciation: 'إنس هاوس', arabic: 'إلى المنزل / البيت', speakText: 'ins Haus', sentence: { german: 'Ich gehe mit dem Schlüssel ins Haus.', arabic: 'أنا أدخل إلى المنزل بالمفتاح.', speakText: 'Ich gehe mit dem Schlüssel ins Haus.' }, questions: [{ q: 'Wohin gehst du mit dem Schlüssel?', qa: 'إلى أين تذهب بالمفتاح؟', a: 'Ich gehe mit dem Schlüssel ins Haus.', aa: 'أنا أدخل إلى المنزل بالمفتاح.' }, { q: 'Wohin laufen die Kinder?', qa: 'إلى أين يركض الأطفال؟', a: 'Die Kinder laufen ins Haus.', aa: 'الأطفال يركضون إلى المنزل.' }] },
  { id: 4, categoryNum: 1, categoryBadgeNum: 4, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Kino', german: 'ins Kino', pronunciation: 'إنس كينو', arabic: 'إلى السينما', speakText: 'ins Kino', sentence: { german: 'Ich gehe am Wochenende ins Kino.', arabic: 'أنا أذهب إلى السينما في عطلة نهاية الأسبوع.', speakText: 'Ich gehe am Wochenende ins Kino.' }, questions: [{ q: 'Wohin gehst du am Wochenende?', qa: 'إلى أين تذهب في عطلة نهاية الأسبوع؟', a: 'Ich gehe am Wochenende ins Kino.', aa: 'أنا أذهب إلى السينما في عطلة نهاية الأسبوع.' }, { q: 'Wohin fahrt ihr heute?', qa: 'إلى أين تذهبون اليوم؟', a: 'Wir fahren heute ins Kino.', aa: 'نحن نذهب إلى السينما اليوم.' }] },
  { id: 5, categoryNum: 1, categoryBadgeNum: 5, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Wasser', german: 'ins Wasser', pronunciation: 'إنس فاسر', arabic: 'إلى الماء', speakText: 'ins Wasser', sentence: { german: 'Das Kind springt ins Wasser.', arabic: 'الطفل يقفز إلى الماء.', speakText: 'Das Kind springt ins Wasser.' }, questions: [{ q: 'Wohin springt das Kind?', qa: 'إلى أين يقفز الطفل؟', a: 'Das Kind springt ins Wasser.', aa: 'الطفل يقفز إلى الماء.' }, { q: 'Wohin wirfst du den Ball?', qa: 'إلى أين ترمي الكرة؟', a: 'Ich werfe den Ball ins Wasser.', aa: 'أنا أرمي الكرة إلى الماء.' }] },
  { id: 6, categoryNum: 1, categoryBadgeNum: 6, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bad', german: 'ins Bad', pronunciation: 'إنس باد', arabic: 'إلى الحمام', speakText: 'ins Bad', sentence: { german: 'Ich gehe jetzt ins Bad.', arabic: 'أنا ذاهب إلى الحمام الآن.', speakText: 'Ich gehe jetzt ins Bad.' }, questions: [{ q: 'Wohin gehst du jetzt?', qa: 'إلى أين تذهب الآن؟', a: 'Ich gehe jetzt ins Bad.', aa: 'أنا ذاهب إلى الحمام الآن.' }, { q: 'Wohin legst du das Handtuch?', qa: 'إلى أين تضع المنشفة؟', a: 'Ich lege das Handtuch ins Bad.', aa: 'أنا أضع المنشفة في الحمام.' }] },
  { id: 7, categoryNum: 1, categoryBadgeNum: 7, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Auto', german: 'ins Auto', pronunciation: 'إنس آوتو', arabic: 'إلى السيارة', speakText: 'ins Auto', sentence: { german: 'Ich steige ins Auto ein.', arabic: 'أنا أركب السيارة.', speakText: 'Ich steige ins Auto ein.' }, questions: [{ q: 'Wohin steigst du ein?', qa: 'إلى أين تركب؟', a: 'Ich steige ins Auto ein.', aa: 'أنا أركب السيارة.' }, { q: 'Wohin packst du die Tasche?', qa: 'إلى أين تضع الحقيبة؟', a: 'Ich packe die Tasche ins Auto.', aa: 'أنا أضع الحقيبة في السيارة.' }] },
  { id: 8, categoryNum: 1, categoryBadgeNum: 8, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bett', german: 'ins Bett', pronunciation: 'إنس بت', arabic: 'إلى السرير', speakText: 'ins Bett', sentence: { german: 'Ich gehe so spät ins Bett.', arabic: 'أنا أذهب إلى السرير في هذا الوقت المتأخر.', speakText: 'Ich gehe so spät ins Bett.' }, questions: [{ q: 'Wohin gehst du so spät?', qa: 'إلى أين تذهب في هذا الوقت المتأخر؟', a: 'Ich gehe so spät ins Bett.', aa: 'أنا أذهب إلى السرير في هذا الوقت المتأخر.' }, { q: 'Wohin bringst du das Baby?', qa: 'إلى أين تأخذ الطفل الرضيع؟', a: 'Ich bringe das Baby ins Bett.', aa: 'أنا آخذ الطفل الرضيع إلى السرير.' }] },
  { id: 9, categoryNum: 1, categoryBadgeNum: 9, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Ausland', german: 'ins Ausland', pronunciation: 'إنس آوسلاند', arabic: 'إلى الخارج (خارج البلاد)', speakText: 'ins Ausland', sentence: { german: 'Ich fliege im Urlaub ins Ausland.', arabic: 'أنا أسافر بالطائرة إلى الخارج في الإجازة.', speakText: 'Ich fliege im Urlaub ins Ausland.' }, questions: [{ q: 'Wohin fliegst du im Urlaub?', qa: 'إلى أين تسافر بالطائرة في الإجازة؟', a: 'Ich fliege im Urlaub ins Ausland.', aa: 'أنا أسافر بالطائرة إلى الخارج في الإجازة.' }, { q: 'Wohin reist er für das Studium?', qa: 'إلى أين يسافر للدراسة؟', a: 'Er reist für das Studium ins Ausland.', aa: 'هو يسافر إلى الخارج للدراسة.' }] },
  // كلمات إضافية أداتها das مع ins
  { id: 10, categoryNum: 1, categoryBadgeNum: 10, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Büro', german: 'ins Büro', pronunciation: 'إنس بورو', arabic: 'إلى المكتب', speakText: 'ins Büro', sentence: { german: 'Ich gehe jetzt ins Büro.', arabic: 'أنا ذاهب إلى المكتب الآن.', speakText: 'Ich gehe jetzt ins Büro.' }, questions: [{ q: 'Wohin gehst du jetzt?', qa: 'إلى أين تذهب الآن؟', a: 'Ich gehe jetzt ins Büro.', aa: 'أنا ذاهب إلى المكتب الآن.' }] },
  { id: 11, categoryNum: 1, categoryBadgeNum: 11, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Hotel', german: 'ins Hotel', pronunciation: 'إنس هوتيل', arabic: 'إلى الفندق', speakText: 'ins Hotel', sentence: { german: 'Wir fahren nach der Reise ins Hotel.', arabic: 'نحن نذهب إلى الفندق بعد الرحلة.', speakText: 'Wir fahren nach der Reise ins Hotel.' }, questions: [{ q: 'Wohin fahrt ihr nach der Reise?', qa: 'إلى أين تذهبون بعد الرحلة؟', a: 'Wir fahren nach der Reise ins Hotel.', aa: 'نحن نذهب إلى الفندق بعد الرحلة.' }] },
  { id: 12, categoryNum: 1, categoryBadgeNum: 12, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Theater', german: 'ins Theater', pronunciation: 'إنس تياتر', arabic: 'إلى المسرح', speakText: 'ins Theater', sentence: { german: 'Wir gehen am Donnerstag ins Theater.', arabic: 'نحن نذهب إلى المسرح يوم الخميس.', speakText: 'Wir gehen am Donnerstag ins Theater.' }, questions: [{ q: 'Wohin geht ihr am Donnerstag?', qa: 'إلى أين تذهبون يوم الخميس؟', a: 'Wir gehen am Donnerstag ins Theater.', aa: 'نحن نذهب إلى المسرح يوم الخميس.' }] },
  { id: 13, categoryNum: 1, categoryBadgeNum: 13, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Schwimmbad', german: 'ins Schwimmbad', pronunciation: 'إنس شفيم باد', arabic: 'إلى المسبح', speakText: 'ins Schwimmbad', sentence: { german: 'Ich gehe im Sommer ins Schwimmbad.', arabic: 'أنا أذهب إلى المسبح في الصيف.', speakText: 'Ich gehe im Sommer ins Schwimmbad.' }, questions: [{ q: 'Wohin gehst du im Sommer?', qa: 'إلى أين تذهب في الصيف؟', a: 'Ich gehe im Sommer ins Schwimmbad.', aa: 'أنا أذهب إلى المسبح في الصيف.' }] },
  { id: 14, categoryNum: 1, categoryBadgeNum: 14, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Zimmer', german: 'ins Zimmer', pronunciation: 'إنس تسيمر', arabic: 'إلى الغرفة', speakText: 'ins Zimmer', sentence: { german: 'Ich gehe mit dem Buch ins Zimmer.', arabic: 'أنا ذاهب إلى الغرفة بالكتاب.', speakText: 'Ich gehe mit dem Buch ins Zimmer.' }, questions: [{ q: 'Wohin gehst du mit dem Buch?', qa: 'إلى أين تذهب بالكتاب؟', a: 'Ich gehe mit dem Buch ins Zimmer.', aa: 'أنا ذاهب إلى الغرفة بالكتاب.' }] },
  // تكملة الكلمات حتى 30
  { id: 15, categoryNum: 1, categoryBadgeNum: 15, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Museum', german: 'ins Museum', pronunciation: 'إنس موزيوم', arabic: 'إلى المتحف', speakText: 'ins Museum', sentence: { german: 'Am Samstag gehen wir ins Museum.', arabic: 'يوم السبت نذهب إلى المتحف.', speakText: 'Am Samstag gehen wir ins Museum.' }, questions: [{ q: 'Wohin geht ihr am Samstag?', qa: 'إلى أين تذهبون يوم السبت؟', a: 'Wir gehen ins Museum.', aa: 'نذهب إلى المتحف.' }] },
  { id: 16, categoryNum: 1, categoryBadgeNum: 16, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Café', german: 'ins Café', pronunciation: 'إنس كافيه', arabic: 'إلى المقهى', speakText: 'ins Café', sentence: { german: 'Nach der Arbeit gehe ich ins Café.', arabic: 'بعد العمل أذهب إلى المقهى.', speakText: 'Nach der Arbeit gehe ich ins Café.' }, questions: [{ q: 'Wohin gehst du nach der Arbeit?', qa: 'إلى أين تذهب بعد العمل؟', a: 'Ich gehe ins Café.', aa: 'أذهب إلى المقهى.' }] },
  { id: 17, categoryNum: 1, categoryBadgeNum: 17, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Geschäft', german: 'ins Geschäft', pronunciation: 'إنس غيشيفت', arabic: 'إلى المتجر / المحل', speakText: 'ins Geschäft', sentence: { german: 'Ich gehe kurz ins Geschäft.', arabic: 'أدخل المتجر لفترة قصيرة.', speakText: 'Ich gehe kurz ins Geschäft.' }, questions: [{ q: 'Wohin gehst du jetzt?', qa: 'إلى أين تذهب الآن؟', a: 'Ich gehe ins Geschäft.', aa: 'أذهب إلى المتجر.' }] },
  { id: 18, categoryNum: 1, categoryBadgeNum: 18, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Stadion', german: 'ins Stadion', pronunciation: 'إنس شتاديون', arabic: 'إلى الاستاد', speakText: 'ins Stadion', sentence: { german: 'Am Freitag fahren wir ins Stadion.', arabic: 'يوم الجمعة نذهب إلى الاستاد.', speakText: 'Am Freitag fahren wir ins Stadion.' }, questions: [{ q: 'Wohin fahrt ihr für das Spiel?', qa: 'إلى أين تذهبون للمباراة؟', a: 'Wir fahren ins Stadion.', aa: 'نذهب إلى الاستاد.' }] },
  { id: 19, categoryNum: 1, categoryBadgeNum: 19, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Konzert', german: 'ins Konzert', pronunciation: 'إنس كونتسيرت', arabic: 'إلى الحفل الموسيقي', speakText: 'ins Konzert', sentence: { german: 'Wir gehen heute Abend ins Konzert.', arabic: 'نحن نذهب إلى الحفل الموسيقي الليلة.', speakText: 'Wir gehen heute Abend ins Konzert.' }, questions: [{ q: 'Wohin geht ihr heute Abend?', qa: 'إلى أين تذهبون الليلة؟', a: 'Wir gehen ins Konzert.', aa: 'نذهب إلى الحفل الموسيقي.' }] },
  { id: 20, categoryNum: 1, categoryBadgeNum: 20, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Fitnessstudio', german: 'ins Fitnessstudio', pronunciation: 'إنس فيتنس شتوديو', arabic: 'إلى الجيم / النادي الرياضي', speakText: 'ins Fitnessstudio', sentence: { german: 'Ich gehe dreimal pro Woche ins Fitnessstudio.', arabic: 'أذهب إلى الجيم ثلاث مرات في الأسبوع.', speakText: 'Ich gehe dreimal pro Woche ins Fitnessstudio.' }, questions: [{ q: 'Wohin gehst du nach dem Kurs?', qa: 'إلى أين تذهب بعد الكورس؟', a: 'Ich gehe ins Fitnessstudio.', aa: 'أذهب إلى الجيم.' }] },
  { id: 21, categoryNum: 1, categoryBadgeNum: 21, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Rathaus', german: 'ins Rathaus', pronunciation: 'إنس رات هاوس', arabic: 'إلى مبنى البلدية', speakText: 'ins Rathaus', sentence: { german: 'Morgen muss ich ins Rathaus.', arabic: 'غداً يجب أن أذهب إلى مبنى البلدية.', speakText: 'Morgen muss ich ins Rathaus.' }, questions: [{ q: 'Wohin gehst du morgen?', qa: 'إلى أين تذهب غداً؟', a: 'Ich gehe ins Rathaus.', aa: 'أذهب إلى مبنى البلدية.' }] },
  { id: 22, categoryNum: 1, categoryBadgeNum: 22, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Kaufhaus', german: 'ins Kaufhaus', pronunciation: 'إنس كاوف هاوس', arabic: 'إلى مركز التسوق الكبير', speakText: 'ins Kaufhaus', sentence: { german: 'Meine Mutter geht ins Kaufhaus.', arabic: 'والدتي تذهب إلى مركز التسوق.', speakText: 'Meine Mutter geht ins Kaufhaus.' }, questions: [{ q: 'Wohin geht deine Mutter?', qa: 'إلى أين تذهب والدتك؟', a: 'Sie geht ins Kaufhaus.', aa: 'تذهب إلى مركز التسوق.' }] },
  { id: 23, categoryNum: 1, categoryBadgeNum: 23, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Wohnzimmer', german: 'ins Wohnzimmer', pronunciation: 'إنس فون تسيمر', arabic: 'إلى غرفة المعيشة', speakText: 'ins Wohnzimmer', sentence: { german: 'Wir gehen jetzt ins Wohnzimmer.', arabic: 'ندخل الآن إلى غرفة المعيشة.', speakText: 'Wir gehen jetzt ins Wohnzimmer.' }, questions: [{ q: 'Wohin gehen die Gäste?', qa: 'إلى أين يذهب الضيوف؟', a: 'Sie gehen ins Wohnzimmer.', aa: 'يذهبون إلى غرفة المعيشة.' }] },
  { id: 24, categoryNum: 1, categoryBadgeNum: 24, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Schlafzimmer', german: 'ins Schlafzimmer', pronunciation: 'إنس شلاف تسيمر', arabic: 'إلى غرفة النوم', speakText: 'ins Schlafzimmer', sentence: { german: 'Ich bringe das Kissen ins Schlafzimmer.', arabic: 'آخذ الوسادة إلى غرفة النوم.', speakText: 'Ich bringe das Kissen ins Schlafzimmer.' }, questions: [{ q: 'Wohin bringst du das Kissen?', qa: 'إلى أين تأخذ الوسادة؟', a: 'Ich bringe es ins Schlafzimmer.', aa: 'آخذها إلى غرفة النوم.' }] },
  { id: 25, categoryNum: 1, categoryBadgeNum: 25, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Kinderzimmer', german: 'ins Kinderzimmer', pronunciation: 'إنس كيندر تسيمر', arabic: 'إلى غرفة الأطفال', speakText: 'ins Kinderzimmer', sentence: { german: 'Die Kinder laufen ins Kinderzimmer.', arabic: 'يركض الأطفال إلى غرفة الأطفال.', speakText: 'Die Kinder laufen ins Kinderzimmer.' }, questions: [{ q: 'Wohin laufen die Kinder?', qa: 'إلى أين يركض الأطفال؟', a: 'Sie laufen ins Kinderzimmer.', aa: 'يركضون إلى غرفة الأطفال.' }] },
  { id: 26, categoryNum: 1, categoryBadgeNum: 26, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Arbeitszimmer', german: 'ins Arbeitszimmer', pronunciation: 'إنس أربايتس تسيمر', arabic: 'إلى غرفة المكتب المنزلية', speakText: 'ins Arbeitszimmer', sentence: { german: 'Mein Vater geht ins Arbeitszimmer.', arabic: 'والدي يدخل إلى غرفة المكتب.', speakText: 'Mein Vater geht ins Arbeitszimmer.' }, questions: [{ q: 'Wohin geht dein Vater?', qa: 'إلى أين يذهب والدك؟', a: 'Er geht ins Arbeitszimmer.', aa: 'يذهب إلى غرفة المكتب.' }] },
  { id: 27, categoryNum: 1, categoryBadgeNum: 27, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Erdgeschoss', german: 'ins Erdgeschoss', pronunciation: 'إنس إيرد غيشوس', arabic: 'إلى الطابق الأرضي', speakText: 'ins Erdgeschoss', sentence: { german: 'Wir fahren mit dem Aufzug ins Erdgeschoss.', arabic: 'ننزل بالمصعد إلى الطابق الأرضي.', speakText: 'Wir fahren mit dem Aufzug ins Erdgeschoss.' }, questions: [{ q: 'Wohin fahrt ihr?', qa: 'إلى أين تنزلون؟', a: 'Wir fahren ins Erdgeschoss.', aa: 'ننزل إلى الطابق الأرضي.' }] },
  { id: 28, categoryNum: 1, categoryBadgeNum: 28, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Obergeschoss', german: 'ins Obergeschoss', pronunciation: 'إنس أوبر غيشوس', arabic: 'إلى الطابق العلوي', speakText: 'ins Obergeschoss', sentence: { german: 'Die Gäste gehen ins Obergeschoss.', arabic: 'يصعد الضيوف إلى الطابق العلوي.', speakText: 'Die Gäste gehen ins Obergeschoss.' }, questions: [{ q: 'Wohin gehen die Gäste?', qa: 'إلى أين يذهب الضيوف؟', a: 'Sie gehen ins Obergeschoss.', aa: 'يذهبون إلى الطابق العلوي.' }] },
  { id: 29, categoryNum: 1, categoryBadgeNum: 29, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Dorf', german: 'ins Dorf', pronunciation: 'إنس دورف', arabic: 'إلى القرية', speakText: 'ins Dorf', sentence: { german: 'Am Wochenende fahren wir ins Dorf.', arabic: 'في عطلة نهاية الأسبوع نذهب إلى القرية.', speakText: 'Am Wochenende fahren wir ins Dorf.' }, questions: [{ q: 'Wohin fahrt ihr am Wochenende?', qa: 'إلى أين تذهبون في عطلة نهاية الأسبوع؟', a: 'Wir fahren ins Dorf.', aa: 'نذهب إلى القرية.' }] },
  { id: 30, categoryNum: 1, categoryBadgeNum: 30, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Zentrum', german: 'ins Zentrum', pronunciation: 'إنس تسينتروم', arabic: 'إلى وسط المدينة', speakText: 'ins Zentrum', sentence: { german: 'Ich fahre mit der Bahn ins Zentrum.', arabic: 'أذهب بالقطار إلى وسط المدينة.', speakText: 'Ich fahre mit der Bahn ins Zentrum.' }, questions: [{ q: 'Wohin fährst du mit der Bahn?', qa: 'إلى أين تذهب بالقطار؟', a: 'Ich fahre ins Zentrum.', aa: 'أذهب إلى وسط المدينة.' }] }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanWohinInsPage() {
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
    const marker = 'das';
    const idx = subtitle.indexOf(marker);
    if (idx === -1) return subtitle;

    return (
      <span>
        {subtitle.slice(0, idx)}
        <span style={{ color: '#22c55e', fontWeight: 900 }}>{marker}</span>
        {subtitle.slice(idx + marker.length)}
      </span>
    );
  };

  const filteredData = wohinInsData.filter(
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

      <h1 className="page-title">Wohin و ins</h1>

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