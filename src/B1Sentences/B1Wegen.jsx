import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'wegen-sentences',
    title: 'جمل حرف الجر (wegen) - بسبب',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Wegen des Wetters fällt das Spiel aus.", arabic: "بسبب الطقس تم إلغاء المباراة." },
      { id: 2, level: "A1", german: "Wegen eines Unfalls gab es Stau.", arabic: "بسبب حادث كان هناك ازدحام مروري." },
      { id: 3, level: "A1", german: "Wegen der Bauarbeiten ist die Straße gesperrt.", arabic: "بسبب أعمال البناء الطريق مغلق." },
      { id: 4, level: "A1", german: "Wegen des Regens bleiben wir zu Hause.", arabic: "بسبب المطر نبقى في المنزل." },
      { id: 5, level: "A1", german: "Wegen meiner Arbeit habe ich wenig Zeit.", arabic: "بسبب عملي لديّ وقت قليل." },
      { id: 6, level: "A1", german: "Wegen der Prüfung lerne ich heute viel.", arabic: "بسبب الامتحان أذاكر كثيرًا اليوم." },
      { id: 7, level: "A1", german: "Wegen einer Erkältung geht er zum Arzt.", arabic: "بسبب نزلة برد يذهب إلى الطبيب." },
      { id: 8, level: "A1", german: "Wegen des Lärms kann ich nicht schlafen.", arabic: "بسبب الضوضاء لا أستطيع النوم." },
      { id: 9, level: "A1", german: "Wegen des Staus komme ich etwas später.", arabic: "بسبب الزحام سآتي متأخرًا قليلًا." },
      { id: 10, level: "A1", german: "Wegen der Hitze trinken wir viel Wasser.", arabic: "بسبب الحر نشرب الكثير من الماء." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Wegen der steigenden Nachfrage mussten wir die Kapazität erweitern.", arabic: "بسبب ارتفاع الطلب اضطررنا لتوسيع الطاقة الاستيعابية." },
      { id: 12, level: "B1", german: "Wegen fehlender Unterlagen verzögert sich die Bearbeitung des Antrags.", arabic: "بسبب نقص المستندات تتأخر معالجة الطلب." },
      { id: 13, level: "B1", german: "Wegen einer kurzfristigen Verschiebung wurden alle Teilnehmer informiert.", arabic: "بسبب تأجيل في اللحظة الأخيرة تم إبلاغ جميع المشاركين." },
      { id: 14, level: "B1", german: "Wegen der neuen Vorschriften müssen wir den Vertrag anpassen.", arabic: "بسبب اللوائح الجديدة يجب علينا تعديل العقد." },
      { id: 15, level: "B1", german: "Wegen einer technischen Störung fiel der Online-Dienst vorübergehend aus.", arabic: "بسبب عطل تقني توقفت الخدمة الإلكترونية مؤقتًا." },
      { id: 16, level: "B1", german: "Wegen hoher Kosten prüft das Team derzeit alternative Angebote.", arabic: "بسبب التكاليف المرتفعة يراجع الفريق حاليًا عروضًا بديلة." },
      { id: 17, level: "B1", german: "Wegen unklarer Formulierungen kam es bei der Umsetzung zu Rückfragen.", arabic: "بسبب صياغات غير واضحة ظهرت استفسارات أثناء التنفيذ." },
      { id: 18, level: "B1", german: "Wegen der knappen Frist konnten wir keine weiteren Änderungen vornehmen.", arabic: "بسبب ضيق المهلة لم نتمكن من إجراء تعديلات إضافية." },
      { id: 19, level: "B1", german: "Wegen mehrerer Ausfälle wurde der Zeitplan neu abgestimmt.", arabic: "بسبب عدة أعطال تمت إعادة تنسيق الجدول الزمني." },
      { id: 20, level: "B1", german: "Wegen der positiven Rückmeldungen wird das Projekt fortgesetzt.", arabic: "بسبب التقييمات الإيجابية سيتم الاستمرار في المشروع." }
    ]
  }
];

export default function KonnektorenWegen() {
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

  // تمييز حرف الجر (wegen) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'wegen') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لحرف الجر wegen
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
              textDecoration: cleanWord === 'wegen' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط وحروف الجر: استخدام (wegen) في اللغة الألمانية</h1>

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