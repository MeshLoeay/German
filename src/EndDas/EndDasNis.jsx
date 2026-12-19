import React, { useState } from 'react';

const nisWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Ergebnis', arabic: 'النتيجة', sentences: [{ german: 'Das Ergebnis ist positiv.', arabic: 'النتيجة إيجابية.' }, { german: 'Das Labor schickt es.', arabic: 'المختبر يرسلها.' }, { german: 'Das Team freut sich.', arabic: 'الفريق سعيد.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Erlebnis', arabic: 'التجربة / الموقف', sentences: [{ german: 'Das Erlebnis bleibt unvergessen.', arabic: 'التجربة تظل لا تُنسى.' }, { german: 'Das Foto erinnert daran.', arabic: 'الصورة تذكّر بها.' }, { german: 'Das Gespräch läuft.', arabic: 'الحديث مستمر.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Gedächtnis', arabic: 'الذاكرة', sentences: [{ german: 'Das Gedächtnis braucht Übung.', arabic: 'الذاكرة تحتاج تدريبًا.' }, { german: 'Das Wort kehrt zurück.', arabic: 'الكلمة تعود.' }, { german: 'Das Lernen hilft.', arabic: 'التعلّم يساعد.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Geheimnis', arabic: 'السر', sentences: [{ german: 'Das Geheimnis bleibt sicher.', arabic: 'السر يبقى محفوظًا.' }, { german: 'Das Buch verrät nichts.', arabic: 'الكتاب لا يكشف شيئًا.' }, { german: 'Das Zimmer ist still.', arabic: 'الغرفة هادئة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Hindernis', arabic: 'العقبة / العائق', sentences: [{ german: 'Das Hindernis ist klein.', arabic: 'العقبة صغيرة.' }, { german: 'Das Team löst es.', arabic: 'الفريق يحلها.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Verhältnis', arabic: 'العلاقة / النسبة', sentences: [{ german: 'Das Verhältnis ist fair.', arabic: 'النسبة عادلة.' }, { german: 'Das Diagramm zeigt es.', arabic: 'الرسم يوضحها.' }, { german: 'Das Gespräch hilft.', arabic: 'الحوار يساعد.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Zeugnis', arabic: 'الشهادة الدراسية', sentences: [{ german: 'Das Zeugnis ist gut.', arabic: 'الشهادة جيدة.' }, { german: 'Das Dokument liegt vor.', arabic: 'الوثيقة متاحة.' }, { german: 'Das Jahr endet.', arabic: 'السنة تنتهي.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Ereignis', arabic: 'الحدث', sentences: [{ german: 'Das Ereignis zieht viele an.', arabic: 'الحدث يجذب كثيرين.' }, { german: 'Das Datum steht fest.', arabic: 'التاريخ مؤكد.' }, { german: 'Das Radio berichtet.', arabic: 'الإذاعة تنقل الخبر.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Bedürfnis', arabic: 'الاحتياج / الحاجة', sentences: [{ german: 'Das Bedürfnis nach Ruhe wächst.', arabic: 'الحاجة للراحة تزيد.' }, { german: 'Das Zimmer ist still.', arabic: 'الغرفة هادئة.' }, { german: 'Das Tempo sinkt.', arabic: 'الوتيرة تهدأ.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -nis) — الأشهر واليومي', german: 'das Verständnis', arabic: 'الفهم / التفاهم', sentences: [{ german: 'Das Verständnis hilft beiden.', arabic: 'التفاهم يساعد الطرفين.' }, { german: 'Das Gespräch klärt alles.', arabic: 'الحديث يوضح كل شيء.' }, { german: 'Das Ziel bleibt.', arabic: 'الهدف باقٍ.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Bekenntnis', arabic: 'الإقرار / التصريح', sentences: [{ german: 'Das Bekenntnis ist klar.', arabic: 'التصريح واضح.' }, { german: 'Das Protokoll nennt es.', arabic: 'المحضر يذكره.' }, { german: 'Das Thema bleibt.', arabic: 'الموضوع قائم.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Bündnis', arabic: 'التحالف', sentences: [{ german: 'Das Bündnis hält lange.', arabic: 'التحالف يستمر طويلًا.' }, { german: 'Das Abkommen steht.', arabic: 'الاتفاق قائم.' }, { german: 'Das Ziel ist gemeinsam.', arabic: 'الهدف مشترك.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Geständnis', arabic: 'الاعتراف', sentences: [{ german: 'Das Geständnis kam spät.', arabic: 'الاعتراف جاء متأخرًا.' }, { german: 'Das Gericht prüft es.', arabic: 'المحكمة تفحصه.' }, { german: 'Das Blatt liegt vor.', arabic: 'الملف متاح.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Vermächtnis', arabic: 'الإرث / الوصية', sentences: [{ german: 'Das Vermächtnis bleibt.', arabic: 'الإرث باقٍ.' }, { german: 'Das Archiv bewahrt es.', arabic: 'الأرشيف يحفظه.' }, { german: 'Das Buch ehrt es.', arabic: 'الكتاب يكرّمه.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Versäumnis', arabic: 'التقصير / الإغفال', sentences: [{ german: 'Das Versäumnis wird korrigiert.', arabic: 'التقصير يُصحّح.' }, { german: 'Das Team lernt daraus.', arabic: 'الفريق يتعلم منه.' }, { german: 'Das Protokoll hilft.', arabic: 'المحضر يساعد.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Wagnis', arabic: 'المجازفة', sentences: [{ german: 'Das Wagnis lohnt sich.', arabic: 'المجازفة تستحق.' }, { german: 'Das Risiko ist bekannt.', arabic: 'المخاطرة معروفة.' }, { german: 'Das Projekt startet.', arabic: 'المشروع يبدأ.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Begräbnis', arabic: 'الجنازة / الدفن', sentences: [{ german: 'Das Begräbnis fand ruhig statt.', arabic: 'تمت الجنازة بهدوء.' }, { german: 'Das Dorf trauert.', arabic: 'القرية في حداد.' }, { german: 'Das Licht erlischt.', arabic: 'النور ينطفئ.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Gefängnis', arabic: 'السجن', sentences: [{ german: 'Das Gefängnis liegt außerhalb.', arabic: 'السجن خارج المدينة.' }, { german: 'Das Tor ist schwer.', arabic: 'البوابة ثقيلة.' }, { german: 'Das Gesetz gilt.', arabic: 'القانون سارٍ.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Verzeichnis', arabic: 'الفهرس / القائمة', sentences: [{ german: 'Das Verzeichnis ist aktuell.', arabic: 'الفهرس محدّث.' }, { german: 'Das Dokument hilft.', arabic: 'المستند يساعد.' }, { german: 'Das Blatt ist lang.', arabic: 'الصفحة طويلة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -nis) — قانون وعمل وإدارة', german: 'das Gleichnis', arabic: 'التمثيل / التشبيه', sentences: [{ german: 'Das Gleichnis ist treffend.', arabic: 'التشبيه دقيق.' }, { german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحه.' }, { german: 'Das Bild bleibt.', arabic: 'الصورة تبقى.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Ärgernis', arabic: 'الإزعاج / مصدر الضيق', sentences: [{ german: 'Das Ärgernis ist schnell weg.', arabic: 'الإزعاج يزول سريعًا.' }, { german: 'Das Gespräch hilft.', arabic: 'الحديث يساعد.' }, { german: 'Das Büro ist ruhig.', arabic: 'المكتب هادئ.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Bildnis', arabic: 'البورتريه / الصورة الشخصية', sentences: [{ german: 'Das Bildnis hängt im Saal.', arabic: 'البورتريه معلق في القاعة.' }, { german: 'Das Licht ist weich.', arabic: 'الإضاءة هادئة.' }, { german: 'Das Museum zeigt es.', arabic: 'المتحف يعرضه.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Dickicht', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Wald ist dicht.', arabic: 'الغابة كثيفة.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Finsternis', arabic: 'الظلام (تعبيري/نادر)', sentences: [{ german: 'Das Zimmer wird dunkel.', arabic: 'الغرفة تظلم.' }, { german: 'Das Licht geht an.', arabic: 'النور يضيء.' }, { german: 'Das Haus schläft.', arabic: 'المنزل هادئ.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Tor', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Tor steht offen.', arabic: 'البوابة مفتوحة.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Feld', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Feld ist weit.', arabic: 'الحقل واسع.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Plan', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Ziel', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Bild', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Bild zeigt es.', arabic: 'الصورة توضحه.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Buch', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Buch hilft.', arabic: 'الكتاب يساعد.' }] },
  { id: 31, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Blatt', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Blatt liegt dort.', arabic: 'الورقة هناك.' }] },
  { id: 32, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Amt', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Amt prüft es.', arabic: 'الدائرة تفحصه.' }] },
  { id: 33, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Archiv', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Archiv ist voll.', arabic: 'الأرشيف ممتلئ.' }] },
  { id: 34, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Licht', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Licht brennt.', arabic: 'النور مشتعل.' }] },
  { id: 35, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Wort', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Wort passt.', arabic: 'الكلمة مناسبة.' }] },
  { id: 36, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Heft', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Heft ist offen.', arabic: 'الدفتر مفتوح.' }] },
  { id: 37, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Haus', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Haus steht.', arabic: 'المنزل قائم.' }] },
  { id: 38, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Jahr', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Jahr endet.', arabic: 'السنة تنتهي.' }] },
  { id: 39, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Tier', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Tier läuft.', arabic: 'الحيوان يركض.' }] },
  { id: 40, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Signal', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Signal passt.', arabic: 'الإشارة مناسبة.' }] },
  { id: 41, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Konto', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Konto ist aktiv.', arabic: 'الحساب نشط.' }] },
  { id: 42, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Radio', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Radio läuft.', arabic: 'الراديو يعمل.' }] },
  { id: 43, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Kino', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Kino ist voll.', arabic: 'السينما ممتلئة.' }] },
  { id: 44, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Auto', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Auto parkt.', arabic: 'السيارة متوقفة.' }] },
  { id: 45, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Foto', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Foto ist klar.', arabic: 'الصورة واضحة.' }] },
  { id: 46, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Theme', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Thema passt.', arabic: 'الموضوع مناسب.' }] },
  { id: 47, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Text', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Textstück fehlt.', arabic: 'الجزء ناقص.' }] },
  { id: 48, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Raum', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Zimmer ist hell.', arabic: 'الغرفة مشرقة.' }] },
  { id: 49, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Werk', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Werk ist alt.', arabic: 'العمل قديم.' }] },
  { id: 50, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Netz', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Netz steht.', arabic: 'الشبكة قائمة.' }] },
  { id: 51, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Rätsel', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Rätsel bleibt.', arabic: 'اللغز باقٍ.' }] },
  { id: 52, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Zeichen', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Zeichen hilft.', arabic: 'العلامة تساعد.' }] },
  { id: 53, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Schiff', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Schiff fährt.', arabic: 'السفينة تبحر.' }] },
  { id: 54, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Lied', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Lied klingt.', arabic: 'الأغنية واضحة.' }] },
  { id: 55, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Glas', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Glas ist voll.', arabic: 'الكوب ممتلئ.' }] },
  { id: 56, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Brot', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Brot ist warm.', arabic: 'الخبز دافئ.' }] },
  { id: 57, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Spiel', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Spiel beginnt.', arabic: 'المباراة تبدأ.' }] },
  { id: 58, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Dach', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Dach ist neu.', arabic: 'السقف جديد.' }] },
  { id: 59, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Bett', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Bett ist bereit.', arabic: 'السرير جاهز.' }] },
  { id: 60, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Gold', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Gold glänzt.', arabic: 'الذهب يلمع.' }] },
  { id: 61, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Salz', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Salz fehlt.', arabic: 'الملح ناقص.' }] },
  { id: 62, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Meer', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Meer ist ruhig.', arabic: 'البحر هادئ.' }] },
  { id: 63, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Tal', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Tal ist grün.', arabic: 'الوادي أخضر.' }] },
  { id: 64, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Eis', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Eis schmilzt.', arabic: 'الجليد يذوب.' }] },
  { id: 65, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Öl', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Öl ist heiß.', arabic: 'الزيت ساخن.' }] },
  { id: 66, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Band', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Band hält.', arabic: 'الشريط يثبت.' }] },
  { id: 67, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Land', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Land wächst.', arabic: 'البلد ينمو.' }] },
  { id: 68, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Herz', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Herz schlägt.', arabic: 'القلب ينبض.' }] },
  { id: 69, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Ohr', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Ohr hört.', arabic: 'الأذن تسمع.' }] },
  { id: 70, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Auge', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Auge sieht.', arabic: 'العين ترى.' }] },
  { id: 71, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Haar', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Haar ist kurz.', arabic: 'الشعر قصير.' }] },
  { id: 72, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Blut', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Blut fließt.', arabic: 'الدم يجري.' }] },
  { id: 73, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Gift', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Gift wirkt.', arabic: 'السم يؤثر.' }] },
  { id: 74, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Korn', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Korn reift.', arabic: 'الحبوب تنضج.' }] },
  { id: 75, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Nest', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Nest ist warm.', arabic: 'العش دافئ.' }] },
  { id: 76, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Seil', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Seil ist fest.', arabic: 'الحبل متين.' }] },
  { id: 77, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Zelt', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Zelt steht.', arabic: 'الخيمة منصوبة.' }] },
  { id: 78, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Ziel2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Ziel bleibt.', arabic: 'الهدف باقٍ.' }] },
  { id: 79, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Lob', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Lob kommt.', arabic: 'الثناء قادم.' }] },
  { id: 80, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Amt2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Amt hilft.', arabic: 'الدائرة تساعد.' }] },
  { id: 81, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Recht', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Recht gilt.', arabic: 'الحق محفوظ.' }] },
  { id: 82, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Maß', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Maß stimmt.', arabic: 'المقياس صحيح.' }] },
  { id: 83, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Fach', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Fach ist leer.', arabic: 'الدرج فارغ.' }] },
  { id: 84, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Schild', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Schild warnt.', arabic: 'اللافتة تحذّر.' }] },
  { id: 85, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Pferd', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Pferd läuft.', arabic: 'الحصان يركض.' }] },
  { id: 86, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Schwein', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Tier ruht.', arabic: 'الحيوان يستريح.' }] },
  { id: 87, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Schaf', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Schaf frisst.', arabic: 'الخروف يأكل.' }] },
  { id: 88, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Kalb', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Kalb steht.', arabic: 'العجل واقف.' }] },
  { id: 89, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Reh', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Reh flieht.', arabic: 'الغزال يهرب.' }] },
  { id: 90, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Wolf', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Tier wartet.', arabic: 'الحيوان ينتظر.' }] },
  { id: 91, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Vogel', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Vogel fliegt.', arabic: 'الطائر يطير.' }] },
  { id: 92, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Ei', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Ei ist frisch.', arabic: 'البيضة طازجة.' }] },
  { id: 93, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Obst', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Obst ist süß.', arabic: 'الفاكهة حلوة.' }] },
  { id: 94, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Mehl', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Mehl reicht.', arabic: 'الدقيق يكفي.' }] },
  { id: 95, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Öl2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Öl ist klar.', arabic: 'الزيت صافٍ.' }] },
  { id: 96, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Bier', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Glas ist kalt.', arabic: 'الكوب بارد.' }] },
  { id: 97, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Tee', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Wasser kocht.', arabic: 'الماء يغلي.' }] },
  { id: 98, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Saft', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Glas steht.', arabic: 'الكوب موجود.' }] },
  { id: 99, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Eis2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Eis schmeckt.', arabic: 'المثلجات لذيذة.' }] },
  { id: 100, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Kuchen', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Stück ist groß.', arabic: 'القطعة كبيرة.' }] },
  { id: 101, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Salz2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Salz ist fein.', arabic: 'الملح ناعم.' }] },
  { id: 102, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Bett2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Zimmer ist warm.', arabic: 'الغرفة دافئة.' }] },
  { id: 103, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Sofa', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Sofa ist weich.', arabic: 'الأريكة ناعمة.' }] },
  { id: 104, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Regal', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Regal ist voll.', arabic: 'الرف ممتلئ.' }] },
  { id: 105, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Pult', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Pult ist neu.', arabic: 'المنضدة جديدة.' }] },
  { id: 106, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Kissen', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Bett ist ruhig.', arabic: 'السرير هادئ.' }] },
  { id: 107, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Laken', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Tuch ist weiß.', arabic: 'القماش أبيض.' }] },
  { id: 108, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Bad', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Bad ist sauber.', arabic: 'الحمام نظيف.' }] },
  { id: 109, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-WC', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Licht geht an.', arabic: 'النور يضيء.' }] },
  { id: 110, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Tor3', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Tor ist zu.', arabic: 'البوابة مغلقة.' }] },
  { id: 111, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Dach2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Dach hält.', arabic: 'السقف يحمي.' }] },
  { id: 112, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Fenster', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Fenster ist auf.', arabic: 'الشباك مفتوح.' }] },
  { id: 113, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Haus2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Haus ist alt.', arabic: 'المنزل قديم.' }] },
  { id: 114, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Hof', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Hof ist groß.', arabic: 'الفناء كبير.' }] },
  { id: 115, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Weg', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Ziel ist klar.', arabic: 'الهدف واضح.' }] },
  { id: 116, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Feld2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Feld blüht.', arabic: 'الحقل مزهر.' }] },
  { id: 117, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Wald2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Holz ist trocken.', arabic: 'الخشب جاف.' }] },
  { id: 118, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-See', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Wasser glänzt.', arabic: 'الماء يلمع.' }] },
  { id: 119, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Fluss', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Ufer ist nah.', arabic: 'الشاطئ قريب.' }] },
  { id: 120, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Berg', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Schnee liegt.', arabic: 'الثلج متراكم.' }] },
  { id: 121, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Tal2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Dorf schläft.', arabic: 'القرية هادئة.' }] },
  { id: 122, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Land2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Land ist weit.', arabic: 'الأرض واسعة.' }] },
  { id: 123, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Welt', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Leben geht weiter.', arabic: 'الحياة مستمرة.' }] },
  { id: 124, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Zeit', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Jahr vergeht.', arabic: 'السنة تمر.' }] },
  { id: 125, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Tag', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Licht kommt.', arabic: 'الضوء يظهر.' }] },
  { id: 126, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Jahr2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Ziel steht.', arabic: 'الهدف قائم.' }] },
  { id: 127, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Wort2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Heft liegt.', arabic: 'الدفتر موجود.' }] },
  { id: 128, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Buch2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Kapitel endet.', arabic: 'الفصل ينتهي.' }] },
  { id: 129, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Blatt2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Blatt ist leer.', arabic: 'الصفحة فارغة.' }] },
  { id: 130, categoryNum: 3, categoryTitle: 'نهاية (das -nis) — أدب ومفاهيم إضافية', german: 'das Hindernis-Netz2', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Signal läuft.', arabic: 'الإشارة تعمل.' }] }
];

const pureNisWordsData = nisWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('nis')
);

export default function DasNisWordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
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

  const renderColoredNisWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts.length > 0 && parts[0].toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('nis') && noun.length > 3;
      const stem = hasEnding ? noun.slice(0, -3) : noun;
      const ending = hasEnding ? noun.slice(-3) : '';
      return (
        <span>
          <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasEnding && <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>}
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

      if (lowerCore === 'das') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      if (lowerCore.endsWith('nis') && core.length > 3) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -3)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-3)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = pureNisWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let lastCategoryNum = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { text-align: center; font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 30px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .category-heading { text-align: center; font-size: 1.0rem; font-weight: 900; margin: 30px 0 15px 0; color: #22c55e; display: flex; justify-content: center; align-items: center; gap: 8px; width: 100%; padding: 0 10px; box-sizing: border-box; }
        .category-badge { background-color: #ff3333; color: #ffffff; border-radius: 50%; width: 22px; height: 22px; min-width: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; justify-content: center; align-items: center; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 15px; }
        .vocab-card:hover { border-color: #22c55e; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); font-size: 24px; line-height: 1; z-index: 2; pointer-events: none; }
        .vocab-main-row { display: flex; justify-content: space-between; align-items: center; width: 100%; margin-bottom: 6px; gap: 10px; }
        .item-number { position: absolute; top: -10px; left: 20px; width: 22px; height: 22px; border-radius: 50%; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; z-index: 2; }
        .arabic-word { font-size: 1.05rem; font-weight: 900; text-align: right; }
        .german-word { font-size: 1.0rem; font-weight: bold; direction: ltr; text-align: left; white-space: nowrap; }
        .sentences-box { width: 100%; margin-top: 16px; margin-bottom: 10px; padding-top: 12px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 20px; }
        .sentence-row { position: relative; width: 100%; padding: 16px 16px 12px 16px; border-radius: 25px 8px; border: 1.5px solid rgba(148, 163, 184, 0.7); background: rgba(15, 23, 42, 0.65); display: flex; flex-direction: column; align-items: stretch; gap: 6px; box-sizing: border-box; cursor: pointer; }
        .sentence-speaker { position: absolute; top: -13px; left: 50%; transform: translateX(-50%); width: 26px; height: 26px; border-radius: 50%; background: #1e293b; border: 1.5px solid rgba(148, 163, 184, 0.85); display: flex; align-items: center; justify-content: center; font-size: 0.78rem; line-height: 1; z-index: 2; }
        .sentence-arabic { direction: rtl; text-align: right; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .sentence-german { direction: ltr; text-align: left; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .toggle-sentences-btn { position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%); border: none; border-radius: 999px; padding: 5px 18px; font-size: 0.78rem; font-weight: 900; color: #ffffff; cursor: pointer; z-index: 3; white-space: nowrap; line-height: 1.25; }
        .toggle-sentences-btn.show-btn { background-color: #16a34a; border-radius: 30px 6px; }
        .toggle-sentences-btn.hide-btn { background-color: #ef4444; }
      `}</style>

      <h1 className="page-title">كلمات الأداة المحايدة (das -nis)</h1>
      <div className="search-container">
        <input type="text" placeholder="ابحث عن كلمة ألمانية أو عربية..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-heading">
                  <span className="category-badge">{item.categoryNum}</span>
                  <span>{item.categoryTitle}</span>
                </div>
              )}
              <div className="vocab-card" onClick={() => speakGerman(item.german)}>
                <div className="item-number">{item.id}</div>
                <div className="top-speaker-badge">🔊</div>
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredNisWord(item.german)}</div>
                </div>
                {isOpen && (
                  <div className="sentences-box" onClick={(e) => e.stopPropagation()}>
                    {item.sentences.map((s, idx) => (
                      <div key={idx} className="sentence-row" onClick={() => speakGerman(s.german)}>
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">{renderColoredSentence(s.german)}</div>
                      </div>
                    ))}
                  </div>
                )}
                <button type="button" onClick={(e) => toggleCardSentences(item.id, e)} className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}>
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