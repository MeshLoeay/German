import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'time_and_patience',
    sentences: [
      { id: 1, german: "Es ist höchste Zeit.", arabic: "لقد حان الوقت فعلا." },
      { id: 2, german: "Es wird langsam Zeit.", arabic: "جه الوقت خلاص." },
      { id: 3, german: "Es ist noch nicht so weit.", arabic: "لسه الوقت مجاش." },
      { id: 4, german: "Ich habe keine Zeit.", arabic: "معنديش وقت." },
      { id: 5, german: "Ich habe gerade keine Zeit.", arabic: "مشغول دلوقتي." },
      { id: 6, german: "Ich bin gleich zurück.", arabic: "هرجع حالا." },
      { id: 7, german: "Ich bin gleich fertig.", arabic: "هخلص حالا." },
      { id: 8, german: "Einen Moment bitte!", arabic: "لحظة من فضلك!" },
      { id: 9, german: "Warte mal kurz!", arabic: "استنى لحظة!" },
      { id: 10, german: "Gib mir noch etwas Zeit.", arabic: "اديني شوية وقت كمان." },
      { id: 11, german: "Das dauert nicht lange.", arabic: "مش هياخد وقت طويل." },
      { id: 12, german: "Es dauert eine Weile.", arabic: "الموضوع هياخد بعض الوقت." },
      { id: 13, german: "Die Zeit vergeht wie im Flug.", arabic: "الوقت بيعدي بسرعة البرق." },
      { id: 14, german: "Die Zeit läuft mir davon.", arabic: "الوقت بيفلت مني." },
      { id: 15, german: "Ich stehe unter Zeitdruck.", arabic: "أنا تحت ضغط الوقت." },
      { id: 16, german: "Ich habe es eilig.", arabic: "أنا مستعجل." },
      { id: 17, german: "Keine Zeit zu verlieren!", arabic: "مفيش وقت نضيعه!" },
      { id: 18, german: "Wir müssen uns beeilen.", arabic: "لازم نستعجل." },
      { id: 19, german: "Lass uns keine Zeit verschwenden.", arabic: "خلينا منضيعش وقت." },
      { id: 20, german: "Ich verschiebe das auf morgen.", arabic: "هأجل ده لبكرة." },
      { id: 21, german: "Können wir das auf später verschieben?", arabic: "ممكن نأجل ده لوقت لاحق؟" },
      { id: 22, german: "Das hat noch Zeit.", arabic: "الموضوع لسه فيه وقت." },
      { id: 23, german: "Es ist nur eine Frage der Zeit.", arabic: "دي مجرد مسألة وقت." },
      { id: 24, german: "Früher oder später.", arabic: "عاجلا أم آجلا." },
      { id: 25, german: "Von Zeit zu Zeit.", arabic: "من وقت للتاني." },
      { id: 26, german: "In letzter Zeit.", arabic: "في الفترة الأخيرة." },
      { id: 27, german: "Mit der Zeit.", arabic: "مع مرور الوقت." },
      { id: 28, german: "Zurzeit bin ich beschäftigt.", arabic: "أنا مشغول حاليا." },
      { id: 29, german: "Mittlerweile habe ich mich daran gewöhnt.", arabic: "مع مرور الوقت اتعودت على ده." },
      { id: 30, german: "Ich komme später darauf zurück.", arabic: "هرجع للموضوع ده بعدين." },
      { id: 31, german: "Besser spät als nie.", arabic: "أن تأتي متأخرا خير من ألا تأتي أبدا." },
      { id: 32, german: "Gut Ding will Weile haben.", arabic: "الأشياء الجيدة تحتاج إلى وقت." }
    ]
  }
];

export default function Sentences13() {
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
      <h1 className="page-title">الوقت والصبر والتأجيل والاستعجال (Zeit, Geduld, Aufschieben und Eile)</h1>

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
