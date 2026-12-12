import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'im-gegensatz-zu-sentences',
    title: 'جمل الصيغة (im Gegensatz zu) - على عكس / مقارنة بـ',
    sentences: [
      // الجملة المستخرجة من الصورة
      { id: 1, german: "Im Gegensatz zu meinem Bruder trinke ich gern Kaffee.", arabic: "على عكس أخي، أحب أنا شرب القهوة." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط
      { id: 2, german: "Im Gegensatz zu der Stadt ist das Dorf sehr ruhig.", arabic: "على عكس المدينة، القرية هادئة جدًا." },
      { id: 3, german: "Im Gegensatz zu mir lernt er sehr schnell.", arabic: "على عكسِ، هو يتعلم بسرعة جدًا." },
      { id: 4, german: "Im Gegensatz zu heute war es gestern warm.", arabic: "على عكس اليوم، كان الجو دافئًا أمس." },
      { id: 5, german: "Im Gegensatz zu dem Zug ist das Auto flexibel.", arabic: "على عكس القطار، السيارة مرنة." },
      { id: 6, german: "Im Gegensatz zu seiner Schwester isst er gern Fleisch.", arabic: "على عكس أخته، هو يحب أكل اللحوم." },
      { id: 7, german: "Im Gegensatz zu dem Film ist das Buch kurz.", arabic: "على عكس الفيلم، الكتاب قصير." },
      { id: 8, german: "Im Gegensatz zu den Ferien haben wir jetzt viel Arbeit.", arabic: "على عكس الإجازة، لدينا الآن عمل كثير." },
      { id: 9, german: "Im Gegensatz zu meinem Freund gehe ich früh schlafen.", arabic: "على عكس صديقي، أذهب للنوم مبكرًا." },
      { id: 10, german: "Im Gegensatz zu dem alten Handy ist das neue schnell.", arabic: "على عكس الهاتف القديم، الجديد سريع." }
    ]
  }
];

export default function KonnektorenImGegensatzZu() {
  const [searchTerm, setSearchTerm] = useState('');

  // حساب إجمالي عدد الجمل تلقائيًا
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

  // تمييز الصيغة (im Gegensatz zu) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'im' || cleanWord === 'gegensatz' || cleanWord === 'zu') {
        wordColor = '#f59e0b'; // لون ذهبي مميز للصيغة im Gegensatz zu
        isBold = true;
      } else if (index === 0 && cleanWord === 'der') {
        wordColor = '#00bfff';
        isBold = true;
      } else if (index === 0 && cleanWord === 'das') {
        wordColor = '#22c55e';
        isBold = true;
      } else if (index === 0 && cleanWord === 'die') {
        wordColor = '#ec4899';
        isBold = true;
      }

      return (
        <React.Fragment key={index}>
          <span
            style={{
              color: wordColor,
              fontWeight: isBold ? '900' : 'inherit',
              textDecoration:
                cleanWord === 'im' || cleanWord === 'gegensatz' || cleanWord === 'zu'
                  ? 'underline'
                  : 'none',
            }}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      );
    });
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
          min-width: 24px;
          height: 22px;
          padding: 0 5px;
          border-radius: 12px;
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
      <h1 className="page-title">أدوات الربط وحروف الجر: استخدام (im Gegensatz zu) في اللغة الألمانية</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* عرض الجمل */}
      {categoriesData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm)
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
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
                    <div className="german-sentence">{renderStyledGermanSentence(item.german)}</div>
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