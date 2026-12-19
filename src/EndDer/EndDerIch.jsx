import React, { useState } from 'react';

const ichWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Teppich', arabic: 'السجادة', sentences: [{ german: 'Der Teppich liegt im Wohnzimmer.', arabic: 'السجادة في غرفة المعيشة.' }, { german: 'Der Teppich ist weich.', arabic: 'السجادة ناعمة.' }, { german: 'Der Teppich hat Muster.', arabic: 'السجادة لها نقوش.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Rettich', arabic: 'الفجل الأبيض', sentences: [{ german: 'Der Rettich schmeckt würzig.', arabic: 'الفجل لاذع الطعم.' }, { german: 'Der Rettich kommt in den Salat.', arabic: 'يُضاف إلى السلطة.' }, { german: 'Der Markt hat frische Ware.', arabic: 'السوق به بضاعة طازجة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Kranich', arabic: 'طائر الكركي', sentences: [{ german: 'Der Kranich fliegt im Herbst.', arabic: 'الكركي يطير في الخريف.' }, { german: 'Der Kranich ist groß.', arabic: 'الكركي كبير.' }, { german: 'Der Schwarm zieht weiter.', arabic: 'السرب يواصل الرحلة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Bottich', arabic: 'البرميل / الحوض الخشبي', sentences: [{ german: 'Der Bottich steht im Hof.', arabic: 'الحوض في الفناء.' }, { german: 'Der Bottich ist aus Holz.', arabic: 'مصنوع من الخشب.' }, { german: 'Der Deckel sitzt fest.', arabic: 'الغطاء محكم.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Pfirsich', arabic: 'الخوخ', sentences: [{ german: 'Der Pfirsich ist reif.', arabic: 'الخوخ ناضج.' }, { german: 'Der Pfirsich duftet süß.', arabic: 'رائحته حلوة.' }, { german: 'Der Korb ist voll.', arabic: 'السلة ممتلئة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Estrich', arabic: 'طبقة التسوية / العلية', sentences: [{ german: 'Der Estrich trocknet schnell.', arabic: 'الطبقة تجف بسرعة.' }, { german: 'Der Boden ist glatt.', arabic: 'الأرضية مستوية.' }, { german: 'Der Raum ist leer.', arabic: 'الغرفة فارغة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Fenchel', arabic: 'الشمر (للمقارنة بدون -ich)', sentences: [{ german: 'Der Duft ist mild.', arabic: 'الرائحة خفيفة.' }, { german: 'Der Stand ist gut besucht.', arabic: 'الركن عليه إقبال.' }, { german: 'Der Preis passt.', arabic: 'السعر مناسب.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Wüterich', arabic: 'الطاغية / شديد الغضب', sentences: [{ german: 'Der Text beschreibt Konflikte.', arabic: 'النص يصف صراعات.' }, { german: 'Der Ton ist streng.', arabic: 'النبرة صارمة.' }, { german: 'Der Kontext ist historisch.', arabic: 'السياق تاريخي.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Enterich', arabic: 'ذكر البط', sentences: [{ german: 'Der Enterich schwimmt am Ufer.', arabic: 'ذكر البط يسبح قرب الضفة.' }, { german: 'Der Teich ist ruhig.', arabic: 'البركة هادئة.' }, { german: 'Der Morgen ist klar.', arabic: 'الصباح صافٍ.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ich) — الأشهر واليومي', german: 'der Gänserich', arabic: 'ذكر الإوز', sentences: [{ german: 'Der Gänserich bewacht die Gruppe.', arabic: 'يحرس المجموعة.' }, { german: 'Der Hof ist weit.', arabic: 'الفناء واسع.' }, { german: 'Der Ruf klingt laut.', arabic: 'الصوت مرتفع.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Täuberich', arabic: 'ذكر الحمام', sentences: [{ german: 'Der Täuberich sitzt auf dem Dach.', arabic: 'يقف على السطح.' }, { german: 'Der Himmel ist blau.', arabic: 'السماء زرقاء.' }, { german: 'Der Platz ist ruhig.', arabic: 'المكان هادئ.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Habicht', arabic: 'الباز (للمقارنة بدون -ich)', sentences: [{ german: 'Der Flug ist schnell.', arabic: 'الطيران سريع.' }, { german: 'Der Blick ist scharf.', arabic: 'النظرة حادة.' }, { german: 'Der Wald ist dicht.', arabic: 'الغابة كثيفة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Stich', arabic: 'الوخزة / الغرزة', sentences: [{ german: 'Der Stich ist kaum spürbar.', arabic: 'الوخزة تكاد لا تُحس.' }, { german: 'Der Arzt prüft die Stelle.', arabic: 'الطبيب يفحص المكان.' }, { german: 'Der Verband hilft.', arabic: 'الضمادة تساعد.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Kelch', arabic: 'الكأس (للمقارنة بدون -ich)', sentences: [{ german: 'Der Rand ist fein.', arabic: 'الحافة دقيقة.' }, { german: 'Der Tisch ist gedeckt.', arabic: 'المائدة جاهزة.' }, { german: 'Der Saal ist hell.', arabic: 'القاعة مضاءة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Sittich', arabic: 'الببغاء الصغير', sentences: [{ german: 'Der Sittich sitzt im Käfig.', arabic: 'الببغاء في القفص.' }, { german: 'Der Vogel ist bunt.', arabic: 'الطائر ملون.' }, { german: 'Der Käfig ist sauber.', arabic: 'القفص نظيف.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Fittich', arabic: 'الجناح (أدبي)', sentences: [{ german: 'Der Begriff klingt poetisch.', arabic: 'المصطلح شاعري.' }, { german: 'Der Text nutzt Bilder.', arabic: 'النص يستخدم صورًا.' }, { german: 'Der Vers ist kurz.', arabic: 'البيت قصير.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Dietrich', arabic: 'مفتاح فتح الأقفال', sentences: [{ german: 'Der Begriff taucht in Krimis auf.', arabic: 'يظهر في الروايات.' }, { german: 'Der Schlossdienst hilft.', arabic: 'خدمة الأقفال تساعد.' }, { german: 'Der Bericht liegt vor.', arabic: 'التقرير متاح.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Bottichdeckel', arabic: 'للمقارنة — غير منتهٍ بـ ich', sentences: [{ german: 'Der Deckel schließt dicht.', arabic: 'الغطاء يغلق بإحكام.' }, { german: 'Der Rand ist rund.', arabic: 'الحافة دائرية.' }, { german: 'Der Holzton passt.', arabic: 'لون الخشب مناسب.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Wolltestich', arabic: 'غير مستخدم (للمقارنة)', sentences: [{ german: 'Der Eintrag ist ein Test.', arabic: 'إدخال تجريبي.' }, { german: 'Der Filter prüft Endungen.', arabic: 'الفلتر يفحص النهايات.' }, { german: 'Der Code bleibt sauber.', arabic: 'الكود نظيف.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ich) — حيوانات ومصطلحات إضافية', german: 'der Weich', arabic: 'غير مستخدم (للمقارنة)', sentences: [{ german: 'Der Begriff ist unüblich.', arabic: 'المصطلح غير شائع.' }, { german: 'Der Fokus liegt auf Grammatik.', arabic: 'التركيز على القواعد.' }, { german: 'Der Satz bleibt kurz.', arabic: 'الجملة قصيرة.' }] }
];

const pureIchWordsData = ichWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('ich')
);

function buildIchSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function IchWordsPage() {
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

  const renderColoredIchWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ich') && noun.length > 3;
      const stem = hasEnding ? noun.slice(0, -3) : noun;
      const ending = hasEnding ? noun.slice(-3) : '';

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

      if (lowerCore.endsWith('ich') && core.length > 3) {
        const stem = core.slice(0, -3);
        const ending = core.slice(-3);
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

  const filteredData = pureIchWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ich)</h1>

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
          const sentences = buildIchSentences(item);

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
                  <div className="german-word">{renderColoredIchWord(item.german)}</div>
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