import React, { useState, useEffect, useRef } from 'react';

const nutsAndSeedsSentencesData = [
  // المكسرات — Nüsse
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Nuss',
    pluralWord: 'die Nüsse',
    arabic: 'الجوزة',
    sentences: [
      { german: 'Die Nuss ist klein und hart.', arabic: 'الجوزة صغيرة وصلبة.' },
      { german: 'Ich knacke die Nuss vor dem Essen.', arabic: 'أكسر الجوزة قبل الأكل.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Nüsse',
    pluralWord: '',
    arabic: 'المكسرات',
    sentences: [
      { german: 'Nüsse sind gesund und nahrhaft.', arabic: 'المكسرات صحية ومغذية.' },
      { german: 'Ich esse gern Nüsse als Snack.', arabic: 'أحب أكل المكسرات كسناك.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Mandel',
    pluralWord: 'die Mandeln',
    arabic: 'اللوز',
    sentences: [
      { german: 'Die Mandel schmeckt mild und leicht süß.', arabic: 'اللوز طعمه خفيف وحلو قليلًا.' },
      { german: 'Ich kaufe eine Tüte Mandeln.', arabic: 'أشتري كيس لوز.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Pistazie',
    pluralWord: 'die Pistazien',
    arabic: 'الفستق',
    sentences: [
      { german: 'Pistazien sind grün und lecker.', arabic: 'الفستق أخضر ولذيذ.' },
      { german: 'Wir essen geröstete Pistazien am Abend.', arabic: 'نأكل فستقًا محمصًا في المساء.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Walnuss',
    pluralWord: 'die Walnüsse',
    arabic: 'الجوز (عين الجمل)',
    sentences: [
      { german: 'Walnüsse passen gut zum Kuchen.', arabic: 'عين الجمل يليق جيدًا مع الكيك.' },
      { german: 'Ich gebe Walnüsse in den Salat.', arabic: 'أضيف عين الجمل إلى السلطة.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Erdnuss',
    pluralWord: 'die Erdnüsse',
    arabic: 'الفول السوداني',
    sentences: [
      { german: 'Erdnüsse sind sehr beliebt.', arabic: 'الفول السوداني محبوب جدًا.' },
      { german: 'Er kauft eine Packung Erdnüsse.', arabic: 'هو يشتري عبوة فول سوداني.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Haselnuss',
    pluralWord: 'die Haselnüsse',
    arabic: 'البندق',
    sentences: [
      { german: 'Haselnüsse schmecken gut mit Schokolade.', arabic: 'البندق طعمه جيد مع الشوكولاتة.' },
      { german: 'Sie backt Plätzchen mit Haselnüssen.', arabic: 'هي تخبز بسكويتًا بالبندق.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'der Cashew / die Cashewnuss',
    pluralWord: 'die Cashewnüsse',
    arabic: 'الكاجو',
    sentences: [
      { german: 'Cashewnüsse sind weich und mild.', arabic: 'الكاجو طري وخفيف الطعم.' },
      { german: 'Ich mische Cashews ins Müsli.', arabic: 'أخلط الكاجو مع المسلي.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Paranuss',
    pluralWord: 'die Paranüsse',
    arabic: 'الجوز البرازيلي',
    sentences: [
      { german: 'Die Paranuss ist groß und reich an Fett.', arabic: 'الجوز البرازيلي كبير وغني بالدهون.' },
      { german: 'Ich esse ab und zu eine Paranuss.', arabic: 'آكل جوزًا برازيليًا من وقت لآخر.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Pekannuss',
    pluralWord: 'die Pekannüsse',
    arabic: 'جوز البقان',
    sentences: [
      { german: 'Pekannüsse schmecken ähnlich wie Walnüsse.', arabic: 'جوز البقان طعمه شبيه بعين الجمل.' },
      { german: 'Wir nutzen Pekannüsse für Desserts.', arabic: 'نستخدم جوز البقان للحلويات.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Macadamianuss',
    pluralWord: 'die Macadamianüsse',
    arabic: 'جوز المكاديميا',
    sentences: [
      { german: 'Macadamianüsse sind cremig und teuer.', arabic: 'جوز المكاديميا كريمي وغالي.' },
      { german: 'Ich probiere gern Macadamianüsse.', arabic: 'أحب تجربة جوز المكاديميا.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'المكسرات — Nüsse',
    german: 'die Marone / die Esskastanie',
    pluralWord: 'die Maronen',
    arabic: 'الكستناء / أبو فروة',
    sentences: [
      { german: 'Im Winter essen wir heiße Maronen.', arabic: 'في الشتاء نأكل أبو فروة ساخنًا.' },
      { german: 'Die Esskastanien sind im Ofen.', arabic: 'الكستناء في الفرن.' }
    ]
  },

  // البذور — Samen und Kerne
  {
    id: 13,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Kürbiskern',
    pluralWord: 'die Kürbiskerne',
    arabic: 'لب اليقطين (القرع)',
    sentences: [
      { german: 'Kürbiskerne passen gut auf das Brot.', arabic: 'لب القرع يليق جيدًا فوق الخبز.' },
      { german: 'Ich streue Kürbiskerne über die Suppe.', arabic: 'أرش لب القرع فوق الشوربة.' }
    ]
  },
  {
    id: 14,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Sonnenblumenkern',
    pluralWord: 'die Sonnenblumenkerne',
    arabic: 'لب عباد الشمس',
    sentences: [
      { german: 'Sonnenblumenkerne sind im Brötchen.', arabic: 'لب عباد الشمس موجود في الخبز الصغير.' },
      { german: 'Wir rösten Sonnenblumenkerne in der Pfanne.', arabic: 'نحمص لب عباد الشمس في المقلاة.' }
    ]
  },
  {
    id: 15,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'die Samen / die Kerne',
    pluralWord: '',
    arabic: 'البذور / اللب',
    sentences: [
      { german: 'Samen und Kerne enthalten viele Nährstoffe.', arabic: 'البذور واللب يحتويان على عناصر غذائية كثيرة.' },
      { german: 'Ich mische verschiedene Kerne ins Joghurt.', arabic: 'أخلط بذورًا متنوعة في الزبادي.' }
    ]
  },
  {
    id: 16,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Sesam',
    pluralWord: '',
    arabic: 'السمسم',
    sentences: [
      { german: 'Sesam gibt dem Gebäck ein gutes Aroma.', arabic: 'السمسم يعطي المعجنات نكهة جيدة.' },
      { german: 'Auf dem Brot ist viel Sesam.', arabic: 'فوق الخبز يوجد سمسم كثير.' }
    ]
  },
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'die Leinsamen',
    pluralWord: '',
    arabic: 'بذور الكتان',
    sentences: [
      { german: 'Leinsamen sind gut für die Verdauung.', arabic: 'بذور الكتان مفيدة للهضم.' },
      { german: 'Ich gebe Leinsamen ins Müsli.', arabic: 'أضيف بذور الكتان إلى المسلي.' }
    ]
  },
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'die Chiasamen',
    pluralWord: '',
    arabic: 'بذور الشيا',
    sentences: [
      { german: 'Chiasamen quellen in Milch auf.', arabic: 'بذور الشيا تنتفخ في الحليب.' },
      { german: 'Wir machen einen Pudding mit Chiasamen.', arabic: 'نعد بودينغ ببذور الشيا.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Mohn',
    pluralWord: '',
    arabic: 'الخشخاش',
    sentences: [
      { german: 'Mohnkuchen ist in Deutschland beliebt.', arabic: 'كيك الخشخاش محبوب في ألمانيا.' },
      { german: 'Der Kuchen ist mit Mohn gefüllt.', arabic: 'الكيك محشو بالخشخاش.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Kreuzkümmel',
    pluralWord: '',
    arabic: 'الكمون',
    sentences: [
      { german: 'Kreuzkümmel passt gut zu Hülsenfrüchten.', arabic: 'الكمون يليق جيدًا مع البقوليات.' },
      { german: 'Ich würze das Essen mit Kreuzkümmel.', arabic: 'أتبل الطعام بالكمون.' }
    ]
  },
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Schwarzkümmel',
    pluralWord: '',
    arabic: 'حبة البركة / الحبة السوداء',
    sentences: [
      { german: 'Schwarzkümmel liegt oft auf Fladenbrot.', arabic: 'حبة البركة تكون غالبًا فوق الخبز المسطح.' },
      { german: 'Ich mag Brot mit Schwarzkümmel.', arabic: 'أحب الخبز بحبة البركة.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Anis',
    pluralWord: '',
    arabic: 'اليانسون',
    sentences: [
      { german: 'Anis hat einen süßlichen Geschmack.', arabic: 'اليانسون له طعم يميل للحلاوة.' },
      { german: 'Ich trinke gern Tee mit Anis.', arabic: 'أحب شرب شاي باليانسون.' }
    ]
  },
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Fenchelsamen',
    pluralWord: '',
    arabic: 'بذور الشمر',
    sentences: [
      { german: 'Fenchelsamen beruhigen den Magen.', arabic: 'بذور الشمر تهدئ المعدة.' },
      { german: 'Wir nutzen Fenchelsamen für Tee.', arabic: 'نستخدم بذور الشمر للشاي.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Hanfsamen',
    pluralWord: '',
    arabic: 'بذور القنب',
    sentences: [
      { german: 'Hanfsamen sind reich an Eiweiß.', arabic: 'بذور القنب غنية بالبروتين.' },
      { german: 'Ich streue Hanfsamen über den Salat.', arabic: 'أرش بذور القنب فوق السلطة.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'البذور — Samen und Kerne',
    german: 'der Pinienkern',
    pluralWord: 'die Pinienkerne',
    arabic: 'الصنوبر',
    sentences: [
      { german: 'Pinienkerne passen gut zu Pesto.', arabic: 'الصنوبر يليق جيدًا مع البيستو.' },
      { german: 'Ich röste Pinienkerne kurz an.', arabic: 'أحمص الصنوبر سريعًا.' }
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

export default function NuesseUndSamenSentencesPage() {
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

  const filteredData = nutsAndSeedsSentencesData.filter(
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

      <h1 className="page-title">المكسرات والبذور وجملها — Nüsse &amp; Samen (1 - 25)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن مكسرات أو بذور أو جمع أو جملة..."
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