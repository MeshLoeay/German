import React, { useEffect, useRef, useState } from 'react';

// القسم 1: السفر والمطارات والتذاكر (Reisen, Flughafen & Tickets) - كامل (1 - 78)
const travelSectionFullData = [
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Reise',
    arabic: 'الرحلة / السفرة',
    sentences: [
      { german: 'Die Reise nach Berlin dauert vier Stunden.', arabic: 'الرحلة إلى برلين تستغرق أربع ساعات.' },
      { german: 'Ich freue mich schon auf unsere Reise.', arabic: 'أنا متحمس بالفعل لرحلتنا.' },
      { german: 'Gute Reise und komm gut an!', arabic: 'رحلة سعيدة وتصل بالسلامة!' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Urlaub',
    arabic: 'العطلة / الإجازة',
    sentences: [
      { german: 'Im Sommer machen wir zwei Wochen Urlaub.', arabic: 'في الصيف نأخذ إجازة لمدة أسبوعين.' },
      { german: 'Wo verbringst du deinen nächsten Urlaub?', arabic: 'أين ستقضي إجازتك القادمة؟' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Ferien',
    arabic: 'العطلة المدرسية',
    sentences: [
      { german: 'Die Kinder haben bald Ferien.', arabic: 'الأطفال سيبدأون العطلة قريبًا.' },
      { german: 'In den Ferien fahren wir ans Meer.', arabic: 'في العطلة نذهب إلى البحر.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Ticket',
    arabic: 'التذكرة',
    sentences: [
      { german: 'Ich habe das Ticket online gekauft.', arabic: 'اشتريت التذكرة أونلاين.' },
      { german: 'Bitte zeige dein Ticket am Eingang.', arabic: 'من فضلك أظهر تذكرتك عند المدخل.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Fahrkarte',
    arabic: 'تذكرة السفر',
    sentences: [
      { german: 'Wo kann ich eine Fahrkarte kaufen?', arabic: 'أين يمكنني شراء تذكرة سفر؟' },
      { german: 'Vergiss nicht, die Fahrkarte zu entwerten.', arabic: 'لا تنسَ ختم تذكرة السفر.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Pass',
    arabic: 'جواز السفر',
    sentences: [
      { german: 'Mein Pass ist noch bis nächstes Jahr gültig.', arabic: 'جواز سفري صالح حتى العام القادم.' },
      { german: 'Hast du deinen Pass dabei?', arabic: 'هل جواز سفرك معك؟' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Reisepass',
    arabic: 'جواز السفر',
    sentences: [
      { german: 'Am Schalter brauche ich meinen Reisepass.', arabic: 'عند الشباك أحتاج جواز سفري.' },
      { german: 'Der Beamte prüft den Reisepass.', arabic: 'الموظف يفحص جواز السفر.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Ausweis',
    arabic: 'بطاقة الهوية',
    sentences: [
      { german: 'Bitte legen Sie Ihren Ausweis vor.', arabic: 'من فضلكم قدّموا بطاقة الهوية.' },
      { german: 'Ich habe meinen Ausweis im Hotel gelassen.', arabic: 'تركت بطاقة هويتي في الفندق.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Personalausweis',
    arabic: 'بطاقة الهوية الشخصية',
    sentences: [
      { german: 'Für den Flug reicht der Personalausweis.', arabic: 'للرحلة تكفي بطاقة الهوية الشخصية.' },
      { german: 'Mein Personalausweis ist neu.', arabic: 'بطاقة هويتي الشخصية جديدة.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Koffer',
    arabic: 'حقيبة السفر',
    sentences: [
      { german: 'Der Koffer ist zu schwer.', arabic: 'الحقيبة ثقيلة جدًا.' },
      { german: 'Ich packe heute Abend meinen Koffer.', arabic: 'سأحزم حقيبتي مساء اليوم.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Rucksack',
    arabic: 'حقيبة الظهر',
    sentences: [
      { german: 'Im Rucksack habe ich Wasser und Snacks.', arabic: 'في حقيبة الظهر معي ماء ووجبات خفيفة.' },
      { german: 'Der Rucksack ist sehr praktisch.', arabic: 'حقيبة الظهر عملية جدًا.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Gepäck',
    arabic: 'الأمتعة',
    sentences: [
      { german: 'Wo kann ich das Gepäck abgeben?', arabic: 'أين يمكنني تسليم الأمتعة؟' },
      { german: 'Unser Gepäck ist schon im Bus.', arabic: 'أمتعتنا أصبحت بالفعل في الباص.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Handgepäck',
    arabic: 'أمتعة اليد / شنطة اليد',
    sentences: [
      { german: 'Das Handgepäck darf nicht zu groß sein.', arabic: 'أمتعة اليد لا يجب أن تكون كبيرة جدًا.' },
      { german: 'Ich nehme nur Handgepäck mit.', arabic: 'سآخذ معي حقيبة يد فقط.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Grenze',
    arabic: 'الحدود',
    sentences: [
      { german: 'An der Grenze gibt es Kontrollen.', arabic: 'عند الحدود توجد إجراءات تفتيش.' },
      { german: 'Wir überqueren bald die Grenze.', arabic: 'سنعبر الحدود قريبًا.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Ausland',
    arabic: 'الخارج',
    sentences: [
      { german: 'Sie arbeitet seit einem Jahr im Ausland.', arabic: 'هي تعمل في الخارج منذ عام.' },
      { german: 'Reisen ins Ausland machen Spaß.', arabic: 'السفر إلى الخارج ممتع.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Botschaft',
    arabic: 'السفارة',
    sentences: [
      { german: 'Ich muss einen Termin bei der Botschaft machen.', arabic: 'يجب أن أحجز موعدًا في السفارة.' },
      { german: 'Die Botschaft liegt im Zentrum.', arabic: 'السفارة تقع في وسط المدينة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Konsulat',
    arabic: 'القنصلية',
    sentences: [
      { german: 'Das Konsulat hilft bei verlorenen Pässen.', arabic: 'القنصلية تساعد في حالة فقدان الجوازات.' },
      { german: 'Wir rufen morgen das Konsulat an.', arabic: 'سنتصل بالقنصلية غدًا.' }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Visum',
    arabic: 'التأشيرة',
    sentences: [
      { german: 'Für dieses Land brauche ich ein Visum.', arabic: 'لهذا البلد أحتاج إلى تأشيرة.' },
      { german: 'Mein Visum wurde genehmigt.', arabic: 'تمت الموافقة على تأشيرتي.' }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Zoll',
    arabic: 'الجمارك',
    sentences: [
      { german: 'Beim Zoll müssen wir warten.', arabic: 'عند الجمارك يجب أن ننتظر.' },
      { german: 'Der Zoll kontrolliert das Gepäck.', arabic: 'الجمارك تفتش الأمتعة.' }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Zollkontrolle',
    arabic: 'الجمارك / مراقبة الجمارك',
    sentences: [
      { german: 'Die Zollkontrolle ging heute schnell.', arabic: 'مراقبة الجمارك مرت بسرعة اليوم.' },
      { german: 'Nach der Zollkontrolle gehen wir zum Ausgang.', arabic: 'بعد مراقبة الجمارك نتجه إلى المخرج.' }
    ]
  },
  {
    id: 21,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Passkontrolle',
    arabic: 'مراقبة الجوازات',
    sentences: [
      { german: 'Die Schlange an der Passkontrolle ist lang.', arabic: 'الطابور عند مراقبة الجوازات طويل.' },
      { german: 'Nach der Passkontrolle holen wir das Gepäck.', arabic: 'بعد مراقبة الجوازات نستلم الأمتعة.' }
    ]
  },
  {
    id: 22,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Sicherheitskontrolle',
    arabic: 'التفتيش الأمني',
    sentences: [
      { german: 'Bei der Sicherheitskontrolle bitte den Laptop herausnehmen.', arabic: 'عند التفتيش الأمني أخرج اللابتوب من فضلك.' },
      { german: 'Wir sind schon durch die Sicherheitskontrolle.', arabic: 'لقد اجتزنا التفتيش الأمني بالفعل.' }
    ]
  },
  {
    id: 23,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Versicherung',
    arabic: 'التأمين',
    sentences: [
      { german: 'Eine gute Versicherung ist wichtig.', arabic: 'التأمين الجيد مهم.' },
      { german: 'Hat die Versicherung den Schaden bezahlt?', arabic: 'هل دفع التأمين قيمة الضرر؟' }
    ]
  },
  {
    id: 24,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Reiseversicherung',
    arabic: 'تأمين السفر',
    sentences: [
      { german: 'Wir haben eine Reiseversicherung abgeschlossen.', arabic: 'أبرمنا تأمين سفر.' },
      { german: 'Die Reiseversicherung deckt Arztkosten ab.', arabic: 'تأمين السفر يغطي مصاريف الطبيب.' }
    ]
  },
  {
    id: 25,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Flug',
    arabic: 'الرحلة الجوية',
    sentences: [
      { german: 'Der Flug nach München dauert eine Stunde.', arabic: 'الرحلة الجوية إلى ميونخ تستغرق ساعة.' },
      { german: 'Unser Flug geht um acht Uhr.', arabic: 'رحلتنا الجوية تقلع الساعة الثامنة.' }
    ]
  },
  {
    id: 26,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Flughafen',
    arabic: 'المطار',
    sentences: [
      { german: 'Wir fahren mit dem Zug zum Flughafen.', arabic: 'نذهب بالقطار إلى المطار.' },
      { german: 'Der Flughafen ist sehr groß.', arabic: 'المطار كبير جدًا.' }
    ]
  },
  {
    id: 27,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Terminal',
    arabic: 'الصالة',
    sentences: [
      { german: 'Unsere Airline fliegt von Terminal 2.', arabic: 'شركة الطيران لدينا تقلع من الصالة 2.' },
      { german: 'Bitte gehen Sie zum richtigen Terminal.', arabic: 'من فضلكم توجهوا إلى الصالة الصحيحة.' }
    ]
  },
  {
    id: 28,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Gate',
    arabic: 'البوابة',
    sentences: [
      { german: 'Das Gate wurde geändert.', arabic: 'تم تغيير البوابة.' },
      { german: 'Wir warten schon am Gate B12.', arabic: 'نحن ننتظر بالفعل عند البوابة B12.' }
    ]
  },
  {
    id: 29,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Flugsteig',
    arabic: 'بوابة المغادرة',
    sentences: [
      { german: 'Der Flugsteig ist gleich um die Ecke.', arabic: 'بوابة المغادرة قريبة جدًا بعد الزاوية.' },
      { german: 'Bitte achten Sie auf den Flugsteig.', arabic: 'من فضلكم انتبهوا لبوابة المغادرة.' }
    ]
  },
  {
    id: 30,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Bordkarte',
    arabic: 'بطاقة الصعود للطائرة',
    sentences: [
      { german: 'Ich habe die Bordkarte auf dem Handy.', arabic: 'بطاقة الصعود معي على الهاتف.' },
      { german: 'Am Gate brauchen Sie die Bordkarte.', arabic: 'عند البوابة تحتاجون إلى بطاقة الصعود.' }
    ]
  },
  {
    id: 31,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Check-in',
    arabic: 'تسجيل الوصول',
    sentences: [
      { german: 'Der Check-in öffnet zwei Stunden vorher.', arabic: 'تسجيل الوصول يفتح قبل ساعتين.' },
      { german: 'Wir machen den Check-in online.', arabic: 'ننفذ تسجيل الوصول أونلاين.' }
    ]
  },
  {
    id: 32,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Sitzplatz',
    arabic: 'المقعد / رقم المقعد',
    sentences: [
      { german: 'Welchen Sitzplatz hast du reserviert?', arabic: 'أي مقعد حجزت؟' },
      { german: 'Der Sitzplatz ist bequem.', arabic: 'المقعد مريح.' }
    ]
  },
  {
    id: 33,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Fensterplatz',
    arabic: 'مقعد الشباك',
    sentences: [
      { german: 'Ich nehme immer gern einen Fensterplatz.', arabic: 'أحب دائمًا أخذ مقعد الشباك.' },
      { german: 'Vom Fensterplatz sieht man die Wolken.', arabic: 'من مقعد الشباك ترى السحب.' }
    ]
  },
  {
    id: 34,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Gangplatz',
    arabic: 'مقعد الممر',
    sentences: [
      { german: 'Ein Gangplatz ist gut zum Aufstehen.', arabic: 'مقعد الممر جيد للوقوف والحركة.' },
      { german: 'Er hat einen Gangplatz bekommen.', arabic: 'حصل على مقعد الممر.' }
    ]
  },
  {
    id: 35,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Ankunft',
    arabic: 'الوصول',
    sentences: [
      { german: 'Die Ankunft ist um 14:30 Uhr.', arabic: 'الوصول الساعة 14:30.' },
      { german: 'Auf der Tafel steht die Ankunft.', arabic: 'الوصول مكتوب على اللوحة.' }
    ]
  },
  {
    id: 36,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Abfahrt',
    arabic: 'المغادرة',
    sentences: [
      { german: 'Die Abfahrt ist von Gleis 5.', arabic: 'المغادرة من الرصيف 5.' },
      { german: 'Bitte seien Sie vor der Abfahrt da.', arabic: 'من فضلكم كونوا هناك قبل المغادرة.' }
    ]
  },
  {
    id: 37,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Abflug',
    arabic: 'الإقلاع',
    sentences: [
      { german: 'Der Abflug verzögert sich um zwanzig Minuten.', arabic: 'الإقلاع يتأخر عشرين دقيقة.' },
      { german: 'Wir sind pünktlich zum Abflug bereit.', arabic: 'نحن جاهزون للإقلاع في الموعد.' }
    ]
  },
  {
    id: 38,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Landung',
    arabic: 'الهبوط',
    sentences: [
      { german: 'Die Landung war sehr sanft.', arabic: 'الهبوط كان ناعمًا جدًا.' },
      { german: 'Bitte bleiben Sie bis zur Landung angeschnallt.', arabic: 'من فضلكم ابقوا مربوطي الأحزمة حتى الهبوط.' }
    ]
  },
  {
    id: 39,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Verspätung',
    arabic: 'التأخير',
    sentences: [
      { german: 'Der Zug hat heute zehn Minuten Verspätung.', arabic: 'القطار متأخر اليوم عشر دقائق.' },
      { german: 'Wegen des Wetters gibt es Verspätung.', arabic: 'بسبب الطقس يوجد تأخير.' }
    ]
  },
  {
    id: 40,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Fahrplan',
    arabic: 'جدول المواعيد',
    sentences: [
      { german: 'Ich schaue kurz in den Fahrplan.', arabic: 'سأنظر سريعًا في جدول المواعيد.' },
      { german: 'Der Fahrplan hängt an der Haltestelle.', arabic: 'جدول المواعيد معلق في المحطة.' }
    ]
  },
  {
    id: 41,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Verbindung',
    arabic: 'الاتصال / الرحلة',
    sentences: [
      { german: 'Gibt es eine direkte Verbindung?', arabic: 'هل توجد رحلة مباشرة؟' },
      { german: 'Die Verbindung nach Zürich ist gut.', arabic: 'الرحلة إلى زيورخ جيدة.' }
    ]
  },
  {
    id: 42,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Anschluss',
    arabic: 'مواصلة الربط',
    sentences: [
      { german: 'Hoffentlich verpassen wir den Anschluss nicht.', arabic: 'أتمنى ألا نفوّت مواصلة الربط.' },
      { german: 'Der Anschluss wartet auf uns.', arabic: 'مواصلة الربط تنتظرنا.' }
    ]
  },
  {
    id: 43,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Umstieg',
    arabic: 'التبديل',
    sentences: [
      { german: 'Der Umstieg in Frankfurt dauert eine Stunde.', arabic: 'التبديل في فرانكفورت يستغرق ساعة.' },
      { german: 'Ich mag Reisen ohne Umstieg.', arabic: 'أحب السفر بدون تبديل.' }
    ]
  },
  {
    id: 44,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'einfach / hin und zurück',
    arabic: 'ذهاب فقط / ذهاب وعودة',
    sentences: [
      { german: 'Ein Ticket einfach oder hin und zurück?', arabic: 'تذكرة ذهاب فقط أم ذهاب وعودة؟' },
      { german: 'Ich nehme hin und zurück.', arabic: 'سآخذ ذهاب وعودة.' }
    ]
  },
  {
    id: 45,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Einreise',
    arabic: 'الدخول للبلد',
    sentences: [
      { german: 'Für die Einreise brauchen Sie ein Formular.', arabic: 'للدخول تحتاجون إلى استمارة.' },
      { german: 'Die Einreise verlief problemlos.', arabic: 'الدخول تم بدون مشاكل.' }
    ]
  },
  {
    id: 46,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Ausreise',
    arabic: 'المغادرة من البلد',
    sentences: [
      { german: 'Bei der Ausreise zeigen wir den Pass.', arabic: 'عند المغادرة نظهر الجواز.' },
      { german: 'Die Ausreise ist am Sonntag.', arabic: 'المغادرة يوم الأحد.' }
    ]
  },
  {
    id: 47,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Zwischenstopp',
    arabic: 'ترانزيت / توقف مؤقت',
    sentences: [
      { german: 'Wir haben einen Zwischenstopp in Doha.', arabic: 'لدينا توقف ترانزيت في الدوحة.' },
      { german: 'Der Zwischenstopp dauert drei Stunden.', arabic: 'الترانزيت يستغرق ثلاث ساعات.' }
    ]
  },
  {
    id: 48,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Fluggesellschaft',
    arabic: 'شركة الطيران',
    sentences: [
      { german: 'Mit welcher Fluggesellschaft fliegst du?', arabic: 'مع أي شركة طيران ستسافر؟' },
      { german: 'Die Fluggesellschaft bietet gutes Essen.', arabic: 'شركة الطيران تقدم طعامًا جيدًا.' }
    ]
  },
  {
    id: 49,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Gepäckausgabe',
    arabic: 'منطقة استلام الأمتعة',
    sentences: [
      { german: 'Die Gepäckausgabe ist im Erdgeschoss.', arabic: 'منطقة استلام الأمتعة في الدور الأرضي.' },
      { german: 'Wir warten an der Gepäckausgabe.', arabic: 'ننتظر عند منطقة استلام الأمتعة.' }
    ]
  },
  {
    id: 50,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Gepäckaufgabe',
    arabic: 'شباك تسليم الأمتعة',
    sentences: [
      { german: 'Die Gepäckaufgabe ist schon geschlossen.', arabic: 'شباك تسليم الأمتعة أغلق بالفعل.' },
      { german: 'Bitte gehen Sie zur Gepäckaufgabe.', arabic: 'من فضلكم توجهوا إلى شباك تسليم الأمتعة.' }
    ]
  },
  {
    id: 51,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Fundbüro',
    arabic: 'مكتب المفقودات',
    sentences: [
      { german: 'Frag mal im Fundbüro nach deiner Tasche.', arabic: 'اسأل في مكتب المفقودات عن حقيبتك.' },
      { german: 'Das Fundbüro ist bis 18 Uhr offen.', arabic: 'مكتب المفقودات مفتوح حتى الساعة 18.' }
    ]
  },
  {
    id: 52,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Abflughafen',
    arabic: 'مطار المغادرة الأصلي',
    sentences: [
      { german: 'Unser Abflughafen ist Kairo.', arabic: 'مطار المغادرة لدينا هو القاهرة.' },
      { german: 'Wir sind früh am Abflughafen.', arabic: 'نحن مبكرًا في مطار المغادرة.' }
    ]
  },
  {
    id: 53,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Zielflughafen',
    arabic: 'مطار الوصول النهائي',
    sentences: [
      { german: 'Der Zielflughafen ist Zürich.', arabic: 'مطار الوصول النهائي هو زيورخ.' },
      { german: 'Das Wetter am Zielflughafen ist sonnig.', arabic: 'الطقس في مطار الوصول مشمس.' }
    ]
  },
  {
    id: 54,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Duty-free-Shop',
    arabic: 'متجر السوق الحرة في المطار',
    sentences: [
      { german: 'Im Duty-free-Shop kaufen wir Schokolade.', arabic: 'في السوق الحرة نشتري شوكولاتة.' },
      { german: 'Der Duty-free-Shop ist gleich links.', arabic: 'متجر السوق الحرة على اليسار مباشرة.' }
    ]
  },
  {
    id: 55,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Fluggesellschafts-Lounge',
    arabic: 'صالة كبار الشخصيات لشركة الطيران',
    sentences: [
      { german: 'In der Fluggesellschafts-Lounge gibt es Kaffee.', arabic: 'في صالة شركة الطيران توجد قهوة.' },
      { german: 'Wir entspannen in der Lounge.', arabic: 'نسترخي في الصالة.' }
    ]
  },
  {
    id: 56,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Grenzpolizei',
    arabic: 'شرطة الحدود / أمن المنافذ',
    sentences: [
      { german: 'Die Grenzpolizei stellt ein paar Fragen.', arabic: 'شرطة الحدود تطرح بضعة أسئلة.' },
      { german: 'Bitte folgen Sie den Anweisungen der Grenzpolizei.', arabic: 'من فضلكم اتبعوا تعليمات شرطة الحدود.' }
    ]
  },
  {
    id: 57,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Reiseziel',
    arabic: 'وجهة السفر / المقصد',
    sentences: [
      { german: 'Was ist dein liebstes Reiseziel?', arabic: 'ما هي وجهتك المفضلة للسفر؟' },
      { german: 'Wir haben das Reiseziel geändert.', arabic: 'لقد غيّرنا وجهة السفر.' }
    ]
  },
  {
    id: 58,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Hauptsaison',
    arabic: 'موسم الذروة السياحي',
    sentences: [
      { german: 'In der Hauptsaison sind die Hotels teuer.', arabic: 'في موسم الذروة تكون الفنادق غالية.' },
      { german: 'Buchen Sie früh für die Hauptsaison.', arabic: 'احجز مبكرًا لموسم الذروة.' }
    ]
  },
  {
    id: 59,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Nebensaison',
    arabic: 'الموسم السياحي المنخفض',
    sentences: [
      { german: 'In der Nebensaison ist es ruhiger.', arabic: 'في الموسم المنخفض يكون المكان أهدأ.' },
      { german: 'Wir reisen gern in der Nebensaison.', arabic: 'نحب السفر في الموسم المنخفض.' }
    ]
  },
  {
    id: 60,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Reisedauer',
    arabic: 'مدة الرحلة',
    sentences: [
      { german: 'Die Reisedauer beträgt fünf Tage.', arabic: 'مدة الرحلة خمسة أيام.' },
      { german: 'Wie lang ist die Reisedauer?', arabic: 'كم تبلغ مدة الرحلة؟' }
    ]
  },
  {
    id: 61,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Fernweh',
    arabic: 'الحنين إلى السفر والترحال',
    sentences: [
      { german: 'Bei diesen Fotos bekomme ich Fernweh.', arabic: 'عند رؤية هذه الصور أشعر بالحنين للسفر.' },
      { german: 'Das Fernweh ist groß.', arabic: 'الحنين إلى السفر كبير.' }
    ]
  },
  {
    id: 62,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Erholung',
    arabic: 'الاستجمام والراحة',
    sentences: [
      { german: 'Dieser Urlaub dient der Erholung.', arabic: 'هذه الإجازة مخصصة للاستجمام.' },
      { german: 'Nach der Arbeit brauche ich Erholung.', arabic: 'بعد العمل أحتاج إلى راحة.' }
    ]
  },
  {
    id: 63,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Wechselkurs',
    arabic: 'سعر الصرف',
    sentences: [
      { german: 'Wie ist heute der Wechselkurs?', arabic: 'كم سعر الصرف اليوم؟' },
      { german: 'Der Wechselkurs ist gerade günstig.', arabic: 'سعر الصرف مناسب الآن.' }
    ]
  },
  {
    id: 64,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Währung',
    arabic: 'العملة',
    sentences: [
      { german: 'Welche Währung hat die Schweiz?', arabic: 'ما عملة سويسرا؟' },
      { german: 'Der Euro ist eine bekannte Währung.', arabic: 'اليورو عملة معروفة.' }
    ]
  },
  {
    id: 65,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Trinkgeld',
    arabic: 'البقشيش',
    sentences: [
      { german: 'In Deutschland gibt man oft Trinkgeld.', arabic: 'في ألمانيا يُعطى البقشيش غالبًا.' },
      { german: 'Das Trinkgeld ist im Preis nicht drin.', arabic: 'البقشيش غير مشمول في السعر.' }
    ]
  },
  {
    id: 66,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Check-out',
    arabic: 'تسجيل المغادرة',
    sentences: [
      { german: 'Der Check-out ist bis elf Uhr.', arabic: 'تسجيل المغادرة حتى الساعة الحادية عشرة.' },
      { german: 'Wir machen den Check-out an der Rezeption.', arabic: 'ننفذ تسجيل المغادرة في الاستقبال.' }
    ]
  },
  {
    id: 67,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'das Übergepäck',
    arabic: 'الأمتعة الزائدة عن الوزن',
    sentences: [
      { german: 'Für Übergepäck muss man extra zahlen.', arabic: 'للأمتعة الزائدة يجب دفع رسوم إضافية.' },
      { german: 'Wir haben kein Übergepäck.', arabic: 'ليس لدينا أمتعة زائدة.' }
    ]
  },
  {
    id: 68,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Gepäckaufbewahrung',
    arabic: 'مكتب حفظ الأمتعة',
    sentences: [
      { german: 'Wir lassen den Koffer in der Gepäckaufbewahrung.', arabic: 'نترك الحقيبة في مكتب حفظ الأمتعة.' },
      { german: 'Wo ist die Gepäckaufbewahrung?', arabic: 'أين مكتب حفظ الأمتعة؟' }
    ]
  },
  {
    id: 69,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Geldautomat',
    arabic: 'ماكينة الصراف الآلي',
    sentences: [
      { german: 'Ich hole Bargeld am Geldautomat.', arabic: 'أسحب نقودًا من ماكينة الصراف الآلي.' },
      { german: 'Der Geldautomat ist in der Halle.', arabic: 'ماكينة الصراف الآلي في الصالة.' }
    ]
  },
  {
    id: 70,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Wechselstube',
    arabic: 'مكتب صرافة',
    sentences: [
      { german: 'In der Wechselstube tausche ich Geld.', arabic: 'في مكتب الصرافة أبدّل النقود.' },
      { german: 'Die Wechselstube hat gute Preise.', arabic: 'مكتب الصرافة أسعاره جيدة.' }
    ]
  },
  {
    id: 71,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Direktflug',
    arabic: 'رحلة مباشرة',
    sentences: [
      { german: 'Ich buche lieber einen Direktflug.', arabic: 'أفضل حجز رحلة مباشرة.' },
      { german: 'Der Direktflug spart viel Zeit.', arabic: 'الرحلة المباشرة توفر وقتًا كثيرًا.' }
    ]
  },
  {
    id: 72,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Anschlussflug',
    arabic: 'رحلة متابعة / ربط',
    sentences: [
      { german: 'Unser Anschlussflug geht in einer Stunde.', arabic: 'رحلة المتابعة تقلع بعد ساعة.' },
      { german: 'Der Anschlussflug ist auf demselben Ticket.', arabic: 'رحلة المتابعة على نفس التذكرة.' }
    ]
  },
  {
    id: 73,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Landebahn',
    arabic: 'مدرج الهبوط',
    sentences: [
      { german: 'Das Flugzeug nähert sich der Landebahn.', arabic: 'الطائرة تقترب من مدرج الهبوط.' },
      { german: 'Die Landebahn ist beleuchtet.', arabic: 'مدرج الهبوط مضاء.' }
    ]
  },
  {
    id: 74,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Startbahn',
    arabic: 'مدرج الإقلاع',
    sentences: [
      { german: 'Wir rollen jetzt auf die Startbahn.', arabic: 'نتجه الآن إلى مدرج الإقلاع.' },
      { german: 'Die Startbahn ist lang.', arabic: 'مدرج الإقلاع طويل.' }
    ]
  },
  {
    id: 75,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Reisepassverlust',
    arabic: 'فقدان جواز السفر',
    sentences: [
      { german: 'Melden Sie den Reisepassverlust sofort.', arabic: 'أبلغ عن فقدان جواز السفر فورًا.' },
      { german: 'Bei Reisepassverlust hilft die Botschaft.', arabic: 'عند فقدان الجواز تساعد السفارة.' }
    ]
  },
  {
    id: 76,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Gültigkeit',
    arabic: 'صلاحية التذكرة أو الوثيقة',
    sentences: [
      { german: 'Bitte prüfen Sie die Gültigkeit des Passes.', arabic: 'من فضلكم تحققوا من صلاحية الجواز.' },
      { german: 'Die Gültigkeit beträgt sechs Monate.', arabic: 'الصلاحية ستة أشهر.' }
    ]
  },
  {
    id: 77,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'die Zollerklärung',
    arabic: 'إقرار جمركي',
    sentences: [
      { german: 'Ich habe die Zollerklärung ausgefüllt.', arabic: 'ملأت الإقرار الجمركي.' },
      { german: 'Müssen wir eine Zollerklärung abgeben?', arabic: 'هل يجب تقديم إقرار جمركي؟' }
    ]
  },
  {
    id: 78,
    categoryNum: 1,
    categoryTitle: 'السفر والمطارات والتذاكر',
    german: 'der Gepäckanhänger',
    arabic: 'بطاقة تعريف الحقائب',
    sentences: [
      { german: 'Schreib deinen Namen auf den Gepäckanhänger.', arabic: 'اكتب اسمك على بطاقة تعريف الحقائب.' },
      { german: 'Der Gepäckanhänger ist am Griff.', arabic: 'بطاقة التعريف مثبتة في المقبض.' }
    ]
  }
];

function TravelSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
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

export default function TravelSectionFullPage() {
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
      const cleanText = text.split('/')[0].trim();
      const utterance = new SpeechSynthesisUtterance(cleanText);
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

  const filteredData = travelSectionFullData.filter(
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
      `}</style>

      <h1 className="page-title">السفر والمطارات والتذاكر (1 - 78)</h1>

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
                      <TravelSentenceRow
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