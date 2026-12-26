import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'im-gegensatz-zu-sentences',
    title: 'جمل الصيغة (im Gegensatz zu) - على عكس / مقارنة بـ',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Im Gegensatz zu meinem Bruder trinke ich gern Kaffee.", arabic: "على عكس أخي، أحب أنا شرب القهوة." },
      { id: 2, level: "A1", german: "Im Gegensatz zu der Stadt ist das Dorf sehr ruhig.", arabic: "على عكس المدينة، القرية هادئة جدًا." },
      { id: 3, level: "A1", german: "Im Gegensatz zu mir lernt er sehr schnell.", arabic: "على عكسي، هو يتعلم بسرعة جدًا." },
      { id: 4, level: "A1", german: "Im Gegensatz zu heute war es gestern warm.", arabic: "على عكس اليوم، كان الجو دافئًا أمس." },
      { id: 5, level: "A1", german: "Im Gegensatz zu dem Zug ist das Auto flexibel.", arabic: "على عكس القطار، السيارة مرنة." },
      { id: 6, level: "A1", german: "Im Gegensatz zu seiner Schwester isst er gern Fleisch.", arabic: "على عكس أخته، هو يحب أكل اللحوم." },
      { id: 7, level: "A1", german: "Im Gegensatz zu dem Film ist das Buch kurz.", arabic: "على عكس الفيلم، الكتاب قصير." },
      { id: 8, level: "A1", german: "Im Gegensatz zu den Ferien haben wir jetzt viel Arbeit.", arabic: "على عكس الإجازة، لدينا الآن عمل كثير." },
      { id: 9, level: "A1", german: "Im Gegensatz zu meinem Freund gehe ich früh schlafen.", arabic: "على عكس صديقي، أذهب للنوم مبكرًا." },
      { id: 10, level: "A1", german: "Im Gegensatz zu dem alten Handy ist das neue schnell.", arabic: "على عكس الهاتف القديم، الجديد سريع." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Im Gegensatz zu den Vorjahren ist die Nachfrage deutlich gestiegen.", arabic: "على عكس السنوات السابقة، ارتفع الطلب بشكل ملحوظ." },
      { id: 12, level: "B1", german: "Im Gegensatz zu dem ersten Entwurf enthält dieser Vertrag klare Regelungen.", arabic: "على عكس المسودة الأولى، يحتوي هذا العقد على بنود واضحة." },
      { id: 13, level: "B1", german: "Im Gegensatz zu vielen Kollegen arbeitet sie lieber im Büro.", arabic: "على عكس كثير من الزملاء، تفضل هي العمل في المكتب." },
      { id: 14, level: "B1", german: "Im Gegensatz zu der alten Software läuft das neue System stabil.", arabic: "على عكس البرنامج القديم، يعمل النظام الجديد باستقرار." },
      { id: 15, level: "B1", german: "Im Gegensatz zu einer mündlichen Zusage ist ein schriftlicher Nachweis verbindlich.", arabic: "على عكس الوعد الشفهي، يُعد الإثبات المكتوب ملزمًا." },
      { id: 16, level: "B1", german: "Im Gegensatz zu den Erwartungen verlief die Besprechung sehr konstruktiv.", arabic: "على عكس التوقعات، سار الاجتماع بشكل بنّاء للغاية." },
      { id: 17, level: "B1", german: "Im Gegensatz zu den Fixkosten lassen sich die Ausgaben leichter anpassen.", arabic: "على عكس التكاليف الثابتة، يسهل تعديل النفقات." },
      { id: 18, level: "B1", german: "Im Gegensatz zu dem ursprünglichen Plan wurde die Frist verlängert.", arabic: "على عكس الخطة الأصلية، تم تمديد المهلة." },
      { id: 19, level: "B1", german: "Im Gegensatz zu anderen Bewerbern bringt er langjährige Erfahrung mit.", arabic: "على عكس المتقدمين الآخرين، يمتلك خبرة طويلة." },
      { id: 20, level: "B1", german: "Im Gegensatz zu einer schnellen Lösung ist diese Maßnahme nachhaltig.", arabic: "على عكس الحل السريع، يُعد هذا الإجراء مستدامًا." }
    ]
  }
];

export default function KonnektorenImGegensatzZu() {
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

  // تمييز الصيغة (im Gegensatz zu) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'im' || cleanWord === 'gegensatz' || cleanWord === 'zu') {
        wordColor = '#f59e0b'; // لون ذهبي مميز للصيغة im Gegensatz zu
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
              textDecoration:
                cleanWord === 'im' || cleanWord === 'gegensatz' || cleanWord === 'zu'
                  ? 'underline'
                  : 'none',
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
      <h1 className="page-title">أدوات الربط وحروف الجر: استخدام (im Gegensatz zu) في اللغة الألمانية</h1>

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