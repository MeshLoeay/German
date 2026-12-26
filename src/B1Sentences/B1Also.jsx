import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'also-sentences',
    title: 'جمل أداة الربط (also) - إذن / لذلك',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Ich wohne nah, also brauche ich kein Auto.", arabic: "أنا أسكن قريبًا، إذن لا أحتاج إلى سيارة." },
      { id: 2, level: "A1", german: "Es regnet, also bleiben wir zu Hause.", arabic: "إنها تمطر، إذن نبقى في المنزل." },
      { id: 3, level: "A1", german: "Ich habe Hunger, also esse ich ein Brot.", arabic: "أنا جائع، إذن آكل خبزًا." },
      { id: 4, level: "A1", german: "Er ist müde, also geht er früh schlafen.", arabic: "هو متعب، إذن يذهب للنوم مبكرًا." },
      { id: 5, level: "A1", german: "Wir haben Zeit, also trinken wir einen Kaffee.", arabic: "لدينا وقت، إذن نشرب قهوة." },
      { id: 6, level: "A1", german: "Der Zug ist weg, also nehmen wir den Bus.", arabic: "القطار رحل، إذن نأخذ الحافلة." },
      { id: 7, level: "A1", german: "Sie hat heute frei, also lernt sie Deutsch.", arabic: "هي لديها إجازة اليوم، إذن تتعلم الألمانية." },
      { id: 8, level: "A1", german: "Das Wetter ist schön, also gehen wir spazieren.", arabic: "الطقس جميل، إذن نذهب للتنزه." },
      { id: 9, level: "A1", german: "Ich habe Durst, also trinke ich Wasser.", arabic: "أنا عطشان، إذن أشرب ماءً." },
      { id: 10, level: "A1", german: "Morgen ist Prüfung, also übe ich heute.", arabic: "غدًا يوجد امتحان، إذن أتدرب اليوم." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Nachfrage ist gestiegen, also erhöhen wir die Kapazität.", arabic: "ارتفع الطلب، إذن نزيد الطاقة الاستيعابية." },
      { id: 12, level: "B1", german: "Alle Unterlagen sind vollständig, also können wir den Antrag einreichen.", arabic: "جميع المستندات مكتملة، إذن يمكننا تقديم الطلب." },
      { id: 13, level: "B1", german: "Die Bedingungen haben sich geändert, also müssen wir den Vertrag anpassen.", arabic: "تغيرت الشروط، إذن يجب علينا تعديل العقد." },
      { id: 14, level: "B1", german: "Der Termin wurde abgesagt, also verschieben wir die Besprechung.", arabic: "تم إلغاء الموعد، إذن نؤجل الاجتماع." },
      { id: 15, level: "B1", german: "Die Kosten überschreiten das Budget, also suchen wir nach Alternativen.", arabic: "تتجاوز التكاليف الميزانية، إذن نبحث عن بدائل." },
      { id: 16, level: "B1", german: "Er hat die Voraussetzungen erfüllt, also wurde er eingestellt.", arabic: "استوفى الشروط، إذن تم تعيينه." },
      { id: 17, level: "B1", german: "Die Verbindung war unterbrochen, also speichern wir die Daten lokal.", arabic: "انقطع الاتصال، إذن نحفظ البيانات محليًا." },
      { id: 18, level: "B1", german: "Die Ergebnisse sind eindeutig, also entscheiden wir uns für diese Lösung.", arabic: "النتائج واضحة تمامًا، إذن نختار هذا الحل." },
      { id: 19, level: "B1", german: "Es fehlen noch Nachweise, also verzögert sich die Genehmigung.", arabic: "لا تزال هناك إثباتات ناقصة، إذن تتأخر الموافقة." },
      { id: 20, level: "B1", german: "Die Rückmeldungen waren positiv, also führen wir das Projekt fort.", arabic: "كانت الردود إيجابية، إذن نواصل المشروع." }
    ]
  }
];

export default function KonnektorenAlso() {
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

  // تمييز أداة الربط (also) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'also') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط also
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
              textDecoration: cleanWord === 'also' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (also) في اللغة الألمانية</h1>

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