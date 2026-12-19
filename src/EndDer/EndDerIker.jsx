import React, { useState } from 'react';

const ikerWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Politiker', arabic: 'السياسي', sentences: [{ german: 'Der Politiker hält eine Rede.', arabic: 'السياسي يلقي خطابًا.' }, { german: 'Der Politiker diskutiert im Parlament.', arabic: 'يناقش في البرلمان.' }, { german: 'Der Politiker erklärt das Programm.', arabic: 'يشرح البرنامج.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Techniker', arabic: 'الفني / التقني', sentences: [{ german: 'Der Techniker prüft die Anlage.', arabic: 'الفني يفحص المنظومة.' }, { german: 'Der Techniker behebt den Fehler.', arabic: 'يصلح العطل.' }, { german: 'Der Techniker kommt am Vormittag.', arabic: 'يأتي في الصباح.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Mechaniker', arabic: 'الميكانيكي', sentences: [{ german: 'Der Mechaniker repariert den Wagen.', arabic: 'الميكانيكي يصلح السيارة.' }, { german: 'Der Mechaniker wechselt das Öl.', arabic: 'يغير الزيت.' }, { german: 'Der Mechaniker macht eine Probefahrt.', arabic: 'يجري تجربة قيادة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Elektriker', arabic: 'الكهربائي', sentences: [{ german: 'Der Elektriker installiert die Lampe.', arabic: 'الكهربائي يركب المصباح.' }, { german: 'Der Elektriker prüft die Leitungen.', arabic: 'يفحص الأسلاك.' }, { german: 'Der Elektriker schaltet den Strom ab.', arabic: 'يفصل التيار.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Mathematiker', arabic: 'عالم الرياضيات', sentences: [{ german: 'Der Mathematiker beweist den Satz.', arabic: 'يثبت النظرية.' }, { german: 'Der Mathematiker löst Gleichungen.', arabic: 'يحل المعادلات.' }, { german: 'Der Mathematiker arbeitet mit Modellen.', arabic: 'يعمل بالنماذج.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Physiker', arabic: 'الفيزيائي', sentences: [{ german: 'Der Physiker misst die Energie.', arabic: 'الفيزيائي يقيس الطاقة.' }, { german: 'Der Physiker plant das Experiment.', arabic: 'يخطط للتجربة.' }, { german: 'Der Physiker wertet Daten aus.', arabic: 'يحلل البيانات.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Chemiker', arabic: 'الكيميائي', sentences: [{ german: 'Der Chemiker analysiert die Probe.', arabic: 'يحلل العينة.' }, { german: 'Der Chemiker arbeitet im Labor.', arabic: 'يعمل في المختبر.' }, { german: 'Der Chemiker trägt Schutzkleidung.', arabic: 'يرتدي ملابس واقية.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Musiker', arabic: 'الموسيقي (للمقارنة بدون -iker)', sentences: [{ german: 'Der Musiker stimmt das Instrument.', arabic: 'يضبط الآلة.' }, { german: 'Der Probeplan steht.', arabic: 'جدول البروفة جاهز.' }, { german: 'Der Saal öffnet früh.', arabic: 'القاعة تفتح مبكرًا.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Historiker', arabic: 'المؤرخ', sentences: [{ german: 'Der Historiker untersucht Quellen.', arabic: 'المؤرخ يفحص المصادر.' }, { german: 'Der Historiker schreibt ein Buch.', arabic: 'يكتب كتابًا.' }, { german: 'Der Historiker vergleicht Epochen.', arabic: 'يقارن العصور.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -iker) — الأشهر واليومي', german: 'der Kritiker', arabic: 'الناقد', sentences: [{ german: 'Der Kritiker bewertet das Stück.', arabic: 'الناقد يقيّم العمل.' }, { german: 'Der Kritiker nennt Argumente.', arabic: 'يذكر حججًا.' }, { german: 'Der Text erscheint morgen.', arabic: 'يُنشر النص غدًا.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Informatiker', arabic: 'متخصص المعلوماتية / المبرمج', sentences: [{ german: 'Der Informatiker entwickelt Software.', arabic: 'يطور برمجيات.' }, { german: 'Der Informatiker sichert Netzwerke.', arabic: 'يؤمن الشبكات.' }, { german: 'Der Informatiker testet den Code.', arabic: 'يختبر الكود.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Robotiker', arabic: 'مهندس الروبوتات', sentences: [{ german: 'Der Robotiker programmiert den Arm.', arabic: 'يبرمج الذراع الآلية.' }, { german: 'Der Robotiker kalibriert Sensoren.', arabic: 'يعاير المستشعرات.' }, { german: 'Der Test läuft im Werk.', arabic: 'الاختبار في المصنع.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Akustiker', arabic: 'أخصائي الصوتيات', sentences: [{ german: 'Der Akustiker misst den Schall.', arabic: 'يقيس الصوت.' }, { german: 'Der Saal bekommt Dämmung.', arabic: 'القاعة تحصل على عزل.' }, { german: 'Der Klang ist ausgewogen.', arabic: 'الصوت متوازن.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Optiker', arabic: 'أخصائي البصريات', sentences: [{ german: 'Der Optiker misst die Sehstärke.', arabic: 'يقيس قوة النظر.' }, { german: 'Der Optiker passt die Brille an.', arabic: 'يضبط النظارة.' }, { german: 'Der Laden ist gut besucht.', arabic: 'المحل يشهد إقبالًا.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Statistiker', arabic: 'الإحصائي', sentences: [{ german: 'Der Statistiker prüft Umfragen.', arabic: 'يفحص الاستطلاعات.' }, { german: 'Der Statistiker erstellt Tabellen.', arabic: 'ينشئ جداول.' }, { german: 'Der Bericht ist sachlich.', arabic: 'التقرير موضوعي.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Klimatiker', arabic: 'عالم المناخ', sentences: [{ german: 'Der Klimatiker beobachtet Trends.', arabic: 'يراقب الاتجاهات.' }, { german: 'Der Klimatiker nutzt Satelliten.', arabic: 'يستخدم الأقمار الصناعية.' }, { german: 'Der Vortrag dauert eine Stunde.', arabic: 'المحاضرة ساعة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Biometriker', arabic: 'أخصائي القياسات الحيوية', sentences: [{ german: 'Der Biometriker testet Muster.', arabic: 'يختبر الأنماط.' }, { german: 'Der Sensor erkennt Merkmale.', arabic: 'المستشعر يتعرف على السمات.' }, { german: 'Der Schutz bleibt hoch.', arabic: 'الحماية مرتفعة.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Logistiker', arabic: 'أخصائي اللوجستيات', sentences: [{ german: 'Der Logistiker plant Routen.', arabic: 'يخطط المسارات.' }, { german: 'Der Logistiker steuert das Lager.', arabic: 'يدير المستودع.' }, { german: 'Der Versand klappt pünktlich.', arabic: 'الشحن يتم في الموعد.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Diagnostiker', arabic: 'المشخّص', sentences: [{ german: 'Der Diagnostiker sucht die Ursache.', arabic: 'يبحث عن السبب.' }, { german: 'Der Befund ist eindeutig.', arabic: 'النتيجة واضحة.' }, { german: 'Der Plan folgt danach.', arabic: 'تأتي الخطة بعدها.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -iker) — علوم وتكنولوجيا', german: 'der Analytiker', arabic: 'المحلل', sentences: [{ german: 'Der Analytiker wertet Zahlen aus.', arabic: 'يحلل الأرقام.' }, { german: 'Der Analytiker erkennt Muster.', arabic: 'يكتشف الأنماط.' }, { german: 'Der Bericht hilft dem Team.', arabic: 'التقرير يساعد الفريق.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Ökonomiker', arabic: 'مصطلح اقتصادي نادر', sentences: [{ german: 'Der Begriff taucht selten auf.', arabic: 'المصطلح يظهر نادرًا.' }, { german: 'Der Fokus liegt auf Märkten.', arabic: 'التركيز على الأسواق.' }, { german: 'Der Text erklärt den Kontext.', arabic: 'النص يوضح السياق.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Rhetoriker', arabic: 'الخطيب / البلاغي', sentences: [{ german: 'Der Rhetoriker spricht frei.', arabic: 'يتحدث بطلاقة.' }, { german: 'Der Rhetoriker nutzt Bilder.', arabic: 'يستخدم صورًا بلاغية.' }, { german: 'Der Applaus ist stark.', arabic: 'التصفيق قوي.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Polemiker', arabic: 'الجدلي الحاد', sentences: [{ german: 'Der Polemiker spitzt Punkte zu.', arabic: 'يحدّد النقاط بحدة.' }, { german: 'Der Ton bleibt scharf.', arabic: 'النبرة تبقى حادة.' }, { german: 'Der Beitrag polarisiert.', arabic: 'المقال يثير استقطابًا.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Satiriker', arabic: 'الكاتب الساخر', sentences: [{ german: 'Der Satiriker nutzt Ironie.', arabic: 'يستخدم السخرية.' }, { german: 'Der Satiriker kritisiert Missstände.', arabic: 'ينتقد السلبيات.' }, { german: 'Der Text trifft ins Schwarze.', arabic: 'النص يصيب الهدف.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Zyniker', arabic: 'الساخر المتشائم', sentences: [{ german: 'Der Zyniker zweifelt an Motiven.', arabic: 'يشك في الدوافع.' }, { german: 'Der Zyniker klingt hart.', arabic: 'يبدو قاسيًا.' }, { german: 'Der Rat fehlt oft.', arabic: 'النصيحة تغيب غالبًا.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Fanatiker', arabic: 'المتعصب', sentences: [{ german: 'Der Fanatiker lehnt Zweifel ab.', arabic: 'يرفض التشكيك.' }, { german: 'Der Ton ist extrem.', arabic: 'النبرة متطرفة.' }, { german: 'Der Kreis ist eng.', arabic: 'الدائرة ضيقة.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Skeptiker', arabic: 'المتشكك', sentences: [{ german: 'Der Skeptiker verlangt Beweise.', arabic: 'يطالب بالأدلة.' }, { german: 'Der Skeptiker prüft Quellen.', arabic: 'يفحص المصادر.' }, { german: 'Der Skeptiker bleibt ruhig.', arabic: 'يبقى هادئًا.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Romantiker', arabic: 'الرومانسي', sentences: [{ german: 'Der Romantiker liebt alte Orte.', arabic: 'يحب الأماكن القديمة.' }, { german: 'Der Romantiker schreibt Gedichte.', arabic: 'يكتب قصائد.' }, { german: 'Der Abend ist still.', arabic: 'المساء هادئ.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Realistiker', arabic: 'غير مستخدم (للمقارنة)', sentences: [{ german: 'Der Begriff ist unüblich.', arabic: 'المصطلح غير شائع.' }, { german: 'Der Fokus liegt auf Fakten.', arabic: 'التركيز على الحقائق.' }, { german: 'Der Satz bleibt kurz.', arabic: 'الجملة قصيرة.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -iker) — اقتصاد ومجتمع وفكر', german: 'der Methodiker', arabic: 'المنهجي', sentences: [{ german: 'Der Methodiker arbeitet Schritt für Schritt.', arabic: 'يعمل خطوة بخطوة.' }, { german: 'Der Methodiker dokumentiert alles.', arabic: 'يوثق كل شيء.' }, { german: 'Der Plan ist klar.', arabic: 'الخطة واضحة.' }] }
];

const pureIkerWordsData = ikerWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('iker')
);

function buildIkerSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function IkerWordsPage() {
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

  const renderColoredIkerWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('iker') && noun.length > 4;
      const stem = hasEnding ? noun.slice(0, -4) : noun;
      const ending = hasEnding ? noun.slice(-4) : '';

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

      if (lowerCore.endsWith('iker') && core.length > 4) {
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

  const filteredData = pureIkerWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -iker)</h1>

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
          const sentences = buildIkerSentences(item);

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
                  <div className="german-word">{renderColoredIkerWord(item.german)}</div>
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