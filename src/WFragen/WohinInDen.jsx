import React, { useState } from 'react';

// قائمة بيانات Wohin + in den (المذكر المنصوب Akkusativ): الكلمات أولاً، ثم "أنا ذاهب إلى / أنا أذهب إلى"، ثم الأسئلة بـ Wohin، ثم لكل كلمة جملها وأسئلتها
const wohinInDenData = [
  // القسم 1: كلمات in den (الأسماء المذكرة في حالة المفعول به Akkusativ)
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Park', german: 'in den Park', pronunciation: 'إن دين بارك', arabic: 'إلى الحديقة / المنتزه', speakText: 'in den Park' },
  { id: 2, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Wald', german: 'in den Wald', pronunciation: 'إن دين فالت', arabic: 'إلى الغابة', speakText: 'in den Wald' },
  { id: 3, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Garten', german: 'in den Garten', pronunciation: 'إن دين غارتن', arabic: 'إلى الحديقة المنزلية', speakText: 'in den Garten' },
  { id: 4, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Supermarkt', german: 'in den Supermarkt', pronunciation: 'إن دين زوبرماركت', arabic: 'إلى السوبر ماركت', speakText: 'in den Supermarkt' },
  { id: 5, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zug', german: 'in den Zug', pronunciation: 'إن دين تسوغ', arabic: 'إلى القطار', speakText: 'in den Zug' },
  { id: 6, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bus', german: 'in den Bus', pronunciation: 'إن دين بوس', arabic: 'إلى الباص / الأتوبيس', speakText: 'in den Bus' },
  { id: 7, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Urlaub', german: 'in den Urlaub', pronunciation: 'إن دين أورلاوب', arabic: 'إلى الإجازة / العطلة', speakText: 'in den Urlaub' },
  { id: 8, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Keller', german: 'in den Keller', pronunciation: 'إن دين كيلر', arabic: 'إلى القبو / البدروم', speakText: 'in den Keller' },
  { id: 9, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Club', german: 'in den Club', pronunciation: 'إن دين كلوب', arabic: 'إلى النادي', speakText: 'in den Club' },
  { id: 10, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zoo', german: 'in den Zoo', pronunciation: 'إن دين تسو', arabic: 'إلى حديقة الحيوان', speakText: 'in den Zoo' },
  // كلمات إضافية أداتها der مع in den
  { id: 11, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bahnhof', german: 'in den Bahnhof', pronunciation: 'إن دين بانهوف', arabic: 'إلى محطة القطار', speakText: 'in den Bahnhof' },
  { id: 12, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'in den Markt', pronunciation: 'إن دين ماركت', arabic: 'إلى السوق', speakText: 'in den Markt' },
  { id: 13, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Strand', german: 'in den Strand', pronunciation: 'إن دين شترانت', arabic: 'إلى الشاطئ', speakText: 'in den Strand' },
  { id: 14, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Fluss', german: 'in den Fluss', pronunciation: 'إن دين فلوس', arabic: 'إلى النهر', speakText: 'in den Fluss' },
  { id: 15, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in den', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'in den Berg', pronunciation: 'إن دين بيرغ', arabic: 'إلى الجبل', speakText: 'in den Berg' },

  // القسم 1.5: أنا ذاهب إلى ... / أنا أذهب إلى ... (Ich gehe in den ...)
  { id: 16, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Park', german: 'Ich gehe in den Park.', pronunciation: 'إيش غيه إن دين بارك', arabic: 'أنا ذاهب إلى الحديقة.', speakText: 'Ich gehe in den Park.' },
  { id: 17, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Wald', german: 'Ich gehe in den Wald.', pronunciation: 'إيش غيه إن دين فالت', arabic: 'أنا ذاهب إلى الغابة.', speakText: 'Ich gehe in den Wald.' },
  { id: 18, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Garten', german: 'Ich gehe in den Garten.', pronunciation: 'إيش غيه إن دين غارتن', arabic: 'أنا ذاهب إلى الحديقة المنزلية.', speakText: 'Ich gehe in den Garten.' },
  { id: 19, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Supermarkt', german: 'Ich gehe in den Supermarkt.', pronunciation: 'إيش غيه إن دين زوبرماركت', arabic: 'أنا ذاهب إلى السوبر ماركت.', speakText: 'Ich gehe in den Supermarkt.' },
  { id: 20, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zug', german: 'Ich gehe in den Zug.', pronunciation: 'إيش غيه إن دين تسوغ', arabic: 'أنا أذهب إلى القطار.', speakText: 'Ich gehe in den Zug.' },
  { id: 21, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bus', german: 'Ich gehe in den Bus.', pronunciation: 'إيش غيه إن دين بوس', arabic: 'أنا أذهب إلى الباص.', speakText: 'Ich gehe in den Bus.' },
  { id: 22, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Urlaub', german: 'Ich gehe in den Urlaub.', pronunciation: 'إيش غيه إن دين أورلاوب', arabic: 'أنا أذهب إلى الإجازة.', speakText: 'Ich gehe in den Urlaub.' },
  { id: 23, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Keller', german: 'Ich gehe in den Keller.', pronunciation: 'إيش غيه إن دين كيلر', arabic: 'أنا أذهب إلى القبو.', speakText: 'Ich gehe in den Keller.' },
  { id: 24, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Club', german: 'Ich gehe in den Club.', pronunciation: 'إيش غيه إن دين كلوب', arabic: 'أنا ذاهب إلى النادي.', speakText: 'Ich gehe in den Club.' },
  { id: 25, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zoo', german: 'Ich gehe in den Zoo.', pronunciation: 'إيش غيه إن دين تسو', arabic: 'أنا ذاهب إلى حديقة الحيوان.', speakText: 'Ich gehe in den Zoo.' },
  { id: 26, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bahnhof', german: 'Ich gehe in den Bahnhof.', pronunciation: 'إيش غيه إن دين بانهوف', arabic: 'أنا ذاهب إلى محطة القطار.', speakText: 'Ich gehe in den Bahnhof.' },
  { id: 27, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'Ich gehe in den Markt.', pronunciation: 'إيش غيه إن دين ماركت', arabic: 'أنا ذاهب إلى السوق.', speakText: 'Ich gehe in den Markt.' },
  { id: 28, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Strand', german: 'Ich gehe in den Strand.', pronunciation: 'إيش غيه إن دين شترانت', arabic: 'أنا ذاهب إلى الشاطئ.', speakText: 'Ich gehe in den Strand.' },
  { id: 29, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Fluss', german: 'Ich gehe in den Fluss.', pronunciation: 'إيش غيه إن دين فلوس', arabic: 'أنا ذاهب إلى النهر.', speakText: 'Ich gehe in den Fluss.' },
  { id: 30, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in den)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'Ich gehe in den Berg.', pronunciation: 'إيش غيه إن دين بيرغ', arabic: 'أنا ذاهب إلى الجبل.', speakText: 'Ich gehe in den Berg.' },

  // القسم 2: أسئلة بـ Wohin
  { id: 31, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 32, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin fahrt ihr im Sommer?', pronunciation: 'فوهين فارت إير إم زومر', arabic: 'إلى أين تذهبون في الصيف؟', speakText: 'Wohin fahrt ihr im Sommer?' },
  { id: 33, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin steigst du ein?', pronunciation: 'فوهين شتايغست دو آين', arabic: 'إلى أين تركب؟', speakText: 'Wohin steigst du ein?' },
  { id: 34, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehen die Kinder am Sonntag?', pronunciation: 'فوهين غين دي كيندر أم زونتاغ', arabic: 'إلى أين يذهب الأطفال يوم الأحد؟', speakText: 'Wohin gehen die Kinder am Sonntag?' },
  { id: 35, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin bringst du die Kisten?', pronunciation: 'فوهين برينغست دو دي كيستن', arabic: 'إلى أين تأخذ الصناديق؟', speakText: 'Wohin bringst du die Kisten?' },

  // القسم 3: لكل كلمة جملها وأسئلتها على in den
  // 1. in den Park
  { id: 36, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. in den Park — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Park', german: 'Wohin gehst du spazieren?', pronunciation: 'فوهين غيست دو شباتسيرن', arabic: 'إلى أين تذهب للتنزه؟', speakText: 'Wohin gehst du spazieren?' },
  { id: 37, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. in den Park — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Park', german: 'Ich gehe in den Park spazieren.', pronunciation: 'إيش غيه إن دين بارك شباتسيرن', arabic: 'أنا ذاهب للتنزه في الحديقة.', speakText: 'Ich gehe in den Park spazieren.' },
  { id: 38, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. in den Park — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Park', german: 'Wohin laufen die Hunde?', pronunciation: 'فوهين لاوفن دي هونده', arabic: 'إلى أين تركض الكلاب؟', speakText: 'Wohin laufen die Hunde?' },
  { id: 39, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. in den Park — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Park', german: 'Sie laufen in den Park.', pronunciation: 'زي لاوفن إن دين بارك', arabic: 'هم يركضون إلى الحديقة.', speakText: 'Sie laufen in den Park.' },

  // 2. in den Wald
  { id: 40, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. in den Wald — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Wald', german: 'Wohin fahrt ihr am Wochenende?', pronunciation: 'فوهين فارت إير أم فوخن إنده', arabic: 'إلى أين تذهبون في عطلة نهاية الأسبوع؟', speakText: 'Wohin fahrt ihr am Wochenende?' },
  { id: 41, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. in den Wald — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Wald', german: 'Wir fahren am Wochenende in den Wald.', pronunciation: 'فير فارن أم فوخن إنده إن دين فالت', arabic: 'نحن نذهب إلى الغابة في عطلة نهاية الأسبوع.', speakText: 'Wir fahren am Wochenende in den Wald.' },
  { id: 42, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. in den Wald — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Wald', german: 'Wohin geht der Jäger?', pronunciation: 'فوهين غيت در ييغر', arabic: 'إلى أين يذهب الصياد؟', speakText: 'Wohin geht der Jäger?' },
  { id: 43, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. in den Wald — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Wald', german: 'Er geht in den Wald.', pronunciation: 'إير غيت إن دين فالت', arabic: 'هو ذاهب إلى الغابة.', speakText: 'Er geht in den Wald.' },

  // 3. in den Garten
  { id: 44, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. in den Garten — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Garten', german: 'Wohin geht dein Großvater?', pronunciation: 'فوهين غيت داين غروس فاتر', arabic: 'إلى أين يذهب جدك؟', speakText: 'Wohin geht dein Großvater?' },
  { id: 45, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. in den Garten — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Garten', german: 'Er geht in den Garten.', pronunciation: 'إير غيت إن دين غارتن', arabic: 'هو ذاهب إلى الحديقة المنزلية.', speakText: 'Er geht in den Garten.' },
  { id: 46, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. in den Garten — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Garten', german: 'Wohin stellst du den Tisch?', pronunciation: 'فوهين شتيلست دو دين تيش', arabic: 'إلى أين تضع الطاولة؟', speakText: 'Wohin stellst du den Tisch?' },
  { id: 47, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. in den Garten — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Garten', german: 'Ich stelle den Tisch in den Garten.', pronunciation: 'إيش شتيله دين تيش إن دين غارتن', arabic: 'أنا أضع الطاولة في الحديقة المنزلية.', speakText: 'Ich stelle den Tisch in den Garten.' },

  // 4. in den Supermarkt
  { id: 48, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. in den Supermarkt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Supermarkt', german: 'Wohin gehst du einkaufen?', pronunciation: 'فوهين غيست دو آينكاوفن', arabic: 'إلى أين تذهب للتسوق؟', speakText: 'Wohin gehst du einkaufen?' },
  { id: 49, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. in den Supermarkt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Supermarkt', german: 'Ich gehe in den Supermarkt einkaufen.', pronunciation: 'إيش غيه إن دين زوبرماركت آينكاوفن', arabic: 'أنا ذاهب للتسوق في السوبر ماركت.', speakText: 'Ich gehe in den Supermarkt einkaufen.' },
  { id: 50, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. in den Supermarkt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Supermarkt', german: 'Wohin fährt deine Mutter?', pronunciation: 'فوهين فيرت داينه موتر', arabic: 'إلى أين تذهب والدتك؟', speakText: 'Wohin fährt deine Mutter?' },
  { id: 51, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. in den Supermarkt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Supermarkt', german: 'Sie fährt in den Supermarkt.', pronunciation: 'زي فيرت إن دين زوبرماركت', arabic: 'هي ذاهبة إلى السوبر ماركت.', speakText: 'Sie fährt in den Supermarkt.' },

  // 5. in den Zug
  { id: 52, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. in den Zug — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zug', german: 'Wohin steigst du schnell ein?', pronunciation: 'فوهين شتايغست دو شنيل آين', arabic: 'إلى أين تركب بسرعة؟', speakText: 'Wohin steigst du schnell ein?' },
  { id: 53, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. in den Zug — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zug', german: 'Ich steige schnell in den Zug ein.', pronunciation: 'إيش شتايغه شنيل إن دين تسوغ آين', arabic: 'أنا أركب القطار بسرعة.', speakText: 'Ich steige schnell in den Zug ein.' },
  { id: 54, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. in den Zug — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zug', german: 'Wohin tragen sie die Koffer?', pronunciation: 'فوهين تراغن زي دي كوفر', arabic: 'إلى أين يحملون الحقائب؟', speakText: 'Wohin tragen sie die Koffer?' },
  { id: 55, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. in den Zug — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zug', german: 'Sie tragen die Koffer in den Zug.', pronunciation: 'زي تراغن دي كوفر إن دين تسوغ', arabic: 'هم يحملون الحقائب إلى القطار.', speakText: 'Sie tragen die Koffer in den Zug.' },

  // 6. in den Bus
  { id: 56, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. in den Bus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bus', german: 'Wohin steigen die Schüler ein?', pronunciation: 'فوهين شتايغن دي شولر آين', arabic: 'إلى أين يركب الطلاب؟', speakText: 'Wohin steigen die Schüler ein?' },
  { id: 57, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. in den Bus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bus', german: 'Sie steigen in den Bus ein.', pronunciation: 'زي شتايغن إن دين بوس آين', arabic: 'هم يركبون الباص.', speakText: 'Sie steigen in den Bus ein.' },
  { id: 58, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. in den Bus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bus', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 59, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. in den Bus — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bus', german: 'Ich gehe jetzt in den Bus.', pronunciation: 'إيش غيه يتست إن دين بوس', arabic: 'أنا ذاهب إلى الباص الآن.', speakText: 'Ich gehe jetzt in den Bus.' },

  // 7. in den Urlaub
  { id: 60, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. in den Urlaub — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Urlaub', german: 'Wohin fahrt ihr nächste Woche?', pronunciation: 'فوهين فارت إير نيكسته فوخه', arabic: 'إلى أين تسافرون الأسبوع القادم؟', speakText: 'Wohin fahrt ihr nächste Woche?' },
  { id: 61, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. in den Urlaub — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Urlaub', german: 'Wir fahren nächste Woche in den Urlaub.', pronunciation: 'فير فارن نيكسته فوخه إن دين أورلاوب', arabic: 'نحن نسافر في إجازة الأسبوع القادم.', speakText: 'Wir fahren nächste Woche in den Urlaub.' },
  { id: 62, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. in den Urlaub — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Urlaub', german: 'Wohin fliegt dein Bruder?', pronunciation: 'فوهين فليغت داين برودر', arabic: 'إلى أين يسافر أخوك بالطائرة؟', speakText: 'Wohin fliegt dein Bruder?' },
  { id: 63, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. in den Urlaub — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Urlaub', german: 'Er fliegt in den Urlaub.', pronunciation: 'إير فليغت إن دين أورلاوب', arabic: 'هو يسافر في إجازة.', speakText: 'Er fliegt in den Urlaub.' },

  // 8. in den Keller
  { id: 64, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. in den Keller — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Keller', german: 'Wohin bringst du die alten Sachen?', pronunciation: 'فوهين برينغست دو دي ألتن زاخن', arabic: 'إلى أين تأخذ الأشياء القديمة؟', speakText: 'Wohin bringst du die alten Sachen?' },
  { id: 65, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. in den Keller — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Keller', german: 'Ich bringe die alten Sachen in den Keller.', pronunciation: 'إيش برينغه دي ألتن زاخن إن دين كيلر', arabic: 'أنا آخذ الأشياء القديمة إلى القبو.', speakText: 'Ich bringe die alten Sachen in den Keller.' },
  { id: 66, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. in den Keller — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Keller', german: 'Wohin geht dein Vater?', pronunciation: 'فوهين غيت داين فاتر', arabic: 'إلى أين يذهب والدك؟', speakText: 'Wohin geht dein Vater?' },
  { id: 67, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. in den Keller — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Keller', german: 'Er geht in den Keller.', pronunciation: 'إير غيت إن دين كيلر', arabic: 'هو يذهب إلى القبو.', speakText: 'Er geht in den Keller.' },

  // 9. in den Club
  { id: 68, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. in den Club — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Club', german: 'Wohin geht ihr am Freitagabend?', pronunciation: 'فوهين غيت إير أم فرايتاغ آبنت', arabic: 'إلى أين تذهبون مساء الجمعة؟', speakText: 'Wohin geht ihr am Freitagabend?' },
  { id: 69, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. in den Club — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Club', german: 'Wir gehen am Freitagabend in den Club.', pronunciation: 'فير غين أم فرايتاغ آبنت إن دين كلوب', arabic: 'نحن نذهب إلى النادي مساء الجمعة.', speakText: 'Wir gehen am Freitagabend in den Club.' },
  { id: 70, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. in den Club — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Club', german: 'Wohin fährt dein Freund?', pronunciation: 'فوهين فيرت داين فروينت', arabic: 'إلى أين يذهب صديقك؟', speakText: 'Wohin fährt dein Freund?' },
  { id: 71, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. in den Club — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Club', german: 'Er fährt in den Club.', pronunciation: 'إير فيرت إن دين كلوب', arabic: 'هو ذاهب إلى النادي.', speakText: 'Er fährt in den Club.' },

  // 10. in den Zoo
  { id: 72, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. in den Zoo — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zoo', german: 'Wohin geht ihr mit den Kindern?', pronunciation: 'فوهين غيت إير ميت دين كيندرن', arabic: 'إلى أين تذهبون مع الأطفال؟', speakText: 'Wohin geht ihr mit den Kindern?' },
  { id: 73, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. in den Zoo — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zoo', german: 'Wir gehen mit den Kindern in den Zoo.', pronunciation: 'فير غين ميت دين كيندرن إن دين تسو', arabic: 'نحن نذهب مع الأطفال إلى حديقة الحيوان.', speakText: 'Wir gehen mit den Kindern in den Zoo.' },
  { id: 74, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. in den Zoo — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zoo', german: 'Wohin fährt die Schulklasse?', pronunciation: 'فوهين فيرت دي شول كلاسسه', arabic: 'إلى أين يذهب طلاب الفصل؟', speakText: 'Wohin fährt die Schulklasse?' },
  { id: 75, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. in den Zoo — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Zoo', german: 'Die Schulklasse fährt in den Zoo.', pronunciation: 'دي شول كلاسسه فيرت إن دين تسو', arabic: 'طلاب الفصل يذهبون إلى حديقة الحيوان.', speakText: 'Die Schulklasse fährt in den Zoo.' },

  // 11. in den Bahnhof
  { id: 76, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. in den Bahnhof — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bahnhof', german: 'Wohin gehst du morgens?', pronunciation: 'فوهين غيست دو مورغنز', arabic: 'إلى أين تذهب صباحاً؟', speakText: 'Wohin gehst du morgens?' },
  { id: 77, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. in den Bahnhof — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Bahnhof', german: 'Ich gehe morgens in den Bahnhof.', pronunciation: 'إيش غيه مورغنز إن دين بانهوف', arabic: 'أنا أذهب إلى محطة القطار صباحاً.', speakText: 'Ich gehe morgens in den Bahnhof.' },

  // 12. in den Markt
  { id: 78, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. in den Markt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'Wohin geht sie am Freitag?', pronunciation: 'فوهين غيت زي أم فرايتاغ', arabic: 'إلى أين تذهب يوم الجمعة؟', speakText: 'Wohin geht sie am Freitag?' },
  { id: 79, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. in den Markt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Markt', german: 'Sie geht am Freitag in den Markt.', pronunciation: 'زي غيت أم فرايتاغ إن دين ماركت', arabic: 'هي تذهب إلى السوق يوم الجمعة.', speakText: 'Sie geht am Freitag in den Markt.' },

  // 13. in den Strand
  { id: 80, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. in den Strand — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Strand', german: 'Wohin laufen die Kinder?', pronunciation: 'فوهين لاوفن دي كيندر', arabic: 'إلى أين يركض الأطفال؟', speakText: 'Wohin laufen die Kinder?' },
  { id: 81, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. in den Strand — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Strand', german: 'Sie laufen in den Strand.', pronunciation: 'زي لاوفن إن دين شترانت', arabic: 'هم يركضون إلى الشاطئ.', speakText: 'Sie laufen in den Strand.' },

  // 14. in den Fluss
  { id: 82, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. in den Fluss — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Fluss', german: 'Wohin springt der Ball?', pronunciation: 'فوهين شبرينغت در بال', arabic: 'إلى أين تقفز الكرة؟', speakText: 'Wohin springt der Ball?' },
  { id: 83, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. in den Fluss — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Fluss', german: 'Er springt in den Fluss.', pronunciation: 'إير شبرينغت إن دين فلوس', arabic: 'هي تقفز إلى النهر.', speakText: 'Er springt in den Fluss.' },

  // 15. in den Berg
  { id: 84, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. in den Berg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'Wohin wandert ihr heute?', pronunciation: 'فوهين فاندرط إير هويته', arabic: 'إلى أين تتنزهون مشياً اليوم؟', speakText: 'Wohin wandert ihr heute?' },
  { id: 85, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. in den Berg — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها der', categoryGermanWord: 'der Berg', german: 'Wir wandern heute in den Berg.', pronunciation: 'فير فاندرن هويته إن دين بيرغ', arabic: 'نحن نتنزه إلى الجبل اليوم.', speakText: 'Wir wandern heute in den Berg.' }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanWohinInDenPage() {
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

  const filteredData = wohinInDenData.filter(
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

      <h1 className="page-title">Wohin و in den</h1>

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