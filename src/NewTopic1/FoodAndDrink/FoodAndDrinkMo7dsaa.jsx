import React, { useState } from 'react';

const essenData = [
  { id: 1, sourceId: 301, titleAr: 'الفطور', titleDe: 'Frühstück', lines: [
    { german: 'Was isst du zum Frühstück?', arabic: 'ماذا تأكل في الفطور؟' },
    { german: 'Brot, Käse und Eier.', arabic: 'خبزًا وجبنًا وبيضًا.' },
    { german: 'Und zu trinken?', arabic: 'وماذا تشرب؟' },
    { german: 'Einen Tee.', arabic: 'شايًا.' }
  ]},
  { id: 2, sourceId: 302, titleAr: 'القهوة', titleDe: 'Kaffee', lines: [
    { german: 'Möchtest du einen Kaffee?', arabic: 'هل تريد قهوة؟' },
    { german: 'Ja, mit Milch bitte.', arabic: 'نعم، مع حليب من فضلك.' },
    { german: 'Zucker?', arabic: 'سكر؟' },
    { german: 'Nein, danke.', arabic: 'لا، شكرًا.' }
  ]},
  { id: 3, sourceId: 303, titleAr: 'الشاي', titleDe: 'Tee', lines: [
    { german: 'Trinkst du gern Tee?', arabic: 'هل تحب شرب الشاي؟' },
    { german: 'Ja, besonders grünen Tee.', arabic: 'نعم، خاصة الشاي الأخضر.' },
    { german: 'Ich habe auch Pfefferminztee.', arabic: 'لدي أيضًا شاي بالنعناع.' },
    { german: 'Den nehme ich gern.', arabic: 'سآخذه بكل سرور.' }
  ]},
  { id: 4, sourceId: 304, titleAr: 'شرب الماء', titleDe: 'Wasser trinken', lines: [
    { german: 'Ein Glas Wasser, bitte.', arabic: 'كأس ماء من فضلك.' },
    { german: 'Mit oder ohne Kohlensäure?', arabic: 'بغاز أم بدون غاز؟' },
    { german: 'Ohne, bitte.', arabic: 'بدون من فضلك.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 5, sourceId: 305, titleAr: 'العصير', titleDe: 'Saft', lines: [
    { german: 'Was möchten die Kinder trinken?', arabic: 'ماذا يريد الأطفال أن يشربوا؟' },
    { german: 'Apfelsaft, bitte.', arabic: 'عصير تفاح من فضلك.' },
    { german: 'Und für Sie?', arabic: 'وبالنسبة لك؟' },
    { german: 'Orangensaft.', arabic: 'عصير برتقال.' }
  ]},
  { id: 6, sourceId: 306, titleAr: 'الخبز', titleDe: 'Brot', lines: [
    { german: 'Ein Brot, bitte.', arabic: 'رغيف خبز من فضلك.' },
    { german: 'Welches möchten Sie?', arabic: 'أي نوع تريد؟' },
    { german: 'Das Vollkornbrot.', arabic: 'خبز القمح الكامل.' },
    { german: 'Hier bitte.', arabic: 'تفضل.' }
  ]},
  { id: 7, sourceId: 307, titleAr: 'الخبز الصغير', titleDe: 'Brötchen', lines: [
    { german: 'Zwei Brötchen, bitte.', arabic: 'رغيفان صغيران من فضلك.' },
    { german: 'Mit Sesam?', arabic: 'بالسمسم؟' },
    { german: 'Ja, gern.', arabic: 'نعم، بكل سرور.' },
    { german: 'Das macht einen Euro.', arabic: 'الحساب يورو واحد.' }
  ]},
  { id: 8, sourceId: 308, titleAr: 'الزبدة والمربى', titleDe: 'Butter und Marmelade', lines: [
    { german: 'Möchtest du Butter?', arabic: 'هل تريد زبدة؟' },
    { german: 'Ja, und Marmelade.', arabic: 'نعم، ومربى.' },
    { german: 'Erdbeere oder Aprikose?', arabic: 'فراولة أم مشمش؟' },
    { german: 'Erdbeere.', arabic: 'فراولة.' }
  ]},
  { id: 9, sourceId: 309, titleAr: 'البيض', titleDe: 'Eier', lines: [
    { german: 'Wie magst du Eier?', arabic: 'كيف تحب البيض؟' },
    { german: 'Weich gekocht.', arabic: 'مسلوقًا طريًا.' },
    { german: 'Ich nehme Rührei.', arabic: 'أفضل البيض المخفوق.' },
    { german: 'Beides ist lecker.', arabic: 'كلاهما لذيذ.' }
  ]},
  { id: 10, sourceId: 310, titleAr: 'الجبن', titleDe: 'Käse', lines: [
    { german: 'Haben Sie Käse?', arabic: 'هل لديكم جبن؟' },
    { german: 'Ja, mild und scharf.', arabic: 'نعم، خفيف وحار.' },
    { german: 'Zweihundert Gramm vom milden.', arabic: 'مئتا غرام من الخفيف.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 11, sourceId: 311, titleAr: 'النقانق', titleDe: 'Wurst', lines: [
    { german: 'Magst du Wurst?', arabic: 'هل تحب النقانق؟' },
    { german: 'Nein, ich esse kein Schweinefleisch.', arabic: 'لا، لا آكل لحم الخنزير.' },
    { german: 'Dann gibt es Hähnchenwurst.', arabic: 'إذًا يوجد نقانق دجاج.' },
    { german: 'Die nehme ich.', arabic: 'سآخذها.' }
  ]},
  { id: 12, sourceId: 312, titleAr: 'اللحم', titleDe: 'Fleisch', lines: [
    { german: 'Isst du Fleisch?', arabic: 'هل تأكل اللحم؟' },
    { german: 'Ja, aber nur Halal.', arabic: 'نعم، لكن الحلال فقط.' },
    { german: 'Wir haben Halal-Fleisch.', arabic: 'لدينا لحم حلال.' },
    { german: 'Wunderbar.', arabic: 'رائع.' }
  ]},
  { id: 13, sourceId: 313, titleAr: 'السمك', titleDe: 'Fisch', lines: [
    { german: 'Der Fisch ist frisch.', arabic: 'السمك طازج.' },
    { german: 'Was kostet er?', arabic: 'كم سعره؟' },
    { german: 'Zehn Euro das Kilo.', arabic: 'عشرة يورو للكيلو.' },
    { german: 'Ich nehme ein Kilo.', arabic: 'سآخذ كيلو.' }
  ]},
  { id: 14, sourceId: 314, titleAr: 'الدجاج', titleDe: 'Hähnchen', lines: [
    { german: 'Heute gibt es Hähnchen.', arabic: 'اليوم يوجد دجاج.' },
    { german: 'Mit Reis?', arabic: 'مع الأرز؟' },
    { german: 'Ja, und Salat.', arabic: 'نعم، ومع سلطة.' },
    { german: 'Das klingt gut.', arabic: 'يبدو هذا جيدًا.' }
  ]},
  { id: 15, sourceId: 315, titleAr: 'الأرز', titleDe: 'Reis', lines: [
    { german: 'Möchtest du Reis oder Nudeln?', arabic: 'هل تريد أرزًا أم معكرونة؟' },
    { german: 'Reis, bitte.', arabic: 'أرزًا من فضلك.' },
    { german: 'Viel oder wenig?', arabic: 'كثيرًا أم قليلًا؟' },
    { german: 'Viel, ich habe Hunger.', arabic: 'كثيرًا، أنا جائع.' }
  ]},
  { id: 16, sourceId: 316, titleAr: 'المعكرونة', titleDe: 'Nudeln', lines: [
    { german: 'Ich koche heute Nudeln.', arabic: 'سأطبخ اليوم معكرونة.' },
    { german: 'Mit Tomatensoße?', arabic: 'بصلصة الطماطم؟' },
    { german: 'Ja, mit Käse.', arabic: 'نعم، مع جبن.' },
    { german: 'Lecker!', arabic: 'لذيذ!' }
  ]},
  { id: 17, sourceId: 317, titleAr: 'الحساء', titleDe: 'Suppe', lines: [
    { german: 'Die Suppe ist heiß.', arabic: 'الحساء ساخن.' },
    { german: 'Pass auf.', arabic: 'انتبه.' },
    { german: 'Sie schmeckt wunderbar.', arabic: 'طعمه رائع.' },
    { german: 'Danke, ein altes Rezept.', arabic: 'شكرًا، وصفة قديمة.' }
  ]},
  { id: 18, sourceId: 318, titleAr: 'السلطة', titleDe: 'Salat', lines: [
    { german: 'Möchtest du einen Salat?', arabic: 'هل تريد سلطة؟' },
    { german: 'Ja, mit Tomaten und Gurken.', arabic: 'نعم، بالطماطم والخيار.' },
    { german: 'Mit Öl und Zitrone?', arabic: 'بالزيت والليمون؟' },
    { german: 'Genau.', arabic: 'بالضبط.' }
  ]},
  { id: 19, sourceId: 319, titleAr: 'الخضار', titleDe: 'Gemüse', lines: [
    { german: 'Isst du gern Gemüse?', arabic: 'هل تحب أكل الخضار؟' },
    { german: 'Ja, jeden Tag.', arabic: 'نعم، كل يوم.' },
    { german: 'Das ist gesund.', arabic: 'هذا صحي.' },
    { german: 'Und lecker.', arabic: 'ولذيذ أيضًا.' }
  ]},
  { id: 20, sourceId: 320, titleAr: 'الفاكهة', titleDe: 'Obst', lines: [
    { german: 'Möchtest du Obst?', arabic: 'هل تريد فاكهة؟' },
    { german: 'Ja, einen Apfel.', arabic: 'نعم، تفاحة.' },
    { german: 'Hier, nimm eine Banane dazu.', arabic: 'تفضل، خذ موزة أيضًا.' },
    { german: 'Danke schön.', arabic: 'شكرًا جزيلًا.' }
  ]},
  { id: 21, sourceId: 321, titleAr: 'التفاح', titleDe: 'Apfel', lines: [
    { german: 'Die Äpfel sind süß.', arabic: 'التفاح حلو.' },
    { german: 'Woher kommen sie?', arabic: 'من أين هو؟' },
    { german: 'Aus Deutschland.', arabic: 'من ألمانيا.' },
    { german: 'Ich nehme drei.', arabic: 'سآخذ ثلاث.' }
  ]},
  { id: 22, sourceId: 322, titleAr: 'الموز', titleDe: 'Banane', lines: [
    { german: 'Bananen sind gesund.', arabic: 'الموز صحي.' },
    { german: 'Ich esse jeden Morgen eine.', arabic: 'آكل واحدة كل صباح.' },
    { german: 'Gut für die Energie.', arabic: 'جيد للطاقة.' },
    { german: 'Ja, genau.', arabic: 'نعم، تمامًا.' }
  ]},
  { id: 23, sourceId: 323, titleAr: 'البرتقال', titleDe: 'Orange', lines: [
    { german: 'Die Orangen sind saftig.', arabic: 'البرتقال طري ومليء بالعصير.' },
    { german: 'Ein Kilo, bitte.', arabic: 'كيلو من فضلك.' },
    { german: 'Noch etwas?', arabic: 'هل تريد شيئًا آخر؟' },
    { german: 'Nein, danke.', arabic: 'لا، شكرًا.' }
  ]},
  { id: 24, sourceId: 324, titleAr: 'العنب', titleDe: 'Trauben', lines: [
    { german: 'Was kosten die Trauben?', arabic: 'كم سعر العنب؟' },
    { german: 'Drei Euro das Kilo.', arabic: 'ثلاثة يورو للكيلو.' },
    { german: 'Sind sie süß?', arabic: 'هل هو حلو؟' },
    { german: 'Probieren Sie.', arabic: 'جرّب.' }
  ]},
  { id: 25, sourceId: 325, titleAr: 'الفراولة', titleDe: 'Erdbeeren', lines: [
    { german: 'Die Erdbeeren sind frisch.', arabic: 'الفراولة طازجة.' },
    { german: 'Ich liebe Erdbeeren!', arabic: 'أحب الفراولة!' },
    { german: 'Ein Körbchen, bitte.', arabic: 'سلة صغيرة من فضلك.' },
    { german: 'Hier, bitte schön.', arabic: 'تفضل.' }
  ]},
  { id: 26, sourceId: 326, titleAr: 'الطماطم', titleDe: 'Tomaten', lines: [
    { german: 'Die Tomaten sind rot und reif.', arabic: 'الطماطم حمراء ناضجة.' },
    { german: 'Ein Kilo, bitte.', arabic: 'كيلو من فضلك.' },
    { german: 'Das macht zwei Euro.', arabic: 'الحساب يورو اثنان.' },
    { german: 'Hier.', arabic: 'تفضل.' }
  ]},
  { id: 27, sourceId: 327, titleAr: 'البطاطس', titleDe: 'Kartoffeln', lines: [
    { german: 'Ich brauche Kartoffeln.', arabic: 'أحتاج إلى بطاطس.' },
    { german: 'Wie viel?', arabic: 'كم؟' },
    { german: 'Zwei Kilo.', arabic: 'كيلوان.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 28, sourceId: 328, titleAr: 'البصل', titleDe: 'Zwiebeln', lines: [
    { german: 'Wir brauchen Zwiebeln.', arabic: 'نحتاج إلى بصل.' },
    { german: 'Ich schneide sie.', arabic: 'سأقطعه.' },
    { german: 'Pass auf, du weinst gleich.', arabic: 'انتبه، ستبكي حالًا.' },
    { german: 'Haha, das stimmt.', arabic: 'ههه، هذا صحيح.' }
  ]},
  { id: 29, sourceId: 329, titleAr: 'الحليب', titleDe: 'Milch', lines: [
    { german: 'Ist noch Milch da?', arabic: 'هل بقي حليب؟' },
    { german: 'Nein, sie ist alle.', arabic: 'لا، لقد نفد.' },
    { german: 'Ich kaufe neue.', arabic: 'سأشتري حليبًا جديدًا.' },
    { german: 'Danke.', arabic: 'شكرًا.' }
  ]},
  { id: 30, sourceId: 330, titleAr: 'السكر والملح', titleDe: 'Zucker und Salz', lines: [
    { german: 'Reichst du mir das Salz?', arabic: 'هل تناولني الملح؟' },
    { german: 'Hier. Brauchst du auch Pfeffer?', arabic: 'تفضل. هل تحتاج إلى فلفل أيضًا؟' },
    { german: 'Ja, bitte.', arabic: 'نعم من فضلك.' },
    { german: 'Bitte schön.', arabic: 'تفضل.' }
  ]},
  { id: 31, sourceId: 331, titleAr: 'الكعك', titleDe: 'Kuchen', lines: [
    { german: 'Möchtest du ein Stück Kuchen?', arabic: 'هل تريد قطعة كعك؟' },
    { german: 'Ja, welcher ist das?', arabic: 'نعم، أيّ نوع هذا؟' },
    { german: 'Schokoladenkuchen.', arabic: 'كعكة الشوكولاتة.' },
    { german: 'Sehr gern!', arabic: 'بكل سرور!' }
  ]},
  { id: 32, sourceId: 332, titleAr: 'الشوكولاتة', titleDe: 'Schokolade', lines: [
    { german: 'Ich liebe Schokolade.', arabic: 'أحب الشوكولاتة.' },
    { german: 'Hier, nimm ein Stück.', arabic: 'تفضل، خذ قطعة.' },
    { german: 'Danke, sie ist lecker.', arabic: 'شكرًا، إنها لذيذة.' },
    { german: 'Ich habe noch mehr.', arabic: 'لدي المزيد.' }
  ]},
  { id: 33, sourceId: 333, titleAr: 'المثلجات', titleDe: 'Eis', lines: [
    { german: 'Möchtest du ein Eis?', arabic: 'هل تريد مثلجات؟' },
    { german: 'Ja, Vanille bitte.', arabic: 'نعم، فانيلا من فضلك.' },
    { german: 'Eine oder zwei Kugeln?', arabic: 'كرة أو كرتين؟' },
    { german: 'Zwei.', arabic: 'كرتين.' }
  ]},
  { id: 34, sourceId: 334, titleAr: 'الحلويات', titleDe: 'Süßigkeiten', lines: [
    { german: 'Die Kinder essen zu viele Süßigkeiten.', arabic: 'الأطفال يأكلون حلويات كثيرة.' },
    { german: 'Das ist nicht gesund.', arabic: 'هذا غير صحي.' },
    { german: 'Nur am Wochenende.', arabic: 'في عطلة الأسبوع فقط.' },
    { german: 'Gute Regel.', arabic: 'قاعدة جيدة.' }
  ]},
  { id: 35, sourceId: 335, titleAr: 'الشعور بالجوع', titleDe: 'Hunger haben', lines: [
    { german: 'Ich habe großen Hunger.', arabic: 'أنا جائع جدًا.' },
    { german: 'Wir essen gleich.', arabic: 'سنأكل حالًا.' },
    { german: 'Was gibt es?', arabic: 'ماذا سنأكل؟' },
    { german: 'Hähnchen mit Reis.', arabic: 'دجاج مع أرز.' }
  ]},
  { id: 36, sourceId: 336, titleAr: 'الشبع', titleDe: 'Satt sein', lines: [
    { german: 'Möchtest du noch etwas?', arabic: 'هل تريد شيئًا آخر؟' },
    { german: 'Nein, danke. Ich bin satt.', arabic: 'لا، شكرًا. لقد شبعت.' },
    { german: 'Es war sehr lecker.', arabic: 'كان لذيذًا جدًا.' },
    { german: 'Das freut mich.', arabic: 'هذا يسعدني.' }
  ]},
  { id: 37, sourceId: 337, titleAr: 'لذيذ', titleDe: 'Lecker', lines: [
    { german: 'Wie schmeckt es?', arabic: 'كيف طعمه؟' },
    { german: 'Sehr lecker!', arabic: 'لذيذ جدًا!' },
    { german: 'Willst du mehr?', arabic: 'هل تريد المزيد؟' },
    { german: 'Ja, bitte.', arabic: 'نعم من فضلك.' }
  ]},
  { id: 38, sourceId: 338, titleAr: 'مالح جدًا', titleDe: 'Zu salzig', lines: [
    { german: 'Ist die Suppe gut?', arabic: 'هل الحساء جيد؟' },
    { german: 'Sie ist ein bisschen zu salzig.', arabic: 'إنه مالح قليلًا.' },
    { german: 'Oh, das tut mir leid.', arabic: 'آه، أنا آسف.' },
    { german: 'Kein Problem.', arabic: 'لا مشكلة.' }
  ]},
  { id: 39, sourceId: 339, titleAr: 'حار', titleDe: 'Scharf', lines: [
    { german: 'Ist das scharf?', arabic: 'هل هذا حار؟' },
    { german: 'Ja, sehr scharf.', arabic: 'نعم، حار جدًا.' },
    { german: 'Ich mag es scharf.', arabic: 'أحب الطعام الحار.' },
    { german: 'Dann probier mal.', arabic: 'إذًا جرّب.' }
  ]},
  { id: 40, sourceId: 340, titleAr: 'حلو', titleDe: 'Süß', lines: [
    { german: 'Der Tee ist zu süß.', arabic: 'الشاي حلو جدًا.' },
    { german: 'Ich gebe dir einen neuen.', arabic: 'سأعطيك شايًا جديدًا.' },
    { german: 'Ohne Zucker, bitte.', arabic: 'بدون سكر من فضلك.' },
    { german: 'Gern.', arabic: 'بكل سرور.' }
  ]},
  { id: 41, sourceId: 341, titleAr: 'الطبخ', titleDe: 'Kochen', lines: [
    { german: 'Kochst du gern?', arabic: 'هل تحب الطبخ؟' },
    { german: 'Ja, am Wochenende.', arabic: 'نعم، في عطلة الأسبوع.' },
    { german: 'Was kochst du?', arabic: 'ماذا تطبخ؟' },
    { german: 'Meistens Suppe.', arabic: 'غالبًا حساء.' }
  ]},
  { id: 42, sourceId: 342, titleAr: 'الوصفة', titleDe: 'Rezept', lines: [
    { german: 'Kannst du mir das Rezept geben?', arabic: 'هل تعطيني الوصفة؟' },
    { german: 'Ja, ich schreibe es auf.', arabic: 'نعم، سأكتبها.' },
    { german: 'Ist es schwer?', arabic: 'هل هي صعبة؟' },
    { german: 'Nein, ganz leicht.', arabic: 'لا، سهلة جدًا.' }
  ]},
  { id: 43, sourceId: 343, titleAr: 'المكونات', titleDe: 'Zutaten', lines: [
    { german: 'Welche Zutaten brauche ich?', arabic: 'ما المكونات التي أحتاجها؟' },
    { german: 'Mehl, Eier und Milch.', arabic: 'دقيق وبيض وحليب.' },
    { german: 'Und Zucker.', arabic: 'وسكر.' },
    { german: 'Das habe ich alles.', arabic: 'لدي كل ذلك.' }
  ]},
  { id: 44, sourceId: 344, titleAr: 'الخبز', titleDe: 'Backen', lines: [
    { german: 'Heute backe ich einen Kuchen.', arabic: 'اليوم سأخبز كعكة.' },
    { german: 'Für wen?', arabic: 'لمن؟' },
    { german: 'Für die Geburtstagsparty.', arabic: 'لحفلة عيد الميلاد.' },
    { german: 'Wie schön!', arabic: 'ما أجمل ذلك!' }
  ]},
  { id: 45, sourceId: 372, titleAr: 'قائمة التسوق', titleDe: 'Einkaufsliste', lines: [
    { german: 'Hast du die Einkaufsliste?', arabic: 'هل معك قائمة التسوق؟' },
    { german: 'Ja, hier.', arabic: 'نعم، هنا.' },
    { german: 'Was steht drauf?', arabic: 'ماذا فيها؟' },
    { german: 'Brot, Käse, Obst.', arabic: 'خبز، جبن، فاكهة.' }
  ]},
  { id: 46, sourceId: 373, titleAr: 'عربة التسوق', titleDe: 'Einkaufswagen', lines: [
    { german: 'Wo sind die Einkaufswagen?', arabic: 'أين عربات التسوق؟' },
    { german: 'Vorne am Eingang.', arabic: 'في الأمام عند المدخل.' },
    { german: 'Brauche ich eine Münze?', arabic: 'هل أحتاج إلى عملة معدنية؟' },
    { german: 'Ja, einen Euro.', arabic: 'نعم، يورو واحد.' }
  ]},
  { id: 47, sourceId: 374, titleAr: 'عند الصندوق', titleDe: 'An der Kasse', lines: [
    { german: 'Zahlen Sie bar oder mit Karte?', arabic: 'هل تدفع نقدًا أم بالبطاقة؟' },
    { german: 'Mit Karte.', arabic: 'بالبطاقة.' },
    { german: 'Möchten Sie eine Tüte?', arabic: 'هل تريد كيسًا؟' },
    { german: 'Nein, danke, ich habe einen Beutel.', arabic: 'لا شكرًا، معي حقيبة.' }
  ]},
  { id: 48, sourceId: 375, titleAr: 'الأكل الصحي', titleDe: 'Gesund essen', lines: [
    { german: 'Isst du gesund?', arabic: 'هل تأكل طعامًا صحيًا؟' },
    { german: 'Ich versuche es.', arabic: 'أحاول ذلك.' },
    { german: 'Viel Obst und Gemüse.', arabic: 'الكثير من الفاكهة والخضار.' },
    { german: 'Das ist der richtige Weg.', arabic: 'هذا هو الطريق الصحيح.' }
  ]},
  { id: 49, sourceId: 376, titleAr: 'قليل من السكر', titleDe: 'Wenig Zucker', lines: [
    { german: 'Ich esse wenig Zucker.', arabic: 'آكل القليل من السكر.' },
    { german: 'Warum?', arabic: 'لماذا؟' },
    { german: 'Der Arzt hat es empfohlen.', arabic: 'نصحني الطبيب بذلك.' },
    { german: 'Das ist vernünftig.', arabic: 'هذا معقول.' }
  ]},
  { id: 50, sourceId: 377, titleAr: 'الحمية', titleDe: 'Diät', lines: [
    { german: 'Machst du eine Diät?', arabic: 'هل تتبع حمية؟' },
    { german: 'Nein, ich esse nur weniger.', arabic: 'لا، آكل أقل فقط.' },
    { german: 'Das ist gut.', arabic: 'هذا جيد.' },
    { german: 'Und ich bewege mich mehr.', arabic: 'وأتحرك أكثر.' }
  ]},
  { id: 51, sourceId: 378, titleAr: 'شرب الماء', titleDe: 'Wasser trinken viel', lines: [
    { german: 'Trinkst du genug Wasser?', arabic: 'هل تشرب ما يكفي من الماء؟' },
    { german: 'Zwei Liter am Tag.', arabic: 'لترين في اليوم.' },
    { german: 'Das ist gesund.', arabic: 'هذا صحي.' },
    { german: 'Ich versuche es auch.', arabic: 'أحاول ذلك أيضًا.' }
  ]},
  { id: 52, sourceId: 379, titleAr: 'الأطباق والأدوات', titleDe: 'Teller und Besteck', lines: [
    { german: 'Reichst du mir die Gabel?', arabic: 'هل تناولني الشوكة؟' },
    { german: 'Hier, und das Messer.', arabic: 'تفضل، والسكين أيضًا.' },
    { german: 'Und einen Löffel für die Suppe.', arabic: 'وملعقة للحساء.' },
    { german: 'Bitte schön.', arabic: 'تفضل.' }
  ]},
  { id: 53, sourceId: 380, titleAr: 'الفنجان والكأس', titleDe: 'Tasse und Glas', lines: [
    { german: 'Wo sind die Tassen?', arabic: 'أين الفناجين؟' },
    { german: 'Im Schrank oben.', arabic: 'في الخزانة العلوية.' },
    { german: 'Und die Gläser?', arabic: 'والكؤوس؟' },
    { german: 'Daneben.', arabic: 'بجانبها.' }
  ]},
  { id: 54, sourceId: 381, titleAr: 'شكرًا على الطعام', titleDe: 'Dankeschön fürs Essen', lines: [
    { german: 'Danke für das Essen!', arabic: 'شكرًا على الطعام!' },
    { german: 'Gern geschehen.', arabic: 'على الرحب والسعة.' },
    { german: 'Es war wirklich köstlich.', arabic: 'كان لذيذًا حقًا.' },
    { german: 'Komm bald wieder.', arabic: 'تعال مرة أخرى قريبًا.' }
  ]},
  { id: 55, sourceId: 382, titleAr: 'دعوة إلى العشاء', titleDe: 'Einladung zum Essen', lines: [
    { german: 'Ich lade dich zum Essen ein.', arabic: 'أدعوك إلى العشاء.' },
    { german: 'Das ist sehr nett.', arabic: 'هذا لطف كبير.' },
    { german: 'Wann hast du Zeit?', arabic: 'متى لديك وقت؟' },
    { german: 'Am Freitagabend.', arabic: 'مساء الجمعة.' }
  ]},
  { id: 56, sourceId: 383, titleAr: 'وجبة رمضان', titleDe: 'Ramadan Essen', lines: [
    { german: 'Was isst du beim Fastenbrechen?', arabic: 'ماذا تأكل عند الإفطار؟' },
    { german: 'Datteln, Suppe und Reis.', arabic: 'تمرًا وحساءً وأرزًا.' },
    { german: 'Das klingt köstlich.', arabic: 'يبدو لذيذًا.' },
    { german: 'Komm doch vorbei!', arabic: 'تعال لزيارتنا!' }
  ]},
  { id: 57, sourceId: 384, titleAr: 'بدون لحم الخنزير', titleDe: 'Kein Schweinefleisch', lines: [
    { german: 'Ist hier Schweinefleisch drin?', arabic: 'هل فيه لحم خنزير؟' },
    { german: 'Nein, nur Rindfleisch.', arabic: 'لا، لحم بقر فقط.' },
    { german: 'Dann ist es in Ordnung.', arabic: 'إذًا لا بأس.' },
    { german: 'Danke für die Auskunft.', arabic: 'شكرًا على المعلومة.' }
  ]},
  { id: 58, sourceId: 385, titleAr: 'التوابل', titleDe: 'Gewürze', lines: [
    { german: 'Welche Gewürze nimmst du?', arabic: 'أيّ توابل تستخدم؟' },
    { german: 'Kreuzkümmel und Paprika.', arabic: 'كمونًا وفلفلًا أحمر.' },
    { german: 'Und frische Kräuter.', arabic: 'وأعشابًا طازجة.' },
    { german: 'Das gibt Geschmack.', arabic: 'هذا يعطي نكهة.' }
  ]},
  { id: 59, sourceId: 386, titleAr: 'زيت الزيتون', titleDe: 'Olivenöl', lines: [
    { german: 'Ich koche mit Olivenöl.', arabic: 'أطبخ بزيت الزيتون.' },
    { german: 'Es ist gesund.', arabic: 'إنه صحي.' },
    { german: 'Und schmeckt gut.', arabic: 'وطعمه جيد.' },
    { german: 'Ja, genau.', arabic: 'نعم، تمامًا.' }
  ]},
  { id: 60, sourceId: 387, titleAr: 'العسل', titleDe: 'Honig', lines: [
    { german: 'Möchtest du Honig im Tee?', arabic: 'هل تريد عسلًا في الشاي؟' },
    { german: 'Ja, einen Löffel.', arabic: 'نعم، ملعقة.' },
    { german: 'Der ist aus der Region.', arabic: 'إنه من المنطقة.' },
    { german: 'Wirklich lecker.', arabic: 'لذيذ حقًا.' }
  ]},
  { id: 61, sourceId: 388, titleAr: 'المكسرات', titleDe: 'Nüsse', lines: [
    { german: 'Ich esse gern Nüsse.', arabic: 'أحب أكل المكسرات.' },
    { german: 'Welche?', arabic: 'أيّها؟' },
    { german: 'Mandeln und Walnüsse.', arabic: 'لوزًا وجوزًا.' },
    { german: 'Gesunde Snacks.', arabic: 'وجبات خفيفة صحية.' }
  ]},
  { id: 62, sourceId: 389, titleAr: 'الزبادي', titleDe: 'Joghurt', lines: [
    { german: 'Joghurt mit Honig ist lecker.', arabic: 'الزبادي مع العسل لذيذ.' },
    { german: 'Probier mal mit Obst.', arabic: 'جرّبه مع الفاكهة.' },
    { german: 'Gute Idee.', arabic: 'فكرة جيدة.' },
    { german: 'Ich kaufe welchen.', arabic: 'سأشتري بعضًا منه.' }
  ]},
  { id: 63, sourceId: 390, titleAr: 'طعام النزهة', titleDe: 'Picknick-Essen', lines: [
    { german: 'Was nehmen wir zum Picknick mit?', arabic: 'ماذا نأخذ إلى النزهة؟' },
    { german: 'Brote, Obst und Wasser.', arabic: 'سندويشات وفاكهة وماء.' },
    { german: 'Und Kuchen.', arabic: 'وكعكًا.' },
    { german: 'Dann sind wir bereit.', arabic: 'إذًا نحن جاهزون.' }
  ]},
  { id: 64, sourceId: 392, titleAr: 'في الختام', titleDe: 'Zum Wohl', lines: [
    { german: 'Auf das Essen!', arabic: 'في صحة الطعام!' },
    { german: 'Auf gute Freunde!', arabic: 'في صحة الأصدقاء الأوفياء!' },
    { german: 'Zum Wohl!', arabic: 'بالعافية!' },
    { german: 'Guten Appetit!', arabic: 'بالهناء والعافية!' }
  ]},
  { id: 65, sourceId: 393, titleAr: 'الطبق الفارغ', titleDe: 'Teller leer', lines: [
    { german: 'Du hast alles aufgegessen!', arabic: 'لقد أكلت كل شيء!' },
    { german: 'Es war so lecker.', arabic: 'كان لذيذًا جدًا.' },
    { german: 'Möchtest du Nachschlag?', arabic: 'هل تريد المزيد؟' },
    { german: 'Gern, eine kleine Portion.', arabic: 'بكل سرور، حصة صغيرة.' }
  ]},
  { id: 66, sourceId: 394, titleAr: 'الغداء', titleDe: 'Mittagessen', lines: [
    { german: 'Was gibt es zum Mittagessen?', arabic: 'ماذا يوجد على الغداء؟' },
    { german: 'Fisch mit Kartoffeln.', arabic: 'سمك مع بطاطس.' },
    { german: 'Das mag ich sehr.', arabic: 'أحب ذلك كثيرًا.' },
    { german: 'Dann setz dich.', arabic: 'إذًا اجلس.' }
  ]},
  { id: 67, sourceId: 395, titleAr: 'العشاء', titleDe: 'Abendessen', lines: [
    { german: 'Was essen wir heute Abend?', arabic: 'ماذا نأكل هذا المساء؟' },
    { german: 'Etwas Leichtes, eine Suppe.', arabic: 'شيئًا خفيفًا، حساء.' },
    { german: 'Mit Brot?', arabic: 'مع خبز؟' },
    { german: 'Ja, frisches Brot.', arabic: 'نعم، خبز طازج.' }
  ]},
  { id: 68, sourceId: 396, titleAr: 'وجبة خفيفة', titleDe: 'Snack', lines: [
    { german: 'Ich habe Hunger zwischendurch.', arabic: 'أشعر بالجوع بين الوجبات.' },
    { german: 'Iss einen Apfel.', arabic: 'كل تفاحة.' },
    { german: 'Gute Idee.', arabic: 'فكرة جيدة.' },
    { german: 'Das hält lange satt.', arabic: 'هذا يشبع لفترة طويلة.' }
  ]},
  { id: 69, sourceId: 400, titleAr: 'دورة طبخ', titleDe: 'Kochkurs', lines: [
    { german: 'Ich mache einen Kochkurs.', arabic: 'أنا أحضر دورة طبخ.' },
    { german: 'Was lernst du?', arabic: 'ماذا تتعلم؟' },
    { german: 'Deutsche Gerichte.', arabic: 'أطباقًا ألمانية.' },
    { german: 'Dann kochst du bald für uns!', arabic: 'إذًا ستطبخ لنا قريبًا!' }
  ]}
];

export default function EssenDialogePage() {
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

  const filteredData = essenData.filter(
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

      <h1 className="page-title">محادثات الطعام والشراب باللغة الألمانية</h1>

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