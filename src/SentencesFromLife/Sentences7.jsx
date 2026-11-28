import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'understanding_and_opinion',
    sentences: [
      { id: 1, german: "Ich bin deiner Meinung.", arabic: "أنا متفق مع رأيك." },
      { id: 2, german: "Da stimme ich dir zu.", arabic: "أنا موافقك في ده." },
      { id: 3, german: "Ich sehe das genauso.", arabic: "أنا شايف الموضوع بنفس الطريقة." },
      { id: 4, german: "Ich sehe das anders.", arabic: "أنا شايف الموضوع بشكل مختلف." },
      { id: 5, german: "Ich bin anderer Meinung.", arabic: "أنا عندي رأي مختلف." },
      { id: 6, german: "Das sehe ich nicht so.", arabic: "أنا مش شايف الموضوع كده." },
      { id: 7, german: "Ich kann dir nur teilweise zustimmen.", arabic: "أقدر أوافقك جزئيا بس." },
      { id: 8, german: "Da bin ich ganz deiner Meinung.", arabic: "أنا متفق معاك تماما." },
      { id: 9, german: "Da muss ich dir widersprechen.", arabic: "لازم أخالفك الرأي في النقطه دي." },
      { id: 10, german: "Das kommt darauf an.", arabic: "ده بيعتمد على الظروف." },
      { id: 11, german: "Das hängt davon ab.", arabic: "ده بيتووقف على كذا." },
      { id: 12, german: "Jeder hat seine eigene Meinung.", arabic: "كل واحد عنده رأيه الخاص." },
      { id: 13, german: "Das ist Ansichtssache.", arabic: "دي مسألة وجهة نظر." },
      { id: 14, german: "Jeder sieht das anders.", arabic: "كل واحد بيشوف الموضوع بشكل مختلف." },
      { id: 15, german: "Ich respektiere deine Meinung.", arabic: "أنا بحترم رأيك." },
      { id: 16, german: "Du hast einen Punkt.", arabic: "عندك وجهة نظر صحيحة." },
      { id: 17, german: "Das ist ein gutes Argument.", arabic: "دي حجة كويسة." },
      { id: 18, german: "Das überzeugt mich nicht.", arabic: "ده مش مقنع بالنسبة لي." },
      { id: 19, german: "Ich bin davon nicht überzeugt.", arabic: "أنا مش مقنع بده." },
      { id: 20, german: "Ich möchte mich dazu äußern.", arabic: "عايز أبدي رأيي في الموضوع ده." },
      { id: 21, german: "Ich möchte etwas dazu sagen.", arabic: "عايز أقول حاجة بخصوص ده." },
      { id: 22, german: "Um ehrlich zu sein, sehe ich das anders.", arabic: "بصراحة، أنا شايف الموضوع بشكل مختلف." },
      { id: 23, german: "Meiner Meinung nach ist das richtig.", arabic: "من وجهة نظري، ده صحيح." },
      { id: 24, german: "Soweit ich das beurteilen kann, ist das sinnvoll.", arabic: "على قد ما أقدر أحكم، ده منطقي." },
      { id: 25, german: "Das ist eine Frage der Perspektive.", arabic: "دي مسألة بتختلف حسب وجهة النظر." },
      { id: 26, german: "Ich kann dem zustimmen.", arabic: "أقدر أوافق على ده." },
      { id: 27, german: "Das erscheint mir sinnvoll.", arabic: "ده يبدو منطقيا بالنسبة لي." },
      { id: 28, german: "Ich sehe keinen Grund dafür.", arabic: "مش شايف أي سبب كده." },
      { id: 29, german: "Das ist ein guter Ansatz.", arabic: "دي بداية أو طريقة جيدة للتعامل مع الموضوع." },
      { id: 30, german: "Ich möchte das nicht ausschließen.", arabic: "مش عايز أستبعد الاحتمال ده." },
      { id: 31, german: "Das ist durchaus möglich.", arabic: "ده ممكن جدا." },
      { id: 32, german: "Das ist ein überzeugendes Argument.", arabic: "دي حجة مقنعة." },
      { id: 33, german: "Das klingt nach einer guten Lösung.", arabic: "ده يبدو كحل جيد." },
      { id: 34, german: "Das entspricht meinen Vorstellungen.", arabic: "ده يتوافق مع تصورى." },
      { id: 35, german: "Ich habe einen anderen Vorschlag.", arabic: "عندي اقتراح تاني." },
      { id: 36, german: "Das ist von Vorteil.", arabic: "ده فيه ميزة / مفيد." },
      { id: 37, german: "Ich sehe das als Chance.", arabic: "أنا شايف ده فرصة." },
      { id: 38, german: "Das ist eine Herausforderung für uns alle.", arabic: "ده تحد بالنسبة لنا جميعا." },
      { id: 39, german: "Das ist ein Schritt in die richtige Richtung.", arabic: "دي خطوة في الاتجاه الصحيح." },
      { id: 40, german: "Das ist nicht selbstverständlich.", arabic: "ده مش شيء مضمون أو مدفوع منه." },
      { id: 41, german: "Ich bin gespannt auf das Ergebnis.", arabic: "أنا متشوق لمعرفة النتيجة." },
      { id: 42, german: "Ich möchte mich dafür bedanken.", arabic: "أود أن أشكرك على ذلك." }
    ]
  }
];

export default function Sentences7() {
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
      <h1 className="page-title">التفاهم والخلاف وإبداء الرأي (Verständnis, Meinungsverschiedenheit und Meinung äußern)</h1>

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
