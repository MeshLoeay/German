import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'sodass-sentences',
    title: 'جمل أداة الربط (sodass) - بحيث إن / لدرجة أن',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Er war krank, sodass er absagen musste.", arabic: "كان مريضًا، لدرجة أنه اضطر للاعتذار." },
      { id: 2, level: "A1", german: "Es regnete stark, sodass wir zu Hause blieben.", arabic: "كانت تمطر بغزارة، بحيث إننا بقينا في المنزل." },
      { id: 3, level: "A1", german: "Ich war sehr müde, sodass ich früh schlafen ging.", arabic: "كنت متعبًا جدًا، لدرجة أنني ذهبت للنوم مبكرًا." },
      { id: 4, level: "A1", german: "Der Film war langweilig, sodass viele gingen.", arabic: "كان الفيلم مملًا، لدرجة أن كثيرين رحلوا." },
      { id: 5, level: "A1", german: "Er hat viel gelernt, sodass er die Prüfung bestand.", arabic: "لقد ذاكر كثيرًا، بحيث إنه اجتاز الامتحان." },
      { id: 6, level: "A1", german: "Das Wetter war schön, sodass wir lange spazierten.", arabic: "كان الطقس جميلًا، لدرجة أننا تنزهنا طويلًا." },
      { id: 7, level: "A1", german: "Sie hatte keine Zeit, sodass sie nicht kam.", arabic: "لم يكن لديها وقت، بحيث إنها لم تأتِ." },
      { id: 8, level: "A1", german: "Der Kaffee war zu heiß, sodass ich warten musste.", arabic: "كانت القهوة ساخنة جدًا، لدرجة أنني اضطررت للانتظار." },
      { id: 9, level: "A1", german: "Es gab starken Stau, sodass wir zu spät kamen.", arabic: "كان هناك ازدحام مروري شديد، بحيث إننا وصلنا متأخرين." },
      { id: 10, level: "A1", german: "Ich habe gut geübt, sodass ich jetzt besser spreche.", arabic: "لقد تدربت جيدًا، بحيث إنني الآن أتحدث بشكل أفضل." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Nachfrage ist stark gestiegen, sodass wir die Kapazität erhöhen mussten.", arabic: "ارتفع الطلب بشكل كبير، بحيث إننا اضطررنا لزيادة الطاقة الاستيعابية." },
      { id: 12, level: "B1", german: "Einige Unterlagen fehlten noch, sodass sich die Bearbeitung verzögerte.", arabic: "كانت بعض المستندات لا تزال ناقصة، لدرجة أن المعالجة تأخرت." },
      { id: 13, level: "B1", german: "Die Kosten überschritten das Budget, sodass wir Alternativen prüfen mussten.", arabic: "تجاوزت التكاليف الميزانية، بحيث إننا اضطررنا لفحص بدائل." },
      { id: 14, level: "B1", german: "Der Termin wurde kurzfristig verschoben, sodass alle Teilnehmer informiert wurden.", arabic: "تم تأجيل الموعد في اللحظة الأخيرة، لدرجة أنه تم إبلاغ جميع المشاركين." },
      { id: 15, level: "B1", german: "Die Verbindung war häufig instabil, sodass wir die Daten lokal speicherten.", arabic: "كان الاتصال غير مستقر كثيرًا، بحيث إننا حفظنا البيانات محليًا." },
      { id: 16, level: "B1", german: "Die Maßnahme zeigte schnelle Erfolge, sodass sie ausgeweitet wurde.", arabic: "أظهر الإجراء نجاحات سريعة، لدرجة أنه تم توسيعه." },
      { id: 17, level: "B1", german: "Die Regeln waren klar formuliert, sodass kaum Missverständnisse entstanden.", arabic: "كانت القواعد مصاغة بوضوح، بحيث إنه بالكاد نشأ سوء تفاهم." },
      { id: 18, level: "B1", german: "Er bereitete sich gründlich vor, sodass die Präsentation überzeugend war.", arabic: "استعد بشكل شامل، لدرجة أن العرض التقديمي كان مقنعًا." },
      { id: 19, level: "B1", german: "Die Strecke war teilweise gesperrt, sodass wir eine Umleitung nahmen.", arabic: "كان المسار مغلقًا جزئيًا، بحيث إننا سلكنا طريقًا بديلًا." },
      { id: 20, level: "B1", german: "Die Anforderungen sind gestiegen, sodass eine Weiterbildung sinnvoll ist.", arabic: "ارتفعت المتطلبات، لدرجة أن التدريب المستمر أصبح مفيدًا." }
    ]
  }
];

export default function KonnektorenSodass() {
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

  // تمييز أداة الربط (sodass) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'sodass' || cleanWord === 'so dass') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط sodass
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
              textDecoration: cleanWord === 'sodass' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (sodass) في اللغة الألمانية</h1>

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