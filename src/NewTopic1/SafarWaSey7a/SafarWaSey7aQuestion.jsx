import React, { useState, useEffect, useRef } from 'react';

const categoriesData = [
  {
    id: 'travel-planning-booking',
    title: 'تخطيط السفر والحجز — Reiseplanung, Tickets & Buchung',
    questions: [
      {
        id: 1,
        questionGerman: 'Wann und mit wem planst du deine Reise nach Deutschland?',
        questionArabic: 'متى ومع مَن تخطط لسفرك إلى ألمانيا؟',
        answers: [
          { german: 'Ich möchte im Sommer nach Deutschland reisen.', arabic: 'أريد السفر إلى ألمانيا في الصيف.' },
          { german: 'Ich plane eine Reise mit meiner Familie.', arabic: 'أخطط لرحلة مع عائلتي.' },
          { german: 'Wir möchten zwei Wochen in Deutschland bleiben.', arabic: 'نريد البقاء في ألمانيا لمدة أسبوعين.' },
          { german: 'Hast du schon eine Reise gebucht?', arabic: 'هل حجزت رحلة بالفعل؟' },
          { german: 'Nächstes Jahr möchte ich nach Deutschland reisen.', arabic: 'أريد السفر إلى ألمانيا في العام القادم.' },
          { german: 'Wir planen, im Sommer Urlaub zu machen.', arabic: 'نخطط لقضاء العطلة في الصيف.' },
          { german: 'Wir haben noch nicht entschieden, wohin wir reisen.', arabic: 'لم نقرر بعد إلى أين سنسافر.' },
          { german: 'Vielleicht besuchen wir nächstes Jahr Italien.', arabic: 'ربما نزور إيطاليا العام القادم.' },
          { german: 'Ich freue mich schon auf den Urlaub.', arabic: 'أنا متحمس بالفعل للعطلة.' }
        ]
      },
      {
        id: 2,
        questionGerman: 'Wie buchst du Flüge, Visum und Reiseversicherung?',
        questionArabic: 'كيف تحجز الطيران والتأشيرة وتأمين السفر؟',
        answers: [
          { german: 'Ich habe gestern ein Flugticket gekauft.', arabic: 'اشتريت تذكرة طيران أمس.' },
          { german: 'Ich werde die Flugtickets online buchen.', arabic: 'سأحجز تذاكر الطيران عبر الإنترنت.' },
          { german: 'Bevor wir verreisen, vergleichen wir die Hotelpreise im Internet.', arabic: 'قبل أن نسافر، نقارن أسعار الفنادق على الإنترنت.' },
          { german: 'Für die Einreise in dieses Land braucht man ein gültiges Visum.', arabic: 'للدخول إلى هذا البلد يحتاج المرء إلى تأشيرة سارية.' },
          { german: 'Ich habe mein Visum rechtzeitig bei der Botschaft beantragt.', arabic: 'قدمت طلب تأشيرتي في الوقت المناسب لدى السفارة.' },
          { german: 'Deckt die Reiseversicherung auch Krankheit und Gepäckverlust ab?', arabic: 'هل يغطي تأمين السفر المرض وفقدان الأمتعة أيضًا؟' }
        ]
      },
      {
        id: 3,
        questionGerman: 'Wie bereitest du Koffer, Dokumente und Abreise vor?',
        questionArabic: 'كيف تجهز الحقيبة والمستندات والمغادرة؟',
        answers: [
          { german: 'Hast du deinen Reisepass dabei?', arabic: 'هل جواز سفرك معك؟' },
          { german: 'Ja, mein Reisepass ist in meiner Tasche.', arabic: 'نعم، جواز سفري في حقيبتي.' },
          { german: 'Ich muss noch meinen Koffer packen.', arabic: 'ما زال عليّ تجهيز حقيبتي.' },
          { german: 'Vor der Reise muss ich meinen Koffer packen.', arabic: 'يجب أن أحزم حقيبتي قبل الرحلة.' },
          { german: 'Ich nehme nur das Nötigste mit.', arabic: 'سآخذ معي الأشياء الضرورية فقط.' },
          { german: 'Ich packe meinen Koffer.', arabic: 'أحزم حقيبتي.' },
          { german: 'Ich brauche einen Rucksack.', arabic: 'أحتاج حقيبة ظهر.' },
          { german: 'Ich reise morgen früh ab.', arabic: 'سأغادر غدًا في الصباح الباكر.' }
        ]
      },
      {
        id: 4,
        questionGerman: 'Wie fühlt man sich auf der ersten Reise und wie lange fliegt man?',
        questionArabic: 'كيف تشعر في أول رحلة وكم تستغرق الرحلة؟',
        answers: [
          { german: 'Ich reise zum ersten Mal allein.', arabic: 'أسافر بمفردي لأول مرة.' },
          { german: 'Ich bin ein bisschen aufgeregt.', arabic: 'أنا متحمس قليلًا.' },
          { german: 'Wann fliegt dein Flugzeug ab?', arabic: 'متى تقلع طائرتك؟' },
          { german: 'Mein Flug geht morgen früh.', arabic: 'رحلتي غدًا في الصباح الباكر.' },
          { german: 'Ich muss früh zum Flughafen fahren.', arabic: 'يجب أن أذهب إلى المطار مبكرًا.' },
          { german: 'Der Flughafen liegt außerhalb der Stadt.', arabic: 'يقع المطار خارج المدينة.' },
          { german: 'Wie lange dauert der Flug?', arabic: 'كم تستغرق الرحلة بالطائرة؟' },
          { german: 'Der Flug dauert ungefähr vier Stunden.', arabic: 'تستغرق الرحلة حوالي أربع ساعات.' }
        ]
      },
      {
        id: 5,
        questionGerman: 'Wie wählt man Sitzplätze im Flugzeug und fragt nach Ausgängen?',
        questionArabic: 'كيف تختار المقاعد في الطائرة وتسأل عن المخارج؟',
        answers: [
          { german: 'Ich möchte einen Fensterplatz haben.', arabic: 'أريد مقعدًا بجانب النافذة.' },
          { german: 'Ist dieser Platz noch frei?', arabic: 'هل هذا المقعد ما زال شاغرًا؟' },
          { german: 'Ich sitze neben meiner Schwester.', arabic: 'أجلس بجانب أختي.' },
          { german: 'Ich schaue aus dem Fenster.', arabic: 'أنظر من النافذة.' },
          { german: 'Wo ist der Ausgang?', arabic: 'أين المخرج؟' }
        ]
      }
    ]
  },
  {
    id: 'airport-flights-luggage',
    title: 'المطار والرحلات الجوية — Am Flughafen, Check-in & Flüge',
    questions: [
      {
        id: 6,
        questionGerman: 'Wo checkt man ein, gibt Gepäck auf und holt die Bordkarte?',
        questionArabic: 'أين نسجل الوصول ونسلم الأمتعة ونستلم بطاقة الصعود؟',
        answers: [
          { german: 'Wo ist der Check-in-Schalter?', arabic: 'أين مكتب تسجيل الوصول؟' },
          { german: 'Ich möchte einchecken.', arabic: 'أريد تسجيل الوصول.' },
          { german: 'Der Check-in ist dort drüben.', arabic: 'تسجيل الوصول هناك في الجهة الأخرى.' },
          { german: 'Wo bekomme ich die Bordkarte?', arabic: 'أين أحصل على بطاقة الصعود؟' },
          { german: 'Ich habe die Bordkarte verloren.', arabic: 'أضعت بطاقة الصعود.' },
          { german: 'Ich muss mein Ticket zeigen.', arabic: 'يجب أن أعرض تذكرتي.' },
          { german: 'Ich habe mich am Schalter gemeldet.', arabic: 'سجلت نفسي عند المكتب.' },
          { german: 'Kann ich mein Gepäck aufgeben?', arabic: 'هل يمكنني تسليم أمتعتي؟' },
          { german: 'Wo kann ich mein Gepäck abgeben?', arabic: 'أين يمكنني تسليم أمتعتي؟' },
          { german: 'Ich habe meinen Koffer aufgegeben.', arabic: 'سلمت حقيبتي.' }
        ]
      },
      {
        id: 7,
        questionGerman: 'Welche Regeln gelten für Handgepäck, Gewicht und Sicherheitskontrolle?',
        questionArabic: 'ما القواعد الخاصة بحقيبة اليد والوزن والتفتيش الأمني؟',
        answers: [
          { german: 'Ich habe nur Handgepäck.', arabic: 'لدي حقيبة يد فقط.' },
          { german: 'Wie viel Gepäck darf ich mitnehmen?', arabic: 'كم وزن الأمتعة المسموح؟' },
          { german: 'Mein Koffer ist zu schwer.', arabic: 'حقيبتي ثقيلة جدًا.' },
          { german: 'Mein Koffer ist schon sehr schwer.', arabic: 'حقيبتي ثقيلة جدًا بالفعل.' },
          { german: 'Der Koffer wiegt zwanzig Kilo.', arabic: 'الحقيبة تزن عشرين كيلو.' },
          { german: 'Meine Tasche ist zu groß für Handgepäck.', arabic: 'حقيبتي أكبر من مسموح حقيبة اليد.' },
          { german: 'Wo ist die Sicherheitskontrolle?', arabic: 'أين نقطة التفتيش الأمني؟' },
          { german: 'Bitte legen Sie die Flüssigkeiten heraus.', arabic: 'من فضلكم أخرجوا السوائل.' },
          { german: 'Man darf im Handgepäck keine großen Flaschen mit Flüssigkeiten mitnehmen.', arabic: 'لا يُسمح باصطحاب زجاجات سوائل كبيرة في حقيبة اليد.' },
          { german: 'Die Passkontrolle ist dort.', arabic: 'مراقبة الجوازات هناك.' }
        ]
      },
      {
        id: 8,
        questionGerman: 'Wie verlaufen Boarding, Flug, Service, Landung und Gepäckausgabe?',
        questionArabic: 'كيف تسير عملية الصعود والرحلة والخدمة والهبوط واستلام الأمتعة؟',
        answers: [
          { german: 'Am Flughafen sollte man mindestens zwei Stunden vor Abflug sein.', arabic: 'يجب التواجد في المطار قبل الإقلاع بساعتين على الأقل.' },
          { german: 'Wo ist das Gate?', arabic: 'أين البوابة؟' },
          { german: 'Bitte zeigen Sie mir mein Gate.', arabic: 'من فضلك أرشدني إلى بوابة الصعود الخاصة بي.' },
          { german: 'Nach der Sicherheitskontrolle warten wir am Gate auf das Boarding.', arabic: 'بعد التفتيش الأمني ننتظر عند البوابة للصعود إلى الطائرة.' },
          { german: 'Das Boarding beginnt um sieben.', arabic: 'الصعود يبدأ في السابعة.' },
          { german: 'Endlich können wir einsteigen.', arabic: 'أخيرًا يمكننا الصعود إلى الطائرة.' },
          { german: 'Bitte schnallen Sie sich während des Starts und der Landung an.', arabic: 'يرجى ربط حزام الأمان أثناء الإقلاع والهبوط.' },
          { german: 'Die Flugbegleiterin serviert den Fluggästen Getränke und Snacks.', arabic: 'تقدم مضيفة الطيران المشروبات والوجبات الخفيفة للمسافرين.' },
          { german: 'Während des Fluges lese ich ein Buch.', arabic: 'أقرأ كتابًا أثناء الرحلة.' },
          { german: 'Die Aussicht von oben ist wunderschön.', arabic: 'المنظر من الأعلى جميل جدًا.' },
          { german: 'Wir sind sicher gelandet.', arabic: 'لقد هبطنا بسلام.' },
          { german: 'Wo ist die Gepäckausgabe?', arabic: 'أين استلام الأمتعة؟' },
          { german: 'Jetzt müssen wir unsere Koffer abholen.', arabic: 'الآن يجب أن نستلم حقائبنا.' },
          { german: 'Mein Koffer ist nicht angekommen.', arabic: 'حقيبتي لم تصل.' }
        ]
      },
      {
        id: 9,
        questionGerman: 'Was sagt man bei Verspätung, Ausfall, Sitzplatz und Transfer am Flughafen?',
        questionArabic: 'ماذا نقول عند التأخير أو الإلغاء أو المقعد أو التنقل في المطار؟',
        answers: [
          { german: 'Mein Flug geht um acht.', arabic: 'رحلتي في الثامنة.' },
          { german: 'Wann ist der Abflug?', arabic: 'متى الإقلاع؟' },
          { german: 'Der Flug hat Verspätung.', arabic: 'الرحلة متأخرة.' },
          { german: 'Das Flugzeug hat heute Verspätung.', arabic: 'الطائرة متأخرة اليوم.' },
          { german: 'Der Flug hat eine Stunde Verspätung.', arabic: 'الرحلة متأخرة ساعة.' },
          { german: 'Der Flug wurde annulliert.', arabic: 'تم إلغاء الرحلة.' },
          { german: 'Ich muss umbuchen.', arabic: 'يجب أن أغيّر الحجز.' },
          { german: 'Ich habe meinen Anschlussflug verpasst.', arabic: 'فوّت رحلة الربط.' },
          { german: 'Ich möchte einen Fensterplatz.', arabic: 'أريد مقعدًا عند النافذة.' },
          { german: 'Ich sitze gern am Gang.', arabic: 'أحب الجلوس عند الممر.' },
          { german: 'Ich habe keinen Sitzplatz reserviert.', arabic: 'لم أحجز مقعدًا.' },
          { german: 'Ich habe meinen Sitzplatz bestätigt.', arabic: 'أكدت مقعدي.' },
          { german: 'Der Flug ist pünktlich.', arabic: 'الرحلة في موعدها.' },
          { german: 'Gibt es einen Direktflug?', arabic: 'هل توجد رحلة مباشرة؟' },
          { german: 'Der Flug geht über Frankfurt.', arabic: 'الرحلة عبر فرانكفورت.' },
          { german: 'Der Flug ist voll.', arabic: 'الرحلة ممتلئة.' },
          { german: 'Ich brauche einen Platz für mein Kind.', arabic: 'أحتاج مقعدًا لطفلي.' },
          { german: 'Der Pilot hat sich entschuldigt.', arabic: 'الطيار اعتذر.' },
          { german: 'Wir müssen noch eine Stunde warten.', arabic: 'يجب أن ننتظر ساعة أخرى.' },
          { german: 'Ich habe drei Stunden gewartet.', arabic: 'انتظرت ثلاث ساعات.' },
          { german: 'Wo ist der Shuttlebus?', arabic: 'أين الحافلة المكوكية؟' },
          { german: 'Der Bus fährt alle zehn Minuten.', arabic: 'الحافلة كل عشر دقائق.' },
          { german: 'Der Flughafen ist sehr groß.', arabic: 'المطار كبير جدًا.' },
          { german: 'Gibt es hier ein Café?', arabic: 'هل يوجد مقهى هنا؟' },
          { german: 'Ich habe das Gate nicht gefunden.', arabic: 'لم أجد البوابة.' },
          { german: 'Ich fliege nach Berlin.', arabic: 'أسافر إلى برلين.' },
          { german: 'Ich fahre mit dem Taxi zum Hotel.', arabic: 'سأذهب بالتاكسي إلى الفندق.' },
          { german: 'Wo kann ich Geld wechseln?', arabic: 'أين يمكنني صرف النقود؟' },
          { german: 'Ich habe den Flug verpasst.', arabic: 'فوّت الرحلة.' },
          { german: 'Vielen Dank, das war hilfreich.', arabic: 'شكرًا جزيلًا، كان ذلك مفيدًا.' }
        ]
      }
    ]
  },
  {
    id: 'hotels-accommodation-service',
    title: 'الفنادق والإقامة والخدمات — Im Hotel, Zimmer, Service & Check-out',
    questions: [
      {
        id: 10,
        questionGerman: 'Wie reserviert man ein Zimmer und checkt im Hotel ein?',
        questionArabic: 'كيف نحجز غرفة ونسجل الدخول في الفندق؟',
        answers: [
          { german: 'Das Hotel liegt direkt im Stadtzentrum.', arabic: 'يقع الفندق مباشرة في وسط المدينة.' },
          { german: 'Ich habe ein Zimmer für zwei Personen reserviert.', arabic: 'حجزت غرفة لشخصين.' },
          { german: 'Ich habe eine Reservierung auf meinen Namen.', arabic: 'لدي حجز باسمي.' },
          { german: 'Hier ist mein Reisepass.', arabic: 'هذا جواز سفري.' },
          { german: 'Ich habe ein Zimmer reserviert.', arabic: 'حجزت غرفة.' },
          { german: 'Haben Sie ein Zimmer frei?', arabic: 'هل لديكم غرفة فارغة؟' },
          { german: 'Ein Einzelzimmer, bitte.', arabic: 'غرفة فردية من فضلك.' },
          { german: 'Ich brauche ein Doppelzimmer.', arabic: 'أحتاج غرفة مزدوجة.' },
          { german: 'Ich brauche ein Einzelzimmer für drei Nächte.', arabic: 'أحتاج إلى غرفة فردية لثلاث ليالٍ.' },
          { german: 'Wir haben ein schönes Hotel mit Halbpension am Meer gebucht.', arabic: 'حجزنا فندقًا جميلًا يشمل الإفطار والعشاء عند البحر.' },
          { german: 'An der Rezeption im Hotel müssen wir ein Anmeldeformular ausfüllen.', arabic: 'في استقبال الفندق يجب أن نملأ استمارة تسجيل.' },
          { german: 'Die Rezeption ist rund um die Uhr besetzt.', arabic: 'الاستقبال مفتوح على مدار الساعة.' },
          { german: 'Ich brauche eine Bestätigung für das Hotel.', arabic: 'أحتاج تأكيدًا للفندق.' },
          { german: 'Das Hotel ist ausgebucht.', arabic: 'الفندق محجوز بالكامل.' },
          { german: 'Ich komme erst spät abends an, bitte halten Sie das Zimmer frei.', arabic: 'سأصل متأخرًا في المساء، يرجى الاحتفاظ بالغرفة.' }
        ]
      },
      {
        id: 11,
        questionGerman: 'Wie fragt man nach Preis, Frühstück, WLAN, Parkplatz und Aufzug?',
        questionArabic: 'كيف نسأل عن السعر والإفطار والواي فاي والموقف والمصعد؟',
        answers: [
          { german: 'Wann kann ich mein Zimmer bekommen?', arabic: 'متى يمكنني استلام غرفتي؟' },
          { german: 'Ihr Zimmer ist ab vierzehn Uhr verfügbar.', arabic: 'غرفتك متاحة ابتداءً من الساعة الثانية ظهرًا.' },
          { german: 'Wie viel kostet das Zimmer pro Nacht?', arabic: 'كم سعر الغرفة في الليلة الواحدة؟' },
          { german: 'Das Zimmer kostet sechzig Euro pro Nacht.', arabic: 'سعر الغرفة ستون يورو في الليلة.' },
          { german: 'Wie viel kostet die Nacht?', arabic: 'كم سعر الليلة؟' },
          { german: 'Ist das Frühstück im Preis enthalten?', arabic: 'هل الإفطار مشمول في السعر؟' },
          { german: 'Ja, das Frühstück ist inklusive.', arabic: 'نعم، الإفطار مشمول.' },
          { german: 'Ist das Frühstück inklusive?', arabic: 'هل الفطور مشمول؟' },
          { german: 'Wo kann ich frühstücken?', arabic: 'أين يمكنني تناول الإفطار؟' },
          { german: 'Das Restaurant befindet sich im Erdgeschoss.', arabic: 'يقع المطعم في الطابق الأرضي.' },
          { german: 'Wo ist der Frühstücksraum?', arabic: 'أين غرفة الفطور؟' },
          { german: 'Um wie viel Uhr gibt es Frühstück?', arabic: 'في أي ساعة يُقدّم الإفطار؟' },
          { german: 'Das Frühstück gibt es von sieben bis zehn Uhr.', arabic: 'يُقدّم الإفطار من الساعة السابعة حتى العاشرة.' },
          { german: 'Das Frühstück beginnt um sieben.', arabic: 'الفطور يبدأ في السابعة.' },
          { german: 'Ich habe das Frühstück verpasst.', arabic: 'فوّت الفطور.' },
          { german: 'Gibt es WLAN im Hotel?', arabic: 'هل توجد خدمة واي فاي في الفندق؟' },
          { german: 'Ist das WLAN im Zimmer kostenlos?', arabic: 'هل خدمة الواي فاي في الغرفة مجانية؟' },
          { german: 'Gibt es WLAN im Zimmer?', arabic: 'هل يوجد واي فاي في الغرفة؟' },
          { german: 'Gibt es im Hotel einen Aufzug?', arabic: 'هل يوجد مصعد في الفندق؟' },
          { german: 'Ja, der Aufzug ist gleich links.', arabic: 'نعم، المصعد على اليسار مباشرة.' },
          { german: 'Der Aufzug ist außer Betrieb.', arabic: 'المصعد خارج الخدمة.' },
          { german: 'Gibt es einen Parkplatz?', arabic: 'هل يوجد موقف سيارات؟' },
          { german: 'Das Parken kostet zehn Euro.', arabic: 'الموقف يكلف عشرة يوروهات.' },
          { german: 'Gibt es hier ein Fitnessstudio?', arabic: 'هل توجد صالة رياضية هنا؟' },
          { german: 'Können Sie mir ein Restaurant empfehlen?', arabic: 'هل يمكنكم أن تنصحوا لي بمطعم؟' },
          { german: 'Ich brauche ein Taxi um sechs Uhr.', arabic: 'أحتاج تاكسيًا في السادسة.' }
        ]
      },
      {
        id: 12,
        questionGerman: 'Wie beschreibt man das Zimmer und bittet um Service oder Wechsel?',
        questionArabic: 'كيف نصف الغرفة ونطلب خدمة أو تغييرها؟',
        answers: [
          { german: 'Hier ist Ihr Zimmerschlüssel.', arabic: 'تفضل، هذا مفتاح غرفتك.' },
          { german: 'Ihr Zimmer ist im ersten Stock, Nummer 12.', arabic: 'غرفتك في الطابق الأول، رقم 12.' },
          { german: 'Das Zimmer ist im dritten Stock.', arabic: 'الغرفة في الطابق الثالث.' },
          { german: 'Mein Zimmer hat einen schönen Balkon.', arabic: 'غرفتي تحتوي على شرفة جميلة.' },
          { german: 'Ich habe ein Zimmer mit Balkon.', arabic: 'لدي غرفة بشرفة.' },
          { german: 'Das Zimmer ist sauber und gemütlich.', arabic: 'الغرفة نظيفة ومريحة.' },
          { german: 'Das Zimmer ist sehr sauber.', arabic: 'الغرفة نظيفة جدًا.' },
          { german: 'Der Blick aus dem Fenster ist schön.', arabic: 'المنظر من النافذة جميل.' },
          { german: 'Ich möchte ein ruhiges Zimmer.', arabic: 'أريد غرفة هادئة.' },
          { german: 'Ich brauche die Zimmerkarte.', arabic: 'أحتاج بطاقة الغرفة.' },
          { german: 'Ich habe die Karte verloren.', arabic: 'أضعت البطاقة.' },
          { german: 'Der Schlüssel funktioniert nicht.', arabic: 'المفتاح لا يعمل.' },
          { german: 'Ich brauche mehr Handtücher.', arabic: 'أحتاج مناشف أكثر.' },
          { german: 'Ich brauche noch ein zusätzliches Handtuch.', arabic: 'أحتاج إلى منشفة إضافية.' },
          { german: 'Ich brauche noch eine Decke.', arabic: 'أحتاج بطانية أخرى.' },
          { german: 'Ich brauche einen Wecker.', arabic: 'أحتاج منبهًا.' },
          { german: 'Könnten Sie uns bitte morgen früh um sechs Uhr wecken?', arabic: 'هل يمكنك إيقاظنا غدًا في السادسة صباحًا من فضلك؟' },
          { german: 'Ich möchte das Zimmer wechseln.', arabic: 'أريد تغيير الغرفة.' },
          { german: 'Ich möchte ein anderes Zimmer.', arabic: 'أريد غرفة أخرى.' },
          { german: 'Das Hotel liegt im Zentrum.', arabic: 'الفندق في المركز.' },
          { german: 'Ich bleibe drei Nächte.', arabic: 'سأبقى ثلاث ليالٍ.' }
        ]
      },
      {
        id: 13,
        questionGerman: 'Was sagt man bei Zimmerproblemen, Lärm, Gepäckaufbewahrung und Check-out?',
        questionArabic: 'ماذا نقول عند مشاكل الغرفة والضجيج وحفظ الأمتعة وتسجيل المغادرة؟',
        answers: [
          { german: 'Die Klimaanlage funktioniert nicht.', arabic: 'التكييف لا يعمل.' },
          { german: 'Leider funktioniert die Klimaanlage nicht.', arabic: 'للأسف، مكيف الهواء لا يعمل.' },
          { german: 'Können Sie jemanden schicken?', arabic: 'هل يمكنكم إرسال شخص لإصلاحه؟' },
          { german: 'Das Bad ist sehr klein.', arabic: 'الحمام صغير جدًا.' },
          { german: 'Es ist zu laut auf der Straße.', arabic: 'الضجيج من الشارع عالٍ جدًا.' },
          { german: 'Der Lärm hat mich geweckt.', arabic: 'الضجيج أيقظني.' },
          { german: 'Ich habe ein Problem mit der Dusche.', arabic: 'لدي مشكلة في الدش.' },
          { german: 'Das Wasser ist nicht warm.', arabic: 'الماء ليس دافئًا.' },
          { german: 'Der Fernseher geht nicht an.', arabic: 'التلفاز لا يعمل.' },
          { german: 'Das Bett ist zu hart.', arabic: 'السرير صلب جدًا.' },
          { german: 'Ich habe eine Beschwerde.', arabic: 'لدي شكوى.' },
          { german: 'Kann ich mein Gepäck hier lassen?', arabic: 'هل يمكنني ترك أمتعتي هنا؟' },
          { german: 'Wo können wir unser Gepäck bis zur Abreise abstellen?', arabic: 'أين يمكننا ترك أمتعتنا حتى موعد المغادرة؟' },
          { german: 'Sie können Ihre Koffer kostenlos im Gepäckraum lassen.', arabic: 'يمكنكم ترك حقائبكم مجانًا في غرفة الأمتعة.' },
          { german: 'Ich möchte auschecken.', arabic: 'أريد تسجيل المغادرة.' },
          { german: 'Kann ich später auschecken?', arabic: 'هل يمكنني تأخير المغادرة؟' },
          { german: 'Ich möchte die Rechnung begleichen.', arabic: 'أريد تسوية الفاتورة.' },
          { german: 'Ich brauche eine Rechnung für die Firma.', arabic: 'أحتاج فاتورة للشركة.' },
          { german: 'Das Zimmer ist schon bezahlt.', arabic: 'الغرفة مدفوعة بالفعل.' },
          { german: 'Ich komme gern wieder.', arabic: 'سأعود بسرور.' }
        ]
      }
    ]
  },
  {
    id: 'holidays-nature-camping',
    title: 'الرحلات والإجازات والمصايف — Ausflüge, Urlaub, Meer, Berge & Camping',
    questions: [
      {
        id: 14,
        questionGerman: 'Wohin fährst du im Urlaub und wie reist man dorthin?',
        questionArabic: 'إلى أين تسافر في الإجازة وكيف تسافر إلى هناك؟',
        answers: [
          { german: 'Wir machen einen Ausflug.', arabic: 'سنقوم برحلة قصيرة.' },
          { german: 'Ich reise gern.', arabic: 'أحب السفر.' },
          { german: 'Wir fahren ans Meer.', arabic: 'سنذهب إلى البحر.' },
          { german: 'Ich brauche Urlaub.', arabic: 'أحتاج إجازة.' },
          { german: 'Wohin fährst du im Sommer?', arabic: 'إلى أين تسافر في الصيف؟' },
          { german: 'Ich fahre in die Berge.', arabic: 'سأذهب إلى الجبال.' },
          { german: 'Wir übernachten in einer Pension.', arabic: 'سنبيت في نُزل صغير.' },
          { german: 'Ich war noch nie in Deutschland.', arabic: 'لم أزر ألمانيا من قبل.' },
          { german: 'Wir fahren mit dem Zug.', arabic: 'نسافر بالقطار.' },
          { german: 'Wir fahren mit dem Auto.', arabic: 'نسافر بالسيارة.' },
          { german: 'Wir fahren am Freitag los.', arabic: 'سننطلق يوم الجمعة.' },
          { german: 'Ich möchte im Sommer nach Wien.', arabic: 'أريد الذهاب إلى فيينا في الصيف.' },
          { german: 'Ich fahre lieber ans Meer.', arabic: 'أفضل الذهاب إلى البحر.' }
        ]
      },
      {
        id: 15,
        questionGerman: 'Was braucht man für Strand, Wandern, See und Camping?',
        questionArabic: 'ماذا نحتاج للشاطئ والمشي الجبلي والبحيرة والتخييم؟',
        answers: [
          { german: 'Ich habe die Sonnencreme vergessen.', arabic: 'نسيت واقي الشمس.' },
          { german: 'Ich brauche bequeme Schuhe.', arabic: 'أحتاج حذاءً مريحًا.' },
          { german: 'Ich brauche einen Reiseführer.', arabic: 'أحتاج مرشدًا سياحيًا.' },
          { german: 'Ich brauche noch eine Landkarte.', arabic: 'أحتاج خريطة برية.' },
          { german: 'Der Strand ist voll.', arabic: 'الشاطئ مزدحم.' },
          { german: 'Ich schwimme gern im Meer.', arabic: 'أحب السباحة في البحر.' },
          { german: 'Die Kinder freuen sich auf den Strand.', arabic: 'الأطفال متشوقون للشاطئ.' },
          { german: 'Wir machen eine Wanderung.', arabic: 'سنقوم برحلة سير على الأقدام.' },
          { german: 'Der Berg ist sehr hoch.', arabic: 'الجبل مرتفع جدًا.' },
          { german: 'Wir zelten am See.', arabic: 'سنقيم في خيمة عند البحيرة.' },
          { german: 'Der See ist sehr ruhig.', arabic: 'البحيرة هادئة جدًا.' },
          { german: 'Wir übernachten im Zelt.', arabic: 'نبيت في خيمة.' },
          { german: 'Wir besuchen meine Verwandten.', arabic: 'سنزور أقاربي.' },
          { german: 'Ich möchte im Hotel schlafen.', arabic: 'أريد النوم في فندق.' }
        ]
      },
      {
        id: 16,
        questionGerman: 'Wie bewertet man Wetter, Dauer und Rückblick auf die Reise?',
        questionArabic: 'كيف نقيّم الطقس والمدة والانطباع عن الرحلة؟',
        answers: [
          { german: 'Das Wetter ist wunderschön.', arabic: 'الطقس رائع.' },
          { german: 'Es regnet leider.', arabic: 'للأسف تمطر.' },
          { german: 'Wir bleiben eine Woche.', arabic: 'سنبقى أسبوعًا.' },
          { german: 'Wir bleiben drei Nächte.', arabic: 'سنبقى ثلاث ليالٍ.' },
          { german: 'Wir bleiben bis Sonntag.', arabic: 'سنبقى حتى الأحد.' },
          { german: 'Hast du die Tickets?', arabic: 'هل معك التذاكر؟' },
          { german: 'Ich habe meinen Pass vergessen.', arabic: 'نسيت جواز سفري.' },
          { german: 'Ich freue mich auf die Reise.', arabic: 'أنا متشوق للرحلة.' },
          { german: 'Wir planen die Reise zusammen.', arabic: 'نخطط للرحلة معًا.' },
          { german: 'Ich habe genug Zeit.', arabic: 'لدي وقت كافٍ.' },
          { german: 'Ich habe keine Zeit für Urlaub.', arabic: 'ليس لدي وقت للإجازة.' },
          { german: 'Wir essen unterwegs.', arabic: 'نأكل في الطريق.' },
          { german: 'Die Fahrt war sehr lang.', arabic: 'كانت الرحلة طويلة جدًا.' },
          { german: 'Der Weg ist anstrengend.', arabic: 'الطريق مرهق.' },
          { german: 'Die Reise war anstrengend.', arabic: 'كانت الرحلة متعبة.' },
          { german: 'Der Ausflug war schön.', arabic: 'كانت الرحلة جميلة.' },
          { german: 'Der Urlaub war zu kurz.', arabic: 'كانت الإجازة قصيرة جدًا.' },
          { german: 'Der Ausblick war fantastisch.', arabic: 'كان المنظر رائعًا.' },
          { german: 'Ich habe viele Fotos gemacht.', arabic: 'التقطت صورًا كثيرة.' },
          { german: 'Ich habe die Reise storniert.', arabic: 'ألغيت الرحلة.' },
          { german: 'Die Reise hat viel Spaß gemacht.', arabic: 'كانت الرحلة ممتعة جدًا.' }
        ]
      }
    ]
  },
  {
    id: 'directions-navigation-places',
    title: 'الاتجاهات والطرق والأماكن — Nach dem Weg fragen, Richtungen & Orte',
    questions: [
      {
        id: 17,
        questionGerman: 'Wie fragt man nach dem Weg, Entfernung und Haltestellen?',
        questionArabic: 'كيف نسأل عن الطريق والمسافة والمحطات؟',
        answers: [
          { german: 'Entschuldigung, wo ist der Bahnhof?', arabic: 'عفوًا، أين محطة القطار؟' },
          { german: 'Wie komme ich zum Zentrum?', arabic: 'كيف أصل إلى المركز؟' },
          { german: 'Wie komme ich zum Bahnhof?', arabic: 'كيف أصل إلى المحطة؟' },
          { german: 'Ich kenne mich hier nicht aus.', arabic: 'لا أعرف الطريق هنا.' },
          { german: 'Ist es weit weg?', arabic: 'هل هو بعيد؟' },
          { german: 'Es ist nicht weit von hier.', arabic: 'إنه ليس بعيدًا من هنا.' },
          { german: 'Das ist fünf Minuten von hier.', arabic: 'هذا يبعد خمس دقائق من هنا.' },
          { german: 'Zu Fuß sind es zehn Minuten.', arabic: 'على الأقدام عشر دقائق.' },
          { german: 'Wie lange dauert es zu Fuß?', arabic: 'كم يستغرق على الأقدام؟' },
          { german: 'Wo ist die nächste Haltestelle?', arabic: 'أين أقرب محطة؟' },
          { german: 'Ich suche die Goethestraße.', arabic: 'أبحث عن شارع جوته.' },
          { german: 'Wie heißt diese Straße?', arabic: 'ما اسم هذا الشارع؟' },
          { german: 'Ich bin fremd hier.', arabic: 'أنا غريب هنا.' }
        ]
      },
      {
        id: 18,
        questionGerman: 'Wie erklärt man Richtungen, Kreuzungen und Landmarken?',
        questionArabic: 'كيف نشرح الاتجاهات والتقاطعات والمعالم؟',
        answers: [
          { german: 'Gehen Sie geradeaus.', arabic: 'امشوا مستقيمًا.' },
          { german: 'Dann biegen Sie rechts ab.', arabic: 'ثم انعطفوا يمينًا.' },
          { german: 'Die Straße ist links.', arabic: 'الشارع على اليسار.' },
          { german: 'Es ist auf der linken Seite.', arabic: 'إنه على الجانب الأيسر.' },
          { german: 'Es ist gleich um die Ecke.', arabic: 'إنه قريب جدًا عند الزاوية.' },
          { german: 'Folgen Sie der Straße.', arabic: 'اتبعوا الشارع.' },
          { german: 'Gehen Sie über die Kreuzung.', arabic: 'اعبروا التقاطع.' },
          { german: 'Es ist hinter dem Supermarkt.', arabic: 'إنه خلف السوبرماركت.' },
          { german: 'Neben der Kirche ist ein Park.', arabic: 'بجوار الكنيسة توجد حديقة.' },
          { german: 'Ich stehe vor dem Museum.', arabic: 'أنا أمام المتحف.' },
          { german: 'Wo ist der Eingang?', arabic: 'أين المدخل؟' },
          { german: 'Der Ausgang ist auf der anderen Seite.', arabic: 'المخرج على الجهة الأخرى.' },
          { german: 'Gibt es eine Abkürzung?', arabic: 'هل يوجد طريق مختصر؟' },
          { german: 'Ich muss zurückgehen.', arabic: 'يجب أن أعود.' },
          { german: 'Der Weg ist sehr kompliziert.', arabic: 'الطريق معقد جدًا.' },
          { german: 'Die Brücke ist gesperrt.', arabic: 'الجسر مغلق.' }
        ]
      },
      {
        id: 19,
        questionGerman: 'Welche Orte sucht man unterwegs und wie nutzt man Karte oder Transport?',
        questionArabic: 'ما الأماكن التي نبحث عنها في الطريق وكيف نستخدم الخريطة أو المواصلات؟',
        answers: [
          { german: 'Gibt es hier eine Apotheke in der Nähe?', arabic: 'هل توجد صيدلية قريبة هنا؟' },
          { german: 'Die Apotheke ist gleich dort.', arabic: 'الصيدلية هناك مباشرة.' },
          { german: 'Wo ist die Toilette in der Nähe?', arabic: 'أين مرحاض قريب؟' },
          { german: 'Ich suche einen Geldautomaten.', arabic: 'أبحث عن ماكينة صراف آلي.' },
          { german: 'Wo ist der Marktplatz?', arabic: 'أين ساحة السوق؟' },
          { german: 'Wo kann ich parken?', arabic: 'أين يمكنني ركن السيارة؟' },
          { german: 'Können Sie mir das auf der Karte zeigen?', arabic: 'هل يمكنكم أن تروني ذلك على الخريطة؟' },
          { german: 'Ich brauche einen Stadtplan.', arabic: 'أحتاج خريطة للمدينة.' },
          { german: 'Ich verstehe die Karte nicht.', arabic: 'لا أفهم الخريطة.' },
          { german: 'Die Karte ist falsch.', arabic: 'الخريطة خاطئة.' },
          { german: 'Ich habe kein Internet.', arabic: 'لا يوجد لدي إنترنت.' },
          { german: 'Ist das der richtige Weg?', arabic: 'هل هذا الطريق الصحيح؟' },
          { german: 'Ich glaube, ich bin falsch.', arabic: 'أظن أنني في الطريق الخطأ.' },
          { german: 'Der Bus fährt in die Stadt.', arabic: 'الحافلة تتجه إلى المدينة.' },
          { german: 'Ich fahre mit dem Fahrrad.', arabic: 'سأذهب بالدراجة.' },
          { german: 'Ich gehe zu Fuß.', arabic: 'سأذهب على الأقدام.' },
          { german: 'Ich brauche ein Taxi.', arabic: 'أحتاج تاكسيًا.' },
          { german: 'Können Sie mich mitnehmen?', arabic: 'هل يمكنكم أن تأخذوني معكم؟' },
          { german: 'Ich frage lieber einen Einheimischen.', arabic: 'أفضل أن أسأل شخصًا محليًا.' },
          { german: 'Bitte wiederholen Sie das.', arabic: 'من فضلكم أعيدوا ذلك.' },
          { german: 'Danke für die Auskunft.', arabic: 'شكرًا على المعلومة.' }
        ]
      }
    ]
  },
  {
    id: 'sightseeing-museums-tours',
    title: 'السياحة والمعالم والمتاحف والجولات — Sehenswürdigkeiten, Museen & Ausflüge',
    questions: [
      {
        id: 20,
        questionGerman: 'Wie kauft man Tickets, fragt nach Führungen und Fotoregeln?',
        questionArabic: 'كيف نشتري التذاكر ونسأل عن الجولات وقواعد التصوير؟',
        answers: [
          { german: 'Wo ist das Museum?', arabic: 'أين المتحف؟' },
          { german: 'Wann öffnet die Ausstellung?', arabic: 'متى يفتح المعرض؟' },
          { german: 'Ich möchte zwei Eintrittskarten.', arabic: 'أريد تذكرتي دخول.' },
          { german: 'Ich brauche ein Ticket für das Museum.', arabic: 'أحتاج تذكرة للمتحف.' },
          { german: 'Ich brauche eine Eintrittskarte.', arabic: 'أحتاج تذكرة دخول.' },
          { german: 'Ich brauche ein Ticket für Studenten.', arabic: 'أحتاج تذكرة للطلبة.' },
          { german: 'Der Eintritt ist frei.', arabic: 'الدخول مجاني.' },
          { german: 'Das Museum ist heute geschlossen.', arabic: 'المتحف مغلق اليوم.' },
          { german: 'Gibt es eine Führung?', arabic: 'هل توجد جولة مرشدة؟' },
          { german: 'Die Führung beginnt um zehn.', arabic: 'الجولة تبدأ في العاشرة.' },
          { german: 'Die Führung dauert eine Stunde.', arabic: 'الجولة تستغرق ساعة.' },
          { german: 'Gibt es eine Stadtführung?', arabic: 'هل توجد جولة سياحية في المدينة؟' },
          { german: 'Wann beginnt die Führung?', arabic: 'متى تبدأ الجولة؟' },
          { german: 'Wir machen eine Stadtrundfahrt.', arabic: 'سنقوم بجولة في المدينة.' },
          { german: 'Darf ich hier fotografieren?', arabic: 'هل يجوز التصوير هنا؟' },
          { german: 'Gibt es hier eine Touristeninformation?', arabic: 'هل يوجد مكتب معلومات سياحية هنا؟' },
          { german: 'In der Touristeninformation bekommt man einen kostenlosen Stadtplan.', arabic: 'في مكتب الاستعلامات السياحية يحصل المرء على خريطة مجانية للمدينة.' }
        ]
      },
      {
        id: 21,
        questionGerman: 'Welche Sehenswürdigkeiten, Bauwerke und Naturorte besichtigt man?',
        questionArabic: 'ما المعالم والمباني والأماكن الطبيعية التي نزورها؟',
        answers: [
          { german: 'Welche Sehenswürdigkeiten empfehlen Sie?', arabic: 'ما المعالم السياحية التي تنصحون بها؟' },
          { german: 'Was müssen wir sehen?', arabic: 'ما الذي يجب أن نراه؟' },
          { german: 'Ich möchte das Stadtmuseum besuchen.', arabic: 'أريد زيارة متحف المدينة.' },
          { german: 'Das Schloss ist sehr alt.', arabic: 'القصر قديم جدًا.' },
          { german: 'Der Turm ist berühmt.', arabic: 'البرج شهير.' },
          { german: 'Wir gehen auf den Turm.', arabic: 'سنصعد إلى البرج.' },
          { german: 'Der Turm ist über sechshundert Jahre alt.', arabic: 'البرج عمره أكثر من ستمائة سنة.' },
          { german: 'Die Kirche ist wunderschön.', arabic: 'الكنيسة جميلة جدًا.' },
          { german: 'Ich möchte den Dom besichtigen.', arabic: 'أريد زيارة الكاتدرائية.' },
          { german: 'Der Dom ist sehr bekannt.', arabic: 'الكاتدرائية مشهورة جدًا.' },
          { german: 'Das Denkmal steht im Park.', arabic: 'النصب التذكاري في الحديقة.' },
          { german: 'Das Denkmal ist sehr berühmt.', arabic: 'النصب التذكاري شهير جدًا.' },
          { german: 'Die Altstadt ist sehr schön.', arabic: 'البلدة القديمة جميلة جدًا.' },
          { german: 'Die Altstadt hat viele Cafés.', arabic: 'البلدة القديمة بها مقاهٍ كثيرة.' },
          { german: 'Der Park ist sehr groß.', arabic: 'الحديقة كبيرة جدًا.' },
          { german: 'Die Brücke ist bekannt.', arabic: 'الجسر مشهور.' },
          { german: 'Der Fluss ist wunderschön.', arabic: 'النهر جميل جدًا.' },
          { german: 'Der Zoo ist für Kinder ideal.', arabic: 'حديقة الحيوانات مثالية للأطفال.' },
          { german: 'Das Gebäude ist modern.', arabic: 'المبنى حديث.' },
          { german: 'Der Markt ist am Samstag geöffnet.', arabic: 'السوق مفتوح يوم السبت.' },
          { german: 'Wir besichtigen die Burg.', arabic: 'سنزور القلعة.' },
          { german: 'Von der alten Burg hat man einen tollen Blick über die ganze Stadt.', arabic: 'من القلعة القديمة يحظى المرء بإطلالة رائعة على المدينة كلها.' },
          { german: 'Der Eingang ist auf der Rückseite.', arabic: 'المدخل من الخلف.' }
        ]
      },
      {
        id: 22,
        questionGerman: 'Wie beschreibt man Ausflüge, Fotos, Konzerte und den Rückblick auf die Reise?',
        questionArabic: 'كيف نصف الجولات والصور والحفلات والعودة من الإجازة؟',
        answers: [
          { german: 'Wir gehen zu Fuß durch die Altstadt.', arabic: 'نسير على الأقدام في البلدة القديمة.' },
          { german: 'Wir warten auf den Bus.', arabic: 'ننتظر الحافلة.' },
          { german: 'Die Straße ist sehr eng.', arabic: 'الشارع ضيق جدًا.' },
          { german: 'Wir haben im Urlaub eine interessante Bootsfahrt auf dem Fluss gemacht.', arabic: 'قمنا في الإجازة برحلة قارب ممتعة في النهر.' },
          { german: 'Ich habe das Museum besucht.', arabic: 'زرت المتحف.' },
          { german: 'Die Ausstellung war interessant.', arabic: 'كان المعرض ممتعًا.' },
          { german: 'Ich interessiere mich für Geschichte.', arabic: 'أهتم بالتاريخ.' },
          { german: 'Das Konzert ist heute Abend.', arabic: 'الحفل الموسيقي هذا المساء.' },
          { german: 'Es gibt hier viele Touristen.', arabic: 'هناك سياح كثيرون هنا.' },
          { german: 'Der Blick von hier ist fantastisch.', arabic: 'المنظر من هنا رائع.' },
          { german: 'Die Aussicht auf die Stadt ist schön.', arabic: 'المنظر على المدينة جميل.' },
          { german: 'Die Fotos sind sehr schön geworden.', arabic: 'الصور أصبحت جميلة جدًا.' },
          { german: 'Ich habe den Turm bestiegen.', arabic: 'صعدت البرج.' },
          { german: 'Wir bleiben bis zum Abend.', arabic: 'سنبقى حتى المساء.' },
          { german: 'Ich möchte meine Reise verlängern.', arabic: 'أريد تمديد رحلتي.' },
          { german: 'Die Reise war schöner als erwartet.', arabic: 'كانت الرحلة أجمل مما توقعت.' },
          { german: 'Ich möchte nächstes Jahr wiederkommen.', arabic: 'أريد العودة مرة أخرى في العام القادم.' },
          { german: 'Der Besuch hat sich gelohnt.', arabic: 'كانت الزيارة تستحق.' },
          { german: 'Nach zwei Wochen Urlaub kehren wir erholt nach Hause zurück.', arabic: 'بعد أسبوعين من الإجازة نعود إلى المنزل مستريحين.' }
        ]
      }
    ]
  },
  {
    id: 'souvenirs-tourist-shopping',
    title: 'التسوق السياحي والهدايا التذكارية — Souvenirs, Einkaufen & Tax-Free',
    questions: [
      {
        id: 23,
        questionGerman: 'Welche Souvenirs, Geschenke und Postkarten kauft man im Urlaub?',
        questionArabic: 'ما التذكارات والهدايا والبطاقات البريدية التي نشتريها في الإجازة؟',
        answers: [
          { german: 'Ich möchte ein Souvenir kaufen.', arabic: 'أريد شراء تذكار.' },
          { german: 'Wo kann ich ein Souvenir kaufen?', arabic: 'أين يمكنني شراء تذكار؟' },
          { german: 'Ich möchte eine Postkarte kaufen.', arabic: 'أريد شراء بطاقة بريدية.' },
          { german: 'Ich habe meinen Freunden schöne Postkarten aus dem Urlaub geschickt.', arabic: 'أرسلت لأصدقائي بطاقات بريدية جميلة من الإجازة.' },
          { german: 'Am letzten Urlaubstag kaufen wir Geschenke für unsere Familie.', arabic: 'في آخر يوم من الإجازة نشتري هدايا لعائلتنا.' }
        ]
      },
      {
        id: 24,
        questionGerman: 'Wie fragt man nach regionalen Produkten, Verpackung und Tax-Free?',
        questionArabic: 'كيف نسأل عن المنتجات المحلية والتغليف واسترداد الضرائب؟',
        answers: [
          { german: 'Ist das ein typisches lokales Produkt?', arabic: 'هل هذا منتج محلي تقليدي؟' },
          { german: 'Können Sie das bruchsicher für den Flug verpacken?', arabic: 'هل يمكنكم تغليفه بشكل مقاوم للكسر للطائرة؟' },
          { german: 'Bekomme ich ein Tax-Free-Formular für den Flughafen?', arabic: 'هل أحصل على استمارة استرداد ضرائب للمطار؟' }
        ]
      }
    ]
  },
  {
    id: 'travel-issues-delays-refunds',
    title: 'مشاكل السفر والتأخيرات والاسترداد — Verspätungen, Beschwerden & Erstattung',
    questions: [
      {
        id: 25,
        questionGerman: 'Was sagt man bei Zug- oder Flugverspätung, Ausfall und Anschlussverlust?',
        questionArabic: 'ماذا نقول عند تأخر القطار أو الطائرة أو الإلغاء أو فوات الربط؟',
        answers: [
          { german: 'Der Zug hat eine Stunde Verspätung.', arabic: 'القطار متأخر ساعة.' },
          { german: 'Der Flug wurde gestrichen.', arabic: 'ألغيت الرحلة.' },
          { german: 'Ich habe den Anschluss verpasst.', arabic: 'فوّت رحلة الربط.' },
          { german: 'Der Anschlusszug wartet nicht.', arabic: 'قطار الربط لا ينتظر.' },
          { german: 'Ich muss umsteigen, aber der Zug fällt aus.', arabic: 'يجب أن أغير الوسيلة لكن القطار ملغى.' },
          { german: 'Der Bus kommt nicht.', arabic: 'الحافلة لا تأتي.' },
          { german: 'Ich habe den letzten Bus verpasst.', arabic: 'فوّت آخر حافلة.' },
          { german: 'Der Fahrplan hat sich geändert.', arabic: 'تغيرت الجدولة.' },
          { german: 'Was kann ich jetzt tun?', arabic: 'ماذا يمكنني أن أفعل الآن؟' },
          { german: 'Ich brauche eine Ersatzverbindung.', arabic: 'أحتاج ربطًا بديلًا.' },
          { german: 'Gibt es eine Alternative?', arabic: 'هل يوجد بديل؟' },
          { german: 'Ich brauche eine Bestätigung für die Verspätung.', arabic: 'أحتاج تأكيدًا للتأخير.' },
          { german: 'Ich warte schon lange.', arabic: 'أنتظر منذ وقت طويل.' },
          { german: 'Ich habe lange in der Schlange gestanden.', arabic: 'وقفت طويلًا في الطابور.' },
          { german: 'Ich bin zu spät angekommen.', arabic: 'وصلت متأخرًا.' },
          { german: 'Ich habe den Termin verpasst.', arabic: 'فوّت الموعد.' }
        ]
      },
      {
        id: 26,
        questionGerman: 'Wie meldet man Gepäckprobleme, Ticketschäden und falsche Auskünfte?',
        questionArabic: 'كيف نبلغ عن مشاكل الأمتعة وتلف التذاكر والمعلومات الخاطئة؟',
        answers: [
          { german: 'Ich habe mein Gepäck verloren.', arabic: 'فقدت أمتعتي.' },
          { german: 'Meine Tasche ist beschädigt.', arabic: 'حقيبتي تالفة.' },
          { german: 'Ich muss mein Gepäck abholen.', arabic: 'يجب أن أستلم أمتعتي.' },
          { german: 'Das Ticket ist ungültig.', arabic: 'التذكرة غير صالحة.' },
          { german: 'Ich habe das falsche Ticket gekauft.', arabic: 'اشتريت التذكرة الخطأ.' },
          { german: 'Der Automat funktioniert nicht.', arabic: 'الماكينة لا تعمل.' },
          { german: 'Der Schalter ist geschlossen.', arabic: 'المكتب مغلق.' },
          { german: 'Ich habe kein Bargeld.', arabic: 'ليس لدي نقود.' },
          { german: 'Die Information war falsch.', arabic: 'المعلومة كانت خاطئة.' },
          { german: 'Das Taxi kam zu spät.', arabic: 'جاء التاكسي متأخرًا.' },
          { german: 'Der Weg war gesperrt.', arabic: 'كان الطريق مغلقًا.' },
          { german: 'Das Wetter ist zu schlecht.', arabic: 'الطقس سيئ جدًا.' },
          { german: 'Wir müssen die Reise verschieben.', arabic: 'يجب أن نؤجل الرحلة.' }
        ]
      },
      {
        id: 27,
        questionGerman: 'Wie beantragt man Entschädigung, Rückerstattung und schreibt eine Beschwerde?',
        questionArabic: 'كيف نطلب التعويض واسترداد المبلغ ونكتب شكوى؟',
        answers: [
          { german: 'Wo ist der Kundenservice?', arabic: 'أين خدمة العملاء؟' },
          { german: 'Ich möchte eine Entschädigung.', arabic: 'أريد تعويضًا.' },
          { german: 'Das ist eine Unannehmlichkeit.', arabic: 'هذا إزعاج.' },
          { german: 'Ich habe das Hotel storniert.', arabic: 'ألغيت الفندق.' },
          { german: 'Das Zimmer war nicht wie beschrieben.', arabic: 'الغرفة لم تكن كما وُصفت.' },
          { german: 'Der Lärm war unerträglich.', arabic: 'الضجيج كان لا يُحتمل.' },
          { german: 'Die Klimaanlage war kaputt.', arabic: 'كان التكييف معطلًا.' },
          { german: 'Der Sitz war unbequem.', arabic: 'كان المقعد غير مريح.' },
          { german: 'Ich brauche ein neues Zimmer.', arabic: 'أحتاج غرفة جديدة.' },
          { german: 'Das Frühstück war nicht inklusive.', arabic: 'لم يكن الفطور مشمولًا.' },
          { german: 'Ich habe mich beschwert.', arabic: 'قدمت شكوى.' },
          { german: 'Niemand hat sich gemeldet.', arabic: 'لم يتواصل أحد.' },
          { german: 'Ich habe die Nummer verloren.', arabic: 'أضعت الرقم.' },
          { german: 'Ich muss hier übernachten.', arabic: 'يجب أن أبيت هنا.' },
          { german: 'Gibt es ein Hotel in der Nähe?', arabic: 'هل يوجد فندق قريب؟' },
          { german: 'Ich warte noch auf die Erstattung.', arabic: 'ما زلت أنتظر الاسترداد.' },
          { german: 'Ich möchte eine Rückerstattung.', arabic: 'أريد استرداد المبلغ.' },
          { german: 'Die Reise war eine Enttäuschung.', arabic: 'كانت الرحلة مخيبة.' },
          { german: 'Ich werde eine Beschwerde schreiben.', arabic: 'سأكتب شكوى.' },
          { german: 'Ich brauche die Adresse der Firma.', arabic: 'أحتاج عنوان الشركة.' },
          { german: 'Danke, dass Sie mir geholfen haben.', arabic: 'شكرًا لأنكم ساعدتموني.' }
        ]
      }
    ]
  },
  {
    id: 'emergencies-police-embassy-safety',
    title: 'الطوارئ والأمن والشرطة والسفارة — Notfälle, Polizei, Krankenwagen & Botschaft',
    questions: [
      {
        id: 28,
        questionGerman: 'Wie ruft man Polizei, Krankenwagen oder Feuerwehr im Notfall?',
        questionArabic: 'كيف نتصل بالشرطة أو الإسعاف أو المطافئ في حالة الطوارئ؟',
        answers: [
          { german: 'Der Notruf ist die 112.', arabic: 'رقم الطوارئ هو 112.' },
          { german: 'Es gibt einen Notfall.', arabic: 'هناك حالة طارئة.' },
          { german: 'Bitte helfen Sie mir!', arabic: 'من فضلكم ساعدوني!' },
          { german: 'Rufen Sie einen Krankenwagen!', arabic: 'اتصلوا بالإسعاف!' },
          { german: 'Bitte rufen Sie die Feuerwehr!', arabic: 'من فضلكم اتصلوا بالمطافئ!' },
          { german: 'Können Sie einen Arzt rufen?', arabic: 'هل يمكنكم استدعاء طبيب؟' },
          { german: 'Wo ist die Polizeiwache?', arabic: 'أين مركز الشرطة؟' },
          { german: 'Wo ist die nächste Polizeiwache?', arabic: 'أين أقرب مركز شرطة؟' },
          { german: 'Die Polizei war schnell da.', arabic: 'وصلت الشرطة بسرعة.' },
          { german: 'Wo ist das Krankenhaus?', arabic: 'أين المستشفى؟' },
          { german: 'Ich brauche ein Taxi zum Krankenhaus.', arabic: 'أحتاج تاكسيًا إلى المستشفى.' },
          { german: 'Wo ist der Notausgang?', arabic: 'أين مخرج الطوارئ؟' },
          { german: 'Ich habe den Unfall gesehen.', arabic: 'رأيت الحادث.' },
          { german: 'Der Zeuge hat geholfen.', arabic: 'الشاهد ساعدني.' }
        ]
      },
      {
        id: 29,
        questionGerman: 'Was sagt man bei Diebstahl, Verlust von Pass oder Anzeige?',
        questionArabic: 'ماذا نقول عند السرقة أو فقدان الجواز أو تقديم بلاغ؟',
        answers: [
          { german: 'Ich habe meine Tasche verloren.', arabic: 'فقدت حقيبتي.' },
          { german: 'Mein Koffer steht noch in Kairo.', arabic: 'حقيبتي لا تزال في القاهرة.' },
          { german: 'Mein Pass wurde gestohlen.', arabic: 'سُرق جواز سفري.' },
          { german: 'Mein Pass ist gestohlen worden.', arabic: 'جواز سفري سُرق.' },
          { german: 'Ich bin bestohlen worden.', arabic: 'لقد سُرقت.' },
          { german: 'Ich habe meine Dokumente verloren.', arabic: 'فقدت مستنداتي.' },
          { german: 'Ich habe meine Brieftasche verloren.', arabic: 'فقدت محفظتي.' },
          { german: 'Ich möchte eine Anzeige machen.', arabic: 'أريد تقديم بلاغ.' },
          { german: 'Ich möchte eine schriftliche Bestätigung.', arabic: 'أريد تأكيدًا مكتوبًا.' },
          { german: 'Ich brauche die Botschaft.', arabic: 'أحتاج السفارة.' },
          { german: 'Ich brauche eine Kopie des Passes.', arabic: 'أحتاج صورة من جواز السفر.' },
          { german: 'Der Mann hat mich bedroht.', arabic: 'الرجل هددني.' },
          { german: 'Ich fühle mich nicht sicher.', arabic: 'لا أشعر بالأمان.' },
          { german: 'Ich habe Angst.', arabic: 'أنا خائف.' }
        ]
      },
      {
        id: 30,
        questionGerman: 'Wie erklärt man Verletzungen, Medikamente, Sprache und Geldmangel?',
        questionArabic: 'كيف نشرح الإصابات والأدوية واللغة ونقص المال؟',
        answers: [
          { german: 'Ich habe Fieber.', arabic: 'لدي حمى.' },
          { german: 'Ich brauche meine Medikamente.', arabic: 'أحتاج أدويتي.' },
          { german: 'Ich habe mich verletzt.', arabic: 'لقد أصبت نفسي.' },
          { german: 'Ich brauche ein Pflaster.', arabic: 'أحتاج لاصقًا طبيًا.' },
          { german: 'Ich habe die Orientierung verloren.', arabic: 'فقدت الاتجاه.' },
          { german: 'Es ist schon dunkel.', arabic: 'قد أظلم الجو.' },
          { german: 'Der Strand ist gefährlich.', arabic: 'الشاطئ خطير.' },
          { german: 'Schwimmen Sie nicht hier!', arabic: 'لا تسبحوا هنا!' },
          { german: 'Der Weg ist zu steil.', arabic: 'الطريق شديد الانحدار.' },
          { german: 'Ich brauche ein Telefon.', arabic: 'أحتاج هاتفًا.' },
          { german: 'Ich habe die Nummer des Hotels.', arabic: 'لدي رقم الفندق.' },
          { german: 'Wo ist der nächste Geldautomat?', arabic: 'أين أقرب صراف آلي؟' },
          { german: 'Ich habe kein Geld mehr.', arabic: 'لم يتبقَّ معي مال.' },
          { german: 'Ich brauche einen Übersetzer.', arabic: 'أحتاج مترجمًا.' },
          { german: 'Ich spreche nur ein wenig Deutsch.', arabic: 'أتحدث الألمانية قليلًا فقط.' },
          { german: 'Ich brauche Hilfe bei der Übersetzung.', arabic: 'أحتاج مساعدة في الترجمة.' },
          { german: 'Ich bin allein hier.', arabic: 'أنا وحدي هنا.' },
          { german: 'Ich brauche einen ruhigen Ort.', arabic: 'أحتاج مكانًا هادئًا.' },
          { german: 'Die Reise war gefährlich.', arabic: 'كانت الرحلة خطيرة.' },
          { german: 'Ich bin wieder zu Hause.', arabic: 'عدت إلى البيت.' },
          { german: 'Ich bin Ihnen sehr dankbar.', arabic: 'أنا ممتن لكم جدًا.' },
          { german: 'Alles ist gut gegangen.', arabic: 'كل شيء مر على خير.' }
        ]
      }
    ]
  }
];

function QuestionRow({ item, renderColoredGermanWord, searchTerm }) {
  const rowRef = useRef(null);
  const arRef = useRef(null);
  const deRef = useRef(null);
  const [stackGerman, setStackGerman] = useState(false);

  useEffect(() => {
    const checkLayout = () => {
      const row = rowRef.current;
      const ar = arRef.current;
      const de = deRef.current;
      if (!row || !ar || !de) return;

      const prevWhiteSpace = de.style.whiteSpace;
      const prevFlexBasis = de.style.flexBasis;
      de.style.whiteSpace = 'nowrap';
      de.style.flexBasis = 'auto';

      const available = row.clientWidth - ar.offsetWidth - 12;
      const needed = de.scrollWidth;

      de.style.whiteSpace = prevWhiteSpace;
      de.style.flexBasis = prevFlexBasis;

      setStackGerman(needed > available || available < 120);
    };

    checkLayout();
    window.addEventListener('resize', checkLayout);
    return () => window.removeEventListener('resize', checkLayout);
  }, [item.questionArabic, item.questionGerman, searchTerm]);

  return (
    <div
      ref={rowRef}
      className={`question-row ${stackGerman ? 'stacked' : ''}`}
    >
      <div ref={arRef} className="arabic-sentence question-ar">
        {item.questionArabic}
      </div>
      <div ref={deRef} className="german-sentence question-de">
        {renderColoredGermanWord(item.questionGerman)}
      </div>
    </div>
  );
}

export default function SentencesTravelTourism() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openAnswers, setOpenAnswers] = useState({});

  const totalQuestionsCount = categoriesData.reduce(
    (acc, cat) => acc + cat.questions.length,
    0
  );

  const toggleAnswers = (e, id) => {
    e.stopPropagation();
    setOpenAnswers((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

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

  return (
    <div style={{ padding: '15px 10px 45px 10px', color: 'inherit', background: 'transparent', width: '100%', boxSizing: 'border-box' }}>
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
        .search-input {
          display: block;
          width: 100%;
          max-width: 500px;
          margin: 0 auto 20px auto;
          padding: 10px 14px;
          border-radius: 14px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
        }
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 35px 0 15px 0;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          direction: rtl;
          scroll-margin-top: 20px;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 30px;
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
          padding: 20px 18px 26px 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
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
        .question-row {
          display: flex;
          flex-direction: row;
          direction: rtl;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          gap: 12px;
          flex-wrap: nowrap;
        }
        .question-row.stacked {
          flex-wrap: wrap;
          gap: 6px;
        }
        .question-ar {
          flex: 0 0 auto;
          white-space: nowrap;
          text-align: right;
          direction: rtl;
        }
        .question-de {
          flex: 1 1 auto;
          min-width: 0;
          text-align: left;
          direction: ltr;
        }
        .question-row.stacked .question-ar {
          flex: 1 0 100%;
          white-space: normal;
        }
        .question-row.stacked .question-de {
          flex: 1 0 100%;
          text-align: left;
          white-space: normal;
        }
        .answers-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px dashed rgba(128, 128, 128, 0.55);
          padding-top: 12px;
        }
        .answer-box {
          border: 1.5px solid rgba(128, 128, 128, 0.65);
          border-radius: 20px 6px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          transition: border-color 0.2s ease;
        }
        .answer-box:hover {
          border-color: #00bfff;
        }
        .german-sentence {
          font-size: 1.02rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          word-break: break-word;
        }
        .arabic-sentence {
          font-size: 1.02rem;
          font-weight: bold;
          text-align: right;
          direction: rtl;
          word-break: break-word;
        }
        .toggle-answers-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 20px 6px;
          padding: 5px 18px;
          font-size: 0.85rem;
          font-weight: bold;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          transition: opacity 0.2s ease, transform 0.15s ease;
        }
        .toggle-answers-btn:hover {
          opacity: 0.92;
        }
        .toggle-answers-btn.show {
          background-color: #16a34a;
        }
        .toggle-answers-btn.hide {
          background-color: #ef4444;
        }
      `}</style>

      <h1 className="page-title">أسئلة وأجوبة: السياحة والسفر والطيران والفنادق باللغة الألمانية</h1>

      <div className="total-count-badge">
        إجمالي عدد الأسئلة المتاحة: <span>{totalQuestionsCount}</span> سؤال
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="ابحث في الأسئلة أو الإجابات (عربي / ألماني)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {categoriesData.map((category) => {
        const query = searchTerm.trim().toLowerCase();
        const filteredQuestions = category.questions.filter((item) => {
          if (!query) return true;
          const inQuestion =
            item.questionGerman.toLowerCase().includes(query) ||
            item.questionArabic.includes(searchTerm);
          const inAnswers = item.answers.some(
            (ans) =>
              ans.german.toLowerCase().includes(query) ||
              ans.arabic.includes(searchTerm)
          );
          return inQuestion || inAnswers;
        });

        if (filteredQuestions.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            <h2 className="category-title">{category.title}</h2>
            <div className="cards-container">
              {filteredQuestions.map((item) => {
                const isOpen = !!openAnswers[item.id];

                return (
                  <div
                    key={item.id}
                    className="vocab-card"
                    onClick={() => speakGerman(item.questionGerman)}
                  >
                    <div className="item-number">{item.id}</div>
                    <div className="audio-icon">🔊</div>

                    <QuestionRow
                      item={item}
                      renderColoredGermanWord={renderColoredGermanWord}
                      searchTerm={searchTerm}
                    />

                    {isOpen && (
                      <div className="answers-list">
                        {item.answers.map((ans, idx) => (
                          <div
                            key={idx}
                            className="answer-box"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakGerman(ans.german);
                            }}
                          >
                            <div className="arabic-sentence">{ans.arabic}</div>
                            <div className="german-sentence">
                              {renderColoredGermanWord(ans.german)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      className={`toggle-answers-btn ${isOpen ? 'hide' : 'show'}`}
                      onClick={(e) => toggleAnswers(e, item.id)}
                    >
                      {isOpen ? 'إخفاء الإجابات' : 'إظهار الإجابات'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}