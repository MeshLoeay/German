import React, { useEffect, useRef, useState } from 'react';

// القسم 5: المطاعم والمقاهي وطلب الطعام (Restaurant, Café & Bestellungen) - ترقيم من 1 إلى 30
const restaurantsAndCafeSectionData = [
  {
    id: 1,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Restaurant',
    arabic: 'المطعم',
    sentences: [
      { german: 'Das Restaurant ist abends immer voll.', arabic: 'المطعم يكون ممتلئًا دائمًا في المساء.' },
      { german: 'Wir gehen heute Abend ins Restaurant.', arabic: 'نذهب الليلة إلى المطعم.' }
    ]
  },
  {
    id: 2,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Speisekarte',
    arabic: 'قائمة الطعام',
    sentences: [
      { german: 'Können wir bitte die Speisekarte haben?', arabic: 'هل يمكننا قائمة الطعام من فضلكم؟' },
      { german: 'In der Speisekarte stehen viele Gerichte.', arabic: 'في قائمة الطعام أطباق كثيرة.' }
    ]
  },
  {
    id: 3,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Bestellung',
    arabic: 'الطلب',
    sentences: [
      { german: 'Die Bestellung kommt in zehn Minuten.', arabic: 'الطلب سيصل خلال عشر دقائق.' },
      { german: 'Ich möchte meine Bestellung ändern.', arabic: 'أود تعديل طلبي.' }
    ]
  },
  {
    id: 4,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'der Kellner',
    arabic: 'الجرسون / النادل',
    sentences: [
      { german: 'Der Kellner bringt uns zwei Getränke.', arabic: 'الجرسون يحضر لنا مشروبين.' },
      { german: 'Der Kellner empfiehlt die Suppe.', arabic: 'الجرسون يرشّح الشوربة.' }
    ]
  },
  {
    id: 5,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Kellnerin',
    arabic: 'الجرسونة / النادلة',
    sentences: [
      { german: 'Die Kellnerin ist sehr freundlich.', arabic: 'النادلة لطيفة جدًا.' },
      { german: 'Wir fragen die Kellnerin nach dem Preis.', arabic: 'نسأل النادلة عن السعر.' }
    ]
  },
  {
    id: 6,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Frühstück',
    arabic: 'وجبة الإفطار',
    sentences: [
      { german: 'Das Frühstück ist schon fertig.', arabic: 'الإفطار جاهز بالفعل.' },
      { german: 'Um acht Uhr essen wir Frühstück.', arabic: 'في الثامنة نتناول الإفطار.' }
    ]
  },
  {
    id: 7,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Mittagessen',
    arabic: 'وجبة الغداء',
    sentences: [
      { german: 'Was gibt es heute zum Mittagessen?', arabic: 'ماذا يوجد اليوم على الغداء؟' },
      { german: 'Wir machen eine Pause für das Mittagessen.', arabic: 'نأخذ استراحة للغداء.' }
    ]
  },
  {
    id: 8,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Abendessen',
    arabic: 'وجبة العشاء',
    sentences: [
      { german: 'Das Abendessen war sehr lecker.', arabic: 'العشاء كان لذيذًا جدًا.' },
      { german: 'Wann ist das Abendessen?', arabic: 'متى موعد العشاء؟' }
    ]
  },
  {
    id: 9,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Buffet',
    arabic: 'البوفيه المفتوح',
    sentences: [
      { german: 'Am Buffet kann man sich selbst bedienen.', arabic: 'في البوفيه يمكنك خدمة نفسك.' },
      { german: 'Das Buffet hat eine große Auswahl.', arabic: 'البوفيه فيه تشكيلة كبيرة.' }
    ]
  },
  {
    id: 10,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Rechnung',
    arabic: 'الفاتورة / الحساب',
    sentences: [
      { german: 'Die Rechnung bitte, wir möchten zahlen.', arabic: 'الحساب من فضلك، نريد أن ندفع.' },
      { german: 'Stimmt die Rechnung so?', arabic: 'هل الحساب مضبوط هكذا؟' }
    ]
  },
  {
    id: 11,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Vorspeise',
    arabic: 'المقبلات',
    sentences: [
      { german: 'Als Vorspeise nehmen wir Salat.', arabic: 'كمقبلات نأخذ سلطة.' },
      { german: 'Die Vorspeise schmeckt frisch.', arabic: 'المقبلات طعمها طازج.' }
    ]
  },
  {
    id: 12,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Hauptgericht',
    arabic: 'الطبق الرئيسي',
    sentences: [
      { german: 'Welches Hauptgericht hast du bestellt?', arabic: 'أي طبق رئيسي طلبت؟' },
      { german: 'Das Hauptgericht kommt gleich.', arabic: 'الطبق الرئيسي سيأتي حالًا.' }
    ]
  },
  {
    id: 13,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Nachspeise / das Dessert',
    arabic: 'التحلية / الحلوى',
    sentences: [
      { german: 'Möchten Sie noch eine Nachspeise?', arabic: 'هل تريدون تحلية إضافية؟' },
      { german: 'Das Dessert ist mein Lieblingsteil.', arabic: 'الحلوى هي الجزء المفضل لدي.' }
    ]
  },
  {
    id: 14,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Getränk',
    arabic: 'المشروب',
    sentences: [
      { german: 'Ein kaltes Getränk wäre jetzt super.', arabic: 'مشروب بارد سيكون رائعًا الآن.' },
      { german: 'Welche Getränke haben Sie?', arabic: 'ما المشروبات المتوفرة لديكم؟' }
    ]
  },
  {
    id: 15,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'der Tisch',
    arabic: 'الطاولة',
    sentences: [
      { german: 'Der Tisch am Fenster ist frei.', arabic: 'الطاولة التي عند الشباك خالية.' },
      { german: 'Wir brauchen einen Tisch für zwei.', arabic: 'نحتاج طاولة لشخصين.' }
    ]
  },
  {
    id: 16,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Empfehlung',
    arabic: 'الترشيح / التوصية',
    sentences: [
      { german: 'Was ist Ihre Empfehlung des Tages?', arabic: 'ما هو ترشيحكم لليوم؟' },
      { german: 'Danke für die gute Empfehlung.', arabic: 'شكرًا على التوصية الجيدة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Spezialität',
    arabic: 'طبق مميز / تخصص محلي',
    sentences: [
      { german: 'Wir probieren eine lokale Spezialität.', arabic: 'نجرب طبقًا محليًا مميزًا.' },
      { german: 'Diese Spezialität ist berühmt.', arabic: 'هذا التخصص مشهور.' }
    ]
  },
  {
    id: 18,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'vegetarisch',
    arabic: 'نباتي',
    sentences: [
      { german: 'Haben Sie ein vegetarisches Gericht?', arabic: 'هل لديكم طبق نباتي؟' },
      { german: 'Ich esse heute vegetarisch.', arabic: 'آكل اليوم أكلًا نباتيًا.' }
    ]
  },
  {
    id: 19,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Café',
    arabic: 'المقهى / الكافيه',
    sentences: [
      { german: 'Wir treffen uns nach der Arbeit im Café.', arabic: 'نتقابل بعد الشغل في المقهى.' },
      { german: 'Das Café hat eine schöne Terrasse.', arabic: 'المقهى له تراس جميل.' }
    ]
  },
  {
    id: 20,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'der Kaffee',
    arabic: 'القهوة',
    sentences: [
      { german: 'Ich trinke morgens gern einen Kaffee.', arabic: 'أحب شرب قهوة صباحًا.' },
      { german: 'Einen Kaffee mit Milch, bitte.', arabic: 'قهوة بالحليب من فضلك.' }
    ]
  },
  {
    id: 21,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'der Espresso',
    arabic: 'إسبريسو',
    sentences: [
      { german: 'Ein doppelter Espresso macht mich wach.', arabic: 'إسبريسو مزدوج يصحيني.' },
      { german: 'Möchtest du einen Espresso nach dem Essen?', arabic: 'هل تريد إسبريسو بعد الأكل؟' }
    ]
  },
  {
    id: 22,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'der Cappuccino',
    arabic: 'كابتشينو',
    sentences: [
      { german: 'Der Cappuccino hat viel Milchschaum.', arabic: 'الكابتشينو فيه رغوة حليب كثيرة.' },
      { german: 'Wir bestellen zwei Cappuccinos.', arabic: 'نطلب اثنين كابتشينو.' }
    ]
  },
  {
    id: 23,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'der Tee',
    arabic: 'الشاي',
    sentences: [
      { german: 'Ich nehme lieber einen heißen Tee.', arabic: 'أفضل شايًا ساخنًا.' },
      { german: 'Haben Sie grünen Tee oder Pfefferminztee?', arabic: 'هل لديكم شاي أخضر أو شاي بالنعناع؟' }
    ]
  },
  {
    id: 24,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'der Kuchen',
    arabic: 'الكيك / التورتة',
    sentences: [
      { german: 'Der Kuchen sieht sehr lecker aus.', arabic: 'الكيك شكله لذيذ جدًا.' },
      { german: 'Ein Stück Schokoladenkuchen, bitte.', arabic: 'قطعة كيك بالشوكولاتة من فضلك.' }
    ]
  },
  {
    id: 25,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Croissant',
    arabic: 'الكرواسون',
    sentences: [
      { german: 'Ein frisches Croissant zum Kaffee ist perfekt.', arabic: 'كرواسون طازج مع القهوة مثالي.' },
      { german: 'Haben Sie noch warme Croissants?', arabic: 'هل يوجد لديكم كرواسون دافئ؟' }
    ]
  },
  {
    id: 26,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'der Milchschaum',
    arabic: 'رغوة الحليب',
    sentences: [
      { german: 'Ich mag meinen Kaffee mit viel Milchschaum.', arabic: 'أحب قهوتي برغوة حليب كثيرة.' },
      { german: 'Der Milchschaum ist cremig.', arabic: 'رغوة الحليب كريمية.' }
    ]
  },
  {
    id: 27,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Tasse',
    arabic: 'الفنجان / الكوب',
    sentences: [
      { german: 'Darf ich noch eine Tasse Kaffee haben?', arabic: 'هل يمكنني فنجان قهوة آخر؟' },
      { german: 'Die Tasse ist noch sehr heiß.', arabic: 'الفنجان ما زال ساخنًا جدًا.' }
    ]
  },
  {
    id: 28,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'zum Mitnehmen',
    arabic: 'تيك أواي / للسفر',
    sentences: [
      { german: 'Einen Kaffee zum Mitnehmen, bitte.', arabic: 'قهوة تيك أواي من فضلك.' },
      { german: 'Ist der Kuchen zum Mitnehmen verpackt?', arabic: 'هل الكيك مغلف للسفر؟' }
    ]
  },
  {
    id: 29,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'das Trinkgeld',
    arabic: 'البقشيش / الإكرامية',
    sentences: [
      { german: 'Das Trinkgeld liegt auf dem Tisch.', arabic: 'البقشيش على الطاولة.' },
      { german: 'Stimmt so, der Rest ist Trinkgeld.', arabic: 'تمام هكذا، والباقي بقشيش.' }
    ]
  },
  {
    id: 30,
    categoryNum: 5,
    categoryTitle: 'المطاعم والمقاهي وطلب الطعام',
    german: 'die Kaffeemaschine',
    arabic: 'ماكينة القهوة',
    sentences: [
      { german: 'Die Kaffeemaschine macht heute Lärm.', arabic: 'ماكينة القهوة تعمل صوتًا اليوم.' },
      { german: 'Im Café steht eine große Kaffeemaschine.', arabic: 'في المقهى توجد ماكينة قهوة كبيرة.' }
    ]
  }
];

function RestaurantCafeSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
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

export default function RestaurantsAndCafeSectionPage() {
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

  const filteredData = restaurantsAndCafeSectionData.filter(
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

      <h1 className="page-title">المطاعم والمقاهي وطلب الطعام (1 - 30)</h1>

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
                      <RestaurantCafeSentenceRow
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