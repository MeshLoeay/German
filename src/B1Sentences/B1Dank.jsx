import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'dank-sentences',
    title: 'جمل حرف الجر (dank) - بفضل',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Dank deiner Hilfe habe ich die Prüfung bestanden.", arabic: "بفضل مساعدتك نجحتُ في الامتحان." },
      { id: 2, level: "A1", german: "Dank des guten Wetters gehen wir heute spazieren.", arabic: "بفضل الطقس الجيد نذهب اليوم للتنزه." },
      { id: 3, level: "A1", german: "Dank meines Lehrers verstehe ich Grammatik jetzt gut.", arabic: "بفضل معلمي أفهم القواعد الآن جيدًا." },
      { id: 4, level: "A1", german: "Dank der schnellen Bahn kommen wir pünktlich an.", arabic: "بفضل القطار السريع نصل في الموعد." },
      { id: 5, level: "A1", german: "Dank deiner Tipps lerne ich schneller Deutsch.", arabic: "بفضل نصائحك أتعلم الألمانية بشكل أسرع." },
      { id: 6, level: "A1", german: "Dank des neuen Handys mache ich gute Fotos.", arabic: "بفضل الهاتف الجديد ألتقط صورًا جيدة." },
      { id: 7, level: "A1", german: "Dank guter Vorbereitung bin ich heute ruhig.", arabic: "بفضل التحضير الجيد أنا هادئ اليوم." },
      { id: 8, level: "A1", german: "Dank seiner Unterstützung finden wir schnell eine Wohnung.", arabic: "بفضل دعمه نجد شقة بسرعة." },
      { id: 9, level: "A1", german: "Dank der Pause habe ich jetzt wieder Energie.", arabic: "بفضل الاستراحة لديّ الآن طاقة من جديد." },
      { id: 10, level: "A1", german: "Dank deiner Einladung kommen wir gern.", arabic: "بفضل دعوتك نأتي بكل سرور." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Dank der gründlichen Einarbeitung konnte sie die Aufgabe schnell übernehmen.", arabic: "بفضل التدريب الشامل استطاعت تولي المهمة بسرعة." },
      { id: 12, level: "B1", german: "Dank einer stabilen Internetverbindung verlief die Besprechung ohne Störungen.", arabic: "بفضل اتصال إنترنت مستقر سار الاجتماع دون انقطاع." },
      { id: 13, level: "B1", german: "Dank Ihres Hinweises haben wir den Fehler im Vertrag rechtzeitig korrigiert.", arabic: "بفضل ملاحظتكم صححنا الخطأ في العقد في الوقت المناسب." },
      { id: 14, level: "B1", german: "Dank der effizienten Planung hielten wir alle Fristen problemlos ein.", arabic: "بفضل التخطيط الفعّال التزمنا بجميع المواعيد النهائية دون مشاكل." },
      { id: 15, level: "B1", german: "Dank seiner langjährigen Erfahrung fand er sofort eine passende Lösung.", arabic: "بفضل خبرته الطويلة وجد فورًا حلًا مناسبًا." },
      { id: 16, level: "B1", german: "Dank der neuen Software sparen wir bei der täglichen Arbeit viel Zeit.", arabic: "بفضل البرنامج الجديد نوفر الكثير من الوقت في العمل اليومي." },
      { id: 17, level: "B1", german: "Dank der guten Zusammenarbeit im Team erreichten wir unser Ziel schneller.", arabic: "بفضل التعاون الجيد داخل الفريق حققنا هدفنا بشكل أسرع." },
      { id: 18, level: "B1", german: "Dank eindeutiger Ergebnisse wurde der Vorschlag ohne Einwände angenommen.", arabic: "بفضل النتائج الواضحة تم قبول الاقتراح دون اعتراضات." },
      { id: 19, level: "B1", german: "Dank regelmäßiger Rückmeldungen konnten wir den Service deutlich verbessern.", arabic: "بفضل التقييمات المنتظمة استطعنا تحسين الخدمة بشكل ملحوظ." },
      { id: 20, level: "B1", german: "Dank Ihrer Geduld und Unterstützung fühle ich mich deutlich sicherer.", arabic: "بفضل صبركم ودعمكم أشعر بثقة أكبر بكثير." }
    ]
  }
];

export default function KonnektorenDank() {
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

  // تمييز حرف الجر (dank) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'dank') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لحرف الجر dank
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
              textDecoration: cleanWord === 'dank' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط وحروف الجر: استخدام (Dank) في اللغة الألمانية</h1>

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