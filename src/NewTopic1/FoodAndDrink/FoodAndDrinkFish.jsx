import React, { useState, useEffect, useRef } from 'react';

const fishAndSeafoodSentencesData = [
  // أولاً: الكائنات البحرية والأسماك الحية
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Fisch',
    pluralWord: 'die Fische',
    arabic: 'السمك / سمكة',
    sentences: [
      { german: 'Der Fisch schwimmt im Wasser.', arabic: 'السمكة تسبح في الماء.' },
      { german: 'Wir essen heute Fisch zum Mittagessen.', arabic: 'نأكل اليوم سمكًا على الغداء.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Hai',
    pluralWord: 'die Haie',
    arabic: 'قرش',
    sentences: [
      { german: 'Der Hai lebt im tiefen Ozean.', arabic: 'القرش يعيش في المحيط العميق.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'die Qualle',
    pluralWord: 'die Quallen',
    arabic: 'قنديل البحر',
    sentences: [
      { german: 'Die Qualle bewegt sich langsam.', arabic: 'قنديل البحر يتحرك ببطء.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'die Krabbe',
    pluralWord: 'die Krabben',
    arabic: 'سلطعون / كابوريا',
    sentences: [
      { german: 'Die Krabbe läuft am Strand.', arabic: 'السلطعون يمشي على الشاطئ.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Wal',
    pluralWord: 'die Wale',
    arabic: 'حوت',
    sentences: [
      { german: 'Der Wal ist ein riesiges Meerestier.', arabic: 'الحوت حيوان بحري ضخم.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Seestern',
    pluralWord: 'die Seesterne',
    arabic: 'نجم البحر',
    sentences: [
      { german: 'Der Seestern hat meistens fünf Arme.', arabic: 'نجم البحر له غالبًا خمسة أذرع.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Delfin',
    pluralWord: 'die Delfine',
    arabic: 'دلفين',
    sentences: [
      { german: 'Der Delfin ist sehr klug.', arabic: 'الدلفين ذكي جدًا.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'die Garnele',
    pluralWord: 'die Garnelen',
    arabic: 'روبيان / جمبري',
    sentences: [
      { german: 'Gebratene Garnelen schmecken mit Knoblauch.', arabic: 'الجمبري المقلي طعمه رائع مع الثوم.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Aal',
    pluralWord: 'die Aale',
    arabic: 'ثعبان البحر / أنقليس',
    sentences: [
      { german: 'Der Aal sieht wie eine Schlange aus.', arabic: 'ثعبان البحر يشبه الثعبان.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Oktopus',
    pluralWord: 'die Oktopusse',
    arabic: 'أخطبوط',
    sentences: [
      { german: 'Der Oktopus hat acht Arme.', arabic: 'الأخطبوط له ثمانية أذرع.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'die Meeresschildkröte',
    pluralWord: 'die Meeresschildkröten',
    arabic: 'سلحفاة بحرية',
    sentences: [
      { german: 'Die Meeresschildkröte legt Eier am Strand.', arabic: 'السلحفاة البحرية تضع البيض على الشاطئ.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'das Seepferdchen',
    pluralWord: 'die Seepferdchen',
    arabic: 'حصان البحر',
    sentences: [
      { german: 'Das Seepferdchen ist sehr klein.', arabic: 'حصان البحر صغير جدًا.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Tintenfisch',
    pluralWord: 'die Tintenfische',
    arabic: 'حبار / سبيط',
    sentences: [
      { german: 'Gegrillter Tintenfisch ist im Restaurant beliebt.', arabic: 'الحبار المشوي محبوب في المطعم.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Hummer',
    pluralWord: 'die Hummer',
    arabic: 'سرطان البحر / لوبستر',
    sentences: [
      { german: 'Der Hummer gilt als Delikatesse.', arabic: 'اللوبستر يُعد من المأكولات الفاخرة.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Rochen',
    pluralWord: 'die Rochen',
    arabic: 'سمك الراي اللساع',
    sentences: [
      { german: 'Der Rochen gleitet über den Meeresboden.', arabic: 'سمك الراي ينساب فوق قاع البحر.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Seeigel',
    pluralWord: 'die Seeigel',
    arabic: 'قنفذ البحر',
    sentences: [
      { german: 'Der Seeigel hat viele Stacheln.', arabic: 'قنفذ البحر له أشواك كثيرة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'die Koralle',
    pluralWord: 'die Korallen',
    arabic: 'مرجان',
    sentences: [
      { german: 'Korallen bilden bunte Riffe.', arabic: 'المرجان يكوّن شعابًا ملونة.' }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Clownfisch',
    pluralWord: 'die Clownfische',
    arabic: 'سمكة المهرج',
    sentences: [
      { german: 'Der Clownfisch ist orange und weiß.', arabic: 'سمكة المهرج برتقالية وبيضاء.' }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'die Muschel',
    pluralWord: 'die Muscheln',
    arabic: 'محار / صدفة',
    sentences: [
      { german: 'Wir kochen Muscheln mit Knoblauch.', arabic: 'نطبخ المحار مع الثوم.' }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Schwertwal',
    pluralWord: 'die Schwertwale',
    arabic: 'الحوت القاتل (أوركا)',
    sentences: [
      { german: 'Der Schwertwal schwimmt sehr schnell.', arabic: 'الأوركا تسبح بسرعة كبيرة.' }
    ]
  },
  {
    id: 21,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'die Auster',
    pluralWord: 'die Austern',
    arabic: 'محار اللؤلؤ',
    sentences: [
      { german: 'Austern werden oft frisch serviert.', arabic: 'يُقدم المحار غالبًا طازجًا.' }
    ]
  },
  {
    id: 22,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'die Robbe',
    pluralWord: 'die Robben',
    arabic: 'فقمة / عجل البحر',
    sentences: [
      { german: 'Die Robbe liegt auf den Felsen.', arabic: 'الفقمة مستلقية على الصخور.' }
    ]
  },
  {
    id: 23,
    categoryNum: 1,
    categoryTitle: 'الكائنات البحرية والأسماك الحية',
    german: 'der Seelöwe',
    pluralWord: 'die Seelöwen',
    arabic: 'أسد البحر',
    sentences: [
      { german: 'Der Seelöwe ist ein guter Schwimmer.', arabic: 'أسد البحر سباح ماهر.' }
    ]
  },

  // ثانياً: أسماك إضافية شائعة
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'أسماك إضافية شائعة',
    german: 'der Thunfisch',
    pluralWord: 'die Thunfische',
    arabic: 'التونة',
    sentences: [
      { german: 'Thunfisch passt gut in den Salat.', arabic: 'التونة تليق جيدًا مع السلطة.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'أسماك إضافية شائعة',
    german: 'der Lachs',
    pluralWord: 'die Lachse',
    arabic: 'السلمون',
    sentences: [
      { german: 'Lachs ist reich an Omega-3.', arabic: 'السلمون غني بأوميجا 3.' }
    ]
  },
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'أسماك إضافية شائعة',
    german: 'die Sardine',
    pluralWord: 'die Sardinen',
    arabic: 'سمك السردين',
    sentences: [
      { german: 'Sardinen sind kleine, leckere Fische.', arabic: 'السردين سمك صغير ولذيذ.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'أسماك إضافية شائعة',
    german: 'die Makrele',
    pluralWord: 'die Makrelen',
    arabic: 'سمك الماكريل',
    sentences: [
      { german: 'Gebratene Makrele schmeckt sehr kräftig.', arabic: 'الماكريل المقلي طعمه قوي جدًا.' }
    ]
  },

  // ثالثاً: الفسيخ، الرنجة، والأسماك المملحة والمدخنة المصرية
  {
    id: 28,
    categoryNum: 3,
    categoryTitle: 'الفسيخ والرنجة والأسماك المملحة والمدخنة المصرية',
    german: 'der gesalzene Fisch',
    pluralWord: 'die gesalzenen Fische',
    arabic: 'فسيخ (سمك مملح)',
    sentences: [
      { german: 'Gesalzener Fisch ist in Ägypten bekannt.', arabic: 'السمك المملح معروف في مصر.' }
    ]
  },
  {
    id: 29,
    categoryNum: 3,
    categoryTitle: 'الفسيخ والرنجة والأسماك المملحة والمدخنة المصرية',
    german: 'der geräucherte Hering',
    pluralWord: 'die geräucherten Heringe',
    arabic: 'رنجة (سمك مدخن)',
    sentences: [
      { german: 'Geräucherter Hering wird mit Zitrone gegessen.', arabic: 'الرنجة تُؤكل مع الليمون.' }
    ]
  },
  {
    id: 30,
    categoryNum: 3,
    categoryTitle: 'الفسيخ والرنجة والأسماك المملحة والمدخنة المصرية',
    german: 'die Mullets-Salzlake',
    pluralWord: '',
    arabic: 'ملوحة (سمك مالح)',
    sentences: [
      { german: 'Mullets-Salzlake ist eine traditionelle Spezialität.', arabic: 'الملوحة من الأكلات التقليدية المميزة.' }
    ]
  },
  {
    id: 31,
    categoryNum: 3,
    categoryTitle: 'الفسيخ والرنجة والأسماك المملحة والمدخنة المصرية',
    german: 'der gesalzene Sardinen',
    pluralWord: '',
    arabic: 'سردين مملح',
    sentences: [
      { german: 'Gesalzene Sardinen passen gut zu Brot.', arabic: 'السردين المملح يليق جيدًا مع الخبز.' }
    ]
  },
  {
    id: 32,
    categoryNum: 3,
    categoryTitle: 'الفسيخ والرنجة والأسماك المملحة والمدخنة المصرية',
    german: 'der Fischeier / Kaviar',
    pluralWord: 'die Fischeier',
    arabic: 'بطارخ',
    sentences: [
      { german: 'Kaviar gilt als besondere Beilage.', arabic: 'البطارخ تُعد إضافة خاصة.' }
    ]
  },

  // رابعاً: الأجزاء والمنتجات
  {
    id: 33,
    categoryNum: 4,
    categoryTitle: 'الأجزاء والمنتجات',
    german: 'die Flosse',
    pluralWord: 'die Flossen',
    arabic: 'زعنفة السمكة',
    sentences: [
      { german: 'Die Flosse hilft dem Fisch beim Steuern.', arabic: 'الزعنفة تساعد السمكة على التوجيه.' }
    ]
  },
  {
    id: 34,
    categoryNum: 4,
    categoryTitle: 'الأجزاء والمنتجات',
    german: 'der Tentakel',
    pluralWord: 'die Tentakel',
    arabic: 'ذراع / رجل الأخطبوط',
    sentences: [
      { german: 'Der Tentakel ist flexibel und stark.', arabic: 'ذراع الأخطبوط مرن وقوي.' }
    ]
  },
  {
    id: 35,
    categoryNum: 4,
    categoryTitle: 'الأجزاء والمنتجات',
    german: 'das Fischfleisch',
    pluralWord: '',
    arabic: 'لحم السمك',
    sentences: [
      { german: 'Fischfleisch ist leicht verdaulich.', arabic: 'لحم السمك سهل الهضم.' }
    ]
  },
  {
    id: 36,
    categoryNum: 4,
    categoryTitle: 'الأجزاء والمنتجات',
    german: 'das Thunfischfleisch',
    pluralWord: '',
    arabic: 'لحم التونة',
    sentences: [
      { german: 'Thunfischfleisch ist fest und aromatisch.', arabic: 'لحم التونة متماسك وذو نكهة.' }
    ]
  },
  {
    id: 37,
    categoryNum: 4,
    categoryTitle: 'الأجزاء والمنتجات',
    german: 'das Lachsfilet',
    pluralWord: 'die Lachsfilets',
    arabic: 'فيليه السلمون',
    sentences: [
      { german: 'Ich brate das Lachsfilet in der Pfanne.', arabic: 'أحمر فيليه السلمون في المقلاة.' }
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

export default function FischUndMeeresfruechteSentencesPage() {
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

  const filteredData = fishAndSeafoodSentencesData.filter(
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

      <h1 className="page-title">الأسماك والمأكولات البحرية (1 - 37)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن سمك أو مأكولات بحرية أو جملة..."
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