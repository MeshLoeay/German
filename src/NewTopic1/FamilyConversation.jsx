import React, { useState } from 'react';

const familyConversationsData = [
  {
    id: 132,
    titleAr: 'من أنتِ؟',
    titleDe: 'Wer bist du?',
    lines: [
      { german: 'Loeay, mein Schatz, ich liebe dich!', arabic: 'لؤي حبيبي أنا أحبك!' },
      { german: 'Weg von meinem Geld!', arabic: 'ابتعدي عن نقودي!' },
      { german: 'Du bist mein Mann, also ist es mein Geld!', arabic: 'أنت زوجي، إذًا هي نقودي!' },
      { german: 'Nein, ich kenne dich nicht! Wer bist du?', arabic: 'لا، أنا لا أعرفك! من أنتِ؟' }
    ]
  },
  {
    id: 133,
    titleAr: 'السيارة والخطر',
    titleDe: 'Das Auto und die Gefahr',
    lines: [
      { german: 'Mein lieber Mann, ich will dein Auto.', arabic: 'زوجي العزيز، أريد سيارتك.' },
      { german: 'Nein.', arabic: 'لا.' },
      { german: 'Hast du Angst um mich, dass ich einen Unfall mache?', arabic: 'هل تخاف عليّ من أن أتسبب في حادث؟' },
      { german: 'Nein, ich habe Angst um die Menschen und das Auto zusammen!', arabic: 'لا، أنا خائف على الأشخاص والسيارة الاثنين معًا!' }
    ]
  },
   {
    id: 147,
    titleAr: 'طلب النقود من الأخ',
    titleDe: 'Nach Geld fragen',
    lines: [
     { german: 'Mein schöner Bruder Loeay, ich bin deine Schwester.', arabic: 'أخي لؤي الجميل، أنا أختك.' },
      { german: 'Was willst du?', arabic: 'ماذا تريدين؟' },
      { german: 'Ich will Geld.', arabic: 'أريد نقودًا.' },
      { german: 'Nein.', arabic: 'لا.' }
    ]
  },
  {
    id: 148,
    titleAr: 'طلب الملابس الجديدة',
    titleDe: 'Nach neuen Klamotten fragen',
    lines: [
      { german: 'Meine liebe Schwester, ich bin deine Schwester.', arabic: 'أختي العزيزة، أنا أختك.' },
      { german: 'Was willst du?', arabic: 'ماذا تريدين؟' },
      { german: 'Ich will deine neuen Kleider.', arabic: 'أريد ملابسك الجديدة.' },
      { german: 'Nein, du Bettlerin!', arabic: 'لا أيتها المتسولة!' }
    ]
  },
  {
    id: 134,
    titleAr: 'بطاقة البنك',
    titleDe: 'Die Bankkarte',
    lines: [
      { german: 'Gib mir mal kurz deine Bankkarte.', arabic: 'هات كارت البنك بتاعك ثانية.' },
      { german: 'Wofür denn schon wieder?', arabic: 'عشان إيه تاني؟' },
      { german: 'Nur ein kleines Kleid kaufen.', arabic: 'أشتري فستان صغير بس.' },
      { german: 'Klein?! Letztes Mal war es ein halbes Gehalt!', arabic: 'صغير؟! المرة اللي فاتت كان نص المرتب!' }
    ]
  },
  {
    id: 135,
    titleAr: 'على الحساب',
    titleDe: 'Auf meine Kosten',
    lines: [
      { german: 'Ich habe heute etwas für uns bestellt.', arabic: 'أنا طلبت حاجة لينا النهاردة.' },
      { german: 'Sehr lieb von dir! Was gibt es?', arabic: 'يا سلام على الذوق! أكل إيه؟' },
      { german: 'Pizza, und du zahlst.', arabic: 'بيتزا، وأنت اللي هتدفع.' },
      { german: 'Aha! Das ist also „für uns“!', arabic: 'آها! ده اسمه «لينا» بقى!' }
    ]
  },
  {
    id: 136,
    titleAr: 'الحمية الغذائية',
    titleDe: 'Die Diät',
    lines: [
      { german: 'Ab heute mache ich Diät.', arabic: 'من النهاردة هعمل دايت.' },
      { german: 'Wirklich? Schon wieder?', arabic: 'بجد؟ تاني؟' },
      { german: 'Ja, nur Salat und Wasser.', arabic: 'آه، سلطة ومية بس.' },
      { german: 'Und was ist das Stück Kuchen in deiner Hand?', arabic: 'وإيه حتة الكيك اللي في إيدك دي؟' }
    ]
  },
  {
    id: 137,
    titleAr: 'تأخير الرد',
    titleDe: 'Späte Antwort',
    lines: [
      { german: 'Warum hast du zwei Stunden nicht geantwortet?', arabic: 'مردتش ليه بقى لك ساعتين؟' },
      { german: 'Ich habe geschlafen!', arabic: 'كنت نايم!' },
      { german: 'Und warum bist du online?', arabic: 'وأونلاين ليه طيب؟' },
      { german: 'Das ist ein Bug im System!', arabic: 'ده عيب تقني في السيستم!' }
    ]
  },
  {
    id: 138,
    titleAr: 'مفاتيح البيت',
    titleDe: 'Die Hausschlüssel',
    lines: [
      { german: 'Hast du deinen Schlüssel dabei?', arabic: 'مفتاحك معاك؟' },
      { german: 'Nein, ich habe ihn vergessen.', arabic: 'لأ، نسيته.' },
      { german: 'Und wer macht mir auf, wenn ich später komme?', arabic: 'ومين هيفتح لي لما أرجع متأخر؟' },
      { german: 'Die Geister machen dir bestimmt auf!', arabic: 'أكيد العفاريت هيفتحوا لك!' }
    ]
  },
  {
    id: 139,
    titleAr: 'دور التنظيف',
    titleDe: 'Putztag',
    lines: [
      { german: 'Heute ist dein Tag zum Aufräumen.', arabic: 'النهاردة دورك تروّق.' },
      { german: 'Warum immer ich?', arabic: 'اشمعنى أنا دايمًا؟' },
      { german: 'Weil ich gestern gekocht habe.', arabic: 'عشان أنا طبخت امبارح.' },
      { german: 'Ein Stück Brot ist kein Kochen!', arabic: 'لقمة عيش مش طبخ!' }
    ]
  },
  {
    id: 140,
    titleAr: 'في المطبخ',
    titleDe: 'In der Küche',
    lines: [
      { german: 'Riechst du das? Es brennt!', arabic: 'شامم الريحة؟ الأكل بيتحرق!' },
      { german: 'Ich habe doch nur kurz aufs Handy geschaut!', arabic: 'ما أنا بصيت في الموبايل ثانية بس!' },
      { german: 'Die Pfanne ist schwarz!', arabic: 'الطاسة بقت فحمة!' },
      { german: 'Das ist jetzt „Grillgeschmack“!', arabic: 'ده بقى اسمه «طعم المشوي»!' }
    ]
  },
  {
    id: 141,
    titleAr: 'الاستعداد للخروج',
    titleDe: 'Fertig in fünf Minuten',
    lines: [
      { german: 'Bist du fertig? Wir müssen los!', arabic: 'جاهز؟ لازم نمشي!' },
      { german: 'Noch fünf Minuten!', arabic: 'خمس دقايق بس!' },
      { german: 'Das hast du vor einer halben Stunde gesagt.', arabic: 'أنت قايل كده من نص ساعة.' },
      { german: 'Die Zeit vergeht halt schnell!', arabic: 'الوقت بيجري بقى!' }
    ]
  },
  {
    id: 142,
    titleAr: 'البطانية في الشتاء',
    titleDe: 'Die Decke im Winter',
    lines: [
      { german: 'Warum hast du die ganze Decke genommen?', arabic: 'واخد البطانية كلها لوحدك ليه؟' },
      { german: 'Mir war kalt!', arabic: 'كنت بردان!' },
      { german: 'Und ich bin hier zu Eis geworden!', arabic: 'وأنا هنا بقيت تلجة!' },
      { german: 'Komm näher, dann wird dir warm.', arabic: 'قرب شوية وهتدفي.' }
    ]
  },
  {
    id: 143,
    titleAr: 'مشكلة في التلفزيون',
    titleDe: 'Kein Bild am Fernseher',
    lines: [
      { german: 'Der Fernseher geht nicht an!', arabic: 'التلفزيون مش بيشتغل!' },
      { german: 'Hast du den Stecker reingesteckt?', arabic: 'حطيت الفيشة في الكهرباء؟' },
      { german: 'Ach... ich dachte, er läuft mit WLAN!', arabic: 'آه... أنا فكرته شغال بالواي فاي!' },
      { german: 'Manchmal frage ich mich echt, warum ich dich geheiratet habe!', arabic: 'أحيانًا بسأل نفسي بجد ليه اتجوزتك!' }
    ]
  },
  {
    id: 144,
    titleAr: 'تأخير الغداء',
    titleDe: 'Das Essen dauert',
    lines: [
      { german: 'Wie lange dauert das Essen noch?', arabic: 'الأكل فاضل له قد إيه؟' },
      { german: 'Gleich, nur noch zehn Minuten.', arabic: 'شوية، عشر دقايق بس.' },
      { german: 'Das hast du vor einer Stunde gesagt!', arabic: 'أنت قايل كده من ساعة!' },
      { german: 'Die Zeit ist schnell in der Küche!', arabic: 'الوقت سريع في المطبخ!' }
    ]
  },
  {
    id: 145,
    titleAr: 'نسيان طلب مهم',
    titleDe: 'Etwas Wichtiges vergessen',
    lines: [
      { german: 'Hast du das Brot gekauft?', arabic: 'اشتريت العيش؟' },
      { german: 'Ähm... ich habe Schokolade gekauft.', arabic: 'إمم... أنا اشتريت شوكولاتة.' },
      { german: 'Wie soll ich ohne Brot frühstücken?!', arabic: 'هفطر إزاي من غير عيش؟!' },
      { german: 'Mit Schokolade natürlich!', arabic: 'بالشوكولاتة طبعًا!' }
    ]
  },
  {
    id: 146,
    titleAr: 'الترتيب قبل الضيوف',
    titleDe: 'Aufräumen vor Gästen',
    lines: [
      { german: 'In zehn Minuten kommen Gäste!', arabic: 'الضيوف جايين كمان عشر دقايق!' },
      { german: 'Wohin mit all diesen Sachen?!', arabic: 'نودي الحاجات دي كلها فين؟!' },
      { german: 'Schnell in den Schrank damit!', arabic: 'بسرعة في الدولاب!' },
      { german: 'Perfekt, wie neu!', arabic: 'ممتاز، كأنه جديد!' }
    ]
  },

  // ================= أولًا: من 42 إلى 121 (أصبحت id من 1 إلى 80) =================
  {
    id: 1,
    titleAr: 'إطفاء النور',
    titleDe: 'Licht ausmachen',
    lines: [
      { german: 'Hast du das Licht ausgemacht?', arabic: 'هل أطفأت النور؟' },
      { german: 'Ja.', arabic: 'نعم.' },
      { german: 'Bist du sicher?', arabic: 'متأكد؟' },
      { german: 'Ich habe doch Ja gesagt!', arabic: 'قلت نعم!' }
    ]
  },
  {
    id: 2,
    titleAr: 'إغلاق الباب',
    titleDe: 'Tür abschließen',
    lines: [
      { german: 'Ist die Haustür abgeschlossen?', arabic: 'هل باب الشقة مقفول بالمفتاح؟' },
      { german: 'Ich glaube schon.', arabic: 'أعتقد ذلك.' },
      { german: 'Schau bitte noch einmal nach.', arabic: 'تأكد من فضلك مرة أخرى.' },
      { german: 'Okay, ich gehe schauen.', arabic: 'حسنًا، سأذهب لأرى.' }
    ]
  },
  {
    id: 3,
    titleAr: 'أين المفتاح؟',
    titleDe: 'Wo ist der Schlüssel?',
    lines: [
      { german: 'Hast du meinen Schlüssel gesehen?', arabic: 'هل رأيت مفتاحي؟' },
      { german: 'Er liegt auf dem Tisch.', arabic: 'إنه موضوع على الطاولة.' },
      { german: 'Da ist er nicht.', arabic: 'ليس موجودًا هناك.' },
      { german: 'Dann schau in deiner Jacke.', arabic: 'إذًا ابحث في جاكيتك.' }
    ]
  },
  {
    id: 4,
    titleAr: 'شاحن الهاتف',
    titleDe: 'Handyladekabel',
    lines: [
      { german: 'Wo ist mein Ladekabel?', arabic: 'أين شاحني؟' },
      { german: 'Ich habe es nur kurz ausgeliehen.', arabic: 'استعرته لوقت قصير فقط.' },
      { german: 'Mein Akku ist bei zwei Prozent!', arabic: 'بطاريتي اثنان بالمئة!' },
      { german: 'Hier, nimm es sofort.', arabic: 'تفضل، خذه حالًا.' }
    ]
  },
  {
    id: 5,
    titleAr: 'خفض الصوت',
    titleDe: 'Leiser machen',
    lines: [
      { german: 'Mach bitte den Fernseher leiser!', arabic: 'اخفض صوت التلفزيون من فضلك!' },
      { german: 'Warum? Es ist gerade spannend.', arabic: 'لماذا؟ إنه مشوق الآن.' },
      { german: 'Ich muss morgen früh aufstehen.', arabic: 'يجب أن أستيقظ مبكرًا غدًا.' },
      { german: 'Tut mir leid, ich mache es leiser.', arabic: 'آسف، سأخفض الصوت.' }
    ]
  },
  {
    id: 6,
    titleAr: 'أين الريموت؟',
    titleDe: 'Wo ist die Fernbedienung?',
    lines: [
      { german: 'Wo ist die Fernbedienung?', arabic: 'أين الريموت؟' },
      { german: 'Du sitzt darauf!', arabic: 'أنت تجلس عليه!' },
      { german: 'Oh, stimmt ja.', arabic: 'أوه، صحيح.' },
      { german: 'Gib mal her.', arabic: 'هاته إذًا.' }
    ]
  },
  {
    id: 7,
    titleAr: 'فتح النافذة',
    titleDe: 'Fenster öffnen',
    lines: [
      { german: 'Hier drin ist es zu warm.', arabic: 'الجو حار جدًا هنا بالداخل.' },
      { german: 'Soll ich das Fenster aufmachen?', arabic: 'هل أفتح الشباك؟' },
      { german: 'Ja, bitte. Aber nur kurz.', arabic: 'نعم من فضلك، لكن لفترة قصيرة فقط.' },
      { german: 'Alles klar.', arabic: 'تمام.' }
    ]
  },
  {
    id: 8,
    titleAr: 'إنزال القمامة',
    titleDe: 'Müll rausbringen',
    lines: [
      { german: 'Bringst du bitte den Müll raus?', arabic: 'هل تنزل القمامة من فضلك؟' },
      { german: 'Gleich, ich bin noch beschäftigt.', arabic: 'حالًا، ما زلت مشغولًا.' },
      { german: 'Das sagst du schon seit einer Stunde!', arabic: 'أنت تقول هذا منذ ساعة!' },
      { german: 'Ich gehe ja schon.', arabic: 'أنا ذاهب خلاص.' }
    ]
  },
  {
    id: 9,
    titleAr: 'شراء الخبز',
    titleDe: 'Brot holen',
    lines: [
      { german: 'Gehst du noch raus?', arabic: 'هل ستخرج مرة أخرى؟' },
      { german: 'Ja, warum?', arabic: 'نعم، لماذا؟' },
      { german: 'Bring bitte frisches Brot mit.', arabic: 'أحضر معك خبزًا طازجًا من فضلك.' },
      { german: 'Mach ich.', arabic: 'سأفعل.' }
    ]
  },
  {
    id: 10,
    titleAr: 'وصلت البيت؟',
    titleDe: 'Zuhause angekommen?',
    lines: [
      { german: 'Bist du schon zuhause?', arabic: 'هل وصلت البيت؟' },
      { german: 'Ja, gerade angekommen.', arabic: 'نعم، وصلت للتو.' },
      { german: 'Gut, ich habe mir Sorgen gemacht.', arabic: 'جيد، كنت قلقًا عليك.' },
      { german: 'Alles ist gut.', arabic: 'كل شيء بخير.' }
    ]
  },
  {
    id: 11,
    titleAr: 'التأخر في العودة',
    titleDe: 'Spät nach Hause kommen',
    lines: [
      { german: 'Wann kommst du heute nach Hause?', arabic: 'متى ستعود إلى البيت اليوم؟' },
      { german: 'Es wird heute etwas später.', arabic: 'سأتأخر قليلًا اليوم.' },
      { german: 'Soll ich dir Essen aufheben?', arabic: 'هل أترك لك طعامًا؟' },
      { german: 'Ja, das wäre sehr lieb.', arabic: 'نعم، سيكون هذا لطفًا كبيرًا.' }
    ]
  },
  {
    id: 12,
    titleAr: 'في الحمام',
    titleDe: 'Im Badezimmer',
    lines: [
      { german: 'Bist du bald fertig im Bad?', arabic: 'هل ستنتهي قريبًا في الحمام؟' },
      { german: 'Noch zwei Minuten!', arabic: 'دقيقتان بعد!' },
      { german: 'Beeil dich, ich muss zur Arbeit.', arabic: 'أسرع، يجب أن أذهب للعمل.' },
      { german: 'Ich komme schon raus!', arabic: 'أنا خارج حالًا!' }
    ]
  },
  {
    id: 13,
    titleAr: 'أين حذائي؟',
    titleDe: 'Wo sind meine Schuhe?',
    lines: [
      { german: 'Hast du meine schwarzen Schuhe gesehen?', arabic: 'هل رأيت حذائي الأسود؟' },
      { german: 'Sie stehen im Flur.', arabic: 'إنه في الطرقة (المدخل).' },
      { german: 'Danke, ich habe sie nicht gesehen.', arabic: 'شكرًا، لم أره.' },
      { german: 'Du schaust nie richtig hin.', arabic: 'أنت لا تنظر جيدًا أبدًا.' }
    ]
  },
  {
    id: 14,
    titleAr: 'من أكل الحلوى؟',
    titleDe: 'Wer hat den Kuchen gegessen?',
    lines: [
      { german: 'Wo ist mein Stück Kuchen?', arabic: 'أين قطعة الكيك الخاصة بي؟' },
      { german: 'Keine Ahnung...', arabic: 'لا أعرف...' },
      { german: 'Du hast Krümel am Mund!', arabic: 'هناك فتات على فمك!' },
      { german: 'Okay, ich war es. Tut mir leid!', arabic: 'حسنًا، أنا من أكلها. آسف!' }
    ]
  },
  {
    id: 15,
    titleAr: 'الطقس بالخارج',
    titleDe: 'Wetter draußen',
    lines: [
      { german: 'Ist es kalt draußen?', arabic: 'هل الجو بارد في الخارج؟' },
      { german: 'Ja, sehr windig.', arabic: 'نعم، هناك رياح شديدة.' },
      { german: 'Dann ziehe ich eine dicke Jacke an.', arabic: 'إذًا سأرتدي جاكيت ثقيلًا.' },
      { german: 'Nimm auch einen Schal mit.', arabic: 'خذ وشاحًا معك أيضًا.' }
    ]
  },
  {
    id: 16,
    titleAr: 'نسيان المحفظة',
    titleDe: 'Portemonnaie vergessen',
    lines: [
      { german: 'Warte! Du hast dein Portemonnaie vergessen.', arabic: 'انتظر! لقد نسيت محفظتك.' },
      { german: 'Oh nein, danke!', arabic: 'يا إلهي، شكرًا!' },
      { german: 'Ohne Geld kommst du nicht weit.', arabic: 'بدون نقود لن تذهب بعيدًا.' },
      { german: 'Zum Glück hast du es gesehen.', arabic: 'لحسن الحظ أنك رأيتها.' }
    ]
  },
  {
    id: 17,
    titleAr: 'تشغيل الغسالة',
    titleDe: 'Waschmaschine anmachen',
    lines: [
      { german: 'Hast du die Waschmaschine angemacht?', arabic: 'هل شغّلت الغسالة؟' },
      { german: 'Ja, sie läuft schon.', arabic: 'نعم، إنها تعمل بالفعل.' },
      { german: 'Super, danke für deine Hilfe.', arabic: 'رائع، شكرًا لمساعدتك.' },
      { german: 'Kein Problem.', arabic: 'لا مشكلة.' }
    ]
  },
  {
    id: 18,
    titleAr: 'شرب الماء',
    titleDe: 'Wasser trinken',
    lines: [
      { german: 'Gehst du in die Küche?', arabic: 'هل أنت ذاهب إلى المطبخ؟' },
      { german: 'Ja, möchtest du etwas?', arabic: 'نعم، هل تريد شيئًا؟' },
      { german: 'Ein Glas kaltes Wasser, bitte.', arabic: 'كوب ماء بارد، من فضلك.' },
      { german: 'Bringe ich dir sofort.', arabic: 'سأحضره لك حالًا.' }
    ]
  },
  {
    id: 19,
    titleAr: 'انتهى الإنترنت',
    titleDe: 'Kein WLAN',
    lines: [
      { german: 'Funktioniert das WLAN bei dir?', arabic: 'هل الواي فاي يعمل عندك؟' },
      { german: 'Nein, bei mir auch nicht.', arabic: 'لا، وعندي أيضًا لا يعمل.' },
      { german: 'Starte mal den Router neu.', arabic: 'أعد تشغيل الراوتر.' },
      { german: 'Jetzt geht es wieder!', arabic: 'الآن عاد للعمل!' }
    ]
  },
  {
    id: 20,
    titleAr: 'دق الجرس',
    titleDe: 'Es klingelt',
    lines: [
      { german: 'Es hat geklingelt!', arabic: 'الجرس يرن!' },
      { german: 'Machst du bitte auf?', arabic: 'هل تفتح الباب من فضلك؟' },
      { german: 'Ich bin gerade unter der Dusche!', arabic: 'أنا تحت الدش الآن!' },
      { german: 'Schon gut, ich gehe schon.', arabic: 'حسنًا، سأذهب أنا.' }
    ]
  },
  {
    id: 21,
    titleAr: 'المروحة أو التكييف',
    titleDe: 'Ventilator oder Klimaanlage',
    lines: [
      { german: 'Kannst du den Ventilator anmachen?', arabic: 'هل يمكنك تشغيل المروحة؟' },
      { german: 'Es ist doch gar nicht so heiß.', arabic: 'الجو ليس حارًا لهذه الدرجة.' },
      { german: 'Mir ist aber warm!', arabic: 'لكنني أشعر بالحر!' },
      { german: 'Okay, ich mache sie auf Stufe eins.', arabic: 'حسنًا، سأشغلها على الدرجة الأولى.' }
    ]
  },
  {
    id: 22,
    titleAr: 'فصل الكهرباء',
    titleDe: 'Stecker ziehen',
    lines: [
      { german: 'Hast du das Bügeleisen ausgemacht?', arabic: 'هل أطفأت المكواة؟' },
      { german: 'Ja, und den Stecker gezogen.', arabic: 'نعم، وفصلت الفيشة أيضًا.' },
      { german: 'Sehr gut, Sicherheit geht vor.', arabic: 'ممتاز، الأمان أولًا.' },
      { german: 'Immer.', arabic: 'دائمًا.' }
    ]
  },
  {
    id: 23,
    titleAr: 'نسيان الهاتف',
    titleDe: 'Handy vergessen',
    lines: [
      { german: 'Hast du mein Handy gesehen?', arabic: 'هل رأيت هاتفي؟' },
      { german: 'Es klingelt gerade.', arabic: 'إنه يرن الآن.' },
      { german: 'Wo denn?', arabic: 'أين؟' },
      { german: 'Auf dem Sofa unter dem Kissen.', arabic: 'على الكنبة تحت المخدة.' }
    ]
  },
  {
    id: 24,
    titleAr: 'إحضار النظارة',
    titleDe: 'Brille holen',
    lines: [
      { german: 'Siehst du meine Brille irgendwo?', arabic: 'هل ترى نظارتي في أي مكان؟' },
      { german: 'Du hast sie doch auf!', arabic: 'أنت لابسها أصلًا!' },
      { german: 'Ach ja, stimmt!', arabic: 'آه صحيح!' },
      { german: 'Du suchst sie jeden Tag.', arabic: 'أنت تبحث عنها كل يوم.' }
    ]
  },
  {
    id: 25,
    titleAr: 'أين الجوارب؟',
    titleDe: 'Wo sind die Socken?',
    lines: [
      { german: 'Ich finde nur eine Socke!', arabic: 'لم أجد سوى فردة شراب واحدة!' },
      { german: 'Die andere liegt bestimmt unter dem Bett.', arabic: 'الأخرى بالتأكيد تحت السرير.' },
      { german: 'Wie immer.', arabic: 'كالعادة.' },
      { german: 'Beim nächsten Mal leg sie ordentlich hin.', arabic: 'المرة القادمة ضعها بنظام.' }
    ]
  },
  {
    id: 26,
    titleAr: 'المنبه الصباحي',
    titleDe: 'Der Wecker',
    lines: [
      { german: 'Dein Wecker klingelt schon lange!', arabic: 'المنبه يرن منذ فترة طويلة!' },
      { german: 'Mach ihn bitte aus!', arabic: 'أطفئه من فضلك!' },
      { german: 'Steh auf, sonst kommst du zu spät.', arabic: 'اصحَ وإلا ستتأخر.' },
      { german: 'Ich stehe schon auf.', arabic: 'أنا صاحي خلاص.' }
    ]
  },
  {
    id: 27,
    titleAr: 'السهر لوقت متأخر',
    titleDe: 'Lange wach bleiben',
    lines: [
      { german: 'Warum schläfst du noch nicht?', arabic: 'لماذا لم تنم بعد؟' },
      { german: 'Ich bin noch nicht müde.', arabic: 'لست نعسانًا بعد.' },
      { german: 'Leg das Handy weg und schlaf.', arabic: 'اترك الهاتف ونَم.' },
      { german: 'In zehn Minuten, versprochen.', arabic: 'بعد عشر دقائق، أعدك.' }
    ]
  },
  {
    id: 28,
    titleAr: 'من أخذ الشاحن؟',
    titleDe: 'Wer hat das Ladegerät?',
    lines: [
      { german: 'Wer hat mein Ladegerät genommen?', arabic: 'من أخذ شاحني؟' },
      { german: 'Ich war es nicht!', arabic: 'أنا لم آخذه!' },
      { german: 'Es lag genau hier.', arabic: 'كان هنا بالضبط.' },
      { german: 'Schau mal im Zimmer deines Bruders.', arabic: 'شوف في غرفة أخيك.' }
    ]
  },
  {
    id: 29,
    titleAr: 'إعداد الشاي أو القهوة',
    titleDe: 'Tee oder Kaffee machen',
    lines: [
      { german: 'Machst du mir bitte einen Tee?', arabic: 'هل تعمل لي شايًا من فضلك؟' },
      { german: 'Mit Zucker oder ohne?', arabic: 'بسكر أم بدون؟' },
      { german: 'Mit wenig Zucker, bitte.', arabic: 'بسكر قليل من فضلك.' },
      { german: 'Kommt sofort.', arabic: 'حاضر حالًا.' }
    ]
  },
  {
    id: 30,
    titleAr: 'الأكل سخن جدًا',
    titleDe: 'Das Essen ist zu heiß',
    lines: [
      { german: 'Pass auf, die Suppe ist sehr heiß!', arabic: 'انتبه، الشوربة ساخنة جدًا!' },
      { german: 'Danke für die Warnung.', arabic: 'شكرًا على التنبيه.' },
      { german: 'Warte lieber noch ein bisschen.', arabic: 'الأفضل أن تنتظر قليلًا.' },
      { german: 'Okay, ich esse erst das Brot.', arabic: 'حسنًا، سآكل الخبز أولًا.' }
    ]
  },
  {
    id: 31,
    titleAr: 'هل انتهيت من الأكل؟',
    titleDe: 'Bist du fertig mit Essen?',
    lines: [
      { german: 'Bist du schon fertig?', arabic: 'هل انتهيت؟' },
      { german: 'Ja, ich bin satt.', arabic: 'نعم، لقد شبعت.' },
      { german: 'Dann räum bitte deinen Teller weg.', arabic: 'إذًا ارفع طبقك من فضلك.' },
      { german: 'Mach ich sofort.', arabic: 'سأفعل حالًا.' }
    ]
  },
  {
    id: 32,
    titleAr: 'قفل السيارة',
    titleDe: 'Auto abschließen',
    lines: [
      { german: 'Hast du das Auto abgeschlossen?', arabic: 'هل قفلت السيارة؟' },
      { german: 'Ja, ich habe es gehört.', arabic: 'نعم، سمعت صوت القفل.' },
      { german: 'Und das Fenster ist auch zu?', arabic: 'والشباك مقفول أيضًا؟' },
      { german: 'Ja, komplett zu.', arabic: 'نعم، مقفول بالكامل.' }
    ]
  },
  {
    id: 33,
    titleAr: 'الاتصال عند الوصول',
    titleDe: 'Anrufen, wenn du da bist',
    lines: [
      { german: 'Ruf mich an, wenn du angekommen bist.', arabic: 'اتصل بي عندما تصل.' },
      { german: 'Mach ich, keine Sorge.', arabic: 'سأفعل، لا تقلق.' },
      { german: 'Fahr vorsichtig!', arabic: 'سُق بحذر!' },
      { german: 'Danke, bis später.', arabic: 'شكرًا، إلى اللقاء لاحقًا.' }
    ]
  },
  {
    id: 34,
    titleAr: 'صوت عالٍ في الغرفة',
    titleDe: 'Zu laut im Zimmer',
    lines: [
      { german: 'Ihr seid heute wieder sehr laut!', arabic: 'أنتم مزعجون جدًا اليوم مرة أخرى!' },
      { german: 'Wir spielen nur ein Spiel.', arabic: 'نحن نلعب لعبة فقط.' },
      { german: 'Spiel ruhig, aber etwas leiser.', arabic: 'العبوا براحتكم، لكن بصوت أهدأ قليلًا.' },
      { german: 'Okay, wir passen auf.', arabic: 'حسنًا، سننتبه.' }
    ]
  },
  {
    id: 35,
    titleAr: 'سؤال عن الواجب',
    titleDe: 'Frage zu den Hausaufgaben',
    lines: [
      { german: 'Kannst du mir kurz helfen?', arabic: 'هل يمكنك مساعدتي قليلًا؟' },
      { german: 'Wobei denn?', arabic: 'في أي شيء؟' },
      { german: 'Bei dieser Aufgabe hier.', arabic: 'في هذا التمرين هنا.' },
      { german: 'Zeig mal, wir schauen zusammen.', arabic: 'أرني، سننظر معًا.' }
    ]
  },
  {
    id: 36,
    titleAr: 'كسر كوب بالخطأ',
    titleDe: 'Aus Versehen ein Glas zerbrochen',
    lines: [
      { german: 'Oh nein, mir ist das Glas runtergefallen!', arabic: 'يا إلهي، الكوب وقع مني!' },
      { german: 'Ist dir nichts passiert?', arabic: 'هل أصابك مكروه؟' },
      { german: 'Nein, mir geht es gut.', arabic: 'لا، أنا بخير.' },
      { german: 'Gut, hol den Besen und feg es weg.', arabic: 'جيد، أحضر المقشة واكنسه.' }
    ]
  },
  {
    id: 37,
    titleAr: 'طلب المساعدة في التسوق',
    titleDe: 'Hilfe beim Einkaufen',
    lines: [
      { german: 'Ich gehe gleich einkaufen.', arabic: 'سأذهب للتسوق بعد قليل.' },
      { german: 'Brauchen wir noch Milch?', arabic: 'هل نحتاج لبنًا؟' },
      { german: 'Ja, zwei Packungen bitte.', arabic: 'نعم، عبوتين من فضلك.' },
      { german: 'Alles klar, schreibe ich auf.', arabic: 'تمام، سأكتبه.' }
    ]
  },
  {
    id: 38,
    titleAr: 'الاستعداد للخروج',
    titleDe: 'Fertig zum Losgehen',
    lines: [
      { german: 'Bist du fertig? Wir müssen los!', arabic: 'هل أنت جاهز؟ يجب أن نتحرك!' },
      { german: 'Gleich, ich ziehe nur noch die Schuhe an.', arabic: 'حالًا، ألبس الحذاء فقط.' },
      { german: 'Wir warten schon im Auto.', arabic: 'نحن ننتظر في السيارة بالفعل.' },
      { german: 'Ich komme in einer Minute!', arabic: 'أنا قادم خلال دقيقة!' }
    ]
  },
  {
    id: 39,
    titleAr: 'نسيان المفتاح في الداخل',
    titleDe: 'Schlüssel drinnen vergessen',
    lines: [
      { german: 'Oh je, der Schlüssel steckt von innen!', arabic: 'يا ساتر، المفتاح مركب من الداخل!' },
      { german: 'Hast du einen Ersatzschlüssel?', arabic: 'هل معك مفتاح احتياطي؟' },
      { german: 'Zum Glück ja, in der Tasche.', arabic: 'لحسن الحظ نعم، في الشنطة.' },
      { german: 'Puh, da haben wir Glück gehabt.', arabic: 'أوف، كنا محظوظين.' }
    ]
  },
  {
    id: 40,
    titleAr: 'تصبح على خير',
    titleDe: 'Gute Nacht sagen',
    lines: [
      { german: 'Ich gehe jetzt schlafen.', arabic: 'سأذهب للنوم الآن.' },
      { german: 'Schlaf gut und träum was Schönes.', arabic: 'نم جيدًا واحلم بأحلام جميلة.' },
      { german: 'Danke, dir auch.', arabic: 'شكرًا، ولك أيضًا.' },
      { german: 'Bis morgen früh.', arabic: 'إلى الغد صباحًا.' }
    ]
  },
  {
    id: 41,
    titleAr: 'البطارية ضعيفة',
    titleDe: 'Akku fast leer',
    lines: [
      { german: 'Hast du eine Powerbank?', arabic: 'هل معك باور بانك؟' },
      { german: 'Ja, im Rucksack.', arabic: 'نعم، في شنطة الظهر.' },
      { german: 'Mein Handy geht gleich aus.', arabic: 'هاتفي سيطفي بعد قليل.' },
      { german: 'Hier, nimm sie.', arabic: 'تفضل، خذها.' }
    ]
  },
  {
    id: 42,
    titleAr: 'سؤال عن الطعام',
    titleDe: 'Hunger haben',
    lines: [
      { german: 'Hast du schon Hunger?', arabic: 'هل جعت؟' },
      { german: 'Ein bisschen, ja.', arabic: 'قليلًا، نعم.' },
      { german: 'Soll ich dir etwas warm machen?', arabic: 'هل أسخن لك شيئًا؟' },
      { german: 'Ja, gern.', arabic: 'نعم، يا ريت.' }
    ]
  },
  {
    id: 43,
    titleAr: 'نسيان المظلة',
    titleDe: 'Regenschirm vergessen',
    lines: [
      { german: 'Es regnet draußen!', arabic: 'الجو يمطر في الخارج!' },
      { german: 'Hast du deinen Regenschirm?', arabic: 'هل معك الشمسية؟' },
      { german: 'Nein, ich habe ihn vergessen.', arabic: 'لا، لقد نسيتها.' },
      { german: 'Nimm lieber meinen.', arabic: 'الأفضل أن تأخذ خاصتي.' }
    ]
  },
  {
    id: 44,
    titleAr: 'تغيير القناة',
    titleDe: 'Kanal wechseln',
    lines: [
      { german: 'Kann ich kurz umschalten?', arabic: 'هل يمكنني تغيير القناة قليلًا؟' },
      { german: 'Was willst du denn sehen?', arabic: 'ماذا تريد أن تشاهد إذًا؟' },
      { german: 'Nur kurz die Nachrichten.', arabic: 'الأخبار سريعًا فقط.' },
      { german: 'Okay, aber danach wieder mein Film.', arabic: 'تمام، لكن بعدها نرجع لفيلمي.' }
    ]
  },
  {
    id: 45,
    titleAr: 'أين النظارة الشمسية؟',
    titleDe: 'Sonnenbrille suchen',
    lines: [
      { german: 'Wo ist meine Sonnenbrille?', arabic: 'أين نظارتي الشمسية؟' },
      { german: 'Auf dem Tisch im Flur.', arabic: 'على الطاولة في المدخل.' },
      { german: 'Danke, die Sonne blendet heute.', arabic: 'شكرًا، الشمس قوية جدًا اليوم.' },
      { german: 'Stimmt, es ist sehr hell.', arabic: 'صحيح، الجو مشرق جدًا.' }
    ]
  },
  {
    id: 46,
    titleAr: 'ترتيب السرير',
    titleDe: 'Bett machen',
    lines: [
      { german: 'Hast du schon dein Bett gemacht?', arabic: 'هل رتبت سريرك؟' },
      { german: 'Noch nicht, mache ich gleich.', arabic: 'ليس بعد، سأرتبه حالًا.' },
      { german: 'Vergiss es nicht.', arabic: 'لا تنسَ.' },
      { german: 'Mach ich nicht.', arabic: 'لن أنسى.' }
    ]
  },
  {
    id: 47,
    titleAr: 'مكالمة هاتفية',
    titleDe: 'Ein Anruf',
    lines: [
      { german: 'Wer ruft denn an?', arabic: 'من الذي يتصل إذًا؟' },
      { german: 'Es ist Papa.', arabic: 'إنه بابا.' },
      { german: 'Geh ran, vielleicht ist es wichtig.', arabic: 'رد عليه، ربما يكون الأمر مهمًا.' },
      { german: 'Ja, ich gehe schon ran.', arabic: 'نعم، سأرد الآن.' }
    ]
  },
  {
    id: 48,
    titleAr: 'إحضار المنشفة',
    titleDe: 'Handtuch holen',
    lines: [
      { german: 'Kannst du mir ein Handtuch bringen?', arabic: 'هل يمكنك إحضار فوطة لي؟' },
      { german: 'Ein großes oder ein kleines?', arabic: 'كبيرة أم صغيرة؟' },
      { german: 'Ein großes, bitte.', arabic: 'كبيرة من فضلك.' },
      { german: 'Kommt sofort.', arabic: 'حاضر حالًا.' }
    ]
  },
  {
    id: 49,
    titleAr: 'الرد على السريع',
    titleDe: 'Schnelle Antwort',
    lines: [
      { german: 'Bist du gleich fertig?', arabic: 'هل ستنتهي بعد قليل؟' },
      { german: 'Ja.', arabic: 'آه.' },
      { german: 'Wirklich?', arabic: 'بجد؟' },
      { german: 'Ich hab doch Ja gesagt!', arabic: 'قلت آه خلاص!' }
    ]
  },
  {
    id: 50,
    titleAr: 'نسيان الباسورد',
    titleDe: 'Passwort vergessen',
    lines: [
      { german: 'Wie ist noch mal das WLAN-Passwort?', arabic: 'ما هي كلمة سر الواي فاي مرة أخرى؟' },
      { german: 'Es steht hinten auf dem Router.', arabic: 'مكتوبة في ظهر الراوتر.' },
      { german: 'Ah, jetzt hab ich es.', arabic: 'آه، الآن عرفتها.' },
      { german: 'Super.', arabic: 'ممتاز.' }
    ]
  },
  {
    id: 51,
    titleAr: 'سقي الزرع',
    titleDe: 'Pflanzen gießen',
    lines: [
      { german: 'Hast du heute die Blumen gegossen?', arabic: 'هل سقيت الزرع اليوم؟' },
      { german: 'Nein, ich habe es vergessen.', arabic: 'لا، لقد نسيت.' },
      { german: 'Mach es bitte jetzt.', arabic: 'اسقه الآن من فضلك.' },
      { german: 'Okay, ich hole Wasser.', arabic: 'حسنًا، سأحضر الماء.' }
    ]
  },
  {
    id: 52,
    titleAr: 'تأخر المواصلات',
    titleDe: 'Verspätung',
    lines: [
      { german: 'Warum kommst du erst jetzt?', arabic: 'لماذا جئت الآن فقط؟' },
      { german: 'Der Bus hatte Verspätung.', arabic: 'الأتوبيس تأخر.' },
      { german: 'Ach so, kein Wunder.', arabic: 'آه هكذا، لا عجب.' },
      { german: 'Ich bin froh, dass ich da bin.', arabic: 'أنا سعيد أنني وصلت.' }
    ]
  },
  {
    id: 53,
    titleAr: 'سؤال عن الوقت',
    titleDe: 'Wie spät ist es?',
    lines: [
      { german: 'Wie spät ist es eigentlich?', arabic: 'كم الساعة في الحقيقة؟' },
      { german: 'Es ist schon halb elf.', arabic: 'الساعة العاشرة والنصف بالفعل.' },
      { german: 'Schon so spät?', arabic: 'تأخرت للدرجة دي؟' },
      { german: 'Die Zeit vergeht schnell.', arabic: 'الوقت يمر بسرعة.' }
    ]
  },
  {
    id: 54,
    titleAr: 'أين سماعة الرأس؟',
    titleDe: 'Wo sind die Kopfhörer?',
    lines: [
      { german: 'Hast du meine Kopfhörer gesehen?', arabic: 'هل رأيت سماعتي؟' },
      { german: 'Sie liegen auf deinem Schreibtisch.', arabic: 'موضوعة على مكتبك.' },
      { german: 'Danke, ich habe sie nicht gesehen.', arabic: 'شكرًا، لم أرها.' },
      { german: 'Kein Problem.', arabic: 'لا مشكلة.' }
    ]
  },
  {
    id: 55,
    titleAr: 'إغلاق الستارة',
    titleDe: 'Vorhang zuziehen',
    lines: [
      { german: 'Kannst du bitte den Vorhang zuziehen?', arabic: 'هل يمكنك سحب الستارة من فضلك؟' },
      { german: 'Die Sonne scheint direkt rein.', arabic: 'الشمس تضرب مباشرة للداخل.' },
      { german: 'Gute Idee.', arabic: 'فكرة جيدة.' },
      { german: 'Jetzt ist es angenehm.', arabic: 'الآن الجو مريح.' }
    ]
  },
  {
    id: 56,
    titleAr: 'توصيل شيء',
    titleDe: 'Etwas mitnehmen',
    lines: [
      { german: 'Kannst du das bitte mitnehmen?', arabic: 'هل يمكنك أخذ هذا معك من فضلك؟' },
      { german: 'Was ist das?', arabic: 'ما هذا؟' },
      { german: 'Ein Paket für den Nachbarn.', arabic: 'طرد للجار.' },
      { german: 'Alles klar, mache ich.', arabic: 'تمام، سأفعل.' }
    ]
  },
  {
    id: 57,
    titleAr: 'الشعور بالبرد',
    titleDe: 'Frieren',
    lines: [
      { german: 'Mir ist total kalt!', arabic: 'أنا بردان جدًا!' },
      { german: 'Zieh dir einen Pullover an.', arabic: 'البس بلوفر.' },
      { german: 'Gute Idee, ich hole einen.', arabic: 'فكرة حلوة، سأحضر واحدًا.' },
      { german: 'Besser so.', arabic: 'هكذا أفضل.' }
    ]
  },
  {
    id: 58,
    titleAr: 'الاستعجال صباحًا',
    titleDe: 'Morgens beeilen',
    lines: [
      { german: 'Beeil dich, wir müssen los!', arabic: 'أسرع، يجب أن نخرج!' },
      { german: 'Ich bin fast fertig!', arabic: 'أنا على وشك الانتهاء!' },
      { german: 'Du sagst das immer.', arabic: 'أنت تقول هذا دائمًا.' },
      { german: 'Diesmal stimmt es wirklich.', arabic: 'هذه المرة صحيح فعلًا.' }
    ]
  },
  {
    id: 59,
    titleAr: 'تذكرة بموعد',
    titleDe: 'An einen Termin erinnern',
    lines: [
      { german: 'Vergiss heute Nachmittag nicht!', arabic: 'لا تنسَ اليوم بعد الظهر!' },
      { german: 'Was ist denn heute?', arabic: 'ماذا يوجد اليوم؟' },
      { german: 'Wir haben einen Arzttermin.', arabic: 'لدينا موعد عند الطبيب.' },
      { german: 'Stimmt, danke für die Erinnerung!', arabic: 'صحيح، شكرًا على التذكير!' }
    ]
  },
  {
    id: 60,
    titleAr: 'نهاية اليوم',
    titleDe: 'Ende des Tages',
    lines: [
      { german: 'Was für ein langer Tag!', arabic: 'يا له من يوم طويل!' },
      { german: 'Ja, ich bin auch müde.', arabic: 'نعم، وأنا متعب أيضًا.' },
      { german: 'Ruhe dich jetzt gut aus.', arabic: 'استرح جيدًا الآن.' },
      { german: 'Danke, du auch.', arabic: 'شكرًا، وأنت أيضًا.' }
    ]
  },
  {
    id: 61,
    titleAr: 'ركن السيارة',
    titleDe: 'Auto geparkt',
    lines: [
      { german: 'Hast du das Auto schon geparkt?', arabic: 'هل ركنت السيارة؟' },
      { german: 'Ja, gleich vor dem Haus.', arabic: 'نعم، أمام البيت مباشرة.' },
      { german: 'Ist dort genug Platz?', arabic: 'هل يوجد هناك مكان كافٍ؟' },
      { german: 'Ja, direkt neben dem Baum.', arabic: 'نعم، بجانب الشجرة مباشرة.' }
    ]
  },
  {
    id: 62,
    titleAr: 'المطبخ نظيف',
    titleDe: 'Küche aufräumen',
    lines: [
      { german: 'Die Küche sieht wieder sauber aus!', arabic: 'المطبخ يبدو نظيفًا مرة أخرى!' },
      { german: 'Ich habe das Geschirr gespült.', arabic: 'لقد غسلت الأطباق.' },
      { german: 'Das ging aber schnell.', arabic: 'هذا كان سريعًا.' },
      { german: 'Zusammen geht es leichter.', arabic: 'معًا يكون الأمر أسهل.' }
    ]
  },
  {
    id: 63,
    titleAr: 'في البلكونة',
    titleDe: 'Auf dem Balkon',
    lines: [
      { german: 'Komm kurz auf den Balkon!', arabic: 'تعال للبلكونة قليلًا!' },
      { german: 'Die Luft hier ist so frisch.', arabic: 'الهواء هنا منعش جدًا.' },
      { german: 'Ich bringe uns zwei Tassen Tee.', arabic: 'سأحضر لنا كوبين من الشاي.' },
      { german: 'Das klingt gemütlich.', arabic: 'هذا يبدو مريحًا.' }
    ]
  },
  {
    id: 64,
    titleAr: 'غرفة المعيشة',
    titleDe: 'Im Wohnzimmer',
    lines: [
      { german: 'Alle sitzen im Wohnzimmer.', arabic: 'الجميع يجلس في غرفة المعيشة.' },
      { german: 'Wir reden über unsere Pläne.', arabic: 'نتحدث عن خططنا.' },
      { german: 'Ich komme gleich dazu.', arabic: 'سأنضم إليكم بعد قليل.' },
      { german: 'Wir warten auf dich.', arabic: 'نحن ننتظرك.' }
    ]
  },
  {
    id: 65,
    titleAr: 'فطور يوم الجمعة',
    titleDe: 'Freitagsfrühstück',
    lines: [
      { german: 'Heute frühstücken wir zusammen.', arabic: 'اليوم نفطر معًا.' },
      { german: 'Es gibt Käse, Eier und frisches Brot.', arabic: 'يوجد جبن وبيض وخبز طازج.' },
      { german: 'Das beste Frühstück der Woche!', arabic: 'أحلى فطور في الأسبوع!' },
      { german: 'Guten Appetit euch allen.', arabic: 'بالهناء والشفاء لكم جميعًا.' }
    ]
  },
  {
    id: 66,
    titleAr: 'مساعدة الأم',
    titleDe: 'Mama helfen',
    lines: [
      { german: 'Kann ich dir in der Küche helfen?', arabic: 'هل يمكنني مساعدتك في المطبخ؟' },
      { german: 'Ja, schneide bitte die Tomaten.', arabic: 'نعم، قطّع الطماطم من فضلك.' },
      { german: 'Sehr gern, Mama.', arabic: 'بكل سرور يا ماما.' },
      { german: 'Du bist eine große Hilfe.', arabic: 'أنت عون كبير.' }
    ]
  },
  {
    id: 67,
    titleAr: 'نصيحة الأب',
    titleDe: 'Papas Rat',
    lines: [
      { german: 'Papa, was meinst du dazu?', arabic: 'بابا، ما رأيك في هذا؟' },
      { german: 'Überleg dir das in Ruhe.', arabic: 'فكر في الأمر بهدوء.' },
      { german: 'Dein Rat hilft mir immer.', arabic: 'نصيحتك تساعدني دائمًا.' },
      { german: 'Dafür bin ich ja da.', arabic: 'أنا موجود من أجل ذلك.' }
    ]
  },
  {
    id: 68,
    titleAr: 'مزاح مع الأخ',
    titleDe: 'Spaß mit dem Bruder',
    lines: [
      { german: 'Rate mal, was ich habe!', arabic: 'احزر ماذا معي!' },
      { german: 'Etwas Süßes?', arabic: 'شيء حلو؟' },
      { german: 'Genau, Schokolade für uns beide.', arabic: 'بالضبط، شوكولاتة لنا نحن الاثنين.' },
      { german: 'Du bist der Beste!', arabic: 'أنت الأفضل!' }
    ]
  },
  {
    id: 69,
    titleAr: 'كلام مع الأخت',
    titleDe: 'Gespräch mit der Schwester',
    lines: [
      { german: 'Wie war dein Tag in der Uni?', arabic: 'كيف كان يومك في الجامعة؟' },
      { german: 'Ganz gut, aber etwas anstrengend.', arabic: 'جيد تمامًا، لكنه مرهق قليلًا.' },
      { german: 'Mach dir erstmal einen Kaffee.', arabic: 'اعمل لنفسك قهوة أولًا.' },
      { german: 'Gute Idee, danke.', arabic: 'فكرة حلوة، شكرًا.' }
    ]
  },
  {
    id: 70,
    titleAr: 'دعاء الجدة',
    titleDe: 'Omas Segen',
    lines: [
      { german: 'Ich fahre jetzt los, Oma.', arabic: 'أنا متحرك الآن يا جدتي.' },
      { german: 'Gott schütze dich auf allen Wegen.', arabic: 'ربنا يحفظك في كل خطوة.' },
      { german: 'Danke, Oma, ich rufe an.', arabic: 'شكرًا يا جدتي، سأتصل بك.' },
      { german: 'Pass gut auf dich auf.', arabic: 'خد بالك من نفسك.' }
    ]
  },
  {
    id: 71,
    titleAr: 'ضحكة الجد',
    titleDe: 'Opas Witz',
    lines: [
      { german: 'Opa, erzähl noch einen Witz!', arabic: 'جدي، احكِ نكتة أخرى!' },
      { german: 'Kennst du den schon?', arabic: 'هل تعرفها من قبل؟' },
      { german: 'Nein, fang an!', arabic: 'لا، ابدأ!' },
      { german: 'Haha, der war gut!', arabic: 'ههه، هذه كانت حلوة!' }
    ]
  },
  {
    id: 72,
    titleAr: 'الجلسة العائلية',
    titleDe: 'Familienrunde',
    lines: [
      { german: 'Wie schön, dass alle da sind.', arabic: 'ما أجمل وجود الجميع هنا.' },
      { german: 'Ja, das passiert nicht jeden Tag.', arabic: 'نعم، هذا لا يحدث كل يوم.' },
      { german: 'Lasst uns noch etwas bleiben.', arabic: 'دعونا نبقى قليلًا بعد.' },
      { german: 'Gerne doch.', arabic: 'بكل سرور.' }
    ]
  },
  {
    id: 73,
    titleAr: 'مشاركة الأكل',
    titleDe: 'Essen teilen',
    lines: [
      { german: 'Möchtest du etwas abhaben?', arabic: 'هل تحب أن تأخذ قليلًا؟' },
      { german: 'Nur ein kleines Stück, danke.', arabic: 'قطعة صغيرة فقط، شكرًا.' },
      { german: 'Hier, bitte sehr.', arabic: 'تفضل، العفو.' },
      { german: 'Schmeckt sehr lecker!', arabic: 'طعمه لذيذ جدًا!' }
    ]
  },
  {
    id: 74,
    titleAr: 'تنظيف الغرفة',
    titleDe: 'Zimmer aufräumen',
    lines: [
      { german: 'Dein Zimmer sieht aus wie nach einem Sturm.', arabic: 'غرفتك تبدو وكأن عاصفة مرت بها.' },
      { german: 'Ich räume es heute Nachmittag auf.', arabic: 'سأرتبها اليوم بعد الظهر.' },
      { german: 'Bitte vergiss es nicht.', arabic: 'من فضلك لا تنسَ.' },
      { german: 'Versprochen, heute noch.', arabic: 'أعدك، اليوم نفسه.' }
    ]
  },
  {
    id: 75,
    titleAr: 'تهوية البيت',
    titleDe: 'Wohnung lüften',
    lines: [
      { german: 'Ich mache kurz alle Fenster auf.', arabic: 'سأفتح كل الشبابيك قليلًا.' },
      { german: 'Frische Luft tut immer gut.', arabic: 'الهواء النقي مفيد دائمًا.' },
      { german: 'In zehn Minuten mache ich sie zu.', arabic: 'بعد عشر دقائق سأغلقها.' },
      { german: 'Perfekt.', arabic: 'ممتاز.' }
    ]
  },
  {
    id: 76,
    titleAr: 'أين النظارات الطبية؟',
    titleDe: 'Lesebrille suchen',
    lines: [
      { german: 'Hast du meine Brille gesehen?', arabic: 'هل رأيت نظارتي؟' },
      { german: 'Sie liegt neben dem Buch.', arabic: 'موضوعة بجانب الكتاب.' },
      { german: 'Ach, da ist sie ja.', arabic: 'آه، هي هناك فعلًا.' },
      { german: 'Immer am selben Platz.', arabic: 'دائمًا في نفس المكان.' }
    ]
  },
  {
    id: 77,
    titleAr: 'الاطمئنان على الأسرة',
    titleDe: 'Nach der Familie fragen',
    lines: [
      { german: 'Wie geht es allen zu Hause?', arabic: 'كيف حال الجميع في البيت؟' },
      { german: 'Allen geht es gut, danke.', arabic: 'الجميع بخير، شكرًا.' },
      { german: 'Sag ihnen liebe Grüße von mir.', arabic: 'بلّغهم تحياتي الحارة.' },
      { german: 'Mach ich auf jeden Fall.', arabic: 'سأفعل بالتأكيد.' }
    ]
  },
  {
    id: 78,
    titleAr: 'مشاهدة فيلم معًا',
    titleDe: 'Zusammen einen Film schauen',
    lines: [
      { german: 'Wollen wir heute einen Film schauen?', arabic: 'هل نريد مشاهدة فيلم اليوم؟' },
      { german: 'Ja, ich mache Popcorn.', arabic: 'نعم، سأعمل فشارًا.' },
      { german: 'Welchen Film nehmen wir?', arabic: 'أي فيلم سنختار؟' },
      { german: 'Etwas Lustiges für alle.', arabic: 'شيئًا مضحكًا يناسب الجميع.' }
    ]
  },
  {
    id: 79,
    titleAr: 'وقت الهدوء',
    titleDe: 'Ruhezeit',
    lines: [
      { german: 'Es ist jetzt ganz ruhig im Haus.', arabic: 'البيت هادئ جدًا الآن.' },
      { german: 'Alle sind müde geworden.', arabic: 'الجميع شعر بالتعب.' },
      { german: 'Dann reden wir leise.', arabic: 'إذًا نتحدث بصوت خافت.' },
      { german: 'Gute Idee.', arabic: 'فكرة جيدة.' }
    ]
  },
  {
    id: 80,
    titleAr: 'كلمة شكر عائلية',
    titleDe: 'Danke an die Familie',
    lines: [
      { german: 'Danke, dass ihr immer für mich da seid.', arabic: 'شكرًا لأنكم دائمًا بجانبي.' },
      { german: 'Du gehörst doch zu uns.', arabic: 'أنت واحد منا أصلًا.' },
      { german: 'Ich bin froh, euch zu haben.', arabic: 'أنا سعيد بوجودكم.' },
      { german: 'Und wir uns.', arabic: 'ونحن أيضًا بوجودك.' }
    ]
  },

 // ================= الـ 5 محادثات الجديدة أولًا (أصبحت id من 81 إلى 85) =================
  {
    id: 81,
    titleAr: 'الذهاب للعمل',
    titleDe: 'Auf dem Weg zur Arbeit',
    lines: [
      { german: 'Gehst du schon zur Arbeit?', arabic: 'هل أنت ذاهب للعمل؟' },
      { german: 'Ja, ich muss jetzt los.', arabic: 'نعم، يجب أن أتحرك الآن.' },
      { german: 'Vergiss dein Mittagessen nicht.', arabic: 'لا تنسَ غداءك.' },
      { german: 'Danke, ist schon in der Tasche.', arabic: 'شكرًا، في الشنطة بالفعل.' }
    ]
  },
  {
    id: 82,
    titleAr: 'العودة من العمل',
    titleDe: 'Nach der Arbeit',
    lines: [
      { german: 'Bist du müde von der Arbeit?', arabic: 'هل أنت تعبان من الشغل؟' },
      { german: 'Ein bisschen, ja.', arabic: 'قليلًا، نعم.' },
      { german: 'Ruh dich erstmal aus.', arabic: 'ارتاح قليلًا أولًا.' },
      { german: 'Danke, das mache ich.', arabic: 'شكرًا، سأفعل ذلك.' }
    ]
  },
  {
    id: 83,
    titleAr: 'دعوة على الغداء',
    titleDe: 'Zum Mittagessen rufen',
    lines: [
      { german: 'Das Mittagessen ist gleich fertig!', arabic: 'الغداء سيجهز بعد قليل!' },
      { german: 'Ich komme sofort.', arabic: 'أنا قادم حالًا.' },
      { german: 'Wasch dir vorher die Hände.', arabic: 'اغسل يديك قبلها.' },
      { german: 'Schon passiert!', arabic: 'حصل بالفعل!' }
    ]
  },
  {
    id: 84,
    titleAr: 'الاطمئنان على الطريق',
    titleDe: 'Gute Fahrt wünschen',
    lines: [
      { german: 'Fährst du jetzt los?', arabic: 'هل ستتحرك الآن؟' },
      { german: 'Ja, in einer Minute.', arabic: 'نعم، خلال دقيقة.' },
      { german: 'Gute Fahrt und komm gut an!', arabic: 'طريقًا موفقًا وتصل بالسلامة!' },
      { german: 'Danke, bis später.', arabic: 'شكرًا، إلى اللقاء لاحقًا.' }
    ]
  },
  {
    id: 85,
    titleAr: 'لحظة عائلية دافئة',
    titleDe: 'Schöner Moment zu Hause',
    lines: [
      { german: 'Wie schön, dass wir zusammen sind.', arabic: 'ما أجمل أننا معًا.' },
      { german: 'Zu Hause ist es am besten.', arabic: 'البيت هو الأجمل دائمًا.' },
      { german: 'Auf jeden Fall.', arabic: 'بالتأكيد.' },
      { german: 'Ich liebe meine Familie.', arabic: 'أنا أحب عائلتي.' }
    ]
  },
// ================= الجديد أولًا من id: 86 =================
  {
    id: 86,
    titleAr: 'السيارة عطلانة',
    titleDe: 'Das Auto ist kaputt',
    lines: [
      { german: 'Das Auto ist kaputt!', arabic: 'السيارة عطلانة!' },
      { german: 'Was ist passiert?', arabic: 'ماذا حدث؟' },
      { german: 'Es springt nicht an.', arabic: 'لا تدور (لا تشتغل).' },
      { german: 'Wir rufen lieber einen Mechaniker.', arabic: 'الأفضل أن نتصل بميكانيكي.' }
    ]
  },
  {
    id: 87,
    titleAr: 'البنزين قرب يخلص',
    titleDe: 'Fast kein Benzin mehr',
    lines: [
      { german: 'Der Tank ist fast leer.', arabic: 'البنزين قرب يخلص.' },
      { german: 'Wir müssen gleich tanken.', arabic: 'يجب أن نفوّل الآن.' },
      { german: 'Gibt es hier eine Tankstelle?', arabic: 'هل توجد محطة بنزين هنا؟' },
      { german: 'Ja, gleich um die Ecke.', arabic: 'نعم، على الناصية مباشرة.' }
    ]
  },
  {
    id: 88,
    titleAr: 'الزحمة في الطريق',
    titleDe: 'Stau auf der Straße',
    lines: [
      { german: 'Hier ist total viel Stau!', arabic: 'الطريق زحمة جدًا هنا!' },
      { german: 'Wann kommen wir an?', arabic: 'متى سنصل؟' },
      { german: 'Vielleicht in zwanzig Minuten.', arabic: 'ربما خلال عشرين دقيقة.' },
      { german: 'Kein Stress, wir haben Zeit.', arabic: 'لا تقلق، معنا وقت.' }
    ]
  },
  {
    id: 89,
    titleAr: 'فتح الباب بالراحة',
    titleDe: 'Tür vorsichtig öffnen',
    lines: [
      { german: 'Mach die Tür bitte vorsichtig auf.', arabic: 'افتح الباب بحذر من فضلك.' },
      { german: 'Warum denn?', arabic: 'لماذا إذًا؟' },
      { german: 'Hier kommt gleich ein Fahrrad.', arabic: 'هناك دراجة قادمة الآن.' },
      { german: 'Gut, dass du es gesagt hast.', arabic: 'كويس أنك نبهتني.' }
    ]
  },
  {
    id: 90,
    titleAr: 'أين حزام الأمان؟',
    titleDe: 'Der Sicherheitsgurt',
    lines: [
      { german: 'Hast du dich schon angeschnallt?', arabic: 'هل ربطت حزام الأمان؟' },
      { german: 'Ja, gleich gemacht.', arabic: 'نعم، ربطته حالًا.' },
      { german: 'Super, jetzt können wir fahren.', arabic: 'ممتاز، الآن يمكننا التحرك.' },
      { german: 'Los geht’s!', arabic: 'يلا بينا!' }
    ]
  },
  {
    id: 149,
    titleAr: 'الواي فاي فصل',
    titleDe: 'Das WLAN ist weg',
    lines: [
      { german: 'Das WLAN geht nicht! Familie in Gefahr!', arabic: 'الواي فاي فاصل! العيلة في خطر!' },
      { german: 'Hast du den Router ausgemacht?', arabic: 'أنت طفيت الراوتر؟' },
      { german: 'Ich wollte nur Staub wischen!', arabic: 'أنا كنت بمسح التراب بس!' },
      { german: 'Das ist ein Staatsverbrechen im Haus!', arabic: 'دي جريمة عظمى في البيت!' }
    ]
  },
  {
    id: 150,
    titleAr: 'أين حذائي الثاني؟',
    titleDe: 'Wo ist der zweite Schuh?',
    lines: [
      { german: 'Ich habe nur einen Schuh!', arabic: 'معايا فردة حذاء واحدة بس!' },
      { german: 'Wo ist der andere?', arabic: 'الفردة التانية فين؟' },
      { german: 'Vielleicht ist er ausgewandert!', arabic: 'يمكن هاجرت!' },
      { german: 'Schau mal unter dem Tisch, du Genie!', arabic: 'بص تحت الترابيزة يا عبقري!' }
    ]
  },
  {
    id: 151,
    titleAr: 'مشكلة الملح في الأكل',
    titleDe: 'Zu viel Salz im Essen',
    lines: [
      { german: 'Wer hat das Salzfass ins Essen geworfen?!', arabic: 'مين اللي وقع الملاحة في الأكل؟!' },
      { german: 'Ich habe nur ein bisschen gestreut!', arabic: 'أنا رشيت شوية صغيرين بس!' },
      { german: 'Das ist kein Essen, das ist das Tote Meer!', arabic: 'ده مش أكل، ده البحر الميت!' },
      { german: 'Dann trink viel Wasser dazu!', arabic: 'اشرب معاه مية كتير بقى!' }
    ]
  },
  {
    id: 152,
    titleAr: 'خناقة الريموت',
    titleDe: 'Streit um die Fernbedienung',
    lines: [
      { german: 'Gib mir die Fernbedienung zurück!', arabic: 'هات الريموت تاني!' },
      { german: 'Nein, ich schaue gerade!', arabic: 'لأ، أنا بتفرج دلوقتي!' },
      { german: 'Du schläfst doch mit offenen Augen!', arabic: 'ده أنت نايم وعينيك مفتوحة!' },
      { german: 'Ich kontrolliere nur die Qualität!', arabic: 'أنا براجع الجودة بس!' }
    ]
  },
  {
    id: 153,
    titleAr: 'نسيان قفل الشباك',
    titleDe: 'Fenster offen gelassen',
    lines: [
      { german: 'Warum ist das Fenster offen und es regnet?!', arabic: 'الشباك مفتوح ليه والدنيا بتمطر؟!' },
      { german: 'Ich wollte frische Luft für die Gardinen!', arabic: 'كنت عايز أدي الستارة هوا نضيف!' },
      { german: 'Jetzt sind sie nass bis auf die Knochen!', arabic: 'ده اتبلت لحد العظم!' },
      { german: 'Sie sparen jetzt das Waschen!', arabic: 'كده وفرنا الغسيل!' }
    ]
  },
  {
    id: 154,
    titleAr: 'من خلّص الحليب؟',
    titleDe: 'Wer hat die Milch leer gemacht?',
    lines: [
      { german: 'Die Milchpackung ist leer, aber im Kühlschrank!', arabic: 'علبة اللبن فاضية بس محطوطة في التلاجة!' },
      { german: 'Wer macht so was?!', arabic: 'مين بيعمل كده؟!' },
      { german: 'Ich wollte ihr Hoffnung geben!', arabic: 'كنت بديها أمل!' },
      { german: 'Hoffnung macht keinen Kaffee!', arabic: 'الأمل مش بيعمل قهوة!' }
    ]
  },
  {
    id: 155,
    titleAr: 'تأخير الاستحمام',
    titleDe: 'Zu lange im Bad',
    lines: [
      { german: 'Du bist im Bad! Worüber denkst du nach?', arabic: 'أنت في الحمام! بتفكر في إيه؟' },
      { german: 'Ich denke über das Leben nach!', arabic: 'بفكر في الحياة!' },
      { german: 'Denk draußen, ich muss dringend rein!', arabic: 'فكر بره، أنا محتاج أدخل ضروري!' },
      { german: 'Große Gedanken brauchen Zeit!', arabic: 'الأفكار العظيمة محتاجة وقت!' }
    ]
  },
  {
    id: 156,
    titleAr: 'مشكلة المنبه في الصباح',
    titleDe: 'Der Wecker am Morgen',
    lines: [
      { german: 'Dein Wecker klingelt seit einer Stunde!', arabic: 'المنبه بتاعك بيرن من ساعة!' },
      { german: 'Er singt mir ein schönes Morgenlied!', arabic: 'بيغني لي أغنية صباحية حلوة!' },
      { german: 'Die Nachbarn singen gleich mit!', arabic: 'الجيران هيغنوا معاه كمان شوية!' },
      { german: 'Dann wird es ein Radio für die Straße!', arabic: 'يبقى كده بقينا راديو للشارع!' }
    ]
  },
  {
    id: 157,
    titleAr: 'اتهام كاذب على الكيك',
    titleDe: 'Wer war es?',
    lines: [
      { german: 'Wo ist das letzte Stück Schokokuchen?', arabic: 'فين آخر حتة كيك شوكولاتة؟' },
      { german: 'Ich habe sie nicht gesehen!', arabic: 'أنا مشفتهاش!' },
      { german: 'Warum hast du Schokolade an der Nase?!', arabic: 'طب ليه في شوكولاتة على مناخيرك؟!' },
      { german: 'Das ist... ein Schatten!', arabic: 'ده... ظل!' }
    ]
  },
  {
    id: 158,
    titleAr: 'خناقة المواعين',
    titleDe: 'Wer spült das Geschirr?',
    lines: [
      { german: 'Der Berg Geschirr wird immer größer!', arabic: 'جبل المواعين بيكبر أكتر وأكتر!' },
      { german: 'Ich sehe keinen Berg, nur Kunst!', arabic: 'أنا مش شايف جبل، أنا شايف فن!' },
      { german: 'Kunst wäscht sich nicht von allein!', arabic: 'الفن مش بيغسل نفسه لوحده!' },
      { german: 'Dann nennen wir es „moderne Kunst“!', arabic: 'خلاص نسميه «فن حديث»!' }
    ]
  },

  // ================= ثانيًا: الجزء الذي أرسلته بالترتيب من id: 91 إلى 131 =================
  {
    id: 91,
    titleAr: 'أفراد أسرتي',
    titleDe: 'Meine Familie',
    lines: [
      { german: 'Wie viele Personen sind in deiner Familie?', arabic: 'كم فردًا في أسرتك؟' },
      { german: 'Wir sind vier.', arabic: 'نحن أربعة.' },
      { german: 'Wer ist das?', arabic: 'من هم؟' },
      { german: 'Meine Eltern, mein Bruder und ich.', arabic: 'والداي وأخي وأنا.' }
    ]
  },
  {
    id: 92,
    titleAr: 'الأم',
    titleDe: 'Die Mutter',
    lines: [
      { german: 'Wie heißt deine Mutter?', arabic: 'ما اسم والدتك؟' },
      { german: 'Sie heißt Fatima.', arabic: 'اسمها فاطمة.' },
      { german: 'Was macht sie?', arabic: 'ماذا تعمل؟' },
      { german: 'Sie ist Ärztin.', arabic: 'هي طبيبة.' }
    ]
  },
  {
    id: 93,
    titleAr: 'الأب',
    titleDe: 'Der Vater',
    lines: [
      { german: 'Was macht dein Vater?', arabic: 'ماذا يعمل والدك؟' },
      { german: 'Er arbeitet als Ingenieur.', arabic: 'يعمل مهندسًا.' },
      { german: 'Gefällt ihm die Arbeit?', arabic: 'هل يعجبه عمله؟' },
      { german: 'Ja, sehr.', arabic: 'نعم، كثيرًا.' }
    ]
  },
  {
    id: 94,
    titleAr: 'الوالدان',
    titleDe: 'Die Eltern',
    lines: [
      { german: 'Wo wohnen deine Eltern?', arabic: 'أين يسكن والداك؟' },
      { german: 'In Alexandria.', arabic: 'في الإسكندرية.' },
      { german: 'Besuchst du sie oft?', arabic: 'هل تزورهما كثيرًا؟' },
      { german: 'Zweimal im Jahr.', arabic: 'مرتين في السنة.' }
    ]
  },
  {
    id: 95,
    titleAr: 'الأخ',
    titleDe: 'Der Bruder',
    lines: [
      { german: 'Hast du Geschwister?', arabic: 'هل لديك إخوة؟' },
      { german: 'Ja, einen Bruder.', arabic: 'نعم، أخ واحد.' },
      { german: 'Wie alt ist er?', arabic: 'كم عمره؟' },
      { german: 'Er ist zweiundzwanzig.', arabic: 'عمره اثنان وعشرون عامًا.' }
    ]
  },
  {
    id: 96,
    titleAr: 'الأخت',
    titleDe: 'Die Schwester',
    lines: [
      { german: 'Hast du eine Schwester?', arabic: 'هل لديك أخت؟' },
      { german: 'Ja, sie heißt Nada.', arabic: 'نعم، اسمها ندى.' },
      { german: 'Ist sie älter als du?', arabic: 'هل هي أكبر منك؟' },
      { german: 'Nein, sie ist jünger.', arabic: 'لا، هي أصغر.' }
    ]
  },
  {
    id: 97,
    titleAr: 'الابن الوحيد',
    titleDe: 'Einzelkind',
    lines: [
      { german: 'Hast du Geschwister?', arabic: 'هل لديك إخوة؟' },
      { german: 'Nein, ich bin Einzelkind.', arabic: 'لا، أنا الابن الوحيد.' },
      { german: 'Ist das langweilig?', arabic: 'هل هذا ممل؟' },
      { german: 'Manchmal, ja.', arabic: 'أحيانًا نعم.' }
    ]
  },
  {
    id: 98,
    titleAr: 'الجدّان',
    titleDe: 'Die Großeltern',
    lines: [
      { german: 'Wo wohnen deine Großeltern?', arabic: 'أين يسكن جداك؟' },
      { german: 'Auf dem Land.', arabic: 'في الريف.' },
      { german: 'Besuchst du sie gern?', arabic: 'هل تحب زيارتهما؟' },
      { german: 'Ja, sehr gern.', arabic: 'نعم، كثيرًا.' }
    ]
  },
  {
    id: 99,
    titleAr: 'الجدة',
    titleDe: 'Die Oma',
    lines: [
      { german: 'Meine Oma backt sehr gut.', arabic: 'جدتي تخبز بشكل رائع.' },
      { german: 'Was backt sie?', arabic: 'ماذا تخبز؟' },
      { german: 'Kuchen und Brot.', arabic: 'كعكًا وخبزًا.' },
      { german: 'Lecker!', arabic: 'لذيذ!' }
    ]
  },
  {
    id: 100,
    titleAr: 'الجد',
    titleDe: 'Der Opa',
    lines: [
      { german: 'Mein Opa erzählt gern Geschichten.', arabic: 'جدي يحب سرد القصص.' },
      { german: 'Hörst du ihm zu?', arabic: 'هل تستمع إليه؟' },
      { german: 'Ja, ich liebe seine Geschichten.', arabic: 'نعم، أحب قصصه.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' }
    ]
  },
  {
    id: 101,
    titleAr: 'العم والعمة',
    titleDe: 'Onkel und Tante',
    lines: [
      { german: 'Hast du einen Onkel?', arabic: 'هل لديك عم؟' },
      { german: 'Ja, und eine Tante.', arabic: 'نعم، وعمة أيضًا.' },
      { german: 'Wo wohnen sie?', arabic: 'أين يسكنان؟' },
      { german: 'In Hamburg.', arabic: 'في هامبورغ.' }
    ]
  },
  {
    id: 102,
    titleAr: 'ابن العم',
    titleDe: 'Cousin',
    lines: [
      { german: 'Ich habe viele Cousins.', arabic: 'لدي كثير من أبناء العم.' },
      { german: 'Seht ihr euch oft?', arabic: 'هل ترونهم كثيرًا؟' },
      { german: 'Nur an Feiertagen.', arabic: 'في الأعياد فقط.' },
      { german: 'Das ist schön.', arabic: 'هذا جميل.' }
    ]
  },
  {
    id: 103,
    titleAr: 'الابن',
    titleDe: 'Der Sohn',
    lines: [
      { german: 'Das ist mein Sohn.', arabic: 'هذا ابني.' },
      { german: 'Wie heißt er?', arabic: 'ما اسمه؟' },
      { german: 'Er heißt Omar.', arabic: 'اسمه عمر.' },
      { german: 'Ein schöner Name.', arabic: 'اسم جميل.' }
    ]
  },
  {
    id: 104,
    titleAr: 'الابنة',
    titleDe: 'Die Tochter',
    lines: [
      { german: 'Meine Tochter geht in die Schule.', arabic: 'ابنتي تذهب إلى المدرسة.' },
      { german: 'Welche Klasse?', arabic: 'أي صف؟' },
      { german: 'Die dritte Klasse.', arabic: 'الصف الثالث.' },
      { german: 'Sie lernt gern.', arabic: 'إنها تحب التعلم.' }
    ]
  },
  {
    id: 105,
    titleAr: 'الرضيع',
    titleDe: 'Das Baby',
    lines: [
      { german: 'Wir bekommen ein Baby!', arabic: 'سيأتينا مولود!' },
      { german: 'Herzlichen Glückwunsch!', arabic: 'تهانينا القلبية!' },
      { german: 'Im Mai ist es soweit.', arabic: 'سيحدث ذلك في مايو.' },
      { german: 'Wie aufregend!', arabic: 'كم هذا مثير!' }
    ]
  },
  {
    id: 106,
    titleAr: 'الزوج',
    titleDe: 'Ehemann',
    lines: [
      { german: 'Das ist mein Mann.', arabic: 'هذا زوجي.' },
      { german: 'Freut mich!', arabic: 'تشرفت!' },
      { german: 'Er kocht sehr gern.', arabic: 'يحب الطبخ كثيرًا.' },
      { german: 'Wirklich? Toll!', arabic: 'حقًا؟ رائع!' }
    ]
  },
  {
    id: 107,
    titleAr: 'الزوجة',
    titleDe: 'Ehefrau',
    lines: [
      { german: 'Meine Frau arbeitet im Krankenhaus.', arabic: 'زوجتي تعمل في المستشفى.' },
      { german: 'Ist sie Krankenschwester?', arabic: 'هل هي ممرضة؟' },
      { german: 'Ja, seit zehn Jahren.', arabic: 'نعم، منذ عشر سنوات.' },
      { german: 'Das ist ein wichtiger Beruf.', arabic: 'هذه مهنة مهمة.' }
    ]
  },
  {
    id: 108,
    titleAr: 'مخطوبة',
    titleDe: 'Verlobt',
    lines: [
      { german: 'Bist du verlobt?', arabic: 'هل أنت مخطوبة؟' },
      { german: 'Ja, seit einem Monat.', arabic: 'نعم، منذ شهر.' },
      { german: 'Wann ist die Hochzeit?', arabic: 'متى الزفاف؟' },
      { german: 'Im Sommer.', arabic: 'في الصيف.' }
    ]
  },
  {
    id: 109,
    titleAr: 'الزفاف',
    titleDe: 'Hochzeit',
    lines: [
      { german: 'Kommst du zur Hochzeit?', arabic: 'هل ستحضر الزفاف؟' },
      { german: 'Ja, natürlich.', arabic: 'نعم، بالطبع.' },
      { german: 'Es gibt viel Essen und Musik.', arabic: 'سيكون هناك طعام كثير وموسيقى.' },
      { german: 'Ich freue mich schon.', arabic: 'أنا متحمس بالفعل.' }
    ]
  },
  {
    id: 110,
    titleAr: 'شجار الإخوة',
    titleDe: 'Geschwister streiten',
    lines: [
      { german: 'Ihr streitet schon wieder!', arabic: 'أنتما تتشاجران مرة أخرى!' },
      { german: 'Er hat mein Spielzeug genommen.', arabic: 'لقد أخذ لعبتي.' },
      { german: 'Gebt euch die Hand.', arabic: 'تصافحا.' },
      { german: 'Na gut.', arabic: 'حسنًا.' }
    ]
  },
  {
    id: 111,
    titleAr: 'صورة العائلة',
    titleDe: 'Familienfoto',
    lines: [
      { german: 'Zeigst du mir ein Foto?', arabic: 'هل تريني صورة؟' },
      { german: 'Hier ist meine Familie.', arabic: 'هذه عائلتي.' },
      { german: 'Wer ist der Mann links?', arabic: 'من الرجل على اليسار؟' },
      { german: 'Das ist mein Onkel.', arabic: 'هذا عمي.' }
    ]
  },
  {
    id: 112,
    titleAr: 'وجبة العائلة',
    titleDe: 'Familienessen',
    lines: [
      { german: 'Das Essen ist fertig!', arabic: 'الطعام جاهز!' },
      { german: 'Alle zum Tisch, bitte.', arabic: 'الجميع إلى المائدة من فضلك.' },
      { german: 'Wir kommen.', arabic: 'نحن قادمون.' },
      { german: 'Guten Appetit!', arabic: 'بالهناء والعافية!' }
    ]
  },
  {
    id: 113,
    titleAr: 'من يطبخ؟',
    titleDe: 'Wer kocht?',
    lines: [
      { german: 'Wer kocht heute?', arabic: 'من يطبخ اليوم؟' },
      { german: 'Meine Mutter.', arabic: 'أمي.' },
      { german: 'Was gibt es?', arabic: 'ماذا سنأكل؟' },
      { german: 'Reis mit Hähnchen.', arabic: 'أرزًا مع الدجاج.' }
    ]
  },
  {
    id: 114,
    titleAr: 'تجهيز المائدة',
    titleDe: 'Tisch decken',
    lines: [
      { german: 'Deckst du bitte den Tisch?', arabic: 'هل تجهز المائدة من فضلك؟' },
      { german: 'Gern. Wie viele Teller?', arabic: 'بكل سرور. كم طبقًا؟' },
      { german: 'Sechs.', arabic: 'ستة.' },
      { german: 'Und Gläser.', arabic: 'وكؤوسًا.' }
    ]
  },
  {
    id: 115,
    titleAr: 'سهرة العائلة',
    titleDe: 'Familienabend',
    lines: [
      { german: 'Am Freitag essen wir zusammen.', arabic: 'يوم الجمعة نأكل معًا.' },
      { german: 'Kommen alle?', arabic: 'هل سيأتي الجميع؟' },
      { german: 'Ja, auch die Oma.', arabic: 'نعم، وحتى الجدة.' },
      { german: 'Das wird schön.', arabic: 'سيكون ذلك جميلًا.' }
    ]
  },
  {
    id: 116,
    titleAr: 'الضيوف',
    titleDe: 'Gäste',
    lines: [
      { german: 'Wir bekommen Gäste.', arabic: 'سيأتينا ضيوف.' },
      { german: 'Wann kommen sie?', arabic: 'متى يأتون؟' },
      { german: 'Um sieben Uhr.', arabic: 'في السابعة.' },
      { german: 'Ich räume schnell auf.', arabic: 'سأرتب بسرعة.' }
    ]
  },
  {
    id: 117,
    titleAr: 'هدية الضيافة',
    titleDe: 'Gastgeschenk',
    lines: [
      { german: 'Das ist für dich.', arabic: 'هذه لك.' },
      { german: 'Oh, danke! Das wäre nicht nötig gewesen.', arabic: 'أوه، شكرًا! لم يكن ذلك ضروريًا.' },
      { german: 'Es ist nur eine Kleinigkeit.', arabic: 'إنها شيء بسيط فقط.' },
      { german: 'Sehr lieb von dir.', arabic: 'هذا لطف كبير منك.' }
    ]
  },
  {
    id: 118,
    titleAr: 'المبيت',
    titleDe: 'Übernachten',
    lines: [
      { german: 'Kannst du bei uns übernachten?', arabic: 'هل يمكنك المبيت عندنا؟' },
      { german: 'Gern, wenn es keine Mühe macht.', arabic: 'بكل سرور، إن لم يكن في ذلك عناء.' },
      { german: 'Gar keine.', arabic: 'أبدًا.' },
      { german: 'Danke dir.', arabic: 'شكرًا لك.' }
    ]
  },
  {
    id: 119,
    titleAr: 'حفل عيد الميلاد',
    titleDe: 'Geburtstagsfeier',
    lines: [
      { german: 'Heute feiern wir Omas Geburtstag.', arabic: 'اليوم نحتفل بعيد ميلاد الجدة.' },
      { german: 'Wie alt wird sie?', arabic: 'كم سيصبح عمرها؟' },
      { german: 'Siebzig.', arabic: 'سبعين عامًا.' },
      { german: 'Das ist ein großer Tag.', arabic: 'إنه يوم عظيم.' }
    ]
  },
  {
    id: 120,
    titleAr: 'هدية عيد الميلاد',
    titleDe: 'Geburtstagsgeschenk',
    lines: [
      { german: 'Was schenkst du ihr?', arabic: 'ماذا ستهديها؟' },
      { german: 'Ein Buch und Blumen.', arabic: 'كتابًا وزهورًا.' },
      { german: 'Das gefällt ihr bestimmt.', arabic: 'سيعجبها ذلك بالتأكيد.' },
      { german: 'Ich hoffe es.', arabic: 'آمل ذلك.' }
    ]
  },
  {
    id: 121,
    titleAr: 'لعب الأطفال',
    titleDe: 'Kinder spielen',
    lines: [
      { german: 'Die Kinder spielen im Garten.', arabic: 'الأطفال يلعبون في الحديقة.' },
      { german: 'Sie haben viel Spaß.', arabic: 'يستمتعون كثيرًا.' },
      { german: 'Das Wetter ist schön.', arabic: 'الطقس جميل.' },
      { german: 'Ja, perfekt zum Spielen.', arabic: 'نعم، مثالي للعب.' }
    ]
  },
  {
    id: 122,
    titleAr: 'الواجبات المنزلية',
    titleDe: 'Hausaufgaben',
    lines: [
      { german: 'Hast du deine Hausaufgaben gemacht?', arabic: 'هل أنجزت واجباتك؟' },
      { german: 'Fast fertig.', arabic: 'تقريبًا انتهيت.' },
      { german: 'Dann darfst du spielen.', arabic: 'إذًا يمكنك اللعب.' },
      { german: 'Super!', arabic: 'رائع!' }
    ]
  },
  {
    id: 123,
    titleAr: 'قصة قبل النوم',
    titleDe: 'Gute-Nacht-Geschichte',
    lines: [
      { german: 'Erzählst du mir eine Geschichte?', arabic: 'هل تحكي لي قصة؟' },
      { german: 'Ja, aber danach schläfst du.', arabic: 'نعم، لكن بعدها تنام.' },
      { german: 'Versprochen.', arabic: 'أعدك.' },
      { german: 'Es war einmal...', arabic: 'كان يا ما كان...' }
    ]
  },
  {
    id: 124,
    titleAr: 'إلى السرير',
    titleDe: 'Ins Bett',
    lines: [
      { german: 'Es ist spät, ab ins Bett!', arabic: 'الوقت متأخر، إلى السرير!' },
      { german: 'Noch fünf Minuten, bitte.', arabic: 'خمس دقائق أخرى من فضلك.' },
      { german: 'Nein, morgen ist Schule.', arabic: 'لا، غدًا مدرسة.' },
      { german: 'Na gut. Gute Nacht.', arabic: 'حسنًا. تصبح على خير.' }
    ]
  },
  {
    id: 125,
    titleAr: 'صباح في المنزل',
    titleDe: 'Morgens im Haus',
    lines: [
      { german: 'Guten Morgen, habt ihr gut geschlafen?', arabic: 'صباح الخير، هل نمتم جيدًا؟' },
      { german: 'Ja, danke.', arabic: 'نعم، شكرًا.' },
      { german: 'Das Frühstück ist fertig.', arabic: 'الفطور جاهز.' },
      { german: 'Wir kommen sofort.', arabic: 'سنأتي حالًا.' }
    ]
  },
  {
    id: 126,
    titleAr: 'حل الخلاف',
    titleDe: 'Streit schlichten',
    lines: [
      { german: 'Warum seid ihr so laut?', arabic: 'لماذا أنتم عاليو الصوت؟' },
      { german: 'Er will nicht teilen.', arabic: 'إنه لا يريد المشاركة.' },
      { german: 'Teilen ist wichtig.', arabic: 'المشاركة مهمة.' },
      { german: 'Es tut mir leid.', arabic: 'أنا آسف.' }
    ]
  },
  {
    id: 127,
    titleAr: 'المديح',
    titleDe: 'Lob',
    lines: [
      { german: 'Du hast das Zimmer sauber gemacht!', arabic: 'لقد نظفت الغرفة!' },
      { german: 'Ja, ganz allein.', arabic: 'نعم، وحدي تمامًا.' },
      { german: 'Das hast du toll gemacht.', arabic: 'لقد أحسنت صنعًا.' },
      { german: 'Danke, Mama!', arabic: 'شكرًا يا أمي!' }
    ]
  },
  {
    id: 128,
    titleAr: 'مصروف الجيب',
    titleDe: 'Taschengeld',
    lines: [
      { german: 'Bekommt du Taschengeld?', arabic: 'هل تحصل على مصروف؟' },
      { german: 'Ja, fünf Euro pro Woche.', arabic: 'نعم، خمسة يورو في الأسبوع.' },
      { german: 'Was kaufst du davon?', arabic: 'ماذا تشتري به؟' },
      { german: 'Süßigkeiten und Comics.', arabic: 'حلوى ومجلات مصورة.' }
    ]
  },
  {
    id: 129,
    titleAr: 'رحلة عائلية',
    titleDe: 'Familienausflug',
    lines: [
      { german: 'Am Sonntag machen wir einen Ausflug.', arabic: 'يوم الأحد نقوم برحلة.' },
      { german: 'Wohin fahren wir?', arabic: 'إلى أين نذهب؟' },
      { german: 'Zum See.', arabic: 'إلى البحيرة.' },
      { german: 'Juhu!', arabic: 'رائع!' }
    ]
  },
  {
    id: 130,
    titleAr: 'ألبوم الصور',
    titleDe: 'Fotoalbum',
    lines: [
      { german: 'Schau, ein altes Fotoalbum!', arabic: 'انظر، ألبوم صور قديم!' },
      { german: 'Das bin ich als Kind.', arabic: 'هذا أنا وأنا طفل.' },
      { german: 'Du siehst süß aus.', arabic: 'تبدو لطيفًا.' },
      { german: 'Damals war ich fünf.', arabic: 'كنت حينها في الخامسة.' }
    ]
  },
  {
    id: 131,
    titleAr: 'احتفال عائلي',
    titleDe: 'Familienfeier',
    lines: [
      { german: 'Alle sind gekommen!', arabic: 'الجميع جاؤوا!' },
      { german: 'Das freut mich sehr.', arabic: 'هذا يسعدني جدًا.' },
      { german: 'Wir sind eine große Familie.', arabic: 'نحن عائلة كبيرة.' },
      { german: 'Und eine glückliche.', arabic: 'وسعيدة أيضًا.' }
    ]
  },

]

export default function FamilieGesprachePage() {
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
      das: '#22c55e',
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
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredData = familyConversationsData.filter(
    (conv) =>
      conv.titleAr.includes(searchTerm) ||
      conv.titleDe.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(conv.id).includes(searchTerm) ||
      conv.lines.some(
        (line) =>
          line.arabic.includes(searchTerm) ||
          line.german.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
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
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 28px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          direction: ltr;
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 20px 16px 20px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: stretch;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          user-select: none;
          transition: border-color 0.2s ease;
          margin-bottom: 15px;
          cursor: pointer;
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
          cursor: pointer;
          font-size: 24px;
          line-height: 1;
        }
        .speaker-flip-left {
          display: inline-block;
          transform: none;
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
          cursor: pointer;
        }
        .question-block {
          width: 100%;
          display: flex;
          flex-direction: row;
          flex-wrap: wrap-reverse;
          justify-content: space-between;
          align-items: center;
          gap: 8px 10px;
          cursor: pointer;
        }
        .question-german {
          flex: 9 1 auto;
          min-width: 0;
          direction: ltr;
          text-align: left;
          font-size: 1.0rem;
          font-weight: 800;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .question-arabic {
          margin-left: auto;
          min-width: 0;
          direction: rtl;
          text-align: right;
          font-size: 1.05rem;
          font-weight: 900;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .answers-box {
          width: 100%;
          margin-top: 10px;
          margin-bottom: 6px;
          padding-top: 10px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .answer-row {
          width: 100%;
          padding: 10px 14px;
          border-radius: 30px 6px;
          border: 1px solid rgba(0, 191, 255, 0.45);
          background: transparent;
          display: flex;
          flex-direction: row;
          flex-wrap: wrap-reverse;
          justify-content: space-between;
          align-items: center;
          gap: 8px 10px;
          box-sizing: border-box;
          cursor: pointer;
          transition: border-color 0.18s ease;
        }
        .answer-row:hover {
          border-color: #00bfff;
        }
        .answer-german {
          flex: 9 1 auto;
          min-width: 0;
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
        .answer-arabic {
          margin-left: auto;
          min-width: 0;
          direction: rtl;
          text-align: right;
          font-size: 0.95rem;
          font-weight: 800;
          line-height: 1.55;
          word-break: break-word;
          overflow-wrap: anywhere;
        }
      `}</style>

      <h1 className="page-title">محادثات العائلة باللغة الألمانية</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن محادثة أو جملة..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((conv) => (
          <div
            key={conv.id}
            className="vocab-card"
            onClick={() => speakGerman(conv.titleDe)}
          >
            <div
              className="item-number"
              onClick={(e) => {
                e.stopPropagation();
                speakFullConversation(conv);
              }}
            >
              {conv.id}
            </div>

            <div
              className="top-speaker-badge"
              onClick={(e) => {
                e.stopPropagation();
                speakFullConversation(conv);
              }}
            >
              <span className="speaker-flip-left">🔊</span>
            </div>

            <div
              className="question-block"
              onClick={(e) => {
                e.stopPropagation();
                speakGerman(conv.titleDe);
              }}
            >
              <div className="question-german">{renderColoredGerman(conv.titleDe)}</div>
              <div className="question-arabic">{conv.titleAr}</div>
            </div>

            <div className="answers-box">
              {conv.lines.map((line, idx) => (
                <div
                  key={idx}
                  className="answer-row"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakGerman(line.german);
                  }}
                >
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