import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'calm_and_peace',
    sentences: [
      { id: 1, german: "Keine Sorge!", arabic: "منقلقش!" },
      { id: 2, german: "Mach dir keinen Kopf!", arabic: "متشغلش بالك!" },
      { id: 3, german: "Mach dir nichts draus!", arabic: "متزعلقش / كبر دماغك!" },
      { id: 4, german: "Mach dir nicht so viele Gedanken!", arabic: "متفكرش كتير!" },
      { id: 5, german: "Abwarten und Tee trinken.", arabic: "استنى وشوف الأمور هتمشي إزاي." },
      { id: 6, german: "Eile mit Weile.", arabic: "التمهل أفضل من الاستعجال." },
      { id: 7, german: "Entspann dich!", arabic: "اهدأ واسترخ!" },
      { id: 8, german: "Reg dich nicht auf!", arabic: "متتعصبش!" },
      { id: 9, german: "Mach dich mal locker!", arabic: "خليك رايق!" },
      { id: 10, german: "Mach mal langsam!", arabic: "بالراحة شوية / تمهل!" },
      { id: 11, german: "Reiß dich zusammen!", arabic: "تماسك!" },
      { id: 12, german: "Halt die Ohren steif!", arabic: "شد حيلك!" },
      { id: 13, german: "Warum machst du dir Sorgen?", arabic: "ليه قلقان؟" },
      { id: 14, german: "Was macht dir Sorgen?", arabic: "إيه اللي مقلقك؟" },
      { id: 15, german: "Warum machst du dir so viele Gedanken?", arabic: "ليه بتفكر كتير كده؟" },
      { id: 16, german: "Du musst dir keine Sorgen machen.", arabic: "مش محتاج تقلق." },
      { id: 17, german: "Mach langsam und übernimm dich nicht.", arabic: "خد الأمور براحة ومتضغطش على نفسك." },
      { id: 18, german: "Lass dir Zeit!", arabic: "خد وقتك براحتك!" },
      { id: 19, german: "Es wird alles gut.", arabic: "كل حاجة هتبقى كويسة." },
      { id: 20, german: "Das wird schon.", arabic: "كله هيبقى تمام." },
      { id: 21, german: "Das klappt schon.", arabic: "هتظبط إن شاء الله." },
      { id: 22, german: "Alles im grünen Bereich?", arabic: "كله تمام؟" },
      { id: 23, german: "Alles in Butter.", arabic: "كله تمام." },
      { id: 24, german: "So weit, so gut.", arabic: "لحد دلوقتي الدنيا تمام." },
      { id: 25, german: "Alles zu seiner Zeit.", arabic: "كل حاجة في وقتها." },
      { id: 26, german: "Alles hat seine Zeit.", arabic: "لكل شيء وقته." },
      { id: 27, german: "Auf Regen folgt Sonnenschein.", arabic: "بعد الضيق يأتي الفرج." }
    ]
  }
];

export default function Sentences4() {
  const [searchTerm, setSearchTerm] = useState('');

  // حساب إجمالي عدد الجمل في كل المجموعات تلقائيًا
  const totalSentencesCount = categoriesData.reduce(
    (acc, cat) => acc + cat.sentences.length,
    0
  );

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
  };

  return (
    <div style={{ padding: '15px 10px 40px 10px', color: 'inherit', background: 'transparent', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.6rem;
          font-weight: bold;
          margin-bottom: 8px;
          color: inherit;
        }
        .total-count-badge {
          text-align: center;
          font-size: 1.15rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #22c55e;
          direction: rtl;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 25px;
          align-items: center;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .vocab-card {
          position: relative;
          width: 100%;
          max-width: 500px;
          border: 2px solid currentColor;
          border-radius: 25px 8px;
          padding: 16px 18px 14px 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .item-number {
          position: absolute;
          top: -11px;
          left: 20px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          z-index: 2;
        }
        .audio-icon {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.15rem;
          z-index: 2;
          pointer-events: none;
        }
        .sentence-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 8px;
        }
        .german-sentence {
          font-size: 1.05rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          flex: 1 1 auto;
          word-break: break-word;
        }
        .arabic-sentence {
          font-size: 1.05rem;
          font-weight: bold;
          text-align: right;
          direction: rtl;
          flex: 1 1 auto;
          word-break: break-word;
        }
      `}</style>

      {/* عنوان الصفحة الرئيسي */}
      <h1 className="page-title">الهدوء وراحة البال وعدم القلق (Ruhe, Gelassenheit und keine Sorgen)</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* عرض المجموعات والمرشحات */}
      {categoriesData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm)
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            {/* كروت المجموعة */}
            <div className="cards-container">
              {filteredSentences.map((item) => (
                <div
                  key={item.id}
                  className="vocab-card"
                  onClick={() => speakGerman(item.german)}
                >
                  <div className="item-number">{item.id}</div>
                  <div className="audio-icon">🔊</div>
                  <div className="sentence-row">
                    <div className="arabic-sentence">{item.arabic}</div>
                    <div className="german-sentence">{renderColoredGermanWord(item.german)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
