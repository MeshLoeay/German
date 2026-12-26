import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'naemlich-sentences',
    title: 'جمل أداة الربط (nämlich) - أصل / في الحقيقة',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Ich helfe gern, ich habe nämlich heute frei.", arabic: "أساعد بكل سرور، أصل أنا إجازة اليوم." },
      { id: 2, level: "A1", german: "Sie kann nicht kommen, sie ist nämlich im Urlaub.", arabic: "هي لا تستطيع أن تأتي، أصل هي في إجازة." },
      { id: 3, level: "A1", german: "Ich gehe früh schlafen, ich bin nämlich sehr müde.", arabic: "أذهب للنوم مبكرًا، أصل أنا متعب جدًا." },
      { id: 4, level: "A1", german: "Wir essen heute zu Hause, wir haben nämlich wenig Geld.", arabic: "نأكل اليوم في المنزل، أصل معنا مال قليل." },
      { id: 5, level: "A1", german: "Er nimmt einen Regenschirm, es regnet nämlich draußen.", arabic: "هو يأخذ مظلة، أصل الدنيا تمطر في الخارج." },
      { id: 6, level: "A1", german: "Ich trinke Tee, ich mag nämlich keinen Kaffee.", arabic: "أشرب شايًا، أصل أنا لا أحب القهوة." },
      { id: 7, level: "A1", german: "Sie lernt viel Deutsch, sie möchte nämlich in Deutschland arbeiten.", arabic: "هي تذاكر ألماني كثيرًا، أصل هي تريد العمل في ألمانيا." },
      { id: 8, level: "A1", german: "Wir fahren mit dem Zug, unser Auto ist nämlich kaputt.", arabic: "نسافر بالقطار، أصل سيارتنا معطلة." },
      { id: 9, level: "A1", german: "Er kommt heute nicht, er hat nämlich eine Prüfung.", arabic: "هو لن يأتي اليوم، أصل لديه امتحان." },
      { id: 10, level: "A1", german: "Ich bleibe heute hier, ich habe nämlich noch Arbeit.", arabic: "أبقى اليوم هنا، أصل ما زال لديّ عمل." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Wir müssen den Termin verschieben, es fehlen nämlich noch wichtige Unterlagen.", arabic: "يجب علينا تأجيل الموعد، أصل لا تزال هناك مستندات مهمة ناقصة." },
      { id: 12, level: "B1", german: "Der Antrag wurde abgelehnt, die Frist war nämlich bereits abgelaufen.", arabic: "تم رفض الطلب، أصل المهلة كانت قد انتهت بالفعل." },
      { id: 13, level: "B1", german: "Ich empfehle diese Software, sie spart nämlich im Alltag viel Zeit.", arabic: "أنصح بهذا البرنامج، أصل هو يوفر وقتًا كثيرًا في الحياة اليومية." },
      { id: 14, level: "B1", german: "Die Besprechung dauert länger, wir haben nämlich viele offene Fragen geklärt.", arabic: "الاجتماع يستغرق وقتًا أطول، أصل حسمنا أسئلة عالقة كثيرة." },
      { id: 15, level: "B1", german: "Er konnte am Projekt nicht teilnehmen, er hatte nämlich eine andere Verpflichtung.", arabic: "لم يستطع المشاركة في المشروع، أصل كان لديه التزام آخر." },
      { id: 16, level: "B1", german: "Wir prüfen die Angebote erneut, die Preise haben nämlich deutlich geschwankt.", arabic: "نراجع العروض من جديد، أصل الأسعار تقلبت بشكل واضح." },
      { id: 17, level: "B1", german: "Die Verbindung war instabil, wir haben nämlich lokal gearbeitet.", arabic: "كان الاتصال غير مستقر، أصل عملنا محليًا." },
      { id: 18, level: "B1", german: "Sie hat die Stelle angenommen, die Bedingungen sind nämlich sehr fair.", arabic: "قبلت الوظيفة، أصل الشروط عادلة جدًا." },
      { id: 19, level: "B1", german: "Die Maßnahme zeigt Wirkung, die Beschwerden sind nämlich zurückgegangen.", arabic: "الإجراء يُظهر أثره، أصل الشكاوى تراجعت." },
      { id: 20, level: "B1", german: "Wir brauchen eine klare Regelung, es gab nämlich bereits Missverständnisse.", arabic: "نحتاج إلى لائحة واضحة، أصل حدثت سوء تفاهم بالفعل." }
    ]
  }
];

export default function KonnektorenNaemlich() {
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

  // تمييز أداة الربط (nämlich) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'nämlich' || cleanWord === 'namlich') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط nämlich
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
              textDecoration: cleanWord === 'nämlich' || cleanWord === 'namlich' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (nämlich) في اللغة الألمانية</h1>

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