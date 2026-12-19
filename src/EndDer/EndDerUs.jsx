import React, { useState } from 'react';

const usWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Zirkus', arabic: 'السيرك', sentences: [{ german: 'Der Zirkus kommt in die Stadt.', arabic: 'السيرك قادم إلى المدينة.' }, { german: 'Der Zirkus hat ein großes Zelt.', arabic: 'للسيرك خيمة كبيرة.' }, { german: 'Der Zirkus beginnt am Abend.', arabic: 'العرض يبدأ في المساء.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Globus', arabic: 'الكرة الأرضية', sentences: [{ german: 'Der Globus steht auf dem Regal.', arabic: 'الكرة الأرضية على الرف.' }, { german: 'Der Globus zeigt Kontinente.', arabic: 'تُظهر القارات.' }, { german: 'Der Globus dreht sich leicht.', arabic: 'تدور بخفة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Status', arabic: 'الحالة / الوضع', sentences: [{ german: 'Der Status ist aktuell.', arabic: 'الحالة محدثة.' }, { german: 'Der Status wird geprüft.', arabic: 'يتم فحص الحالة.' }, { german: 'Der Status ändert sich.', arabic: 'الحالة تتغير.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Modus', arabic: 'الوضع / النمط', sentences: [{ german: 'Der Modus ist aktiviert.', arabic: 'الوضع مفعّل.' }, { german: 'Der Modus spart Energie.', arabic: 'النمط يوفر الطاقة.' }, { german: 'Der Modus passt gut.', arabic: 'النمط مناسب جدًا.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Rhythmus', arabic: 'الإيقاع', sentences: [{ german: 'Der Rhythmus ist klar.', arabic: 'الإيقاع واضح.' }, { german: 'Der Rhythmus hilft beim Lernen.', arabic: 'الإيقاع يساعد في التعلم.' }, { german: 'Der Rhythmus bleibt gleich.', arabic: 'الإيقاع يبقى ثابتًا.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Zyklus', arabic: 'الدورة', sentences: [{ german: 'Der Zyklus dauert einen Monat.', arabic: 'الدورة تستغرق شهرًا.' }, { german: 'Der Zyklus wiederholt sich.', arabic: 'الدورة تتكرر.' }, { german: 'Der Zyklus ist stabil.', arabic: 'الدورة مستقرة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Virus', arabic: 'الفيروس', sentences: [{ german: 'Der Virus verbreitet sich schnell.', arabic: 'الفيروس ينتشر بسرعة.' }, { german: 'Der Virus wird untersucht.', arabic: 'يتم فحص الفيروس.' }, { german: 'Der Schutz bleibt wichtig.', arabic: 'الوقاية تبقى مهمة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Fokus', arabic: 'التركيز', sentences: [{ german: 'Der Fokus liegt auf Praxis.', arabic: 'التركيز على التطبيق.' }, { german: 'Der Fokus bleibt scharf.', arabic: 'التركيز يبقى حادًا.' }, { german: 'Der Fokus hilft enorm.', arabic: 'التركيز يساعد كثيرًا.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Bonus', arabic: 'المكافأة / العلاوة', sentences: [{ german: 'Der Bonus kommt zum Gehalt.', arabic: 'العلاوة تُضاف للراتب.' }, { german: 'Der Bonus ist fair.', arabic: 'المكافأة عادلة.' }, { german: 'Der Bonus motiviert.', arabic: 'العلاوة تحفز.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -us) — الأشهر واليومي', german: 'der Kaktus', arabic: 'الصبار', sentences: [{ german: 'Der Kaktus braucht wenig Wasser.', arabic: 'الصبار يحتاج ماءً قليلًا.' }, { german: 'Der Kaktus steht am Fenster.', arabic: 'الصبار عند النافذة.' }, { german: 'Der Kaktus wächst langsam.', arabic: 'ينمو ببطء.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Radius', arabic: 'نصف القطر', sentences: [{ german: 'Der Radius beträgt fünf Zentimeter.', arabic: 'نصف القطر خمسة سنتيمترات.' }, { german: 'Der Radius ist gegeben.', arabic: 'نصف القطر معطى.' }, { german: 'Der Kreis ist sauber.', arabic: 'الدائرة مضبوطة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Kursus', arabic: 'الدورة الدراسية (قديمة/رسمية)', sentences: [{ german: 'Der Kursus beginnt im Herbst.', arabic: 'الدورة تبدأ في الخريف.' }, { german: 'Der Plan ist klar.', arabic: 'الخطة واضحة.' }, { german: 'Der Raum steht bereit.', arabic: 'القاعة جاهزة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Index', arabic: 'الفهرس (للمقارنة بدون -us)', sentences: [{ german: 'Der Index hilft beim Suchen.', arabic: 'الفهرس يساعد في البحث.' }, { german: 'Der Wert steigt.', arabic: 'المؤشر يرتفع.' }, { german: 'Der Bericht ist aktuell.', arabic: 'التقرير محدث.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Apparat', arabic: 'الجهاز (للمقارنة بدون -us)', sentences: [{ german: 'Der Apparat läuft ruhig.', arabic: 'الجهاز يعمل بهدوء.' }, { german: 'Der Stecker sitzt fest.', arabic: 'القابس ثابت.' }, { german: 'Der Test ist fertig.', arabic: 'الاختبار انتهى.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Nexus', arabic: 'الرابط / الصلة', sentences: [{ german: 'Der Nexus ist deutlich.', arabic: 'الرابط واضح.' }, { german: 'Der Text erklärt die Verbindung.', arabic: 'النص يوضح الصلة.' }, { german: 'Der Kontext hilft.', arabic: 'السياق يساعد.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Konsensus', arabic: 'الإجماع / التوافق', sentences: [{ german: 'Der Konsensus ist erreicht.', arabic: 'تم الوصول إلى توافق.' }, { german: 'Der Entwurf passt.', arabic: 'المسودة مناسبة.' }, { german: 'Der Termin steht.', arabic: 'الموعد مؤكد.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Impetus', arabic: 'الدافع / الزخم', sentences: [{ german: 'Der Impetus kommt vom Team.', arabic: 'الدافع يأتي من الفريق.' }, { german: 'Der Start gelingt.', arabic: 'البداية ناجحة.' }, { german: 'Der Schwung bleibt.', arabic: 'الزخم مستمر.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Turnus', arabic: 'المناوبة / الدور', sentences: [{ german: 'Der Turnus wechselt wöchentlich.', arabic: 'المناوبة تتغير أسبوعيًا.' }, { german: 'Der Plan hängt aus.', arabic: 'الجدول معلق.' }, { german: 'Der Dienst beginnt.', arabic: 'الوردية تبدأ.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Sinus', arabic: 'الجيب (رياضيات)', sentences: [{ german: 'Der Sinus ist eine Funktion.', arabic: 'الجيب دالة رياضية.' }, { german: 'Der Graph ist glatt.', arabic: 'المنحنى ناعم.' }, { german: 'Der Wert schwankt.', arabic: 'القيمة تتذبذب.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -us) — علم وتنظيم ومصطلحات', german: 'der Kosinus', arabic: 'جيب التمام (رياضيات)', sentences: [{ german: 'Der Kosinus steht in der Tabelle.', arabic: 'جيب التمام في الجدول.' }, { german: 'Der Winkel ist bekannt.', arabic: 'الزاوية معروفة.' }, { german: 'Der Rechenweg ist kurz.', arabic: 'خطوات الحل قصيرة.' }] }
];

const pureUsWordsData = usWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('us')
);

function buildUsSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function UsWordsPage() {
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

  const renderColoredUsWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('us') && noun.length > 2;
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

      if (lowerCore.endsWith('us') && core.length > 2) {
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

  const filteredData = pureUsWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -us)</h1>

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
          const sentences = buildUsSentences(item);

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
                  <div className="german-word">{renderColoredUsWord(item.german)}</div>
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