import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'dass-sentences',
    title: 'جمل أداة الربط (dass) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich glaube, dass er nett ist.", arabic: "أعتقد أنه لطيف." },
      { id: 2, german: "Ich weiß, dass du Deutsch lernst.", arabic: "أعلم أنك تتعلّم الألمانية." },
      { id: 3, german: "Sie sagt, dass sie müde ist.", arabic: "هي تقول إنها متعبة." },
      { id: 4, german: "Ich hoffe, dass du gesund bist.", arabic: "أتمنى أن تكون بصحة جيدة." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Er denkt, dass der Film gut ist.", arabic: "هو يعتقد أن الفيلم جيد." },
      { id: 6, german: "Wir wissen, dass Berlin groß ist.", arabic: "نحن نعلم أن برلين كبيرة." },
      { id: 7, german: "Ich finde, dass Deutsch interessant ist.", arabic: "أجد أن اللغة الألمانية مثيرة للاهتمام." },
      { id: 8, german: "Sie hofft, dass das Wetter morgen schön ist.", arabic: "هي تأمل أن يكون الطقس جميلاً غدًا." },
      { id: 9, german: "Es ist wichtig, dass wir viel üben.", arabic: "من المهم أن نتدرب كثيرًا." },
      { id: 10, german: "Ich glaube, dass er heute nicht kommt.", arabic: "أعتقد أنه لن يأتي اليوم." },
      { id: 11, german: "Du weißt, dass ich Kaffee trinke.", arabic: "أنت تعلم أنني أشرب القهوة." },
      { id: 12, german: "Er sagt, dass er in Wien wohnt.", arabic: "هو يقول إنه يسكن في فيينا." },
      { id: 13, german: "Ich hoffe, dass du gut schläfst.", arabic: "أتمنى أن تنام جيدًا." },
      { id: 14, german: "Sie glaubt, dass die Aufgabe leicht ist.", arabic: "هي تعتقد أن المهمة سهلة." },
      { id: 15, german: "Wir denken, dass das Essen lecker ist.", arabic: "نحن نعتقد أن الطعام لذيذ." },
      { id: 16, german: "Ich weiß, dass Tom 20 Jahre alt ist.", arabic: "أعلم أن توم عمره 20 عامًا." },
      { id: 17, german: "Er hofft, dass es heute nicht regnet.", arabic: "هو يأمل ألا تمطر اليوم." },
      { id: 18, german: "Sie sagt, dass sie Musik studiert.", arabic: "هي تقول إنها تدرس الموسيقى." },
      { id: 19, german: "Ich finde, dass das Zimmer hell ist.", arabic: "أجد أن الغرفة مضيئة." },
      { id: 20, german: "Wir wissen, dass er viel arbeitet.", arabic: "نحن نعلم أنه يعمل كثيرًا." },
      { id: 21, german: "Du glaubst, dass ich recht habe.", arabic: "أنت تعتقد أنني على حق." },
      { id: 22, german: "Sie hofft, dass wir pünktlich sind.", arabic: "هي تأمل أن نكون في الموعد." },
      { id: 23, german: "Er weiß, dass ich kein Fleisch esse.", arabic: "هو يعلم أنني لا آكل اللحم." },
      { id: 24, german: "Ich glaube, dass die Stadt modern ist.", arabic: "أعتقد أن المدينة حديثة." },
      { id: 25, german: "Wir sagen, dass wir morgen kommen.", arabic: "نحن نقول إننا سنأتي غدًا." },
      { id: 26, german: "Sie findet, dass das Kleid schön ist.", arabic: "هي تجد أن الفستان جميل." },
      { id: 27, german: "Ich hoffe, dass du Zeit hast.", arabic: "أتمنى أن يكون لديك وقت." },
      { id: 28, german: "Er denkt, dass die Prüfung schwer ist.", arabic: "هو يعتقد أن الامتحان صعب." },
      { id: 29, german: "Wir wissen, dass sie aus Polen kommt.", arabic: "نحن نعلم أنها تأتي من بولندا." },
      { id: 30, german: "Ich glaube, dass er Gitarre spielt.", arabic: "أعتقد أنه يعزف على الجيتار." },
      { id: 31, german: "Sie sagt, dass sie heute krank ist.", arabic: "هي تقول إنها مريضة اليوم." },
      { id: 32, german: "Du weißt, dass ich gern koche.", arabic: "أنت تعلم أنني أحب الطبخ." },
      { id: 33, german: "Er hofft, dass der Zug pünktlich ist.", arabic: "هو يأمل أن يكون القطار في الموعد." },
      { id: 34, german: "Ich finde, dass der Kaffee stark ist.", arabic: "أجد أن القهوة قوية." },
      { id: 35, german: "Wir glauben, dass du das schaffst.", arabic: "نحن نعتقد أنك ستنجح في ذلك." },
      { id: 36, german: "Sie weiß, dass wir Freunde besuchen.", arabic: "هي تعلم أننا نزور أصدقاء." },
      { id: 37, german: "Er sagt, dass er morgen frei hat.", arabic: "هو يقول إنه في إجازة غدًا." },
      { id: 38, german: "Ich hoffe, dass es dir gut geht.", arabic: "أتمنى أن تكون بخير." },
      { id: 39, german: "Wir denken, dass das Buch kurz ist.", arabic: "نحن نعتقد أن الكتاب قصير." },
      { id: 40, german: "Sie glaubt, dass er ein Auto hat.", arabic: "هي تعتقد أن لديه سيارة." },
      { id: 41, german: "Ich weiß, dass du Englisch sprichst.", arabic: "أعلم أنك تتحدث الإنجليزية." },
      { id: 42, german: "Er findet, dass das Handy neu ist.", arabic: "هو يجد أن الهاتف جديد." },
      { id: 43, german: "Wir hoffen, dass wir Urlaub machen.", arabic: "نحن نأمل أن نأخذ إجازة." },
      { id: 44, german: "Sie sagt, dass sie eine E-Mail schreibt.", arabic: "هي تقول إنها تكتب بريدًا إلكترونيًا." },
      { id: 45, german: "Ich glaube, dass die Kinder spielen.", arabic: "أعتقد أن الأطفال يلعبون." },
      { id: 46, german: "Du weißt, dass heute Montag ist.", arabic: "أنت تعلم أن اليوم هو الاثنين." },
      { id: 47, german: "Er hofft, dass sie schnell kommt.", arabic: "هو يأمل أن تأتي بسرعة." },
      { id: 48, german: "Ich finde, dass die Jacke billig ist.", arabic: "أجد أن السترة رخيصة." },
      { id: 49, german: "Wir glauben, dass das Wasser kalt ist.", arabic: "نحن نعتقد أن الماء بارد." },
      { id: 50, german: "Sie weiß, dass ich Deutsch lerne.", arabic: "هي تعلم أنني أتعلم الألمانية." }
    ]
  }
];

export default function KonnektorenDass() {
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

  // تمييز أداة الربط (dass) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'dass') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط dass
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
              textDecoration: cleanWord === 'dass' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (dass) في اللغة الألمانية</h1>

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