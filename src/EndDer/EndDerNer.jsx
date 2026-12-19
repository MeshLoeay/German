import React, { useState } from 'react';

const nerWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Redner', arabic: 'المتحدث / الخطيب', sentences: [{ german: 'Der Redner spricht ruhig.', arabic: 'المتحدث يتكلم بهدوء.' }, { german: 'Der Redner nutzt ein Mikrofon.', arabic: 'يستخدم ميكروفونًا.' }, { german: 'Der Saal hört aufmerksam zu.', arabic: 'القاعة تستمع بانتباه.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Schuldner', arabic: 'المدين', sentences: [{ german: 'Der Schuldner zahlt die Rate.', arabic: 'المدين يدفع القسط.' }, { german: 'Der Vertrag ist klar.', arabic: 'العقد واضح.' }, { german: 'Der Termin steht fest.', arabic: 'الموعد محدد.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Wagner', arabic: 'الواجنر (لقب/اسم تاريخي)', sentences: [{ german: 'Der Name ist bekannt.', arabic: 'الاسم معروف.' }, { german: 'Der Text erwähnt Musik.', arabic: 'النص يذكر الموسيقى.' }, { german: 'Der Band liegt vor.', arabic: 'المجلد متاح.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Partner', arabic: 'الشريك', sentences: [{ german: 'Der Partner hilft beim Projekt.', arabic: 'الشريك يساعد في المشروع.' }, { german: 'Der Vertrag ist unterschrieben.', arabic: 'العقد موقع.' }, { german: 'Der Kontakt läuft gut.', arabic: 'التواصل يسير جيدًا.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Ordner', arabic: 'الملف / المجلد', sentences: [{ german: 'Der Ordner liegt im Regal.', arabic: 'الملف على الرف.' }, { german: 'Der Ordner ist sortiert.', arabic: 'الملف مرتب.' }, { german: 'Der Deckel schließt gut.', arabic: 'الغلاف يغلق جيدًا.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Brenner', arabic: 'الموقد / الشعلة', sentences: [{ german: 'Der Brenner läuft stabil.', arabic: 'الموقد يعمل بثبات.' }, { german: 'Der Topf steht darauf.', arabic: 'القدر موضوع عليه.' }, { german: 'Der Raum ist warm.', arabic: 'الغرفة دافئة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Renner', arabic: 'المنتج الأكثر مبيعًا', sentences: [{ german: 'Der Renner ist schnell ausverkauft.', arabic: 'ينفد بسرعة.' }, { german: 'Der Preis ist fair.', arabic: 'السعر مناسب.' }, { german: 'Der Bestand wird aufgefüllt.', arabic: 'يتم تجديد المخزون.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Penner', arabic: 'المتشرد (عامي)', sentences: [{ german: 'Der Begriff ist umgangssprachlich.', arabic: 'المصطلح عامي.' }, { german: 'Der Kontext ist sozial.', arabic: 'السياق اجتماعي.' }, { german: 'Der Text erklärt mehr.', arabic: 'النص يوضح أكثر.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Diener', arabic: 'الخادم', sentences: [{ german: 'Der Diener bringt Wasser.', arabic: 'يحضر الماء.' }, { german: 'Der Saal ist ruhig.', arabic: 'القاعة هادئة.' }, { german: 'Der Tisch ist gedeckt.', arabic: 'المائدة جاهزة.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ner) — الأشهر واليومي', german: 'der Pförtner', arabic: 'حارس البوابة / الاستقبال', sentences: [{ german: 'Der Pförtner prüft Ausweise.', arabic: 'يفحص الهويات.' }, { german: 'Der Eingang ist gesichert.', arabic: 'المدخل مؤمّن.' }, { german: 'Der Dienst wechselt.', arabic: 'الوردية تتغير.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Gärtner', arabic: 'البستاني', sentences: [{ german: 'Der Gärtner schneidet Rosen.', arabic: 'البستاني يقلّم الورود.' }, { german: 'Der Garten blüht.', arabic: 'الحديقة مزهرة.' }, { german: 'Der Weg ist sauber.', arabic: 'الممر نظيف.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Kirchner', arabic: 'خادم الكنيسة (تاريخي)', sentences: [{ german: 'Der Begriff ist historisch.', arabic: 'المصطلح تاريخي.' }, { german: 'Der Hof ist alt.', arabic: 'الفناء قديم.' }, { german: 'Der Text erwähnt Glocken.', arabic: 'النص يذكر أجراسًا.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Werner', arabic: 'اسم علم مذكر', sentences: [{ german: 'Der Name ist im Norden üblich.', arabic: 'الاسم شائع في الشمال.' }, { german: 'Der Eintrag steht fest.', arabic: 'القيد مثبت.' }, { german: 'Der Termin ist notiert.', arabic: 'الموعد مسجل.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Turner', arabic: 'لاعب الجمباز', sentences: [{ german: 'Der Turner übt am Reck.', arabic: 'يتدرب على العقلة.' }, { german: 'Der Wettkampf beginnt.', arabic: 'المنافسة تبدأ.' }, { german: 'Der Applaus ist groß.', arabic: 'التصفيق كبير.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Lerner', arabic: 'المتعلّم', sentences: [{ german: 'Der Lerner übt täglich.', arabic: 'المتعلّم يتدرب يوميًا.' }, { german: 'Der Fortschritt ist sichtbar.', arabic: 'التقدم واضح.' }, { german: 'Der Wortschatz wächst.', arabic: 'المفردات تزيد.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Warner', arabic: 'المنذِر / المحذّر', sentences: [{ german: 'Der Warner weist auf Risiken hin.', arabic: 'ينبه إلى المخاطر.' }, { german: 'Der Bericht ist ernst.', arabic: 'التقرير جاد.' }, { german: 'Der Rat hilft.', arabic: 'النصيحة تساعد.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Ferner', arabic: 'جهاز قياس البعد (تقني)', sentences: [{ german: 'Der Sensor misst Distanzen.', arabic: 'المستشعر يقيس المسافات.' }, { german: 'Der Wert erscheint.', arabic: 'القيمة تظهر.' }, { german: 'Der Test läuft.', arabic: 'الاختبار مستمر.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Lehner', arabic: 'إدخال نادر للمقارنة', sentences: [{ german: 'Der Begriff ist selten.', arabic: 'المصطلح نادر.' }, { german: 'Der Kontext zählt.', arabic: 'السياق مهم.' }, { german: 'Der Code bleibt sauber.', arabic: 'الكود نظيف.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Führer', arabic: 'المرشد (للمقارنة تم استبعاده)', sentences: [{ german: 'Der Rundgang startet.', arabic: 'الجولة تبدأ.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ner) — مهن وأدوات ومصطلحات', german: 'der Steiner', arabic: 'حجّار / لقب', sentences: [{ german: 'Der Name taucht im Archiv auf.', arabic: 'يظهر في الأرشيف.' }, { german: 'Der Band ist alt.', arabic: 'المجلد قديم.' }, { german: 'Der Eintrag passt.', arabic: 'الإدخال مناسب.' }] }
];

const pureNerWordsData = nerWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('ner')
);

function buildNerSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function NerWordsPage() {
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

  const renderColoredNerWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ner') && noun.length > 3;
      const stem = hasEnding ? noun.slice(0, -3) : noun;
      const ending = hasEnding ? noun.slice(-3) : '';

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

      if (lowerCore.endsWith('ner') && core.length > 3) {
        const stem = core.slice(0, -3);
        const ending = core.slice(-3);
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

  const filteredData = pureNerWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ner)</h1>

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
          const sentences = buildNerSentences(item);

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
                  <div className="german-word">{renderColoredNerWord(item.german)}</div>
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