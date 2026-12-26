import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'auch-wenn-sentences',
    title: 'جمل أداة الربط (auch wenn) - حتى لو',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Ich kaufe das Buch, auch wenn es teuer ist.", arabic: "سأشتري الكتاب حتى لو كان غاليًا." },
      { id: 2, level: "A1", german: "Wir gehen spazieren, auch wenn es regnet.", arabic: "نذهب للتنزه حتى لو كانت تمطر." },
      { id: 3, level: "A1", german: "Ich lerne heute, auch wenn ich müde bin.", arabic: "أذاكر اليوم حتى لو كنت متعبًا." },
      { id: 4, level: "A1", german: "Er kommt mit, auch wenn er wenig Zeit hat.", arabic: "سيأتي معنا حتى لو كان لديه وقت قليل." },
      { id: 5, level: "A1", german: "Sie geht zur Arbeit, auch wenn sie krank ist.", arabic: "تذهب إلى العمل حتى لو كانت مريضة." },
      { id: 6, level: "A1", german: "Wir fahren los, auch wenn es kalt ist.", arabic: "ننطلق حتى لو كان الجو باردًا." },
      { id: 7, level: "A1", german: "Ich probiere das Essen, auch wenn ich keinen Hunger habe.", arabic: "أجرب الطعام حتى لو لم أكن جائعًا." },
      { id: 8, level: "A1", german: "Er spricht Deutsch, auch wenn er noch Fehler macht.", arabic: "يتحدث الألمانية حتى لو كان ما زال يرتكب أخطاء." },
      { id: 9, level: "A1", german: "Wir bleiben hier, auch wenn es spät wird.", arabic: "نبقى هنا حتى لو تأخر الوقت." },
      { id: 10, level: "A1", german: "Ich helfe dir, auch wenn ich viel Arbeit habe.", arabic: "أساعدك حتى لو كان لديّ عمل كثير." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Wir führen das Projekt durch, auch wenn die Bedingungen schwierig sind.", arabic: "ننفذ المشروع حتى لو كانت الظروف صعبة." },
      { id: 12, level: "B1", german: "Er lehnt das Angebot nicht ab, auch wenn die Frist knapp ist.", arabic: "هو لا يرفض العرض حتى لو كانت المهلة ضيقة." },
      { id: 13, level: "B1", german: "Sie nimmt an der Besprechung teil, auch wenn der Termin verschoben wurde.", arabic: "تشارك في الاجتماع حتى لو تم تأجيل الموعد." },
      { id: 14, level: "B1", german: "Wir halten an dem Plan fest, auch wenn sich die Kosten erhöhen.", arabic: "نتمسك بالخطة حتى لو ارتفعت التكاليف." },
      { id: 15, level: "B1", german: "Ich unterschreibe den Vertrag erst, auch wenn der Druck groß ist.", arabic: "لا أوقع العقد إلا بعد مراجعة، حتى لو كان الضغط كبيرًا." },
      { id: 16, level: "B1", german: "Die Maßnahme wird umgesetzt, auch wenn noch Zweifel bestehen.", arabic: "يتم تنفيذ الإجراء حتى لو كانت لا تزال هناك شكوك." },
      { id: 17, level: "B1", german: "Er bleibt sachlich, auch wenn die Kritik scharf formuliert ist.", arabic: "يبقى موضوعيًا حتى لو صيغ النقد بشكل حاد." },
      { id: 18, level: "B1", german: "Wir nutzen diese Lösung, auch wenn sie eine Umstellung erfordert.", arabic: "نستخدم هذا الحل حتى لو تطلب تغييرًا في النظام." },
      { id: 19, level: "B1", german: "Sie erklärt die Regel geduldig, auch wenn sie mehrfach nachgefragt wird.", arabic: "تشرح القاعدة بصبر حتى لو تم السؤال عنها عدة مرات." },
      { id: 20, level: "B1", german: "Ich empfehle den Kurs weiter, auch wenn die Anforderungen hoch sind.", arabic: "أوصي بالكورس حتى لو كانت المتطلبات مرتفعة." }
    ]
  }
];

export default function KonnektorenAuchWenn() {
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

  // تمييز أداة الربط (auch wenn) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'auch' || cleanWord === 'wenn') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط auch wenn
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
              textDecoration: cleanWord === 'auch' || cleanWord === 'wenn' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (auch wenn) في اللغة الألمانية</h1>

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