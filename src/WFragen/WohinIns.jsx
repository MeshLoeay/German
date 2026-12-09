import React, { useState } from 'react';

// قائمة بيانات Wohin + ins: الكلمات أولاً، ثم "أنا ذاهب إلى / أنا أذهب إلى"، ثم الأسئلة بـ Wohin، ثم لكل كلمة جملها وأسئلتها على ins
const wohinInsData = [
  // القسم 1: كلمات ins
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Restaurant', german: 'ins Restaurant', pronunciation: 'إنس ريستورانت', arabic: 'إلى المطعم', speakText: 'ins Restaurant' },
  { id: 2, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Krankenhaus', german: 'ins Krankenhaus', pronunciation: 'إنس كرانكن هاوس', arabic: 'إلى المستشفى', speakText: 'ins Krankenhaus' },
  { id: 3, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Haus', german: 'ins Haus', pronunciation: 'إنس هاوس', arabic: 'إلى المنزل / البيت', speakText: 'ins Haus' },
  { id: 4, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Kino', german: 'ins Kino', pronunciation: 'إنس كينو', arabic: 'إلى السينما', speakText: 'ins Kino' },
  { id: 5, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Wasser', german: 'ins Wasser', pronunciation: 'إنس فاسر', arabic: 'إلى الماء', speakText: 'ins Wasser' },
  { id: 6, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bad', german: 'ins Bad', pronunciation: 'إنس باد', arabic: 'إلى الحمام', speakText: 'ins Bad' },
  { id: 7, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Auto', german: 'ins Auto', pronunciation: 'إنس آوتو', arabic: 'إلى السيارة', speakText: 'ins Auto' },
  { id: 8, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bett', german: 'ins Bett', pronunciation: 'إنس بت', arabic: 'إلى السرير', speakText: 'ins Bett' },
  { id: 9, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Ausland', german: 'ins Ausland', pronunciation: 'إنس آوسلاند', arabic: 'إلى الخارج (خارج البلاد)', speakText: 'ins Ausland' },
  // كلمات إضافية أداتها das مع ins
  { id: 10, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Büro', german: 'ins Büro', pronunciation: 'إنس بورو', arabic: 'إلى المكتب', speakText: 'ins Büro' },
  { id: 11, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Hotel', german: 'ins Hotel', pronunciation: 'إنس هوتيل', arabic: 'إلى الفندق', speakText: 'ins Hotel' },
  { id: 12, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Theater', german: 'ins Theater', pronunciation: 'إنس تياتر', arabic: 'إلى المسرح', speakText: 'ins Theater' },
  { id: 13, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Schwimmbad', german: 'ins Schwimmbad', pronunciation: 'إنس شفيم باد', arabic: 'إلى المسبح', speakText: 'ins Schwimmbad' },
  { id: 14, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات ins', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Zimmer', german: 'ins Zimmer', pronunciation: 'إنس تسيمر', arabic: 'إلى الغرفة', speakText: 'ins Zimmer' },

  // القسم 1.5: أنا ذاهب إلى ... / أنا أذهب إلى ... (Ich gehe ins ...)
  { id: 15, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Restaurant', german: 'Ich gehe ins Restaurant.', pronunciation: 'إيش غيه إنس ريستورانت', arabic: 'أنا ذاهب إلى المطعم.', speakText: 'Ich gehe ins Restaurant.' },
  { id: 16, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Krankenhaus', german: 'Ich gehe ins Krankenhaus.', pronunciation: 'إيش غيه إنس كرانكن هاوس', arabic: 'أنا ذاهب إلى المستشفى.', speakText: 'Ich gehe ins Krankenhaus.' },
  { id: 17, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Haus', german: 'Ich gehe ins Haus.', pronunciation: 'إيش غيه إنس هاوس', arabic: 'أنا ذاهب إلى المنزل.', speakText: 'Ich gehe ins Haus.' },
  { id: 18, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Kino', german: 'Ich gehe ins Kino.', pronunciation: 'إيش غيه إنس كينو', arabic: 'أنا ذاهب إلى السينما.', speakText: 'Ich gehe ins Kino.' },
  { id: 19, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Wasser', german: 'Ich gehe ins Wasser.', pronunciation: 'إيش غيه إنس فاسر', arabic: 'أنا أذهب إلى الماء.', speakText: 'Ich gehe ins Wasser.' },
  { id: 20, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bad', german: 'Ich gehe ins Bad.', pronunciation: 'إيش غيه إنس باد', arabic: 'أنا ذاهب إلى الحمام.', speakText: 'Ich gehe ins Bad.' },
  { id: 21, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Auto', german: 'Ich gehe ins Auto.', pronunciation: 'إيش غيه إنس آوتو', arabic: 'أنا أذهب إلى السيارة.', speakText: 'Ich gehe ins Auto.' },
  { id: 22, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bett', german: 'Ich gehe ins Bett.', pronunciation: 'إيش غيه إنس بت', arabic: 'أنا أذهب إلى السرير.', speakText: 'Ich gehe ins Bett.' },
  { id: 23, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Ausland', german: 'Ich gehe ins Ausland.', pronunciation: 'إيش غيه إنس آوسلاند', arabic: 'أنا ذاهب إلى الخارج.', speakText: 'Ich gehe ins Ausland.' },
  { id: 24, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Büro', german: 'Ich gehe ins Büro.', pronunciation: 'إيش غيه إنس بورو', arabic: 'أنا ذاهب إلى المكتب.', speakText: 'Ich gehe ins Büro.' },
  { id: 25, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Hotel', german: 'Ich gehe ins Hotel.', pronunciation: 'إيش غيه إنس هوتيل', arabic: 'أنا ذاهب إلى الفندق.', speakText: 'Ich gehe ins Hotel.' },
  { id: 26, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Theater', german: 'Ich gehe ins Theater.', pronunciation: 'إيش غيه إنس تياتر', arabic: 'أنا ذاهب إلى المسرح.', speakText: 'Ich gehe ins Theater.' },
  { id: 27, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Schwimmbad', german: 'Ich gehe ins Schwimmbad.', pronunciation: 'إيش غيه إنس شفيم باد', arabic: 'أنا ذاهب إلى المسبح.', speakText: 'Ich gehe ins Schwimmbad.' },
  { id: 28, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe ins)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها das', categoryGermanWord: 'das Zimmer', german: 'Ich gehe ins Zimmer.', pronunciation: 'إيش غيه إنس تسيمر', arabic: 'أنا ذاهب إلى الغرفة.', speakText: 'Ich gehe ins Zimmer.' },

  // القسم 2: أسئلة بـ Wohin
  { id: 29, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehst du?', pronunciation: 'فوهين غيست دو', arabic: 'إلى أين تذهب؟', speakText: 'Wohin gehst du?' },
  { id: 30, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin fahrt ihr heute Abend?', pronunciation: 'فوهين فارت إير هويته آبنت', arabic: 'إلى أين تذهبون هذا المساء؟', speakText: 'Wohin fahrt ihr heute Abend?' },
  { id: 31, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin springt er?', pronunciation: 'فوهين شبرينغت إير', arabic: 'إلى أين يقفز هو؟', speakText: 'Wohin springt er?' },
  { id: 32, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin legst du das Buch?', pronunciation: 'فوهين ليغست دو داس بوخ', arabic: 'إلى أين تضع الكتاب؟', speakText: 'Wohin legst du das Buch?' },
  { id: 33, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin fliegst du im Sommer?', pronunciation: 'فوهين فليغست دو إم زومر', arabic: 'إلى أين تسافر بالطائرة في الصيف؟', speakText: 'Wohin fliegst du im Sommer?' },

  // القسم 3: لكل كلمة جملها وأسئلتها على ins
  // 1. ins Restaurant
  { id: 34, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. ins Restaurant — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Restaurant', german: 'Wohin gehen wir heute Abend?', pronunciation: 'فوهين غين فير هويته آبنت', arabic: 'إلى أين نذهب هذا المساء؟', speakText: 'Wohin gehen wir heute Abend?' },
  { id: 35, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. ins Restaurant — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Restaurant', german: 'Wir gehen heute Abend ins Restaurant.', pronunciation: 'فير غين هويته آبنت إنس ريستورانت', arabic: 'نحن نذهب إلى المطعم هذا المساء.', speakText: 'Wir gehen heute Abend ins Restaurant.' },
  { id: 36, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. ins Restaurant — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Restaurant', german: 'Wohin fährt dein Vater?', pronunciation: 'فوهين فيرت داين فاتر', arabic: 'إلى أين يذهب والدك؟', speakText: 'Wohin fährt dein Vater?' },
  { id: 37, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. ins Restaurant — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Restaurant', german: 'Mein Vater fährt ins Restaurant.', pronunciation: 'ماين فاتر فيرت إنس ريستورانت', arabic: 'والدي يذهب إلى المطعم.', speakText: 'Mein Vater fährt ins Restaurant.' },

  // 2. ins Krankenhaus
  { id: 38, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. ins Krankenhaus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Krankenhaus', german: 'Wohin bringt der Krankenwagen ihn?', pronunciation: 'فوهين برينغت در كرانكن فاغن إين', arabic: 'إلى أين تنقله سيارة الإسعاف؟', speakText: 'Wohin bringt der Krankenwagen ihn?' },
  { id: 39, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. ins Krankenhaus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Krankenhaus', german: 'Der Krankenwagen bringt ihn ins Krankenhaus.', pronunciation: 'در كرانكن فاغن برينغت إين إنس كرانكن هاوس', arabic: 'سيارة الإسعاف تنقله إلى المستشفى.', speakText: 'Der Krankenwagen bringt ihn ins Krankenhaus.' },
  { id: 40, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. ins Krankenhaus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Krankenhaus', german: 'Wohin musst du jetzt gehen?', pronunciation: 'فوهين موسست دو يتست غين', arabic: 'إلى أين يجب أن تذهب الآن؟', speakText: 'Wohin musst du jetzt gehen?' },
  { id: 41, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. ins Krankenhaus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Krankenhaus', german: 'Ich muss jetzt ins Krankenhaus gehen.', pronunciation: 'إيش موس يتست إنس كرانكن هاوس غين', arabic: 'أنا يجب أن أذهب إلى المستشفى الآن.', speakText: 'Ich muss jetzt ins Krankenhaus gehen.' },

  // 3. ins Haus
  { id: 42, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. ins Haus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Haus', german: 'Wohin gehst du mit dem Schlüssel?', pronunciation: 'فوهين غيست دو ميت ديم شلوسل', arabic: 'إلى أين تذهب بالمفتاح؟', speakText: 'Wohin gehst du mit dem Schlüssel?' },
  { id: 43, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. ins Haus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Haus', german: 'Ich gehe mit dem Schlüssel ins Haus.', pronunciation: 'إيش غيه ميت ديم شلوسل إنس هاوس', arabic: 'أنا أدخل إلى المنزل بالمفتاح.', speakText: 'Ich gehe mit dem Schlüssel ins Haus.' },
  { id: 44, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. ins Haus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Haus', german: 'Wohin laufen die Kinder?', pronunciation: 'فوهين لاوفن دي كيندر', arabic: 'إلى أين يركض الأطفال؟', speakText: 'Wohin laufen die Kinder?' },
  { id: 45, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. ins Haus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Haus', german: 'Die Kinder laufen ins Haus.', pronunciation: 'دي كيندر لاوفن إنس هاوس', arabic: 'الأطفال يركضون إلى المنزل.', speakText: 'Die Kinder laufen ins Haus.' },

  // 4. ins Kino
  { id: 46, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. ins Kino — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Kino', german: 'Wohin gehst du am Wochenende?', pronunciation: 'فوهين غيست دو أم فوخن إنده', arabic: 'إلى أين تذهب في عطلة نهاية الأسبوع؟', speakText: 'Wohin gehst du am Wochenende?' },
  { id: 47, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. ins Kino — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Kino', german: 'Ich gehe am Wochenende ins Kino.', pronunciation: 'إيش غيه أم فوخن إنده إنس كينو', arabic: 'أنا أذهب إلى السينما في عطلة نهاية الأسبوع.', speakText: 'Ich gehe am Wochenende ins Kino.' },
  { id: 48, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. ins Kino — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Kino', german: 'Wohin fahrt ihr heute?', pronunciation: 'فوهين فارت إير هويته', arabic: 'إلى أين تذهبون اليوم؟', speakText: 'Wohin fahrt ihr heute?' },
  { id: 49, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. ins Kino — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Kino', german: 'Wir fahren heute ins Kino.', pronunciation: 'فير فارن هويته إنس كينو', arabic: 'نحن نذهب إلى السينما اليوم.', speakText: 'Wir fahren heute ins Kino.' },

  // 5. ins Wasser
  { id: 50, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. ins Wasser — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Wasser', german: 'Wohin springt das Kind?', pronunciation: 'فوهين شبرينغت داس كينت', arabic: 'إلى أين يقفز الطفل؟', speakText: 'Wohin springt das Kind?' },
  { id: 51, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. ins Wasser — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Wasser', german: 'Das Kind springt ins Wasser.', pronunciation: 'داس كينت شبرينغت إنس فاسر', arabic: 'الطفل يقفز إلى الماء.', speakText: 'Das Kind springt ins Wasser.' },
  { id: 52, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. ins Wasser — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Wasser', german: 'Wohin wirfst du den Ball?', pronunciation: 'فوهين فيرفست دو دين بال', arabic: 'إلى أين ترمي الكرة؟', speakText: 'Wohin wirfst du den Ball?' },
  { id: 53, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. ins Wasser — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Wasser', german: 'Ich werfe den Ball ins Wasser.', pronunciation: 'إيش فيرفه دين بال إنس فاسر', arabic: 'أنا أرمي الكرة إلى الماء.', speakText: 'Ich werfe den Ball ins Wasser.' },

  // 6. ins Bad
  { id: 54, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. ins Bad — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bad', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 55, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. ins Bad — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bad', german: 'Ich gehe jetzt ins Bad.', pronunciation: 'إيش غيه يتست إنس باد', arabic: 'أنا ذاهب إلى الحمام الآن.', speakText: 'Ich gehe jetzt ins Bad.' },
  { id: 56, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. ins Bad — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bad', german: 'Wohin legst du das Handtuch?', pronunciation: 'فوهين ليغست دو داس هانت توخ', arabic: 'إلى أين تضع المنشفة؟', speakText: 'Wohin legst du das Handtuch?' },
  { id: 57, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. ins Bad — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bad', german: 'Ich lege das Handtuch ins Bad.', pronunciation: 'إيش ليغه داس هانت توخ إنس باد', arabic: 'أنا أضع المنشفة في الحمام.', speakText: 'Ich lege das Handtuch ins Bad.' },

  // 7. ins Auto
  { id: 58, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. ins Auto — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Auto', german: 'Wohin steigst du ein?', pronunciation: 'فوهين شتايغست دو آين', arabic: 'إلى أين تركب؟', speakText: 'Wohin steigst du ein?' },
  { id: 59, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. ins Auto — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Auto', german: 'Ich steige ins Auto ein.', pronunciation: 'إيش شتايغه إنس آوتو آين', arabic: 'أنا أركب السيارة.', speakText: 'Ich steige ins Auto ein.' },
  { id: 60, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. ins Auto — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Auto', german: 'Wohin packst du die Tasche?', pronunciation: 'فوهين باكست دو دي تاشه', arabic: 'إلى أين تضع الحقيبة؟', speakText: 'Wohin packst du die Tasche?' },
  { id: 61, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. ins Auto — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Auto', german: 'Ich packe die Tasche ins Auto.', pronunciation: 'إيش باكه دي تاشه إنس آوتو', arabic: 'أنا أضع الحقيبة في السيارة.', speakText: 'Ich packe die Tasche ins Auto.' },

  // 8. ins Bett
  { id: 62, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. ins Bett — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bett', german: 'Wohin gehst du so spät?', pronunciation: 'فوهين غيست دو زو شبيت', arabic: 'إلى أين تذهب في هذا الوقت المتأخر؟', speakText: 'Wohin gehst du so spät?' },
  { id: 63, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. ins Bett — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bett', german: 'Ich gehe so spät ins Bett.', pronunciation: 'إيش غيه زو شبيت إنس بت', arabic: 'أنا أذهب إلى السرير في هذا الوقت المتأخر.', speakText: 'Ich gehe so spät ins Bett.' },
  { id: 64, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. ins Bett — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bett', german: 'Wohin bringst du das Baby?', pronunciation: 'فوهين برينغست دو داس بيبي', arabic: 'إلى أين تأخذ الطفل الرضيع؟', speakText: 'Wohin bringst du das Baby?' },
  { id: 65, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. ins Bett — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Bett', german: 'Ich bringe das Baby ins Bett.', pronunciation: 'إيش برينغه داس بيبي إنس بت', arabic: 'أنا آخذ الطفل الرضيع إلى السرير.', speakText: 'Ich bringe das Baby ins Bett.' },

  // 9. ins Ausland
  { id: 66, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. ins Ausland — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Ausland', german: 'Wohin fliegst du im Urlaub?', pronunciation: 'فوهين فليغست دو إم أورلاوب', arabic: 'إلى أين تسافر بالطائرة في الإجازة؟', speakText: 'Wohin fliegst du im Urlaub?' },
  { id: 67, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. ins Ausland — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Ausland', german: 'Ich fliege im Urlaub ins Ausland.', pronunciation: 'إيش فليغه إم أورلاوب إنس آوسلاند', arabic: 'أنا أسافر بالطائرة إلى الخارج في الإجازة.', speakText: 'Ich fliege im Urlaub ins Ausland.' },
  { id: 68, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. ins Ausland — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Ausland', german: 'Wohin reist er für das Studium?', pronunciation: 'فوهين رايست إير فور داس شتوديوم', arabic: 'إلى أين يسافر للدراسة؟', speakText: 'Wohin reist er für das Studium?' },
  { id: 69, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. ins Ausland — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Ausland', german: 'Er reist für das Studium ins Ausland.', pronunciation: 'إير رايست فور داس شتوديوم إنس آوسلاند', arabic: 'هو يسافر إلى الخارج للدراسة.', speakText: 'Er reist für das Studium ins Ausland.' },

  // 10. ins Büro
  { id: 70, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. ins Büro — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Büro', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 71, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. ins Büro — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Büro', german: 'Ich gehe jetzt ins Büro.', pronunciation: 'إيش غيه يتست إنس بورو', arabic: 'أنا ذاهب إلى المكتب الآن.', speakText: 'Ich gehe jetzt ins Büro.' },

  // 11. ins Hotel
  { id: 72, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. ins Hotel — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Hotel', german: 'Wohin fahrt ihr nach der Reise?', pronunciation: 'فوهين فارت إير ناخ در رايزه', arabic: 'إلى أين تذهبون بعد الرحلة؟', speakText: 'Wohin fahrt ihr nach der Reise?' },
  { id: 73, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. ins Hotel — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Hotel', german: 'Wir fahren nach der Reise ins Hotel.', pronunciation: 'فير فارن ناخ در رايزه إنس هوتيل', arabic: 'نحن نذهب إلى الفندق بعد الرحلة.', speakText: 'Wir fahren nach der Reise ins Hotel.' },

  // 12. ins Theater
  { id: 74, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. ins Theater — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Theater', german: 'Wohin geht ihr am Donnerstag?', pronunciation: 'فوهين غيت إير أم دونرستاغ', arabic: 'إلى أين تذهبون يوم الخميس؟', speakText: 'Wohin geht ihr am Donnerstag?' },
  { id: 75, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. ins Theater — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Theater', german: 'Wir gehen am Donnerstag ins Theater.', pronunciation: 'فير غين أم دونرستاغ إنس تياتر', arabic: 'نحن نذهب إلى المسرح يوم الخميس.', speakText: 'Wir gehen am Donnerstag ins Theater.' },

  // 13. ins Schwimmbad
  { id: 76, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. ins Schwimmbad — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Schwimmbad', german: 'Wohin gehst du im Sommer?', pronunciation: 'فوهين غيست دو إم زومر', arabic: 'إلى أين تذهب في الصيف؟', speakText: 'Wohin gehst du im Sommer?' },
  { id: 77, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. ins Schwimmbad — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Schwimmbad', german: 'Ich gehe im Sommer ins Schwimmbad.', pronunciation: 'إيش غيه إم زومر إنس شفيم باد', arabic: 'أنا أذهب إلى المسبح في الصيف.', speakText: 'Ich gehe im Sommer ins Schwimmbad.' },

  // 14. ins Zimmer
  { id: 78, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. ins Zimmer — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Zimmer', german: 'Wohin gehst du mit dem Buch?', pronunciation: 'فوهين غيست دو ميت ديم بوخ', arabic: 'إلى أين تذهب بالكتاب؟', speakText: 'Wohin gehst du mit dem Buch?' },
  { id: 79, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. ins Zimmer — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها das', categoryGermanWord: 'das Zimmer', german: 'Ich gehe mit dem Buch ins Zimmer.', pronunciation: 'إيش غيه ميت ديم بوخ إنس تسيمر', arabic: 'أنا ذاهب إلى الغرفة بالكتاب.', speakText: 'Ich gehe mit dem Buch ins Zimmer.' }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanWohinInsPage() {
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