import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'surprise_and_shock',
    sentences: [
      { id: 1, german: "Echt jetzt?", arabic: "بجد؟" },
      { id: 2, german: "Ist das dein Ernst?", arabic: "أنت بتكلم بجد؟" },
      { id: 3, german: "Meinst du das ernst?", arabic: "أنت تقصد الكلام ده بجد؟" },
      { id: 4, german: "Das kann doch nicht wahr sein!", arabic: "مش معقول يكون ده حقيقي!" },
      { id: 5, german: "Das gibt's doch nicht!", arabic: "مش معقول!" },
      { id: 6, german: "Ich fasse es nicht!", arabic: "مش قادر أصدق!" },
      { id: 7, german: "Unglaublich!", arabic: "لا يصدق!" },
      { id: 8, german: "Das ist ja der Wahnsinn!", arabic: "ده شيء جنوني!" },
      { id: 9, german: "Ich bin sprachlos.", arabic: "أنا عاجز عن الكلام." },
      { id: 10, german: "Damit habe ich nicht gerechnet.", arabic: "مكنتش متوقع ده." },
      { id: 11, german: "Damit hätte ich nie gerechnet.", arabic: "عمري ما كنت أتوقع ده." },
      { id: 12, german: "Das kam völlig überraschend.", arabic: "ده جه بشكل مفاجئ تماما." },
      { id: 13, german: "Was für eine Überraschung!", arabic: "يا لها من مفاجأة!" },
      { id: 14, german: "Das ist ja unglaublich!", arabic: "ده لا يصدق فعلا!" },
      { id: 15, german: "Ich bin völlig überrascht.", arabic: "أنا متفاجئ تماما." },
      { id: 16, german: "Das haut mich um.", arabic: "ده صدممني جدا." },
      { id: 17, german: "Ich traue meinen Augen nicht.", arabic: "مش مصدق عيني." },
      { id: 18, german: "Ich traue meinen Ohren nicht.", arabic: "مش مصدق وداني." },
      { id: 19, german: "Von wegen!", arabic: "أبداً! / الكلام ده مش صحيح!" },
      { id: 20, german: "Im Leben nicht!", arabic: "مستحيل في حياتي!" },
      { id: 21, german: "Das ist doch nicht dein Ernst!", arabic: "أكيد أنت مش جاد!" },
      { id: 22, german: "Wer hätte das gedacht?", arabic: "مين كان يتخيل ده؟" },
      { id: 23, german: "Damit habe ich überhaupt nicht gerechnet.", arabic: "مكنتش متوقع ده خالص." }
    ]
  }
];

export default function Sentences10() {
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
      <h1 className="page-title">الدهشة والصدمة وعدم التصديق (Überraschung, Schock und Unglaube)</h1>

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
