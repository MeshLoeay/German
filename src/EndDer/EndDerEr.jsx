import React, { useState } from 'react';

const derWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Lehrer', arabic: 'المعلم', sentences: [{ german: 'Der Lehrer erklärt die Aufgabe.', arabic: 'المعلم يشرح الواجب.' }, { german: 'Der Lehrer kommt heute.', arabic: 'المعلم يأتي اليوم.' }, { german: 'Der Lehrer ist nett.', arabic: 'المعلم لطيف.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Computer', arabic: 'الكمبيوتر', sentences: [{ german: 'Der Computer ist neu.', arabic: 'الكمبيوتر جديد.' }, { german: 'Der Computer läuft schnell.', arabic: 'الكمبيوتر يعمل بسرعة.' }, { german: 'Der Computer steht auf dem Tisch.', arabic: 'الكمبيوتر موجود على المكتب.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Fahrer', arabic: 'السائق', sentences: [{ german: 'Der Fahrer fährt vorsichtig.', arabic: 'السائق يقود بحذر.' }, { german: 'Der Fahrer wartet draußen.', arabic: 'السائق ينتظر بالخارج.' }, { german: 'Der Fahrer kennt den Weg.', arabic: 'السائق يعرف الطريق.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Keller', arabic: 'القبو', sentences: [{ german: 'Der Keller ist dunkel.', arabic: 'القبو مظلم.' }, { german: 'Der Keller ist groß.', arabic: 'القبو كبير.' }, { german: 'Der Keller ist kühl.', arabic: 'القبو بارد.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Teller', arabic: 'الطبق', sentences: [{ german: 'Der Teller ist sauber.', arabic: 'الطبق نظيف.' }, { german: 'Der Teller liegt auf dem Tisch.', arabic: 'الطبق موضوع على المائدة.' }, { german: 'Der Teller ist leer.', arabic: 'الطبق فارغ.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Sommer', arabic: 'الصيف', sentences: [{ german: 'Der Sommer ist warm.', arabic: 'الصيف دافئ.' }, { german: 'Der Sommer beginnt bald.', arabic: 'الصيف يبدأ قريبًا.' }, { german: 'Der Sommer gefällt mir.', arabic: 'الصيف يعجبني.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Winter', arabic: 'الشتاء', sentences: [{ german: 'Der Winter ist kalt.', arabic: 'الشتاء بارد.' }, { german: 'Der Winter bringt Schnee.', arabic: 'الشتاء يجلب الثلج.' }, { german: 'Der Winter dauert lange.', arabic: 'الشتاء يستمر طويلًا.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Finger', arabic: 'الإصبع', sentences: [{ german: 'Der Finger tut weh.', arabic: 'الإصبع يؤلم.' }, { german: 'Der Finger ist lang.', arabic: 'الإصبع طويل.' }, { german: 'Der Finger zeigt nach oben.', arabic: 'الإصبع يشير للأعلى.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Drucker', arabic: 'الطابعة', sentences: [{ german: 'Der Drucker druckt schnell.', arabic: 'الطابعة تطبع بسرعة.' }, { german: 'Der Drucker hat Papier.', arabic: 'الطابعة بها ورق.' }, { german: 'Der Drucker steht im Büro.', arabic: 'الطابعة في المكتب.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Bäcker', arabic: 'الخباز', sentences: [{ german: 'Der Bäcker backt Brot.', arabic: 'الخباز يخبز الخبز.' }, { german: 'Der Bäcker steht früh auf.', arabic: 'الخباز يستيقظ مبكرًا.' }, { german: 'Der Bäcker ist freundlich.', arabic: 'الخباز ودود.' }] },
  { id: 11, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Musiker', arabic: 'الموسيقي', sentences: [{ german: 'Der Musiker spielt Klavier.', arabic: 'الموسيقي يعزف البيانو.' }, { german: 'Der Musiker hat ein Konzert.', arabic: 'الموسيقي لديه حفل.' }, { german: 'Der Musiker ist berühmt.', arabic: 'الموسيقي مشهور.' }] },
  { id: 12, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Manager', arabic: 'المدير', sentences: [{ german: 'Der Manager leitet das Team.', arabic: 'المدير يقود الفريق.' }, { german: 'Der Manager hat Zeit.', arabic: 'المدير لديه وقت.' }, { german: 'Der Manager spricht Deutsch.', arabic: 'المدير يتحدث الألمانية.' }] },
  { id: 13, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Käufer', arabic: 'المشتري', sentences: [{ german: 'Der Käufer bezahlt bar.', arabic: 'المشتري يدفع نقدًا.' }, { german: 'Der Käufer prüft das Auto.', arabic: 'المشتري يفحص السيارة.' }, { german: 'Der Käufer ist zufrieden.', arabic: 'المشتري راضٍ.' }] },
  { id: 14, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Verkäufer', arabic: 'البائع', sentences: [{ german: 'Der Verkäufer hilft gern.', arabic: 'البائع يساعد بسرور.' }, { german: 'Der Verkäufer arbeitet hier.', arabic: 'البائع يعمل هنا.' }, { german: 'Der Verkäufer lächelt.', arabic: 'البائع يبتسم.' }] },
  { id: 15, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Besucher', arabic: 'الزائر', sentences: [{ german: 'Der Besucher kommt bald.', arabic: 'الزائر يأتي قريبًا.' }, { german: 'Der Besucher sitzt im Wartezimmer.', arabic: 'الزائر يجلس في غرفة الانتظار.' }, { german: 'Der Besucher bringt Blumen.', arabic: 'الزائر يحضر زهورًا.' }] },
  { id: 16, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Schneider', arabic: 'الخياط', sentences: [{ german: 'Der Schneider näht gut.', arabic: 'الخياط يخيط جيدًا.' }, { german: 'Der Schneider arbeitet genau.', arabic: 'الخياط يعمل بدقة.' }, { german: 'Der Schneider ist fertig.', arabic: 'الخياط انتهى.' }] },
  { id: 17, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Hammer', arabic: 'المطرقة', sentences: [{ german: 'Der Hammer ist schwer.', arabic: 'المطرقة ثقيلة.' }, { german: 'Der Hammer liegt in der Werkzeugkiste.', arabic: 'المطرقة في صندوق العدة.' }, { german: 'Der Hammer hilft bei der Arbeit.', arabic: 'المطرقة تساعد في العمل.' }] },
  { id: 18, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Stecker', arabic: 'الفيشة', sentences: [{ german: 'Der Stecker passt nicht.', arabic: 'الفيشة لا تناسب.' }, { german: 'Der Stecker ist neu.', arabic: 'الفيشة جديدة.' }, { german: 'Der Stecker steckt in der Dose.', arabic: 'الفيشة في المقبس.' }] },
  { id: 19, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Kalender', arabic: 'التقويم', sentences: [{ german: 'Der Kalender hängt an der Wand.', arabic: 'التقويم معلق على الحائط.' }, { german: 'Der Kalender ist aktuell.', arabic: 'التقويم محدث.' }, { german: 'Der Kalender zeigt das Datum.', arabic: 'التقويم يوضح التاريخ.' }] },
  { id: 20, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Koffer', arabic: 'حقيبة السفر', sentences: [{ german: 'Der Koffer ist schwer.', arabic: 'الحقيبة ثقيلة.' }, { german: 'Der Koffer ist rot.', arabic: 'الحقيبة حمراء.' }, { german: 'Der Koffer steht im Flur.', arabic: 'الحقيبة في المدخل.' }] },
  { id: 21, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Vater', arabic: 'الأب', sentences: [{ german: 'Der Vater arbeitet viel.', arabic: 'الأب يعمل كثيرًا.' }, { german: 'Der Vater kocht heute.', arabic: 'الأب يطبخ اليوم.' }, { german: 'Der Vater hilft mir.', arabic: 'الأب يساعدني.' }] },
  { id: 22, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Bruder', arabic: 'الأخ', sentences: [{ german: 'Der Bruder wohnt hier.', arabic: 'الأخ يسكن هنا.' }, { german: 'Der Bruder spielt Fußball.', arabic: 'الأخ يلعب كرة القدم.' }, { german: 'Der Bruder ist jung.', arabic: 'الأخ شاب.' }] },
  { id: 23, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Schüler', arabic: 'التلميذ', sentences: [{ german: 'Der Schüler lernt Deutsch.', arabic: 'التلميذ يتعلم الألمانية.' }, { german: 'Der Schüler hat ein Buch.', arabic: 'التلميذ معه كتاب.' }, { german: 'Der Schüler ist pünktlich.', arabic: 'التلميذ في الموعد.' }] },
  { id: 24, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Arbeiter', arabic: 'العامل', sentences: [{ german: 'Der Arbeiter trägt Schutzkleidung.', arabic: 'العامل يرتدي ملابس واقية.' }, { german: 'Der Arbeiter beginnt früh.', arabic: 'العامل يبدأ مبكرًا.' }, { german: 'Der Arbeiter macht Pause.', arabic: 'العامل يأخذ استراحة.' }] },
  { id: 25, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Fehler', arabic: 'الخطأ', sentences: [{ german: 'Der Fehler ist klein.', arabic: 'الخطأ صغير.' }, { german: 'Der Fehler passiert oft.', arabic: 'الخطأ يحدث كثيرًا.' }, { german: 'Der Fehler ist korrigiert.', arabic: 'تم تصحيح الخطأ.' }] },
  { id: 26, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Hunger', arabic: 'الجوع', sentences: [{ german: 'Der Hunger kommt schnell.', arabic: 'الجوع يأتي بسرعة.' }, { german: 'Der Hunger ist groß.', arabic: 'الجوع شديد.' }, { german: 'Der Hunger ist nach dem Essen weg.', arabic: 'الجوع يزول بعد الأكل.' }] },
  { id: 27, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Donner', arabic: 'الرعد', sentences: [{ german: 'Der Donner ist laut.', arabic: 'الرعد مرتفع.' }, { german: 'Der Donner kommt vor dem Regen.', arabic: 'الرعد يأتي قبل المطر.' }, { german: 'Der Donner erschreckt uns.', arabic: 'الرعد يفزعنا.' }] },
  { id: 28, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Ober', arabic: 'النادل', sentences: [{ german: 'Der Ober bringt das Essen.', arabic: 'النادل يحضر الطعام.' }, { german: 'Der Ober ist höflich.', arabic: 'النادل مهذب.' }, { german: 'Der Ober kommt gleich.', arabic: 'النادل قادم حالًا.' }] },
  { id: 29, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Maler', arabic: 'الرسام / النقاش', sentences: [{ german: 'Der Maler streicht die Wand.', arabic: 'النقاش يدهن الحائط.' }, { german: 'Der Maler hat viele Farben.', arabic: 'الرسام لديه ألوان كثيرة.' }, { german: 'Der Maler arbeitet sauber.', arabic: 'النقاش يعمل بنظافة.' }] },
  { id: 30, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Sportler', arabic: 'الرياضي', sentences: [{ german: 'Der Sportler trainiert oft.', arabic: 'الرياضي يتدرب كثيرًا.' }, { german: 'Der Sportler ist fit.', arabic: 'الرياضي لائق.' }, { german: 'Der Sportler gewinnt das Rennen.', arabic: 'الرياضي يفوز بالسباق.' }] },
  { id: 31, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Gewinner', arabic: 'الفائز', sentences: [{ german: 'Der Gewinner freut sich.', arabic: 'الفائز يفرح.' }, { german: 'Der Gewinner bekommt einen Preis.', arabic: 'الفائز يحصل على جائزة.' }, { german: 'Der Gewinner steht auf dem Podium.', arabic: 'الفائز يقف على المنصة.' }] },
  { id: 32, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Verlierer', arabic: 'الخاسر', sentences: [{ german: 'Der Verlierer bleibt fair.', arabic: 'الخاسر يبقى منصفًا.' }, { german: 'Der Verlierer gratuliert dem Sieger.', arabic: 'الخاسر يهنئ الفائز.' }, { german: 'Der Verlierer lernt daraus.', arabic: 'الخاسر يتعلم من ذلك.' }] },
  { id: 33, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Besitzer', arabic: 'المالك', sentences: [{ german: 'Der Besitzer verkauft das Haus.', arabic: 'المالك يبيع المنزل.' }, { german: 'Der Besitzer ist vor Ort.', arabic: 'المالك موجود في المكان.' }, { german: 'Der Besitzer öffnet den Laden.', arabic: 'المالك يفتح المحل.' }] },
  { id: 34, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Bewohner', arabic: 'الساكن', sentences: [{ german: 'Der Bewohner öffnet die Tür.', arabic: 'الساكن يفتح الباب.' }, { german: 'Der Bewohner ist ruhig.', arabic: 'الساكن هادئ.' }, { german: 'Der Bewohner zahlt die Miete.', arabic: 'الساكن يدفع الإيجار.' }] },
  { id: 35, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Schalter', arabic: 'المفتاح / الشباك', sentences: [{ german: 'Der Schalter ist kaputt.', arabic: 'المفتاح معطل.' }, { german: 'Der Schalter am Bahnhof ist offen.', arabic: 'شباك التذاكر في المحطة مفتوح.' }, { german: 'Der Schalter ist neu.', arabic: 'المفتاح جديد.' }] },
  { id: 36, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Ordner', arabic: 'ملف الأوراق', sentences: [{ german: 'Der Ordner ist dick.', arabic: 'الملف سميك.' }, { german: 'Der Ordner liegt im Regal.', arabic: 'الملف موضوع على الرف.' }, { german: 'Der Ordner ist voll.', arabic: 'الملف ممتلئ.' }] },
  { id: 37, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Zeiger', arabic: 'عقرب الساعة', sentences: [{ german: 'Der Zeiger bewegt sich.', arabic: 'العقرب يتحرك.' }, { german: 'Der Zeiger ist dünn.', arabic: 'العقرب رفيع.' }, { german: 'Der Zeiger zeigt auf zwölf.', arabic: 'العقرب يشير إلى الثانية عشرة.' }] },
  { id: 38, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Becher', arabic: 'الكوب', sentences: [{ german: 'Der Becher ist voll.', arabic: 'الكوب ممتلئ.' }, { german: 'Der Becher ist klein.', arabic: 'الكوب صغير.' }, { german: 'Der Becher steht auf dem Tisch.', arabic: 'الكوب على الطاولة.' }] },
  { id: 39, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Pfeffer', arabic: 'الفلفل', sentences: [{ german: 'Der Pfeffer ist scharf.', arabic: 'الفلفل حار.' }, { german: 'Der Pfeffer fehlt in der Suppe.', arabic: 'الفلفل ناقص في الشوربة.' }, { german: 'Der Pfeffer riecht gut.', arabic: 'الفلفل رائحته جيدة.' }] },
  { id: 40, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Zucker', arabic: 'السكر', sentences: [{ german: 'Der Zucker ist süß.', arabic: 'السكر حلو.' }, { german: 'Der Zucker ist alle.', arabic: 'السكر نفد.' }, { german: 'Der Zucker gehört in den Kaffee.', arabic: 'السكر يوضع في القهوة.' }] },
  { id: 41, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Sender', arabic: 'القناة', sentences: [{ german: 'Der Sender läuft gut.', arabic: 'القناة تعمل جيدًا.' }, { german: 'Der Sender ist beliebt.', arabic: 'القناة محبوبة.' }, { german: 'Der Sender wechselt das Programm.', arabic: 'القناة تغير البرنامج.' }] },
  { id: 42, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Empfänger', arabic: 'المستلم', sentences: [{ german: 'Der Empfänger wartet auf das Paket.', arabic: 'المستلم ينتظر الطرد.' }, { german: 'Der Empfänger fehlt auf dem Brief.', arabic: 'المستلم غير مكتوب على الرسالة.' }, { german: 'Der Empfänger unterschreibt.', arabic: 'المستلم يوقع.' }] },
  { id: 43, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Dauerläufer', arabic: 'عداء المسافات', sentences: [{ german: 'Der Dauerläufer trainiert täglich.', arabic: 'العداء يتدرب يوميًا.' }, { german: 'Der Dauerläufer ist ausdauernd.', arabic: 'العداء صاحب قدرة تحمل.' }, { german: 'Der Dauerläufer läuft einen Marathon.', arabic: 'العداء يركض ماراثونًا.' }] },
  { id: 44, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Meister', arabic: 'الأستاذ / البطل', sentences: [{ german: 'Der Meister gewinnt den Titel.', arabic: 'البطل يفوز باللقب.' }, { german: 'Der Meister hilft den Lehrlingen.', arabic: 'الأستاذ يساعد المتدربين.' }, { german: 'Der Meister ist bekannt.', arabic: 'البطل معروف.' }] },
  { id: 45, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Räuber', arabic: 'اللص', sentences: [{ german: 'Der Räuber flieht vor der Polizei.', arabic: 'اللص يهرب من الشرطة.' }, { german: 'Der Räuber ist gefasst.', arabic: 'تم القبض على اللص.' }, { german: 'Der Räuber kommt nachts.', arabic: 'اللص يأتي ليلًا.' }] },
  { id: 46, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Reporter', arabic: 'المراسل', sentences: [{ german: 'Der Reporter fragt die Leute.', arabic: 'المراسل يسأل الناس.' }, { german: 'Der Reporter schreibt den Bericht.', arabic: 'المراسل يكتب التقرير.' }, { german: 'Der Reporter ist live im Fernsehen.', arabic: 'المراسل على الهواء في التلفاز.' }] },
  { id: 47, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Leser', arabic: 'القارئ', sentences: [{ german: 'Der Leser blättert im Buch.', arabic: 'القارئ يقلب صفحات الكتاب.' }, { german: 'Der Leser lacht über den Witz.', arabic: 'القارئ يضحك من النكتة.' }, { german: 'Der Leser versteht den Text.', arabic: 'القارئ يفهم النص.' }] },
  { id: 48, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Schreiber', arabic: 'الكاتب', sentences: [{ german: 'Der Schreiber arbeitet am Roman.', arabic: 'الكاتب يعمل على الرواية.' }, { german: 'Der Schreiber tippt schnell.', arabic: 'الكاتب يطبع بسرعة.' }, { german: 'Der Schreiber macht eine Pause.', arabic: 'الكاتب يأخذ استراحة.' }] },
  { id: 49, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Helfer', arabic: 'المساعد', sentences: [{ german: 'Der Helfer kommt sofort.', arabic: 'المساعد يأتي فورًا.' }, { german: 'Der Helfer ist nett.', arabic: 'المساعد لطيف.' }, { german: 'Der Helfer trägt die Kisten.', arabic: 'المساعد يحمل الصناديق.' }] },
  { id: 50, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Sieger', arabic: 'المنتصر', sentences: [{ german: 'Der Sieger jubelt laut.', arabic: 'المنتصر يهتف بصوت عالٍ.' }, { german: 'Der Sieger ist nach dem Kampf müde.', arabic: 'المنتصر متعب بعد النزال.' }, { german: 'Der Sieger winkt dem Publikum.', arabic: 'المنتصر يلوح للجمهور.' }] },
  { id: 51, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Täter', arabic: 'الجاني', sentences: [{ german: 'Der Täter flüchtet vom Tatort.', arabic: 'الجاني يهرب من مسرح الجريمة.' }, { german: 'Der Täter ist noch unbekannt.', arabic: 'الجاني لا يزال مجهولًا.' }, { german: 'Der Täter schweigt vor Gericht.', arabic: 'الجاني يصمت أمام المحكمة.' }] },
  { id: 52, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Richter', arabic: 'القاضي', sentences: [{ german: 'Der Richter entscheidet den Fall.', arabic: 'القاضي يفصل في القضية.' }, { german: 'Der Richter spricht das Urteil.', arabic: 'القاضي ينطق بالحكم.' }, { german: 'Der Richter ist ernst.', arabic: 'القاضي جاد.' }] },
  { id: 53, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Nachfolger', arabic: 'الخليفة / التالي', sentences: [{ german: 'Der Nachfolger übernimmt das Amt.', arabic: 'الخليفة يتولى المنصب.' }, { german: 'Der Nachfolger ist jung.', arabic: 'التالي شاب.' }, { german: 'Der Nachfolger wartet auf den Start.', arabic: 'التالي ينتظر البداية.' }] },
  { id: 54, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Vorgänger', arabic: 'السابق', sentences: [{ german: 'Der Vorgänger ging in Rente.', arabic: 'السابق خرج للتقاعد.' }, { german: 'Der Vorgänger half dem Team.', arabic: 'السابق ساعد الفريق.' }, { german: 'Der Vorgänger fehlt heute.', arabic: 'السابق غائب اليوم.' }] },
  { id: 55, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Partner', arabic: 'الشريك', sentences: [{ german: 'Der Partner hilft beim Projekt.', arabic: 'الشريك يساعد في المشروع.' }, { german: 'Der Partner kommt zum Meeting.', arabic: 'الشريك يأتي للاجتماع.' }, { german: 'Der Partner ist schon da.', arabic: 'الشريك موجود بالفعل.' }] },
  { id: 56, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Türsteher', arabic: 'حارس الباب', sentences: [{ german: 'Der Türsteher prüft die Ausweise.', arabic: 'حارس الباب يفحص الهويات.' }, { german: 'Der Türsteher steht am Eingang.', arabic: 'حارس الباب يقف عند المدخل.' }, { german: 'Der Türsteher nickt uns zu.', arabic: 'حارس الباب يومئ لنا.' }] },
  { id: 57, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Steuerzahler', arabic: 'دافع الضرائب', sentences: [{ german: 'Der Steuerzahler fragt nach den Regeln.', arabic: 'دافع الضرائب يسأل عن القواعد.' }, { german: 'Der Steuerzahler zahlt pünktlich.', arabic: 'دافع الضرائب يدفع في الموعد.' }, { german: 'Der Steuerzahler wartet auf die Antwort.', arabic: 'دافع الضرائب ينتظر الرد.' }] },
  { id: 58, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Wanderer', arabic: 'المتنزه / الرحالة', sentences: [{ german: 'Der Wanderer läuft durch den Wald.', arabic: 'الرحالة يمشي عبر الغابة.' }, { german: 'Der Wanderer rastet auf einer Bank.', arabic: 'الرحالة يستريح على مقعد.' }, { german: 'Der Wanderer trinkt Wasser.', arabic: 'الرحالة يشرب الماء.' }] },
  { id: 59, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Camper', arabic: 'المخيّم', sentences: [{ german: 'Der Camper baut das Zelt auf.', arabic: 'المخيّم ينصب الخيمة.' }, { german: 'Der Camper kocht am Lagerfeuer.', arabic: 'المخيّم يطبخ على نار المخيم.' }, { german: 'Der Camper schläft im Schlafsack.', arabic: 'المخيّم ينام في كيس النوم.' }] },
  { id: 60, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Jäger', arabic: 'الصياد', sentences: [{ german: 'Der Jäger wartet geduldig.', arabic: 'الصياد ينتظر بصبر.' }, { german: 'Der Jäger geht früh los.', arabic: 'الصياد ينطلق مبكرًا.' }, { german: 'Der Jäger ist sehr leise.', arabic: 'الصياد هادئ جدًا.' }] },
  { id: 61, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Gärtner', arabic: 'البستاني', sentences: [{ german: 'Der Gärtner gießt die Blumen.', arabic: 'البستاني يسقي الأزهار.' }, { german: 'Der Gärtner schneidet die Hecke.', arabic: 'البستاني يقص السياج.' }, { german: 'Der Gärtner lächelt.', arabic: 'البستاني يبتسم.' }] },
  { id: 62, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Maurer', arabic: 'البنّاء', sentences: [{ german: 'Der Maurer baut die Mauer.', arabic: 'البنّاء يبني الجدار.' }, { german: 'Der Maurer mischt den Zement.', arabic: 'البنّاء يخلط الأسمنت.' }, { german: 'Der Maurer arbeitet hart.', arabic: 'البنّاء يعمل بجد.' }] },
  { id: 63, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Tischler', arabic: 'النجار', sentences: [{ german: 'Der Tischler hobelt das Holz.', arabic: 'النجار ينعم الخشب.' }, { german: 'Der Tischler misst genau.', arabic: 'النجار يقيس بدقة.' }, { german: 'Der Tischler baut einen Schrank.', arabic: 'النجار يصنع خزانة.' }] },
  { id: 64, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Klempner', arabic: 'السباك', sentences: [{ german: 'Der Klempner prüft die Rohre.', arabic: 'السباك يفحص المواسير.' }, { german: 'Der Klempner repariert das Waschbecken.', arabic: 'السباك يصلح الحوض.' }, { german: 'Der Klempner kommt morgen.', arabic: 'السباك قادم غدًا.' }] },
  { id: 65, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Zauberer', arabic: 'الساحر', sentences: [{ german: 'Der Zauberer macht einen Trick.', arabic: 'الساحر يقدم خدعة.' }, { german: 'Der Zauberer winkt dem Publikum.', arabic: 'الساحر يلوح للجمهور.' }, { german: 'Der Zauberer lächelt.', arabic: 'الساحر يبتسم.' }] },
  { id: 66, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Boxer', arabic: 'الملاكم', sentences: [{ german: 'Der Boxer trainiert im Ring.', arabic: 'الملاكم يتدرب في الحلبة.' }, { german: 'Der Boxer ist schnell.', arabic: 'الملاكم سريع.' }, { german: 'Der Boxer gewinnt den Kampf.', arabic: 'الملاكم يفوز بالنزال.' }] },
  { id: 67, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Läufer', arabic: 'العداء', sentences: [{ german: 'Der Läufer startet pünktlich.', arabic: 'العداء يبدأ في الموعد.' }, { german: 'Der Läufer atmet ruhig.', arabic: 'العداء يتنفس بهدوء.' }, { german: 'Der Läufer siegt im Ziel.', arabic: 'العداء يفوز عند خط النهاية.' }] },
  { id: 68, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Schwimmer', arabic: 'السبّاح', sentences: [{ german: 'Der Schwimmer springt ins Becken.', arabic: 'السبّاح يقفز في المسبح.' }, { german: 'Der Schwimmer taucht tief.', arabic: 'السبّاح يغوص بعمق.' }, { german: 'Der Schwimmer ist fit.', arabic: 'السبّاح لائق.' }] },
  { id: 69, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Flieger', arabic: 'الطيار / الطائرة', sentences: [{ german: 'Der Flieger startet vom Flughafen.', arabic: 'الطائرة تقلع من المطار.' }, { german: 'Der Flieger landet sicher.', arabic: 'الطائرة تهبط بأمان.' }, { german: 'Der Flieger ist pünktlich.', arabic: 'الرحلة في موعدها.' }] },
  { id: 70, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Roller', arabic: 'السكوتر', sentences: [{ german: 'Der Roller ist leise.', arabic: 'السكوتر هادئ.' }, { german: 'Der Roller fährt durch die Stadt.', arabic: 'السكوتر يسير عبر المدينة.' }, { german: 'Der Roller parkt am Rand.', arabic: 'السكوتر متوقف على الجانب.' }] },
  { id: 71, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Toaster', arabic: 'محمصة الخبز', sentences: [{ german: 'Der Toaster ist heiß.', arabic: 'المحمصة ساخنة.' }, { german: 'Der Toaster röstet das Brot.', arabic: 'المحمصة تحمّص الخبز.' }, { german: 'Der Toaster steht in der Küche.', arabic: 'المحمصة في المطبخ.' }] },
  { id: 72, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Mixer', arabic: 'الخلاط', sentences: [{ german: 'Der Mixer ist laut.', arabic: 'الخلاط مرتفع الصوت.' }, { german: 'Der Mixer püriert das Obst.', arabic: 'الخلاط يطحن الفاكهة.' }, { german: 'Der Mixer ist sauber.', arabic: 'الخلاط نظيف.' }] },
  { id: 73, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Staubsauger', arabic: 'المكنسة الكهربائية', sentences: [{ german: 'Der Staubsauger saugt den Teppich.', arabic: 'المكنسة تنظف السجادة.' }, { german: 'Der Staubsauger ist schwer.', arabic: 'المكنسة ثقيلة.' }, { german: 'Der Staubsauger ist eingeschaltet.', arabic: 'المكنسة قيد التشغيل.' }] },
  { id: 74, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Wecker', arabic: 'المنبه', sentences: [{ german: 'Der Wecker klingelt um sechs.', arabic: 'المنبه يرن في السادسة.' }, { german: 'Der Wecker ist laut.', arabic: 'المنبه مرتفع.' }, { german: 'Der Wecker steht auf dem Nachttisch.', arabic: 'المنبه على الكومودينو.' }] },
  { id: 75, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Anker', arabic: 'المرساة', sentences: [{ german: 'Der Anker hält das Schiff.', arabic: 'المرساة تثبت السفينة.' }, { german: 'Der Anker fällt ins Wasser.', arabic: 'المرساة تسقط في الماء.' }, { german: 'Der Anker ist schwer.', arabic: 'المرساة ثقيلة.' }] },
  { id: 76, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Trichter', arabic: 'القمع', sentences: [{ german: 'Der Trichter hilft beim Einfüllen.', arabic: 'القمع يساعد عند الصب.' }, { german: 'Der Trichter ist klein.', arabic: 'القمع صغير.' }, { german: 'Der Trichter liegt in der Schublade.', arabic: 'القمع في الدرج.' }] },
  { id: 77, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Eimer', arabic: 'الدلو', sentences: [{ german: 'Der Eimer ist voll Wasser.', arabic: 'الدلو مليء بالماء.' }, { german: 'Der Eimer ist leer.', arabic: 'الدلو فارغ.' }, { german: 'Der Eimer steht im Hof.', arabic: 'الدلو في الفناء.' }] },
  { id: 78, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Schleier', arabic: 'الحجاب / الطرحة', sentences: [{ german: 'Der Schleier ist dünn.', arabic: 'الطرحة رقيقة.' }, { german: 'Der Schleier ist weiß.', arabic: 'الطرحة بيضاء.' }, { german: 'Der Schleier weht im Wind.', arabic: 'الطرحة ترفرف في الهواء.' }] },
  { id: 79, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Pfeiler', arabic: 'العمود / الدعامة', sentences: [{ german: 'Der Pfeiler trägt die Brücke.', arabic: 'العمود يحمل الجسر.' }, { german: 'Der Pfeiler ist stark.', arabic: 'العمود قوي.' }, { german: 'Der Pfeiler steht fest.', arabic: 'العمود ثابت.' }] },
  { id: 80, categoryNum: 1, categoryTitle: 'نهاية (der -er)', german: 'der Krater', arabic: 'الفوهة', sentences: [{ german: 'Der Krater ist tief.', arabic: 'الفوهة عميقة.' }, { german: 'Der Krater ist breit.', arabic: 'الفوهة واسعة.' }, { german: 'Der Krater raucht.', arabic: 'الفوهة تدخن.' }] }
];

function buildDerSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function DerWordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredDerWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasErEnding = noun.toLowerCase().endsWith('er') && noun.length > 2;
      const stem = hasErEnding ? noun.slice(0, -2) : noun;
      const ending = hasErEnding ? noun.slice(-2) : '';

      return (
        <span>
          <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasErEnding && (
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
          )}
        </span>
      );
    }
    return <span style={{ color: '#ffffff' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const words = sentenceStr.trim().split(/\s+/);
    return words.map((word, idx) => {
      const match = word.match(/^([.,!?؟،؛()"]*)(.+?)([.,!?؟،؛()"]*)$/);
      const prefix = match ? match[1] : '';
      const core = match ? match[2] : word;
      const suffixPunct = match ? match[3] : '';
      const space = idx < words.length - 1 ? ' ' : '';

      const lowerCore = core.toLowerCase();
      if (lowerCore === 'der') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      if (lowerCore.endsWith('er') && core.length > 2) {
        const stem = core.slice(0, -2);
        const ending = core.slice(-2);
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={idx}>
          <span style={{ color: '#ffffff' }}>{word}</span>
          {space}
        </React.Fragment>
      );
    });
  };

  const filteredData = derWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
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
        .category-heading {
          text-align: center;
          font-size: 1.0rem;
          font-weight: 900;
          margin: 30px 0 15px 0;
          color: #00bfff;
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
          margin-bottom: 15px;
        }
        .vocab-card:hover {
          border-color: #00bfff;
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
          margin-top: 16px;
          margin-bottom: 10px;
          padding-top: 12px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .sentence-row {
          position: relative;
          width: 100%;
          padding: 16px 16px 12px 16px;
          border-radius: 25px 8px;
          border: 1.5px solid rgba(148, 163, 184, 0.7);
          background: rgba(15, 23, 42, 0.65);
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
          box-sizing: border-box;
          cursor: pointer;
        }
        .sentence-speaker {
          position: absolute;
          top: -13px;
          left: 50%;
          transform: translateX(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #1e293b;
          border: 1.5px solid rgba(148, 163, 184, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.78rem;
          line-height: 1;
          z-index: 2;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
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
          border-radius: 30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
        }
      `}</style>

      <h1 className="page-title">كلمات الأداة المذكرة (der -er)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة ألمانية أو عربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          const sentences = buildDerSentences(item);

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
                <div className="item-number">{item.id}</div>

                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredDerWord(item.german)}</div>
                </div>

                {isOpen && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <div
                        key={idx}
                        className="sentence-row"
                        onClick={() => speakGerman(s.german)}
                      >
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">
                          {renderColoredSentence(s.german)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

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
    </div>
  );
}