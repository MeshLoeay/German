import React, { useState } from 'react';

const urlaubData = [
  { id: 1, sourceId: 801, titleAr: 'التخطيط للإجازة', titleDe: 'Urlaub planen', lines: [
    { german: 'Wohin fährst du im Urlaub?', arabic: 'إلى أين ستسافر في الإجازة؟' },
    { german: 'Ich fahre nach Spanien.', arabic: 'سأسافر إلى إسبانيا.' },
    { german: 'Wie lange?', arabic: 'كم المدة؟' },
    { german: 'Zwei Wochen.', arabic: 'أسبوعان.' }
  ]},
  { id: 2, sourceId: 802, titleAr: 'الوجهة', titleDe: 'Reiseziel', lines: [
    { german: 'Was ist dein Traumziel?', arabic: 'ما وجهة أحلامك؟' },
    { german: 'Ich möchte nach Japan.', arabic: 'أريد الذهاب إلى اليابان.' },
    { german: 'Warum?', arabic: 'لماذا؟' },
    { german: 'Wegen der Kultur.', arabic: 'بسبب الثقافة.' }
  ]},
  { id: 3, sourceId: 803, titleAr: 'وكالة السفر', titleDe: 'Reisebüro', lines: [
    { german: 'Ich möchte eine Reise buchen.', arabic: 'أريد حجز رحلة.' },
    { german: 'Wohin soll es gehen?', arabic: 'إلى أين تريد الذهاب؟' },
    { german: 'Nach Italien.', arabic: 'إلى إيطاليا.' },
    { german: 'Ich zeige Ihnen Angebote.', arabic: 'سأريك العروض.' }
  ]},
  { id: 4, sourceId: 804, titleAr: 'حجز الطيران', titleDe: 'Flug buchen', lines: [
    { german: 'Ich möchte einen Flug buchen.', arabic: 'أريد حجز رحلة طيران.' },
    { german: 'Wann möchten Sie fliegen?', arabic: 'متى تريد السفر؟' },
    { german: 'Am zehnten Juli.', arabic: 'في العاشر من يوليو.' },
    { german: 'Hin und zurück?', arabic: 'ذهاب وعودة؟' },
    { german: 'Ja, bitte.', arabic: 'نعم من فضلك.' }
  ]},
  { id: 5, sourceId: 805, titleAr: 'الحجز عبر الإنترنت', titleDe: 'Online buchen', lines: [
    { german: 'Ich buche online.', arabic: 'أحجز عبر الإنترنت.' },
    { german: 'Ist das günstiger?', arabic: 'هل هذا أرخص؟' },
    { german: 'Ja, meistens.', arabic: 'نعم، غالبًا.' },
    { german: 'Und bequemer.', arabic: 'وأكثر راحة.' }
  ]},
  { id: 6, sourceId: 806, titleAr: 'جواز السفر', titleDe: 'Reisepass', lines: [
    { german: 'Ist dein Reisepass gültig?', arabic: 'هل جواز سفرك ساري؟' },
    { german: 'Ja, noch drei Jahre.', arabic: 'نعم، لثلاث سنوات أخرى.' },
    { german: 'Gut.', arabic: 'جيد.' },
    { german: 'Vergiss ihn nicht.', arabic: 'لا تنسه.' }
  ]},
  { id: 7, sourceId: 807, titleAr: 'التأشيرة', titleDe: 'Visum', lines: [
    { german: 'Brauche ich ein Visum?', arabic: 'هل أحتاج إلى تأشيرة؟' },
    { german: 'Ja, für Deutschland.', arabic: 'نعم، لألمانيا.' },
    { german: 'Wo beantrage ich es?', arabic: 'أين أتقدم بطلبها؟' },
    { german: 'Bei der Botschaft.', arabic: 'في السفارة.' }
  ]},
  { id: 8, sourceId: 808, titleAr: 'حزم الحقائب', titleDe: 'Koffer packen', lines: [
    { german: 'Hast du schon gepackt?', arabic: 'هل حزمت أمتعتك؟' },
    { german: 'Noch nicht.', arabic: 'ليس بعد.' },
    { german: 'Vergiss nicht die Ladegeräte.', arabic: 'لا تنسَ الشواحن.' },
    { german: 'Danke für die Erinnerung.', arabic: 'شكرًا على التذكير.' }
  ]},
  { id: 9, sourceId: 809, titleAr: 'تأمين السفر', titleDe: 'Reiseversicherung', lines: [
    { german: 'Hast du eine Reiseversicherung?', arabic: 'هل لديك تأمين سفر؟' },
    { german: 'Ja, für den Notfall.', arabic: 'نعم، للطوارئ.' },
    { german: 'Das ist klug.', arabic: 'هذا حكيم.' },
    { german: 'Sicher ist sicher.', arabic: 'الأمان أولًا.' }
  ]},
  { id: 10, sourceId: 810, titleAr: 'حجز الفندق', titleDe: 'Hotel buchen', lines: [
    { german: 'Ich möchte ein Zimmer buchen.', arabic: 'أريد حجز غرفة.' },
    { german: 'Für wie viele Nächte?', arabic: 'لكم ليلة؟' },
    { german: 'Für drei Nächte.', arabic: 'لثلاث ليالٍ.' },
    { german: 'Einzel- oder Doppelzimmer?', arabic: 'غرفة فردية أم مزدوجة؟' },
    { german: 'Ein Doppelzimmer, bitte.', arabic: 'غرفة مزدوجة من فضلك.' }
  ]},
  { id: 11, sourceId: 811, titleAr: 'تسجيل الدخول للفندق', titleDe: 'Einchecken Hotel', lines: [
    { german: 'Guten Tag, ich habe reserviert.', arabic: 'نهارك سعيد، لقد حجزت.' },
    { german: 'Auf welchen Namen?', arabic: 'باسم من؟' },
    { german: 'Auf den Namen Ali.', arabic: 'باسم علي.' },
    { german: 'Ihren Ausweis, bitte.', arabic: 'هويتك من فضلك.' }
  ]},
  { id: 12, sourceId: 812, titleAr: 'الغرفة', titleDe: 'Zimmer', lines: [
    { german: 'Ihr Zimmer ist im zweiten Stock.', arabic: 'غرفتك في الطابق الثاني.' },
    { german: 'Gibt es einen Aufzug?', arabic: 'هل يوجد مصعد؟' },
    { german: 'Ja, dort links.', arabic: 'نعم، هناك على اليسار.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 13, sourceId: 813, titleAr: 'مفتاح الغرفة', titleDe: 'Zimmerschlüssel', lines: [
    { german: 'Hier ist Ihr Schlüssel.', arabic: 'هذا مفتاحك.' },
    { german: 'Welche Nummer?', arabic: 'أي رقم؟' },
    { german: 'Zimmer zweihundertfünf.', arabic: 'الغرفة مئتان وخمسة.' },
    { german: 'Vielen Dank.', arabic: 'شكرًا جزيلًا.' }
  ]},
  { id: 14, sourceId: 814, titleAr: 'الفطور في الفندق', titleDe: 'Frühstück Hotel', lines: [
    { german: 'Wann gibt es Frühstück?', arabic: 'متى الفطور؟' },
    { german: 'Von sieben bis zehn.', arabic: 'من السابعة حتى العاشرة.' },
    { german: 'Wo?', arabic: 'أين؟' },
    { german: 'Im Erdgeschoss.', arabic: 'في الطابق الأرضي.' }
  ]},
  { id: 15, sourceId: 815, titleAr: 'الواي فاي في الفندق', titleDe: 'WLAN Hotel', lines: [
    { german: 'Gibt es WLAN im Zimmer?', arabic: 'هل يوجد واي فاي في الغرفة؟' },
    { german: 'Ja, kostenlos.', arabic: 'نعم، مجاني.' },
    { german: 'Wie ist das Passwort?', arabic: 'ما كلمة المرور؟' },
    { german: 'Es steht auf der Karte.', arabic: 'مكتوبة على البطاقة.' }
  ]},
  { id: 16, sourceId: 816, titleAr: 'المغادرة', titleDe: 'Auschecken', lines: [
    { german: 'Ich möchte auschecken.', arabic: 'أريد تسجيل المغادرة.' },
    { german: 'Hatten Sie einen schönen Aufenthalt?', arabic: 'هل كانت إقامتك سعيدة؟' },
    { german: 'Ja, sehr schön.', arabic: 'نعم، جميلة جدًا.' },
    { german: 'Die Rechnung, bitte.', arabic: 'الحساب من فضلك.' }
  ]},
  { id: 17, sourceId: 817, titleAr: 'الغرفة غير نظيفة', titleDe: 'Zimmer nicht sauber', lines: [
    { german: 'Das Zimmer ist nicht sauber.', arabic: 'الغرفة غير نظيفة.' },
    { german: 'Das tut mir leid.', arabic: 'أنا آسف.' },
    { german: 'Wir schicken sofort jemanden.', arabic: 'سنرسل أحدًا فورًا.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 18, sourceId: 818, titleAr: 'المناشف', titleDe: 'Handtücher', lines: [
    { german: 'Wir brauchen frische Handtücher.', arabic: 'نحتاج إلى مناشف نظيفة.' },
    { german: 'Ich bringe sie gleich.', arabic: 'سأحضرها حالًا.' },
    { german: 'Danke schön.', arabic: 'شكرًا جزيلًا.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 19, sourceId: 819, titleAr: 'المكيف', titleDe: 'Klimaanlage', lines: [
    { german: 'Die Klimaanlage funktioniert nicht.', arabic: 'المكيف لا يعمل.' },
    { german: 'Ich schicke den Techniker.', arabic: 'سأرسل الفني.' },
    { german: 'Wann kommt er?', arabic: 'متى يأتي؟' },
    { german: 'In zehn Minuten.', arabic: 'بعد عشر دقائق.' }
  ]},
  { id: 20, sourceId: 820, titleAr: 'خدمة الغرف', titleDe: 'Zimmerservice', lines: [
    { german: 'Zimmerservice, guten Tag.', arabic: 'خدمة الغرف، نهارك سعيد.' },
    { german: 'Ich möchte einen Tee bestellen.', arabic: 'أريد طلب شاي.' },
    { german: 'Gern, wir bringen ihn.', arabic: 'بكل سرور، سنحضره.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 21, sourceId: 821, titleAr: 'الضجيج في الفندق', titleDe: 'Lärm im Hotel', lines: [
    { german: 'Es ist sehr laut.', arabic: 'الضجيج عالٍ جدًا.' },
    { german: 'Haben Sie ein ruhigeres Zimmer?', arabic: 'هل لديكم غرفة أهدأ؟' },
    { german: 'Ja, im vierten Stock.', arabic: 'نعم، في الطابق الرابع.' },
    { german: 'Das wäre schön.', arabic: 'سيكون ذلك رائعًا.' }
  ]},
  { id: 22, sourceId: 822, titleAr: 'النزل', titleDe: 'Pension', lines: [
    { german: 'Wir übernachten in einer Pension.', arabic: 'سننام في نزل.' },
    { german: 'Ist sie günstig?', arabic: 'هل هو رخيص؟' },
    { german: 'Ja, und sehr gemütlich.', arabic: 'نعم، ومريح جدًا.' },
    { german: 'Das klingt gut.', arabic: 'هذا يبدو جيدًا.' }
  ]},
  { id: 23, sourceId: 823, titleAr: 'بيت الشباب', titleDe: 'Jugendherberge', lines: [
    { german: 'Gibt es hier eine Jugendherberge?', arabic: 'هل توجد دار شباب هنا؟' },
    { german: 'Ja, am Stadtrand.', arabic: 'نعم، على أطراف المدينة.' },
    { german: 'Wie viel kostet ein Bett?', arabic: 'كم يكلف السرير؟' },
    { german: 'Zwanzig Euro.', arabic: 'عشرون يورو.' }
  ]},
  { id: 24, sourceId: 824, titleAr: 'التخييم', titleDe: 'Camping', lines: [
    { german: 'Wir gehen campen.', arabic: 'سنذهب للتخييم.' },
    { german: 'Habt ihr ein Zelt?', arabic: 'هل لديكم خيمة؟' },
    { german: 'Ja, ein großes.', arabic: 'نعم، كبيرة.' },
    { german: 'Es wird bestimmt lustig.', arabic: 'سيكون ممتعًا بالتأكيد.' }
  ]},
  { id: 25, sourceId: 825, titleAr: 'الشاطئ', titleDe: 'Strand', lines: [
    { german: 'Gehen wir zum Strand?', arabic: 'هل نذهب إلى الشاطئ؟' },
    { german: 'Ja, das Wasser ist warm.', arabic: 'نعم، الماء دافئ.' },
    { german: 'Hast du Sonnencreme?', arabic: 'هل لديك كريم شمس؟' },
    { german: 'Ja, hier.', arabic: 'نعم، تفضل.' }
  ]},
  { id: 26, sourceId: 826, titleAr: 'البحر', titleDe: 'Meer', lines: [
    { german: 'Ich liebe das Meer.', arabic: 'أحب البحر.' },
    { german: 'Ich auch, es beruhigt mich.', arabic: 'وأنا أيضًا، إنه يهدئني.' },
    { german: 'Wollen wir schwimmen?', arabic: 'هل نسبح؟' },
    { german: 'Sofort.', arabic: 'حالًا.' }
  ]},
  { id: 27, sourceId: 827, titleAr: 'الجبال', titleDe: 'Berge', lines: [
    { german: 'Im Winter fahren wir in die Berge.', arabic: 'في الشتاء نذهب إلى الجبال.' },
    { german: 'Zum Skifahren?', arabic: 'للتزلج؟' },
    { german: 'Ja, und zum Wandern.', arabic: 'نعم، وللتنزه.' },
    { german: 'Die Luft ist dort frisch.', arabic: 'الهواء هناك نقي.' }
  ]},
  { id: 28, sourceId: 828, titleAr: 'التنزه الجبلي', titleDe: 'Wandern', lines: [
    { german: 'Wir wandern am Sonntag.', arabic: 'سنتنزه يوم الأحد.' },
    { german: 'Wie lange?', arabic: 'كم المدة؟' },
    { german: 'Etwa fünf Stunden.', arabic: 'حوالي خمس ساعات.' },
    { german: 'Nimm Wasser mit.', arabic: 'خذ معك ماءً.' }
  ]},
  { id: 29, sourceId: 829, titleAr: 'البحيرة', titleDe: 'See', lines: [
    { german: 'Der See ist wunderschön.', arabic: 'البحيرة جميلة جدًا.' },
    { german: 'Darf man schwimmen?', arabic: 'هل يُسمح بالسباحة؟' },
    { german: 'Ja, im Sommer.', arabic: 'نعم، في الصيف.' },
    { german: 'Dann komme ich wieder.', arabic: 'إذًا سأعود.' }
  ]},
  { id: 30, sourceId: 830, titleAr: 'الغابة', titleDe: 'Wald', lines: [
    { german: 'Wir gehen im Wald spazieren.', arabic: 'نتنزه في الغابة.' },
    { german: 'Es riecht nach Tannen.', arabic: 'تفوح منها رائحة الأشجار الصنوبرية.' },
    { german: 'Und es ist ruhig.', arabic: 'وهادئة.' },
    { german: 'Das mag ich.', arabic: 'أحب ذلك.' }
  ]},
  { id: 31, sourceId: 831, titleAr: 'زيارة المدينة', titleDe: 'Stadtbesichtigung', lines: [
    { german: 'Wir besichtigen heute die Stadt.', arabic: 'سنزور المدينة اليوم.' },
    { german: 'Was schauen wir uns an?', arabic: 'ماذا سنشاهد؟' },
    { german: 'Den Dom und das Schloss.', arabic: 'الكاتدرائية والقصر.' },
    { german: 'Das klingt spannend.', arabic: 'يبدو مثيرًا.' }
  ]},
  { id: 32, sourceId: 832, titleAr: 'المتحف', titleDe: 'Museum', lines: [
    { german: 'Wir gehen ins Museum.', arabic: 'سنذهب إلى المتحف.' },
    { german: 'Wie viel kostet der Eintritt?', arabic: 'كم سعر الدخول؟' },
    { german: 'Acht Euro.', arabic: 'ثمانية يورو.' },
    { german: 'Gibt es Ermäßigung?', arabic: 'هل يوجد تخفيض؟' },
    { german: 'Ja, für Studenten.', arabic: 'نعم، للطلاب.' }
  ]},
  { id: 33, sourceId: 833, titleAr: 'تذكرة الدخول', titleDe: 'Eintrittskarte', lines: [
    { german: 'Zwei Eintrittskarten, bitte.', arabic: 'تذكرتان من فضلك.' },
    { german: 'Für Erwachsene?', arabic: 'للبالغين؟' },
    { german: 'Ja, beide.', arabic: 'نعم، كلاهما.' },
    { german: 'Das macht sechzehn Euro.', arabic: 'الحساب ستة عشر يورو.' }
  ]},
  { id: 34, sourceId: 834, titleAr: 'الجولة المرشدة', titleDe: 'Führung', lines: [
    { german: 'Gibt es eine Führung auf Englisch?', arabic: 'هل توجد جولة بالإنجليزية؟' },
    { german: 'Ja, um elf Uhr.', arabic: 'نعم، في الحادية عشرة.' },
    { german: 'Wie lange dauert sie?', arabic: 'كم تستغرق؟' },
    { german: 'Eine Stunde.', arabic: 'ساعة.' }
  ]},
  { id: 35, sourceId: 835, titleAr: 'التصوير', titleDe: 'Fotografieren', lines: [
    { german: 'Darf man hier fotografieren?', arabic: 'هل يُسمح بالتصوير هنا؟' },
    { german: 'Ja, aber ohne Blitz.', arabic: 'نعم، لكن بدون فلاش.' },
    { german: 'Danke für die Info.', arabic: 'شكرًا على المعلومة.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 36, sourceId: 836, titleAr: 'التقاط صورة', titleDe: 'Foto machen', lines: [
    { german: 'Können Sie ein Foto von uns machen?', arabic: 'هل يمكنك التقاط صورة لنا؟' },
    { german: 'Ja, gern.', arabic: 'نعم، بكل سرور.' },
    { german: 'Lächeln!', arabic: 'ابتسموا!' },
    { german: 'Vielen Dank.', arabic: 'شكرًا جزيلًا.' }
  ]},
  { id: 37, sourceId: 837, titleAr: 'التذكارات', titleDe: 'Souvenirs', lines: [
    { german: 'Ich suche Souvenirs.', arabic: 'أبحث عن تذكارات.' },
    { german: 'Für wen?', arabic: 'لمن؟' },
    { german: 'Für meine Familie.', arabic: 'لعائلتي.' },
    { german: 'Dieser Magnet ist schön.', arabic: 'هذا المغناطيس جميل.' }
  ]},
  { id: 38, sourceId: 838, titleAr: 'بطاقة بريدية', titleDe: 'Postkarte', lines: [
    { german: 'Ich schreibe eine Postkarte.', arabic: 'أكتب بطاقة بريدية.' },
    { german: 'An wen?', arabic: 'لمن؟' },
    { german: 'An meine Oma.', arabic: 'لجدتي.' },
    { german: 'Sie freut sich bestimmt.', arabic: 'ستفرح بالتأكيد.' }
  ]},
  { id: 39, sourceId: 839, titleAr: 'المعالم', titleDe: 'Sehenswürdigkeiten', lines: [
    { german: 'Was muss man hier sehen?', arabic: 'ما الذي يجب رؤيته هنا؟' },
    { german: 'Den Marktplatz und die Burg.', arabic: 'ساحة السوق والقلعة.' },
    { german: 'Wie komme ich dorthin?', arabic: 'كيف أصل إليها؟' },
    { german: 'Mit dem Bus.', arabic: 'بالحافلة.' }
  ]},
  { id: 40, sourceId: 840, titleAr: 'القلعة', titleDe: 'Burg', lines: [
    { german: 'Die Burg ist sehr alt.', arabic: 'القلعة قديمة جدًا.' },
    { german: 'Wie alt?', arabic: 'كم عمرها؟' },
    { german: 'Fast tausend Jahre.', arabic: 'حوالي ألف سنة.' },
    { german: 'Wow!', arabic: 'رائع!' }
  ]},
  { id: 41, sourceId: 841, titleAr: 'الكنيسة', titleDe: 'Kirche', lines: [
    { german: 'Die Kirche hat einen hohen Turm.', arabic: 'للكنيسة برج عالٍ.' },
    { german: 'Kann man hinaufsteigen?', arabic: 'هل يمكن الصعود إليه؟' },
    { german: 'Ja, über die Treppe.', arabic: 'نعم، عبر الدرج.' },
    { german: 'Die Aussicht ist toll.', arabic: 'الإطلالة رائعة.' }
  ]},
  { id: 42, sourceId: 842, titleAr: 'المسجد', titleDe: 'Moschee', lines: [
    { german: 'Gibt es hier eine Moschee?', arabic: 'هل يوجد مسجد هنا؟' },
    { german: 'Ja, in der Nähe des Bahnhofs.', arabic: 'نعم، بالقرب من المحطة.' },
    { german: 'Wann ist das Freitagsgebet?', arabic: 'متى صلاة الجمعة؟' },
    { german: 'Um dreizehn Uhr.', arabic: 'في الواحدة ظهرًا.' }
  ]},
  { id: 43, sourceId: 843, titleAr: 'الحديقة', titleDe: 'Park', lines: [
    { german: 'Der Park ist sehr schön.', arabic: 'الحديقة جميلة جدًا.' },
    { german: 'Gehen wir dorthin?', arabic: 'هل نذهب إليها؟' },
    { german: 'Ja, wir machen ein Picknick.', arabic: 'نعم، سنقيم نزهة.' },
    { german: 'Gute Idee.', arabic: 'فكرة جيدة.' }
  ]},
  { id: 44, sourceId: 844, titleAr: 'حديقة الحيوان', titleDe: 'Zoo', lines: [
    { german: 'Wir besuchen den Zoo.', arabic: 'سنزور حديقة الحيوان.' },
    { german: 'Welche Tiere magst du?', arabic: 'أي حيوانات تحب؟' },
    { german: 'Elefanten und Affen.', arabic: 'الأفيال والقرود.' },
    { german: 'Die Kinder freuen sich.', arabic: 'الأطفال سعداء.' }
  ]},
  { id: 45, sourceId: 845, titleAr: 'السفينة', titleDe: 'Schiff', lines: [
    { german: 'Machen wir eine Bootsfahrt?', arabic: 'هل نقوم برحلة بالقارب؟' },
    { german: 'Ja, auf dem Fluss.', arabic: 'نعم، على النهر.' },
    { german: 'Wie lange dauert sie?', arabic: 'كم تستغرق؟' },
    { german: 'Etwa eine Stunde.', arabic: 'حوالي ساعة.' }
  ]},
  { id: 46, sourceId: 846, titleAr: 'العبارة', titleDe: 'Fähre', lines: [
    { german: 'Wann fährt die Fähre?', arabic: 'متى تغادر العبارة؟' },
    { german: 'Alle zwei Stunden.', arabic: 'كل ساعتين.' },
    { german: 'Wie viel kostet sie?', arabic: 'كم تكلف؟' },
    { german: 'Zehn Euro pro Person.', arabic: 'عشرة يورو للشخص.' }
  ]},
  { id: 47, sourceId: 847, titleAr: 'الدليل السياحي', titleDe: 'Reiseführer', lines: [
    { german: 'Hast du einen Reiseführer?', arabic: 'هل لديك دليل سياحي؟' },
    { german: 'Ja, ein Buch und eine App.', arabic: 'نعم، كتاب وتطبيق.' },
    { german: 'Was steht über die Stadt?', arabic: 'ماذا يقول عن المدينة؟' },
    { german: 'Sie hat viel Geschichte.', arabic: 'لها تاريخ كبير.' }
  ]},
  { id: 48, sourceId: 848, titleAr: 'اللغة في السفر', titleDe: 'Sprache im Urlaub', lines: [
    { german: 'Sprechen Sie Englisch?', arabic: 'هل تتكلم الإنجليزية؟' },
    { german: 'Ein wenig.', arabic: 'قليلًا.' },
    { german: 'Dann sprechen wir Englisch.', arabic: 'إذًا نتكلم بالإنجليزية.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 49, sourceId: 849, titleAr: 'الترجمة', titleDe: 'Übersetzen', lines: [
    { german: 'Können Sie das übersetzen?', arabic: 'هل يمكنك ترجمة هذا؟' },
    { german: 'Ja, es heißt "Ausgang".', arabic: 'نعم، معناه "مخرج".' },
    { german: 'Danke.', arabic: 'شكرًا.' },
    { german: 'Bitte.', arabic: 'عفوًا.' }
  ]},
  { id: 50, sourceId: 850, titleAr: 'طارئ أثناء السفر', titleDe: 'Notfall im Urlaub', lines: [
    { german: 'Ich habe meine Tasche verloren.', arabic: 'فقدت حقيبتي.' },
    { german: 'Gehen Sie zur Polizei.', arabic: 'اذهب إلى الشرطة.' },
    { german: 'Wo ist sie?', arabic: 'أين هي؟' },
    { german: 'In der Hauptstraße.', arabic: 'في الشارع الرئيسي.' }
  ]},
  { id: 51, sourceId: 851, titleAr: 'الشرطة', titleDe: 'Polizei', lines: [
    { german: 'Ich möchte etwas melden.', arabic: 'أريد الإبلاغ عن شيء.' },
    { german: 'Was ist passiert?', arabic: 'ماذا حدث؟' },
    { german: 'Man hat mein Handy gestohlen.', arabic: 'سُرق هاتفي.' },
    { german: 'Füllen Sie bitte dieses Formular aus.', arabic: 'املأ هذا النموذج من فضلك.' }
  ]},
  { id: 52, sourceId: 852, titleAr: 'مكتب المفقودات', titleDe: 'Fundbüro', lines: [
    { german: 'Ist hier eine schwarze Tasche abgegeben worden?', arabic: 'هل سُلّمت هنا حقيبة سوداء؟' },
    { german: 'Wann haben Sie sie verloren?', arabic: 'متى فقدتها؟' },
    { german: 'Gestern im Bus.', arabic: 'أمس في الحافلة.' },
    { german: 'Ich schaue nach.', arabic: 'سأتحقق.' }
  ]},
  { id: 53, sourceId: 853, titleAr: 'السفارة', titleDe: 'Botschaft', lines: [
    { german: 'Wo ist die ägyptische Botschaft?', arabic: 'أين السفارة المصرية؟' },
    { german: 'In Berlin.', arabic: 'في برلين.' },
    { german: 'Haben Sie die Adresse?', arabic: 'هل معك العنوان؟' },
    { german: 'Ja, hier.', arabic: 'نعم، هنا.' }
  ]},
  { id: 54, sourceId: 854, titleAr: 'سحب المال في السفر', titleDe: 'Geld abheben Reise', lines: [
    { german: 'Wo kann ich Geld abheben?', arabic: 'أين يمكنني سحب المال؟' },
    { german: 'Am Automaten dort.', arabic: 'عند الجهاز هناك.' },
    { german: 'Fallen Gebühren an?', arabic: 'هل هناك رسوم؟' },
    { german: 'Ja, ein kleiner Betrag.', arabic: 'نعم، مبلغ صغير.' }
  ]},
  { id: 55, sourceId: 855, titleAr: 'البقشيش في السفر', titleDe: 'Trinkgeld Reise', lines: [
    { german: 'Gibt man hier Trinkgeld?', arabic: 'هل يُعطى بقشيش هنا؟' },
    { german: 'Ja, etwa zehn Prozent.', arabic: 'نعم، حوالي عشرة بالمئة.' },
    { german: 'Danke für den Hinweis.', arabic: 'شكرًا على التنبيه.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 56, sourceId: 856, titleAr: 'الطقس في السفر', titleDe: 'Wetter Reise', lines: [
    { german: 'Wie wird das Wetter morgen?', arabic: 'كيف سيكون الطقس غدًا؟' },
    { german: 'Sonnig und warm.', arabic: 'مشمس ودافئ.' },
    { german: 'Perfekt für den Ausflug.', arabic: 'مثالي للرحلة.' },
    { german: 'Ja, wir haben Glück.', arabic: 'نعم، نحن محظوظون.' }
  ]},
  { id: 57, sourceId: 857, titleAr: 'المطر في السفر', titleDe: 'Regen im Urlaub', lines: [
    { german: 'Es regnet schon wieder.', arabic: 'إنها تمطر مرة أخرى.' },
    { german: 'Dann gehen wir ins Museum.', arabic: 'إذًا نذهب إلى المتحف.' },
    { german: 'Gute Idee.', arabic: 'فكرة جيدة.' },
    { german: 'Hast du einen Schirm?', arabic: 'هل معك مظلة؟' },
    { german: 'Ja, im Koffer.', arabic: 'نعم، في الحقيبة.' }
  ]},
  { id: 58, sourceId: 858, titleAr: 'فرق التوقيت', titleDe: 'Zeitverschiebung', lines: [
    { german: 'Wie spät ist es in Kairo?', arabic: 'كم الساعة في القاهرة؟' },
    { german: 'Eine Stunde später.', arabic: 'أكثر بساعة.' },
    { german: 'Ich rufe meine Familie an.', arabic: 'سأتصل بأسرتي.' },
    { german: 'Gute Idee.', arabic: 'فكرة جيدة.' }
  ]},
  { id: 59, sourceId: 859, titleAr: 'الحنين إلى الوطن', titleDe: 'Heimweh', lines: [
    { german: 'Hast du Heimweh?', arabic: 'هل تشتاق إلى وطنك؟' },
    { german: 'Ein bisschen.', arabic: 'قليلًا.' },
    { german: 'Ruf doch zu Hause an.', arabic: 'اتصل بأهلك.' },
    { german: 'Das mache ich.', arabic: 'سأفعل.' }
  ]},
  { id: 60, sourceId: 860, titleAr: 'أصدقاء جدد', titleDe: 'Neue Freunde', lines: [
    { german: 'Ich habe neue Freunde gefunden.', arabic: 'وجدت أصدقاء جددًا.' },
    { german: 'Woher kommen sie?', arabic: 'من أين هم؟' },
    { german: 'Aus Frankreich.', arabic: 'من فرنسا.' },
    { german: 'Das ist schön.', arabic: 'هذا جميل.' }
  ]},
  { id: 61, sourceId: 861, titleAr: 'رحلة العودة', titleDe: 'Rückreise', lines: [
    { german: 'Wann fliegst du zurück?', arabic: 'متى ستعود بالطائرة؟' },
    { german: 'Am Sonntag.', arabic: 'يوم الأحد.' },
    { german: 'Schon so bald!', arabic: 'بهذه السرعة!' },
    { german: 'Die Zeit vergeht schnell.', arabic: 'الوقت يمر بسرعة.' }
  ]},
  { id: 62, sourceId: 862, titleAr: 'قصة الرحلة', titleDe: 'Reisebericht', lines: [
    { german: 'Wie war dein Urlaub?', arabic: 'كيف كانت إجازتك؟' },
    { german: 'Wunderbar! Ich habe viel gesehen.', arabic: 'رائعة! رأيت الكثير.' },
    { german: 'Hast du Fotos?', arabic: 'هل لديك صور؟' },
    { german: 'Ja, ich zeige sie dir.', arabic: 'نعم، سأريك إياها.' }
  ]},
  { id: 63, sourceId: 863, titleAr: 'الهدايا من السفر', titleDe: 'Mitbringsel', lines: [
    { german: 'Ich habe dir etwas mitgebracht.', arabic: 'أحضرت لك شيئًا.' },
    { german: 'Wie lieb! Was ist es?', arabic: 'كم هذا لطيف! ما هو؟' },
    { german: 'Schokolade aus der Schweiz.', arabic: 'شوكولاتة من سويسرا.' },
    { german: 'Vielen Dank!', arabic: 'شكرًا جزيلًا!' }
  ]},
  { id: 64, sourceId: 864, titleAr: 'السفر يعلّم', titleDe: 'Reisen bildet', lines: [
    { german: 'Reisen macht Spaß.', arabic: 'السفر ممتع.' },
    { german: 'Man lernt viel dazu.', arabic: 'يتعلم المرء الكثير.' },
    { german: 'Neue Kulturen und Sprachen.', arabic: 'ثقافات ولغات جديدة.' },
    { german: 'Genau.', arabic: 'بالضبط.' }
  ]},
  { id: 65, sourceId: 865, titleAr: 'نصائح السفر', titleDe: 'Reisetipps', lines: [
    { german: 'Hast du einen Reisetipp?', arabic: 'هل لديك نصيحة للسفر؟' },
    { german: 'Pack nicht zu viel ein.', arabic: 'لا تحمل أمتعة كثيرة.' },
    { german: 'Und sei offen für alles.', arabic: 'وكن منفتحًا على كل شيء.' },
    { german: 'Gute Ratschläge.', arabic: 'نصائح جيدة.' }
  ]},
  { id: 66, sourceId: 866, titleAr: 'الليلة الأولى', titleDe: 'Erste Nacht', lines: [
    { german: 'Wie war die erste Nacht?', arabic: 'كيف كانت الليلة الأولى؟' },
    { german: 'Etwas unruhig.', arabic: 'مضطربة قليلًا.' },
    { german: 'Es war eine fremde Stadt.', arabic: 'كانت مدينة غريبة.' },
    { german: 'Morgen schläfst du besser.', arabic: 'غدًا ستنام أفضل.' }
  ]},
  { id: 67, sourceId: 867, titleAr: 'شروق الشمس', titleDe: 'Sonnenaufgang', lines: [
    { german: 'Schau, der Sonnenaufgang!', arabic: 'انظر، شروق الشمس!' },
    { german: 'Wie wunderschön!', arabic: 'يا للجمال!' },
    { german: 'Ich mache ein Foto.', arabic: 'سألتقط صورة.' },
    { german: 'Ich genieße den Moment.', arabic: 'أستمتع بهذه اللحظة.' }
  ]},
  { id: 68, sourceId: 868, titleAr: 'المغامرة', titleDe: 'Abenteuer', lines: [
    { german: 'Ich liebe Abenteuer.', arabic: 'أحب المغامرات.' },
    { german: 'Was war dein größtes?', arabic: 'ما أكبر مغامرة لك؟' },
    { german: 'Eine Wanderung in den Alpen.', arabic: 'رحلة تنزه في جبال الألب.' },
    { german: 'Das klingt toll.', arabic: 'يبدو رائعًا.' }
  ]},
  { id: 69, sourceId: 869, titleAr: 'موعد أثناء الإجازة', titleDe: 'Verabredung im Urlaub', lines: [
    { german: 'Wollen wir uns heute Abend treffen?', arabic: 'هل نلتقي هذا المساء؟' },
    { german: 'Gern, wo?', arabic: 'بكل سرور، أين؟' },
    { german: 'Am Hafen.', arabic: 'عند الميناء.' },
    { german: 'Um acht Uhr?', arabic: 'في الثامنة؟' },
    { german: 'Ja, bis dann!', arabic: 'نعم، إلى اللقاء!' }
  ]},
  { id: 70, sourceId: 870, titleAr: 'الميناء', titleDe: 'Hafen', lines: [
    { german: 'Der Hafen ist groß.', arabic: 'الميناء كبير.' },
    { german: 'Es gibt viele Schiffe.', arabic: 'توجد سفن كثيرة.' },
    { german: 'Ich beobachte sie gern.', arabic: 'أحب مراقبتها.' },
    { german: 'Ich auch.', arabic: 'وأنا أيضًا.' }
  ]},
  { id: 71, sourceId: 871, titleAr: 'المنارة', titleDe: 'Leuchtturm', lines: [
    { german: 'Der Leuchtturm ist sehr hoch.', arabic: 'المنارة عالية جدًا.' },
    { german: 'Gehen wir hinauf?', arabic: 'هل نصعد؟' },
    { german: 'Ja, die Aussicht lohnt sich.', arabic: 'نعم، الإطلالة تستحق.' },
    { german: 'Dann los!', arabic: 'إذًا هيا!' }
  ]},
  { id: 72, sourceId: 872, titleAr: 'الجزيرة', titleDe: 'Insel', lines: [
    { german: 'Wir fahren auf eine Insel.', arabic: 'سنذهب إلى جزيرة.' },
    { german: 'Mit der Fähre?', arabic: 'بالعبارة؟' },
    { german: 'Ja, es dauert eine Stunde.', arabic: 'نعم، تستغرق ساعة.' },
    { german: 'Wie aufregend!', arabic: 'كم هذا مثير!' }
  ]},
  { id: 73, sourceId: 873, titleAr: 'الصحراء', titleDe: 'Wüste', lines: [
    { german: 'Hast du die Wüste gesehen?', arabic: 'هل رأيت الصحراء؟' },
    { german: 'Ja, in Ägypten.', arabic: 'نعم، في مصر.' },
    { german: 'Wie war es?', arabic: 'كيف كانت؟' },
    { german: 'Heiß, aber beeindruckend.', arabic: 'حارة، لكن مدهشة.' }
  ]},
  { id: 74, sourceId: 874, titleAr: 'الأهرامات', titleDe: 'Pyramiden', lines: [
    { german: 'Die Pyramiden sind weltberühmt.', arabic: 'الأهرامات مشهورة عالميًا.' },
    { german: 'Ich möchte sie sehen.', arabic: 'أريد رؤيتها.' },
    { german: 'Komm nach Ägypten!', arabic: 'تعال إلى مصر!' },
    { german: 'Sehr gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 75, sourceId: 875, titleAr: 'النيل', titleDe: 'Nil', lines: [
    { german: 'Der Nil ist ein langer Fluss.', arabic: 'النيل نهر طويل.' },
    { german: 'Er fließt durch Ägypten.', arabic: 'يجري عبر مصر.' },
    { german: 'Kann man darauf fahren?', arabic: 'هل يمكن الإبحار عليه؟' },
    { german: 'Ja, mit einem Schiff.', arabic: 'نعم، بسفينة.' }
  ]},
  { id: 76, sourceId: 876, titleAr: 'عرض الوطن', titleDe: 'Heimat zeigen', lines: [
    { german: 'Zeigst du mir deine Heimat?', arabic: 'هل تريني وطنك؟' },
    { german: 'Ja, gern.', arabic: 'نعم، بكل سرور.' },
    { german: 'Was gefällt dir am besten?', arabic: 'ما الذي يعجبك أكثر؟' },
    { german: 'Das Essen und die Menschen.', arabic: 'الطعام والناس.' }
  ]},
  { id: 77, sourceId: 877, titleAr: 'الضيافة', titleDe: 'Gastfreundschaft', lines: [
    { german: 'Die Menschen sind sehr gastfreundlich.', arabic: 'الناس كرماء جدًا.' },
    { german: 'Ja, das ist uns wichtig.', arabic: 'نعم، هذا مهم عندنا.' },
    { german: 'Ich fühle mich willkommen.', arabic: 'أشعر بأنني موضع ترحيب.' },
    { german: 'Das freut mich.', arabic: 'هذا يسعدني.' }
  ]},
  { id: 78, sourceId: 878, titleAr: 'دعوة إلى الخارج', titleDe: 'Einladung ins Ausland', lines: [
    { german: 'Besuch uns in Deutschland!', arabic: 'زرنا في ألمانيا!' },
    { german: 'Sehr gern, wann?', arabic: 'بكل سرور، متى؟' },
    { german: 'Im Herbst.', arabic: 'في الخريف.' },
    { german: 'Ich plane es.', arabic: 'سأخطط لذلك.' }
  ]},
  { id: 79, sourceId: 879, titleAr: 'ذكريات جميلة', titleDe: 'Gute Erinnerungen', lines: [
    { german: 'Ich habe schöne Erinnerungen.', arabic: 'لدي ذكريات جميلة.' },
    { german: 'An was?', arabic: 'عن ماذا؟' },
    { german: 'An unsere Reise.', arabic: 'عن رحلتنا.' },
    { german: 'Ich auch.', arabic: 'وأنا أيضًا.' }
  ]},
  { id: 80, sourceId: 880, titleAr: 'العام القادم', titleDe: 'Nächstes Jahr', lines: [
    { german: 'Wohin fahren wir nächstes Jahr?', arabic: 'إلى أين نسافر العام القادم؟' },
    { german: 'Vielleicht nach Österreich.', arabic: 'ربما إلى النمسا.' },
    { german: 'Das wäre schön.', arabic: 'سيكون ذلك جميلًا.' },
    { german: 'Wir überlegen es uns.', arabic: 'سنفكر في ذلك.' }
  ]},
  { id: 81, sourceId: 881, titleAr: 'العودة إلى المنزل', titleDe: 'Wieder zu Hause', lines: [
    { german: 'Endlich wieder zu Hause!', arabic: 'أخيرًا في المنزل مرة أخرى!' },
    { german: 'War die Reise anstrengend?', arabic: 'هل كانت الرحلة متعبة؟' },
    { german: 'Ja, aber wunderschön.', arabic: 'نعم، لكنها جميلة جدًا.' },
    { german: 'Jetzt ruh dich aus.', arabic: 'الآن استرح.' }
  ]},
  { id: 82, sourceId: 882, titleAr: 'تمنيات الرحلة', titleDe: 'Gute Reise wünschen', lines: [
    { german: 'Ich wünsche dir eine gute Reise.', arabic: 'أتمنى لك رحلة سعيدة.' },
    { german: 'Danke, ich melde mich.', arabic: 'شكرًا، سأتواصل معك.' },
    { german: 'Pass auf dich auf.', arabic: 'اعتنِ بنفسك.' },
    { german: 'Mache ich.', arabic: 'سأفعل.' }
  ]},
  { id: 83, sourceId: 883, titleAr: 'أهلًا بعودتك', titleDe: 'Willkommen zurück', lines: [
    { german: 'Willkommen zurück!', arabic: 'أهلًا بعودتك!' },
    { german: 'Danke, es ist schön, wieder da zu sein.', arabic: 'شكرًا، من الجميل أن أعود.' },
    { german: 'Erzähl mir alles!', arabic: 'احكِ لي كل شيء!' },
    { german: 'Setz dich, es gibt viel zu berichten.', arabic: 'اجلس، لدي الكثير لأحكيه.' }
  ]},
  { id: 84, sourceId: 884, titleAr: 'حفظ الأمتعة', titleDe: 'Gepäckaufbewahrung', lines: [
    { german: 'Kann ich meinen Koffer hier lassen?', arabic: 'هل يمكنني ترك حقيبتي هنا؟' },
    { german: 'Ja, an der Rezeption.', arabic: 'نعم، عند الاستقبال.' },
    { german: 'Bis wann?', arabic: 'حتى متى؟' },
    { german: 'Bis vierzehn Uhr.', arabic: 'حتى الثانية ظهرًا.' }
  ]},
  { id: 85, sourceId: 885, titleAr: 'الاستقبال', titleDe: 'Rezeption', lines: [
    { german: 'Wo ist die Rezeption?', arabic: 'أين الاستقبال؟' },
    { german: 'Gleich am Eingang.', arabic: 'عند المدخل مباشرة.' },
    { german: 'Ist sie rund um die Uhr besetzt?', arabic: 'هل هي مفتوحة على مدار الساعة؟' },
    { german: 'Ja, Tag und Nacht.', arabic: 'نعم، ليلًا ونهارًا.' }
  ]},
  { id: 86, sourceId: 886, titleAr: 'إطلالة الغرفة', titleDe: 'Aussicht Zimmer', lines: [
    { german: 'Hat das Zimmer eine Aussicht?', arabic: 'هل للغرفة إطلالة؟' },
    { german: 'Ja, aufs Meer.', arabic: 'نعم، على البحر.' },
    { german: 'Wunderbar!', arabic: 'رائع!' },
    { german: 'Das nehme ich.', arabic: 'سآخذها.' }
  ]},
  { id: 87, sourceId: 887, titleAr: 'خدمة الإيقاظ', titleDe: 'Wecken', lines: [
    { german: 'Können Sie mich um sechs wecken?', arabic: 'هل يمكنك إيقاظي في السادسة؟' },
    { german: 'Selbstverständlich.', arabic: 'بالتأكيد.' },
    { german: 'Danke.', arabic: 'شكرًا.' },
    { german: 'Gute Nacht!', arabic: 'تصبح على خير!' }
  ]},
  { id: 88, sourceId: 888, titleAr: 'خطة الرحلة', titleDe: 'Reiseplan', lines: [
    { german: 'Hast du einen Reiseplan?', arabic: 'هل لديك خطة للرحلة؟' },
    { german: 'Ja, für jeden Tag.', arabic: 'نعم، لكل يوم.' },
    { german: 'Zeig mal.', arabic: 'أرني.' },
    { german: 'Hier ist er.', arabic: 'هذه هي.' }
  ]},
  { id: 89, sourceId: 889, titleAr: 'الرحلة بالحافلة', titleDe: 'Busreise', lines: [
    { german: 'Wir fahren mit dem Reisebus.', arabic: 'سنسافر بحافلة سياحية.' },
    { german: 'Wie lange dauert es?', arabic: 'كم يستغرق؟' },
    { german: 'Sechs Stunden.', arabic: 'ست ساعات.' },
    { german: 'Das ist lang.', arabic: 'هذا طويل.' }
  ]},
  { id: 90, sourceId: 890, titleAr: 'الرحلة بالقطار', titleDe: 'Zugreise', lines: [
    { german: 'Ich reise gern mit dem Zug.', arabic: 'أحب السفر بالقطار.' },
    { german: 'Warum?', arabic: 'لماذا؟' },
    { german: 'Man sieht die Landschaft.', arabic: 'يرى المرء المناظر الطبيعية.' },
    { german: 'Das stimmt.', arabic: 'هذا صحيح.' }
  ]},
  { id: 91, sourceId: 891, titleAr: 'قطار الليل', titleDe: 'Nachtzug', lines: [
    { german: 'Wir nehmen den Nachtzug.', arabic: 'سنأخذ قطار الليل.' },
    { german: 'Mit Schlafwagen?', arabic: 'مع عربة نوم؟' },
    { german: 'Ja, das ist bequem.', arabic: 'نعم، وهي مريحة.' },
    { german: 'Dann schlafen wir unterwegs.', arabic: 'إذًا ننام في الطريق.' }
  ]},
  { id: 92, sourceId: 892, titleAr: 'المناظر الطبيعية', titleDe: 'Landschaft', lines: [
    { german: 'Die Landschaft ist traumhaft.', arabic: 'المناظر الطبيعية رائعة.' },
    { german: 'Das sind die Alpen.', arabic: 'هذه جبال الألب.' },
    { german: 'Sie sind so hoch.', arabic: 'إنها عالية جدًا.' },
    { german: 'Und voller Schnee.', arabic: 'ومليئة بالثلج.' }
  ]},
  { id: 93, sourceId: 893, titleAr: 'المزرعة', titleDe: 'Bauernhof', lines: [
    { german: 'Wir übernachten auf einem Bauernhof.', arabic: 'سنبيت في مزرعة.' },
    { german: 'Gibt es dort Tiere?', arabic: 'هل توجد حيوانات هناك؟' },
    { german: 'Ja, Kühe und Hühner.', arabic: 'نعم، أبقار ودجاج.' },
    { german: 'Die Kinder werden sich freuen.', arabic: 'الأطفال سيفرحون.' }
  ]},
  { id: 94, sourceId: 894, titleAr: 'القرية', titleDe: 'Dorf', lines: [
    { german: 'Das Dorf ist sehr klein.', arabic: 'القرية صغيرة جدًا.' },
    { german: 'Es ist ruhig hier.', arabic: 'الجو هادئ هنا.' },
    { german: 'Das ist erholsam.', arabic: 'هذا مريح للنفس.' },
    { german: 'Ja, genau.', arabic: 'نعم، تمامًا.' }
  ]},
  { id: 95, sourceId: 895, titleAr: 'العاصمة', titleDe: 'Hauptstadt', lines: [
    { german: 'Was ist die Hauptstadt von Deutschland?', arabic: 'ما هي عاصمة ألمانيا؟' },
    { german: 'Berlin.', arabic: 'برلين.' },
    { german: 'Und von Österreich?', arabic: 'وعاصمة النمسا؟' },
    { german: 'Wien.', arabic: 'فيينا.' }
  ]},
  { id: 96, sourceId: 896, titleAr: 'الدول', titleDe: 'Länder', lines: [
    { german: 'Welche Länder möchtest du besuchen?', arabic: 'أي دول تريد زيارتها؟' },
    { german: 'Deutschland, Österreich und die Schweiz.', arabic: 'ألمانيا والنمسا وسويسرا.' },
    { german: 'Alle sprechen Deutsch.', arabic: 'كلها تتكلم الألمانية.' },
    { german: 'Gut zum Üben!', arabic: 'جيد للتدرب!' }
  ]},
  { id: 97, sourceId: 897, titleAr: 'الاتجاهات', titleDe: 'Himmelsrichtungen', lines: [
    { german: 'Wo liegt Hamburg?', arabic: 'أين تقع هامبورغ؟' },
    { german: 'Im Norden.', arabic: 'في الشمال.' },
    { german: 'Und München?', arabic: 'وميونخ؟' },
    { german: 'Im Süden.', arabic: 'في الجنوب.' }
  ]},
  { id: 98, sourceId: 898, titleAr: 'المسافة', titleDe: 'Entfernung', lines: [
    { german: 'Wie weit ist es bis Köln?', arabic: 'كم المسافة إلى كولونيا؟' },
    { german: 'Ungefähr dreihundert Kilometer.', arabic: 'حوالي ثلاثمئة كيلومتر.' },
    { german: 'Wie lange mit dem Auto?', arabic: 'كم بالسيارة؟' },
    { german: 'Etwa drei Stunden.', arabic: 'حوالي ثلاث ساعات.' }
  ]},
  { id: 99, sourceId: 899, titleAr: 'خريطة أوروبا', titleDe: 'Karte Europa', lines: [
    { german: 'Zeig mir Europa auf der Karte.', arabic: 'أرني أوروبا على الخريطة.' },
    { german: 'Hier ist Deutschland.', arabic: 'هنا ألمانيا.' },
    { german: 'Und dort Italien.', arabic: 'وهناك إيطاليا.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 100, sourceId: 900, titleAr: 'وقت ممتع', titleDe: 'Gute Zeit', lines: [
    { german: 'Hast du eine gute Zeit?', arabic: 'هل تقضي وقتًا ممتعًا؟' },
    { german: 'Ja, die beste!', arabic: 'نعم، أفضل وقت!' },
    { german: 'Das freut mich zu hören.', arabic: 'يسعدني سماع ذلك.' },
    { german: 'Genieß es!', arabic: 'استمتع به!' }
  ]}
];

export default function UrlaubDialogePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakFullConversation = (conv) => {
    const fullText = [conv.titleDe, ...conv.lines.map((line) => line.german)].join('. ');
    speakGerman(fullText);
  };

  const renderColoredGerman = (textStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      des: '#00bfff',
      das: '#ffffff',
      die: '#ec4899'
    };

    return textStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return (
        <React.Fragment key={idx}>
          <span style={{ color: '#ffffff' }}>{word}</span>{' '}
        </React.Fragment>
      );
    });
  };

  const filteredData = urlaubData.filter(
    (conv) =>
      conv.titleAr.includes(searchTerm) ||
      conv.titleDe.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(conv.id).includes(searchTerm) ||
      String(conv.sourceId).includes(searchTerm) ||
      conv.lines.some(
        (line) =>
          line.arabic.includes(searchTerm) ||
          line.german.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 24px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { direction: ltr; position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 20px 16px; display: flex; flex-direction: column; justify-content: center; align-items: stretch; color: inherit; background: transparent; box-sizing: border-box; user-select: none; transition: border-color 0.2s ease; margin-bottom: 15px; cursor: pointer; }
        .vocab-card:hover { border-color: #00bfff; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; justify-content: center; z-index: 2; cursor: pointer; font-size: 24px; line-height: 1; }
        .item-number { position: absolute; top: -10px; left: 20px; min-width: 26px; height: 22px; padding: 0 6px; border-radius: 12px; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; z-index: 2; cursor: pointer; }
        .question-block { width: 100%; display: flex; flex-direction: row; flex-wrap: wrap-reverse; justify-content: space-between; align-items: center; gap: 8px 10px; cursor: pointer; }
        .question-german { flex: 9 1 auto; min-width: 0; direction: ltr; text-align: left; font-size: 1.0rem; font-weight: 800; line-height: 1.55; color: #ffffff; word-break: break-word; overflow-wrap: anywhere; }
        .question-arabic { margin-left: auto; min-width: 0; direction: rtl; text-align: right; font-size: 1.05rem; font-weight: 900; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
        .answers-box { width: 100%; margin-top: 10px; margin-bottom: 6px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 10px; }
        .answer-row { width: 100%; padding: 10px 14px; border-radius: 30px 6px; border: 1px solid rgba(0, 191, 255, 0.45); background: transparent; display: flex; flex-direction: row; flex-wrap: wrap-reverse; justify-content: space-between; align-items: center; gap: 8px 10px; box-sizing: border-box; cursor: pointer; transition: border-color 0.18s ease; }
        .answer-row:hover { border-color: #00bfff; }
        .answer-german { flex: 9 1 auto; min-width: 0; direction: ltr; text-align: left; font-size: 0.92rem; font-weight: 700; line-height: 1.55; color: #ffffff; word-break: break-word; overflow-wrap: anywhere; }
        .answer-arabic { margin-left: auto; min-width: 0; direction: rtl; text-align: right; font-size: 0.95rem; font-weight: 800; line-height: 1.55; word-break: break-word; overflow-wrap: anywhere; }
      `}</style>

      <h1 className="page-title">محادثات الإجازات والفنادق والسياحة باللغة الألمانية</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن محادثة، رقم، أو جملة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((conv) => (
          <div key={conv.id} className="vocab-card" onClick={() => speakGerman(conv.titleDe)}>
            <div className="item-number" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              {conv.id}
            </div>
            <div className="top-speaker-badge" onClick={(e) => { e.stopPropagation(); speakFullConversation(conv); }}>
              <span>🔊</span>
            </div>
            <div className="question-block" onClick={(e) => { e.stopPropagation(); speakGerman(conv.titleDe); }}>
              <div className="question-german">{renderColoredGerman(conv.titleDe)}</div>
              <div className="question-arabic">{conv.titleAr}</div>
            </div>
            <div className="answers-box">
              {conv.lines.map((line, idx) => (
                <div key={idx} className="answer-row" onClick={(e) => { e.stopPropagation(); speakGerman(line.german); }}>
                  <div className="answer-german">{renderColoredGerman(line.german)}</div>
                  <div className="answer-arabic">{line.arabic}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}