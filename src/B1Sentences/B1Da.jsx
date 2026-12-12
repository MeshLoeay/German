import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'da-sentences',
    title: 'جمل أداة الربط (da) - السبب',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Da ich wenig Zeit habe, bestelle ich Essen.", arabic: "بما أنني أملك وقتًا قليلًا، أطلب طعامًا." },
      { id: 2, german: "Da der Kurs voll ist, warte ich bis März.", arabic: "بما أن الكورس مكتمل، أنتظر حتى مارس." },
      { id: 3, german: "Da es spät war, nahmen wir ein Taxi.", arabic: "بما أن الوقت كان متأخرًا، أخذنا سيارة أجرة." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط
      { id: 4, german: "Da es regnet, bleibe ich zu Hause.", arabic: "بما أنها تمطر، أبقى في المنزل." },
      { id: 5, german: "Da ich Hunger habe, esse ich ein Brot.", arabic: "بما أنني جائع، آكل خبزًا." },
      { id: 6, german: "Da er müde ist, geht er früh schlafen.", arabic: "بما أنه متعب، يذهب للنوم مبكرًا." },
      { id: 7, german: "Da wir keine Zeit haben, kommen wir morgen.", arabic: "بما أننا لا نملك وقتًا، سنأتي غدًا." },
      { id: 8, german: "Da das Wetter schön ist, gehen wir spazieren.", arabic: "بما أن الطقس جميل، نذهب للتنزه." },
      { id: 9, german: "Da sie krank ist, arbeitet sie heute nicht.", arabic: "بما أنها مريضة، لا تعمل اليوم." },
      { id: 10, german: "Da ich Deutsch lerne, lese ich einfache Texte.", arabic: "بما أنني أتعلم الألمانية، أقرأ نصوصًا بسيطة." }
    ]
  }
];

export default function KonnektorenDa() {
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

  // تمييز أداة الربط (da) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'da') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط da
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
              textDecoration: cleanWord === 'da' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (da) في اللغة الألمانية</h1>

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