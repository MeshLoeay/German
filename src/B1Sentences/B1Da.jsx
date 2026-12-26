import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'da-sentences',
    title: 'جمل أداة الربط (da) - السبب',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Da ich wenig Zeit habe, bestelle ich Essen.", arabic: "بما أنني أملك وقتًا قليلًا، أطلب طعامًا." },
      { id: 2, level: "A1", german: "Da der Kurs voll ist, warte ich bis März.", arabic: "بما أن الكورس مكتمل، أنتظر حتى مارس." },
      { id: 3, level: "A1", german: "Da es spät war, nahmen wir ein Taxi.", arabic: "بما أن الوقت كان متأخرًا، أخذنا سيارة أجرة." },
      { id: 4, level: "A1", german: "Da es regnet, bleibe ich zu Hause.", arabic: "بما أنها تمطر، أبقى في المنزل." },
      { id: 5, level: "A1", german: "Da ich Hunger habe, esse ich ein Brot.", arabic: "بما أنني جائع، آكل خبزًا." },
      { id: 6, level: "A1", german: "Da er müde ist, geht er früh schlafen.", arabic: "بما أنه متعب، يذهب للنوم مبكرًا." },
      { id: 7, level: "A1", german: "Da wir keine Zeit haben, kommen wir morgen.", arabic: "بما أننا لا نملك وقتًا، سنأتي غدًا." },
      { id: 8, level: "A1", german: "Da das Wetter schön ist, gehen wir spazieren.", arabic: "بما أن الطقس جميل، نذهب للتنزه." },
      { id: 9, level: "A1", german: "Da sie krank ist, arbeitet sie heute nicht.", arabic: "بما أنها مريضة، لا تعمل اليوم." },
      { id: 10, level: "A1", german: "Da ich Deutsch lerne, lese ich einfache Texte.", arabic: "بما أنني أتعلم الألمانية، أقرأ نصوصًا بسيطة." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Da alle Unterlagen vollständig sind, können wir den Antrag sofort einreichen.", arabic: "بما أن جميع المستندات مكتملة، يمكننا تقديم الطلب فورًا." },
      { id: 12, level: "B1", german: "Da die Nachfrage stark gestiegen ist, müssen wir die Kapazität erweitern.", arabic: "بما أن الطلب ارتفع بشدة، يجب علينا توسيع الطاقة الاستيعابية." },
      { id: 13, level: "B1", german: "Da der Termin kurzfristig abgesagt wurde, verschieben wir die Besprechung.", arabic: "بما أنه تم إلغاء الموعد في اللحظة الأخيرة، نؤجل الاجتماع." },
      { id: 14, level: "B1", german: "Da sich die Bedingungen geändert haben, passen wir den Vertrag an.", arabic: "بما أن الشروط قد تغيرت، نعدّل العقد." },
      { id: 15, level: "B1", german: "Da die Kosten das Budget überschreiten, suchen wir nach einer günstigeren Alternative.", arabic: "بما أن التكاليف تتجاوز الميزانية، نبحث عن بديل أرخص." },
      { id: 16, level: "B1", german: "Da er die Voraussetzungen erfüllt hat, wurde er für die Stelle ausgewählt.", arabic: "بما أنه استوفى الشروط، تم اختياره للوظيفة." },
      { id: 17, level: "B1", german: "Da die Verbindung sehr instabil ist, speichern wir die Dateien lokal.", arabic: "بما أن الاتصال غير مستقر للغاية، نحفظ الملفات محليًا." },
      { id: 18, level: "B1", german: "Da noch wichtige Nachweise fehlen, verzögert sich die Genehmigung.", arabic: "بما أنه لا تزال هناك إثباتات مهمة ناقصة، تتأخر الموافقة." },
      { id: 19, level: "B1", german: "Da die Ergebnisse eindeutig waren, haben wir diese Lösung umgesetzt.", arabic: "بما أن النتائج كانت واضحة تمامًا، نفّذنا هذا الحل." },
      { id: 20, level: "B1", german: "Da sie über viel Erfahrung verfügt, übernimmt sie die Leitung des Projekts.", arabic: "بما أنها تمتلك خبرة واسعة، تتولى إدارة المشروع." }
    ]
  }
];

export default function KonnektorenDa() {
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

  // تمييز أداة الربط (da) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'da') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط da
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
              textDecoration: cleanWord === 'da' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (da) في اللغة الألمانية</h1>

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