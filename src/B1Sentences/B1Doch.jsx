import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'doch-sentences',
    title: 'جمل أداة الربط (doch) - ولكن',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Er redet viel, doch er tut wenig.", arabic: "هو يتحدث كثيرًا، ولكن يفعل القليل." },
      { id: 2, level: "A1", german: "Ich dachte, er kommt, doch er blieb zu Hause.", arabic: "ظننت أنه سيأتي، ولكن بقي في المنزل." },
      { id: 3, level: "A1", german: "Ich bin müde, doch ich lerne noch.", arabic: "أنا متعب، ولكن ما زلت أذاكر." },
      { id: 4, level: "A1", german: "Es regnet, doch wir gehen spazieren.", arabic: "إنها تمطر، ولكن نذهب للتنزه." },
      { id: 5, level: "A1", german: "Das Essen ist teuer, doch es schmeckt gut.", arabic: "الطعام غالٍ، ولكن طعمه جيد." },
      { id: 6, level: "A1", german: "Er hat wenig Zeit, doch er hilft gern.", arabic: "ليس لديه وقت كثير، ولكن يساعد بكل سرور." },
      { id: 7, level: "A1", german: "Sie ist jung, doch sie arbeitet sehr fleißig.", arabic: "هي صغيرة في السن، ولكن تعمل بجد شديد." },
      { id: 8, level: "A1", german: "Ich habe keinen Hunger, doch ich esse ein Brot.", arabic: "لست جائعًا، ولكن آكل خبزًا." },
      { id: 9, level: "A1", german: "Der Film ist lang, doch er ist spannend.", arabic: "الفيلم طويل، ولكن هو مشوق." },
      { id: 10, level: "A1", german: "Wir wollen kommen, doch wir haben heute keine Zeit.", arabic: "نريد أن نأتي، ولكن ليس لدينا وقت اليوم." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Bewerbung enthielt viele Details, doch die Entscheidung fiel gegen ihn.", arabic: "احتوى طلب التقديم على تفاصيل كثيرة، ولكن القرار جاء ضده." },
      { id: 12, level: "B1", german: "Wir hatten den Termin früh vereinbart, doch er wurde kurzfristig abgesagt.", arabic: "كنا قد اتفقنا على الموعد مبكرًا، ولكن تم إلغاؤه في اللحظة الأخيرة." },
      { id: 13, level: "B1", german: "Der Vorschlag klang zunächst logisch, doch bei genauer Prüfung zeigten sich Lücken.", arabic: "بدا الاقتراح منطقيًا في البداية، ولكن عند الفحص الدقيق ظهرت ثغرات." },
      { id: 14, level: "B1", german: "Die Kosten wurden deutlich gesenkt, doch die Qualität blieb auf hohem Niveau.", arabic: "تم خفض التكاليف بشكل ملحوظ، ولكن الجودة بقيت على مستوى مرتفع." },
      { id: 15, level: "B1", german: "Sie wollte den Vertrag sofort unterschreiben, doch ihr fehlten noch Nachweise.", arabic: "أرادت توقيع العقد فورًا، ولكن كانت تنقصها إثباتات." },
      { id: 16, level: "B1", german: "Die Maßnahme sollte den Verkehr entlasten, doch im Berufsverkehr kam es zu Staus.", arabic: "كان من المفترض أن يخفف الإجراء من الحركة، ولكن حدثت اختناقات في ساعة الذروة." },
      { id: 17, level: "B1", german: "Er hat sich intensiv auf das Gespräch vorbereitet, doch er wirkte anfangs nervös.", arabic: "استعد للمقابلة بشكل مكثف، ولكن بدا متوترًا في البداية." },
      { id: 18, level: "B1", german: "Die Verbindung war kaum stabil, doch wir konnten die Besprechung abschließen.", arabic: "كان الاتصال بالكاد مستقرًا، ولكن تمكنا من إنهاء الاجتماع." },
      { id: 19, level: "B1", german: "Viele Kollegen lehnten die Änderung ab, doch die Mehrheit stimmte zu.", arabic: "رفض كثير من الزملاء التغيير، ولكن الأغلبية وافقت." },
      { id: 20, level: "B1", german: "Die Unterlagen lagen vollständig vor, doch die Genehmigung verzögerte sich.", arabic: "كانت المستندات متوفرة بالكامل، ولكن الموافقة تأخرت." }
    ]
  }
];

export default function KonnektorenDoch() {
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

  // تمييز أداة الربط (doch) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'doch') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط doch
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
              textDecoration: cleanWord === 'doch' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (doch) في اللغة الألمانية</h1>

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