import React, { useEffect, useRef, useState } from 'react';

// القسم 7: التسوق والتذكارات (Einkaufen & Souvenirs) - ترقيم من 1 إلى 16
const shoppingSectionData = [
  {
    id: 1,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'das Geschäft',
    arabic: 'المحل / المتجر',
    sentences: [
      { german: 'Das Geschäft öffnet um neun Uhr.', arabic: 'المحل يفتح الساعة التاسعة.' },
      { german: 'Im Geschäft gibt es viele Angebote.', arabic: 'في المحل توجد عروض كثيرة.' }
    ]
  },
  {
    id: 2,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'das Einkaufszentrum',
    arabic: 'المركز التجاري / المول',
    sentences: [
      { german: 'Das Einkaufszentrum ist sehr groß.', arabic: 'المول كبير جدًا.' },
      { german: 'Am Samstag fahren wir ins Einkaufszentrum.', arabic: 'يوم السبت نذهب إلى المول.' }
    ]
  },
  {
    id: 3,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'der Markt',
    arabic: 'السوق',
    sentences: [
      { german: 'Auf dem Markt kaufen wir frisches Obst.', arabic: 'من السوق نشتري فاكهة طازجة.' },
      { german: 'Der Wochenmarkt ist immer lebendig.', arabic: 'السوق الأسبوعي دائمًا حيوي.' }
    ]
  },
  {
    id: 4,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'das Souvenirgeschäft',
    arabic: 'محل الهدايا التذكارية',
    sentences: [
      { german: 'Im Souvenirgeschäft finden wir Magnete.', arabic: 'في محل الهدايا التذكارية نجد مغناطيسات.' },
      { german: 'Das Souvenirgeschäft ist direkt am Hafen.', arabic: 'محل الهدايا التذكارية مباشرة عند الميناء.' }
    ]
  },
  {
    id: 5,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'das Geschenk',
    arabic: 'الهدية',
    sentences: [
      { german: 'Das Geschenk ist schön verpackt.', arabic: 'الهدية مغلفة بشكل جميل.' },
      { german: 'Ich suche ein Geschenk für meinen Freund.', arabic: 'أبحث عن هدية لصديقي.' }
    ]
  },
  {
    id: 6,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'der Preis',
    arabic: 'السعر',
    sentences: [
      { german: 'Wie hoch ist der Preis für die Tasche?', arabic: 'كم سعر الحقيبة؟' },
      { german: 'Der Preis ist fair.', arabic: 'السعر عادل.' }
    ]
  },
  {
    id: 7,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'das Angebot',
    arabic: 'العرض / التخفيض',
    sentences: [
      { german: 'Diese Jacke ist im Angebot.', arabic: 'هذا الجاكيت عليه عرض.' },
      { german: 'Das Angebot gilt nur diese Woche.', arabic: 'العرض سارٍ هذا الأسبوع فقط.' }
    ]
  },
  {
    id: 8,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'der Rabatt',
    arabic: 'الخصم',
    sentences: [
      { german: 'Bekomme ich einen Rabatt mit Studentenausweis?', arabic: 'هل أحصل على خصم ببطاقة الطالب؟' },
      { german: 'Heute gibt es zwanzig Prozent Rabatt.', arabic: 'اليوم يوجد خصم عشرون بالمئة.' }
    ]
  },
  {
    id: 9,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'die Kasse',
    arabic: 'الكاشير / صندوق الدفع',
    sentences: [
      { german: 'Bitte zahlen Sie an der Kasse.', arabic: 'من فضلكم ادفعوا عند الكاشير.' },
      { german: 'An der Kasse ist eine lange Schlange.', arabic: 'عند الكاشير يوجد طابور طويل.' }
    ]
  },
  {
    id: 10,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'der Kassenbon / die Quittung',
    arabic: 'إيصال الشراء',
    sentences: [
      { german: 'Behalten Sie den Kassenbon für den Umtausch.', arabic: 'احتفظ بإيصال الشراء للاستبدال.' },
      { german: 'Kann ich bitte die Quittung haben?', arabic: 'هل يمكنني الإيصال من فضلك؟' }
    ]
  },
  {
    id: 11,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'bar bezahlen',
    arabic: 'يدفع نقدًا / كاش',
    sentences: [
      { german: 'Ich möchte lieber bar bezahlen.', arabic: 'أفضل الدفع نقدًا.' },
      { german: 'Kann man hier bar bezahlen?', arabic: 'هل يمكن الدفع كاش هنا؟' }
    ]
  },
  {
    id: 12,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'mit Karte zahlen',
    arabic: 'يدفع بالبطاقة',
    sentences: [
      { german: 'Ich zahle mit Karte, bitte.', arabic: 'سأدفع بالبطاقة من فضلك.' },
      { german: 'Ist Zahlen mit Karte ab fünf Euro möglich?', arabic: 'هل الدفع بالبطاقة متاح من خمسة يورو؟' }
    ]
  },
  {
    id: 13,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'der Umtausch',
    arabic: 'الاستبدال',
    sentences: [
      { german: 'Ein Umtausch ist innerhalb von vierzehn Tagen möglich.', arabic: 'الاستبدال متاح خلال أربعة عشر يومًا.' },
      { german: 'Haben Sie Fragen zum Umtausch?', arabic: 'هل لديكم أسئلة بخصوص الاستبدال؟' }
    ]
  },
  {
    id: 14,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'die Größe',
    arabic: 'المقاس',
    sentences: [
      { german: 'Haben Sie das T-Shirt in Größe M?', arabic: 'هل التيشيرت متوفر بمقاس M؟' },
      { german: 'Die Größe passt mir gut.', arabic: 'المقاس مناسب لي جيدًا.' }
    ]
  },
  {
    id: 15,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'die Tüte',
    arabic: 'الكيس',
    sentences: [
      { german: 'Brauchen Sie eine Tüte für den Einkauf?', arabic: 'هل تحتاج كيسًا للمشتريات؟' },
      { german: 'Ich nehme eine Papiertüte.', arabic: 'سآخذ كيسًا ورقيًا.' }
    ]
  },
  {
    id: 16,
    categoryNum: 7,
    categoryTitle: 'التسوق والتذكارات',
    german: 'der Einkaufswagen',
    arabic: 'عربة التسوق',
    sentences: [
      { german: 'Ich hole einen Einkaufswagen mit einer Münze.', arabic: 'سأحضر عربة تسوق بعملة معدنية.' },
      { german: 'Der Einkaufswagen ist schon voll.', arabic: 'عربة التسوق امتلأت بالفعل.' }
    ]
  }
];

function ShoppingSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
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

export default function ShoppingSectionPage() {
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
      window.speechSynthesis.cancel();
      const cleanText = text.split('/')[0].trim();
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

  const filteredData = shoppingSectionData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
      `}</style>

      <h1 className="page-title">التسوق والتذكارات (1 - 16)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة أو قسم أو جملة..."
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
                  <div className="german-word">{renderColoredGermanWord(item.german)}</div>
                </div>

                {isOpen && sentences.length > 0 && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <ShoppingSentenceRow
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