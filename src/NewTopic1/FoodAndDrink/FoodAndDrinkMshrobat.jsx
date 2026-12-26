import React, { useState, useEffect, useRef } from 'react';

const drinksData = [
  // المشروبات الباردة والعصائر — Kalte Getränke & Säfte
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'das Getränk',
    pluralWord: 'die Getränke',
    arabic: 'المشروب',
    sentences: [
      { german: 'Welches Getränk möchtest du bestellen?', arabic: 'أي مشروب تريد أن تطلب؟' },
      { german: 'Kalte Getränke sind im Sommer beliebt.', arabic: 'المشروبات الباردة محبوبة في الصيف.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'das Wasser',
    pluralWord: 'die Wasser',
    arabic: 'الماء',
    sentences: [
      { german: 'Ich trinke jeden Tag genug Wasser.', arabic: 'أشرب ماءً كافيًا كل يوم.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'das Mineralwasser',
    pluralWord: 'die Mineralwässer',
    arabic: 'المياه المعدنية',
    sentences: [
      { german: 'Mineralwasser mit Kohlensäure schmeckt frisch.', arabic: 'المياه المعدنية الغازية طعمها منعش.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'das Leitungswasser',
    pluralWord: '',
    arabic: 'ماء الصنبور',
    sentences: [
      { german: 'In Deutschland trinkt man oft Leitungswasser.', arabic: 'في ألمانيا يشرب الناس كثيرًا ماء الصنبور.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Saft',
    pluralWord: 'die Säfte',
    arabic: 'العصير',
    sentences: [
      { german: 'Der Saft ist frisch gepresst.', arabic: 'العصير معصور طازجًا.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Orangensaft',
    pluralWord: 'die Orangensäfte',
    arabic: 'عصير البرتقال',
    sentences: [
      { german: 'Ich trinke Orangensaft zum Frühstück.', arabic: 'أشرب عصير البرتقال على الفطار.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Apfelsaft',
    pluralWord: 'die Apfelsäfte',
    arabic: 'عصير التفاح',
    sentences: [
      { german: 'Apfelsaft mit Sprudel heißt Apfelschorle.', arabic: 'عصير التفاح مع المياه الغازية يسمى أبفيلشورله.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Traubensaft',
    pluralWord: 'die Traubensäfte',
    arabic: 'عصير العنب',
    sentences: [
      { german: 'Traubensaft schmeckt süß und kräftig.', arabic: 'عصير العنب طعمه حلو وقوي.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Kirschsaft',
    pluralWord: 'die Kirschsäfte',
    arabic: 'عصير الكرز',
    sentences: [
      { german: 'Kirschsaft passt gut zu Desserts.', arabic: 'عصير الكرز يليق جيدًا مع التحلية.' }
    ]
  },
  {
    id: 10,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Mangosaft',
    pluralWord: 'die Mangosäfte',
    arabic: 'عصير المانجو',
    sentences: [
      { german: 'Mangosaft ist dickflüssig und aromatisch.', arabic: 'عصير المانجو كثيف القوام وعطري.' }
    ]
  },
  {
    id: 11,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'die Limonade',
    pluralWord: 'die Limonaden',
    arabic: 'الليمونادة',
    sentences: [
      { german: 'Eine kalte Limonade erfrischt sofort.', arabic: 'الليمونادة الباردة تنعش فورًا.' }
    ]
  },
  {
    id: 12,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'die Cola',
    pluralWord: 'die Colas',
    arabic: 'الكولا',
    sentences: [
      { german: 'Ich nehme eine Cola mit Eis.', arabic: 'آخذ كولا مع ثلج.' }
    ]
  },
  {
    id: 13,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Eistee',
    pluralWord: 'die Eistees',
    arabic: 'الشاي المثلج',
    sentences: [
      { german: 'Pfirsich-Eistee mag ich besonders gern.', arabic: 'أحب الشاي المثلج بالخوخ بشكل خاص.' }
    ]
  },
  {
    id: 14,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Eiskaffee',
    pluralWord: 'die Eiskaffees',
    arabic: 'القهوة المثلجة',
    sentences: [
      { german: 'Im Sommer trinke ich gern Eiskaffee.', arabic: 'في الصيف أحب شرب القهوة المثلجة.' }
    ]
  },
  {
    id: 15,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'die Apfelschorle',
    pluralWord: 'die Apfelschorlen',
    arabic: 'عصير تفاح فوار',
    sentences: [
      { german: 'Apfelschorle ist ein typisches Getränk.', arabic: 'الأبفيلشورله مشروب شائع جدًا.' }
    ]
  },
  {
    id: 16,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'die Milch',
    pluralWord: '',
    arabic: 'الحليب',
    sentences: [
      { german: 'Kalte Milch passt gut zu Müsli.', arabic: 'الحليب البارد يليق جيدًا مع الموسلي.' }
    ]
  },
  {
    id: 17,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Smoothie',
    pluralWord: 'die Smoothies',
    arabic: 'السموذي',
    sentences: [
      { german: 'Ein grüner Smoothie ist voller Vitamine.', arabic: 'السموذي الأخضر مليء بالفيتامينات.' }
    ]
  },
  {
    id: 18,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Milchshake',
    pluralWord: 'die Milchshakes',
    arabic: 'ميلك شيك',
    sentences: [
      { german: 'Er bestellt einen Schokoladen-Milchshake.', arabic: 'هو يطلب ميلك شيك شوكولاتة.' }
    ]
  },
  {
    id: 19,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'das Tonic Water',
    pluralWord: '',
    arabic: 'ماء التونيك',
    sentences: [
      { german: 'Tonic Water schmeckt leicht bitter.', arabic: 'ماء التونيك طعمه مائل للمرارة قليلًا.' }
    ]
  },
  {
    id: 20,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'die Kokosmilch',
    pluralWord: 'die Kokosmilchen',
    arabic: 'حليب جوز الهند',
    sentences: [
      { german: 'Kokosmilch wird oft für Suppen genutzt.', arabic: 'يُستخدم حليب جوز الهند كثيرًا في الشوربة.' }
    ]
  },
  {
    id: 21,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'das Bier',
    pluralWord: 'die Biere',
    arabic: 'البيرة',
    sentences: [
      { german: 'Er bestellt ein kleines Bier.', arabic: 'هو يطلب بيرة صغيرة.' }
    ]
  },
  {
    id: 22,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Wein',
    pluralWord: 'die Weine',
    arabic: 'النبيذ',
    sentences: [
      { german: 'Wein wird oft zum Abendessen serviert.', arabic: 'يُقدم النبيذ غالبًا مع العشاء.' }
    ]
  },
  {
    id: 23,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Rotwein',
    pluralWord: 'die Rotweine',
    arabic: 'النبيذ الأحمر',
    sentences: [
      { german: 'Rotwein passt gut zu dunklem Fleisch.', arabic: 'النبيذ الأحمر يليق جيدًا مع اللحم الداكن.' }
    ]
  },
  {
    id: 24,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Weißwein',
    pluralWord: 'die Weißweine',
    arabic: 'النبيذ الأبيض',
    sentences: [
      { german: 'Weißwein trinkt man meist gekühlt.', arabic: 'يُشرب النبيذ الأبيض غالبًا باردًا.' }
    ]
  },
  {
    id: 25,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Sekt',
    pluralWord: 'die Sekte',
    arabic: 'نبيذ فوار',
    sentences: [
      { german: 'Zum Anstoßen gibt es Sekt.', arabic: 'للنخب يوجد نبيذ فوار.' }
    ]
  },
  {
    id: 26,
    categoryNum: 1,
    categoryTitle: 'المشروبات الباردة والعصائر — Kalte Getränke & Säfte',
    german: 'der Alkohol',
    pluralWord: '',
    arabic: 'الكحول',
    sentences: [
      { german: 'Ich trinke heute keinen Alkohol.', arabic: 'لا أشرب كحولًا اليوم.' }
    ]
  },

  // المشروبات الساخنة — Heiße Getränke
  {
    id: 27,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Tee',
    pluralWord: 'die Tees',
    arabic: 'الشاي',
    sentences: [
      { german: 'Am Abend trinke ich gern Tee.', arabic: 'في المساء أحب شرب الشاي.' }
    ]
  },
  {
    id: 28,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der grüne Tee',
    pluralWord: 'die grünen Tees',
    arabic: 'الشاي الأخضر',
    sentences: [
      { german: 'Grüner Tee soll nicht zu heiß ziehen.', arabic: 'الشاي الأخضر لا يُنقع في ماء شديد السخونة.' }
    ]
  },
  {
    id: 29,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der schwarze Tee',
    pluralWord: 'die schwarzen Tees',
    arabic: 'الشاي الأسود',
    sentences: [
      { german: 'Schwarzer Tee mit Zitrone schmeckt gut.', arabic: 'الشاي الأسود بالليمون طعمه جميل.' }
    ]
  },
  {
    id: 30,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Kräutertee',
    pluralWord: 'die Kräutertees',
    arabic: 'شاي الأعشاب',
    sentences: [
      { german: 'Kräutertee beruhigt den Magen.', arabic: 'شاي الأعشاب يهدئ المعدة.' }
    ]
  },
  {
    id: 31,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Pfefferminztee',
    pluralWord: 'die Pfefferminztees',
    arabic: 'شاي النعناع',
    sentences: [
      { german: 'Pfefferminztee schmeckt frisch und mild.', arabic: 'شاي النعناع طعمه منعش وخفيف.' }
    ]
  },
  {
    id: 32,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Kamillentee',
    pluralWord: 'die Kamillentees',
    arabic: 'شاي البابونج',
    sentences: [
      { german: 'Kamillentee trinkt man gern vor dem Schlaf.', arabic: 'يُشرب شاي البابونج كثيرًا قبل النوم.' }
    ]
  },
  {
    id: 33,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Ingwertee',
    pluralWord: 'die Ingwertees',
    arabic: 'شاي الزنجبيل',
    sentences: [
      { german: 'Ingwertee wärmt bei kaltem Wetter.', arabic: 'شاي الزنجبيل يدفئ في الطقس البارد.' }
    ]
  },
  {
    id: 34,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Chai-Tee',
    pluralWord: 'die Chai-Tees',
    arabic: 'شاي التوابل (تشاي)',
    sentences: [
      { german: 'Chai-Tee duftet nach Zimt und Kardamom.', arabic: 'شاي التوابل تفوح منه رائحة القرفة والحبهان.' }
    ]
  },
  {
    id: 35,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Kaffee',
    pluralWord: 'die Kaffees',
    arabic: 'القهوة',
    sentences: [
      { german: 'Morgens brauche ich einen Kaffee.', arabic: 'في الصباح أحتاج إلى قهوة.' }
    ]
  },
  {
    id: 36,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Milchkaffee',
    pluralWord: 'die Milchkaffees',
    arabic: 'قهوة بالحليب',
    sentences: [
      { german: 'Ich trinke gern einen Milchkaffee.', arabic: 'أحب شرب قهوة بالحليب.' }
    ]
  },
  {
    id: 37,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Espresso',
    pluralWord: 'die Espressos',
    arabic: 'الإسبريسو',
    sentences: [
      { german: 'Nach dem Essen trinke ich einen Espresso.', arabic: 'بعد الأكل أشرب إسبريسو.' }
    ]
  },
  {
    id: 38,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Cappuccino',
    pluralWord: 'die Cappuccinos',
    arabic: 'الكابتشينو',
    sentences: [
      { german: 'Der Cappuccino hat viel Milchschaum.', arabic: 'الكابتشينو عليه رغوة حليب كثيرة.' }
    ]
  },
  {
    id: 39,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Latte Macchiato',
    pluralWord: 'die Latte Macchiatos',
    arabic: 'لاتيه ماكياتو',
    sentences: [
      { german: 'Sie bestellt einen Latte Macchiato im Glas.', arabic: 'هي تطلب لاتيه ماكياتو في كوب زجاجي.' }
    ]
  },
  {
    id: 40,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Kakao',
    pluralWord: 'die Kakaos',
    arabic: 'الكاكاو',
    sentences: [
      { german: 'Kakao wärmt im Winter sehr gut.', arabic: 'الكاكاو يدفئ جدًا في الشتاء.' }
    ]
  },
  {
    id: 41,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'der Kakao mit Milch',
    pluralWord: '',
    arabic: 'كاكاو بالحليب',
    sentences: [
      { german: 'Kinder trinken gern Kakao mit Milch.', arabic: 'الأطفال يحبون شرب الكاكاو بالحليب.' }
    ]
  },
  {
    id: 42,
    categoryNum: 2,
    categoryTitle: 'المشروبات الساخنة — Heiße Getränke',
    german: 'die Heiße Schokolade',
    pluralWord: 'die Heißen Schokoladen',
    arabic: 'الشوكولاتة الساخنة',
    sentences: [
      { german: 'Eine Heiße Schokolade mit Sahne ist lecker.', arabic: 'الشوكولاتة الساخنة بالكريمة لذيذة.' }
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

export default function GetraenkeSentencesPage() {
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

  const filteredData = drinksData.filter(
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

      <h1 className="page-title">المشروبات الباردة والعصائر والساخنة (1 - 42)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن مشروب أو عصير أو قهوة أو جملة..."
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