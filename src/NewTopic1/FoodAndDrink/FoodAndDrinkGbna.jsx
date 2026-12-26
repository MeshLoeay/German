import React, { useState, useEffect, useRef } from 'react';

const dairyAndEggsData = [
  // الألبان والأجبان — Milchprodukte & Käse
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'die Milch',
    pluralWord: '',
    arabic: 'اللبن / الحليب',
    sentences: [
      { german: 'Die Milch ist frisch und kalt.', arabic: 'الحليب طازج وبارد.' },
      { german: 'Ich trinke morgens ein Glas Milch.', arabic: 'أشرب كوبًا من الحليب في الصباح.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'die Kondensmilch',
    pluralWord: 'die Kondensmilchen',
    arabic: 'الحليب المكثف',
    sentences: [
      { german: 'Kondensmilch passt gut in den Kaffee.', arabic: 'الحليب المكثف يليق جيدًا مع القهوة.' },
      { german: 'Für das Dessert nehmen wir Kondensmilch.', arabic: 'نستخدم حليبًا مكثفًا للتحلية.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'die Buttermilch',
    pluralWord: '',
    arabic: 'اللبن الرائب',
    sentences: [
      { german: 'Buttermilch schmeckt leicht säuerlich.', arabic: 'اللبن الرائب طعمه مائل للحموضة قليلًا.' },
      { german: 'Im Sommer trinke ich gern Buttermilch.', arabic: 'في الصيف أحب شرب اللبن الرائب.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'die Butter',
    pluralWord: '',
    arabic: 'الزبدة',
    sentences: [
      { german: 'Die Butter liegt auf dem Tisch.', arabic: 'الزبدة موجودة على الطاولة.' },
      { german: 'Ich streiche Butter auf das Brötchen.', arabic: 'أدهن الزبدة على الخبز الصغير.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'die Margarine',
    pluralWord: 'die Margarinen',
    arabic: 'السمن النباتي',
    sentences: [
      { german: 'Margarine wird pflanzlich hergestellt.', arabic: 'السمن النباتي يُصنع من مواد نباتية.' },
      { german: 'Wir nutzen Margarine zum Backen.', arabic: 'نستخدم السمن النباتي في الخبز.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'der Käse',
    pluralWord: 'die Käse',
    arabic: 'الجبن',
    sentences: [
      { german: 'Der Käse ist mild im Geschmack.', arabic: 'الجبن طعمه خفيف.' },
      { german: 'Wir kaufen Käse auf dem Markt.', arabic: 'نشتري جبنًا من السوق.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'der Frischkäse',
    pluralWord: 'die Frischkäse',
    arabic: 'الجبنة الكريمي',
    sentences: [
      { german: 'Frischkäse mit Kräutern schmeckt super.', arabic: 'الجبنة الكريمي بالأعشاب طعمها رائع.' },
      { german: 'Ich esse Frischkäse auf Toast.', arabic: 'آكل جبنة كريمي على التوست.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'der Quark',
    pluralWord: '',
    arabic: 'الجبنة القريش',
    sentences: [
      { german: 'Quark hat viel Eiweiß.', arabic: 'الجبنة القريش فيها بروتين كثير.' },
      { german: 'Ich mische Quark mit frischem Obst.', arabic: 'أخلط الجبنة القريش مع فاكهة طازجة.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'der Sahnequark',
    pluralWord: '',
    arabic: 'كوارك بالكريمة',
    sentences: [
      { german: 'Sahnequark ist cremig und lecker.', arabic: 'الكوارك بالكريمة كريمي ولذيذ.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'der Joghurt',
    pluralWord: 'die Joghurts',
    arabic: 'الزبادي',
    sentences: [
      { german: 'Naturjoghurt passt gut zu Salat.', arabic: 'الزبادي الطبيعي يليق جيدًا مع السلطة.' },
      { german: 'Ich esse abends einen Joghurt.', arabic: 'آكل زبادي في المساء.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'die Sahne',
    pluralWord: '',
    arabic: 'القشطة / الكريمة',
    sentences: [
      { german: 'Schlagsahne passt gut zu Kuchen.', arabic: 'الكريمة المخفوقة تليق جيدًا مع الكيكة.' },
      { german: 'Wir geben etwas Sahne in die Suppe.', arabic: 'نضيف قليلًا من الكريمة إلى الشوربة.' }
    ]
  },

  // إضافات الألبان والأجبان — Zusätze
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'die Schlagsahne',
    pluralWord: '',
    arabic: 'كريمة الخفق',
    sentences: [
      { german: 'Die Schlagsahne ist frisch geschlagen.', arabic: 'كريمة الخفق مخفوقة طازجة.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'der Schafskäse / der Feta',
    pluralWord: '',
    arabic: 'الجبنة الفيتا / جبن الغنم',
    sentences: [
      { german: 'Schafskäse passt perfekt in den Salat.', arabic: 'الجبنة الفيتا تناسب السلطة تمامًا.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'der Mozzarella',
    pluralWord: 'die Mozzarellas',
    arabic: 'موزاريلا',
    sentences: [
      { german: 'Auf der Pizza ist viel Mozzarella.', arabic: 'على البيتزا يوجد الكثير من الموزاريلا.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'der Hüttenkäse',
    pluralWord: '',
    arabic: 'جبن قريش محبب (كوتيدج)',
    sentences: [
      { german: 'Hüttenkäse ist fettarm und gesund.', arabic: 'الجبن المحبب قليل الدسم وصحي.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'الألبان والأجبان — Milchprodukte & Käse',
    german: 'die Milchprodukte',
    pluralWord: '',
    arabic: 'منتجات الألبان',
    sentences: [
      { german: 'Milchprodukte stehen im Kühlregal.', arabic: 'منتجات الألبان موجودة في رف التبريد.' }
    ]
  },

  // البيض — Eier
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'البيض — Eier',
    german: 'das Ei',
    pluralWord: 'die Eier',
    arabic: 'البيضة',
    sentences: [
      { german: 'Für das Rezept brauche ich ein Ei.', arabic: 'أحتاج بيضة واحدة للوصفة.' },
      { german: 'Das Ei ist aus Freilandhaltung.', arabic: 'البيضة من تربية حرة.' }
    ]
  },
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'البيض — Eier',
    german: 'das Spiegelei',
    pluralWord: 'die Spiegeleier',
    arabic: 'البيض المقلي (عيون)',
    sentences: [
      { german: 'Zum Frühstück mache ich ein Spiegelei.', arabic: 'في الفطور أعمل بيضًا مقليًا عيون.' },
      { german: 'Das Spiegelei brät in der Pfanne.', arabic: 'البيض المقلي يتحمر في المقلاة.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'البيض — Eier',
    german: 'das Rührei',
    pluralWord: 'die Rühreier',
    arabic: 'البيض المخفوق',
    sentences: [
      { german: 'Rührei mit Tomaten schmeckt mir sehr.', arabic: 'البيض المخفوق بالطماطم يعجبني جدًا.' },
      { german: 'Wir essen Rührei auf Brot.', arabic: 'نأكل بيضًا مخفوقًا على الخبز.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'البيض — Eier',
    german: 'das gekochte Ei',
    pluralWord: 'die gekochten Eier',
    arabic: 'البيض المسلوق',
    sentences: [
      { german: 'Ein gekochtes Ei ist schnell fertig.', arabic: 'البيضة المسلوقة تجهز بسرعة.' },
      { german: 'Ich schäle das gekochte Ei.', arabic: 'أقشّر البيضة المسلوقة.' }
    ]
  },

  // إضافات البيض — Zusätze
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'البيض — Eier',
    german: 'das Eigelb',
    pluralWord: 'die Eigelbe',
    arabic: 'صفار البيض',
    sentences: [
      { german: 'Wir trennen das Eigelb vom Eiweiß.', arabic: 'نفصل صفار البيض عن البياض.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'البيض — Eier',
    german: 'das Eiweiß',
    pluralWord: '',
    arabic: 'بياض البيض / الزلال',
    sentences: [
      { german: 'Das Eiweiß schlagen wir steif.', arabic: 'نخفق بياض البيض حتى يصبح متماسكًا.' }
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

export default function MilchprodukteUndEierSentencesPage() {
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

  const filteredData = dairyAndEggsData.filter(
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

      <h1 className="page-title">الألبان والأجبان والبيض وجملها (1 - 22)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن ألبان أو أجبان أو بيض أو جملة..."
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