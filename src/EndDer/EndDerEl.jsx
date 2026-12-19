import React, { useState } from 'react';

const elWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Löffel', arabic: 'الملعقة', sentences: [{ german: 'Der Löffel liegt neben dem Teller.', arabic: 'الملعقة بجانب الطبق.' }, { german: 'Der Löffel ist aus Metall.', arabic: 'الملعقة مصنوعة من المعدن.' }, { german: 'Der Löffel hilft beim Umrühren.', arabic: 'الملعقة تساعد في التقليب.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Schlüssel', arabic: 'المفتاح', sentences: [{ german: 'Der Schlüssel steckt im Schloss.', arabic: 'المفتاح في القفل.' }, { german: 'Der Schlüssel öffnet die Tür.', arabic: 'المفتاح يفتح الباب.' }, { german: 'Der Schlüssel liegt auf dem Tisch.', arabic: 'المفتاح على الطاولة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Apfel', arabic: 'التفاحة', sentences: [{ german: 'Der Apfel schmeckt frisch.', arabic: 'التفاحة طازجة.' }, { german: 'Der Apfel liegt im Korb.', arabic: 'التفاحة في السلة.' }, { german: 'Der Apfel ist rot.', arabic: 'التفاحة حمراء.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Spiegel', arabic: 'المرآة', sentences: [{ german: 'Der Spiegel hängt im Flur.', arabic: 'المرآة معلقة في المدخل.' }, { german: 'Der Spiegel ist sauber.', arabic: 'المرآة نظيفة.' }, { german: 'Der Spiegel zeigt das Zimmer.', arabic: 'المرآة تعكس الغرفة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Deckel', arabic: 'الغطاء', sentences: [{ german: 'Der Deckel schließt dicht.', arabic: 'الغطاء يغلق بإحكام.' }, { german: 'Der Deckel passt auf den Topf.', arabic: 'الغطاء مناسب للقدر.' }, { german: 'Der Deckel liegt bereit.', arabic: 'الغطاء جاهز.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Gürtel', arabic: 'الحزام', sentences: [{ german: 'Der Gürtel ist aus Leder.', arabic: 'الحزام من الجلد.' }, { german: 'Der Gürtel sitzt gut.', arabic: 'الحزام مضبوط.' }, { german: 'Der Gürtel hat eine Schnalle.', arabic: 'للحزام إبزيم.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Flügel', arabic: 'الجناح', sentences: [{ german: 'Der Flügel ist breit.', arabic: 'الجناح عريض.' }, { german: 'Der Flügel trägt den Vogel.', arabic: 'الجناح يحمل الطائر.' }, { german: 'Der Flügel steht im Saal.', arabic: 'البيانو الكبير في القاعة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Mantel', arabic: 'المعطف', sentences: [{ german: 'Der Mantel wärmt im Winter.', arabic: 'المعطف يدفئ في الشتاء.' }, { german: 'Der Mantel hängt an der Garderobe.', arabic: 'المعطف معلق.' }, { german: 'Der Mantel ist dunkel.', arabic: 'المعطف داكن.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Winkel', arabic: 'الزاوية', sentences: [{ german: 'Der Winkel beträgt neunzig Grad.', arabic: 'الزاوية تسعون درجة.' }, { german: 'Der Winkel ist genau.', arabic: 'الزاوية دقيقة.' }, { german: 'Der Winkel hilft beim Messen.', arabic: 'الزاوية تساعد في القياس.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -el) — الأشهر واليومي', german: 'der Zettel', arabic: 'الورقة / الملاحظة', sentences: [{ german: 'Der Zettel liegt am Kühlschrank.', arabic: 'الملاحظة على الثلاجة.' }, { german: 'Der Zettel trägt eine Nummer.', arabic: 'الورقة تحمل رقمًا.' }, { german: 'Der Zettel ist kurz.', arabic: 'الملاحظة قصيرة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Hügel', arabic: 'التل', sentences: [{ german: 'Der Hügel ist grün.', arabic: 'التل أخضر.' }, { german: 'Der Hügel bietet Ausblick.', arabic: 'التل يوفر إطلالة.' }, { german: 'Der Weg führt hinauf.', arabic: 'الطريق يصعد للأعلى.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Nebel', arabic: 'الضباب', sentences: [{ german: 'Der Nebel zieht am Morgen auf.', arabic: 'الضباب يظهر في الصباح.' }, { german: 'Der Nebel ist dicht.', arabic: 'الضباب كثيف.' }, { german: 'Der Nebel löst sich langsam.', arabic: 'ينقشع ببطء.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Pegel', arabic: 'المنسوب / المؤشر', sentences: [{ german: 'Der Pegel steigt nach Regen.', arabic: 'المنسوب يرتفع بعد المطر.' }, { german: 'Der Pegel wird gemessen.', arabic: 'يتم قياس المنسوب.' }, { german: 'Der Pegel bleibt stabil.', arabic: 'يبقى مستقرًا.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Kessel', arabic: 'المرجل / الغلاية', sentences: [{ german: 'Der Kessel steht auf dem Herd.', arabic: 'المرجل على الموقد.' }, { german: 'Der Kessel ist voll.', arabic: 'المرجل ممتلئ.' }, { german: 'Der Dampf steigt auf.', arabic: 'البخار يتصاعد.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Pinsel', arabic: 'الفرشاة', sentences: [{ german: 'Der Pinsel ist fein.', arabic: 'الفرشاة دقيقة.' }, { german: 'Der Pinsel liegt im Glas.', arabic: 'الفرشاة في الكوب.' }, { german: 'Der Pinsel wird ausgespült.', arabic: 'تُشطف جيدًا.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Stiefel', arabic: 'الحذاء الطويل / البوت', sentences: [{ german: 'Der Stiefel schützt vor Nässe.', arabic: 'يحمي من البلل.' }, { german: 'Der Stiefel passt gut.', arabic: 'مقاسه مناسب.' }, { german: 'Der Stiefel steht im Flur.', arabic: 'في المدخل.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Hobel', arabic: 'الفارة (أداة نجارة)', sentences: [{ german: 'Der Hobel glättet das Holz.', arabic: 'تنعم الخشب.' }, { german: 'Der Hobel liegt auf der Bank.', arabic: 'على المنضدة.' }, { german: 'Der Hobel ist scharf.', arabic: 'حادة.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Bügel', arabic: 'العلاقة / المقبض', sentences: [{ german: 'Der Bügel hält das Hemd.', arabic: 'العلاقة تحمل القميص.' }, { german: 'Der Bügel ist aus Holz.', arabic: 'مصنوعة من الخشب.' }, { german: 'Der Schrank ist ordentlich.', arabic: 'الخزانة مرتبة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Zügel', arabic: 'اللجام / الزمام', sentences: [{ german: 'Der Zügel liegt in der Hand.', arabic: 'اللجام في اليد.' }, { german: 'Der Zügel ist fest.', arabic: 'اللجام متين.' }, { german: 'Der Ritt beginnt.', arabic: 'الجولة تبدأ.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -el) — أدوات وطبيعة وحياة', german: 'der Engel', arabic: 'الملاك', sentences: [{ german: 'Der Engel schützt die Reisenden.', arabic: 'الملاك يحمي المسافرين.' }, { german: 'Der Engel ist aus Stein.', arabic: 'الملاك من الحجر.' }, { german: 'Der Platz ist still.', arabic: 'المكان هادئ.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Giebel', arabic: 'الواجهة المثلثة للسقف', sentences: [{ german: 'Der Giebel ist alt.', arabic: 'الواجهة قديمة.' }, { german: 'Der Giebel trägt eine Uhr.', arabic: 'الواجهة تحمل ساعة.' }, { german: 'Der Platz ist historisch.', arabic: 'الساحة تاريخية.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Kegel', arabic: 'المخروط / كرة البولينج', sentences: [{ german: 'Der Kegel steht auf der Bahn.', arabic: 'المخروط على الممر.' }, { german: 'Der Kegel fällt um.', arabic: 'المخروط يسقط.' }, { german: 'Der Wurf war genau.', arabic: 'الرمية كانت دقيقة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Schnabel', arabic: 'المنقار', sentences: [{ german: 'Der Schnabel ist gelb.', arabic: 'المنقار أصفر.' }, { german: 'Der Vogel frisst Körner.', arabic: 'الطائر يأكل الحبوب.' }, { german: 'Der Ast ist nah.', arabic: 'الغصن قريب.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Siegel', arabic: 'الختم (استخدام مذكر نادر/إقليمي)', sentences: [{ german: 'Der Brief trägt ein Zeichen.', arabic: 'الخطاب يحمل علامة.' }, { german: 'Der Rand ist sauber.', arabic: 'الحافة نظيفة.' }, { german: 'Der Umschlag liegt bereit.', arabic: 'الظرف جاهز.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Prügel', arabic: 'العصا / الضرب', sentences: [{ german: 'Der Begriff ist umgangssprachlich.', arabic: 'المصطلح عامي.' }, { german: 'Der Text erklärt den Kontext.', arabic: 'النص يوضح السياق.' }, { german: 'Der Ton ist streng.', arabic: 'النبرة صارمة.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Stängel', arabic: 'الساق الرقيقة للنبات', sentences: [{ german: 'Der Stängel ist grün.', arabic: 'الساق خضراء.' }, { german: 'Der Stängel trägt die Blüte.', arabic: 'الساق تحمل الزهرة.' }, { german: 'Der Topf steht hell.', arabic: 'الأصيص في مكان مضيء.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Gipfel', arabic: 'القمة', sentences: [{ german: 'Der Gipfel liegt im Schnee.', arabic: 'القمة مغطاة بالثلج.' }, { german: 'Der Gipfel ist hoch.', arabic: 'القمة مرتفعة.' }, { german: 'Der Ausblick lohnt sich.', arabic: 'المنظر يستحق.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Bengel', arabic: 'الولد الشقي / المشاغب', sentences: [{ german: 'Der Bengel lacht laut.', arabic: 'الولد يضحك بصوت عالٍ.' }, { german: 'Der Hof ist voll.', arabic: 'الفناء ممتلئ.' }, { german: 'Der Nachmittag vergeht.', arabic: 'بعد الظهر يمر.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Knöchel', arabic: 'الكاحل / المفصل', sentences: [{ german: 'Der Knöchel schmerzt leicht.', arabic: 'الكاحل يؤلم قليلًا.' }, { german: 'Der Arzt rät zur Pause.', arabic: 'الطبيب ينصح بالراحة.' }, { german: 'Der Verband sitzt gut.', arabic: 'الضمادة مناسبة.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -el) — إضافات ومفردات متقدمة', german: 'der Scheitel', arabic: 'مفرق الشعر / قمة الرأس', sentences: [{ german: 'Der Scheitel ist gerade.', arabic: 'مفرق الشعر مستقيم.' }, { german: 'Der Spiegel zeigt das Bild.', arabic: 'المرآة تعكس الصورة.' }, { german: 'Der Schnitt passt.', arabic: 'القصة مناسبة.' }] }
];

const pureElWordsData = elWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('el')
);

function buildElSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function ElWordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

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
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredElWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('el') && noun.length > 2;
      const stem = hasEnding ? noun.slice(0, -2) : noun;
      const ending = hasEnding ? noun.slice(-2) : '';

      return (
        <span>
          <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasEnding && (
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
          )}
        </span>
      );
    }
    return <span style={{ color: '#ffffff' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const words = sentenceStr.trim().split(/\s+/);
    return words.map((word, idx) => {
      const match = word.match(/^([.,!?؟،؛()"]*)(.+?)([.,!?؟،؛()"]*)$/);
      const prefix = match ? match[1] : '';
      const core = match ? match[2] : word;
      const suffixPunct = match ? match[3] : '';
      const space = idx < words.length - 1 ? ' ' : '';

      const lowerCore = core.toLowerCase();
      if (lowerCore === 'der') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      if (lowerCore.endsWith('el') && core.length > 2) {
        const stem = core.slice(0, -2);
        const ending = core.slice(-2);
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={idx}>
          <span style={{ color: '#ffffff' }}>{word}</span>
          {space}
        </React.Fragment>
      );
    });
  };

  const filteredData = pureElWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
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
          margin-bottom: 30px;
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
          margin-top: 16px;
          margin-bottom: 10px;
          padding-top: 12px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .sentence-row {
          position: relative;
          width: 100%;
          padding: 16px 16px 12px 16px;
          border-radius: 25px 8px;
          border: 1.5px solid rgba(148, 163, 184, 0.7);
          background: rgba(15, 23, 42, 0.65);
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
          box-sizing: border-box;
          cursor: pointer;
        }
        .sentence-speaker {
          position: absolute;
          top: -13px;
          left: 50%;
          transform: translateX(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #1e293b;
          border: 1.5px solid rgba(148, 163, 184, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.78rem;
          line-height: 1;
          z-index: 2;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -el)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة ألمانية أو عربية..."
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
          const sentences = buildElSentences(item);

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
                  <div className="german-word">{renderColoredElWord(item.german)}</div>
                </div>

                {isOpen && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <div
                        key={idx}
                        className="sentence-row"
                        onClick={() => speakGerman(s.german)}
                      >
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">
                          {renderColoredSentence(s.german)}
                        </div>
                      </div>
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