import React, { useState, useEffect, useRef } from 'react';

const essenTrinkenData = [
  // 1. المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'das Brot',
    pluralWord: 'die Brote',
    arabic: 'الخبز',
    sentences: [
      { german: 'Ich esse gern Brot.', arabic: 'أحب أن أكل الخبز.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'das Brötchen',
    pluralWord: 'die Brötchen',
    arabic: 'الخبز الصغير',
    sentences: [
      { german: 'Ich möchte ein Brötchen.', arabic: 'أريد خبزًا صغيرًا.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'die Milch',
    pluralWord: '',
    arabic: 'الحليب',
    sentences: [
      { german: 'Ich trinke jeden Morgen Milch.', arabic: 'أشرب الحليب كل صباح.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'das Wasser',
    pluralWord: '',
    arabic: 'الماء',
    sentences: [
      { german: 'Ich trinke viel Wasser.', arabic: 'أشرب الكثير من الماء.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'der Kaffee',
    pluralWord: '',
    arabic: 'القهوة',
    sentences: [
      { german: 'Ich trinke gern Kaffee.', arabic: 'أحب شرب القهوة.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'der Tee',
    pluralWord: 'die Tees',
    arabic: 'الشاي',
    sentences: [
      { german: 'Möchtest du einen Tee?', arabic: 'هل تريد شايًا؟' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'der Saft',
    pluralWord: 'die Säfte',
    arabic: 'العصير',
    sentences: [
      { german: 'Der Saft ist kalt.', arabic: 'العصير بارد.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'das Ei',
    pluralWord: 'die Eier',
    arabic: 'البيضة',
    sentences: [
      { german: 'Ich esse ein Ei zum Frühstück.', arabic: 'أكل بيضة على الإفطار.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'der Käse',
    pluralWord: '',
    arabic: 'الجبن',
    sentences: [
      { german: 'Der Käse schmeckt gut.', arabic: 'الجبن طعمه لذيذ.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'المخبوزات والمشروبات ومنتجات الألبان — Brot, Getränke & Milchprodukte',
    german: 'die Butter',
    pluralWord: '',
    arabic: 'الزبدة',
    sentences: [
      { german: 'Die Butter ist im Kühlschrank.', arabic: 'الزبدة في الثلاجة.' }
    ]
  },

  // 2. اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst, Gemüse & Zutaten
  {
    id: 11,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'das Fleisch',
    pluralWord: '',
    arabic: 'اللحم',
    sentences: [
      { german: 'Ich esse kein Fleisch.', arabic: 'أنا لا أكل اللحوم.' }
    ]
  },
  {
    id: 12,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'der Fisch',
    pluralWord: 'die Fische',
    arabic: 'السمك',
    sentences: [
      { german: 'Der Fisch ist frisch.', arabic: 'السمك طازج.' }
    ]
  },
  {
    id: 13,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'das Gemüse',
    pluralWord: '',
    arabic: 'الخضروات',
    sentences: [
      { german: 'Ich esse gern Gemüse.', arabic: 'أحب أكل الخضروات.' }
    ]
  },
  {
    id: 14,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'das Obst',
    pluralWord: '',
    arabic: 'الفاكهة',
    sentences: [
      { german: 'Obst ist gesund.', arabic: 'الفاكهة صحية.' }
    ]
  },
  {
    id: 15,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'der Apfel',
    pluralWord: 'die Äpfel',
    arabic: 'التفاحة',
    sentences: [
      { german: 'Der Apfel ist rot.', arabic: 'التفاحة حمراء.' }
    ]
  },
  {
    id: 16,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'die Banane',
    pluralWord: 'die Bananen',
    arabic: 'الموزة',
    sentences: [
      { german: 'Die Banane ist gelb.', arabic: 'الموزة صفراء.' }
    ]
  },
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'die Kartoffel',
    pluralWord: 'die Kartoffeln',
    arabic: 'البطاطس',
    sentences: [
      { german: 'Die Kartoffeln sind lecker.', arabic: 'البطاطس لذيذة.' }
    ]
  },
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'der Reis',
    pluralWord: '',
    arabic: 'الأرز',
    sentences: [
      { german: 'Ich esse gern Reis.', arabic: 'أحب أكل الأرز.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'die Suppe',
    pluralWord: 'die Suppen',
    arabic: 'الحساء / الشوربة',
    sentences: [
      { german: 'Die Suppe ist heiß.', arabic: 'الشوربة ساخنة.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'اللحوم والخضروات والفاكهة والمكونات — Fleisch, Obst & Gemüse',
    german: 'der Zucker',
    pluralWord: '',
    arabic: 'السكر',
    sentences: [
      { german: 'Ich nehme keinen Zucker.', arabic: 'لا أستخدم السكر.' }
    ]
  }
];

function SentenceRow({ sentence, speakGerman, renderColoredSentence }) {
  const rowRef = useRef(null);
  const arabicRef = useRef(null);
  const germanRef = useRef(null);
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const rowEl = rowRef.current;
    const arabicEl = arabicRef.current;
    const germanEl = germanRef.current;
    if (!rowEl || !arabicEl || !germanEl) return;

    const checkWrap = () => {
      const arabicHeight = arabicEl.offsetHeight;
      const germanHeight = germanEl.offsetHeight;
      const rowWidth = rowEl.clientWidth;
      const arabicWidth = arabicEl.scrollWidth;
      const germanWidth = germanEl.scrollWidth;

      const isWrapped =
        arabicHeight > 36 ||
        germanHeight > 36 ||
        arabicWidth + germanWidth + 34 > rowWidth;

      setStacked(isWrapped);
    };

    checkWrap();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(checkWrap);
      observer.observe(rowEl);
      observer.observe(arabicEl);
      observer.observe(germanEl);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', checkWrap);
    return () => window.removeEventListener('resize', checkWrap);
  }, [sentence.arabic, sentence.german]);

  return (
    <div
      ref={rowRef}
      className={`sentence-row ${stacked ? 'is-stacked' : ''}`}
      onClick={() => speakGerman(sentence.german)}
    >
      <div ref={arabicRef} className="sentence-arabic">
        {sentence.arabic}
      </div>
      <div ref={germanRef} className="sentence-german">
        {renderColoredSentence(sentence.german)}
      </div>
    </div>
  );
}

export default function EssenUndTrinkenLektion05Page() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      const cleanText = text
        .replace(/[|/–—]+/g, ', ')
        .replace(/[()]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakCardContent = (item) => {
    const parts = [item.german];
    if (item.pluralWord) parts.push(item.pluralWord);
    speakGerman(parts.join(', '));
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    const article = parts[0]?.toLowerCase();
    const colorMap = {
      der: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    if (colorMap[article]) {
      return (
        <span>
          <span style={{ color: colorMap[article], fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          {parts.slice(1).join(' ')}
        </span>
      );
    }
    return <span style={{ fontWeight: 'bold' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    return sentenceStr.split(' ').map((word, idx) => {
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

  const filteredData = essenTrinkenData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.pluralWord && item.pluralWord.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.sentences &&
        item.sentences.some(
          (s) =>
            s.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.arabic.includes(searchTerm)
        ))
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
          gap: 10px;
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
        .plural-row {
          width: 100%;
          margin-top: 8px;
          padding: 8px 14px;
          border-radius: 30px 6px;
          border: 1px dashed rgba(249, 115, 22, 0.65);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
        }
        .plural-label {
          font-size: 0.85rem;
          font-weight: 800;
          color: #f97316;
        }
        .plural-value {
          direction: ltr;
          text-align: left;
          font-size: 0.9rem;
          font-weight: 800;
          color: #f97316;
        }
        .sentences-box {
          width: 100%;
          margin-top: 12px;
          margin-bottom: 10px;
          padding-top: 10px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .sentence-row {
          width: 100%;
          padding: 10px 14px;
          border-radius: 30px 6px;
          border: 1px solid rgba(0, 191, 255, 0.45);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-sizing: border-box;
        }
        .sentence-row.is-stacked {
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.92rem;
          font-weight: 800;
          line-height: 1.5;
          flex-shrink: 0;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.92rem;
          font-weight: 700;
          line-height: 1.5;
          word-break: break-word;
          overflow-wrap: anywhere;
          flex: 1;
        }
        .sentence-row.is-stacked .sentence-arabic {
          width: 100%;
          text-align: right;
        }
        .sentence-row.is-stacked .sentence-german {
          width: 100%;
          text-align: left;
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
      `}
      </style>

      <h1 className="page-title">A1 الطعام والشراب — Lektion 05 (1 - 20)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن طعام أو مشروب أو جملة..."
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
          const sentences = item.sentences || [];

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
                onClick={() => speakCardContent(item)}
              >
                <div className="item-number">{item.id}</div>

                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">
                    {renderColoredGermanWord(item.german)}
                  </div>
                </div>

                {item.pluralWord && (
                  <div
                    className="plural-row"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakGerman(item.pluralWord);
                    }}
                  >
                    <span className="plural-label">الجمع</span>
                    <span className="plural-value">{item.pluralWord}</span>
                  </div>
                )}

                {isOpen && sentences.length > 0 && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <SentenceRow
                        key={idx}
                        sentence={s}
                        speakGerman={speakGerman}
                        renderColoredSentence={renderColoredSentence}
                      />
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