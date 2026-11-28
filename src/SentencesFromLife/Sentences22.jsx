import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'time_numbers_quantities_and_comparisons',
    sentences: [
      { id: 1, german: "Mindestens", arabic: "على الأقل." },
      { id: 2, german: "Höchstens", arabic: "على الأكثر." },
      { id: 3, german: "Mehr oder weniger", arabic: "أكثر أو أقل / تقريبا." },
      { id: 4, german: "Im Durchschnitt", arabic: "في المتوسط." },
      { id: 5, german: "Insgesamt", arabic: "إجمالا." },
      { id: 6, german: "Im Vergleich zu", arabic: "بالمقارنة مع." },
      { id: 7, german: "Im Gegensatz zu", arabic: "على النقيض من." },
      { id: 8, german: "Einer nach dem anderen", arabic: "واحدا تلو الآخر." },
      { id: 9, german: "Nach und nach", arabic: "تدريجيا." },
      { id: 10, german: "Von Anfang an", arabic: "من البداية." },
      { id: 11, german: "Von heute auf morgen", arabic: "بين يوم وليلة." },
      { id: 12, german: "Auf einmal", arabic: "فجأة / مرة واحدة." },
      { id: 13, german: "Plötzlich", arabic: "فجأة." },
      { id: 14, german: "Gleichzeitig", arabic: "في نفس الوقت." },
      { id: 15, german: "Nacheinander", arabic: "بالتتابع." },
      { id: 16, german: "Früher als erwartet", arabic: "أبكر مما كان متوقعا." },
      { id: 17, german: "Später als geplant", arabic: "متأخرا عن المخطط." },
      { id: 18, german: "Nicht mehr als ...", arabic: "ليس أكثر من..." },
      { id: 19, german: "Nicht weniger als ...", arabic: "ليس أقل من..." },
      { id: 20, german: "So schnell wie möglich", arabic: "بأسرع ما يمكن." },
      { id: 21, german: "So gut wie möglich", arabic: "بأفضل شكل ممكن." },
      { id: 22, german: "Je mehr, desto besser.", arabic: "كلما زاد، كان أفضل." },
      { id: 23, german: "Je länger, desto schwieriger.", arabic: "كلما طال الوقت، أصبح الأمر أصعب." },
      { id: 24, german: "Das ist doppelt so teuer.", arabic: "ده أعلى بمرتين." },
      { id: 25, german: "Das ist halb so schlimm.", arabic: "الموضوع مش بالسوء ده." },
      { id: 26, german: "Das ist ungefähr gleich.", arabic: "ده متساوي تقريبا." },
      { id: 27, german: "Das macht keinen großen Unterschied.", arabic: "ده مش بيعمل فرق كبير." },
      { id: 28, german: "Um ein Vielfaches besser", arabic: "أفضل بأضعاف." },
      { id: 29, german: "Ein bisschen mehr", arabic: "شوية أكثر." },
      { id: 30, german: "Ein bisschen weniger", arabic: "شوية أقل." }
    ]
  }
];

export default function Sentences22() {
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
      <h1 className="page-title">الوقت والأرقام والكمية والمقارنة (Zeit, Zahlen, Mengen und Vergleiche)</h1>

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
