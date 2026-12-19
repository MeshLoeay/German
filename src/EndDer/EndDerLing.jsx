import React, { useState } from 'react';

const lingWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Lehrling', arabic: 'المتدرب', sentences: [{ german: 'Der Lehrling lernt schnell.', arabic: 'المتدرب يتعلم بسرعة.' }, { german: 'Der Lehrling hilft dem Meister.', arabic: 'المتدرب يساعد الأستاذ.' }, { german: 'Der Lehrling ist pünktlich.', arabic: 'المتدرب في الموعد.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Frühling', arabic: 'الربيع', sentences: [{ german: 'Der Frühling bringt Blumen.', arabic: 'الربيع يجلب الأزهار.' }, { german: 'Der Frühling ist mild.', arabic: 'الربيع معتدل.' }, { german: 'Der Frühling beginnt im März.', arabic: 'الربيع يبدأ في مارس.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Schmetterling', arabic: 'الفراشة', sentences: [{ german: 'Der Schmetterling fliegt über die Wiese.', arabic: 'الفراشة تطير فوق المرج.' }, { german: 'Der Schmetterling ist bunt.', arabic: 'الفراشة ملونة.' }, { german: 'Der Schmetterling sitzt auf der Blume.', arabic: 'الفراشة تقف على الزهرة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Liebling', arabic: 'المحبوب / المفضل', sentences: [{ german: 'Der Liebling der Familie bekommt viel Lob.', arabic: 'المحبوب في العائلة يحصل على مديح كثير.' }, { german: 'Der Liebling sitzt vorne.', arabic: 'المفضل يجلس في المقدمة.' }, { german: 'Der Liebling ist immer willkommen.', arabic: 'المفضل مرحب به دائمًا.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Neuling', arabic: 'الوافد الجديد / المبتدئ', sentences: [{ german: 'Der Neuling braucht noch Hilfe.', arabic: 'الوافد الجديد ما زال يحتاج مساعدة.' }, { german: 'Der Neuling stellt viele Fragen.', arabic: 'المبتدئ يطرح أسئلة كثيرة.' }, { german: 'Der Neuling ist motiviert.', arabic: 'الوافد الجديد متحمس.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Flüchtling', arabic: 'اللاجئ', sentences: [{ german: 'Der Flüchtling sucht eine sichere Zukunft.', arabic: 'اللاجئ يبحث عن مستقبل آمن.' }, { german: 'Der Flüchtling lernt die Sprache.', arabic: 'اللاجئ يتعلم اللغة.' }, { german: 'Der Flüchtling bekommt Unterstützung.', arabic: 'اللاجئ يحصل على دعم.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Säugling', arabic: 'الرضيع', sentences: [{ german: 'Der Säugling schläft ruhig.', arabic: 'الرضيع ينام بهدوء.' }, { german: 'Der Säugling braucht Milch.', arabic: 'الرضيع يحتاج حليبًا.' }, { german: 'Der Säugling weint leise.', arabic: 'الرضيع يبكي بصوت خافت.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Prüfling', arabic: 'الممتحَن', sentences: [{ german: 'Der Prüfling ist vor dem Test nervös.', arabic: 'الممتحَن متوتر قبل الاختبار.' }, { german: 'Der Prüfling beantwortet alle Fragen.', arabic: 'الممتحَن يجيب عن كل الأسئلة.' }, { german: 'Der Prüfling besteht die Prüfung.', arabic: 'الممتحَن ينجح في الامتحان.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Feigling', arabic: 'الجبان', sentences: [{ german: 'Der Feigling läuft vor dem Problem weg.', arabic: 'الجبان يهرب من المشكلة.' }, { german: 'Der Feigling sagt kein Wort.', arabic: 'الجبان لا ينطق بكلمة.' }, { german: 'Der Feigling versteckt sich.', arabic: 'الجبان يختبئ.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ling) — الأشهر واليومي', german: 'der Eindringling', arabic: 'المتسلل / الدخيل', sentences: [{ german: 'Der Eindringling wurde sofort entdeckt.', arabic: 'تم اكتشاف المتسلل فورًا.' }, { german: 'Der Eindringling hat keinen Ausweis.', arabic: 'الدخيل لا يملك هوية.' }, { german: 'Der Eindringling verlässt das Gelände.', arabic: 'المتسلل يغادر الموقع.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Sträfling', arabic: 'السجين', sentences: [{ german: 'Der Sträfling trägt Anstaltskleidung.', arabic: 'السجين يرتدي ملابس السجن.' }, { german: 'Der Sträfling arbeitet in der Werkstatt.', arabic: 'السجين يعمل في الورشة.' }, { german: 'Der Sträfling wartet auf die Entlassung.', arabic: 'السجين ينتظر الإفراج.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Häftling', arabic: 'المعتقل', sentences: [{ german: 'Der Häftling hat Besuch.', arabic: 'المعتقل لديه زيارة.' }, { german: 'Der Häftling schreibt einen Brief.', arabic: 'المعتقل يكتب رسالة.' }, { german: 'Der Häftling liest im Hof.', arabic: 'المعتقل يقرأ في الفناء.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Impfling', arabic: 'الشخص المُطعَّم', sentences: [{ german: 'Der Impfling ruht sich kurz aus.', arabic: 'الشخص المُطعَّم يستريح قليلًا.' }, { german: 'Der Impfling erhält den Nachweis.', arabic: 'الشخص المُطعَّم يحصل على الشهادة.' }, { german: 'Der Impfling verträgt die Impfung gut.', arabic: 'الشخص المُطعَّم يتحمل التطعيم جيدًا.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Pflegling', arabic: 'الشخص تحت الرعاية', sentences: [{ german: 'Der Pflegling braucht tägliche Hilfe.', arabic: 'الشخص تحت الرعاية يحتاج مساعدة يومية.' }, { german: 'Der Pflegling bekommt Medikamente.', arabic: 'الشخص تحت الرعاية يتلقى دواءً.' }, { german: 'Der Pflegling fühlt sich sicher.', arabic: 'الشخص تحت الرعاية يشعر بالأمان.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Zögling', arabic: 'التلميذ / النزيل', sentences: [{ german: 'Der Zögling macht Fortschritte.', arabic: 'التلميذ يحرز تقدمًا.' }, { german: 'Der Zögling hört aufmerksam zu.', arabic: 'التلميذ يستمع بانتباه.' }, { german: 'Der Zögling wohnt im Internat.', arabic: 'التلميذ يقيم في الداخلية.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Findling', arabic: 'اللقيط / الصخرة الجوالة', sentences: [{ german: 'Der Findling liegt im Park.', arabic: 'الصخرة الجوالة تقع في الحديقة.' }, { german: 'Der Findling ist sehr alt.', arabic: 'الصخرة الجوالة قديمة جدًا.' }, { german: 'Der Findling wurde vom Eis transportiert.', arabic: 'نقل الجليد الصخرة الجوالة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Frischling', arabic: 'الخنزير البري الصغير / المبتدئ', sentences: [{ german: 'Der Frischling folgt der Gruppe.', arabic: 'الصغير يتبع المجموعة.' }, { german: 'Der Frischling ist noch klein.', arabic: 'الصغير ما زال صغيرًا.' }, { german: 'Der Frischling sucht Futter.', arabic: 'الصغير يبحث عن طعام.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Wüstling', arabic: 'المستهتر', sentences: [{ german: 'Der Wüstling ignoriert jeden Rat.', arabic: 'المستهتر يتجاهل كل نصيحة.' }, { german: 'Der Wüstling lebt ohne Plan.', arabic: 'المستهتر يعيش بلا خطة.' }, { german: 'Der Wüstling verliert sein Geld.', arabic: 'المستهتر يخسر ماله.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Däumling', arabic: 'عقلة الإصبع', sentences: [{ german: 'Der Däumling ist winzig klein.', arabic: 'عقلة الإصبع صغيرة للغاية.' }, { german: 'Der Däumling versteckt sich im Schuh.', arabic: 'عقلة الإصبع تختبئ في الحذاء.' }, { german: 'Der Däumling ist klug.', arabic: 'عقلة الإصبع ذكية.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ling) — أشخاص وحالات', german: 'der Schwächling', arabic: 'الضعيف', sentences: [{ german: 'Der Schwächling gibt schnell auf.', arabic: 'الضعيف يستسلم بسرعة.' }, { german: 'Der Schwächling braucht Training.', arabic: 'الضعيف يحتاج تدريبًا.' }, { german: 'Der Schwächling wird stärker.', arabic: 'الضعيف يصبح أقوى.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -ling) — صفات وأنماط', german: 'der Fremdling', arabic: 'الغريب', sentences: [{ german: 'Der Fremdling kennt den Weg nicht.', arabic: 'الغريب لا يعرف الطريق.' }, { german: 'Der Fremdling fragt nach dem Bahnhof.', arabic: 'الغريب يسأل عن المحطة.' }, { german: 'Der Fremdling wird freundlich empfangen.', arabic: 'يُستقبل الغريب بترحاب.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -ling) — صفات وأنماط', german: 'der Sonderling', arabic: 'غريب الأطوار', sentences: [{ german: 'Der Sonderling lebt zurückgezogen.', arabic: 'غريب الأطوار يعيش منعزلًا.' }, { german: 'Der Sonderling hat eigene Gewohnheiten.', arabic: 'غريب الأطوار له عاداته الخاصة.' }, { german: 'Der Sonderling ist trotzdem hilfsbereit.', arabic: 'رغم ذلك هو متعاون.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -ling) — صفات وأنماط', german: 'der Schönling', arabic: 'الجميل المتباهي بمظهره', sentences: [{ german: 'Der Schönling achtet auf jedes Detail.', arabic: 'المتباهي بمظهره يراقب كل تفصيل.' }, { german: 'Der Schönling verbringt Zeit vor dem Spiegel.', arabic: 'يقضي وقتًا أمام المرآة.' }, { german: 'Der Schönling kauft teure Kleidung.', arabic: 'يشتري ملابس باهظة.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -ling) — صفات وأنماط', german: 'der Weichling', arabic: 'الرخو / ضعيف الإرادة', sentences: [{ german: 'Der Weichling scheut harte Arbeit.', arabic: 'ضعيف الإرادة يتجنب العمل الشاق.' }, { german: 'Der Weichling friert sofort.', arabic: 'يشعر بالبرد فورًا.' }, { german: 'Der Weichling ändert oft seine Meinung.', arabic: 'يغيّر رأيه كثيرًا.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -ling) — صفات وأنماط', german: 'der Emporkömmling', arabic: 'حديث النعمة / الصاعد بسرعة', sentences: [{ german: 'Der Emporkömmling zeigt seinen Reichtum.', arabic: 'حديث النعمة يستعرض ثراءه.' }, { german: 'Der Emporkömmling sucht Status.', arabic: 'يبحث عن مكانة.' }, { german: 'Der Emporkömmling ist neu im Kreis.', arabic: 'جديد في الدائرة.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -ling) — صفات وأنماط', german: 'der Fiesling', arabic: 'الخبيث / الشرير', sentences: [{ german: 'Der Fiesling plant einen Streich.', arabic: 'الشرير يخطط لمقلب.' }, { german: 'Der Fiesling ist im Film beliebt.', arabic: 'الشخصية الشريرة محبوبة في الفيلم.' }, { german: 'Der Fiesling verliert am Ende.', arabic: 'الشرير يخسر في النهاية.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -ling) — صفات وأنماط', german: 'der Spätling', arabic: 'المتأخر', sentences: [{ german: 'Der Spätling kommt nach dem Beginn.', arabic: 'المتأخر يصل بعد البداية.' }, { german: 'Der Spätling entschuldigt sich kurz.', arabic: 'يعتذر باختصار.' }, { german: 'Der Spätling verpasst die Einleitung.', arabic: 'تفوته المقدمة.' }] },

  { id: 28, categoryNum: 4, categoryTitle: 'نهاية (der -ling) — أشياء ومواد', german: 'der Rohling', arabic: 'القطعة الخام', sentences: [{ german: 'Der Rohling wird noch geschliffen.', arabic: 'القطعة الخام ستُصقل لاحقًا.' }, { german: 'Der Rohling besteht aus Metall.', arabic: 'القطعة الخام مصنوعة من المعدن.' }, { german: 'Der Rohling ist noch nicht fertig.', arabic: 'القطعة الخام لم تكتمل بعد.' }] },
  { id: 29, categoryNum: 4, categoryTitle: 'نهاية (der -ling) — أشياء ومواد', german: 'der Setzling', arabic: 'الشتلة / الغرسة', sentences: [{ german: 'Der Setzling braucht Sonne und Wasser.', arabic: 'الشتلة تحتاج شمسًا وماءً.' }, { german: 'Der Setzling wächst im Beet.', arabic: 'الشتلة تنمو في الحوض.' }, { german: 'Der Setzling wird im Frühling gepflanzt.', arabic: 'تُزرع الشتلة في الربيع.' }] },
  { id: 30, categoryNum: 4, categoryTitle: 'نهاية (der -ling) — أشياء ومواد', german: 'der Keimling', arabic: 'البادرة / البرعم', sentences: [{ german: 'Der Keimling zeigt sich nach einer Woche.', arabic: 'تظهر البادرة بعد أسبوع.' }, { german: 'Der Keimling ist zart und grün.', arabic: 'البادرة رقيقة وخضراء.' }, { german: 'Der Keimling braucht feuchte Erde.', arabic: 'تحتاج تربة رطبة.' }] },
  { id: 31, categoryNum: 4, categoryTitle: 'نهاية (der -ling) — أشياء ومواد', german: 'der Schössling', arabic: 'الغصن الفتي', sentences: [{ german: 'Der Schössling treibt neu aus.', arabic: 'الغصن الفتي ينمو من جديد.' }, { german: 'Der Schössling ist biegsam.', arabic: 'الغصن الفتي مرن.' }, { german: 'Der Schössling wächst nach oben.', arabic: 'ينمو نحو الأعلى.' }] },
  { id: 32, categoryNum: 4, categoryTitle: 'نهاية (der -ling) — أشياء ومواد', german: 'der Pfifferling', arabic: 'فطر الشانتيريل', sentences: [{ german: 'Der Pfifferling schmeckt mild nach Wald.', arabic: 'فطر الشانتيريل طعمه خفيف.' }, { german: 'Der Pfifferling hat eine gelbe Farbe.', arabic: 'لونه أصفر.' }, { german: 'Der Pfifferling wird gebraten.', arabic: 'يُقلى في المقلاة.' }] },
  { id: 33, categoryNum: 4, categoryTitle: 'نهاية (der -ling) — أشياء ومواد', german: 'der Silberling', arabic: 'القطعة الفضية', sentences: [{ german: 'Der Silberling glänzt in der Hand.', arabic: 'القطعة الفضية تلمع في اليد.' }, { german: 'Der Silberling ist eine alte Münze.', arabic: 'عملة قديمة.' }, { german: 'Der Silberling liegt im Beutel.', arabic: 'موجودة في الكيس.' }] },
  { id: 34, categoryNum: 4, categoryTitle: 'نهاية (der -ling) — أشياء ومواد', german: 'der Goldling', arabic: 'العملة الذهبية / سمك ذهبي', sentences: [{ german: 'Der Goldling hat einen hohen Wert.', arabic: 'له قيمة عالية.' }, { german: 'Der Goldling glänzt im Licht.', arabic: 'يلمع في الضوء.' }, { german: 'Der Goldling ist selten.', arabic: 'نادر.' }] },
  { id: 35, categoryNum: 4, categoryTitle: 'نهاية (der -ling) — أشياء ومواد', german: 'der Viertling', arabic: 'الربع (وحدة قديمة)', sentences: [{ german: 'Der Viertling entspricht einem Viertel.', arabic: 'يعادل ربعًا.' }, { german: 'Der Viertling kommt in alten Texten vor.', arabic: 'يظهر في النصوص القديمة.' }, { german: 'Der Viertling ist heute unüblich.', arabic: 'غير شائع اليوم.' }] },

  { id: 36, categoryNum: 5, categoryTitle: 'نهاية (der -ling) — مركّبات ومصطلحات', german: 'der Schreiberling', arabic: 'كاتب رديء / صحفي هاوٍ', sentences: [{ german: 'Der Schreiberling übertreibt oft.', arabic: 'يبالغ كثيرًا في الكتابة.' }, { german: 'Der Schreiberling sucht Schlagzeilen.', arabic: 'يبحث عن عناوين مثيرة.' }, { german: 'Der Schreiberling prüft Quellen nicht.', arabic: 'لا يتحقق من المصادر.' }] },
  { id: 37, categoryNum: 5, categoryTitle: 'نهاية (der -ling) — مركّبات ومصطلحات', german: 'der Dichterling', arabic: 'شاعر متواضع / هاوٍ', sentences: [{ german: 'Der Dichterling reimt gern.', arabic: 'يحب نظم القوافي.' }, { german: 'Der Dichterling liest seine Verse vor.', arabic: 'يلقي أبياته.' }, { german: 'Der Dichterling schreibt am Abend.', arabic: 'يكتب في المساء.' }] },
  { id: 38, categoryNum: 5, categoryTitle: 'نهاية (der -ling) — مركّبات ومصطلحات', german: 'der Täufling', arabic: 'المُعمَّد', sentences: [{ german: 'Der Täufling trägt weiße Kleidung.', arabic: 'يرتدي ملابس بيضاء.' }, { german: 'Der Täufling steht im Mittelpunkt.', arabic: 'يكون محور الحدث.' }, { german: 'Der Täufling bekommt einen Namen.', arabic: 'يحصل على اسم.' }] },
  { id: 39, categoryNum: 5, categoryTitle: 'نهاية (der -ling) — مركّبات ومصطلحات', german: 'der Häuptling', arabic: 'زعيم القبيلة', sentences: [{ german: 'Der Häuptling führt den Stamm.', arabic: 'زعيم القبيلة يقودها.' }, { german: 'Der Häuptling spricht zum Rat.', arabic: 'يتحدث إلى المجلس.' }, { german: 'Der Häuptling trifft die Entscheidung.', arabic: 'يتخذ القرار.' }] },
  { id: 40, categoryNum: 5, categoryTitle: 'نهاية (der -ling) — مركّبات ومصطلحات', german: 'der Dunkelzifferling', arabic: 'مصطلح نادر (ling)', sentences: [{ german: 'Der Begriff endet auf ling.', arabic: 'المصطلح ينتهي بـ ling.' }, { german: 'Der Wert bleibt unklar.', arabic: 'القيمة تظل غير واضحة.' }, { german: 'Der Text erklärt die Bedeutung.', arabic: 'النص يوضح المعنى.' }] }
];

function buildLingSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function LingWordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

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

  const renderColoredLingWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasLingEnding = noun.toLowerCase().endsWith('ling') && noun.length > 4;
      const stem = hasLingEnding ? noun.slice(0, -4) : noun;
      const ending = hasLingEnding ? noun.slice(-4) : '';

      return (
        <span>
          <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasLingEnding && (
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
          )}
        </span>
      );
    }
    return <span style={{ color: '#ffffff' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const words = sentenceStr.trim().split(/\s+/);
    return words.map((word, idx) => {
      const match = word.match(/^([.,!?؟،؛()"]*)(.+?)([.,!?؟،؛()"]*)$/);
      const prefix = match ? match[1] : '';
      const core = match ? match[2] : word;
      const suffixPunct = match ? match[3] : '';
      const space = idx < words.length - 1 ? ' ' : '';

      const lowerCore = core.toLowerCase();
      if (lowerCore === 'der') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      if (lowerCore.endsWith('ling') && core.length > 4) {
        const stem = core.slice(0, -4);
        const ending = core.slice(-4);
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={idx}>
          <span style={{ color: '#ffffff' }}>{word}</span>
          {space}
        </React.Fragment>
      );
    });
  };

  const filteredData = lingWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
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
          margin-bottom: 30px;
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
          margin-top: 16px;
          margin-bottom: 10px;
          padding-top: 12px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .sentence-row {
          position: relative;
          width: 100%;
          padding: 16px 16px 12px 16px;
          border-radius: 25px 8px;
          border: 1.5px solid rgba(148, 163, 184, 0.7);
          background: rgba(15, 23, 42, 0.65);
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
          box-sizing: border-box;
          cursor: pointer;
        }
        .sentence-speaker {
          position: absolute;
          top: -13px;
          left: 50%;
          transform: translateX(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #1e293b;
          border: 1.5px solid rgba(148, 163, 184, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.78rem;
          line-height: 1;
          z-index: 2;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ling)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة ألمانية أو عربية..."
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
          const sentences = buildLingSentences(item);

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
                  <div className="german-word">{renderColoredLingWord(item.german)}</div>
                </div>

                {isOpen && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <div
                        key={idx}
                        className="sentence-row"
                        onClick={() => speakGerman(s.german)}
                      >
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">
                          {renderColoredSentence(s.german)}
                        </div>
                      </div>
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