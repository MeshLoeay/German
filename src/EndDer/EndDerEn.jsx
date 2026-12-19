import React, { useState } from 'react';

const enWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Regen', arabic: 'المطر', sentences: [{ german: 'Der Regen fällt am Nachmittag.', arabic: 'المطر يهطل بعد الظهر.' }, { german: 'Der Regen hört bald auf.', arabic: 'المطر يتوقف قريبًا.' }, { german: 'Der Regen macht die Straßen nass.', arabic: 'المطر يبلل الشوارع.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Garten', arabic: 'الحديقة', sentences: [{ german: 'Der Garten liegt hinter dem Haus.', arabic: 'الحديقة خلف المنزل.' }, { german: 'Der Garten braucht viel Wasser.', arabic: 'الحديقة تحتاج ماءً كثيرًا.' }, { german: 'Der Garten ist im Frühling grün.', arabic: 'الحديقة خضراء في الربيع.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Laden', arabic: 'المحل / المتجر', sentences: [{ german: 'Der Laden öffnet um neun Uhr.', arabic: 'المحل يفتح الساعة التاسعة.' }, { german: 'Der Laden hat frisches Brot.', arabic: 'المحل لديه خبز طازج.' }, { german: 'Der Laden ist zentral.', arabic: 'المحل في وسط المدينة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Wagen', arabic: 'السيارة / العربة', sentences: [{ german: 'Der Wagen steht vor dem Tor.', arabic: 'السيارة تقف أمام البوابة.' }, { german: 'Der Wagen fährt ruhig.', arabic: 'السيارة تسير بهدوء.' }, { german: 'Der Wagen ist sauber.', arabic: 'السيارة نظيفة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Boden', arabic: 'الأرضية / التربة', sentences: [{ german: 'Der Boden ist trocken.', arabic: 'الأرضية جافة.' }, { german: 'Der Boden lässt sich leicht wischen.', arabic: 'يمكن مسح الأرضية بسهولة.' }, { german: 'Der Boden ist kalt.', arabic: 'الأرضية باردة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Hafen', arabic: 'الميناء', sentences: [{ german: 'Der Hafen liegt an der Küste.', arabic: 'الميناء يقع على الساحل.' }, { german: 'Der Hafen ist gut geschützt.', arabic: 'الميناء محمي جيدًا.' }, { german: 'Der Hafen wirkt geschäftig.', arabic: 'الميناء يبدو نشطًا.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Kuchen', arabic: 'الكعك / الكيك', sentences: [{ german: 'Der Kuchen schmeckt nach Zimt.', arabic: 'الكعك بنكهة القرفة.' }, { german: 'Der Kuchen ist noch warm.', arabic: 'الكعك ما زال دافئًا.' }, { german: 'Der Kuchen reicht für alle.', arabic: 'الكعك يكفي الجميع.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Schatten', arabic: 'الظل', sentences: [{ german: 'Der Schatten schützt vor Sonne.', arabic: 'الظل يحمي من الشمس.' }, { german: 'Der Schatten wird länger.', arabic: 'الظل يطول.' }, { german: 'Der Schatten fällt auf die Bank.', arabic: 'الظل يقع على المقعد.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Besen', arabic: 'المكنسة', sentences: [{ german: 'Der Besen steht in der Ecke.', arabic: 'المكنسة في الزاوية.' }, { german: 'Der Besen ist neu.', arabic: 'المكنسة جديدة.' }, { german: 'Der Flur ist sauber.', arabic: 'المدخل نظيف.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -en) — الأشهر واليومي', german: 'der Faden', arabic: 'الخيط', sentences: [{ german: 'Der Faden reißt leicht.', arabic: 'الخيط ينقطع بسهولة.' }, { german: 'Der Faden ist dünn.', arabic: 'الخيط رفيع.' }, { german: 'Der Faden passt zum Stoff.', arabic: 'الخيط مناسب للقماش.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Braten', arabic: 'اللحم المشوي', sentences: [{ german: 'Der Braten liegt im Ofen.', arabic: 'اللحم المشوي في الفرن.' }, { german: 'Der Braten duftet stark.', arabic: 'رائحته قوية.' }, { german: 'Der Tisch ist gedeckt.', arabic: 'المائدة جاهزة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Frieden', arabic: 'السلام', sentences: [{ german: 'Der Frieden braucht Geduld.', arabic: 'السلام يحتاج صبرًا.' }, { german: 'Der Frieden ist wertvoll.', arabic: 'السلام ثمين.' }, { german: 'Der Text betont Dialog.', arabic: 'النص يؤكد الحوار.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Haufen', arabic: 'الكومة / المكدس', sentences: [{ german: 'Der Haufen liegt im Hof.', arabic: 'الكومة في الفناء.' }, { german: 'Der Haufen ist groß.', arabic: 'الكومة كبيرة.' }, { german: 'Der Platz wird frei.', arabic: 'المكان يصبح فارغًا.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Knochen', arabic: 'العظم', sentences: [{ german: 'Der Knochen ist hart.', arabic: 'العظم صلب.' }, { german: 'Der Arzt prüft das Bild.', arabic: 'الطبيب يفحص الصورة.' }, { german: 'Der Befund ist klar.', arabic: 'النتيجة واضحة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Magen', arabic: 'المعدة', sentences: [{ german: 'Der Magen braucht Ruhe.', arabic: 'المعدة تحتاج راحة.' }, { german: 'Der Tee hilft oft.', arabic: 'الشاي يساعد غالبًا.' }, { german: 'Der Arzt rät zu Leichtkost.', arabic: 'الطبيب ينصح بأكل خفيف.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Rachen', arabic: 'الحلق / البلعوم', sentences: [{ german: 'Der Rachen kratzt leicht.', arabic: 'الحلق يسبب خشونة خفيفة.' }, { german: 'Der Termin ist früh.', arabic: 'الموعد مبكر.' }, { german: 'Der Rat ist einfach.', arabic: 'النصيحة بسيطة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Rücken', arabic: 'الظهر', sentences: [{ german: 'Der Rücken schmerzt nach Arbeit.', arabic: 'الظهر يؤلم بعد العمل.' }, { german: 'Der Stuhl stützt gut.', arabic: 'الكرسي يدعم جيدًا.' }, { german: 'Der Spaziergang hilft.', arabic: 'المشي يساعد.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Schaden', arabic: 'الضرر / التلف', sentences: [{ german: 'Der Schaden ist klein.', arabic: 'الضرر بسيط.' }, { german: 'Der Techniker prüft alles.', arabic: 'الفني يفحص كل شيء.' }, { german: 'Der Bericht liegt vor.', arabic: 'التقرير متاح.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Tropfen', arabic: 'القطرة', sentences: [{ german: 'Der Tropfen fällt ins Glas.', arabic: 'القطرة تسقط في الكأس.' }, { german: 'Der Tropfen ist klar.', arabic: 'القطرة صافية.' }, { german: 'Der Regen beginnt.', arabic: 'المطر يبدأ.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -en) — طبيعة ومصادر مشتقة', german: 'der Graben', arabic: 'الخندق / المجرى', sentences: [{ german: 'Der Graben führt Wasser ab.', arabic: 'المجرى يصرف المياه.' }, { german: 'Der Graben ist tief.', arabic: 'المجرى عميق.' }, { german: 'Der Rand ist gesichert.', arabic: 'الحافة مؤمنة.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Bogen', arabic: 'القوس / المنحنى', sentences: [{ german: 'Der Bogen spannt sich weit.', arabic: 'القوس يمتد واسعًا.' }, { german: 'Der Bogen ist aus Stein.', arabic: 'القوس من الحجر.' }, { german: 'Der Eingang ist klar.', arabic: 'المدخل واضح.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Kragen', arabic: 'الياقة', sentences: [{ german: 'Der Kragen sitzt bequem.', arabic: 'الياقة مريحة.' }, { german: 'Der Kragen ist weiß.', arabic: 'الياقة بيضاء.' }, { german: 'Der Schnitt passt.', arabic: 'القصة مناسبة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Rappen', arabic: 'حصان أسود داكن', sentences: [{ german: 'Der Rappen läuft schnell.', arabic: 'الحصان الأسود يركض بسرعة.' }, { german: 'Der Hof ist weit.', arabic: 'الفناء واسع.' }, { german: 'Der Stall ist sauber.', arabic: 'الإسطبل نظيف.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Balken', arabic: 'العارضة الخشبية / الجائز', sentences: [{ german: 'Der Balken trägt das Dach.', arabic: 'العارضة تحمل السقف.' }, { german: 'Der Balken ist dick.', arabic: 'العارضة سميكة.' }, { german: 'Der Bau schreitet voran.', arabic: 'البناء يتقدم.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Bolzen', arabic: 'المسمار الملولب / الترباس', sentences: [{ german: 'Der Bolzen hält das Teil.', arabic: 'المسمار يثبت القطعة.' }, { german: 'Der Bolzen ist aus Stahl.', arabic: 'مصنوع من الصلب.' }, { german: 'Der Sitz ist fest.', arabic: 'التثبيت محكم.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Knoten', arabic: 'العقدة', sentences: [{ german: 'Der Knoten ist fest.', arabic: 'العقدة محكمة.' }, { german: 'Der Knoten löst sich schwer.', arabic: 'تنفك بصعوبة.' }, { german: 'Der Faden bleibt.', arabic: 'الخيط ثابت.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Pfosten', arabic: 'العمود / القائم', sentences: [{ german: 'Der Pfosten steht am Zaun.', arabic: 'العمود عند السياج.' }, { german: 'Der Pfosten ist gerade.', arabic: 'العمود مستقيم.' }, { german: 'Der Hof ist gesichert.', arabic: 'الفناء مؤمّن.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Zapfen', arabic: 'الوتد / السدادة المخروطية', sentences: [{ german: 'Der Zapfen schließt das Fass.', arabic: 'السدادة تغلق البرميل.' }, { german: 'Der Zapfen passt genau.', arabic: 'مقاسها مضبوط.' }, { german: 'Der Keller ist kühl.', arabic: 'القبو بارد.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Kasten', arabic: 'الصندوق', sentences: [{ german: 'Der Kasten steht im Regal.', arabic: 'الصندوق على الرف.' }, { german: 'Der Kasten ist voll.', arabic: 'الصندوق ممتلئ.' }, { german: 'Der Deckel liegt daneben.', arabic: 'الغطاء بجانبه.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (der -en) — إضافات ومفردات متقدمة', german: 'der Fladen', arabic: 'خبز مفرود / قرص مسطح', sentences: [{ german: 'Der Fladen ist noch warm.', arabic: 'الخبز ما زال دافئًا.' }, { german: 'Der Teig ist dünn.', arabic: 'العجين رقيق.' }, { german: 'Der Tisch ist gedeckt.', arabic: 'المائدة جاهزة.' }] }
];

const pureEnWordsData = enWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('en')
);

function buildEnSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function EnWordsPage() {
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

  const renderColoredEnWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('en') && noun.length > 2;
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

      if (lowerCore.endsWith('en') && core.length > 2) {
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

  const filteredData = pureEnWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -en)</h1>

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
          const sentences = buildEnSentences(item);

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
                  <div className="german-word">{renderColoredEnWord(item.german)}</div>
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