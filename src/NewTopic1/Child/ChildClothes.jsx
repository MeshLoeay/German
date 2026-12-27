import React, { useState, useEffect, useRef } from 'react';

const babyClothesAndGearData = [
  // 1. ملابس الأطفال والرضع — Baby- & Kinderkleidung
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'der Strampler',
    pluralWord: 'die Strampler',
    arabic: 'سلوبيت الأطفال الرضع',
    sentences: [
      { german: 'Der Strampler ist weich und warm.', arabic: 'السلوبيت ناعم ودافئ.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'die Latzhose',
    pluralWord: 'die Latzhosen',
    arabic: 'بنطال بحمالات للأطفال',
    sentences: [
      { german: 'Die Latzhose passt gut zum Pullover.', arabic: 'البنطال ذو الحمالات يليق جيدًا مع الكنزة.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'das Lätzchen',
    pluralWord: 'die Lätzchen',
    arabic: 'مريلة طعام الأطفال',
    sentences: [
      { german: 'Wir binden dem Baby ein Lätzchen um.', arabic: 'نربط للرضيع مريلة الطعام.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'der Kinderpullover',
    pluralWord: 'die Kinderpullover',
    arabic: 'كنزة أطفال',
    sentences: [
      { german: 'Der Kinderpullover hält im Winter warm.', arabic: 'كنزة الأطفال تدفئ في الشتاء.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'der Body',
    pluralWord: 'die Bodys',
    arabic: 'بودي داخلي للرضيع',
    sentences: [
      { german: 'Ein Body aus Baumwolle ist angenehm.', arabic: 'البودي القطني مريح للرضيع.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'die Strumpfhose',
    pluralWord: 'die Strumpfhosen',
    arabic: 'جوارب طويلة للأطفال',
    sentences: [
      { german: 'Unter der Hose trägt er eine Strumpfhose.', arabic: 'تحت البنطال يرتدي جوارب طويلة.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'die Babysöckchen',
    pluralWord: '',
    arabic: 'جوارب صغيرة للرضيع',
    sentences: [
      { german: 'Die Babysöckchen gehen leicht verloren.', arabic: 'جوارب الرضيع الصغيرة تضيع بسهولة.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'die Mütze',
    pluralWord: 'die Mützen',
    arabic: 'قبعة الأطفال',
    sentences: [
      { german: 'Draußen braucht das Baby eine Mütze.', arabic: 'في الخارج يحتاج الرضيع إلى قبعة.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'die Babyjacke',
    pluralWord: 'die Babyjacken',
    arabic: 'جاكيت للرضيع',
    sentences: [
      { german: 'Die Babyjacke ist winddicht.', arabic: 'جاكيت الرضيع مقاوم للرياح.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'die Fäustlinge',
    pluralWord: '',
    arabic: 'قفازات بدون أصابع للأطفال',
    sentences: [
      { german: 'Fäustlinge wärmen die Hände im Schnee.', arabic: 'القفازات تدفئ اليدين في الثلج.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'ملابس الأطفال والرضع — Baby- & Kinderkleidung',
    german: 'der Schlafsack',
    pluralWord: 'die Schlafsäcke',
    arabic: 'كيس نوم للرضيع',
    sentences: [
      { german: 'Im Schlafsack schläft das Baby sicher.', arabic: 'في كيس النوم ينام الرضيع بأمان.' }
    ]
  },

  // 2. استعمالات ومستلزمات الطفل — Babybedarf & Pflegezubehör
  {
    id: 12,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'die Windel',
    pluralWord: 'die Windeln',
    arabic: 'حفاضة أطفال',
    sentences: [
      { german: 'Wir haben noch genug Windeln.', arabic: 'لدينا حفاضات كافية بعد.' }
    ]
  },
  {
    id: 13,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'das Spucktuch',
    pluralWord: 'die Spucktücher',
    arabic: 'قماش التجشؤ للرضيع',
    sentences: [
      { german: 'Das Spucktuch liegt auf der Schulter.', arabic: 'قماش التجشؤ موضوع على الكتف.' }
    ]
  },
  {
    id: 14,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'das Feuchttuch',
    pluralWord: 'die Feuchttücher',
    arabic: 'مناديل مبللة للأطفال',
    sentences: [
      { german: 'Feuchttücher sind praktisch unterwegs.', arabic: 'المناديل المبللة عملية أثناء التنقل.' }
    ]
  },
  {
    id: 15,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'die Wickelauflage',
    pluralWord: 'die Wickelauflagen',
    arabic: 'مفرش تغيير الحفاضات',
    sentences: [
      { german: 'Die Wickelauflage liegt auf der Kommode.', arabic: 'مفرش التغيير موضوع على الخزانة.' }
    ]
  },
  {
    id: 16,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'das Fläschchen',
    pluralWord: 'die Fläschchen',
    arabic: 'رضاعة صغيرة',
    sentences: [
      { german: 'Ich mache das Fläschchen warm.', arabic: 'أقوم بتدفئة الرضاعة الصغيرة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'der Schnuller',
    pluralWord: 'die Schnuller',
    arabic: 'مصاصة الأطفال',
    sentences: [
      { german: 'Der Schnuller ist sauber ausgekocht.', arabic: 'المصاصة معقمة جيدًا.' }
    ]
  },
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'die Milchpumpe',
    pluralWord: 'die Milchpumpen',
    arabic: 'شفاط حليب الأم',
    sentences: [
      { german: 'Die Milchpumpe hilft beim Abpumpen.', arabic: 'شفاط الحليب يساعد في سحب الحليب.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'der Kinderwagen',
    pluralWord: 'die Kinderwagen',
    arabic: 'عربة الأطفال',
    sentences: [
      { german: 'Der Kinderwagen passt in den Kofferraum.', arabic: 'عربة الأطفال تناسب صندوق السيارة.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'die Tragehilfe',
    pluralWord: 'die Tragehilfen',
    arabic: 'حمالة الطفل',
    sentences: [
      { german: 'Mit der Tragehilfe hat man die Hände frei.', arabic: 'بحمالة الطفل تبقى يداك حرتين.' }
    ]
  },
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'استعمالات ومستلزمات الطفل — Babybedarf & Pflege',
    german: 'der Hochstuhl',
    pluralWord: 'die Hochstühle',
    arabic: 'كرسي طعام مرتفع للأطفال',
    sentences: [
      { german: 'Das Kind sitzt im Hochstuhl am Tisch.', arabic: 'الطفل يجلس في الكرسي المرتفع على المائدة.' }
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

export default function BabyKleidungUndZubehoerSentencesPage() {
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

  const filteredData = babyClothesAndGearData.filter(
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

      <h1 className="page-title">ملابس الأطفال والرضع واستعمالاتهم (1 - 21)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن ملابس طفل أو مستلزمات أو جملة..."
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