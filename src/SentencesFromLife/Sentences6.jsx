import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'encouragement_and_wishes',
    sentences: [
      { id: 1, german: "Du schaffst das!", arabic: "أنت تقدر تعملها!" },
      { id: 2, german: "Ich glaube an dich.", arabic: "أنا مؤمن بيك." },
      { id: 3, german: "Gib nicht auf!", arabic: "متستسلمش!" },
      { id: 4, german: "Gib niemals auf!", arabic: "إياك تستسلم أبداً!" },
      { id: 5, german: "Kopf hoch!", arabic: "ارفع راسك!" },
      { id: 6, german: "Du kannst auf mich zählen.", arabic: "تقدر تعتمد علي." },
      { id: 7, german: "Ich bin für dich da.", arabic: "أنا موجود علشانك." },
      { id: 8, german: "Ich stehe hinter dir.", arabic: "أنا بدعمك وواقف في ضهرك." },
      { id: 9, german: "Ich halte dir den Rücken frei.", arabic: "أنا هأساندك وأشيل عنك العوائق." },
      { id: 10, german: "Ich wünsche dir viel Erfolg.", arabic: "أتمنى لك التوفيق." },
      { id: 11, german: "Viel Glück!", arabic: "حظ سعيد!" },
      { id: 12, german: "Ich drücke dir die Daumen.", arabic: "بنمنالك التوفيق." },
      { id: 13, german: "Das hast du gut gemacht!", arabic: "أنت عملت ده كويس!" },
      { id: 14, german: "Weiter so!", arabic: "استمر كده!" },
      { id: 15, german: "Mach weiter so!", arabic: "كمل على نفس المنوال!" },
      { id: 16, german: "Du bist auf dem richtigen Weg.", arabic: "أنت ماشي في الطريق الصحيح." },
      { id: 17, german: "Jeder Anfang ist schwer.", arabic: "كل بداية صعبة." },
      { id: 18, german: "Schritt für Schritt.", arabic: "خطوة بخطوة." },
      { id: 19, german: "Rom wurde auch nicht an einem Tag erbaut.", arabic: "روما لم تبن في يوم واحد." },
      { id: 20, german: "Übung macht den Meister.", arabic: "الممارسة تصنع الإتقان." },
      { id: 21, german: "Hauptsache, du gibst nicht auf.", arabic: "المهم إنك متستسلمش." },
      { id: 22, german: "Ich bin stolz auf dich.", arabic: "أنا فخور بيك." },
      { id: 23, german: "Das wird sich auszahlen.", arabic: "ده هتظهر نتيجته وهستفيد منه." },
      { id: 24, german: "Bleib dran!", arabic: "استمر ومتوقفش!" },
      { id: 25, german: "Du bist nicht allein.", arabic: "أنت مش لوحدك." },
      { id: 26, german: "Ich wünsche dir eine baldige Genesung.", arabic: "أتمنى لك الشفاء العاجل." },
      { id: 27, german: "Alles Gute zum Geburtstag!", arabic: "كل سنة وأنت طيب!" },
      { id: 28, german: "Ich wünsche dir alles Gute.", arabic: "أتمنالك كل خير." },
      { id: 29, german: "Lass den Kopf nicht hängen!", arabic: "متحبطش!" }
    ]
  }
];

export default function Sentences6() {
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
      <h1 className="page-title">التشجيع والدعم والتمنيات (Ermutigung, Unterstützung und Wünsche)</h1>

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
