import React, { useState } from 'react';

const igWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der König', arabic: 'الملك', sentences: [{ german: 'Der König regiert das Land.', arabic: 'الملك يحكم البلاد.' }, { german: 'Der König trägt eine Krone.', arabic: 'الملك يرتدي تاجًا.' }, { german: 'Der König empfängt Gäste.', arabic: 'الملك يستقبل الضيوف.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der Honig', arabic: 'العسل', sentences: [{ german: 'Der Honig schmeckt süß.', arabic: 'العسل طعمه حلو.' }, { german: 'Der Honig kommt aus dem Glas.', arabic: 'العسل من البرطمان.' }, { german: 'Der Honig passt zum Tee.', arabic: 'العسل مناسب للشاي.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der Essig', arabic: 'الخل', sentences: [{ german: 'Der Essig gehört in den Salat.', arabic: 'الخل يدخل في السلطة.' }, { german: 'Der Essig riecht scharf.', arabic: 'رائحة الخل نفاذة.' }, { german: 'Der Essig steht im Schrank.', arabic: 'الخل في الخزانة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der Käfig', arabic: 'القفص', sentences: [{ german: 'Der Käfig steht im Zimmer.', arabic: 'القفص في الغرفة.' }, { german: 'Der Käfig ist sauber.', arabic: 'القفص نظيف.' }, { german: 'Der Käfig hat eine Tür.', arabic: 'للقفص باب.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der Pfennig', arabic: 'الفينيج (عملة قديمة)', sentences: [{ german: 'Der Pfennig war eine Münze.', arabic: 'كان عملة معدنية قديمة.' }, { german: 'Der Sammler zeigt das Stück.', arabic: 'الهاوي يعرض القطعة.' }, { german: 'Der Fund ist alt.', arabic: 'الاكتشاف قديم.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der Reisig', arabic: 'أغصان جافة / حطب رفيع', sentences: [{ german: 'Der Reisig liegt im Wald.', arabic: 'الأغصان الجافة في الغابة.' }, { german: 'Der Reisig brennt schnell.', arabic: 'تشتعل بسرعة.' }, { german: 'Der Haufen ist klein.', arabic: 'الكومة صغيرة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der Zeisig', arabic: 'طائر الحسون الأخضر', sentences: [{ german: 'Der Zeisig singt am Morgen.', arabic: 'الطائر يغرد في الصباح.' }, { german: 'Der Zeisig ist klein.', arabic: 'الطائر صغير.' }, { german: 'Der Baum ist grün.', arabic: 'الشجرة خضراء.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der Hering', arabic: 'سمك الرنجة (للمقارنة بدون -ig)', sentences: [{ german: 'Der Markt bietet Fisch an.', arabic: 'السوق يعرض سمكًا.' }, { german: 'Der Stand ist am Hafen.', arabic: 'الكشك عند الميناء.' }, { german: 'Der Preis ist fest.', arabic: 'السعر ثابت.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der Impfstoff', arabic: 'اللقاح (للمقارنة بدون -ig)', sentences: [{ german: 'Der Termin ist gebucht.', arabic: 'الموعد محجوز.' }, { german: 'Der Arzt erklärt alles.', arabic: 'الطبيب يشرح كل شيء.' }, { german: 'Der Nachweis folgt.', arabic: 'الإثبات لاحقًا.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ig) — الأشهر واليومي', german: 'der Dreißig', arabic: 'غير مستخدم (للمقارنة)', sentences: [{ german: 'Der Eintrag dient zum Test.', arabic: 'إدخال للمقارنة.' }, { german: 'Der Fokus liegt auf -ig.', arabic: 'التركيز على النهاية.' }, { german: 'Der Code bleibt klar.', arabic: 'الكود واضح.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Schattenkönig', arabic: 'ملك الظل', sentences: [{ german: 'Der Begriff ist politisch.', arabic: 'المصطلح سياسي.' }, { german: 'Der Text erklärt die Rolle.', arabic: 'النص يوضح الدور.' }, { german: 'Der Kontext ist alt.', arabic: 'السياق قديم.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Blütenhonig', arabic: 'عسل الأزهار', sentences: [{ german: 'Der Blütenhonig ist hell.', arabic: 'عسل الأزهار فاتح اللون.' }, { german: 'Der Blütenhonig duftet mild.', arabic: 'رائحته لطيفة.' }, { german: 'Der Löffel ist sauber.', arabic: 'الملعقة نظيفة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Waldhonig', arabic: 'عسل الغابة', sentences: [{ german: 'Der Waldhonig ist dunkel.', arabic: 'عسل الغابة داكن.' }, { german: 'Der Geschmack ist kräftig.', arabic: 'الطعم قوي.' }, { german: 'Der Imker füllt Gläser.', arabic: 'النحال يعبئ البرطمانات.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Apfelessig', arabic: 'خل التفاح', sentences: [{ german: 'Der Apfelessig ist trüb.', arabic: 'خل التفاح غير صافٍ.' }, { german: 'Der Apfelessig passt zu Gemüse.', arabic: 'يناسب الخضار.' }, { german: 'Der Deckel sitzt fest.', arabic: 'الغطاء محكم.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Weinessig', arabic: 'خل العنب', sentences: [{ german: 'Der Weinessig verfeinert Saucen.', arabic: 'يمنح الصلصات نكهة.' }, { german: 'Der Geruch ist kräftig.', arabic: 'الرائحة قوية.' }, { german: 'Der Tisch ist bereit.', arabic: 'المائدة جاهزة.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Vogelkäfig', arabic: 'قفص الطيور', sentences: [{ german: 'Der Vogelkäfig hängt am Fenster.', arabic: 'القفص معلق عند النافذة.' }, { german: 'Der Vogelkäfig ist groß.', arabic: 'القفص واسع.' }, { german: 'Der Boden ist sauber.', arabic: 'الأرضية نظيفة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Hamsterkäfig', arabic: 'قفص الهامستر', sentences: [{ german: 'Der Hamsterkäfig hat ein Laufrad.', arabic: 'به عجلة جري.' }, { german: 'Der Käfig steht ruhig.', arabic: 'القفص في مكان هادئ.' }, { german: 'Der Deckel schließt gut.', arabic: 'الغطاء يغلق جيدًا.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Goldpfennig', arabic: 'قطعة نقدية ذهبية قديمة', sentences: [{ german: 'Der Fund liegt in der Vitrine.', arabic: 'القطعة في الفترينة.' }, { german: 'Der Glanz ist schwach.', arabic: 'اللمعان خافت.' }, { german: 'Der Katalog nennt Details.', arabic: 'الكتالوج يذكر التفاصيل.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Reisighaufen', arabic: 'للمقارنة — غير منتهٍ بـ ig', sentences: [{ german: 'Der Haufen trocknet.', arabic: 'الكومة تجف.' }, { german: 'Der Weg ist frei.', arabic: 'الطريق سالك.' }, { german: 'Der Wind weht.', arabic: 'الرياح تهب.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ig) — مركبات ومصطلحات إضافية', german: 'der Königshof', arabic: 'للمقارنة — غير منتهٍ بـ ig', sentences: [{ german: 'Der Hof ist weit.', arabic: 'الفناء واسع.' }, { german: 'Der Torbogen ist alt.', arabic: 'القوس قديم.' }, { german: 'Der Platz ist ruhig.', arabic: 'الساحة هادئة.' }] }
];

const pureIgWordsData = igWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('ig')
);

function buildIgSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function IgWordsPage() {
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

  const renderColoredIgWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ig') && noun.length > 2;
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

      if (lowerCore.endsWith('ig') && core.length > 2) {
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

  const filteredData = pureIgWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ig)</h1>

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
          const sentences = buildIgSentences(item);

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
                  <div className="german-word">{renderColoredIgWord(item.german)}</div>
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