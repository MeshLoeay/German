import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'future_goals_and_life',
    sentences: [
      { id: 1, german: "Ich mache mir Gedanken über meine Zukunft.", arabic: "بفكر في مستقبلي." },
      { id: 2, german: "Ich denke jeden Tag über meine Zukunft nach.", arabic: "بفكر في مستقبلي كل يوم." },
      { id: 3, german: "Ich habe große Ziele.", arabic: "عندي أهداف كبيرة." },
      { id: 4, german: "Ich möchte etwas aus meinem Leben machen.", arabic: "عايز أحقق حاجة في حياتي." },
      { id: 5, german: "Ich möchte meine Ziele erreichen.", arabic: "عايز أُحقق أهدافي." },
      { id: 6, german: "Ich arbeite an mir selbst.", arabic: "بشتغل على تطوير نفسي." },
      { id: 7, german: "Ich versuche, mich ständig weiterzuentwickeln.", arabic: "بمحاول أطور نفسي باستمرار." },
      { id: 8, german: "Ich gebe mein Bestes, um erfolgreich zu sein.", arabic: "بذل قصارى جهدي علشان أنجح." },
      { id: 9, german: "Ich lasse mich nicht entmutigen.", arabic: "مش هسمح للإحباط يسيطر علي." },
      { id: 10, german: "Egal, was passiert, ich gebe nicht auf.", arabic: "مهما حصل، مش هستسلم." },
      { id: 11, german: "Ich werde meinen Weg gehen.", arabic: "هكمل طريقي." },
      { id: 12, german: "Ich weiß, was ich will.", arabic: "أنا عارف أنا عايز إيه." },
      { id: 13, german: "Ich habe einen klaren Plan.", arabic: "عندي خطة واضحة." },
      { id: 14, german: "Ich möchte unabhängig sein.", arabic: "عايز أكون مستقل." },
      { id: 15, german: "Ich möchte auf eigenen Beinen stehen.", arabic: "عايز أعتمد على نفسي." },
      { id: 16, german: "Ich möchte beruflich erfolgreich sein.", arabic: "عايز أنجح مهنياً." },
      { id: 17, german: "Ich hoffe auf eine bessere Zukunft.", arabic: "بتمنى مستقبل أفضل." },
      { id: 18, german: "Die Zukunft ist ungewiss.", arabic: "المستقبل غير مضمون." },
      { id: 19, german: "Niemand weiß, was die Zukunft bringt.", arabic: "محدش يعرف المستقبل مخبي إيه." },
      { id: 20, german: "Alles kann sich ändern.", arabic: "كل حاجة ممكن تتغير." },
      { id: 21, german: "Das Leben geht weiter.", arabic: "الحياة مستمرة." },
      { id: 22, german: "Man muss nach vorne schauen.", arabic: "لازم نبص لقدام." },
      { id: 23, german: "Man sollte aus der Vergangenheit lernen.", arabic: "المفروض نتعلم من الماضي." },
      { id: 24, german: "Ich bereue nichts.", arabic: "أنا مش ندمان على حاجة." },
      { id: 25, german: "Ich habe daraus gelernt.", arabic: "اتعلمت من التجربة دي." },
      { id: 26, german: "Das Leben ist kein Wunschkonzert.", arabic: "الحياة مش كل حاجة فيها بتمشي على مزاجنا." },
      { id: 27, german: "Man bekommt nicht immer, was man will.", arabic: "مش دايما بنحصل على اللي إنا عابرينه." },
      { id: 28, german: "Es kommt, wie es kommt.", arabic: "اللي بيحصل بيحصل." },
      { id: 29, german: "Ich nehme das Leben, wie es kommt.", arabic: "بتقبل الحياة زي ما بتيجي." },
      { id: 30, german: "Man muss manchmal Risiken eingehen.", arabic: "أحيانا لازم نخاطر." },
      { id: 31, german: "Manchmal muss man aus der Komfortzone herauskommen.", arabic: "أحيانا لازم نخرج من منطقة الراحة." },
      { id: 32, german: "Man muss auch mal ins kalte Wasser springen.", arabic: "لازم أحيانا نخوض التجربة من غير تردد." }
    ]
  }
];

export default function Sentences15() {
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
      <h1 className="page-title">المستقبل والأهداف والحياة (Zukunft, Ziele und Leben)</h1>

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