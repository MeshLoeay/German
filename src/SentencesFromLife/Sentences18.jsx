import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'fatigue_health_and_sleep',
    sentences: [
      { id: 1, german: "Ich bin müde.", arabic: "أنا تعبان / نُعسان." },
      { id: 2, german: "Ich bin erschöpft.", arabic: "أنا مرهق." },
      { id: 3, german: "Ich bin völlig fertig.", arabic: "أنا منهك تماما." },
      { id: 4, german: "Ich bin fix und fertig.", arabic: "أنا تعبان جداً." },
      { id: 5, german: "Ich brauche eine Pause.", arabic: "محتاج استراحة." },
      { id: 6, german: "Ich muss mich ausruhen.", arabic: "لازم أرتاح." },
      { id: 7, german: "Ich bin heute nicht ausgeschlafen.", arabic: "أنا منمنش كفاية النهارده." },
      { id: 8, german: "Ich habe schlecht geschlafen.", arabic: "نمت بشكل سيئ." },
      { id: 9, german: "Ich habe verschlafen.", arabic: "نمت زيادة وفاتني الموعد." },
      { id: 10, german: "Ich habe verpennt.", arabic: "نمت زيادة وفاتني الموعد (عامية)." },
      { id: 11, german: "Ich kann nicht einschlafen.", arabic: "مش قادر أنام." },
      { id: 12, german: "Ich bin gerade aufgewacht.", arabic: "لسه صاحي من النوم." },
      { id: 13, german: "Ich gehe jetzt schlafen.", arabic: "أنا رايح أنام دلوقتي." },
      { id: 14, german: "Ich brauche etwas Schlaf.", arabic: "محتاج شوية نوم." },
      { id: 15, german: "Ich habe Kopfschmerzen.", arabic: "عندي صداع." },
      { id: 16, german: "Mir ist schwindelig.", arabic: "عندي دوخة." },
      { id: 17, german: "Mir ist übel.", arabic: "حاسس بغثيان." },
      { id: 18, german: "Mir ist schlecht.", arabic: "حاسس إني هَرْجع / تعبان." },
      { id: 19, german: "Ich habe Bauchschmerzen.", arabic: "عندي ألم في البطن." },
      { id: 20, german: "Ich habe Halsschmerzen.", arabic: "عندي التهاب أو ألم في الحلق." },
      { id: 21, german: "Ich habe Husten.", arabic: "عندي كحة." },
      { id: 22, german: "Ich fühle mich nicht gut.", arabic: "مش حاسس إني كويس." },
      { id: 23, german: "Ich fühle mich heute nicht besonders gut.", arabic: "مش حاسس إني كويس أوي النهارده." },
      { id: 24, german: "Ich bin erkältet.", arabic: "عندي برد." },
      { id: 25, german: "Ich glaube, ich werde krank.", arabic: "أعتقد إني هتعب." },
      { id: 26, german: "Ich muss zum Arzt.", arabic: "لازم أروح للدكتور." },
      { id: 27, german: "Ich habe einen Termin beim Arzt.", arabic: "عندي موعد عند الدكتور." },
      { id: 28, german: "Gute Besserung!", arabic: "ألف سلامة!" },
      { id: 29, german: "Ich hoffe, es geht dir bald besser.", arabic: "أتمنى تتحسن قريبا." },
      { id: 30, german: "Wie soll ich einschlafen, wenn mir ständig so viele Gedanken durch den Kopf gehen?", arabic: "إزاي أعرف أنام وأنا دماغي مليانة أفكار طول الوقت؟" },
      { id: 31, german: "Mir geht so viel durch den Kopf.", arabic: "في أفكار كتير بتدور في دماغي." },
      { id: 32, german: "Ich brauche etwas Ruhe.", arabic: "محتاج شوية هدوء." }
    ]
  }
];

export default function Sentences18() {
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
      <h1 className="page-title">التعب والإرهاق والصحة والنوم (Müdigkeit, Erschöpfung, Gesundheit und Schlaf)</h1>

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
