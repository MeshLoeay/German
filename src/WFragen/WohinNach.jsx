import React, { useState } from 'react';

// قائمة بيانات nach: الكلمات أولاً، ثم "أنا ذاهب إلى / أنا أذهب إلى"، ثم الأسئلة بـ Wohin، ثم لكل كلمة أسئلتها وإجاباتها على nach
const nachStudyData = [
  // القسم 1: كلمات nach
  { id: 1, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach links', german: 'nach links', pronunciation: 'ناخ لينكس', arabic: 'إلى اليسار', speakText: 'nach links' },
  { id: 2, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach rechts', german: 'nach rechts', pronunciation: 'ناخ ريشتس', arabic: 'إلى اليمين', speakText: 'nach rechts' },
  { id: 3, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach draußen', german: 'nach draußen', pronunciation: 'ناخ دراوسن', arabic: 'إلى الخارج', speakText: 'nach draußen' },
  { id: 4, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Süden', german: 'nach Süden', pronunciation: 'ناخ زودن', arabic: 'إلى الجنوب', speakText: 'nach Süden' },
  { id: 5, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Osten', german: 'nach Osten', pronunciation: 'ناخ أوستن', arabic: 'إلى الشرق', speakText: 'nach Osten' },
  { id: 6, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Westen', german: 'nach Westen', pronunciation: 'ناخ فيستن', arabic: 'إلى الغرب', speakText: 'nach Westen' },
  { id: 7, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Norden', german: 'nach Norden', pronunciation: 'ناخ نوردن', arabic: 'إلى الشمال', speakText: 'nach Norden' },
  { id: 8, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Europa', german: 'nach Europa', pronunciation: 'ناخ أوراوبا', arabic: 'إلى أوروبا', speakText: 'nach Europa' },
  { id: 9, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Asien', german: 'nach Asien', pronunciation: 'ناخ آزين', arabic: 'إلى آسيا', speakText: 'nach Asien' },
  { id: 10, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Amerika', german: 'nach Amerika', pronunciation: 'ناخ أمريكا', arabic: 'إلى أمريكا', speakText: 'nach Amerika' },
  { id: 11, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Deutschland', german: 'nach Deutschland', pronunciation: 'ناخ دويتشلاند', arabic: 'إلى ألمانيا', speakText: 'nach Deutschland' },
  { id: 12, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kroatien', german: 'nach Kroatien', pronunciation: 'ناخ كرواتين', arabic: 'إلى كرواتيا', speakText: 'nach Kroatien' },
  { id: 13, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach vorne', german: 'nach vorne', pronunciation: 'ناخ فورنه', arabic: 'إلى الأمام', speakText: 'nach vorne' },
  { id: 14, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach hinten', german: 'nach hinten', pronunciation: 'ناخ هينتن', arabic: 'إلى الخلف', speakText: 'nach hinten' },
  { id: 15, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach unten', german: 'nach unten', pronunciation: 'ناخ أونتن', arabic: 'إلى الأسفل', speakText: 'nach unten' },
  { id: 16, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach oben', german: 'nach oben', pronunciation: 'ناخ أوبن', arabic: 'إلى الأعلى', speakText: 'nach oben' },
  { id: 17, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Hause', german: 'nach Hause', pronunciation: 'ناخ هاوزه', arabic: 'إلى المنزل', speakText: 'nach Hause' },
  { id: 18, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Berlin', german: 'nach Berlin', pronunciation: 'ناخ برلين', arabic: 'إلى برلين', speakText: 'nach Berlin' },
  { id: 19, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach München', german: 'nach München', pronunciation: 'ناخ ميونشن', arabic: 'إلى ميونشن', speakText: 'nach München' },
  { id: 20, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Paris', german: 'nach Paris', pronunciation: 'ناخ باريس', arabic: 'إلى باريس', speakText: 'nach Paris' },
  // كلمات إضافية مع nach
  { id: 21, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Italien', german: 'nach Italien', pronunciation: 'ناخ إيتالين', arabic: 'إلى إيطاليا', speakText: 'nach Italien' },
  { id: 22, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Spanien', german: 'nach Spanien', pronunciation: 'ناخ شبانين', arabic: 'إلى إسبانيا', speakText: 'nach Spanien' },
  { id: 23, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach London', german: 'nach London', pronunciation: 'ناخ لندن', arabic: 'إلى لندن', speakText: 'nach London' },
  { id: 24, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Wien', german: 'nach Wien', pronunciation: 'ناخ فين', arabic: 'إلى فيينا', speakText: 'nach Wien' },
  { id: 25, categoryNum: 1, categoryBadgeNum: 1, categoryTitle: 'كلمات nach', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kairo', german: 'nach Kairo', pronunciation: 'ناخ كايرو', arabic: 'إلى القاهرة', speakText: 'nach Kairo' },

  // القسم 1.5: أنا ذاهب إلى ... / أنا أذهب إلى ... (nach ...)
  { id: 26, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach links', german: 'Ich gehe nach links.', pronunciation: 'إش غيه ناخ لينكس', arabic: 'أنا ذاهب إلى اليسار.', speakText: 'Ich gehe nach links.' },
  { id: 27, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach rechts', german: 'Ich gehe nach rechts.', pronunciation: 'إش غيه ناخ ريشتس', arabic: 'أنا ذاهب إلى اليمين.', speakText: 'Ich gehe nach rechts.' },
  { id: 28, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach draußen', german: 'Ich gehe nach draußen.', pronunciation: 'إش غيه ناخ دراوسن', arabic: 'أنا ذاهب إلى الخارج.', speakText: 'Ich gehe nach draußen.' },
  { id: 29, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Süden', german: 'Ich fahre nach Süden.', pronunciation: 'إش فاره ناخ زودن', arabic: 'أنا ذاهب إلى الجنوب.', speakText: 'Ich fahre nach Süden.' },
  { id: 30, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Osten', german: 'Ich fahre nach Osten.', pronunciation: 'إش فاره ناخ أوستن', arabic: 'أنا ذاهب إلى الشرق.', speakText: 'Ich fahre nach Osten.' },
  { id: 31, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Westen', german: 'Ich fahre nach Westen.', pronunciation: 'إش فاره ناخ فيستن', arabic: 'أنا ذاهب إلى الغرب.', speakText: 'Ich fahre nach Westen.' },
  { id: 32, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Norden', german: 'Ich fahre nach Norden.', pronunciation: 'إش فاره ناخ نوردن', arabic: 'أنا ذاهب إلى الشمال.', speakText: 'Ich fahre nach Norden.' },
  { id: 33, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Europa', german: 'Ich fliege nach Europa.', pronunciation: 'إش فليغه ناخ أوراوبا', arabic: 'أنا أذهب إلى أوروبا.', speakText: 'Ich fliege nach Europa.' },
  { id: 34, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Asien', german: 'Ich fliege nach Asien.', pronunciation: 'إش فليغه ناخ آزين', arabic: 'أنا أذهب إلى آسيا.', speakText: 'Ich fliege nach Asien.' },
  { id: 35, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Amerika', german: 'Ich fliege nach Amerika.', pronunciation: 'إش فليغه ناخ أمريكا', arabic: 'أنا أذهب إلى أمريكا.', speakText: 'Ich fliege nach Amerika.' },
  { id: 36, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Deutschland', german: 'Ich fahre nach Deutschland.', pronunciation: 'إش فاره ناخ دويتشلاند', arabic: 'أنا أذهب إلى ألمانيا.', speakText: 'Ich fahre nach Deutschland.' },
  { id: 37, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Kroatien', german: 'Ich fahre nach Kroatien.', pronunciation: 'إش فاره ناخ كرواتين', arabic: 'أنا أذهب إلى كرواتيا.', speakText: 'Ich fahre nach Kroatien.' },
  { id: 38, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach vorne', german: 'Ich gehe nach vorne.', pronunciation: 'إش غيه ناخ فورنه', arabic: 'أنا ذاهب إلى الأمام.', speakText: 'Ich gehe nach vorne.' },
  { id: 39, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach hinten', german: 'Ich gehe nach hinten.', pronunciation: 'إش غيه ناخ هينتن', arabic: 'أنا ذاهب إلى الخلف.', speakText: 'Ich gehe nach hinten.' },
  { id: 40, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach unten', german: 'Ich gehe nach unten.', pronunciation: 'إش غيه ناخ أونتن', arabic: 'أنا ذاهب إلى الأسفل.', speakText: 'Ich gehe nach unten.' },
  { id: 41, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach oben', german: 'Ich gehe nach oben.', pronunciation: 'إش غيه ناخ أوبن', arabic: 'أنا ذاهب إلى الأعلى.', speakText: 'Ich gehe nach oben.' },
  { id: 42, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Hause', german: 'Ich gehe nach Hause.', pronunciation: 'إش غيه ناخ هاوزه', arabic: 'أنا ذاهب إلى المنزل.', speakText: 'Ich gehe nach Hause.' },
  { id: 43, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Berlin', german: 'Ich fahre nach Berlin.', pronunciation: 'إش فاره ناخ برلين', arabic: 'أنا أذهب إلى برلين.', speakText: 'Ich fahre nach Berlin.' },
  { id: 44, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach München', german: 'Ich fahre nach München.', pronunciation: 'إش فاره ناخ ميونشن', arabic: 'أنا أذهب إلى ميونشن.', speakText: 'Ich fahre nach München.' },
  { id: 45, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Paris', german: 'Ich fliege nach Paris.', pronunciation: 'إش فليغه ناخ باريس', arabic: 'أنا أذهب إلى باريس.', speakText: 'Ich fliege nach Paris.' },
  { id: 46, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Italien', german: 'Ich fahre nach Italien.', pronunciation: 'إش فاره ناخ إيتالين', arabic: 'أنا أذهب إلى إيطاليا.', speakText: 'Ich fahre nach Italien.' },
  { id: 47, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Spanien', german: 'Ich fliege nach Spanien.', pronunciation: 'إش فليغه ناخ شبانين', arabic: 'أنا أذهب إلى إسبانيا.', speakText: 'Ich fliege nach Spanien.' },
  { id: 48, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach London', german: 'Ich fliege nach London.', pronunciation: 'إش فليغه ناخ لندن', arabic: 'أنا أذهب إلى لندن.', speakText: 'Ich fliege nach London.' },
  { id: 49, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Wien', german: 'Ich fahre nach Wien.', pronunciation: 'إش فاره ناخ فين', arabic: 'أنا أذهب إلى فيينا.', speakText: 'Ich fahre nach Wien.' },
  { id: 50, categoryNum: 1.5, categoryBadgeNum: 1, categoryTitle: 'أنا ذاهب إلى / أنا أذهب إلى (nach)', categorySubtitle: 'كل كلمة في صياغتها الأنسب مع الاتجاهات والمدن والدول', categoryGermanWord: 'nach Kairo', german: 'Ich fliege nach Kairo.', pronunciation: 'إش فليغه ناخ كايرو', arabic: 'أنا أذهب إلى القاهرة.', speakText: 'Ich fliege nach Kairo.' },

  // القسم 2: أسئلة بـ Wohin
  { id: 51, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehst du?', pronunciation: 'فوهين غيست دو', arabic: 'إلى أين تذهب؟', speakText: 'Wohin gehst du?' },
  { id: 52, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin fährst du?', pronunciation: 'فوهين فيرست دو', arabic: 'إلى أين تسافر أو تذهب بوسيلة مواصلات؟', speakText: 'Wohin fährst du?' },
  { id: 53, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin fliegst du im Urlaub?', pronunciation: 'فوهين فليغست دو إم أورلاوب', arabic: 'إلى أين تسافر بالطائرة في الإجازة؟', speakText: 'Wohin fliegst du im Urlaub?' },
  { id: 54, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin gehen wir jetzt?', pronunciation: 'فوهين غين فير يتست', arabic: 'إلى أين نذهب الآن؟', speakText: 'Wohin gehen wir jetzt?' },
  { id: 55, categoryNum: 2, categoryBadgeNum: 2, categoryTitle: 'أسئلة بـ Wohin', german: 'Wohin soll ich abbiegen?', pronunciation: 'فوهين زول إش أببيغن', arabic: 'إلى أين يجب أن أنعطف؟', speakText: 'Wohin soll ich abbiegen?' },

  // القسم 3: لكل كلمة أسئلتها وإجاباتها على nach
  // 1. nach links
  { id: 56, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. nach links — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach links', german: 'Wohin biege ich ab?', pronunciation: 'فوهين بيغه إش أب', arabic: 'إلى أين أنعطف؟', speakText: 'Wohin biege ich ab?' },
  { id: 57, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. nach links — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach links', german: 'Du biegst nach links ab.', pronunciation: 'دو بيغست ناخ لينكس أب', arabic: 'أنت تنعطف إلى اليسار.', speakText: 'Du biegst nach links ab.' },
  { id: 58, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. nach links — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach links', german: 'Wohin muss ich gehen?', pronunciation: 'فوهين موس إش غين', arabic: 'إلى أين يجب أن أذهب؟', speakText: 'Wohin muss ich gehen?' },
  { id: 59, categoryNum: 3, categoryBadgeNum: 1, categoryTitle: '1. nach links — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach links', german: 'Geh bitte nach links.', pronunciation: 'غي بيته ناخ لينكس', arabic: 'اذهب إلى اليسار من فضلك.', speakText: 'Geh bitte nach links.' },

  // 2. nach rechts
  { id: 60, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. nach rechts — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach rechts', german: 'Wohin fährt das Auto?', pronunciation: 'فوهين فيرت داس آوتو', arabic: 'إلى أين تتجه السيارة؟', speakText: 'Wohin fährt das Auto?' },
  { id: 61, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. nach rechts — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach rechts', german: 'Es fährt nach rechts.', pronunciation: 'إس فيرت ناخ ريشتس', arabic: 'هي تتجه إلى اليمين.', speakText: 'Es fährt nach rechts.' },
  { id: 62, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. nach rechts — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach rechts', german: 'Wohin soll ich schauen?', pronunciation: 'فوهين زول إش شاون', arabic: 'إلى أين يجب أن أنظر؟', speakText: 'Wohin soll ich schauen?' },
  { id: 63, categoryNum: 3, categoryBadgeNum: 2, categoryTitle: '2. nach rechts — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach rechts', german: 'Schau nach rechts.', pronunciation: 'شاو ناخ ريشتس', arabic: 'انظر إلى اليمين.', speakText: 'Schau nach rechts.' },

  // 3. nach draußen
  { id: 64, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. nach draußen — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach draußen', german: 'Wohin gehst du jetzt?', pronunciation: 'فوهين غيست دو يتست', arabic: 'إلى أين تذهب الآن؟', speakText: 'Wohin gehst du jetzt?' },
  { id: 65, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. nach draußen — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach draußen', german: 'Ich gehe nach draußen.', pronunciation: 'إش غيه ناخ دراوسن', arabic: 'أنا ذاهب إلى الخارج.', speakText: 'Ich gehe nach draußen.' },
  { id: 66, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. nach draußen — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach draußen', german: 'Wohin laufen die Kinder?', pronunciation: 'فوهين لاوفن دي كيندر', arabic: 'إلى أين يركض الأطفال؟', speakText: 'Wohin laufen die Kinder?' },
  { id: 67, categoryNum: 3, categoryBadgeNum: 3, categoryTitle: '3. nach draußen — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach draußen', german: 'Sie laufen nach draußen.', pronunciation: 'زي لاوفن ناخ دراوسن', arabic: 'هم يركضون إلى الخارج.', speakText: 'Sie laufen nach draußen.' },

  // 4. nach Süden
  { id: 68, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. nach Süden — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Süden', german: 'Wohin fliegen die Vögel?', pronunciation: 'فوهين فليغن دي فوغل', arabic: 'إلى أين تطير الطيور؟', speakText: 'Wohin fliegen die Vögel?' },
  { id: 69, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. nach Süden — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Süden', german: 'Sie fliegen nach Süden.', pronunciation: 'زي فليغن ناخ زودن', arabic: 'هم يطيرون إلى الجنوب.', speakText: 'Sie fliegen nach Süden.' },
  { id: 70, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. nach Süden — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Süden', german: 'Wohin fahrt ihr im Winter?', pronunciation: 'فوهين فارت إير إم فينتر', arabic: 'إلى أين تسافرون في الشتاء؟', speakText: 'Wohin fahrt ihr im Winter?' },
  { id: 71, categoryNum: 3, categoryBadgeNum: 4, categoryTitle: '4. nach Süden — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Süden', german: 'Wir fahren nach Süden.', pronunciation: 'فير فارن ناخ زودن', arabic: 'نحن نسافر إلى الجنوب.', speakText: 'Wir fahren nach Süden.' },

  // 5. nach Osten
  { id: 72, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. nach Osten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Osten', german: 'Wohin fährt der Zug?', pronunciation: 'فوهين فيرت در تسوغ', arabic: 'إلى أين يسير القطار؟', speakText: 'Wohin fährt der Zug?' },
  { id: 73, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. nach Osten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Osten', german: 'Er fährt nach Osten.', pronunciation: 'إير فيرت ناخ أوستن', arabic: 'هو يسير إلى الشرق.', speakText: 'Er fährt nach Osten.' },
  { id: 74, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. nach Osten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Osten', german: 'Wohin reist ihr morgen?', pronunciation: 'فوهين رايست إير مورغن', arabic: 'إلى أين تسافرون غداً؟', speakText: 'Wohin reist ihr morgen?' },
  { id: 75, categoryNum: 3, categoryBadgeNum: 5, categoryTitle: '5. nach Osten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Osten', german: 'Wir reisen nach Osten.', pronunciation: 'فير رايزن ناخ أوستن', arabic: 'نحن نسافر إلى الشرق.', speakText: 'Wir reisen nach Osten.' },

  // 6. nach Westen
  { id: 76, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. nach Westen — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Westen', german: 'Wohin fahrt ihr am Wochenende?', pronunciation: 'فوهين فارت إير أم فوخن إنده', arabic: 'إلى أين تسافرون في عطلة نهاية الأسبوع؟', speakText: 'Wohin fahrt ihr am Wochenende?' },
  { id: 77, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. nach Westen — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Westen', german: 'Wir fahren nach Westen.', pronunciation: 'فير فارن ناخ فيستن', arabic: 'نحن نسافر إلى الغرب.', speakText: 'Wir fahren nach Westen.' },
  { id: 78, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. nach Westen — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Westen', german: 'Wohin geht die Reise?', pronunciation: 'فوهين غيت دي رايزه', arabic: 'إلى أين تتجه الرحلة؟', speakText: 'Wohin geht die Reise?' },
  { id: 79, categoryNum: 3, categoryBadgeNum: 6, categoryTitle: '6. nach Westen — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Westen', german: 'Sie geht nach Westen.', pronunciation: 'زي غيت ناخ فيستن', arabic: 'هي تتجه إلى الغرب.', speakText: 'Sie geht nach Westen.' },

  // 7. nach Norden
  { id: 80, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. nach Norden — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Norden', german: 'Wohin fährt der Bus?', pronunciation: 'فوهين فيرت در بوس', arabic: 'إلى أين يتجه الباص؟', speakText: 'Wohin fährt der Bus?' },
  { id: 81, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. nach Norden — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Norden', german: 'Er fährt nach Norden.', pronunciation: 'إير فيرت ناخ نوردن', arabic: 'هو يتجه إلى الشمال.', speakText: 'Er fährt nach Norden.' },
  { id: 82, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. nach Norden — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Norden', german: 'Wohin reist du im Sommer?', pronunciation: 'فوهين رايست دو إم زومر', arabic: 'إلى أين تسافر في الصيف؟', speakText: 'Wohin reist du im Sommer?' },
  { id: 83, categoryNum: 3, categoryBadgeNum: 7, categoryTitle: '7. nach Norden — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Norden', german: 'Ich reise nach Norden.', pronunciation: 'إش رايزه ناخ نوردن', arabic: 'أنا أسافر إلى الشمال.', speakText: 'Ich reise nach Norden.' },

  // 8. nach Europa
  { id: 84, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. nach Europa — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Europa', german: 'Wohin fliegst du nächste Woche?', pronunciation: 'فوهين فليغست دو نيكسته فوخه', arabic: 'إلى أين تسافر بالطائرة الأسبوع القادم؟', speakText: 'Wohin fliegst du nächste Woche?' },
  { id: 85, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. nach Europa — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Europa', german: 'Ich fliege nach Europa.', pronunciation: 'إش فليغه ناخ أوراوبا', arabic: 'أنا أسافر بالطائرة إلى أوروبا.', speakText: 'Ich fliege nach Europa.' },
  { id: 86, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. nach Europa — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Europa', german: 'Wohin reist er beruflich?', pronunciation: 'فوهين رايست إير بيروفليش', arabic: 'إلى أين يسافر للعمل؟', speakText: 'Wohin reist er beruflich?' },
  { id: 87, categoryNum: 3, categoryBadgeNum: 8, categoryTitle: '8. nach Europa — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Europa', german: 'Er reist nach Europa.', pronunciation: 'إير رايست ناخ أوراوبا', arabic: 'هو يسافر إلى أوروبا.', speakText: 'Er reist nach Europa.' },

  // 9. nach Asien
  { id: 88, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. nach Asien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Asien', german: 'Wohin möchtest du reisen?', pronunciation: 'فوهين موشتست دو رايزن', arabic: 'إلى أين تود السفر؟', speakText: 'Wohin möchtest du reisen?' },
  { id: 89, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. nach Asien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Asien', german: 'Ich möchte nach Asien reisen.', pronunciation: 'إش موشته ناخ آزين رايزن', arabic: 'أود السفر إلى آسيا.', speakText: 'Ich möchte nach Asien reisen.' },
  { id: 90, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. nach Asien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Asien', german: 'Wohin fliegen sie im Herbst?', pronunciation: 'فوهين فليغن زي إم هيربست', arabic: 'إلى أين يسافرون بالطائرة في الخريف؟', speakText: 'Wohin fliegen sie im Herbst?' },
  { id: 91, categoryNum: 3, categoryBadgeNum: 9, categoryTitle: '9. nach Asien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Asien', german: 'Sie fliegen nach Asien.', pronunciation: 'زي فليغن ناخ آزين', arabic: 'هم يسافرون إلى آسيا.', speakText: 'Sie fliegen nach Asien.' },

  // 10. nach Amerika
  { id: 92, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. nach Amerika — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Amerika', german: 'Wohin fliegt dein Bruder?', pronunciation: 'فوهين فليغت داين برودر', arabic: 'إلى أين يسافر أخوك بالطائرة؟', speakText: 'Wohin fliegt dein Bruder?' },
  { id: 93, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. nach Amerika — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Amerika', german: 'Er fliegt nach Amerika.', pronunciation: 'إير فليغت ناخ أمريكا', arabic: 'هو يسافر بالطائرة إلى أمريكا.', speakText: 'Er fliegt nach Amerika.' },
  { id: 94, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. nach Amerika — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Amerika', german: 'Wohin willst du auswandern?', pronunciation: 'فوهين فيلست دو آوسفاندرن', arabic: 'إلى أين تريد أن تهاجر؟', speakText: 'Wohin willst du auswandern?' },
  { id: 95, categoryNum: 3, categoryBadgeNum: 10, categoryTitle: '10. nach Amerika — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Amerika', german: 'Ich will nach Amerika auswandern.', pronunciation: 'إش فيل ناخ أمريكا آوسفاندرن', arabic: 'أريد أن أهاجر إلى أمريكا.', speakText: 'Ich will nach Amerika auswandern.' },

  // 11. nach Deutschland
  { id: 96, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. nach Deutschland — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Deutschland', german: 'Wohin fährst du im August?', pronunciation: 'فوهين فيرست دو إم آوغوست', arabic: 'إلى أين تسافر في شهر أغسطس؟', speakText: 'Wohin fährst du im August?' },
  { id: 97, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. nach Deutschland — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Deutschland', german: 'Ich fahre nach Deutschland.', pronunciation: 'إش فاره ناخ دويتشلاند', arabic: 'أنا أسافر إلى ألمانيا.', speakText: 'Ich fahre nach Deutschland.' },
  { id: 98, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. nach Deutschland — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Deutschland', german: 'Wohin zieht deine Freundin?', pronunciation: 'فوهين تسيت داينه فرويندين', arabic: 'إلى أين تنتقل صديقتك للسكن؟', speakText: 'Wohin zieht deine Freundin?' },
  { id: 99, categoryNum: 3, categoryBadgeNum: 11, categoryTitle: '11. nach Deutschland — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Deutschland', german: 'Sie zieht nach Deutschland.', pronunciation: 'زي تسيت ناخ دويتشلاند', arabic: 'هي تنتقل إلى ألمانيا.', speakText: 'Sie zieht nach Deutschland.' },

  // 12. nach Kroatien
  { id: 100, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. nach Kroatien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kroatien', german: 'Wohin fahrt ihr in den Ferien?', pronunciation: 'فوهين فارت إير إن دين فيرين', arabic: 'إلى أين تسافرون في العطلة؟', speakText: 'Wohin fahrt ihr in den Ferien?' },
  { id: 101, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. nach Kroatien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kroatien', german: 'Wir fahren nach Kroatien.', pronunciation: 'فير فارن ناخ كرواتين', arabic: 'نحن نسافر إلى كرواتيا.', speakText: 'Wir fahren nach Kroatien.' },
  { id: 102, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. nach Kroatien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kroatien', german: 'Wohin fährt er mit dem Auto?', pronunciation: 'فوهين فيرت إير ميت ديم آوتو', arabic: 'إلى أين يذهب بالسيارة؟', speakText: 'Wohin fährt er mit dem Auto?' },
  { id: 103, categoryNum: 3, categoryBadgeNum: 12, categoryTitle: '12. nach Kroatien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kroatien', german: 'Er fährt nach Kroatien.', pronunciation: 'إير فيرت ناخ كرواتين', arabic: 'هو يذهب إلى كرواتيا.', speakText: 'Er fährt nach Kroatien.' },

  // 13. nach vorne
  { id: 104, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. nach vorne — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach vorne', german: 'Wohin soll ich gehen?', pronunciation: 'فوهين زول إش غين', arabic: 'إلى أين يجب أن أذهب؟', speakText: 'Wohin soll ich gehen?' },
  { id: 105, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. nach vorne — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach vorne', german: 'Geh bitte nach vorne.', pronunciation: 'غي بيته ناخ فورنه', arabic: 'اذهب إلى الأمام من فضلك.', speakText: 'Geh bitte nach vorne.' },
  { id: 106, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. nach vorne — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach vorne', german: 'Wohin rücken wir?', pronunciation: 'فوهين روكن فير', arabic: 'إلى أين نتحرك؟', speakText: 'Wohin rücken wir?' },
  { id: 107, categoryNum: 3, categoryBadgeNum: 13, categoryTitle: '13. nach vorne — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach vorne', german: 'Wir rücken nach vorne.', pronunciation: 'فير روكن ناخ فورنه', arabic: 'نحن نتحرك إلى الأمام.', speakText: 'Wir rücken nach vorne.' },

  // 14. nach hinten
  { id: 108, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. nach hinten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach hinten', german: 'Wohin soll ich mich setzen?', pronunciation: 'فوهين زول إش ميش زتسن', arabic: 'إلى أين يجب أن أجلس؟', speakText: 'Wohin soll ich mich setzen?' },
  { id: 109, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. nach hinten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach hinten', german: 'Setz dich nach hinten.', pronunciation: 'زتس ديش ناخ هينتن', arabic: 'اجلس إلى الخلف.', speakText: 'Setz dich nach hinten.' },
  { id: 110, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. nach hinten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach hinten', german: 'Wohin geht er?', pronunciation: 'فوهين غيت إير', arabic: 'إلى أين يذهب هو؟', speakText: 'Wohin geht er?' },
  { id: 111, categoryNum: 3, categoryBadgeNum: 14, categoryTitle: '14. nach hinten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach hinten', german: 'Er geht nach hinten.', pronunciation: 'إير غيت ناخ هينتن', arabic: 'هو يذهب إلى الخلف.', speakText: 'Er geht nach hinten.' },

  // 15. nach unten
  { id: 112, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. nach unten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach unten', german: 'Wohin gehst du?', pronunciation: 'فوهين غيست دو', arabic: 'إلى أين تذهب؟', speakText: 'Wohin gehst du?' },
  { id: 113, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. nach unten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach unten', german: 'Ich gehe nach unten.', pronunciation: 'إش غيه ناخ أونتن', arabic: 'أنا ذاهب إلى الأسفل.', speakText: 'Ich gehe nach unten.' },
  { id: 114, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. nach unten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach unten', german: 'Wohin fällt der Ball?', pronunciation: 'فوهين فيلت در بال', arabic: 'إلى أين تقع الكرة؟', speakText: 'Wohin fällt der Ball?' },
  { id: 115, categoryNum: 3, categoryBadgeNum: 15, categoryTitle: '15. nach unten — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach unten', german: 'Er fällt nach unten.', pronunciation: 'إير فيلت ناخ أونتن', arabic: 'هو يقع إلى الأسفل.', speakText: 'Er fällt nach unten.' },

  // 16. nach oben
  { id: 116, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. nach oben — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach oben', german: 'Wohin gehst du mit den Taschen?', pronunciation: 'فوهين غيست دو ميت دين تاشن', arabic: 'إلى أين تذهب بالحقائب؟', speakText: 'Wohin gehst du mit den Taschen?' },
  { id: 117, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. nach oben — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach oben', german: 'Ich gehe nach oben.', pronunciation: 'إش غيه ناخ أوبن', arabic: 'أنا ذاهب إلى الأعلى.', speakText: 'Ich gehe nach oben.' },
  { id: 118, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. nach oben — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach oben', german: 'Wohin steigt der Aufzug?', pronunciation: 'فوهين شتايغت در آوفتسوغ', arabic: 'إلى أين يصعد المصعد؟', speakText: 'Wohin steigt der Aufzug?' },
  { id: 119, categoryNum: 3, categoryBadgeNum: 16, categoryTitle: '16. nach oben — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach oben', german: 'Er fährt nach oben.', pronunciation: 'إير فيرت ناخ أوبن', arabic: 'هو يصعد إلى الأعلى.', speakText: 'Er fährt nach oben.' },

  // 17. nach Hause
  { id: 120, categoryNum: 3, categoryBadgeNum: 17, categoryTitle: '17. nach Hause — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Hause', german: 'Wohin gehst du nach der Arbeit?', pronunciation: 'فوهين غيست دو ناخ در آربايت', arabic: 'إلى أين تذهب بعد العمل؟', speakText: 'Wohin gehst du nach der Arbeit?' },
  { id: 121, categoryNum: 3, categoryBadgeNum: 17, categoryTitle: '17. nach Hause — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Hause', german: 'Ich gehe nach Hause.', pronunciation: 'إش غيه ناخ هاوزه', arabic: 'أنا ذاهب إلى المنزل.', speakText: 'Ich gehe nach Hause.' },
  { id: 122, categoryNum: 3, categoryBadgeNum: 17, categoryTitle: '17. nach Hause — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Hause', german: 'Wohin fahrt ihr jetzt?', pronunciation: 'فوهين فارت إير يتست', arabic: 'إلى أين تذهبون الآن؟', speakText: 'Wohin fahrt ihr jetzt?' },
  { id: 123, categoryNum: 3, categoryBadgeNum: 17, categoryTitle: '17. nach Hause — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Hause', german: 'Wir fahren nach Hause.', pronunciation: 'فير فارن ناخ هاوزه', arabic: 'نحن نذهب إلى المنزل.', speakText: 'Wir fahren nach Hause.' },

  // 18. nach Berlin
  { id: 124, categoryNum: 3, categoryBadgeNum: 18, categoryTitle: '18. nach Berlin — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Berlin', german: 'Wohin fährst du am Freitag?', pronunciation: 'فوهين فيرست دو أم فرايتاغ', arabic: 'إلى أين تسافر يوم الجمعة؟', speakText: 'Wohin fährst du am Freitag?' },
  { id: 125, categoryNum: 3, categoryBadgeNum: 18, categoryTitle: '18. nach Berlin — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Berlin', german: 'Ich fahre nach Berlin.', pronunciation: 'إش فاره ناخ برلين', arabic: 'أنا أسافر إلى برلين.', speakText: 'Ich fahre nach Berlin.' },
  { id: 126, categoryNum: 3, categoryBadgeNum: 18, categoryTitle: '18. nach Berlin — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Berlin', german: 'Wohin fliegt sie morgen?', pronunciation: 'فوهين فليغت زي مورغن', arabic: 'إلى أين تسافر بالطائرة غداً؟', speakText: 'Wohin fliegt sie morgen?' },
  { id: 127, categoryNum: 3, categoryBadgeNum: 18, categoryTitle: '18. nach Berlin — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Berlin', german: 'Sie fliegt nach Berlin.', pronunciation: 'زي فليغت ناخ برلين', arabic: 'هي تسافر بالطائرة إلى برلين.', speakText: 'Sie fliegt nach Berlin.' },

  // 19. nach München
  { id: 128, categoryNum: 3, categoryBadgeNum: 19, categoryTitle: '19. nach München — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach München', german: 'Wohin fährt der Zug?', pronunciation: 'فوهين فيرت در تسوغ', arabic: 'إلى أين يتجه القطار؟', speakText: 'Wohin fährt der Zug?' },
  { id: 129, categoryNum: 3, categoryBadgeNum: 19, categoryTitle: '19. nach München — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach München', german: 'Er fährt nach München.', pronunciation: 'إير فيرت ناخ ميونشن', arabic: 'هو يتجه إلى ميونشن.', speakText: 'Er fährt nach München.' },
  { id: 130, categoryNum: 3, categoryBadgeNum: 19, categoryTitle: '19. nach München — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach München', german: 'Wohin reist ihr im Mai?', pronunciation: 'فوهين رايست إير إم ماي', arabic: 'إلى أين تسافرون في شهر مايو؟', speakText: 'Wohin reist ihr im Mai?' },
  { id: 131, categoryNum: 3, categoryBadgeNum: 19, categoryTitle: '19. nach München — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach München', german: 'Wir reisen nach München.', pronunciation: 'فير رايزن ناخ ميونشن', arabic: 'نحن نسافر إلى ميونشن.', speakText: 'Wir reisen nach München.' },

  // 20. nach Paris
  { id: 132, categoryNum: 3, categoryBadgeNum: 20, categoryTitle: '20. nach Paris — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Paris', german: 'Wohin fliegst du im Urlaub?', pronunciation: 'فوهين فليغست دو إم أورلاوب', arabic: 'إلى أين تسافر بالطائرة في الإجازة؟', speakText: 'Wohin fliegst du im Urlaub?' },
  { id: 133, categoryNum: 3, categoryBadgeNum: 20, categoryTitle: '20. nach Paris — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Paris', german: 'Ich fliege nach Paris.', pronunciation: 'إش فليغه ناخ باريس', arabic: 'أنا أسافر بالطائرة إلى باريس.', speakText: 'Ich fliege nach Paris.' },
  { id: 134, categoryNum: 3, categoryBadgeNum: 20, categoryTitle: '20. nach Paris — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Paris', german: 'Wohin fahren sie zusammen?', pronunciation: 'فوهين فارن زي تسوزامن', arabic: 'إلى أين يذهبون معاً؟', speakText: 'Wohin fahren sie zusammen?' },
  { id: 135, categoryNum: 3, categoryBadgeNum: 20, categoryTitle: '20. nach Paris — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Paris', german: 'Sie fahren nach Paris.', pronunciation: 'زي فارن ناخ باريس', arabic: 'هم يذهبون إلى باريس.', speakText: 'Sie fahren nach Paris.' },

  // 21. nach Italien
  { id: 136, categoryNum: 3, categoryBadgeNum: 21, categoryTitle: '21. nach Italien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Italien', german: 'Wohin fahrt ihr im Sommer?', pronunciation: 'فوهين فارت إير إم زومر', arabic: 'إلى أين تسافرون في الصيف؟', speakText: 'Wohin fahrt ihr im Sommer?' },
  { id: 137, categoryNum: 3, categoryBadgeNum: 21, categoryTitle: '21. nach Italien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Italien', german: 'Wir fahren im Sommer nach Italien.', pronunciation: 'فير فارن إم زومر ناخ إيتالين', arabic: 'نحن نسافر إلى إيطاليا في الصيف.', speakText: 'Wir fahren im Sommer nach Italien.' },

  // 22. nach Spanien
  { id: 138, categoryNum: 3, categoryBadgeNum: 22, categoryTitle: '22. nach Spanien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Spanien', german: 'Wohin fliegt sie im Urlaub?', pronunciation: 'فوهين فليغت زي إم أورلاوب', arabic: 'إلى أين تسافر بالطائرة في الإجازة؟', speakText: 'Wohin fliegt sie im Urlaub?' },
  { id: 139, categoryNum: 3, categoryBadgeNum: 22, categoryTitle: '22. nach Spanien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Spanien', german: 'Sie fliegt im Urlaub nach Spanien.', pronunciation: 'زي فليغت إم أورلاوب ناخ شبانين', arabic: 'هي تسافر بالطائرة إلى إسبانيا في الإجازة.', speakText: 'Sie fliegt im Urlaub nach Spanien.' },

  // 23. nach London
  { id: 140, categoryNum: 3, categoryBadgeNum: 23, categoryTitle: '23. nach London — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach London', german: 'Wohin fährst du nächste Woche?', pronunciation: 'فوهين فيرست دو نيكسته فوخه', arabic: 'إلى أين تسافر الأسبوع القادم؟', speakText: 'Wohin fährst du nächste Woche?' },
  { id: 141, categoryNum: 3, categoryBadgeNum: 23, categoryTitle: '23. nach London — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach London', german: 'Ich fahre nächste Woche nach London.', pronunciation: 'إش فاره نيكسته فوخه ناخ لندن', arabic: 'أنا أسافر إلى لندن الأسبوع القادم.', speakText: 'Ich fahre nächste Woche nach London.' },

  // 24. nach Wien
  { id: 142, categoryNum: 3, categoryBadgeNum: 24, categoryTitle: '24. nach Wien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Wien', german: 'Wohin reist ihr im Dezember?', pronunciation: 'فوهين رايست إير إم ديتسمبر', arabic: 'إلى أين تسافرون في شهر ديسمبر؟', speakText: 'Wohin reist ihr im Dezember?' },
  { id: 143, categoryNum: 3, categoryBadgeNum: 24, categoryTitle: '24. nach Wien — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Wien', german: 'Wir reisen im Dezember nach Wien.', pronunciation: 'فير رايزن إم ديتسمبر ناخ فين', arabic: 'نحن نسافر إلى فيينا في شهر ديسمبر.', speakText: 'Wir reisen im Dezember nach Wien.' },

  // 25. nach Kairo
  { id: 144, categoryNum: 3, categoryBadgeNum: 25, categoryTitle: '25. nach Kairo — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kairo', german: 'Wohin fliegst du morgen?', pronunciation: 'فوهين فليغست دو مورغن', arabic: 'إلى أين تسافر بالطائرة غداً؟', speakText: 'Wohin fliegst du morgen?' },
  { id: 145, categoryNum: 3, categoryBadgeNum: 25, categoryTitle: '25. nach Kairo — أسئلة وأجوبة', categorySubtitle: 'بتيجي مع الاتجاهات والمدن والدول اللي من غير أداة', categoryGermanWord: 'nach Kairo', german: 'Ich fliege morgen nach Kairo.', pronunciation: 'إش فليغه مورغن ناخ كايرو', arabic: 'أنا أسافر بالطائرة إلى القاهرة غداً.', speakText: 'Ich fliege morgen nach Kairo.' }
].map((item, index) => ({ ...item, id: index + 1 }));

export default function GermanNachWohinPage() {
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