import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'trotz-sentences',
    title: 'جمل حرف الجر (trotz) - رغم',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Trotz des Regens fand das Konzert statt.", arabic: "رغم المطر أُقيم الحفل الموسيقي." },
      { id: 2, level: "A1", german: "Trotz seiner Erkältung spielte er Fußball.", arabic: "رغم نزلة البرد التي لديه لعب كرة القدم." },
      { id: 3, level: "A1", german: "Trotz vieler Fehler bestand er die Prüfung.", arabic: "رغم الأخطاء الكثيرة اجتاز الامتحان." },
      { id: 4, level: "A1", german: "Trotz der Kälte gehen wir im Park spazieren.", arabic: "رغم البرد نذهب للتنزه في الحديقة." },
      { id: 5, level: "A1", german: "Trotz des Lärms konnte ich gut schlafen.", arabic: "رغم الضوضاء استطعت النوم جيدًا." },
      { id: 6, level: "A1", german: "Trotz wenig Zeit hilft er seinen Freunden.", arabic: "رغم قلة الوقت يساعد أصدقاءه." },
      { id: 7, level: "A1", german: "Trotz des Staus kamen wir pünktlich an.", arabic: "رغم الازدحام المروري وصلنا في الموعد." },
      { id: 8, level: "A1", german: "Trotz der Müdigkeit lernt sie noch Deutsch.", arabic: "رغم التعب ما زالت تتعلم الألمانية." },
      { id: 9, level: "A1", german: "Trotz des hohen Preises kaufte er das Handy.", arabic: "رغم السعر المرتفع اشترى الهاتف." },
      { id: 10, level: "A1", german: "Trotz schlechten Wetters war der Ausflug schön.", arabic: "رغم الطقس السيئ كانت الرحلة جميلة." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Trotz der steigenden Nachfrage blieben die Preise im Vertrag stabil.", arabic: "رغم ارتفاع الطلب بقيت الأسعار في العقد مستقرة." },
      { id: 12, level: "B1", german: "Trotz fehlender Unterlagen wurde der Antrag vorläufig angenommen.", arabic: "رغم نقص المستندات تم قبول الطلب مبدئيًا." },
      { id: 13, level: "B1", german: "Trotz der kurzfristigen Verschiebung nahmen alle Beteiligten teil.", arabic: "رغم التأجيل المفاجئ شارك جميع المعنيين." },
      { id: 14, level: "B1", german: "Trotz strenger Bedingungen unterschrieb sie die Vereinbarung.", arabic: "رغم الشروط الصارمة وقّعت الاتفاقية." },
      { id: 15, level: "B1", german: "Trotz einer instabilen Verbindung verlief die Besprechung erfolgreich.", arabic: "رغم عدم استقرار الاتصال سار الاجتماع بنجاح." },
      { id: 16, level: "B1", german: "Trotz erheblicher Bedenken wurde die Maßnahme umgesetzt.", arabic: "رغم التحفظات الكبيرة تم تنفيذ الإجراء." },
      { id: 17, level: "B1", german: "Trotz knapper Fristen lieferte das Team alle Ergebnisse pünktlich.", arabic: "رغم ضيق المواعيد النهائية سلّم الفريق جميع النتائج في الموعد." },
      { id: 18, level: "B1", german: "Trotz mangelnder Erfahrung übernahm er die Verantwortung für das Projekt.", arabic: "رغم قلة الخبرة تولى مسؤولية المشروع." },
      { id: 19, level: "B1", german: "Trotz hoher Anfangsinvestitionen lohnt sich die neue Anlage.", arabic: "رغم الاستثمارات الأولية المرتفعة يُعد النظام الجديد مجديًا." },
      { id: 20, level: "B1", german: "Trotz mehrerer Rückschläge hielt die Gruppe an ihrem Ziel fest.", arabic: "رغم عدة انتكاسات تمسكت المجموعة بهدفها." }
    ]
  }
];

export default function KonnektorenTrotz() {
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

  // تمييز حرف الجر (trotz) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'trotz') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لحرف الجر trotz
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
              textDecoration: cleanWord === 'trotz' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط وحروف الجر: استخدام (trotz) في اللغة الألمانية</h1>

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