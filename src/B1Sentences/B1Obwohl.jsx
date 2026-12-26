import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'obwohl-sentences',
    title: 'جمل أداة الربط (obwohl) - على الرغم من',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Obwohl ich müde bin, gehe ich zum Sport.", arabic: "على الرغم من أنني متعب، أذهب لممارسة الرياضة." },
      { id: 2, level: "A1", german: "Er kam, obwohl er keine Zeit hatte.", arabic: "لقد جاء على الرغم من أنه لم يكن لديه وقت." },
      { id: 3, level: "A1", german: "Obwohl die Wohnung klein ist, gefällt sie mir.", arabic: "على الرغم من أن الشقة صغيرة، إلا أنها تعجبني." },
      { id: 4, level: "A1", german: "Obwohl sie lange gelernt hat, ist sie nervös.", arabic: "على الرغم من أنها ذاكرت طويلًا، إلا أنها متوترة." },
      { id: 5, level: "A1", german: "Sie lächelte, obwohl sie traurig war.", arabic: "ابتسمت على الرغم من أنها كانت حزينة." },
      { id: 6, level: "A1", german: "Wir gehen spazieren, obwohl es regnet.", arabic: "نذهب للتنزه على الرغم من أنها تمطر." },
      { id: 7, level: "A1", german: "Obwohl das Essen teuer ist, schmeckt es nicht gut.", arabic: "على الرغم من أن الطعام غالٍ، إلا أن طعمه ليس جيدًا." },
      { id: 8, level: "A1", german: "Er arbeitet heute, obwohl er krank ist.", arabic: "هو يعمل اليوم على الرغم من أنه مريض." },
      { id: 9, level: "A1", german: "Obwohl ich wenig Geld habe, bin ich glücklich.", arabic: "على الرغم من أن معي مالًا قليلًا، إلا أنني سعيد." },
      { id: 10, level: "A1", german: "Ich lerne weiter, obwohl es schon spät ist.", arabic: "أواصل المذاكرة على الرغم من أن الوقت أصبح متأخرًا." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Obwohl die Nachfrage stark gestiegen ist, bleiben die Preise stabil.", arabic: "على الرغم من أن الطلب ارتفع بشدة، تظل الأسعار مستقرة." },
      { id: 12, level: "B1", german: "Wir führen das Projekt durch, obwohl einige Unterlagen noch fehlen.", arabic: "ننفذ المشروع على الرغم من أن بعض المستندات لا تزال ناقصة." },
      { id: 13, level: "B1", german: "Obwohl der Termin verschoben wurde, nahmen alle Kollegen teil.", arabic: "على الرغم من تأجيل الموعد، شارك جميع الزملاء." },
      { id: 14, level: "B1", german: "Sie hat den Vertrag unterschrieben, obwohl die Bedingungen streng sind.", arabic: "وقّعت العقد على الرغم من أن الشروط صارمة." },
      { id: 15, level: "B1", german: "Obwohl die Verbindung instabil war, verlief die Besprechung erfolgreich.", arabic: "على الرغم من أن الاتصال كان غير مستقر، سار الاجتماع بنجاح." },
      { id: 16, level: "B1", german: "Der Vorschlag wurde abgelehnt, obwohl er viele Vorteile bietet.", arabic: "تم رفض الاقتراح على الرغم من أنه يقدم مزايا كثيرة." },
      { id: 17, level: "B1", german: "Obwohl die Frist knapp war, reichten wir den Antrag pünktlich ein.", arabic: "على الرغم من أن المهلة كانت ضيقة، قدمنا الطلب في الموعد." },
      { id: 18, level: "B1", german: "Er übernahm die Leitung, obwohl ihm noch Erfahrung fehlte.", arabic: "تولى الإدارة على الرغم من أن الخبرة كانت لا تزال تنقصه." },
      { id: 19, level: "B1", german: "Obwohl die Maßnahme Kosten verursacht, lohnt sie sich langfristig.", arabic: "على الرغم من أن الإجراء يسبب تكاليف، إلا أنه مجدٍ على المدى الطويل." },
      { id: 20, level: "B1", german: "Wir empfehlen diese Lösung, obwohl eine Umstellung nötig ist.", arabic: "نوصي بهذا الحل على الرغم من أن التغيير ضروري." }
    ]
  }
];

export default function KonnektorenObwohl() {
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

  // تمييز أداة الربط (obwohl) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'obwohl') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط obwohl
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
              textDecoration: cleanWord === 'obwohl' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (obwohl) في اللغة الألمانية</h1>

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