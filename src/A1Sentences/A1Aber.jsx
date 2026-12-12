import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'aber-sentences',
    title: 'جمل أداة الربط (aber) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich mag Kaffee, aber keinen Tee.", arabic: "أنا أحب القهوة، ولكن لا أحب الشاي." },
      { id: 2, german: "Das Haus ist alt, aber schön.", arabic: "المنزل قديم، ولكنه جميل." },
      { id: 3, german: "Das Essen ist gut, aber teuer.", arabic: "الطعام جيد، ولكنه غالٍ." },
      { id: 4, german: "Ich bin müde, aber ich gehe noch einkaufen.", arabic: "أنا متعب، ولكنني ما زلت سأذهب للتسوق." },
      { id: 5, german: "Die Wohnung ist klein, aber billig.", arabic: "الشقة صغيرة، ولكنها رخيصة." },
      { id: 6, german: "Er spricht Deutsch, aber nicht gut.", arabic: "هو يتحدث الألمانية، ولكن ليس جيدًا." },
      { id: 7, german: "Das Wetter ist schön, aber kalt.", arabic: "الطقس جميل، ولكنه بارد." },
      { id: 8, german: "Ich möchte kommen, aber ich muss arbeiten.", arabic: "أود أن آتي، ولكن يجب أن أعمل." },
      { id: 9, german: "Der Kuchen ist lecker, aber sehr süß.", arabic: "الكعكة لذيذة، ولكنها حلوة جدًا." },
      { id: 10, german: "Sie hat ein Auto, aber sie fährt Fahrrad.", arabic: "هي لديها سيارة، ولكنها تقود الدراجة." },
      { id: 11, german: "Wir haben Zeit, aber kein Geld.", arabic: "لدينا وقت، ولكن ليس معنا مال." },
      { id: 12, german: "Das Hotel ist alt, aber sehr sauber.", arabic: "الفندق قديم، ولكنه نظيف جدًا." },
      { id: 13, german: "Ich mag Hunde, aber ich habe keinen.", arabic: "أنا أحب الكلاب، ولكن ليس لديّ كلب." },
      { id: 14, german: "Der Film ist lang, aber interessant.", arabic: "الفيلم طويل، ولكنه ممتع." },
      { id: 15, german: "Mein Chef ist streng, aber fair.", arabic: "مديري صارم، ولكنه عادل." },
      { id: 16, german: "Ich koche gern, aber ich backe nicht gern.", arabic: "أحب الطبخ، ولكن لا أحب الخبز." },
      { id: 17, german: "Die Schuhe sind schön, aber zu teuer.", arabic: "الحذاء جميل، ولكنه غالٍ جدًا." },
      { id: 18, german: "Es ist spät, aber ich bin nicht müde.", arabic: "الوقت متأخر، ولكنني لست متعبًا." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 19, german: "Ich habe Hunger, aber keine Zeit zum Essen.", arabic: "أنا جائع، ولكن ليس لديّ وقت للأكل." },
      { id: 20, german: "Das Handy ist alt, aber es funktioniert gut.", arabic: "الهاتف قديم، ولكنه يعمل بشكل جيد." },
      { id: 21, german: "Wir möchten ins Kino gehen, aber es regnet.", arabic: "نود الذهاب إلى السينما، ولكنها تمطر." },
      { id: 22, german: "Mein Bruder ist jung, aber sehr klug.", arabic: "أخي صغير في السن، ولكنه ذكي جدًا." },
      { id: 23, german: "Die Aufgabe ist schwer, aber machbar.", arabic: "المهمة صعبة، ولكنها ممكنة." },
      { id: 24, german: "Ich trinke gern Cola, aber heute nehme ich Wasser.", arabic: "أحب شرب الكولا، ولكن اليوم سآخذ ماءً." },
      { id: 25, german: "Das Zimmer ist klein, aber gemütlich.", arabic: "الغرفة صغيرة، ولكنها مريحة." },
      { id: 26, german: "Er hat Urlaub, aber er bleibt zu Hause.", arabic: "هو في إجازة، ولكنه يبقى في المنزل." },
      { id: 27, german: "Deutsch ist nicht leicht, aber spannend.", arabic: "اللغة الألمانية ليست سهلة، ولكنها مشوقة." },
      { id: 28, german: "Sie ist müde, aber sie lernt noch.", arabic: "هي متعبة، ولكنها ما زالت تذاكر." },
      { id: 29, german: "Der Zug ist pünktlich, aber sehr voll.", arabic: "القطار في موعده، ولكنه مزدحم جدًا." },
      { id: 30, german: "Ich kenne seinen Namen, aber ich habe ihn vergessen.", arabic: "أنا أعرف اسمه، ولكنني نسيته." },
      { id: 31, german: "Wir wollen rausgehen, aber es ist zu kalt.", arabic: "نريد الخروج، ولكن الجو بارد جدًا." },
      { id: 32, german: "Die Jacke gefällt mir, aber sie passt nicht.", arabic: "السترة تعجبني، ولكنها لا تناسبني." },
      { id: 33, german: "Er ist oft krank, aber er arbeitet weiter.", arabic: "هو يمرض كثيرًا، ولكنه يواصل العمل." },
      { id: 34, german: "Ich habe Durst, aber der Kaffee ist zu heiß.", arabic: "أنا عطشان، ولكن القهوة ساخنة جدًا." },
      { id: 35, german: "Das Buch ist dünn, aber sehr gut.", arabic: "الكتاب رفيع، ولكنه جيد جدًا." },
      { id: 36, german: "Meine Schwester wohnt weit weg, aber wir telefonieren oft.", arabic: "أختي تسكن بعيدًا، ولكننا نتحدث في الهاتف كثيرًا." },
      { id: 37, german: "Der Preis ist hoch, aber die Qualität ist super.", arabic: "السعر مرتفع، ولكن الجودة ممتازة." },
      { id: 38, german: "Ich stehe früh auf, aber am Sonntag schlafe ich lange.", arabic: "أستيقظ مبكرًا، ولكن يوم الأحد أنام طويلًا." },
      { id: 39, german: "Die Suppe ist lecker, aber ein bisschen salzig.", arabic: "الشوربة لذيذة، ولكنها مالحة قليلًا." },
      { id: 40, german: "Er hat wenig Geld, aber er hilft gern.", arabic: "هو معه مال قليل، ولكنه يساعد بكل سرور." },
      { id: 41, german: "Ich verstehe das Wort, aber ich kann es nicht schreiben.", arabic: "أنا أفهم الكلمة، ولكن لا أستطيع كتابتها." },
      { id: 42, german: "Das Fahrrad ist alt, aber es fährt noch gut.", arabic: "الدراجة قديمة، ولكنها ما زالت تسير جيدًا." },
      { id: 43, german: "Wir haben keinen Garten, aber einen schönen Balkon.", arabic: "ليس لدينا حديقة، ولكن لدينا شرفة جميلة." },
      { id: 44, german: "Sie spricht schnell, aber deutlich.", arabic: "هي تتحدث بسرعة، ولكن بوضوح." },
      { id: 45, german: "Der Test war kurz, aber nicht einfach.", arabic: "الاختبار كان قصيرًا، ولكن ليس سهلًا." },
      { id: 46, german: "Ich mag Sommer, aber manchmal ist es zu heiß.", arabic: "أحب الصيف، ولكن أحيانًا يكون الجو حارًا جدًا." },
      { id: 47, german: "Mein Freund wohnt in München, aber er kommt aus Berlin.", arabic: "صديقي يسكن في ميونخ، ولكنه من برلين." },
      { id: 48, german: "Die Arbeit ist anstrengend, aber wichtig.", arabic: "العمل شاق، ولكنه مهم." },
      { id: 49, german: "Ich habe heute keine Lust, aber ich mache es trotzdem.", arabic: "ليس لديّ مزاج اليوم، ولكنني سأفعلها رغم ذلك." },
      { id: 50, german: "Das Leben ist manchmal schwer, aber schön.", arabic: "الحياة صعبة أحيانًا، ولكنها جميلة." }
    ]
  }
];

export default function KonnektorenAber() {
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

  // تمييز أداة الربط (aber) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'aber') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط aber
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
              textDecoration: cleanWord === 'aber' ? 'underline' : 'none',
            }}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      );
    });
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
      <h1 className="page-title">أدوات الربط: استخدام (aber) في اللغة الألمانية</h1>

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