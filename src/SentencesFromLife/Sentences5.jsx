import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'feelings_and_mood',
    sentences: [
      { id: 1, german: "Ich bin gut gelaunt.", arabic: "أنا مبسوط ومزاجي كويس." },
      { id: 2, german: "Ich habe keine gute Laune.", arabic: "مزاجي مش كويس." },
      { id: 3, german: "Ich bin schlecht gelaunt.", arabic: "أنا متعكر المزاج." },
      { id: 4, german: "Ich bin nicht in der Stimmung.", arabic: "أنا مش في المود." },
      { id: 5, german: "Ich bin gestresst.", arabic: "أنا متوتر." },
      { id: 6, german: "Ich bin besorgt.", arabic: "أنا قلقان." },
      { id: 7, german: "Ich mache mir Sorgen.", arabic: "أنا قلقان / بشيل هم." },
      { id: 8, german: "Ich habe Lampenfieber.", arabic: "عندي رهبة قبل موقف مهم." },
      { id: 9, german: "Ich bin total durch den Wind.", arabic: "أنا ملخبط ومش مركز خالص." },
      { id: 10, german: "Ich bin auf Wolke sieben.", arabic: "أنا في قمة السعادة." },
      { id: 11, german: "Ich bin Feuer und Flamme.", arabic: "أنا متحمس جداً." },
      { id: 12, german: "Das macht mich wahnsinnig.", arabic: "ده بيجنني." },
      { id: 13, german: "Das ist ja verrückt!", arabic: "ده جنوني فعلاً!" },
      { id: 14, german: "Du treibst mich in den Wahnsinn.", arabic: "أنت هنجتني." },
      { id: 15, german: "Wie aufmerksam von dir!", arabic: "ده لطف منك." },
      { id: 16, german: "Das hat mich aufgeheitert.", arabic: "ده حسن مزاجي ورفع معنوياتي." },
      { id: 17, german: "Das freut mich sehr.", arabic: "ده بيسعدني جداً." },
      { id: 18, german: "Ich bin beeindruckt.", arabic: "أنا منبهر." },
      { id: 19, german: "Es ist mir peinlich.", arabic: "أنا محرج." },
      { id: 20, german: "Ich bin schockiert.", arabic: "أنا مصدوم." },
      { id: 21, german: "Mir fehlen die Worte.", arabic: "مش لافي كلام أقوله." },
      { id: 22, german: "Ich kann das nicht fassen.", arabic: "مش قادر أستوعب ده." },
      { id: 23, german: "Ich weiß ganz genau, wie es sich anfühlt.", arabic: "أنا عارف الإحساس ده عامل إزاي." },
      { id: 24, german: "Ich weiß genau, wie du dich fühlst.", arabic: "أنا عارف أنت حاسس بإيه." },
      { id: 25, german: "Was bedrückt dich?", arabic: "إيه اللي مضايقك؟" },
      { id: 26, german: "Was bedrückt dich, mein Freund?", arabic: "إيه اللي مضايقك يا صديقي؟" },
      { id: 27, german: "Ich bin ein Morgenmuffel.", arabic: "مزاجي بيكون سيء الصبح ومش بحب حد يكلمني." },
      { id: 28, german: "Du bist aber ein Morgenmuffel!", arabic: "أنت مزاجك وحش جدا الصبح!" },
      { id: 29, german: "Ich bin ein Pechvogel.", arabic: "أنا منحوس / حظي سيء." },
      { id: 30, german: "Ich habe es irgendwie geahnt.", arabic: "كنت حاسس بكده بطريقة ما." },
      { id: 31, german: "Das liegt mir am Herzen.", arabic: "الموضوع ده عزيز على قلبي." },
      { id: 32, german: "Ich sehe das positiv.", arabic: "أنا بنظر للموضوع بايجابية." },
      { id: 33, german: "Das ist mir schleierhaft.", arabic: "الموضوع غامض بالنسبة لي ومش قادر أفهمه." }
    ]
  }
];

export default function Sentences5() {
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
      <h1 className="page-title">المشاعر والمزاج والحالة النفسية (Gefühle, Stimmung und psychische Verfassung)</h1>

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
