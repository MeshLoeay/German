import React, { useState, useEffect, useRef } from 'react';

const kitchenAppliancesData = [
  // 1. الأجهزة الكبيرة — Großgeräte
  {
    id: 1,
    categoryNum: 1,
    categoryTitle: 'الأجهزة الكبيرة — Großgeräte',
    german: 'der Herd',
    pluralWord: 'die Herde',
    arabic: 'بوتاجاز / موقد',
    sentences: [
      { german: 'Ich schalte den Herd auf Stufe drei.', arabic: 'أشغّل البوتاجاز على الدرجة الثالثة.' }
    ]
  },
  {
    id: 2,
    categoryNum: 1,
    categoryTitle: 'الأجهزة الكبيرة — Großgeräte',
    german: 'der Ofen',
    pluralWord: 'die Öfen',
    arabic: 'فرن',
    sentences: [
      { german: 'Der Ofen muss vorgeheizt werden.', arabic: 'يجب تسخين الفرن مسبقًا.' }
    ]
  },
  {
    id: 3,
    categoryNum: 1,
    categoryTitle: 'الأجهزة الكبيرة — Großgeräte',
    german: 'der Backofen',
    pluralWord: 'die Backöfen',
    arabic: 'فرن الخبز والشواء',
    sentences: [
      { german: 'Der Kuchen ist im Backofen.', arabic: 'الكيكة داخل فرن الخبز.' }
    ]
  },
  {
    id: 4,
    categoryNum: 1,
    categoryTitle: 'الأجهزة الكبيرة — Großgeräte',
    german: 'die Mikrowelle',
    pluralWord: 'die Mikrowellen',
    arabic: 'ميكروويف',
    sentences: [
      { german: 'Ich wärme das Essen in der Mikrowelle auf.', arabic: 'أعيد تسخين الطعام في الميكروويف.' }
    ]
  },
  {
    id: 5,
    categoryNum: 1,
    categoryTitle: 'الأجهزة الكبيرة — Großgeräte',
    german: 'der Kühlschrank',
    pluralWord: 'die Kühlschränke',
    arabic: 'ثلاجة',
    sentences: [
      { german: 'Die Milch steht im Kühlschrank.', arabic: 'الحليب موجود في الثلاجة.' }
    ]
  },
  {
    id: 6,
    categoryNum: 1,
    categoryTitle: 'الأجهزة الكبيرة — Großgeräte',
    german: 'der Gefrierschrank',
    pluralWord: 'die Gefrierschränke',
    arabic: 'ديب فريزر / مجمد',
    sentences: [
      { german: 'Das Fleisch liegt im Gefrierschrank.', arabic: 'اللحم موجود في الديب فريزر.' }
    ]
  },
  {
    id: 7,
    categoryNum: 1,
    categoryTitle: 'الأجهزة الكبيرة — Großgeräte',
    german: 'die Spülmaschine',
    pluralWord: 'die Spülmaschinen',
    arabic: 'غسالة أطباق',
    sentences: [
      { german: 'Wir räumen die Spülmaschine aus.', arabic: 'نفرّغ غسالة الأطباق.' }
    ]
  },
  {
    id: 8,
    categoryNum: 1,
    categoryTitle: 'الأجهزة الكبيرة — Großgeräte',
    german: 'der Geschirrspüler',
    pluralWord: 'die Geschirrspüler',
    arabic: 'غسالة أطباق (تسمية شائعة)',
    sentences: [
      { german: 'Der Geschirrspüler läuft gerade.', arabic: 'غسالة الأطباق تعمل الآن.' }
    ]
  },
  {
    id: 9,
    categoryNum: 1,
    categoryTitle: 'الأجهزة الكبيرة — Großgeräte',
    german: 'die Dunstabzugshaube',
    pluralWord: 'die Dunstabzugshauben',
    arabic: 'شفاط المطبخ',
    sentences: [
      { german: 'Mach bitte die Dunstabzugshaube an.', arabic: 'شغّل شفاط المطبخ من فضلك.' }
    ]
  },

  // 2. أجهزة الطهي والشواء — Kochen & Grillen
  {
    id: 10,
    categoryNum: 2,
    categoryTitle: 'أجهزة الطهي والشواء — Kochen & Grillen',
    german: 'die Heißluftfritteuse',
    pluralWord: 'die Heißluftfritteusen',
    arabic: 'قلاية هوائية (إير فراير)',
    sentences: [
      { german: 'In der Heißluftfritteuse braucht man kaum Öl.', arabic: 'في القلاية الهوائية نحتاج زيتًا قليلًا جدًا.' }
    ]
  },
  {
    id: 11,
    categoryNum: 2,
    categoryTitle: 'أجهزة الطهي والشواء — Kochen & Grillen',
    german: 'der Grill',
    pluralWord: 'die Grills',
    arabic: 'شواية كهربائية',
    sentences: [
      { german: 'Wir grillen Hähnchen auf dem Grill.', arabic: 'نشوي دجاجًا على الشواية.' }
    ]
  },
  {
    id: 12,
    categoryNum: 2,
    categoryTitle: 'أجهزة الطهي والشواء — Kochen & Grillen',
    german: 'der Tischgrill',
    pluralWord: 'die Tischgrills',
    arabic: 'شواية طاولة كهربائية',
    sentences: [
      { german: 'Der Tischgrill steht mitten auf dem Tisch.', arabic: 'شواية الطاولة في منتصف المائدة.' }
    ]
  },
  {
    id: 13,
    categoryNum: 2,
    categoryTitle: 'أجهزة الطهي والشواء — Kochen & Grillen',
    german: 'der Reiskocher',
    pluralWord: 'die Reiskocher',
    arabic: 'حلة طهي الأرز الكهربائية',
    sentences: [
      { german: 'Der Reiskocher schaltet sich automatisch ab.', arabic: 'طباخ الأرز ينطفئ تلقائيًا.' }
    ]
  },
  {
    id: 14,
    categoryNum: 2,
    categoryTitle: 'أجهزة الطهي والشواء — Kochen & Grillen',
    german: 'der Eierkocher',
    pluralWord: 'die Eierkocher',
    arabic: 'سلاّقة البيض الكهربائية',
    sentences: [
      { german: 'Im Eierkocher werden die Eier perfekt.', arabic: 'في سلاّقة البيض يصبح البيض مثاليًا.' }
    ]
  },
  {
    id: 15,
    categoryNum: 2,
    categoryTitle: 'أجهزة الطهي والشواء — Kochen & Grillen',
    german: 'der Sandwichmaker',
    pluralWord: 'die Sandwichmaker',
    arabic: 'صانعة الساندويتشات',
    sentences: [
      { german: 'Ich mache warme Sandwiches im Sandwichmaker.', arabic: 'أُعد ساندويتشات ساخنة في صانعة الساندويتش.' }
    ]
  },
  {
    id: 16,
    categoryNum: 2,
    categoryTitle: 'أجهزة الطهي والشواء — Kochen & Grillen',
    german: 'der Toaster',
    pluralWord: 'die Toaster',
    arabic: 'محمصة خبز (توستر)',
    sentences: [
      { german: 'Der Toaster röstet das Brot schnell.', arabic: 'التوستر يحمّص الخبز بسرعة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 2,
    categoryTitle: 'أجهزة الطهي والشواء — Kochen & Grillen',
    german: 'der Dampfgarer',
    pluralWord: 'die Dampfgarer',
    arabic: 'طباخ بالبخار',
    sentences: [
      { german: 'Im Dampfgarer bleiben Vitamine erhalten.', arabic: 'في الطباخ بالبخار تبقى الفيتامينات محفوظة.' }
    ]
  },

  // 3. أجهزة التحضير والخلط والفرم — Mixen & Zerkleinern
  {
    id: 18,
    categoryNum: 3,
    categoryTitle: 'أجهزة التحضير والخلط والفرم — Mixen & Zerkleinern',
    german: 'der Mixer',
    pluralWord: 'die Mixer',
    arabic: 'خلاط كهربائي',
    sentences: [
      { german: 'Wir pürieren die Suppe mit dem Mixer.', arabic: 'نخلط الشوربة بالخلاط.' }
    ]
  },
  {
    id: 19,
    categoryNum: 3,
    categoryTitle: 'أجهزة التحضير والخلط والفرم — Mixen & Zerkleinern',
    german: 'der Standmixer',
    pluralWord: 'die Standmixer',
    arabic: 'خلاط الكوكتيل الدورقي',
    sentences: [
      { german: 'Im Standmixer mache ich Smoothies.', arabic: 'في الخلاط الدورقي أُعد السموذي.' }
    ]
  },
  {
    id: 20,
    categoryNum: 3,
    categoryTitle: 'أجهزة التحضير والخلط والفرم — Mixen & Zerkleinern',
    german: 'der Stabmixer',
    pluralWord: 'die Stabmixer',
    arabic: 'هاند بلندر (خلاط يدوي)',
    sentences: [
      { german: 'Der Stabmixer ist praktisch für heiße Soßen.', arabic: 'الهاند بلندر عملي للصلصات الساخنة.' }
    ]
  },
  {
    id: 21,
    categoryNum: 3,
    categoryTitle: 'أجهزة التحضير والخلط والفرم — Mixen & Zerkleinern',
    german: 'die Küchenmaschine',
    pluralWord: 'die Küchenmaschinen',
    arabic: 'عجانة / محضر طعام (كبة)',
    sentences: [
      { german: 'Die Küchenmaschine knetet den Teig.', arabic: 'محضر الطعام يعجن العجين.' }
    ]
  },
  {
    id: 22,
    categoryNum: 3,
    categoryTitle: 'أجهزة التحضير والخلط والفرم — Mixen & Zerkleinern',
    german: 'das Handrührgerät',
    pluralWord: 'die Handrührgeräte',
    arabic: 'مضرب بيض كهربائي',
    sentences: [
      { german: 'Ich schlage die Sahne mit dem Handrührgerät.', arabic: 'أخفق الكريمة بمضرب البيض الكهربائي.' }
    ]
  },
  {
    id: 23,
    categoryNum: 3,
    categoryTitle: 'أجهزة التحضير والخلط والفرم — Mixen & Zerkleinern',
    german: 'der Fleischwolf',
    pluralWord: 'die Fleischwölfe',
    arabic: 'مفرمة لحوم',
    sentences: [
      { german: 'Wir wolfen das Fleisch mit dem Fleischwolf.', arabic: 'نفرم اللحم بمفرمة اللحوم.' }
    ]
  },
  {
    id: 24,
    categoryNum: 3,
    categoryTitle: 'أجهزة التحضير والخلط والفرم — Mixen & Zerkleinern',
    german: 'der Entsafter',
    pluralWord: 'die Entsafter',
    arabic: 'عصارة فواكه',
    sentences: [
      { german: 'Der Entsafter presst frischen Apfelsaft.', arabic: 'عصارة الفواكه تعصر عصير تفاح طازجًا.' }
    ]
  },
  {
    id: 25,
    categoryNum: 3,
    categoryTitle: 'أجهزة التحضير والخلط والفرم — Mixen & Zerkleinern',
    german: 'die Zitruspresse elektrisch',
    pluralWord: '',
    arabic: 'عصارة حمضيات كهربائية',
    sentences: [
      { german: 'Mit der Zitruspresse mache ich Orangensaft.', arabic: 'بعصارة الحمضيات أُعد عصير برتقال.' }
    ]
  },

  // 4. أجهزة المشروبات والمياه — Kaffee, Tee & Wasser
  {
    id: 26,
    categoryNum: 4,
    categoryTitle: 'أجهزة المشروبات والمياه — Kaffee, Tee & Wasser',
    german: 'der Wasserkocher',
    pluralWord: 'die Wasserkocher',
    arabic: 'غلاية مياه (كاتيل)',
    sentences: [
      { german: 'Der Wasserkocher kocht das Wasser schnell.', arabic: 'الغلاية تغلي الماء بسرعة.' }
    ]
  },
  {
    id: 27,
    categoryNum: 4,
    categoryTitle: 'أجهزة المشروبات والمياه — Kaffee, Tee & Wasser',
    german: 'die Kaffeemaschine',
    pluralWord: 'die Kaffeemaschinen',
    arabic: 'ماكينة قهوة',
    sentences: [
      { german: 'Die Kaffeemaschine ist morgens mein Retter.', arabic: 'ماكينة القهوة منقذي في الصباح.' }
    ]
  },
  {
    id: 28,
    categoryNum: 4,
    categoryTitle: 'أجهزة المشروبات والمياه — Kaffee, Tee & Wasser',
    german: 'die Kaffeemühle',
    pluralWord: 'die Kaffeemühlen',
    arabic: 'مطحنة قهوة',
    sentences: [
      { german: 'Ich mahle die Bohnen in der Kaffeemühle.', arabic: 'أطحن الحبوب في مطحنة القهوة.' }
    ]
  },
  {
    id: 29,
    categoryNum: 4,
    categoryTitle: 'أجهزة المشروبات والمياه — Kaffee, Tee & Wasser',
    german: 'der Milchaufschäumer',
    pluralWord: 'die Milchaufschäumer',
    arabic: 'صانع رغوة الحليب',
    sentences: [
      { german: 'Der Milchaufschäumer macht Schaum für Cappuccino.', arabic: 'صانع الرغوة يعمل رغوة للكابتشينو.' }
    ]
  },
  {
    id: 30,
    categoryNum: 4,
    categoryTitle: 'أجهزة المشروبات والمياه — Kaffee, Tee & Wasser',
    german: 'der Wasserfilter',
    pluralWord: 'die Wasserfilter',
    arabic: 'فلتر مياه',
    sentences: [
      { german: 'Wir wechseln den Wasserfilter jeden Monat.', arabic: 'نغيّر فلتر المياه كل شهر.' }
    ]
  },

  // 5. أجهزة القياس والتنظيف والسلامة — Messen, Reinigung & Sicherheit
  {
    id: 31,
    categoryNum: 5,
    categoryTitle: 'أجهزة القياس والتنظيف والسلامة — Messen & Reinigung',
    german: 'die Küchenwaage',
    pluralWord: 'die Küchenwaagen',
    arabic: 'ميزان مطبخ رقمي',
    sentences: [
      { german: 'Die Küchenwaage zeigt das Gewicht genau.', arabic: 'ميزان المطبخ يظهر الوزن بدقة.' }
    ]
  },
  {
    id: 32,
    categoryNum: 5,
    categoryTitle: 'أجهزة القياس والتنظيف والسلامة — Messen & Reinigung',
    german: 'das Fleischthermometer',
    pluralWord: 'die Fleischthermometer',
    arabic: 'ميزان حرارة اللحوم',
    sentences: [
      { german: 'Das Fleischthermometer misst die Kerntemperatur.', arabic: 'ميزان حرارة اللحوم يقيس الحرارة الداخلية.' }
    ]
  },
  {
    id: 33,
    categoryNum: 5,
    categoryTitle: 'أجهزة القياس والتنظيف والسلامة — Messen & Reinigung',
    german: 'der Spülmaschinentab',
    pluralWord: 'die Spülmaschinentabs',
    arabic: 'قرص غسالة الأطباق',
    sentences: [
      { german: 'Ich lege einen Spülmaschinentab ins Fach.', arabic: 'أضع قرص غسالة الأطباق في الدرج.' }
    ]
  },
  {
    id: 34,
    categoryNum: 5,
    categoryTitle: 'أجهزة القياس والتنظيف والسلامة — Messen & Reinigung',
    german: 'der Stabstaubsauger',
    pluralWord: 'die Stabstaubsauger',
    arabic: 'مكنسة المطبخ اللاسلكية',
    sentences: [
      { german: 'Mit dem Stabstaubsauger sauge ich Krümel auf.', arabic: 'بالمكنسة اللاسلكية أشفط الفتات.' }
    ]
  },
  {
    id: 35,
    categoryNum: 5,
    categoryTitle: 'أجهزة القياس والتنظيف والسلامة — Messen & Reinigung',
    german: 'der Mückenvernichter',
    pluralWord: 'die Mückenvernichter',
    arabic: 'صاعق الحشرات الكهربائي',
    sentences: [
      { german: 'Im Sommer hängt der Mückenvernichter am Fenster.', arabic: 'في الصيف يعلّق صاعق الحشرات عند النافذة.' }
    ]
  },
  {
    id: 36,
    categoryNum: 5,
    categoryTitle: 'أجهزة القياس والتنظيف والسلامة — Messen & Reinigung',
    german: 'der Standventilator',
    pluralWord: 'die Standventilatoren',
    arabic: 'مروحة المطبخ',
    sentences: [
      { german: 'Der Standventilator sorgt für frische Luft.', arabic: 'المروحة توفر هواءً منعشًا.' }
    ]
  },
  {
    id: 37,
    categoryNum: 5,
    categoryTitle: 'أجهزة القياس والتنظيف والسلامة — Messen & Reinigung',
    german: 'die Eismaschine',
    pluralWord: 'die Eismaschinen',
    arabic: 'ماكينة صنع الآيس كريم',
    sentences: [
      { german: 'In der Eismaschine wird Eiscreme cremig.', arabic: 'في ماكينة الآيس كريم يصبح البوظة كريميًا.' }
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

export default function KuechengeraeteSentencesPage() {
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

  const filteredData = kitchenAppliancesData.filter(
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

      <h1 className="page-title">أجهزة المطبخ (1 - 37)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن جهاز مطبخ أو جملة..."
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