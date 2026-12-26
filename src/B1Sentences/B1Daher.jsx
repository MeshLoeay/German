import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'daher-sentences',
    title: 'جمل أداة الربط (daher) - لذلك / لهذا السبب',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Es regnet stark. Daher bleiben wir zu Hause.", arabic: "تمطر بغزارة، لذلك نبقى في المنزل." },
      { id: 2, level: "A1", german: "Ich bin müde. Daher gehe ich früh schlafen.", arabic: "أنا متعب، لذلك أذهب للنوم مبكرًا." },
      { id: 3, level: "A1", german: "Er hat keine Zeit. Daher kommt er heute nicht.", arabic: "ليس لديه وقت، لذلك لن يأتي اليوم." },
      { id: 4, level: "A1", german: "Das Essen ist sehr lecker. Daher essen wir hier gern.", arabic: "الطعام لذيذ جدًا، لذلك نحب أن نأكل هنا." },
      { id: 5, level: "A1", german: "Ich lerne viel Deutsch. Daher spreche ich schon besser.", arabic: "أذاكر الألمانية كثيرًا، لذلك أتحدث بشكل أفضل بالفعل." },
      { id: 6, level: "A1", german: "Der Bus kommt zu spät. Daher nehme ich ein Taxi.", arabic: "الحافلة متأخرة، لذلك آخذ سيارة أجرة." },
      { id: 7, level: "A1", german: "Sie ist krank. Daher geht sie heute zum Arzt.", arabic: "هي مريضة، لذلك تذهب اليوم إلى الطبيب." },
      { id: 8, level: "A1", german: "Wir haben wenig Geld. Daher kaufen wir heute nichts.", arabic: "معنا مال قليل، لذلك لا نشتري شيئًا اليوم." },
      { id: 9, level: "A1", german: "Das Wetter ist schön. Daher machen wir ein Picknick.", arabic: "الطقس جميل، لذلك نقوم بنزهة." },
      { id: 10, level: "A1", german: "Er hat gut geübt. Daher besteht er die Prüfung.", arabic: "لقد تدرب جيدًا، لذلك ينجح في الامتحان." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Nachfrage ist deutlich gestiegen. Daher erhöhen wir unsere Produktion.", arabic: "ارتفع الطلب بشكل واضح، لذلك نزيد إنتاجنا." },
      { id: 12, level: "B1", german: "Einige Unterlagen waren unvollständig. Daher verzögert sich die Bearbeitung.", arabic: "كانت بعض المستندات غير مكتملة، لذلك تتأخر المعالجة." },
      { id: 13, level: "B1", german: "Die Kosten überschreiten das Budget. Daher suchen wir nach einer günstigeren Lösung.", arabic: "تتجاوز التكاليف الميزانية، لذلك نبحث عن حل أرخص." },
      { id: 14, level: "B1", german: "Der Termin wurde kurzfristig verschoben. Daher informieren wir alle Teilnehmer.", arabic: "تم تأجيل الموعد في اللحظة الأخيرة، لذلك نبلغ جميع المشاركين." },
      { id: 15, level: "B1", german: "Die Verbindung war häufig unterbrochen. Daher speichern wir die Daten nun lokal.", arabic: "كان الاتصال ينقطع كثيرًا، لذلك نحفظ البيانات الآن محليًا." },
      { id: 16, level: "B1", german: "Er verfügt über viel Berufserfahrung. Daher wurde ihm die Projektleitung übertragen.", arabic: "يمتلك خبرة مهنية واسعة، لذلك أُسندت إليه إدارة المشروع." },
      { id: 17, level: "B1", german: "Die Vorschriften haben sich geändert. Daher müssen wir den Vertrag überarbeiten.", arabic: "تغيرت اللوائح، لذلك يجب علينا مراجعة العقد." },
      { id: 18, level: "B1", german: "Die Kundenbewertungen fielen überwiegend positiv aus. Daher empfehlen viele den Service.", arabic: "جاءت تقييمات العملاء إيجابية في الغالب، لذلك يوصي كثيرون بالخدمة." },
      { id: 19, level: "B1", german: "Auf der Autobahn gab es eine Sperrung. Daher erreichten wir das Ziel verspätet.", arabic: "كان هناك إغلاق على الطريق السريع، لذلك وصلنا إلى الوجهة متأخرين." },
      { id: 20, level: "B1", german: "Die Argumente klangen sehr überzeugend. Daher stimmte das Team dem Vorschlag zu.", arabic: "بدت الحجج مقنعة جدًا، لذلك وافق الفريق على الاقتراح." }
    ]
  }
];

export default function KonnektorenDaher() {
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

  // تمييز أداة الربط (daher) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'daher') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط daher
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
              textDecoration: cleanWord === 'daher' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (daher) في اللغة الألمانية</h1>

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