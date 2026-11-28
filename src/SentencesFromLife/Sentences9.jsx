import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'clarification_and_listening',
    sentences: [
      { id: 1, german: "Was meinst du damit?", arabic: "تقصد إيه بكده؟" },
      { id: 2, german: "Wie meinst du das?", arabic: "تقصد إيه؟" },
      { id: 3, german: "Was genau meinst du?", arabic: "تقصد إيه بالضبط؟" },
      { id: 4, german: "Kannst du das genauer erklären?", arabic: "ممكن تشرح ده بشكل أدق؟" },
      { id: 5, german: "Kannst du das wiederholen?", arabic: "ممكن تكرر ده؟" },
      { id: 6, german: "Könntest du bitte etwas langsamer sprechen?", arabic: "ممكن تتكلم أبطأ شوية؟" },
      { id: 7, german: "Ich habe dich nicht verstanden.", arabic: "أنا مَفهمتش كلامك." },
      { id: 8, german: "Ich verstehe, was du meinst.", arabic: "أنا فاهم قصدك." },
      { id: 9, german: "Jetzt verstehe ich.", arabic: "دلوقتي فهمت." },
      { id: 10, german: "Das habe ich nicht ganz verstanden.", arabic: "أنا مَفهمتش ده بالكامل." },
      { id: 11, german: "Lass mich das erklären.", arabic: "سيبني أوضح الموضوع." },
      { id: 12, german: "Ich wollte damit sagen, dass ...", arabic: "كنت أقصد بكده إن..." },
      { id: 13, german: "Anders gesagt ...", arabic: "بمعنى تاني.." },
      { id: 14, german: "Mit anderen Worten ...", arabic: "بكلمات تانية.." },
      { id: 15, german: "Das heißt also ...", arabic: "يعني كده.." },
      { id: 16, german: "Um es klarzustellen ...", arabic: "للتوضيح.." },
      { id: 17, german: "Darauf wollte ich hinaus.", arabic: "ده بالضبط اللي كنت عايز أوصله." },
      { id: 18, german: "Ich komme gleich darauf zurück.", arabic: "هرجع للنقطة دي بعد شوية." },
      { id: 19, german: "Lass mich ausreden!", arabic: "سيبني أكمل كلامي!" },
      { id: 20, german: "Darf ich kurz etwas ergänzen?", arabic: "ممكن أضيف حاجة صغيرة؟" },
      { id: 21, german: "Entschuldige, dass ich dich unterbreche.", arabic: "أسف إني بقاطعك." },
      { id: 22, german: "Darf ich dich kurz unterbrechen?", arabic: "ممكن أُقاطعك لحظة؟" },
      { id: 23, german: "Hör mir bitte zu.", arabic: "اسمعني من فضلك." },
      { id: 24, german: "Ich höre dir zu.", arabic: "أنا سامعك." },
      { id: 25, german: "Ich verstehe nur Bahnhof.", arabic: "أنا مش فاهم أي حاجة خالص." },
      { id: 26, german: "Jetzt fällt der Groschen.", arabic: "أخيراً فهمت!" },
      { id: 27, german: "Das leuchtet mir ein.", arabic: "ده مقنع ومنطقي بالنسبة لي." },
      { id: 28, german: "Das liegt auf der Hand.", arabic: "ده واضح جداً / بديهي." },
      { id: 29, german: "Das ist doch offensichtlich.", arabic: "ده واضح أساساً." },
      { id: 30, german: "Ich kann dir nicht ganz folgen.", arabic: "مش قادر أتابع كلامك بالكامل." },
      { id: 31, german: "Habe ich dich richtig verstanden?", arabic: "هل فهمتك صح؟" },
      { id: 32, german: "Wenn ich dich richtig verstanden habe, meinst du ...", arabic: "لو فهمتك صح، فأنت تقصد..." },
      { id: 33, german: "Ich wollte nur sicherstellen, dass ich dich richtig verstanden habe.", arabic: "كنت بس عايز أتاكد إني فهمتك صح." }
    ]
  }
];

export default function Sentences9() {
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
      <h1 className="page-title">التوضيح والشرح والمقاطعة والاستماع (Klarstellung, Erklärung, Unterbrechung und Zuhören)</h1>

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
