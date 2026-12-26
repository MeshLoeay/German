import React, { useState, useEffect, useRef } from 'react';

const oilsSaucesAndVinegarData = [
  // الزيوت — Öle
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'الزيوت — Öle',
    german: 'das Öl',
    pluralWord: 'die Öle',
    arabic: 'الزيت',
    sentences: [
      { german: 'Ich erhitze etwas Öl in der Pfanne.', arabic: 'أسخّن قليلًا من الزيت في المقلاة.' },
      { german: 'Öl und Wasser mischen sich nicht.', arabic: 'الزيت والماء لا يختلطان.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'الزيوت — Öle',
    german: 'das Olivenöl',
    pluralWord: 'die Olivenöle',
    arabic: 'زيت الزيتون',
    sentences: [
      { german: 'Olivenöl passt perfekt zum Salat.', arabic: 'زيت الزيتون يليق تمامًا مع السلطة.' },
      { german: 'Wir benutzen kaltgepresstes Olivenöl.', arabic: 'نستخدم زيت زيتون معصورًا على البارد.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'الزيوت — Öle',
    german: 'das Sonnenblumenöl',
    pluralWord: '',
    arabic: 'زيت عباد الشمس',
    sentences: [
      { german: 'Sonnenblumenöl eignet sich gut zum Braten.', arabic: 'زيت عباد الشمس مناسب جدًا للقلي.' },
      { german: 'Sie kauft eine Flasche Sonnenblumenöl.', arabic: 'هي تشتري زجاجة زيت عباد الشمس.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'الزيوت — Öle',
    german: 'das Rapsöl',
    pluralWord: '',
    arabic: 'زيت الكانولا / اللفت',
    sentences: [
      { german: 'Rapsöl ist mild und vielseitig.', arabic: 'زيت الكانولا خفيف ومتعدد الاستخدام.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'الزيوت — Öle',
    german: 'das Sesamöl',
    pluralWord: '',
    arabic: 'زيت السمسم',
    sentences: [
      { german: 'Sesamöl gibt dem Gericht ein nussiges Aroma.', arabic: 'زيت السمسم يعطي الطبق نكهة شبيهة بالمكسرات.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'الزيوت — Öle',
    german: 'das Kokosöl',
    pluralWord: '',
    arabic: 'زيت جوز الهند',
    sentences: [
      { german: 'Kokosöl wird beim Backen gern genutzt.', arabic: 'يُستخدم زيت جوز الهند كثيرًا في الخبز.' }
    ]
  },

  // الخل — Essig
  {
    id: 7,
    categoryNum: 2,
    categoryTitle: 'الخل — Essig',
    german: 'der Essig',
    pluralWord: 'die Essige',
    arabic: 'الخل',
    sentences: [
      { german: 'Ein Schuss Essig macht den Salat frisch.', arabic: 'رشة خل تجعل السلطة منعشة.' },
      { german: 'Der Essig steht neben dem Öl.', arabic: 'الخل موجود بجانب الزيت.' }
    ]
  },
  {
    id: 8,
    categoryNum: 2,
    categoryTitle: 'الخل — Essig',
    german: 'der Apfelessig',
    pluralWord: '',
    arabic: 'خل التفاح',
    sentences: [
      { german: 'Apfelessig schmeckt mild und fruchtig.', arabic: 'خل التفاح طعمه خفيف وفاكهي.' }
    ]
  },
  {
    id: 9,
    categoryNum: 2,
    categoryTitle: 'الخل — Essig',
    german: 'der Balsamicoessig / die Balsamico-Creme',
    pluralWord: '',
    arabic: 'خل البلسميك',
    sentences: [
      { german: 'Balsamicoessig ist leicht süßlich und dunkel.', arabic: 'خل البلسميك مائل للحلاوة ولونه داكن.' }
    ]
  },

  // الصلصات والتتبيلات — Soßen & Dips
  {
    id: 10,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'die Soße',
    pluralWord: 'die Soßen',
    arabic: 'الصلصة',
    sentences: [
      { german: 'Die Soße passt gut zu Fleisch und Reis.', arabic: 'الصلصة تليق جيدًا مع اللحم والأرز.' },
      { german: 'Ich mache heute eine frische Soße.', arabic: 'أحضّر اليوم صلصة طازجة.' }
    ]
  },
  {
    id: 11,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'die Sojasoße',
    pluralWord: 'die Sojasoßen',
    arabic: 'صلصة الصويا',
    sentences: [
      { german: 'Ich würze das Gemüse mit Sojasoße.', arabic: 'أتبل الخضار بصلصة الصويا.' },
      { german: 'Sojasoße ist ziemlich salzig.', arabic: 'صلصة الصويا مالحة إلى حد ما.' }
    ]
  },
  {
    id: 12,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'der Senf',
    pluralWord: 'die Senfe',
    arabic: 'الخردل',
    sentences: [
      { german: 'Senf schmeckt scharf zur Bratwurst.', arabic: 'الخردل طعمه حار مع النقانق المشوية.' },
      { german: 'Möchtest du etwas Senf auf das Brot?', arabic: 'هل تريد قليلًا من الخردل على الخبز؟' }
    ]
  },
  {
    id: 13,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'der Ketchup',
    pluralWord: 'die Ketchups',
    arabic: 'الكاتشب',
    sentences: [
      { german: 'Kinder essen Pommes gern mit Ketchup.', arabic: 'الأطفال يحبون البطاطس المحمرة مع الكاتشب.' }
    ]
  },
  {
    id: 14,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'die Mayonnaise',
    pluralWord: 'die Mayonnaisen',
    arabic: 'المايونيز',
    sentences: [
      { german: 'Mayonnaise macht den Salat cremig.', arabic: 'المايونيز يجعل السلطة كريمية.' }
    ]
  },
  {
    id: 15,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'die Tomatensoße',
    pluralWord: 'die Tomatensoßen',
    arabic: 'صلصة الطماطم',
    sentences: [
      { german: 'Wir kochen Nudeln mit Tomatensoße.', arabic: 'نطبخ المكرونة بصلصة الطماطم.' }
    ]
  },
  {
    id: 16,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'das Tomatenmark',
    pluralWord: '',
    arabic: 'معجون الطماطم (الصلصة المركزة)',
    sentences: [
      { german: 'Ein Löffel Tomatenmark gibt Farbe.', arabic: 'ملعقة معجون طماطم تعطي لونًا.' }
    ]
  },
  {
    id: 17,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'das Dressing / die Salatsoße',
    pluralWord: 'die Dressings',
    arabic: 'تتبيلة السلطة',
    sentences: [
      { german: 'Das Dressing kommt erst kurz vor dem Essen drauf.', arabic: 'تُضاف تتبيلة السلطة قبل الأكل مباشرة.' }
    ]
  },
  {
    id: 18,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'die Knoblauchsoße',
    pluralWord: 'die Knoblauchsoßen',
    arabic: 'صلصة الثوم (الثومية)',
    sentences: [
      { german: 'Knoblauchsoße passt gut zu gegrilltem Fleisch.', arabic: 'صلصة الثوم تليق جيدًا مع اللحم المشوي.' }
    ]
  },
  {
    id: 19,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'die Chilisoße / die scharfe Soße',
    pluralWord: 'die Chilisoßen',
    arabic: 'صلصة حارة (شطة)',
    sentences: [
      { german: 'Vorsicht, die Chilisoße ist sehr scharf.', arabic: 'احذر، صلصة الشطة حارة جدًا.' }
    ]
  },
  {
    id: 20,
    categoryNum: 3,
    categoryTitle: 'الصلصات والتتبيلات — Soßen & Dips',
    german: 'das Pesto',
    pluralWord: 'die Pestos',
    arabic: 'صلصة البيستو',
    sentences: [
      { german: 'Grünes Pesto schmeckt wunderbar zu Pasta.', arabic: 'البيستو الأخضر طعمه رائع مع المكرونة.' }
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

export default function OeleSossenUndEssigSentencesPage() {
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
      const cleanText = text.split('/')[0].trim();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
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

  const filteredData = oilsSaucesAndVinegarData.filter(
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

      <h1 className="page-title">الزيوت والصلصات والخل (1 - 20)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن زيت أو صلصة أو خل أو جملة..."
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
                onClick={() => speakGerman(item.german)}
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