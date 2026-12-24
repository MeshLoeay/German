import React, { useState, useEffect, useRef } from 'react';

const houseBatch1Data = [
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Haus',
    arabic: 'المنزل / البيت',
    sentences: [
      { german: 'Das Haus ist groß.', arabic: 'المنزل كبير.' },
      { german: 'Das Haus ist neu.', arabic: 'المنزل جديد.' },
      { german: 'Das Haus hat einen Garten.', arabic: 'المنزل له حديقة.' },
      { german: 'Das Haus liegt in einer ruhigen Straße.', arabic: 'المنزل يقع في شارع هادئ.' },
      { german: 'Wir wohnen in einem schönen Haus mit Balkon.', arabic: 'نسكن في منزل جميل له شرفة.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'die Wohnung',
    arabic: 'الشقة',
    sentences: [
      { german: 'Die Wohnung ist hell.', arabic: 'الشقة مضيئة.' },
      { german: 'Die Wohnung ist klein.', arabic: 'الشقة صغيرة.' },
      { german: 'Die Wohnung hat drei Zimmer.', arabic: 'الشقة بها ثلاث غرف.' },
      { german: 'Unsere Wohnung liegt im dritten Stock.', arabic: 'شقتنا تقع في الطابق الثالث.' },
      { german: 'Ich suche eine möblierte Wohnung in der Nähe.', arabic: 'أبحث عن شقة مفروشة هنا بالقرب.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Zimmer',
    arabic: 'الغرفة',
    sentences: [
      { german: 'Das Zimmer ist sauber.', arabic: 'الغرفة نظيفة.' },
      { german: 'Das Zimmer ist warm.', arabic: 'الغرفة دافئة.' },
      { german: 'Das Zimmer hat ein Fenster.', arabic: 'الغرفة بها نافذة.' },
      { german: 'Das Zimmer ist hell und sehr gemütlich.', arabic: 'الغرفة مضيئة ومريحة جدًا.' },
      { german: 'Am Morgen lüfte ich zuerst das Zimmer.', arabic: 'في الصباح أهوي الغرفة أولًا.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Schlafzimmer',
    arabic: 'غرفة النوم',
    sentences: [
      { german: 'Das Schlafzimmer ist ruhig.', arabic: 'غرفة النوم هادئة.' },
      { german: 'Das Bett steht im Schlafzimmer.', arabic: 'السرير يقف في غرفة النوم.' },
      { german: 'Das Schlafzimmer ist dunkel.', arabic: 'غرفة النوم مظلمة.' },
      { german: 'Im Schlafzimmer steht ein großes Doppelbett.', arabic: 'في غرفة النوم يوجد سرير مزدوج كبير.' },
      { german: 'Ich mache abends das Licht im Schlafzimmer aus.', arabic: 'أطفئ الضوء في غرفة النوم مساءً.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Wohnzimmer',
    arabic: 'غرفة المعيشة / الجلوس',
    sentences: [
      { german: 'Das Wohnzimmer ist gemütlich.', arabic: 'غرفة المعيشة مريحة.' },
      { german: 'Das Sofa steht im Wohnzimmer.', arabic: 'الأريكة تقف في غرفة المعيشة.' },
      { german: 'Das Wohnzimmer ist groß.', arabic: 'غرفة المعيشة واسعة.' },
      { german: 'Abends sitzen wir zusammen im Wohnzimmer.', arabic: 'في المساء نجلس معًا في غرفة المعيشة.' },
      { german: 'Im Wohnzimmer steht ein Fernseher an der Wand.', arabic: 'في غرفة المعيشة يوجد تلفزيون على الحائط.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Kinderzimmer',
    arabic: 'غرفة الأطفال',
    sentences: [
      { german: 'Das Kinderzimmer ist bunt.', arabic: 'غرفة الأطفال مبهجة الألوان.' },
      { german: 'Das Kinderzimmer ist klein.', arabic: 'غرفة الأطفال صغيرة.' },
      { german: 'Die Kinder spielen im Kinderzimmer.', arabic: 'الأطفال يلعبون في غرفة الأطفال.' },
      { german: 'Im Kinderzimmer liegen viele Bücher und Spielsachen.', arabic: 'في غرفة الأطفال توجد كتب وألعاب كثيرة.' },
      { german: 'Wir räumen jeden Abend das Kinderzimmer auf.', arabic: 'نرتب غرفة الأطفال كل مساء.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Arbeitszimmer',
    arabic: 'غرفة العمل / المكتب',
    sentences: [
      { german: 'Das Arbeitszimmer ist ruhig.', arabic: 'غرفة المكتب هادئة.' },
      { german: 'Der Schreibtisch steht im Arbeitszimmer.', arabic: 'المكتب يقف في غرفة العمل.' },
      { german: 'Das Arbeitszimmer ist hell.', arabic: 'غرفة المكتب مضيئة.' },
      { german: 'Ich arbeite jeden Tag ruhig im Arbeitszimmer.', arabic: 'أعمل كل يوم بهدوء في غرفة المكتب.' },
      { german: 'Im Arbeitszimmer stehen mein Computer und ein Regal.', arabic: 'في غرفة المكتب يوجد حاسوبي ورف.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Esszimmer',
    arabic: 'غرفة الطعام / السفرة',
    sentences: [
      { german: 'Das Esszimmer ist groß.', arabic: 'غرفة السفرة واسعة.' },
      { german: 'Der Esstisch steht im Esszimmer.', arabic: 'طاولة السفرة تقف في غرفة الطعام.' },
      { german: 'Das Esszimmer ist neben der Küche.', arabic: 'غرفة الطعام بجوار المطبخ.' },
      { german: 'Wir essen am Wochenende zusammen im Esszimmer.', arabic: 'نتناول الطعام معًا في عطلة نهاية الأسبوع في غرفة السفرة.' },
      { german: 'Im Esszimmer stehen sechs Stühle um den Tisch.', arabic: 'في غرفة السفرة تقف ستة كراسٍ حول الطاولة.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Gästezimmer',
    arabic: 'غرفة الضيوف',
    sentences: [
      { german: 'Das Gästezimmer ist sauber.', arabic: 'غرفة الضيوف نظيفة.' },
      { german: 'Das Gästezimmer ist frei.', arabic: 'غرفة الضيوف خالية.' },
      { german: 'Das Gästezimmer hat ein Bett.', arabic: 'غرفة الضيوف بها سرير.' },
      { german: 'Das Gästezimmer ist für unsere Freunde vorbereitet.', arabic: 'غرفة الضيوف مُعدّة لأصدقائنا.' },
      { german: 'Wenn Besuch kommt, schläft er im Gästezimmer.', arabic: 'عندما يأتي ضيوف ينامون في غرفة الضيوف.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'der Flur',
    arabic: 'الردهة / الممر',
    sentences: [
      { german: 'Der Flur ist lang.', arabic: 'الممر طويل.' },
      { german: 'Der Flur ist schmal.', arabic: 'الممر ضيق.' },
      { german: 'Der Flur hat eine Lampe.', arabic: 'الممر به مصباح.' },
      { german: 'Im Flur ziehen wir die Schuhe und Jacken aus.', arabic: 'في الممر نخلع الأحذية والجاكتات.' },
      { german: 'Der Router steht im Flur auf einem kleinen Tisch.', arabic: 'راوتر الإنترنت يقف في الممر على طاولة صغيرة.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'der Keller',
    arabic: 'القبو / البدروم',
    sentences: [
      { german: 'Der Keller ist kühl.', arabic: 'القبو بارد.' },
      { german: 'Der Keller ist dunkel.', arabic: 'القبو مظلم.' },
      { german: 'Das Werkzeug liegt im Keller.', arabic: 'الأدوات موجودة في القبو.' },
      { german: 'Alte Kisten und Fahrräder stehen im Keller.', arabic: 'الصناديق القديمة والدراجات موجودة في القبو.' },
      { german: 'Wir gehen über die Treppe hinunter in den Keller.', arabic: 'ننزل عبر الدرج إلى القبو.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'der Dachboden',
    arabic: 'العلية',
    sentences: [
      { german: 'Der Dachboden ist warm.', arabic: 'العلية دافئة.' },
      { german: 'Der Dachboden ist groß.', arabic: 'العلية واسعة.' },
      { german: 'Der Dachboden liegt ganz oben.', arabic: 'العلية تقع في الأعلى تمامًا.' },
      { german: 'Auf dem Dachboden bewahren wir alte Sachen auf.', arabic: 'في العلية نحفظ الأشياء القديمة.' },
      { german: 'Im Sommer ist es auf dem Dachboden oft heiß.', arabic: 'في الصيف يكون الجو في العلية حارًا غالبًا.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'der Balkon',
    arabic: 'الشرفة / البلكونة',
    sentences: [
      { german: 'Der Balkon ist sonnig.', arabic: 'الشرفة مشمسة.' },
      { german: 'Der Balkon ist klein.', arabic: 'الشرفة صغيرة.' },
      { german: 'Der Balkon hat einen Stuhl.', arabic: 'الشرفة بها كرسي.' },
      { german: 'Auf dem Balkon trinke ich morgens gern Kaffee.', arabic: 'في الشرفة أحب شرب القهوة صباحًا.' },
      { german: 'Auf dem Balkon stehen viele Blumentöpfe in der Sonne.', arabic: 'في الشرفة تقف أصص زرع كثيرة في الشمس.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'die Terrasse',
    arabic: 'التراس / الفناء',
    sentences: [
      { german: 'Die Terrasse ist groß.', arabic: 'التراس كبير.' },
      { german: 'Die Terrasse ist schön.', arabic: 'التراس جميل.' },
      { german: 'Wir sitzen auf der Terrasse.', arabic: 'نجلس على التراس.' },
      { german: 'Die Terrasse ist ideal für den Sommer und Grillen.', arabic: 'التراس مثالي لفصل الصيف والشواء.' },
      { german: 'Auf der Terrasse stehen ein Tisch und vier Stühle.', arabic: 'على التراس توجد طاولة وأربعة كراسٍ.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Gäste-WC',
    arabic: 'حمام الضيوف الصغير',
    sentences: [
      { german: 'Das Gäste-WC ist klein.', arabic: 'حمام الضيوف الصغير.' },
      { german: 'Das Gäste-WC ist sauber.', arabic: 'حمام الضيوف نظيف.' },
      { german: 'Das Gäste-WC ist hier.', arabic: 'حمام الضيوف هنا.' },
      { german: 'Das Gäste-WC liegt gleich neben dem Flur.', arabic: 'حمام الضيوف يقع بجوار الممر مباشرة.' },
      { german: 'Für unsere Gäste gibt es ein eigenes Gäste-WC.', arabic: 'لضيوفنا يوجد حمام صغير خاص بهم.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'der Waschkeller',
    arabic: 'غرفة الغسيل المشتركة / في البدروم',
    sentences: [
      { german: 'Der Waschkeller ist unten.', arabic: 'غرفة الغسيل في الأسفل.' },
      { german: 'Der Waschkeller ist sauber.', arabic: 'غرفة الغسيل نظيفة.' },
      { german: 'Die Waschmaschine steht dort.', arabic: 'الغسالة تقف هناك.' },
      { german: 'Die Waschmaschine und der Trockner stehen im Waschkeller.', arabic: 'الغسالة والنشافة موجودتان في غرفة الغسيل بالبدروم.' },
      { german: 'Am Samstag bringe ich die Wäsche in den Waschkeller.', arabic: 'يوم السبت آخذ الغسيل إلى غرفة الغسيل.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'die Speisekammer',
    arabic: 'المخزن (للمؤن)',
    sentences: [
      { german: 'Die Speisekammer ist kühl.', arabic: 'المخزن بارد.' },
      { german: 'Die Speisekammer ist klein.', arabic: 'المخزن صغير.' },
      { german: 'Die Speisekammer ist voll.', arabic: 'المخزن ممتلئ.' },
      { german: 'In der Speisekammer lagern wir Lebensmittel und Vorräte.', arabic: 'في المخزن نخزّن المواد الغذائية والمؤن.' },
      { german: 'Die Speisekammer liegt direkt neben der Küche.', arabic: 'المخزن يقع بجوار المطبخ مباشرة.' }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'der Abstellraum',
    arabic: 'غرفة التخزين',
    sentences: [
      { german: 'Der Abstellraum ist praktisch.', arabic: 'غرفة التخزين عملية.' },
      { german: 'Der Abstellraum ist klein.', arabic: 'غرفة التخزين صغيرة.' },
      { german: 'Der Staubsauger steht dort.', arabic: 'المكنسة الكهربائية تقف هناك.' },
      { german: 'Der Staubsauger und der Eimer stehen im Abstellraum.', arabic: 'المكنسة الكهربائية والدلو موجودان في غرفة التخزين.' },
      { german: 'Im Abstellraum haben wir Platz für Putzmittel.', arabic: 'في غرفة التخزين لدينا مساحة لأدوات التنظيف.' }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'der Eingang',
    arabic: 'المدخل',
    sentences: [
      { german: 'Der Eingang ist breit.', arabic: 'المدخل واسع.' },
      { german: 'Der Eingang ist hell.', arabic: 'المدخل مضاء.' },
      { german: 'Der Eingang ist links.', arabic: 'المدخل على اليسار.' },
      { german: 'Der Eingang zum Haus ist abends gut beleuchtet.', arabic: 'مدخل المنزل مضاء جيدًا في المساء.' },
      { german: 'Am Eingang steht ein Briefkasten und eine Klingel.', arabic: 'عند المدخل يوجد صندوق بريد وجرس.' }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: 'غرف ومرافق وأقسام المنزل',
    german: 'das Dach',
    arabic: 'السطح',
    sentences: [
      { german: 'Das Dach ist neu.', arabic: 'السطح جديد.' },
      { german: 'Das Dach ist rot.', arabic: 'السطح أحمر.' },
      { german: 'Das Dach ist dicht.', arabic: 'السطح محكم لا يسرّب الماء.' },
      { german: 'Das Dach des Hauses wurde letztes Jahr repariert.', arabic: 'تم إصلاح سطح المنزل العام الماضي.' },
      { german: 'Bei Regen hören wir das Wasser auf dem Dach.', arabic: 'عند المطر نسمع صوت الماء على السطح.' }
    ]
  },
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'die Garage',
    arabic: 'المرآب / الكراج',
    sentences: [
      { german: 'Die Garage ist groß.', arabic: 'الكراج كبير.' },
      { german: 'Die Garage ist zu.', arabic: 'الكراج مغلق.' },
      { german: 'Das Auto steht dort.', arabic: 'السيارة تقف هناك.' },
      { german: 'Mein Auto parkt jeden Abend sicher in der Garage.', arabic: 'سيارتي تركن كل مساء بأمان في الكراج.' },
      { german: 'In der Garage liegt auch unser Werkzeug.', arabic: 'في الكراج توجد أيضًا أدواتنا.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'das Auto',
    arabic: 'السيارة',
    sentences: [
      { german: 'Das Auto ist sauber.', arabic: 'السيارة نظيفة.' },
      { german: 'Das Auto ist blau.', arabic: 'السيارة زرقاء.' },
      { german: 'Das Auto steht draußen.', arabic: 'السيارة تقف في الخارج.' },
      { german: 'Das Auto steht vor der Haustür auf dem Parkplatz.', arabic: 'السيارة تقف أمام باب المنزل في الموقف.' },
      { german: 'Morgens fahre ich mit dem Auto zur Arbeit.', arabic: 'في الصباح أذهب بالسيارة إلى العمل.' }
    ]
  },
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'der Stellplatz',
    arabic: 'موقف / باكة السيارات',
    sentences: [
      { german: 'Der Stellplatz ist frei.', arabic: 'موقف السيارات فارغ.' },
      { german: 'Der Stellplatz ist nah.', arabic: 'موقف السيارات قريب.' },
      { german: 'Der Stellplatz gehört uns.', arabic: 'موقف السيارات يخصنا.' },
      { german: 'Zur Wohnung gehört ein eigener Stellplatz im Hof.', arabic: 'يوجد موقف سيارات خاص تابع للشقة في الفناء.' },
      { german: 'Ich parke meinen Wagen immer auf meinem Stellplatz.', arabic: 'أركن سيارتي دائمًا في موقفي الخاص.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'der Parkplatz',
    arabic: 'موقف السيارات العام / الخاص',
    sentences: [
      { german: 'Der Parkplatz ist voll.', arabic: 'موقف السيارات ممتلئ.' },
      { german: 'Der Parkplatz ist groß.', arabic: 'موقف السيارات كبير.' },
      { german: 'Hier gibt es Platz.', arabic: 'يوجد هنا مكان.' },
      { german: 'Hier gibt es einen freien Parkplatz vor dem Haus.', arabic: 'يوجد هنا موقف سيارات فارغ أمام المنزل.' },
      { german: 'Wir suchen einen Parkplatz in der Nähe vom Zentrum.', arabic: 'نبحث عن موقف سيارات بالقرب من المركز.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'das Garagentor',
    arabic: 'بوابة / باب الكراج',
    sentences: [
      { german: 'Das Garagentor ist schwer.', arabic: 'بوابة الكراج ثقيلة.' },
      { german: 'Das Garagentor ist offen.', arabic: 'بوابة الكراج مفتوحة.' },
      { german: 'Das Garagentor funktioniert.', arabic: 'بوابة الكراج تعمل.' },
      { german: 'Ich öffne das Garagentor mit der Fernbedienung.', arabic: 'أفتح بوابة الكراج بجهاز التحكم عن بُعد.' },
      { german: 'Bitte schließe das Garagentor nach dem Ausfahren.', arabic: 'من فضلك أغلق بوابة الكراج بعد الخروج.' }
    ]
  },
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'die Einfahrt',
    arabic: 'مدخل / مدق السيارات',
    sentences: [
      { german: 'Die Einfahrt ist frei.', arabic: 'مدخل السيارات خالٍ.' },
      { german: 'Die Einfahrt ist eng.', arabic: 'مدخل السيارات ضيق.' },
      { german: 'Die Einfahrt ist sauber.', arabic: 'مدخل السيارات نظيف.' },
      { german: 'Bitte blockieren Sie nicht die Einfahrt zum Hof.', arabic: 'من فضلك لا تسد مدخل السيارات المؤدي إلى الفناء.' },
      { german: 'Wir fahren langsam durch die Einfahrt in den Garten.', arabic: 'ندخل ببطء عبر مدخل السيارات إلى الحديقة.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'das Fahrrad',
    arabic: 'الدراجة الهوائية / العجلة',
    sentences: [
      { german: 'Das Fahrrad ist neu.', arabic: 'الدراجة الهوائية جديدة.' },
      { german: 'Das Fahrrad ist schnell.', arabic: 'الدراجة الهوائية سريعة.' },
      { german: 'Das Fahrrad steht dort.', arabic: 'الدراجة تقف هناك.' },
      { german: 'Ich fahre bei gutem Wetter mit dem Fahrrad zur Arbeit.', arabic: 'أذهب إلى العمل بالدراجة الهوائية عندما يكون الطقس جيدًا.' },
      { german: 'Unser Fahrrad steht im Keller oder im Hof.', arabic: 'دراجتنا تقف في القبو أو في الفناء.' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'das E-Bike',
    arabic: 'الدراجة الكهربائية',
    sentences: [
      { german: 'Das E-Bike ist modern.', arabic: 'الدراجة الكهربائية عصرية.' },
      { german: 'Der Akku ist voll.', arabic: 'البطارية ممتلئة.' },
      { german: 'Das E-Bike fährt gut.', arabic: 'الدراجة الكهربائية تسير جيدًا.' },
      { german: 'Mit dem E-Bike schaffe ich lange Wege ganz leicht.', arabic: 'بالدراجة الكهربائية أقطع المسافات الطويلة بسهولة تامة.' },
      { german: 'Ich lade das E-Bike jeden Abend in der Garage auf.', arabic: 'أشحن الدراجة الكهربائية كل مساء في الكراج.' }
    ]
  },
  {
    id: 29,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'das Motorrad',
    arabic: 'الدراجة النارية',
    sentences: [
      { german: 'Das Motorrad ist laut.', arabic: 'الدراجة النارية عالية الصوت.' },
      { german: 'Das Motorrad ist schwarz.', arabic: 'الدراجة النارية سوداء.' },
      { german: 'Das Motorrad steht hier.', arabic: 'الدراجة النارية تقف هنا.' },
      { german: 'Sein Motorrad steht abgedeckt im Hof neben dem Haus.', arabic: 'دراجته النارية تقف مغطاة في الفناء بجوار المنزل.' },
      { german: 'Am Wochenende macht er eine Tour mit dem Motorrad.', arabic: 'في عطلة نهاية الأسبوع يقوم بجولة بالدراجة النارية.' }
    ]
  },
  {
    id: 30,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'der E-Scooter',
    arabic: 'السكوتر الكهربائي',
    sentences: [
      { german: 'Der E-Scooter ist leicht.', arabic: 'السكوتر الكهربائي خفيف.' },
      { german: 'Der E-Scooter ist praktisch.', arabic: 'السكوتر الكهربائي عملي.' },
      { german: 'Der E-Scooter steht im Flur.', arabic: 'السكوتر الكهربائي يقف في الممر.' },
      { german: 'Der E-Scooter ist sehr praktisch für kurze Wege in der Stadt.', arabic: 'السكوتر الكهربائي عملي جدًا للمسافات القصيرة داخل المدينة.' },
      { german: 'Ich stelle den E-Scooter nach der Fahrt in den Flur.', arabic: 'أضع السكوتر الكهربائي في الممر بعد المشوار.' }
    ]
  },
  {
    id: 31,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'die Autoreifen',
    arabic: 'إطارات / كوتشات السيارة',
    sentences: [
      { german: 'Die Reifen sind neu.', arabic: 'الإطارات جديدة.' },
      { german: 'Die Reifen sind gut.', arabic: 'الإطارات جيدة.' },
      { german: 'Die Reifen liegen hier.', arabic: 'الإطارات موجودة هنا.' },
      { german: 'Im Winter brauchen wir gute Winterreifen für das Auto.', arabic: 'في الشتاء نحتاج إطارات شتوية جيدة للسيارة.' },
      { german: 'Wir wechseln die Autoreifen zweimal im Jahr im Keller.', arabic: 'نغيّر إطارات السيارة مرتين في السنة في القبو.' }
    ]
  },
  {
    id: 32,
    categoryNum: 2,
    categoryTitle: 'الكراج والمرآب والسيارة',
    german: 'das Autoladegerät',
    arabic: 'شاحن السيارة الكهربائية',
    sentences: [
      { german: 'Das Ladegerät hängt dort.', arabic: 'الشاحن معلّق هناك.' },
      { german: 'Das Ladegerät funktioniert.', arabic: 'الشاحن يعمل.' },
      { german: 'Das Kabel ist lang.', arabic: 'الكابل طويل.' },
      { german: 'Das Autoladegerät hängt an der Wand in der Garage.', arabic: 'شاحن السيارة معلّق على الحائط في الكراج.' },
      { german: 'Nach der Fahrt schließe ich das Autoladegerät sofort an.', arabic: 'بعد المشوار أوصّل شاحن السيارة فورًا.' }
    ]
  },
  {
    id: 33,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Tür',
    arabic: 'الباب',
    sentences: [
      { german: 'Die Tür ist offen.', arabic: 'الباب مفتوح.' },
      { german: 'Die Tür ist zu.', arabic: 'الباب مغلق.' },
      { german: 'Die Tür ist aus Holz.', arabic: 'الباب مصنوع من الخشب.' },
      { german: 'Bitte mach die Tür leise zu.', arabic: 'من فضلك أغلق الباب بهدوء.' },
      { german: 'Jemand klopft gerade an die Tür.', arabic: 'شخص ما يطرق الباب الآن.' }
    ]
  },
  {
    id: 34,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Haustür',
    arabic: 'باب المنزل الرئيسي',
    sentences: [
      { german: 'Die Haustür ist stabil.', arabic: 'باب المنزل الرئيسي متين.' },
      { german: 'Die Haustür ist zu.', arabic: 'باب المنزل الرئيسي مغلق.' },
      { german: 'Ich habe den Schlüssel.', arabic: 'معي المفتاح.' },
      { german: 'Die Haustür ist abends immer gut abgeschlossen.', arabic: 'باب المنزل الرئيسي مغلق بإحكام بالمفتاح مساءً دائمًا.' },
      { german: 'Wenn wir das Haus verlassen, schließen wir die Haustür ab.', arabic: 'عندما نغادر المنزل نقفل الباب الرئيسي بالمفتاح.' }
    ]
  },
  {
    id: 35,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'das Tor',
    arabic: 'البوابة الكبيرة',
    sentences: [
      { german: 'Das Tor ist groß.', arabic: 'البوابة كبيرة.' },
      { german: 'Das Tor ist offen.', arabic: 'البوابة مفتوحة.' },
      { german: 'Das Tor ist aus Metall.', arabic: 'البوابة مصنوعة من المعدن.' },
      { german: 'Das Tor zum Hof steht morgens oft offen.', arabic: 'البوابة المؤدية إلى الفناء تكون مفتوحة غالبًا في الصباح.' },
      { german: 'Am Abend machen wir das große Tor wieder zu.', arabic: 'في المساء نغلق البوابة الكبيرة مرة أخرى.' }
    ]
  },
  {
    id: 36,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'das Fenster',
    arabic: 'النافذة / الشباك',
    sentences: [
      { german: 'Das Fenster ist offen.', arabic: 'النافذة مفتوحة.' },
      { german: 'Das Fenster ist sauber.', arabic: 'النافذة نظيفة.' },
      { german: 'Das Fenster ist groß.', arabic: 'النافذة كبيرة.' },
      { german: 'Ich öffne morgens das Fenster für frische Luft.', arabic: 'أفتح النافذة صباحًا من أجل الهواء النقي.' },
      { german: 'Durch das Fenster scheint viel Sonne ins Zimmer.', arabic: 'من خلال النافذة تدخل شمس كثيرة إلى الغرفة.' }
    ]
  },
  {
    id: 37,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Wand',
    arabic: 'الجدار الداخلي / الحائط',
    sentences: [
      { german: 'Die Wand ist weiß.', arabic: 'الحائط أبيض.' },
      { german: 'Die Wand ist glatt.', arabic: 'الحائط أملس.' },
      { german: 'Ein Bild hängt dort.', arabic: 'لوحة معلّقة هناك.' },
      { german: 'An der Wand im Wohnzimmer hängt ein schönes Bild.', arabic: 'على الحائط في غرفة المعيشة معلّقة لوحة جميلة.' },
      { german: 'Wir streichen die Wand in einer hellen Farbe.', arabic: 'ندهن الحائط بلون فاتح.' }
    ]
  },
  {
    id: 38,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Mauer',
    arabic: 'الجدار الخارجي / السور',
    sentences: [
      { german: 'Die Mauer ist hoch.', arabic: 'السور مرتفع.' },
      { german: 'Die Mauer ist alt.', arabic: 'السور قديم.' },
      { german: 'Die Mauer ist aus Stein.', arabic: 'السور مصنوع من الحجر.' },
      { german: 'Die Mauer um das Grundstück schützt unseren Garten.', arabic: 'السور المحيط بالقطعة يحمي حديقتنا.' },
      { german: 'Neben der alten Mauer wachsen grüne Pflanzen.', arabic: 'بجوار السور القديم تنمو نباتات خضراء.' }
    ]
  },
  {
    id: 39,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'der Boden',
    arabic: 'الأرضية',
    sentences: [
      { german: 'Der Boden ist sauber.', arabic: 'الأرضية نظيفة.' },
      { german: 'Der Boden ist trocken.', arabic: 'الأرضية جافة.' },
      { german: 'Ich wische den Boden.', arabic: 'أمسح الأرضية.' },
      { german: 'Der Boden in der Küche ist frisch geputzt.', arabic: 'أرضية المطبخ منظفة حديثًا.' },
      { german: 'Bitte lauf nicht über den nassen Boden.', arabic: 'من فضلك لا تمشِ فوق الأرضية المبللة.' }
    ]
  },
  {
    id: 40,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'der Fußboden',
    arabic: 'أرضية الغرفة',
    sentences: [
      { german: 'Der Fußboden ist warm.', arabic: 'أرضية الغرفة دافئة.' },
      { german: 'Der Fußboden ist aus Holz.', arabic: 'أرضية الغرفة من الخشب.' },
      { german: 'Der Fußboden glänzt.', arabic: 'أرضية الغرفة تلمع.' },
      { german: 'Der Fußboden im Zimmer ist aus hellem Holz.', arabic: 'أرضية الغرفة مصنوعة من خشب فاتح.' },
      { german: 'Wir legen einen weichen Teppich auf den Fußboden.', arabic: 'نضع سجادة ناعمة على أرضية الغرفة.' }
    ]
  },
  {
    id: 41,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Fliese',
    arabic: 'البلاطة',
    sentences: [
      { german: 'Die Fliese ist weiß.', arabic: 'البلاطة بيضاء.' },
      { german: 'Die Fliese ist glatt.', arabic: 'البلاطة ملساء.' },
      { german: 'Die Fliesen sind neu.', arabic: 'البلاط جديد.' },
      { german: 'Im Badezimmer sind helle Fliesen an der Wand.', arabic: 'في الحمام يوجد بلاط فاتح على الحائط.' },
      { german: 'Wir putzen die Fliesen in der Küche jede Woche.', arabic: 'ننظف بلاط المطبخ كل أسبوع.' }
    ]
  },
  {
    id: 42,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'das Parkett',
    arabic: 'الباركيه',
    sentences: [
      { german: 'Das Parkett ist schön.', arabic: 'الباركيه جميل.' },
      { german: 'Das Parkett ist neu.', arabic: 'الباركيه جديد.' },
      { german: 'Das Parkett glänzt.', arabic: 'الباركيه يلمع.' },
      { german: 'Das Parkett im Wohnzimmer macht den Raum warm.', arabic: 'الباركيه في غرفة المعيشة يجعل الغرفة دافئة.' },
      { german: 'Wir pflegen das Parkett mit einem speziellen Mittel.', arabic: 'نعتني بالباركيه بمستحضر مخصص.' }
    ]
  },
  {
    id: 43,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Decke',
    arabic: 'السقف / الغطاء / البطانية',
    sentences: [
      { german: 'Die Decke ist weiß.', arabic: 'السقف أبيض.' },
      { german: 'Die Decke ist warm.', arabic: 'البطانية دافئة.' },
      { german: 'Die Lampe hängt dort.', arabic: 'المصباح معلّق هناك.' },
      { german: 'An der Decke im Zimmer hängt eine moderne Lampe.', arabic: 'في سقف الغرفة يتدلى مصباح عصري.' },
      { german: 'Im Winter nehme ich eine warme Decke zum Schlafen.', arabic: 'في الشتاء آخذ بطانية دافئة للنوم.' }
    ]
  },
  {
    id: 44,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Treppe',
    arabic: 'الدرج / السلم',
    sentences: [
      { german: 'Die Treppe ist breit.', arabic: 'الدرج واسع.' },
      { german: 'Die Treppe ist sauber.', arabic: 'الدرج نظيف.' },
      { german: 'Wir gehen hoch.', arabic: 'نصعد للأعلى.' },
      { german: 'Wir gehen langsam die Treppe in den ersten Stock hinauf.', arabic: 'نصعد ببطء الدرج إلى الطابق الأول.' },
      { german: 'Bitte pass auf der Treppe gut auf.', arabic: 'من فضلك انتبه جيدًا على الدرج.' }
    ]
  },
  {
    id: 45,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'der Aufzug',
    arabic: 'المصعد',
    sentences: [
      { german: 'Der Aufzug kommt.', arabic: 'المصعد قادم.' },
      { german: 'Der Aufzug ist groß.', arabic: 'المصعد كبير.' },
      { german: 'Der Aufzug funktioniert.', arabic: 'المصعد يعمل.' },
      { german: 'Der Aufzug fährt in den vierten Stock hinauf.', arabic: 'المصعد يصعد إلى الطابق الرابع.' },
      { german: 'Mit dem Aufzug erreichen wir die Wohnung ganz bequem.', arabic: 'بالمصعد نصل إلى الشقة بكل راحة.' }
    ]
  },
  {
    id: 46,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Schwelle',
    arabic: 'عتبة الباب',
    sentences: [
      { german: 'Die Schwelle ist flach.', arabic: 'عتبة الباب منخفضة.' },
      { german: 'Die Schwelle ist sauber.', arabic: 'عتبة الباب نظيفة.' },
      { german: 'Vorsicht hier.', arabic: 'احذر هنا.' },
      { german: 'Bitte pass beim Reingehen auf die Schwelle auf.', arabic: 'من فضلك انتبه لعتبة الباب عند الدخول.' },
      { german: 'Die Schwelle verbindet den Flur mit dem Zimmer.', arabic: 'عتبة الباب تصل بين الممر والغرفة.' }
    ]
  },
  {
    id: 47,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Dachrinne',
    arabic: 'مزراب تصريف مياه الأمطار بالسقف',
    sentences: [
      { german: 'Die Dachrinne ist lang.', arabic: 'مزراب السقف طويل.' },
      { german: 'Die Dachrinne ist sauber.', arabic: 'مزراب السقف نظيف.' },
      { german: 'Das Wasser fließt ab.', arabic: 'الماء يُصرّف.' },
      { german: 'Im Herbst reinigen wir die Dachrinne von Laub.', arabic: 'في الخريف ننظف مزراب السقف من الأوراق المتساقطة.' },
      { german: 'Die Dachrinne leitet das Regenwasser vom Dach ab.', arabic: 'مزراب السقف يصرّف مياه المطر بعيدًا عن السقف.' }
    ]
  },
  {
    id: 48,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Fensterbank',
    arabic: 'حافة الشباك',
    sentences: [
      { german: 'Die Fensterbank ist breit.', arabic: 'حافة الشباك عريضة.' },
      { german: 'Die Fensterbank ist weiß.', arabic: 'حافة الشباك بيضاء.' },
      { german: 'Pflanzen stehen dort.', arabic: 'نباتات تقف هناك.' },
      { german: 'Auf der Fensterbank stehen kleine grüne Pflanzen.', arabic: 'على حافة الشباك تقف نباتات خضراء صغيرة.' },
      { german: 'Ich wische die Fensterbank regelmäßig mit einem Lappen ab.', arabic: 'أمسح حافة الشباك بانتظام بقطعة قماش.' }
    ]
  },
  {
    id: 49,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'der Türgriff',
    arabic: 'مقبض الباب',
    sentences: [
      { german: 'Der Türgriff ist neu.', arabic: 'مقبض الباب جديد.' },
      { german: 'Der Türgriff ist fest.', arabic: 'مقبض الباب ثابت.' },
      { german: 'Der Türgriff glänzt.', arabic: 'مقبض الباب يلمع.' },
      { german: 'Der Türgriff an der Haustür ist aus Metall.', arabic: 'مقبض الباب الرئيسي مصنوع من المعدن.' },
      { german: 'Ich drücke den Türgriff nach unten und öffne die Tür.', arabic: 'أضغط مقبض الباب للأسفل وأفتح الباب.' }
    ]
  },
  {
    id: 50,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Tapete',
    arabic: 'ورق الحائط',
    sentences: [
      { german: 'Die Tapete ist neu.', arabic: 'ورق الحائط جديد.' },
      { german: 'Die Tapete ist hell.', arabic: 'ورق الحائط فاتح.' },
      { german: 'Die Tapete gefällt mir.', arabic: 'ورق الحائط يعجبني.' },
      { german: 'Die neue Tapete im Schlafzimmer ist sehr freundlich.', arabic: 'ورق الحائط الجديد في غرفة النوم مريح جدًا.' },
      { german: 'Beim Renovieren kleben wir eine helle Tapete an die Wand.', arabic: 'أثناء التجديد نلصق ورق حائط فاتحًا على الحائط.' }
    ]
  }
,
{
    id: 51,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'die Farbe',
    arabic: 'الدهان / اللون',
    sentences: [
      { german: 'Die Farbe ist hell.', arabic: 'اللون فاتح.' },
      { german: 'Die Farbe ist schön.', arabic: 'الدهان جميل.' },
      { german: 'Mir gefällt die Farbe.', arabic: 'اللون يعجبني.' },
      { german: 'Welche Farbe hat die Wand im Zimmer?', arabic: 'ما لون الحائط في الغرفة؟' },
      { german: 'Wir wählen eine freundliche Farbe für das Wohnzimmer.', arabic: 'نختار لونًا مريحًا لغرفة المعيشة.' }
    ]
  },
  {
    id: 52,
    categoryNum: 3,
    categoryTitle: 'هيكل البناء ومكونات الغرف',
    german: 'der Pinsel',
    arabic: 'الفرشاة',
    sentences: [
      { german: 'Der Pinsel ist neu.', arabic: 'الفرشاة جديدة.' },
      { german: 'Der Pinsel ist sauber.', arabic: 'الفرشاة نظيفة.' },
      { german: 'Der Pinsel liegt hier.', arabic: 'الفرشاة موجودة هنا.' },
      { german: 'Mit dem Pinsel streichen wir die Tür und den Rahmen.', arabic: 'بالفرشاة ندهن الباب والإطار.' },
      { german: 'Nach der Arbeit wasche ich den Pinsel gründlich aus.', arabic: 'بعد العمل أغسل الفرشاة جيدًا.' }
    ]
  },
  {
    id: 53,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'die Küche',
    arabic: 'المطبخ',
    sentences: [
      { german: 'Die Küche ist groß.', arabic: 'المطبخ كبير.' },
      { german: 'Die Küche ist sauber.', arabic: 'المطبخ نظيف.' },
      { german: 'Ich koche in der Küche.', arabic: 'أطبخ في المطبخ.' },
      { german: 'Die Küche ist modern und praktisch eingerichtet.', arabic: 'المطبخ مجهز بشكل عصري وعملي.' },
      { german: 'Morgens frühstücken wir oft zusammen in der Küche.', arabic: 'في الصباح نفطر معًا غالبًا في المطبخ.' }
    ]
  },
  {
    id: 54,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Kühlschrank',
    arabic: 'الثلاجة',
    sentences: [
      { german: 'Der Kühlschrank ist voll.', arabic: 'الثلاجة ممتلئة.' },
      { german: 'Der Kühlschrank ist kalt.', arabic: 'الثلاجة باردة.' },
      { german: 'Die Milch steht dort.', arabic: 'الحليب يقف هناك.' },
      { german: 'Die Milch und das Gemüse stehen im Kühlschrank.', arabic: 'الحليب والخضروات موجودان في الثلاجة.' },
      { german: 'Bitte mach die Tür vom Kühlschrank richtig zu.', arabic: 'من فضلك أغلق باب الثلاجة بإحكام.' }
    ]
  },
  {
    id: 55,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Gefrierschrank',
    arabic: 'الفريزر / المجمد',
    sentences: [
      { german: 'Der Gefrierschrank ist kalt.', arabic: 'الفريزر بارد.' },
      { german: 'Das Eis liegt dort.', arabic: 'الآيس كريم موجود هناك.' },
      { german: 'Der Gefrierschrank ist groß.', arabic: 'الفريزر كبير.' },
      { german: 'Das Eis liegt gut gekühlt im Gefrierschrank.', arabic: 'الآيس كريم محفوظ مبردًا جيدًا في الفريزر.' },
      { german: 'Im Gefrierschrank bewahren wir auch gefrorenes Gemüse auf.', arabic: 'في الفريزر نحفظ أيضًا الخضروات المجمدة.' }
    ]
  },
  {
    id: 56,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Herd',
    arabic: 'الموقد / البوتاجاز',
    sentences: [
      { german: 'Der Herd ist heiß.', arabic: 'الموقد ساخن.' },
      { german: 'Der Herd ist sauber.', arabic: 'الموقد نظيف.' },
      { german: 'Der Topf steht dort.', arabic: 'القدر يقف هناك.' },
      { german: 'Der Topf mit der Suppe steht auf dem Herd.', arabic: 'القدر الذي به الشوربة موضوع على الموقد.' },
      { german: 'Nach dem Kochen schalte ich den Herd sofort aus.', arabic: 'بعد الطبخ أطفئ الموقد فورًا.' }
    ]
  },
  {
    id: 57,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Ofen',
    arabic: 'الفرن',
    sentences: [
      { german: 'Der Ofen ist heiß.', arabic: 'الفرن ساخن.' },
      { german: 'Der Ofen ist groß.', arabic: 'الفرن كبير.' },
      { german: 'Wir backen Brot.', arabic: 'نخبز الخبز.' },
      { german: 'Wir backen heute frisches Brot im Ofen.', arabic: 'نخبز اليوم خبزًا طازجًا في الفرن.' },
      { german: 'Der Kuchen ist in zwanzig Minuten im Ofen fertig.', arabic: 'الكيك يكون جاهزًا في الفرن خلال عشرين دقيقة.' }
    ]
  },
  {
    id: 58,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Backofen',
    arabic: 'الفرن المنزلي',
    sentences: [
      { german: 'Der Backofen ist an.', arabic: 'الفرن يعمل.' },
      { german: 'Der Backofen ist sauber.', arabic: 'الفرن نظيف.' },
      { german: 'Der Backofen ist warm.', arabic: 'الفرن دافئ.' },
      { german: 'Der Backofen ist schon auf zweihundert Grad vorgeheizt.', arabic: 'الفرن مسخّن مسبقًا بالفعل على مئتي درجة.' },
      { german: 'Wir schieben die Pizza vorsichtig in den Backofen.', arabic: 'ندخل البيتزا بحذر إلى الفرن.' }
    ]
  },
  {
    id: 59,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'die Mikrowelle',
    arabic: 'الميكروويف',
    sentences: [
      { german: 'Die Mikrowelle ist schnell.', arabic: 'الميكروويف سريع.' },
      { german: 'Die Mikrowelle ist klein.', arabic: 'الميكروويف صغير.' },
      { german: 'Das Essen ist warm.', arabic: 'الطعام دافئ.' },
      { german: 'Ich mache das Essen in einer Minute in der Mikrowelle warm.', arabic: 'أسخّن الطعام في الميكروويف خلال دقيقة واحدة.' },
      { german: 'Die Mikrowelle steht in der Küche über dem Tisch.', arabic: 'الميكروويف يقف في المطبخ فوق الطاولة.' }
    ]
  },
  {
    id: 60,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'die Spülmaschine',
    arabic: 'غسالة الأطباق',
    sentences: [
      { german: 'Die Spülmaschine läuft.', arabic: 'غسالة الأطباق تعمل.' },
      { german: 'Die Spülmaschine ist leise.', arabic: 'غسالة الأطباق هادئة.' },
      { german: 'Die Teller sind sauber.', arabic: 'الأطباق نظيفة.' },
      { german: 'Die Spülmaschine läuft gerade nach dem Abendessen.', arabic: 'غسالة الأطباق تعمل الآن بعد العشاء.' },
      { german: 'Ich räume morgens die sauberen Gläser aus der Spülmaschine.', arabic: 'أفرّغ الأكواب النظيفة من غسالة الأطباق في الصباح.' }
    ]
  },
  {
    id: 61,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'die Dunstabzugshaube',
    arabic: 'شفاط المطبخ',
    sentences: [
      { german: 'Die Haube ist an.', arabic: 'الشفاط يعمل.' },
      { german: 'Die Haube ist sauber.', arabic: 'الشفاط نظيف.' },
      { german: 'Sie hängt dort.', arabic: 'هو معلّق هناك.' },
      { german: 'Beim Kochen schalte ich die Dunstabzugshaube ein.', arabic: 'أثناء الطبخ أشغّل شفاط المطبخ.' },
      { german: 'Die Dunstabzugshaube hängt direkt über dem Herd.', arabic: 'شفاط المطبخ معلّق مباشرة فوق الموقد.' }
    ]
  },
  {
    id: 62,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Tisch',
    arabic: 'الطاولة',
    sentences: [
      { german: 'Der Tisch ist groß.', arabic: 'الطاولة كبيرة.' },
      { german: 'Der Tisch ist rund.', arabic: 'الطاولة دائرية.' },
      { german: 'Der Tisch ist aus Holz.', arabic: 'الطاولة من الخشب.' },
      { german: 'Der Tisch ist schon für vier Personen gedeckt.', arabic: 'الطاولة مُعدّة بالفعل لأربعة أشخاص.' },
      { german: 'Ich stelle das Glas Wasser auf den Tisch.', arabic: 'أضع كوب الماء على الطاولة.' }
    ]
  },
  {
    id: 63,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Esstisch',
    arabic: 'طاولة السفرة / الطعام',
    sentences: [
      { german: 'Der Esstisch ist lang.', arabic: 'طاولة السفرة طويلة.' },
      { german: 'Der Esstisch ist sauber.', arabic: 'طاولة السفرة نظيفة.' },
      { german: 'Wir sitzen hier.', arabic: 'نجلس هنا.' },
      { german: 'Wir sitzen alle am Abend zusammen am Esstisch.', arabic: 'نجلس جميعًا في المساء معًا حول طاولة السفرة.' },
      { german: 'Auf dem Esstisch steht eine Vase mit Blumen.', arabic: 'على طاولة السفرة تقف مزهرية بها زهور.' }
    ]
  },
  {
    id: 64,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Stuhl',
    arabic: 'الكرسي',
    sentences: [
      { german: 'Der Stuhl ist bequem.', arabic: 'الكرسي مريح.' },
      { german: 'Der Stuhl ist frei.', arabic: 'الكرسي خالٍ.' },
      { german: 'Ich sitze hier.', arabic: 'أجلس هنا.' },
      { german: 'Stell bitte noch einen Stuhl an den Tisch.', arabic: 'من فضلك ضع كرسيًا آخر إلى الطاولة.' },
      { german: 'Der Stuhl steht neben dem Schreibtisch am Fenster.', arabic: 'الكرسي يقف بجوار المكتب عند النافذة.' }
    ]
  },
  {
    id: 65,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Küchenschrank',
    arabic: 'خزانة المطبخ',
    sentences: [
      { german: 'Der Schrank ist hoch.', arabic: 'الخزانة عالية.' },
      { german: 'Der Schrank ist zu.', arabic: 'الخزانة مغلقة.' },
      { german: 'Die Gläser sind dort.', arabic: 'الأكواب هناك.' },
      { german: 'Die Gläser und Teller stehen im Küchenschrank.', arabic: 'الأكواب والأطباق موجودة في خزانة المطبخ.' },
      { german: 'Im oberen Küchenschrank bewahren wir Tassen auf.', arabic: 'في خزانة المطبخ العلوية نحفظ الفناجين.' }
    ]
  },
  {
    id: 66,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'das Regal',
    arabic: 'الرف',
    sentences: [
      { german: 'Das Regal ist neu.', arabic: 'الرف جديد.' },
      { german: 'Das Regal ist voll.', arabic: 'الرف ممتلئ.' },
      { german: 'Das Regal hängt dort.', arabic: 'الرف معلّق هناك.' },
      { german: 'Auf dem Regal in der Küche stehen Gewürze.', arabic: 'على الرف في المطبخ توجد توابل.' },
      { german: 'Wir stellen die Bücher in ein hohes Regal.', arabic: 'نضع الكتب في رف عالٍ.' }
    ]
  },
  {
    id: 67,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Teller',
    arabic: 'الصحن / الطبق',
    sentences: [
      { german: 'Der Teller ist weiß.', arabic: 'الصحن أبيض.' },
      { german: 'Der Teller ist sauber.', arabic: 'الصحن نظيف.' },
      { german: 'Der Teller ist leer.', arabic: 'الصحن فارغ.' },
      { german: 'Auf dem Teller liegt ein großes Stück Kuchen.', arabic: 'على الطبق توجد قطعة كبيرة من الكيك.' },
      { german: 'Ich stelle die benutzten Teller in die Spüle.', arabic: 'أضع الصحون المستخدمة في الحوض.' }
    ]
  },
  {
    id: 68,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'das Messer',
    arabic: 'السكين',
    sentences: [
      { german: 'Das Messer ist scharf.', arabic: 'السكين حاد.' },
      { german: 'Das Messer ist klein.', arabic: 'السكين صغير.' },
      { german: 'Das Messer liegt hier.', arabic: 'السكين موجود هنا.' },
      { german: 'Das Messer in der Küche ist sehr scharf.', arabic: 'السكين في المطبخ حاد جدًا.' },
      { german: 'Ich schneide das Brot mit einem scharfen Messer.', arabic: 'أقطّع الخبز بسكين حاد.' }
    ]
  },
  {
    id: 69,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'die Gabel',
    arabic: 'الشوكة',
    sentences: [
      { german: 'Die Gabel ist sauber.', arabic: 'الشوكة نظيفة.' },
      { german: 'Die Gabel liegt dort.', arabic: 'الشوكة موجودة هناك.' },
      { german: 'Ich brauche eine Gabel.', arabic: 'أحتاج شوكة.' },
      { german: 'Wo liegt meine Gabel neben dem Teller?', arabic: 'أين تقع شوكتي بجوار الطبق؟' },
      { german: 'Wir essen den Salat mit Gabel und Messer.', arabic: 'نأكل السلطة بالشوكة والسكين.' }
    ]
  },
  {
    id: 70,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Löffel',
    arabic: 'الملعقة',
    sentences: [
      { german: 'Der Löffel ist klein.', arabic: 'الملعقة صغيرة.' },
      { german: 'Der Löffel ist sauber.', arabic: 'الملعقة نظيفة.' },
      { german: 'Ich nehme den Löffel.', arabic: 'آخذ الملعقة.' },
      { german: 'Ich brauche einen großen Löffel für die Suppe.', arabic: 'أحتاج ملعقة كبيرة للشوربة.' },
      { german: 'Der kleine Löffel liegt neben der Tasse.', arabic: 'الملعقة الصغيرة موضوعة بجوار الفنجان.' }
    ]
  },
  {
    id: 71,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'das Glas',
    arabic: 'الكوب / الكأس',
    sentences: [
      { german: 'Das Glas ist voll.', arabic: 'الكوب ممتلئ.' },
      { german: 'Das Glas ist leer.', arabic: 'الكوب فارغ.' },
      { german: 'Das Glas ist aus Glas.', arabic: 'الكوب من الزجاج.' },
      { german: 'Ich trinke morgens ein Glas kaltes Wasser.', arabic: 'أشرب صباحًا كوبًا من الماء البارد.' },
      { german: 'Stell das Glas bitte vorsichtig auf den Tisch.', arabic: 'من فضلك ضع الكوب بحذر على الطاولة.' }
    ]
  },
  {
    id: 72,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'die Tasse',
    arabic: 'الفنجان',
    sentences: [
      { german: 'Die Tasse ist warm.', arabic: 'الفنجان دافئ.' },
      { german: 'Die Tasse ist klein.', arabic: 'الفنجان صغير.' },
      { german: 'Die Tasse ist blau.', arabic: 'الفنجان أزرق.' },
      { german: 'Möchtest du eine warme Tasse Tee oder Kaffee?', arabic: 'هل تود فنجانًا دافئًا من الشاي أم القهوة؟' },
      { german: 'Meine Tasse steht schon auf dem Tisch.', arabic: 'فنجاني موجود بالفعل على الطاولة.' }
    ]
  },
  {
    id: 73,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Topf',
    arabic: 'القدر / الحلة',
    sentences: [
      { german: 'Der Topf ist groß.', arabic: 'القدر كبير.' },
      { german: 'Der Topf ist heiß.', arabic: 'القدر ساخن.' },
      { german: 'Das Wasser kocht.', arabic: 'الماء يغلي.' },
      { german: 'Im Topf auf dem Herd kocht gerade das Wasser.', arabic: 'في القدر الذي على الموقد يغلي الماء الآن.' },
      { german: 'Wir kochen die Nudeln in einem großen Topf.', arabic: 'نسلق المكرونة في قدر كبير.' }
    ]
  },
  {
    id: 74,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'die Pfanne',
    arabic: 'المقلاة',
    sentences: [
      { german: 'Die Pfanne ist heiß.', arabic: 'المقلاة ساخنة.' },
      { german: 'Die Pfanne ist schwarz.', arabic: 'المقلاة سوداء.' },
      { german: 'Die Pfanne ist sauber.', arabic: 'المقلاة نظيفة.' },
      { german: 'Wir braten morgens Eier in der Pfanne.', arabic: 'نقلي صباحًا البيض في المقلاة.' },
      { german: 'Ich stelle die Pfanne auf den vorderen Herd.', arabic: 'أضع المقلاة على عين الموقد الأمامية.' }
    ]
  },
  {
    id: 75,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Wasserkocher',
    arabic: 'غلاية الماء',
    sentences: [
      { german: 'Der Wasserkocher ist an.', arabic: 'غلاية الماء تعمل.' },
      { german: 'Der Wasserkocher ist schnell.', arabic: 'غلاية الماء سريعة.' },
      { german: 'Das Wasser ist heiß.', arabic: 'الماء ساخن.' },
      { german: 'Der Wasserkocher macht das Wasser in zwei Minuten heiß.', arabic: 'غلاية الماء تسخّن الماء في دقيقتين.' },
      { german: 'Ich mache mit dem Wasserkocher Wasser für den Tee.', arabic: 'أغلي بالغلاية ماءً للشاي.' }
    ]
  },
  {
    id: 76,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'die Kaffeemaschine',
    arabic: 'صانعة القهوة',
    sentences: [
      { german: 'Die Maschine ist an.', arabic: 'الآلة تعمل.' },
      { german: 'Die Maschine ist neu.', arabic: 'الآلة جديدة.' },
      { german: 'Der Kaffee riecht gut.', arabic: 'رائحة القهوة طيبة.' },
      { german: 'Die Kaffeemaschine ist jeden Morgen pünktlich an.', arabic: 'صانعة القهوة تعمل كل صباح في موعدها.' },
      { german: 'Ich mache morgens frischen Kaffee mit der Kaffeemaschine.', arabic: 'أحضّر صباحًا قهوة طازجة بصانعة القهوة.' }
    ]
  },
  {
    id: 77,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Toaster',
    arabic: 'محمصة الخبز',
    sentences: [
      { german: 'Der Toaster ist weiß.', arabic: 'محمصة الخبز بيضاء.' },
      { german: 'Der Toaster ist warm.', arabic: 'محمصة الخبز دافئة.' },
      { german: 'Er steht dort.', arabic: 'هي تقف هناك.' },
      { german: 'Der Toaster steht in der Küche neben dem Kühlschrank.', arabic: 'محمصة الخبز تقف في المطبخ بجوار الثلاجة.' },
      { german: 'Zum Frühstück machen wir Toast im Toaster.', arabic: 'في الفطور نحمّص خبز التوست في المحمصة.' }
    ]
  },
  {
    id: 78,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'die Schüssel',
    arabic: 'السلطانية / وعاء',
    sentences: [
      { german: 'Die Schüssel ist groß.', arabic: 'السلطانية كبيرة.' },
      { german: 'Die Schüssel ist tief.', arabic: 'السلطانية عميقة.' },
      { german: 'Der Salat ist darin.', arabic: 'السلطة بداخلها.' },
      { german: 'Der frische Salat ist in einer großen Schüssel.', arabic: 'السلطة الطازجة في وعاء كبير.' },
      { german: 'Ich mische den Teig in einer breiten Schüssel.', arabic: 'أعجن الخليط في وعاء واسع.' }
    ]
  },
  {
    id: 79,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'das Schneidebrett',
    arabic: 'لوح تقطيع الخضروات',
    sentences: [
      { german: 'Das Brett ist aus Holz.', arabic: 'اللوح مصنوع من الخشب.' },
      { german: 'Das Brett ist sauber.', arabic: 'اللوح نظيف.' },
      { german: 'Es liegt hier.', arabic: 'هو موضوع هنا.' },
      { german: 'Ich schneide das Gemüse auf dem Schneidebrett.', arabic: 'أقطّع الخضروات على لوح التقطيع.' },
      { german: 'Nach dem Schneiden spüle ich das Schneidebrett sofort ab.', arabic: 'بعد التقطيع أشطف لوح التقطيع فورًا.' }
    ]
  },
  {
    id: 80,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Dosenöffner',
    arabic: 'فتاحة العلب',
    sentences: [
      { german: 'Der Dosenöffner ist klein.', arabic: 'فتاحة العلب صغيرة.' },
      { german: 'Der Dosenöffner ist hier.', arabic: 'فتاحة العلب هنا.' },
      { german: 'Er funktioniert gut.', arabic: 'هي تعمل جيدًا.' },
      { german: 'Wo finde ich den Dosenöffner in der Schublade?', arabic: 'أين أجد فتاحة العلب في الدرج؟' },
      { german: 'Mit dem Dosenöffner öffne ich die Dose schnell.', arabic: 'بفتاحة العلب أفتح العلبة بسرعة.' }
    ]
  },
  {
    id: 81,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'das Sieb',
    arabic: 'المصفاة',
    sentences: [
      { german: 'Das Sieb ist sauber.', arabic: 'المصفاة نظيفة.' },
      { german: 'Das Sieb ist klein.', arabic: 'المصفاة صغيرة.' },
      { german: 'Das Sieb hängt dort.', arabic: 'المصفاة معلّقة هناك.' },
      { german: 'Wir gießen die heißen Nudeln durch das Sieb ab.', arabic: 'نصفي المكرونة الساخنة عبر المصفاة.' },
      { german: 'Ich wasche die Beeren in einem kleinen Sieb.', arabic: 'أغسل التوت في مصفاة صغيرة.' }
    ]
  },
  {
    id: 82,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'der Wasserhahn',
    arabic: 'الحنفية',
    sentences: [
      { german: 'Der Wasserhahn ist neu.', arabic: 'الحنفية جديدة.' },
      { german: 'Das Wasser läuft.', arabic: 'الماء يجري.' },
      { german: 'Er ist zu.', arabic: 'هي مغلقة.' },
      { german: 'Bitte dreh den Wasserhahn nach dem Waschen richtig zu.', arabic: 'من فضلك أغلق الحنفية بإحكام بعد الغسل.' },
      { german: 'Aus dem Wasserhahn kommt kaltes und warmes Wasser.', arabic: 'من الحنفية يخرج ماء بارد وساخن.' }
    ]
  },
  {
    id: 83,
    categoryNum: 4,
    categoryTitle: 'المطبخ ومستلزماته',
    german: 'das Wasser',
    arabic: 'الماء',
    sentences: [
      { german: 'Das Wasser ist kalt.', arabic: 'الماء بارد.' },
      { german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' },
      { german: 'Ich trinke Wasser.', arabic: 'أشرب ماءً.' },
      { german: 'Das Wasser aus der Leitung ist heute sehr kalt.', arabic: 'ماء الصنبور بارد جدًا اليوم.' },
      { german: 'Ich gieße die Zimmerpflanzen jeden Tag mit Wasser.', arabic: 'أسقي نباتات الغرفة كل يوم بالماء.' }
    ]
  },
  {
    id: 84,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'das Badezimmer',
    arabic: 'الحمام',
    sentences: [
      { german: 'Das Badezimmer ist sauber.', arabic: 'الحمام نظيف.' },
      { german: 'Das Badezimmer ist hell.', arabic: 'الحمام مضيء.' },
      { german: 'Es ist links.', arabic: 'هو على اليسار.' },
      { german: 'Das Badezimmer ist gleich links neben dem Flur.', arabic: 'الحمام على اليسار مباشرة بجوار الممر.' },
      { german: 'Morgens gehe ich zuerst ins Badezimmer.', arabic: 'في الصباح أذهب إلى الحمام أولًا.' }
    ]
  },
  {
    id: 85,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'das Bad',
    arabic: 'الحمّام',
    sentences: [
      { german: 'Das Bad ist klein.', arabic: 'الحمّام صغير.' },
      { german: 'Das Bad ist warm.', arabic: 'الحمّام دافئ.' },
      { german: 'Das Bad ist sauber.', arabic: 'الحمّام نظيف.' },
      { german: 'Das Bad ist klein, aber sehr sauber und ordentlich.', arabic: 'الحمّام صغير لكنه نظيف ومرتب جدًا.' },
      { german: 'In einer WG teilen wir oft das Bad und die Küche.', arabic: 'في السكن المشترك نتقاسم غالبًا الحمّام والمطبخ.' }
    ]
  },
  {
    id: 86,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'das Waschbecken',
    arabic: 'المغسلة / حوض الوجه',
    sentences: [
      { german: 'Das Waschbecken ist weiß.', arabic: 'المغسلة بيضاء.' },
      { german: 'Das Waschbecken ist sauber.', arabic: 'المغسلة نظيفة.' },
      { german: 'Der Spiegel hängt darüber.', arabic: 'المرآة معلّقة فوقه.' },
      { german: 'Ich wasche meine Hände am Waschbecken im Bad.', arabic: 'أغسل يدي في حوض الوجه في الحمّام.' },
      { german: 'Die Seife liegt direkt neben dem Waschbecken.', arabic: 'الصابون موضوع مباشرة بجوار حوض الوجه.' }
    ]
  },
  {
    id: 87,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Dusche',
    arabic: 'الدش / الشاور',
    sentences: [
      { german: 'Die Dusche ist warm.', arabic: 'الدش دافئ.' },
      { german: 'Die Dusche ist neu.', arabic: 'الدش جديد.' },
      { german: 'Ich dusche gern.', arabic: 'أحب الاستحمام بالدش.' },
      { german: 'Ich nehme jeden Morgen eine warme Dusche.', arabic: 'آخذ كل صباح دشًا دافئًا.' },
      { german: 'Nach dem Sport nehme ich eine erfrischende Dusche.', arabic: 'بعد الرياضة آخذ دشًا منعشًا.' }
    ]
  },
  {
    id: 88,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Badewanne',
    arabic: 'حوض الاستحمام',
    sentences: [
      { german: 'Die Badewanne ist groß.', arabic: 'حوض الاستحمام كبير.' },
      { german: 'Die Badewanne ist weiß.', arabic: 'حوض الاستحمام أبيض.' },
      { german: 'Das Wasser ist warm.', arabic: 'الماء دافئ.' },
      { german: 'In der Badewanne kann man abends gut entspannen.', arabic: 'في حوض الاستحمام يمكن الاسترخاء جيدًا في المساء.' },
      { german: 'Wir machen die Badewanne nach dem Baden sauber.', arabic: 'ننظف حوض الاستحمام بعد الاستحمام.' }
    ]
  },
  {
    id: 89,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Toilette',
    arabic: 'المرحاض / التواليت',
    sentences: [
      { german: 'Die Toilette ist sauber.', arabic: 'المرحاض نظيف.' },
      { german: 'Die Toilette ist hier.', arabic: 'المرحاض هنا.' },
      { german: 'Sie ist rechts.', arabic: 'هو على اليمين.' },
      { german: 'Die Toilette befindet sich gleich neben dem Bad.', arabic: 'المرحاض يقع بجوار الحمّام مباشرة.' },
      { german: 'Wir putzen die Toilette regelmäßig und gründlich.', arabic: 'ننظف المرحاض بانتظام وبشكل عميق.' }
    ]
  },
  {
    id: 90,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'das Handtuch',
    arabic: 'المنشفة',
    sentences: [
      { german: 'Das Handtuch ist trocken.', arabic: 'المنشفة جافة.' },
      { german: 'Das Handtuch ist weich.', arabic: 'المنشفة ناعمة.' },
      { german: 'Es hängt dort.', arabic: 'هي معلّقة هناك.' },
      { german: 'Mein sauberes Handtuch hängt am Haken im Bad.', arabic: 'منشفتي النظيفة معلّقة على الخطاف في الحمّام.' },
      { german: 'Ich trockne meine Hände mit einem Handtuch ab.', arabic: 'أجفف يدي بمنشفة.' }
    ]
  },
  {
    id: 91,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'das Badetuch',
    arabic: 'منشفة الاستحمام الكبيرة',
    sentences: [
      { german: 'Das Badetuch ist groß.', arabic: 'منشفة الاستحمام كبيرة.' },
      { german: 'Das Badetuch ist weich.', arabic: 'منشفة الاستحمام ناعمة.' },
      { german: 'Es ist frisch.', arabic: 'هي جديدة/طازجة.' },
      { german: 'Ich nehme nach dem Duschen ein großes Badetuch.', arabic: 'آخذ منشفة استحمام كبيرة بعد الاستحمام.' },
      { german: 'Wir hängen das nasse Badetuch zum Trocknen auf.', arabic: 'نعلّق منشفة الاستحمام المبللة لتجف.' }
    ]
  },
  {
    id: 92,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Seife',
    arabic: 'الصابون',
    sentences: [
      { german: 'Die Seife riecht gut.', arabic: 'رائحة الصابون طيبة.' },
      { german: 'Die Seife ist neu.', arabic: 'الصابون جديد.' },
      { german: 'Sie liegt hier.', arabic: 'هو موجود هنا.' },
      { german: 'Die Seife liegt neben dem Waschbecken im Bad.', arabic: 'الصابون موجود بجوار المغسلة في الحمّام.' },
      { german: 'Ich wasche meine Hände mit Seife und Wasser.', arabic: 'أغسل يدي بالصابون والماء.' }
    ]
  },
  {
    id: 93,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'das Shampoo',
    arabic: 'الشامبو',
    sentences: [
      { german: 'Das Shampoo riecht gut.', arabic: 'رائحة الشامبو طيبة.' },
      { german: 'Die Flasche ist voll.', arabic: 'الزجاجة ممتلئة.' },
      { german: 'Es steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Dieses Shampoo riecht angenehm und ist mild.', arabic: 'هذا الشامبو رائحته لطيفة وهو لطيف على الشعر.' },
      { german: 'Mein Shampoo steht in der Dusche im Regal.', arabic: 'شامبوي موجود في الدش على الرف.' }
    ]
  },
  {
    id: 94,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Duschgel',
    arabic: 'جل الاستحمام',
    sentences: [
      { german: 'Das Duschgel ist frisch.', arabic: 'جل الاستحمام منعش.' },
      { german: 'Es ist fast leer.', arabic: 'هو شبه فارغ.' },
      { german: 'Es steht hier.', arabic: 'هو موجود هنا.' },
      { german: 'Das Duschgel ist fast leer, wir müssen neues kaufen.', arabic: 'جل الاستحمام شبه فارغ ويجب أن نشتري جديدًا.' },
      { german: 'Ich benutze beim Duschen ein frisches Duschgel.', arabic: 'أستخدم عند الاستحمام جل استحمام منعشًا.' }
    ]
  },
  {
    id: 95,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Bürste',
    arabic: 'الفرشاة',
    sentences: [
      { german: 'Die Bürste ist neu.', arabic: 'الفرشاة جديدة.' },
      { german: 'Die Bürste liegt dort.', arabic: 'الفرشاة موضوعة هناك.' },
      { german: 'Sie ist sauber.', arabic: 'هي نظيفة.' },
      { german: 'Die Bürste liegt auf dem Tisch im Zimmer.', arabic: 'الفرشاة موضوعة على الطاولة في الغرفة.' },
      { german: 'Ich kämme meine Haare morgens mit einer Bürste.', arabic: 'أسرّح شعري صباحًا بفرشاة.' }
    ]
  },
  {
    id: 96,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'der Kamm',
    arabic: 'المشط',
    sentences: [
      { german: 'Der Kamm ist klein.', arabic: 'المشط صغير.' },
      { german: 'Der Kamm ist schwarz.', arabic: 'المشط أسود.' },
      { german: 'Wo ist er?', arabic: 'أين هو؟' },
      { german: 'Ich finde meinen Kamm heute Morgen nicht.', arabic: 'لا أجد مشطي هذا الصباح.' },
      { german: 'Mein Kamm liegt meistens neben dem Spiegel.', arabic: 'مشطي يكون غالبًا بجوار المرآة.' }
    ]
  },
  {
    id: 97,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Zahnbürste',
    arabic: 'فرشاة الأسنان',
    sentences: [
      { german: 'Die Zahnbürste ist weich.', arabic: 'فرشاة الأسنان ناعمة.' },
      { german: 'Sie ist neu.', arabic: 'هي جديدة.' },
      { german: 'Sie steht dort.', arabic: 'هي تقف هناك.' },
      { german: 'Ich putze zweimal täglich mit meiner Zahnbürste.', arabic: 'أغسل أسناني مرتين يوميًا بفرشاة الأسنان الخاصة بي.' },
      { german: 'Jeder in der Familie hat eine eigene Zahnbürste.', arabic: 'كل فرد في العائلة لديه فرشاة أسنان خاصة به.' }
    ]
  },
  {
    id: 98,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Zahnpasta',
    arabic: 'معجون الأسنان',
    sentences: [
      { german: 'Die Zahnpasta ist frisch.', arabic: 'معجون الأسنان منعش.' },
      { german: 'Sie ist im Schrank.', arabic: 'هو داخل الخزانة.' },
      { german: 'Sie ist neu.', arabic: 'هو جديد.' },
      { german: 'Die Zahnpasta liegt im Schrank über dem Waschbecken.', arabic: 'معجون الأسنان موجود في الخزانة فوق المغسلة.' },
      { german: 'Ich nehme morgens und abends etwas Zahnpasta.', arabic: 'آخذ صباحًا ومساءً قليلًا من معجون الأسنان.' }
    ]
  },
  {
    id: 99,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'der Föhn',
    arabic: 'مجفف الشعر',
    sentences: [
      { german: 'Der Föhn ist warm.', arabic: 'مجفف الشعر دافئ.' },
      { german: 'Der Föhn funktioniert.', arabic: 'مجفف الشعر يعمل.' },
      { german: 'Er liegt dort.', arabic: 'هو موضوع هناك.' },
      { german: 'Ich trockne nach dem Duschen meine Haare mit dem Föhn.', arabic: 'بعد الاستحمام أجفف شعري بمجفف الشعر.' },
      { german: 'Der Föhn liegt im Badezimmer in einer Schublade.', arabic: 'مجفف الشعر موجود في الحمام داخل درج.' }
    ]
  },
  {
    id: 100,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'das Toilettenpapier',
    arabic: 'ورق المرحاض / التواليت',
    sentences: [
      { german: 'Das Papier ist weich.', arabic: 'الورق ناعم.' },
      { german: 'Es ist im Schrank.', arabic: 'هو في الخزانة.' },
      { german: 'Es ist weiß.', arabic: 'هو أبيض.' },
      { german: 'Wir brauchen heute noch neues Toilettenpapier.', arabic: 'نحتاج اليوم إلى ورق مرحاض جديد.' },
      { german: 'Das Toilettenpapier steht im Bad neben der Toilette.', arabic: 'ورق المرحاض موجود في الحمّام بجوار المرحاض.' }
    ]
  },
  {
    id: 101,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Waage',
    arabic: 'ميزان الحمام',
    sentences: [
      { german: 'Die Waage ist digital.', arabic: 'الميزان رقمي.' },
      { german: 'Die Waage steht hier.', arabic: 'الميزان يقف هنا.' },
      { german: 'Sie ist genau.', arabic: 'هو دقيق.' },
      { german: 'Die Waage steht im Badezimmer auf dem Boden.', arabic: 'الميزان يقف في الحمام على الأرضية.' },
      { german: 'Ich wiege mich morgens vor dem Frühstück auf der Waage.', arabic: 'أزن نفسي صباحًا قبل الفطور على الميزان.' }
    ]
  },
  {
    id: 102,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Duschkabine',
    arabic: 'كبينة الاستحمام الزجاجية',
    sentences: [
      { german: 'Die Kabine ist neu.', arabic: 'الكبينة جديدة.' },
      { german: 'Die Tür ist aus Glas.', arabic: 'الباب من الزجاج.' },
      { german: 'Sie ist sauber.', arabic: 'هي نظيفة.' },
      { german: 'Die Tür der Duschkabine ist aus klarem Glas.', arabic: 'باب كبينة الاستحمام مصنوع من زجاج شفاف.' },
      { german: 'Ich mache die Duschkabine nach dem Duschen sauber.', arabic: 'أنظف كبينة الاستحمام بعد الاستحمام.' }
    ]
  },
  {
    id: 103,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'die Toilettenbürste',
    arabic: 'فرشاة تنظيف المرحاض',
    sentences: [
      { german: 'Die Bürste steht dort.', arabic: 'الفرشاة تقف هناك.' },
      { german: 'Sie ist sauber.', arabic: 'هي نظيفة.' },
      { german: 'Sie ist weiß.', arabic: 'هي بيضاء.' },
      { german: 'Die Toilettenbürste steht neben der Toilette im Bad.', arabic: 'فرشاة تنظيف المرحاض تقف بجوار المرحاض في الحمام.' },
      { german: 'Wir tauschen die Toilettenbürste regelmäßig aus.', arabic: 'نستبدل فرشاة تنظيف المرحاض بانتظام.' }
    ]
  },
  {
    id: 104,
    categoryNum: 5,
    categoryTitle: 'الحمام ومستلزماته',
    german: 'der Duschvorhang',
    arabic: 'ستارة الحمام',
    sentences: [
      { german: 'Der Vorhang ist lang.', arabic: 'الستارة طويلة.' },
      { german: 'Er ist sauber.', arabic: 'هي نظيفة.' },
      { german: 'Er hängt dort.', arabic: 'هي معلّقة هناك.' },
      { german: 'Der Duschvorhang schützt den Boden vor nassem Wasser.', arabic: 'ستارة الحمام تحمي الأرضية من رذاذ الماء.' },
      { german: 'Beim Duschen ziehe ich den Duschvorhang ganz zu.', arabic: 'عند الاستحمام أسدل ستارة الحمام بالكامل.' }
    ]
  },
  {
    id: 105,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'das Sofa',
    arabic: 'الأريكة / الكنبة',
    sentences: [
      { german: 'Das Sofa ist bequem.', arabic: 'الأريكة مريحة.' },
      { german: 'Das Sofa ist grau.', arabic: 'الأريكة رمادية.' },
      { german: 'Es steht hier.', arabic: 'هي تقف هنا.' },
      { german: 'Das Sofa im Wohnzimmer ist sehr breit und bequem.', arabic: 'الأريكة في غرفة المعيشة عريضة ومريحة جدًا.' },
      { german: 'Abends liege ich gern auf dem Sofa und lese.', arabic: 'في المساء أحب الاستلقاء على الأريكة والقراءة.' }
    ]
  },
  {
    id: 106,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Sessel',
    arabic: 'الكرسي المريح / الفوتيه',
    sentences: [
      { german: 'Der Sessel ist weich.', arabic: 'الكرسي المريح ناعم.' },
      { german: 'Der Sessel ist braun.', arabic: 'الكرسي المريح بني.' },
      { german: 'Er steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Mein Vater liest am Abend gern im Sessel.', arabic: 'والدي يحب القراءة في المساء في الكرسي المريح.' },
      { german: 'Der bequeme Sessel steht neben dem Bücherregal.', arabic: 'الكرسي المريح يقف بجوار رف الكتب.' }
    ]
  },
  {
    id: 107,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'das Bett',
    arabic: 'السرير',
    sentences: [
      { german: 'Das Bett ist groß.', arabic: 'السرير كبير.' },
      { german: 'Das Bett ist weich.', arabic: 'السرير ناعم.' },
      { german: 'Ich gehe schlafen.', arabic: 'أذهب للنوم.' },
      { german: 'Ich gehe abends früh ins Bett und schlafe gut.', arabic: 'أذهب إلى السرير مبكرًا في المساء وأنام جيدًا.' },
      { german: 'Morgens mache ich sofort mein Bett im Schlafzimmer.', arabic: 'في الصباح أرتب سريري فورًا في غرفة النوم.' }
    ]
  },
  {
    id: 108,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'das Doppelbett',
    arabic: 'سرير مزدوج / كبير',
    sentences: [
      { german: 'Das Bett ist breit.', arabic: 'السرير عريض.' },
      { german: 'Es ist neu.', arabic: 'هو جديد.' },
      { german: 'Es steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Im Schlafzimmer steht ein großes Doppelbett aus Holz.', arabic: 'في غرفة النوم يوجد سرير مزدوج كبير من الخشب.' },
      { german: 'Das Doppelbett bietet viel Platz für zwei Personen.', arabic: 'السرير المزدوج يوفر مساحة كبيرة لشخصين.' }
    ]
  },
  {
    id: 109,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'die Matratze',
    arabic: 'مرتبة السرير',
    sentences: [
      { german: 'Die Matratze ist neu.', arabic: 'المرتبة جديدة.' },
      { german: 'Sie ist weich.', arabic: 'هي ناعمة.' },
      { german: 'Sie ist dick.', arabic: 'هي سميكة.' },
      { german: 'Die neue Matratze ist sehr angenehm für den Rücken.', arabic: 'المرتبة الجديدة مريحة جدًا للظهر.' },
      { german: 'Wir drehen die Matratze alle paar Monate um.', arabic: 'نقلب المرتبة كل بضعة أشهر.' }
    ]
  },
  {
    id: 110,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'das Kissen',
    arabic: 'الوسادة / المخدة',
    sentences: [
      { german: 'Das Kissen ist weich.', arabic: 'المخدة ناعمة.' },
      { german: 'Das Kissen ist weiß.', arabic: 'المخدة بيضاء.' },
      { german: 'Es liegt hier.', arabic: 'هي موضوعة هنا.' },
      { german: 'Das Kissen auf meinem Bett ist weich und hoch.', arabic: 'المخدة على سريري ناعمة ومرتفعة.' },
      { german: 'Ich brauche noch ein kleines Kissen für den Nacken.', arabic: 'أحتاج مخدة صغيرة إضافية للرقبة.' }
    ]
  },
  {
    id: 111,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'die Bettdecke',
    arabic: 'اللحاف',
    sentences: [
      { german: 'Die Decke ist warm.', arabic: 'اللحاف دافئ.' },
      { german: 'Sie ist leicht.', arabic: 'هو خفيف.' },
      { german: 'Sie ist sauber.', arabic: 'هو نظيف.' },
      { german: 'Im Winter brauche ich eine warme Bettdecke zum Schlafen.', arabic: 'في الشتاء أحتاج لحافًا دافئًا للنوم.' },
      { german: 'Morgens schüttle ich die Bettdecke am offenen Fenster aus.', arabic: 'في الصباح أنفض اللحاف عند النافذة المفتوحة.' }
    ]
  },
  {
    id: 112,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'das Laken',
    arabic: 'ملاءة السرير',
    sentences: [
      { german: 'Das Laken ist sauber.', arabic: 'الملاءة نظيفة.' },
      { german: 'Es ist weiß.', arabic: 'هي بيضاء.' },
      { german: 'Es ist frisch.', arabic: 'هي جديدة/منعشة.' },
      { german: 'Das Laken auf dem Bett ist frisch gewaschen.', arabic: 'ملاءة السرير مغسولة حديثًا.' },
      { german: 'Wir wechseln das Laken jede Woche im Schlafzimmer.', arabic: 'نغيّر ملاءة السرير كل أسبوع في غرفة النوم.' }
    ]
  },
  {
    id: 113,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Nachttisch',
    arabic: 'طاولة بجانب السرير (كومودينو)',
    sentences: [
      { german: 'Der Tisch ist klein.', arabic: 'الكومودينو صغير.' },
      { german: 'Er steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Er ist praktisch.', arabic: 'هو عملي.' },
      { german: 'Auf dem Nachttisch neben dem Bett steht eine kleine Lampe.', arabic: 'على الكومودينو بجوار السرير يوجد مصباح صغير.' },
      { german: 'Ich lege mein Handy abends auf den Nachttisch.', arabic: 'أضع هاتفي مساءً على الكومودينو.' }
    ]
  },
  {
    id: 114,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Couchtisch',
    arabic: 'طاولة القهوة الصغيرة أمام الكنبة',
    sentences: [
      { german: 'Der Tisch ist niedrig.', arabic: 'الطاولة منخفضة.' },
      { german: 'Er steht hier.', arabic: 'هي تقف هنا.' },
      { german: 'Er ist rund.', arabic: 'هي دائرية.' },
      { german: 'Die Fernbedienung liegt auf dem Couchtisch vor dem Sofa.', arabic: 'ريموت التحكم موضوع على طاولة القهوة أمام الأريكة.' },
      { german: 'Wir stellen am Abend Getränke auf den Couchtisch.', arabic: 'نضع في المساء مشروبات على طاولة القهوة.' }
    ]
  },
  {
    id: 115,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Schrank',
    arabic: 'الدولاب / الخزانة',
    sentences: [
      { german: 'Der Schrank ist groß.', arabic: 'الدولاب كبير.' },
      { german: 'Der Schrank ist zu.', arabic: 'الدولاب مغلق.' },
      { german: 'Er ist aus Holz.', arabic: 'هو من الخشب.' },
      { german: 'Der Schrank im Zimmer ist sehr groß und hoch.', arabic: 'الدولاب في الغرفة كبير وعالٍ جدًا.' },
      { german: 'Wir stellen viele Ordner in den Schrank im Büro.', arabic: 'نضع ملفات كثيرة في الدولاب في المكتب.' }
    ]
  },
  {
    id: 116,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Kleiderschrank',
    arabic: 'خزانة / دولاب الملابس',
    sentences: [
      { german: 'Der Schrank ist voll.', arabic: 'دولاب الملابس ممتلئ.' },
      { german: 'Er ist breit.', arabic: 'هو عريض.' },
      { german: 'Er steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Meine Jacken und Hemden hängen im Kleiderschrank.', arabic: 'جاكتاتي وقمصاني معلّقة في دولاب الملابس.' },
      { german: 'Im Kleiderschrank habe ich auch Platz für Pullover.', arabic: 'في دولاب الملابس لدي أيضًا مكان للكنزات.' }
    ]
  },
  {
    id: 117,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'die Kommode',
    arabic: 'خزانة أدراج / شيفونيرة',
    sentences: [
      { german: 'Die Kommode ist neu.', arabic: 'الشيفونيرة جديدة.' },
      { german: 'Sie ist weiß.', arabic: 'هي بيضاء.' },
      { german: 'Sie steht hier.', arabic: 'هي تقف هنا.' },
      { german: 'In der Kommode im Schlafzimmer sind viele Schubladen.', arabic: 'في الشيفونيرة في غرفة النوم توجد أدراج كثيرة.' },
      { german: 'Auf der Kommode stehen Fotos und eine kleine Pflanze.', arabic: 'على الشيفونيرة تقف صور ونبتة صغيرة.' }
    ]
  },
  {
    id: 118,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Spiegel',
    arabic: 'المرآة',
    sentences: [
      { german: 'Der Spiegel ist groß.', arabic: 'المرآة كبيرة.' },
      { german: 'Der Spiegel ist sauber.', arabic: 'المرآة نظيفة.' },
      { german: 'Er hängt dort.', arabic: 'هي معلّقة هناك.' },
      { german: 'Der Spiegel hängt im Badezimmer über dem Waschbecken.', arabic: 'المرآة معلّقة في الحمام فوق المغسلة.' },
      { german: 'Morgens schaue ich kurz in den Spiegel im Flur.', arabic: 'في الصباح أنظر سريعًا في المرآة في الممر.' }
    ]
  },
  {
    id: 119,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Teppich',
    arabic: 'السجادة',
    sentences: [
      { german: 'Der Teppich ist weich.', arabic: 'السجادة ناعمة.' },
      { german: 'Der Teppich ist groß.', arabic: 'السجادة كبيرة.' },
      { german: 'Er liegt hier.', arabic: 'هي مفروشة هنا.' },
      { german: 'Der weiche Teppich macht das Wohnzimmer sehr gemütlich.', arabic: 'السجادة الناعمة تجعل غرفة المعيشة مريحة ودافئة جدًا.' },
      { german: 'Wir saugen den Teppich jede Woche mit dem Staubsauger.', arabic: 'نكنس السجادة كل أسبوع بالمكنسة الكهربائية.' }
    ]
  },
  {
    id: 120,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Vorhang',
    arabic: 'الستارة',
    sentences: [
      { german: 'Der Vorhang ist lang.', arabic: 'الستارة طويلة.' },
      { german: 'Er ist blau.', arabic: 'هي زرقاء.' },
      { german: 'Er hängt dort.', arabic: 'هي معلّقة هناك.' },
      { german: 'Am Abend ziehen wir den Vorhang vor dem Fenster zu.', arabic: 'في المساء نسدل الستارة أمام النافذة.' },
      { german: 'Der Vorhang hält im Sommer das starke Licht ab.', arabic: 'الستارة تحجب الضوء القوي في الصيف.' }
    ]
  },
  {
    id: 121,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'die Vorhänge',
    arabic: 'الستائر',
    sentences: [
      { german: 'Die Vorhänge sind neu.', arabic: 'الستائر جديدة.' },
      { german: 'Sie sind lang.', arabic: 'هي طويلة.' },
      { german: 'Sie sind schön.', arabic: 'هي جميلة.' },
      { german: 'Die Vorhänge im Wohnzimmer sind dunkelblau und schwer.', arabic: 'الستائر في غرفة المعيشة زرقاء داكنة وثقيلة.' },
      { german: 'Wir waschen die Vorhänge zweimal im Jahr.', arabic: 'نغسل الستائر مرتين في السنة.' }
    ]
  },
  {
    id: 122,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'die Gardine',
    arabic: 'الشاش',
    sentences: [
      { german: 'Die Gardine ist weiß.', arabic: 'ستارة الشاش بيضاء.' },
      { german: 'Sie ist dünn.', arabic: 'هي رقيقة.' },
      { german: 'Sie hängt dort.', arabic: 'هي معلّقة هناك.' },
      { german: 'Die weiße Gardine lässt am Tag viel Licht durch.', arabic: 'ستارة الشاش البيضاء تسمح بمرور ضوء كثير نهارًا.' },
      { german: 'Hinter der Gardine sieht man die grünen Bäume.', arabic: 'خلف ستارة الشاش نرى الأشجار الخضراء.' }
    ]
  },
  {
    id: 123,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'die Jalousie',
    arabic: 'الشيش / الستارة',
    sentences: [
      { german: 'Die Jalousie ist unten.', arabic: 'الشيش منخفض للأسفل.' },
      { german: 'Sie ist grau.', arabic: 'هو رمادي.' },
      { german: 'Sie funktioniert.', arabic: 'هو يعمل.' },
      { german: 'Ich mache die Jalousie am Nachmittag etwas herunter.', arabic: 'أنزل الشيش قليلًا للأسفل بعد الظهر.' },
      { german: 'Mit der Jalousie regeln wir das Licht im Zimmer.', arabic: 'بالشيش نتحكم في إضاءة الغرفة.' }
    ]
  },
  {
    id: 124,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Rollladen',
    arabic: 'الإستورة',
    sentences: [
      { german: 'Der Rollladen ist zu.', arabic: 'الإستورة مغلقة.' },
      { german: 'Er ist stabil.', arabic: 'هي متينة.' },
      { german: 'Er ist unten.', arabic: 'هي منخفضة.' },
      { german: 'Der Rollladen schützt nachts vor Sonne und Lärm.', arabic: 'الإستورة تحمي ليلًا من الشمس والضوضاء.' },
      { german: 'Morgens ziehe ich den Rollladen am Fenster hoch.', arabic: 'في الصباح أرفع الإستورة عند النافذة.' }
    ]
  },
  {
    id: 125,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'das Bild',
    arabic: 'الصورة / اللوحة الفنية',
    sentences: [
      { german: 'Das Bild ist schön.', arabic: 'اللوحة جميلة.' },
      { german: 'Das Bild ist groß.', arabic: 'اللوحة كبيرة.' },
      { german: 'Es hängt dort.', arabic: 'هي معلّقة هناك.' },
      { german: 'Das Bild an der Wand im Flur hängt ganz gerade.', arabic: 'اللوحة على الحائط في الممر معلّقة باستقامة تامة.' },
      { german: 'Wir haben dieses Bild auf einer Reise gekauft.', arabic: 'اشترينا هذه اللوحة خلال رحلة.' }
    ]
  },
  {
    id: 126,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'die Vase',
    arabic: 'مزهرية الورود',
    sentences: [
      { german: 'Die Vase ist schön.', arabic: 'المزهرية جميلة.' },
      { german: 'Sie ist aus Glas.', arabic: 'هي من الزجاج.' },
      { german: 'Sie steht hier.', arabic: 'هي تقف هنا.' },
      { german: 'In der Vase auf dem Tisch stehen frische Blumen.', arabic: 'في المزهرية على الطاولة توجد زهور طازجة.' },
      { german: 'Ich stelle die Vase mit Wasser auf den Esstisch.', arabic: 'أضع المزهرية بالماء على طاولة السفرة.' }
    ]
  },
  {
    id: 127,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'der Möbel',
    arabic: 'قطعة أثاث',
    sentences: [
      { german: 'Der Möbel ist neu.', arabic: 'قطعة الأثاث جديدة.' },
      { german: 'Er ist schwer.', arabic: 'هي ثقيلة.' },
      { german: 'Er steht dort.', arabic: 'هي تقف هناك.' },
      { german: 'Dieser Möbel im Zimmer ist aus massivem Holz.', arabic: 'قطعة الأثاث هذه في الغرفة مصنوعة من خشب صلب.' },
      { german: 'Wir tragen den Möbel vorsichtig ins Wohnzimmer.', arabic: 'ننقل قطعة الأثاث بحذر إلى غرفة المعيشة.' }
    ]
  },
  {
    id: 128,
    categoryNum: 6,
    categoryTitle: 'أثاث وغرف النوم والمعيشة',
    german: 'die Möbel',
    arabic: 'الأثاث',
    sentences: [
      { german: 'Die Möbel sind neu.', arabic: 'الأثاث جديد.' },
      { german: 'Sie sind modern.', arabic: 'هو عصري.' },
      { german: 'Sie passen gut.', arabic: 'هو متناسق جيدًا.' },
      { german: 'Unsere Möbel in der Wohnung sind fast alle neu.', arabic: 'أثاثنا في الشقة تقريبًا كله جديد.' },
      { german: 'Beim Umzug transportieren wir die Möbel mit einem Wagen.', arabic: 'عند الانتقال ننقل الأثاث بعربة نقل.' }
    ]
  },
  {
    id: 129,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Waschmaschine',
    arabic: 'الغسالة',
    sentences: [
      { german: 'Die Maschine läuft.', arabic: 'الغسالة تعمل.' },
      { german: 'Sie ist neu.', arabic: 'هي جديدة.' },
      { german: 'Sie steht dort.', arabic: 'هي تقف هناك.' },
      { german: 'Ich wasche die Kleidung am Wochenende in der Waschmaschine.', arabic: 'أغسل الملابس في عطلة نهاية الأسبوع في الغسالة.' },
      { german: 'Die Waschmaschine steht im Badezimmer neben dem Schrank.', arabic: 'الغسالة تقف في الحمام بجوار الخزانة.' }
    ]
  },
  {
    id: 130,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Wäschetrockner',
    arabic: 'مجفف الملابس',
    sentences: [
      { german: 'Der Trockner läuft.', arabic: 'مجفف الملابس يعمل.' },
      { german: 'Er ist schnell.', arabic: 'هو سريع.' },
      { german: 'Er ist weiß.', arabic: 'هو أبيض.' },
      { german: 'Der Wäschetrockner steht im Keller neben der Waschmaschine.', arabic: 'مجفف الملابس يقف في القبو بجوار الغسالة.' },
      { german: 'Im Winter trocknen wir die Wäsche oft im Wäschetrockner.', arabic: 'في الشتاء نجفف الغسيل غالبًا في مجفف الملابس.' }
    ]
  },
  {
    id: 131,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Trockner',
    arabic: 'النشافة',
    sentences: [
      { german: 'Der Trockner ist an.', arabic: 'النشافة تعمل.' },
      { german: 'Er ist praktisch.', arabic: 'هي عملية.' },
      { german: 'Er steht hier.', arabic: 'هي تقف هنا.' },
      { german: 'Der Trockner trocknet die nasse Wäsche in kurzer Zeit.', arabic: 'النشافة تجفف الغسيل المبلل في وقت قصير.' },
      { german: 'Nach dem Programm nehme ich die Wäsche aus dem Trockner.', arabic: 'بعد انتهاء البرنامج أخرج الغسيل من النشافة.' }
    ]
  },
  {
    id: 132,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Staubsauger',
    arabic: 'المكنسة الكهربائية',
    sentences: [
      { german: 'Der Staubsauger ist laut.', arabic: 'المكنسة الكهربائية عالية الصوت.' },
      { german: 'Er funktioniert.', arabic: 'هي تعمل.' },
      { german: 'Er steht dort.', arabic: 'هي تقف هناك.' },
      { german: 'Am Samstag sauge ich den Teppich mit dem Staubsauger.', arabic: 'يوم السبت أكنس السجادة بالمكنسة الكهربائية.' },
      { german: 'Der Staubsauger steht nach der Arbeit im Abstellraum.', arabic: 'تقف المكنسة الكهربائية بعد العمل في غرفة التخزين.' }
    ]
  },
  {
    id: 133,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'das Bügeleisen',
    arabic: 'المكواة',
    sentences: [
      { german: 'Das Bügeleisen ist heiß.', arabic: 'المكواة ساخنة.' },
      { german: 'Es ist neu.', arabic: 'هي جديدة.' },
      { german: 'Es liegt hier.', arabic: 'هي موضوعة هنا.' },
      { german: 'Das Bügeleisen ist schon heiß und bereit zum Bügeln.', arabic: 'المكواة ساخنة بالفعل وجاهزة للكي.' },
      { german: 'Ich schalte das Bügeleisen nach dem Bügeln sofort aus.', arabic: 'أطفئ المكواة فورًا بعد الانتهاء من الكي.' }
    ]
  },
  {
    id: 134,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'das Bügelbrett',
    arabic: 'طاولة الكي',
    sentences: [
      { german: 'Das Brett steht hier.', arabic: 'طاولة الكي تقف هنا.' },
      { german: 'Es ist klappbar.', arabic: 'هي قابلة للطي.' },
      { german: 'Es ist sauber.', arabic: 'هي نظيفة.' },
      { german: 'Ich stelle das Bügelbrett ins Zimmer neben das Fenster.', arabic: 'أضع طاولة الكي في الغرفة بجوار النافذة.' },
      { german: 'Auf dem Bügelbrett bügle ich Hemden und Hosen.', arabic: 'على طاولة الكي أكوي القمصان والبناطيل.' }
    ]
  },
  {
    id: 135,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Fernseher',
    arabic: 'التلفاز / التلفزيون',
    sentences: [
      { german: 'Der Fernseher ist groß.', arabic: 'التلفزيون كبير.' },
      { german: 'Er ist an.', arabic: 'هو يعمل.' },
      { german: 'Er steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Wir schauen abends zusammen den Fernseher im Wohnzimmer.', arabic: 'نشاهد التلفزيون معًا في المساء في غرفة المعيشة.' },
      { german: 'Der Fernseher hängt an der Wand gegenüber dem Sofa.', arabic: 'التلفزيون معلّق على الحائط مقابل الأريكة.' }
    ]
  },
  {
    id: 136,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'das Radio',
    arabic: 'الراديو',
    sentences: [
      { german: 'Das Radio ist an.', arabic: 'الراديو يعمل.' },
      { german: 'Das Radio ist leise.', arabic: 'الراديو هادئ الصوت.' },
      { german: 'Die Musik ist schön.', arabic: 'الموسيقى جميلة.' },
      { german: 'In der Küche läuft morgens leise das Radio.', arabic: 'في المطبخ يعمل الراديو بصوت هادئ في الصباح.' },
      { german: 'Ich höre beim Frühstück gern Nachrichten im Radio.', arabic: 'أحب سماع الأخبار في الراديو أثناء الفطور.' }
    ]
  },
  {
    id: 137,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Klimaanlage',
    arabic: 'المكيف',
    sentences: [
      { german: 'Die Klimaanlage ist an.', arabic: 'المكيف يعمل.' },
      { german: 'Sie kühlt gut.', arabic: 'هو يبرّد جيدًا.' },
      { german: 'Sie ist leise.', arabic: 'هو هادئ.' },
      { german: 'Im heißen Sommer schalten wir die Klimaanlage ein.', arabic: 'في الصيف الحار نشغّل المكيف.' },
      { german: 'Die Klimaanlage macht das Zimmer angenehm kühl.', arabic: 'المكيف يجعل الغرفة باردة ومريحة.' }
    ]
  },
  {
    id: 138,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Heizung',
    arabic: 'الدفّاية / التدفئة',
    sentences: [
      { german: 'Die Heizung ist warm.', arabic: 'التدفئة دافئة.' },
      { german: 'Sie funktioniert.', arabic: 'هي تعمل.' },
      { german: 'Sie ist an.', arabic: 'هي شغّالة.' },
      { german: 'Die Heizung im Zimmer steht auf Stufe drei.', arabic: 'التدفئة في الغرفة على الدرجة الثالثة.' },
      { german: 'Im Winter macht die Heizung die ganze Wohnung warm.', arabic: 'في الشتاء تجعل التدفئة الشقة كلها دافئة.' }
    ]
  },
  {
    id: 139,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Ventilator',
    arabic: 'المروحة',
    sentences: [
      { german: 'Der Ventilator läuft.', arabic: 'المروحة تعمل.' },
      { german: 'Er ist leise.', arabic: 'هي هادئة.' },
      { german: 'Er steht hier.', arabic: 'هي تقف هنا.' },
      { german: 'Der Ventilator sorgt im Zimmer für frische Luftbewegung.', arabic: 'المروحة توفر حركة هواء منعشة في الغرفة.' },
      { german: 'Im Sommer stelle ich den Ventilator neben den Tisch.', arabic: 'في الصيف أضع المروحة بجوار الطاولة.' }
    ]
  },
  {
    id: 140,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Steckdose',
    arabic: 'مقبس الكهرباء (الفيشة الحائطية)',
    sentences: [
      { german: 'Die Steckdose ist frei.', arabic: 'المقبس فارغ.' },
      { german: 'Sie ist an der Wand.', arabic: 'هو على الحائط.' },
      { german: 'Sie funktioniert.', arabic: 'هو يعمل.' },
      { german: 'Hier ist eine freie Steckdose für das Ladegerät.', arabic: 'يوجد هنا مقبس كهرباء فارغ للشاحن.' },
      { german: 'Die Steckdose befindet sich unten neben dem Schreibtisch.', arabic: 'مقبس الكهرباء يقع بالأسفل بجوار المكتب.' }
    ]
  },
  {
    id: 141,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Stecker',
    arabic: 'قابس الكهرباء (الفيشة)',
    sentences: [
      { german: 'Der Stecker ist drin.', arabic: 'القابس موصول.' },
      { german: 'Der Stecker ist schwarz.', arabic: 'القابس أسود.' },
      { german: 'Ich ziehe ihn raus.', arabic: 'أنزعه للخارج.' },
      { german: 'Zieh bitte den Stecker nach dem Laden aus der Steckdose.', arabic: 'من فضلك انزع القابس من المقبس بعد الشحن.' },
      { german: 'Der Stecker passt genau in die Steckdose an der Wand.', arabic: 'القابس يدخل بدقة في المقبس الموجود على الحائط.' }
    ]
  },
  {
    id: 142,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'das Kabel',
    arabic: 'الكابل',
    sentences: [
      { german: 'Das Kabel ist lang.', arabic: 'الكابل طويل.' },
      { german: 'Das Kabel ist neu.', arabic: 'الكابل جديد.' },
      { german: 'Es liegt hier.', arabic: 'هو موضوع هنا.' },
      { german: 'Das Kabel für den Laptop ist leider etwas zu kurz.', arabic: 'كابل اللابتوب قصير قليلًا للأسف.' },
      { german: 'Wir legen das Kabel ordentlich hinter den Schreibtisch.', arabic: 'نضع الكابل بترتيب خلف المكتب.' }
    ]
  },
  {
    id: 143,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Lichtschalter',
    arabic: 'مفتاح الإضاءة',
    sentences: [
      { german: 'Der Schalter ist hier.', arabic: 'المفتاح هنا.' },
      { german: 'Er ist an der Tür.', arabic: 'هو عند الباب.' },
      { german: 'Er funktioniert.', arabic: 'هو يعمل.' },
      { german: 'Der Lichtschalter ist im Flur gleich neben der Tür.', arabic: 'مفتاح الإضاءة في الممر بجوار الباب مباشرة.' },
      { german: 'Ich drücke den Lichtschalter und mache das Licht an.', arabic: 'أضغط مفتاح الإضاءة وأشغّل الضوء.' }
    ]
  },
  {
    id: 144,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Schalter',
    arabic: 'المفتاح الكهربائي',
    sentences: [
      { german: 'Der Schalter ist klein.', arabic: 'المفتاح صغير.' },
      { german: 'Er ist an.', arabic: 'هو مشغّل.' },
      { german: 'Er liegt dort.', arabic: 'هو موجود هناك.' },
      { german: 'Der Schalter für die Lampe ist gleich neben der Tür.', arabic: 'المفتاح الكهربائي للمصباح بجوار الباب مباشرة.' },
      { german: 'Bitte drücke den Schalter, wenn du das Zimmer verlässt.', arabic: 'من فضلك اضغط المفتاح عندما تخرج من الغرفة.' }
    ]
  },
  {
    id: 145,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Lampe',
    arabic: 'المصباح / الأباجورة',
    sentences: [
      { german: 'Die Lampe ist hell.', arabic: 'المصباح مضيء.' },
      { german: 'Die Lampe ist an.', arabic: 'المصباح شغّال.' },
      { german: 'Sie ist schön.', arabic: 'هو جميل.' },
      { german: 'Ich mache am Abend die Lampe auf dem Tisch an.', arabic: 'أشغّل في المساء المصباح الموجود على الطاولة.' },
      { german: 'Die neue Lampe gibt im Zimmer ein warmes Licht.', arabic: 'المصباح الجديد يعطي في الغرفة ضوءًا دافئًا.' }
    ]
  },
  {
    id: 146,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Stehlampe',
    arabic: 'مصباح أرضي',
    sentences: [
      { german: 'Die Lampe ist hoch.', arabic: 'المصباح الأرضي عالٍ.' },
      { german: 'Sie steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Sie ist modern.', arabic: 'هو عصري.' },
      { german: 'Die Stehlampe steht im Wohnzimmer neben dem Sofa.', arabic: 'المصباح الأرضي يقف في غرفة المعيشة بجوار الأريكة.' },
      { german: 'Beim Lesen schalte ich die Stehlampe am Abend ein.', arabic: 'أثناء القراءة أشغّل المصباح الأرضي في المساء.' }
    ]
  },
  {
    id: 147,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'das Licht',
    arabic: 'الضوء',
    sentences: [
      { german: 'Das Licht ist hell.', arabic: 'الضوء ساطع.' },
      { german: 'Das Licht ist an.', arabic: 'الضوء مضاء.' },
      { german: 'Ich mache es aus.', arabic: 'أطفئه.' },
      { german: 'Bitte mach das Licht im Flur aus, wenn niemand da ist.', arabic: 'من فضلك أطفئ الضوء في الممر إذا لم يكن هناك أحد.' },
      { german: 'Durch das Fenster kommt am Tag viel natürliches Licht.', arabic: 'من خلال النافذة يدخل في النهار ضوء طبيعي كثير.' }
    ]
  },
  {
    id: 148,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Glühbirne',
    arabic: 'لمبة الإضاءة',
    sentences: [
      { german: 'Die Birne ist kaputt.', arabic: 'اللمبة تالفة.' },
      { german: 'Sie ist neu.', arabic: 'هي جديدة.' },
      { german: 'Sie ist hell.', arabic: 'هي مضيئة.' },
      { german: 'Die Glühbirne in der Lampe ist leider kaputt gegangen.', arabic: 'اللمبة في المصباح تعطلت للأسف.' },
      { german: 'Wir wechseln heute die alte Glühbirne im Zimmer aus.', arabic: 'نغيّر اليوم اللمبة القديمة في الغرفة.' }
    ]
  },
  {
    id: 149,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Batterie',
    arabic: 'البطارية',
    sentences: [
      { german: 'Die Batterie ist leer.', arabic: 'البطارية فارغة.' },
      { german: 'Sie ist neu.', arabic: 'هي جديدة.' },
      { german: 'Sie ist klein.', arabic: 'هي صغيرة.' },
      { german: 'Die Batterie in der Uhr ist leer und muss gewechselt werden.', arabic: 'البطارية في الساعة فارغة ويجب تغييرها.' },
      { german: 'Wir haben noch neue Batterien in der Schublade.', arabic: 'لدينا بطاريات جديدة إضافية في الدرج.' }
    ]
  },
  {
    id: 150,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Kerze',
    arabic: 'الشمعة',
    sentences: [
      { german: 'Die Kerze ist klein.', arabic: 'الشمعة صغيرة.' },
      { german: 'Sie ist weiß.', arabic: 'هي بيضاء.' },
      { german: 'Sie brennt.', arabic: 'هي مشتعلة.' },
      { german: 'Am Abend zünden wir eine Kerze auf dem Tisch an.', arabic: 'في المساء نشعل شمعة على الطاولة.' },
      { german: 'Die Kerze macht das Zimmer abends ruhig und gemütlich.', arabic: 'الشمعة تجعل الغرفة مساءً هادئة ودافئة.' }
    ]
  },
  {
    id: 151,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Schlüssel',
    arabic: 'المفتاح',
    sentences: [
      { german: 'Der Schlüssel ist klein.', arabic: 'المفتاح صغير.' },
      { german: 'Der Schlüssel ist hier.', arabic: 'المفتاح هنا.' },
      { german: 'Er passt gut.', arabic: 'هو يفتح القفل جيدًا.' },
      { german: 'Ich habe heute Morgen meinen Schlüssel im Zimmer vergessen.', arabic: 'نسيت مفتاحي في الغرفة هذا الصباح.' },
      { german: 'Mein Schlüssel hängt im Flur an einem Haken.', arabic: 'مفتاحي معلّق في الممر على خطاف.' }
    ]
  },
  {
    id: 152,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'das Schloss',
    arabic: 'القفل / القصر',
    sentences: [
      { german: 'Das Schloss ist neu.', arabic: 'القفل جديد.' },
      { german: 'Das Schloss ist fest.', arabic: 'القفل متين.' },
      { german: 'Das Schloss ist alt.', arabic: 'القصر قديم.' },
      { german: 'Das Schloss an der Haustür klemmt heute ein wenig.', arabic: 'القفل الموجود على الباب الرئيسي عالق اليوم قليلًا.' },
      { german: 'Wir haben ein altes Schloss auf einer Reise besichtigt.', arabic: 'زرنا قصرًا قديمًا خلال رحلة.' }
    ]
  },
  {
    id: 153,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Klingel',
    arabic: 'الجرس',
    sentences: [
      { german: 'Die Klingel ist laut.', arabic: 'الجرس صوته عالٍ.' },
      { german: 'Die Klingel funktioniert.', arabic: 'الجرس يعمل.' },
      { german: 'Sie ist draußen.', arabic: 'هو في الخارج.' },
      { german: 'Jemand drückt gerade an der Klingel vor der Haustür.', arabic: 'شخص ما يضغط الآن على الجرس أمام الباب الرئيسي.' },
      { german: 'Die Klingel neben dem Eingang ist gut sichtbar.', arabic: 'الجرس بجوار المدخل واضح للعيان.' }
    ]
  },
  {
    id: 154,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'die Uhr',
    arabic: 'الساعة',
    sentences: [
      { german: 'Die Uhr ist neu.', arabic: 'الساعة جديدة.' },
      { german: 'Die Uhr geht richtig.', arabic: 'الساعة مضبوطة.' },
      { german: 'Sie hängt dort.', arabic: 'هي معلّقة هناك.' },
      { german: 'Die Uhr an der Wand in der Küche geht ganz genau.', arabic: 'الساعة على الحائط في المطبخ مضبوطة تمامًا.' },
      { german: 'Ich schaue morgens oft auf die Uhr im Flur.', arabic: 'أنظر في الصباح غالبًا إلى الساعة في الممر.' }
    ]
  },
  {
    id: 155,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'der Wecker',
    arabic: 'ساعة المنبه',
    sentences: [
      { german: 'Der Wecker klingelt.', arabic: 'المنبه يرن.' },
      { german: 'Der Wecker ist klein.', arabic: 'المنبه صغير.' },
      { german: 'Er steht hier.', arabic: 'هو يقف هنا.' },
      { german: 'Der Wecker klingelt werktags pünktlich um sechs Uhr.', arabic: 'المنبه يرن في أيام العمل في السادسة تمامًا.' },
      { german: 'Ich stelle den Wecker abends auf dem Nachttisch.', arabic: 'أضع المنبه مساءً على الكومودينو.' }
    ]
  },
  {
    id: 156,
    categoryNum: 7,
    categoryTitle: 'الأجهزة الكهربائية والأدوات المنزلية',
    german: 'das Verlängerungskabel',
    arabic: 'وصلة الكهرباء / المشترك',
    sentences: [
      { german: 'Das Kabel ist lang.', arabic: 'الوصلة طويلة.' },
      { german: 'Es ist praktisch.', arabic: 'هي عملية.' },
      { german: 'Es liegt dort.', arabic: 'هي موضوعة هناك.' },
      { german: 'Ich brauche ein langes Verlängerungskabel für den Schreibtisch.', arabic: 'أحتاج وصلة كهرباء طويلة للمكتب.' },
      { german: 'Das Verlängerungskabel liegt sicher hinter dem Schrank.', arabic: 'وصلة الكهرباء موضوعة بأمان خلف الخزانة.' }
    ]
  },
  {
    id: 157,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Besen',
    arabic: 'المكنسة اليدوية / المقشة',
    sentences: [
      { german: 'Der Besen ist neu.', arabic: 'المقشة جديدة.' },
      { german: 'Der Besen steht dort.', arabic: 'المقشة تقف هناك.' },
      { german: 'Er ist leicht.', arabic: 'هي خفيفة.' },
      { german: 'Ich fege am Samstag den Balkon mit dem Besen.', arabic: 'أكنس يوم السبت الشرفة بالمقشة.' },
      { german: 'Der Besen steht im Abstellraum neben dem Eimer.', arabic: 'المقشة تقف في غرفة التخزين بجوار الدلو.' }
    ]
  },
  {
    id: 158,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Mopp',
    arabic: 'الممسحة',
    sentences: [
      { german: 'Der Mopp ist nass.', arabic: 'الممسحة مبللة.' },
      { german: 'Der Mopp ist sauber.', arabic: 'الممسحة نظيفة.' },
      { german: 'Er steht hier.', arabic: 'هي تقف هنا.' },
      { german: 'Mit dem Mopp wische ich den Boden in der Küche.', arabic: 'بالممسحة أمسح أرضية المطبخ.' },
      { german: 'Nach dem Wischen spüle ich den Mopp gründlich aus.', arabic: 'بعد المسح أشطف الممسحة جيدًا.' }
    ]
  },
  {
    id: 159,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Eimer',
    arabic: 'الدلو / السطل / الجردل',
    sentences: [
      { german: 'Der Eimer ist voll.', arabic: 'الجردل ممتلئ.' },
      { german: 'Der Eimer ist aus Plastik.', arabic: 'الجردل من البلاستيك.' },
      { german: 'Er steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Im Eimer ist warmes Wasser mit etwas Seife.', arabic: 'في الجردل ماء دافئ مع قليل من الصابون.' },
      { german: 'Ich trage den Eimer mit Wasser ins Badezimmer.', arabic: 'أحمل الجردل المملوء بالماء إلى الحمام.' }
    ]
  },
  {
    id: 160,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'das Waschmittel',
    arabic: 'مسحوق الغسيل',
    sentences: [
      { german: 'Das Waschmittel ist neu.', arabic: 'مسحوق الغسيل جديد.' },
      { german: 'Es riecht frisch.', arabic: 'رائحته منعشة.' },
      { german: 'Es steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Welches Waschmittel benutzt du für weiße Wäsche?', arabic: 'أي مسحوق غسيل تستخدم للملابس البيضاء؟' },
      { german: 'Das Waschmittel steht im Bad auf dem Regal.', arabic: 'مسحوق الغسيل يقف في الحمام على الرف.' }
    ]
  },
  {
    id: 161,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Weichspüler',
    arabic: 'منعم الأقمشة',
    sentences: [
      { german: 'Er riecht gut.', arabic: 'رائحته طيبة.' },
      { german: 'Die Flasche ist voll.', arabic: 'الزجاجة ممتلئة.' },
      { german: 'Er steht hier.', arabic: 'هو موجود هنا.' },
      { german: 'Der Weichspüler macht die Wäsche weich und duftend.', arabic: 'منعم الأقمشة يجعل الغسيل ناعمًا وعطرًا.' },
      { german: 'Ich gebe etwas Weichspüler in die Waschmaschine.', arabic: 'أضيف قليلًا من منعم الأقمشة في الغسالة.' }
    ]
  },
  {
    id: 162,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'das Reinigungsmittel',
    arabic: 'مستحضر التنظيف',
    sentences: [
      { german: 'Es hilft gut.', arabic: 'هو يساعد جيدًا.' },
      { german: 'Es steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Es ist stark.', arabic: 'هو قوي.' },
      { german: 'Das Reinigungsmittel steht im Bad unter dem Waschbecken.', arabic: 'مستحضر التنظيف يقف في الحمام تحت المغسلة.' },
      { german: 'Wir benutzen ein mildes Reinigungsmittel für die Möbel.', arabic: 'نستخدم مستحضر تنظيف لطيفًا للأثاث.' }
    ]
  },
  {
    id: 163,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'das Putzmittel',
    arabic: 'منظف',
    sentences: [
      { german: 'Das Putzmittel ist neu.', arabic: 'المنظف جديد.' },
      { german: 'Es ist praktisch.', arabic: 'هو عملي.' },
      { german: 'Es steht hier.', arabic: 'هو موجود هنا.' },
      { german: 'Wir kaufen heute ein gutes Putzmittel für das Bad.', arabic: 'نشتري اليوم منظفًا جيدًا للحمام.' },
      { german: 'Nach dem Putzen stelle ich das Putzmittel zurück.', arabic: 'بعد التنظيف أعيد المنظف إلى مكانه.' }
    ]
  },
  {
    id: 164,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'die Reinigung',
    arabic: 'التنظيف',
    sentences: [
      { german: 'Die Reinigung ist wichtig.', arabic: 'التنظيف مهم.' },
      { german: 'Sie dauert kurz.', arabic: 'هو يستغرق وقتًا قصيرًا.' },
      { german: 'Alles ist sauber.', arabic: 'كل شيء نظيف.' },
      { german: 'Die Reinigung der ganzen Wohnung dauert etwa zwei Stunden.', arabic: 'تنظيف الشقة بالكامل يستغرق نحو ساعتين.' },
      { german: 'Am Samstag machen wir zusammen die Reinigung der Küche.', arabic: 'يوم السبت نقوم معًا بتنظيف المطبخ.' }
    ]
  },
  {
    id: 165,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Schwamm',
    arabic: 'الإسفنجة',
    sentences: [
      { german: 'Der Schwamm ist weich.', arabic: 'الإسفنجة ناعمة.' },
      { german: 'Der Schwamm ist gelb.', arabic: 'الإسفنجة صفراء.' },
      { german: 'Er liegt hier.', arabic: 'هي موضوعة هنا.' },
      { german: 'Der Schwamm liegt in der Küche am Waschbecken.', arabic: 'الإسفنجة موضوعة في المطبخ عند المغسلة.' },
      { german: 'Ich spüle die Teller mit einem weichen Schwamm ab.', arabic: 'أشطف الأطباق بإسفنجة ناعمة.' }
    ]
  },
  {
    id: 166,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'das Putztuch',
    arabic: 'خرقة / قماش التنظيف',
    sentences: [
      { german: 'Das Tuch ist sauber.', arabic: 'قماش التنظيف نظيف.' },
      { german: 'Es ist trocken.', arabic: 'هو جاف.' },
      { german: 'Es liegt dort.', arabic: 'هو موضوع هناك.' },
      { german: 'Ich wische den Spiegel im Bad mit einem Putztuch.', arabic: 'أمسح المرآة في الحمام بقماش التنظيف.' },
      { german: 'Nach dem Staubwischen wasche ich das Putztuch aus.', arabic: 'بعد مسح الغبار أغسل قماش التنظيف.' }
    ]
  },
  {
    id: 167,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Lappen',
    arabic: 'قطعة قماش',
    sentences: [
      { german: 'Der Lappen ist nass.', arabic: 'قطعة القماش مبللة.' },
      { german: 'Der Lappen ist klein.', arabic: 'قطعة القماش صغيرة.' },
      { german: 'Er liegt hier.', arabic: 'هي موضوعة هنا.' },
      { german: 'Ich wische den Tisch nach dem Essen mit einem Lappen ab.', arabic: 'أمسح الطاولة بعد الأكل بقطعة قماش.' },
      { german: 'Mit einem feuchten Lappen mache ich die Fensterbank sauber.', arabic: 'بقطعة قماش مبللة أنظف حافة الشباك.' }
    ]
  },
  {
    id: 168,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Wäscheständer',
    arabic: 'منشر الغسيل',
    sentences: [
      { german: 'Er steht auf dem Balkon.', arabic: 'هو يقف على الشرفة.' },
      { german: 'Er ist voll.', arabic: 'هو ممتلئ.' },
      { german: 'Er ist klappbar.', arabic: 'هو قابل للطي.' },
      { german: 'Die nasse Wäsche hängt heute auf dem Wäscheständer.', arabic: 'الغسيل المبلل معلّق اليوم على منشر الغسيل.' },
      { german: 'Bei Sonne trocknet die Wäsche schnell am Wäscheständer.', arabic: 'في الشمس يجف الغسيل بسرعة على منشر الغسيل.' }
    ]
  },
  {
    id: 169,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'die Wäscheklammer',
    arabic: 'مشبك الغسيل',
    sentences: [
      { german: 'Sie ist klein.', arabic: 'هو صغير.' },
      { german: 'Sie ist bunt.', arabic: 'هو ملون.' },
      { german: 'Sie hält gut.', arabic: 'هو يمسك جيدًا.' },
      { german: 'Gib mir bitte noch zwei Wäscheklammern für die Decke.', arabic: 'أعطني من فضلك مشبكي غسيل إضافيين للبطانية.' },
      { german: 'Die Wäscheklammern liegen in einem Korb am Balkon.', arabic: 'مشابك الغسيل موضوعة في سلة عند الشرفة.' }
    ]
  },
  {
    id: 170,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Staubsaugerbeutel',
    arabic: 'كيس المكنسة الكهربائية',
    sentences: [
      { german: 'Der Beutel ist voll.', arabic: 'الكيس ممتلئ.' },
      { german: 'Er ist neu.', arabic: 'هو جديد.' },
      { german: 'Er passt genau.', arabic: 'هو مناسب تمامًا.' },
      { german: 'Ich wechsle heute den vollen Staubsaugerbeutel aus.', arabic: 'أغيّر اليوم كيس المكنسة الكهربائية الممتلئ.' },
      { german: 'Neue Staubsaugerbeutel liegen im Schrank im Flur.', arabic: 'أكياس مكنسة كهربائية جديدة موجودة في الخزانة بالممر.' }
    ]
  },
  {
    id: 171,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Mülleimer',
    arabic: 'سلة المهملات',
    sentences: [
      { german: 'Der Eimer ist voll.', arabic: 'سلة المهملات ممتلئة.' },
      { german: 'Er steht dort.', arabic: 'هي تقف هناك.' },
      { german: 'Er ist klein.', arabic: 'هي صغيرة.' },
      { german: 'Der kleine Mülleimer steht in der Küche unter der Spüle.', arabic: 'سلة المهملات الصغيرة تقف في المطبخ تحت الحوض.' },
      { german: 'Ich leere den Mülleimer jeden Abend vor dem Schlafengehen.', arabic: 'أفرغ سلة المهملات كل مساء قبل النوم.' }
    ]
  },
  {
    id: 172,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Müll',
    arabic: 'الزبالة',
    sentences: [
      { german: 'Der Müll ist schwer.', arabic: 'الزبالة ثقيلة.' },
      { german: 'Ich bringe ihn weg.', arabic: 'أخرجها للخارج.' },
      { german: 'Er ist im Sack.', arabic: 'هي في الكيس.' },
      { german: 'Ich bringe den Müll am Abend in die Tonne hinaus.', arabic: 'أخرج الزبالة في المساء إلى الحاوية في الخارج.' },
      { german: 'Wir trennen den Müll hier in der Wohnung genau.', arabic: 'نفصل الزبالة هنا في الشقة بدقة.' }
    ]
  },
  {
    id: 173,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'die Müllbeutel',
    arabic: 'أكياس القمامة',
    sentences: [
      { german: 'Sie sind stabil.', arabic: 'هي متينة.' },
      { german: 'Sie sind schwarz.', arabic: 'هي سوداء.' },
      { german: 'Sie sind hier.', arabic: 'هي هنا.' },
      { german: 'Die neuen Müllbeutel liegen im Schrank in der Küche.', arabic: 'أكياس القمامة الجديدة موجودة في الخزانة بالمطبخ.' },
      { german: 'Ich ziehe einen festen Müllbeutel in den Eimer.', arabic: 'أركّب كيس قمامة متينًا في السلة.' }
    ]
  },
  {
    id: 174,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Kleiderbügel',
    arabic: 'الشماعة',
    sentences: [
      { german: 'Er ist aus Holz.', arabic: 'هي من الخشب.' },
      { german: 'Er hängt dort.', arabic: 'هي معلّقة هناك.' },
      { german: 'Er ist praktisch.', arabic: 'هي عملية.' },
      { german: 'Das Hemd hängt ordentlich auf einem Kleiderbügel.', arabic: 'القميص معلّق بترتيب على شماعة.' },
      { german: 'Im Kleiderschrank hängen viele Kleiderbügel nebeneinander.', arabic: 'في دولاب الملابس تعلق شماعات كثيرة بجانب بعضها.' }
    ]
  },
  {
    id: 175,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Haken',
    arabic: 'الخطاف',
    sentences: [
      { german: 'Der Haken ist fest.', arabic: 'الخطاف ثابت.' },
      { german: 'Er ist an der Wand.', arabic: 'هو على الحائط.' },
      { german: 'Er ist klein.', arabic: 'هو صغير.' },
      { german: 'Der Schlüssel hängt im Flur an einem kleinen Haken.', arabic: 'المفتاح معلّق في الممر على خطاف صغير.' },
      { german: 'Im Badezimmer hängen zwei Handtücher an dem Haken.', arabic: 'في الحمام تعلق منشفتان على الخطاف.' }
    ]
  },
  {
    id: 176,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'die Box',
    arabic: 'العلبة',
    sentences: [
      { german: 'Die Box ist klein.', arabic: 'العلبة صغيرة.' },
      { german: 'Die Box ist zu.', arabic: 'العلبة مغلقة.' },
      { german: 'Sie steht dort.', arabic: 'هي تقف هناك.' },
      { german: 'In der Box auf dem Regal bewahre ich alte Fotos auf.', arabic: 'في العلبة على الرف أحفظ صورًا قديمة.' },
      { german: 'Wir sortieren kleine Kabel in einer praktischen Box.', arabic: 'نرتب الكابلات الصغيرة في علبة عملية.' }
    ]
  },
  {
    id: 177,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Korb',
    arabic: 'السلة',
    sentences: [
      { german: 'Der Korb ist groß.', arabic: 'السلة كبيرة.' },
      { german: 'Er steht hier.', arabic: 'هي تقف هنا.' },
      { german: 'Er ist voll.', arabic: 'هي ممتلئة.' },
      { german: 'Der Wäschekorb steht im Badezimmer neben der Tür.', arabic: 'سلة الغسيل تقف في الحمام بجوار الباب.' },
      { german: 'Wir sammeln Zeitungen in einem großen Korb.', arabic: 'نجمع الصحف في سلة كبيرة.' }
    ]
  },
  {
    id: 178,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'die Kiste',
    arabic: 'الصندوق',
    sentences: [
      { german: 'Die Kiste ist schwer.', arabic: 'الصندوق ثقيل.' },
      { german: 'Die Kiste ist aus Holz.', arabic: 'الصندوق من الخشب.' },
      { german: 'Sie steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Wir packen Bücher und Hefte in eine stabile Kiste.', arabic: 'نضع الكتب والدفاتر في صندوق متين.' },
      { german: 'Beim Umzug beschriften wir jede Kiste mit dem Zimmer.', arabic: 'عند الانتقال نكتب على كل صندوق اسم الغرفة.' }
    ]
  },
  {
    id: 179,
    categoryNum: 8,
    categoryTitle: 'أدوات النظافة والغسيل والتنظيم',
    german: 'der Schirm',
    arabic: 'المظلة',
    sentences: [
      { german: 'Der Schirm ist groß.', arabic: 'المظلة كبيرة.' },
      { german: 'Der Schirm ist schwarz.', arabic: 'المظلة سوداء.' },
      { german: 'Er steht im Flur.', arabic: 'هي تقف في الممر.' },
      { german: 'Nimm den Schirm mit, draußen regnet es stark.', arabic: 'خذ المظلة معك، ففي الخارج تمطر بغزارة.' },
      { german: 'Nach dem Regen lasse ich den Schirm im Flur trocknen.', arabic: 'بعد المطر أترك المظلة لتجف في الممر.' }
    ]
  },
  {
    id: 180,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'der Garten',
    arabic: 'الحديقة',
    sentences: [
      { german: 'Der Garten ist groß.', arabic: 'الحديقة كبيرة.' },
      { german: 'Der Garten ist grün.', arabic: 'الحديقة خضراء.' },
      { german: 'Er ist schön.', arabic: 'هي جميلة.' },
      { german: 'Im Garten hinter dem Haus wachsen viele grüne Bäume.', arabic: 'في الحديقة خلف المنزل تنمو أشجار خضراء كثيرة.' },
      { german: 'Am Wochenende arbeiten wir gern zusammen im Garten.', arabic: 'في عطلة نهاية الأسبوع نحب العمل معًا في الحديقة.' }
    ]
  },
  {
    id: 181,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'der Rasenmäher',
    arabic: 'جازة العشب / آلة قص الحشائش',
    sentences: [
      { german: 'Er ist laut.', arabic: 'هي عالية الصوت.' },
      { german: 'Er steht im Garten.', arabic: 'هي تقف في الحديقة.' },
      { german: 'Er funktioniert.', arabic: 'هي تعمل.' },
      { german: 'Mit dem Rasenmäher mähen wir im Sommer das Gras.', arabic: 'بآلة قص الحشائش نقص العشب في الصيف.' },
      { german: 'Nach der Gartenarbeit stellen wir den Rasenmäher ab.', arabic: 'بعد العمل في الحديقة نوقف آلة قص الحشائش.' }
    ]
  },
  {
    id: 182,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'der Gartenschlauch',
    arabic: 'خرطوم المياه للحديقة',
    sentences: [
      { german: 'Der Schlauch ist lang.', arabic: 'الخرطوم طويل.' },
      { german: 'Er ist grün.', arabic: 'هو أخضر.' },
      { german: 'Er liegt dort.', arabic: 'هو موضوع هناك.' },
      { german: 'Der lange Gartenschlauch liegt auf dem Rasen im Garten.', arabic: 'خرطوم المياه الطويل موضوع على العشب في الحديقة.' },
      { german: 'Mit dem Gartenschlauch gießen wir abends die Pflanzen.', arabic: 'بخرطوم المياه نسقي النباتات في المساء.' }
    ]
  },
  {
    id: 183,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'die Schaufel',
    arabic: 'المجرفة',
    sentences: [
      { german: 'Die Schaufel ist schwer.', arabic: 'المجرفة ثقيلة.' },
      { german: 'Sie liegt dort.', arabic: 'هي موضوعة هناك.' },
      { german: 'Sie ist aus Metall.', arabic: 'هي من المعدن.' },
      { german: 'Er gräbt im Garten ein Loch mit der Schaufel.', arabic: 'هو يحفر في الحديقة حفرة بالمجرفة.' },
      { german: 'Wir legen Erde in den Blumentopf mit einer Schaufel.', arabic: 'نضع ترابًا في أصيص الزرع بمجرفة.' }
    ]
  },
  {
    id: 184,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'die Gießkanne',
    arabic: 'مرش النباتات / إبريق السقي',
    sentences: [
      { german: 'Sie ist voll.', arabic: 'هو ممتلئ.' },
      { german: 'Sie ist grün.', arabic: 'هو أخضر.' },
      { german: 'Sie steht hier.', arabic: 'هو يقف هنا.' },
      { german: 'Ich gieße die Blumen auf dem Balkon mit der Gießkanne.', arabic: 'أسقي الزهور على الشرفة بإبريق السقي.' },
      { german: 'In der Gießkanne ist kühles Wasser für die Pflanzen.', arabic: 'في إبريق السقي ماء بارد للنباتات.' }
    ]
  },
  {
    id: 185,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'die Heckenschere',
    arabic: 'مقص السياج الشجري',
    sentences: [
      { german: 'Sie ist scharf.', arabic: 'هو حاد.' },
      { german: 'Sie liegt dort.', arabic: 'هو موضوع هناك.' },
      { german: 'Sie ist lang.', arabic: 'هو طويل.' },
      { german: 'Die Heckenschere ist sehr scharf und schneidet gut.', arabic: 'مقص السياج الشجري حاد جدًا ويقص جيدًا.' },
      { german: 'Im Frühling schneiden wir die Hecke mit der Heckenschere.', arabic: 'في الربيع نُهذّب السياج الشجري بمقص السياج.' }
    ]
  },
  {
    id: 186,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'die Schubkarre',
    arabic: 'عربة اليد للحديقة',
    sentences: [
      { german: 'Sie ist praktisch.', arabic: 'هي عملية.' },
      { german: 'Sie steht im Garten.', arabic: 'هي تقف في الحديقة.' },
      { german: 'Sie ist schwer.', arabic: 'هي ثقيلة.' },
      { german: 'Wir fahren die Erde im Garten in der Schubkarre.', arabic: 'ننقل التراب في الحديقة بعربة اليد.' },
      { german: 'Mit der Schubkarre transportieren wir Steine und Blätter.', arabic: 'بعربة اليد ننقل الحجارة والأوراق.' }
    ]
  },
  {
    id: 187,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'der Blumentopf',
    arabic: 'وعاء النباتات / أصيص الزرع',
    sentences: [
      { german: 'Er ist aus Ton.', arabic: 'هو من الفخار.' },
      { german: 'Er steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Er ist klein.', arabic: 'هو صغير.' },
      { german: 'Der Blumentopf mit der Blume steht auf dem Balkon.', arabic: 'أصيص الزرع الذي به الزهرة يقف على الشرفة.' },
      { german: 'Auf der Fensterbank stehen drei kleine Blumentöpfe.', arabic: 'على حافة الشباك تقف ثلاثة أصص زرع صغيرة.' }
    ]
  },
  {
    id: 188,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'die Harke',
    arabic: 'المشط / المذراة الزراعية',
    sentences: [
      { german: 'Sie liegt im Garten.', arabic: 'هي موضوعة في الحديقة.' },
      { german: 'Sie ist lang.', arabic: 'هي طويلة.' },
      { german: 'Sie ist praktisch.', arabic: 'هي عملية.' },
      { german: 'Mit der Harke sammeln wir im Herbst das Laub.', arabic: 'بالمذراة الزراعية نجمع في الخريف الأوراق المتساقطة.' },
      { german: 'Nach der Arbeit lehne ich die Harke an die Wand.', arabic: 'بعد العمل أسند المذراة الزراعية على الحائط.' }
    ]
  },
  {
    id: 189,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'die Gartenbank',
    arabic: 'مقعد الحديقة',
    sentences: [
      { german: 'Sie ist aus Holz.', arabic: 'هو من الخشب.' },
      { german: 'Sie steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Sie ist lang.', arabic: 'هو طويل.' },
      { german: 'Auf der Gartenbank im Schatten kann man schön sitzen.', arabic: 'على مقعد الحديقة في الظل يمكن الجلوس بشكل لطيف.' },
      { german: 'Am Nachmittag lese ich gern auf der Gartenbank.', arabic: 'بعد الظهر أحب القراءة على مقعد الحديقة.' }
    ]
  },
  {
    id: 190,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'die Bank',
    arabic: 'الكنبة الخارجية / البنك',
    sentences: [
      { german: 'Sie steht im Hof.', arabic: 'هي تقف في الفناء.' },
      { german: 'Die Bank ist offen.', arabic: 'البنك مفتوح.' },
      { german: 'Sie ist lang.', arabic: 'هي طويلة.' },
      { german: 'Wir setzen uns am Abend auf die Bank im Hof.', arabic: 'نجلس في المساء على الكنبة الخارجية في الفناء.' },
      { german: 'Die Bank öffnet morgens um neun Uhr.', arabic: 'يفتح البنك صباحًا في التاسعة.' }
    ]
  },
  {
    id: 191,
    categoryNum: 9,
    categoryTitle: 'أدوات الحديقة والزراعة',
    german: 'der Grill',
    arabic: 'شواية الحديقة',
    sentences: [
      { german: 'Der Grill ist heiß.', arabic: 'الشواية ساخنة.' },
      { german: 'Er steht im Garten.', arabic: 'هي تقف في الحديقة.' },
      { german: 'Er ist neu.', arabic: 'هي جديدة.' },
      { german: 'Am Wochenende machen wir im Garten den Grill an.', arabic: 'في عطلة نهاية الأسبوع نشغّل الشواية في الحديقة.' },
      { german: 'Wir grillen gern mit Freunden auf der Terrasse.', arabic: 'نحب الشواء مع الأصدقاء على التراس.' }
    ]
  },
  {
    id: 192,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'das Werkzeug',
    arabic: 'الأدوات',
    sentences: [
      { german: 'Das Werkzeug ist hier.', arabic: 'الأدوات هنا.' },
      { german: 'Es ist schwer.', arabic: 'هي ثقيلة.' },
      { german: 'Es liegt im Keller.', arabic: 'هي موجودة في القبو.' },
      { german: 'Mein Werkzeug liegt ordentlich sortiert im Keller.', arabic: 'أدواتي موضوعة ومرتبة بدقة في القبو.' },
      { german: 'Für die Reparatur hole ich schnell mein Werkzeug.', arabic: 'من أجل الإصلاح أحضر أدواتي بسرعة.' }
    ]
  },
  {
    id: 193,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'der Hammer',
    arabic: 'المطرقة',
    sentences: [
      { german: 'Der Hammer ist schwer.', arabic: 'المطرقة ثقيلة.' },
      { german: 'Er liegt dort.', arabic: 'هي موضوعة هناك.' },
      { german: 'Er ist aus Metall.', arabic: 'هي من المعدن.' },
      { german: 'Ich brauche einen Hammer für den Nagel an der Wand.', arabic: 'أحتاج مطرقة للمسمار الموجود على الحائط.' },
      { german: 'Mit dem Hammer schlage ich den Nagel vorsichtig ein.', arabic: 'بالمطرقة أدق المسمار بحذر.' }
    ]
  },
  {
    id: 194,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'der Schraubenzieher',
    arabic: 'المفك / مفك البراغي',
    sentences: [
      { german: 'Er ist klein.', arabic: 'هو صغير.' },
      { german: 'Er liegt hier.', arabic: 'هو موضوع هنا.' },
      { german: 'Er hilft gut.', arabic: 'هو يساعد جيدًا.' },
      { german: 'Mit dem Schraubenzieher öffne ich das kleine Fach.', arabic: 'بالمفك أفتح الدرج أو الصندوق الصغير.' },
      { german: 'Ich ziehe die Schraube mit dem Schraubenzieher fest.', arabic: 'أربط البرغي بإحكام بالمفك.' }
    ]
  },
  {
    id: 195,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'die Zange',
    arabic: 'الزردية / الكماشة',
    sentences: [
      { german: 'Die Zange ist stark.', arabic: 'الكماشة قوية.' },
      { german: 'Sie liegt dort.', arabic: 'هي موضوعة هناك.' },
      { german: 'Sie ist aus Stahl.', arabic: 'هي من الفولاذ.' },
      { german: 'Die Zange liegt auf der Werkbank im Keller.', arabic: 'الكماشة موضوعة على طاولة العمل في القبو.' },
      { german: 'Mit der Zange halte ich den dünnen Draht fest.', arabic: 'بالكماشة أمسك السلك الرفيع بإحكام.' }
    ]
  },
  {
    id: 196,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'die Bohrmaschine',
    arabic: 'مثقاب الكهرباء / الشنيور',
    sentences: [
      { german: 'Sie ist laut.', arabic: 'هو عالي الصوت.' },
      { german: 'Sie funktioniert.', arabic: 'هو يعمل.' },
      { german: 'Sie ist schwer.', arabic: 'هو ثقيل.' },
      { german: 'Wir brauchen eine Bohrmaschine für das Loch in der Wand.', arabic: 'نحتاج مثقابًا كهربائيًا للثقب في الجدار.' },
      { german: 'Ich bohre vorsichtig ein Loch für das Regal.', arabic: 'أثقب بحذر مكانًا للرف.' }
    ]
  },
  {
    id: 197,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'die Schraube',
    arabic: 'المسمار القلاووظ / البرغي',
    sentences: [
      { german: 'Die Schraube ist klein.', arabic: 'البرغي صغير.' },
      { german: 'Sie ist locker.', arabic: 'هو مرتخٍ.' },
      { german: 'Sie liegt hier.', arabic: 'هو موجود هنا.' },
      { german: 'Die Schraube am Stuhl ist leider etwas locker.', arabic: 'البرغي في الكرسي مرتخٍ قليلًا للأسف.' },
      { german: 'Wir drehen die Schraube fest, damit nichts wackelt.', arabic: 'نربط البرغي بإحكام حتى لا يهتز شيء.' }
    ]
  },
  {
    id: 198,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'der Nagel',
    arabic: 'المسمار العادي',
    sentences: [
      { german: 'Der Nagel ist spitz.', arabic: 'المسمار مدبب.' },
      { german: 'Er ist aus Eisen.', arabic: 'هو من الحديد.' },
      { german: 'Er ist in der Wand.', arabic: 'هو في الحائط.' },
      { german: 'Ich schlage einen kleinen Nagel in die Wand für das Bild.', arabic: 'أدق مسمارًا صغيرًا في الحائط من أجل اللوحة.' },
      { german: 'Der Nagel hält das Bild sicher an der Wand.', arabic: 'المسمار يثبّت اللوحة بأمان على الحائط.' }
    ]
  },
  {
    id: 199,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'die Leiter',
    arabic: 'السلم المتنقل',
    sentences: [
      { german: 'Die Leiter ist hoch.', arabic: 'السلم المتنقل عالٍ.' },
      { german: 'Sie steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Sie ist stabil.', arabic: 'هو متين.' },
      { german: 'Für die Lampe an der Decke hole ich die Leiter.', arabic: 'من أجل المصباح الموجود في السقف أحضر السلم المتنقل.' },
      { german: 'Ich steige vorsichtig auf die Leiter und wechsle die Birne.', arabic: 'أصعد بحذر على السلم المتنقل وأغيّر اللمبة.' }
    ]
  },
  {
    id: 200,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'das Klebeband',
    arabic: 'شريط اللصق',
    sentences: [
      { german: 'Es klebt gut.', arabic: 'هو يلتصق جيدًا.' },
      { german: 'Es ist durchsichtig.', arabic: 'هو شفاف.' },
      { german: 'Es liegt hier.', arabic: 'هو موضوع هنا.' },
      { german: 'Wir kleben den Karton beim Umzug mit Klebeband zu.', arabic: 'نغلق الكرتون عند الانتقال بشريط اللصق.' },
      { german: 'Das Klebeband liegt auf dem Tisch neben der Schere.', arabic: 'شريط اللصق موضوع على الطاولة بجوار المقص.' }
    ]
  },
  {
    id: 201,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'die Säge',
    arabic: 'المنشار',
    sentences: [
      { german: 'Die Säge ist scharf.', arabic: 'المنشار حاد.' },
      { german: 'Sie liegt im Keller.', arabic: 'هو موضوع في القبو.' },
      { german: 'Sie ist lang.', arabic: 'هو طويل.' },
      { german: 'Mit der Säge schneiden wir das Holz für das Regal.', arabic: 'بالمنشار نقطع الخشب من أجل الرف.' },
      { german: 'Ich arbeite mit der Säge immer sehr vorsichtig.', arabic: 'أعمل بالمنشار دائمًا بحذر شديد.' }
    ]
  },
  {
    id: 202,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'der Zollstock',
    arabic: 'شريط القياس الخشبي / المتر',
    sentences: [
      { german: 'Er ist gelb.', arabic: 'هو أصفر.' },
      { german: 'Er liegt hier.', arabic: 'هو موضوع هنا.' },
      { german: 'Er ist praktisch.', arabic: 'هو عملي.' },
      { german: 'Ich messe den Schrank im Zimmer mit dem Zollstock.', arabic: 'أقيس الدولاب في الغرفة بشريط القياس.' },
      { german: 'Vor dem Kauf messen wir die Wand mit dem Zollstock.', arabic: 'قبل الشراء نقيس الحائط بشريط القياس.' }
    ]
  },
  {
    id: 203,
    categoryNum: 10,
    categoryTitle: 'أدوات الصيانة والورشة المنزلية',
    german: 'die Taschenlampe',
    arabic: 'الكشاف اليدوي',
    sentences: [
      { german: 'Sie ist hell.', arabic: 'هو مضيء.' },
      { german: 'Sie ist klein.', arabic: 'هو صغير.' },
      { german: 'Die Batterie ist voll.', arabic: 'البطارية ممتلئة.' },
      { german: 'Bei Stromausfall hilft uns im Flur die Taschenlampe.', arabic: 'عند انقطاع الكهرباء يساعدنا في الممر الكشاف اليدوي.' },
      { german: 'Ich nehme die Taschenlampe mit in den dunklen Keller.', arabic: 'آخذ الكشاف اليدوي معي إلى القبو المظلم.' }
    ]
  },
  {
    id: 204,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'der Computer',
    arabic: 'الحاسوب / الكمبيوتر',
    sentences: [
      { german: 'Der Computer ist neu.', arabic: 'الكمبيوتر جديد.' },
      { german: 'Er ist schnell.', arabic: 'هو سريع.' },
      { german: 'Er steht hier.', arabic: 'هو يقف هنا.' },
      { german: 'Der Computer steht im Arbeitszimmer auf dem Schreibtisch.', arabic: 'الكمبيوتر موجود في غرفة المكتب على المكتب.' },
      { german: 'Ich arbeite jeden Tag mehrere Stunden am Computer.', arabic: 'أعمل كل يوم عدة ساعات على الكمبيوتر.' }
    ]
  },
  {
    id: 205,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'der Laptop',
    arabic: 'الحاسوب المحمول',
    sentences: [
      { german: 'Der Laptop ist leicht.', arabic: 'اللابتوب خفيف.' },
      { german: 'Der Akku hält lange.', arabic: 'البطارية تدوم طويلًا.' },
      { german: 'Er liegt dort.', arabic: 'هو موضوع هناك.' },
      { german: 'Ich nehme meinen Laptop fast überall mit hin.', arabic: 'آخذ اللابتوب الخاص بي معي في كل مكان تقريبًا.' },
      { german: 'Abends schreibe ich noch kurz am Laptop auf dem Sofa.', arabic: 'في المساء أكتب قليلًا على اللابتوب فوق الأريكة.' }
    ]
  },
  {
    id: 206,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'der Drucker',
    arabic: 'الطابعة',
    sentences: [
      { german: 'Der Drucker ist neu.', arabic: 'الطابعة جديدة.' },
      { german: 'Er druckt schnell.', arabic: 'هي تطبع بسرعة.' },
      { german: 'Er steht dort.', arabic: 'هي تقف هناك.' },
      { german: 'Der Drucker im Büro braucht heute neues Papier.', arabic: 'الطابعة في المكتب تحتاج اليوم ورقًا جديدًا.' },
      { german: 'Ich drucke das Dokument gleich am Drucker aus.', arabic: 'أطبع المستند فورًا على الطابعة.' }
    ]
  },
  {
    id: 207,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'der Schreibtisch',
    arabic: 'مكتب العمل',
    sentences: [
      { german: 'Der Schreibtisch ist groß.', arabic: 'المكتب كبير.' },
      { german: 'Er ist aufgeräumt.', arabic: 'هو مرتب.' },
      { german: 'Er steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Mein Schreibtisch steht im Zimmer direkt am Fenster.', arabic: 'مكتبي موجود في الغرفة عند النافذة مباشرة.' },
      { german: 'Auf dem Schreibtisch liegen meine Bücher und Hefte.', arabic: 'على المكتب توجد كتبي ودفاتري.' }
    ]
  },
  {
    id: 208,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'der Bürostuhl',
    arabic: 'كرسي المكتب',
    sentences: [
      { german: 'Er ist bequem.', arabic: 'هو مريح.' },
      { german: 'Er ist schwarz.', arabic: 'هو أسود.' },
      { german: 'Er steht hier.', arabic: 'هو يقف هنا.' },
      { german: 'Der Bürostuhl lässt sich leicht hoch und runter stellen.', arabic: 'يمكن رفع كرسي المكتب وخفضه بسهولة.' },
      { german: 'Auf dem Bürostuhl sitze ich beim Lernen sehr gut.', arabic: 'على كرسي المكتب أجلس بشكل مريح جدًا أثناء المذاكرة.' }
    ]
  },
  {
    id: 209,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'die Schreibtischlampe',
    arabic: 'مصباح المكتب',
    sentences: [
      { german: 'Sie ist hell.', arabic: 'هو مضيء.' },
      { german: 'Sie steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Sie ist an.', arabic: 'هو شغّال.' },
      { german: 'Beim Lernen am Abend mache ich die Schreibtischlampe an.', arabic: 'أثناء المذاكرة في المساء أشغّل مصباح المكتب.' },
      { german: 'Die Schreibtischlampe beleuchtet genau meinen Arbeitsplatz.', arabic: 'مصباح المكتب يضيء مكان عملي بدقة.' }
    ]
  },
  {
    id: 210,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'das Papier',
    arabic: 'الورق',
    sentences: [
      { german: 'Das Papier ist weiß.', arabic: 'الورق أبيض.' },
      { german: 'Es ist dünn.', arabic: 'هو رقيق.' },
      { german: 'Es liegt hier.', arabic: 'هو موضوع هنا.' },
      { german: 'Wir haben im Schrank noch genug weißes Papier.', arabic: 'لدينا في الخزانة ورق أبيض كافٍ بعد.' },
      { german: 'Ich schreibe meine Notizen auf ein Blatt Papier.', arabic: 'أكتب ملاحظاتي على ورقة.' }
    ]
  },
  {
    id: 211,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'der Kugelschreiber',
    arabic: 'القلم الجاف',
    sentences: [
      { german: 'Er schreibt blau.', arabic: 'هو يكتب بالأزرق.' },
      { german: 'Er liegt hier.', arabic: 'هو موضوع هنا.' },
      { german: 'Er ist neu.', arabic: 'هو جديد.' },
      { german: 'Hast du bitte einen Kugelschreiber für mich dabei?', arabic: 'هل معك من فضلك قلم جاف لي؟' },
      { german: 'Ich unterschreibe das Formular mit einem Kugelschreiber.', arabic: 'أوقّع الاستمارة بقلم جاف.' }
    ]
  },
  {
    id: 212,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'die Schere',
    arabic: 'المقص المكتبي',
    sentences: [
      { german: 'Die Schere ist scharf.', arabic: 'المقص حاد.' },
      { german: 'Sie liegt dort.', arabic: 'هو موضوع هناك.' },
      { german: 'Sie ist klein.', arabic: 'هو صغير.' },
      { german: 'Ich schneide das Blatt Papier vorsichtig mit der Schere.', arabic: 'أقص ورقة الورق بحذر بالمقص.' },
      { german: 'Die Schere liegt in der Schublade vom Schreibtisch.', arabic: 'المقص موضوع في درج المكتب.' }
    ]
  },
  {
    id: 213,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'der Router',
    arabic: 'راوتر الإنترنت',
    sentences: [
      { german: 'Der Router ist an.', arabic: 'الراوتر يعمل.' },
      { german: 'Er steht im Flur.', arabic: 'هو موجود في الممر.' },
      { german: 'Das Internet geht gut.', arabic: 'الإنترنت يعمل جيدًا.' },
      { german: 'Der Router steht im Flur in der Mitte der Wohnung.', arabic: 'الراوتر يقف في الممر في منتصف الشقة.' },
      { german: 'Wenn das Internet langsam ist, starte ich den Router neu.', arabic: 'إذا كان الإنترنت بطيئًا أعيد تشغيل الراوتر.' }
    ]
  },
  {
    id: 214,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'die Tastatur',
    arabic: 'لوحة المفاتيح',
    sentences: [
      { german: 'Sie ist leise.', arabic: 'هي هادئة.' },
      { german: 'Sie ist schwarz.', arabic: 'هي سوداء.' },
      { german: 'Sie liegt hier.', arabic: 'هي موضوعة هنا.' },
      { german: 'Die Tastatur auf meinem Schreibtisch ist kabellos.', arabic: 'لوحة المفاتيح على مكتبي لاسلكية.' },
      { german: 'Ich tippe schnell und gerne auf dieser Tastatur.', arabic: 'أكتب بسرعة وبمتعة على لوحة المفاتيح هذه.' }
    ]
  },
  {
    id: 215,
    categoryNum: 11,
    categoryTitle: 'مستلزمات مكتب العمل والتكنولوجيا',
    german: 'die Maus',
    arabic: 'فأرة الحاسوب',
    sentences: [
      { german: 'Sie ist klein.', arabic: 'هي صغيرة.' },
      { german: 'Sie funktioniert gut.', arabic: 'هي تعمل جيدًا.' },
      { german: 'Sie liegt dort.', arabic: 'هي موضوعة هناك.' },
      { german: 'Die Maus liegt rechts neben der Tastatur auf dem Tisch.', arabic: 'الفأرة تقع يمين لوحة المفاتيح على الطاولة.' },
      { german: 'Ich bewege die Maus ganz leicht über das Pad.', arabic: 'أحرّك الفأرة بخفة تامة فوق اللوحة.' }
    ]
  },
  {
    id: 216,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'das Spiel',
    arabic: 'اللعبة',
    sentences: [
      { german: 'Das Spiel ist lustig.', arabic: 'اللعبة مسلية.' },
      { german: 'Das Spiel ist leicht.', arabic: 'اللعبة سهلة.' },
      { german: 'Es macht Spaß.', arabic: 'هي ممتعة.' },
      { german: 'Das neue Spiel macht am Abend allen viel Spaß.', arabic: 'اللعبة الجديدة ممتعة للجميع في المساء.' },
      { german: 'Wir erklären zuerst die Regeln für das Spiel.', arabic: 'نشرح أولًا قواعد اللعبة.' }
    ]
  },
  {
    id: 217,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'das Brettspiel',
    arabic: 'لعبة لوحية',
    sentences: [
      { german: 'Es ist spannend.', arabic: 'هي مشوّقة.' },
      { german: 'Es liegt dort.', arabic: 'هي موضوعة هناك.' },
      { german: 'Wir spielen gern.', arabic: 'نحب اللعب.' },
      { german: 'Wir spielen am Freitagabend gern ein Brettspiel zusammen.', arabic: 'نحب في مساء الجمعة لعب لعبة لوحية معًا.' },
      { german: 'Das Brettspiel liegt im Schrank im Wohnzimmer.', arabic: 'اللعبة اللوحية موجودة في الخزانة في غرفة المعيشة.' }
    ]
  },
  {
    id: 218,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'die Spielkonsole',
    arabic: 'جهاز ألعاب الفيديو',
    sentences: [
      { german: 'Sie ist neu.', arabic: 'هو جديد.' },
      { german: 'Sie ist an.', arabic: 'هو شغّال.' },
      { german: 'Sie steht dort.', arabic: 'هو يقف هناك.' },
      { german: 'Die Spielkonsole ist mit dem Fernseher verbunden.', arabic: 'جهاز ألعاب الفيديو متصل بالتلفزيون.' },
      { german: 'Am Wochenende spielen wir zu zweit an der Spielkonsole.', arabic: 'في عطلة نهاية الأسبوع نلعب معًا على جهاز الألعاب.' }
    ]
  },
  {
    id: 219,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'der Controller',
    arabic: 'يد التحكم / ذراع الألعاب',
    sentences: [
      { german: 'Er ist kabellos.', arabic: 'هي لاسلكية.' },
      { german: 'Er liegt hier.', arabic: 'هي موضوعة هنا.' },
      { german: 'Er funktioniert.', arabic: 'هي تعمل.' },
      { german: 'Gib mir bitte den zweiten Controller für das Spiel.', arabic: 'أعطني من فضلك ذراع التحكم الثاني للعبة.' },
      { german: 'Ich lade den Controller nach dem Spielen wieder auf.', arabic: 'أشحن ذراع التحكم بعد اللعب مرة أخرى.' }
    ]
  },
  {
    id: 220,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'die Spielkarte',
    arabic: 'ورقة اللعب / الكوتشينة',
    sentences: [
      { german: 'Sie ist bunt.', arabic: 'هي ملونة.' },
      { german: 'Sie liegt dort.', arabic: 'هي موضوعة هناك.' },
      { german: 'Wir spielen Karten.', arabic: 'نلعب الورق.' },
      { german: 'Wir mischen die Spielkarten vor der Runde gut.', arabic: 'نخلط أوراق اللعب جيدًا قبل الجولة.' },
      { german: 'Die Spielkarten liegen auf dem Tisch im Wohnzimmer.', arabic: 'أوراق اللعب موضوعة على الطاولة في غرفة المعيشة.' }
    ]
  },
  {
    id: 221,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'das Puzzle',
    arabic: 'لعبة التركيب / البازل',
    sentences: [
      { german: 'Das Puzzle ist groß.', arabic: 'البازل كبير.' },
      { german: 'Es ist bunt.', arabic: 'هو ملون.' },
      { german: 'Es liegt auf dem Tisch.', arabic: 'هو موضوع على الطاولة.' },
      { german: 'Das Puzzle hat tausend kleine Teile für den Tisch.', arabic: 'البازل مكوّن من ألف قطعة صغيرة للطاولة.' },
      { german: 'Wir bauen am Nachmittag zusammen an dem Puzzle.', arabic: 'نعمل معًا بعد الظهر على تركيب البازل.' }
    ]
  },
  {
    id: 222,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'der Ball',
    arabic: 'الكرة',
    sentences: [
      { german: 'Der Ball ist rund.', arabic: 'الكرة مستديرة.' },
      { german: 'Der Ball ist leicht.', arabic: 'الكرة خفيفة.' },
      { german: 'Er liegt im Garten.', arabic: 'هي في الحديقة.' },
      { german: 'Die Kinder spielen am Nachmittag mit dem Ball im Hof.', arabic: 'الأطفال يلعبون بعد الظهر بالكرة في الفناء.' },
      { german: 'Pass auf, der Ball fliegt in Richtung Garten.', arabic: 'انتبه، الكرة تطير باتجاه الحديقة.' }
    ]
  },
  {
    id: 223,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'die Puppe',
    arabic: 'الدمية / العروسة',
    sentences: [
      { german: 'Die Puppe ist klein.', arabic: 'الدمية صغيرة.' },
      { german: 'Sie ist schön.', arabic: 'هي جميلة.' },
      { german: 'Sie sitzt dort.', arabic: 'هي تجلس هناك.' },
      { german: 'Die kleine Puppe sitzt im Kinderzimmer auf dem Bett.', arabic: 'الدمية الصغيرة تجلس في غرفة الأطفال على السرير.' },
      { german: 'Das Kind spielt jeden Tag gern mit seiner Puppe.', arabic: 'الطفل يلعب كل يوم بسعادة مع دميته.' }
    ]
  },
  {
    id: 224,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'das Buch',
    arabic: 'الكتاب',
    sentences: [
      { german: 'Das Buch ist spannend.', arabic: 'الكتاب مشوّق.' },
      { german: 'Das Buch ist neu.', arabic: 'الكتاب جديد.' },
      { german: 'Ich lese gern.', arabic: 'أحب القراءة.' },
      { german: 'Ich lese abends im Bett noch zwanzig Seiten im Buch.', arabic: 'أقرأ مساءً في السرير عشرين صفحة إضافية في الكتاب.' },
      { german: 'Mein neues Buch liegt im Regal neben dem Sessel.', arabic: 'كتابي الجديد موضوع على الرف بجوار الكرسي المريح.' }
    ]
  },
  {
    id: 225,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'die Schaukel',
    arabic: 'الأرجوحة',
    sentences: [
      { german: 'Sie hängt im Garten.', arabic: 'هي معلّقة في الحديقة.' },
      { german: 'Sie ist hoch.', arabic: 'هي عالية.' },
      { german: 'Sie ist sicher.', arabic: 'هي آمنة.' },
      { german: 'Die Schaukel hängt im Garten an einem starken Ast.', arabic: 'الأرجوحة معلّقة في الحديقة في فرع شجرة قوي.' },
      { german: 'Die Kinder schaukeln am Nachmittag gern auf der Schaukel.', arabic: 'الأطفال يتأرجحون بعد الظهر بسعادة على الأرجوحة.' }
    ]
  },
  {
    id: 226,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'das Schachspiel',
    arabic: 'لعبة الشطرنج',
    sentences: [
      { german: 'Es ist ruhig.', arabic: 'هي هادئة.' },
      { german: 'Es ist interessant.', arabic: 'هي ممتعة.' },
      { german: 'Es liegt hier.', arabic: 'هي موضوعة هنا.' },
      { german: 'Beim Schachspiel muss man immer gut nachdenken.', arabic: 'في لعبة الشطرنج يجب التفكير جيدًا دائمًا.' },
      { german: 'Wir spielen am Abend eine Runde Schach am Tisch.', arabic: 'نلعب في المساء جولة شطرنج على الطاولة.' }
    ]
  },
  {
    id: 227,
    categoryNum: 12,
    categoryTitle: 'ألعاب وأنشطة التسلية المنزلية',
    german: 'die Tischtennisplatte',
    arabic: 'طاولة تنس الطاولة / البينج بونج',
    sentences: [
      { german: 'Sie steht draußen.', arabic: 'هي تقف في الخارج.' },
      { german: 'Sie ist grün.', arabic: 'هي خضراء.' },
      { german: 'Sie ist lang.', arabic: 'هي طويلة.' },
      { german: 'Die Tischtennisplatte steht im Hof auf dem freien Platz.', arabic: 'طاولة تنس الطاولة تقف في الفناء في الساحة المفتوحة.' },
      { german: 'Am Wochenende spielen wir an der Tischtennisplatte.', arabic: 'في عطلة نهاية الأسبوع نلعب على طاولة تنس الطاولة.' }
    ]
  },
  {
    id: 228,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'das Wohnen',
    arabic: 'السكن',
    sentences: [
      { german: 'Wohnen ist wichtig.', arabic: 'السكن مهم.' },
      { german: 'Es ist ruhig hier.', arabic: 'المكان هادئ هنا.' },
      { german: 'Wir wohnen gern.', arabic: 'نسكن هنا بسرور.' },
      { german: 'Wohnen in der Stadt ist oft teuer und laut.', arabic: 'السكن في المدينة غالبًا مكلف وصاخب.' },
      { german: 'Ein ruhiges Wohnen ist mir im Alltag sehr wichtig.', arabic: 'السكن الهادئ مهم جدًا بالنسبة لي في الحياة اليومية.' }
    ]
  },
  {
    id: 229,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'der Briefkasten',
    arabic: 'صندوق البريد',
    sentences: [
      { german: 'Er ist leer.', arabic: 'هو فارغ.' },
      { german: 'Er hängt draußen.', arabic: 'هو معلّق في الخارج.' },
      { german: 'Er ist voll.', arabic: 'هو ممتلئ.' },
      { german: 'Im Briefkasten liegt heute ein wichtiger Brief für dich.', arabic: 'في صندوق البريد توجد اليوم رسالة مهمة لك.' },
      { german: 'Ich leere unseren Briefkasten jeden Tag am Nachmittag.', arabic: 'أفرغ صندوق بريدنا كل يوم بعد الظهر.' }
    ]
  },
  {
    id: 230,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'das Stockwerk',
    arabic: 'الطابق',
    sentences: [
      { german: 'Es ist hoch.', arabic: 'هو مرتفع.' },
      { german: 'Es gibt einen Aufzug.', arabic: 'يوجد مصعد.' },
      { german: 'Es ist hell.', arabic: 'هو مضيء.' },
      { german: 'Das Gebäude hat insgesamt fünf Stockwerke mit Aufzug.', arabic: 'المبنى له خمسة طوابق إجمالًا مع مصعد.' },
      { german: 'Unsere Wohnung liegt im dritten Stockwerk rechts.', arabic: 'شقتنا تقع في الطابق الثالث على اليمين.' }
    ]
  },
  {
    id: 231,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'der Stock',
    arabic: 'الدور',
    sentences: [
      { german: 'Es ist der zweite Stock.', arabic: 'هو الدور الثاني.' },
      { german: 'Es ist ruhig.', arabic: 'هو هادئ.' },
      { german: 'Wir gehen hoch.', arabic: 'نصعد للأعلى.' },
      { german: 'Sie wohnt mit ihrer Familie im zweiten Stock.', arabic: 'هي تسكن مع عائلتها في الدور الثاني.' },
      { german: 'Vom vierten Stock hat man eine schöne Aussicht.', arabic: 'من الدور الرابع يوجد إطلالة جميلة.' }
    ]
  },
  {
    id: 232,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Etage',
    arabic: 'الطابق',
    sentences: [
      { german: 'Sie ist oben.', arabic: 'هو في الأعلى.' },
      { german: 'Sie ist hell.', arabic: 'هو مضيء.' },
      { german: 'Wir wohnen hier.', arabic: 'نسكن هنا.' },
      { german: 'Unsere Wohnung liegt in der zweiten Etage vorn.', arabic: 'شقتنا تقع في الطابق الثاني في الأمام.' },
      { german: 'Auf jeder Etage gibt es vier Wohnungen.', arabic: 'في كل طابق توجد أربع شقق.' }
    ]
  },
  {
    id: 233,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'das Erdgeschoss',
    arabic: 'الطابق الأرضي',
    sentences: [
      { german: 'Es ist unten.', arabic: 'هو في الأسفل.' },
      { german: 'Es ist praktisch.', arabic: 'هو عملي.' },
      { german: 'Es hat einen Garten.', arabic: 'له حديقة.' },
      { german: 'Unsere Wohnung ist im Erdgeschoss direkt am Eingang.', arabic: 'شقتنا في الطابق الأرضي مباشرة عند المدخل.' },
      { german: 'Im Erdgeschoss braucht man keinen Aufzug für den Einkauf.', arabic: 'في الطابق الأرضي لا تحتاج مصعدًا للتسوق.' }
    ]
  },
  {
    id: 234,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'im ersten Stock',
    arabic: 'في الطابق الأول',
    sentences: [
      { german: 'Das Büro ist dort.', arabic: 'المكتب هناك.' },
      { german: 'Es ist nah.', arabic: 'المكان قريب.' },
      { german: 'Wir gehen hoch.', arabic: 'نصعد للأعلى.' },
      { german: 'Das Büro befindet sich im ersten Stock links.', arabic: 'المكتب يقع في الطابق الأول على اليسار.' },
      { german: 'Die Arztpraxis liegt im ersten Stock über der Apotheke.', arabic: 'العيادة تقع في الطابق الأول فوق الصيدلية.' }
    ]
  },
  {
    id: 235,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Miete',
    arabic: 'الإيجار',
    sentences: [
      { german: 'Die Miete ist fair.', arabic: 'الإيجار مناسب.' },
      { german: 'Sie ist pünktlich.', arabic: 'هو في موعده.' },
      { german: 'Ich zahle sie.', arabic: 'أدفعه.' },
      { german: 'Die Miete bezahlen wir immer am Anfang des Monats.', arabic: 'ندفع الإيجار دائمًا في بداية الشهر.' },
      { german: 'Die Miete für diese Wohnung ist ziemlich hoch.', arabic: 'إيجار هذه الشقة مرتفع إلى حد ما.' }
    ]
  },
  {
    id: 236,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'der Vermieter',
    arabic: 'المؤجر',
    sentences: [
      { german: 'Er ist freundlich.', arabic: 'هو ودود.' },
      { german: 'Er hilft schnell.', arabic: 'هو يساعد بسرعة.' },
      { german: 'Er wohnt hier.', arabic: 'هو يسكن هنا.' },
      { german: 'Der Vermieter ist sehr freundlich und antwortet schnell.', arabic: 'المؤجر ودود جدًا ويرد بسرعة.' },
      { german: 'Bei Problemen rufe ich sofort meinen Vermieter an.', arabic: 'عند وجود مشكلات أتصل فورًا بالمؤجر الخاص بي.' }
    ]
  },
  {
    id: 237,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'der Mieter',
    arabic: 'المستأجر',
    sentences: [
      { german: 'Er ist nett.', arabic: 'هو لطيف.' },
      { german: 'Er ist pünktlich.', arabic: 'هو منضبط في المواعيد.' },
      { german: 'Er sucht eine Wohnung.', arabic: 'هو يبحث عن شقة.' },
      { german: 'Der neue Mieter zieht nächsten Monat in die Wohnung ein.', arabic: 'المستأجر الجديد ينتقل للسكن في الشقة الشهر القادم.' },
      { german: 'Der Mieter pflegt die Wohnung sehr gut und sauber.', arabic: 'المستأجر يعتني بالشقة جيدًا وبنظافة.' }
    ]
  },
  {
    id: 238,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Nebenkosten',
    arabic: 'مصاريف الخدمات / التكاليف الإضافية مع الإيجار',
    sentences: [
      { german: 'Sie sind klar.', arabic: 'هي واضحة.' },
      { german: 'Sie gehören dazu.', arabic: 'هي تندرج ضمن ذلك.' },
      { german: 'Wir prüfen sie.', arabic: 'نراجعها.' },
      { german: 'Die Nebenkosten sind im Mietvertrag genau erklärt.', arabic: 'مصاريف الخدمات موضحة بدقة في عقد الإيجار.' },
      { german: 'Zu den Nebenkosten gehören Wasser, Müll und Heizung.', arabic: 'من ضمن مصاريف الخدمات الماء والقمامة والتدفئة.' }
    ]
  },
  {
    id: 239,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Kaution',
    arabic: 'مبلغ التأمين المسترد',
    sentences: [
      { german: 'Sie ist wichtig.', arabic: 'هو مهم.' },
      { german: 'Wir zahlen sie.', arabic: 'نحن ندفعه.' },
      { german: 'Sie kommt zurück.', arabic: 'هو يُسترد.' },
      { german: 'Wir zahlen beim Einzug zwei Monatsmieten Kaution.', arabic: 'ندفع عند الانتقال للسكن إيجار شهرين كمبلغ تأمين مسترد.' },
      { german: 'Beim Auszug bekommt man die Kaution meist zurück.', arabic: 'عند مغادرة السكن يُسترد مبلغ التأمين غالبًا.' }
    ]
  },
  {
    id: 240,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Anzeige',
    arabic: 'إعلان الشقق',
    sentences: [
      { german: 'Sie ist neu.', arabic: 'هو جديد.' },
      { german: 'Sie ist interessant.', arabic: 'هو مثير للاهتمام.' },
      { german: 'Ich lese sie.', arabic: 'أقرؤه.' },
      { german: 'Ich habe die Anzeige für die Wohnung im Internet gesehen.', arabic: 'رأيت إعلان الشقة على الإنترنت.' },
      { german: 'Nach der Anzeige rufe ich sofort den Vermieter an.', arabic: 'بعد الإعلان أتصل فورًا بالمؤجر.' }
    ]
  },
  {
    id: 241,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Adresse',
    arabic: 'العنوان',
    sentences: [
      { german: 'Die Adresse ist klar.', arabic: 'العنوان واضح.' },
      { german: 'Sie ist neu.', arabic: 'هو جديد.' },
      { german: 'Ich schreibe sie auf.', arabic: 'أكتبه.' },
      { german: 'Kannst du mir bitte deine genaue Adresse geben?', arabic: 'هل يمكنك من فضلك إعطائي عنوانك الدقيق؟' },
      { german: 'Ich schicke dir meine neue Adresse per Nachricht.', arabic: 'أرسل لك عنواني الجديد في رسالة.' }
    ]
  },
  {
    id: 242,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'der Umzug',
    arabic: 'الانتقال (من بيت لبيت)',
    sentences: [
      { german: 'Der Umzug ist bald.', arabic: 'الانتقال قريبًا.' },
      { german: 'Er ist anstrengend.', arabic: 'هو مرهق.' },
      { german: 'Freunde helfen.', arabic: 'الأصدقاء يساعدون.' },
      { german: 'Der Umzug in die neue Wohnung ist am Samstag.', arabic: 'الانتقال إلى الشقة الجديدة يوم السبت.' },
      { german: 'Für den Umzug packen wir schon viele Kisten ein.', arabic: 'للانتقال نحزم بالفعل صناديق كثيرة.' }
    ]
  },
  {
    id: 243,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'das Einfamilienhaus',
    arabic: 'فيلا / بيت عائلي',
    sentences: [
      { german: 'Es ist groß.', arabic: 'هو كبير.' },
      { german: 'Es hat einen Garten.', arabic: 'له حديقة.' },
      { german: 'Es ist ruhig.', arabic: 'هو هادئ.' },
      { german: 'Sie leben in einem schönen Einfamilienhaus mit Garten.', arabic: 'هم يعيشون في بيت عائلي جميل بحديقة.' },
      { german: 'Ein Einfamilienhaus bietet viel Platz für die Familie.', arabic: 'البيت العائلي يوفر مساحة كبيرة للعائلة.' }
    ]
  },
  {
    id: 244,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'das Studentenwohnheim',
    arabic: 'السكن الجامعي',
    sentences: [
      { german: 'Es ist nah an der Uni.', arabic: 'هو قريب من الجامعة.' },
      { german: 'Es ist günstig.', arabic: 'هو مناسب التكلفة.' },
      { german: 'Er wohnt dort.', arabic: 'هو يسكن هناك.' },
      { german: 'Er wohnt im Semester gern im Studentenwohnheim.', arabic: 'هو يسكن خلال الفصل الدراسي بسرور في السكن الجامعي.' },
      { german: 'Im Studentenwohnheim lernt man schnell andere Studenten kennen.', arabic: 'في السكن الجامعي تتعرف بسرعة على طلاب آخرين.' }
    ]
  },
  {
    id: 245,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die WG',
    arabic: 'سكن مشترك',
    sentences: [
      { german: 'Die WG ist lustig.', arabic: 'السكن المشترك مرح.' },
      { german: 'Wir sind zu dritt.', arabic: 'نحن ثلاثة.' },
      { german: 'Es ist praktisch.', arabic: 'هو عملي.' },
      { german: 'In einer WG teilt man Küche, Bad und oft den Flur.', arabic: 'في السكن المشترك يتقاسم الناس المطبخ والحمام وغالبًا الممر.' },
      { german: 'Ich wohne seit einem Jahr in einer netten WG.', arabic: 'أسكن منذ سنة في سكن مشترك لطيف.' }
    ]
  },
  {
    id: 246,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'das Hotel',
    arabic: 'الفندق',
    sentences: [
      { german: 'Das Hotel ist zentral.', arabic: 'الفندق مركزي.' },
      { german: 'Es ist sauber.', arabic: 'هو نظيف.' },
      { german: 'Wir bleiben hier.', arabic: 'نحن نقيم هنا.' },
      { german: 'Wir übernachten auf der Reise in einem kleinen Hotel.', arabic: 'نبيت أثناء الرحلة في فندق صغير.' },
      { german: 'Im Hotel gibt es morgens ein gutes Frühstück.', arabic: 'في الفندق يوجد في الصباح فطور جيد.' }
    ]
  },
  {
    id: 247,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Straße',
    arabic: 'الشارع',
    sentences: [
      { german: 'Die Straße ist ruhig.', arabic: 'الشارع هادئ.' },
      { german: 'Sie ist breit.', arabic: 'هو واسع.' },
      { german: 'Sie ist lang.', arabic: 'هو طويل.' },
      { german: 'Unsere Straße ist sehr ruhig und hat viele Bäume.', arabic: 'شارعنا هادئ جدًا وبه أشجار كثيرة.' },
      { german: 'Wir wohnen in einer Seitenstraße nahe dem Zentrum.', arabic: 'نسكن في شارع جانبي قريب من المركز.' }
    ]
  },
  {
    id: 248,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Ecke',
    arabic: 'الزاوية',
    sentences: [
      { german: 'Es ist nah hier.', arabic: 'المكان قريب هنا.' },
      { german: 'Sie ist links.', arabic: 'هي على اليسار.' },
      { german: 'Wir gehen dorthin.', arabic: 'نذهب إلى هناك.' },
      { german: 'Die Bäckerei ist gleich hier um die Ecke.', arabic: 'المخبز قريب جدًا هنا عند الزاوية.' },
      { german: 'An der Ecke steht eine Bushaltestelle.', arabic: 'عند الزاوية توجد محطة حافلات.' }
    ]
  },
  {
    id: 249,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Hausnummer',
    arabic: 'رقم البيت / رقم المبنى',
    sentences: [
      { german: 'Sie ist groß.', arabic: 'هو واضح/كبير.' },
      { german: 'Sie steht an der Tür.', arabic: 'هو مكتوب على الباب.' },
      { german: 'Ich kenne sie.', arabic: 'أنا أعرفه.' },
      { german: 'Welche Hausnummer hat das Haus in dieser Straße?', arabic: 'ما رقم المنزل في هذا الشارع؟' },
      { german: 'Die Hausnummer zwölf steht gut sichtbar am Eingang.', arabic: 'رقم المنزل اثني عشر مكتوب بوضوح عند المدخل.' }
    ]
  },
  {
    id: 250,
    categoryNum: 13,
    categoryTitle: 'السكن والإيجار والعنوان والمباني',
    german: 'die Postleitzahl',
    arabic: 'الرمز البريدي',
    sentences: [
      { german: 'Sie hat fünf Zahlen.', arabic: 'هو مكوّن من خمسة أرقام.' },
      { german: 'Sie ist wichtig.', arabic: 'هو مهم.' },
      { german: 'Ich schreibe sie hin.', arabic: 'أكتبه.' },
      { german: 'Kennst du die Postleitzahl für diesen Stadtteil?', arabic: 'هل تعرف الرمز البريدي لهذا الجزء من المدينة؟' },
      { german: 'Auf jedem Brief steht oben die richtige Postleitzahl.', arabic: 'على كل رسالة يُكتب في الأعلى الرمز البريدي الصحيح.' }
    ]
  },
  {
    id: 251,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'der Hof',
    arabic: 'الفناء',
    sentences: [
      { german: 'Der Hof ist groß.', arabic: 'الفناء واسع.' },
      { german: 'Der Hof ist ruhig.', arabic: 'الفناء هادئ.' },
      { german: 'Kinder spielen dort.', arabic: 'الأطفال يلعبون هناك.' },
      { german: 'Die Kinder spielen am Nachmittag sicher im Hof.', arabic: 'الأطفال يلعبون بعد الظهر بأمان في الفناء.' },
      { german: 'Im hinteren Hof steht auch unser Fahrradständer.', arabic: 'في الفناء الخلفي يوجد أيضًا حامل الدراجات.' }
    ]
  },
  {
    id: 252,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'der Zaun',
    arabic: 'السور',
    sentences: [
      { german: 'Der Zaun ist hoch.', arabic: 'السور مرتفع.' },
      { german: 'Er ist aus Holz.', arabic: 'هو من الخشب.' },
      { german: 'Er ist neu.', arabic: 'هو جديد.' },
      { german: 'Der Zaun um unseren Garten ist aus hellem Holz.', arabic: 'السور المحيط بحديقتنا مصنوع من خشب فاتح.' },
      { german: 'Wir streichen den Zaun im Frühling neu an.', arabic: 'ندهن السور من جديد في الربيع.' }
    ]
  },
  {
    id: 253,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'die Hecke',
    arabic: 'السياج النباتي',
    sentences: [
      { german: 'Die Hecke ist grün.', arabic: 'السياج النباتي أخضر.' },
      { german: 'Sie ist dicht.', arabic: 'هو كثيف.' },
      { german: 'Sie ist hoch.', arabic: 'هو مرتفع.' },
      { german: 'Die grüne Hecke trennt sauber beide Gärten.', arabic: 'السياج النباتي الأخضر يفصل بوضوح بين الحديقتين.' },
      { german: 'Im Sommer schneiden wir die Hecke regelmäßig.', arabic: 'في الصيف نُهذّب السياج النباتي بانتظام.' }
    ]
  },
  {
    id: 254,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'der Rasen',
    arabic: 'العشب',
    sentences: [
      { german: 'Der Rasen ist grün.', arabic: 'العشب أخضر.' },
      { german: 'Der Rasen ist weich.', arabic: 'العشب ناعم.' },
      { german: 'Er wächst schnell.', arabic: 'هو ينمو بسرعة.' },
      { german: 'Bitte betreten Sie im Park nicht den nassen Rasen.', arabic: 'من فضلك لا تدخل على العشب المبلل في الحديقة.' },
      { german: 'Wir mähen den Rasen im Garten jede zweite Woche.', arabic: 'نقص عشب الحديقة كل أسبوعين.' }
    ]
  },
  {
    id: 255,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'die Blume',
    arabic: 'الزهرة',
    sentences: [
      { german: 'Die Blume ist schön.', arabic: 'الزهرة جميلة.' },
      { german: 'Sie riecht gut.', arabic: 'رائحتها طيبة.' },
      { german: 'Sie ist rot.', arabic: 'هي حمراء.' },
      { german: 'Die Blume auf dem Balkon blüht im Frühling.', arabic: 'الزهرة على الشرفة تتفتح في الربيع.' },
      { german: 'Ich stelle eine bunte Blume in die Vase.', arabic: 'أضع زهرة ملونة في المزهرية.' }
    ]
  },
  {
    id: 256,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'die Pflanze',
    arabic: 'النبات',
    sentences: [
      { german: 'Die Pflanze ist grün.', arabic: 'النبات أخضر.' },
      { german: 'Sie braucht Wasser.', arabic: 'هو يحتاج ماءً.' },
      { german: 'Sie steht hier.', arabic: 'هو موجود هنا.' },
      { german: 'Diese Zimmerpflanze braucht am Fenster viel Licht.', arabic: 'هذا النبات المنزلي يحتاج ضوءًا كثيرًا عند النافذة.' },
      { german: 'Ich gieße die Pflanzen im Zimmer zweimal pro Woche.', arabic: 'أسقي النباتات في الغرفة مرتين في الأسبوع.' }
    ]
  },
  {
    id: 257,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'die Hütte',
    arabic: 'الكوخ',
    sentences: [
      { german: 'Die Hütte ist klein.', arabic: 'الكوخ صغير.' },
      { german: 'Sie ist aus Holz.', arabic: 'هو من الخشب.' },
      { german: 'Sie steht im Garten.', arabic: 'هو يقف في الحديقة.' },
      { german: 'Im Garten steht eine kleine Hütte für Gartengeräte.', arabic: 'في الحديقة يوجد كوخ صغير لأدوات الحديقة.' },
      { german: 'In der Gartenhütte bewahren wir Werkzeuge auf.', arabic: 'في كوخ الحديقة نحفظ الأدوات.' }
    ]
  },
  {
    id: 258,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'das Hochhaus',
    arabic: 'البرج السكني',
    sentences: [
      { german: 'Es ist sehr hoch.', arabic: 'هو مرتفع جدًا.' },
      { german: 'Es ist modern.', arabic: 'هو عصري.' },
      { german: 'Es hat einen Aufzug.', arabic: 'به مصعد.' },
      { german: 'Das Hochhaus in der Nähe hat zwanzig Stockwerke.', arabic: 'البرج السكني المجاور له عشرون طابقًا.' },
      { german: 'In dem Hochhaus wohnen viele Familien und Studenten.', arabic: 'في ذلك البرج السكني تسكن عائلات وطلاب كثيرون.' }
    ]
  },
  {
    id: 259,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'das Reihenhaus',
    arabic: 'بيت متصل',
    sentences: [
      { german: 'Es ist schön.', arabic: 'هو جميل.' },
      { german: 'Es hat zwei Etagen.', arabic: 'له طابقان.' },
      { german: 'Wir wohnen dort.', arabic: 'نسكن هناك.' },
      { german: 'Wir wohnen in einem ruhigen Reihenhaus mit kleinem Garten.', arabic: 'نسكن في بيت متصل هادئ بحديقة صغيرة.' },
      { german: 'Das Reihenhaus hat vorn einen Stellplatz für das Auto.', arabic: 'البيت المتصل له في الأمام موقف للسيارة.' }
    ]
  },
  {
    id: 260,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'die Umgebung',
    arabic: 'المنطقة المحيطة',
    sentences: [
      { german: 'Sie ist grün.', arabic: 'هي خضراء.' },
      { german: 'Sie ist ruhig.', arabic: 'هي هادئة.' },
      { german: 'Mir gefällt sie.', arabic: 'هي تعجبني.' },
      { german: 'Die Umgebung hier ist sehr grün, sauber und ruhig.', arabic: 'المنطقة المحيطة هنا خضراء ونظيفة وهادئة جدًا.' },
      { german: 'In der Umgebung gibt es Parks und Geschäfte.', arabic: 'في المنطقة المحيطة توجد حدائق ومحلات.' }
    ]
  },
  {
    id: 261,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'die Nachbarschaft',
    arabic: 'الحي',
    sentences: [
      { german: 'Sie ist freundlich.', arabic: 'هو ودود.' },
      { german: 'Sie ist ruhig.', arabic: 'هو هادئ.' },
      { german: 'Wir kennen uns.', arabic: 'نحن نعرف بعضنا.' },
      { german: 'In unserer Nachbarschaft wohnen sehr nette Leute.', arabic: 'في حينا يسكن أناس لطفاء جدًا.' },
      { german: 'In der Nachbarschaft helfen sich die Menschen gern.', arabic: 'في الحي يساعد الناس بعضهم بسرور.' }
    ]
  },
  {
    id: 262,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'der Park',
    arabic: 'الحديقة العامة',
    sentences: [
      { german: 'Der Park ist groß.', arabic: 'الحديقة العامة كبيرة.' },
      { german: 'Er ist grün.', arabic: 'هي خضراء.' },
      { german: 'Er ist nah.', arabic: 'هي قريبة.' },
      { german: 'Am Nachmittag gehen wir gern in den Park spazieren.', arabic: 'بعد الظهر نحب الذهاب للتنزه في الحديقة العامة.' },
      { german: 'Der Park liegt nur fünf Minuten von unserer Wohnung.', arabic: 'الحديقة العامة تبعد خمس دقائق فقط عن شقتنا.' }
    ]
  },
  {
    id: 263,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'der Spielplatz',
    arabic: 'ملعب الأطفال',
    sentences: [
      { german: 'Er ist neu.', arabic: 'هو جديد.' },
      { german: 'Er ist sicher.', arabic: 'هو آمن.' },
      { german: 'Er ist nah.', arabic: 'هو قريب.' },
      { german: 'Der Spielplatz liegt direkt vor dem Haus im Hof.', arabic: 'ملعب الأطفال يقع أمام المنزل مباشرة في الفناء.' },
      { german: 'Am Nachmittag spielen viele Kinder auf dem Spielplatz.', arabic: 'بعد الظهر يلعب أطفال كثيرون في ملعب الأطفال.' }
    ]
  },
  {
    id: 264,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'die Mülltonne',
    arabic: 'حاوية القمامة',
    sentences: [
      { german: 'Sie steht draußen.', arabic: 'هي تقف في الخارج.' },
      { german: 'Sie ist groß.', arabic: 'هي كبيرة.' },
      { german: 'Sie ist zu.', arabic: 'هي مغلقة.' },
      { german: 'Die Mülltonne steht im Hof neben der Garage.', arabic: 'حاوية القمامة تقف في الفناء بجوار الكراج.' },
      { german: 'Am Dienstagmorgen wird die Mülltonne geleert.', arabic: 'صباح الثلاثاء يتم تفريغ حاوية القمامة.' }
    ]
  },
  {
    id: 265,
    categoryNum: 14,
    categoryTitle: 'محيط المنزل والحديقة والمباني الخارجية',
    german: 'der Gehweg',
    arabic: 'الرصيف',
    sentences: [
      { german: 'Der Gehweg ist breit.', arabic: 'الرصيف واسع.' },
      { german: 'Er ist sauber.', arabic: 'هو نظيف.' },
      { german: 'Er ist trocken.', arabic: 'هو جاف.' },
      { german: 'Wir gehen auf dem Gehweg entlang zur Haltestelle.', arabic: 'نسير بمحاذاة الرصيف حتى المحطة.' },
      { german: 'Der Gehweg vor unserem Haus ist im Winter geräumt.', arabic: 'الرصيف أمام منزلنا يُنظّف في الشتاء.' }
    ]
  },
  {
    id: 266,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'wohnen',
    arabic: 'يسكن',
    sentences: [
      { german: 'Ich wohne hier.', arabic: 'أسكن هنا.' },
      { german: 'Du wohnst zentral.', arabic: 'أنت تسكن في موقع مركزي.' },
      { german: 'Sie wohnt gern dort.', arabic: 'هي تسكن هناك بسرور.' },
      { german: 'Ich wohne seit zwei Jahren in dieser ruhigen Wohnung.', arabic: 'أسكن منذ سنتين في هذه الشقة الهادئة.' },
      { german: 'Wo wohnst du jetzt nach dem Umzug in die Stadt?', arabic: 'أين تسكن الآن بعد الانتقال إلى المدينة؟' }
    ]
  },
  {
    id: 267,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'einziehen',
    arabic: 'ينتقل للسكن / يدخل (سكن جديد)',
    sentences: [
      { german: 'Wir ziehen bald ein.', arabic: 'ننتقل للسكن قريبًا.' },
      { german: 'Er zieht morgen ein.', arabic: 'هو ينتقل للسكن غدًا.' },
      { german: 'Alles ist bereit.', arabic: 'كل شيء جاهز.' },
      { german: 'Wir ziehen nächsten Montag in die neue Wohnung ein.', arabic: 'ننتقل للسكن في الشقة الجديدة يوم الاثنين القادم.' },
      { german: 'Der neue Nachbar zieht am Ende des Monats ein.', arabic: 'الجار الجديد ينتقل للسكن في نهاية الشهر.' }
    ]
  },
  {
    id: 268,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'ausziehen',
    arabic: 'يغادر السكن / يخرج (من السكن)',
    sentences: [
      { german: 'Er zieht bald aus.', arabic: 'هو يغادر السكن قريبًا.' },
      { german: 'Die Wohnung wird frei.', arabic: 'الشقة ستصبح خالية.' },
      { german: 'Wir packen schon.', arabic: 'نحن نحزم بالفعل.' },
      { german: 'Er zieht Ende des Monats aus der WG aus.', arabic: 'هو يغادر السكن المشترك في نهاية الشهر.' },
      { german: 'Vor dem Ausziehen putzen wir die Wohnung gründlich.', arabic: 'قبل مغادرة السكن ننظف الشقة جيدًا.' }
    ]
  },
  {
    id: 269,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'umziehen',
    arabic: 'ينتقل',
    sentences: [
      { german: 'Wir ziehen um.', arabic: 'نحن ننتقل.' },
      { german: 'Das ist spannend.', arabic: 'هذا مشوّق.' },
      { german: 'Freunde helfen uns.', arabic: 'الأصدقاء يساعدوننا.' },
      { german: 'Im Sommer ziehen wir in ein größeres Haus mit Garten um.', arabic: 'في الصيف ننتقل إلى منزل أكبر بحديقة.' },
      { german: 'Beim Umziehen tragen wir viele Kisten und Möbel.', arabic: 'عند الانتقال ننقل صناديق وأثاثًا كثيرًا.' }
    ]
  },
  {
    id: 270,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'mieten',
    arabic: 'يستأجر',
    sentences: [
      { german: 'Wir mieten sie.', arabic: 'نحن نستأجرها.' },
      { german: 'Die Wohnung ist schön.', arabic: 'الشقة جميلة.' },
      { german: 'Der Preis passt.', arabic: 'السعر مناسب.' },
      { german: 'Sie mieten eine helle Drei-Zimmer-Wohnung im Zentrum.', arabic: 'هم يستأجرون شقة مضيئة من ثلاث غرف في المركز.' },
      { german: 'Viele Studenten mieten ein Zimmer in einer WG.', arabic: 'كثير من الطلاب يستأجرون غرفة في سكن مشترك.' }
    ]
  },
  {
    id: 271,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'vermieten',
    arabic: 'يؤجّر',
    sentences: [
      { german: 'Er vermietet das Zimmer.', arabic: 'هو يؤجّر الغرفة.' },
      { german: 'Sie ist frei.', arabic: 'هي خالية.' },
      { german: 'Der Preis ist fair.', arabic: 'السعر مناسب.' },
      { german: 'Er vermietet das möblierte Zimmer an Studenten.', arabic: 'هو يؤجّر الغرفة المفروشة للطلاب.' },
      { german: 'Meine Eltern vermieten die Wohnung im Erdgeschoss.', arabic: 'والداي يؤجّران الشقة في الطابق الأرضي.' }
    ]
  },
  {
    id: 272,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'besichtigen',
    arabic: 'يعاين (الشقة مثلاً)',
    sentences: [
      { german: 'Wir besichtigen sie.', arabic: 'نحن نعاينها.' },
      { german: 'Der Termin steht.', arabic: 'الموعد محدد.' },
      { german: 'Sie sieht gut aus.', arabic: 'هي تبدو جيدة.' },
      { german: 'Wir besichtigen heute Nachmittag die Wohnung am Park.', arabic: 'نعاين اليوم بعد الظهر الشقة التي عند الحديقة.' },
      { german: 'Vor dem Vertrag besichtigen wir das Haus genau.', arabic: 'قبل العقد نعاين المنزل بدقة.' }
    ]
  },
  {
    id: 273,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'kaufen',
    arabic: 'يشتري',
    sentences: [
      { german: 'Wir kaufen ein Sofa.', arabic: 'نشتري أريكة.' },
      { german: 'Es ist neu.', arabic: 'هو جديد.' },
      { german: 'Es passt gut.', arabic: 'هو مناسب جيدًا.' },
      { german: 'Sie möchten bald ein eigenes Haus mit Garten kaufen.', arabic: 'هم يودون قريبًا شراء منزل خاص بهم بحديقة.' },
      { german: 'Am Samstag kaufen wir neue Möbel für das Wohnzimmer.', arabic: 'يوم السبت نشتري أثاثًا جديدًا لغرفة المعيشة.' }
    ]
  },
  {
    id: 274,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'bauen',
    arabic: 'يبني',
    sentences: [
      { german: 'Sie bauen ein Haus.', arabic: 'هم يبنون منزلًا.' },
      { german: 'Es wird groß.', arabic: 'سيكون كبيرًا.' },
      { german: 'Die Arbeit läuft.', arabic: 'العمل جارٍ.' },
      { german: 'Die Familie baut ein modernes Haus am Stadtrand.', arabic: 'العائلة تبني منزلًا عصريًا على أطراف المدينة.' },
      { german: 'Nächstes Jahr bauen wir eine kleine Garage im Hof.', arabic: 'في العام القادم نبني كراجًا صغيرًا في الفناء.' }
    ]
  },
  {
    id: 275,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'renovieren',
    arabic: 'يجدد',
    sentences: [
      { german: 'Wir renovieren jetzt.', arabic: 'نحن نجدد الآن.' },
      { german: 'Die Farbe ist hell.', arabic: 'اللون فاتح.' },
      { german: 'Es wird schön.', arabic: 'سيصبح جميلًا.' },
      { german: 'Wir renovieren gerade das Wohnzimmer und streichen die Wände.', arabic: 'نحن نجدد الآن غرفة المعيشة وندهن الجدران.' },
      { german: 'Nach dem Renovieren sieht die Wohnung wieder wie neu aus.', arabic: 'بعد التجديد تبدو الشقة مرة أخرى كأنها جديدة.' }
    ]
  },
  {
    id: 276,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'aufräumen',
    arabic: 'يرتّب',
    sentences: [
      { german: 'Ich räume auf.', arabic: 'أرتّب المكان.' },
      { german: 'Jetzt ist es ordentlich.', arabic: 'الآن المكان مرتب.' },
      { german: 'Bitte hilf mir.', arabic: 'من فضلك ساعدني.' },
      { german: 'Bitte räume vor dem Schlafengehen dein Zimmer auf.', arabic: 'من فضلك رتّب غرفتك قبل النوم.' },
      { german: 'Am Sonntag räumen wir zusammen den Schreibtisch auf.', arabic: 'يوم الأحد نرتب معًا المكتب.' }
    ]
  },
  {
    id: 277,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'putzen',
    arabic: 'ينظّف',
    sentences: [
      { german: 'Ich putze die Küche.', arabic: 'أنظف المطبخ.' },
      { german: 'Es glänzt.', arabic: 'المكان يلمع.' },
      { german: 'Das ist wichtig.', arabic: 'هذا مهم.' },
      { german: 'Am Wochenende putzen wir gründlich die Küche und das Bad.', arabic: 'في عطلة نهاية الأسبوع ننظف بعمق المطبخ والحمام.' },
      { german: 'Ich putze jeden Samstag die Fenster im Wohnzimmer.', arabic: 'أنظف كل سبت نوافذ غرفة المعيشة.' }
    ]
  },
  {
    id: 278,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'fegen',
    arabic: 'يكنس',
    sentences: [
      { german: 'Ich fege den Hof.', arabic: 'أكنس الفناء.' },
      { german: 'Der Besen ist hier.', arabic: 'المقشة هنا.' },
      { german: 'Jetzt ist es sauber.', arabic: 'الآن المكان نظيف.' },
      { german: 'Ich fege am Nachmittag die Blätter vom Hof und Balkon.', arabic: 'أكنس بعد الظهر الأوراق المتساقطة من الفناء والشرفة.' },
      { german: 'Bitte fege den Gehweg vor dem Eingang sauber.', arabic: 'من فضلك اكنس الرصيف أمام المدخل حتى يصبح نظيفًا.' }
    ]
  },
  {
    id: 279,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'wischen',
    arabic: 'يمسح',
    sentences: [
      { german: 'Sie wischt den Boden.', arabic: 'هي تمسح الأرضية.' },
      { german: 'Der Lappen ist nass.', arabic: 'قطعة القماش مبللة.' },
      { german: 'Der Tisch ist sauber.', arabic: 'الطاولة نظيفة.' },
      { german: 'Sie wischt den Boden in der Küche mit einem Mopp.', arabic: 'هي تمسح أرضية المطبخ بممسحة.' },
      { german: 'Nach dem Kochen wische ich sofort den Tisch ab.', arabic: 'بعد الطبخ أمسح الطاولة فورًا.' }
    ]
  },
  {
    id: 280,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'saugen',
    arabic: 'يكنس بالمكنسة',
    sentences: [
      { german: 'Ich sauge den Teppich.', arabic: 'أكنس السجادة بالمكنسة.' },
      { german: 'Der Staubsauger läuft.', arabic: 'المكنسة تعمل.' },
      { german: 'Das Zimmer ist sauber.', arabic: 'الغرفة نظيفة.' },
      { german: 'Ich sauge heute den Teppich im Wohnzimmer mit dem Staubsauger.', arabic: 'أكنس اليوم سجادة غرفة المعيشة بالمكنسة الكهربائية.' },
      { german: 'Am Samstag saugen wir den Boden in allen Zimmern.', arabic: 'يوم السبت نكنس بالمكنسة أرضية جميع الغرف.' }
    ]
  },
  {
    id: 281,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'waschen',
    arabic: 'يغسل',
    sentences: [
      { german: 'Ich wasche die Wäsche.', arabic: 'أغسل الملابس.' },
      { german: 'Das Wasser ist warm.', arabic: 'الماء دافئ.' },
      { german: 'Alles ist sauber.', arabic: 'كل شيء نظيف.' },
      { german: 'Ich wasche am Samstag die Wäsche in der Waschmaschine.', arabic: 'أغسل الملابس يوم السبت في الغسالة.' },
      { german: 'Vor dem Essen wasche ich gründlich meine Hände.', arabic: 'قبل الأكل أغسل يدي جيدًا.' }
    ]
  },
  {
    id: 282,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'bügeln',
    arabic: 'يكوي',
    sentences: [
      { german: 'Ich bügle das Hemd.', arabic: 'أكوي القميص.' },
      { german: 'Das Bügeleisen ist heiß.', arabic: 'المكواة ساخنة.' },
      { german: 'Es geht schnell.', arabic: 'هذا يتم بسرعة.' },
      { german: 'Ich bügle meine Hemden für die Arbeit gern abends.', arabic: 'أكوي قمصاني للعمل بسرور في المساء.' },
      { german: 'Auf dem Bügelbrett bügle ich die Hose ganz glatt.', arabic: 'على طاولة الكي أكوي البنطلون حتى يصبح أملس تمامًا.' }
    ]
  },
  {
    id: 283,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'lüften',
    arabic: 'يهوّي',
    sentences: [
      { german: 'Wir lüften das Zimmer.', arabic: 'نحن نهوّي الغرفة.' },
      { german: 'Das Fenster ist offen.', arabic: 'النافذة مفتوحة.' },
      { german: 'Die Luft ist frisch.', arabic: 'الهواء منعش.' },
      { german: 'Morgens lüften wir alle Zimmer in der Wohnung kurz.', arabic: 'في الصباح نهوّي جميع الغرف في الشقة لفترة قصيرة.' },
      { german: 'Im Winter lüften wir das Schlafzimmer vor dem Schlafen.', arabic: 'في الشتاء نهوّي غرفة النوم قبل النوم.' }
    ]
  },
  {
    id: 284,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'heizen',
    arabic: 'يدفّئ',
    sentences: [
      { german: 'Wir heizen gut.', arabic: 'نحن ندفّئ جيدًا.' },
      { german: 'Es ist kalt draußen.', arabic: 'الجو بارد في الخارج.' },
      { german: 'Die Wohnung ist warm.', arabic: 'الشقة دافئة.' },
      { german: 'Im kalten Winter heizen wir die Wohnung am Abend.', arabic: 'في الشتاء البارد ندفّئ الشقة في المساء.' },
      { german: 'Wir heizen sparsam und schließen abends die Rollläden.', arabic: 'ندفّئ باعتدال ونغلق الإستورات مساءً.' }
    ]
  },
  {
    id: 285,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'abschließen',
    arabic: 'يقفل بالمفتاح',
    sentences: [
      { german: 'Ich schließe die Tür ab.', arabic: 'أقفل الباب بالمفتاح.' },
      { german: 'Der Schlüssel ist hier.', arabic: 'المفتاح هنا.' },
      { german: 'Alles ist sicher.', arabic: 'كل شيء آمن.' },
      { german: 'Vergiss bitte nicht, abends die Haustür abzuschließen.', arabic: 'لا تنسَ من فضلك أن تقفل الباب الرئيسي بالمفتاح مساءً.' },
      { german: 'Wenn ich das Haus verlasse, schließe ich die Tür ab.', arabic: 'عندما أخرج من المنزل أقفل الباب بالمفتاح.' }
    ]
  },
  {
    id: 286,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'aufschließen',
    arabic: 'يفتح بالمفتاح',
    sentences: [
      { german: 'Ich schließe auf.', arabic: 'أفتح بالمفتاح.' },
      { german: 'Die Tür geht auf.', arabic: 'الباب يفتح.' },
      { german: 'Ich bin da.', arabic: 'أنا هنا.' },
      { german: 'Ich schließe mit meinem Schlüssel die Haustür auf.', arabic: 'أفتح بمفتاحي باب المنزل الرئيسي.' },
      { german: 'Nach der Arbeit schließe ich die Wohnungstür auf.', arabic: 'بعد العمل أفتح باب الشقة بالمفتاح.' }
    ]
  },
  {
    id: 287,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'klingeln',
    arabic: 'يدق الجرس',
    sentences: [
      { german: 'Jemand klingelt.', arabic: 'شخص ما يدق الجرس.' },
      { german: 'Das Telefon klingelt.', arabic: 'الهاتف يرن.' },
      { german: 'Ich gehe zur Tür.', arabic: 'أذهب إلى الباب.' },
      { german: 'Jemand klingelt gerade an der Haustür unten.', arabic: 'شخص ما يدق الآن الجرس عند الباب الرئيسي بالأسفل.' },
      { german: 'Bitte klingeln Sie beim Besuch im zweiten Stock.', arabic: 'من فضلك دق الجرس عند الزيارة في الطابق الثاني.' }
    ]
  },
  {
    id: 288,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'klopfen',
    arabic: 'يطرق',
    sentences: [
      { german: 'Jemand klopft.', arabic: 'شخص ما يطرق.' },
      { german: 'Komm herein!', arabic: 'تفضل بالدخول!' },
      { german: 'Die Tür ist zu.', arabic: 'الباب مغلق.' },
      { german: 'Bitte klopfe vor dem Eintreten an die Tür.', arabic: 'من فضلك اطرق الباب قبل الدخول.' },
      { german: 'Er klopft kurz an die Tür und kommt hinein.', arabic: 'هو يطرق الباب سريعًا ثم يدخل.' }
    ]
  },
  {
    id: 289,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'öffnen',
    arabic: 'يفتح',
    sentences: [
      { german: 'Ich öffne das Fenster.', arabic: 'أفتح النافذة.' },
      { german: 'Die Tür ist offen.', arabic: 'الباب مفتوح.' },
      { german: 'Es wird hell.', arabic: 'المكان يصبح مضيئًا.' },
      { german: 'Bitte öffne morgens das Fenster für frische Luft.', arabic: 'من فضلك افتح النافذة صباحًا من أجل الهواء النقي.' },
      { german: 'Wir öffnen das Paket vorsichtig mit einem Messer.', arabic: 'نفتح الطرد بحذر بواسطة سكين.' }
    ]
  },
  {
    id: 290,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'schließen',
    arabic: 'يغلق',
    sentences: [
      { german: 'Ich schließe die Tür.', arabic: 'أغلق الباب.' },
      { german: 'Das Fenster ist zu.', arabic: 'النافذة مغلقة.' },
      { german: 'Es ist ruhig.', arabic: 'الجو هادئ.' },
      { german: 'Bitte schließe beim Gehen das Fenster im Zimmer.', arabic: 'من فضلك أغلق نافذة الغرفة عند الخروج.' },
      { german: 'Am Abend schließen wir die Vorhänge und Rollläden.', arabic: 'في المساء نغلق الستائر والإستورات.' }
    ]
  },
  {
    id: 291,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'hängen',
    arabic: 'يعلّق',
    sentences: [
      { german: 'Das Bild hängt dort.', arabic: 'اللوحة معلّقة هناك.' },
      { german: 'Ich hänge die Jacke auf.', arabic: 'أعلّق الجاكيت.' },
      { german: 'Es hängt gerade.', arabic: 'هو معلّق باستقامة.' },
      { german: 'Wir hängen das neue Bild im Wohnzimmer an die Wand.', arabic: 'نعلّق اللوحة الجديدة في غرفة المعيشة على الحائط.' },
      { german: 'Ich hänge die nasse Wäsche draußen auf den Balkon.', arabic: 'أعلّق الغسيل المبلل في الخارج على الشرفة.' }
    ]
  },
  {
    id: 292,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'stellen',
    arabic: 'يضع (واقفًا)',
    sentences: [
      { german: 'Ich stelle die Lampe hin.', arabic: 'أضع المصباح واقفًا.' },
      { german: 'Die Flasche steht hier.', arabic: 'الزجاجة تقف هنا.' },
      { german: 'Das passt gut.', arabic: 'هذا مناسب جيدًا.' },
      { german: 'Ich stelle die Lampe auf den Tisch neben das Buch.', arabic: 'أضع المصباح واقفًا على الطاولة بجوار الكتاب.' },
      { german: 'Wir stellen den neuen Schrank an die rechte Wand.', arabic: 'نضع الدولاب الجديد عند الحائط الأيمن.' }
    ]
  },
  {
    id: 293,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'legen',
    arabic: 'يضع (مستلقيًا)',
    sentences: [
      { german: 'Ich lege den Schlüssel hin.', arabic: 'أضع المفتاح مستلقيًا.' },
      { german: 'Das Buch liegt dort.', arabic: 'الكتاب موضوع هناك.' },
      { german: 'Es ist griffbereit.', arabic: 'هو في متناول اليد.' },
      { german: 'Ich lege den Schlüssel auf den Tisch im Flur.', arabic: 'أضع المفتاح مستلقيًا على الطاولة في الممر.' },
      { german: 'Bitte lege dein Handy auf den Nachttisch.', arabic: 'من فضلك ضع هاتفك مستلقيًا على الكومودينو.' }
    ]
  },
  {
    id: 294,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'funktionieren',
    arabic: 'يعمل (للأجهزة والأشياء)',
    sentences: [
      { german: 'Das Gerät funktioniert.', arabic: 'الجهاز يعمل.' },
      { german: 'Alles geht gut.', arabic: 'كل شيء يسير جيدًا.' },
      { german: 'Der Aufzug läuft.', arabic: 'المصعد يعمل.' },
      { german: 'Die Waschmaschine funktioniert nach der Reparatur wieder.', arabic: 'الغسالة تعمل من جديد بعد الإصلاح.' },
      { german: 'Hoffentlich funktioniert die Heizung im Winter gut.', arabic: 'نأمل أن تعمل التدفئة جيدًا في الشتاء.' }
    ]
  },
  {
    id: 295,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'reparieren',
    arabic: 'يصلّح',
    sentences: [
      { german: 'Er repariert die Tür.', arabic: 'هو يصلّح الباب.' },
      { german: 'Jetzt geht es.', arabic: 'الآن يعمل الأمر.' },
      { german: 'Das ist super.', arabic: 'هذا رائع.' },
      { german: 'Der Techniker repariert heute die kaputte Heizung.', arabic: 'الفني يصلّح اليوم التدفئة المعطّلة.' },
      { german: 'Wir reparieren am Wochenende den wackeligen Stuhl.', arabic: 'نصلّح في عطلة نهاية الأسبوع الكرسي المهتز.' }
    ]
  },
  {
    id: 296,
    categoryNum: 15,
    categoryTitle: 'أفعال السكن والتنظيف والمنزل',
    german: 'einrichten',
    arabic: 'يفرش / يجهّز (المنزل)',
    sentences: [
      { german: 'Wir richten das Zimmer ein.', arabic: 'نحن نجهّز الغرفة.' },
      { german: 'Es wird schön.', arabic: 'سيصبح جميلًا.' },
      { german: 'Wir haben neue Möbel.', arabic: 'لدينا أثاث جديد.' },
      { german: 'Wir richten das neue Wohnzimmer gemütlich und hell ein.', arabic: 'نجهّز غرفة المعيشة الجديدة بشكل مريح ومضيء.' },
      { german: 'Nach dem Einzug richten wir zuerst die Küche ein.', arabic: 'بعد الانتقال للسكن نجهّز المطبخ أولًا.' }
    ]
  },
  {
    id: 297,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'sauber',
    arabic: 'نظيف',
    sentences: [
      { german: 'Das Zimmer ist sauber.', arabic: 'الغرفة نظيفة.' },
      { german: 'Der Boden ist sauber.', arabic: 'الأرضية نظيفة.' },
      { german: 'Alles ist sauber.', arabic: 'كل شيء نظيف.' },
      { german: 'Das Badezimmer nach dem Putzen ist sehr sauber.', arabic: 'الحمّام بعد التنظيف نظيف جدًا.' },
      { german: 'Wir halten die Küche im Alltag immer sauber.', arabic: 'نحافظ على نظافة المطبخ دائمًا في الحياة اليومية.' }
    ]
  },
  {
    id: 298,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'schmutzig',
    arabic: 'متسخ / وسخ',
    sentences: [
      { german: 'Die Schuhe sind schmutzig.', arabic: 'الأحذية متسخة.' },
      { german: 'Der Boden ist schmutzig.', arabic: 'الأرضية متسخة.' },
      { german: 'Wir putzen es.', arabic: 'نحن ننظفه.' },
      { german: 'Die Schuhe sind nach dem Regen draußen schmutzig.', arabic: 'الأحذية متسخة في الخارج بعد المطر.' },
      { german: 'Bitte zieh die schmutzigen Schuhe im Flur aus.', arabic: 'من فضلك اخلع الأحذية المتسخة في الممر.' }
    ]
  },
  {
    id: 299,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'ordentlich',
    arabic: 'مرتب',
    sentences: [
      { german: 'Das Zimmer ist ordentlich.', arabic: 'الغرفة مرتبة.' },
      { german: 'Der Tisch ist ordentlich.', arabic: 'الطاولة مرتبة.' },
      { german: 'Das ist gut.', arabic: 'هذا جيد.' },
      { german: 'Ihr Zimmer ist nach dem Aufräumen immer ordentlich.', arabic: 'غرفتها بعد الترتيب مرتبة دائمًا.' },
      { german: 'Auf meinem Schreibtisch liegt alles ordentlich zusammen.', arabic: 'على مكتبي كل شيء موضوع بترتيب معًا.' }
    ]
  },
  {
    id: 300,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'unordentlich',
    arabic: 'غير مرتب',
    sentences: [
      { german: 'Der Tisch ist unordentlich.', arabic: 'الطاولة غير مرتبة.' },
      { german: 'Das Zimmer ist unordentlich.', arabic: 'الغرفة غير مرتبة.' },
      { german: 'Wir räumen auf.', arabic: 'نحن نرتب.' },
      { german: 'Auf dem Schreibtisch ist es heute leider unordentlich.', arabic: 'المكتب اليوم غير مرتب للأسف.' },
      { german: 'Wenn das Zimmer unordentlich ist, finde ich nichts.', arabic: 'عندما تكون الغرفة غير مرتبة لا أجد شيئًا.' }
    ]
  },
  {
    id: 301,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'gemütlich',
    arabic: 'مريح ودافئ',
    sentences: [
      { german: 'Es ist gemütlich hier.', arabic: 'المكان مريح ودافئ هنا.' },
      { german: 'Das Sofa ist gemütlich.', arabic: 'الأريكة مريحة.' },
      { german: 'Wir fühlen uns wohl.', arabic: 'نشعر بالارتياح.' },
      { german: 'Unser Wohnzimmer mit Teppich und Licht ist sehr gemütlich.', arabic: 'غرفة معيشتنا بالسجادة والإضاءة مريحة ودافئة جدًا.' },
      { german: 'Am Abend machen wir es uns im Zimmer gemütlich.', arabic: 'في المساء نجعل أجواء الغرفة مريحة ودافئة.' }
    ]
  },
  {
    id: 302,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'hell',
    arabic: 'مضيء',
    sentences: [
      { german: 'Das Zimmer ist hell.', arabic: 'الغرفة مضيئة.' },
      { german: 'Die Wohnung ist hell.', arabic: 'الشقة مضيئة.' },
      { german: 'Es ist taghell.', arabic: 'الضوء ساطع كالنهار.' },
      { german: 'Die Wohnung hat große Fenster und ist tagsüber hell.', arabic: 'الشقة لها نوافذ كبيرة وهي مضيئة نهارًا.' },
      { german: 'Helle Wände machen ein kleines Zimmer größer.', arabic: 'الجدران الفاتحة تجعل الغرفة الصغيرة تبدو أكبر.' }
    ]
  },
  {
    id: 303,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'dunkel',
    arabic: 'مظلم',
    sentences: [
      { german: 'Der Flur ist dunkel.', arabic: 'الممر مظلم.' },
      { german: 'Der Keller ist dunkel.', arabic: 'القبو مظلم.' },
      { german: 'Mach das Licht an.', arabic: 'أشغّل الضوء.' },
      { german: 'Der Flur ohne Licht ist abends ziemlich dunkel.', arabic: 'الممر من دون إضاءة مظلم إلى حد ما في المساء.' },
      { german: 'Im dunklen Keller nehme ich immer die Taschenlampe mit.', arabic: 'في القبو المظلم آخذ معي دائمًا الكشاف اليدوي.' }
    ]
  },
  {
    id: 304,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'laut',
    arabic: 'مزعج / عالي الصوت',
    sentences: [
      { german: 'Die Straße ist laut.', arabic: 'الشارع مزعج.' },
      { german: 'Die Musik ist laut.', arabic: 'الموسيقى عالية الصوت.' },
      { german: 'Mach es leiser.', arabic: 'اخفض الصوت.' },
      { german: 'Die Straße nachts ist am Wochenende manchmal laut.', arabic: 'الشارع ليلًا يكون مزعجًا أحيانًا في عطلة نهاية الأسبوع.' },
      { german: 'Der Staubsauger ist ziemlich laut beim Saugen.', arabic: 'المكنسة الكهربائية عالية الصوت إلى حد ما أثناء الكنس.' }
    ]
  },
  {
    id: 305,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'leise',
    arabic: 'هادئ',
    sentences: [
      { german: 'Es ist ganz leise.', arabic: 'المكان هادئ تمامًا.' },
      { german: 'Der Kühlschrank ist leise.', arabic: 'الثلاجة هادئة.' },
      { german: 'Sprich bitte leise.', arabic: 'تحدث من فضلك بصوت هادئ.' },
      { german: 'Der neue Kühlschrank läuft in der Küche ganz leise.', arabic: 'الثلاجة الجديدة تعمل في المطبخ بهدوء تام.' },
      { german: 'Abends im Bett ist es im Zimmer angenehm leise.', arabic: 'مساءً في السرير يكون الجو في الغرفة هادئًا ومريحًا.' }
    ]
  },
  {
    id: 306,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'geräumig',
    arabic: 'واسع',
    sentences: [
      { german: 'Das Haus ist geräumig.', arabic: 'المنزل واسع.' },
      { german: 'Die Küche ist geräumig.', arabic: 'المطبخ واسع.' },
      { german: 'Es gibt viel Platz.', arabic: 'توجد مساحة كبيرة.' },
      { german: 'Das Haus ist sehr geräumig und hat viele Zimmer.', arabic: 'المنزل واسع جدًا وبه غرف كثيرة.' },
      { german: 'In einer geräumigen Küche kann man gut kochen.', arabic: 'في مطبخ واسع يمكن الطبخ بشكل مريح.' }
    ]
  },
  {
    id: 307,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'eng',
    arabic: 'ضيق',
    sentences: [
      { german: 'Das Bad ist eng.', arabic: 'الحمّام ضيق.' },
      { german: 'Der Flur ist eng.', arabic: 'الممر ضيق.' },
      { german: 'Es ist klein.', arabic: 'المكان صغير.' },
      { german: 'Das kleine Bad in der Altbauwohnung ist ziemlich eng.', arabic: 'الحمّام الصغير في الشقة القديمة ضيق إلى حد ما.' },
      { german: 'Wegen des großen Schrankes ist der Flur etwas eng.', arabic: 'بسبب الدولاب الكبير أصبح الممر ضيقًا قليلًا.' }
    ]
  },
  {
    id: 308,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'modern',
    arabic: 'عصري',
    sentences: [
      { german: 'Die Küche ist modern.', arabic: 'المطبخ عصري.' },
      { german: 'Die Wohnung ist modern.', arabic: 'الشقة عصرية.' },
      { german: 'Das gefällt mir.', arabic: 'هذا يعجبني.' },
      { german: 'Die Küche ist sehr modern und gut ausgestattet.', arabic: 'المطبخ عصري جدًا ومجهز بشكل جيد.' },
      { german: 'Wir wohnen in einem modernen Haus mit Aufzug.', arabic: 'نسكن في منزل عصري به مصعد.' }
    ]
  },
  {
    id: 309,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'alt',
    arabic: 'قديم',
    sentences: [
      { german: 'Das Haus ist alt.', arabic: 'المنزل قديم.' },
      { german: 'Der Tisch ist alt.', arabic: 'الطاولة قديمة.' },
      { german: 'Es hat Charme.', arabic: 'له طابع جميل.' },
      { german: 'Das Gebäude in der Altstadt ist schon ziemlich alt.', arabic: 'المبنى في المدينة القديمة قديم إلى حد ما بالفعل.' },
      { german: 'Unser alter Holztisch im Zimmer ist noch stabil.', arabic: 'طاولتنا الخشبية القديمة في الغرفة لا تزال متينة.' }
    ]
  },
  {
    id: 310,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'neu',
    arabic: 'جديد',
    sentences: [
      { german: 'Die Möbel sind neu.', arabic: 'الأثاث جديد.' },
      { german: 'Die Wohnung ist neu.', arabic: 'الشقة جديدة.' },
      { german: 'Alles ist frisch.', arabic: 'كل شيء جديد.' },
      { german: 'Wir haben für das Wohnzimmer neue Möbel gekauft.', arabic: 'اشترينا أثاثًا جديدًا لغرفة المعيشة.' },
      { german: 'In der neuen Wohnung fühlen wir uns schon wohl.', arabic: 'في الشقة الجديدة نشعر بالارتياح بالفعل.' }
    ]
  },
  {
    id: 311,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'möbliert',
    arabic: 'مفروش',
    sentences: [
      { german: 'Die Wohnung ist möbliert.', arabic: 'الشقة مفروشة.' },
      { german: 'Das Zimmer ist möbliert.', arabic: 'الغرفة مفروشة.' },
      { german: 'Das ist praktisch.', arabic: 'هذا عملي.' },
      { german: 'Ich suche eine möblierte Wohnung für sechs Monate.', arabic: 'أبحث عن شقة مفروشة لمدة ستة أشهر.' },
      { german: 'Das möblierte Zimmer hat Bett, Schrank und Schreibtisch.', arabic: 'الغرفة المفروشة بها سرير ودولاب ومكتب.' }
    ]
  },
  {
    id: 312,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'leer',
    arabic: 'فارغ',
    sentences: [
      { german: 'Die Wohnung ist leer.', arabic: 'الشقة فارغة.' },
      { german: 'Das Glas ist leer.', arabic: 'الكوب فارغ.' },
      { german: 'Der Raum ist leer.', arabic: 'الغرفة فارغة.' },
      { german: 'Die Wohnung ist nach dem Auszug jetzt ganz leer.', arabic: 'الشقة أصبحت الآن فارغة تمامًا بعد المغادرة.' },
      { german: 'Wenn das Zimmer leer ist, können wir leichter putzen.', arabic: 'عندما تكون الغرفة فارغة يمكننا التنظيف بسهولة أكبر.' }
    ]
  },
  {
    id: 313,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'ruhig',
    arabic: 'هادئ',
    sentences: [
      { german: 'Die Straße ist ruhig.', arabic: 'الشارع هادئ.' },
      { german: 'Die Lage ist ruhig.', arabic: 'الموقع هادئ.' },
      { german: 'Es ist angenehm.', arabic: 'هذا مريح.' },
      { german: 'Wir wohnen in einer sehr ruhigen Gegend am Park.', arabic: 'نسكن في منطقة هادئة جدًا عند الحديقة.' },
      { german: 'Nach hinten raus ist unsere Wohnung schön ruhig.', arabic: 'من الجهة الخلفية شقتنا هادئة بشكل جميل.' }
    ]
  },
  {
    id: 314,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'zentral',
    arabic: 'مركزي',
    sentences: [
      { german: 'Die Lage ist zentral.', arabic: 'الموقع مركزي.' },
      { german: 'Die Wohnung liegt zentral.', arabic: 'الشقة تقع في موقع مركزي.' },
      { german: 'Alles ist nah.', arabic: 'كل شيء قريب.' },
      { german: 'Die Wohnung liegt sehr zentral nahe dem Bahnhof.', arabic: 'الشقة تقع في موقع مركزي جدًا بالقرب من المحطة.' },
      { german: 'Durch die zentrale Lage brauchen wir kaum ein Auto.', arabic: 'بفضل الموقع المركزي بالكاد نحتاج سيارة.' }
    ]
  },
  {
    id: 315,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'in der Nähe',
    arabic: 'بالقرب',
    sentences: [
      { german: 'Ein Markt ist hier.', arabic: 'يوجد سوق هنا.' },
      { german: 'Der Park ist nah.', arabic: 'الحديقة قريبة.' },
      { german: 'Es ist zu Fuß erreichbar.', arabic: 'يمكن الوصول إليه سيرًا.' },
      { german: 'Ein großer Supermarkt ist hier ganz in der Nähe.', arabic: 'يوجد سوبر ماركت كبير هنا بالقرب تمامًا.' },
      { german: 'Die Bushaltestelle liegt direkt in der Nähe vom Haus.', arabic: 'محطة الحافلات تقع مباشرة بالقرب من المنزل.' }
    ]
  },
  {
    id: 316,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'weit',
    arabic: 'بعيد',
    sentences: [
      { german: 'Es ist weit weg.', arabic: 'المكان بعيد.' },
      { german: 'Die Schule ist weit.', arabic: 'المدرسة بعيدة.' },
      { german: 'Wir fahren mit dem Bus.', arabic: 'نحن نذهب بالحافلة.' },
      { german: 'Der Hauptbahnhof ist von hier nicht weit entfernt.', arabic: 'المحطة الرئيسية ليست بعيدة من هنا.' },
      { german: 'Die Arbeit ist etwas weit, aber die Bahn fährt direkt.', arabic: 'العمل بعيد قليلًا لكن القطار يسير مباشرة.' }
    ]
  },
  {
    id: 317,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'kaputt',
    arabic: 'معطّل',
    sentences: [
      { german: 'Der Fernseher ist kaputt.', arabic: 'التلفزيون معطّل.' },
      { german: 'Die Lampe ist kaputt.', arabic: 'المصباح معطّل.' },
      { german: 'Wir reparieren es.', arabic: 'نحن نصلّحه.' },
      { german: 'Der Fernseher im Wohnzimmer ist leider seit gestern kaputt.', arabic: 'التلفزيون في غرفة المعيشة معطّل منذ أمس للأسف.' },
      { german: 'Wenn etwas kaputt geht, rufen wir den Hausmeister.', arabic: 'عندما يتعطل شيء نتصل بمسؤول الصيانة.' }
    ]
  },
  {
    id: 318,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'frei',
    arabic: 'خالٍ / متاح',
    sentences: [
      { german: 'Das Zimmer ist frei.', arabic: 'الغرفة خالية.' },
      { german: 'Die Wohnung ist frei.', arabic: 'الشقة متاحة.' },
      { german: 'Er hat Zeit.', arabic: 'لديه وقت.' },
      { german: 'Das helle Zimmer in der WG ist ab nächsten Monat frei.', arabic: 'الغرفة المضيئة في السكن المشترك متاحة من الشهر القادم.' },
      { german: 'Im Hof ist noch ein Parkplatz für Gäste frei.', arabic: 'في الفناء لا يزال موقف سيارات للضيوف خاليًا.' }
    ]
  },
  {
    id: 319,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'besetzt',
    arabic: 'مشغول / محجوز',
    sentences: [
      { german: 'Das Bad ist besetzt.', arabic: 'الحمّام مشغول.' },
      { german: 'Alle Zimmer sind besetzt.', arabic: 'كل الغرف محجوزة.' },
      { german: 'Ich warte kurz.', arabic: 'أنتظر قليلًا.' },
      { german: 'Das Badezimmer ist gerade besetzt, ich warte im Flur.', arabic: 'الحمّام مشغول الآن وأنا أنتظر في الممر.' },
      { german: 'In diesem Monat sind alle Gästezimmer schon besetzt.', arabic: 'في هذا الشهر كل غرف الضيوف محجوزة بالفعل.' }
    ]
  },
  {
    id: 320,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'warm',
    arabic: 'دافئ',
    sentences: [
      { german: 'Das Zimmer ist warm.', arabic: 'الغرفة دافئة.' },
      { german: 'Das Wasser ist warm.', arabic: 'الماء دافئ.' },
      { german: 'Es ist angenehm.', arabic: 'هذا مريح.' },
      { german: 'Im Winter ist es in der Wohnung angenehm warm.', arabic: 'في الشتاء يكون الجو في الشقة دافئًا ومريحًا.' },
      { german: 'Aus dem Wasserhahn kommt schnell warmes Wasser.', arabic: 'من الحنفية يخرج ماء دافئ بسرعة.' }
    ]
  },
  {
    id: 321,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'kalt',
    arabic: 'بارد',
    sentences: [
      { german: 'Das Wasser ist kalt.', arabic: 'الماء بارد.' },
      { german: 'Der Boden ist kalt.', arabic: 'الأرضية باردة.' },
      { german: 'Mach die Heizung an.', arabic: 'شغّل التدفئة.' },
      { german: 'Im Flur ohne Heizung ist es im Winter ziemlich kalt.', arabic: 'في الممر من دون تدفئة يكون الجو باردًا إلى حد ما في الشتاء.' },
      { german: 'Morgens trinke ich gern ein Glas kaltes Wasser.', arabic: 'في الصباح أحب شرب كوب ماء بارد.' }
    ]
  },
  {
    id: 322,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'nass',
    arabic: 'مبلل',
    sentences: [
      { german: 'Der Boden ist nass.', arabic: 'الأرضية مبللة.' },
      { german: 'Die Wäsche ist nass.', arabic: 'الغسيل مبلل.' },
      { german: 'Vorsicht bitte.', arabic: 'انتبه من فضلك.' },
      { german: 'Der Boden im Bad ist nach dem Duschen noch nass.', arabic: 'أرضية الحمّام لا تزال مبللة بعد الاستحمام.' },
      { german: 'Wir hängen die nasse Wäsche sofort auf den Ständer.', arabic: 'نعلّق الغسيل المبلل فورًا على المنشر.' }
    ]
  },
  {
    id: 323,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'trocken',
    arabic: 'جاف',
    sentences: [
      { german: 'Die Wäsche ist trocken.', arabic: 'الغسيل جاف.' },
      { german: 'Der Boden ist trocken.', arabic: 'الأرضية جافة.' },
      { german: 'Das ist gut.', arabic: 'هذا جيد.' },
      { german: 'Die Wäsche auf dem Balkon ist jetzt ganz trocken.', arabic: 'الغسيل على الشرفة أصبح جافًا تمامًا الآن.' },
      { german: 'Ich stelle die trockenen Teller zurück in den Schrank.', arabic: 'أعيد الأطباق الجافة إلى الخزانة.' }
    ]
  },
  {
    id: 324,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'schwer',
    arabic: 'ثقيل',
    sentences: [
      { german: 'Die Kiste ist schwer.', arabic: 'الصندوق ثقيل.' },
      { german: 'Der Schrank ist schwer.', arabic: 'الدولاب ثقيل.' },
      { german: 'Wir helfen uns.', arabic: 'نحن نساعد بعضنا.' },
      { german: 'Die Kiste mit den Büchern ist beim Umzug sehr schwer.', arabic: 'الصندوق الذي به الكتب ثقيل جدًا عند الانتقال.' },
      { german: 'Zu zweit tragen wir den schweren Tisch ins Zimmer.', arabic: 'معًا نحمل الطاولة الثقيلة إلى الغرفة.' }
    ]
  },
  {
    id: 325,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'leicht',
    arabic: 'خفيف / سهل',
    sentences: [
      { german: 'Der Stuhl ist leicht.', arabic: 'الكرسي خفيف.' },
      { german: 'Das ist leicht.', arabic: 'هذا سهل.' },
      { german: 'Ich trage es allein.', arabic: 'أحمله وحدي.' },
      { german: 'Der kleine Stuhl aus Holz ist leicht und praktisch.', arabic: 'الكرسي الخشبي الصغير خفيف وعملي.' },
      { german: 'Mit dem neuen Staubsauger ist das Putzen ganz leicht.', arabic: 'بالمكنسة الكهربائية الجديدة يصبح التنظيف سهلًا للغاية.' }
    ]
  },
  {
    id: 326,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'bequem',
    arabic: 'مريح',
    sentences: [
      { german: 'Das Sofa ist bequem.', arabic: 'الأريكة مريحة.' },
      { german: 'Der Sessel ist bequem.', arabic: 'الكرسي المريح مريح.' },
      { german: 'Ich sitze gern hier.', arabic: 'أحب الجلوس هنا.' },
      { german: 'Unser neues Sofa im Wohnzimmer ist super bequem.', arabic: 'أريكتنا الجديدة في غرفة المعيشة مريحة للغاية.' },
      { german: 'Auf diesem bequemen Bürostuhl kann man lange arbeiten.', arabic: 'على كرسي المكتب المريح هذا يمكن العمل طويلًا.' }
    ]
  },
  {
    id: 327,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'praktisch',
    arabic: 'عملي',
    sentences: [
      { german: 'Das Regal ist praktisch.', arabic: 'الرف عملي.' },
      { german: 'Die Küche ist praktisch.', arabic: 'المطبخ عملي.' },
      { german: 'Das hilft uns.', arabic: 'هذا يساعدنا.' },
      { german: 'Der kleine Abstellraum neben der Küche ist sehr praktisch.', arabic: 'غرفة التخزين الصغيرة بجوار المطبخ عملية جدًا.' },
      { german: 'Eine Spülmaschine ist im Alltag besonders praktisch.', arabic: 'غسالة الأطباق عملية بشكل خاص في الحياة اليومية.' }
    ]
  },
  {
    id: 328,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'offen',
    arabic: 'مفتوح',
    sentences: [
      { german: 'Das Fenster ist offen.', arabic: 'النافذة مفتوحة.' },
      { german: 'Die Tür ist offen.', arabic: 'الباب مفتوح.' },
      { german: 'Es kommt Luft rein.', arabic: 'هواء يدخل للداخل.' },
      { german: 'Im Sommer steht das Fenster am Tag oft offen.', arabic: 'في الصيف تكون النافذة مفتوحة غالبًا في النهار.' },
      { german: 'Bitte lass die Tür im Flur nicht lange offen.', arabic: 'من فضلك لا تترك باب الممر مفتوحًا طويلًا.' }
    ]
  },
  {
    id: 329,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'geschlossen',
    arabic: 'مغلق',
    sentences: [
      { german: 'Die Tür ist geschlossen.', arabic: 'الباب مغلق.' },
      { german: 'Das Fenster ist geschlossen.', arabic: 'النافذة مغلقة.' },
      { german: 'Es ist ruhig drinnen.', arabic: 'المكان هادئ بالداخل.' },
      { german: 'Im Winter bleiben die Fenster meistens geschlossen.', arabic: 'في الشتاء تبقى النوافذ مغلقة غالبًا.' },
      { german: 'Die Haustür ist abends und nachts immer geschlossen.', arabic: 'الباب الرئيسي مغلق دائمًا في المساء والليل.' }
    ]
  },
  {
    id: 330,
    categoryNum: 16,
    categoryTitle: 'صفات وتعبيرات السكن والمنزل',
    german: 'schön',
    arabic: 'جميل',
    sentences: [
      { german: 'Die Wohnung ist schön.', arabic: 'الشقة جميلة.' },
      { german: 'Der Garten ist schön.', arabic: 'الحديقة جميلة.' },
      { german: 'Mir gefällt es.', arabic: 'هذا يعجبني.' },
      { german: 'Wir haben eine schöne Wohnung mit Blick auf den Park.', arabic: 'لدينا شقة جميلة تطل على الحديقة.' },
      { german: 'Ein schönes Zuhause macht den Alltag viel angenehmer.', arabic: 'المنزل الجميل يجعل الحياة اليومية أكثر راحة بكثير.' }
    ]
  }
];

function HouseSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
  const rowRef = useRef(null);
  const arabicRef = useRef(null);
  const germanRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const rowEl = rowRef.current;
    const arabicEl = arabicRef.current;
    const germanEl = germanRef.current;
    if (!rowEl || !arabicEl || !germanEl) return;

    const checkWrap = () => {
      const arabicHeight = arabicEl.offsetHeight;
      const germanHeight = germanEl.offsetHeight;
      const rowWidth = rowEl.clientWidth;
      const arabicWidth = arabicEl.scrollWidth;
      const germanWidth = germanEl.scrollWidth;

      const isWrapped =
        arabicHeight > 36 ||
        germanHeight > 36 ||
        arabicWidth + germanWidth + 34 > rowWidth;

      setStacked(isWrapped);
    };

    checkWrap();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(checkWrap);
      observer.observe(rowEl);
      observer.observe(arabicEl);
      observer.observe(germanEl);
      return () => observer.disconnect();
    }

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

export default function HausUndWohnenBatch1Page() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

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

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    const article = parts[0]?.toLowerCase();
    const colorMap = {
      der: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    if (colorMap[article]) {
      return (
        <span>
          <span style={{ color: colorMap[article], fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          {parts.slice(1).join(' ')}
        </span>
      );
    }
    return <span style={{ fontWeight: 'bold' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    return sentenceStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = houseBatch1Data.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.sentences &&
        item.sentences.some(
          (s) =>
            s.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.arabic.includes(searchTerm)
        ))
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
          border: 1px solid rgba(0, 191, 255, 0.45);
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
          border-radius: 30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
        }
      `}
      </style>

      <h1 className="page-title">المنزل والسكن ومستلزماته (الدفعة 1: 1 - 50)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة أو قسم أو جملة..."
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
                <div className="item-number">{item.id}</div>

                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                </div>

                {isOpen && sentences.length > 0 && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <HouseSentenceRow
                        key={idx}
                        sentence={s}
                        speakGerman={speakGerman}
                        renderColoredSentence={renderColoredSentence}
                      />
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