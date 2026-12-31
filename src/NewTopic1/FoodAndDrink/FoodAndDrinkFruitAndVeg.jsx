import React, { useState } from 'react';

const restaurantAndFoodData = [
  // 1. التسوق والمخبز والمنتجات
  { id: 1, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'das Rezept', arabic: 'الوصفة' },
  { id: 2, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das ist zu teuer', arabic: 'هذا غالي الثمن' },
  { id: 3, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wie viel kostet das?', arabic: 'كم يتكلف هذا؟' },
  { id: 4, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Gibt es Rabatt darauf?', arabic: 'هل يوجد خصم على هذا؟' },
  { id: 5, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das ist im Angebot', arabic: 'هذا عليه عرض (تخفيض)' },
  { id: 6, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wo ist die Kasse?', arabic: 'أين خزينة الدفع (الكاشير)؟' },
  { id: 7, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche eine Tüte', arabic: 'أحتاج كيساً (للتسوق)' },
  { id: 8, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wo ist die Bäckerei?', arabic: 'أين المخبز؟' },
  { id: 9, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Haben Sie frisches Brot?', arabic: 'هل لديكم خبز طازج؟' },
  { id: 10, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Fünf Brötchen, bitte', arabic: 'خمس أرغفة خبز صغيرة لو سمحت' },
  { id: 11, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ein Kilo Tomaten, bitte', arabic: 'كيلو طماطم لو سمحت' },
  { id: 12, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Sind die Äpfel frisch?', arabic: 'هل التفاح طازج؟' },
  { id: 13, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich suche Bio-Produkte', arabic: 'أبحث عن منتجات عضوية' },
  { id: 14, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich möchte Fleisch kaufen', arabic: 'أريد شراء لحم' },
  { id: 15, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Geflügel oder Rind?', arabic: 'دواجن أم لحم بقري؟' },
  { id: 16, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Haben Sie zuckerfreie Getränke?', arabic: 'هل لديكم مشروبات خالية من السكر؟' },

  // 2. الجوع والعطش والحساسية والأنظمة الغذائية
  { id: 17, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'der Hunger', arabic: 'الجوع' },
  { id: 18, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'der Durst', arabic: 'العطش' },
  { id: 19, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich habe Hunger', arabic: 'أنا جائع' },
  { id: 20, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich habe Durst', arabic: 'أنا عطشان' },
  { id: 21, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich bin satt', arabic: 'أنا شبعان' },
  { id: 22, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich bin satt und zufrieden', arabic: 'أنا شبعان ومسرور' },
  { id: 23, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich bin Vegetarier', arabic: 'أنا نباتي' },
  { id: 24, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich habe eine Allergie gegen...', arabic: 'لدي حساسية من...' },
  { id: 25, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich bin allergisch gegen Nüsse', arabic: 'لدي حساسية ضد المكسرات' },
  { id: 26, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ohne Zwiebeln, bitte', arabic: 'بدون بصل لو سمحت' },
  { id: 27, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ohne Eis, bitte', arabic: 'بدون ثلج لو سمحت' },
  { id: 28, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das schmeckt gut', arabic: 'هذا طعمه لذيذ' },
  { id: 29, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das schmeckt hervorragend', arabic: 'طعمه ممتاز ورائع للغاية' },
  { id: 30, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Sehr lecker, danke!', arabic: 'لذيذ جداً، شكراً!' },
  { id: 31, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Essen ist kalt', arabic: 'الطعام بارد' },

  // 3. المشروبات والمثلجات
  { id: 32, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich trinke viel Wasser.', arabic: 'أشرب ماءً كثيرًا.' },
  { id: 33, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Wasser ist warm.', arabic: 'الماء دافئ.' },
  { id: 34, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich trinke jeden Morgen Tee.', arabic: 'أشرب الشاي كل صباح.' },
  { id: 35, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Nach dem Essen trinke ich einen Tee.', arabic: 'أشرب كوبًا من الشاي بعد الطعام.' },
  { id: 36, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich mag schwarzen Kaffee.', arabic: 'أحب القهوة السادة.' },
  { id: 37, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Saft ist kalt.', arabic: 'العصير بارد.' },
  { id: 38, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse gern Eis im Sommer.', arabic: 'أحب تناول الآيس كريم في الصيف.' },
  { id: 39, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Eis ist geschmolzen.', arabic: 'المثلجات ذابت.' },

  // 4. الفواكه والطماطم والسلطة
  { id: 40, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse gern Obst.', arabic: 'أحب أكل الفاكهة.' },
  { id: 41, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse gern frisches Obst.', arabic: 'أحب تناول الفاكهة الطازجة.' },
  { id: 42, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Obst schmeckt herrlich.', arabic: 'الفاكهة طعمها رائع.' },
  { id: 43, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Zum Frühstück esse ich einen Apfel.', arabic: 'آكل تفاحة على الإفطار.' },
  { id: 44, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse gern Äpfel.', arabic: 'أحب أكل التفاح.' },
  { id: 45, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Äpfel sind sauer.', arabic: 'التفاح حامض.' },
  { id: 46, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Äpfel sind rot und süß.', arabic: 'التفاح أحمر وحلو المذاق.' },
  { id: 47, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich wasche die Äpfel mit Wasser.', arabic: 'أغسل التفاح بالماء.' },
  { id: 48, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich kaufe heute Äpfel und Orangen.', arabic: 'سأشتري اليوم التفاح والبرتقال.' },
  { id: 49, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Orangen sind süß.', arabic: 'البرتقال حلو.' },
  { id: 50, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse gern Erdbeeren.', arabic: 'أحب تناول الفراولة.' },
  { id: 51, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Erdbeeren sind sehr süß.', arabic: 'الفراولة حلوة جدًا.' },
  { id: 52, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Bananen sind sehr lecker.', arabic: 'الموز لذيذ جدًا.' },
  { id: 53, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Bananen sind noch grün.', arabic: 'الموز لا يزال أخضر.' },
  { id: 54, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich kaufe Trauben und Kirschen.', arabic: 'أشتري عنبًا وكرزًا.' },
  { id: 55, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Trauben schmecken sehr gut.', arabic: 'العنب مذاقه جيد جدًا.' },
  { id: 56, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Magst du Wassermelone?', arabic: 'هل تحب البطيخ؟' },
  { id: 57, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ja, im Sommer esse ich oft Melone.', arabic: 'نعم، في الصيف آكل البطيخ كثيرًا.' },
  { id: 58, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Zitrone ist sehr sauer.', arabic: 'الليمونة حامضة جدًا.' },
  { id: 59, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche eine Zitrone.', arabic: 'أحتاج ليمونة.' },
  { id: 60, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Tomaten sind rot.', arabic: 'الطماطم حمراء.' },
  { id: 61, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich mag Tomaten und Gurken.', arabic: 'أحب الطماطم والخيار.' },
  { id: 62, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich mag keine Gurken.', arabic: 'لا أحب الخيار.' },
  { id: 63, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Salat ist sehr frisch.', arabic: 'السلطة طازجة جدًا.' },
  { id: 64, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Meine Mutter macht einen frischen Salat.', arabic: 'أمي تحضر سلطة طازجة.' },
  { id: 65, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse gern Salat mit Öl.', arabic: 'أحب السلطة بالزيت.' },
  { id: 66, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Salat mit Olivenöl schmeckt lecker.', arabic: 'السلطة بزيت الزيتون مذاقها لذيذ.' },

  // 5. الخضروات والبطاطس والبصل والتوابل
  { id: 67, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Gemüse ist sehr gesund.', arabic: 'الخضروات صحية جدًا.' },
  { id: 68, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse jeden Tag Gemüse.', arabic: 'آكل الخضروات كل يوم.' },
  { id: 69, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Gemüse ist billig heute.', arabic: 'الخضروات رخيصة اليوم.' },
  { id: 70, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Karotten sind noch frisch.', arabic: 'الجزر ما زال طازجًا.' },
  { id: 71, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Paprika ist frisch und knackig.', arabic: 'الفلفل الرومي طازج ومقرمش.' },
  { id: 72, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche Kartoffeln.', arabic: 'أحتاج بطاطس.' },
  { id: 73, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wir brauchen Kartoffeln für das Essen.', arabic: 'نحتاج إلى البطاطس للطعام.' },
  { id: 74, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich kaufe zwei Kilo Kartoffeln.', arabic: 'أشتري كيلوين بطاطس.' },
  { id: 75, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich schäle die Kartoffeln.', arabic: 'أقشر البطاطس.' },
  { id: 76, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Kartoffeln sind noch hart.', arabic: 'البطاطس لا تزال صلبة.' },
  { id: 77, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wir brauchen Zwiebeln und Knoblauch.', arabic: 'نحتاج إلى بصل وثوم.' },
  { id: 78, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich schneide die Zwiebeln klein.', arabic: 'أقطع البصل إلى قطع صغيرة.' },
  { id: 79, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Zwiebeln sind scharf.', arabic: 'البصل حريف.' },
  { id: 80, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich mag keine Zwiebeln.', arabic: 'لا أحب البصل.' },
  { id: 81, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wo finde ich das Salz?', arabic: 'أين أجد الملح؟' },
  { id: 82, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche Salz und Pfeffer.', arabic: 'أحتاج ملحًا وفلفلًا.' },
  { id: 83, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Bitte gib mir den Pfeffer.', arabic: 'من فضلك أعطني الفلفل الأسود.' },
  { id: 84, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Essen braucht noch etwas Pfeffer.', arabic: 'الطعام يحتاج إلى قليل من الفلفل الأسود.' },
  { id: 85, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche Öl und Essig.', arabic: 'أحتاج زيتًا وخلًا.' },
  { id: 86, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wir brauchen etwas Öl zum Braten.', arabic: 'نحتاج إلى بعض الزيت للقلي.' },

  // 6. اللحوم والدجاج والسمك والبيض
  { id: 87, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Fleisch ist frisch.', arabic: 'اللحم طازج.' },
  { id: 88, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse kein Fleisch.', arabic: 'أنا لا آكل اللحم.' },
  { id: 89, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich kaufe Hühnerfleisch.', arabic: 'أشتري لحم دجاج.' },
  { id: 90, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse gern Hähnchen.', arabic: 'أحب أكل الدجاج.' },
  { id: 91, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Hähnchen ist noch roh.', arabic: 'الدجاجة لا تزال نيئة.' },
  { id: 92, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Fisch schmeckt gut.', arabic: 'السمك لذيذ.' },
  { id: 93, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich kaufe frische Eier.', arabic: 'أشتري بيضًا طازجًا.' },
  { id: 94, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brate ein Ei in der Pfanne.', arabic: 'أقلي بيضة في المقلاة.' },

  // 7. الخبز والألبان والجبن والعسل
  { id: 95, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche frisches Brot.', arabic: 'أحتاج خبزًا طازجًا.' },
  { id: 96, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Brot ist schon alt.', arabic: 'الخبز قديم بالفعل.' },
  { id: 97, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche Butter und Marmelade.', arabic: 'أحتاج زبدة ومربى.' },
  { id: 98, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Käse riecht stark.', arabic: 'الجبن رائحته قوية.' },
  { id: 99, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Wurst ist im Kühlschrank.', arabic: 'النقانق في الثلاجة.' },
  { id: 100, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Milch ist sauer geworden.', arabic: 'الحليب فسد.' },
  { id: 101, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse morgens nur Joghurt.', arabic: 'آكل صباحًا زبادي فقط.' },
  { id: 102, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Honig ist sehr süß.', arabic: 'العسل حلو جدًا.' },

  // 8. الأرز والمعكرونة والدقيق والحلوى والشوربة
  { id: 103, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche Reis und Nudeln.', arabic: 'أحتاج أرزًا ومعكرونة.' },
  { id: 104, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Reis ist fertig.', arabic: 'الأرز جاهز.' },
  { id: 105, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Nudeln kochen schon.', arabic: 'المعكرونة تُسلق بالفعل.' },
  { id: 106, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Zucker ist im Schrank.', arabic: 'السكر في الخزانة.' },
  { id: 107, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche Mehl für den Kuchen.', arabic: 'أحتاج طحينًا للكعكة.' },
  { id: 108, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wir brauchen Mehl, Eier und Milch.', arabic: 'نحتاج إلى دقيق وبيض وحليب.' },
  { id: 109, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich backe am Wochenende einen Apfelkuchen.', arabic: 'أخبز كعكة تفاح في عطلة نهاية الأسبوع.' },
  { id: 110, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Kuchen ist im Backofen.', arabic: 'الكعكة في الفرن.' },
  { id: 111, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Möchtest du noch etwas Nachtisch?', arabic: 'هل تريد المزيد من الحلوى؟' },
  { id: 112, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ja, ich möchte ein Stück Kuchen.', arabic: 'نعم، أريد قطعة من الكعك.' },
  { id: 113, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Kuchen schmeckt sehr gut.', arabic: 'الكعكة مذاقها لذيذ جدًا.' },
  { id: 114, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Schokolade ist meine Lieblingssüßigkeit.', arabic: 'الشوكولاتة هي الحلوى المفضلة لدي.' },
  { id: 115, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Suppe ist heiß.', arabic: 'الشوربة ساخنة.' },
  { id: 116, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich esse gern Suppe im Winter.', arabic: 'أحب الشوربة في الشتاء.' },

  // 9. الطبخ والمطبخ والأدوات وترتيب المائدة
  { id: 117, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich koche gerne zu Hause', arabic: 'أحب الطبخ في المنزل' },
  { id: 118, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wer kocht heute das Mittagessen?', arabic: 'من سيطبخ الغداء اليوم؟' },
  { id: 119, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Mein Vater kocht heute.', arabic: 'أبي سيطبخ اليوم.' },
  { id: 120, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich helfe ihm in der Küche.', arabic: 'أساعده في المطبخ.' },
  { id: 121, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Meine Mutter kocht heute Gemüsesuppe.', arabic: 'أمي تطبخ اليوم شوربة خضار.' },
  { id: 122, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Wasser kocht', arabic: 'الماء يغلي' },
  { id: 123, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Wasser im Topf kocht schon.', arabic: 'الماء في القدر يغلي بالفعل.' },
  { id: 124, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Zuerst wasche ich das Gemüse.', arabic: 'أغسل الخضروات أولًا.' },
  { id: 125, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich schneide das Gemüse', arabic: 'أنا أقطع الخضار' },
  { id: 126, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Danach schneide ich die Tomaten.', arabic: 'بعد ذلك أقطع الطماطم.' },
  { id: 127, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Bitte gib mir das Messer.', arabic: 'من فضلك أعطني السكين.' },
  { id: 128, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich brauche eine große Schüssel.', arabic: 'أحتاج إلى وعاء كبير.' },
  { id: 129, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wo ist der große Topf?', arabic: 'أين القدر الكبير؟' },
  { id: 130, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Pfanne steht auf dem Herd.', arabic: 'المقلاة موجودة على الموقد.' },
  { id: 131, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Den Ofen vorheizen', arabic: 'تسخين الفرن مسبقاً' },
  { id: 132, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Fleisch anbraten', arabic: 'تحمير اللحم' },
  { id: 133, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Suppe umrühren', arabic: 'تقليب الشوربة' },
  { id: 134, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Mit Salz würzen', arabic: 'التتبيل بالملح' },
  { id: 135, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Die Küche riecht nach frischem Brot.', arabic: 'رائحة المطبخ تفوح بالخبز الطازج.' },
  { id: 136, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Essen ist gleich fertig.', arabic: 'الطعام سيكون جاهزًا بعد قليل.' },
  { id: 137, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Essen ist fertig', arabic: 'الطعام جاهز' },
  { id: 138, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Den Tisch decken', arabic: 'إعداد وترتيب المائدة' },
  { id: 139, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Der Tisch ist schon gedeckt.', arabic: 'الطاولة مجهزة بالفعل.' },
  { id: 140, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Wir essen heute Abend zusammen.', arabic: 'سنتناول العشاء معًا اليوم.' },
  { id: 141, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Ich habe genug Lebensmittel.', arabic: 'لدي ما يكفي من الطعام.' },
  { id: 142, categoryId: 'cat-9', categoryNum: 9, categoryTitle: 'الطعام والطبخ (Kochen)', german: 'Das Geschirr abwaschen', arabic: 'غسل الأطباق' }
];

export default function SentencesFoodCooking() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalSentencesCount = restaurantAndFoodData.length;

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
  };

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredSentences = restaurantAndFoodData.filter(
    (item) =>
      !normalizedSearch ||
      item.german.toLowerCase().includes(normalizedSearch) ||
      item.arabic.includes(searchTerm.trim())
  );

  return (
    <div style={{ padding: '15px 10px 40px 10px', color: 'inherit', background: 'transparent', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: bold;
          margin-bottom: 8px;
          color: inherit;
        }
        .total-count-badge {
          text-align: center;
          font-size: 1.15rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #22c55e;
          direction: rtl;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 25px;
          align-items: center;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .vocab-card {
          position: relative;
          width: 100%;
          max-width: 500px;
          border: 2px solid currentColor;
          border-radius: 25px 8px;
          padding: 16px 18px 14px 18px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .item-number {
          position: absolute;
          top: -11px;
          left: 20px;
          min-width: 24px;
          height: 22px;
          padding: 0 5px;
          border-radius: 12px;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 2;
        }
        .audio-icon {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.15rem;
          z-index: 2;
          pointer-events: none;
        }
        .sentence-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 8px;
        }
        .german-sentence {
          font-size: 1.05rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          flex: 1 1 auto;
          word-break: break-word;
        }
        .arabic-sentence {
          font-size: 1.05rem;
          font-weight: bold;
          text-align: right;
          direction: rtl;
          flex: 1 1 auto;
          word-break: break-word;
        }
      `}</style>

      {/* عنوان الصفحة الرئيسي */}
      <h1 className="page-title">الطعام والطبخ (Kochen)</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* عرض الكروت */}
      <div className="cards-container">
        {filteredSentences.map((item) => (
          <div
            key={item.id}
            className="vocab-card"
            onClick={() => speakGerman(item.german)}
          >
            <div className="item-number">{item.id}</div>
            <div className="audio-icon">🔊</div>
            <div className="sentence-row">
              <div className="arabic-sentence">{item.arabic}</div>
              <div className="german-sentence">{renderColoredGermanWord(item.german)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}