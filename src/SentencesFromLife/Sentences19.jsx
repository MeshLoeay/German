import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'forgetting_memory_and_concentration',
    sentences: [
      { id: 1, german: "Ich habe es vergessen.", arabic: "أنا نسيت." },
      { id: 2, german: "Das habe ich völlig vergessen.", arabic: "أنا نسيت ده تماما." },
      { id: 3, german: "Ich kann mich nicht erinnern.", arabic: "مش قادر أفتكر." },
      { id: 4, german: "Ich erinnere mich daran.", arabic: "أنا فاكر ده." },
      { id: 5, german: "Ich erinnere mich noch genau daran.", arabic: "لسه فاكر ده كويس جدا." },
      { id: 6, german: "Wenn ich mich richtig erinnere ...", arabic: "لو أنا فاكر صح..." },
      { id: 7, german: "Wenn ich mich nicht irre ...", arabic: "لو أنا مش غلطان..." },
      { id: 8, german: "Soweit ich mich erinnere ...", arabic: "على حد ما أتذكر..." },
      { id: 9, german: "Das kommt mir bekannt vor.", arabic: "ده مألوف بالنسبة لي." },
      { id: 10, german: "Das sagt mir etwas.", arabic: "الاسم أو الموضوع ده مألوف ليا." },
      { id: 11, german: "Das sagt mir gar nichts.", arabic: "ده مش مألوف ليا خالص." },
      { id: 12, german: "Ich habe es auf der Zunge.", arabic: "الكلمة على طرف لساني." },
      { id: 13, german: "Wie hieß das noch mal?", arabic: "كان اسمه إيه تاني؟" },
      { id: 14, german: "Ich habe den Faden verloren.", arabic: "فقدت تسلسل أفكاري." },
      { id: 15, german: "Wo waren wir stehen geblieben?", arabic: "كنا وقفنا عند إيه؟" },
      { id: 16, german: "Ich bin gerade abgelenkt.", arabic: "أنا مشتت دلوقتي." },
      { id: 17, german: "Ich war kurz abgelenkt.", arabic: "كنت مشتت للحظة." },
      { id: 18, german: "Ich kann mich nicht konzentrieren.", arabic: "مش قادر أركز." },
      { id: 19, german: "Ich muss mich konzentrieren.", arabic: "لازم أركز." },
      { id: 20, german: "Ich habe kurz abgeschaltet.", arabic: "فصلت ذهنيا للحظة." },
      { id: 21, german: "Ich habe es mir gemerkt.", arabic: "حفظت المعلومة." },
      { id: 22, german: "Das werde ich mir merken.", arabic: "هحاول أفتكر ده." },
      { id: 23, german: "Das kann ich mir nicht merken.", arabic: "مش قادر أحفظ ده." },
      { id: 24, german: "Mir ist gerade etwas eingefallen.", arabic: "افتكرت حاجة دلوقتي." },
      { id: 25, german: "Jetzt fällt es mir wieder ein.", arabic: "افتكرت دلوقتي." },
      { id: 26, german: "Ich habe es wieder vergessen.", arabic: "نسيت تاني." },
      { id: 27, german: "Das ist mir entfallen.", arabic: "المعلومة دي راحت من بالي." },
      { id: 28, german: "Ich muss mein Gedächtnis auffrischen.", arabic: "لازم أنعش ذاكرتي." },
      { id: 29, german: "Ich habe den Überblick verloren.", arabic: "فقدت القدرة على متابعة كل حاجة." }
    ]
  }
];

export default function Sentences19() {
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
      <h1 className="page-title">النسيان والذاكرة والتركيز (Vergessen, Gedächtnis und Konzentration)</h1>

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
