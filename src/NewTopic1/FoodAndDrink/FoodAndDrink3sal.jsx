import React, { useState, useEffect, useRef } from 'react';

const honeyJamAndSweetsData = [
  // العسل والمربى — Honig & Marmelade
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'der Honig',
    pluralWord: 'die Honige',
    arabic: 'العسل',
    sentences: [
      { german: 'Ich esse Honig auf dem Brötchen.', arabic: 'آكل العسل على الخبز الصغير.' },
      { german: 'Honig passt gut in warmen Tee.', arabic: 'العسل يليق جيدًا مع الشاي الدافئ.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'der helle Honig',
    pluralWord: '',
    arabic: 'العسل الأبيض',
    sentences: [
      { german: 'Heller Honig schmeckt mild.', arabic: 'العسل الأبيض طعمه خفيف.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'der Blütenhonig',
    pluralWord: '',
    arabic: 'عسل الزهور الفاتح',
    sentences: [
      { german: 'Blütenhonig duftet blumig.', arabic: 'عسل الزهور الفاتح رائحته زهرية.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'der Zuckerrübensirup',
    pluralWord: '',
    arabic: 'العسل الأسود (دبس البنجر)',
    sentences: [
      { german: 'Zuckerrübensirup ist dunkel und dickflüssig.', arabic: 'العسل الأسود داكن وكثيف القوام.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'der dunkle Honig',
    pluralWord: '',
    arabic: 'العسل الداكن',
    sentences: [
      { german: 'Dunkler Honig hat einen kräftigen Geschmack.', arabic: 'العسل الداكن له طعم قوي.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Halva',
    pluralWord: '',
    arabic: 'الحلاوة الطحينية',
    sentences: [
      { german: 'Halva schmeckt süß und nussig.', arabic: 'الحلاوة الطحينية حلوة وبنكهة المكسرات.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'das Sesamkonfekt',
    pluralWord: '',
    arabic: 'حلوى السمسم',
    sentences: [
      { german: 'Sesamkonfekt ist süß und krümelig.', arabic: 'حلوى السمسم حلوة ومتفتتة.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Süßware',
    pluralWord: 'die Süßwaren',
    arabic: 'الحلاوة العادية',
    sentences: [
      { german: 'Süßwaren schmecken besonders zum Tee.', arabic: 'الحلاوة العادية طعمها مميز مع الشاي.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Marmelade',
    pluralWord: 'die Marmeladen',
    arabic: 'المربى',
    sentences: [
      { german: 'Erdbeermarmelade schmeckt sehr süß.', arabic: 'مربى الفراولة طعمها حلو جدًا.' },
      { german: 'Wir kaufen Marmelade im Glas.', arabic: 'نشتري المربى في برطمان.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Erdbeermarmelade',
    pluralWord: 'die Erdbeermarmeladen',
    arabic: 'مربى الفراولة',
    sentences: [
      { german: 'Ich mag Erdbeermarmelade zum Frühstück.', arabic: 'أحب مربى الفراولة على الفطار.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Feigenmarmelade',
    pluralWord: 'die Feigenmarmeladen',
    arabic: 'مربى التين',
    sentences: [
      { german: 'Feigenmarmelade passt gut zu Käse und Brot.', arabic: 'مربى التين تليق جيدًا مع الجبن والخبز.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Aprikosenmarmelade',
    pluralWord: 'die Aprikosenmarmeladen',
    arabic: 'مربى المشمش',
    sentences: [
      { german: 'Aprikosenmarmelade ist leicht säuerlich.', arabic: 'مربى المشمش بها حموضة خفيفة.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Pflaumenmarmelade',
    pluralWord: 'die Pflaumenmarmeladen',
    arabic: 'مربى البرقوق',
    sentences: [
      { german: 'Pflaumenmarmelade schmeckt gut in Pfannkuchen.', arabic: 'مربى البرقوق طعمها رائع في البان كيك.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'das Mus',
    pluralWord: 'die Muse',
    arabic: 'معجون الفاكهة',
    sentences: [
      { german: 'Pflaumenmus passt gut zu Knödeln.', arabic: 'معجون البرقوق يليق جيدًا مع الكنودل.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Kirschmarmelade',
    pluralWord: 'die Kirschmarmeladen',
    arabic: 'مربى الكرز',
    sentences: [
      { german: 'Wir füllen Kuchen mit Kirschmarmelade.', arabic: 'نحشو الكيك بمربى الكرز.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Orangenmarmelade',
    pluralWord: 'die Orangenmarmeladen',
    arabic: 'مربى البرتقال',
    sentences: [
      { german: 'Orangenmarmelade hat eine frische Note.', arabic: 'مربى البرتقال لها لمسة منعشة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Himbeermarmelade',
    pluralWord: 'die Himbeermarmeladen',
    arabic: 'مربى التوت الأحمر',
    sentences: [
      { german: 'Himbeermarmelade schmeckt intensiv nach Beeren.', arabic: 'مربى التوت الأحمر طعمها غني بالتوت.' }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: 'العسل والمربى — Honig & Marmelade',
    german: 'die Konfitüre',
    pluralWord: 'die Konfitüren',
    arabic: 'مربى الفاكهة',
    sentences: [
      { german: 'Die Konfitüre hat große Fruchtstücke.', arabic: 'المربى تحتوي على قطع فاكهة كبيرة.' }
    ]
  },

  // الحلويات — Süßigkeiten & Desserts
  {
    id: 19,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'der Sirup',
    pluralWord: 'die Sirupe',
    arabic: 'الشراب السكري',
    sentences: [
      { german: 'Sirup passt gut zu Pfannkuchen.', arabic: 'الشراب السكري يليق جيدًا مع البان كيك.' }
    ]
  },
  {
    id: 20,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'der Kuchen',
    pluralWord: 'die Kuchen',
    arabic: 'الكعك',
    sentences: [
      { german: 'Der Kuchen ist frisch gebacken.', arabic: 'الكعك مخبوز طازج.' },
      { german: 'Wir essen Kuchen zum Kaffee.', arabic: 'نأكل كعكًا مع القهوة.' }
    ]
  },
  {
    id: 21,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'die Torte',
    pluralWord: 'die Torten',
    arabic: 'التورتة',
    sentences: [
      { german: 'Zum Geburtstag gibt es eine Torte.', arabic: 'في عيد الميلاد توجد تورتة.' },
      { german: 'Die Torte hat eine Sahnefüllung.', arabic: 'التورتة محشوة بالكريمة.' }
    ]
  },
  {
    id: 22,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'der Keks',
    pluralWord: 'die Kekse',
    arabic: 'البسكويت',
    sentences: [
      { german: 'Die Kekse sind knusprig.', arabic: 'البسكويت مقرمش.' },
      { german: 'Ich nehme einen Keks zum Tee.', arabic: 'آخذ بسكويتة مع الشاي.' }
    ]
  },
  {
    id: 23,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'die Schokolade',
    pluralWord: 'die Schokoladen',
    arabic: 'الشوكولاتة',
    sentences: [
      { german: 'Dunkle Schokolade schmeckt mir sehr.', arabic: 'الشوكولاتة الداكنة تعجبني جدًا.' },
      { german: 'Sie kauft eine Tafel Schokolade.', arabic: 'هي تشتري لوح شوكولاتة.' }
    ]
  },
  {
    id: 24,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'das Eis',
    pluralWord: 'die Eis',
    arabic: 'الآيس كريم',
    sentences: [
      { german: 'Im Sommer essen wir gern Eis.', arabic: 'في الصيف نحب أكل الآيس كريم.' },
      { german: 'Ich möchte eine Kugel Vanilleeis.', arabic: 'أريد بولة آيس كريم فانيليا.' }
    ]
  },
  {
    id: 25,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'der Pudding',
    pluralWord: 'die Puddings',
    arabic: 'البودينغ',
    sentences: [
      { german: 'Schokoladenpudding schmeckt kalt am besten.', arabic: 'بودينغ الشوكولاتة طعمه أجمل وهو بارد.' },
      { german: 'Der Pudding ist schön cremig.', arabic: 'البودينغ كريمي جدًا.' }
    ]
  },
  {
    id: 26,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'die Süßigkeiten',
    pluralWord: '',
    arabic: 'الحلويات',
    sentences: [
      { german: 'Kinder lieben Süßigkeiten.', arabic: 'الأطفال يحبون الحلويات.' },
      { german: 'Wir kaufen Süßigkeiten für die Gäste.', arabic: 'نشتري حلويات للضيوف.' }
    ]
  },
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'die Bonbons',
    pluralWord: '',
    arabic: 'الحلوى',
    sentences: [
      { german: 'Sie hat bunte Bonbons in der Tasche.', arabic: 'معها حلوى ملونة في حقيبتها.' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'der Milchreis',
    pluralWord: '',
    arabic: 'الأرز باللبن',
    sentences: [
      { german: 'Milchreis mit Zimt ist mein Favorit.', arabic: 'الأرز باللبن بالقرفة هو المفضل لديّ.' },
      { german: 'Wir kochen Milchreis mit Zucker.', arabic: 'نطبخ الأرز باللبن مع السكر.' }
    ]
  },
  {
    id: 29,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'der Pfannkuchen',
    pluralWord: 'die Pfannkuchen',
    arabic: 'البان كيك',
    sentences: [
      { german: 'Am Sonntag machen wir Pfannkuchen.', arabic: 'يوم الأحد نعمل بان كيك.' },
      { german: 'Pfannkuchen schmecken mit Obst.', arabic: 'البان كيك طعمه لذيذ مع الفاكهة.' }
    ]
  },
  {
    id: 30,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'die Waffel',
    pluralWord: 'die Waffeln',
    arabic: 'الوافل',
    sentences: [
      { german: 'Eine warme Waffel mit Puderzucker duftet toll.', arabic: 'وافل دافئ مع سكر بودرة رائحته رائعة.' }
    ]
  },
  {
    id: 31,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'der Donut',
    pluralWord: 'die Donuts',
    arabic: 'الدونات',
    sentences: [
      { german: 'Der Donut hat eine bunte Glasur.', arabic: 'الدونات عليه طبقة تزيين ملونة.' }
    ]
  },
  {
    id: 32,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'das Plätzchen',
    pluralWord: 'die Plätzchen',
    arabic: 'بسكويت صغير',
    sentences: [
      { german: 'Im Winter backen wir Plätzchen.', arabic: 'في الشتاء نخبز بسكويتًا صغيرًا.' }
    ]
  },
  {
    id: 33,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'das Dessert',
    pluralWord: 'die Desserts',
    arabic: 'التحلية',
    sentences: [
      { german: 'Was gibt es heute als Dessert?', arabic: 'ماذا يوجد اليوم كتحلية؟' }
    ]
  },
  {
    id: 34,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'der Karamell',
    pluralWord: '',
    arabic: 'الكراميل',
    sentences: [
      { german: 'Karamell gibt dem Pudding eine feine Süße.', arabic: 'الكراميل يعطي البودينغ حلاوة ناعمة.' }
    ]
  },
  {
    id: 35,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'die Praline',
    pluralWord: 'die Pralinen',
    arabic: 'شوكولاتة محشوة',
    sentences: [
      { german: 'Eine Schachtel Pralinen ist ein schönes Geschenk.', arabic: 'علبة شوكولاتة محشوة هدية جميلة.' }
    ]
  },
  {
    id: 36,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'die Schlagsahne',
    pluralWord: '',
    arabic: 'الكريمة المخفوقة',
    sentences: [
      { german: 'Schlagsahne passt gut auf heißen Kakao.', arabic: 'الكريمة المخفوقة تليق جيدًا مع الكاكاو الساخن.' }
    ]
  },
  {
    id: 37,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'das Gebäck',
    pluralWord: 'die Gebäcke',
    arabic: 'المعجنات الحلوة',
    sentences: [
      { german: 'Beim Bäcker gibt es frisches Gebäck.', arabic: 'عند الخباز توجد مخبوزات طازجة.' }
    ]
  },
  {
    id: 38,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'das Croissant',
    pluralWord: 'die Croissants',
    arabic: 'الكرواسون',
    sentences: [
      { german: 'Ein warmes Croissant schmeckt morgens super.', arabic: 'كرواسون دافئ طعمه رائع في الصباح.' }
    ]
  },
  {
    id: 39,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'die Götterspeise',
    pluralWord: 'die Götterspeisen',
    arabic: 'الجيلي',
    sentences: [
      { german: 'Rote Götterspeise ist bei Kindern beliebt.', arabic: 'الجيلي الأحمر محبوب عند الأطفال.' }
    ]
  },
  {
    id: 40,
    categoryNum: 2,
    categoryTitle: 'الحلويات — Süßigkeiten & Desserts',
    german: 'das Gelee',
    pluralWord: 'die Gelees',
    arabic: 'هلام الفاكهة',
    sentences: [
      { german: 'Das Gelee schmeckt fruchtig und süß.', arabic: 'هلام الفاكهة طعمه فاكهي وحلو.' }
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

export default function HonigMarmeladeUndSuessigkeitenSentencesPage() {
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

  const filteredData = honeyJamAndSweetsData.filter(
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

      <h1 className="page-title">العسل والمربى والحلويات (1 - 40)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن عسل أو مربى أو حلويات أو جملة..."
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