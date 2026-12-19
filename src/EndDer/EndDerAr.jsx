import React, { useState } from 'react';

const arWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Kommissar', arabic: 'المفوض / المفتش', sentences: [{ german: 'Der Kommissar leitet die Ermittlung.', arabic: 'المفوض يدير التحقيق.' }, { german: 'Der Kommissar befragt Zeugen.', arabic: 'يستجوب الشهود.' }, { german: 'Der Kommissar prüft die Akte.', arabic: 'يفحص الملف.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Kalender', arabic: 'التقويم (للمقارنة بدون -ar)', sentences: [{ german: 'Der Termin steht im Plan.', arabic: 'الموعد مكتوب في الجدول.' }, { german: 'Der Monat beginnt bald.', arabic: 'الشهر يبدأ قريبًا.' }, { german: 'Der Tag ist voll.', arabic: 'اليوم مزدحم.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Seminar', arabic: 'الندوة (للمقارنة)', sentences: [{ german: 'Der Raum ist vorbereitet.', arabic: 'القاعة مجهزة.' }, { german: 'Der Vortrag startet.', arabic: 'المحاضرة تبدأ.' }, { german: 'Der Kurs läuft gut.', arabic: 'الدورة تسير جيدًا.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Star', arabic: 'النجم', sentences: [{ german: 'Der Star betritt die Bühne.', arabic: 'النجم يصعد المسرح.' }, { german: 'Der Applaus ist laut.', arabic: 'التصفيق مرتفع.' }, { german: 'Der Abend ist ausverkauft.', arabic: 'تذاكر الأمسية نفدت.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Basar', arabic: 'البازار / السوق', sentences: [{ german: 'Der Basar ist am Wochenende voll.', arabic: 'السوق مزدحم في العطلة.' }, { german: 'Der Händler bietet Gewürze an.', arabic: 'التاجر يعرض توابل.' }, { german: 'Der Duft ist stark.', arabic: 'الرائحة قوية.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Altar', arabic: 'المذبح', sentences: [{ german: 'Der Altar steht im Zentrum.', arabic: 'المذبح في المنتصف.' }, { german: 'Der Raum ist still.', arabic: 'المكان هادئ.' }, { german: 'Der Kerzenschein flackert.', arabic: 'ضوء الشموع يرتعش.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Nektar', arabic: 'الرحيق', sentences: [{ german: 'Der Nektar lockt Bienen an.', arabic: 'الرحيق يجذب النحل.' }, { german: 'Der Nektar ist süß.', arabic: 'الرحيق حلو.' }, { german: 'Der Sommer bringt Blüten.', arabic: 'الصيف يجلب الأزهار.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Radar', arabic: 'الرادار', sentences: [{ german: 'Der Radar erkennt Objekte.', arabic: 'الرادار يكتشف الأجسام.' }, { german: 'Der Radar arbeitet bei Nebel.', arabic: 'يعمل في الضباب.' }, { german: 'Der Schirm zeigt Signale.', arabic: 'الشاشة تعرض إشارات.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Komar', arabic: 'كومار (نادر)', sentences: [{ german: 'Der Begriff ist selten.', arabic: 'المصطلح نادر.' }, { german: 'Der Kontext ist historisch.', arabic: 'السياق تاريخي.' }, { german: 'Der Text erklärt mehr.', arabic: 'النص يوضح أكثر.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ar) — الأشهر واليومي', german: 'der Jaguar', arabic: 'اليغور', sentences: [{ german: 'Der Jaguar schleicht leise.', arabic: 'اليغور يتسلل بهدوء.' }, { german: 'Der Jaguar ist schnell.', arabic: 'اليغور سريع.' }, { german: 'Der Jaguar lebt im Wald.', arabic: 'يعيش في الغابة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Notar', arabic: 'الموثق القانوني', sentences: [{ german: 'Der Notar beglaubigt den Vertrag.', arabic: 'الموثق يصدق العقد.' }, { german: 'Der Notar liest die Urkunde vor.', arabic: 'يقرأ الوثيقة بصوت واضح.' }, { german: 'Der Termin ist im Büro.', arabic: 'الموعد في المكتب.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Husar', arabic: 'فارس خفيف (تاريخي)', sentences: [{ german: 'Der Husar reitet schnell.', arabic: 'الفارس يمتطي جواده بسرعة.' }, { german: 'Der Uniformstil ist alt.', arabic: 'الزي قديم.' }, { german: 'Der Bericht ist historisch.', arabic: 'التقرير تاريخي.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Cesar', arabic: 'قيصر (نادر)', sentences: [{ german: 'Der Name stammt aus der Antike.', arabic: 'الاسم يعود للعصور القديمة.' }, { german: 'Der Text erwähnt den Titel.', arabic: 'النص يذكر اللقب.' }, { german: 'Der Band liegt bereit.', arabic: 'المجلد جاهز.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Avatar', arabic: 'الصورة الرمزية / أفاتار', sentences: [{ german: 'Der Avatar zeigt ein Profilbild.', arabic: 'الأفاتار يعرض صورة حساب.' }, { german: 'Der Avatar ist schlicht.', arabic: 'الأفاتار بسيط.' }, { german: 'Der Nutzer ändert ihn.', arabic: 'المستخدم يغيره.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Tatar', arabic: 'التتري (تاريخي)', sentences: [{ german: 'Der Begriff taucht in Chroniken auf.', arabic: 'يظهر في الحوليات.' }, { german: 'Der Fokus ist geschichtlich.', arabic: 'التركيز تاريخي.' }, { german: 'Der Atlas zeigt die Region.', arabic: 'الأطلس يوضح المنطقة.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Samowar', arabic: 'السماور', sentences: [{ german: 'Der Samowar kocht Wasser.', arabic: 'السماور يغلي الماء.' }, { german: 'Der Tee zieht lange.', arabic: 'الشاي يختمر طويلًا.' }, { german: 'Der Tisch ist gedeckt.', arabic: 'المائدة جاهزة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Kaviar', arabic: 'الكافيار', sentences: [{ german: 'Der Kaviar gilt als Delikatesse.', arabic: 'يُعد الكافيار من الأطايب.' }, { german: 'Der Teller ist gekühlt.', arabic: 'الطبق مبرد.' }, { german: 'Der Preis ist hoch.', arabic: 'السعر مرتفع.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Denar', arabic: 'الدينار (عملة قديمة)', sentences: [{ german: 'Der Denar war eine römische Münze.', arabic: 'كان عملة رومانية.' }, { german: 'Der Fund liegt im Museum.', arabic: 'القطعة في المتحف.' }, { german: 'Der Katalog beschreibt sie.', arabic: 'الكتالوج يصفها.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Dinar', arabic: 'الدينار', sentences: [{ german: 'Der Dinar ist eine Währung.', arabic: 'الدينار عملة.' }, { german: 'Der Kurs schwankt leicht.', arabic: 'السعر يتقلب قليلًا.' }, { german: 'Der Wechsel klappt schnell.', arabic: 'التحويل سريع.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ar) — ألقاب ومهن ومصطلحات', german: 'der Dollar', arabic: 'الدولار (للمقارنة بدون -ar)', sentences: [{ german: 'Der Kurs wird angezeigt.', arabic: 'السعر معروض.' }, { german: 'Der Markt öffnet früh.', arabic: 'السوق يفتح مبكرًا.' }, { german: 'Der Bericht folgt.', arabic: 'التقرير لاحقًا.' }] }
];

const pureArWordsData = arWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('ar')
);

function buildArSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function ArWordsPage() {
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

  const renderColoredArWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ar') && noun.length > 2;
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

      if (lowerCore.endsWith('ar') && core.length > 2) {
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

  const filteredData = pureArWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ar)</h1>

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
          const sentences = buildArSentences(item);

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
                  <div className="german-word">{renderColoredArWord(item.german)}</div>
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