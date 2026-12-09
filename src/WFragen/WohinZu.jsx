import React, { useState } from 'react';

// قائمة بيانات Wohin + zu / zum / zur: الكلمات أولاً، ثم "أنا ذاهب إلى / أنا أذهب إلى"، ثم الأسئلة بـ Wohin، ثم لكل كلمة جملها وأسئلتها
const wohinZuZumZurData = [
  // القسم 1: كلمات zu / zum / zur
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'der Flughafen', german: 'zum Flughafen', pronunciation: 'تسوم فلوغ هافن', arabic: 'إلى المطار', speakText: 'zum Flughafen' },
  { id: 2, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'der Friseur', german: 'zum Friseur', pronunciation: 'تسوم فريزور', arabic: 'إلى الحلاق', speakText: 'zum Friseur' },
  { id: 3, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'der Bahnhof', german: 'zum Bahnhof', pronunciation: 'تسوم بانهوف', arabic: 'إلى محطة القطار', speakText: 'zum Bahnhof' },
  { id: 4, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'der Supermarkt', german: 'zum Supermarkt', pronunciation: 'تسوم زوبرماركت', arabic: 'إلى السوبر ماركت', speakText: 'zum Supermarkt' },
  { id: 5, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'der Sport', german: 'zum Sport', pronunciation: 'تسوم شبورت', arabic: 'إلى الرياضة', speakText: 'zum Sport' },
  { id: 6, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'der Arzt', german: 'zum Arzt', pronunciation: 'تسوم آرتست', arabic: 'إلى الطبيب', speakText: 'zum Arzt' },
  { id: 7, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'das Auto', german: 'zum Auto', pronunciation: 'تسوم آوتو', arabic: 'إلى السيارة', speakText: 'zum Auto' },
  { id: 8, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'die Arbeit', german: 'zur Arbeit', pronunciation: 'تسور آربايت', arabic: 'إلى العمل', speakText: 'zur Arbeit' },
  { id: 9, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'die Schule', german: 'zur Schule', pronunciation: 'تسور شوله', arabic: 'إلى المدرسة', speakText: 'zur Schule' },
  { id: 10, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'die Bibliothek', german: 'zur Bibliothek', pronunciation: 'تسور بيبليوتيك', arabic: 'إلى المكتبة', speakText: 'zur Bibliothek' },
  { id: 11, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'die Post', german: 'zur Post', pronunciation: 'تسور بوست', arabic: 'إلى مكتب البريد', speakText: 'zur Post' },
  { id: 12, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'die Apotheke', german: 'zur Apotheke', pronunciation: 'تسور أبوتيكه', arabic: 'إلى الصيدلية', speakText: 'zur Apotheke' },
  { id: 13, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu mir', german: 'zu mir', pronunciation: 'تسو مير', arabic: 'إليّ', speakText: 'zu mir' },
  { id: 14, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu dir', german: 'zu dir', pronunciation: 'تسو دير', arabic: 'إليك', speakText: 'zu dir' },
  { id: 15, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihr', german: 'zu ihr', pronunciation: 'تسو إير', arabic: 'إليها', speakText: 'zu ihr' },
  { id: 16, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihm', german: 'zu ihm', pronunciation: 'تسو إيم', arabic: 'إليه', speakText: 'zu ihm' },
  { id: 17, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihnen', german: 'zu ihnen', pronunciation: 'تسو إينن', arabic: 'إليهم', speakText: 'zu ihnen' },
  { id: 18, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Oma', german: 'zu Oma', pronunciation: 'تسو أوما', arabic: 'إلى الجدة', speakText: 'zu Oma' },
  { id: 19, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Baron', german: 'zu Baron', pronunciation: 'تسو بارون', arabic: 'إلى بارون', speakText: 'zu Baron' },
  { id: 20, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Bekannten', german: 'zu Bekannten', pronunciation: 'تسو بكاننتن', arabic: 'إلى المعارف', speakText: 'zu Bekannten' },
  // كلمات إضافية مع zu / zum / zur
  { id: 21, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'der Zahnarzt', german: 'zum Zahnarzt', pronunciation: 'تسوم تسان آرتست', arabic: 'إلى طبيب الأسنان', speakText: 'zum Zahnarzt' },
  { id: 22, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'das Rathaus', german: 'zum Rathaus', pronunciation: 'تسوم رات هاوس', arabic: 'إلى مبنى البلدية', speakText: 'zum Rathaus' },
  { id: 23, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zum = zu dem مع المذكر der والمحايد das، و zur = zu der مع المؤنث die', categoryGermanWord: 'die Universität', german: 'zur Universität', pronunciation: 'تسور أونيفرزيتيت', arabic: 'إلى الجامعة', speakText: 'zur Universität' },
  { id: 24, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu uns', german: 'zu uns', pronunciation: 'تسو أونس', arabic: 'إلينا', speakText: 'zu uns' },
  { id: 25, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات zu / zum / zur', categorySubtitle: 'zu مع الضمائر والأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Freunden', german: 'zu Freunden', pronunciation: 'تسو فرويندن', arabic: 'إلى الأصدقاء', speakText: 'zu Freunden' },

  // القسم 1.5: أنا ذاهب إلى ... / أنا أذهب إلى ... (zu / zum / zur)
  { id: 26, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'der Flughafen', german: 'Ich fahre zum Flughafen.', pronunciation: 'إش فاره تسوم فلوغ هافن', arabic: 'أنا ذاهب إلى المطار.', speakText: 'Ich fahre zum Flughafen.' },
  { id: 27, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'der Friseur', german: 'Ich gehe zum Friseur.', pronunciation: 'إش غيه تسوم فريزور', arabic: 'أنا ذاهب إلى الحلاق.', speakText: 'Ich gehe zum Friseur.' },
  { id: 28, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'der Bahnhof', german: 'Ich gehe zum Bahnhof.', pronunciation: 'إش غيه تسوم بانهوف', arabic: 'أنا ذاهب إلى محطة القطار.', speakText: 'Ich gehe zum Bahnhof.' },
  { id: 29, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'der Supermarkt', german: 'Ich gehe zum Supermarkt.', pronunciation: 'إش غيه تسوم زوبرماركت', arabic: 'أنا ذاهب إلى السوبر ماركت.', speakText: 'Ich gehe zum Supermarkt.' },
  { id: 30, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'der Sport', german: 'Ich gehe zum Sport.', pronunciation: 'إش غيه تسوم شبورت', arabic: 'أنا أذهب إلى الرياضة.', speakText: 'Ich gehe zum Sport.' },
  { id: 31, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'der Arzt', german: 'Ich gehe zum Arzt.', pronunciation: 'إش غيه تسوم آرتست', arabic: 'أنا ذاهب إلى الطبيب.', speakText: 'Ich gehe zum Arzt.' },
  { id: 32, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'das Auto', german: 'Ich gehe zum Auto.', pronunciation: 'إش غيه تسوم آوتو', arabic: 'أنا أذهب إلى السيارة.', speakText: 'Ich gehe zum Auto.' },
  { id: 33, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'die Arbeit', german: 'Ich fahre zur Arbeit.', pronunciation: 'إش فاره تسور آربايت', arabic: 'أنا أذهب إلى العمل.', speakText: 'Ich fahre zur Arbeit.' },
  { id: 34, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'die Schule', german: 'Ich gehe zur Schule.', pronunciation: 'إش غيه تسور شوله', arabic: 'أنا أذهب إلى المدرسة.', speakText: 'Ich gehe zur Schule.' },
  { id: 35, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'die Bibliothek', german: 'Ich gehe zur Bibliothek.', pronunciation: 'إش غيه تسور بيبليوتيك', arabic: 'أنا ذاهب إلى المكتبة.', speakText: 'Ich gehe zur Bibliothek.' },
  { id: 36, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'die Post', german: 'Ich gehe zur Post.', pronunciation: 'إش غيه تسور بوست', arabic: 'أنا ذاهب إلى مكتب البريد.', speakText: 'Ich gehe zur Post.' },
  { id: 37, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'die Apotheke', german: 'Ich gehe zur Apotheke.', pronunciation: 'إش غيه تسور أبوتيكه', arabic: 'أنا ذاهب إلى الصيدلية.', speakText: 'Ich gehe zur Apotheke.' },
  { id: 38, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu mir', german: 'Ich komme zu mir.', pronunciation: 'إش كومه تسو مير', arabic: 'أنا آتي إلى نفسي / منزلي.', speakText: 'Ich komme zu mir.' },
  { id: 39, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu dir', german: 'Ich komme zu dir.', pronunciation: 'إش كومه تسو دير', arabic: 'أنا آتٍ إليك.', speakText: 'Ich komme zu dir.' },
  { id: 40, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu ihr', german: 'Ich gehe zu ihr.', pronunciation: 'إش غيه تسو إير', arabic: 'أنا ذاهب إليها.', speakText: 'Ich gehe zu ihr.' },
  { id: 41, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu ihm', german: 'Ich gehe zu ihm.', pronunciation: 'إش غيه تسو إيم', arabic: 'أنا ذاهب إليه.', speakText: 'Ich gehe zu ihm.' },
  { id: 42, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu ihnen', german: 'Ich gehe zu ihnen.', pronunciation: 'إش غيه تسو إينن', arabic: 'أنا ذاهب إليهم.', speakText: 'Ich gehe zu ihnen.' },
  { id: 43, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu Oma', german: 'Ich fahre zu Oma.', pronunciation: 'إش فاره تسو أوما', arabic: 'أنا ذاهب إلى الجدة.', speakText: 'Ich fahre zu Oma.' },
  { id: 44, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu Baron', german: 'Ich gehe zu Baron.', pronunciation: 'إش غيه تسو بارون', arabic: 'أنا ذاهب إلى بارون.', speakText: 'Ich gehe zu Baron.' },
  { id: 45, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu Bekannten', german: 'Ich fahre zu Bekannten.', pronunciation: 'إش فاره تسو بكاننتن', arabic: 'أنا أذهب إلى معارفي.', speakText: 'Ich fahre zu Bekannten.' },
  { id: 46, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'der Zahnarzt', german: 'Ich gehe zum Zahnarzt.', pronunciation: 'إش غيه تسوم تسان آرتست', arabic: 'أنا ذاهب إلى طبيب الأسنان.', speakText: 'Ich gehe zum Zahnarzt.' },
  { id: 47, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'das Rathaus', german: 'Ich gehe zum Rathaus.', pronunciation: 'إش غيه تسوم رات هاوس', arabic: 'أنا ذاهب إلى مبنى البلدية.', speakText: 'Ich gehe zum Rathaus.' },
  { id: 48, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'die Universität', german: 'Ich gehe zur Universität.', pronunciation: 'إش غيه تسور أونيفرزيتيت', arabic: 'أنا أذهب إلى الجامعة.', speakText: 'Ich gehe zur Universität.' },
  { id: 49, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu uns', german: 'Ich komme zu uns.', pronunciation: 'إش كومه تسو أونس', arabic: 'أنا آتٍ إلينا.', speakText: 'Ich komme zu uns.' },
  { id: 50, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (zu / zum / zur)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع zu / zum / zur', categoryGermanWord: 'zu Freunden', german: 'Ich gehe zu Freunden.', pronunciation: 'إش غيه تسو فرويندن', arabic: 'أنا أذهب إلى أصدقائي.', speakText: 'Ich gehe zu Freunden.' },

  // القسم 2: أسئلة بـ Wohin
  { id: 51, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehst du morgen früh?', pronunciation: 'فوهين غيست دو مورغن فروه', arabic: 'إلى أين تذهب غداً صباحاً؟', speakText: 'Wohin gehst du morgen früh?' },
  { id: 52, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin fährst du jetzt?', pronunciation: 'فوهين فيرست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin fährst du jetzt?' },
  { id: 53, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehen die Kinder am Nachmittag?', pronunciation: 'فوهين غين دي كيندر أم ناخ ميتاغ', arabic: 'إلى أين يذهب الأطفال بعد الظهر؟', speakText: 'Wohin gehen die Kinder am Nachmittag?' },
  { id: 54, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin kommst du heute Abend?', pronunciation: 'فوهين كومست دو هويته آبنت', arabic: 'إلى أين تأتي هذا المساء؟', speakText: 'Wohin kommst du heute Abend?' },
  { id: 55, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin muss dein Bruder fahren?', pronunciation: 'فوهين موس داين برودر فارن', arabic: 'إلى أين يجب أن يذهب أخوك؟', speakText: 'Wohin muss dein Bruder fahren?' },

  // القسم 3: لكل كلمة جملها وأسئلتها على zu / zum / zur
  // 1. zum Flughafen
  { id: 56, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. zum Flughafen — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Flughafen', german: 'Wohin fährst du früh am Morgen?', pronunciation: 'فوهين فيرست دو فروه أم مورغن', arabic: 'إلى أين تذهب في الصباح الباكر؟', speakText: 'Wohin fährst du früh am Morgen?' },
  { id: 57, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. zum Flughafen — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Flughafen', german: 'Ich fahre zum Flughafen.', pronunciation: 'إش فاره تسوم فلوغ هافن', arabic: 'أنا أذهب إلى المطار.', speakText: 'Ich fahre zum Flughafen.' },
  { id: 58, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. zum Flughafen — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Flughafen', german: 'Wohin bringt das Taxi die Gäste?', pronunciation: 'فوهين برينغت داس تاكسي دي غيسته', arabic: 'إلى أين تأخذ سيارة الأجرة الضيوف؟', speakText: 'Wohin bringt das Taxi die Gäste?' },
  { id: 59, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. zum Flughafen — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Flughafen', german: 'Es bringt sie zum Flughafen.', pronunciation: 'إس برينغت زي تسوم فلوغ هافن', arabic: 'هي تأخذهم إلى المطار.', speakText: 'Es bringt sie zum Flughafen.' },

  // 2. zum Friseur
  { id: 60, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. zum Friseur — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Friseur', german: 'Wohin gehst du am Donnerstag?', pronunciation: 'فوهين غيست دو أم دونرستاغ', arabic: 'إلى أين تذهب يوم الخميس؟', speakText: 'Wohin gehst du am Donnerstag?' },
  { id: 61, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. zum Friseur — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Friseur', german: 'Ich gehe zum Friseur.', pronunciation: 'إش غيه تسوم فريزور', arabic: 'أنا أذهب إلى الحلاق.', speakText: 'Ich gehe zum Friseur.' },
  { id: 62, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. zum Friseur — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Friseur', german: 'Wohin geht dein Bruder?', pronunciation: 'فوهين غيت داين برودر', arabic: 'إلى أين يذهب أخوك؟', speakText: 'Wohin geht dein Bruder?' },
  { id: 63, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. zum Friseur — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Friseur', german: 'Er geht zum Friseur.', pronunciation: 'إير غيت تسوم فريزور', arabic: 'هو يذهب إلى الحلاق.', speakText: 'Er geht zum Friseur.' },

  // 3. zum Bahnhof
  { id: 64, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. zum Bahnhof — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Bahnhof', german: 'Wohin läufst du so schnell?', pronunciation: 'فوهين لويفست دو زو شنيل', arabic: 'إلى أين تركض بهذه السرعة؟', speakText: 'Wohin läufst du so schnell?' },
  { id: 65, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. zum Bahnhof — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Bahnhof', german: 'Ich gehe zum Bahnhof.', pronunciation: 'إش غيه تسوم بانهوف', arabic: 'أنا أذهب إلى محطة القطار.', speakText: 'Ich gehe zum Bahnhof.' },
  { id: 66, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. zum Bahnhof — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Bahnhof', german: 'Wohin fahrt ihr mit dem Bus?', pronunciation: 'فوهين فارت إير ميت ديم بوس', arabic: 'إلى أين تذهبون بالباص؟', speakText: 'Wohin fahrt ihr mit dem Bus?' },
  { id: 67, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. zum Bahnhof — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Bahnhof', german: 'Wir fahren zum Bahnhof.', pronunciation: 'فير فارن تسوم بانهوف', arabic: 'نحن نذهب إلى محطة القطار.', speakText: 'Wir fahren zum Bahnhof.' },

  // 4. zum Supermarkt
  { id: 68, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. zum Supermarkt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Supermarkt', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 69, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. zum Supermarkt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Supermarkt', german: 'Ich gehe zum Supermarkt.', pronunciation: 'إش غيه تسوم زوبرماركت', arabic: 'أنا أذهب إلى السوبر ماركت.', speakText: 'Ich gehe zum Supermarkt.' },
  { id: 70, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. zum Supermarkt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Supermarkt', german: 'Wohin fährt deine Mutter?', pronunciation: 'فوهين فيرت داينه موتر', arabic: 'إلى أين تذهب والدتك؟', speakText: 'Wohin fährt deine Mutter?' },
  { id: 71, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. zum Supermarkt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Supermarkt', german: 'Sie fährt zum Supermarkt.', pronunciation: 'زي فيرت تسوم زوبرماركت', arabic: 'هي تذهب إلى السوبر ماركت.', speakText: 'Sie fährt zum Supermarkt.' },

  // 5. zum Sport
  { id: 72, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. zum Sport — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Sport', german: 'Wohin gehst du am Dienstag?', pronunciation: 'فوهين غيست دو أم دينستاغ', arabic: 'إلى أين تذهب يوم الثلاثاء؟', speakText: 'Wohin gehst du am Dienstag?' },
  { id: 73, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. zum Sport — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Sport', german: 'Ich gehe zum Sport.', pronunciation: 'إش غيه تسوم شبورت', arabic: 'أنا أذهب إلى الرياضة.', speakText: 'Ich gehe zum Sport.' },
  { id: 74, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. zum Sport — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Sport', german: 'Wohin gehen die Kinder?', pronunciation: 'فوهين غين دي كيندر', arabic: 'إلى أين يذهب الأطفال؟', speakText: 'Wohin gehen die Kinder?' },
  { id: 75, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. zum Sport — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Sport', german: 'Sie gehen zum Sport.', pronunciation: 'زي غين تسوم شبورت', arabic: 'هم يذهبون إلى الرياضة.', speakText: 'Sie gehen zum Sport.' },

  // 6. zum Arzt
  { id: 76, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. zum Arzt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Arzt', german: 'Wohin musst du heute gehen?', pronunciation: 'فوهين موسست دو هويته غين', arabic: 'إلى أين يجب أن تذهب اليوم؟', speakText: 'Wohin musst du heute gehen?' },
  { id: 77, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. zum Arzt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Arzt', german: 'Ich gehe zum Arzt.', pronunciation: 'إش غيه تسوم آرتست', arabic: 'أنا أذهب إلى الطبيب.', speakText: 'Ich gehe zum Arzt.' },
  { id: 78, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. zum Arzt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Arzt', german: 'Wohin fährt dein Großvater?', pronunciation: 'فوهين فيرت داين غروس فاتر', arabic: 'إلى أين يذهب جدك؟', speakText: 'Wohin fährt dein Großvater?' },
  { id: 79, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. zum Arzt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Arzt', german: 'Er fährt zum Arzt.', pronunciation: 'إير فيرت تسوم آرتست', arabic: 'هو يذهب إلى الطبيب.', speakText: 'Er fährt zum Arzt.' },

  // 7. zum Auto
  { id: 80, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. zum Auto — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المحايد das', categoryGermanWord: 'das Auto', german: 'Wohin gehst du mit den Taschen?', pronunciation: 'فوهين غيست دو ميت دين تاشن', arabic: 'إلى أين تذهب بالحقائب؟', speakText: 'Wohin gehst du mit den Taschen?' },
  { id: 81, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. zum Auto — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المحايد das', categoryGermanWord: 'das Auto', german: 'Ich gehe zum Auto.', pronunciation: 'إش غيه تسوم آوتو', arabic: 'أنا أذهب إلى السيارة.', speakText: 'Ich gehe zum Auto.' },
  { id: 82, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. zum Auto — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المحايد das', categoryGermanWord: 'das Auto', german: 'Wohin laufen wir jetzt?', pronunciation: 'فوهين لاوفن فير يتست', arabic: 'إلى أين نركض الآن؟', speakText: 'Wohin laufen wir jetzt?' },
  { id: 83, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. zum Auto — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المحايد das', categoryGermanWord: 'das Auto', german: 'Wir laufen zum Auto.', pronunciation: 'فير لاوفن تسوم آوتو', arabic: 'نحن نركض إلى السيارة.', speakText: 'Wir laufen zum Auto.' },

  // 8. zur Arbeit
  { id: 84, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. zur Arbeit — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Arbeit', german: 'Wohin fährst du jeden Morgen?', pronunciation: 'فوهين فيرست دو يدن مورغن', arabic: 'إلى أين تذهب كل صباح؟', speakText: 'Wohin fährst du jeden Morgen?' },
  { id: 85, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. zur Arbeit — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Arbeit', german: 'Ich fahre zur Arbeit.', pronunciation: 'إش فاره تسور آربايت', arabic: 'أنا أذهب إلى العمل.', speakText: 'Ich fahre zur Arbeit.' },
  { id: 86, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. zur Arbeit — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Arbeit', german: 'Wohin geht deine Schwester?', pronunciation: 'فوهين غيت داينه شفيستر', arabic: 'إلى أين تذهب أختك؟', speakText: 'Wohin geht deine Schwester?' },
  { id: 87, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. zur Arbeit — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Arbeit', german: 'Sie geht zur Arbeit.', pronunciation: 'زي غيت تسور آربايت', arabic: 'هي تذهب إلى العمل.', speakText: 'Sie geht zur Arbeit.' },

  // 9. zur Schule
  { id: 88, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. zur Schule — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Schule', german: 'Wohin gehen die Kinder um acht Uhr?', pronunciation: 'فوهين غين دي كيندر أوم آخت أور', arabic: 'إلى أين يذهب الأطفال في الساعة الثامنة؟', speakText: 'Wohin gehen die Kinder um acht Uhr?' },
  { id: 89, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. zur Schule — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Schule', german: 'Sie gehen zur Schule.', pronunciation: 'زي غين تسور شوله', arabic: 'هم يذهبون إلى المدرسة.', speakText: 'Sie gehen zur Schule.' },
  { id: 90, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. zur Schule — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Schule', german: 'Wohin fährst du mit dem Fahrrad?', pronunciation: 'فوهين فيرست دو ميت ديم فارات', arabic: 'إلى أين تذهب بالدراجة؟', speakText: 'Wohin fährst du mit dem Fahrrad?' },
  { id: 91, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. zur Schule — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Schule', german: 'Ich fahre zur Schule.', pronunciation: 'إش فاره تسور شوله', arabic: 'أنا أذهب إلى المدرسة.', speakText: 'Ich fahre zur Schule.' },

  // 10. zur Bibliothek
  { id: 92, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. zur Bibliothek — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Bibliothek', german: 'Wohin gehst du heute Nachmittag?', pronunciation: 'فوهين غيست دو هويته ناخ ميتاغ', arabic: 'إلى أين تذهب بعد ظهر اليوم؟', speakText: 'Wohin gehst du heute Nachmittag?' },
  { id: 93, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. zur Bibliothek — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Bibliothek', german: 'Ich gehe zur Bibliothek.', pronunciation: 'إش غيه تسور بيبليوتيك', arabic: 'أنا أذهب إلى المكتبة.', speakText: 'Ich gehe zur Bibliothek.' },
  { id: 94, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. zur Bibliothek — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Bibliothek', german: 'Wohin geht sie mit dem Buch?', pronunciation: 'فوهين غيت زي ميت ديم بوخ', arabic: 'إلى أين تذهب هي بالكتاب؟', speakText: 'Wohin geht sie mit dem Buch?' },
  { id: 95, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. zur Bibliothek — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Bibliothek', german: 'Sie geht zur Bibliothek.', pronunciation: 'زي غيت تسور بيبليوتيك', arabic: 'هي تذهب إلى المكتبة.', speakText: 'Sie geht zur Bibliothek.' },

  // 11. zur Post
  { id: 96, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. zur Post — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Post', german: 'Wohin gehst du mit dem Brief?', pronunciation: 'فوهين غيست دو ميت ديم بريف', arabic: 'إلى أين تذهب بالخطاب؟', speakText: 'Wohin gehst du mit dem Brief?' },
  { id: 97, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. zur Post — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Post', german: 'Ich gehe zur Post.', pronunciation: 'إش غيه تسور بوست', arabic: 'أنا أذهب إلى مكتب البريد.', speakText: 'Ich gehe zur Post.' },
  { id: 98, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. zur Post — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Post', german: 'Wohin fährt dein Vater?', pronunciation: 'فوهين فيرت داين فاتر', arabic: 'إلى أين يذهب والدك؟', speakText: 'Wohin fährt dein Vater?' },
  { id: 99, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. zur Post — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Post', german: 'Er fährt zur Post.', pronunciation: 'إير فيرت تسور بوست', arabic: 'هو يذهب إلى مكتب البريد.', speakText: 'Er fährt zur Post.' },

  // 12. zur Apotheke
  { id: 100, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. zur Apotheke — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Apotheke', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 101, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. zur Apotheke — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Apotheke', german: 'Ich gehe zur Apotheke.', pronunciation: 'إش غيه تسور أبوتيكه', arabic: 'أنا أذهب إلى الصيدلية.', speakText: 'Ich gehe zur Apotheke.' },
  { id: 102, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. zur Apotheke — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Apotheke', german: 'Wohin schickt sie ihren Sohn?', pronunciation: 'فوهين شيكت زي إيرن زون', arabic: 'إلى أين ترسل ابنها؟', speakText: 'Wohin schickt sie ihren Sohn?' },
  { id: 103, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. zur Apotheke — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Apotheke', german: 'Sie schickt ihn zur Apotheke.', pronunciation: 'زي شيكت إين تسور أبوتيكه', arabic: 'هي ترسله إلى الصيدلية.', speakText: 'Sie schickt ihn zur Apotheke.' },

  // 13. zu mir
  { id: 104, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. zu mir — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu mir', german: 'Wohin kommst du heute Abend?', pronunciation: 'فوهين كومست دو هويته آبنت', arabic: 'إلى أين تأتي هذا المساء؟', speakText: 'Wohin kommst du heute Abend?' },
  { id: 105, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. zu mir — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu mir', german: 'Ich komme zu mir nach Hause.', pronunciation: 'إش كومه تسو مير ناخ هاوزه', arabic: 'أنا آتي إلى منزلي.', speakText: 'Ich komme zu mir nach Hause.' },
  { id: 106, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. zu mir — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu mir', german: 'Wohin soll dein Freund kommen?', pronunciation: 'فوهين زول داين فروينت كومن', arabic: 'إلى أين يجب أن يأتي صديقك؟', speakText: 'Wohin soll dein Freund kommen?' },
  { id: 107, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. zu mir — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu mir', german: 'Er kommt zu mir.', pronunciation: 'إير كومت تسو مير', arabic: 'هو يأتي إليّ.', speakText: 'Er kommt zu mir.' },

  // 14. zu dir
  { id: 108, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. zu dir — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu dir', german: 'Wohin komme ich um acht Uhr?', pronunciation: 'فوهين كومه إش أوم آخت أور', arabic: 'إلى أين آتي في الساعة الثامنة؟', speakText: 'Wohin komme ich um acht Uhr?' },
  { id: 109, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. zu dir — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu dir', german: 'Du kommst zu dir nach Hause.', pronunciation: 'دو كومست تسو دير ناخ هاوزه', arabic: 'أنت تأتي إلى منزلك.', speakText: 'Du kommst zu dir nach Hause.' },
  { id: 110, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. zu dir — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu dir', german: 'Wohin gehen wir heute?', pronunciation: 'فوهين غين فير هويته', arabic: 'إلى أين نذهب اليوم؟', speakText: 'Wohin gehen wir heute?' },
  { id: 111, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. zu dir — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu dir', german: 'Wir kommen zu dir.', pronunciation: 'فير كومن تسو دير', arabic: 'نحن نأتي إليك.', speakText: 'Wir kommen zu dir.' },

  // 15. zu ihr
  { id: 112, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. zu ihr — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihr', german: 'Wohin gehst du am Nachmittag?', pronunciation: 'فوهين غيست دو أم ناخ ميتاغ', arabic: 'إلى أين تذهب بعد الظهر؟', speakText: 'Wohin gehst du am Nachmittag?' },
  { id: 113, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. zu ihr — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihr', german: 'Ich gehe zu ihr.', pronunciation: 'إش غيه تسو إير', arabic: 'أنا أذهب إليها.', speakText: 'Ich gehe zu ihr.' },
  { id: 114, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. zu ihr — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihr', german: 'Wohin fahren die Mädchen?', pronunciation: 'فوهين فارن دي ميدشن', arabic: 'إلى أين تذهب الفتيات؟', speakText: 'Wohin fahren die Mädchen?' },
  { id: 115, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. zu ihr — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihr', german: 'Sie fahren zu ihr.', pronunciation: 'زي فارن تسو إير', arabic: 'هن يذهبن إليها.', speakText: 'Sie fahren zu ihr.' },

  // 16. zu ihm
  { id: 116, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. zu ihm — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihm', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 117, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. zu ihm — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihm', german: 'Ich gehe zu ihm.', pronunciation: 'إش غيه تسو إيم', arabic: 'أنا أذهب إليه.', speakText: 'Ich gehe zu ihm.' },
  { id: 118, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. zu ihm — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihm', german: 'Wohin läuft der Junge?', pronunciation: 'فوهين لويفت در يونغه', arabic: 'إلى أين يركض الولد؟', speakText: 'Wohin läuft der Junge?' },
  { id: 119, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. zu ihm — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihm', german: 'Er läuft zu ihm.', pronunciation: 'إير لويفت تسو إيم', arabic: 'هو يركض إليه.', speakText: 'Er läuft zu ihm.' },

  // 17. zu ihnen
  { id: 120, categoryNum: 3, categoryBadgeNum: 17, categoryTitle: '17. zu ihnen — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihnen', german: 'Wohin fahrt ihr am Freitag?', pronunciation: 'فوهين فارت إير أم فرايتاغ', arabic: 'إلى أين تذهبون يوم الجمعة؟', speakText: 'Wohin fahrt ihr am Freitag?' },
  { id: 121, categoryNum: 3, categoryBadgeNum: 17, categoryTitle: '17. zu ihnen — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihnen', german: 'Wir fahren zu ihnen.', pronunciation: 'فير فارن تسو إينن', arabic: 'نحن نذهب إليهم.', speakText: 'Wir fahren zu ihnen.' },
  { id: 122, categoryNum: 3, categoryBadgeNum: 17, categoryTitle: '17. zu ihnen — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihnen', german: 'Wohin gehst du am Abend?', pronunciation: 'فوهين غيست دو أم آبنت', arabic: 'إلى أين تذهب في المساء؟', speakText: 'Wohin gehst du am Abend?' },
  { id: 123, categoryNum: 3, categoryBadgeNum: 17, categoryTitle: '17. zu ihnen — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu ihnen', german: 'Ich gehe zu ihnen.', pronunciation: 'إش غيه تسو إينن', arabic: 'أنا أذهب إليهم.', speakText: 'Ich gehe zu ihnen.' },

  // 18. zu Oma
  { id: 124, categoryNum: 3, categoryBadgeNum: 18, categoryTitle: '18. zu Oma — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Oma', german: 'Wohin fahrt ihr am Sonntag?', pronunciation: 'فوهين فارت إير أم زونتاغ', arabic: 'إلى أين تذهبون يوم الأحد؟', speakText: 'Wohin fahrt ihr am Sonntag?' },
  { id: 125, categoryNum: 3, categoryBadgeNum: 18, categoryTitle: '18. zu Oma — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Oma', german: 'Wir fahren zu Oma.', pronunciation: 'فير فارن تسو أوما', arabic: 'نحن نذهب إلى الجدة.', speakText: 'Wir fahren zu Oma.' },
  { id: 126, categoryNum: 3, categoryBadgeNum: 18, categoryTitle: '18. zu Oma — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Oma', german: 'Wohin geht das Kind?', pronunciation: 'فوهين غيت داس كينت', arabic: 'إلى أين يذهب الطفل؟', speakText: 'Wohin geht das Kind?' },
  { id: 127, categoryNum: 3, categoryBadgeNum: 18, categoryTitle: '18. zu Oma — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Oma', german: 'Es geht zu Oma.', pronunciation: 'إس غيت تسو أوما', arabic: 'هو/هي يذهب إلى الجدة.', speakText: 'Es geht zu Oma.' },

  // 19. zu Baron
  { id: 128, categoryNum: 3, categoryBadgeNum: 19, categoryTitle: '19. zu Baron — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Baron', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 129, categoryNum: 3, categoryBadgeNum: 19, categoryTitle: '19. zu Baron — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Baron', german: 'Ich gehe zu Baron.', pronunciation: 'إش غيه تسو بارون', arabic: 'أنا أذهب إلى بارون.', speakText: 'Ich gehe zu Baron.' },
  { id: 130, categoryNum: 3, categoryBadgeNum: 19, categoryTitle: '19. zu Baron — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Baron', german: 'Wohin fährt sie heute?', pronunciation: 'فوهين فيرت زي هويته', arabic: 'إلى أين تذهب هي اليوم؟', speakText: 'Wohin fährt sie heute?' },
  { id: 131, categoryNum: 3, categoryBadgeNum: 19, categoryTitle: '19. zu Baron — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Baron', german: 'Sie fährt zu Baron.', pronunciation: 'زي فيرت تسو بارون', arabic: 'هي تذهب إلى بارون.', speakText: 'Sie fährt zu Baron.' },

  // 20. zu Bekannten
  { id: 132, categoryNum: 3, categoryBadgeNum: 20, categoryTitle: '20. zu Bekannten — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Bekannten', german: 'Wohin fahrt ihr am Abend?', pronunciation: 'فوهين فارت إير أم آبنت', arabic: 'إلى أين تذهبون في المساء؟', speakText: 'Wohin fahrt ihr am Abend?' },
  { id: 133, categoryNum: 3, categoryBadgeNum: 20, categoryTitle: '20. zu Bekannten — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Bekannten', german: 'Wir fahren zu Bekannten.', pronunciation: 'فير فارن تسو بكاننتن', arabic: 'نحن نذهب إلى معارفنا.', speakText: 'Wir fahren zu Bekannten.' },
  { id: 134, categoryNum: 3, categoryBadgeNum: 20, categoryTitle: '20. zu Bekannten — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Bekannten', german: 'Wohin geht dein Vater?', pronunciation: 'فوهين غيت داين فاتر', arabic: 'إلى أين يذهب والدك؟', speakText: 'Wohin geht dein Vater?' },
  { id: 135, categoryNum: 3, categoryBadgeNum: 20, categoryTitle: '20. zu Bekannten — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Bekannten', german: 'Er geht zu Bekannten.', pronunciation: 'إير غيت تسو بكاننتن', arabic: 'هو يذهب إلى معارفه.', speakText: 'Er geht zu Bekannten.' },

  // 21. zum Zahnarzt
  { id: 136, categoryNum: 3, categoryBadgeNum: 21, categoryTitle: '21. zum Zahnarzt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Zahnarzt', german: 'Wohin gehst du morgen?', pronunciation: 'فوهين غيست دو مورغن', arabic: 'إلى أين تذهب غداً؟', speakText: 'Wohin gehst du morgen?' },
  { id: 137, categoryNum: 3, categoryBadgeNum: 21, categoryTitle: '21. zum Zahnarzt — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المذكر der', categoryGermanWord: 'der Zahnarzt', german: 'Ich gehe morgen zum Zahnarzt.', pronunciation: 'إش غيه مورغن تسوم تسان آرتست', arabic: 'أنا أذهب إلى طبيب الأسنان غداً.', speakText: 'Ich gehe morgen zum Zahnarzt.' },

  // 22. zum Rathaus
  { id: 138, categoryNum: 3, categoryBadgeNum: 22, categoryTitle: '22. zum Rathaus — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المحايد das', categoryGermanWord: 'das Rathaus', german: 'Wohin fahrt ihr heute?', pronunciation: 'فوهين فارت إير هويته', arabic: 'إلى أين تذهبون اليوم؟', speakText: 'Wohin fahrt ihr heute?' },
  { id: 139, categoryNum: 3, categoryBadgeNum: 22, categoryTitle: '22. zum Rathaus — جمل وأسئلة', categorySubtitle: 'zum = zu dem مع المحايد das', categoryGermanWord: 'das Rathaus', german: 'Wir fahren heute zum Rathaus.', pronunciation: 'فير فارن هويته تسوم رات هاوس', arabic: 'نحن نذهب إلى مبنى البلدية اليوم.', speakText: 'Wir fahren heute zum Rathaus.' },

  // 23. zur Universität
  { id: 140, categoryNum: 3, categoryBadgeNum: 23, categoryTitle: '23. zur Universität — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Universität', german: 'Wohin fährst du am Morgen?', pronunciation: 'فوهين فيرست دو أم مورغن', arabic: 'إلى أين تذهب في الصباح؟', speakText: 'Wohin fährst du am Morgen?' },
  { id: 141, categoryNum: 3, categoryBadgeNum: 23, categoryTitle: '23. zur Universität — جمل وأسئلة', categorySubtitle: 'zur = zu der مع المؤنث die', categoryGermanWord: 'die Universität', german: 'Ich fahre am Morgen zur Universität.', pronunciation: 'إش فاره أم مورغن تسور أونيفرزيتيت', arabic: 'أنا أذهب إلى الجامعة في الصباح.', speakText: 'Ich fahre am Morgen zur Universität.' },

  // 24. zu uns
  { id: 142, categoryNum: 3, categoryBadgeNum: 24, categoryTitle: '24. zu uns — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu uns', german: 'Wohin kommst du am Abend?', pronunciation: 'فوهين كومست دو أم آبنت', arabic: 'إلى أين تأتي في المساء؟', speakText: 'Wohin kommst du am Abend?' },
  { id: 143, categoryNum: 3, categoryBadgeNum: 24, categoryTitle: '24. zu uns — جمل وأسئلة', categorySubtitle: 'zu مع الضمائر بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu uns', german: 'Ich komme am Abend zu uns.', pronunciation: 'إش كومه أم آبنت تسو أونس', arabic: 'أنا آتي إلينا في المساء.', speakText: 'Ich komme am Abend zu uns.' },

  // 25. zu Freunden
  { id: 144, categoryNum: 3, categoryBadgeNum: 25, categoryTitle: '25. zu Freunden — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Freunden', german: 'Wohin fahrt ihr am Wochenende?', pronunciation: 'فوهين فارت إير أم فوخن إنده', arabic: 'إلى أين تذهبون في عطلة نهاية الأسبوع؟', speakText: 'Wohin fahrt ihr am Wochenende?' },
  { id: 145, categoryNum: 3, categoryBadgeNum: 25, categoryTitle: '25. zu Freunden — جمل وأسئلة', categorySubtitle: 'zu مع الأسماء بتيجي في حالة Dativ من غير أداة', categoryGermanWord: 'zu Freunden', german: 'Wir fahren am Wochenende zu Freunden.', pronunciation: 'فير فارن أم فوخن إنده تسو فرويندن', arabic: 'نحن نذهب إلى أصدقائنا في عطلة نهاية الأسبوع.', speakText: 'Wir fahren am Wochenende zu Freunden.' }
].map((item, index) => ({ ...item, id: index + 1 }));

const topPrepItems = [
  { key: 'zu', word: 'zu', note: 'مع الضمائر والأسماء والأشخاص (Dativ) من غير أداة' },
  { key: 'zum', word: 'zum', note: 'اختصار zu dem مع المذكر der والمحايد das' },
  { key: 'zur', word: 'zur', note: 'اختصار zu der مع المؤنث die' }
];

export default function GermanWohinZuZumZurPage() {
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
    const tokens = [
      { word: 'der', color: '#00bfff' },
      { word: 'das', color: '#22c55e' },
      { word: 'die', color: '#ec4899' }
    ];

    const regex = new RegExp(`\\b(${tokens.map((t) => t.word).join('|')})\\b`, 'g');
    const parts = subtitle.split(regex);

    return (
      <span>
        {parts.map((part, idx) => {
          const matched = tokens.find((t) => t.word === part);
          if (matched) {
            return (
              <span key={idx} style={{ color: matched.color, fontWeight: 900 }}>
                {part}
              </span>
            );
          }
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        })}
      </span>
    );
  };

  const filteredData = wohinZuZumZurData.filter(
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
          margin-bottom: 14px;
          color: inherit;
        }
        .prep-stack {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          width: 90%;
          margin: 0 auto 18px auto;
        }
        .prep-stack-item {
          width: 100%;
          border: 1.5px solid currentColor;
          border-radius: 16px;
          padding: 8px 14px;
          background: transparent;
          color: inherit;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          box-sizing: border-box;
          transition: border-color 0.2s ease;
        }
        .prep-stack-item:hover {
          border-color: #00bfff;
        }
        .prep-stack-word {
          font-size: 1rem;
          font-weight: 900;
          color: #00bfff;
          direction: ltr;
        }
        .prep-stack-note {
          font-size: 0.85rem;
          font-weight: 700;
          color: inherit;
          direction: rtl;
          text-align: right;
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

      <h1 className="page-title">Wohin و zu - zum - zur</h1>

      {/* zu / zum / zur تحت بعض في أول الصفحة */}
      <div className="prep-stack">
        {topPrepItems.map((item) => (
          <button
            key={item.key}
            type="button"
            className="prep-stack-item"
            onClick={() => speakGerman(item.word)}
          >
            <span className="prep-stack-word">{item.word}</span>
            <span className="prep-stack-note">{item.note}</span>
          </button>
        ))}
      </div>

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