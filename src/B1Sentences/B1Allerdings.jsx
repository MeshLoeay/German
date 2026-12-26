import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'allerdings-sentences',
    title: 'جمل أداة الربط (allerdings) - ولكن / ومع ذلك',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Das Essen war gut, allerdings etwas teuer.", arabic: "كان الطعام جيدًا، ولكن غاليًا بعض الشيء." },
      { id: 2, level: "A1", german: "Ich gehe gern spazieren, allerdings nicht bei Regen.", arabic: "أحب الذهاب للتنزه، ولكن ليس وقت المطر." },
      { id: 3, level: "A1", german: "Der Film ist interessant, allerdings sehr lang.", arabic: "الفيلم شيق، ولكن طويل جدًا." },
      { id: 4, level: "A1", german: "Wir können heute kommen, allerdings erst abends.", arabic: "يمكننا المجيء اليوم، ولكن في المساء فقط." },
      { id: 5, level: "A1", german: "Das Zimmer ist schön, allerdings ziemlich klein.", arabic: "الغرفة جميلة، ولكن صغيرة جدًا." },
      { id: 6, level: "A1", german: "Ich habe heute Zeit, allerdings nur eine Stunde.", arabic: "لديّ وقت اليوم، ولكن ساعة واحدة فقط." },
      { id: 7, level: "A1", german: "Deutsch ist hilfreich, allerdings am Anfang schwer.", arabic: "الألمانية مفيدة، ولكن صعبة في البداية." },
      { id: 8, level: "A1", german: "Er spricht gut Englisch, allerdings etwas langsam.", arabic: "هو يتحدث الإنجليزية جيدًا، ولكن ببطء قليلًا." },
      { id: 9, level: "A1", german: "Die Tasche gefällt mir, allerdings ist sie zu teuer.", arabic: "الحقيبة تعجبني، ولكنها غالية جدًا." },
      { id: 10, level: "A1", german: "Ich möchte mitfahren, allerdings habe ich kein Ticket.", arabic: "أريد السفر معكم، ولكن ليس معي تذكرة." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Das Angebot klingt attraktiv, allerdings sind die Bedingungen sehr streng.", arabic: "العرض يبدو جذابًا، ومع ذلك فإن الشروط صارمة جدًا." },
      { id: 12, level: "B1", german: "Wir unterstützen den Vorschlag, allerdings müssen wir die Kosten genau kalkulieren.", arabic: "ندعم الاقتراح، ومع ذلك يجب علينا حساب التكاليف بدقة." },
      { id: 13, level: "B1", german: "Die neue Software ist effizient, allerdings erfordert sie eine gründliche Einarbeitung.", arabic: "البرنامج الجديد فعّال، ومع ذلك يتطلب تدريبًا شاملًا." },
      { id: 14, level: "B1", german: "Er hat die Prüfung bestanden, allerdings war sein Ergebnis knapper als erwartet.", arabic: "اجتاز الامتحان، ومع ذلك كانت نتيجته أضعف من المتوقع." },
      { id: 15, level: "B1", german: "Die Wohnung liegt zentral, allerdings ist die Umgebung nachts ziemlich laut.", arabic: "الشقة تقع في وسط المدينة، ومع ذلك فإن المنطقة صاخبة جدًا ليلًا." },
      { id: 16, level: "B1", german: "Die Maßnahme zeigt erste Erfolge, allerdings bleibt noch viel zu tun.", arabic: "الإجراء يُظهر نجاحات أولية، ومع ذلك لا يزال هناك الكثير للقيام به." },
      { id: 17, level: "B1", german: "Sie war für die Aufgabe geeignet, allerdings fehlte ihr die notwendige Erfahrung.", arabic: "كانت مناسبة للمهمة، ومع ذلك كانت تنقصها الخبرة اللازمة." },
      { id: 18, level: "B1", german: "Der Vertrag wurde verlängert, allerdings gelten ab sofort neue Regeln.", arabic: "تم تمديد العقد، ومع ذلك تسري قواعد جديدة اعتبارًا من الآن." },
      { id: 19, level: "B1", german: "Ich teile deine Meinung, allerdings sehe ich das Risiko etwas größer.", arabic: "أشاركك الرأي، ومع ذلك أرى المخاطرة أكبر قليلًا." },
      { id: 20, level: "B1", german: "Das Gerät funktioniert zuverlässig, allerdings verbraucht es viel Strom.", arabic: "الجهاز يعمل بموثوقية، ومع ذلك يستهلك كهرباء كثيرة." }
    ]
  }
];

export default function KonnektorenAllerdings() {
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

  // تمييز أداة الربط (allerdings) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'allerdings') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط allerdings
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
              textDecoration: cleanWord === 'allerdings' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (allerdings) في اللغة الألمانية</h1>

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