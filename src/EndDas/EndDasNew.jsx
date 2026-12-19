import React, { useState } from 'react';

const dasAllOtherEndingsData = [
  // 1. سوائل ومواد ومعادن
  { id: 1, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Wasser', arabic: 'الماء', note: 'نهاية -er / سائل أساسي', sentences: [{ german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' }, { german: 'Das Wasser kocht.', arabic: 'الماء يغلي.' }, { german: 'Das Glas ist voll.', arabic: 'الكوب ممتلئ.' }] },
  { id: 2, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Öl', arabic: 'الزيت', note: 'سائل غذائي', sentences: [{ german: 'Das Öl ist heiß.', arabic: 'الزيت ساخن.' }, { german: 'Das Öl riecht gut.', arabic: 'الزيت رائحته طيبة.' }, { german: 'Die Pfanne wartet.', arabic: 'المقلاة جاهزة.' }] },
  { id: 3, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Bier', arabic: 'البيرة', note: 'نهاية -er / مشروب', sentences: [{ german: 'Das Bier ist kalt.', arabic: 'المشروب بارد.' }, { german: 'Das Glas steht dort.', arabic: 'الكوب هناك.' }, { german: 'Der Tisch ist frei.', arabic: 'الطاولة خالية.' }] },
  { id: 4, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Blut', arabic: 'الدم', note: 'سائل حيوي', sentences: [{ german: 'Das Blut fließt.', arabic: 'الدم يجري.' }, { german: 'Das Labor prüft es.', arabic: 'المختبر يفحصه.' }, { german: 'Der Befund ist da.', arabic: 'النتيجة موجودة.' }] },
  { id: 5, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Gold', arabic: 'الذهب', note: 'معدن ثمين', sentences: [{ german: 'Das Gold glänzt.', arabic: 'الذهب يلمع.' }, { german: 'Das Stück ist schwer.', arabic: 'القطعة ثقيلة.' }, { german: 'Der Ring passt.', arabic: 'الخاتم مناسب.' }] },
  { id: 6, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Silber', arabic: 'الفضة', note: 'نهاية -er / معدن', sentences: [{ german: 'Das Silber ist hell.', arabic: 'الفضة لامعة.' }, { german: 'Das Besteck liegt bereit.', arabic: 'أدوات المائدة جاهزة.' }, { german: 'Der Preis steigt.', arabic: 'السعر يرتفع.' }] },
  { id: 7, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Eisen', arabic: 'الحديد', note: 'نهاية -en / معدن', sentences: [{ german: 'Das Eisen ist hart.', arabic: 'الحديد صلب.' }, { german: 'Das Tor hält.', arabic: 'البوابة ثابتة.' }, { german: 'Der Hammer liegt dort.', arabic: 'المطرقة هناك.' }] },
  { id: 8, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Salz', arabic: 'الملح', note: 'مادة غذائية', sentences: [{ german: 'Das Salz fehlt.', arabic: 'الملح ناقص.' }, { german: 'Das Essen schmeckt.', arabic: 'الطعام لذيذ.' }, { german: 'Die Dose ist klein.', arabic: 'العلبة صغيرة.' }] },
  { id: 9, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Mehl', arabic: 'الدقيق', note: 'مادة خام', sentences: [{ german: 'Das Mehl reicht.', arabic: 'الدقيق يكفي.' }, { german: 'Die Schüssel ist groß.', arabic: 'الوعاء كبير.' }, { german: 'Der Teig ruht.', arabic: 'العجين يرتاح.' }] },
  { id: 10, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Glas', arabic: 'الزجاج / الكوب', note: 'مادة وأداة', sentences: [{ german: 'Das Glas glänzt.', arabic: 'الزجاج يلمع.' }, { german: 'Das Fenster ist sauber.', arabic: 'النافذة نظيفة.' }, { german: 'Der Tisch ist frei.', arabic: 'الطاولة خالية.' }] },
  { id: 11, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Holz', arabic: 'الخشب', note: 'مادة طبيعية', sentences: [{ german: 'Das Holz ist trocken.', arabic: 'الخشب جاف.' }, { german: 'Das Regal ist neu.', arabic: 'الرف جديد.' }, { german: 'Der Duft ist warm.', arabic: 'الرائحة دافئة.' }] },
  { id: 12, group: 'liquids', categoryNum: 1, categoryTitle: 'سوائل ومواد ومعادن', german: 'das Eis', arabic: 'الجليد / المثلجات', note: 'حالة مادة', sentences: [{ german: 'Das Eis schmilzt.', arabic: 'الجليد يذوب.' }, { german: 'Das Wetter ist kalt.', arabic: 'الطقس بارد.' }, { german: 'Der Becher ist leer.', arabic: 'الكأس فارغ.' }] },

  // 2. أفعال محولة لأسماء
  { id: 13, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Essen', arabic: 'الطعام / الأكل', note: 'من فعل essen', sentences: [{ german: 'Das Essen ist fertig.', arabic: 'الطعام جاهز.' }, { german: 'Das Essen schmeckt gut.', arabic: 'الطعام لذيذ.' }, { german: 'Der Tisch ist gedeckt.', arabic: 'الطاولة مجهّزة.' }] },
  { id: 14, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Leben', arabic: 'الحياة', note: 'من فعل leben', sentences: [{ german: 'Das Leben geht weiter.', arabic: 'الحياة مستمرة.' }, { german: 'Das Leben ist kurz.', arabic: 'الحياة قصيرة.' }, { german: 'Der Morgen beginnt.', arabic: 'الصباح يبدأ.' }] },
  { id: 15, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Lernen', arabic: 'التعلّم', note: 'من فعل lernen', sentences: [{ german: 'Das Lernen hilft.', arabic: 'التعلّم يساعد.' }, { german: 'Das Lernen braucht Zeit.', arabic: 'التعلّم يحتاج وقتًا.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 16, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Arbeiten', arabic: 'العمل', note: 'من فعل arbeiten', sentences: [{ german: 'Das Arbeiten fällt leicht.', arabic: 'العمل سهل.' }, { german: 'Das Büro ist ruhig.', arabic: 'المكتب هادئ.' }, { german: 'Die Pause kommt.', arabic: 'الاستراحة قادمة.' }] },
  { id: 17, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Lesen', arabic: 'القراءة', note: 'من فعل lesen', sentences: [{ german: 'Das Lesen entspannt.', arabic: 'القراءة تريح الأعصاب.' }, { german: 'Das Buch ist neu.', arabic: 'الكتاب جديد.' }, { german: 'Das Licht ist hell.', arabic: 'الإضاءة ساطعة.' }] },
  { id: 18, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Schreiben', arabic: 'الكتابة', note: 'من فعل schreiben', sentences: [{ german: 'Das Schreiben übt Grammatik.', arabic: 'الكتابة تقوّي القواعد.' }, { german: 'Das Heft liegt offen.', arabic: 'الدفتر مفتوح.' }, { german: 'Der Stift schreibt.', arabic: 'القلم يكتب.' }] },
  { id: 19, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Reisen', arabic: 'السفر', note: 'من فعل reisen', sentences: [{ german: 'Das Reisen macht Spaß.', arabic: 'السفر ممتع.' }, { german: 'Das Ticket liegt bereit.', arabic: 'التذكرة جاهزة.' }, { german: 'Der Zug fährt ab.', arabic: 'القطار يتحرك.' }] },
  { id: 20, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Schwimmen', arabic: 'السباحة', note: 'من فعل schwimmen', sentences: [{ german: 'Das Schwimmen ist gesund.', arabic: 'السباحة مفيدة.' }, { german: 'Das Wasser ist warm.', arabic: 'الماء دافئ.' }, { german: 'Die Bahn ist frei.', arabic: 'الحارة خالية.' }] },
  { id: 21, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Trinken', arabic: 'الشرب', note: 'من فعل trinken', sentences: [{ german: 'Das Trinken ist wichtig.', arabic: 'الشرب مهم.' }, { german: 'Das Glas ist voll.', arabic: 'الكوب ممتلئ.' }, { german: 'Der Tag ist warm.', arabic: 'اليوم دافئ.' }] },
  { id: 22, group: 'verbs', categoryNum: 2, categoryTitle: 'أفعال محولة لأسماء (دائمًا das)', german: 'das Schlafen', arabic: 'النوم', note: 'من فعل schlafen', sentences: [{ german: 'Das Schlafen hilft.', arabic: 'النوم يساعد.' }, { german: 'Das Zimmer ist dunkel.', arabic: 'الغرفة مظلمة.' }, { german: 'Die Nacht ist ruhig.', arabic: 'الليل هادئ.' }] },

  // 3. الطبيعة والطقس والمكان
  { id: 23, group: 'nature', categoryNum: 3, categoryTitle: 'الطبيعة والطقس والمكان', german: 'das Wetter', arabic: 'الطقس', note: 'نهاية -er', sentences: [{ german: 'Das Wetter ist mild.', arabic: 'الطقس معتدل.' }, { german: 'Das Licht wechselt.', arabic: 'الضوء يتغير.' }, { german: 'Der Himmel ist klar.', arabic: 'السماء صافية.' }] },
  { id: 24, group: 'nature', categoryNum: 3, categoryTitle: 'الطبيعة والطقس والمكان', german: 'das Meer', arabic: 'البحر', note: 'نهاية -er', sentences: [{ german: 'Das Meer ist ruhig.', arabic: 'البحر هادئ.' }, { german: 'Das Wasser glänzt.', arabic: 'الماء يلمع.' }, { german: 'Der Strand ist weit.', arabic: 'الشاطئ واسع.' }] },
  { id: 25, group: 'nature', categoryNum: 3, categoryTitle: 'الطبيعة والطقس والمكان', german: 'das Tal', arabic: 'الوادي', note: 'نهاية -al', sentences: [{ german: 'Das Tal ist grün.', arabic: 'الوادي أخضر.' }, { german: 'Das Dorf liegt unten.', arabic: 'القرية بالأسفل.' }, { german: 'Der Nebel zieht ab.', arabic: 'الضباب ينقشع.' }] },
  { id: 26, group: 'nature', categoryNum: 3, categoryTitle: 'الطبيعة والطقس والمكان', german: 'das Feuer', arabic: 'النار', note: 'نهاية -er', sentences: [{ german: 'Das Feuer wärmt.', arabic: 'النار تدفئ.' }, { german: 'Das Licht flackert.', arabic: 'الضوء يومض.' }, { german: 'Der Raum ist still.', arabic: 'المكان هادئ.' }] },
  { id: 27, group: 'nature', categoryNum: 3, categoryTitle: 'الطبيعة والطقس والمكان', german: 'das Licht', arabic: 'الضوء / النور', note: 'نهاية -ht', sentences: [{ german: 'Das Licht ist hell.', arabic: 'الضوء ساطع.' }, { german: 'Das Zimmer wird wach.', arabic: 'الغرفة تستيقظ.' }, { german: 'Der Schalter klickt.', arabic: 'المفتاح يصدر صوتًا.' }] },
  { id: 28, group: 'nature', categoryNum: 3, categoryTitle: 'الطبيعة والطقس والمكان', german: 'das Feld', arabic: 'الحقل', note: 'نهاية -ld', sentences: [{ german: 'Das Feld blüht.', arabic: 'الحقل مزهر.' }, { german: 'Das Land ist weit.', arabic: 'الأرض واسعة.' }, { german: 'Der Wind weht.', arabic: 'الريح تهب.' }] },
  { id: 29, group: 'nature', categoryNum: 3, categoryTitle: 'الطبيعة والطقس والمكان', german: 'das Land', arabic: 'البلد / الريف', note: 'نهاية -nd', sentences: [{ german: 'Das Land ist grün.', arabic: 'الريف أخضر.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }, { german: 'Der Zug fährt.', arabic: 'القطار يسير.' }] },
  { id: 30, group: 'nature', categoryNum: 3, categoryTitle: 'الطبيعة والطقس والمكان', german: 'das Dorf', arabic: 'القرية', note: 'نهاية -rf', sentences: [{ german: 'Das Dorf ist klein.', arabic: 'القرية صغيرة.' }, { german: 'Das Haus steht alt.', arabic: 'المنزل قديم.' }, { german: 'Der Platz ist ruhig.', arabic: 'الساحة هادئة.' }] },

  // 4. أسماء يومية قصيرة وبداية Ge-
  { id: 31, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Buch', arabic: 'الكتاب', note: 'نهاية -ch', sentences: [{ german: 'Das Buch ist spannend.', arabic: 'الكتاب شيّق.' }, { german: 'Das Buch liegt dort.', arabic: 'الكتاب هناك.' }, { german: 'Die Seite ist leer.', arabic: 'الصفحة فارغة.' }] },
  { id: 32, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Haus', arabic: 'المنزل', note: 'نهاية -us', sentences: [{ german: 'Das Haus ist groß.', arabic: 'المنزل كبير.' }, { german: 'Das Dach ist neu.', arabic: 'السقف جديد.' }, { german: 'Die Tür ist offen.', arabic: 'الباب مفتوح.' }] },
  { id: 33, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Brot', arabic: 'الخبز', note: 'نهاية -ot', sentences: [{ german: 'Das Brot ist warm.', arabic: 'الخبز دافئ.' }, { german: 'Das Brot schmeckt frisch.', arabic: 'الخبز طازج.' }, { german: 'Der Bäcker lächelt.', arabic: 'الخباز يبتسم.' }] },
  { id: 34, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Geld', arabic: 'المال', note: 'نهاية -ld', sentences: [{ german: 'Das Geld reicht.', arabic: 'المال يكفي.' }, { german: 'Das Konto ist aktiv.', arabic: 'الحساب نشط.' }, { german: 'Die Karte liegt hier.', arabic: 'البطاقة هنا.' }] },
  { id: 35, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Kind', arabic: 'الطفل', note: 'نهاية -nd', sentences: [{ german: 'Das Kind spielt.', arabic: 'الطفل يلعب.' }, { german: 'Das Kind lacht.', arabic: 'الطفل يضحك.' }, { german: 'Der Ball rollt.', arabic: 'الكرة تتدحرج.' }] },
  { id: 36, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Bild', arabic: 'الصورة / اللوحة', note: 'نهاية -ld', sentences: [{ german: 'Das Bild hängt gerade.', arabic: 'اللوحة معلّقة باستقامة.' }, { german: 'Das Licht passt.', arabic: 'الإضاءة مناسبة.' }, { german: 'Die Wand ist weiß.', arabic: 'الحائط أبيض.' }] },
  { id: 37, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Wort', arabic: 'الكلمة', note: 'نهاية -rt', sentences: [{ german: 'Das Wort ist neu.', arabic: 'الكلمة جديدة.' }, { german: 'Das Wort klingt klar.', arabic: 'الكلمة واضحة.' }, { german: 'Der Satz passt.', arabic: 'الجملة مناسبة.' }] },
  { id: 38, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Jahr', arabic: 'السنة', note: 'نهاية -hr', sentences: [{ german: 'Das Jahr vergeht schnell.', arabic: 'السنة تمر بسرعة.' }, { german: 'Das Ziel steht.', arabic: 'الهدف قائم.' }, { german: 'Der Winter naht.', arabic: 'الشتاء يقترب.' }] },
  { id: 39, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Tier', arabic: 'الحيوان', note: 'نهاية -er', sentences: [{ german: 'Das Tier schläft.', arabic: 'الحيوان نائم.' }, { german: 'Das Feld ist weit.', arabic: 'الحقل واسع.' }, { german: 'Der Wald ist ruhig.', arabic: 'الغابة هادئة.' }] },
  { id: 40, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Fenster', arabic: 'النافذة', note: 'نهاية -er', sentences: [{ german: 'Das Fenster ist offen.', arabic: 'النافذة مفتوحة.' }, { german: 'Das Licht kommt rein.', arabic: 'الضوء يدخل.' }, { german: 'Die Luft ist frisch.', arabic: 'الهواء منعش.' }] },
  { id: 41, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Zimmer', arabic: 'الغرفة', note: 'نهاية -er', sentences: [{ german: 'Das Zimmer ist hell.', arabic: 'الغرفة مشرقة.' }, { german: 'Das Bett steht links.', arabic: 'السرير على اليسار.' }, { german: 'Die Tür schließt.', arabic: 'الباب يُغلق.' }] },
  { id: 42, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Gemüse', arabic: 'الخضروات', note: 'بداية Ge- / نهاية -e', sentences: [{ german: 'Das Gemüse ist frisch.', arabic: 'الخضروات طازجة.' }, { german: 'Das Gemüse liegt bereit.', arabic: 'الخضروات جاهزة.' }, { german: 'Der Markt öffnet.', arabic: 'السوق يفتح.' }] },
  { id: 43, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Gebäude', arabic: 'المبنى', note: 'بداية Ge- / نهاية -e', sentences: [{ german: 'Das Gebäude ist hoch.', arabic: 'المبنى مرتفع.' }, { german: 'Das Glas glänzt.', arabic: 'الزجاج يلمع.' }, { german: 'Der Eingang ist breit.', arabic: 'المدخل واسع.' }] },
  { id: 44, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Gefühl', arabic: 'الشعور / الإحساس', note: 'بداية Ge- / نهاية -hl', sentences: [{ german: 'Das Gefühl ist stark.', arabic: 'الشعور قوي.' }, { german: 'Das Herz bleibt ruhig.', arabic: 'القلب يبقى هادئًا.' }, { german: 'Der Moment zählt.', arabic: 'اللحظة مهمة.' }] },
  { id: 45, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Gesetz', arabic: 'القانون', note: 'بداية Ge- / نهاية -tz', sentences: [{ german: 'Das Gesetz gilt.', arabic: 'القانون سارٍ.' }, { german: 'Das Amt prüft es.', arabic: 'الدائرة تفحصه.' }, { german: 'Der Text ist klar.', arabic: 'النص واضح.' }] },
  { id: 46, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Gespräch', arabic: 'المحادثة / الحوار', note: 'بداية Ge- / نهاية -ch', sentences: [{ german: 'Das Gespräch hilft.', arabic: 'الحوار يساعد.' }, { german: 'Das Thema passt.', arabic: 'الموضوع مناسب.' }, { german: 'Der Raum ist still.', arabic: 'المكان هادئ.' }] },
  { id: 47, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Geschenk', arabic: 'الهدية', note: 'بداية Ge- / نهاية -nk', sentences: [{ german: 'Das Geschenk ist schön.', arabic: 'الهدية جميلة.' }, { german: 'Das Papier glänzt.', arabic: 'الورق يلمع.' }, { german: 'Der Tag ist besonders.', arabic: 'اليوم مميز.' }] },
  { id: 48, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Geschäft', arabic: 'المحل / الصفقة', note: 'بداية Ge- / نهاية -ft', sentences: [{ german: 'Das Geschäft öffnet früh.', arabic: 'المحل يفتح مبكرًا.' }, { german: 'Das Licht ist an.', arabic: 'النور مضاء.' }, { german: 'Der Kunde kommt.', arabic: 'الزبون قادم.' }] },
  { id: 49, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Gewicht', arabic: 'الوزن', note: 'بداية Ge- / نهاية -ht', sentences: [{ german: 'Das Gewicht ist gering.', arabic: 'الوزن خفيف.' }, { german: 'Das Paket ist klein.', arabic: 'الطرد صغير.' }, { german: 'Die Waage zeigt es.', arabic: 'الميزان يعرضه.' }] },

  // 5. الجسم والأدوات واللغة والمفاهيم
  { id: 50, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Herz', arabic: 'القلب', note: 'نهاية -rz', sentences: [{ german: 'Das Herz schlägt ruhig.', arabic: 'القلب ينبض بهدوء.' }, { german: 'Das Gefühl ist warm.', arabic: 'الشعور دافئ.' }, { german: 'Der Arzt prüft es.', arabic: 'الطبيب يفحصه.' }] },
  { id: 51, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Ohr', arabic: 'الأذن', note: 'نهاية -hr', sentences: [{ german: 'Das Ohr hört leise.', arabic: 'الأذن تسمع بهدوء.' }, { german: 'Das Wort ist klar.', arabic: 'الكلمة واضحة.' }, { german: 'Der Ton passt.', arabic: 'الصوت مناسب.' }] },
  { id: 52, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Auge', arabic: 'العين', note: 'نهاية -ge', sentences: [{ german: 'Das Auge sieht das Licht.', arabic: 'العين ترى الضوء.' }, { german: 'Das Bild ist scharf.', arabic: 'الصورة واضحة.' }, { german: 'Der Blick ruht.', arabic: 'النظرة هادئة.' }] },
  { id: 53, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Haar', arabic: 'الشعر', note: 'نهاية -ar', sentences: [{ german: 'Das Haar ist kurz.', arabic: 'الشعر قصير.' }, { german: 'Das Wasser ist warm.', arabic: 'الماء دافئ.' }, { german: 'Der Kamm liegt dort.', arabic: 'المشط هناك.' }] },
  { id: 54, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Ziel', arabic: 'الهدف', note: 'نهاية -el', sentences: [{ german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }, { german: 'Das Team arbeitet.', arabic: 'الفريق يعمل.' }, { german: 'Der Weg ist klar.', arabic: 'الطريق واضح.' }] },
  { id: 55, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Recht', arabic: 'الحق / القانون', note: 'نهاية -ht', sentences: [{ german: 'Das Recht gilt.', arabic: 'الحق محفوظ.' }, { german: 'Das Amt prüft es.', arabic: 'الدائرة تفحصه.' }, { german: 'Der Text ist kurz.', arabic: 'النص قصير.' }] },
  { id: 56, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Thema', arabic: 'الموضوع', note: 'نهاية -ma', sentences: [{ german: 'Das Thema ist aktuell.', arabic: 'الموضوع حالي.' }, { german: 'Das Heft ist offen.', arabic: 'الدفتر مفتوح.' }, { german: 'Der Vortrag beginnt.', arabic: 'العرض يبدأ.' }] },
  { id: 57, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Amt', arabic: 'الدائرة / المكتب الرسمي', note: 'نهاية -mt', sentences: [{ german: 'Das Amt öffnet früh.', arabic: 'المكتب يفتح مبكرًا.' }, { german: 'Das Formular liegt vor.', arabic: 'النموذج متاح.' }, { german: 'Der Termin steht.', arabic: 'الموعد مؤكد.' }] },
  { id: 58, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Blatt', arabic: 'الورقة', note: 'نهاية -tt', sentences: [{ german: 'Das Blatt ist weiß.', arabic: 'الورقة بيضاء.' }, { german: 'Das Buch liegt dort.', arabic: 'الكتاب هناك.' }, { german: 'Der Stift schreibt.', arabic: 'القلم يكتب.' }] },
  { id: 59, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Heft', arabic: 'الدفتر', note: 'نهاية -ft', sentences: [{ german: 'Das Heft ist voll.', arabic: 'الدفتر ممتلئ.' }, { german: 'Das Lernen hilft.', arabic: 'التعلّم يساعد.' }, { german: 'Der Tisch ist frei.', arabic: 'الطاولة خالية.' }] },
  { id: 60, group: 'concepts', categoryNum: 5, categoryTitle: 'الجسم والأدوات واللغة والمفاهيم', german: 'das Schiff', arabic: 'السفينة', note: 'نهاية -ff', sentences: [{ german: 'Das Schiff fährt ab.', arabic: 'السفينة تغادر.' }, { german: 'Das Meer ist ruhig.', arabic: 'البحر هادئ.' }, { german: 'Der Hafen ist nah.', arabic: 'الميناء قريب.' }] }
  ,{ id: 61, group: 'everyday', categoryNum: 4, categoryTitle: 'أسماء يومية وبداية Ge-', german: 'das Wochenende', arabic: 'عطلة نهاية الأسبوع', note: 'نهاية -e / مركبة من das Ende', sentences: [{ german: 'Das Wochenende beginnt bald.', arabic: 'عطلة نهاية الأسبوع ستبدأ قريبًا.' }, { german: 'Das Wochenende war schön.', arabic: 'عطلة نهاية الأسبوع كانت جميلة.' }, { german: 'Ich plane für das Wochenende.', arabic: 'أنا أخطط لعطلة نهاية الأسبوع.' }] },
];

export default function DasAllOtherEndingsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeGroup, setActiveGroup] = useState('all');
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

  const getEndingLen = (noun) => {
    const lower = noun.toLowerCase();
    for (const suf of ['er', 'en', 'el', 'et', 'nd', 'ld', 'rt', 'hr', 'ar', 'ch', 'us', 'ot', 'hl', 'tz', 'nk', 'ft', 'ht', 'rz', 'ge', 'mt', 'tt', 'ff', 'al', 'rf', 'e']) {
      if (lower.endsWith(suf) && noun.length > suf.length + 1) {
        return suf.length;
      }
    }
    return 0;
  };

  const renderColoredDasWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts[0]?.toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const len = getEndingLen(noun);
      const stem = len ? noun.slice(0, -len) : noun;
      const ending = len ? noun.slice(-len) : '';
      return (
        <span>
          <span style={{ color: '#22c55e', fontWeight: 'bold' }}>das</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {len > 0 && <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>}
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

      if (core.toLowerCase() === 'das') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = dasAllOtherEndingsData.filter((item) => {
    const matchesGroup = activeGroup === 'all' || item.group === activeGroup;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      item.german.toLowerCase().includes(q) ||
      item.arabic.includes(searchTerm) ||
      item.note.toLowerCase().includes(q);
    return matchesGroup && matchesSearch;
  });

  let lastCategoryNum = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { text-align: center; font-size: 1.5rem; font-weight: 900; margin-bottom: 10px; color: inherit; }
        .page-subtitle { text-align: center; font-size: 0.9rem; font-weight: 700; opacity: 0.85; margin-bottom: 14px; padding: 0 12px; }
        .tabs-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 18px; padding: 0 10px; }
        .tab-btn { border: 1px solid rgba(148, 163, 184, 0.5); background: rgba(15, 23, 42, 0.55); color: #ffffff; padding: 6px 14px; border-radius: 999px; font-size: 0.82rem; font-weight: 800; cursor: pointer; }
        .tab-btn.active { background: #22c55e; color: #0f172a; border-color: #22c55e; }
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
        .exception-meta { width: 100%; display: flex; justify-content: flex-start; font-size: 0.82rem; font-weight: 700; opacity: 0.9; margin-top: 4px; direction: rtl; }
        .sentences-box { width: 100%; margin-top: 16px; margin-bottom: 10px; padding-top: 12px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 20px; }
        .sentence-row { position: relative; width: 100%; padding: 16px 16px 12px 16px; border-radius: 25px 8px; border: 1.5px solid rgba(148, 163, 184, 0.7); background: rgba(15, 23, 42, 0.65); display: flex; flex-direction: column; align-items: stretch; gap: 6px; box-sizing: border-box; cursor: pointer; }
        .sentence-speaker { position: absolute; top: -13px; left: 50%; transform: translateX(-50%); width: 26px; height: 26px; border-radius: 50%; background: #1e293b; border: 1.5px solid rgba(148, 163, 184, 0.85); display: flex; align-items: center; justify-content: center; font-size: 0.78rem; line-height: 1; z-index: 2; }
        .sentence-arabic { direction: rtl; text-align: right; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .sentence-german { direction: ltr; text-align: left; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .toggle-sentences-btn { position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%); border: none; border-radius: 999px; padding: 5px 18px; font-size: 0.78rem; font-weight: 900; color: #ffffff; cursor: pointer; z-index: 3; white-space: nowrap; line-height: 1.25; }
        .toggle-sentences-btn.show-btn { background-color: #16a34a; border-radius: 30px 6px; }
        .toggle-sentences-btn.hide-btn { background-color: #ef4444; }
      `}</style>

      <h1 className="page-title">كل كلمات (das) بنهايات مختلفة</h1>
      <div className="page-subtitle">
        60 كلمة كلها <strong style={{ color: '#22c55e' }}>das</strong> زي <strong style={{ color: '#22c55e' }}>das Wasser</strong> — متقسمة على 5 فئات مع بحث وتبويبات.
      </div>

      <div className="tabs-row">
        <button type="button" className={`tab-btn ${activeGroup === 'all' ? 'active' : ''}`} onClick={() => setActiveGroup('all')}>
          الكل ({dasAllOtherEndingsData.length})
        </button>
        <button type="button" className={`tab-btn ${activeGroup === 'liquids' ? 'active' : ''}`} onClick={() => setActiveGroup('liquids')}>
          سوائل ومواد
        </button>
        <button type="button" className={`tab-btn ${activeGroup === 'verbs' ? 'active' : ''}`} onClick={() => setActiveGroup('verbs')}>
          أفعال كـ das
        </button>
        <button type="button" className={`tab-btn ${activeGroup === 'nature' ? 'active' : ''}`} onClick={() => setActiveGroup('nature')}>
          طبيعة وطقس
        </button>
        <button type="button" className={`tab-btn ${activeGroup === 'everyday' ? 'active' : ''}`} onClick={() => setActiveGroup('everyday')}>
          يومية و Ge-
        </button>
        <button type="button" className={`tab-btn ${activeGroup === 'concepts' ? 'active' : ''}`} onClick={() => setActiveGroup('concepts')}>
          جسم ومفاهيم
        </button>
      </div>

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
          const showHeading = activeGroup === 'all' && item.categoryNum !== lastCategoryNum;
          if (activeGroup === 'all') {
            lastCategoryNum = item.categoryNum;
          }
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
                  <div className="german-word">{renderColoredDasWord(item.german)}</div>
                </div>
                <div className="exception-meta">
                  <span>{item.note}</span>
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