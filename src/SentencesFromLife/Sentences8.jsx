import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'thinking_and_decisions',
    sentences: [
      { id: 1, german: "Ich muss darüber nachdenken.", arabic: "لازم أفكر في الموضوع." },
      { id: 2, german: "Ich denke darüber nach.", arabic: "أنا بفكر في الموضوع." },
      { id: 3, german: "Ich mache mir Gedanken darüber.", arabic: "أنا شاغل بالي بالموضوع." },
      { id: 4, german: "Ich habe es mir anders überlegt.", arabic: "غيرت رأيي." },
      { id: 5, german: "Ich habe mich entschieden.", arabic: "أنا قررت." },
      { id: 6, german: "Ich kann mich nicht entscheiden.", arabic: "مش قادر أقرر." },
      { id: 7, german: "Ich kann mich nicht zwischen den beiden Optionen entscheiden.", arabic: "مش قادر أختار بين الاختيارين." },
      { id: 8, german: "Das fällt mir schwer.", arabic: "ده صعب علي." },
      { id: 9, german: "Ich bin mir nicht sicher.", arabic: "أنا مش متأكد." },
      { id: 10, german: "Ich bin mir da nicht ganz sicher.", arabic: "أنا مش متأكد من الموضوع ده تماما." },
      { id: 11, german: "Ich habe meine Zweifel.", arabic: "عندي شكوك." },
      { id: 12, german: "Ich bin hin- und hergerissen.", arabic: "أنا محتار بين اختيارين." },
      { id: 13, german: "Ich weiß nicht, was ich tun soll.", arabic: "مش عارف أعمل إيه." },
      { id: 14, german: "Ich stehe vor einer schwierigen Entscheidung.", arabic: "أنا قدام قرار صعب." },
      { id: 15, german: "Ich muss eine Entscheidung treffen.", arabic: "لازم أخد قرار." },
      { id: 16, german: "Die Entscheidung liegt bei dir.", arabic: "القرار يرجع ليك." },
      { id: 17, german: "Das musst du selbst entscheiden.", arabic: "لازم تقرر بنفسك." },
      { id: 18, german: "Ich lasse mir das noch durch den Kopf gehen.", arabic: "هفكر في الموضوع شوية كمان." },
      { id: 19, german: "Ich habe es mir gründlich überlegt.", arabic: "فكرت في الموضوع كويس جدا." },
      { id: 20, german: "Im Nachhinein ist man immer schlauer.", arabic: "بعد ما الواقعة تحصل، بنعرف نحكم عليها أحسن." },
      { id: 21, german: "Hätte, hätte, Fahrradkette.", arabic: "يا ريت ويا ريت مش هتغير حاجة (تعبير ساخر)." },
      { id: 22, german: "Das ist leichter gesagt als getan.", arabic: "الكلام أسهل من الفعل." },
      { id: 23, german: "Ich weiß nicht, was mich erwartet.", arabic: "مش عارف إيه اللي مستنيني." },
      { id: 24, german: "Ich gehe auf Nummer sicher.", arabic: "أنا باخد احتياطاتي وبضمن نفسي." },
      { id: 25, german: "Ich überlasse das dir.", arabic: "هسيب القرار ليك." },
      { id: 26, german: "Ich bin offen für Vorschläge.", arabic: "أنا منفتح على الاقتراحات." },
      { id: 27, german: "Ich ziehe es in Betracht.", arabic: "أنا باخد الموضوع في الاعتبار." },
      { id: 28, german: "Das ist eine Überlegung wert.", arabic: "الموضوع يستحق التفكير." },
      { id: 29, german: "Ich habe mich für diese Option entschieden.", arabic: "اخترت الاختيار ده." },
      { id: 30, german: "Ich schwanke noch zwischen beiden.", arabic: "لسه متردد بين الاتنين." }
    ]
  }
];

export default function Sentences8() {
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
      <h1 className="page-title">التفكير والقرارات والاختيارات (Nachdenken, Entscheidungen und Wahlmöglichkeiten)</h1>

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
