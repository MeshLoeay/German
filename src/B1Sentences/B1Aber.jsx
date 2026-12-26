import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'aber-sentences',
    title: 'جمل أداة الربط (aber) - ولكن',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Ich wollte kommen, aber ich hatte keine Zeit.", arabic: "أردت أن آتي، ولكن لم يكن لديّ وقت." },
      { id: 2, level: "A1", german: "Ich bin müde, aber ich lerne noch.", arabic: "أنا متعب، ولكن ما زلت أذاكر." },
      { id: 3, level: "A1", german: "Das Essen ist gut, aber es ist teuer.", arabic: "الطعام جيد، ولكن هو غالٍ." },
      { id: 4, level: "A1", german: "Es regnet, aber wir gehen spazieren.", arabic: "تمطر، ولكن نذهب للتنزه." },
      { id: 5, level: "A1", german: "Er hat wenig Geld, aber er hilft gern.", arabic: "معه مال قليل، ولكن يساعد بكل سرور." },
      { id: 6, level: "A1", german: "Die Wohnung ist klein, aber sie ist schön.", arabic: "الشقة صغيرة، ولكن هي جميلة." },
      { id: 7, level: "A1", german: "Ich habe keinen Hunger, aber ich esse etwas.", arabic: "لست جائعًا، ولكن آكل شيئًا." },
      { id: 8, level: "A1", german: "Deutsch ist schwer, aber es macht Spaß.", arabic: "الألمانية صعبة، ولكن هي ممتعة." },
      { id: 9, level: "A1", german: "Der Film ist lang, aber er ist spannend.", arabic: "الفيلم طويل، ولكن هو مشوق." },
      { id: 10, level: "A1", german: "Sie spricht langsam, aber man versteht sie gut.", arabic: "هي تتحدث ببطء، ولكن نفهمها جيدًا." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Bewerbung war überzeugend, aber die Stelle wurde bereits besetzt.", arabic: "كان طلب التقديم مقنعًا، ولكن الوظيفة شُغلت بالفعل." },
      { id: 12, level: "B1", german: "Wir haben den Vertrag gründlich geprüft, aber ein Punkt blieb unklar.", arabic: "فحصنا العقد بدقة، ولكن بقيت نقطة غير واضحة." },
      { id: 13, level: "B1", german: "Die Maßnahme sollte Kosten sparen, aber sie verursachte neue Ausgaben.", arabic: "كان من المفترض أن يوفر الإجراء التكاليف، ولكن تسبب في نفقات جديدة." },
      { id: 14, level: "B1", german: "Er hat sich intensiv vorbereitet, aber die Prüfung fiel trotzdem schwer.", arabic: "استعد بشكل مكثف، ولكن الامتحان جاء صعبًا رغم ذلك." },
      { id: 15, level: "B1", german: "Die Verbindung war instabil, aber wir konnten das Gespräch zu Ende führen.", arabic: "كان الاتصال غير مستقر، ولكن استطعنا إتمام المحادثة." },
      { id: 16, level: "B1", german: "Der Vorschlag klingt vernünftig, aber er lässt sich kaum umsetzen.", arabic: "الاقتراح يبدو منطقيًا، ولكن بالكاد يمكن تنفيذه." },
      { id: 17, level: "B1", german: "Sie hat sich mehrfach entschuldigt, aber das Vertrauen ist noch nicht zurück.", arabic: "اعتذرت عدة مرات، ولكن الثقة لم تعد بعد." },
      { id: 18, level: "B1", german: "Das Gerät bietet viele Funktionen, aber die Bedienung ist kompliziert.", arabic: "الجهاز يوفر وظائف كثيرة، ولكن تشغيله معقد." },
      { id: 19, level: "B1", german: "Wir wollten den Termin einhalten, aber der Zug hatte Verspätung.", arabic: "أردنا الالتزام بالموعد، ولكن القطار تأخر." },
      { id: 20, level: "B1", german: "Die Argumente sind nachvollziehbar, aber sie reichen nicht für eine Zustimmung.", arabic: "الحجج مفهومة، ولكنها لا تكفي للموافقة." }
    ]
  }
];

export default function KonnektorenAber() {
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

  // تمييز أداة الربط (aber) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'aber') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط aber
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
              textDecoration: cleanWord === 'aber' ? 'underline' : 'none',
            }}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      );
    });
  };

  const getLevelBadgeColor = (level) => {
    if (level === 'B1') return '#a855f7';
    if (level === 'A2') return '#00bfff';
    return '#22c55e';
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
        .item-level {
          position: absolute;
          top: -11px;
          right: 20px;
          height: 22px;
          padding: 0 8px;
          border-radius: 12px;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          direction: rtl;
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
      <h1 className="page-title">أدوات الربط: استخدام (aber) في اللغة الألمانية</h1>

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
                  <div
                    className="item-level"
                    style={{
                      backgroundColor: getLevelBadgeColor(item.level),
                    }}
                  >
                    كلمات {item.level}
                  </div>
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