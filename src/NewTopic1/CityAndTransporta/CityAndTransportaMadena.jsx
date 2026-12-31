import React, { useState } from 'react';

const stadtUndOrteData = [
  { id: 1, article: 'die', word: 'Stadt', arabic: 'المدينة', sentences: [{ german: 'Die Stadt ist groß.', arabic: 'المدينة كبيرة.' }, { german: 'Ich mag die Stadt.', arabic: 'أنا أحب المدينة.' }] },
  { id: 2, article: 'das', word: 'Dorf', arabic: 'القرية', sentences: [{ german: 'Das Dorf ist ruhig.', arabic: 'القرية هادئة.' }, { german: 'Wir wohnen im Dorf.', arabic: 'نحن نسكن في القرية.' }] },
  { id: 3, article: 'die', word: 'Hauptstadt', arabic: 'العاصمة', sentences: [{ german: 'Berlin ist die Hauptstadt.', arabic: 'برلين هي العاصمة.' }, { german: 'Die Hauptstadt ist sehr groß.', arabic: 'العاصمة كبيرة جدًا.' }] },
  { id: 4, article: 'die', word: 'Großstadt', arabic: 'المدينة الكبيرة', sentences: [{ german: 'In einer Großstadt gibt es viel Verkehr.', arabic: 'في المدينة الكبيرة يوجد مرور كثير.' }, { german: 'Sie lebt in einer Großstadt.', arabic: 'هي تعيش في مدينة كبيرة.' }] },
  { id: 5, article: 'das', word: 'Land', arabic: 'البلد / الريف', sentences: [{ german: 'Das Land ist schön.', arabic: 'البلد جميل.' }, { german: 'Am Wochenende fahren wir aufs Land.', arabic: 'في عطلة نهاية الأسبوع نذهب إلى الريف.' }] },
  { id: 6, article: 'das', word: 'Zentrum', arabic: 'وسط البلد', sentences: [{ german: 'Das Zentrum ist nah.', arabic: 'وسط البلد قريب.' }, { german: 'Wir treffen uns im Zentrum.', arabic: 'نتقابل في وسط البلد.' }] },
  { id: 7, article: 'die', word: 'Innenstadt', arabic: 'وسط المدينة', sentences: [{ german: 'Die Innenstadt ist voll.', arabic: 'وسط المدينة مزدحم.' }, { german: 'In der Innenstadt gibt es viele Läden.', arabic: 'في وسط المدينة توجد محلات كثيرة.' }] },
  { id: 8, article: 'der', word: 'Stadtteil', arabic: 'الحي', sentences: [{ german: 'Der Stadtteil ist neu.', arabic: 'الحي جديد.' }, { german: 'Unser Stadtteil ist sehr sauber.', arabic: 'حينا نظيف جدًا.' }] },
  { id: 9, article: 'das', word: 'Viertel', arabic: 'الحي', sentences: [{ german: 'Das Viertel ist sehr beliebt.', arabic: 'الحي محبوب جدًا.' }, { german: 'Ich kenne dieses Viertel gut.', arabic: 'أعرف هذا الحي جيدًا.' }] },
  { id: 10, article: 'die', word: 'Gasse', arabic: 'الزقاق', sentences: [{ german: 'Die Gasse ist eng.', arabic: 'الزقاق ضيق.' }, { german: 'Die Gasse führt zum Platz.', arabic: 'الزقاق يؤدي إلى الميدان.' }] },
  { id: 11, article: 'die', word: 'Allee', arabic: 'الشارع الواسع بالأشجار', sentences: [{ german: 'Die Allee hat viele Bäume.', arabic: 'الشارع الواسع فيه أشجار كثيرة.' }, { german: 'Wir gehen gern durch die Allee.', arabic: 'نحب المشي في الشارع الواسع.' }] },
  { id: 12, article: 'der', word: 'Weg', arabic: 'الطريق', sentences: [{ german: 'Der Weg ist kurz.', arabic: 'الطريق قصير.' }, { german: 'Kennst du den Weg?', arabic: 'هل تعرف الطريق؟' }] },
  { id: 13, article: 'der', word: 'Platz', arabic: 'الميدان / المكان', sentences: [{ german: 'Der Platz ist groß.', arabic: 'الميدان كبير.' }, { german: 'Hier ist noch Platz.', arabic: 'يوجد مكان هنا.' }] },
  { id: 14, article: 'der', word: 'Marktplatz', arabic: 'ميدان السوق', sentences: [{ german: 'Der Markt ist auf dem Marktplatz.', arabic: 'السوق في ميدان السوق.' }, { german: 'Der Marktplatz ist alt.', arabic: 'ميدان السوق قديم.' }] },
  { id: 15, article: 'die', word: 'Kreuzung', arabic: 'التقاطع', sentences: [{ german: 'An der Kreuzung halte ich.', arabic: 'عند التقاطع أقف.' }, { german: 'Die Kreuzung ist gefährlich.', arabic: 'التقاطع خطير.' }] },
  { id: 16, article: 'die', word: 'Ecke', arabic: 'الناصية', sentences: [{ german: 'Das Café ist an der Ecke.', arabic: 'المقهى عند الناصية.' }, { german: 'Biegen Sie an der Ecke ab.', arabic: 'انعطف عند الناصية.' }] },
  { id: 17, article: 'die', word: 'Ampel', arabic: 'الإشارة', sentences: [{ german: 'Die Ampel ist rot.', arabic: 'الإشارة حمراء.' }, { german: 'Warte an der Ampel.', arabic: 'انتظر عند الإشارة.' }] },
  { id: 18, article: 'der', word: 'Zebrastreifen', arabic: 'عبور المشاة', sentences: [{ german: 'Ich gehe über den Zebrastreifen.', arabic: 'أعبر من ممر المشاة.' }, { german: 'Der Zebrastreifen ist weiß.', arabic: 'ممر المشاة أبيض.' }] },
  { id: 19, article: 'der', word: 'Gehweg', arabic: 'الرصيف', sentences: [{ german: 'Der Gehweg ist breit.', arabic: 'الرصيف واسع.' }, { german: 'Bleib auf dem Gehweg.', arabic: 'ابقَ على الرصيف.' }] },
  { id: 20, article: 'der', word: 'Bürgersteig', arabic: 'الرصيف', sentences: [{ german: 'Wir gehen auf dem Bürgersteig.', arabic: 'نحن نمشي على الرصيف.' }, { german: 'Der Bürgersteig ist frei.', arabic: 'الرصيف خالٍ.' }] },
  { id: 21, article: 'die', word: 'Brücke', arabic: 'الكوبري', sentences: [{ german: 'Die Brücke ist alt.', arabic: 'الكوبري قديم.' }, { german: 'Wir fahren über die Brücke.', arabic: 'نعبر فوق الكوبري.' }] },
  { id: 22, article: 'der', word: 'Tunnel', arabic: 'النفق', sentences: [{ german: 'Der Tunnel ist lang.', arabic: 'النفق طويل.' }, { german: 'Im Tunnel ist es dunkel.', arabic: 'في النفق الجو مظلم.' }] },
  { id: 23, article: 'die', word: 'Autobahn', arabic: 'الطريق السريع', sentences: [{ german: 'Wir fahren auf der Autobahn.', arabic: 'نسير على الطريق السريع.' }, { german: 'Die Autobahn ist frei.', arabic: 'الطريق السريع مفتوح.' }] },
  { id: 24, article: 'die', word: 'Haltestelle', arabic: 'محطة الأتوبيس', sentences: [{ german: 'Die Haltestelle ist hier.', arabic: 'المحطة هنا.' }, { german: 'Ich warte an der Haltestelle.', arabic: 'أنتظر عند المحطة.' }] },
  { id: 25, article: 'der', word: 'Bahnhof', arabic: 'محطة القطار', sentences: [{ german: 'Der Bahnhof ist weit.', arabic: 'محطة القطار بعيدة.' }, { german: 'Der Zug fährt vom Bahnhof ab.', arabic: 'القطار ينطلق من المحطة.' }] },
  { id: 26, article: 'der', word: 'Flughafen', arabic: 'المطار', sentences: [{ german: 'Wir fahren zum Flughafen.', arabic: 'نحن ذاهبون إلى المطار.' }, { german: 'Der Flughafen ist groß.', arabic: 'المطار كبير.' }] },
  { id: 27, article: 'der', word: 'Hafen', arabic: 'الميناء', sentences: [{ german: 'Viele Schiffe sind im Hafen.', arabic: 'سفن كثيرة في الميناء.' }, { german: 'Der Hafen liegt am Meer.', arabic: 'الميناء يقع على البحر.' }] },
  { id: 28, article: 'das', word: 'Rathaus', arabic: 'مبنى البلدية', sentences: [{ german: 'Wo ist das Rathaus?', arabic: 'أين مبنى البلدية؟' }, { german: 'Das Rathaus ist in der Mitte.', arabic: 'مبنى البلدية في المنتصف.' }] },
  { id: 29, article: 'das', word: 'Gebäude', arabic: 'المبنى', sentences: [{ german: 'Das Gebäude ist hoch.', arabic: 'المبنى مرتفع.' }, { german: 'Das Gebäude ist modern.', arabic: 'المبنى حديث.' }] },
  { id: 30, article: 'die', word: 'Burg', arabic: 'القلعة', sentences: [{ german: 'Die Burg steht auf dem Berg.', arabic: 'القلعة تقف على الجبل.' }, { german: 'Die Burg ist sehr alt.', arabic: 'القلعة قديمة جدًا.' }] },
  { id: 31, article: 'der', word: 'Turm', arabic: 'البرج', sentences: [{ german: 'Der Turm ist sehr alt.', arabic: 'البرج قديم جدًا.' }, { german: 'Wir gehen auf den Turm.', arabic: 'نصعد إلى البرج.' }] },
  { id: 32, article: 'die', word: 'Kirche', arabic: 'الكنيسة', sentences: [{ german: 'Die Kirche ist in der Mitte.', arabic: 'الكنيسة في المنتصف.' }, { german: 'Die Kirche hat einen Turm.', arabic: 'للكنيسة برج.' }] },
  { id: 33, article: 'die', word: 'Moschee', arabic: 'المسجد', sentences: [{ german: 'Die Moschee ist groß.', arabic: 'المسجد كبير.' }, { german: 'Ich gehe in die Moschee.', arabic: 'أذهب إلى المسجد.' }] },
  { id: 34, article: 'die', word: 'Synagoge', arabic: 'المعبد اليهودي', sentences: [{ german: 'Die Synagoge liegt im Zentrum.', arabic: 'المعبد اليهودي يقع في الوسط.' }, { german: 'Die Synagoge ist alt.', arabic: 'المعبد اليهودي قديم.' }] },
  { id: 35, article: 'der', word: 'Tempel', arabic: 'المعبد', sentences: [{ german: 'Wir besuchen den Tempel.', arabic: 'نحن نزور المعبد.' }, { german: 'Der Tempel ist ruhig.', arabic: 'المعبد هادئ.' }] },
  { id: 36, article: 'der', word: 'Friedhof', arabic: 'المقبرة', sentences: [{ german: 'Der Friedhof ist ruhig.', arabic: 'المقبرة هادئة.' }, { german: 'Der Friedhof ist groß.', arabic: 'المقبرة كبيرة.' }] },
  { id: 37, article: 'das', word: 'Denkmal', arabic: 'النصب التذكاري', sentences: [{ german: 'Das Denkmal ist bekannt.', arabic: 'النصب التذكاري معروف.' }, { german: 'Wir sehen das Denkmal.', arabic: 'نحن نرى النصب التذكاري.' }] },
  { id: 38, article: 'das', word: 'Museum', arabic: 'المتحف', sentences: [{ german: 'Das Museum öffnet um neun.', arabic: 'المتحف يفتح الساعة التاسعة.' }, { german: 'Das Museum ist interessant.', arabic: 'المتحف ممتع.' }] },
  { id: 39, article: 'das', word: 'Theater', arabic: 'المسرح', sentences: [{ german: 'Heute gehen wir ins Theater.', arabic: 'اليوم نذهب إلى المسرح.' }, { german: 'Das Theater ist voll.', arabic: 'المسرح ممتلئ.' }] },
  { id: 40, article: 'das', word: 'Kino', arabic: 'السينما', sentences: [{ german: 'Der Film läuft im Kino.', arabic: 'الفيلم يُعرض في السينما.' }, { german: 'Wir gehen ins Kino.', arabic: 'نذهب إلى السينما.' }] },
  { id: 41, article: 'die', word: 'Bibliothek', arabic: 'المكتبة', sentences: [{ german: 'Ich lerne in der Bibliothek.', arabic: 'أذاكر في المكتبة.' }, { german: 'Die Bibliothek ist leise.', arabic: 'المكتبة هادئة.' }] },
  { id: 42, article: 'die', word: 'Galerie', arabic: 'المعرض الفني', sentences: [{ german: 'Die Galerie zeigt moderne Kunst.', arabic: 'المعرض يعرض فنًا حديثًا.' }, { german: 'Die Galerie ist offen.', arabic: 'المعرض مفتوح.' }] },
  { id: 43, article: 'das', word: 'Stadion', arabic: 'الاستاد', sentences: [{ german: 'Das Stadion ist voll.', arabic: 'الاستاد ممتلئ.' }, { german: 'Das Spiel ist im Stadion.', arabic: 'المباراة في الاستاد.' }] },
  { id: 44, article: 'das', word: 'Schwimmbad', arabic: 'حمام السباحة', sentences: [{ german: 'Im Sommer gehe ich ins Schwimmbad.', arabic: 'في الصيف أذهب إلى حمام السباحة.' }, { german: 'Das Schwimmbad ist sauber.', arabic: 'حمام السباحة نظيف.' }] },
  { id: 45, article: 'der', word: 'Zoo', arabic: 'حديقة الحيوان', sentences: [{ german: 'Die Kinder mögen den Zoo.', arabic: 'الأطفال يحبون حديقة الحيوان.' }, { german: 'Der Zoo ist groß.', arabic: 'حديقة الحيوان كبيرة.' }] },
  { id: 46, article: 'der', word: 'Park', arabic: 'الحديقة العامة', sentences: [{ german: 'Wir spazieren im Park.', arabic: 'نتمشى في الحديقة.' }, { german: 'Der Park ist grün.', arabic: 'الحديقة خضراء.' }] },
  { id: 47, article: 'der', word: 'Spielplatz', arabic: 'الملعب (للأطفال)', sentences: [{ german: 'Der Spielplatz ist sauber.', arabic: 'الملعب نظيف.' }, { german: 'Die Kinder spielen auf dem Spielplatz.', arabic: 'الأطفال يلعبون في الملعب.' }] },
  { id: 48, article: 'der', word: 'Brunnen', arabic: 'النافورة / البئر', sentences: [{ german: 'Der Brunnen ist schön.', arabic: 'النافورة جميلة.' }, { german: 'Wasser fließt aus dem Brunnen.', arabic: 'الماء يتدفق من النافورة.' }] },
  { id: 49, article: 'der', word: 'Fluss', arabic: 'النهر', sentences: [{ german: 'Der Fluss fließt durch die Stadt.', arabic: 'النهر يجري عبر المدينة.' }, { german: 'Der Fluss ist breit.', arabic: 'النهر عريض.' }] },
  { id: 50, article: 'der', word: 'See', arabic: 'البحيرة', sentences: [{ german: 'Das Wasser im See ist klar.', arabic: 'الماء في البحيرة صافٍ.' }, { german: 'Wir sitzen am See.', arabic: 'نجلس عند البحيرة.' }] },
  { id: 51, article: 'das', word: 'Meer', arabic: 'البحر', sentences: [{ german: 'Wir fahren ans Meer.', arabic: 'نحن ذاهبون إلى البحر.' }, { german: 'Das Meer ist blau.', arabic: 'البحر أزرق.' }] },
  { id: 52, article: 'der', word: 'Strand', arabic: 'الشاطئ', sentences: [{ german: 'Der Strand ist lang.', arabic: 'الشاطئ طويل.' }, { german: 'Wir liegen am Strand.', arabic: 'نستلقي على الشاطئ.' }] },
  { id: 53, article: 'der', word: 'Wald', arabic: 'الغابة', sentences: [{ german: 'Im Wald ist es kühl.', arabic: 'في الغابة الجو لطيف.' }, { german: 'Der Wald hat viele Bäume.', arabic: 'الغابة فيها أشجار كثيرة.' }] },
  { id: 54, article: 'der', word: 'Berg', arabic: 'الجبل', sentences: [{ german: 'Der Berg ist hoch.', arabic: 'الجبل عالٍ.' }, { german: 'Wir wandern auf den Berg.', arabic: 'نتنزه صعودًا إلى الجبل.' }] },
  { id: 55, article: 'das', word: 'Tal', arabic: 'الوادي', sentences: [{ german: 'Das Dorf liegt im Tal.', arabic: 'القرية تقع في الوادي.' }, { german: 'Das Tal ist grün.', arabic: 'الوادي أخضر.' }] },
  { id: 56, article: 'die', word: 'Wüste', arabic: 'الصحراء', sentences: [{ german: 'In der Wüste ist es heiß.', arabic: 'في الصحراء الجو حار.' }, { german: 'Die Wüste ist groß.', arabic: 'الصحراء كبيرة.' }] },
  { id: 57, article: 'die', word: 'Insel', arabic: 'الجزيرة', sentences: [{ german: 'Die Insel ist klein.', arabic: 'الجزيرة صغيرة.' }, { german: 'Wir fahren auf die Insel.', arabic: 'نذهب إلى الجزيرة.' }] },
  { id: 58, article: 'die', word: 'Schule', arabic: 'المدرسة', sentences: [{ german: 'Die Schule beginnt um acht.', arabic: 'المدرسة تبدأ الساعة الثامنة.' }, { german: 'Die Schule ist nah.', arabic: 'المدرسة قريبة.' }] },
  { id: 59, article: 'die', word: 'Universität', arabic: 'الجامعة', sentences: [{ german: 'Er studiert an der Universität.', arabic: 'هو يدرس في الجامعة.' }, { german: 'Die Universität ist groß.', arabic: 'الجامعة كبيرة.' }] },
  { id: 60, article: 'der', word: 'Kindergarten', arabic: 'الحضانة', sentences: [{ german: 'Der Kindergarten ist nah.', arabic: 'الحضانة قريبة.' }, { german: 'Mein Kind geht in den Kindergarten.', arabic: 'طفلي يذهب إلى الحضانة.' }] },
  { id: 61, article: 'die', word: 'Post', arabic: 'البريد', sentences: [{ german: 'Ich gehe zur Post.', arabic: 'أذهب إلى البريد.' }, { german: 'Die Post ist offen.', arabic: 'البريد مفتوح.' }] },
  { id: 62, article: 'die', word: 'Polizei', arabic: 'الشرطة', sentences: [{ german: 'Die Polizei hilft uns.', arabic: 'الشرطة تساعدنا.' }, { german: 'Ruf die Polizei.', arabic: 'اتصل بالشرطة.' }] },
  { id: 63, article: 'die', word: 'Feuerwehr', arabic: 'المطافئ', sentences: [{ german: 'Die Feuerwehr kommt schnell.', arabic: 'المطافئ تأتي بسرعة.' }, { german: 'Die Feuerwehr ist hier.', arabic: 'المطافئ هنا.' }] },
  { id: 64, article: 'das', word: 'Büro', arabic: 'المكتب', sentences: [{ german: 'Mein Büro ist im zweiten Stock.', arabic: 'مكتبي في الطابق الثاني.' }, { german: 'Ich arbeite im Büro.', arabic: 'أعمل في المكتب.' }] },
  { id: 65, article: 'die', word: 'Fabrik', arabic: 'المصنع', sentences: [{ german: 'Die Fabrik ist groß.', arabic: 'المصنع كبير.' }, { german: 'Er arbeitet in der Fabrik.', arabic: 'هو يعمل في المصنع.' }] },
  { id: 66, article: 'die', word: 'Firma', arabic: 'الشركة', sentences: [{ german: 'Ich arbeite in einer Firma.', arabic: 'أعمل في شركة.' }, { german: 'Die Firma ist bekannt.', arabic: 'الشركة معروفة.' }] },
  { id: 67, article: 'das', word: 'Geschäft', arabic: 'المحل', sentences: [{ german: 'Das Geschäft ist offen.', arabic: 'المحل مفتوح.' }, { german: 'Ich gehe ins Geschäft.', arabic: 'أذهب إلى المحل.' }] },
  { id: 68, article: 'der', word: 'Laden', arabic: 'المحل', sentences: [{ german: 'Der Laden schließt um acht.', arabic: 'المحل يغلق الساعة الثامنة.' }, { german: 'Der Laden ist klein.', arabic: 'المحل صغير.' }] },
  { id: 69, article: 'der', word: 'Supermarkt', arabic: 'السوبر ماركت', sentences: [{ german: 'Wir kaufen im Supermarkt ein.', arabic: 'نتسوق من السوبر ماركت.' }, { german: 'Der Supermarkt ist nah.', arabic: 'السوبر ماركت قريب.' }] },
  { id: 70, article: 'der', word: 'Markt', arabic: 'السوق', sentences: [{ german: 'Der Markt ist am Samstag.', arabic: 'السوق يوم السبت.' }, { german: 'Auf dem Markt gibt es Obst.', arabic: 'في السوق توجد فاكهة.' }] },
  { id: 71, article: 'die', word: 'Bäckerei', arabic: 'المخبز', sentences: [{ german: 'Ich kaufe Brot in der Bäckerei.', arabic: 'أشتري خبزًا من المخبز.' }, { german: 'Die Bäckerei riecht gut.', arabic: 'رائحة المخبز جميلة.' }] },
  { id: 72, article: 'die', word: 'Metzgerei', arabic: 'محل الجزارة', sentences: [{ german: 'Die Metzgerei ist gleich nebenan.', arabic: 'محل الجزارة بجوارنا مباشرة.' }, { german: 'Wir kaufen Fleisch in der Metzgerei.', arabic: 'نشتري لحمًا من محل الجزارة.' }] },
  { id: 73, article: 'der', word: 'Blumenladen', arabic: 'محل الزهور', sentences: [{ german: 'Im Blumenladen gibt es Rosen.', arabic: 'في محل الزهور توجد ورود.' }, { german: 'Der Blumenladen ist schön.', arabic: 'محل الزهور جميل.' }] },
  { id: 74, article: 'die', word: 'Buchhandlung', arabic: 'المكتبة (لبيع الكتب)', sentences: [{ german: 'Ich suche ein Buch in der Buchhandlung.', arabic: 'أبحث عن كتاب في المكتبة.' }, { german: 'Die Buchhandlung ist groß.', arabic: 'المكتبة كبيرة.' }] },
  { id: 75, article: 'das', word: 'Kaufhaus', arabic: 'المول / متجر كبير', sentences: [{ german: 'Das Kaufhaus hat fünf Etagen.', arabic: 'المتجر الكبير له خمسة طوابق.' }, { german: 'Wir gehen ins Kaufhaus.', arabic: 'نذهب إلى المتجر الكبير.' }] },
  { id: 76, article: 'das', word: 'Einkaufszentrum', arabic: 'مركز التسوق', sentences: [{ german: 'Das Einkaufszentrum ist modern.', arabic: 'مركز التسوق حديث.' }, { german: 'Am Freitag gehe ich ins Einkaufszentrum.', arabic: 'يوم الجمعة أذهب إلى مركز التسوق.' }] },
  { id: 77, article: 'die', word: 'Boutique', arabic: 'البوتيك', sentences: [{ german: 'Die Boutique hat schöne Kleider.', arabic: 'البوتيك لديه ملابس جميلة.' }, { german: 'Die Boutique ist klein.', arabic: 'البوتيك صغير.' }] },
  { id: 78, article: 'der', word: 'Friseursalon', arabic: 'صالون الحلاقة', sentences: [{ german: 'Ich habe einen Termin im Friseursalon.', arabic: 'لدي موعد في صالون الحلاقة.' }, { german: 'Der Friseursalon ist offen.', arabic: 'صالون الحلاقة مفتوح.' }] },
  { id: 79, article: 'das', word: 'Restaurant', arabic: 'المطعم', sentences: [{ german: 'Das Essen im Restaurant ist lecker.', arabic: 'الطعام في المطعم لذيذ.' }, { german: 'Wir reservieren im Restaurant.', arabic: 'نحجز في المطعم.' }] },
  { id: 80, article: 'das', word: 'Café', arabic: 'الكافيه', sentences: [{ german: 'Wir trinken Kaffee im Café.', arabic: 'نشرب قهوة في الكافيه.' }, { german: 'Das Café ist gemütlich.', arabic: 'الكافيه مريح.' }] },
  { id: 81, article: 'die', word: 'Kneipe', arabic: 'البار', sentences: [{ german: 'Die Kneipe ist abends voll.', arabic: 'البار مزدحم مساءً.' }, { german: 'Die Kneipe ist in der Altstadt.', arabic: 'البار في المدينة القديمة.' }] },
  { id: 82, article: 'die', word: 'Imbissbude', arabic: 'كشك الأكل السريع', sentences: [{ german: 'An der Imbissbude gibt es Pommes.', arabic: 'في كشك الأكل السريع توجد بطاطس.' }, { german: 'Die Imbissbude ist schnell.', arabic: 'كشك الأكل السريع سريع.' }] },
  { id: 83, article: 'die', word: 'Tankstelle', arabic: 'محطة البنزين', sentences: [{ german: 'Die Tankstelle ist rechts.', arabic: 'محطة البنزين على اليمين.' }, { german: 'Wir tanken an der Tankstelle.', arabic: 'نملأ الوقود في محطة البنزين.' }] },
  { id: 84, article: 'die', word: 'Werkstatt', arabic: 'الورشة', sentences: [{ german: 'Das Auto ist in der Werkstatt.', arabic: 'السيارة في الورشة.' }, { german: 'Die Werkstatt repariert Wagen.', arabic: 'الورشة تصلح السيارات.' }] },
  { id: 85, article: 'der', word: 'Parkplatz', arabic: 'موقف السيارات', sentences: [{ german: 'Hier gibt es einen Parkplatz.', arabic: 'يوجد هنا موقف سيارات.' }, { german: 'Der Parkplatz ist frei.', arabic: 'موقف السيارات خالٍ.' }] },
  { id: 86, article: 'das', word: 'Parkhaus', arabic: 'الجراج متعدد الأدوار', sentences: [{ german: 'Wir parken im Parkhaus.', arabic: 'نركن في الجراج متعدد الأدوار.' }, { german: 'Das Parkhaus ist teuer.', arabic: 'الجراج متعدد الأدوار غالٍ.' }] },
  { id: 87, article: 'die', word: 'Jugendherberge', arabic: 'بيت الشباب', sentences: [{ german: 'Wir schlafen in der Jugendherberge.', arabic: 'ننام في بيت الشباب.' }, { german: 'Die Jugendherberge ist billig.', arabic: 'بيت الشباب رخيص.' }] },
  { id: 88, article: 'der', word: 'Campingplatz', arabic: 'مكان التخييم', sentences: [{ german: 'Der Campingplatz liegt am See.', arabic: 'مكان التخييم يقع على البحيرة.' }, { german: 'Wir zelten auf dem Campingplatz.', arabic: 'نخيم في مكان التخييم.' }] },
  { id: 89, article: 'das', word: 'Reisebüro', arabic: 'مكتب السفر', sentences: [{ german: 'Wir buchen im Reisebüro.', arabic: 'نحجز من مكتب السفر.' }, { german: 'Das Reisebüro hilft uns.', arabic: 'مكتب السفر يساعدنا.' }] },
  { id: 90, article: 'das', word: 'Touristenbüro', arabic: 'مكتب السياحة', sentences: [{ german: 'Im Touristenbüro gibt es Karten.', arabic: 'في مكتب السياحة توجد خرائط.' }, { german: 'Das Touristenbüro ist am Bahnhof.', arabic: 'مكتب السياحة عند المحطة.' }] },
  { id: 91, article: 'die', word: 'Sehenswürdigkeit', arabic: 'المعلم السياحي', sentences: [{ german: 'Das Schloss ist eine Sehenswürdigkeit.', arabic: 'القصر معلم سياحي.' }, { german: 'Wir sehen viele Sehenswürdigkeiten.', arabic: 'نرى معالم سياحية كثيرة.' }] },
  { id: 92, article: 'die', word: 'Altstadt', arabic: 'المدينة القديمة', sentences: [{ german: 'Die Altstadt ist sehr schön.', arabic: 'المدينة القديمة جميلة جدًا.' }, { german: 'In der Altstadt ist es ruhig.', arabic: 'في المدينة القديمة الجو هادئ.' }] },
  { id: 93, article: 'der', word: 'Stadtplan', arabic: 'خريطة المدينة', sentences: [{ german: 'Hast du einen Stadtplan?', arabic: 'هل معك خريطة المدينة؟' }, { german: 'Der Stadtplan ist hilfreich.', arabic: 'خريطة المدينة مفيدة.' }] },
  { id: 94, article: 'die', word: 'Karte', arabic: 'الخريطة', sentences: [{ german: 'Ich sehe auf die Karte.', arabic: 'أنظر إلى الخريطة.' }, { german: 'Die Karte zeigt den Weg.', arabic: 'الخريطة توضح الطريق.' }] },
  { id: 95, article: 'der', word: 'Norden', arabic: 'الشمال', sentences: [{ german: 'Hamburg liegt im Norden.', arabic: 'هامبورغ تقع في الشمال.' }, { german: 'Wir fahren nach Norden.', arabic: 'نتجه شمالًا.' }] },
  { id: 96, article: 'der', word: 'Süden', arabic: 'الجنوب', sentences: [{ german: 'München liegt im Süden.', arabic: 'ميونخ تقع في الجنوب.' }, { german: 'Im Süden ist es warm.', arabic: 'في الجنوب الجو دافئ.' }] },
  { id: 97, article: 'der', word: 'Osten', arabic: 'الشرق', sentences: [{ german: 'Die Sonne geht im Osten auf.', arabic: 'الشمس تشرق من الشرق.' }, { german: 'Der Osten ist weit.', arabic: 'الشرق بعيد.' }] },
  { id: 98, article: 'der', word: 'Westen', arabic: 'الغرب', sentences: [{ german: 'Die Sonne geht im Westen unter.', arabic: 'الشمس تغرب في الغرب.' }, { german: 'Wir fahren nach Westen.', arabic: 'نتجه غربًا.' }] },
  { id: 99, article: 'die', word: 'Richtung', arabic: 'الاتجاه', sentences: [{ german: 'In welche Richtung gehst du?', arabic: 'في أي اتجاه تذهب؟' }, { german: 'Das ist die richtige Richtung.', arabic: 'هذا هو الاتجاه الصحيح.' }] },
  { id: 100, article: '', word: 'links', arabic: 'شمال / يسار', sentences: [{ german: 'Biegen Sie links ab.', arabic: 'انعطف يسارًا.' }, { german: 'Der Laden ist links.', arabic: 'المحل على اليسار.' }] },
  { id: 101, article: '', word: 'rechts', arabic: 'يمين', sentences: [{ german: 'Die Bank ist rechts.', arabic: 'البنك على اليمين.' }, { german: 'Gehen Sie rechts.', arabic: 'اذهب يمينًا.' }] },
  { id: 102, article: '', word: 'geradeaus', arabic: 'على طول', sentences: [{ german: 'Gehen Sie einfach geradeaus.', arabic: 'امشِ على طول فقط.' }, { german: 'Fahren Sie geradeaus weiter.', arabic: 'استمر على طول.' }] },
  { id: 103, article: '', word: 'oben', arabic: 'فوق', sentences: [{ german: 'Das Zimmer ist oben.', arabic: 'الغرفة في الأعلى.' }, { german: 'Schau nach oben.', arabic: 'انظر للأعلى.' }] },
  { id: 104, article: '', word: 'unten', arabic: 'تحت', sentences: [{ german: 'Der Eingang ist unten.', arabic: 'المدخل في الأسفل.' }, { german: 'Die Tasche liegt unten.', arabic: 'الحقيبة بالأسفل.' }] },
  { id: 105, article: '', word: 'vorne', arabic: 'قدام', sentences: [{ german: 'Ich sitze vorne.', arabic: 'أجلس في الأمام.' }, { german: 'Die Tür ist vorne.', arabic: 'الباب في الأمام.' }] },
  { id: 106, article: '', word: 'hinten', arabic: 'ورا', sentences: [{ german: 'Der Garten ist hinten.', arabic: 'الحديقة في الخلف.' }, { german: 'Er steht hinten.', arabic: 'هو يقف في الخلف.' }] },
  { id: 107, article: '', word: 'hier', arabic: 'هنا', sentences: [{ german: 'Ich bin hier.', arabic: 'أنا هنا.' }, { german: 'Komm bitte hierher.', arabic: 'تعال إلى هنا من فضلك.' }] },
  { id: 108, article: '', word: 'dort', arabic: 'هناك', sentences: [{ german: 'Der Bus hält dort.', arabic: 'الباص يقف هناك.' }, { german: 'Siehst du das Haus dort?', arabic: 'هل ترى المنزل هناك؟' }] },
  { id: 109, article: '', word: 'da', arabic: 'هناك / هنا', sentences: [{ german: 'Da ist der Ausgang.', arabic: 'هناك المخرج.' }, { german: 'Ich bin gleich da.', arabic: 'سأكون هناك حالًا.' }] },
  { id: 110, article: '', word: 'überall', arabic: 'في كل مكان', sentences: [{ german: 'Es gibt Cafés überall.', arabic: 'توجد مقاهٍ في كل مكان.' }, { german: 'Ich suche überall.', arabic: 'أبحث في كل مكان.' }] },
  { id: 111, article: '', word: 'nirgends', arabic: 'في أي مكان (لا)', sentences: [{ german: 'Ich finde den Schlüssel nirgends.', arabic: 'لا أجد المفتاح في أي مكان.' }, { german: 'Hier ist nirgends Platz.', arabic: 'لا يوجد مكان في أي جهة هنا.' }] },
  { id: 112, article: '', word: 'in der Nähe', arabic: 'قريب', sentences: [{ german: 'Ein Supermarkt ist in der Nähe.', arabic: 'يوجد سوبر ماركت قريب.' }, { german: 'Ich wohne in der Nähe.', arabic: 'أسكن في مكان قريب.' }] },
  { id: 113, article: '', word: 'weit weg', arabic: 'بعيد', sentences: [{ german: 'Das Hotel ist weit weg.', arabic: 'الفندق بعيد.' }, { german: 'Der Strand ist nicht weit weg.', arabic: 'الشاطئ ليس بعيدًا.' }] },
  { id: 114, article: '', word: 'gegenüber', arabic: 'قبالة', sentences: [{ german: 'Die Post ist gegenüber.', arabic: 'البريد في المقابل.' }, { german: 'Er sitzt mir gegenüber.', arabic: 'هو يجلس قبالتي.' }] },
  { id: 115, article: '', word: 'neben', arabic: 'بجانب', sentences: [{ german: 'Ich wohne neben der Schule.', arabic: 'أسكن بجانب المدرسة.' }, { german: 'Die Bank ist neben dem Hotel.', arabic: 'البنك بجانب الفندق.' }] },
  { id: 116, article: '', word: 'zwischen', arabic: 'بين', sentences: [{ german: 'Die Bank ist zwischen Hotel und Park.', arabic: 'البنك بين الفندق والحديقة.' }, { german: 'Ich sitze zwischen zwei Freunden.', arabic: 'أجلس بين صديقين.' }] },
  { id: 117, article: '', word: 'vor', arabic: 'قبل / أمام', sentences: [{ german: 'Wir warten vor dem Kino.', arabic: 'ننتظر أمام السينما.' }, { german: 'Das Auto steht vor dem Haus.', arabic: 'السيارة تقف أمام المنزل.' }] },
  { id: 118, article: '', word: 'hinter', arabic: 'وراء', sentences: [{ german: 'Der Parkplatz ist hinter dem Haus.', arabic: 'الموقف خلف المنزل.' }, { german: 'Der Garten ist hinter der Schule.', arabic: 'الحديقة خلف المدرسة.' }] },
  { id: 119, article: '', word: 'über', arabic: 'فوق', sentences: [{ german: 'Die Brücke geht über den Fluss.', arabic: 'الكوبري يمر فوق النهر.' }, { german: 'Das Flugzeug fliegt über uns.', arabic: 'الطائرة تطير فوقنا.' }] },
  { id: 120, article: '', word: 'unter', arabic: 'تحت', sentences: [{ german: 'Der Tunnel liegt unter der Straße.', arabic: 'النفق يقع تحت الشارع.' }, { german: 'Die Tasche steht unter dem Tisch.', arabic: 'الحقيبة تحت الطاولة.' }] },
  { id: 121, article: '', word: 'an', arabic: 'على / عند', sentences: [{ german: 'Wir treffen uns an der Haltestelle.', arabic: 'نتقابل عند المحطة.' }, { german: 'Das Bild hängt an der Wand.', arabic: 'الصورة معلقة على الحائط.' }] },
  { id: 122, article: '', word: 'bei', arabic: 'عند', sentences: [{ german: 'Ich bin heute bei meinem Freund.', arabic: 'أنا اليوم عند صديقي.' }, { german: 'Wir essen bei meinen Eltern.', arabic: 'نأكل عند والديّ.' }] },
  { id: 123, article: '', word: 'zu', arabic: 'إلى', sentences: [{ german: 'Ich gehe zu Fuß.', arabic: 'أذهب سيرًا على الأقدام.' }, { german: 'Ich fahre zur Arbeit.', arabic: 'أذهب إلى العمل.' }] },
  { id: 124, article: '', word: 'nach', arabic: 'بعد / إلى (مدينة)', sentences: [{ german: 'Ich fahre nach Berlin.', arabic: 'أسافر إلى برلين.' }, { german: 'Nach der Arbeit gehe ich heim.', arabic: 'بعد العمل أعود للبيت.' }] },
  { id: 125, article: '', word: 'von', arabic: 'من', sentences: [{ german: 'Der Zug kommt von München.', arabic: 'القطار قادم من ميونخ.' }, { german: 'Das Geschenk ist von dir.', arabic: 'الهدية منك.' }] },
  { id: 126, article: '', word: 'aus', arabic: 'من (مصدر)', sentences: [{ german: 'Ich komme aus Ägypten.', arabic: 'أنا من مصر.' }, { german: 'Er kommt aus dem Haus.', arabic: 'هو يخرج من المنزل.' }] },
  { id: 127, article: '', word: 'durch', arabic: 'من خلال', sentences: [{ german: 'Wir gehen durch den Park.', arabic: 'نمشي عبر الحديقة.' }, { german: 'Der Zug fährt durch den Tunnel.', arabic: 'القطار يمر عبر النفق.' }] },
  { id: 128, article: '', word: 'um', arabic: 'حول', sentences: [{ german: 'Wir gehen um die Ecke.', arabic: 'نلف حول الناصية.' }, { german: 'Der Film beginnt um acht.', arabic: 'الفيلم يبدأ الساعة الثامنة.' }] },
  { id: 129, article: '', word: 'entlang', arabic: 'على طول', sentences: [{ german: 'Gehen Sie den Fluss entlang.', arabic: 'امشِ على طول النهر.' }, { german: 'Wir laufen die Straße entlang.', arabic: 'نمشي على طول الشارع.' }] },
  { id: 130, article: '', word: 'den Weg fragen', arabic: 'يسأل عن الطريق', sentences: [{ german: 'Ich muss den Weg fragen.', arabic: 'يجب أن أسأل عن الطريق.' }, { german: 'Sie fragt nach dem Weg.', arabic: 'هي تسأل عن الطريق.' }] },
  { id: 131, article: '', word: 'finden', arabic: 'يجد', sentences: [{ german: 'Ich finde das Haus leicht.', arabic: 'أجد المنزل بسهولة.' }, { german: 'Findest du den Bahnhof?', arabic: 'هل تجد محطة القطار؟' }] },
  { id: 132, article: '', word: 'suchen', arabic: 'يبحث', sentences: [{ german: 'Wir suchen ein Hotel.', arabic: 'نحن نبحث عن فندق.' }, { german: 'Ich suche einen Parkplatz.', arabic: 'أبحث عن موقف سيارات.' }] },
  { id: 133, article: '', word: 'gehen', arabic: 'يمشي', sentences: [{ german: 'Ich gehe nach Hause.', arabic: 'أذهب إلى المنزل.' }, { german: 'Wir gehen zu Fuß.', arabic: 'نحن نمشي سيرًا.' }] },
  { id: 134, article: '', word: 'laufen', arabic: 'يجري / يمشي', sentences: [{ german: 'Er läuft jeden Morgen.', arabic: 'هو يركض كل صباح.' }, { german: 'Der Bus läuft pünktlich.', arabic: 'الباص يعمل في موعده.' }] },
  { id: 135, article: '', word: 'abbiegen', arabic: 'يلف', sentences: [{ german: 'Bitte hier links abbiegen.', arabic: 'من فضلك انعطف يسارًا هنا.' }, { german: 'Wir biegen rechts ab.', arabic: 'ننعطف يمينًا.' }] },
  { id: 136, article: '', word: 'überqueren', arabic: 'يعبر', sentences: [{ german: 'Wir überqueren die Straße.', arabic: 'نعبر الشارع.' }, { german: 'Überquere die Brücke vorsichtig.', arabic: 'اعبر الجسر بحذر.' }] },
  { id: 137, article: '', word: 'folgen', arabic: 'يتبع', sentences: [{ german: 'Folgen Sie der Straße.', arabic: 'اتبع الشارع.' }, { german: 'Ich folge dem Schild.', arabic: 'أتبع اللافتة.' }] },
  { id: 138, article: '', word: 'erreichen', arabic: 'يصل إلى', sentences: [{ german: 'Wir erreichen das Ziel bald.', arabic: 'نصل إلى الهدف قريبًا.' }, { german: 'Er erreicht den Zug.', arabic: 'هو يلحق بالقطار.' }] },
  { id: 139, article: '', word: 'ankommen', arabic: 'يصل', sentences: [{ german: 'Der Zug kommt pünktlich an.', arabic: 'القطار يصل في الموعد.' }, { german: 'Wann kommst du an?', arabic: 'متى تصل؟' }] },
  { id: 140, article: '', word: 'verlaufen (sich)', arabic: 'يضيع الطريق', sentences: [{ german: 'Ich habe mich verlaufen.', arabic: 'لقد ضللت الطريق.' }, { german: 'Verlauf dich nicht!', arabic: 'لا تضل الطريق!' }] },
  { id: 141, article: 'die', word: 'Umgebung', arabic: 'المنطقة المحيطة', sentences: [{ german: 'Die Umgebung ist sehr grün.', arabic: 'المنطقة المحيطة خضراء جدًا.' }, { german: 'Die Umgebung ist ruhig.', arabic: 'المنطقة المحيطة هادئة.' }] },
  { id: 142, article: 'die', word: 'Gegend', arabic: 'المنطقة', sentences: [{ german: 'Das ist eine ruhige Gegend.', arabic: 'هذه منطقة هادئة.' }, { german: 'Ich kenne diese Gegend nicht.', arabic: 'لا أعرف هذه المنطقة.' }] },
  { id: 143, article: 'die', word: 'Lage', arabic: 'الموقع', sentences: [{ german: 'Die Lage vom Hotel ist gut.', arabic: 'موقع الفندق جيد.' }, { german: 'Die Lage ist zentral.', arabic: 'الموقع مركزي.' }] },
  { id: 144, article: 'der', word: 'Ort', arabic: 'المكان / البلدة', sentences: [{ german: 'Dieser Ort gefällt mir.', arabic: 'هذا المكان يعجبني.' }, { german: 'Wie heißt dieser Ort?', arabic: 'ما اسم هذا المكان؟' }] },
  { id: 145, article: 'der', word: 'Standort', arabic: 'الموقع', sentences: [{ german: 'Teile mir deinen Standort.', arabic: 'شاركني موقعك.' }, { german: 'Der Standort ist genau.', arabic: 'الموقع دقيق.' }] },
  { id: 146, article: 'die', word: 'Entfernung', arabic: 'المسافة', sentences: [{ german: 'Die Entfernung ist klein.', arabic: 'المسافة صغيرة.' }, { german: 'Wie groß ist die Entfernung?', arabic: 'ما مقدار المسافة؟' }] },
  { id: 147, article: 'der', word: 'Kilometer', arabic: 'الكيلومتر', sentences: [{ german: 'Es sind fünf Kilometer.', arabic: 'المسافة خمسة كيلومترات.' }, { german: 'Der Bahnhof ist zwei Kilometer entfernt.', arabic: 'المحطة تبعد كيلومترين.' }] },
  { id: 148, article: 'der', word: 'Meter', arabic: 'المتر', sentences: [{ german: 'In hundert Metern rechts.', arabic: 'بعد مئة متر يمين.' }, { german: 'Das Zimmer ist vier Meter lang.', arabic: 'الغرفة طولها أربعة أمتار.' }] },
  { id: 149, article: 'die', word: 'Grenze', arabic: 'الحدود', sentences: [{ german: 'Wir fahren über die Grenze.', arabic: 'نعبر الحدود.' }, { german: 'Die Grenze ist nah.', arabic: 'الحدود قريبة.' }] },
  { id: 150, article: 'das', word: 'Ausland', arabic: 'الخارج', sentences: [{ german: 'Er arbeitet im Ausland.', arabic: 'هو يعمل في الخارج.' }, { german: 'Ich reise gern ins Ausland.', arabic: 'أحب السفر للخارج.' }] },
  { id: 151, article: 'das', word: 'Inland', arabic: 'الداخل', sentences: [{ german: 'Wir reisen nur im Inland.', arabic: 'نسافر داخل البلد فقط.' }, { german: 'Der Flug ist im Inland.', arabic: 'الرحلة داخلية.' }] },
  { id: 152, article: 'die', word: 'Region', arabic: 'المنطقة', sentences: [{ german: 'Diese Region ist berühmt.', arabic: 'هذه المنطقة مشهورة.' }, { german: 'Wir besuchen eine neue Region.', arabic: 'نزور منطقة جديدة.' }] },
  { id: 153, article: 'das', word: 'Bundesland', arabic: 'الولاية', sentences: [{ german: 'Bayern ist ein Bundesland.', arabic: 'بافاريا ولاية.' }, { german: 'Deutschland hat sechzehn Bundesländer.', arabic: 'ألمانيا فيها ست عشرة ولاية.' }] },
  { id: 154, article: 'der', word: 'Staat', arabic: 'الدولة', sentences: [{ german: 'Der Staat hilft den Bürgern.', arabic: 'الدولة تساعد المواطنين.' }, { german: 'Das ist ein großer Staat.', arabic: 'هذه دولة كبيرة.' }] },
  { id: 155, article: 'das', word: 'Land (Staat)', arabic: 'البلد', sentences: [{ german: 'Welches Land ist das?', arabic: 'أي بلد هذا؟' }, { german: 'Ich liebe mein Land.', arabic: 'أحب بلدي.' }] },
  { id: 156, article: 'die', word: 'Welt', arabic: 'العالم', sentences: [{ german: 'Er reist um die Welt.', arabic: 'هو يسافر حول العالم.' }, { german: 'Die Welt ist groß.', arabic: 'العالم كبير.' }] },
  { id: 157, article: 'die', word: 'Erde', arabic: 'الأرض', sentences: [{ german: 'Die Erde ist rund.', arabic: 'الأرض كروية.' }, { german: 'Wir schützen die Erde.', arabic: 'نحن نحمي الأرض.' }] },
  { id: 158, article: 'der', word: 'Kontinent', arabic: 'القارة', sentences: [{ german: 'Europa ist ein Kontinent.', arabic: 'أوروبا قارة.' }, { german: 'Afrika ist ein großer Kontinent.', arabic: 'أفريقيا قارة كبيرة.' }] },
  { id: 159, article: '', word: 'Europa', arabic: 'أوروبا', sentences: [{ german: 'Deutschland liegt in Europa.', arabic: 'ألمانيا تقع في أوروبا.' }, { german: 'Europa hat viele Länder.', arabic: 'أوروبا فيها دول كثيرة.' }] },
  { id: 160, article: '', word: 'Asien', arabic: 'آسيا', sentences: [{ german: 'Asien ist sehr groß.', arabic: 'آسيا كبيرة جدًا.' }, { german: 'Ich möchte nach Asien reisen.', arabic: 'أود السفر إلى آسيا.' }] },
  { id: 161, article: '', word: 'Afrika', arabic: 'أفريقيا', sentences: [{ german: 'Ägypten liegt in Afrika.', arabic: 'مصر تقع في أفريقيا.' }, { german: 'Afrika hat schöne Natur.', arabic: 'أفريقيا فيها طبيعة جميلة.' }] },
  { id: 162, article: '', word: 'Amerika', arabic: 'أمريكا', sentences: [{ german: 'Er fliegt nach Amerika.', arabic: 'هو يسافر إلى أمريكا.' }, { german: 'Amerika ist weit weg.', arabic: 'أمريكا بعيدة.' }] },
  { id: 163, article: '', word: 'Ägypten', arabic: 'مصر', sentences: [{ german: 'Ich komme aus Ägypten.', arabic: 'أنا من مصر.' }, { german: 'Ägypten hat Sonne.', arabic: 'مصر مشمسة.' }] },
  { id: 164, article: '', word: 'Deutschland', arabic: 'ألمانيا', sentences: [{ german: 'Ich lerne Deutsch für Deutschland.', arabic: 'أتعلم الألمانية من أجل ألمانيا.' }, { german: 'Deutschland ist in Europa.', arabic: 'ألمانيا في أوروبا.' }] },
  { id: 165, article: '', word: 'Österreich', arabic: 'النمسا', sentences: [{ german: 'Wien ist in Österreich.', arabic: 'فيينا في النمسا.' }, { german: 'Österreich hat Berge.', arabic: 'النمسا فيها جبال.' }] },
  { id: 166, article: 'die', word: 'Schweiz', arabic: 'سويسرا', sentences: [{ german: 'Die Schweiz hat hohe Berge.', arabic: 'سويسرا فيها جبال عالية.' }, { german: 'Die Schweiz ist sauber.', arabic: 'سويسرا نظيفة.' }] }
];

export default function StadtUndOrteKomplettPage() {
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

  const filteredData = stadtUndOrteData.filter(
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

      <h1 className="page-title">المدينة والأماكن — Stadt & Orte (166 كلمة)</h1>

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