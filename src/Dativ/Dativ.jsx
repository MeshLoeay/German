import React, { useState, useRef, useEffect } from 'react';

const dativConversionsData = [
  // الأدوات المعرفة
  { type: 'أداة المعرفة (مذكر)', akkusativ: 'den', dativ: 'dem' },
  { type: 'أداة المعرفة (محايد)', akkusativ: 'das', dativ: 'dem' },
  { type: 'أداة المعرفة (مؤنث)', akkusativ: 'die', dativ: 'der' },
  { type: 'أداة المعرفة (جمع)', akkusativ: 'die', dativ: 'den (+ n)' },

  // أدوات النكرة
  { type: 'أداة النكرة (مذكر)', akkusativ: 'einen', dativ: 'einem' },
  { type: 'أداة النكرة (محايد)', akkusativ: 'ein', dativ: 'einem' },
  { type: 'أداة النكرة (مؤنث)', akkusativ: 'eine', dativ: 'einer' },

  // أدوات النفي
  { type: 'أداة النفي (مذكر)', akkusativ: 'keinen', dativ: 'keinem' },
  { type: 'أداة النفي (محايد)', akkusativ: 'kein', dativ: 'keinem' },
  { type: 'أداة النفي (مؤنث)', akkusativ: 'keine', dativ: 'keiner' },
  { type: 'أداة النفي (جمع)', akkusativ: 'keine', dativ: 'keinen (+ n)' },

  // الضمائر الشخصية
  { type: 'ضمير شخصي (أنا)', akkusativ: 'mich', dativ: 'mir' },
  { type: 'ضمير شخصي (أنت)', akkusativ: 'dich', dativ: 'dir' },
  { type: 'ضمير شخصي (هو)', akkusativ: 'ihn', dativ: 'ihm' },
  { type: 'ضمير شخصي (هي)', akkusativ: 'sie', dativ: 'ihr' },
  { type: 'ضمير شخصي (محايد)', akkusativ: 'es', dativ: 'ihm' },
  { type: 'ضمير شخصي (نحن)', akkusativ: 'uns', dativ: 'uns' },
  { type: 'ضمير شخصي (أنتم)', akkusativ: 'euch', dativ: 'euch' },
  { type: 'ضمير شخصي (هم)', akkusativ: 'sie', dativ: 'ihnen' },
  { type: 'ضمير شخصي (احترام)', akkusativ: 'Sie', dativ: 'Ihnen' },

  // أدوات الملكية (mein)
  { type: 'ملكية (مذكر)', akkusativ: 'meinen', dativ: 'meinem' },
  { type: 'ملكية (محايد)', akkusativ: 'mein', dativ: 'meinem' },
  { type: 'ملكية (مؤنث)', akkusativ: 'meine', dativ: 'meiner' },
  { type: 'ملكية (جمع)', akkusativ: 'meine', dativ: 'meinen (+ n)' },

  // أداة الاستفهام
  { type: 'أداة استفهام (عاقل)', akkusativ: 'wen?', dativ: 'wem?' }
];

const dativVerbenData = [
  // --- 02/11 (الأفعال 01 إلى 05) ---
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'helfen',
    arabic: 'يساعد',
    sentences: [
      { german: 'Ich helfe meinem Bruder bei den Hausaufgaben.', arabic: 'أساعد أخي في الواجبات المنزلية.' },
      { german: 'Kannst du mir bitte helfen?', arabic: 'هل يمكنك مساعدتي من فضلك؟' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Er hilft dem Lehrer im Unterricht.', arabic: 'هو يساعد المعلم في الدرس.' },
      { german: 'Sie hilft ihrer Mutter in der Küche.', arabic: 'هي تساعد أمها في المطبخ.' },
      { german: 'Wir helfen den Kindern beim Lernen.', arabic: 'نحن نساعد الأطفال في التعلم.' },
      { german: 'Hilfst du deinem Freund heute?', arabic: 'هل تساعد صديقك اليوم؟' },
      { german: 'Der Arzt hilft dem Patienten.', arabic: 'الطبيب يساعد المريض.' },
      { german: 'Sie helfen uns bei dem Projekt.', arabic: 'هم يساعدوننا في المشروع.' },
      { german: 'Ich helfe meiner Schwester beim Kochen.', arabic: 'أساعد أختي في الطبخ.' },
      { german: 'Er hilft dem Gast mit dem Gepäck.', arabic: 'هو يساعد الضيف في الأمتعة.' },
      { german: 'Kannst du deinem Vater im Garten helfen?', arabic: 'هل يمكنك مساعدة والدك في الحديقة؟' },
      { german: 'Wir helfen den Nachbarn beim Umzug.', arabic: 'نساعد الجيران في الانتقال.' },
      { german: 'Sie hilft mir immer gern.', arabic: 'هي تساعدني دائمًا بسرور.' },
      { german: 'Helft ihr den Schülern bei der Aufgabe?', arabic: 'هل تساعدون التلاميذ في المهمة؟' },
      { german: 'Ich helfe dem Freund mit dem Computer.', arabic: 'أساعد الصديق في الحاسوب.' },
      { german: 'Ich helfe meiner Mutter mit den Einkäufen.', arabic: 'أساعد أمي في المشتريات.' },
      { german: 'Ich helfe dir gern mit dem Deutsch.', arabic: 'أساعدك بسرور في الألمانية.' },
      { german: 'Ich helfe dem Gast mit der Tasche.', arabic: 'أساعد الضيف في الحقيبة.' },
      { german: 'Ich helfe dem Nachbarn bei der Arbeit.', arabic: 'أساعد الجار في العمل.' },
      { german: 'Ich helfe dem Kind nach der Schule.', arabic: 'أساعد الطفل بعد المدرسة.' },
      { german: 'Du hilfst mir immer bei dem Lernen.', arabic: 'أنت تساعدني دائمًا في التعلم.' },
      { german: 'Er hilft ihr mit dem schweren Koffer.', arabic: 'هو يساعدها في الحقيبة الثقيلة.' },
      { german: 'Sie hilft ihm bei der Prüfung.', arabic: 'هي تساعده في الامتحان.' },
      { german: 'Wir helfen Ihnen gern bei dem Problem.', arabic: 'نحن نساعدكم بسرور في المشكلة.' },
      { german: 'Helft ihr uns heute mit dem Tisch?', arabic: 'هل تساعدوننا اليوم في الطاولة؟' },
      { german: 'Sie helfen den Gästen mit dem Gepäck.', arabic: 'هم يساعدون الضيوف في الأمتعة.' },
      { german: 'Helfen Sie mir bitte mit dem Antrag?', arabic: 'هل تساعدونني من فضلك في الطلب؟' },
      { german: 'Er hilft uns nach der Arbeit.', arabic: 'هو يساعدنا بعد العمل.' },
      { german: 'Sie hilft euch bei den Hausaufgaben.', arabic: 'هي تساعدكم في الواجبات المنزلية.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'danken',
    arabic: 'يشكر',
    sentences: [
      { german: 'Ich danke meiner Lehrerin für ihre Hilfe.', arabic: 'أشكر معلمتي على مساعدتها.' },
      { german: 'Wir danken dem Team für die Arbeit.', arabic: 'نشكر الفريق على العمل.' },
      { german: 'Der Apfel liegt auf dem Tisch neben der Banane.', arabic: 'التفاحة تقع على الطاولة بجانب الموزة.' },
      { german: 'Er dankt seinem Freund für das Geschenk.', arabic: 'هو يشكر صديقه على الهدية.' },
      { german: 'Sie dankt dir von Herzen.', arabic: 'هي تشكرك من القلب.' },
      { german: 'Ich danke Ihnen für die Einladung.', arabic: 'أشكركم على الدعوة.' },
      { german: 'Die Schüler danken dem Lehrer.', arabic: 'التلاميذ يشكرون المعلم.' },
      { german: 'Dankst du deiner Mutter für das Essen?', arabic: 'هل تشكر أمك على الطعام؟' },
      { german: 'Sie dankt dem Arzt für die Beratung.', arabic: 'هي تشكر الطبيب على الاستشارة.' },
      { german: 'Wir danken den Gästen für den Besuch.', arabic: 'نشكر الضيوف على الزيارة.' },
      { german: 'Er dankt seinen Eltern für die Unterstützung.', arabic: 'هو يشكر والديه على الدعم.' },
      { german: 'Ich danke dir für deine Geduld.', arabic: 'أشكرك على صبرك.' },
      { german: 'Sie danken uns für die schnelle Antwort.', arabic: 'هم يشكروننا على الرد السريع.' },
      { german: 'Dankst du dem Kollegen für den Tipp?', arabic: 'هل تشكر الزميل على النصيحة؟' },
      { german: 'Die Kinder danken der Großmutter.', arabic: 'الأطفال يشكرون الجدة.' },
      { german: 'Ich danke dem Freund mit einem Lächeln.', arabic: 'أشكر الصديق بابتسامة.' },
      { german: 'Ich danke dem Team mit großem Respekt.', arabic: 'أشكر الفريق باحترام كبير.' },
      { german: 'Ich danke meinem Bruder für den Rat.', arabic: 'أشكر أخي على النصيحة.' },
      { german: 'Ich danke den Nachbarn für die Ruhe.', arabic: 'أشكر الجيران على الهدوء.' },
      { german: 'Ich danke ihr für die Hilfe bei dem Problem.', arabic: 'أشكرها على المساعدة في المشكلة.' },
      { german: 'Du dankst mir für die Unterstützung.', arabic: 'أنت تشكرك على الدعم.' },
      { german: 'Er dankt ihr mit einem Blumenstrauß.', arabic: 'هو يشكرها بباقة ورد.' },
      { german: 'Sie dankt ihm für die schnelle Hilfe.', arabic: 'هي تشكره على المساعدة السريعة.' },
      { german: 'Wir danken euch für die Mitarbeit.', arabic: 'نحن نشكركم على التعاون.' },
      { german: 'Dankt ihr dem Lehrer für den Unterricht?', arabic: 'هل تشكرون المعلم على الدرس؟' },
      { german: 'Sie danken mir für den guten Tipp.', arabic: 'هم يشكرونني على النصيحة الجيدة.' },
      { german: 'Danken Sie dem Team für den Erfolg?', arabic: 'هل تشكرون الفريق على النجاح؟' },
      { german: 'Er dankt uns nach dem Meeting.', arabic: 'هو يشكرنا بعد الاجتماع.' },
      { german: 'Sie dankt ihnen für die Einladung.', arabic: 'هي تشكرهم على الدعوة.' },
      { german: 'Du dankst dem Arzt nach der Untersuchung.', arabic: 'أنت تشكر الطبيب بعد الفحص.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'antworten',
    arabic: 'يجيب',
    sentences: [
      { german: 'Er antwortet dem Lehrer.', arabic: 'هو يجيب المعلم.' },
      { german: 'Ich antworte meinem Freund sofort.', arabic: 'أجيب صديقي فورًا.' },
      { german: 'Der Apfel liegt unter dem Buch neben dem Stift.', arabic: 'التفاحة تقع تحت الكتاب بجانب القلم.' },
      { german: 'Sie antwortet der Kollegin auf die Frage.', arabic: 'هي تجيب الزميلة على السؤال.' },
      { german: 'Antwortest du mir bitte?', arabic: 'هل تجيبني من فضلك؟' },
      { german: 'Wir antworten den Gästen freundlich.', arabic: 'نجيب الضيوف بلطف.' },
      { german: 'Der Schüler antwortet dem Direktor.', arabic: 'التلميذ يجيب المدير.' },
      { german: 'Sie antwortet uns per Nachricht.', arabic: 'هي تجيبنا عبر رسالة.' },
      { german: 'Antwortet ihr dem Chef?', arabic: 'هل تجيبون المدير؟' },
      { german: 'Er antwortet seiner Mutter am Telefon.', arabic: 'هو يجيب أمه على الهاتف.' },
      { german: 'Ich antworte dem Kunden höflich.', arabic: 'أجيب العميل بأدب.' },
      { german: 'Sie antwortet ihrem Bruder schnell.', arabic: 'هي تجيب أخاها بسرعة.' },
      { german: 'Antwortest du dem Arzt auf die Fragen?', arabic: 'هل تجيب الطبيب على الأسئلة؟' },
      { german: 'Wir antworten den Freunden bald.', arabic: 'نجيب الأصدقاء قريبًا.' },
      { german: 'Der Gast antwortet dem Kellner.', arabic: 'الضيف يجيب النادل.' },
      { german: 'Ich antworte dir mit einer klaren Nachricht.', arabic: 'أجيبك برسالة واضحة.' },
      { german: 'Ich antworte dem Lehrer mit Freude.', arabic: 'أجيب المعلم بسرور.' },
      { german: 'Ich antworte meiner Schwester sofort.', arabic: 'أجيب أختي فورًا.' },
      { german: 'Ich antworte dem Kollegen nach dem Meeting.', arabic: 'أجيب الزميل بعد الاجتماع.' },
      { german: 'Ich antworte den Gästen bei dem Gespräch.', arabic: 'أجيب الضيوف أثناء الحديث.' },
      { german: 'Du antwortest ihm immer sehr schnell.', arabic: 'أنت تجيبه دائمًا بسرعة كبيرة.' },
      { german: 'Er antwortet ihr mit einer E-Mail.', arabic: 'هو يجيبها عبر بريد إلكتروني.' },
      { german: 'Sie antwortet mir auf die Frage.', arabic: 'هي تجيبني على السؤال.' },
      { german: 'Wir antworten euch morgen früh.', arabic: 'نحن نجيبكم غدًا صباحًا.' },
      { german: 'Antwortet ihr den Schülern?', arabic: 'هل تجيبون التلاميذ؟' },
      { german: 'Sie antworten uns mit einem Lächeln.', arabic: 'هم يجيبوننا بابتسامة.' },
      { german: 'Antworten Sie mir bitte kurz?', arabic: 'هل تجيبونني باختصار من فضلكم؟' },
      { german: 'Er antwortet ihnen nach der Pause.', arabic: 'هو يجيبهم بعد الاستراحة.' },
      { german: 'Du antwortest deiner Freundin.', arabic: 'أنت تجيب صديقتك.' },
      { german: 'Sie antwortet dem Gast freundlich.', arabic: 'هي تجيب الضيف بلطف.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'zuhören',
    arabic: 'يصغي ينصت',
    sentences: [
      { german: 'Die Kinder hören ihrer Mutter zu.', arabic: 'الأطفال ينصتون إلى أمهم.' },
      { german: 'Ich höre dem Lehrer aufmerksam zu.', arabic: 'أستمع إلى المعلم بانتباه.' },
      { german: 'Der Apfel liegt neben dem Stift auf dem Tisch.', arabic: 'التفاحة تقع بجانب القلم على الطاولة.' },
      { german: 'Hörst du mir gut zu?', arabic: 'هل تستمع إليّ جيدًا؟' },
      { german: 'Er hört seinem Freund geduldig zu.', arabic: 'هو يستمع لصديقه بصبر.' },
      { german: 'Sie hört den Musikern gern zu.', arabic: 'هي تستمع للموسيقيين بسرور.' },
      { german: 'Wir hören der Erklärung zu.', arabic: 'نحن نستمع إلى الشرح.' },
      { german: 'Hört ihr dem Arzt zu?', arabic: 'هل تستمعون للطبيب؟' },
      { german: 'Sie hört uns aufmerksam zu.', arabic: 'هي تستمع إلينا بانتباه.' },
      { german: 'Ich höre meinem Vater gern zu.', arabic: 'أستمع إلى والدي بسرور.' },
      { german: 'Die Schüler hören der Lehrerin zu.', arabic: 'التلاميذ ينصتون إلى المعلمة.' },
      { german: 'Hörst du deiner Schwester zu?', arabic: 'هل تستمع إلى أختك؟' },
      { german: 'Er hört den Gästen ruhig zu.', arabic: 'هو يستمع للضيوف بهدوء.' },
      { german: 'Wir hören dem Vortrag zu.', arabic: 'نحن نستمع إلى المحاضرة.' },
      { german: 'Sie hört ihrem Mann zu.', arabic: 'هي تستمع إلى زوجها.' },
      { german: 'Ich höre dir mit großem Interesse zu.', arabic: 'أستمع إليك باهتمام كبير.' },
      { german: 'Ich höre dem Freund mit Geduld zu.', arabic: 'أستمع للصديق بصبر.' },
      { german: 'Ich höre meiner Mutter jeden Abend zu.', arabic: 'أستمع لأمي كل مساء.' },
      { german: 'Ich höre den Musikern bei dem Konzert zu.', arabic: 'أستمع للموسيقيين في الحفل.' },
      { german: 'Ich höre dem Arzt nach der Untersuchung zu.', arabic: 'أستمع للطبيب بعد الفحص.' },
      { german: 'Du hörst ihm immer aufmerksam zu.', arabic: 'أنت تستمع إليه دائمًا بانتباه.' },
      { german: 'Er hört ihr mit Ruhe zu.', arabic: 'هو يستمع إليها بهدوء.' },
      { german: 'Sie hört uns gern zu.', arabic: 'هي تستمع إلينا بسرور.' },
      { german: 'Wir hören euch bei dem Gespräch zu.', arabic: 'نحن نستمع إليكم أثناء الحديث.' },
      { german: 'Hört ihr dem Lehrer zu?', arabic: 'هل تستمعون للمعلم؟' },
      { german: 'Sie hören mir geduldig zu.', arabic: 'هم يستمعون إليّ بصبر.' },
      { german: 'Hören Sie dem Gast zu?', arabic: 'هل تستمعون للضيف؟' },
      { german: 'Er hört ihnen nach dem Unterricht zu.', arabic: 'هو يستمع إليهم بعد الدرس.' },
      { german: 'Du hörst der Musik gern zu.', arabic: 'أنت تستمع للموسيقى بسرور.' },
      { german: 'Sie hört dem Kind ruhig zu.', arabic: 'هي تستمع للطفل بهدوء.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'folgen',
    arabic: 'يتبع',
    sentences: [
      { german: 'Der Hund folgt seinem Besitzer.', arabic: 'الكلب يتبع صاحبه.' },
      { german: 'Ich folge dem Weg nach links.', arabic: 'أتبع الطريق نحو اليسار.' },
      { german: 'Der Apfel liegt zwischen dem Buch und der Banane.', arabic: 'التفاحة تقع بين الكتاب والموزة.' },
      { german: 'Sie folgt ihrer Lehrerin.', arabic: 'هي تتبع معلمتها.' },
      { german: 'Folgt ihr dem Führer?', arabic: 'هل تتبعون المرشد؟' },
      { german: 'Die Schüler folgen dem Plan.', arabic: 'التلاميذ يتبعون الخطة.' },
      { german: 'Er folgt seinem Bruder.', arabic: 'هو يتبع أخاه.' },
      { german: 'Wir folgen den Anweisungen.', arabic: 'نحن نتبع التعليمات.' },
      { german: 'Sie folgt mir in den Raum.', arabic: 'هي تتبعني إلى الغرفة.' },
      { german: 'Die Enten folgen der Mutter.', arabic: 'البط يتبع الأم.' },
      { german: 'Folgst du dem Rat des Arztes?', arabic: 'هل تتبع نصيحة الطبيب؟' },
      { german: 'Ich folge dem Kollegen ins Büro.', arabic: 'أتبع الزميل إلى المكتب.' },
      { german: 'Sie folgen dem Weg durch den Wald.', arabic: 'هم يتبعون الطريق عبر الغابة.' },
      { german: 'Das Kind folgt seinem Vater.', arabic: 'الطفل يتبع والده.' },
      { german: 'Wir folgen der Gruppe.', arabic: 'نحن نتبع المجموعة.' },
      { german: 'Ich folge dem Freund mit dem Fahrrad.', arabic: 'أتبع الصديق بالدراجة.' },
      { german: 'Ich folge dir mit dem Auto.', arabic: 'أتبعك بالسيارة.' },
      { german: 'Ich folge dem Rat meines Lehrers.', arabic: 'أتبع نصيحة معلمي.' },
      { german: 'Ich folge den Gästen aus dem Zimmer.', arabic: 'أتبع الضيوف من الغرفة.' },
      { german: 'Ich folge dem Plan bei dem Projekt.', arabic: 'أتبع الخطة في المشروع.' },
      { german: 'Du folgst mir durch den Park.', arabic: 'أنت تتبعني عبر الحديقة.' },
      { german: 'Er folgt ihr in die Küche.', arabic: 'هو يتبعها إلى المطبخ.' },
      { german: 'Sie folgt uns auf dem Weg.', arabic: 'هي تتبعنا في الطريق.' },
      { german: 'Wir folgen euch mit dem Wagen.', arabic: 'نحن نتبعكم بالعربة.' },
      { german: 'Folgt ihr dem Guide?', arabic: 'هل تتبعون المرشد؟' },
      { german: 'Sie folgen dem Lehrer.', arabic: 'هم يتبعون المعلم.' },
      { german: 'Folgen Sie dem Weg?', arabic: 'هل تتبعون الطريق؟' },
      { german: 'Er folgt ihnen nach dem Spiel.', arabic: 'هو يتبعهم بعد المباراة.' },
      { german: 'Du folgst dem Rat.', arabic: 'أنت تتبع النصيحة.' },
      { german: 'Sie folgt der Gruppe.', arabic: 'هي تتبع المجموعة.' }
    ]
  },

  // --- 03/11 (الأفعال 06 إلى 10) ---
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'gefallen',
    arabic: 'يعجب',
    sentences: [
      { german: 'Das Kleid gefällt meiner Schwester.', arabic: 'الفستان يعجب أختي.' },
      { german: 'Der Apfel gefällt dem Kind sehr.', arabic: 'التفاحة تعجب الطفل جدًا.' },
      { german: 'Der Apfel liegt auf dem Buch neben der Banane.', arabic: 'التفاحة تقع على الكتاب بجانب الموزة.' },
      { german: 'Gefällt dir das neue Buch?', arabic: 'هل يعجبك الكتاب الجديد؟' },
      { german: 'Mir gefällt die Stadt Berlin.', arabic: 'تعجبني مدينة برلين.' },
      { german: 'Uns gefällt das Wetter heute.', arabic: 'يعجبنا الطقس اليوم.' },
      { german: 'Dem Gast gefällt das Zimmer.', arabic: 'تعجب الضيف الغرفة.' },
      { german: 'Ihr gefällt das Lied.', arabic: 'تعجبها الأغنية.' },
      { german: 'Den Kindern gefällt der Park.', arabic: 'تعجب الأطفال الحديقة.' },
      { german: 'Gefällt Ihnen das Bild?', arabic: 'هل تعجبكم الصورة؟' },
      { german: 'Meinem Bruder gefällt der Film.', arabic: 'يعجب أخي الفيلم.' },
      { german: 'Euch gefällt die neue Wohnung.', arabic: 'تعجبكم الشقة الجديدة.' },
      { german: 'Mir gefällt die Idee sehr.', arabic: 'تعجبني الفكرة كثيرًا.' },
      { german: 'Dem Lehrer gefällt der Aufsatz.', arabic: 'يعجب المعلم الموضوع.' },
      { german: 'Ihr gefällt die Musik.', arabic: 'تعجبها الموسيقى.' },
      { german: 'Ich finde, das Bild gefällt mir mit dem Rahmen.', arabic: 'أرى أن الصورة تعجبني مع الإطار.' },
      { german: 'Ich sage: Mir gefällt das Zimmer mit dem Licht.', arabic: 'أقول: تعجبني الغرفة مع الإضاءة.' },
      { german: 'Mir gefällt der Kurs mit dem Lehrer.', arabic: 'تعجبني الدورة مع المعلم.' },
      { german: 'Mir gefällt der Tag mit dir.', arabic: 'يعجبني اليوم معك.' },
      { german: 'Mir gefällt das Buch von dem Autor.', arabic: 'يعجبني الكتاب من هذا المؤلف.' },
      { german: 'Dir gefällt das neue Handy.', arabic: 'يعجبك الهاتف الجديد.' },
      { german: 'Ihm gefällt das Geschenk.', arabic: 'تعجبه الهدية.' },
      { german: 'Uns gefällt der Ausflug.', arabic: 'تعجبنا الرحلة.' },
      { german: 'Euch gefällt das Essen.', arabic: 'يعجبكم الطعام.' },
      { german: 'Ihnen gefällt der Vorschlag.', arabic: 'يعجبكم الاقتراح.' },
      { german: 'Ihnen gefällt das Konzert.', arabic: 'يعجبهم الحفل.' },
      { german: 'Mir gefällt der Film.', arabic: 'يعجبني الفيلم.' },
      { german: 'Dir gefällt die Wohnung.', arabic: 'تعجبك الشقة.' },
      { german: 'Ihm gefällt die Stadt.', arabic: 'تعجبه المدينة.' },
      { german: 'Ihr gefällt der Park.', arabic: 'تعجبها الحديقة.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'gehören',
    arabic: 'يخص',
    sentences: [
      { german: 'Das Fahrrad gehört meinem Nachbarn.', arabic: 'الدراجة ملك لجاري.' },
      { german: 'Der Stift gehört dem Lehrer.', arabic: 'القلم ملك للمعلم.' },
      { german: 'Der Apfel liegt unter dem Stift neben der Banane.', arabic: 'التفاحة تقع تحت القلم بجانب الموزة.' },
      { german: 'Wem gehört diese Tasche?', arabic: 'لمَن تعود هذه الحقيبة؟' },
      { german: 'Das Handy gehört mir.', arabic: 'الهاتف يخصني.' },
      { german: 'Das Auto gehört uns.', arabic: 'السيارة ملكنا.' },
      { german: 'Die Wohnung gehört ihrer Mutter.', arabic: 'الشقة ملك لأمها.' },
      { german: 'Die Bücher gehören den Schülern.', arabic: 'الكتب تعود للتلاميذ.' },
      { german: 'Der Mantel gehört ihm.', arabic: 'المعطف يخصه.' },
      { german: 'Gehört dir dieser Schlüssel?', arabic: 'هل يخصك هذا المفتاح؟' },
      { german: 'Das Haus gehört unseren Eltern.', arabic: 'المنزل ملك لوالدينا.' },
      { german: 'Die Jacke gehört meiner Freundin.', arabic: 'السترة تخص صديقتي.' },
      { german: 'Gehört euch dieser Ball?', arabic: 'هل تخصكم هذه الكرة؟' },
      { german: 'Der Computer gehört dem Büro.', arabic: 'الحاسوب يخص المكتب.' },
      { german: 'Die Brille gehört mir.', arabic: 'النظارة تخصني.' },
      { german: 'Ich weiß, das Buch gehört mir.', arabic: 'أعلم أن الكتاب يخصني.' },
      { german: 'Ich kaufe ein Heft, das mir gehört.', arabic: 'أشتري دفترًا يخصني.' },
      { german: 'Der Schlüssel gehört mir mit dem Anhänger.', arabic: 'المفتاح يخصني مع الميدالية.' },
      { german: 'Die Tasche gehört dir mit dem Buch.', arabic: 'الحقيبة تخصك مع الكتاب.' },
      { german: 'Das Fahrrad gehört meinem Bruder.', arabic: 'الدراجة تخص أخي.' },
      { german: 'Dir gehört das neue Buch.', arabic: 'الكتاب الجديد يخصك.' },
      { german: 'Ihm gehört der Schlüssel.', arabic: 'المفتاح يخصه.' },
      { german: 'Ihr gehört die Tasche.', arabic: 'الحقيبة تخصها.' },
      { german: 'Uns gehört das Haus.', arabic: 'المنزل يخصنا.' },
      { german: 'Euch gehört der Garten.', arabic: 'الحديقة تخصكم.' },
      { german: 'Ihnen gehört das Büro.', arabic: 'المكتب يخصهم.' },
      { german: 'Ihnen gehört das Auto.', arabic: 'السيارة تخصكم.' },
      { german: 'Mir gehört der Stift.', arabic: 'القلم يخصني.' },
      { german: 'Dir gehört die Jacke.', arabic: 'السترة تخصك.' },
      { german: 'Ihm gehört der Ball.', arabic: 'الكرة تخصه.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'schmecken',
    arabic: 'يعجب مذاقه',
    sentences: [
      { german: 'Die Suppe schmeckt den Kindern.', arabic: 'الأطفال يعجبهم مذاق الحساء.' },
      { german: 'Der Apfel schmeckt mir sehr gut.', arabic: 'مذاق التفاحة يعجبني جدًا.' },
      { german: 'Der Apfel liegt neben der Banane auf dem Teller.', arabic: 'التفاحة تقع بجانب الموزة على الطبق.' },
      { german: 'Schmeckt dir der Kaffee?', arabic: 'هل يعجبك مذاق القهوة؟' },
      { german: 'Uns schmeckt das Essen.', arabic: 'يعجبنا مذاق الطعام.' },
      { german: 'Dem Gast schmeckt der Tee.', arabic: 'يعجب الضيف مذاق الشاي.' },
      { german: 'Schmeckt euch die Pizza?', arabic: 'هل يعجبكم مذاق البيتزا؟' },
      { german: 'Mir schmeckt das Brot.', arabic: 'يعجبني مذاق الخبز.' },
      { german: 'Den Freunden schmeckt der Salat.', arabic: 'يعجب الأصدقاء مذاق السلطة.' },
      { german: 'Schmeckt Ihnen der Kuchen?', arabic: 'هل يعجبكم مذاق الكعكة؟' },
      { german: 'Meinem Bruder schmeckt die Milch.', arabic: 'يعجب أخي مذاق الحليب.' },
      { german: 'Ihr schmeckt das Obst.', arabic: 'يعجبها مذاق الفاكهة.' },
      { german: 'Mir schmeckt die Schokolade.', arabic: 'يعجبني مذاق الشوكولاتة.' },
      { german: 'Den Kindern schmeckt das Eis.', arabic: 'يعجب الأطفال مذاق المثلجات.' },
      { german: 'Schmeckt dir das Gericht?', arabic: 'هل يعجبك مذاق الطبق؟' },
      { german: 'Ich trinke gern Tee; er schmeckt mir mit Zitrone.', arabic: 'أحب شرب الشاي؛ مذاقه يعجبني مع الليمون.' },
      { german: 'Ich esse Suppe, und sie schmeckt mir mit Brot.', arabic: 'آكل الحساء، ومذاقه يعجبني مع الخبز.' },
      { german: 'Mir schmeckt der Kaffee mit Milch.', arabic: 'يعجبني مذاق القهوة مع الحليب.' },
      { german: 'Mir schmeckt der Kuchen mit dir.', arabic: 'تعجبني الكعكة معك.' },
      { german: 'Mir schmeckt das Essen bei der Familie.', arabic: 'يعجبني مذاق الطعام عند العائلة.' },
      { german: 'Dir schmeckt die Suppe.', arabic: 'يعجبك مذاق الحساء.' },
      { german: 'Ihm schmeckt der Fisch.', arabic: 'يعجبه مذاق السمك.' },
      { german: 'Ihr schmeckt der Saft.', arabic: 'يعجبها مذاق العصير.' },
      { german: 'Uns schmeckt die Pizza.', arabic: 'يعجبنا مذاق البيتزا.' },
      { german: 'Euch schmeckt der Kuchen.', arabic: 'يعجبكم مذاق الكعكة.' },
      { german: 'Ihnen schmeckt das Brot.', arabic: 'يعجبهم مذاق الخبز.' },
      { german: 'Ihnen schmeckt der Tee.', arabic: 'يعجبكم مذاق الشاي.' },
      { german: 'Mir schmeckt das Obst.', arabic: 'يعجبني مذاق الفاكهة.' },
      { german: 'Dir schmeckt die Milch.', arabic: 'يعجبك مذاق الحليب.' },
      { german: 'Ihm schmeckt das Eis.', arabic: 'يعجبه مذاق المثلجات.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'passen',
    arabic: 'يناسب',
    sentences: [
      { german: 'Die Schuhe passen mir.', arabic: 'الحذاء يناسب مقاسي.' },
      { german: 'Der Ring passt deiner Schwester.', arabic: 'الخاتم يناسب أختك.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Passt dir der Mantel?', arabic: 'هل يناسبك المعطف؟' },
      { german: 'Mir passt dieser Termin.', arabic: 'يناسبني هذا الموعد.' },
      { german: 'Uns passt die Zeit morgen.', arabic: 'يناسبنا الوقت غدًا.' },
      { german: 'Ihm passt die Jacke nicht.', arabic: 'السترة لا تناسبه.' },
      { german: 'Den Kindern passen die Mützen.', arabic: 'القبعات تناسب الأطفال.' },
      { german: 'Passt der Schlüssel dem Schloss?', arabic: 'هل يناسب المفتاح القفل؟' },
      { german: 'Ihr passt das Kleid perfekt.', arabic: 'الفستان يناسبها تمامًا.' },
      { german: 'Passt Ihnen der Vorschlag?', arabic: 'هل يناسبكم الاقتراح؟' },
      { german: 'Mir passt der Freitag gut.', arabic: 'يناسبني يوم الجمعة جيدًا.' },
      { german: 'Euch passt der Plan nicht.', arabic: 'الخطة لا تناسبكم.' },
      { german: 'Meinem Freund passt das Hemd.', arabic: 'القميص يناسب صديقي.' },
      { german: 'Passt dir die Hose?', arabic: 'هل يناسبك البنطال؟' },
      { german: 'Ich komme gern; der Termin passt mir mit dem Plan.', arabic: 'آتي بسرور؛ الموعد يناسبني مع الخطة.' },
      { german: 'Ich gehe mit dir, wenn die Zeit mir passt.', arabic: 'أذهب معك إذا كان الوقت يناسبني.' },
      { german: 'Mir passt der Termin mit dem Arzt.', arabic: 'يناسبني الموعد مع الطبيب.' },
      { german: 'Mir passt die Jacke mit dem Pullover.', arabic: 'تناسبني السترة مع الكنزة.' },
      { german: 'Mir passt der Vorschlag von dem Freund.', arabic: 'يناسبني الاقتراح من الصديق.' },
      { german: 'Dir passt der Montag.', arabic: 'يناسبك يوم الاثنين.' },
      { german: 'Ihm passt der Termin.', arabic: 'يناسبه الموعد.' },
      { german: 'Ihr passt die Zeit.', arabic: 'يناسبها الوقت.' },
      { german: 'Uns passt der Vorschlag.', arabic: 'يناسبنا الاقتراح.' },
      { german: 'Euch passt der Termin.', arabic: 'يناسبكم الموعد.' },
      { german: 'Ihnen passt die Zeit.', arabic: 'يناسبهم الوقت.' },
      { german: 'Ihnen passt der Plan.', arabic: 'يناسبكم الخطة.' },
      { german: 'Mir passt der Sonntag.', arabic: 'يناسبني يوم الأحد.' },
      { german: 'Dir passt die Jacke.', arabic: 'تناسبك السترة.' },
      { german: 'Ihm passt der Schuh.', arabic: 'يناسبه الحذاء.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'stehen',
    arabic: 'يليق بـ',
    sentences: [
      { german: 'Die Jacke steht dir sehr gut.', arabic: 'السترة تليق بك كثيرًا.' },
      { german: 'Die Farbe steht deiner Freundin.', arabic: 'اللون يليق بصديقتك.' },
      { german: 'Der Apfel liegt auf dem Tisch neben dem Stift.', arabic: 'التفاحة تقع على الطاولة بجانب القلم.' },
      { german: 'Steht mir dieses Hemd?', arabic: 'هل يليق بي هذا القميص؟' },
      { german: 'Ihr steht das Kleid ausgezeichnet.', arabic: 'الفستان يليق بها بشكل ممتاز.' },
      { german: 'Uns stehen diese Farben.', arabic: 'تليق بنا هذه الألوان.' },
      { german: 'Dem Mann steht der Hut.', arabic: 'القبعة تليق بالرجل.' },
      { german: 'Den Kindern stehen die Mützen.', arabic: 'القبعات تليق بالأطفال.' },
      { german: 'Ihm steht der neue Anzug.', arabic: 'البدلة الجديدة تليق به.' },
      { german: 'Steht dir die Brille?', arabic: 'هل تليق بك النظارة؟' },
      { german: 'Meiner Schwester steht Blau.', arabic: 'اللون الأزرق يليق بأختي.' },
      { german: 'Euch steht der Stil gut.', arabic: 'الأسلوب يليق بكم جيدًا.' },
      { german: 'Mir steht der Pullover.', arabic: 'الكنزة تليق بي.' },
      { german: 'Der Frau steht der Mantel.', arabic: 'المعطف يليق بالمرأة.' },
      { german: 'Steht ihm die Frisur?', arabic: 'هل تليق به التسريحة؟' },
      { german: 'Ich trage den Mantel, und er steht mir mit der Mütze.', arabic: 'أرتدي المعطف، وهو يليق بي مع القبعة.' },
      { german: 'Ich kaufe das Hemd, weil es mir mit der Hose steht.', arabic: 'أشتري القميص لأنه يليق بي مع البنطال.' },
      { german: 'Mir steht der Pullover mit dem Hemd.', arabic: 'تليق بي الكنزة مع القميص.' },
      { german: 'Mir steht die Farbe mit dem Licht.', arabic: 'يليق بي اللون مع الضوء.' },
      { german: 'Mir steht der Anzug bei dem Fest.', arabic: 'تليق بي البدلة في الحفل.' },
      { german: 'Dir steht das Hemd gut.', arabic: 'يfast القميص يليق بك جيدًا.' },
      { german: 'Ihm steht die Jacke.', arabic: 'تليق به السترة.' },
      { german: 'Ihr steht die Farbe.', arabic: 'يليق بها اللون.' },
      { german: 'Uns stehen die Hüte.', arabic: 'تليق بنا القبعات.' },
      { german: 'Euch steht der Mantel.', arabic: 'يليق بكم المعطف.' },
      { german: 'Ihnen steht der Anzug.', arabic: 'تليق بهم البدلة.' },
      { german: 'Ihnen steht die Brille.', arabic: 'تليق بكم النظارة.' },
      { german: 'Mir steht der Hut.', arabic: 'تليق بي القبعة.' },
      { german: 'Dir steht der Pullover.', arabic: 'تليق بك الكنزة.' },
      { german: 'Ihm steht der Mantel.', arabic: 'يليق به المعطف.' }
    ]
  },

  // --- 04/11 (الأفعال 11 إلى 15) ---
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'vertrauen',
    arabic: 'يثق بـ',
    sentences: [
      { german: 'Ich vertraue meinem besten Freund.', arabic: 'أنا أثق بصديقي المقرب.' },
      { german: 'Vertraust du mir?', arabic: 'هل تثق بي؟' },
      { german: 'Der Apfel liegt unter dem Buch und der Banane.', arabic: 'التفاحة تقع تحت الكتاب والموزة.' },
      { german: 'Sie vertraut ihrer Mutter.', arabic: 'هي تثق بأمها.' },
      { german: 'Er vertraut dem Arzt.', arabic: 'هو يثق بالطبيب.' },
      { german: 'Wir vertrauen unserem Lehrer.', arabic: 'نحن نثق بمعلمنا.' },
      { german: 'Vertraut ihr den Kollegen?', arabic: 'هل تثقون بالزملاء؟' },
      { german: 'Ich vertraue dir völlig.', arabic: 'أنا أثق بك تمامًا.' },
      { german: 'Sie vertrauen uns.', arabic: 'هم يثقون بنا.' },
      { german: 'Vertraut sie ihrem Bruder?', arabic: 'هل تثق بأخيها؟' },
      { german: 'Ich vertraue meinen Eltern.', arabic: 'أثق بوالديّ.' },
      { german: 'Er vertraut ihr sehr.', arabic: 'هو يثق بها كثيرًا.' },
      { german: 'Wir vertrauen dem Team.', arabic: 'نحن نثق بالفريق.' },
      { german: 'Vertrauen Sie mir?', arabic: 'هل تثقون بي؟' },
      { german: 'Das Kind vertraut dem Lehrer.', arabic: 'الطفل يثق بالمعلم.' },
      { german: 'Ich vertraue dem Freund mit dem Plan.', arabic: 'أثق بالصديق في الخطة.' },
      { german: 'Ich vertraue dir mit dem Geheimnis.', arabic: 'أثق بك في السر.' },
      { german: 'Ich vertraue meiner Schwester.', arabic: 'أثق بأختي.' },
      { german: 'Ich vertraue dem Arzt bei der Behandlung.', arabic: 'أثق بالطبيب أثناء العلاج.' },
      { german: 'Ich vertraue den Kollegen im Büro.', arabic: 'أثق بالزملاء في المكتب.' },
      { german: 'Du vertraust deinem Freund.', arabic: 'أنت تثق بصديقك.' },
      { german: 'Er vertraut der Lehrerin.', arabic: 'هو يثق بالمعلمة.' },
      { german: 'Sie vertraut dem Arzt.', arabic: 'هي تثق بالطبيب.' },
      { german: 'Wir vertrauen unseren Eltern.', arabic: 'نحن نثق بوالدينا.' },
      { german: 'Vertraut ihr mir?', arabic: 'هل تثقون بي؟' },
      { german: 'Sie vertrauen dem Leiter.', arabic: 'هم يثقون بالمسؤول.' },
      { german: 'Vertrauen Sie dem Team?', arabic: 'هل تثقون بالفريق؟' },
      { german: 'Er vertraut ihr.', arabic: 'هو يثق بها.' },
      { german: 'Du vertraust mir.', arabic: 'أنت تثق بي.' },
      { german: 'Sie vertraut ihm.', arabic: 'هي تثق به.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'glauben',
    arabic: 'يصدق',
    sentences: [
      { german: 'Sie glaubt ihrem Sohn.', arabic: 'هي تصدق ابنها.' },
      { german: 'Glaubst du mir?', arabic: 'هل تصدقني؟' },
      { german: 'Der Apfel liegt neben dem Stift auf dem Tisch.', arabic: 'التفاحة تقع بجانب القلم على الطاولة.' },
      { german: 'Ich glaube dir das Wort.', arabic: 'أنا أصدقك في هذا الكلام.' },
      { german: 'Er glaubt seiner Freundin.', arabic: 'هو يصدق صديقته.' },
      { german: 'Wir glauben dem Lehrer.', arabic: 'نحن نصدق المعلم.' },
      { german: 'Sie glaubt dem Bericht nicht.', arabic: 'هي لا تصدق التقرير.' },
      { german: 'Ich glaube meinem Bruder.', arabic: 'أصدق أخي.' },
      { german: 'Die Kinder glauben der Geschichte.', arabic: 'الأطفال يصدقون القصة.' },
      { german: 'Glaubt ihr ihm?', arabic: 'هل تصدقونه؟' },
      { german: 'Sie glaubt uns.', arabic: 'هي تصدقنا.' },
      { german: 'Ich glaube dir gern.', arabic: 'أصدقك بسرور.' },
      { german: 'Er glaubt dem Experten.', arabic: 'هو يصدق الخبير.' },
      { german: 'Glaubst du deiner Schwester?', arabic: 'هل تصدق أختك؟' },
      { german: 'Wir glauben den Nachrichten.', arabic: 'نحن نصدق الأخبار.' },
      { german: 'Ich glaube dir mit dem Beweis.', arabic: 'أصدقك مع الدليل.' },
      { german: 'Ich glaube dem Freund mit der Geschichte.', arabic: 'أصدق الصديق في القصة.' },
      { german: 'Ich glaube meiner Mutter.', arabic: 'أصدق أمي.' },
      { german: 'Ich glaube dem Arzt nach dem Gespräch.', arabic: 'أصدق الطبيب بعد الحديث.' },
      { german: 'Ich glaube dir von ganzem Herzen.', arabic: 'أصدقك من كل قلبي.' },
      { german: 'Du glaubst dem Freund.', arabic: 'أنت تصدق الصديق.' },
      { german: 'Er glaubt der Geschichte.', arabic: 'هو يصدق القصة.' },
      { german: 'Sie glaubt ihm.', arabic: 'هي تصدقه.' },
      { german: 'Wir glauben dir.', arabic: 'نحن نصدقك.' },
      { german: 'Glaubt ihr uns?', arabic: 'هل تصدقوننا؟' },
      { german: 'Sie glauben dem Bericht.', arabic: 'هم يصدقون التقرير.' },
      { german: 'Glauben Sie mir?', arabic: 'هل تصدقونني؟' },
      { german: 'Er glaubt uns.', arabic: 'هو يصدقنا.' },
      { german: 'Du glaubst ihr.', arabic: 'أنت تصدقها.' },
      { german: 'Sie glaubt dem Kind.', arabic: 'هي تصدق الطفل.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'gratulieren',
    arabic: 'يهنئ',
    sentences: [
      { german: 'Wir gratulieren unserer Kollegin zum Geburtstag.', arabic: 'نهنئ زميلتنا بعيد ميلادها.' },
      { german: 'Ich gratuliere meinem Freund zum Erfolg.', arabic: 'أهنئ صديقي بالنجاح.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Gratulierst du deinem Bruder?', arabic: 'هل تهنئ أخاك؟' },
      { german: 'Er gratuliert den Eltern.', arabic: 'هو يهنئ الوالدين.' },
      { german: 'Sie gratuliert dir herzlich.', arabic: 'هي تهنئك بحرارة.' },
      { german: 'Wir gratulieren dem Gewinner.', arabic: 'نهنئ الفائز.' },
      { german: 'Ich gratuliere Ihnen.', arabic: 'أهنئكم.' },
      { german: 'Sie gratuliert uns.', arabic: 'هي تهنئنا.' },
      { german: 'Gratulieren Sie dem Kollegen?', arabic: 'هل تهنئون الزميل؟' },
      { german: 'Ich gratuliere meiner Schwester zur Prüfung.', arabic: 'أهنئ أختي بالامتحان.' },
      { german: 'Er gratuliert ihr zum neuen Job.', arabic: 'هو يهنئها بالوظيفة الجديدة.' },
      { german: 'Wir gratulieren den Freunden.', arabic: 'نهنئ الأصدقاء.' },
      { german: 'Gratuliert ihr dem Team?', arabic: 'هل تهنئون الفريق؟' },
      { german: 'Sie gratuliert dem Lehrer.', arabic: 'هي تهنئ المعلم.' },
      { german: 'Ich gratuliere dem Freund mit einem Geschenk.', arabic: 'أهنئ الصديق بهدية.' },
      { german: 'Ich gratuliere dir mit großer Freude.', arabic: 'أهنئك بفرح كبير.' },
      { german: 'Ich gratuliere meiner Mutter zum Geburtstag.', arabic: 'أهنئ أمي بعيد ميلادها.' },
      { german: 'Ich gratuliere dem Kollegen nach dem Erfolg.', arabic: 'أهنئ الزميل بعد النجاح.' },
      { german: 'Ich gratuliere den Freunden bei dem Fest.', arabic: 'أهنئ الأصدقاء في الحفل.' },
      { german: 'Du gratulierst mir zum Geburtstag.', arabic: 'أنت تهنئني بعيد ميلادي.' },
      { german: 'Er gratuliert ihr zum Erfolg.', arabic: 'هو يهنئها بالنجاح.' },
      { german: 'Sie gratuliert ihm.', arabic: 'هي تهنئه.' },
      { german: 'Wir gratulieren euch.', arabic: 'نحن نهنئكم.' },
      { german: 'Gratuliert ihr dem Gewinner?', arabic: 'هل تهنئون الفائز؟' },
      { german: 'Sie gratulieren uns.', arabic: 'هم يهنئوننا.' },
      { german: 'Gratulieren Sie dem Kollegen?', arabic: 'هل تهنئون الزميل؟' },
      { german: 'Er gratuliert ihnen.', arabic: 'هو يهنئهم.' },
      { german: 'Du gratulierst deiner Schwester.', arabic: 'أنت تهنئ أختك.' },
      { german: 'Sie gratuliert dem Freund.', arabic: 'هي تهنئ الصديق.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'verzeihen',
    arabic: 'يسامح',
    sentences: [
      { german: 'Ich verzeihe dir.', arabic: 'أنا أسامحك.' },
      { german: 'Sie verzeiht ihrem Freund.', arabic: 'هي تسامح صديقها.' },
      { german: 'Der Apfel liegt auf dem Tisch neben der Banane.', arabic: 'التفاحة تقع على الطاولة بجانب الموزة.' },
      { german: 'Verzeihst du mir den Fehler?', arabic: 'هل تسامحني على الخطأ؟' },
      { german: 'Er verzeiht dem Kind.', arabic: 'هو يسامح الطفل.' },
      { german: 'Wir verzeihen ihnen.', arabic: 'نحن نسامحهم.' },
      { german: 'Sie verzeiht ihrem Bruder.', arabic: 'هي تسامح أخاها.' },
      { german: 'Ich verzeihe ihm.', arabic: 'أنا أسامحه.' },
      { german: 'Der Lehrer verzeiht den Schülern.', arabic: 'المعلم يسامح التلاميذ.' },
      { german: 'Verzeihst du deiner Freundin?', arabic: 'هل تسامح صديقتك؟' },
      { german: 'Sie verzeiht mir schnell.', arabic: 'هي تسامحني بسرعة.' },
      { german: 'Wir verzeihen dem Gast.', arabic: 'نحن نسامح الضيف.' },
      { german: 'Er verzeiht uns.', arabic: 'هو يسامحنا.' },
      { german: 'Verzeiht ihr ihm?', arabic: 'هل تسامحونه؟' },
      { german: 'Die Mutter verzeiht dem Sohn.', arabic: 'الأم تسامح الابن.' },
      { german: 'Ich verzeihe dir mit einem Lächeln.', arabic: 'أسامحك بابتسامة.' },
      { german: 'Ich verzeihe dem Freund mit Geduld.', arabic: 'أسامح الصديق بصبر.' },
      { german: 'Ich verzeihe meinem Bruder den Fehler.', arabic: 'أسامح أخي على الخطأ.' },
      { german: 'Ich verzeihe ihr nach dem Gespräch.', arabic: 'أسامحها بعد الحديث.' },
      { german: 'Ich verzeihe dem Kind.', arabic: 'أسامح الطفل.' },
      { german: 'Du verzeihst mir den Fehler.', arabic: 'أنت تسامحني على الخطأ.' },
      { german: 'Er verzeiht ihr.', arabic: 'هو يسامحها.' },
      { german: 'Sie verzeiht ihm.', arabic: 'هي تسامحه.' },
      { german: 'Wir verzeihen euch.', arabic: 'نحن نسامحكم.' },
      { german: 'Verzeiht ihr mir?', arabic: 'هل تسامحونني؟' },
      { german: 'Sie verzeihen dem Kind.', arabic: 'هم يسامحون الطفل.' },
      { german: 'Verzeihen Sie mir bitte.', arabic: 'سامحوني من فضلكم.' },
      { german: 'Er verzeiht ihnen.', arabic: 'هو يسامحهم.' },
      { german: 'Du verzeihst dem Freund.', arabic: 'أنت تسامح الصديق.' },
      { german: 'Sie verzeiht uns.', arabic: 'هي تسامحنا.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 02/11 إلى 04/11',
    german: 'zustimmen',
    arabic: 'يوافق',
    sentences: [
      { german: 'Ich stimme Ihnen vollkommen zu.', arabic: 'أنا أوافقك تمامًا.' },
      { german: 'Wir stimmen dem Plan zu.', arabic: 'نحن نوافق على الخطة.' },
      { german: 'Der Apfel liegt unter dem Stift und der Banane.', arabic: 'التفاحة تقع تحت القلم والموزة.' },
      { german: 'Stimmst du mir zu?', arabic: 'هل توافقني؟' },
      { german: 'Er stimmt seiner Freundin zu.', arabic: 'هو يوافق صديقته.' },
      { german: 'Sie stimmt dem Vorschlag zu.', arabic: 'هي توافق على الاقتراح.' },
      { german: 'Stimmt ihr dem Vertrag zu?', arabic: 'هل توافقون على العقد؟' },
      { german: 'Ich stimme meinem Kollegen zu.', arabic: 'أوافق زميلي.' },
      { german: 'Sie stimmt uns zu.', arabic: 'هي توافقنا.' },
      { german: 'Stimmen Sie der Idee zu?', arabic: 'هل توافقون على الفكرة؟' },
      { german: 'Wir stimmen den Freunden zu.', arabic: 'نوافق الأصدقاء.' },
      { german: 'Er stimmt dem Chef zu.', arabic: 'هو يوافق المدير.' },
      { german: 'Ich stimme dir gern zu.', arabic: 'أوافقك بسرور.' },
      { german: 'Sie stimmt der Entscheidung zu.', arabic: 'هي توافق على القرار.' },
      { german: 'Stimmt dir dein Bruder zu?', arabic: 'هل يوافقك أخوك؟' },
      { german: 'Ich stimme dem Plan mit Freude zu.', arabic: 'أوافق على الخطة بسرور.' },
      { german: 'Ich stimme dir mit voller Überzeugung zu.', arabic: 'أوافقك بقناعة تامة.' },
      { german: 'Ich stimme der Idee zu.', arabic: 'أوافق على الفكرة.' },
      { german: 'Ich stimme dem Kollegen nach der Besprechung zu.', arabic: 'أوافق الزميل بعد الاجتماع.' },
      { german: 'Ich stimme den Freunden bei dem Projekt zu.', arabic: 'أوافق الأصدقاء في المشروع.' },
      { german: 'Du stimmst mir zu.', arabic: 'أنت توافقني.' },
      { german: 'Er stimmt ihr zu.', arabic: 'هو يوافقها.' },
      { german: 'Sie stimmt ihm zu.', arabic: 'هي توافقه.' },
      { german: 'Wir stimmen euch zu.', arabic: 'نحن نوافقكم.' },
      { german: 'Stimmt ihr dem Plan zu?', arabic: 'هل توافقون على الخطة؟' },
      { german: 'Sie stimmen uns zu.', arabic: 'هم يوافقوننا.' },
      { german: 'Stimmen Sie dem Vorschlag zu?', arabic: 'هل توافقون على الاقتراح؟' },
      { german: 'Er stimmt ihnen zu.', arabic: 'هو يوافقهم.' },
      { german: 'Du stimmst dem Freund zu.', arabic: 'أنت توافق الصديق.' },
      { german: 'Sie stimmt dem Team zu.', arabic: 'هي توافق الفريق.' }
    ]
  },

  // --- 05/11 (الأفعال 16 إلى 20) ---
  {
    id: 16,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'begegnen',
    arabic: 'يلتقي بـ',
    sentences: [
      { german: 'Ich begegne meinem Lehrer in der Stadt.', arabic: 'ألتقي بمدرسي في المدينة.' },
      { german: 'Er begegnet seinem Freund auf der Straße.', arabic: 'هو يلتقي بصديقه في الشارع.' },
      { german: 'Der Apfel liegt neben der Banane auf dem Tisch.', arabic: 'التفاحة تقع بجانب الموزة على الطاولة.' },
      { german: 'Begegnest du ihm oft?', arabic: 'هل تلتقي به كثيرًا؟' },
      { german: 'Sie begegnet ihrer Nachbarin.', arabic: 'هي تلتقي بجارتها.' },
      { german: 'Wir begegnen den Gästen.', arabic: 'نحن نلتقي بالضيوف.' },
      { german: 'Begegnet ihr dem Chef?', arabic: 'هل تلتقون بالمدير؟' },
      { german: 'Ich begegne meiner Kollegin.', arabic: 'ألتقي بزميلتي.' },
      { german: 'Sie begegnen uns im Park.', arabic: 'هم يلتقون بنا في الحديقة.' },
      { german: 'Er begegnet dem Direktor.', arabic: 'هو يلتقي بالمدير.' },
      { german: 'Begegnest du deiner Freundin?', arabic: 'هل تلتقي بصديقتك؟' },
      { german: 'Wir begegnen den Freunden.', arabic: 'نلتقي بالأصدقاء.' },
      { german: 'Sie begegnet dem Arzt.', arabic: 'هي تلتقي بالطبيب.' },
      { german: 'Ich begegne ihm im Zug.', arabic: 'ألتقي به في القطار.' },
      { german: 'Sie begegnen der Lehrerin.', arabic: 'هم يلتقون بالمعلمة.' },
      { german: 'Ich begegne dem Freund mit der Tasche.', arabic: 'ألتقي بالصديق الذي يحمل الحقيبة.' },
      { german: 'Ich begegne dir mit einem Gruß.', arabic: 'ألتقي بك مع تحية.' },
      { german: 'Ich begegne meinem Bruder auf dem Weg.', arabic: 'ألتقي بأخي في الطريق.' },
      { german: 'Ich begegne dem Nachbarn nach der Arbeit.', arabic: 'ألتقي بالجار بعد العمل.' },
      { german: 'Ich begegne den Gästen bei dem Empfang.', arabic: 'ألتقي بالضيوف في الاستقبال.' },
      { german: 'Du begegnest mir im Park.', arabic: 'أنت تلتقي بي في الحديقة.' },
      { german: 'Er begegnet ihr auf der Straße.', arabic: 'هو يلتقي بها في الشارع.' },
      { german: 'Sie begegnet ihm im Büro.', arabic: 'هي تلتقي به في المكتب.' },
      { german: 'Wir begegnen euch in der Stadt.', arabic: 'نحن نلتقي بكم في المدينة.' },
      { german: 'Begegnet ihr den Freunden?', arabic: 'هل تلتقون بالأصدقاء؟' },
      { german: 'Sie begegnen uns am Bahnhof.', arabic: 'هم يلتقون بنا في المحطة.' },
      { german: 'Begegnen Sie dem Kollegen?', arabic: 'هل تلتقون بالزميل؟' },
      { german: 'Er begegnet ihnen im Zug.', arabic: 'هو يلتقي بهم في القطار.' },
      { german: 'Du begegnest dem Lehrer.', arabic: 'أنت تلتقي بالمعلم.' },
      { german: 'Sie begegnet der Freundin.', arabic: 'هي تلتقي بالصديقة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'passieren',
    arabic: 'يحدث لـ',
    sentences: [
      { german: 'Es passiert mir oft.', arabic: 'يحدث لي ذلك كثيرًا.' },
      { german: 'Was ist dir passiert?', arabic: 'ماذا حدث لك؟' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Das passiert meinem Bruder selten.', arabic: 'هذا يحدث لأخي نادرًا.' },
      { german: 'Uns ist ein Fehler passiert.', arabic: 'حدث لنا خطأ.' },
      { german: 'Ihr passiert das nie.', arabic: 'لا يحدث لها ذلك أبدًا.' },
      { german: 'Dem Fahrer ist nichts passiert.', arabic: 'لم يحدث للسائق شيء.' },
      { german: 'Es passiert den Kindern leicht.', arabic: 'يحدث ذلك للأطفال بسهولة.' },
      { german: 'Mir ist das gestern passiert.', arabic: 'حدث لي ذلك أمس.' },
      { german: 'Was ist dem Kind passiert?', arabic: 'ماذا حدث للطفل؟' },
      { german: 'Ihr ist ein Missgeschick passiert.', arabic: 'حدث لها سوء حظ بسيط.' },
      { german: 'Uns passiert so etwas selten.', arabic: 'نادرًا ما يحدث لنا مثل هذا.' },
      { german: 'Ist dir etwas passiert?', arabic: 'هل حدث لك شيء؟' },
      { german: 'Dem Gast ist nichts passiert.', arabic: 'لم يحدث للضيف شيء.' },
      { german: 'Es passiert ihm oft.', arabic: 'يحدث له ذلك كثيرًا.' },
      { german: 'Ich sage: Mir ist nichts passiert.', arabic: 'أقول: لم يحدث لي شيء.' },
      { german: 'Ich merke, dass mir ein Fehler passiert ist.', arabic: 'ألاحظ أن خطأً قد حدث لي.' },
      { german: 'Mir ist der Fehler mit dem Wort passiert.', arabic: 'حدث لي الخطأ مع الكلمة.' },
      { german: 'Mir ist das mit dem Freund passiert.', arabic: 'حدث لي ذلك مع الصديق.' },
      { german: 'Mir ist das nach dem Unterricht passiert.', arabic: 'حدث لي ذلك بعد الدرس.' },
      { german: 'Dir ist heute nichts passiert.', arabic: 'لم يحدث لك شيء اليوم.' },
      { german: 'Ihm ist ein Fehler passiert.', arabic: 'حدث له خطأ.' },
      { german: 'Ihr ist das oft passiert.', arabic: 'حدث لها ذلك كثيرًا.' },
      { german: 'Uns ist das gestern passiert.', arabic: 'حدث لنا ذلك أمس.' },
      { german: 'Euch ist nichts passiert.', arabic: 'لم يحدث لكم شيء.' },
      { german: 'Ihnen ist ein Missgeschick passiert.', arabic: 'حدث لهم سوء حظ بسيط.' },
      { german: 'Ihnen ist das selten passiert.', arabic: 'نادراً ما حدث لكم ذلك.' },
      { german: 'Mir ist das im Zug passiert.', arabic: 'حدث لي ذلك في القطار.' },
      { german: 'Dir ist das im Büro passiert.', arabic: 'حدث لك ذلك في المكتب.' },
      { german: 'Ihm ist das auf der Straße passiert.', arabic: 'حدث له ذلك في الشارع.' }
    ]
  },
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'schaden',
    arabic: 'يضرّ بـ',
    sentences: [
      { german: 'Zu viel Stress schadet meiner Gesundheit.', arabic: 'كثرة التوتر تضر بصحتي.' },
      { german: 'Schadet das dem Gerät?', arabic: 'هل يضر ذلك بالجهاز؟' },
      { german: 'Der Apfel liegt auf dem Tisch neben dem Stift.', arabic: 'التفاحة تقع على الطاولة بجانب القلم.' },
      { german: 'Lärm schadet den Ohren.', arabic: 'الضجيج يضر بالأذنين.' },
      { german: 'Das schadet dir nicht.', arabic: 'هذا لا يضرك.' },
      { german: 'Zu viel Zucker schadet den Zähnen.', arabic: 'كثرة السكر تضر بالأسنان.' },
      { german: 'Zu wenig Schlaf schadet uns.', arabic: 'قلة النوم تضرنا.' },
      { german: 'Die Kälte schadet den Blumen.', arabic: 'البرد يضر بالزهور.' },
      { german: 'Das schadet ihm.', arabic: 'هذا يضره.' },
      { german: 'Zu viel Kaffee schadet mir.', arabic: 'كثرة القهوة تضرني.' },
      { german: 'Schadet das den Kindern?', arabic: 'هل يضر ذلك الأطفال؟' },
      { german: 'Die Hitze schadet den Pflanzen.', arabic: 'الحرارة تضر بالنباتات.' },
      { german: 'Das schadet der Umwelt.', arabic: 'هذا يضر بالبيئة.' },
      { german: 'Schadet es euch?', arabic: 'هل يضركم ذلك؟' },
      { german: 'Zu viel Arbeit schadet ihr.', arabic: 'كثرة العمل تضرها.' },
      { german: 'Ich weiß, zu viel Stress schadet mir.', arabic: 'أعلم أن كثرة التوتر تضرني.' },
      { german: 'Ich vermeide Lärm, weil er mir schadet.', arabic: 'أتجنب الضجيج لأنه يضرني.' },
      { german: 'Zu viel Kaffee mit Zucker schadet mir.', arabic: 'كثرة القهوة مع السكر تضرني.' },
      { german: 'Zu viel Stress mit der Arbeit schadet mir.', arabic: 'كثرة التوتر مع العمل تضرني.' },
      { german: 'Zu wenig Schlaf bei dem Lernen schadet mir.', arabic: 'قلة النوم أثناء الدراسة تضرني.' },
      { german: 'Das schadet dir sehr.', arabic: 'هذا يضرك كثيرًا.' },
      { german: 'Das schadet ihm nicht.', arabic: 'هذا لا يضره.' },
      { german: 'Das schadet ihr.', arabic: 'هذا يضرها.' },
      { german: 'Das schadet uns allen.', arabic: 'هذا يضرنا جميعًا.' },
      { german: 'Das schadet euch.', arabic: 'هذا يضركم.' },
      { german: 'Das schadet ihnen.', arabic: 'هذا يضرهم.' },
      { german: 'Das schadet Ihnen nicht.', arabic: 'هذا لا يضركم.' },
      { german: 'Zu viel Lärm schadet mir.', arabic: 'كثرة الضجيج تضرني.' },
      { german: 'Zu viel Zucker schadet dir.', arabic: 'كثرة السكر تضرك.' },
      { german: 'Zu viel Stress schadet ihm.', arabic: 'كثرة التوتر تضره.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'helfen',
    arabic: 'يساعد',
    sentences: [
      { german: 'Kannst du mir bitte helfen?', arabic: 'هل يمكنك مساعدتي من فضلك؟' },
      { german: 'Ich helfe meinem Freund beim Umzug.', arabic: 'أساعد صديقي في الانتقال.' },
      { german: 'Der Apfel liegt unter dem Stift und der Banane.', arabic: 'التفاحة تقع تحت القلم والموزة.' },
      { german: 'Er hilft seiner Schwester.', arabic: 'هو يساعد أخته.' },
      { german: 'Sie hilft den Kindern.', arabic: 'هي تساعد الأطفال.' },
      { german: 'Wir helfen dir gern.', arabic: 'نحن نساعدك بسرور.' },
      { german: 'Helft ihr dem Nachbarn?', arabic: 'هل تساعدون الجار؟' },
      { german: 'Der Lehrer hilft dem Schüler.', arabic: 'المعلم يساعد التلميذ.' },
      { german: 'Sie helfen uns immer.', arabic: 'هم يساعدوننا دائمًا.' },
      { german: 'Ich helfe meiner Mutter.', arabic: 'أساعد أمي.' },
      { german: 'Hilfst du dem Kollegen?', arabic: 'هل تساعد الزميل؟' },
      { german: 'Sie hilft ihrem Vater.', arabic: 'هي تساعد والدها.' },
      { german: 'Wir helfen den Gästen.', arabic: 'نساعد الضيوف.' },
      { german: 'Er hilft mir bei der Arbeit.', arabic: 'هو يساعدني في العمل.' },
      { german: 'Helft ihr uns heute?', arabic: 'هل تساعدوننا اليوم؟' },
      { german: 'Ich helfe dem Freund mit der Aufgabe.', arabic: 'أساعد الصديق في المهمة.' },
      { german: 'Ich helfe dir mit dem Gepäck.', arabic: 'أساعدك في الأمتعة.' },
      { german: 'Ich helfe meiner Schwester bei den Hausaufgaben.', arabic: 'أساعد أختي في الواجبات المنزلية.' },
      { german: 'Ich helfe dem Schüler nach dem Unterricht.', arabic: 'أساعد التلميذ بعد الدرس.' },
      { german: 'Ich helfe den Kindern aus der Schwierigkeit.', arabic: 'أساعد الأطفال للخروج من الصعوبة.' },
      { german: 'Du hilfst ihm beim Lernen.', arabic: 'أنت تساعده في التعلم.' },
      { german: 'Er hilft ihr mit der Tasche.', arabic: 'هو يساعدها في الحقيبة.' },
      { german: 'Sie hilft uns bei dem Projekt.', arabic: 'هي تساعدنا في المشروع.' },
      { german: 'Wir helfen euch gern.', arabic: 'نحن نساعدكم بسرور.' },
      { german: 'Helft ihr den Kindern?', arabic: 'هل تساعدون الأطفال؟' },
      { german: 'Sie helfen mir bei der Arbeit.', arabic: 'هم يساعدونني في العمل.' },
      { german: 'Helfen Sie dem Gast?', arabic: 'هل تساعدون الضيف؟' },
      { german: 'Er hilft ihnen.', arabic: 'هو يساعدهم.' },
      { german: 'Du hilfst deiner Mutter.', arabic: 'أنت تساعد أمك.' },
      { german: 'Sie hilft dem Freund.', arabic: 'هي تساعد الصديق.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'raten',
    arabic: 'ينصح بـ',
    sentences: [
      { german: 'Der Arzt rät mir, mehr Wasser zu trinken.', arabic: 'ينصحني الطبيب بشرب المزيد من الماء.' },
      { german: 'Ich rate meinem Freund zu einer Pause.', arabic: 'أنصح صديقي بأخذ استراحة.' },
      { german: 'Der Apfel liegt neben der Banane auf dem Tisch.', arabic: 'التفاحة تقع بجانب الموزة على الطاولة.' },
      { german: 'Was rätst du mir?', arabic: 'بماذا تنصحني؟' },
      { german: 'Sie rät ihrer Schwester zur Ruhe.', arabic: 'هي تنصح أختها بالهدوء.' },
      { german: 'Wir raten den Schülern zum Lernen.', arabic: 'ننصح التلاميذ بالدراسة.' },
      { german: 'Er rät uns zu diesem Kurs.', arabic: 'هو ينصحنا بهذه الدورة.' },
      { german: 'Die Lehrerin rät den Eltern.', arabic: 'المعلمة تنصح الوالدين.' },
      { german: 'Ich rate dir gut.', arabic: 'أنصحك جيدًا.' },
      { german: 'Rätst du ihm zu dem Plan?', arabic: 'هل تنصحه بالخطة؟' },
      { german: 'Sie rät dem Freund zur Vorsicht.', arabic: 'هي تنصح الصديق بالحذر.' },
      { german: 'Wir raten euch dazu.', arabic: 'ننصحكم بذلك.' },
      { german: 'Der Trainer rät dem Spieler.', arabic: 'المدرب ينصح اللاعب.' },
      { german: 'Ich rate Ihnen zu einer Reise.', arabic: 'أنصحكم برحلة.' },
      { german: 'Er rät seiner Freundin.', arabic: 'هو ينصح صديقته.' },
      { german: 'Ich rate dem Freund mit klaren Worten.', arabic: 'أنصح الصديق بكلمات واضحة.' },
      { german: 'Ich rate dir mit gutem Rat.', arabic: 'أنصحك بنصيحة جيدة.' },
      { german: 'Ich rate meiner Schwester zu mehr Schlaf.', arabic: 'أنصح أختي بمزيد من النوم.' },
      { german: 'Ich rate dem Schüler nach der Prüfung.', arabic: 'أنصح التلميذ بعد الامتحان.' },
      { german: 'Ich rate den Gästen zu einem Spaziergang.', arabic: 'أنصح الضيوف بنزهة.' },
      { german: 'Du rätst ihm zu einer Pause.', arabic: 'أنت تنصحه بأخذ استراحة.' },
      { german: 'Er rät ihr zur Ruhe.', arabic: 'هو ينصحها بالهدوء.' },
      { german: 'Sie rät uns zu dem Kurs.', arabic: 'هي تنصحنا بالدورة.' },
      { german: 'Wir raten euch zu mehr Übung.', arabic: 'ننصحكم بمزيد من التدريب.' },
      { german: 'Ratet ihr dem Freund?', arabic: 'هل تنصحون الصديق؟' },
      { german: 'Sie raten mir zu einer Reise.', arabic: 'هم ينصحونني برحلة.' },
      { german: 'Raten Sie dem Schüler?', arabic: 'هل تنصحون التلميذ؟' },
      { german: 'Er rät ihnen zur Vorsicht.', arabic: 'هو ينصحهم بالحذر.' },
      { german: 'Du rätst mir gut.', arabic: 'أنت تنصحني جيدًا.' },
      { german: 'Sie rät dem Kind.', arabic: 'هي تنصح الطفل.' }
    ]
  },

  // --- 06/11 (الأفعال 21 إلى 25) ---
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'schaden',
    arabic: 'يضرّ بـ',
    sentences: [
      { german: 'Rauchen schadet der Gesundheit.', arabic: 'التدخين يضرّ بالصحة.' },
      { german: 'Zu viel Arbeit schadet dir.', arabic: 'كثرة العمل تضرك.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Das schadet dem Motor.', arabic: 'هذا يضر بالمحرك.' },
      { german: 'Schadet das meiner Haut?', arabic: 'هل يضر ذلك ببشرتي؟' },
      { german: 'Zu viel Sonne schadet uns.', arabic: 'كثرة الشمس تضرنا.' },
      { german: 'Das schadet den Kindern.', arabic: 'هذا يضر الأطفال.' },
      { german: 'Schadet es ihm?', arabic: 'هل يضره ذلك؟' },
      { german: 'Schlechte Gewohnheiten schaden der Gesundheit.', arabic: 'العادات السيئة تضر بالصحة.' },
      { german: 'Zu viel Salz schadet dem Körper.', arabic: 'كثرة الملح تضر الجسم.' },
      { german: 'Das schadet ihr nicht.', arabic: 'هذا لا يضرها.' },
      { german: 'Schadet der Regen dem Dach?', arabic: 'هل يضر المطر السقف؟' },
      { german: 'Zu viel Lärm schadet den Nachbarn.', arabic: 'كثرة الضجيج تضر الجيران.' },
      { german: 'Das schadet mir.', arabic: 'هذا يضرني.' },
      { german: 'Schadet das dem System?', arabic: 'هل يضر ذلك النظام؟' },
      { german: 'Ich glaube, zu viel Zucker schadet mir.', arabic: 'أعتقد أن كثرة السكر تضرني.' },
      { german: 'Ich weiß, das schadet mir.', arabic: 'أعلم أن هذا يضرني.' },
      { german: 'Zu viel Kaffee mit Milch schadet mir.', arabic: 'كثرة القهوة مع الحليب تضرني.' },
      { german: 'Zu viel Arbeit mit dem Computer schadet mir.', arabic: 'كثرة العمل مع الحاسوب تضرني.' },
      { german: 'Zu viel Sonne am Nachmittag schadet mir.', arabic: 'كثرة الشمس بعد الظهر تضرني.' },
      { german: 'Das schadet dir.', arabic: 'هذا يضرك.' },
      { german: 'Das schadet ihm.', arabic: 'هذا يضره.' },
      { german: 'Das schadet ihr.', arabic: 'هذا يضرها.' },
      { german: 'Das schadet uns.', arabic: 'هذا يضرنا.' },
      { german: 'Das schadet euch.', arabic: 'هذا يضركم.' },
      { german: 'Das schadet ihnen.', arabic: 'هذا يضرهم.' },
      { german: 'Das schadet Ihnen.', arabic: 'هذا يضركم.' },
      { german: 'Zu viel Salz schadet mir.', arabic: 'كثرة الملح تضرني.' },
      { german: 'Zu viel Lärm schadet dir.', arabic: 'كثرة الضجيج تضرك.' },
      { german: 'Zu viel Arbeit schadet ihm.', arabic: 'كثرة العمل تضره.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'nützen',
    arabic: 'ينفع',
    sentences: [
      { german: 'Diese Tipps nützen den Schülern.', arabic: 'هذه النصائح تفيد التلاميذ.' },
      { german: 'Das nützt mir sehr.', arabic: 'هذا ينفعني كثيرًا.' },
      { german: 'Der Apfel liegt auf dem Buch neben der Banane.', arabic: 'التفاحة تقع على الكتاب بجانب الموزة.' },
      { german: 'Nützt dir dieses Buch?', arabic: 'هل ينفعك هذا الكتاب؟' },
      { german: 'Der Plan nützt uns allen.', arabic: 'الخطة تنفعنا جميعًا.' },
      { german: 'Das nützt ihm nichts.', arabic: 'هذا لا ينفعه بشيء.' },
      { german: 'Nützt der Kurs deiner Schwester?', arabic: 'هل تفيد الدورة أختك؟' },
      { german: 'Diese Regel nützt den Mitarbeitern.', arabic: 'هذه القاعدة تفيد الموظفين.' },
      { german: 'Nützt euch der Hinweis?', arabic: 'هل تفيدكم الملاحظة؟' },
      { german: 'Das nützt ihr sehr.', arabic: 'هذا ينفعها كثيرًا.' },
      { german: 'Nützt die Methode den Studenten?', arabic: 'هل تفيد الطريقة الطلاب؟' },
      { german: 'Das nützt dem Team.', arabic: 'هذا ينفع الفريق.' },
      { german: 'Nützt dir die Hilfe?', arabic: 'هل تفيدك المساعدة؟' },
      { german: 'Der Rat nützt uns.', arabic: 'النصيحة تنفعنا.' },
      { german: 'Das nützt den Kunden.', arabic: 'هذا ينفع العملاء.' },
      { german: 'Ich lerne gern, weil das Buch mir nützt.', arabic: 'أتعلم بسرور لأن الكتاب ينفعني.' },
      { german: 'Ich nutze den Tipp, denn er nützt mir.', arabic: 'أستفيد من النصيحة لأنها تنفعني.' },
      { german: 'Der Kurs nützt mir mit dem Lehrer.', arabic: 'الدورة تنفعني مع المعلم.' },
      { german: 'Die Übung nützt mir mit der Erklärung.', arabic: 'التمرين ينفعني مع الشرح.' },
      { german: 'Der Rat von dem Freund nützt mir.', arabic: 'النصيحة من الصديق تنفعني.' },
      { german: 'Das nützt dir sehr.', arabic: 'هذا ينفعك كثيرًا.' },
      { german: 'Das nützt ihm.', arabic: 'هذا ينفعه.' },
      { german: 'Das nützt ihr.', arabic: 'هذا ينفعها.' },
      { german: 'Das nützt uns.', arabic: 'هذا ينفعنا.' },
      { german: 'Das nützt euch.', arabic: 'هذا ينفعكم.' },
      { german: 'Das nützt ihnen.', arabic: 'هذا ينفعهم.' },
      { german: 'Das nützt Ihnen.', arabic: 'هذا ينفعكم.' },
      { german: 'Der Tipp nützt mir.', arabic: 'النصيحة تنفعني.' },
      { german: 'Der Kurs nützt dir.', arabic: 'الدورة تنفعك.' },
      { german: 'Die Hilfe nützt ihm.', arabic: 'المساعدة تنفعه.' }
    ]
  },
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'dienen',
    arabic: 'يخدم',
    sentences: [
      { german: 'Diese Maßnahme dient der Sicherheit.', arabic: 'هذا الإجراء يخدم السلامة.' },
      { german: 'Das Werkzeug dient dem Handwerker.', arabic: 'الأداة تخدم الحرفي.' },
      { german: 'Der Apfel liegt unter dem Buch neben der Banane.', arabic: 'التفاحة تقع تحت الكتاب بجانب الموزة.' },
      { german: 'Dient das dem Ziel?', arabic: 'هل يخدم ذلك الهدف؟' },
      { german: 'Die App dient den Kunden.', arabic: 'التطبيق يخدم العملاء.' },
      { german: 'Das dient uns allen.', arabic: 'هذا يخدمنا جميعًا.' },
      { german: 'Dient dieser Raum den Meetings?', arabic: 'هل تخدم هذه الغرفة الاجتماعات؟' },
      { german: 'Der Plan dient dem Projekt.', arabic: 'الخطة تخدم المشروع.' },
      { german: 'Dient das dir?', arabic: 'هل يخدمك ذلك؟' },
      { german: 'Das Gerät dient der Messung.', arabic: 'الجهاز يخدم القياس.' },
      { german: 'Die Regel dient der Ordnung.', arabic: 'القاعدة تخدم النظام.' },
      { german: 'Dient das den Schülern?', arabic: 'هل يخدم ذلك التلاميذ؟' },
      { german: 'Das Buch dient dem Lernen.', arabic: 'الكتاب يخدم التعلم.' },
      { german: 'Dient es dem Team?', arabic: 'هل يخدم الفريق؟' },
      { german: 'Das dient der Gesundheit.', arabic: 'هذا يخدم الصحة.' },
      { german: 'Ich baue eine App, die den Kunden dient.', arabic: 'أبني تطبيقًا يخدم العملاء.' },
      { german: 'Ich sehe, dass der Plan dem Projekt dient.', arabic: 'أرى أن الخطة تخدم المشروع.' },
      { german: 'Das Werkzeug dient mir mit dem Gerät.', arabic: 'الأداة تخدمني مع الجهاز.' },
      { german: 'Die App dient mir bei der Arbeit.', arabic: 'التطبيق يخدمني في العمل.' },
      { german: 'Die Regel dient uns nach dem Plan.', arabic: 'القاعدة تخدمنا بعد الخطة.' },
      { german: 'Das dient dir gut.', arabic: 'هذا يخدمك جيدًا.' },
      { german: 'Das dient ihm.', arabic: 'هذا يخدمه.' },
      { german: 'Das dient ihr.', arabic: 'هذا يخدمها.' },
      { german: 'Das dient uns.', arabic: 'هذا يخدمنا.' },
      { german: 'Das dient euch.', arabic: 'هذا يخدمكم.' },
      { german: 'Das dient ihnen.', arabic: 'هذا يخدمهم.' },
      { german: 'Das dient Ihnen.', arabic: 'هذا يخدمكم.' },
      { german: 'Die App dient mir.', arabic: 'التطبيق يخدمني.' },
      { german: 'Der Plan dient dir.', arabic: 'الخطة تخدمك.' },
      { german: 'Das Gerät dient ihm.', arabic: 'الجهاز يخدمه.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'drohen',
    arabic: 'يهدد',
    sentences: [
      { german: 'Der Mann droht seinem Nachbarn.', arabic: 'الرجل يهدد جاره.' },
      { german: 'Sie droht dem Kind mit Strafe.', arabic: 'هي تهدد الطفل بالعقاب.' },
      { german: 'Der Apfel liegt neben dem Stift auf dem Tisch.', arabic: 'التفاحة تقع بجانب القلم على الطاولة.' },
      { german: 'Droht er dir?', arabic: 'هل يهددك؟' },
      { german: 'Das Gewitter droht den Reisenden.', arabic: 'العاصفة تهدد المسافرين.' },
      { german: 'Er droht uns.', arabic: 'هو يهددنا.' },
      { german: 'Sie droht ihrem Gegner.', arabic: 'هي تهدد خصمها.' },
      { german: 'Der Chef droht dem Mitarbeiter.', arabic: 'المدير يهدد الموظف.' },
      { german: 'Droht das dem Projekt?', arabic: 'هل يهدد ذلك المشروع؟' },
      { german: 'Die Wolken drohen dem Dorf.', arabic: 'الغيوم تهدد القرية.' },
      { german: 'Droht sie ihm?', arabic: 'هل تهدده؟' },
      { german: 'Das Risiko droht den Anlegern.', arabic: 'الخطر يهدد المستثمرين.' },
      { german: 'Er droht dem Team.', arabic: 'هو يهدد الفريق.' },
      { german: 'Droht Gefahr den Kindern?', arabic: 'هل يهدد خطر الأطفال؟' },
      { german: 'Sie droht uns.', arabic: 'هي تهددنا.' },
      { german: 'Ich sage: Niemand droht mir.', arabic: 'أقول: لا أحد يهددني.' },
      { german: 'Ich sehe, dass das Gewitter den Reisenden droht.', arabic: 'أرى أن العاصفة تهدد المسافرين.' },
      { german: 'Sie droht dem Kind mit einem Verbot.', arabic: 'هي تهدد الطفل بالمنع.' },
      { german: 'Das Risiko droht dem Team mit dem Problem.', arabic: 'الخطر يهدد الفريق مع المشكلة.' },
      { german: 'Das Gewitter droht uns nach der Reise.', arabic: 'العاصفة تهددنا بعد الرحلة.' },
      { german: 'Du drohst ihm nicht.', arabic: 'أنت لا تهدده.' },
      { german: 'Er droht ihr.', arabic: 'هو يهددها.' },
      { german: 'Sie droht uns.', arabic: 'هي تهددنا.' },
      { german: 'Wir drohen euch nicht.', arabic: 'نحن لا نهددكم.' },
      { german: 'Droht ihr dem Gegner?', arabic: 'هل تهددون الخصم؟' },
      { german: 'Sie drohen mir.', arabic: 'هم يهددونني.' },
      { german: 'Drohen Sie dem Team?', arabic: 'هل تهددون الفريق؟' },
      { german: 'Er droht ihnen.', arabic: 'هو يهددهم.' },
      { german: 'Du drohst dem Kind.', arabic: 'أنت تهدد الطفل.' },
      { german: 'Sie droht dem Gegner.', arabic: 'هي تهدد الخصم.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'wehtun',
    arabic: 'يؤلم',
    sentences: [
      { german: 'Mein Rücken tut mir weh.', arabic: 'أشعر بألم في ظهري.' },
      { german: 'Mein Kopf tut mir weh.', arabic: 'رأسي يؤلمني.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Meine Beine tun mir weh.', arabic: 'ساقاي تؤلمانني.' },
      { german: 'Tut dir der Arm weh?', arabic: 'هل يؤلمك الذراع؟' },
      { german: 'Dem Kind tut der Zahn weh.', arabic: 'السن يؤلم الطفل.' },
      { german: 'Ihr tut der Fuß weh.', arabic: 'القدم تؤلمها.' },
      { german: 'Ihm tut der Hals weh.', arabic: 'الحلق يؤلمه.' },
      { german: 'Tut es dir weh?', arabic: 'هل يؤلمك ذلك؟' },
      { german: 'Meine Augen tun mir weh.', arabic: 'عيناي تؤلمانني.' },
      { german: 'Tut ihr der Bauch weh?', arabic: 'هل يؤلمها البطن؟' },
      { german: 'Dem Spieler tut das Knie weh.', arabic: 'الركبة تؤلم اللاعب.' },
      { german: 'Mir tut die Schulter weh.', arabic: 'كتفي يؤلمني.' },
      { german: 'Tun euch die Füße weh?', arabic: 'هل تؤلمكم أقدامكم؟' },
      { german: 'Ihm tut der Rücken weh.', arabic: 'ظهره يؤلمه.' },
      { german: 'Ich gehe zum Arzt, weil mein Kopf mir wehtut.', arabic: 'أذهب إلى الطبيب لأن رأسي يؤلمني.' },
      { german: 'Ich sage: Mir tut der Rücken weh.', arabic: 'أقول: ظهري يؤلمني.' },
      { german: 'Mir tut der Arm mit der Tasche weh.', arabic: 'ذراعي يؤلمني مع الحقيبة.' },
      { german: 'Mir tut der Fuß nach dem Lauf weh.', arabic: 'قدمي تؤلمني بعد الجري.' },
      { german: 'Mir tun die Augen bei dem Licht weh.', arabic: 'عيناي تؤلمانني عند الضوء.' },
      { german: 'Dir tut der Kopf weh.', arabic: 'رأسك يؤلمك.' },
      { german: 'Ihm tut der Zahn weh.', arabic: 'السن يؤلمه.' },
      { german: 'Ihr tut der Hals weh.', arabic: 'الحلق يؤلمها.' },
      { german: 'Uns tun die Beine weh.', arabic: 'ساقانا تؤلماننا.' },
      { german: 'Euch tut der Rücken weh.', arabic: 'ظهركم يؤلمكم.' },
      { german: 'Ihnen tut der Fuß weh.', arabic: 'القدم تؤلمهم.' },
      { german: 'Ihnen tut der Arm weh.', arabic: 'الذراع يؤلمكم.' },
      { german: 'Mir tut der Bauch weh.', arabic: 'بطني يؤلمني.' },
      { german: 'Dir tut das Knie weh.', arabic: 'الركبة تؤلمك.' },
      { german: 'Ihm tut die Schulter weh.', arabic: 'كتفه يؤلمه.' }
    ]
  },

  // --- 07/11 (الأفعال 26 إلى 30) ---
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'gehorchen',
    arabic: 'يطيع',
    sentences: [
      { german: 'Der Hund gehorcht seinem Besitzer.', arabic: 'الكلب يطيع صاحبه.' },
      { german: 'Das Kind gehorcht seinen Eltern.', arabic: 'الطفل يطيع والديه.' },
      { german: 'Der Apfel liegt auf dem Tisch neben der Banane.', arabic: 'التفاحة تقع على الطاولة بجانب الموزة.' },
      { german: 'Gehorcht der Hund dir?', arabic: 'هل يطيعك الكلب؟' },
      { german: 'Sie gehorcht dem Lehrer.', arabic: 'هي تطيع المعلم.' },
      { german: 'Er gehorcht den Regeln.', arabic: 'هو يطيع القواعد.' },
      { german: 'Ich gehorche meinem Chef.', arabic: 'أطيع مديري.' },
      { german: 'Gehorcht ihr dem Kapitän?', arabic: 'هل تطيعون القبطان؟' },
      { german: 'Das Pferd gehorcht dem Reiter.', arabic: 'الحصان يطيع الفارس.' },
      { german: 'Gehorcht das Kind der Mutter?', arabic: 'هل يطيع الطفل الأم؟' },
      { german: 'Wir gehorchen den Gesetzen.', arabic: 'نحن نطيع القوانين.' },
      { german: 'Sie gehorcht ihrem Vater.', arabic: 'هي تطيع والدها.' },
      { german: 'Gehorchst du dem Trainer?', arabic: 'هل تطيع المدرب؟' },
      { german: 'Die Schüler gehorchen dem Lehrer.', arabic: 'التلاميذ يطيعون المعلم.' },
      { german: 'Er gehorcht ihr.', arabic: 'هو يطيعها.' },
      { german: 'Ich gehorche den Regeln mit Respekt.', arabic: 'أطيع القواعد باحترام.' },
      { german: 'Ich gehorche dem Trainer mit Freude.', arabic: 'أطيع المدرب بسرور.' },
      { german: 'Ich gehorche meinen Eltern.', arabic: 'أطيع والديّ.' },
      { german: 'Ich gehorche dem Lehrer im Unterricht.', arabic: 'أطيع المعلم في الدرس.' },
      { german: 'Ich gehorche dem Gesetz.', arabic: 'أطيع القانون.' },
      { german: 'Du gehorchst dem Lehrer.', arabic: 'أنت تطيع المعلم.' },
      { german: 'Er gehorcht dem Chef.', arabic: 'هو يطيع المدير.' },
      { german: 'Sie gehorcht den Eltern.', arabic: 'هي تطيع الوالدين.' },
      { german: 'Wir gehorchen den Regeln.', arabic: 'نحن نطيع القواعد.' },
      { german: 'Gehorcht ihr dem Trainer?', arabic: 'هل تطيعون المدرب؟' },
      { german: 'Sie gehorchen dem Kapitän.', arabic: 'هم يطيعون القبطان.' },
      { german: 'Gehorchen Sie den Regeln?', arabic: 'هل تطيعون القواعد؟' },
      { german: 'Er gehorcht ihnen.', arabic: 'هو يطيعهم.' },
      { german: 'Du gehorchst dem Vater.', arabic: 'أنت تطيع الأب.' },
      { german: 'Sie gehorcht der Mutter.', arabic: 'هي تطيع الأم.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'winken',
    arabic: 'يلوّح',
    sentences: [
      { german: 'Das Mädchen winkt seiner Freundin.', arabic: 'الفتاة تلوّح لصديقتها.' },
      { german: 'Ich winke meinem Freund zum Abschied.', arabic: 'ألوّح لصديقي للوداع.' },
      { german: 'Der Apfel liegt unter dem Stift und der Banane.', arabic: 'التفاحة تقع تحت القلم والموزة.' },
      { german: 'Winkst du mir?', arabic: 'هل تلوّح لي؟' },
      { german: 'Er winkt den Kindern.', arabic: 'هو يلوّح للأطفال.' },
      { german: 'Sie winkt uns vom Fenster.', arabic: 'هي تلوّح لنا من النافذة.' },
      { german: 'Winkt ihr den Gästen?', arabic: 'هل تلوّحون للضيوف؟' },
      { german: 'Sie winkt dem Fahrer.', arabic: 'هي تلوّح للسائق.' },
      { german: 'Winkt er dir zu?', arabic: 'هل يلوّح لك؟' },
      { german: 'Wir winken den Freunden.', arabic: 'نحن نلوّح للأصدقاء.' },
      { german: 'Das Kind winkt der Mutter.', arabic: 'الطفل يلوّح للأم.' },
      { german: 'Winkst du dem Nachbarn?', arabic: 'هل تلوّح للجار؟' },
      { german: 'Sie winkt ihrem Bruder.', arabic: 'هي تلوّح لأخيها.' },
      { german: 'Er winkt uns.', arabic: 'هو يلوّح لنا.' },
      { german: 'Die Gäste winken dem Gastgeber.', arabic: 'الضيوف يلوّحون للمضيف.' },
      { german: 'Ich winke dir mit der Hand.', arabic: 'ألوّح لك بيدي.' },
      { german: 'Ich winke dem Freund mit einem Lächeln.', arabic: 'ألوّح للصديق بابتسامة.' },
      { german: 'Ich winke den Kindern.', arabic: 'ألوّح للأطفال.' },
      { german: 'Ich winke meiner Schwester aus dem Zug.', arabic: 'ألوّح لأختي من القطار.' },
      { german: 'Ich winke dem Nachbarn nach dem Gespräch.', arabic: 'ألوّح للجار بعد الحديث.' },
      { german: 'Du winkst mir vom Fenster.', arabic: 'أنت تلوّح لي من النافذة.' },
      { german: 'Er winkt ihr zum Abschied.', arabic: 'هو يلوّح لها للوداع.' },
      { german: 'Sie winkt ihm.', arabic: 'هي تلوّح له.' },
      { german: 'Wir winken euch zu.', arabic: 'نحن نلوّح لكم.' },
      { german: 'Winkt ihr den Freunden?', arabic: 'هل تلوّحون للأصدقاء؟' },
      { german: 'Sie winken uns.', arabic: 'هم يلوّحون لنا.' },
      { german: 'Winken Sie den Gästen?', arabic: 'هل تلوّحون للضيوف؟' },
      { german: 'Er winkt ihnen.', arabic: 'هو يلوّح لهم.' },
      { german: 'Du winkst dem Kind.', arabic: 'أنت تلوّح للطفل.' },
      { german: 'Sie winkt der Mutter.', arabic: 'هي تلوّح للأم.' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'applaudieren',
    arabic: 'يصفّق لـ',
    sentences: [
      { german: 'Das Publikum applaudiert den Musikern.', arabic: 'الجمهور يصفّق للموسيقيين.' },
      { german: 'Wir applaudieren dem Künstler.', arabic: 'نحن نصفّق للفنان.' },
      { german: 'Der Apfel liegt neben der Banane auf dem Tisch.', arabic: 'التفاحة تقع بجانب الموزة على الطاولة.' },
      { german: 'Applaudierst du dem Gewinner?', arabic: 'هل تصفّق للفائز؟' },
      { german: 'Sie applaudiert den Kindern.', arabic: 'هي تصفّق للأطفال.' },
      { german: 'Er applaudiert der Mannschaft.', arabic: 'هو يصفّق للفريق.' },
      { german: 'Ich applaudiere dir.', arabic: 'أصفّق لك.' },
      { german: 'Applaudierst du den Musikern?', arabic: 'هل تصفّق للموسيقيين؟' },
      { german: 'Sie applaudieren uns.', arabic: 'هم يصفّقون لنا.' },
      { german: 'Die Gäste applaudieren dem Sänger.', arabic: 'الضيوف يصفّقون للمغني.' },
      { german: 'Applaudierst du der Schauspielerin?', arabic: 'هل تصفّق للممثلة؟' },
      { german: 'Wir applaudieren den Sportlern.', arabic: 'نحن نصفّق للرياضيين.' },
      { german: 'Er applaudiert ihr.', arabic: 'هو يصفّق لها.' },
      { german: 'Applaudieren Sie dem Redner?', arabic: 'هل تصفّقون للمتحدث؟' },
      { german: 'Die Zuschauer applaudieren dem Team.', arabic: 'المشاهدون يصفّقون للفريق.' },
      { german: 'Ich applaudiere dem Künstler mit Begeisterung.', arabic: 'أصفّق للفنان بحماس.' },
      { german: 'Ich applaudiere den Musikern mit Freude.', arabic: 'أصفّق للموسيقيين بسرور.' },
      { german: 'Ich applaudiere dem Gewinner.', arabic: 'أصفّق للفائز.' },
      { german: 'Ich applaudiere dem Redner nach dem Vortrag.', arabic: 'أصفّق للمتحدث بعد المحاضرة.' },
      { german: 'Ich applaudiere dem Team bei dem Spiel.', arabic: 'أصفّق للفريق في المباراة.' },
      { german: 'Du applaudierst dem Sänger.', arabic: 'أنت تصفّق للمغني.' },
      { german: 'Er applaudiert ihr.', arabic: 'هو يصفّق لها.' },
      { german: 'Sie applaudiert ihm.', arabic: 'هي تصفّق له.' },
      { german: 'Wir applaudieren euch.', arabic: 'نحن نصفّق لكم.' },
      { german: 'Applaudiert ihr den Musikern?', arabic: 'هل تصفّقون للموسيقيين؟' },
      { german: 'Sie applaudieren mir.', arabic: 'هم يصفّقون لي.' },
      { german: 'Applaudieren Sie dem Künstler?', arabic: 'هل تصفّقون للفنان؟' },
      { german: 'Er applaudiert ihnen.', arabic: 'هو يصفّق لهم.' },
      { german: 'Du applaudierst dem Team.', arabic: 'أنت تصفّق للفريق.' },
      { german: 'Sie applaudiert der Mannschaft.', arabic: 'هي تصفّق للفريق.' }
    ]
  },
  {
    id: 29,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'beistehen',
    arabic: 'يساند',
    sentences: [
      { german: 'Ich stehe dir in schwierigen Zeiten bei.', arabic: 'أساندك في الأوقات الصعبة.' },
      { german: 'Sie steht ihrer Freundin bei.', arabic: 'هي تساند صديقتها.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Stehst du deinem Bruder bei?', arabic: 'هل تساند أخاك؟' },
      { german: 'Er steht uns immer bei.', arabic: 'هو يساندنا دائمًا.' },
      { german: 'Wir stehen den Kollegen bei.', arabic: 'نحن نساند الزملاء.' },
      { german: 'Steht ihr mir bei?', arabic: 'هل تساندونني؟' },
      { german: 'Ich stehe meinem Freund bei.', arabic: 'أساند صديقي.' },
      { german: 'Sie steht ihm bei.', arabic: 'هي تسانده.' },
      { german: 'Die Eltern stehen den Kindern bei.', arabic: 'الوالدان يساندان الأطفال.' },
      { german: 'Stehst du deiner Schwester bei?', arabic: 'هل تساند أختك؟' },
      { german: 'Wir stehen der Familie bei.', arabic: 'نحن نساند العائلة.' },
      { german: 'Er steht seinem Vater bei.', arabic: 'هو يساند والده.' },
      { german: 'Ich stehe euch bei.', arabic: 'أساندكم.' },
      { german: 'Sie steht uns bei.', arabic: 'هي تساندنا.' },
      { german: 'Ich stehe dem Freund mit aller Kraft bei.', arabic: 'أساند الصديق بكل قوة.' },
      { german: 'Ich stehe dir mit Rat und Tat bei.', arabic: 'أساندك بالرأي والعمل.' },
      { german: 'Ich stehe meiner Schwester bei.', arabic: 'أساند أختي.' },
      { german: 'Ich stehe den Kollegen bei dem Projekt bei.', arabic: 'أساند الزملاء في المشروع.' },
      { german: 'Ich stehe der Familie nach dem Problem bei.', arabic: 'أساند العائلة بعد المشكلة.' },
      { german: 'Du stehst mir immer bei.', arabic: 'أنت تساندني دائمًا.' },
      { german: 'Er steht ihr bei.', arabic: 'هو يساندها.' },
      { german: 'Sie steht ihm bei.', arabic: 'هي تسانده.' },
      { german: 'Wir stehen euch bei.', arabic: 'نحن نساندكم.' },
      { german: 'Steht ihr dem Freund bei?', arabic: 'هل تساندون الصديق؟' },
      { german: 'Sie stehen uns bei.', arabic: 'هم يساندوننا.' },
      { german: 'Stehen Sie dem Team bei?', arabic: 'هل تساندون الفريق؟' },
      { german: 'Er steht ihnen bei.', arabic: 'هو يساندهم.' },
      { german: 'Du stehst deinem Bruder bei.', arabic: 'أنت تساند أخاك.' },
      { german: 'Sie steht der Freundin bei.', arabic: 'هي تساند الصديقة.' }
    ]
  },
  {
    id: 30,
    categoryNum: 2,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 05/11 إلى 07/11',
    german: 'assistieren',
    arabic: 'يعاون',
    sentences: [
      { german: 'Die Krankenschwester assistiert dem Arzt.', arabic: 'الممرضة تساعد الطبيب.' },
      { german: 'Er assistiert dem Chef bei der Präsentation.', arabic: 'هو يعاون المدير في العرض.' },
      { german: 'Der Apfel liegt auf dem Tisch neben der Banane.', arabic: 'التفاحة تقع على الطاولة بجانب الموزة.' },
      { german: 'Assistierst du dem Techniker?', arabic: 'هل تساعد الفني؟' },
      { german: 'Sie assistiert der Ärztin.', arabic: 'هي تساعد الطبيبة.' },
      { german: 'Wir assistieren dem Leiter.', arabic: 'نحن نعاون المسؤول.' },
      { german: 'Der Praktikant assistiert dem Ingenieur.', arabic: 'المتدرب يساعد المهندس.' },
      { german: 'Ich assistiere meiner Kollegin.', arabic: 'أساعد زميلتي.' },
      { german: 'Sie assistiert ihm.', arabic: 'هي تساعده.' },
      { german: 'Assistiert ihr dem Meister?', arabic: 'هل تساعدون المعلم الحرفي؟' },
      { german: 'Er assistiert der Direktorin.', arabic: 'هو يعاون المديرة.' },
      { german: 'Wir assistieren den Gästen.', arabic: 'نحن نعاون الضيوف.' },
      { german: 'Assistierst du mir heute?', arabic: 'هل تساعدني اليوم؟' },
      { german: 'Sie assistiert dem Team.', arabic: 'هي تساعد الفريق.' },
      { german: 'Ich assistiere dem Professor.', arabic: 'أساعد الأستاذ.' },
      { german: 'Ich assistiere dem Arzt mit dem Gerät.', arabic: 'أعاون الطبيب بالجهاز.' },
      { german: 'Ich assistiere dem Leiter mit Freude.', arabic: 'أعاون المسؤول بسرور.' },
      { german: 'Ich assistiere dem Ingenieur.', arabic: 'أعاون المهندس.' },
      { german: 'Ich assistiere dem Chef bei der Arbeit.', arabic: 'أعاون المدير في العمل.' },
      { german: 'Ich assistiere dem Team nach der Pause.', arabic: 'أعاون الفريق بعد الاستراحة.' },
      { german: 'Du assistierst dem Arzt.', arabic: 'أنت تعاون الطبيب.' },
      { german: 'Er assistiert ihr.', arabic: 'هو يعاونها.' },
      { german: 'Sie assistiert ihm.', arabic: 'هي تعاونه.' },
      { german: 'Wir assistieren euch.', arabic: 'نحن نعاونكم.' },
      { german: 'Assistiert ihr dem Team?', arabic: 'هل تعاونون الفريق؟' },
      { german: 'Sie assistieren uns.', arabic: 'هم يعاونوننا.' },
      { german: 'Assistieren Sie dem Leiter?', arabic: 'هل تعاونون المسؤول؟' },
      { german: 'Er assistiert ihnen.', arabic: 'هو يعاونهم.' },
      { german: 'Du assistierst dem Techniker.', arabic: 'أنت تعاون الفني.' },
      { german: 'Sie assistiert der Ärztin.', arabic: 'هي تعاون الطبيبة.' }
    ]
  },

  // --- 08/11 (الأفعال 31 إلى 35) ---
  {
    id: 31,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'entkommen',
    arabic: 'يفلت من',
    sentences: [
      { german: 'Der Dieb entkommt der Polizei.', arabic: 'اللص يفلت من الشرطة.' },
      { german: 'Das Tier entkommt dem Jäger.', arabic: 'الحيوان يفلت من الصياد.' },
      { german: 'Der Apfel liegt unter dem Stift und der Banane.', arabic: 'التفاحة تقع تحت القلم والموزة.' },
      { german: 'Entkommt er der Gefahr?', arabic: 'هل ينجو من الخطر؟' },
      { german: 'Sie entkommt dem Sturm.', arabic: 'هي تنجو من العاصفة.' },
      { german: 'Wir entkommen dem Regen.', arabic: 'نحن نفلت من المطر.' },
      { german: 'Entkommt der Vogel der Katze?', arabic: 'هل يفلت الطائر من القطة؟' },
      { german: 'Er entkommt dem Problem.', arabic: 'هو ينجو من المشكلة.' },
      { german: 'Das Auto entkommt dem Stau.', arabic: 'السيارة تفلت من الزحام.' },
      { german: 'Entkommen sie dem Feuer?', arabic: 'هل ينجون من النار؟' },
      { german: 'Die Maus entkommt der Katze.', arabic: 'الفأرة تفلت من القطة.' },
      { german: 'Er entkommt der Kontrolle.', arabic: 'هو يفلت من التفتيش.' },
      { german: 'Wir entkommen der Hitze.', arabic: 'نحن نفلت من الحرارة.' },
      { german: 'Entkommt das Schiff dem Sturm?', arabic: 'هل تنجو السفينة من العاصفة؟' },
      { german: 'Sie entkommt dem Lärm.', arabic: 'هي تفلت من الضجيج.' },
      { german: 'Ich gehe schnell und entkomme dem Regen.', arabic: 'أمشي بسرعة وأفلت من المطر.' },
      { german: 'Ich fahre früh und entkomme dem Stau.', arabic: 'أسير مبكرًا وأفلت من الزحام.' },
      { german: 'Ich entkomme dem Lärm mit dem Kopfhörer.', arabic: 'أفلت من الضجيج بالسماعة.' },
      { german: 'Ich entkomme der Hitze mit einem Schirm.', arabic: 'أفلت من الحرارة بمظلة.' },
      { german: 'Ich entkomme dem Problem nach dem Plan.', arabic: 'أنجو من المشكلة بعد الخطة.' },
      { german: 'Du entkommst dem Stau.', arabic: 'أنت تفلت من الزحام.' },
      { german: 'Er entkommt der Gefahr.', arabic: 'هو ينجو من الخطر.' },
      { german: 'Sie entkommt dem Regen.', arabic: 'هي تفلت من المطر.' },
      { german: 'Wir entkommen dem Sturm.', arabic: 'نحن ننجو من العاصفة.' },
      { german: 'Entkommt ihr dem Lärm?', arabic: 'هل تفلتون من الضجيج؟' },
      { german: 'Sie entkommen der Hitze.', arabic: 'هم يفلتون من الحرارة.' },
      { german: 'Entkommen Sie dem Stau?', arabic: 'هل تفلتون من الزحام؟' },
      { german: 'Er entkommt dem Problem.', arabic: 'هو ينجو من المشكلة.' },
      { german: 'Du entkommst dem Lärm.', arabic: 'أنت تفلت من الضجيج.' },
      { german: 'Sie entkommt der Gefahr.', arabic: 'هي تنجو من الخطر.' }
    ]
  },
  {
    id: 32,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'entgehen',
    arabic: 'يفوت',
    sentences: [
      { german: 'Dieses Detail ist mir entgangen.', arabic: 'فاتتني هذه التفاصيل.' },
      { german: 'Das ist deinem Freund entgangen.', arabic: 'هذا فات صديقك.' },
      { german: 'Der Apfel liegt neben der Banane auf dem Tisch.', arabic: 'التفاحة تقع بجانب الموزة على الطاولة.' },
      { german: 'Ist dir der Fehler entgangen?', arabic: 'هل فاتك الخطأ؟' },
      { german: 'Ihr ist die Nachricht entgangen.', arabic: 'فاتها الخبر.' },
      { german: 'Uns ist das Wort entgangen.', arabic: 'فاتتنا الكلمة.' },
      { german: 'Dem Lehrer ist nichts entgangen.', arabic: 'لم يفت المعلم شيء.' },
      { german: 'Mir ist der Termin entgangen.', arabic: 'فاتني الموعد.' },
      { german: 'Ihm ist die Frage entgangen.', arabic: 'فاته السؤال.' },
      { german: 'Ist euch das Ereignis entgangen?', arabic: 'هل فاتكم الحدث؟' },
      { german: 'Meiner Schwester ist der Film entgangen.', arabic: 'فات أختي الفيلم.' },
      { german: 'Uns ist kein Detail entgangen.', arabic: 'لم يفتنا أي تفصيل.' },
      { german: 'Ist dir der Name entgangen?', arabic: 'هل فاتك الاسم؟' },
      { german: 'Der Gastgeberin ist nichts entgangen.', arabic: 'لم يفت المضيفة شيء.' },
      { german: 'Mir ist die Einladung entgangen.', arabic: 'فاتتني الدعوة.' },
      { german: 'Ich sage: Mir ist kein Wort entgangen.', arabic: 'أقول: لم تفتني أي كلمة.' },
      { german: 'Ich merke, dass mir das Detail entgangen ist.', arabic: 'ألاحظ أن التفصيل قد فاتني.' },
      { german: 'Mir ist die Nachricht mit dem Termin entgangen.', arabic: 'فاتني الخبر مع الموعد.' },
      { german: 'Mir ist der Satz mit dem Wort entgangen.', arabic: 'فاتتني الجملة مع الكلمة.' },
      { german: 'Mir ist der Beginn nach der Pause entgangen.', arabic: 'فاتتني البداية بعد الاستراحة.' },
      { german: 'Dir ist der Termin entgangen.', arabic: 'فاتك الموعد.' },
      { german: 'Ihm ist der Fehler entgangen.', arabic: 'فاته الخطأ.' },
      { german: 'Ihr ist die Frage entgangen.', arabic: 'فاتها السؤال.' },
      { german: 'Uns ist der Name entgangen.', arabic: 'فاتنا الاسم.' },
      { german: 'Euch ist das Wort entgangen.', arabic: 'فاتتكم الكلمة.' },
      { german: 'Ihnen ist die Nachricht entgangen.', arabic: 'فاتهم الخبر.' },
      { german: 'Ihnen ist kein Detail entgangen.', arabic: 'لم يفتكم أي تفصيل.' },
      { german: 'Mir ist das Ereignis entgangen.', arabic: 'فاتني الحدث.' },
      { german: 'Dir ist die Einladung entgangen.', arabic: 'فاتتك الدعوة.' },
      { german: 'Ihm ist der Beginn entgangen.', arabic: 'فاتته البداية.' }
    ]
  },
  {
    id: 33,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'ausweichen',
    arabic: 'يتفادى',
    sentences: [
      { german: 'Der Fahrer weicht dem Hindernis aus.', arabic: 'السائق يتفادى العائق.' },
      { german: 'Ich weiche der Frage aus.', arabic: 'أتفادى السؤال.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Weichst du dem Problem aus?', arabic: 'هل تتفادى المشكلة؟' },
      { german: 'Sie weicht dem Wagen aus.', arabic: 'هي تتفادى العربة.' },
      { german: 'Wir weichen dem Regen aus.', arabic: 'نحن نتفادى المطر.' },
      { german: 'Der Radfahrer weicht dem Loch aus.', arabic: 'راكب الدراجة يتفادى الحفرة.' },
      { german: 'Weicht ihr der Diskussion aus?', arabic: 'هل تتفادون النقاش؟' },
      { german: 'Sie weicht mir aus.', arabic: 'هي تتفاداني.' },
      { german: 'Er weicht dem Ball aus.', arabic: 'هو يتفادى الكرة.' },
      { german: 'Weichst du den Fragen aus?', arabic: 'هل تتفادى الأسئلة؟' },
      { german: 'Wir weichen dem Stau aus.', arabic: 'نحن نتفادى الازدحام.' },
      { german: 'Der Läufer weicht dem Gegner aus.', arabic: 'العداء يتفادى الخصم.' },
      { german: 'Sie weicht dem Streit aus.', arabic: 'هي تتفادى الجدال.' },
      { german: 'Ich weiche ihm aus.', arabic: 'أتفاداه.' },
      { german: 'Ich weiche dem Streit mit Ruhe aus.', arabic: 'أتفادى الجدال بهدوء.' },
      { german: 'Ich weiche dem Problem mit dem Plan aus.', arabic: 'أتفادى المشكلة بالخطة.' },
      { german: 'Ich weiche dem Stau aus.', arabic: 'أتفادى الازدحام.' },
      { german: 'Ich weiche den Fragen nach dem Vortrag aus.', arabic: 'أتفادى الأسئلة بعد المحاضرة.' },
      { german: 'Ich weiche dem Regen unter dem Dach aus.', arabic: 'أتفادى المطر تحت السقف.' },
      { german: 'Du weichst dem Problem aus.', arabic: 'أنت تتفادى المشكلة.' },
      { german: 'Er weicht dem Hindernis aus.', arabic: 'هو يتفادى العائق.' },
      { german: 'Sie weicht dem Streit aus.', arabic: 'هي تتفادى الجدال.' },
      { german: 'Wir weichen dem Stau aus.', arabic: 'نحن نتفادى الازدحام.' },
      { german: 'Weicht ihr den Fragen aus?', arabic: 'هل تتفادون الأسئلة؟' },
      { german: 'Sie weichen dem Regen aus.', arabic: 'هم يتفادون المطر.' },
      { german: 'Weichen Sie dem Problem aus?', arabic: 'هل تتفادون المشكلة؟' },
      { german: 'Er weicht mir aus.', arabic: 'هو يتفاداني.' },
      { german: 'Du weichst dem Ball aus.', arabic: 'أنت تتفادى الكرة.' },
      { german: 'Sie weicht dem Gegner aus.', arabic: 'هي تتفادى الخصم.' }
    ]
  },
  {
    id: 34,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'widerstehen',
    arabic: 'يقاوم',
    sentences: [
      { german: 'Sie widersteht der Versuchung.', arabic: 'هي تقاوم الإغراء.' },
      { german: 'Ich kann dem Kuchen nicht widerstehen.', arabic: 'لا أستطيع مقاومة الكعكة.' },
      { german: 'Der Apfel liegt auf dem Tisch neben dem Stift.', arabic: 'التفاحة تقع على الطاولة بجانب القلم.' },
      { german: 'Widerstehst du dem Angebot?', arabic: 'هل تقاوم العرض؟' },
      { german: 'Er widersteht dem Druck.', arabic: 'هو يقاوم الضغط.' },
      { german: 'Wir widerstehen dem Lärm.', arabic: 'نحن نقاوم الضجيج.' },
      { german: 'Das Kind widersteht der Süßigkeit.', arabic: 'الطفل يقاوم الحلوى.' },
      { german: 'Widersteht ihr dem Wunsch?', arabic: 'هل تقاومون الرغبة؟' },
      { german: 'Er widersteht ihr.', arabic: 'هو يقاومها.' },
      { german: 'Sie widersteht dem Schlaf.', arabic: 'هي تقاوم النوم.' },
      { german: 'Widerstehst du der Einladung?', arabic: 'هل تقاوم الدعوة؟' },
      { german: 'Wir widerstehen dem Stress.', arabic: 'نحن نقاوم التوتر.' },
      { german: 'Der Baum widersteht dem Wind.', arabic: 'الشجرة تقاوم الرياح.' },
      { german: 'Ich widerstehe dem Kauf.', arabic: 'أقاوم الشراء.' },
      { german: 'Sie widerstehen dem Druck.', arabic: 'هم يقاومون الضغط.' },
      { german: 'Ich widerstehe der Versuchung mit Geduld.', arabic: 'أقاوم الإغراء بصبر.' },
      { german: 'Ich widerstehe dem Stress mit Ruhe.', arabic: 'أقاوم التوتر بهدوء.' },
      { german: 'Ich widerstehe dem Angebot.', arabic: 'أقاوم العرض.' },
      { german: 'Ich widerstehe dem Schlaf bei der Arbeit.', arabic: 'أقاوم النوم أثناء العمل.' },
      { german: 'Ich widerstehe dem Druck nach dem Gespräch.', arabic: 'أقاوم الضغط بعد الحديث.' },
      { german: 'Du widerstehst dem Druck.', arabic: 'أنت تقاوم الضغط.' },
      { german: 'Er widersteht der Versuchung.', arabic: 'هو يقاوم الإغراء.' },
      { german: 'Sie widersteht dem Stress.', arabic: 'هي تقاوم التوتر.' },
      { german: 'Wir widerstehen dem Angebot.', arabic: 'نحن نقاوم العرض.' },
      { german: 'Widersteht ihr dem Lärm?', arabic: 'هل تقاومون الضجيج؟' },
      { german: 'Sie widerstehen dem Schlaf.', arabic: 'هم يقاومون النوم.' },
      { german: 'Widerstehen Sie dem Druck?', arabic: 'هل تقاومون الضغط؟' },
      { german: 'Er widersteht ihr.', arabic: 'هو يقاومها.' },
      { german: 'Du widerstehst der Einladung.', arabic: 'أنت تقاوم الدعوة.' },
      { german: 'Sie widersteht dem Wind.', arabic: 'هي تقاوم الرياح.' }
    ]
  },
  {
    id: 35,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'standhalten',
    arabic: 'يصمد أمام',
    sentences: [
      { german: 'Das Gebäude hält dem Sturm stand.', arabic: 'المبنى يصمد أمام العاصفة.' },
      { german: 'Die Brücke hält dem Gewicht stand.', arabic: 'الجسر يصمد أمام الوزن.' },
      { german: 'Der Apfel liegt unter dem Stift und der Banane.', arabic: 'التفاحة تقع تحت القلم والموزة.' },
      { german: 'Hält das Material der Hitze stand?', arabic: 'هل تصمد المادة أمام الحرارة؟' },
      { german: 'Der Plan hält der Kritik stand.', arabic: 'الخطة تصمد أمام النقد.' },
      { german: 'Wir halten dem Druck stand.', arabic: 'نحن نصمد أمام الضغط.' },
      { german: 'Das Team hält den Schwierigkeiten stand.', arabic: 'الفريق يصمد أمام الصعوبات.' },
      { german: 'Hält der Schuh dem Regen stand?', arabic: 'هل يصمد الحذاء أمام المطر؟' },
      { german: 'Die Mauer hält dem Wasser stand.', arabic: 'الجدار يصمد أمام الماء.' },
      { german: 'Hält die Tür dem Wind stand?', arabic: 'هل يصمد الباب أمام الرياح؟' },
      { german: 'Das Gerät hält der Kälte stand.', arabic: 'الجهاز يصمد أمام البرد.' },
      { german: 'Sie halten den Herausforderungen stand.', arabic: 'هم يصمدون أمام التحديات.' },
      { german: 'Der Stoff hält der Wäsche stand.', arabic: 'القماش يصمد أمام الغسيل.' },
      { german: 'Hält das Dach dem Schnee stand?', arabic: 'هل يصمد السقف أمام الثلج؟' },
      { german: 'Wir halten der Belastung stand.', arabic: 'نحن نصمد أمام الحمل.' },
      { german: 'Ich halte dem Druck mit Ruhe stand.', arabic: 'أصمد أمام الضغط بهدوء.' },
      { german: 'Ich halte den Schwierigkeiten mit dem Team stand.', arabic: 'أصمد أمام الصعوبات مع الفريق.' },
      { german: 'Ich halte dem Wind stand.', arabic: 'أصمد أمام الرياح.' },
      { german: 'Ich halte der Kritik bei dem Projekt stand.', arabic: 'أصمد أمام النقد في المشروع.' },
      { german: 'Ich halte der Belastung nach dem Training stand.', arabic: 'أصمد أمام الحمل بعد التدريب.' },
      { german: 'Du hältst dem Sturm stand.', arabic: 'أنت تصمد أمام العاصفة.' },
      { german: 'Er hält dem Druck stand.', arabic: 'هو يصمد أمام الضغط.' },
      { german: 'Sie hält der Hitze stand.', arabic: 'هي تصمد أمام الحرارة.' },
      { german: 'Wir halten der Kritik stand.', arabic: 'نحن نصمد أمام النقد.' },
      { german: 'Haltet ihr dem Wind stand?', arabic: 'هل تصمدون أمام الرياح؟' },
      { german: 'Sie halten der Belastung stand.', arabic: 'هم يصمدون أمام الحمل.' },
      { german: 'Halten Sie dem Sturm stand?', arabic: 'هل تصمدون أمام العاصفة؟' },
      { german: 'Er hält den Schwierigkeiten stand.', arabic: 'هو يصمد أمام الصعوبات.' },
      { german: 'Du hältst der Kälte stand.', arabic: 'أنت تصمد أمام البرد.' },
      { german: 'Sie hält dem Wasser stand.', arabic: 'هي تصمد أمام الماء.' }
    ]
  },

  // --- 09/11 (الأفعال 36 إلى 40) ---
  {
    id: 36,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'auffallen',
    arabic: 'يلفت الانتباه',
    sentences: [
      { german: 'Dein Fehler ist mir sofort aufgefallen.', arabic: 'لاحظت خطأك على الفور.' },
      { german: 'Der Apfel fällt mir auf dem Tisch auf.', arabic: 'التفاحة تلفت انتباهي على الطاولة.' },
      { german: 'Der Apfel liegt neben der Banane auf dem Tisch.', arabic: 'التفاحة تقع بجانب الموزة على الطاولة.' },
      { german: 'Fällt dir das neue Wort auf?', arabic: 'هل تلفت انتباهك الكلمة الجديدة؟' },
      { german: 'Ihr fällt der Unterschied auf.', arabic: 'يلفت انتباهها الاختلاف.' },
      { german: 'Uns fällt die Farbe auf.', arabic: 'يلفت انتباهنا اللون.' },
      { german: 'Dem Lehrer fällt die Ruhe auf.', arabic: 'يلفت انتباه المعلم الهدوء.' },
      { german: 'Mir fällt das Bild sofort auf.', arabic: 'تلفت الصورة انتباهي فورًا.' },
      { german: 'Ihm fällt der Gast auf.', arabic: 'يلفت انتباهه الضيف.' },
      { german: 'Fällt euch der Lärm auf?', arabic: 'هل يلفت انتباهكم الضجيج؟' },
      { german: 'Meinem Bruder fällt die Änderung auf.', arabic: 'يلفت انتباه أخي التغيير.' },
      { german: 'Ihr fällt die Freundlichkeit auf.', arabic: 'يلفت انتباهها اللطف.' },
      { german: 'Mir fällt der Satz auf.', arabic: 'تلفت الجملة انتباهي.' },
      { german: 'Dem Arzt fällt das Symptom auf.', arabic: 'يلفت انتباه الطبيب العَرَض.' },
      { german: 'Uns fällt die Qualität auf.', arabic: 'تلفت انتباهنا الجودة.' },
      { german: 'Ich lese den Text, und das Wort fällt mir auf.', arabic: 'أقرأ النص، والكلمة تلفت انتباهي.' },
      { german: 'Ich sehe das Bild, und es fällt mir mit der Farbe auf.', arabic: 'أرى الصورة، وتلفت انتباهي مع اللون.' },
      { german: 'Mir fällt der Fehler mit dem Artikel auf.', arabic: 'يلفت انتباهي الخطأ مع الأداة.' },
      { german: 'Mir fällt das Detail bei dem Lesen auf.', arabic: 'يلفت انتباهي التفصيل أثناء القراءة.' },
      { german: 'Mir fällt die Änderung nach dem Update auf.', arabic: 'يلفت انتباهي التغيير بعد التحديث.' },
      { german: 'Dir fällt das neue Wort auf.', arabic: 'تلفت انتباهك الكلمة الجديدة.' },
      { german: 'Ihm fällt der Unterschied auf.', arabic: 'يلفت انتباهه الاختلاف.' },
      { german: 'Ihr fällt die Farbe auf.', arabic: 'يلفت انتباهها اللون.' },
      { german: 'Uns fällt der Lärm auf.', arabic: 'يلفت انتباهنا الضجيج.' },
      { german: 'Euch fällt die Änderung auf.', arabic: 'يلفت انتباهكم التغيير.' },
      { german: 'Ihnen fällt das Bild auf.', arabic: 'تلفت انتباههم الصورة.' },
      { german: 'Ihnen fällt die Qualität auf.', arabic: 'تلفت انتباهكم الجودة.' },
      { german: 'Mir fällt der Satz auf.', arabic: 'تلفت الجملة انتباهي.' },
      { german: 'Dir fällt das Detail auf.', arabic: 'يلفت انتباهك التفصيل.' },
      { german: 'Ihm fällt der Gast auf.', arabic: 'يلفت انتباهه الضيف.' }
    ]
  },
  {
    id: 37,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'einfallen',
    arabic: 'يخطر على البال',
    sentences: [
      { german: 'Meinem Bruder fällt eine gute Idee ein.', arabic: 'تخطر على بال أخي فكرة جيدة.' },
      { german: 'Mir fällt der Name gerade nicht ein.', arabic: 'لا يخطر على بالي الاسم الآن.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Fällt dir eine Lösung ein?', arabic: 'هل يخطر على بالك حل؟' },
      { german: 'Ihr fällt das Wort sofort ein.', arabic: 'تخطر على بالها الكلمة فورًا.' },
      { german: 'Uns fällt ein guter Plan ein.', arabic: 'تخطر على بالنا خطة جيدة.' },
      { german: 'Dem Kind fällt ein Spiel ein.', arabic: 'تخطر على بال الطفل لعبة.' },
      { german: 'Mir fällt eine Frage ein.', arabic: 'يخطر على بالي سؤال.' },
      { german: 'Ihm fällt die Antwort ein.', arabic: 'تخطر على باله الإجابة.' },
      { german: 'Fällt euch ein Beispiel ein?', arabic: 'هل يخطر على بالكم مثال؟' },
      { german: 'Meiner Schwester fällt ein Lied ein.', arabic: 'تخطر على بال أختي أغنية.' },
      { german: 'Ihr fällt nichts ein.', arabic: 'لا يخطر على بالها شيء.' },
      { german: 'Mir fällt der Weg ein.', arabic: 'يخطر على بالي الطريق.' },
      { german: 'Dem Team fällt ein Tipp ein.', arabic: 'تخطر على بال الفريق نصيحة.' },
      { german: 'Fällt dir das Datum ein?', arabic: 'هل يخطر على بالك التاريخ؟' },
      { german: 'Ich denke nach, und mir fällt eine Lösung ein.', arabic: 'أفكر، ويخطر على بالي حل.' },
      { german: 'Ich schreibe, was mir mit dem Freund einfällt.', arabic: 'أكتب ما يخطر على بالي مع الصديق.' },
      { german: 'Mir fällt die Idee mit dem Plan ein.', arabic: 'تخطر على بالي الفكرة مع الخطة.' },
      { german: 'Mir fällt das Wort bei dem Gespräch ein.', arabic: 'تخطر على بالي الكلمة أثناء الحديث.' },
      { german: 'Mir fällt die Antwort nach der Frage ein.', arabic: 'تخطر على بالي الإجابة بعد السؤال.' },
      { german: 'Dir fällt eine Idee ein.', arabic: 'تخطر على بالك فكرة.' },
      { german: 'Ihm fällt der Name ein.', arabic: 'يخطر على باله الاسم.' },
      { german: 'Ihr fällt eine Lösung ein.', arabic: 'تخطر على بالها حل.' },
      { german: 'Uns fällt ein Beispiel ein.', arabic: 'يخطر على بالنا مثال.' },
      { german: 'Euch fällt ein Plan ein.', arabic: 'تخطر على بالكم خطة.' },
      { german: 'Ihnen fällt die Antwort ein.', arabic: 'تخطر على بالهم الإجابة.' },
      { german: 'Ihnen fällt ein Tipp ein.', arabic: 'تخطر على بالكم نصيحة.' },
      { german: 'Mir fällt das Datum ein.', arabic: 'يخطر على بالي التاريخ.' },
      { german: 'Dir fällt der Weg ein.', arabic: 'يخطر على بالك الطريق.' },
      { german: 'Ihm fällt ein Lied ein.', arabic: 'تخطر على باله أغنية.' }
    ]
  },
  {
    id: 38,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'leidtun',
    arabic: 'يؤسف',
    sentences: [
      { german: 'Das tut mir wirklich leid.', arabic: 'أنا آسف حقًا.' },
      { german: 'Es tut mir leid für den Fehler.', arabic: 'أنا آسف على الخطأ.' },
      { german: 'Der Apfel liegt auf dem Tisch neben dem Stift.', arabic: 'التفاحة تقع على الطاولة بجانب القلم.' },
      { german: 'Tut dir das leid?', arabic: 'هل يؤسفك ذلك؟' },
      { german: 'Ihr tut die Situation leid.', arabic: 'يؤسفها الموقف.' },
      { german: 'Uns tut der Verlust leid.', arabic: 'يؤسفنا الفقدان.' },
      { german: 'Dem Freund tut die Verspätung leid.', arabic: 'يؤسف الصديق التأخير.' },
      { german: 'Mir tut das sehr leid.', arabic: 'يؤسفني ذلك جدًا.' },
      { german: 'Ihm tut die Antwort leid.', arabic: 'يؤسفه الرد.' },
      { german: 'Tut euch das leid?', arabic: 'هل يؤسفكم ذلك؟' },
      { german: 'Meiner Mutter tut der Vorfall leid.', arabic: 'يؤسف أمي الحادث.' },
      { german: 'Ihr tut die Absage leid.', arabic: 'يؤسفها الاعتذار.' },
      { german: 'Mir tut das Wort leid.', arabic: 'يؤسفني الكلام.' },
      { german: 'Dem Team tut die Niederlage leid.', arabic: 'يؤسف الفريق الخسارة.' },
      { german: 'Tut Ihnen das leid?', arabic: 'هل يؤسفكم ذلك؟' },
      { german: 'Ich sage: Es tut mir leid.', arabic: 'أقول: أنا آسف.' },
      { german: 'Ich entschuldige mich, weil es mir leidtut.', arabic: 'أعتذر لأن ذلك يؤسفني.' },
      { german: 'Mir tut die Verspätung mit dem Zug leid.', arabic: 'يؤسفني التأخير مع القطار.' },
      { german: 'Mir tut das Wort bei dem Gespräch leid.', arabic: 'يؤسفني الكلام أثناء الحديث.' },
      { german: 'Mir tut die Absage nach dem Plan leid.', arabic: 'يؤسفني الاعتذار بعد الخطة.' },
      { german: 'Dir tut der Fehler leid.', arabic: 'يؤسفك الخطأ.' },
      { german: 'Ihm tut die Verspätung leid.', arabic: 'يؤسفه التأخير.' },
      { german: 'Ihr tut die Situation leid.', arabic: 'يؤسفها الموقف.' },
      { german: 'Uns tut der Verlust leid.', arabic: 'يؤسفنا الفقدان.' },
      { german: 'Euch tut die Absage leid.', arabic: 'يؤسفكم الاعتذار.' },
      { german: 'Ihnen tut der Vorfall leid.', arabic: 'يؤسفهم الحادث.' },
      { german: 'Ihnen tut das leid.', arabic: 'يؤسفكم ذلك.' },
      { german: 'Mir tut die Verspätung leid.', arabic: 'يؤسفني التأخير.' },
      { german: 'Dir tut das Wort leid.', arabic: 'يؤسفك الكلام.' },
      { german: 'Ihm tut der Fehler leid.', arabic: 'يؤسفه الخطأ.' }
    ]
  },
  {
    id: 39,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'guttun',
    arabic: 'يفيد',
    sentences: [
      { german: 'Die frische Luft tut dir gut.', arabic: 'الهواء النقي مفيد لك.' },
      { german: 'Der Tee tut mir gut.', arabic: 'الشاي مفيد لي.' },
      { german: 'Der Apfel liegt unter dem Stift und der Banane.', arabic: 'التفاحة تقع تحت القلم والموزة.' },
      { german: 'Tut dir die Pause gut?', arabic: 'هل تفيدك الاستراحة؟' },
      { german: 'Ihr tut der Spaziergang gut.', arabic: 'يفيدها التنزه.' },
      { german: 'Uns tut der Urlaub gut.', arabic: 'تفيدنا الإجازة.' },
      { german: 'Dem Kind tut der Schlaf gut.', arabic: 'يفيد الطفل النوم.' },
      { german: 'Mir tut die Ruhe gut.', arabic: 'يفيدني الهدوء.' },
      { german: 'Ihm tut die Sonne gut.', arabic: 'تفيده الشمس.' },
      { german: 'Tut euch der Sport gut?', arabic: 'هل تفيدكم الرياضة؟' },
      { german: 'Meinem Vater tut die Kur gut.', arabic: 'تفيد والدي فترة النقاهة.' },
      { german: 'Ihr tut die Musik gut.', arabic: 'تفيدها الموسيقى.' },
      { german: 'Mir tut das Wasser gut.', arabic: 'يفيدني الماء.' },
      { german: 'Den Gästen tut die Erholung gut.', arabic: 'تفيد الضيوف الراحة.' },
      { german: 'Tut dir die Wärme gut?', arabic: 'هل يفيدك الدفء؟' },
      { german: 'Ich trinke Tee, denn er tut mir gut.', arabic: 'أشرب الشاي لأنه مفيد لي.' },
      { german: 'Ich mache eine Pause, weil sie mir guttut.', arabic: 'آخذ استراحة لأنها تفيدني.' },
      { german: 'Mir tut der Tee mit Zitrone gut.', arabic: 'يفيدني الشاي مع الليمون.' },
      { german: 'Mir tut der Spaziergang mit dem Freund gut.', arabic: 'يفيدني التنزه مع الصديق.' },
      { german: 'Mir tut der Schlaf nach der Arbeit gut.', arabic: 'يفيدني النوم بعد العمل.' },
      { german: 'Dir tut der Tee gut.', arabic: 'يفيدك الشاي.' },
      { german: 'Ihm tut die Pause gut.', arabic: 'تفيده الاستراحة.' },
      { german: 'Ihr tut die Ruhe gut.', arabic: 'يفيدها الهدوء.' },
      { german: 'Uns tut der Spaziergang gut.', arabic: 'يفيدنا التنزه.' },
      { german: 'Euch tut der Urlaub gut.', arabic: 'تفيدكم الإجازة.' },
      { german: 'Ihnen tut die Erholung gut.', arabic: 'تفيدهم الراحة.' },
      { german: 'Ihnen tut der Schlaf gut.', arabic: 'يفيدكم النوم.' },
      { german: 'Mir tut der Sport gut.', arabic: 'تفيدني الرياضة.' },
      { german: 'Dir tut die frische Luft gut.', arabic: 'يفيدك الهواء النقي.' },
      { german: 'Ihm tut die Wärme gut.', arabic: 'يفيده الدفء.' }
    ]
  },
  {
    id: 40,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'gelingen',
    arabic: 'ينجح',
    sentences: [
      { german: 'Das Experiment gelingt den Schülern.', arabic: 'ينجح التلاميذ في إجراء التجربة.' },
      { german: 'Der Kuchen gelingt meiner Schwester.', arabic: 'تنجح أختي في إعداد الكعكة.' },
      { german: 'Der Apfel liegt neben der Banane auf dem Tisch.', arabic: 'التفاحة تقع بجانب الموزة على الطاولة.' },
      { german: 'Gelingt dir die Aufgabe?', arabic: 'هل تنجح في المهمة؟' },
      { german: 'Mir gelingt das Rezept gut.', arabic: 'تنجح معي الوصفة جيدًا.' },
      { german: 'Uns gelingt der Plan.', arabic: 'تنجح معنا الخطة.' },
      { german: 'Dem Team gelingt das Projekt.', arabic: 'ينجح الفريق في المشروع.' },
      { german: 'Ihr gelingt das Bild.', arabic: 'تنجح معها الصورة.' },
      { german: 'Ihm gelingt die Lösung.', arabic: 'ينجح في إيجاد الحل.' },
      { german: 'Gelingt euch die Präsentation?', arabic: 'هل تنجحون في العرض؟' },
      { german: 'Meinem Freund gelingt die Übung.', arabic: 'ينجح صديقي في التمرين.' },
      { german: 'Ihr gelingt der Text.', arabic: 'ينجح معها النص.' },
      { german: 'Mir gelingt das Foto.', arabic: 'تنجح معي الصورة.' },
      { german: 'Den Schülern gelingt der Test.', arabic: 'ينجح التلاميذ في الاختبار.' },
      { german: 'Gelingt dir der Versuch?', arabic: 'هل تنجح في المحاولة؟' },
      { german: 'Ich übe viel, und der Satz gelingt mir.', arabic: 'أتدرب كثيرًا، وتنجح معي الجملة.' },
      { german: 'Ich freue mich, wenn der Plan mir gelingt.', arabic: 'أفرح عندما تنجح معي الخطة.' },
      { german: 'Mir gelingt die Aufgabe mit dem Freund.', arabic: 'تنجح معي المهمة مع الصديق.' },
      { german: 'Mir gelingt der Text mit der Hilfe.', arabic: 'ينجح معي النص مع المساعدة.' },
      { german: 'Mir gelingt die Übung nach dem Lernen.', arabic: 'ينجح معي التمرين بعد الدراسة.' },
      { german: 'Dir gelingt die Übung gut.', arabic: 'ينجح معك التمرين جيدًا.' },
      { german: 'Ihm gelingt der Plan.', arabic: 'تنجح معه الخطة.' },
      { german: 'Ihr gelingt das Rezept.', arabic: 'تنجح معها الوصفة.' },
      { german: 'Uns gelingt das Projekt.', arabic: 'ينجح معنا المشروع.' },
      { german: 'Euch gelingt die Lösung.', arabic: 'ينجح معكم الحل.' },
      { german: 'Ihnen gelingt die Aufgabe.', arabic: 'تنجح معهم المهمة.' },
      { german: 'Ihnen gelingt der Text.', arabic: 'ينجح معكم النص.' },
      { german: 'Mir gelingt der Versuch.', arabic: 'تنجح معي المحاولة.' },
      { german: 'Dir gelingt der Test.', arabic: 'ينجح معك الاختبار.' },
      { german: 'Ihm gelingt das Foto.', arabic: 'تنجح معه الصورة.' }
    ]
  },

  // --- 10/11 (الأفعال 41 إلى 45) ---
  {
    id: 41,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'misslingen',
    arabic: 'يفشل',
    sentences: [
      { german: 'Der Versuch ist dem Forscher misslungen.', arabic: 'فشل الباحث في إجراء التجربة.' },
      { german: 'Der Plan ist mir misslungen.', arabic: 'فشلت خطتي.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Ist dir das Experiment misslungen?', arabic: 'هل فشلت التجربة معك؟' },
      { german: 'Ihr ist der Kuchen misslungen.', arabic: 'فشلت معها الكعكة.' },
      { german: 'Uns ist der Versuch misslungen.', arabic: 'فشلت معنا المحاولة.' },
      { german: 'Dem Koch ist die Suppe misslungen.', arabic: 'فشل الطباخ في الحساء.' },
      { german: 'Mir ist der Satz misslungen.', arabic: 'لم تنجح معي الجملة.' },
      { german: 'Ihm ist der Start misslungen.', arabic: 'فشلت معه البداية.' },
      { german: 'Ist euch die Übung misslungen?', arabic: 'هل فشل معكم التمرين؟' },
      { german: 'Meinem Bruder ist der Plan misslungen.', arabic: 'فشلت خطة أخي.' },
      { german: 'Ihr ist das Foto misslungen.', arabic: 'فشلت معها الصورة.' },
      { german: 'Mir ist die Zeichnung misslungen.', arabic: 'فشل معي الرسم.' },
      { german: 'Dem Team ist das Spiel misslungen.', arabic: 'فشل الفريق في المباراة.' },
      { german: 'Ist dir die Aufgabe misslungen?', arabic: 'هل فشلت معك المهمة؟' },
      { german: 'Ich versuche es erneut, weil der Versuch mir misslungen ist.', arabic: 'أحاول مجددًا لأن المحاولة فشلت معي.' },
      { german: 'Ich sehe, dass der Plan mir misslungen ist.', arabic: 'أرى أن الخطة فشلت معي.' },
      { german: 'Mir ist der Satz mit dem Wort misslungen.', arabic: 'لم تنجح معي الجملة مع الكلمة.' },
      { german: 'Mir ist die Zeichnung mit dem Stift misslungen.', arabic: 'فشل معي الرسم بالقلم.' },
      { german: 'Mir ist der Start nach der Pause misslungen.', arabic: 'فشلت معي البداية بعد الاستراحة.' },
      { german: 'Dir ist der Versuch misslungen.', arabic: 'فشلت معك المحاولة.' },
      { german: 'Ihm ist der Plan misslungen.', arabic: 'فشلت معه الخطة.' },
      { german: 'Ihr ist die Übung misslungen.', arabic: 'فشل معها التمرين.' },
      { german: 'Uns ist der Start misslungen.', arabic: 'فشلت معنا البداية.' },
      { german: 'Euch ist die Aufgabe misslungen.', arabic: 'فشلت معكم المهمة.' },
      { german: 'Ihnen ist der Versuch misslungen.', arabic: 'فشلت معهم المحاولة.' },
      { german: 'Ihnen ist der Plan misslungen.', arabic: 'فشلت معكم الخطة.' },
      { german: 'Mir ist das Experiment misslungen.', arabic: 'فشلت معي التجربة.' },
      { german: 'Dir ist der Kuchen misslungen.', arabic: 'فشلت معك الكعكة.' },
      { german: 'Ihm ist die Zeichnung misslungen.', arabic: 'فشل معه الرسم.' }
    ]
  },
  {
    id: 42,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'genügen',
    arabic: 'يكفي',
    sentences: [
      { german: 'Ein Glas Wasser genügt mir.', arabic: 'يكفيني كوب من الماء.' },
      { german: 'Eine Stunde genügt uns.', arabic: 'تكفينا ساعة واحدة.' },
      { german: 'Der Apfel liegt auf dem Tisch neben dem Stift.', arabic: 'التفاحة تقع على الطاولة بجانب القلم.' },
      { german: 'Genügt dir das Geld?', arabic: 'هل يكفيك المال؟' },
      { german: 'Ihr genügt die Antwort.', arabic: 'تكفيها الإجابة.' },
      { german: 'Dem Gast genügt ein Kaffee.', arabic: 'يكفي الضيف كوب قهوة.' },
      { german: 'Mir genügt ein Apfel.', arabic: 'تكفيني تفاحة.' },
      { german: 'Ihm genügt der Platz.', arabic: 'يكفيه المكان.' },
      { german: 'Den Schülern genügt die Pause.', arabic: 'تكفي التلاميذ الاستراحة.' },
      { german: 'Genügt euch die Zeit?', arabic: 'هل يكفيكم الوقت؟' },
      { german: 'Meiner Schwester genügt ein Stück.', arabic: 'تكفي أختي قطعة واحدة.' },
      { german: 'Ihr genügt die Information.', arabic: 'تكفيها المعلومة.' },
      { german: 'Mir genügt eine Tasse Tee.', arabic: 'يكفيني فنجان شاي.' },
      { german: 'Dem Team genügt der Hinweis.', arabic: 'يكفي الفريق التنويه.' },
      { german: 'Genügt dir die Erklärung?', arabic: 'هل يكفيك الشرح؟' },
      { german: 'Ich trinke ein Glas Wasser, und das genügt mir.', arabic: 'أشرب كوب ماء، وهذا يكفيني.' },
      { german: 'Ich sage: Eine Stunde genügt mir.', arabic: 'أقول: ساعة واحدة تكفيني.' },
      { german: 'Mir genügt der Tee mit Zucker.', arabic: 'يكفيني الشاي مع السكر.' },
      { german: 'Mir genügt die Zeit mit dem Freund.', arabic: 'يكفيني الوقت مع الصديق.' },
      { german: 'Mir genügt die Pause nach dem Lernen.', arabic: 'تكفيني الاستراحة بعد الدراسة.' },
      { german: 'Dir genügt eine Stunde.', arabic: 'تكفيك ساعة واحدة.' },
      { german: 'Ihm genügt das Geld.', arabic: 'يكفيه المال.' },
      { german: 'Ihr genügt der Kaffee.', arabic: 'تكفيها القهوة.' },
      { german: 'Uns genügt der Platz.', arabic: 'يكفينا المكان.' },
      { german: 'Euch genügt die Pause.', arabic: 'تكفيكم الاستراحة.' },
      { german: 'Ihnen genügt die Zeit.', arabic: 'يكفيهم الوقت.' },
      { german: 'Ihnen genügt das Geld.', arabic: 'يكفيكم المال.' },
      { german: 'Mir genügt die Erklärung.', arabic: 'يكفيني الشرح.' },
      { german: 'Dir genügt der Tee.', arabic: 'يكفيك الشاي.' },
      { german: 'Ihm genügt die Antwort.', arabic: 'تكفيه الإجابة.' }
    ]
  },
  {
    id: 43,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'reichen',
    arabic: 'يكفي',
    sentences: [
      { german: 'Das Geld reicht uns nicht.', arabic: 'المال لا يكفينا.' },
      { german: 'Die Zeit reicht mir heute.', arabic: 'الوقت يكفيني اليوم.' },
      { german: 'Der Apfel liegt unter dem Stift und der Banane.', arabic: 'التفاحة تقع تحت القلم والموزة.' },
      { german: 'Reicht dir das Wasser?', arabic: 'هل يكفيك الماء؟' },
      { german: 'Ihr reicht ein Stück Kuchen.', arabic: 'تكفيها قطعة كعكة.' },
      { german: 'Dem Team reicht der Tag.', arabic: 'يكفي الفريق اليوم.' },
      { german: 'Mir reicht das Buch.', arabic: 'يكفيني الكتاب.' },
      { german: 'Ihm reicht die Hilfe.', arabic: 'تكفيه المساعدة.' },
      { german: 'Den Gästen reicht der Raum.', arabic: 'يكفي الضيوف المكان.' },
      { german: 'Reicht euch das Essen?', arabic: 'هل يكفيكم الطعام؟' },
      { german: 'Meinem Freund reicht eine Stunde.', arabic: 'تكفي صديقي ساعة واحدة.' },
      { german: 'Ihr reicht die Nachricht.', arabic: 'تكفيها الرسالة.' },
      { german: 'Mir reicht der Kaffee.', arabic: 'تكفيني القهوة.' },
      { german: 'Den Kindern reicht das Spielzeug.', arabic: 'تكفي الأطفال الألعاب.' },
      { german: 'Reicht dir der Platz?', arabic: 'هل يكفيك المكان؟' },
      { german: 'Ich arbeite heute, und die Zeit reicht mir.', arabic: 'أعمل اليوم، والوقت يكفيني.' },
      { german: 'Ich sage: Das Geld reicht mir.', arabic: 'أقول: المال يكفيني.' },
      { german: 'Mir reicht der Kaffee mit Milch.', arabic: 'تكفيني القهوة مع الحليب.' },
      { german: 'Mir reicht die Zeit mit dir.', arabic: 'يكفيني الوقت معك.' },
      { german: 'Mir reicht der Tag nach der Arbeit.', arabic: 'يكفيني اليوم بعد العمل.' },
      { german: 'Dir reicht das Geld.', arabic: 'يكفيك المال.' },
      { german: 'Ihm reicht die Zeit.', arabic: 'يكفيه الوقت.' },
      { german: 'Ihr reicht das Wasser.', arabic: 'يكفيها الماء.' },
      { german: 'Uns reicht der Tag.', arabic: 'يكفينا اليوم.' },
      { german: 'Euch reicht der Platz.', arabic: 'يكفيكم المكان.' },
      { german: 'Ihnen reicht die Hilfe.', arabic: 'تكفيهم المساعدة.' },
      { german: 'Ihnen reicht die Zeit.', arabic: 'يكفيكم الوقت.' },
      { german: 'Mir reicht das Essen.', arabic: 'يكفيني الطعام.' },
      { german: 'Dir reicht die Nachricht.', arabic: 'تكفيك الرسالة.' },
      { german: 'Ihm reicht das Buch.', arabic: 'يكفيه الكتاب.' }
    ]
  },
  {
    id: 44,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'entsprechen',
    arabic: 'يطابق',
    sentences: [
      { german: 'Das Ergebnis entspricht meinen Erwartungen.', arabic: 'النتيجة تتوافق مع توقعاتي.' },
      { german: 'Der Plan entspricht unseren Wünschen.', arabic: 'الخطة تتوافق مع رغباتنا.' },
      { german: 'Der Apfel liegt neben der Banane auf dem Tisch.', arabic: 'التفاحة تقع بجانب الموزة على الطاولة.' },
      { german: 'Entspricht das Angebot deinen Vorstellungen?', arabic: 'هل يتوافق العرض مع تصوراتك؟' },
      { german: 'Die Antwort entspricht der Wahrheit.', arabic: 'الإجابة تطابق الحقيقة.' },
      { german: 'Das entspricht nicht den Regeln.', arabic: 'هذا لا يتوافق مع القواعد.' },
      { german: 'Der Bericht entspricht den Tatsachen.', arabic: 'التقرير يطابق الوقائع.' },
      { german: 'Das entspricht mir.', arabic: 'هذا يناسبني.' },
      { german: 'Entspricht das dem Plan?', arabic: 'هل يطابق ذلك الخطة؟' },
      { german: 'Die Leistung entspricht unseren Zielen.', arabic: 'الأداء يتوافق مع أهدافنا.' },
      { german: 'Das entspricht ihren Wünschen.', arabic: 'هذا يتوافق مع رغباتها.' },
      { german: 'Entspricht die Kopie dem Original?', arabic: 'هل تطابق النسخة الأصل؟' },
      { german: 'Der Preis entspricht dem Wert.', arabic: 'السعر يتناسب مع القيمة.' },
      { german: 'Das entspricht den Anforderungen.', arabic: 'هذا يتوافق مع المتطلبات.' },
      { german: 'Entspricht das deiner Meinung?', arabic: 'هل يتوافق ذلك مع رأيك؟' },
      { german: 'Ich finde, das Ergebnis entspricht meinen Erwartungen.', arabic: 'أرى أن النتيجة تتوافق مع توقعاتي.' },
      { german: 'Ich sage: Das entspricht den Regeln.', arabic: 'أقول: هذا يتوافق مع القواعد.' },
      { german: 'Das Angebot entspricht mir mit dem Preis.', arabic: 'العرض يناسبني مع السعر.' },
      { german: 'Der Plan entspricht mir mit den Zielen.', arabic: 'الخطة تناسبني مع الأهداف.' },
      { german: 'Das Ergebnis entspricht dem Plan nach der Arbeit.', arabic: 'النتيجة تطابق الخطة بعد العمل.' },
      { german: 'Das entspricht dir.', arabic: 'هذا يناسبك.' },
      { german: 'Das entspricht ihm.', arabic: 'هذا يناسبه.' },
      { german: 'Das entspricht ihr.', arabic: 'هذا يناسبها.' },
      { german: 'Das entspricht uns.', arabic: 'هذا يناسبنا.' },
      { german: 'Das entspricht euch.', arabic: 'هذا يناسبكم.' },
      { german: 'Das entspricht ihnen.', arabic: 'هذا يناسبهم.' },
      { german: 'Das entspricht Ihnen.', arabic: 'هذا يناسبكم.' },
      { german: 'Der Plan entspricht mir.', arabic: 'الخطة تناسبني.' },
      { german: 'Das Angebot entspricht dir.', arabic: 'العرض يناسبك.' },
      { german: 'Das Ergebnis entspricht ihm.', arabic: 'النتيجة تناسبه.' }
    ]
  },
  {
    id: 45,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'mangeln',
    arabic: 'يفتقر إلى',
    sentences: [
      { german: 'Es mangelt ihm an Erfahrung.', arabic: 'تنقصه الخبرة.' },
      { german: 'Es mangelt mir an Zeit.', arabic: 'ينقصني الوقت.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Mangelt es dir an Geduld?', arabic: 'هل ينقصك الصبر؟' },
      { german: 'Es mangelt ihr an Ruhe.', arabic: 'ينقصها الهدوء.' },
      { german: 'Es mangelt uns an Geld.', arabic: 'ينقصنا المال.' },
      { german: 'Es mangelt dem Team an Hilfe.', arabic: 'تنقص الفريق المساعدة.' },
      { german: 'Es mangelt mir an Schlaf.', arabic: 'ينقصني النوم.' },
      { german: 'Es mangelt ihm an Mut.', arabic: 'تنقصه الشجاعة.' },
      { german: 'Mangelt es euch an Platz?', arabic: 'هل ينقصكم المكان؟' },
      { german: 'Es mangelt der Stadt an Wohnungen.', arabic: 'تنقص المدينة المساكن.' },
      { german: 'Es mangelt ihr an Information.', arabic: 'تنقصها المعلومات.' },
      { german: 'Es mangelt uns an Wasser.', arabic: 'ينقصنا الماء.' },
      { german: 'Es mangelt dem Projekt an Zeit.', arabic: 'ينقص المشروع الوقت.' },
      { german: 'Es mangelt dir an Übung.', arabic: 'ينقصك التدريب.' },
      { german: 'Ich lerne mehr, weil es mir an Zeit mangelt.', arabic: 'أتعلم أكثر لأن الوقت ينقصني.' },
      { german: 'Ich sage: Es mangelt mir an Schlaf.', arabic: 'أقول: ينقصني النوم.' },
      { german: 'Es mangelt mir mit der Arbeit an Zeit.', arabic: 'ينقصني الوقت مع العمل.' },
      { german: 'Es mangelt dem Team mit dem Plan an Hilfe.', arabic: 'تنقص الفريق المساعدة مع الخطة.' },
      { german: 'Es mangelt mir nach dem Lernen an Ruhe.', arabic: 'ينقصني الهدوء بعد الدراسة.' },
      { german: 'Es mangelt dir an Zeit.', arabic: 'ينقصك الوقت.' },
      { german: 'Es mangelt ihm an Geduld.', arabic: 'ينقصه الصبر.' },
      { german: 'Es mangelt ihr an Geld.', arabic: 'ينقصها المال.' },
      { german: 'Es mangelt uns an Ruhe.', arabic: 'ينقصنا الهدوء.' },
      { german: 'Es mangelt euch an Übung.', arabic: 'ينقصكم التدريب.' },
      { german: 'Es mangelt ihnen an Erfahrung.', arabic: 'تنقصهم الخبرة.' },
      { german: 'Es mangelt Ihnen an Zeit.', arabic: 'ينقصكم الوقت.' },
      { german: 'Es mangelt mir an Geduld.', arabic: 'ينقصني الصبر.' },
      { german: 'Es mangelt dir an Schlaf.', arabic: 'ينقصك النوم.' },
      { german: 'Es mangelt ihm an Wasser.', arabic: 'ينقصه الماء.' }
    ]
  },

  // --- 11/11 (الأفعال 46 إلى 50) ---
  {
    id: 46,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'nachgeben',
    arabic: 'يتنازل',
    sentences: [
      { german: 'Er gibt dem Druck nach.', arabic: 'هو يرضخ للضغط.' },
      { german: 'Ich gebe meinem Freund nach.', arabic: 'أتنازل لصديقي.' },
      { german: 'Der Apfel liegt auf dem Tisch neben dem Stift.', arabic: 'التفاحة تقع على الطاولة بجانب القلم.' },
      { german: 'Gibst du dem Kind nach?', arabic: 'هل تتنازل للطفل؟' },
      { german: 'Sie gibt der Bitte nach.', arabic: 'هي تستجيب للطلب.' },
      { german: 'Wir geben dem Wunsch nach.', arabic: 'نحن نستجيب للرغبة.' },
      { german: 'Er gibt ihr nach.', arabic: 'هو يتنازل لها.' },
      { german: 'Ich gebe dem Vorschlag nach.', arabic: 'أرضخ للاقتراح.' },
      { german: 'Sie gibt dem Drängen nach.', arabic: 'هي ترضخ للإلحاح.' },
      { german: 'Gebt ihr den Kindern nach?', arabic: 'هل تتنازلون للأطفال؟' },
      { german: 'Er gibt seinem Bruder nach.', arabic: 'هو يتنازل لأخيه.' },
      { german: 'Sie gibt dem Argument nach.', arabic: 'هي تقتنع وتذعن للحجة.' },
      { german: 'Ich gebe dir nach.', arabic: 'أتنازل لك.' },
      { german: 'Wir geben der Kritik nach.', arabic: 'نحن نستجيب للنقد.' },
      { german: 'Gibst du dem Wunsch nach?', arabic: 'هل تستجيب للرغبة؟' },
      { german: 'Ich gebe dem Freund mit einem Lächeln nach.', arabic: 'أتنازل للصديق بابتسامة.' },
      { german: 'Ich gebe dir mit Freude nach.', arabic: 'أتنازل لك بسرور.' },
      { german: 'Ich gebe der Bitte nach.', arabic: 'أستجيب للطلب.' },
      { german: 'Ich gebe dem Vorschlag nach dem Gespräch nach.', arabic: 'أرضخ للاقتراح بعد الحديث.' },
      { german: 'Ich gebe dem Wunsch bei dem Projekt nach.', arabic: 'أستجيب للرغبة في المشروع.' },
      { german: 'Du gibst dem Freund nach.', arabic: 'أنت تتنازل للصديق.' },
      { german: 'Er gibt ihr nach.', arabic: 'هو يتنازل لها.' },
      { german: 'Sie gibt ihm nach.', arabic: 'هي تتنازل له.' },
      { german: 'Wir geben euch nach.', arabic: 'نحن نتنازل لكم.' },
      { german: 'Gebt ihr dem Kind nach?', arabic: 'هل تتنازلون للطفل؟' },
      { german: 'Sie geben mir nach.', arabic: 'هم يتنازلون لي.' },
      { german: 'Geben Sie dem Wunsch nach?', arabic: 'هل تستجيبون للرغبة؟' },
      { german: 'Er gibt ihnen nach.', arabic: 'هو يتنازل لهم.' },
      { german: 'Du gibst mir nach.', arabic: 'أنت تتنازل لي.' },
      { german: 'Sie gibt der Bitte nach.', arabic: 'هي تستجيب للطلب.' }
    ]
  },
  {
    id: 47,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'beitreten',
    arabic: 'ينضمّ إلى',
    sentences: [
      { german: 'Sie tritt einem Verein bei.', arabic: 'هي تنضمّ إلى جمعية.' },
      { german: 'Ich trete dem Team bei.', arabic: 'أنضمّ إلى الفريق.' },
      { german: 'Der Apfel liegt unter dem Stift und der Banane.', arabic: 'التفاحة تقع تحت القلم والموزة.' },
      { german: 'Trittst du dem Club bei?', arabic: 'هل تنضمّ إلى النادي؟' },
      { german: 'Er tritt der Gruppe bei.', arabic: 'هو ينضمّ إلى المجموعة.' },
      { german: 'Wir treten dem Verband bei.', arabic: 'نحن ننضمّ إلى الاتحاد.' },
      { german: 'Sie tritt dem Projekt bei.', arabic: 'هي تنضمّ إلى المشروع.' },
      { german: 'Ich trete der Organisation bei.', arabic: 'أنضمّ إلى المنظمة.' },
      { german: 'Er tritt uns bei.', arabic: 'هو ينضمّ إلينا.' },
      { german: 'Tretet ihr dem Verein bei?', arabic: 'هل تنضمّون إلى الجمعية؟' },
      { german: 'Meine Schwester tritt dem Kurs bei.', arabic: 'أختي تنضمّ إلى الدورة.' },
      { german: 'Sie tritt der Gemeinschaft bei.', arabic: 'هي تنضمّ إلى المجتمع.' },
      { german: 'Ich trete dem Sportclub bei.', arabic: 'أنضمّ إلى النادي الرياضي.' },
      { german: 'Er tritt dem Ausschuss bei.', arabic: 'هو ينضمّ إلى اللجنة.' },
      { german: 'Wir treten dem Team bei.', arabic: 'نحن ننضمّ إلى الفريق.' },
      { german: 'Ich trete dem Verein mit meinem Freund bei.', arabic: 'أنضمّ إلى الجمعية مع صديقي.' },
      { german: 'Ich trete der Gruppe mit Freude bei.', arabic: 'أنضمّ إلى المجموعة بسرور.' },
      { german: 'Ich trete dem Kurs bei.', arabic: 'أنضمّ إلى الدورة.' },
      { german: 'Ich trete dem Team nach dem Gespräch bei.', arabic: 'أنضمّ إلى الفريق بعد الحديث.' },
      { german: 'Ich trete dem Club bei dem Treffen bei.', arabic: 'أنضمّ إلى النادي في اللقاء.' },
      { german: 'Du trittst dem Club bei.', arabic: 'أنت تنضمّ إلى النادي.' },
      { german: 'Er tritt dem Verein bei.', arabic: 'هو ينضمّ إلى الجمعية.' },
      { german: 'Sie tritt der Gruppe bei.', arabic: 'هي تنضمّ إلى المجموعة.' },
      { german: 'Wir treten dem Projekt bei.', arabic: 'نحن ننضمّ إلى المشروع.' },
      { german: 'Tretet ihr dem Team bei?', arabic: 'هل تنضمّون إلى الفريق؟' },
      { german: 'Sie treten dem Verband bei.', arabic: 'هم ينضمّون إلى الاتحاد.' },
      { german: 'Treten Sie dem Club bei?', arabic: 'هل تنضمّون إلى النادي؟' },
      { german: 'Er tritt uns bei.', arabic: 'هو ينضمّ إلينا.' },
      { german: 'Du trittst dem Kurs bei.', arabic: 'أنت تنضمّ إلى الدورة.' },
      { german: 'Sie tritt der Gemeinschaft bei.', arabic: 'هي تنضمّ إلى المجتمع.' }
    ]
  },
  {
    id: 48,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'angehören',
    arabic: 'ينتمي إلى',
    sentences: [
      { german: 'Er gehört einer Organisation an.', arabic: 'هو ينتمي إلى منظمة.' },
      { german: 'Sie gehört dem Team an.', arabic: 'هي تنتمي إلى الفريق.' },
      { german: 'Der Apfel liegt neben der Banane auf dem Tisch.', arabic: 'التفاحة تقع بجانب الموزة على الطاولة.' },
      { german: 'Gehört er dem Verein an?', arabic: 'هل ينتمي إلى الجمعية؟' },
      { german: 'Wir gehören der Gruppe an.', arabic: 'نحن ننتمي إلى المجموعة.' },
      { german: 'Das Buch gehört der Bibliothek an.', arabic: 'الكتاب يتبع للمكتبة.' },
      { german: 'Ich gehöre dem Club an.', arabic: 'أنتمي إلى النادي.' },
      { german: 'Sie gehört dem Ausschuss an.', arabic: 'هي تنتمي إلى اللجنة.' },
      { german: 'Er gehört uns an.', arabic: 'هو ينتمي إلينا.' },
      { german: 'Gehört sie dem Verband an?', arabic: 'هل تنتمي إلى الاتحاد؟' },
      { german: 'Die Datei gehört dem System an.', arabic: 'الملف يتبع النظام.' },
      { german: 'Wir gehören dem Team an.', arabic: 'نحن ننتمي إلى الفريق.' },
      { german: 'Gehört ihr der Gruppe an?', arabic: 'هل تنتمون إلى المجموعة؟' },
      { german: 'Er gehört der Abteilung an.', arabic: 'هو ينتمي إلى القسم.' },
      { german: 'Sie gehört dem Verein an.', arabic: 'هي تنتمي إلى الجمعية.' },
      { german: 'Ich gehöre dem Team mit meinem Freund an.', arabic: 'أنتمي إلى الفريق مع صديقي.' },
      { german: 'Ich gehöre der Gruppe mit Stolz an.', arabic: 'أنتمي إلى المجموعة بفخر.' },
      { german: 'Ich gehöre dem Verein an.', arabic: 'أنتمي إلى الجمعية.' },
      { german: 'Ich gehöre der Abteilung bei der Firma an.', arabic: 'أنتمي إلى القسم في الشركة.' },
      { german: 'Ich gehöre dem Club nach der Anmeldung an.', arabic: 'أنتمي إلى النادي بعد التسجيل.' },
      { german: 'Du gehörst dem Team an.', arabic: 'أنت تنتمي إلى الفريق.' },
      { german: 'Er gehört der Gruppe an.', arabic: 'هو ينتمي إلى المجموعة.' },
      { german: 'Sie gehört dem Verein an.', arabic: 'هي تنتمي إلى الجمعية.' },
      { german: 'Wir gehören der Abteilung an.', arabic: 'نحن ننتمي إلى القسم.' },
      { german: 'Gehört ihr dem Club an?', arabic: 'هل تنتمون إلى النادي؟' },
      { german: 'Sie gehören dem Verband an.', arabic: 'هم ينتمون إلى الاتحاد.' },
      { german: 'Gehören Sie dem Team an?', arabic: 'هل تنتمون إلى الفريق؟' },
      { german: 'Er gehört uns an.', arabic: 'هو ينتمي إلينا.' },
      { german: 'Du gehörst der Gruppe an.', arabic: 'أنت تنتمي إلى المجموعة.' },
      { german: 'Sie gehört dem Ausschuss an.', arabic: 'هي تنتمي إلى اللجنة.' }
    ]
  },
  {
    id: 49,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'nachlaufen',
    arabic: 'يركض خلف',
    sentences: [
      { german: 'Das Kind läuft seiner Mutter nach.', arabic: 'الطفل يركض خلف أمه.' },
      { german: 'Der Hund läuft dem Ball nach.', arabic: 'الكلب يركض خلف الكرة.' },
      { german: 'Der Apfel liegt zwischen dem Stift und der Banane.', arabic: 'التفاحة تقع بين القلم والموزة.' },
      { german: 'Läufst du dem Bus nach?', arabic: 'هل تركض خلف الحافلة؟' },
      { german: 'Er läuft seinem Bruder nach.', arabic: 'هو يركض خلف أخيه.' },
      { german: 'Sie läuft dem Freund nach.', arabic: 'هي تركض خلف الصديق.' },
      { german: 'Die Katze läuft der Maus nach.', arabic: 'القطة تركض خلف الفأرة.' },
      { german: 'Ich laufe dir nach.', arabic: 'أركض خلفك.' },
      { german: 'Das Kind läuft dem Vater nach.', arabic: 'الطفل يركض خلف الأب.' },
      { german: 'Lauft ihr dem Zug nach?', arabic: 'هل تركضون خلف القطار؟' },
      { german: 'Der Hund läuft dem Kind nach.', arabic: 'الكلب يركض خلف الطفل.' },
      { german: 'Sie läuft der Gruppe nach.', arabic: 'هي تركض خلف المجموعة.' },
      { german: 'Ich laufe meinem Freund nach.', arabic: 'أركض خلف صديقي.' },
      { german: 'Er läuft dem Auto nach.', arabic: 'هو يركض خلف السيارة.' },
      { german: 'Die Kinder laufen der Lehrerin nach.', arabic: 'الأطفال يركضون خلف المعلمة.' },
      { german: 'Ich laufe dem Bus mit dem Rucksack nach.', arabic: 'أركض خلف الحافلة مع حقيبة الظهر.' },
      { german: 'Ich laufe dir mit schnellen Schritten nach.', arabic: 'أركض خلفك بخطوات سريعة.' },
      { german: 'Ich laufe dem Freund nach.', arabic: 'أركض خلف الصديق.' },
      { german: 'Ich laufe dem Zug aus dem Bahnhof nach.', arabic: 'أركض خلف القطار من المحطة.' },
      { german: 'Ich laufe der Gruppe nach der Pause nach.', arabic: 'أركض خلف المجموعة بعد الاستراحة.' },
      { german: 'Du läufst dem Bus nach.', arabic: 'أنت تركض خلف الحافلة.' },
      { german: 'Er läuft dem Freund nach.', arabic: 'هو يركض خلف الصديق.' },
      { german: 'Sie läuft dem Kind nach.', arabic: 'هي تركض خلف الطفل.' },
      { german: 'Wir laufen der Gruppe nach.', arabic: 'نحن نركض خلف المجموعة.' },
      { german: 'Lauft ihr dem Ball nach?', arabic: 'هل تركضون خلف الكرة؟' },
      { german: 'Sie laufen dem Zug nach.', arabic: 'هم يركضون خلف القطار.' },
      { german: 'Laufen Sie dem Bus nach?', arabic: 'هل تركضون خلف الحافلة؟' },
      { german: 'Er läuft ihr nach.', arabic: 'هو يركض خلفها.' },
      { german: 'Du läufst dem Freund nach.', arabic: 'أنت تركض خلف الصديق.' },
      { german: 'Sie läuft dem Hund nach.', arabic: 'هي تركض خلف الكلب.' }
    ]
  },
  {
    id: 50,
    categoryNum: 3,
    categoryTitle: 'أفعال الداتيف (Verben mit Dativ) - الصفحات 08/11 إلى 11/11',
    german: 'imponieren',
    arabic: 'يثير الإعجاب',
    sentences: [
      { german: 'Dein Mut imponiert mir.', arabic: 'شجاعتك تثير إعجابي.' },
      { german: 'Die Leistung imponiert dem Chef.', arabic: 'الأداء يثير إعجاب المدير.' },
      { german: 'Der Apfel liegt auf dem Tisch neben dem Stift.', arabic: 'التفاحة تقع على الطاولة بجانب القلم.' },
      { german: 'Imponiert dir das Ergebnis?', arabic: 'هل تثير النتيجة إعجابك؟' },
      { german: 'Ihr imponiert die Idee.', arabic: 'تثير إعجابها الفكرة.' },
      { german: 'Uns imponiert die Arbeit.', arabic: 'يثير إعجابنا العمل.' },
      { german: 'Dem Gast imponiert die Stadt.', arabic: 'تثير المدينة إعجاب الضيف.' },
      { german: 'Mir imponiert dein Fleiß.', arabic: 'يثير اجتهادك إعجابي.' },
      { german: 'Ihm imponiert der Erfolg.', arabic: 'يثير النجاح إعجابه.' },
      { german: 'Imponiert euch das Projekt?', arabic: 'هل يثير المشروع إعجابكم؟' },
      { german: 'Meiner Schwester imponiert das Bild.', arabic: 'تثير الصورة إعجاب أختي.' },
      { german: 'Ihr imponiert die Antwort.', arabic: 'تثير إعجابها الإجابة.' },
      { german: 'Mir imponiert die Ruhe.', arabic: 'يثير الهدوء إعجابي.' },
      { german: 'Den Zuschauern imponiert die Show.', arabic: 'يثير العرض إعجاب المشاهدين.' },
      { german: 'Imponiert dir die Lösung?', arabic: 'هل يثير الحل إعجابك؟' },
      { german: 'Ich sage: Deine Leistung imponiert mir mit der Qualität.', arabic: 'أقول: أداؤك يثير إعجابي مع الجودة.' },
      { german: 'Ich sehe das Projekt, und es imponiert mir mit der Idee.', arabic: 'أرى المشروع، وهو يثير إعجابي مع الفكرة.' },
      { german: 'Mir imponiert der Erfolg mit dem Team.', arabic: 'يثير إعجابي النجاح مع الفريق.' },
      { german: 'Mir imponiert die Lösung bei dem Problem.', arabic: 'يثير إعجابي الحل في المشكلة.' },
      { german: 'Mir imponiert die Arbeit nach dem Kurs.', arabic: 'يثير إعجابي العمل بعد الدورة.' },
      { german: 'Dir imponiert die Idee.', arabic: 'تثير إعجابك الفكرة.' },
      { german: 'Ihm imponiert der Erfolg.', arabic: 'يثير إعجابه النجاح.' },
      { german: 'Ihr imponiert die Arbeit.', arabic: 'يثير إعجابها العمل.' },
      { german: 'Uns imponiert das Projekt.', arabic: 'يثير إعجابنا المشروع.' },
      { german: 'Euch imponiert die Lösung.', arabic: 'يثير إعجابكم الحل.' },
      { german: 'Ihnen imponiert die Leistung.', arabic: 'يثير إعجابهم الأداء.' },
      { german: 'Ihnen imponiert die Idee.', arabic: 'تثير إعجابكم الفكرة.' },
      { german: 'Mir imponiert der Mut.', arabic: 'يثير إعجابي الشجاعة.' },
      { german: 'Dir imponiert der Fleiß.', arabic: 'يثير إعجابك الاجتهاد.' },
      { german: 'Ihm imponiert die Ruhe.', arabic: 'يثير إعجابه الهدوء.' }
    ]
  }
];

const merkeNotesData = [
  {
    id: 1,
    pageRef: '02/11',
    german: 'Wem? Dativ: der dem, die der, das dem, die Plural den',
    arabic: 'ملاحظة (02/11): نستخدم السؤال Wem؟ لتحديد المفعول به في حالة الداتيف'
  },
  {
    id: 2,
    pageRef: '03/11',
    german: 'ich mir, du dir, er ihm, sie ihr, es ihm, wir uns, ihr euch, sie ihnen, Sie Ihnen',
    arabic: 'ملاحظة (03/11): الضمائر الشخصية في حالة الداتيف'
  },
  {
    id: 3,
    pageRef: '04/11',
    german: 'mein Vater meinem Vater, meine Mutter meiner Mutter, mein Kind meinem Kind, meine Freunde meinen Freunden',
    arabic: 'ملاحظة (04/11): أدوات الملكية في حالة الداتيف مع إضافة n في الجمع'
  },
  {
    id: 4,
    pageRef: '05/11',
    german: 'Die Verben verlangen ein Dativobjekt (Wem?).',
    arabic: 'ملاحظة (05/11): الأفعال تتطلب المفعول به في حالة الداتيف للشخص المتأثر أو المعني'
  },
  {
    id: 5,
    pageRef: '06/11',
    german: 'wehtun tut weh: Mein Kopf tut mir weh. Meine Beine tun mir weh.',
    arabic: 'ملاحظة (06/11): مع الأفعال المنفصلة ينفصل الجزء الأول ويأتي في نهاية الجملة الرئيسية'
  },
  {
    id: 6,
    pageRef: '07/11',
    german: 'Dativ Plural: die Kinder den Kindern, die Musiker den Musikern, die Frauen den Frauen, die Autos den Autos',
    arabic: 'ملاحظة (07/11): الداتيف في الجمع بإضافة n ما لم ينتهِ الجمع أصلًا بـ n أو s'
  },
  {
    id: 7,
    pageRef: '08/11',
    german: 'entkommen ist entkommen, entgehen ist entgangen, ausweichen ist ausgewichen, widerstehen hat widerstanden, standhalten hat standgehalten',
    arabic: 'ملاحظة (08/11): الأفعال القابلة وغير القابلة للانفصال مع المضارع والماضي التام'
  },
  {
    id: 8,
    pageRef: '09/11',
    german: 'auffallen ist aufgefallen, einfallen ist eingefallen, leidtun hat leidgetan, guttun hat gutgetan, gelingen ist gelungen',
    arabic: 'ملاحظة (09/11): صياغة الماضي التام مع sein أو haben حسب الفعل'
  },
  {
    id: 9,
    pageRef: '10/11',
    german: 'jemandem an etwas mangeln: Es mangelt mir an Zeit. gelingen, misslingen, genügen, reichen',
    arabic: 'ملاحظة (10/11): نستخدم مع mangeln صيغة jemandem وأفعال متشابهة في الداتيف'
  },
  {
    id: 10,
    pageRef: '11/11',
    german: 'ein Mann einem Mann, eine Frau einer Frau, ein Kind einem Kind, Dativ Wem? 50 Verben geschafft!',
    arabic: 'ملاحظة (11/11): أدوات التنكير في حالة الداتيف — لقد تعلمت 50 فعلًا مع الداتيف!'
  }
];

function SentenceRowItem({ sentence, speakGerman, renderColoredSentence }) {
  const rowRef = useRef(null);
  const arabicRef = useRef(null);
  const germanRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const checkWrap = () => {
      if (!rowRef.current || !arabicRef.current || !germanRef.current) return;
      const arabicHeight = arabicRef.current.offsetHeight;
      const germanHeight = germanRef.current.offsetHeight;
      const rowWidth = rowRef.current.clientWidth;
      const arabicWidth = arabicRef.current.scrollWidth;
      const germanWidth = germanRef.current.scrollWidth;

      const isWrapped =
        arabicHeight > 36 ||
        germanHeight > 36 ||
        arabicWidth + germanWidth + 34 > rowWidth;

      setStacked(isWrapped);
    };

    checkWrap();
    window.addEventListener('resize', checkWrap);
    return () => window.removeEventListener('resize', checkWrap);
  }, [sentence.arabic, sentence.german]);

  return (
    <div
      ref={rowRef}
      className={`sentence-row ${stacked ? 'is-stacked' : ''}`}
      onClick={() => speakGerman(sentence.german)}
    >
      <div ref={arabicRef} className="sentence-arabic">
        {sentence.arabic}
      </div>
      <div ref={germanRef} className="sentence-german">
        {renderColoredSentence(sentence.german)}
      </div>
    </div>
  );
}

function NoteRowItem({ note, speakGerman, renderColoredSentence }) {
  const rowRef = useRef(null);
  const arabicRef = useRef(null);
  const germanRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const checkWrap = () => {
      if (!rowRef.current || !arabicRef.current || !germanRef.current) return;
      const arabicHeight = arabicRef.current.offsetHeight;
      const germanHeight = germanRef.current.offsetHeight;
      const rowWidth = rowRef.current.clientWidth;
      const arabicWidth = arabicRef.current.scrollWidth;
      const germanWidth = germanRef.current.scrollWidth;

      const isWrapped =
        arabicHeight > 36 ||
        germanHeight > 36 ||
        arabicWidth + germanWidth + 34 > rowWidth;

      setStacked(isWrapped);
    };

    checkWrap();
    window.addEventListener('resize', checkWrap);
    return () => window.removeEventListener('resize', checkWrap);
  }, [note.arabic, note.german]);

  return (
    <div
      ref={rowRef}
      className={`sentence-row ${stacked ? 'is-stacked' : ''}`}
      onClick={() => speakGerman(note.german)}
    >
      <div ref={arabicRef} className="sentence-arabic">
        {note.arabic}
      </div>
      <div ref={germanRef} className="sentence-german">
        {renderColoredSentence(note.german)}
      </div>
    </div>
  );
}

export default function DativVerbenPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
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

  const renderColoredDativWord = (germanStr) => {
    return <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const dativMarkers = [
      'dem', 'der', 'den',
      'mir', 'dir', 'ihm', 'ihr', 'uns', 'euch', 'ihnen',
      'meinem', 'meiner', 'meinen',
      'deinem', 'deiner', 'deinen',
      'seinem', 'seiner', 'seinen',
      'ihrem', 'ihrer', 'ihren',
      'unserem', 'unserer', 'unseren',
      'eurem', 'eurer', 'euren',
      'keinem', 'keiner', 'keinen',
      'einem', 'einer',
      'mit', 'bei', 'nach', 'zu', 'von', 'aus',
      'wem', 'dativ', 'dativobjekt'
    ];
    return sentenceStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|]/g, '').toLowerCase();
      if (dativMarkers.includes(clean)) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = dativVerbenData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sentences.some(
        (s) =>
          s.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.arabic.includes(searchTerm)
      )
  );

  const filteredNotes = merkeNotesData.filter(
    (n) =>
      n.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.arabic.includes(searchTerm) ||
      n.pageRef.includes(searchTerm)
  );

  let lastCategoryNum = null;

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
          margin-bottom: 24px;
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
        .conversion-table-wrapper {
          width: 90%;
          max-width: 90%;
          margin: 0 auto 28px auto;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 12px 10px;
          box-sizing: border-box;
          overflow-x: auto;
        }
        .conversion-table-title {
          text-align: center;
          font-size: 0.96rem;
          font-weight: 900;
          color: #22c55e;
          margin-bottom: 10px;
        }
        .conversion-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.78rem;
        }
        .conversion-table th,
        .conversion-table td {
          border: 1px dashed rgba(148, 163, 184, 0.55);
          padding: 6px 6px;
          vertical-align: middle;
        }
        .conversion-table th {
          font-weight: 900;
          color: #22c55e;
          text-align: center;
        }
        .conversion-type-cell {
          text-align: right;
          font-weight: 800;
          line-height: 1.35;
        }
        .conversion-ltr-cell {
          direction: ltr;
          text-align: center;
          font-weight: 700;
          white-space: nowrap;
        }
        .category-heading {
          text-align: center;
          font-size: 1.0rem;
          font-weight: 900;
          margin: 30px 0 15px 0;
          color: #22c55e;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .category-badge {
          background-color: #ff3333;
          color: #ffffff;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          min-width: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 28px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 18px 16px 14px 16px;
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
          margin-bottom:15px;
        }
        .vocab-card:hover {
          border-color: #22c55e;
        }
        .top-speaker-badge {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          pointer-events: none;
          font-size: 24px;
          line-height: 1;
        }
        .speaker-flip-left {
          display: inline-block;
          transform: none;
        }
        .vocab-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          margin-bottom: 6px;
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
        .arabic-word {
          font-size: 1.05rem;
          font-weight: 900;
          text-align: right;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .german-word {
          font-size: 1.0rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          display: flex;
          align-items: center;
        }
        .sentences-box {
          width: 100%;
          margin-top: 12px;
          margin-bottom: 10px;
          padding-top: 10px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .sentence-row {
          width: 100%;
          padding: 10px 14px;
          border-radius: 30px 6px;
          border: 1px solid rgba(34, 197, 94, 0.45);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
        }
        .sentence-row.is-stacked {
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.92rem;
          font-weight: 800;
          line-height: 1.5;
          flex-shrink: 0;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.5;
          word-break: break-word;
          overflow-wrap: anywhere;
          flex: 1;
        }
        .sentence-row.is-stacked .sentence-arabic {
          width: 100%;
          text-align: right;
        }
        .sentence-row.is-stacked .sentence-german {
          width: 100%;
          text-align: left;
        }
        .toggle-sentences-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 999px;
          padding: 5px 18px;
          font-size: 0.78rem;
          font-weight: 900;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          line-height: 1.25;
        }
        .toggle-sentences-btn.show-btn {
          background-color: #16a34a;
          border-radius:30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
        }
        .merke-section {
          width: 90%;
          max-width: 90%;
          margin: 35px auto 0 auto;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 20px 16px;
          box-sizing: border-box;
        }
        .merke-title {
          text-align: center;
          font-size: 1.05rem;
          font-weight: 900;
          color: #22c55e;
          margin-bottom: 16px;
        }
        .merke-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
      `}
      </style>

      <h1 className="page-title">أفعال الداتيف (Verben mit Dativ)</h1>

      {/* حقل البحث */}
      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن فعل أو جملة أو ملاحظة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* جدول التحويل من الأكوزاتيف إلى الداتيف */}
      <div className="conversion-table-wrapper">
        <div className="conversion-table-title">مقارنة التحويل: الأكوزاتيف مقابل الداتيف</div>
        <table className="conversion-table">
          <thead>
            <tr>
              <th>الحالة</th>
              <th>الأكوزاتيف</th>
              <th>الداتيف</th>
            </tr>
          </thead>
          <tbody>
            {dativConversionsData.map((row, idx) => (
              <tr key={idx}>
                <td className="conversion-type-cell">{row.type}</td>
                <td className="conversion-ltr-cell" onClick={() => speakGerman(row.akkusativ)}>
                  {row.akkusativ}
                </td>
                <td className="conversion-ltr-cell" onClick={() => speakGerman(row.dativ)}>
                  {renderColoredSentence(row.dativ)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* حاوية الكروت */}
      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          const sentences = item.sentences || [];

          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-heading">
                  <span className="category-badge">{item.categoryNum}</span>
                  <span>{item.categoryTitle}</span>
                </div>
              )}
              <div
                className="vocab-card"
                onClick={() => speakGerman(item.german)}
              >
                {/* رقم الكارت */}
                <div className="item-number">{item.id}</div>

                {/* علامة السماعة في المنتصف من فوق وباصة شمال بحجم 24px */}
                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                {/* الكلمات */}
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredDativWord(item.german)}</div>
                </div>

                {/* الجمل الخاصة بالكلمة عند فتحها */}
                {isOpen && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <SentenceRowItem
                        key={idx}
                        sentence={s}
                        speakGerman={speakGerman}
                        renderColoredSentence={renderColoredSentence}
                      />
                    ))}
                  </div>
                )}

                {/* زر إظهار / إخفاء الجمل */}
                <button
                  type="button"
                  onClick={(e) => toggleCardSentences(item.id, e)}
                  className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                >
                  {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                </button>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {/* الملاحظات في آخر الصفحة بالترتيب */}
      {filteredNotes.length > 0 && (
        <div className="merke-section">
          <div className="merke-title">ملاحظات نهاية الصفحات (Merke) بالترتيب</div>
          <div className="merke-list">
            {filteredNotes.map((note) => (
              <NoteRowItem
                key={note.id}
                note={note}
                speakGerman={speakGerman}
                renderColoredSentence={renderColoredSentence}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}