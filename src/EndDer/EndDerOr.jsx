import React, { useState } from 'react';

const orWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Motor', arabic: 'المحرك', sentences: [{ german: 'Der Motor läuft ruhig.', arabic: 'المحرك يعمل بهدوء.' }, { german: 'Der Motor braucht Öl.', arabic: 'المحرك يحتاج زيتًا.' }, { german: 'Der Motor startet sofort.', arabic: 'المحرك يبدأ فورًا.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Doktor', arabic: 'الطبيب / الدكتور', sentences: [{ german: 'Der Doktor untersucht den Patienten.', arabic: 'الطبيب يفحص المريض.' }, { german: 'Der Doktor schreibt ein Rezept.', arabic: 'الطبيب يكتب وصفة.' }, { german: 'Der Doktor hat Sprechstunde.', arabic: 'الطبيب لديه مواعيد كشف.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Autor', arabic: 'المؤلف / الكاتب', sentences: [{ german: 'Der Autor signiert das Buch.', arabic: 'المؤلف يوقع الكتاب.' }, { german: 'Der Autor schreibt ein neues Kapitel.', arabic: 'المؤلف يكتب فصلًا جديدًا.' }, { german: 'Der Autor spricht auf der Messe.', arabic: 'المؤلف يتحدث في المعرض.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Faktor', arabic: 'العامل / العنصر', sentences: [{ german: 'Der Faktor Zeit ist entscheidend.', arabic: 'عامل الوقت حاسم.' }, { german: 'Der Faktor Preis spielt eine Rolle.', arabic: 'عامل السعر يلعب دورًا.' }, { german: 'Der Faktor bleibt konstant.', arabic: 'العامل يبقى ثابتًا.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Humor', arabic: 'الفكاهة / روح الدعابة', sentences: [{ german: 'Der Humor lockert das Gespräch.', arabic: 'الفكاهة تلطف الحديث.' }, { german: 'Der Humor hilft im Alltag.', arabic: 'روح الدعابة تساعد في اليوم.' }, { german: 'Der Humor trifft den Ton.', arabic: 'الفكاهة تناسب الموقف.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Monitor', arabic: 'الشاشة', sentences: [{ german: 'Der Monitor zeigt ein klares Bild.', arabic: 'الشاشة تعرض صورة واضحة.' }, { german: 'Der Monitor steht auf dem Schreibtisch.', arabic: 'الشاشة على المكتب.' }, { german: 'Der Monitor ist ausgeschaltet.', arabic: 'الشاشة مطفأة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Sensor', arabic: 'المستشعر', sentences: [{ german: 'Der Sensor misst die Temperatur.', arabic: 'المستشعر يقيس الحرارة.' }, { german: 'Der Sensor reagiert schnell.', arabic: 'المستشعر يستجيب بسرعة.' }, { german: 'Der Sensor ist sauber.', arabic: 'المستشعر نظيف.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Kantor', arabic: 'المرتل / قائد الجوقة', sentences: [{ german: 'Der Kantor leitet den Chor.', arabic: 'قائد الجوقة يدير الكورال.' }, { german: 'Der Kantor probt am Nachmittag.', arabic: 'يتدرب بعد الظهر.' }, { german: 'Der Kantor wählt die Lieder.', arabic: 'يختار الأناشيد.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Korridor', arabic: 'الممر', sentences: [{ german: 'Der Korridor ist lang und hell.', arabic: 'الممر طويل ومضاء.' }, { german: 'Der Korridor führt zum Saal.', arabic: 'الممر يؤدي إلى القاعة.' }, { german: 'Der Korridor ist ruhig.', arabic: 'الممر هادئ.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -or) — الأشهر واليومي', german: 'der Tresor', arabic: 'الخزنة', sentences: [{ german: 'Der Tresor schützt Dokumente.', arabic: 'الخزنة تحمي الوثائق.' }, { german: 'Der Tresor ist schwer.', arabic: 'الخزنة ثقيلة.' }, { german: 'Der Tresor bleibt verschlossen.', arabic: 'الخزنة تبقى مغلقة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Generator', arabic: 'المولد', sentences: [{ german: 'Der Generator liefert Strom.', arabic: 'المولد يمد بالكهرباء.' }, { german: 'Der Generator läuft im Notfall.', arabic: 'المولد يعمل في الطوارئ.' }, { german: 'Der Generator wird gewartet.', arabic: 'يتم صيانة المولد.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Prozessor', arabic: 'المعالج', sentences: [{ german: 'Der Prozessor rechnet sehr schnell.', arabic: 'المعالج يحسب بسرعة فائقة.' }, { german: 'Der Prozessor wird gekühlt.', arabic: 'يتم تبريد المعالج.' }, { german: 'Der Prozessor ist modern.', arabic: 'المعالج حديث.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Projektor', arabic: 'جهاز العرض', sentences: [{ german: 'Der Projektor zeigt die Folien.', arabic: 'جهاز العرض يعرض الشرائح.' }, { german: 'Der Projektor hängt an der Decke.', arabic: 'معلق في السقف.' }, { german: 'Der Projektor ist scharf eingestellt.', arabic: 'مضبوط بدقة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Kondensator', arabic: 'المكثف', sentences: [{ german: 'Der Kondensator speichert Ladung.', arabic: 'المكثف يخزن الشحنة.' }, { german: 'Der Kondensator sitzt auf der Platine.', arabic: 'مثبت على اللوحة.' }, { german: 'Der Kondensator wird geprüft.', arabic: 'يتم فحص المكثف.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Transformator', arabic: 'المحول الكهربائي', sentences: [{ german: 'Der Transformator senkt die Spannung.', arabic: 'المحول يخفض الجهد.' }, { german: 'Der Transformator steht im Schrank.', arabic: 'موجود في الخزانة.' }, { german: 'Der Transformator brummt leise.', arabic: 'يطن بصوت خافت.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Reaktor', arabic: 'المفاعل', sentences: [{ german: 'Der Reaktor wird streng überwacht.', arabic: 'المفاعل مراقب بدقة.' }, { german: 'Der Reaktor erzeugt Wärme.', arabic: 'المفاعل يولد حرارة.' }, { german: 'Der Reaktor steht in einer Anlage.', arabic: 'يقع داخل منشأة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Simulator', arabic: 'المحاكي', sentences: [{ german: 'Der Simulator trainiert Piloten.', arabic: 'المحاكي يدرب الطيارين.' }, { german: 'Der Simulator spart Kosten.', arabic: 'المحاكي يوفر التكاليف.' }, { german: 'Der Simulator ist einsatzbereit.', arabic: 'المحاكي جاهز للتشغيل.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Radiator', arabic: 'المشع / الدفاية', sentences: [{ german: 'Der Radiator wärmt das Zimmer.', arabic: 'المشع يدفئ الغرفة.' }, { german: 'Der Radiator ist entlüftet.', arabic: 'تم تفريغ الهواء منه.' }, { german: 'Der Radiator steht am Fenster.', arabic: 'موضوع عند النافذة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Ventilator', arabic: 'المروحة', sentences: [{ german: 'Der Ventilator sorgt für Luftzug.', arabic: 'المروحة توفر تيار هواء.' }, { german: 'Der Ventilator dreht sich leise.', arabic: 'تدور بهدوء.' }, { german: 'Der Ventilator steht im Büro.', arabic: 'موجودة في المكتب.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -or) — تقنية وهندسة', german: 'der Kompressor', arabic: 'الضاغط', sentences: [{ german: 'Der Kompressor baut Druck auf.', arabic: 'الضاغط يرفع الضغط.' }, { german: 'Der Kompressor arbeitet im Keller.', arabic: 'يعمل في القبو.' }, { german: 'Der Kompressor schaltet ab.', arabic: 'ينطفئ تلقائيًا.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Direktor', arabic: 'المدير العام', sentences: [{ german: 'Der Direktor eröffnet die Sitzung.', arabic: 'المدير يفتتح الجلسة.' }, { german: 'Der Direktor unterschreibt den Brief.', arabic: 'يوقع الرسالة.' }, { german: 'Der Direktor hat ein Büro.', arabic: 'لديه مكتب.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Professor', arabic: 'الأستاذ الجامعي', sentences: [{ german: 'Der Professor hält die Vorlesung.', arabic: 'الأستاذ يلقي المحاضرة.' }, { german: 'Der Professor betreut Abschlussarbeiten.', arabic: 'يشرف على رسائل التخرج.' }, { german: 'Der Professor forscht international.', arabic: 'يبحث دوليًا.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Moderator', arabic: 'مقدم البرنامج / المدير', sentences: [{ german: 'Der Moderator führt durch den Abend.', arabic: 'المقدم يدير الأمسية.' }, { german: 'Der Moderator stellt gezielte Fragen.', arabic: 'يطرح أسئلة مركزة.' }, { german: 'Der Moderator hält die Zeit ein.', arabic: 'يلتزم بالوقت.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Redakteur', arabic: 'المحرر (للمقارنة بدون -or)', sentences: [{ german: 'Der Lektor prüft das Manuskript.', arabic: 'المدقق يراجع المخطوطة.' }, { german: 'Der Text wirkt klar.', arabic: 'النص يبدو واضحًا.' }, { german: 'Der Druck beginnt bald.', arabic: 'الطباعة تبدأ قريبًا.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Kurator', arabic: 'أمين المعرض / القيّم', sentences: [{ german: 'Der Kurator wählt die Werke aus.', arabic: 'القيّم يختار الأعمال.' }, { german: 'Der Kurator plant die Ausstellung.', arabic: 'يخطط للمعرض.' }, { german: 'Der Kurator führt Gäste.', arabic: 'يصطحب الضيوف.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Auditor', arabic: 'المدقق', sentences: [{ german: 'Der Auditor prüft die Berichte.', arabic: 'المدقق يفحص التقارير.' }, { german: 'Der Auditor dokumentiert Befunde.', arabic: 'يوثق النتائج.' }, { german: 'Der Auditor arbeitet unabhängig.', arabic: 'يعمل باستقلالية.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Mentor', arabic: 'المرشد / الموجه', sentences: [{ german: 'Der Mentor gibt praktische Tipps.', arabic: 'المرشد يقدم نصائح عملية.' }, { german: 'Der Mentor begleitet den Einstieg.', arabic: 'يواكب البداية.' }, { german: 'Der Mentor hört zu.', arabic: 'يستمع باهتمام.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Sponsor', arabic: 'الراعي', sentences: [{ german: 'Der Sponsor unterstützt das Turnier.', arabic: 'الراعي يدعم البطولة.' }, { german: 'Der Sponsor erscheint auf dem Plakat.', arabic: 'يظهر على الملصق.' }, { german: 'Der Sponsor freut sich über Reichweite.', arabic: 'يسعد بالانتشار.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Gladiator', arabic: 'المصارع', sentences: [{ german: 'Der Gladiator kämpft in der Arena.', arabic: 'المصارع يقاتل في الحلبة.' }, { german: 'Der Gladiator trägt einen Schild.', arabic: 'يحمل درعًا.' }, { german: 'Der Gladiator ist bekannt aus der Antike.', arabic: 'معروف من العصور القديمة.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -or) — مناصب وأدوار', german: 'der Senator', arabic: 'عضو مجلس الشيوخ', sentences: [{ german: 'Der Senator stimmt über das Gesetz ab.', arabic: 'يصوّت على القانون.' }, { german: 'Der Senator spricht im Ausschuss.', arabic: 'يتحدث في اللجنة.' }, { german: 'Der Senator vertritt die Region.', arabic: 'يمثل الإقليم.' }] }
];

const pureOrWordsData = orWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('or')
);

function buildOrSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function OrWordsPage() {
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

  const renderColoredOrWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('or') && noun.length > 2;
      const stem = hasEnding ? noun.slice(0, -2) : noun;
      const ending = hasEnding ? noun.slice(-2) : '';

      return (
        <span>
          <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasEnding && (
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

      if (lowerCore.endsWith('or') && core.length > 2) {
        const stem = core.slice(0, -2);
        const ending = core.slice(-2);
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

  const filteredData = pureOrWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -or)</h1>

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
          const sentences = buildOrSentences(item);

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
                  <div className="german-word">{renderColoredOrWord(item.german)}</div>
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