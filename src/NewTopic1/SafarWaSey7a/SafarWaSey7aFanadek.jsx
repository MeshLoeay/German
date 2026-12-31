import React, { useEffect, useRef, useState } from 'react';

// القسم 3: الفنادق والإقامة (Hotels & Unterkunft) - ترقيم من 1 إلى 32
const hotelsSectionData = [
  {
    id: 1,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'das Hotel',
    arabic: 'الفندق',
    sentences: [
      { german: 'Das Hotel liegt direkt im Stadtzentrum.', arabic: 'الفندق يقع مباشرة في وسط المدينة.' },
      { german: 'Wir haben ein Zimmer im Hotel reserviert.', arabic: 'حجزنا غرفة في الفندق.' }
    ]
  },
  {
    id: 2,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Pension',
    arabic: 'البنسيون / فندق صغير',
    sentences: [
      { german: 'Die Pension ist klein, aber sehr gemütlich.', arabic: 'البنسيون صغير لكنه مريح جدًا.' },
      { german: 'In der Pension bekommen wir ein gutes Frühstück.', arabic: 'في البنسيون نحصل على فطار جيد.' }
    ]
  },
  {
    id: 3,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Jugendherberge',
    arabic: 'بيت الشباب',
    sentences: [
      { german: 'Für Studenten ist die Jugendherberge ideal.', arabic: 'للطلاب بيت الشباب مثالي.' },
      { german: 'In der Jugendherberge treffen wir viele Reisende.', arabic: 'في بيت الشباب نقابل مسافرين كثيرين.' }
    ]
  },
  {
    id: 4,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Ferienwohnung',
    arabic: 'شقة مفروشة للعطلات',
    sentences: [
      { german: 'Wir haben eine Ferienwohnung mit Küche gemietet.', arabic: 'استأجرنا شقة مفروشة للعطلات فيها مطبخ.' },
      { german: 'Die Ferienwohnung hat Platz für vier Personen.', arabic: 'الشقة المفروشة تتسع لأربعة أشخاص.' }
    ]
  },
  {
    id: 5,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Unterkunft',
    arabic: 'الإقامة / سكن الإقامة',
    sentences: [
      { german: 'Haben Sie schon eine Unterkunft gefunden?', arabic: 'هل وجدتم مكان إقامة بالفعل؟' },
      { german: 'Die Unterkunft war sauber und ruhig.', arabic: 'مكان الإقامة كان نظيفًا وهادئًا.' }
    ]
  },
  {
    id: 6,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Übernachtung',
    arabic: 'المبيت',
    sentences: [
      { german: 'Eine Übernachtung kostet neunzig Euro.', arabic: 'المبيت ليلة واحدة يكلف تسعين يورو.' },
      { german: 'Das Frühstück ist bei der Übernachtung dabei.', arabic: 'الفطار مشمول مع المبيت.' }
    ]
  },
  {
    id: 7,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Buchung',
    arabic: 'الحجز',
    sentences: [
      { german: 'Ich habe die Buchung per E-Mail bestätigt.', arabic: 'أكدت الحجز عبر البريد الإلكتروني.' },
      { german: 'Die Buchung ist bis morgen kostenlos stornierbar.', arabic: 'يمكن إلغاء الحجز مجانًا حتى الغد.' }
    ]
  },
  {
    id: 8,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Reservierung',
    arabic: 'الحجز',
    sentences: [
      { german: 'Haben Sie eine Reservierung auf den Namen Müller?', arabic: 'هل لديكم حجز باسم مولر؟' },
      { german: 'Unsere Reservierung gilt ab 15 Uhr.', arabic: 'حجزنا سارٍ ابتداءً من الساعة 15.' }
    ]
  },
  {
    id: 9,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Umbuchung',
    arabic: 'تغيير ميعاد الحجز',
    sentences: [
      { german: 'Die Umbuchung hat problemlos geklappt.', arabic: 'تغيير ميعاد الحجز تم بدون مشاكل.' },
      { german: 'Für die Umbuchung fällt keine Gebühr an.', arabic: 'لا توجد رسوم على تغيير ميعاد الحجز.' }
    ]
  },
  {
    id: 10,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Stornierung',
    arabic: 'إلغاء الحجز',
    sentences: [
      { german: 'Die Stornierung muss schriftlich erfolgen.', arabic: 'إلغاء الحجز يجب أن يكون كتابيًا.' },
      { german: 'Nach der Stornierung bekommen wir das Geld zurück.', arabic: 'بعد إلغاء الحجز نسترد المبلغ.' }
    ]
  },
  {
    id: 11,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Rezeption',
    arabic: 'الاستقبال',
    sentences: [
      { german: 'Die Rezeption ist rund um die Uhr besetzt.', arabic: 'الاستقبال يعمل على مدار الساعة.' },
      { german: 'Bitte melden Sie sich an der Rezeption.', arabic: 'من فضلكم توجهوا إلى الاستقبال.' }
    ]
  },
  {
    id: 12,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Hotelhalle',
    arabic: 'بهو الفندق / اللوبي',
    sentences: [
      { german: 'Wir warten in der Hotelhalle auf das Taxi.', arabic: 'ننتظر التاكسي في بهو الفندق.' },
      { german: 'In der Hotelhalle gibt es bequeme Sofas.', arabic: 'في بهو الفندق توجد أرائك مريحة.' }
    ]
  },
  {
    id: 13,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'der Aufenthalt',
    arabic: 'الإقامة',
    sentences: [
      { german: 'Ich wünsche Ihnen einen angenehmen Aufenthalt.', arabic: 'أتمنى لكم إقامة ممتعة.' },
      { german: 'Unser Aufenthalt dauert drei Nächte.', arabic: 'إقامتنا تستغرق ثلاث ليالٍ.' }
    ]
  },
  {
    id: 14,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'das Einzelzimmer',
    arabic: 'غرفة مفردة',
    sentences: [
      { german: 'Ich möchte gern ein Einzelzimmer buchen.', arabic: 'أود حجز غرفة مفردة.' },
      { german: 'Das Einzelzimmer ist ruhig und hell.', arabic: 'الغرفة المفردة هادئة ومشرقة.' }
    ]
  },
  {
    id: 15,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'das Doppelzimmer',
    arabic: 'غرفة مزدوجة',
    sentences: [
      { german: 'Haben Sie noch ein Doppelzimmer frei?', arabic: 'هل لديكم غرفة مزدوجة شاغرة؟' },
      { german: 'Das Doppelzimmer hat ein großes Bett.', arabic: 'الغرفة المزدوجة بها سرير كبير.' }
    ]
  },
  {
    id: 16,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'der Zimmerschlüssel',
    arabic: 'مفتاح الغرفة',
    sentences: [
      { german: 'Hier ist Ihr Zimmerschlüssel für Zimmer 204.', arabic: 'تفضلوا مفتاح الغرفة رقم 204.' },
      { german: 'Vergiss den Zimmerschlüssel nicht.', arabic: 'لا تنسَ مفتاح الغرفة.' }
    ]
  },
  {
    id: 17,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'das Frühstücksbuffet',
    arabic: 'بوفيه الفطار',
    sentences: [
      { german: 'Das Frühstücksbuffet gibt es von 7 bis 10 Uhr.', arabic: 'بوفيه الفطار متاح من 7 إلى 10 صباحًا.' },
      { german: 'Am Frühstücksbuffet gibt es frisches Obst.', arabic: 'في بوفيه الفطار توجد فاكهة طازجة.' }
    ]
  },
  {
    id: 18,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Vollpension',
    arabic: 'إقامة كاملة مع الوجبات',
    sentences: [
      { german: 'Mit Vollpension müssen wir nicht auswärts essen.', arabic: 'مع الإقامة الكاملة لا نحتاج للأكل بالخارج.' },
      { german: 'Wir haben Vollpension gebucht.', arabic: 'حجزنا إقامة كاملة.' }
    ]
  },
  {
    id: 19,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Halbpension',
    arabic: 'إقامة مع وجبتين',
    sentences: [
      { german: 'Halbpension umfasst Frühstück und Abendessen.', arabic: 'الإقامة بنصف إقامة تشمل الفطار والعشاء.' },
      { german: 'Halbpension ist im Urlaub praktisch.', arabic: 'الإقامة بنصف إقامة عملية في الإجازة.' }
    ]
  },
  {
    id: 20,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'der Safe',
    arabic: 'خزنة الأمانات',
    sentences: [
      { german: 'Ich lege den Pass in den Safe.', arabic: 'أضع الجواز في خزنة الأمانات.' },
      { german: 'Der Safe im Zimmer ist kostenlos.', arabic: 'خزنة الأمانات في الغرفة مجانية.' }
    ]
  },
  {
    id: 21,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Minibar',
    arabic: 'الثلاجة الصغيرة في الغرفة',
    sentences: [
      { german: 'In der Minibar ist Wasser.', arabic: 'في الثلاجة الصغيرة يوجد ماء.' },
      { german: 'Die Getränke aus der Minibar kosten extra.', arabic: 'المشروبات من الثلاجة الصغيرة بتكلفة إضافية.' }
    ]
  },
  {
    id: 22,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Klimaanlage',
    arabic: 'مكيف الهواء',
    sentences: [
      { german: 'Die Klimaanlage funktioniert sehr gut.', arabic: 'مكيف الهواء يعمل بشكل جيد جدًا.' },
      { german: 'Kannst du die Klimaanlage leiser stellen?', arabic: 'هل يمكنك خفض صوت مكيف الهواء؟' }
    ]
  },
  {
    id: 23,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'der Meerblick',
    arabic: 'الإطلالة على البحر',
    sentences: [
      { german: 'Wir wollten unbedingt ein Zimmer mit Meerblick.', arabic: 'أردنا بالتأكيد غرفة بإطلالة على البحر.' },
      { german: 'Der Meerblick am Morgen ist toll.', arabic: 'الإطلالة على البحر صباحًا رائعة.' }
    ]
  },
  {
    id: 24,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'der Zimmerservice',
    arabic: 'خدمة الغرف',
    sentences: [
      { german: 'Wir bestellen Tee über den Zimmerservice.', arabic: 'نطلب شايًا عبر خدمة الغرف.' },
      { german: 'Der Zimmerservice war schnell da.', arabic: 'خدمة الغرف وصلت بسرعة.' }
    ]
  },
  {
    id: 25,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'der Aufzug',
    arabic: 'المصعد الكهربائي',
    sentences: [
      { german: 'Der Aufzug fährt in den dritten Stock.', arabic: 'المصعد يصعد إلى الطابق الثالث.' },
      { german: 'Mit dem Koffer nehmen wir den Aufzug.', arabic: 'مع الحقيبة نأخذ المصعد.' }
    ]
  },
  {
    id: 26,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'das Familienzimmer',
    arabic: 'غرفة عائلية',
    sentences: [
      { german: 'Das Familienzimmer hat zwei Schlafbereiche.', arabic: 'الغرفة العائلية فيها منطقتان للنوم.' },
      { german: 'Für uns ist das Familienzimmer perfekt.', arabic: 'الغرفة العائلية مثالية لنا.' }
    ]
  },
  {
    id: 27,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'der Balkon',
    arabic: 'الشرفة / البلكونة',
    sentences: [
      { german: 'Auf dem Balkon trinken wir Kaffee.', arabic: 'في الشرفة نشرب القهوة.' },
      { german: 'Der Balkon hat zwei Stühle.', arabic: 'الشرفة بها كرسيان.' }
    ]
  },
  {
    id: 28,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'das Handtuch',
    arabic: 'منشفة / فوطة',
    sentences: [
      { german: 'Brauchen wir noch ein frisches Handtuch?', arabic: 'هل نحتاج منشفة نظيفة أخرى؟' },
      { german: 'Das Handtuch liegt im Bad.', arabic: 'المنشفة موجودة في الحمام.' }
    ]
  },
  {
    id: 29,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Bettwäsche',
    arabic: 'ملاءات السرير',
    sentences: [
      { german: 'Die Bettwäsche wird alle drei Tage gewechselt.', arabic: 'ملاءات السرير تُغيّر كل ثلاثة أيام.' },
      { german: 'Die Bettwäsche riecht frisch.', arabic: 'ملاءات السرير رائحتها منعشة.' }
    ]
  },
  {
    id: 30,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'der Pool',
    arabic: 'حمام السباحة',
    sentences: [
      { german: 'Der Pool ist beheizt.', arabic: 'حمام السباحة دافئ.' },
      { german: 'Nachmittags gehen wir an den Pool.', arabic: 'بعد الظهر نذهب إلى حمام السباحة.' }
    ]
  },
  {
    id: 31,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'das WLAN',
    arabic: 'الإنترنت اللاسلكي',
    sentences: [
      { german: 'Wie ist das Passwort für das WLAN?', arabic: 'ما كلمة مرور الواي فاي؟' },
      { german: 'Das WLAN im Zimmer ist schnell.', arabic: 'الواي فاي في الغرفة سريع.' }
    ]
  },
  {
    id: 32,
    categoryNum: 3,
    categoryTitle: 'الفنادق والإقامة',
    german: 'die Kurtaxe',
    arabic: 'ضريبة السياحة / الإقامة',
    sentences: [
      { german: 'Die Kurtaxe zahlen wir vor Ort.', arabic: 'ندفع ضريبة السياحة في المكان.' },
      { german: 'Die Kurtaxe ist pro Person und Nacht.', arabic: 'ضريبة السياحة للشخص الواحد في الليلة.' }
    ]
  }
];

function HotelSentenceRow({ sentence, speakGerman, renderColoredSentence }) {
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

export default function HotelsSectionPage() {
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

  const filteredData = hotelsSectionData.filter(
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

      <h1 className="page-title">الفنادق والإقامة (1 - 32)</h1>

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
                      <HotelSentenceRow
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