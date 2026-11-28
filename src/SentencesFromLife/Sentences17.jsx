import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'social_relations_and_daily_life',
    sentences: [
      { id: 1, german: "Wie geht's dir?", arabic: "عامل إيه؟" },
      { id: 2, german: "Wie läuft's?", arabic: "أخبارك إيه؟" },
      { id: 3, german: "Wie läuft es bei dir?", arabic: "الأمور ماشية إزاي معاك؟" },
      { id: 4, german: "Was geht ab?", arabic: "إيه الأخبار؟ (عامية)." },
      { id: 5, german: "Na, wie geht's?", arabic: "ها، عامل إيه؟" },
      { id: 6, german: "Na, wie steht's?", arabic: "ها، أخبارك إيه؟" },
      { id: 7, german: "Wie stehen die Aktien?", arabic: "أخبارك إيه؟ (تعبير عامي)." },
      { id: 8, german: "Alles gut so weit?", arabic: "كله تمام لحد دلوقتي؟" },
      { id: 9, german: "Ist bei dir alles in Ordnung?", arabic: "كل حاجة تمام عندك؟" },
      { id: 10, german: "Alles bestens!", arabic: "كله ممتاز!" },
      { id: 11, german: "Mir geht es wunderbar.", arabic: "أنا بخير جداً." },
      { id: 12, german: "Mir geht es super.", arabic: "أنا ممتاز." },
      { id: 13, german: "Ganz gut, danke.", arabic: "كويس، شكرا." },
      { id: 14, german: "Na ja, geht so. Danke.", arabic: "ماشي الحال، شكرا." },
      { id: 15, german: "Kann sein. Alles ist möglich.", arabic: "ممكن. كل شيء وارد." },
      { id: 16, german: "Schön, dich zu sehen!", arabic: "سعيد برؤيتك!" },
      { id: 17, german: "Lange nicht gesehen!", arabic: "بقالي كتير مشوففتكش!" },
      { id: 18, german: "Was machst du gerade?", arabic: "بتعمل إيه دلوقتي؟" },
      { id: 19, german: "Was hast du heute vor?", arabic: "ناوي تعمل إيه النهاردة؟" },
      { id: 20, german: "Wie war dein Tag?", arabic: "كان يومك عامل إزاي؟" },
      { id: 21, german: "Was gibt's Neues?", arabic: "إيه الجديد؟" },
      { id: 22, german: "Erzähl mal!", arabic: "احكيلي!" },
      { id: 23, german: "Das freut mich für dich.", arabic: "أنا فرحان علشانك." },
      { id: 24, german: "Das tut mir leid für dich.", arabic: "أنا آسف علشانك." },
      { id: 25, german: "Ich wünsche dir viel Spaß.", arabic: "أتمنالك وقت ممتع." },
      { id: 26, german: "Wir bleiben in Kontakt.", arabic: "هنفضل على تواصل." },
      { id: 27, german: "Lass uns in Kontakt bleiben.", arabic: "خلينا على تواصل." },
      { id: 28, german: "Ich habe dich vermisst.", arabic: "وحشتني." },
      { id: 29, german: "Du fehlst mir.", arabic: "أنت وحشتني." },
      { id: 30, german: "Ich bin immer für dich da.", arabic: "أنا موجود دايما علشانك." },
      { id: 31, german: "Das ist wirklich nett von dir.", arabic: "ده لطف كبير منك." },
      { id: 32, german: "Das weiß ich zu schätzen.", arabic: "أنا بقدر ده جدا." },
      { id: 33, german: "Das bedeutet mir viel.", arabic: "ده معناه كبير بالنسبة لي." },
      { id: 34, german: "Das bleibt unter uns.", arabic: "ده سر بينا." },
      { id: 35, german: "Es ist aus zwischen uns.", arabic: "انتهى كل شيء بينا." }
    ]
  }
];

export default function Sentences17() {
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
      <h1 className="page-title">العلاقات الاجتماعية والتعامل اليومي (Soziale Beziehungen und Alltag)</h1>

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