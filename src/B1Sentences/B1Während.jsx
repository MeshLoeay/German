import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'waehrend-sentences',
    title: 'جمل أداة الربط (während) - بينما',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Ich arbeite gern früh, während mein Mann lange schläft.", arabic: "أحب العمل مبكرًا، بينما ينام زوجي طويلًا." },
      { id: 2, level: "A1", german: "Während es hier regnet, scheint dort die Sonne.", arabic: "بينما تمطر هنا، تشرق الشمس هناك." },
      { id: 3, level: "A1", german: "Ich lerne Deutsch, während ich Musik höre.", arabic: "أتعلم الألمانية، بينما أستمع إلى الموسيقى." },
      { id: 4, level: "A1", german: "Er kocht das Essen, während sie den Tisch deckt.", arabic: "هو يطبخ الطعام، بينما تجهز هي المائدة." },
      { id: 5, level: "A1", german: "Während ich warte, lese ich ein Buch.", arabic: "بينما أنتظر، أقرأ كتابًا." },
      { id: 6, level: "A1", german: "Die Kinder spielen im Park, während die Eltern Kaffee trinken.", arabic: "يلعب الأطفال في الحديقة، بينما يشرب الوالدان القهوة." },
      { id: 7, level: "A1", german: "Ich schreibe Notizen, während der Lehrer erklärt.", arabic: "أكتب ملاحظات، بينما يشرح المعلم." },
      { id: 8, level: "A1", german: "Während es draußen kalt ist, ist es drinnen warm.", arabic: "بينما الجو بارد في الخارج، يكون دافئًا في الداخل." },
      { id: 9, level: "A1", german: "Er fährt mit dem Fahrrad, während ich zu Fuß gehe.", arabic: "هو يذهب بالدراجة، بينما أمشي أنا على الأقدام." },
      { id: 10, level: "A1", german: "Wir machen Hausaufgaben, während der Fernseher aus ist.", arabic: "نحن نحل الواجبات، بينما التلفاز مغلق." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Während die Nachfrage stark steigt, bleiben die Produktionskosten relativ stabil.", arabic: "بينما يرتفع الطلب بشدة، تظل تكاليف الإنتاج مستقرة نسبيًا." },
      { id: 12, level: "B1", german: "Das Team prüft bereits die Angebote, während die Genehmigung noch aussteht.", arabic: "يفحص الفريق العروض بالفعل، بينما لا تزال الموافقة معلقة." },
      { id: 13, level: "B1", german: "Während einige Kollegen Homeoffice bevorzugen, arbeiten andere lieber vor Ort.", arabic: "بينما يفضل بعض الزملاء العمل عن بُعد، يفضل آخرون العمل في الموقع." },
      { id: 14, level: "B1", german: "Ich habe die Unterlagen sortiert, während mein Kollege den Termin verschoben hat.", arabic: "رتبت المستندات، بينما قام زميلي بتأجيل الموعد." },
      { id: 15, level: "B1", german: "Während der erste Entwurf abgelehnt wurde, fand die neue Fassung Zustimmung.", arabic: "بينما تم رفض المسودة الأولى، حظيت النسخة الجديدة بالموافقة." },
      { id: 16, level: "B1", german: "Wir sammeln bereits Rückmeldungen, während die Maßnahme noch läuft.", arabic: "نجمع التقييمات بالفعل، بينما لا يزال الإجراء قائمًا." },
      { id: 17, level: "B1", german: "Während die Fixkosten kaum sinken, lassen sich variable Ausgaben reduzieren.", arabic: "بينما بالكاد تنخفض التكاليف الثابتة، يمكن تقليل النفقات المتغيرة." },
      { id: 18, level: "B1", german: "Sie notierte wichtige Punkte, während der Vortrag übertragen wurde.", arabic: "دوّنت النقاط المهمة، بينما كان يتم بث المحاضرة." },
      { id: 19, level: "B1", german: "Während die Strecke gesperrt war, nutzten viele Fahrer eine Umleitung.", arabic: "بينما كان الطريق مغلقًا، استخدم كثير من السائقين طريقًا بديلًا." },
      { id: 20, level: "B1", german: "Die Beratung dauert meist länger, während die Anmeldung online schnell klappt.", arabic: "تستغرق الاستشارة وقتًا أطول غالبًا، بينما يتم التسجيل عبر الإنترنت بسرعة." }
    ]
  }
];

export default function KonnektorenWaehrend() {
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

  // تمييز أداة الربط (während) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'während' || cleanWord === 'wahrend') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط während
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
              textDecoration: cleanWord === 'während' || cleanWord === 'wahrend' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (während) في اللغة الألمانية</h1>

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