import React, { useState } from 'react';

const travelIssuesAndDrivingData = [
  {
    id: 'trains-public-transport-rules',
    title: 'القطارات والنقل العام وقوانين المرور (Züge & Verkehr)',
    sentences: [
      { id: 1, german: 'Ich habe meinen Zug leider verpasst.', arabic: 'للأسف، فاتني القطار.' },
      { id: 2, german: 'Gibt es einen späteren Zug?', arabic: 'هل يوجد قطار آخر في وقت لاحق؟' },
      { id: 3, german: 'Hier gibt es leider keinen Parkplatz.', arabic: 'لا يوجد مكان لركن السيارة هنا للأسف.' },
      { id: 4, german: 'Ich habe mein Auto vor dem Gebäude geparkt.', arabic: 'ركنت سيارتي أمام المبنى.' },
      { id: 5, german: 'Die Straße ist wegen der Bauarbeiten gesperrt.', arabic: 'الشارع مغلق بسبب أعمال البناء.' },
      { id: 6, german: 'Wir müssen einen anderen Weg nehmen.', arabic: 'يجب علينا أن نسلك طريقًا آخر.' },
      { id: 7, german: 'Viele Familien verbringen dort ihre Freizeit.', arabic: 'تقضي عائلات كثيرة أوقات فراغها هناك.' },
      { id: 8, german: 'Die Stadt baut gerade eine neue Schule.', arabic: 'تقوم المدينة حاليًا ببناء مدرسة جديدة.' },
      { id: 9, german: 'Der Verkehr ist morgens besonders stark.', arabic: 'حركة المرور تكون كثيفة بشكل خاص في الصباح.' },
      { id: 10, german: 'Ich benutze jeden Tag die öffentlichen Verkehrsmittel.', arabic: 'أستخدم وسائل النقل العامة كل يوم.' },
      { id: 11, german: 'Mit einer Monatskarte fährt man viel günstiger als mit Einzeltickets.', arabic: 'باشتراك شهري يتنقل المرء بسعر أرخص بكثير من التذاكر الفردية.' },
      { id: 12, german: 'Vor der Fahrt muss man die Fahrkarte am Automaten entwerten.', arabic: 'قبل الرحلة يجب ختم التذكرة في الماكينة.' },
      { id: 13, german: 'Wer ohne gültige Fahrkarte fährt, muss eine hohe Strafe zahlen.', arabic: 'من يركب بدون تذكرة سارية يجب أن يدفع غرامة كبيرة.' },
      { id: 14, german: 'In der Straßenbahn biete ich älteren Menschen meinen Sitzplatz an.', arabic: 'في الترام أعرض مقعدي لكبار السن.' },
      { id: 15, german: 'Wegen einer Störung fährt die U-Bahn heute leider nicht.', arabic: 'بسبب عطل فني لا يعمل المترو اليوم للأسف.' },
      { id: 16, german: 'Stattdessen wurden Ersatzbusse für die Fahrgäste eingesetzt.', arabic: 'وبدلًا من ذلك تم تشغيل حافلات بديلة للركاب.' },
      { id: 17, german: 'Ich suche in der Bahn-App nach einer schnellen Zugverbindung.', arabic: 'أبحث في تطبيق القطار عن رحلة قطار سريعة.' },
      { id: 18, german: 'Wenn man das Zugticket früh bucht, bekommt man einen Sparpreis.', arabic: 'عندما يحجز المرء تذكرة القطار مبكرًا، يحصل على سعر مخفض.' },
      { id: 19, german: 'Ich habe für die lange Zugfahrt einen Sitzplatz am Fenster reserviert.', arabic: 'حجزت مقعدًا بجانب النافذة لرحلة القطار الطويلة.' },
      { id: 20, german: 'Achtung, der Zug nach Hamburg fährt heute auf Gleis 7 ab!', arabic: 'انتباه، قطار هامبورغ ينطلق اليوم من الرصيف رقم 7!' },
      { id: 21, german: 'Wir haben in München nur zehn Minuten Zeit zum Umsteigen.', arabic: 'لدينا في ميونخ عشر دقائق فقط لتبديل القطار.' },
      { id: 22, german: 'Der Anschlusszug hat zum Glück auf die Reisenden gewartet.', arabic: 'لحسن الحظ انتظر قطار المتابعة المسافرين.' },
      { id: 23, german: 'Der Schaffner kontrolliert im Zug die Fahrkarten der Fahrgäste.', arabic: 'يفحص محصل التذاكر في القطار تذاكر الركاب.' },
      { id: 24, german: 'Im Speisewagen des Zuges kann man warmen Kaffee und Snacks kaufen.', arabic: 'في عربة الطعام بالقطار يمكن شراء قهوة دافئة ووجبات خفيفة.' },
      { id: 25, german: 'Mein Vater fährt jeden Tag mit dem Auto über die Autobahn zur Arbeit.', arabic: 'يذهب أبي كل يوم بالسيارة عبر الطريق السريع إلى العمل.' },
      { id: 26, german: 'Im Berufsverkehr am Morgen gibt es auf der Autobahn oft Stau.', arabic: 'في وقت الذروة صباحًا يوجد غالبًا ازدحام مروري على الطريق السريع.' },
      { id: 27, german: 'Wegen eines Unfalls ist die Autobahn in Richtung Süden gesperrt.', arabic: 'بسبب حادث مروري تم إغلاق الطريق السريع باتجاه الجنوب.' },
      { id: 28, german: 'Das Navigationsgerät zeigt uns eine gute Umleitung um den Stau.', arabic: 'جهاز الملاحة يعرض لنا تحويلة جيدة لتفادي الازدحام.' },
      { id: 29, german: 'Vor einer langen Autofahrt sollte man den Reifendruck prüfen.', arabic: 'قبل رحلة طويلة بالسيارة ينبغي فحص ضغط الإطارات.' },
      { id: 30, german: 'Im Winter braucht das Auto unbedingt sichere Winterreifen.', arabic: 'في الشتاء تحتاج السيارة حتمًا إلى إطارات شتوية آمنة.' },
      { id: 31, german: 'Mein Auto muss nächste Woche in die Werkstatt zur Inspektion.', arabic: 'يجب أن تدخل سيارتي الورشة الأسبوع القادم للفحص الدوري.' },
      { id: 32, german: 'Die Batterie von meinem Auto ist leer, der Motor startet nicht.', arabic: 'بطارية سيارتي فارغة، والمحرك لا يعمل.' },
      { id: 33, german: 'Während der Fahrt darf man das Handy nicht in die Hand nehmen.', arabic: 'أثناء القيادة لا يُسمح بإمساك الهاتف باليد.' },
      { id: 34, german: 'Alle Personen im Auto müssen sich mit dem Gurt anschnallen.', arabic: 'يجب على جميع الأشخاص في السيارة ربط حزام الأمان.' },
      { id: 35, german: 'In dieser Straße gilt ein Tempolimit von dreißig Kilometern pro Stunde.', arabic: 'يسري في هذا الشارع حد أقصى للسرعة يبلغ ثلاثين كيلومترًا في الساعة.' },
      { id: 36, german: 'Vor Schulen und Kindergärten muss man besonders vorsichtig fahren.', arabic: 'أمام المدارس ورياض الأطفال يجب القيادة بحذر شديد.' },
      { id: 37, german: 'Am Zebrastreifen muss man immer für Fußgänger anhalten.', arabic: 'عند ممر المشاة يجب التوقف دائمًا للمشاة.' },
      { id: 38, german: 'Das Parken im Parkhaus kostet zwei Euro pro Stunde.', arabic: 'ركن السيارة في جراج السيارات يكلف يوروين في الساعة.' },
      { id: 39, german: 'Vergiss nicht, einen Parkschein am Automaten zu ziehen!', arabic: 'لا تنسَ سحب تذكرة انتظار السيارات من الماكينة!' },
      { id: 40, german: 'Ich habe einen Strafzettel bekommen, weil ich falsch geparkt habe.', arabic: 'حصلت على مخالفة مرورية لأنني ركنت السيارة في مكان خاطئ.' },
      { id: 41, german: 'Für das Wochenende haben wir uns ein kleines Auto gemietet.', arabic: 'استأجرنا سيارة صغيرة لعطلة نهاية الأسبوع.' },
      { id: 42, german: 'Bei der Rückgabe des Mietwagens muss der Tank wieder voll sein.', arabic: 'عند إعادة السيارة المستأجرة يجب أن يكون خزان الوقود ممتلئًا مجددًا.' },
      { id: 43, german: 'In unserer Stadt gibt es jetzt viele sichere Radwege.', arabic: 'يوجد الآن في مدينتنا الكثير من مسارات الدراجات الآمنة.' },
      { id: 44, german: 'Abends muss man am Fahrrad immer das Licht einschalten.', arabic: 'في المساء يجب دائمًا تشغيل الإضاءة في الدراجة.' },
      { id: 45, german: 'Ich habe mein Fahrrad mit einem starken Schloss angeschlossen.', arabic: 'ربطت دراجتي بقفل قوي.' },
      { id: 46, german: 'An der Kreuzung hat das Auto von rechts Vorfahrt.', arabic: 'عند التقاطع تكون الأولوية للسيارة القادمة من اليمين.' },
      { id: 47, german: 'Ich mache gerade meinen Führerschein in einer Fahrschule.', arabic: 'أقوم حاليًا باستخراج رخصة القيادة في مدرسة تعليم القيادة.' },
      { id: 48, german: 'Gestern hatte ich meine erste Fahrstunde im Stadtverkehr.', arabic: 'أمس كانت لدي أول حصة قيادة عملية في شوارع المدينة.' },
      { id: 49, german: 'Nach der theoretischen Prüfung folgt die praktische Fahrprüfung.', arabic: 'بعد الاختبار النظري يأتي اختبار القيادة العملي.' },
      { id: 50, german: 'Ich bin sehr froh, dass ich die Fahrprüfung bestanden habe!', arabic: 'أنا سعيد جدًا لأنني نجحت في اختبار القيادة!' }
    ]
  },
  {
    id: 'car-rental-fuel-breakdown',
    title: 'تأجير السيارات والوقود والأعطال (Auto, Tanken & Panne)',
    sentences: [
      { id: 51, german: 'Ich habe ein Auto gemietet.', arabic: 'استأجرت سيارة.' },
      { id: 52, german: 'Wo ist die nächste Tankstelle?', arabic: 'أين أقرب محطة وقود؟' },
      { id: 53, german: 'Der Tank ist fast leer.', arabic: 'خزان الوقود فارغ تقريبًا.' },
      { id: 54, german: 'Bitte volltanken.', arabic: 'املأ الخزان من فضلك.' },
      { id: 55, german: 'Ich brauche Benzin.', arabic: 'أحتاج بنزينًا.' },
      { id: 56, german: 'Ich habe eine Panne.', arabic: 'لدي عطل في السيارة.' },
      { id: 57, german: 'Wo ist die Werkstatt?', arabic: 'أين الورشة؟' },
      { id: 58, german: 'Der Reifen ist platt.', arabic: 'الإطار مثقوب.' },
      { id: 59, german: 'Mein Reifen ist platt.', arabic: 'إطار سيارتي مثقوب.' },
      { id: 60, german: 'Darf ich hier parken?', arabic: 'هل يجوز لي الوقوف هنا؟' },
      { id: 61, german: 'Hier ist Parkverbot.', arabic: 'الوقوف ممنوع هنا.' },
      { id: 62, german: 'Ich habe einen Strafzettel bekommen.', arabic: 'حصلت على مخالفة مرورية.' },
      { id: 63, german: 'Wie hoch ist die Strafe?', arabic: 'كم مقدار الغرامة؟' },
      { id: 64, german: 'Ich habe den Führerschein dabei.', arabic: 'معي رخصة القيادة.' },
      { id: 65, german: 'Fahren Sie langsam!', arabic: 'قودوا ببطء!' },
      { id: 66, german: 'Die Geschwindigkeit ist begrenzt.', arabic: 'السرعة محددة.' },
      { id: 67, german: 'Ich fahre auf der Autobahn.', arabic: 'أسير على الطريق السريع.' },
      { id: 68, german: 'Ich habe die Ausfahrt verpasst.', arabic: 'فوّت المخرج.' },
      { id: 69, german: 'Wo ist die Autovermietung?', arabic: 'أين مكتب تأجير السيارات؟' },
      { id: 70, german: 'Ich möchte das Auto zurückgeben.', arabic: 'أريد إعادة السيارة.' },
      { id: 71, german: 'Der Tank ist leer.', arabic: 'الخزان فارغ.' },
      { id: 72, german: 'Ich habe mich verfahren.', arabic: 'ضللت الطريق بالسيارة.' },
      { id: 73, german: 'Die Ampel ist rot.', arabic: 'إشارة المرور حمراء.' },
      { id: 74, german: 'Bitte anschnallen!', arabic: 'من فضلكم اربطوا الحزام!' },
      { id: 75, german: 'Die Kinder sitzen hinten.', arabic: 'الأطفال يجلسون في الخلف.' },
      { id: 76, german: 'Ich brauche einen Kindersitz.', arabic: 'أحتاج مقعد أطفال.' },
      { id: 77, german: 'Der Motor springt nicht an.', arabic: 'المحرك لا يعمل.' },
      { id: 78, german: 'Das Licht funktioniert nicht.', arabic: 'الأنوار لا تعمل.' },
      { id: 79, german: 'Ich muss zur Inspektion.', arabic: 'يجب أن أذهب للفحص.' },
      { id: 80, german: 'Die Bremse macht ein Geräusch.', arabic: 'الفرامل تصدر صوتًا.' },
      { id: 81, german: 'Ich fahre vorsichtig.', arabic: 'أقود بحذر.' },
      { id: 82, german: 'Es gibt einen Stau.', arabic: 'هناك ازدحام مروري.' },
      { id: 83, german: 'Ich stehe im Stau.', arabic: 'أنا عالق في الازدحام.' },
      { id: 84, german: 'Wie lange dauert der Stau?', arabic: 'كم يستمر الازدحام؟' },
      { id: 85, german: 'Ich nehme die Landstraße.', arabic: 'سأخذ الطريق الريفي.' },
      { id: 86, german: 'Ich brauche Winterreifen.', arabic: 'أحتاج إطارات شتوية.' },
      { id: 87, german: 'Das Auto ist versichert.', arabic: 'السيارة مؤمّنة.' },
      { id: 88, german: 'Ich hatte einen Unfall.', arabic: 'تعرضت لحادث.' },
      { id: 89, german: 'Ich brauche einen Abschleppdienst.', arabic: 'أحتاج خدمة سحب سيارات.' },
      { id: 90, german: 'Der Schaden ist groß.', arabic: 'الضرر كبير.' },
      { id: 91, german: 'Ich brauche die Versicherungsnummer.', arabic: 'أحتاج رقم التأمين.' },
      { id: 92, german: 'Ich tanke Super.', arabic: 'أستخدم بنزين سوبر.' },
      { id: 93, german: 'Der Reifendruck ist zu niedrig.', arabic: 'ضغط الإطار منخفض جدًا.' },
      { id: 94, german: 'Ich fahre in die Stadt.', arabic: 'أسير إلى المدينة.' },
      { id: 95, german: 'Wo ist die Autowaschanlage?', arabic: 'أين مغسلة السيارات؟' },
      { id: 96, german: 'Ich muss das Auto waschen.', arabic: 'يجب أن أغسل السيارة.' },
      { id: 97, german: 'Ich brauche einen Parkplatz für zwei Stunden.', arabic: 'أحتاج موقفًا لمدة ساعتين.' },
      { id: 98, german: 'Der Verkehr ist heute stark.', arabic: 'حركة المرور كثيفة اليوم.' },
      { id: 99, german: 'Ich fahre morgen früh los.', arabic: 'سأنطلق غدًا مبكرًا.' }
    ]
  },
  {
    id: 'travel-problems-complaints',
    title: 'مشاكل السفر والتأخير والشكاوى (Probleme & Beschwerden)',
    sentences: [
      { id: 100, german: 'Der Zug hat eine Stunde Verspätung.', arabic: 'القطار متأخر ساعة.' },
      { id: 101, german: 'Der Flug wurde gestrichen.', arabic: 'ألغيت الرحلة.' },
      { id: 102, german: 'Ich habe den Anschluss verpasst.', arabic: 'فوّت رحلة الربط.' },
      { id: 103, german: 'Was kann ich jetzt tun?', arabic: 'ماذا يمكنني أن أفعل الآن؟' },
      { id: 104, german: 'Ich brauche eine Ersatzverbindung.', arabic: 'أحتاج ربطًا بديلًا.' },
      { id: 105, german: 'Wo ist der Kundenservice?', arabic: 'أين خدمة العملاء؟' },
      { id: 106, german: 'Ich möchte eine Entschädigung.', arabic: 'أريد تعويضًا.' },
      { id: 107, german: 'Das ist eine Unannehmlichkeit.', arabic: 'هذا إزعاج.' },
      { id: 108, german: 'Ich habe mein Gepäck verloren.', arabic: 'فقدت أمتعتي.' },
      { id: 109, german: 'Meine Tasche ist beschädigt.', arabic: 'حقيبتي تالفة.' },
      { id: 110, german: 'Ich muss umsteigen, aber der Zug fällt aus.', arabic: 'يجب أن أغير الوسيلة لكن القطار ملغى.' },
      { id: 111, german: 'Der Bus kommt nicht.', arabic: 'الحافلة لا تأتي.' },
      { id: 112, german: 'Ich warte schon lange.', arabic: 'أنتظر منذ وقت طويل.' },
      { id: 113, german: 'Gibt es eine Alternative?', arabic: 'هل يوجد بديل؟' },
      { id: 114, german: 'Der Fahrplan hat sich geändert.', arabic: 'تغيرت الجدولة.' },
      { id: 115, german: 'Ich habe das Hotel storniert.', arabic: 'ألغيت الفندق.' },
      { id: 116, german: 'Das Zimmer war nicht wie beschrieben.', arabic: 'الغرفة لم تكن كما وُصفت.' },
      { id: 117, german: 'Der Lärm war unerträglich.', arabic: 'الضجيج كان لا يُحتمل.' },
      { id: 118, german: 'Ich habe mich beschwert.', arabic: 'قدمت شكوى.' },
      { id: 119, german: 'Niemand hat sich gemeldet.', arabic: 'لم يتواصل أحد.' },
      { id: 120, german: 'Ich habe die Nummer verloren.', arabic: 'أضعت الرقم.' },
      { id: 121, german: 'Das Taxi kam zu spät.', arabic: 'جاء التاكسي متأخرًا.' },
      { id: 122, german: 'Ich habe den letzten Bus verpasst.', arabic: 'فوّت آخر حافلة.' },
      { id: 123, german: 'Ich muss hier übernachten.', arabic: 'يجب أن أبيت هنا.' },
      { id: 124, german: 'Gibt es ein Hotel in der Nähe?', arabic: 'هل يوجد فندق قريب؟' },
      { id: 125, german: 'Der Weg war gesperrt.', arabic: 'كان الطريق مغلقًا.' },
      { id: 126, german: 'Ich bin zu spät angekommen.', arabic: 'وصلت متأخرًا.' },
      { id: 127, german: 'Das Wetter ist zu schlecht.', arabic: 'الطقس سيئ جدًا.' },
      { id: 128, german: 'Wir müssen die Reise verschieben.', arabic: 'يجب أن نؤجل الرحلة.' },
      { id: 129, german: 'Ich habe den Termin verpasst.', arabic: 'فوّت الموعد.' },
      { id: 130, german: 'Das Ticket ist ungültig.', arabic: 'التذكرة غير صالحة.' },
      { id: 131, german: 'Ich habe das falsche Ticket gekauft.', arabic: 'اشتريت التذكرة الخطأ.' },
      { id: 132, german: 'Der Automat funktioniert nicht.', arabic: 'الماكينة لا تعمل.' },
      { id: 133, german: 'Ich habe kein Bargeld.', arabic: 'ليس لدي نقود.' },
      { id: 134, german: 'Der Schalter ist geschlossen.', arabic: 'المكتب مغلق.' },
      { id: 135, german: 'Ich brauche eine Bestätigung für die Verspätung.', arabic: 'أحتاج تأكيدًا للتأخير.' },
      { id: 136, german: 'Die Information war falsch.', arabic: 'المعلومة كانت خاطئة.' },
      { id: 137, german: 'Ich habe lange in der Schlange gestanden.', arabic: 'وقفت طويلًا في الطابور.' },
      { id: 138, german: 'Der Anschlusszug wartet nicht.', arabic: 'قطار الربط لا ينتظر.' },
      { id: 139, german: 'Ich muss mein Gepäck abholen.', arabic: 'يجب أن أستلم أمتعتي.' },
      { id: 140, german: 'Die Klimaanlage war kaputt.', arabic: 'كان التكييف معطلًا.' },
      { id: 141, german: 'Der Sitz war unbequem.', arabic: 'كان المقعد غير مريح.' },
      { id: 142, german: 'Ich brauche ein neues Zimmer.', arabic: 'أحتاج غرفة جديدة.' },
      { id: 143, german: 'Das Frühstück war nicht inklusive.', arabic: 'لم يكن الفطور مشمولًا.' },
      { id: 144, german: 'Ich warte noch auf die Erstattung.', arabic: 'ما زلت أنتظر الاسترداد.' },
      { id: 145, german: 'Ich möchte eine Rückerstattung.', arabic: 'أريد استرداد المبلغ.' },
      { id: 146, german: 'Die Reise war eine Enttäuschung.', arabic: 'كانت الرحلة مخيبة.' },
      { id: 147, german: 'Ich werde eine Beschwerde schreiben.', arabic: 'سأكتب شكوى.' },
      { id: 148, german: 'Ich brauche die Adresse der Firma.', arabic: 'أحتاج عنوان الشركة.' },
      { id: 149, german: 'Danke, dass Sie mir geholfen haben.', arabic: 'شكرًا لأنكم ساعدتموني.' }
    ]
  }
];

export default function SentencesTravelIssuesDriving() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalSentencesCount = travelIssuesAndDrivingData.reduce(
    (acc, cat) => acc + cat.sentences.length,
    0
  );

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
        .search-box {
          display: block;
          width: 100%;
          max-width: 500px;
          margin: 0 auto 22px auto;
          padding: 10px 14px;
          border-radius: 12px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
          direction: rtl;
        }
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 32px auto 14px auto;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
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

      <h1 className="page-title">جمل القيادة والأعطال ومشاكل السفر (Fahren & Probleme)</h1>

      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      <input
        type="text"
        className="search-box"
        placeholder="ابحث بالألماني أو العربي..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {travelIssuesAndDrivingData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            !normalizedSearch ||
            item.german.toLowerCase().includes(normalizedSearch) ||
            item.arabic.includes(searchTerm.trim())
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