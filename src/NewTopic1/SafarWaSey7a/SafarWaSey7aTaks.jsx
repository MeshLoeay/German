import React, { useEffect, useRef, useState } from 'react';

// القسم 6: الطقس والمناخ (Wetter & Klima) - ترقيم من 1 إلى 18
const weatherSectionData = [
  {
    id: 1,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'das Wetter',
    arabic: 'الطقس',
    sentences: [
      { german: 'Wie ist das Wetter heute in Berlin?', arabic: 'كيف الطقس اليوم في برلين؟' },
      { german: 'Das Wetter ändert sich schnell.', arabic: 'الطقس يتغير بسرعة.' }
    ]
  },
  {
    id: 2,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'das Klima',
    arabic: 'المناخ',
    sentences: [
      { german: 'Das Klima im Süden ist milder.', arabic: 'المناخ في الجنوب أكثر اعتدالًا.' },
      { german: 'Wir merken den Wandel im Klima.', arabic: 'نلاحظ التغير في المناخ.' }
    ]
  },
  {
    id: 3,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'die Sonne',
    arabic: 'الشمس',
    sentences: [
      { german: 'Die Sonne scheint den ganzen Tag.', arabic: 'الشمس مشرقة طوال اليوم.' },
      { german: 'Wir sitzen in der Sonne.', arabic: 'نجلس في الشمس.' }
    ]
  },
  {
    id: 4,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'sonnig',
    arabic: 'مشمس',
    sentences: [
      { german: 'Morgen wird es sonnig und warm.', arabic: 'غدًا سيكون الجو مشمسًا ودافئًا.' },
      { german: 'An einem sonnigen Tag gehen wir wandern.', arabic: 'في يوم مشمس نذهب للتنزه.' }
    ]
  },
  {
    id: 5,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'der Regen',
    arabic: 'المطر',
    sentences: [
      { german: 'Der Regen kommt erst am Abend.', arabic: 'المطر سيبدأ في المساء فقط.' },
      { german: 'Wegen des Regens bleiben wir im Café.', arabic: 'بسبب المطر نبقى في المقهى.' }
    ]
  },
  {
    id: 6,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'regnerisch',
    arabic: 'ممطر',
    sentences: [
      { german: 'Heute ist es sehr regnerisch.', arabic: 'اليوم الجو ممطر جدًا.' },
      { german: 'In regnerischen Tagen lese ich gern.', arabic: 'في الأيام الممطرة أحب القراءة.' }
    ]
  },
  {
    id: 7,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'die Wolke',
    arabic: 'السحابة',
    sentences: [
      { german: 'Am Himmel sind dunkle Wolken.', arabic: 'في السماء سحب داكنة.' },
      { german: 'Die Wolken ziehen schnell vorbei.', arabic: 'السحب تمر بسرعة.' }
    ]
  },
  {
    id: 8,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'bewölkt',
    arabic: 'غائم',
    sentences: [
      { german: 'Der Himmel ist heute bewölkt.', arabic: 'السماء غائمة اليوم.' },
      { german: 'Es bleibt bewölkt bis zum Nachmittag.', arabic: 'يبقى الجو غائمًا حتى بعد الظهر.' }
    ]
  },
  {
    id: 9,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'der Wind',
    arabic: 'الرياح',
    sentences: [
      { german: 'Der Wind weht stark am Meer.', arabic: 'الرياح تهب بقوة عند البحر.' },
      { german: 'Ein leichter Wind ist angenehm.', arabic: 'نسمة رياح خفيفة لطيفة.' }
    ]
  },
  {
    id: 10,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'windig',
    arabic: 'عاصف / فيه رياح',
    sentences: [
      { german: 'Auf dem Berg ist es windig.', arabic: 'على الجبل الجو عاصف.' },
      { german: 'Zieh eine Jacke an, es ist windig.', arabic: 'البس جاكيتًا، الجو فيه رياح.' }
    ]
  },
  {
    id: 11,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'der Schnee',
    arabic: 'الثلج',
    sentences: [
      { german: 'Auf den Gipfeln liegt viel Schnee.', arabic: 'على القمم يوجد ثلج كثير.' },
      { german: 'Der Schnee schmilzt im Frühling.', arabic: 'الثلج يذوب في الربيع.' }
    ]
  },
  {
    id: 12,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'das Gewitter',
    arabic: 'العاصفة الرعدية',
    sentences: [
      { german: 'Für heute Abend ist ein Gewitter gemeldet.', arabic: 'متوقع عاصفة رعدية الليلة.' },
      { german: 'Während des Gewitters fahren wir nicht.', arabic: 'أثناء العاصفة الرعدية لا نسوق.' }
    ]
  },
  {
    id: 13,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'der Sturm',
    arabic: 'العاصفة',
    sentences: [
      { german: 'Der Sturm hat Äste abgebrochen.', arabic: 'العاصفة كسرت أغصانًا.' },
      { german: 'Die Fähre fährt wegen des Sturms nicht.', arabic: 'العبارة لا تتحرك بسبب العاصفة.' }
    ]
  },
  {
    id: 14,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'der Nebel',
    arabic: 'الضباب',
    sentences: [
      { german: 'Am Morgen gibt es dichten Nebel.', arabic: 'في الصباح يوجد ضباب كثيف.' },
      { german: 'Wegen des Nebels sieht man wenig.', arabic: 'بسبب الضباب الرؤية قليلة.' }
    ]
  },
  {
    id: 15,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'die Temperatur',
    arabic: 'درجة الحرارة',
    sentences: [
      { german: 'Die Temperatur sinkt in der Nacht.', arabic: 'درجة الحرارة تنخفض في الليل.' },
      { german: 'Welche Temperatur haben wir jetzt?', arabic: 'كم درجة الحرارة الآن؟' }
    ]
  },
  {
    id: 16,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'der Regenschirm',
    arabic: 'المظلة / الشمسية',
    sentences: [
      { german: 'Nimm deinen Regenschirm mit!', arabic: 'خذ مظلتك معك!' },
      { german: 'Mein Regenschirm ist im Rucksack.', arabic: 'مظلتي في حقيبة الظهر.' }
    ]
  },
  {
    id: 17,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'die Sonnenbrille',
    arabic: 'النظارة الشمسية',
    sentences: [
      { german: 'Ich brauche eine Sonnenbrille am Strand.', arabic: 'أحتاج نظارة شمسية على الشاطئ.' },
      { german: 'Hast du deine Sonnenbrille vergessen?', arabic: 'هل نسيت نظارتك الشمسية؟' }
    ]
  },
  {
    id: 18,
    categoryNum: 6,
    categoryTitle: 'الطقس والمناخ',
    german: 'die Wettervorhersage',
    arabic: 'النشرة الجوية',
    sentences: [
      { german: 'Die Wettervorhersage verspricht Sonne.', arabic: 'النشرة الجوية تبشّر بالشمس.' },
      { german: 'Ich prüfe jeden Morgen die Wettervorhersage.', arabic: 'أراجع النشرة الجوية كل صباح.' }
    ]
  }
];

function WeatherSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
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

export default function WeatherSectionPage() {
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

  const filteredData = weatherSectionData.filter(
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

      <h1 className="page-title">الطقس والمناخ (1 - 18)</h1>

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
                      <WeatherSentenceRow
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