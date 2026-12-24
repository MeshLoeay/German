import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'greetings-farewells',
    title: 'التحيات والوداع',
    sentences: [
      { german: "Hallo!", arabic: "مرحبًا!" },
      { german: "Guten Morgen", arabic: "صباح الخير" },
      { german: "Guten Tag", arabic: "نهارك سعيد / مساء الخير" },
      { german: "Guten Abend", arabic: "مساء الخير" },
      { german: "Gute Nacht", arabic: "تصبح على خير / ليلة سعيدة" },
      { german: "Willkommen", arabic: "أهلًا وسهلًا" },
      { german: "Schönen Tag noch", arabic: "أتمنى لك يومًا سعيدًا" },
      { german: "Gute Reise!", arabic: "رحلة سعيدة!" },
      { german: "Tschüss!", arabic: "مع السلامة / إلى اللقاء" },
      { german: "Bis später", arabic: "أراك لاحقًا" },
      { german: "Bis morgen", arabic: "أراك غدًا" },
      { german: "Bis bald", arabic: "أراك قريبًا" },
      { german: "Auf Wiedersehen", arabic: "وداعًا (رسمي)" },
      { german: "Auf Wiederhören", arabic: "وداعًا في التلفون (رسمي)" },
      { german: "Schön, dich wiederzusehen!", arabic: "لم نرَ بعضنا منذ فترة طويلة!" },
      { german: "Es ist lange her!", arabic: "لقد مضى وقت طويل منذ أن رأينا بعضنا" },
      { german: "Lass uns später telefonieren", arabic: "سأتحدث معك لاحقًا" }
    ]
  },
  {
    id: 'phone-calls',
    title: 'في الهاتف',
    sentences: [
      { german: "Wer ist dran?", arabic: "من المتحدث؟ / من على الخط؟" },
      { german: "Moment, ich verbinde.", arabic: "لحظة، سأقوم بتحويل المكالمة." },
      { german: "Kannst du mich hören?", arabic: "هل يمكنك سماعي؟" }
    ]
  },
  {
    id: 'introductions',
    title: 'التعارف والبيانات الشخصية',
    sentences: [
      { german: "Wie heißen Sie?", arabic: "ما اسم حضرتك؟ (رسمي)" },
      { german: "Wie heißt du?", arabic: "ما اسمك؟ (غير رسمي)" },
      { german: "Ich heiße Loeay", arabic: "اسمي لؤى" },
      { german: "Ich heiße ...", arabic: "اسمي ..." },
      { german: "Freut mich", arabic: "سعدت بلقائك / تشرفنا" },
      { german: "Woher kommen Sie?", arabic: "من أين تأتي حضرتك؟ (رسمي)" },
      { german: "Woher kommst du?", arabic: "من أين أنت؟ (غير رسمي)" },
      { german: "Ich komme aus...", arabic: "أنا من ... / آتي من ..." },
      { german: "Ich komme aus Ägypten", arabic: "أنا من مصر" },
      { german: "Wo wohnen Sie?", arabic: "أين تسكن حضرتك؟ (رسمي)" },
      { german: "Ich wohne in...", arabic: "أنا أسكن في ..." },
      { german: "Wo wohnst du?", arabic: "أين تعيش؟ (غير رسمي)" },
      { german: "Ich wohne in Kairo", arabic: "أعيش في القاهرة" },
      { german: "Wie alt sind Sie?", arabic: "كم عمر حضرتك؟ (رسمي)" },
      { german: "Ich bin ... Jahre alt", arabic: "عمري ... عامًا" },
      { german: "Wie alt bist du?", arabic: "كم عمرك؟ (غير رسمي)" },
      { german: "Ich bin 20 Jahre alt", arabic: "عمري 20 سنة" },
      { german: "Bist du verheiratet?", arabic: "هل أنت متزوج؟" },
      { german: "Ich bin verheiratet", arabic: "أنا متزوج" },
      { german: "Ich bin ledig", arabic: "أنا أعزب" },
      { german: "Hast du Kinder?", arabic: "هل لديك أطفال؟" },
      { german: "Was machen Sie beruflich?", arabic: "ماذا تعمل حضرتك؟ (رسمي)" },
      { german: "Was arbeitest du? / Arbeitest du?", arabic: "ماذا تعمل؟ / هل تعمل؟ (غير رسمي)" },
      { german: "Ich arbeite nicht.", arabic: "أنا لا أعمل" },
      { german: "Ich suche Arbeit", arabic: "أنا أبحث عن عمل" },
      { german: "Ich bin Krankenpfleger.", arabic: "أنا ممرض" },
      { german: "Ich bin Lehrer", arabic: "أنا مدرس" },
      { german: "Ich arbeite in einer Firma", arabic: "أعمل في شركة" },
      { german: "Bist du Student?", arabic: "هل أنت طالب؟" },
      { german: "Ich bin Student", arabic: "أنا طالب" },
      { german: "Ich bin kein Student.", arabic: "أنا مش طالب" },
      { german: "Was ist dein Hobby?", arabic: "ما هوايتك؟" },
      { german: "Ich mag Fußball", arabic: "أحب كرة القدم" }
    ]
  },
  {
    id: 'thanks-apologies',
    title: 'الشكر والاعتذار واللباقة',
    sentences: [
      { german: "Danke!", arabic: "شكرًا!" },
      { german: "Vielen Dank", arabic: "شكرًا جزيلًا لك" },
      { german: "Gerne!", arabic: "بكل سرور!" },
      { german: "Gern geschehen", arabic: "على الرحب والسعة / لا شكر على واجب" },
      { german: "Bitte", arabic: "من فضلك / عفوًا" },
      { german: "Bitte setzen Sie sich", arabic: "تفضل بالجلوس (رسمي)" },
      { german: "Setz dich, bitte!", arabic: "تفضل بالجلوس، من فضلك! (غير رسمي)" },
      { german: "Nehmen Sie Platz!", arabic: "تفضل بأخذ مكانك! (رسمي)" },
      { german: "Kommen Sie herein!", arabic: "تفضل بالدخول! (رسمي)" },
      { german: "Komm herein!", arabic: "تفضل بالدخول! (غير رسمي)" },
      { german: "Mach es dir gemütlich!", arabic: "خذ راحتك / اجعل نفسك مرتاحًا!" },
      { german: "Fühlen Sie sich wie zu Hause!", arabic: "اعتبر نفسك في بيتك!" },
      { german: "Entschuldigung", arabic: "عفوًا / عذرًا" },
      { german: "Es tut mir leid", arabic: "أنا آسف" },
      { german: "Kein Problem", arabic: "لا مشكلة" },
      { german: "Macht nichts", arabic: "لا تهتم" },
      { german: "Alles gut", arabic: "لا بأس / كل شيء بخير" },
      { german: "Es ist egal", arabic: "لا يهم / لا فرق" },
      { german: "Das macht nichts aus", arabic: "ليس هناك مشكلة كبيرة" },
      { german: "Das ist nicht so schlimm", arabic: "لا داعي للقلق" },
      { german: "Das ist nicht wert", arabic: "لا يستحق" },
      { german: "Ich schätze das sehr", arabic: "أقدر ذلك" },
      { german: "Jederzeit!", arabic: "في أي وقت!" }
    ]
  },
  {
    id: 'feelings-states',
    title: 'الحال والمشاعر والآراء',
    sentences: [
      { german: "Wie geht es Ihnen?", arabic: "كيف حال حضرتك؟ (رسمي)" },
      { german: "Wie geht's?", arabic: "كيف حالك؟ (غير رسمي)" },
      { german: "Wie geht es dir?", arabic: "كيف حالك؟ (غير رسمي)" },
      { german: "Mir geht es gut, danke", arabic: "أنا بخير، شكرًا" },
      { german: "Mir geht es gut.", arabic: "أنا كويس / بخير" },
      { german: "Ziemlich gut", arabic: "جيد جدًا" },
      { german: "Wie war dein Tag?", arabic: "كيف كان يومك؟" },
      { german: "Wie läuft's?", arabic: "ما الجديد؟ / ما الأخبار؟" },
      { german: "Wie war es in letzter Zeit?", arabic: "كيف الحال؟" },
      { german: "Bist du glücklich?", arabic: "هل أنت سعيد؟" },
      { german: "Ich bin heute glücklich", arabic: "أنا سعيد اليوم" },
      { german: "Ich bin sehr glücklich", arabic: "أنا سعيد جدًا" },
      { german: "Ich bin froh darüber.", arabic: "أنا سعيد بشأن ذلك." },
      { german: "Bist du traurig?", arabic: "هل أنت حزين؟" },
      { german: "Ich bin sehr traurig", arabic: "أنا حزين جدًا" },
      { german: "Bist du müde?", arabic: "هل أنت متعب؟" },
      { german: "Ich bin müde", arabic: "أنا متعب" },
      { german: "Ich bin völlig fertig", arabic: "أنا متعب جدًا" },
      { german: "Ich fühle mich heute nicht so gut", arabic: "أشعر بتعب أو عدم راحة" },
      { german: "Hast du Hunger?", arabic: "هل أنت جائع؟" },
      { german: "Ich habe Hunger", arabic: "أنا جائع" },
      { german: "Ich bin satt.", arabic: "أنا شبعان" },
      { german: "Hast du Durst?", arabic: "هل أنت عطشان؟" },
      { german: "Ich habe Durst", arabic: "أنا عطشان" },
      { german: "Ich habe schon getrunken.", arabic: "لقد شربت بالفعل" },
      { german: "Bist du beschäftigt?", arabic: "هل أنت مشغول؟" },
      { german: "Ich bin beschäftigt", arabic: "أنا مشغول" },
      { german: "Hast du jetzt Zeit?", arabic: "هل لديك وقت الآن؟" },
      { german: "Ich habe jetzt Zeit", arabic: "أنا متفرغ الآن" },
      { german: "Ich habe keine Lust auf die Arbeit.", arabic: "ليس لديّ رغبة في العمل." },
      { german: "Das gefällt mir", arabic: "يعجبني هذا" },
      { german: "Das gefällt mir nicht", arabic: "لا يعجبني هذا" },
      { german: "Ich mag das", arabic: "أحب ذلك" },
      { german: "Ich mag das nicht", arabic: "لا أحب ذلك" },
      { german: "Das ist toll", arabic: "هذا رائع" },
      { german: "Das klingt super", arabic: "يبدو رائعًا" },
      { german: "Das ist eine gute Idee", arabic: "إنها فكرة جيدة" },
      { german: "Ist das teuer?", arabic: "هل هذا غالٍ؟" },
      { german: "Das ist zu teuer", arabic: "إنه غالٍ جدًا" },
      { german: "Das ist mir zu teuer.", arabic: "هذا غالٍ بالنسبة لي." },
      { german: "Das ist günstig.", arabic: "هذا رخيص" },
      { german: "Das bedeutet mir viel", arabic: "يعني الكثير" },
      { german: "Die Welt ist klein", arabic: "العالم صغير" },
      { german: "Ich bin gereizt / sauer", arabic: "غاضب أو مستاء" }
    ]
  },
  {
    id: 'agreement-knowledge',
    title: 'الموافقة والرفض والمعرفة والحدود',
    sentences: [
      { german: "Ja!", arabic: "نعم!" },
      { german: "Nein!", arabic: "لا!" },
      { german: "Vielleicht!", arabic: "ربما!" },
      { german: "Natürlich", arabic: "بالطبع" },
      { german: "Auf jeden Fall", arabic: "بالتأكيد" },
      { german: "Stimmt das?", arabic: "هل هذا صحيح؟" },
      { german: "Das stimmt", arabic: "هذا صحيح" },
      { german: "Das ist falsch", arabic: "هذا خطأ" },
      { german: "Stimmst du zu?", arabic: "هل توافق؟" },
      { german: "Ich stimme zu", arabic: "أوافق" },
      { german: "Ich stimme dir zu", arabic: "أتفق معك" },
      { german: "Ich stimme nicht zu", arabic: "لا أتفق" },
      { german: "Ich glaube schon", arabic: "أعتقد ذلك" },
      { german: "Ich glaube nicht", arabic: "لا أعتقد ذلك" },
      { german: "Auf keinen Fall", arabic: "لا يمكن" },
      { german: "Ich weiß", arabic: "أنا أعرف" },
      { german: "Ich weiß nicht", arabic: "أنا لا أعرف" },
      { german: "Ich weiß es nicht.", arabic: "لا أعرف ذلك." },
      { german: "Ich habe keine Ahnung.", arabic: "ليس لديّ أي فكرة." },
      { german: "Bist du sicher?", arabic: "هل أنت متأكد؟" },
      { german: "Da bin ich mir nicht sicher", arabic: "لست متأكدًا من ذلك" },
      { german: "Ich verstehe nicht", arabic: "أنا لا أفهم" },
      { german: "Ich verstehe das nicht.", arabic: "لا أفهم ذلك." },
      { german: "Verstehst du?", arabic: "هل تفهم؟" },
      { german: "Hast du verstanden, was ich meine?", arabic: "هل فهمت قصدي؟" },
      { german: "Was meinst du?", arabic: "ماذا تقصد؟" },
      { german: "Bist du daran interessiert?", arabic: "هل أنت مهتم بهذا؟" },
      { german: "Ich bin daran interessiert.", arabic: "أنا مهتم بذلك." },
      { german: "Ich bin nicht daran interessiert.", arabic: "أنا غير مهتم بهذا." },
      { german: "Das ist nicht mein Fall.", arabic: "هذا ليس من شأني." },
      { german: "Das geht mich nichts an.", arabic: "هذا لا يعنيني." },
      { german: "Das hat nichts mit mir zu tun.", arabic: "هذا ليس له علاقة بي." },
      { german: "Das ist mir egal", arabic: "لا أهتم" },
      { german: "Das liegt bei dir", arabic: "الأمر متروك لك" },
      { german: "Das liegt nicht in meiner Hand", arabic: "خارج عن إرادتي" },
      { german: "Ich würde nicht darauf wetten", arabic: "لا أراهن على ذلك" },
      { german: "Aus meiner Sicht", arabic: "من وجهة نظري" }
    ]
  },
  {
    id: 'help-requests',
    title: 'المساعدة والتواصل والتسوق',
    sentences: [
      { german: "Sprechen Sie Deutsch?", arabic: "هل تتحدث حضرتك الألمانية؟ (رسمي)" },
      { german: "Sprichst du Deutsch?", arabic: "هل تتحدث الألمانية؟ (غير رسمي)" },
      { german: "Ich spreche ein bisschen", arabic: "أتحدث قليلًا" },
      { german: "Können Sie mir helfen?", arabic: "هل حضرتك ممكن تساعدنى" },
      { german: "Kannst du mir helfen, bitte?", arabic: "هل يمكنك مساعدتي، من فضلك؟" },
      { german: "Ich brauche Hilfe", arabic: "أحتاج إلى مساعدة" },
      { german: "Hilf mir", arabic: "ساعدني" },
      { german: "Sprich bitte langsam", arabic: "تكلّم ببطء من فضلك" },
      { german: "Kannst du das wiederholen?", arabic: "هل يمكنك تكرار ذلك؟" },
      { german: "Sag das noch einmal", arabic: "أعد ما قلت" },
      { german: "Wo ist...?", arabic: "أين هو ...؟" },
      { german: "Wo ist die Toilette?", arabic: "أين الحمام؟" },
      { german: "Wie komme ich zu...?", arabic: "كيف أذهب إلى ...؟" },
      { german: "Was kostet das?", arabic: "كم يكلف هذا؟ / ما سعره؟" },
      { german: "Wie viel kostet das?", arabic: "بكم هذا؟" },
      { german: "Ich möchte das kaufen", arabic: "أريد شراء هذا" },
      { german: "Ich hätte gern...", arabic: "أود أن أطلب ..." },
      { german: "Kann ich bitte die Rechnung haben?", arabic: "هل يمكنني الحصول على الفاتورة من فضلك؟" },
      { german: "Die Quittung bitte", arabic: "الفاتورة أو الإيصال من فضلك" },
      { german: "Kannst du mir einen Rabatt geben?", arabic: "هل يمكنك عمل خصم؟" },
      { german: "Ruf mich an", arabic: "اتصل بي" },
      { german: "Ich rufe dich an", arabic: "سأتصل بك" },
      { german: "Ich schreibe dir eine Nachricht", arabic: "سأرسل لك رسالة" },
      { german: "Ich melde mich bei dir", arabic: "سأتواصل معك" }
    ]
  },
  {
    id: 'time-movement',
    title: 'الوقت والحركة والأوامر اليومية',
    sentences: [
      { german: "Wie spät ist es?", arabic: "كم الساعة الآن؟" },
      { german: "Ist es spät?", arabic: "هل الوقت متأخر؟" },
      { german: "Es ist spät.", arabic: "الوقت متأخر." },
      { german: "Es ist noch früh.", arabic: "الوقت لسه بدري." },
      { german: "Es ist früh.", arabic: "الوقت مبكر." },
      { german: "Es ist fünf Uhr", arabic: "الساعة الخامسة" },
      { german: "Ich komme zu spät", arabic: "لقد تأخرت" },
      { german: "Besser spät als nie", arabic: "التأخير أفضل من أن لا تبدأ أبدًا" },
      { german: "Einen Moment, bitte!", arabic: "لحظة من فضلك!" },
      { german: "Warte eine Minute", arabic: "انتظر دقيقة" },
      { german: "Bleib kurz dran", arabic: "انتظر لحظة" },
      { german: "Lass dir Zeit", arabic: "خذ وقتك" },
      { german: "Beeil dich bitte", arabic: "أسرع من فضلك" },
      { german: "Gehen wir", arabic: "هيا بنا / لنذهب" },
      { german: "Lass uns gehen", arabic: "هيا بنا" },
      { german: "Komm schon", arabic: "هيا" },
      { german: "Gehst du zur Arbeit?", arabic: "هل أنت ذاهب إلى العمل؟" },
      { german: "Ich gehe zur Arbeit.", arabic: "أنا ذاهب إلى العمل" },
      { german: "Ich gehe nach Hause.", arabic: "أنا ذاهب إلى المنزل" },
      { german: "Ich bleibe zu Hause.", arabic: "أنا قاعد في البيت" },
      { german: "Ich muss gehen", arabic: "يجب أن أذهب" },
      { german: "Kommst du mit?", arabic: "هل ستأتي معي؟" },
      { german: "Ich komme mit.", arabic: "أنا جاي معاك" },
      { german: "Ich komme nicht mit.", arabic: "لا أستطيع المجيء معكم." },
      { german: "Kommst du?", arabic: "هل أنت قادم؟" },
      { german: "Ich komme zurück", arabic: "سأعود" },
      { german: "Ich bin gleich da", arabic: "أنا في الطريق" },
      { german: "Komm her", arabic: "تعال هنا" },
      { german: "Geh dorthin", arabic: "اذهب إلى هناك" },
      { german: "Setz dich", arabic: "اجلس" },
      { german: "Setz dich bitte", arabic: "اجلس من فضلك" },
      { german: "Steh auf", arabic: "قف" },
      { german: "Steh bitte auf", arabic: "قف من فضلك" },
      { german: "Öffne die Tür", arabic: "افتح الباب" },
      { german: "Schließ das Fenster", arabic: "أغلق النافذة" },
      { german: "Mach das Licht an", arabic: "شغّل النور / الضوء" },
      { german: "Mach das Licht aus", arabic: "أطفئ النور / الضوء" },
      { german: "Mach weiter", arabic: "استمر" },
      { german: "Kommen wir zur Sache", arabic: "هيا نبدأ العمل" },
      { german: "Wir kümmern uns später darum.", arabic: "سنتعامل مع الأمر لاحقًا" },
      { german: "Lass uns Schluss machen für heute", arabic: "دعونا ننهي الأمور اليوم" },
      { german: "Lass uns uns später treffen.", arabic: "دعنا نلتقي لاحقًا" }
    ]
  },
  {
    id: 'encouragement-care',
    title: 'التشجيع والتهاني والاهتمام والتعبيرات',
    sentences: [
      { german: "Ich liebe dich", arabic: "أنا أحبك" },
      { german: "Ich vermisse dich", arabic: "أفتقدك" },
      { german: "Pass auf dich auf", arabic: "اعتنِ بنفسك" },
      { german: "Sei vorsichtig", arabic: "كن حذرًا" },
      { german: "Halt die Augen offen", arabic: "كن حذرًا" },
      { german: "Mach dir keine Sorgen", arabic: "لا تقلق" },
      { german: "Keine Sorge", arabic: "لا تقلق" },
      { german: "Bleib ganz ruhig", arabic: "اهدأ" },
      { german: "Entspann dich", arabic: "استرخِ" },
      { german: "Nimm es locker!", arabic: "خذ الأمور بسهولة!" },
      { german: "Ich halte dir den Rücken frei", arabic: "أنا معك / أنا أدعمك" },
      { german: "Ich schaffe das", arabic: "أستطيع فعل ذلك" },
      { german: "Du schaffst das", arabic: "يمكنك فعل ذلك" },
      { german: "Gut gemacht", arabic: "أحسنت" },
      { german: "Viel Glück", arabic: "حظًا سعيدًا / بالتوفيق" },
      { german: "Viel Spaß!", arabic: "استمتع بوقتك!" },
      { german: "Alles Gute!", arabic: "أتمنى لك كل الخير!" },
      { german: "Herzlichen Glückwunsch", arabic: "مبروك / تهانينا" },
      { german: "Alles Gute zum Geburtstag", arabic: "عيد ميلاد سعيد" },
      { german: "Gesundheit!", arabic: "يرحمكم الله (عند العطس) / بالصحة!" },
      { german: "Prost!", arabic: "في صحتك! (عند الشرب)" },
      { german: "Guten Appetit!", arabic: "بالهناء والشفاء / شهية طيبة!" },
      { german: "Gott segne dich", arabic: "بارك الله فيك" },
      { german: "Du machst Witze", arabic: "أنت تمزح معي" },
      { german: "Ehrlich gesagt", arabic: "لأكون صادقًا" },
      { german: "Das ist ein Kinderspiel", arabic: "هذا سهل" },
      { german: "Versuch dich in meine Lage zu versetzen", arabic: "حط نفسك مكاني" },
      { german: "Es liegt mir auf der Zunge", arabic: "على طرف لساني" },
      { german: "Komm endlich zum Punkt", arabic: "لا تلف وتدور" },
      { german: "Selten", arabic: "نادرًا ما يحدث" },
      { german: "Das kommt mir bekannt vor", arabic: "هذا يبدو مألوفًا" },
      { german: "Du hast meine volle Aufmerksamkeit", arabic: "أنا أستمع بتركيز" },
      { german: "Ich komme nicht darauf", arabic: "لا أستطيع تحديده" },
      { german: "Wir sind auf derselben Linie", arabic: "على نفس الصفحة أو نفس الرأي" },
      { german: "Lass uns das Eis brechen", arabic: "خلينا نكسر جمود المحادثة" },
      { german: "Zwischen den Zeilen lesen", arabic: "اقرأ ما بين السطور" },
      { german: "Das ist der Tropfen, der das Fass zum Überlaufen bringt", arabic: "القشة التي قصمت ظهر البعير" },
      { german: "Jetzt bist du am Zug", arabic: "الكرة في ملعبك الآن" },
      { german: "In den sauren Apfel beißen", arabic: "تحمل المسؤولية" },
      { german: "Alles drum und dran", arabic: "كل شيء أو بالكامل" },
      { german: "Mal sehen", arabic: "سنرى" },
      { german: "Was hast du so vor?", arabic: "ناوي تعمل إيه النهاردة / ما هي خطتك" },
      { german: "Was machst du?", arabic: "ماذا تفعل؟ / إيه اللي بتعمله؟" },
      { german: "Lass uns auf den neuesten Stand bringen", arabic: "لنتحدث عما حدث" },
      { german: "Von Zeit zu Zeit", arabic: "من وقت لآخر" },
      { german: "Ich tendiere zu...", arabic: "أميل نحو" },
      { german: "Ich habe es vergessen", arabic: "نسيته" },
      { german: "Ich halte dich auf dem Laufenden", arabic: "سأبقيك على اطلاع" },
      { german: "Wir nehmen es, wie es kommt", arabic: "خذها كما تأتي" }
    ]
  },
  {
    id: 'weather',
    title: 'الطقس',
    sentences: [
      { german: "Das Wetter ist schön", arabic: "الطقس جميل" },
      { german: "Es ist heute heiß", arabic: "الجو حار اليوم" },
      { german: "Es ist sehr heiß", arabic: "الجو حار جدًا" },
      { german: "Es ist heute kalt", arabic: "الجو بارد اليوم" },
      { german: "Es ist sehr kalt", arabic: "الجو بارد جدًا" },
      { german: "Regnet es?", arabic: "هل الجو ممطر؟" },
      { german: "Es regnet", arabic: "إنها تمطر" }
    ]
  }
];

export default function TopSentencesCombined() {
  const [searchTerm, setSearchTerm] = useState('');

  // ترقيم تسلسلي موحد لجميع الجمل
  let runningId = 0;
  const numberedCategories = categoriesData.map((cat) => ({
    ...cat,
    sentences: cat.sentences.map((s) => ({
      ...s,
      id: ++runningId
    }))
  }));

  const totalSentencesCount = runningId;

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const fullText = text.replace(/\s*\/\s*/g, '. ').trim();
      const utterance = new SpeechSynthesisUtterance(fullText);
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
          margin-bottom: 16px;
          color: #22c55e;
          direction: rtl;
        }
        .search-wrapper {
          width: 100%;
          max-width: 500px;
          margin: 0 auto 20px auto;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .search-input {
          width: 100%;
          padding: 10px 14px;
          border-radius: 14px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
          outline: none;
          direction: rtl;
        }
        .search-input:focus {
          border-color: #00bfff;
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
          gap: 10px;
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

      <h1 className="page-title">أهم الجمل والعبارات الألمانية المرتبة</h1>

      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      <div className="search-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="ابحث بالعربية أو الألمانية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {numberedCategories.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm)
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            <h2 className="category-title">{category.title}</h2>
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
      })}
    </div>
  );
}