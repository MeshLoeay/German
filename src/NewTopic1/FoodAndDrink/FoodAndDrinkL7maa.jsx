import React, { useState, useEffect, useRef } from 'react';

const meatPoultryAndColdCutsData = [
  // اللحوم والدواجن — Fleisch & Geflügel
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Fleisch',
    pluralWord: '',
    arabic: 'اللحم',
    sentences: [
      { german: 'Wir kaufen frisches Fleisch beim Metzger.', arabic: 'نشتري لحمًا طازجًا من الجزار.' },
      { german: 'Das Fleisch ist zart und saftig.', arabic: 'اللحم طري وعصاري.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Geflügel',
    pluralWord: '',
    arabic: 'الدواجن',
    sentences: [
      { german: 'Geflügel ist fettärmer als rotes Fleisch.', arabic: 'الدواجن أقل دهونًا من اللحوم الحمراء.' },
      { german: 'Wir essen oft Geflügel am Wochenende.', arabic: 'نأكل الدواجن كثيرًا في نهاية الأسبوع.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Rindfleisch',
    pluralWord: '',
    arabic: 'لحم البقر',
    sentences: [
      { german: 'Rindfleisch braucht etwas länger zum Kochen.', arabic: 'لحم البقر يحتاج وقتًا أطول في الطهي.' },
      { german: 'Ich mache Suppe mit Rindfleisch.', arabic: 'أعمل شوربة بلحم البقر.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Schweinefleisch',
    pluralWord: '',
    arabic: 'لحم الخنزير',
    sentences: [
      { german: 'Schweinefleisch ist in Deutschland weit verbreitet.', arabic: 'لحم الخنزير منتشر جدًا في ألمانيا.' },
      { german: 'Ich kaufe kein Schweinefleisch.', arabic: 'أنا لا أشتري لحم الخنزير.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Lammfleisch',
    pluralWord: '',
    arabic: 'لحم الضأن / الخروف',
    sentences: [
      { german: 'Lammfleisch schmeckt mit Knoblauch sehr gut.', arabic: 'لحم الضأن طعمه جميل جدًا مع الثوم.' },
      { german: 'Wir grillen Lammfleisch im Garten.', arabic: 'نشوي لحم الضأن في الحديقة.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Hackfleisch',
    pluralWord: '',
    arabic: 'اللحم المفروم',
    sentences: [
      { german: 'Für die Soße brauche ich Hackfleisch.', arabic: 'أحتاج لحمًا مفرومًا للصلصة.' },
      { german: 'Wir braten das Hackfleisch mit Zwiebeln.', arabic: 'نشوّح اللحم المفروم مع البصل.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Steak',
    pluralWord: 'die Steaks',
    arabic: 'شرائح اللحم (ستيك)',
    sentences: [
      { german: 'Das Steak ist medium gebraten.', arabic: 'الستيك مطهو بدرجة متوسطة.' },
      { german: 'Ich bestelle ein Steak mit Pommes.', arabic: 'أطلب ستيك مع بطاطس محمرة.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Schnitzel',
    pluralWord: 'die Schnitzel',
    arabic: 'الشنيتزل (بانيه)',
    sentences: [
      { german: 'Schnitzel mit Zitrone schmeckt lecker.', arabic: 'الشنيتزل مع الليمون طعمه لذيذ.' },
      { german: 'Sie paniert das Schnitzel vor dem Braten.', arabic: 'هي تغلف الشنيتزل بالبقسماط قبل القلي.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Hühnerfleisch',
    pluralWord: '',
    arabic: 'لحم الدجاج',
    sentences: [
      { german: 'Hühnerfleisch ist leicht verdaulich.', arabic: 'لحم الدجاج سهل الهضم.' },
      { german: 'Wir schneiden das Hühnerfleisch in Würfel.', arabic: 'نقطّع لحم الدجاج مكعبات.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Hähnchen',
    pluralWord: 'die Hähnchen',
    arabic: 'الفرخة / الدجاج المشوي',
    sentences: [
      { german: 'Das gegrillte Hähnchen duftet toll.', arabic: 'الدجاج المشوي رائحته رائعة.' },
      { german: 'Wir holen ein Hähnchen vom Grill.', arabic: 'نحضر فرخة مشوية من المشواة.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Huhn',
    pluralWord: 'die Hühner',
    arabic: 'الدجاجة',
    sentences: [
      { german: 'Das Huhn läuft auf dem Hof.', arabic: 'الدجاجة تمشي في الفناء.' },
      { german: 'Aus dem Huhn kochen wir Brühe.', arabic: 'نطبخ من الدجاجة مرقًا.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'die Hähnchenschenkel',
    pluralWord: '',
    arabic: 'فخذ دجاج',
    sentences: [
      { german: 'Hähnchenschenkel werden im Ofen knusprig.', arabic: 'أفخاذ الدجاج تصبح مقرمشة في الفرن.' },
      { german: 'Ich würze die Hähnchenschenkel mit Paprika.', arabic: 'أتبل أفخاذ الدجاج بالبابريكا.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'die Pute',
    pluralWord: 'die Puten',
    arabic: 'الديك الرومي',
    sentences: [
      { german: 'Pute hat sehr mageres Fleisch.', arabic: 'الديك الرومي لحمه قليل الدهون جدًا.' },
      { german: 'Wir braten Pute mit Kräutern.', arabic: 'نحمر الديك الرومي بالأعشاب.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'die Ente',
    pluralWord: 'die Enten',
    arabic: 'البطة',
    sentences: [
      { german: 'Ente mit Orangen ist ein Festessen.', arabic: 'البطة بالبرتقال وليمة احتفالية.' },
      { german: 'Die Ente schwimmt auf dem Teich.', arabic: 'البطة تسبح في البركة.' }
    ]
  },

  // إضافات اللحوم والدواجن — Zusätze
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'die Hähnchenbrust',
    pluralWord: 'die Hähnchenbrüste',
    arabic: 'صدر دجاج',
    sentences: [
      { german: 'Hähnchenbrust eignet sich gut für Salat.', arabic: 'صدر الدجاج مناسب جدًا للسلطة.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'die Leber',
    pluralWord: 'die Lebern',
    arabic: 'الكبدة',
    sentences: [
      { german: 'Gebratene Leber mit Zwiebeln ist bekannt.', arabic: 'الكبدة المقلية بالبصل معروفة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'اللحوم والدواجن — Fleisch & Geflügel',
    german: 'das Kalbfleisch',
    pluralWord: '',
    arabic: 'لحم العجل',
    sentences: [
      { german: 'Kalbfleisch ist besonders hell und mild.', arabic: 'لحم العجل فاتح وخفيف بشكل خاص.' }
    ]
  },

  // مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt
  {
    id: 18,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'die Wurst',
    pluralWord: 'die Würste',
    arabic: 'النقانق',
    sentences: [
      { german: 'Die Wurst schmeckt gut mit Senf.', arabic: 'النقانق طعمها جيد مع الخردل.' },
      { german: 'Wir essen Wurst zum Abendbrot.', arabic: 'نأكل نقانق على العشاء.' }
    ]
  },
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'die Bratwurst',
    pluralWord: 'die Bratwürste',
    arabic: 'نقانق مشوية',
    sentences: [
      { german: 'Bratwurst gehört auf den Grill.', arabic: 'النقانق المشوية مكانها على الشواية.' },
      { german: 'Ich nehme eine Bratwurst im Brötchen.', arabic: 'آخذ نقانق مشوية داخل خبز صغير.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'der Schinken',
    pluralWord: 'die Schinken',
    arabic: 'اللحم المقدد / المدخن (غالبًا خنزير)',
    sentences: [
      { german: 'Gekochter Schinken liegt auf dem Brot.', arabic: 'اللحم المدخن المسلوق فوق الخبز.' },
      { german: 'Ich kaufe Schinken in dünnen Scheiben.', arabic: 'أشتري لحمًا مدخنًا في شرائح رفيعة.' }
    ]
  },
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'der Rohschinken',
    pluralWord: 'die Rohschinken',
    arabic: 'لحم مدخن نيء (غالبًا خنزير)',
    sentences: [
      { german: 'Rohschinken hat einen kräftigen Geschmack.', arabic: 'اللحم المدخن النيء له طعم قوي.' },
      { german: 'Rohschinken passt gut zu Melone.', arabic: 'اللحم المدخن النيء يليق جيدًا مع الشمام.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'die Mortadella',
    pluralWord: 'die Mortadellas',
    arabic: 'اللانشون / المرتديلا (غالبًا لحم خنزير أو خليط)',
    sentences: [
      { german: 'Mortadella ist eine feine Brühwurst.', arabic: 'المرتديلا نوع من النقانق الناعمة.' },
      { german: 'Manche Mortadella enthält Pistazien.', arabic: 'بعض المرتديلا تحتوي على فستق.' }
    ]
  },
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'die Geflügelmortadella',
    pluralWord: 'die Geflügelmortadellas',
    arabic: 'لانشون الدواجن (حلال)',
    sentences: [
      { german: 'Geflügelmortadella ist eine gute Alternative.', arabic: 'لانشون الدواجن بديل جيد.' },
      { german: 'Ich esse Geflügelmortadella auf Toast.', arabic: 'آكل لانشون الدواجن على التوست.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'der Fleischkäse',
    pluralWord: 'die Fleischkäse',
    arabic: 'لانشون اللحم الألماني (غالبًا خنزير وبقر)',
    sentences: [
      { german: 'Fleischkäse wird im Ofen gebacken.', arabic: 'لانشون اللحم الألماني يُخبز في الفرن.' },
      { german: 'Warmen Fleischkäse isst man mit Senf.', arabic: 'لانشون اللحم الساخن يُؤكل مع الخردل.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'die Schinkenwurst',
    pluralWord: 'die Schinkenwürste',
    arabic: 'لانشون اللحم المقطع (غالبًا لحم خنزير)',
    sentences: [
      { german: 'Schinkenwurst enthält kleine Fleischstücke.', arabic: 'لانشون اللحم المقطع يحتوي على قطع لحم صغيرة.' },
      { german: 'Wir legen Schinkenwurst aufs Brot.', arabic: 'نضع لانشون اللحم المقطع على الخبز.' }
    ]
  },
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'der Aufschnitt',
    pluralWord: 'die Aufschnitte',
    arabic: 'تشكيلة اللحوم الباردة',
    sentences: [
      { german: 'Der Aufschnitt steht auf dem Frühstückstisch.', arabic: 'تشكيلة اللحوم الباردة على مائدة الفطور.' },
      { german: 'Beim Metzger gibt es gemischten Aufschnitt.', arabic: 'عند الجزار توجد تشكيلة لحوم باردة مشكلة.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'die Salami',
    pluralWord: 'die Salamis',
    arabic: 'السلامي (غالبًا لحم خنزير أو خليط)',
    sentences: [
      { german: 'Salami schmeckt würzig und herzhaft.', arabic: 'السلامي طعمه متبل وغني.' },
      { german: 'Auf der Pizza liegen Scheiben Salami.', arabic: 'على البيتزا توجد شرائح سلامي.' }
    ]
  },

  // إضافات مصنعات اللحوم — Zusätze
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'der Putenaufschnitt',
    pluralWord: '',
    arabic: 'لانشون/شرائح ديك رومي باردة',
    sentences: [
      { german: 'Putenaufschnitt ist leicht und mager.', arabic: 'شرائح الديك الرومي الباردة خفيفة وقليلة الدهون.' }
    ]
  },
  {
    id: 29,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'die Rindersalami',
    pluralWord: 'die Rindersalamis',
    arabic: 'سلامي بقري',
    sentences: [
      { german: 'Rindersalami wird aus Rindfleisch gemacht.', arabic: 'السلامي البقري يُصنع من لحم البقر.' }
    ]
  },
  {
    id: 30,
    categoryNum: 2,
    categoryTitle: 'مصنعات اللحوم والباردة — Wurstwaren & Aufschnitt',
    german: 'der Speck',
    pluralWord: 'die Specke',
    arabic: 'لحم مقدد دهني / بيكون (غالبًا خنزير)',
    sentences: [
      { german: 'Angebratener Speck gibt dem Gericht Aroma.', arabic: 'البيكون المحمر يعطي الطبق نكهة.' }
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

export default function FleischGefluegelUndWurstwarenSentencesPage() {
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

  const filteredData = meatPoultryAndColdCutsData.filter(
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

      <h1 className="page-title">اللحوم والدواجن ومصنعات اللحوم (1 - 30)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن لحوم أو دواجن أو لانشون أو جملة..."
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