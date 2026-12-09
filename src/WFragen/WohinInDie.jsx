import React, { useState } from 'react';

// قائمة بيانات Wohin + in die: الكلمات أولاً، ثم "أنا ذاهب إلى / أنا أذهب إلى"، ثم الأسئلة بـ Wohin، ثم لكل كلمة جملها وأسئلتها
const wohinInData = [
  // القسم 1: كلمات in die
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Küche', isPlural: false, german: 'in die Küche', pronunciation: 'إن دي كوشه', arabic: 'إلى المطبخ', speakText: 'in die Küche' },
  { id: 2, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schule', isPlural: false, german: 'in die Schule', pronunciation: 'إن دي شوله', arabic: 'إلى المدرسة', speakText: 'in die Schule' },
  { id: 3, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Türkei', isPlural: false, german: 'in die Türkei', pronunciation: 'إن دي توركاي', arabic: 'إلى تركيا', speakText: 'in die Türkei' },
  { id: 4, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Ukraine', isPlural: false, german: 'in die Ukraine', pronunciation: 'إن دي أوكراينه', arabic: 'إلى أوكرانيا', speakText: 'in die Ukraine' },
  { id: 5, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die USA', isPlural: true, german: 'in die USA', pronunciation: 'إن دي أو إس آه', arabic: 'إلى الولايات المتحدة الأمريكية', speakText: 'in die USA' },
  { id: 6, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bank', isPlural: false, german: 'in die Bank', pronunciation: 'إن دي بانك', arabic: 'إلى البنك', speakText: 'in die Bank' },
  { id: 7, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Berge', isPlural: true, german: 'in die Berge', pronunciation: 'إن دي بيرغه', arabic: 'إلى الجبال', speakText: 'in die Berge' },
  { id: 8, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bibliothek', isPlural: false, german: 'in die Bibliothek', pronunciation: 'إن دي بيبليوتيك', arabic: 'إلى المكتبة', speakText: 'in die Bibliothek' },
  { id: 9, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Apotheke', isPlural: false, german: 'in die Apotheke', pronunciation: 'إن دي أبوتيكه', arabic: 'إلى الصيدلية', speakText: 'in die Apotheke' },
  { id: 10, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Stadt', isPlural: false, german: 'in die Stadt', pronunciation: 'إن دي شتات', arabic: 'إلى المدينة', speakText: 'in die Stadt' },
  { id: 11, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Firma', isPlural: false, german: 'in die Firma', pronunciation: 'إن دي فيرما', arabic: 'إلى الشركة', speakText: 'in die Firma' },
  // كلمات إضافية أداتها die مع in die
  { id: 12, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schweiz', isPlural: false, german: 'in die Schweiz', pronunciation: 'إن دي شفايتس', arabic: 'إلى سويسرا', speakText: 'in die Schweiz' },
  { id: 13, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Universität', isPlural: false, german: 'in die Universität', pronunciation: 'إن دي أونيفرزيتات', arabic: 'إلى الجامعة', speakText: 'in die Universität' },
  { id: 14, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Post', isPlural: false, german: 'in die Post', pronunciation: 'إن دي بوست', arabic: 'إلى مكتب البريد', speakText: 'in die Post' },
  { id: 15, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Insel', isPlural: false, german: 'in die Insel', pronunciation: 'إن دي إنزل', arabic: 'إلى الجزيرة', speakText: 'in die Insel' },
  { id: 16, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات in die', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Haltestelle', isPlural: false, german: 'in die Haltestelle', pronunciation: 'إن دي هالته شتيله', arabic: 'إلى محطة التوقف', speakText: 'in die Haltestelle' },

  // القسم 1.5: أنا ذاهب إلى ... / أنا أذهب إلى ... (Ich gehe in die ...)
  { id: 17, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Küche', isPlural: false, german: 'Ich gehe in die Küche.', pronunciation: 'إيش غيه إن دي كوشه', arabic: 'أنا ذاهب إلى المطبخ.', speakText: 'Ich gehe in die Küche.' },
  { id: 18, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schule', isPlural: false, german: 'Ich gehe in die Schule.', pronunciation: 'إيش غيه إن دي شوله', arabic: 'أنا ذاهب إلى المدرسة.', speakText: 'Ich gehe in die Schule.' },
  { id: 19, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Türkei', isPlural: false, german: 'Ich gehe in die Türkei.', pronunciation: 'إيش غيه إن دي توركاي', arabic: 'أنا ذاهب إلى تركيا.', speakText: 'Ich gehe in die Türkei.' },
  { id: 20, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Ukraine', isPlural: false, german: 'Ich gehe in die Ukraine.', pronunciation: 'إيش غيه إن دي أوكراينه', arabic: 'أنا ذاهب إلى أوكرانيا.', speakText: 'Ich gehe in die Ukraine.' },
  { id: 21, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die USA', isPlural: true, german: 'Ich gehe in die USA.', pronunciation: 'إيش غيه إن دي أو إس آه', arabic: 'أنا ذاهب إلى الولايات المتحدة.', speakText: 'Ich gehe in die USA.' },
  { id: 22, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bank', isPlural: false, german: 'Ich gehe in die Bank.', pronunciation: 'إيش غيه إن دي بانك', arabic: 'أنا أذهب إلى البنك.', speakText: 'Ich gehe in die Bank.' },
  { id: 23, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Berge', isPlural: true, german: 'Ich gehe in die Berge.', pronunciation: 'إيش غيه إن دي بيرغه', arabic: 'أنا ذاهب إلى الجبال.', speakText: 'Ich gehe in die Berge.' },
  { id: 24, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bibliothek', isPlural: false, german: 'Ich gehe in die Bibliothek.', pronunciation: 'إيش غيه إن دي بيبليوتيك', arabic: 'أنا ذاهب إلى المكتبة.', speakText: 'Ich gehe in die Bibliothek.' },
  { id: 25, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Apotheke', isPlural: false, german: 'Ich gehe in die Apotheke.', pronunciation: 'إيش غيه إن دي أبوتيكه', arabic: 'أنا ذاهب إلى الصيدلية.', speakText: 'Ich gehe in die Apotheke.' },
  { id: 26, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Stadt', isPlural: false, german: 'Ich gehe in die Stadt.', pronunciation: 'إيش غيه إن دي شتات', arabic: 'أنا ذاهب إلى المدينة.', speakText: 'Ich gehe in die Stadt.' },
  { id: 27, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Firma', isPlural: false, german: 'Ich gehe in die Firma.', pronunciation: 'إيش غيه إن دي فيرما', arabic: 'أنا أذهب إلى الشركة.', speakText: 'Ich gehe in die Firma.' },
  { id: 28, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schweiz', isPlural: false, german: 'Ich gehe in die Schweiz.', pronunciation: 'إيش غيه إن دي شفايتس', arabic: 'أنا ذاهب إلى سويسرا.', speakText: 'Ich gehe in die Schweiz.' },
  { id: 29, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Universität', isPlural: false, german: 'Ich gehe in die Universität.', pronunciation: 'إيش غيه إن دي أونيفرزيتات', arabic: 'أنا ذاهب إلى الجامعة.', speakText: 'Ich gehe in die Universität.' },
  { id: 30, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Post', isPlural: false, german: 'Ich gehe in die Post.', pronunciation: 'إيش غيه إن دي بوست', arabic: 'أنا أذهب إلى مكتب البريد.', speakText: 'Ich gehe in die Post.' },
  { id: 31, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Insel', isPlural: false, german: 'Ich gehe in die Insel.', pronunciation: 'إيش غيه إن دي إنزل', arabic: 'أنا ذاهب إلى الجزيرة.', speakText: 'Ich gehe in die Insel.' },
  { id: 32, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (Ich gehe in die)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الكلمة اللي أداتها die', categoryGermanWord: 'die Haltestelle', isPlural: false, german: 'Ich gehe in die Haltestelle.', pronunciation: 'إيش غيه إن دي هالته شتيله', arabic: 'أنا ذاهب إلى محطة التوقف.', speakText: 'Ich gehe in die Haltestelle.' },

  // القسم 2: أسئلة بـ Wohin
  { id: 33, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 34, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin fliegst du im Urlaub?', pronunciation: 'فوهين فليغست دو إم أورلاوب', arabic: 'إلى أين تسافر بالطائرة في الإجازة؟', speakText: 'Wohin fliegst du im Urlaub?' },
  { id: 35, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin fahrt ihr am Wochenende?', pronunciation: 'فوهين فارت إير أم فوخن إنده', arabic: 'إلى أين تذهبون في عطلة نهاية الأسبوع؟', speakText: 'Wohin fahrt ihr am Wochenende?' },
  { id: 36, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehen die Kinder morgens?', pronunciation: 'فوهين غين دي كيندر مورغنس', arabic: 'إلى أين يذهب الأطفال صباحاً؟', speakText: 'Wohin gehen die Kinder morgens?' },
  { id: 37, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin muss dein Vater fahren?', pronunciation: 'فوهين موس داين فاتر فارن', arabic: 'إلى أين يجب أن يذهب والدك؟', speakText: 'Wohin muss dein Vater fahren?' },

  // القسم 3: لكل كلمة جملها وأسئلتها على in die
  // 1. in die Küche
  { id: 38, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. in die Küche — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Küche', isPlural: false, german: 'Wohin geht deine Mutter?', pronunciation: 'فوهين غيت داينه موتر', arabic: 'إلى أين تذهب والدتك؟', speakText: 'Wohin geht deine Mutter?' },
  { id: 39, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. in die Küche — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Küche', isPlural: false, german: 'Meine Mutter geht in die Küche.', pronunciation: 'ماينه موتر غيت إن دي كوشه', arabic: 'والدتي تذهب إلى المطبخ.', speakText: 'Meine Mutter geht in die Küche.' },
  { id: 40, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. in die Küche — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Küche', isPlural: false, german: 'Wohin stellst du die Tasse?', pronunciation: 'فوهين شتيلست دو دي تاسه', arabic: 'إلى أين تضع الفنجان؟', speakText: 'Wohin stellst du die Tasse?' },
  { id: 41, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. in die Küche — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Küche', isPlural: false, german: 'Ich stelle die Tasse in die Küche.', pronunciation: 'إيش شتيله دي تاسه إن دي كوشه', arabic: 'أنا أضع الفنجان في المطبخ.', speakText: 'Ich stelle die Tasse in die Küche.' },

  // 2. in die Schule
  { id: 42, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. in die Schule — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schule', isPlural: false, german: 'Wohin gehen die Kinder?', pronunciation: 'فوهين غين دي كيندر', arabic: 'إلى أين يذهب الأطفال؟', speakText: 'Wohin gehen die Kinder?' },
  { id: 43, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. in die Schule — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schule', isPlural: false, german: 'Die Kinder gehen in die Schule.', pronunciation: 'دي كيندر غين إن دي شوله', arabic: 'الأطفال يذهبون إلى المدرسة.', speakText: 'Die Kinder gehen in die Schule.' },
  { id: 44, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. in die Schule — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schule', isPlural: false, german: 'Wohin fährst du um sieben Uhr?', pronunciation: 'فوهين فيرست دو أوم زيبن أور', arabic: 'إلى أين تذهب في الساعة السابعة؟', speakText: 'Wohin fährst du um sieben Uhr?' },
  { id: 45, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. in die Schule — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schule', isPlural: false, german: 'Ich fahre um sieben Uhr in die Schule.', pronunciation: 'إيش فاره أوم زيبن أور إن دي شوله', arabic: 'أنا أذهب إلى المدرسة في الساعة السابعة.', speakText: 'Ich fahre um sieben Uhr in die Schule.' },

  // 3. in die Türkei
  { id: 46, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. in die Türkei — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Türkei', isPlural: false, german: 'Wohin fliegt ihr im Sommer?', pronunciation: 'فوهين فليغت إير إم زومر', arabic: 'إلى أين تسافرون بالطائرة في الصيف؟', speakText: 'Wohin fliegt ihr im Sommer?' },
  { id: 47, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. in die Türkei — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Türkei', isPlural: false, german: 'Wir fliegen im Sommer in die Türkei.', pronunciation: 'فير فليغن إم زومر إن دي توركاي', arabic: 'نحن نسافر بالطائرة إلى تركيا في الصيف.', speakText: 'Wir fliegen im Sommer in die Türkei.' },
  { id: 48, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. in die Türkei — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Türkei', isPlural: false, german: 'Wohin reist dein Onkel?', pronunciation: 'فوهين رايست داين أونكل', arabic: 'إلى أين يسافر خالك أو عمك؟', speakText: 'Wohin reist dein Onkel?' },
  { id: 49, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. in die Türkei — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Türkei', isPlural: false, german: 'Mein Onkel reist in die Türkei.', pronunciation: 'ماين أونكل رايست إن دي توركاي', arabic: 'خالي أو عمي يسافر إلى تركيا.', speakText: 'Mein Onkel reist in die Türkei.' },

  // 4. in die Ukraine
  { id: 50, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. in die Ukraine — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Ukraine', isPlural: false, german: 'Wohin fährt der Bus?', pronunciation: 'فوهين فيرت در بوس', arabic: 'إلى أين يتجه الباص؟', speakText: 'Wohin fährt der Bus?' },
  { id: 51, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. in die Ukraine — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Ukraine', isPlural: false, german: 'Der Bus fährt in die Ukraine.', pronunciation: 'در بوس فيرت إن دي أوكراينه', arabic: 'الباص يتجه إلى أوكرانيا.', speakText: 'Der Bus fährt in die Ukraine.' },
  { id: 52, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. in die Ukraine — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Ukraine', isPlural: false, german: 'Wohin reist sie nächste Woche?', pronunciation: 'فوهين رايست زي نيكسته فوخه', arabic: 'إلى أين تسافر هي الأسبوع القادم؟', speakText: 'Wohin reist sie nächste Woche?' },
  { id: 53, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. in die Ukraine — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Ukraine', isPlural: false, german: 'Sie reist nächste Woche in die Ukraine.', pronunciation: 'زي رايست نيكسته فوخه إن دي أوكراينه', arabic: 'هي تسافر إلى أوكرانيا الأسبوع القادم.', speakText: 'Sie reist nächste Woche in die Ukraine.' },

  // 5. in die USA
  { id: 54, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. in die USA — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die USA', isPlural: true, german: 'Wohin fliegt dein Bruder?', pronunciation: 'فوهين فليغت داين برودر', arabic: 'إلى أين يسافر أخوك بالطائرة؟', speakText: 'Wohin fliegt dein Bruder?' },
  { id: 55, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. in die USA — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die USA', isPlural: true, german: 'Mein Bruder fliegt in die USA.', pronunciation: 'ماين برودر فليغت إن دي أو إس آه', arabic: 'أخي يسافر بالطائرة إلى الولايات المتحدة.', speakText: 'Mein Bruder fliegt in die USA.' },
  { id: 56, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. in die USA — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die USA', isPlural: true, german: 'Wohin möchtest du reisen?', pronunciation: 'فوهين موشتست دو رايزن', arabic: 'إلى أين تود السفر؟', speakText: 'Wohin möchtest du reisen?' },
  { id: 57, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. in die USA — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die USA', isPlural: true, german: 'Ich möchte in die USA reisen.', pronunciation: 'إيش موشته إن دي أو إس آه رايزن', arabic: 'أنا أود السفر إلى الولايات المتحدة.', speakText: 'Ich möchte in die USA reisen.' },

  // 6. in die Bank
  { id: 58, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. in die Bank — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bank', isPlural: false, german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 59, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. in die Bank — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bank', isPlural: false, german: 'Ich gehe jetzt in die Bank.', pronunciation: 'إيش غيه يتست إن دي بانك', arabic: 'أنا ذاهب إلى البنك الآن.', speakText: 'Ich gehe jetzt in die Bank.' },
  { id: 60, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. in die Bank — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bank', isPlural: false, german: 'Wohin muss er heute gehen?', pronunciation: 'فوهين موس إير هويته غين', arabic: 'إلى أين يجب أن يذهب اليوم؟', speakText: 'Wohin muss er heute gehen?' },
  { id: 61, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. in die Bank — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bank', isPlural: false, german: 'Er muss heute in die Bank gehen.', pronunciation: 'إير موس هويته إن دي بانك غين', arabic: 'هو يجب أن يذهب إلى البنك اليوم.', speakText: 'Er muss heute in die Bank gehen.' },

  // 7. in die Berge
  { id: 62, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. in die Berge — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Berge', isPlural: true, german: 'Wohin fahrt ihr im Winter?', pronunciation: 'فوهين فارت إير إم فينتر', arabic: 'إلى أين تذهبون في الشتاء؟', speakText: 'Wohin fahrt ihr im Winter?' },
  { id: 63, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. in die Berge — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Berge', isPlural: true, german: 'Wir fahren im Winter in die Berge.', pronunciation: 'فير فارن إم فينتر إن دي بيرغه', arabic: 'نحن نذهب إلى الجبال في الشتاء.', speakText: 'Wir fahren im Winter in die Berge.' },
  { id: 64, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. in die Berge — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Berge', isPlural: true, german: 'Wohin wandern sie am Sonntag?', pronunciation: 'فوهين فاندرن زي أم زونتاغ', arabic: 'إلى أين يذهبون للتنزه مشياً يوم الأحد؟', speakText: 'Wohin wandern sie am Sonntag?' },
  { id: 65, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. in die Berge — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Berge', isPlural: true, german: 'Sie wandern am Sonntag in die Berge.', pronunciation: 'زي فاندرن أم زونتاغ إن دي بيرغه', arabic: 'هم يذهبون للتنزه مشياً في الجبال يوم الأحد.', speakText: 'Sie wandern am Sonntag in die Berge.' },

  // 8. in die Bibliothek
  { id: 66, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. in die Bibliothek — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bibliothek', isPlural: false, german: 'Wohin gehst du zum Lernen?', pronunciation: 'فوهين غيست دو تسوم ليرنن', arabic: 'إلى أين تذهب للمذاكرة؟', speakText: 'Wohin gehst du zum Lernen?' },
  { id: 67, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. in die Bibliothek — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bibliothek', isPlural: false, german: 'Ich gehe zum Lernen in die Bibliothek.', pronunciation: 'إيش غيه تسوم ليرنن إن دي بيبليوتيك', arabic: 'أنا أذهب إلى المكتبة للمذاكرة.', speakText: 'Ich gehe zum Lernen in die Bibliothek.' },
  { id: 68, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. in die Bibliothek — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bibliothek', isPlural: false, german: 'Wohin bringt sie die Bücher?', pronunciation: 'فوهين برينغت زي دي بوشر', arabic: 'إلى أين تأخذ الكتب؟', speakText: 'Wohin bringt sie die Bücher?' },
  { id: 69, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. in die Bibliothek — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Bibliothek', isPlural: false, german: 'Sie bringt die Bücher in die Bibliothek.', pronunciation: 'زي برينغت دي بوشر إن دي بيبليوتيك', arabic: 'هي تأخذ الكتب إلى المكتبة.', speakText: 'Sie bringt die Bücher in die Bibliothek.' },

  // 9. in die Apotheke
  { id: 70, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. in die Apotheke — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Apotheke', isPlural: false, german: 'Wohin gehst du schnell?', pronunciation: 'فوهين غيست دو شنيل', arabic: 'إلى أين تذهب بسرعة؟', speakText: 'Wohin gehst du schnell?' },
  { id: 71, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. in die Apotheke — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Apotheke', isPlural: false, german: 'Ich gehe schnell in die Apotheke.', pronunciation: 'إيش غيه شنيل إن دي أبوتيكه', arabic: 'أنا ذاهب إلى الصيدلية بسرعة.', speakText: 'Ich gehe schnell in die Apotheke.' },
  { id: 72, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. in die Apotheke — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Apotheke', isPlural: false, german: 'Wohin schickst du deinen Sohn?', pronunciation: 'فوهين شيكست دو داينن زون', arabic: 'إلى أين ترسل ابنك؟', speakText: 'Wohin schickst du deinen Sohn?' },
  { id: 73, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. in die Apotheke — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Apotheke', isPlural: false, german: 'Ich schicke meinen Sohn in die Apotheke.', pronunciation: 'إيش شيكه ماينن زون إن دي أبوتيكه', arabic: 'أنا أرسل ابني إلى الصيدلية.', speakText: 'Ich schicke meinen Sohn in die Apotheke.' },

  // 10. in die Stadt
  { id: 74, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. in die Stadt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Stadt', isPlural: false, german: 'Wohin fahrt ihr heute Nachmittag?', pronunciation: 'فوهين فارت إير هويته ناخ ميتاغ', arabic: 'إلى أين تذهبون بعد ظهر اليوم؟', speakText: 'Wohin fahrt ihr heute Nachmittag?' },
  { id: 75, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. in die Stadt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Stadt', isPlural: false, german: 'Wir fahren heute Nachmittag in die Stadt.', pronunciation: 'فير فارن هويته ناخ ميتاغ إن دي شتات', arabic: 'نحن نذهب إلى المدينة بعد ظهر اليوم.', speakText: 'Wir fahren heute Nachmittag in die Stadt.' },
  { id: 76, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. in die Stadt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Stadt', isPlural: false, german: 'Wohin geht deine Schwester?', pronunciation: 'فوهين غيت داينه شفيستر', arabic: 'إلى أين تذهب أختك؟', speakText: 'Wohin geht deine Schwester?' },
  { id: 77, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. in die Stadt — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Stadt', isPlural: false, german: 'Meine Schwester geht in die Stadt.', pronunciation: 'ماينه شفيستر غيت إن دي شتات', arabic: 'أختي تذهب إلى المدينة.', speakText: 'Meine Schwester geht in die Stadt.' },

  // 11. in die Firma
  { id: 78, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. in die Firma — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Firma', isPlural: false, german: 'Wohin fährt dein Vater jeden Morgen?', pronunciation: 'فوهين فيرت داين فاتر يدن مورغن', arabic: 'إلى أين يذهب والدك كل صباح؟', speakText: 'Wohin fährt dein Vater jeden Morgen?' },
  { id: 79, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. in die Firma — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Firma', isPlural: false, german: 'Mein Vater fährt jeden Morgen in die Firma.', pronunciation: 'ماين فاتر فيرت يدن مورغن إن دي فيرما', arabic: 'والدي يذهب إلى الشركة كل صباح.', speakText: 'Mein Vater fährt jeden Morgen in die Firma.' },
  { id: 80, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. in die Firma — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Firma', isPlural: false, german: 'Wohin gehst du um acht Uhr?', pronunciation: 'فوهين غيست دو أوم آخت أور', arabic: 'إلى أين تذهب في الساعة الثامنة؟', speakText: 'Wohin gehst du um acht Uhr?' },
  { id: 81, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. in die Firma — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Firma', isPlural: false, german: 'Ich gehe um acht Uhr in die Firma.', pronunciation: 'إيش غيه أوم آخت أور إن دي فيرما', arabic: 'أنا أذهب إلى الشركة في الساعة الثامنة.', speakText: 'Ich gehe um acht Uhr in die Firma.' },

  // 12. in die Schweiz
  { id: 82, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. in die Schweiz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schweiz', isPlural: false, german: 'Wohin fährst du im Urlaub?', pronunciation: 'فوهين فيرست دو إم أورلاوب', arabic: 'إلى أين تسافر في الإجازة؟', speakText: 'Wohin fährst du im Urlaub?' },
  { id: 83, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. in die Schweiz — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Schweiz', isPlural: false, german: 'Ich fahre im Urlaub in die Schweiz.', pronunciation: 'إيش فاره إم أورلاوب إن دي شفايتس', arabic: 'أنا أسافر إلى سويسرا في الإجازة.', speakText: 'Ich fahre im Urlaub in die Schweiz.' },

  // 13. in die Universität
  { id: 84, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. in die Universität — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Universität', isPlural: false, german: 'Wohin geht dein Freund?', pronunciation: 'فوهين غيت داين فروينت', arabic: 'إلى أين يذهب صديقك؟', speakText: 'Wohin geht dein Freund?' },
  { id: 85, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. in die Universität — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Universität', isPlural: false, german: 'Er geht in die Universität.', pronunciation: 'إير غيت إن دي أونيفرزيتات', arabic: 'هو ذاهب إلى الجامعة.', speakText: 'Er geht in die Universität.' },

  // 14. in die Post
  { id: 86, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. in die Post — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Post', isPlural: false, german: 'Wohin bringst du den Brief?', pronunciation: 'فوهين برينغست دو دين بريف', arabic: 'إلى أين تأخذ الخطاب؟', speakText: 'Wohin bringst du den Brief?' },
  { id: 87, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. in die Post — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Post', isPlural: false, german: 'Ich bringe den Brief in die Post.', pronunciation: 'إيش برينغه دين بريف إن دي بوست', arabic: 'أنا آخذ الخطاب إلى مكتب البريد.', speakText: 'Ich bringe den Brief in die Post.' },

  // 15. in die Insel
  { id: 88, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. in die Insel — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Insel', isPlural: false, german: 'Wohin fahrt ihr mit dem Boot?', pronunciation: 'فوهين فارت إير ميت ديم بوت', arabic: 'إلى أين تذهبون بالقارب؟', speakText: 'Wohin fahrt ihr mit dem Boot?' },
  { id: 89, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. in die Insel — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Insel', isPlural: false, german: 'Wir fahren in die Insel.', pronunciation: 'فير فارن إن دي إنزل', arabic: 'نحن نذهب إلى الجزيرة.', speakText: 'Wir fahren in die Insel.' },

  // 16. in die Haltestelle
  { id: 90, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. in die Haltestelle — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Haltestelle', isPlural: false, german: 'Wohin läufst du jetzt?', pronunciation: 'فوهين لويفست دو يتست', arabic: 'إلى أين تركض الآن؟', speakText: 'Wohin läufst du jetzt?' },
  { id: 91, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. in die Haltestelle — جمل وأسئلة', categorySubtitle: 'بتيجي مع الكلمة اللي أداتها die', categoryGermanWord: 'die Haltestelle', isPlural: false, german: 'Ich laufe jetzt in die Haltestelle.', pronunciation: 'إيش لاوفه يتست إن دي هالته شتيله', arabic: 'أنا ذاهب إلى محطة التوقف الآن.', speakText: 'Ich laufe jetzt in die Haltestelle.' }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanWohinInPage() {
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