import React, { useState } from 'react';

const verkehrUndReisenData = [
  { id: 1, article: 'die', word: 'Bushaltestelle', arabic: 'موقف الباص', sentences: [{ german: 'Die Bushaltestelle ist dort.', arabic: 'موقف الباص هناك.' }, { german: 'Ich warte an der Bushaltestelle.', arabic: 'أنتظر عند موقف الباص.' }] },
  { id: 2, article: 'das', word: 'Verkehrsmittel', arabic: 'وسيلة المواصلات', sentences: [{ german: 'Der Bus ist ein Verkehrsmittel.', arabic: 'الباص وسيلة مواصلات.' }, { german: 'Ich nutze öffentliche Verkehrsmittel.', arabic: 'أستخدم وسائل النقل العامة.' }] },
  { id: 3, article: 'die', word: 'Bahn', arabic: 'السكك الحديد / القطار', sentences: [{ german: 'Die Bahn kommt gleich.', arabic: 'القطار قادم حالًا.' }, { german: 'Wir fahren mit der Bahn.', arabic: 'نسافر بالقطار.' }] },
  { id: 4, article: 'die', word: 'S-Bahn', arabic: 'قطار المدينة السريع', sentences: [{ german: 'Die S-Bahn fährt oft.', arabic: 'قطار المدينة السريع يتحرك كثيرًا.' }, { german: 'Ich nehme die S-Bahn.', arabic: 'أركب قطار المدينة السريع.' }] },
  { id: 5, article: 'der', word: 'ICE', arabic: 'القطار فائق السرعة', sentences: [{ german: 'Der ICE ist schnell.', arabic: 'القطار فائق السرعة سريع.' }, { german: 'Wir fahren mit dem ICE.', arabic: 'نسافر بالقطار فائق السرعة.' }] },
  { id: 6, article: 'der', word: 'Roller', arabic: 'السكوتر', sentences: [{ german: 'Der Roller ist praktisch.', arabic: 'السكوتر عملي.' }, { german: 'Er fährt mit dem Roller.', arabic: 'هو يركب السكوتر.' }] },
  { id: 7, article: 'der', word: 'Hubschrauber', arabic: 'الهليكوبتر', sentences: [{ german: 'Der Hubschrauber fliegt hoch.', arabic: 'الهليكوبتر تطير عاليًا.' }, { german: 'Ich sehe einen Hubschrauber.', arabic: 'أرى مروحية.' }] },
  { id: 8, article: 'die', word: 'Fähre', arabic: 'العبارة', sentences: [{ german: 'Die Fähre fährt zur Insel.', arabic: 'العبارة تذهب إلى الجزيرة.' }, { german: 'Wir nehmen die Fähre.', arabic: 'نركب العبارة.' }] },
  { id: 9, article: 'der', word: 'LKW', arabic: 'الشاحنة', sentences: [{ german: 'Der LKW ist schwer.', arabic: 'الشاحنة ثقيلة.' }, { german: 'Der LKW fährt langsam.', arabic: 'الشاحنة تسير ببطء.' }] },
  { id: 10, article: 'der', word: 'Anhänger', arabic: 'المقطورة', sentences: [{ german: 'Der Anhänger ist voll.', arabic: 'المقطورة ممتلئة.' }, { german: 'Das Auto hat einen Anhänger.', arabic: 'السيارة لها مقطورة.' }] },
  { id: 11, article: 'der', word: 'Reisebus', arabic: 'أتوبيس السياحة', sentences: [{ german: 'Der Reisebus wartet draußen.', arabic: 'أتوبيس السياحة ينتظر بالخارج.' }, { german: 'Wir fahren mit dem Reisebus.', arabic: 'نسافر بأتوبيس السياحة.' }] },
  { id: 12, article: 'der', word: 'Fahrer', arabic: 'السائق', sentences: [{ german: 'Der Fahrer ist nett.', arabic: 'السائق لطيف.' }, { german: 'Der Fahrer kennt den Weg.', arabic: 'السائق يعرف الطريق.' }] },
  { id: 13, article: 'die', word: 'Fahrerin', arabic: 'السائقة', sentences: [{ german: 'Die Fahrerin fährt gut.', arabic: 'السائقة تقود جيدًا.' }, { german: 'Die Fahrerin hält an.', arabic: 'السائقة تتوقف.' }] },
  { id: 14, article: 'der', word: 'Beifahrer', arabic: 'الراكب بجانب السائق', sentences: [{ german: 'Der Beifahrer liest die Karte.', arabic: 'الراكب بجانب السائق يقرأ الخريطة.' }, { german: 'Ich sitze als Beifahrer.', arabic: 'أجلس بجانب السائق.' }] },
  { id: 15, article: 'der', word: 'Fahrgast', arabic: 'الراكب', sentences: [{ german: 'Jeder Fahrgast braucht ein Ticket.', arabic: 'كل راكب يحتاج تذكرة.' }, { german: 'Der Fahrgast steigt ein.', arabic: 'الراكب يصعد.' }] },
  { id: 16, article: 'der', word: 'Passagier', arabic: 'المسافر', sentences: [{ german: 'Die Passagiere warten am Gate.', arabic: 'المسافرون ينتظرون عند البوابة.' }, { german: 'Ich bin Passagier.', arabic: 'أنا مسافر.' }] },
  { id: 17, article: 'der', word: 'Pilot', arabic: 'الطيار', sentences: [{ german: 'Der Pilot fliegt das Flugzeug.', arabic: 'الطيار يقود الطائرة.' }, { german: 'Der Pilot spricht.', arabic: 'الطيار يتحدث.' }] },
  { id: 18, article: 'der', word: 'Schaffner', arabic: 'مراقب التذاكر', sentences: [{ german: 'Der Schaffner prüft die Tickets.', arabic: 'مراقب التذاكر يفحص التذاكر.' }, { german: 'Fragen Sie den Schaffner.', arabic: 'اسأل مراقب التذاكر.' }] },
  { id: 19, article: 'das', word: 'Kennzeichen', arabic: 'لوحة السيارة', sentences: [{ german: 'Das Kennzeichen ist aus Berlin.', arabic: 'لوحة السيارة من برلين.' }, { german: 'Ich merke mir das Kennzeichen.', arabic: 'أحفظ لوحة السيارة.' }] },
  { id: 20, article: 'das', word: 'Lenkrad', arabic: 'الدركسيون', sentences: [{ german: 'Die Hände sind am Lenkrad.', arabic: 'اليدان على الدركسيون.' }, { german: 'Das Lenkrad ist rund.', arabic: 'الدركسيون دائري.' }] },
  { id: 21, article: 'das', word: 'Pedal', arabic: 'الدواسة', sentences: [{ german: 'Er drückt das Pedal.', arabic: 'هو يضغط على الدواسة.' }, { german: 'Das Fahrrad hat zwei Pedale.', arabic: 'الدراجة لها دواستان.' }] },
  { id: 22, article: 'die', word: 'Bremse', arabic: 'الفرامل', sentences: [{ german: 'Die Bremse funktioniert gut.', arabic: 'الفرامل تعمل جيدًا.' }, { german: 'Ich drücke die Bremse.', arabic: 'أضغط على الفرامل.' }] },
  { id: 23, article: 'das', word: 'Gaspedal', arabic: 'دواسة البنزين', sentences: [{ german: 'Nicht zu stark aufs Gaspedal!', arabic: 'لا تضغط بقوة على دواسة البنزين!' }, { german: 'Er tritt das Gaspedal.', arabic: 'هو يضغط دواسة البنزين.' }] },
  { id: 24, article: 'der', word: 'Motor', arabic: 'المحرك', sentences: [{ german: 'Der Motor ist leise.', arabic: 'المحرك هادئ.' }, { german: 'Ich starte den Motor.', arabic: 'أشغّل المحرك.' }] },
  { id: 25, article: 'das', word: 'Rad', arabic: 'العجلة', sentences: [{ german: 'Das Rad ist kaputt.', arabic: 'العجلة معطلة.' }, { german: 'Ein Auto hat vier Räder.', arabic: 'للسيارة أربع عجلات.' }] },
  { id: 26, article: 'der', word: 'Reifen', arabic: 'الإطار', sentences: [{ german: 'Der Reifen hat wenig Luft.', arabic: 'الإطار فيه هواء قليل.' }, { german: 'Wir wechseln den Reifen.', arabic: 'نغير الإطار.' }] },
  { id: 27, article: 'der', word: 'Sitz', arabic: 'المقعد', sentences: [{ german: 'Der Sitz ist bequem.', arabic: 'المقعد مريح.' }, { german: 'Hier ist ein freier Sitz.', arabic: 'يوجد مقعد فارغ هنا.' }] },
  { id: 28, article: 'der', word: 'Sicherheitsgurt', arabic: 'حزام الأمان', sentences: [{ german: 'Bitte den Sicherheitsgurt anlegen.', arabic: 'من فضلك اربط حزام الأمان.' }, { german: 'Der Sicherheitsgurt schützt uns.', arabic: 'حزام الأمان يحمينا.' }] },
  { id: 29, article: 'die', word: 'Scheibe', arabic: 'الزجاج', sentences: [{ german: 'Die Scheibe ist sauber.', arabic: 'الزجاج نظيف.' }, { german: 'Ich putze die Scheibe.', arabic: 'أنظف الزجاج.' }] },
  { id: 30, article: 'der', word: 'Scheinwerfer', arabic: 'الكشاف', sentences: [{ german: 'Die Scheinwerfer sind an.', arabic: 'الكشافات مضاءة.' }, { german: 'In der Nacht brauche ich Scheinwerfer.', arabic: 'في الليل أحتاج الكشافات.' }] },
  { id: 31, article: 'der', word: 'Kofferraum', arabic: 'شنطة السيارة', sentences: [{ german: 'Der Koffer ist im Kofferraum.', arabic: 'الحقيبة في شنطة السيارة.' }, { german: 'Der Kofferraum ist groß.', arabic: 'شنطة السيارة كبيرة.' }] },
  { id: 32, article: 'der', word: 'Tank', arabic: 'التانك', sentences: [{ german: 'Der Tank ist leer.', arabic: 'التانك فارغ.' }, { german: 'Ich fülle den Tank.', arabic: 'أملأ التانك.' }] },
  { id: 33, article: 'das', word: 'Benzin', arabic: 'البنزين', sentences: [{ german: 'Wir brauchen Benzin.', arabic: 'نحتاج بنزين.' }, { german: 'Das Benzin ist teuer.', arabic: 'البنزين غالٍ.' }] },
  { id: 34, article: 'der', word: 'Diesel', arabic: 'الديزل', sentences: [{ german: 'Der Wagen fährt mit Diesel.', arabic: 'السيارة تعمل بالديزل.' }, { german: 'Diesel ist an der Tankstelle.', arabic: 'الديزل في محطة البنزين.' }] },
  { id: 35, article: 'die', word: 'Panne', arabic: 'العطل', sentences: [{ german: 'Wir haben eine Panne.', arabic: 'لدينا عطل.' }, { german: 'Nach der Panne fahren wir weiter.', arabic: 'بعد العطل نكمل السير.' }] },
  { id: 36, article: 'der', word: 'Stau', arabic: 'الزحمة / الازدحام المروري', sentences: [{ german: 'Auf der Autobahn ist Stau.', arabic: 'يوجد ازدحام على الطريق السريع.' }, { german: 'Wir stehen im Stau.', arabic: 'نحن عالقون في الزحمة.' }] },
  { id: 37, article: 'die', word: 'Baustelle', arabic: 'ورشة بناء / طريق تحت الإنشاء', sentences: [{ german: 'Hier ist eine Baustelle.', arabic: 'هنا توجد ورشة بناء.' }, { german: 'Wegen der Baustelle fahren wir langsam.', arabic: 'بسبب ورشة البناء نسير ببطء.' }] },
  { id: 38, article: 'die', word: 'Geschwindigkeit', arabic: 'السرعة', sentences: [{ german: 'Die Geschwindigkeit ist hoch.', arabic: 'السرعة عالية.' }, { german: 'Achte auf die Geschwindigkeit.', arabic: 'انتبه للسرعة.' }] },
  { id: 39, article: 'die', word: 'Höchstgeschwindigkeit', arabic: 'السرعة القصوى', sentences: [{ german: 'Die Höchstgeschwindigkeit ist hundert.', arabic: 'السرعة القصوى مئة.' }, { german: 'Wir fahren unter der Höchstgeschwindigkeit.', arabic: 'نسير أقل من السرعة القصوى.' }] },
  { id: 40, article: 'das', word: 'Verkehrsschild', arabic: 'لافتة المرور', sentences: [{ german: 'Das Verkehrsschild ist neu.', arabic: 'لافتة المرور جديدة.' }, { german: 'Ich sehe das Verkehrsschild.', arabic: 'أرى لافتة المرور.' }] },
  { id: 41, article: 'die', word: 'Verkehrsregel', arabic: 'قاعدة المرور', sentences: [{ german: 'Alle kennen die Verkehrsregeln.', arabic: 'الجميع يعرف قواعد المرور.' }, { german: 'Wir folgen jeder Verkehrsregel.', arabic: 'نتبع كل قاعدة مرور.' }] },
  { id: 42, article: 'die', word: 'Vorfahrt', arabic: 'أولوية المرور', sentences: [{ german: 'Wer hat Vorfahrt?', arabic: 'لمن أولوية المرور؟' }, { german: 'Ich gebe Vorfahrt.', arabic: 'أعطي أولوية المرور.' }] },
  { id: 43, article: 'die', word: 'Einbahnstraße', arabic: 'شارع باتجاه واحد', sentences: [{ german: 'Das ist eine Einbahnstraße.', arabic: 'هذا شارع باتجاه واحد.' }, { german: 'In der Einbahnstraße nur geradeaus.', arabic: 'في الشارع ذي الاتجاه الواحد للأمام فقط.' }] },
  { id: 44, article: 'die', word: 'Sackgasse', arabic: 'شارع مسدود', sentences: [{ german: 'Die Straße ist eine Sackgasse.', arabic: 'الشارع مسدود.' }, { german: 'In der Sackgasse drehen wir um.', arabic: 'في الشارع المسدود نعود للخلف.' }] },
  { id: 45, article: 'die', word: 'Fahrspur', arabic: 'الحارة', sentences: [{ german: 'Bleib auf der rechten Fahrspur.', arabic: 'ابقَ في الحارة اليمنى.' }, { german: 'Die Fahrspur ist frei.', arabic: 'الحارة خالية.' }] },
  { id: 46, article: 'die', word: 'Mautstelle', arabic: 'بوابة الرسوم', sentences: [{ german: 'Wir zahlen an der Mautstelle.', arabic: 'ندفع عند بوابة الرسوم.' }, { german: 'Die Mautstelle ist offen.', arabic: 'بوابة الرسوم مفتوحة.' }] },
  { id: 47, article: 'der', word: 'Fahrschein', arabic: 'تذكرة المواصلات', sentences: [{ german: 'Ich kaufe einen Fahrschein.', arabic: 'أشتري تذكرة مواصلات.' }, { german: 'Zeigen Sie Ihren Fahrschein.', arabic: 'أبرز تذكرتك.' }] },
  { id: 48, article: 'die', word: 'Monatskarte', arabic: 'الاشتراك الشهري', sentences: [{ german: 'Ich habe eine Monatskarte.', arabic: 'لدي اشتراك شهري.' }, { german: 'Die Monatskarte gilt für den Bus.', arabic: 'الاشتراك الشهري صالح للباص.' }] },
  { id: 49, article: 'die', word: 'Tageskarte', arabic: 'تذكرة اليوم', sentences: [{ german: 'Eine Tageskarte ist billig.', arabic: 'تذكرة اليوم رخيصة.' }, { german: 'Wir kaufen eine Tageskarte.', arabic: 'نشتري تذكرة اليوم.' }] },
  { id: 50, article: 'die', word: 'Hinfahrt', arabic: 'رحلة الذهاب', sentences: [{ german: 'Die Hinfahrt dauert eine Stunde.', arabic: 'رحلة الذهاب تستغرق ساعة.' }, { german: 'Auf der Hinfahrt schlafe ich.', arabic: 'في رحلة الذهاب أنام.' }] },
  { id: 51, article: 'die', word: 'Rückfahrt', arabic: 'رحلة العودة', sentences: [{ german: 'Die Rückfahrt ist am Abend.', arabic: 'رحلة العودة في المساء.' }, { german: 'Gute Rückfahrt!', arabic: 'عودة موفقة!' }] },
  { id: 52, article: 'die', word: 'Rückfahrkarte', arabic: 'تذكرة الرجوع', sentences: [{ german: 'Ich brauche eine Rückfahrkarte.', arabic: 'أحتاج تذكرة رجوع.' }, { german: 'Die Rückfahrkarte ist gültig.', arabic: 'تذكرة الرجوع سارية.' }] },
  { id: 53, article: 'die', word: 'Fahrt', arabic: 'الرحلة (بالمواصلات)', sentences: [{ german: 'Die Fahrt war ruhig.', arabic: 'الرحلة كانت هادئة.' }, { german: 'Gute Fahrt!', arabic: 'رحلة سعيدة!' }] },
  { id: 54, article: 'die', word: 'Abfahrt', arabic: 'المغادرة', sentences: [{ german: 'Die Abfahrt ist um acht.', arabic: 'المغادرة الساعة الثامنة.' }, { german: 'Wo ist die Abfahrt?', arabic: 'أين المغادرة؟' }] },
  { id: 55, article: 'die', word: 'Ankunft', arabic: 'الوصول', sentences: [{ german: 'Die Ankunft ist pünktlich.', arabic: 'الوصول في الموعد.' }, { german: 'Wann ist die Ankunft?', arabic: 'متى الوصول؟' }] },
  { id: 56, article: 'die', word: 'Verspätung', arabic: 'التأخير', sentences: [{ german: 'Der Zug hat Verspätung.', arabic: 'القطار متأخر.' }, { german: 'Wie groß ist die Verspätung?', arabic: 'كم مدة التأخير؟' }] },
  { id: 57, article: 'das', word: 'Gleis', arabic: 'الرصيف (للقطار) / خط السكة', sentences: [{ german: 'Der Zug fährt auf Gleis fünf.', arabic: 'القطار يقف على الرصيف الخامس.' }, { german: 'Ich gehe zum Gleis.', arabic: 'أذهب إلى الرصيف.' }] },
  { id: 58, article: 'der', word: 'Bahnsteig', arabic: 'رصيف المحطة', sentences: [{ german: 'Wir warten auf dem Bahnsteig.', arabic: 'ننتظر على رصيف المحطة.' }, { german: 'Der Bahnsteig ist voll.', arabic: 'الرصيف مزدحم.' }] },
  { id: 59, article: 'der', word: 'Wagen', arabic: 'عربة القطار / العربية', sentences: [{ german: 'Der Wagen ist sauber.', arabic: 'العربة نظيفة.' }, { german: 'Welcher Wagen ist das?', arabic: 'أي عربة هذه؟' }] },
  { id: 60, article: 'das', word: 'Abteil', arabic: 'الكابينة', sentences: [{ german: 'Das Abteil ist frei.', arabic: 'الكابينة فارغة.' }, { german: 'Wir sitzen im Abteil.', arabic: 'نجلس في الكابينة.' }] },
  { id: 61, article: 'der', word: 'Automat', arabic: 'الماكينة', sentences: [{ german: 'Ich kaufe das Ticket am Automat.', arabic: 'أشتري التذكرة من الماكينة.' }, { german: 'Der Automat funktioniert.', arabic: 'الماكينة تعمل.' }] },
  { id: 62, article: 'der', word: 'Warteraum', arabic: 'صالة الانتظار', sentences: [{ german: 'Wir sitzen im Warteraum.', arabic: 'نجلس في صالة الانتظار.' }, { german: 'Der Warteraum ist warm.', arabic: 'صالة الانتظار دافئة.' }] },
  { id: 63, article: 'der', word: 'Umstieg', arabic: 'التبديل', sentences: [{ german: 'Der Umstieg ist einfach.', arabic: 'التبديل سهل.' }, { german: 'Wir haben wenig Zeit zum Umstieg.', arabic: 'لدينا وقت قليل للتبديل.' }] },
  { id: 64, article: 'die', word: 'Verbindung', arabic: 'الاتصال / الرحلة', sentences: [{ german: 'Die Verbindung ist gut.', arabic: 'الرحلة مناسبة.' }, { german: 'Gibt es eine direkte Verbindung?', arabic: 'هل توجد رحلة مباشرة؟' }] },
  { id: 65, article: 'der', word: 'Flug', arabic: 'الرحلة الجوية', sentences: [{ german: 'Der Flug dauert zwei Stunden.', arabic: 'الرحلة الجوية تستغرق ساعتين.' }, { german: 'Der Flug ist ruhig.', arabic: 'الرحلة الجوية هادئة.' }] },
  { id: 66, article: 'der', word: 'Abflug', arabic: 'الإقلاع', sentences: [{ german: 'Der Abflug ist am Morgen.', arabic: 'الإقلاع في الصباح.' }, { german: 'Wir warten auf den Abflug.', arabic: 'ننتظر الإقلاع.' }] },
  { id: 67, article: 'die', word: 'Landung', arabic: 'الهبوط', sentences: [{ german: 'Die Landung war sanft.', arabic: 'الهبوط كان ناعمًا.' }, { german: 'Nach der Landung steigen wir aus.', arabic: 'بعد الهبوط ننزل.' }] },
  { id: 68, article: 'das', word: 'Gate', arabic: 'البوابة', sentences: [{ german: 'Unser Gate ist Nummer zwölf.', arabic: 'بوابتنا رقم اثني عشر.' }, { german: 'Gehen Sie zum Gate.', arabic: 'اذهب إلى البوابة.' }] },
  { id: 69, article: 'der', word: 'Check-in', arabic: 'تسجيل الوصول', sentences: [{ german: 'Der Check-in beginnt jetzt.', arabic: 'تسجيل الوصول يبدأ الآن.' }, { german: 'Ich mache den Check-in online.', arabic: 'أقوم بتسجيل الوصول أونلاين.' }] },
  { id: 70, article: 'die', word: 'Gepäckausgabe', arabic: 'استلام الحقائب', sentences: [{ german: 'Wo ist die Gepäckausgabe?', arabic: 'أين استلام الحقائب؟' }, { german: 'Wir warten an der Gepäckausgabe.', arabic: 'ننتظر عند استلام الحقائب.' }] },
  { id: 71, article: 'das', word: 'Gepäck', arabic: 'الأمتعة', sentences: [{ german: 'Mein Gepäck ist schwer.', arabic: 'أمتعتي ثقيلة.' }, { german: 'Hast du dein Gepäck?', arabic: 'هل معك أمتعتك؟' }] },
  { id: 72, article: 'das', word: 'Handgepäck', arabic: 'شنطة اليد', sentences: [{ german: 'Das Handgepäck bleibt bei mir.', arabic: 'شنطة اليد تبقى معي.' }, { german: 'Ich habe nur Handgepäck.', arabic: 'معي حقيبة يد فقط.' }] },
  { id: 73, article: 'der', word: 'Reisepass', arabic: 'جواز السفر', sentences: [{ german: 'Vergiss deinen Reisepass nicht!', arabic: 'لا تنسَ جواز سفرك!' }, { german: 'Der Reisepass ist gültig.', arabic: 'جواز السفر سارٍ.' }] },
  { id: 74, article: 'der', word: 'Ausweis', arabic: 'بطاقة الهوية', sentences: [{ german: 'Zeigen Sie Ihren Ausweis.', arabic: 'أبرز بطاقة هويتك.' }, { german: 'Ich habe meinen Ausweis dabei.', arabic: 'بطاقة هويتي معي.' }] },
  { id: 75, article: 'das', word: 'Visum', arabic: 'التأشيرة', sentences: [{ german: 'Ich brauche ein Visum.', arabic: 'أحتاج تأشيرة.' }, { german: 'Das Visum ist fertig.', arabic: 'التأشيرة جاهزة.' }] },
  { id: 76, article: 'die', word: 'Zollkontrolle', arabic: 'الجمارك', sentences: [{ german: 'Die Zollkontrolle dauert kurz.', arabic: 'الجمارك تستغرق وقتًا قصيرًا.' }, { german: 'Wir gehen durch die Zollkontrolle.', arabic: 'نمر عبر الجمارك.' }] },
  { id: 77, article: 'die', word: 'Passkontrolle', arabic: 'مراقبة الجوازات', sentences: [{ german: 'Die Passkontrolle ist dort.', arabic: 'مراقبة الجوازات هناك.' }, { german: 'Warten Sie an der Passkontrolle.', arabic: 'انتظر عند مراقبة الجوازات.' }] },
  { id: 78, article: 'die', word: 'Sicherheitskontrolle', arabic: 'التفتيش الأمني', sentences: [{ german: 'Die Sicherheitskontrolle ist streng.', arabic: 'التفتيش الأمني دقيق.' }, { german: 'Bitte Tasche auf das Band.', arabic: 'من فضلك ضع الحقيبة على السير.' }] },
  { id: 79, article: 'die', word: 'Boardkarte', arabic: 'بطاقة الصعود', sentences: [{ german: 'Hier ist meine Boardkarte.', arabic: 'هذه بطاقة صعودي.' }, { german: 'Zeigen Sie die Boardkarte.', arabic: 'أبرز بطاقة الصعود.' }] },
  { id: 80, article: 'der', word: 'Sitzplatz', arabic: 'رقم المقعد', sentences: [{ german: 'Mein Sitzplatz ist vorn.', arabic: 'مقعدي في الأمام.' }, { german: 'Ich reserviere einen Sitzplatz.', arabic: 'أحجز مقعدًا.' }] },
  { id: 81, article: 'der', word: 'Fensterplatz', arabic: 'مقعد الشباك', sentences: [{ german: 'Ich möchte einen Fensterplatz.', arabic: 'أريد مقعد الشباك.' }, { german: 'Der Fensterplatz ist schön.', arabic: 'مقعد الشباك جميل.' }] },
  { id: 82, article: 'der', word: 'Gangplatz', arabic: 'مقعد الممر', sentences: [{ german: 'Er sitzt am Gangplatz.', arabic: 'هو يجلس في مقعد الممر.' }, { german: 'Der Gangplatz ist frei.', arabic: 'مقعد الممر فارغ.' }] },
  { id: 83, article: 'der', word: 'Urlaub', arabic: 'الإجازة / العطلة', sentences: [{ german: 'Ich habe bald Urlaub.', arabic: 'سأحصل على إجازة قريبًا.' }, { german: 'Wir machen Urlaub am Meer.', arabic: 'نقضي إجازتنا على البحر.' }] },
  { id: 84, article: 'die', word: 'Ferien', arabic: 'العطلة (المدرسية)', sentences: [{ german: 'Die Ferien beginnen morgen.', arabic: 'العطلة تبدأ غدًا.' }, { german: 'In den Ferien reisen wir.', arabic: 'في العطلة نسافر.' }] },
  { id: 85, article: 'der', word: 'Ausflug', arabic: 'الرحلة القصيرة', sentences: [{ german: 'Wir machen einen Ausflug.', arabic: 'نقوم برحلة قصيرة.' }, { german: 'Der Ausflug war toll.', arabic: 'الرحلة كانت رائعة.' }] },
  { id: 86, article: 'die', word: 'Rundreise', arabic: 'الجولة السياحية', sentences: [{ german: 'Die Rundreise dauert eine Woche.', arabic: 'الجولة السياحية تستغرق أسبوعًا.' }, { german: 'Wir buchen eine Rundreise.', arabic: 'نحجز جولة سياحية.' }] },
  { id: 87, article: 'die', word: 'Kreuzfahrt', arabic: 'الرحلة البحرية', sentences: [{ german: 'Eine Kreuzfahrt ist entspannend.', arabic: 'الرحلة البحرية مريحة.' }, { german: 'Sie machen eine Kreuzfahrt.', arabic: 'هم يقومون برحلة بحرية.' }] },
  { id: 88, article: 'die', word: 'Touristin', arabic: 'السائحة', sentences: [{ german: 'Die Touristin macht Fotos.', arabic: 'السائحة تلتقط صورًا.' }, { german: 'Die Touristin fragt nach dem Weg.', arabic: 'السائحة تسأل عن الطريق.' }] },
  { id: 89, article: 'der', word: 'Reiseführer', arabic: 'الدليل السياحي / كتاب الدليل', sentences: [{ german: 'Der Reiseführer hilft uns.', arabic: 'الدليل السياحي يساعدنا.' }, { german: 'Ich lese den Reiseführer.', arabic: 'أقرأ كتاب الدليل السياحي.' }] },
  { id: 90, article: 'die', word: 'Reiseleiterin', arabic: 'مرشدة سياحية', sentences: [{ german: 'Die Reiseleiterin erklärt alles.', arabic: 'المرشدة السياحية تشرح كل شيء.' }, { german: 'Wir folgen der Reiseleiterin.', arabic: 'نتبع المرشدة السياحية.' }] },
  { id: 91, article: 'die', word: 'Buchung', arabic: 'الحجز', sentences: [{ german: 'Die Buchung ist bestätigt.', arabic: 'الحجز مؤكد.' }, { german: 'Ich prüfe meine Buchung.', arabic: 'أراجع حجزي.' }] },
  { id: 92, article: 'die', word: 'Reservierung', arabic: 'الحجز', sentences: [{ german: 'Haben Sie eine Reservierung?', arabic: 'هل لديك حجز؟' }, { german: 'Die Reservierung gilt für zwei.', arabic: 'الحجز لشخصين.' }] },
  { id: 93, article: 'das', word: 'Doppelzimmer', arabic: 'غرفة مزدوجة', sentences: [{ german: 'Wir nehmen ein Doppelzimmer.', arabic: 'نأخذ غرفة مزدوجة.' }, { german: 'Das Doppelzimmer hat Balkon.', arabic: 'الغرفة المزدوجة لها شرفة.' }] },
  { id: 94, article: 'das', word: 'Einzelzimmer', arabic: 'غرفة فردية', sentences: [{ german: 'Ich buche ein Einzelzimmer.', arabic: 'أحجز غرفة فردية.' }, { german: 'Das Einzelzimmer ist ruhig.', arabic: 'الغرفة الفردية هادئة.' }] },
  { id: 95, article: 'das', word: 'Frühstücksbuffet', arabic: 'بوفيه الفطار', sentences: [{ german: 'Das Frühstücksbuffet ist lecker.', arabic: 'بوفيه الفطار لذيذ.' }, { german: 'Es gibt Frühstücksbuffet bis zehn.', arabic: 'يوجد بوفيه فطار حتى العاشرة.' }] },
  { id: 96, article: 'die', word: 'Rezeption', arabic: 'الاستقبال', sentences: [{ german: 'Der Schlüssel ist an der Rezeption.', arabic: 'المفتاح في الاستقبال.' }, { german: 'Ich frage an der Rezeption.', arabic: 'أسأل في الاستقبال.' }] },
  { id: 97, article: 'der', word: 'Zimmerschlüssel', arabic: 'مفتاح الغرفة', sentences: [{ german: 'Hier ist dein Zimmerschlüssel.', arabic: 'هذا مفتاح غرفتك.' }, { german: 'Ich gebe den Zimmerschlüssel ab.', arabic: 'أسلم مفتاح الغرفة.' }] },
  { id: 98, article: 'die', word: 'Übernachtung', arabic: 'المبيت', sentences: [{ german: 'Eine Übernachtung kostet wenig.', arabic: 'المبيت يكلف قليلًا.' }, { german: 'Wir planen zwei Übernachtungen.', arabic: 'نخطط لليلتين.' }] },
  { id: 99, article: 'die', word: 'Unterkunft', arabic: 'الإقامة', sentences: [{ german: 'Die Unterkunft ist sauber.', arabic: 'مكان الإقامة نظيف.' }, { german: 'Wir suchen eine Unterkunft.', arabic: 'نبحث عن مكان إقامة.' }] },
  { id: 100, article: 'der', word: 'Schlafsack', arabic: 'كيس النوم', sentences: [{ german: 'Der Schlafsack ist warm.', arabic: 'كيس النوم دافئ.' }, { german: 'Ich packe den Schlafsack ein.', arabic: 'أحزم كيس النوم.' }] },
  { id: 101, article: 'das', word: 'Souvenir', arabic: 'الهدية التذكارية', sentences: [{ german: 'Ich kaufe ein Souvenir.', arabic: 'أشتري هدية تذكارية.' }, { german: 'Das Souvenir ist klein.', arabic: 'الهدية التذكارية صغيرة.' }] },
  { id: 102, article: 'das', word: 'Foto', arabic: 'الصورة', sentences: [{ german: 'Das Foto ist schön.', arabic: 'الصورة جميلة.' }, { german: 'Machen wir ein Foto?', arabic: 'هل نلتقط صورة؟' }] },
  { id: 103, article: 'die', word: 'Kamera', arabic: 'الكاميرا', sentences: [{ german: 'Meine Kamera ist neu.', arabic: 'كاميرتي جديدة.' }, { german: 'Vergiss die Kamera nicht.', arabic: 'لا تنسَ الكاميرا.' }] },
  { id: 104, article: 'die', word: 'Postkarte', arabic: 'الكارت بوستال', sentences: [{ german: 'Ich schreibe eine Postkarte.', arabic: 'أكتب بطاقة بريدية.' }, { german: 'Die Postkarte geht nach Hause.', arabic: 'البطاقة البريدية إلى المنزل.' }] },
  { id: 105, article: 'die', word: 'Währung', arabic: 'العملة', sentences: [{ german: 'Welche Währung ist das?', arabic: 'ما هذه العملة؟' }, { german: 'Der Euro ist eine Währung.', arabic: 'اليورو عملة.' }] },
  { id: 106, article: 'der', word: 'Wechselkurs', arabic: 'سعر الصرف', sentences: [{ german: 'Der Wechselkurs ist gut.', arabic: 'سعر الصرف جيد.' }, { german: 'Wie ist der Wechselkurs?', arabic: 'كم سعر الصرف؟' }] },
  { id: 107, article: 'das', word: 'Wetter', arabic: 'الطقس', sentences: [{ german: 'Das Wetter ist heute gut.', arabic: 'الطقس اليوم جيد.' }, { german: 'Wie ist das Wetter?', arabic: 'كيف الطقس؟' }] },
  { id: 108, article: 'die', word: 'Sonne', arabic: 'الشمس', sentences: [{ german: 'Die Sonne scheint.', arabic: 'الشمس مشرقة.' }, { german: 'Wir genießen die Sonne.', arabic: 'نستمتع بالشمس.' }] },
  { id: 109, article: 'das', word: 'Navi', arabic: 'الجي بي إس', sentences: [{ german: 'Das Navi zeigt den Weg.', arabic: 'الجي بي إس يوضح الطريق.' }, { german: 'Ich schalte das Navi ein.', arabic: 'أشغّل الجي بي إس.' }] },
  { id: 110, article: 'die', word: 'Route', arabic: 'المسار', sentences: [{ german: 'Die Route ist kurz.', arabic: 'المسار قصير.' }, { german: 'Wir folgen der Route.', arabic: 'نتبع المسار.' }] },
  { id: 111, article: 'die', word: 'Strecke', arabic: 'المسافة / المسار', sentences: [{ german: 'Die Strecke ist lang.', arabic: 'المسافة طويلة.' }, { german: 'Wir schaffen die Strecke.', arabic: 'نقطع المسافة.' }] },
  { id: 112, article: 'der', word: 'Start', arabic: 'البداية', sentences: [{ german: 'Der Start ist um neun.', arabic: 'البداية الساعة التاسعة.' }, { german: 'Alles bereit zum Start.', arabic: 'كل شيء جاهز للبداية.' }] },
  { id: 113, article: 'das', word: 'Ende', arabic: 'النهاية', sentences: [{ german: 'Am Ende biegen wir ab.', arabic: 'في النهاية ننعطف.' }, { german: 'Das ist das Ende.', arabic: 'هذه هي النهاية.' }] },
  { id: 114, article: 'die', word: 'Mitte', arabic: 'المنتصف', sentences: [{ german: 'Der Brunnen steht in der Mitte.', arabic: 'النافورة في المنتصف.' }, { german: 'In der Mitte ist Platz.', arabic: 'في المنتصف يوجد مكان.' }] },
  { id: 115, article: 'der', word: 'Notruf', arabic: 'رقم الطوارئ', sentences: [{ german: 'Ruf den Notruf!', arabic: 'اتصل برقم الطوارئ!' }, { german: 'Der Notruf hilft sofort.', arabic: 'الطوارئ تساعد فورًا.' }] },
  { id: 116, article: 'der', word: 'Pass', arabic: 'جواز السفر / الممر الجبلي', sentences: [{ german: 'Ich zeige meinen Pass.', arabic: 'أبرز جواز سفري.' }, { german: 'Der Pass ist im Rucksack.', arabic: 'الجواز في حقيبة الظهر.' }] },
  { id: 117, article: 'der', word: 'Anschluss', arabic: 'مواصلة الربط', sentences: [{ german: 'Ich habe einen Anschluss.', arabic: 'لدي مواصلة ربط.' }, { german: 'Der Anschluss wartet nicht.', arabic: 'مواصلة الربط لا تنتظر.' }] },
  { id: 118, article: 'die', word: 'Stadtbesichtigung', arabic: 'الجولة السياحية في المدينة', sentences: [{ german: 'Heute machen wir eine Stadtbesichtigung.', arabic: 'اليوم نقوم بجولة سياحية في المدينة.' }, { german: 'Die Stadtbesichtigung ist toll.', arabic: 'الجولة السياحية رائعة.' }] },
  { id: 119, article: '', word: 'reisen', arabic: 'يسافر', sentences: [{ german: 'Ich reise gern.', arabic: 'أحب السفر.' }, { german: 'Wir reisen nach Schweiz.', arabic: 'نسافر إلى سويسرا.' }] },
  { id: 120, article: '', word: 'fahren', arabic: 'يسوق / يسافر بوسيلة', sentences: [{ german: 'Ich fahre mit dem Bus.', arabic: 'أسافر بالباص.' }, { german: 'Er fährt schnell.', arabic: 'هو يسوق بسرعة.' }] },
  { id: 121, article: '', word: 'fliegen', arabic: 'يطير / يسافر جوًا', sentences: [{ german: 'Wir fliegen nach Berlin.', arabic: 'نسافر جوًا إلى برلين.' }, { german: 'Der Vogel fliegt.', arabic: 'الطائر يطير.' }] },
  { id: 122, article: '', word: 'segeln', arabic: 'يبحر', sentences: [{ german: 'Wir segeln auf dem Meer.', arabic: 'نبحر في البحر.' }, { german: 'Das Boot segelt gut.', arabic: 'القارب يبحر جيدًا.' }] },
  { id: 123, article: '', word: 'steigen', arabic: 'يصعد', sentences: [{ german: 'Wir steigen auf den Berg.', arabic: 'نصعد إلى الجبل.' }, { german: 'Die Preise steigen.', arabic: 'الأسعار ترتفع.' }] },
  { id: 124, article: '', word: 'einsteigen', arabic: 'يركب', sentences: [{ german: 'Bitte schnell einsteigen!', arabic: 'من فضلك اركب بسرعة!' }, { german: 'Ich steige in den Zug ein.', arabic: 'أركب القطار.' }] },
  { id: 125, article: '', word: 'aussteigen', arabic: 'ينزل', sentences: [{ german: 'Hier steige ich aus.', arabic: 'هنا أنزل.' }, { german: 'Alle steigen aus.', arabic: 'الجميع ينزل.' }] },
  { id: 126, article: '', word: 'umsteigen', arabic: 'يغيّر المواصلة', sentences: [{ german: 'Ich muss hier umsteigen.', arabic: 'يجب أن أغير المواصلة هنا.' }, { german: 'Wo steige ich um?', arabic: 'أين أغير المواصلة؟' }] },
  { id: 127, article: '', word: 'abfahren', arabic: 'يغادر (بوسيلة)', sentences: [{ german: 'Der Bus fährt gleich ab.', arabic: 'الباص يغادر حالًا.' }, { german: 'Wann fahren wir ab?', arabic: 'متى نغادر؟' }] },
  { id: 128, article: '', word: 'abfliegen', arabic: 'يقلع', sentences: [{ german: 'Das Flugzeug fliegt pünktlich ab.', arabic: 'الطائرة تقلع في موعدها.' }, { german: 'Wir fliegen morgen ab.', arabic: 'نقلع غدًا.' }] },
  { id: 129, article: '', word: 'landen', arabic: 'يهبط', sentences: [{ german: 'Wir landen in zehn Minuten.', arabic: 'نهبط خلال عشر دقائق.' }, { german: 'Das Flugzeug landet sicher.', arabic: 'الطائرة تهبط بأمان.' }] },
  { id: 130, article: '', word: 'erkunden', arabic: 'يستكشف', sentences: [{ german: 'Wir erkunden die Stadt.', arabic: 'نستكشف المدينة.' }, { german: 'Er erkundet die Gegend.', arabic: 'هو يستكشف المنطقة.' }] },
  { id: 131, article: '', word: 'entdecken', arabic: 'يكتشف', sentences: [{ german: 'Ich entdecke ein neues Café.', arabic: 'أكتشف مقهى جديدًا.' }, { german: 'Wir entdecken schöne Orte.', arabic: 'نكتشف أماكن جميلة.' }] },
  { id: 132, article: '', word: 'verpassen', arabic: 'يفوّت', sentences: [{ german: 'Ich möchte den Zug nicht verpassen.', arabic: 'لا أريد أن أفوّت القطار.' }, { german: 'Wir haben den Bus verpasst.', arabic: 'فاتنا الباص.' }] },
  { id: 133, article: '', word: 'warten', arabic: 'ينتظر', sentences: [{ german: 'Ich warte auf dich.', arabic: 'أنتظرك.' }, { german: 'Wir warten am Bahnhof.', arabic: 'ننتظر في المحطة.' }] },
  { id: 134, article: '', word: 'buchen', arabic: 'يحجز', sentences: [{ german: 'Ich buche ein Zimmer.', arabic: 'أحجز غرفة.' }, { german: 'Wir buchen online.', arabic: 'نحجز أونلاين.' }] },
  { id: 135, article: '', word: 'reservieren', arabic: 'يحجز', sentences: [{ german: 'Ich möchte einen Tisch reservieren.', arabic: 'أريد حجز طاولة.' }, { german: 'Der Platz ist reserviert.', arabic: 'المكان محجوز.' }] },
  { id: 136, article: '', word: 'stornieren', arabic: 'يلغي الحجز', sentences: [{ german: 'Ich muss das Hotel stornieren.', arabic: 'يجب أن ألغي حجز الفندق.' }, { german: 'Kann ich kostenlos stornieren?', arabic: 'هل يمكن الإلغاء مجانًا؟' }] },
  { id: 137, article: '', word: 'verreisen', arabic: 'يسافر بعيدًا', sentences: [{ german: 'Im Sommer verreisen wir.', arabic: 'في الصيف نسافر بعيدًا.' }, { german: 'Sie verreist gern.', arabic: 'هي تحب السفر.' }] },
  { id: 138, article: '', word: 'packen', arabic: 'يحزم', sentences: [{ german: 'Ich packe den Koffer.', arabic: 'أحزم الحقيبة.' }, { german: 'Hast du schon gepackt?', arabic: 'هل حزمت أمتعتك؟' }] },
  { id: 139, article: '', word: 'auspacken', arabic: 'يفك الشنط', sentences: [{ german: 'Wir packen die Koffer aus.', arabic: 'نفرغ الحقائب.' }, { german: 'Ich packe gleich aus.', arabic: 'سأفرغ الشنط حالًا.' }] },
  { id: 140, article: '', word: 'parken', arabic: 'يركن', sentences: [{ german: 'Wo kann ich parken?', arabic: 'أين يمكنني الركن؟' }, { german: 'Er parkt das Auto.', arabic: 'هو يركن السيارة.' }] },
  { id: 141, article: '', word: 'tanken', arabic: 'يملأ البنزين', sentences: [{ german: 'Wir müssen tanken.', arabic: 'يجب أن نملأ البنزين.' }, { german: 'Ich tanke an der Tankstelle.', arabic: 'أملأ الوقود من المحطة.' }] },
  { id: 142, article: '', word: 'bremsen', arabic: 'يضغط على الفرامل', sentences: [{ german: 'Bitte rechtzeitig bremsen.', arabic: 'من فضلك اضغط الفرامل في الوقت المناسب.' }, { german: 'Der Fahrer bremst.', arabic: 'السائق يضغط الفرامل.' }] },
  { id: 143, article: '', word: 'überholen', arabic: 'يتخطى', sentences: [{ german: 'Hier darf man nicht überholen.', arabic: 'غير مسموح بالتخطي هنا.' }, { german: 'Das Auto überholt.', arabic: 'السيارة تتخطى.' }] },
  { id: 144, article: '', word: 'anhalten', arabic: 'يوقف / يتوقف', sentences: [{ german: 'Der Bus hält hier an.', arabic: 'الباص يتوقف هنا.' }, { german: 'Bitte anhalten!', arabic: 'توقف من فضلك!' }] },
  { id: 145, article: '', word: 'starten', arabic: 'يشغّل / ينطلق', sentences: [{ german: 'Wir starten früh.', arabic: 'ننطلق مبكرًا.' }, { german: 'Der Motor startet.', arabic: 'المحرك يعمل.' }] },
  { id: 146, article: '', word: 'losfahren', arabic: 'ينطلق', sentences: [{ german: 'Wann fahren wir los?', arabic: 'متى ننطلق؟' }, { german: 'Wir fahren gleich los.', arabic: 'ننطلق حالًا.' }] },
  { id: 147, article: '', word: 'zurückfahren', arabic: 'يرجع', sentences: [{ german: 'Heute fahren wir zurück.', arabic: 'اليوم نرجع.' }, { german: 'Ich fahre morgen zurück.', arabic: 'أرجع غدًا.' }] },
  { id: 148, article: '', word: 'mitnehmen', arabic: 'يأخذ معه', sentences: [{ german: 'Nimm deinen Pass mit!', arabic: 'خذ جواز سفرك معك!' }, { german: 'Ich nehme Wasser mit.', arabic: 'آخذ ماءً معي.' }] },
  { id: 149, article: '', word: 'abholen', arabic: 'يستقبل / يأخذ من مكان', sentences: [{ german: 'Ich hole dich am Bahnhof ab.', arabic: 'أستقبلك في المحطة.' }, { german: 'Er holt das Gepäck ab.', arabic: 'هو يستلم الأمتعة.' }] },
  { id: 150, article: '', word: 'bringen', arabic: 'يوصّل', sentences: [{ german: 'Ich bringe dich zum Hotel.', arabic: 'أوصلك إلى الفندق.' }, { german: 'Bringst du den Koffer?', arabic: 'هل تحضر الحقيبة؟' }] },
  { id: 151, article: '', word: 'besichtigen', arabic: 'يزور (معلم)', sentences: [{ german: 'Wir besichtigen das Schloss.', arabic: 'نزور القصر.' }, { german: 'Sie besichtigen die Altstadt.', arabic: 'هم يزورون المدينة القديمة.' }] },
  { id: 152, article: '', word: 'besuchen', arabic: 'يزور', sentences: [{ german: 'Ich besuche Freunde.', arabic: 'أزور أصدقاء.' }, { german: 'Wir besuchen das Museum.', arabic: 'نزور المتحف.' }] },
  { id: 153, article: '', word: 'erleben', arabic: 'يعيش تجربة', sentences: [{ german: 'Wir erleben viel.', arabic: 'نعيش تجارب كثيرة.' }, { german: 'Das war ein tolles Erlebnis.', arabic: 'كانت تجربة رائعة.' }] },
  { id: 154, article: '', word: 'fotografieren', arabic: 'يصوّر', sentences: [{ german: 'Ich fotografiere den Turm.', arabic: 'أصوّر البرج.' }, { german: 'Darf ich fotografieren?', arabic: 'هل يمكنني التصوير؟' }] },
  { id: 155, article: '', word: 'zelten', arabic: 'يخيّم', sentences: [{ german: 'Wir zelten am See.', arabic: 'نخيّم عند البحيرة.' }, { german: 'Zelten ist im Sommer schön.', arabic: 'التخييم جميل في الصيف.' }] },
  { id: 156, article: '', word: 'zu Fuß', arabic: 'سيرًا على الأقدام', sentences: [{ german: 'Ich gehe zu Fuß.', arabic: 'أذهب سيرًا على الأقدام.' }, { german: 'Es ist nah zu Fuß.', arabic: 'قريب سيرًا على الأقدام.' }] },
  { id: 157, article: '', word: 'einfach', arabic: 'ذهاب فقط / سهل', sentences: [{ german: 'Ein Ticket einfach, bitte.', arabic: 'تذكرة ذهاب فقط من فضلك.' }, { german: 'Der Weg ist einfach.', arabic: 'الطريق سهل.' }] },
  { id: 158, article: '', word: 'hin und zurück', arabic: 'ذهاب وعودة', sentences: [{ german: 'Ich möchte hin und zurück.', arabic: 'أريد ذهابًا وعودة.' }, { german: 'Hin und zurück ist billiger.', arabic: 'الذهاب والعودة أرخص.' }] },
  { id: 159, article: '', word: 'nah', arabic: 'قريب', sentences: [{ german: 'Der Bahnhof ist nah.', arabic: 'المحطة قريبة.' }, { german: 'Das Hotel ist ganz nah.', arabic: 'الفندق قريب جدًا.' }] },
  { id: 160, article: '', word: 'weit', arabic: 'بعيد', sentences: [{ german: 'Der Flughafen ist weit.', arabic: 'المطار بعيد.' }, { german: 'Wie weit ist es?', arabic: 'كم المسافة؟' }] },
  { id: 161, article: '', word: 'pünktlich', arabic: 'في الموعد', sentences: [{ german: 'Der Zug ist pünktlich.', arabic: 'القطار في موعده.' }, { german: 'Komm bitte pünktlich.', arabic: 'تعال في الموعد من فضلك.' }] },
  { id: 162, article: '', word: 'verspätet', arabic: 'متأخر', sentences: [{ german: 'Der Flug ist verspätet.', arabic: 'الرحلة متأخرة.' }, { german: 'Wir sind verspätet.', arabic: 'نحن متأخرون.' }] },
  { id: 163, article: '', word: 'direkt', arabic: 'مباشر', sentences: [{ german: 'Das ist ein Direktzug.', arabic: 'هذا قطار مباشر.' }, { german: 'Wir fliegen direkt.', arabic: 'نطير مباشرة.' }] },
  { id: 164, article: '', word: 'schnell', arabic: 'سريع', sentences: [{ german: 'Der ICE ist schnell.', arabic: 'القطار سريع.' }, { german: 'Gehen wir schnell!', arabic: 'لنمشِ بسرعة!' }] },
  { id: 165, article: '', word: 'langsam', arabic: 'بطيء', sentences: [{ german: 'Bitte fahren Sie langsam.', arabic: 'من فضلك قد ببطء.' }, { german: 'Der Bus fährt langsam.', arabic: 'الباص يسير ببطء.' }] },
  { id: 166, article: '', word: 'gefährlich', arabic: 'خطر', sentences: [{ german: 'Die Kreuzung ist gefährlich.', arabic: 'التقاطع خطر.' }, { german: 'Das ist zu gefährlich.', arabic: 'هذا خطير جدًا.' }] },
  { id: 167, article: '', word: 'sicher', arabic: 'آمن', sentences: [{ german: 'Der Weg ist sicher.', arabic: 'الطريق آمن.' }, { german: 'Wir sind sicher angekommen.', arabic: 'وصلنا بأمان.' }] },
  { id: 168, article: '', word: 'frei', arabic: 'فاضي / حر', sentences: [{ german: 'Ist dieser Platz frei?', arabic: 'هل هذا المقعد فارغ؟' }, { german: 'Morgen habe ich frei.', arabic: 'غدًا إجازتي.' }] },
  { id: 169, article: '', word: 'besetzt', arabic: 'مشغول', sentences: [{ german: 'Der Platz ist besetzt.', arabic: 'المقعد مشغول.' }, { german: 'Das Abteil ist besetzt.', arabic: 'الكابينة مشغولة.' }] },
  { id: 170, article: '', word: 'gültig', arabic: 'ساري', sentences: [{ german: 'Das Ticket ist gültig.', arabic: 'التذكرة سارية.' }, { german: 'Mein Pass ist gültig.', arabic: 'جوازي سارٍ.' }] },
  { id: 171, article: '', word: 'ungültig', arabic: 'غير ساري', sentences: [{ german: 'Der Fahrschein ist ungültig.', arabic: 'التذكرة غير سارية.' }, { german: 'Diese Karte ist ungültig.', arabic: 'هذه البطاقة غير سارية.' }] }
];

export default function VerkehrUndReisenPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      const cleanText = text.replace(/[()]/g, '').replace(/[|/–—]+/g, ', ').trim();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderArticle = (article) => {
    const colorMap = { der: '#00bfff', das: '#22c55e', die: '#ec4899' };
    if (!article || !colorMap[article]) return null;
    return <span style={{ color: colorMap[article], fontWeight: 'bold', marginRight: 6 }}>{article}</span>;
  };

  const filteredData = verkehrUndReisenData.filter(
    (item) =>
      item.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.article.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      String(item.id).includes(searchTerm)
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { text-align: center; font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 24px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 12px; }
        .vocab-card:hover { border-color: #00bfff; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); font-size: 22px; line-height: 1; }
        .item-number { position: absolute; top: -10px; left: 20px; min-width: 28px; height: 22px; padding: 0 6px; border-radius: 999px; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; }
        .vocab-main-row { display: flex; justify-content: space-between; align-items: center; width: 100%; gap: 10px; }
        .arabic-word { font-size: 1.05rem; font-weight: 900; text-align: right; }
        .german-word { font-size: 1.0rem; font-weight: bold; direction: ltr; text-align: left; }
        .sentences-box { width: 100%; margin-top: 12px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 8px; }
        .sentence-row { width: 100%; padding: 8px 12px; border-radius: 30px 6px; border: 1px solid rgba(0, 191, 255, 0.45); display: flex; flex-direction: column; gap: 3px; box-sizing: border-box; }
        .sentence-arabic { direction: rtl; text-align: right; font-size: 0.88rem; font-weight: 800; }
        .sentence-german { direction: ltr; text-align: left; font-size: 0.88rem; font-weight: 700; }
        .toggle-sentences-btn { position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%); border: none; border-radius: 30px 6px; padding: 4px 16px; font-size: 0.75rem; font-weight: 900; color: #fff; cursor: pointer; }
        .toggle-sentences-btn.show-btn { background-color: #16a34a; }
        .toggle-sentences-btn.hide-btn { background-color: #ef4444; }
      `}</style>

      <h1 className="page-title">المواصلات والسفر — Verkehr & Reisen (171 كلمة)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث بالرقم أو الكلمة الألمانية أو العربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const isOpen = !!openCards[item.id];
          return (
            <div key={item.id} className="vocab-card" onClick={() => speakGerman(`${item.article} ${item.word}`)}>
              <div className="item-number">{item.id}</div>
              <div className="top-speaker-badge">🔊</div>

              <div className="vocab-main-row">
                <div className="arabic-word">{item.arabic}</div>
                <div className="german-word">
                  {renderArticle(item.article)}
                  <span>{item.word}</span>
                </div>
              </div>

              {isOpen && item.sentences?.length > 0 && (
                <div className="sentences-box" onClick={(e) => e.stopPropagation()}>
                  {item.sentences.map((s, idx) => (
                    <div key={idx} className="sentence-row" onClick={() => speakGerman(s.german)}>
                      <div className="sentence-arabic">{s.arabic}</div>
                      <div className="sentence-german">{s.german}</div>
                    </div>
                  ))}
                </div>
              )}

              {item.sentences?.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => toggleCardSentences(item.id, e)}
                  className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                >
                  {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}