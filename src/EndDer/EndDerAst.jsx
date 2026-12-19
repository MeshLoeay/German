import React, { useState } from 'react';

const astWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Gast', arabic: 'الضيف', sentences: [{ german: 'Der Gast kommt am Abend.', arabic: 'الضيف يأتي في المساء.' }, { german: 'Der Gast trinkt Kaffee.', arabic: 'الضيف يشرب قهوة.' }, { german: 'Der Gast fühlt sich wohl.', arabic: 'الضيف يشعر بالارتياح.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Ast', arabic: 'الغصن / الفرع', sentences: [{ german: 'Der Ast bricht im Sturm.', arabic: 'الغصن ينكسر في العاصفة.' }, { german: 'Der Ast trägt grüne Blätter.', arabic: 'الغصن يحمل أوراقًا خضراء.' }, { german: 'Der Ast liegt auf dem Weg.', arabic: 'الغصن على الطريق.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Palast', arabic: 'القصر', sentences: [{ german: 'Der Palast liegt im Zentrum.', arabic: 'القصر في الوسط.' }, { german: 'Der Palast hat hohe Tore.', arabic: 'للقصر بوابات عالية.' }, { german: 'Der Palast ist offen.', arabic: 'القصر مفتوح للزوار.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Kontrast', arabic: 'التباين', sentences: [{ german: 'Der Kontrast ist stark.', arabic: 'التباين قوي.' }, { german: 'Der Kontrast hilft beim Lesen.', arabic: 'التباين يساعد في القراءة.' }, { german: 'Der Kontrast wirkt klar.', arabic: 'التباين يبدو واضحًا.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Ballast', arabic: 'الثقل الزائد / الصابورة', sentences: [{ german: 'Der Ballast bremst das Team.', arabic: 'الثقل الزائد يبطئ الفريق.' }, { german: 'Der Ballast ist schwer.', arabic: 'الثقل ثقيل.' }, { german: 'Der Ballast fällt weg.', arabic: 'العبء يزول.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Morast', arabic: 'الوحل / المستنقع', sentences: [{ german: 'Der Morast macht den Weg schwer.', arabic: 'الوحل يجعل الطريق صعبًا.' }, { german: 'Der Morast trocknet langsam.', arabic: 'الوحل يجف ببطء.' }, { german: 'Der Stiefel bleibt stecken.', arabic: 'الحذاء يعلق.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Mast', arabic: 'الصاري / العمود', sentences: [{ german: 'Der Mast steht fest im Boden.', arabic: 'العمود ثابت في الأرض.' }, { german: 'Der Mast trägt Antennen.', arabic: 'العمود يحمل هوائيات.' }, { german: 'Der Mast ist hoch.', arabic: 'العمود مرتفع.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Fast', arabic: 'غير مستخدم (للمقارنة)', sentences: [{ german: 'Der Begriff ist unüblich.', arabic: 'المصطلح غير شائع.' }, { german: 'Der Fokus liegt auf Regeln.', arabic: 'التركيز على القواعد.' }, { german: 'Der Satz bleibt kurz.', arabic: 'الجملة قصيرة.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Bast', arabic: 'اللحاء الليفي', sentences: [{ german: 'Der Bast ist biegsam.', arabic: 'اللحاء مرن.' }, { german: 'Der Bast dient zum Binden.', arabic: 'يُستخدم للربط.' }, { german: 'Der Korb ist stabil.', arabic: 'السلة متينة.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -ast) — الأشهر واليومي', german: 'der Frost', arabic: 'الصقيع (للمقارنة بدون -ast)', sentences: [{ german: 'Der Morgen ist kalt.', arabic: 'الصباح بارد.' }, { german: 'Der Weg glänzt.', arabic: 'الطريق يلمع.' }, { german: 'Der Mantel hilft.', arabic: 'المعطف يساعد.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Stammgast', arabic: 'الزبون الدائم', sentences: [{ german: 'Der Stammgast kennt das Team.', arabic: 'الزبون الدائم يعرف الفريق.' }, { german: 'Der Stammgast sitzt am Fenster.', arabic: 'يجلس قرب النافذة.' }, { german: 'Der Stammgast bestellt gern.', arabic: 'يطلب بسرور.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Ehrengast', arabic: 'ضيف الشرف', sentences: [{ german: 'Der Ehrengast hält eine Rede.', arabic: 'ضيف الشرف يلقي كلمة.' }, { german: 'Der Ehrengast sitzt vorn.', arabic: 'يجلس في الصف الأول.' }, { german: 'Der Empfang ist festlich.', arabic: 'الاستقبال احتفالي.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Hausgast', arabic: 'نزيل المنزل', sentences: [{ german: 'Der Hausgast frühstückt früh.', arabic: 'النزيل يفطر مبكرًا.' }, { german: 'Der Hausgast hat Ruhe.', arabic: 'النزيل يجد هدوءًا.' }, { german: 'Der Schlüssel liegt bereit.', arabic: 'المفتاح جاهز.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Seitenast', arabic: 'فرع جانبي', sentences: [{ german: 'Der Seitenast wächst nach links.', arabic: 'الفرع الجانبي ينمو يسارًا.' }, { german: 'Der Schnitt ist sauber.', arabic: 'التقليم نظيف.' }, { german: 'Der Baum bleibt gesund.', arabic: 'الشجرة تبقى سليمة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Hauptast', arabic: 'الفرع الرئيسي', sentences: [{ german: 'Der Hauptast trägt die Krone.', arabic: 'الفرع الرئيسي يحمل التاج.' }, { german: 'Der Hauptast ist dick.', arabic: 'الفرع سميك.' }, { german: 'Der Schutz hilft.', arabic: 'الحماية تساعد.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Winterpalast', arabic: 'القصر الشتوي', sentences: [{ german: 'Der Winterpalast ist bekannt.', arabic: 'القصر الشتوي معروف.' }, { german: 'Der Hof ist weit.', arabic: 'الساحة واسعة.' }, { german: 'Der Rundgang dauert lang.', arabic: 'الجولة طويلة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Farbkontrast', arabic: 'تباين الألوان', sentences: [{ german: 'Der Farbkontrast erleichtert den Blick.', arabic: 'تباين الألوان يريح النظر.' }, { german: 'Der Entwurf wirkt modern.', arabic: 'التصميم عصري.' }, { german: 'Der Druck stimmt.', arabic: 'الطباعة مضبوطة.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Signalmast', arabic: 'عمود الإشارة', sentences: [{ german: 'Der Signalmast leuchtet nachts.', arabic: 'عمود الإشارة يضيء ليلًا.' }, { german: 'Der Signalmast steht am Gleis.', arabic: 'يقف بجانب السكة.' }, { german: 'Der Betrieb läuft.', arabic: 'التشغيل مستمر.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Antennenmast', arabic: 'برج / عمود الهوائي', sentences: [{ german: 'Der Antennenmast steht auf dem Dach.', arabic: 'العمود فوق السطح.' }, { german: 'Der Empfang ist stabil.', arabic: 'الاستقبال مستقر.' }, { german: 'Der Wind ist stark.', arabic: 'الرياح قوية.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -ast) — مركبات ومصطلحات إضافية', german: 'der Schiffsast', arabic: 'مصطلح نادر', sentences: [{ german: 'Der Begriff taucht selten auf.', arabic: 'المصطلح نادر.' }, { german: 'Der Fokus liegt auf Technik.', arabic: 'التركيز تقني.' }, { german: 'Der Text erklärt mehr.', arabic: 'النص يوضح أكثر.' }] }
];

const pureAstWordsData = astWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('ast')
);

function buildAstSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function AstWordsPage() {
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

  const renderColoredAstWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ast') && noun.length > 3;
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

      if (lowerCore.endsWith('ast') && core.length > 3) {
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

  const filteredData = pureAstWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المذكرة (der -ast)</h1>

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
          const sentences = buildAstSentences(item);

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
                  <div className="german-word">{renderColoredAstWord(item.german)}</div>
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