import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'deswegen-sentences',
    title: 'جمل أداة الربط (deswegen) - لذلك / لهذا السبب',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Ich hatte Kopfschmerzen, deswegen bin ich früher gegangen.", arabic: "كان لديّ صداع، لذلك ذهبت مبكرًا." },
      { id: 2, level: "A1", german: "Es ist kalt draußen. Deswegen ziehe ich eine Jacke an.", arabic: "الجو بارد في الخارج، لذلك أرتدي سترة." },
      { id: 3, level: "A1", german: "Ich habe keinen Hunger. Deswegen esse ich heute nichts.", arabic: "لست جائعًا، لذلك لا آكل شيئًا اليوم." },
      { id: 4, level: "A1", german: "Er ist sehr müde. Deswegen schläft er jetzt.", arabic: "هو متعب جدًا، لذلك ينام الآن." },
      { id: 5, level: "A1", german: "Wir haben wenig Zeit. Deswegen beeilen wir uns.", arabic: "معنا وقت قليل، لذلك نسرع." },
      { id: 6, level: "A1", german: "Das Handy ist kaputt. Deswegen kaufe ich ein neues.", arabic: "الهاتف معطل، لذلك أشتري هاتفًا جديدًا." },
      { id: 7, level: "A1", german: "Sie lernt fleißig. Deswegen versteht sie alles gut.", arabic: "هي تذاكر بجد، لذلك تفهم كل شيء جيدًا." },
      { id: 8, level: "A1", german: "Der Zug hat Verspätung. Deswegen warten wir hier.", arabic: "القطار متأخر، لذلك ننتظر هنا." },
      { id: 9, level: "A1", german: "Ich mag diesen Film. Deswegen sehe ich ihn noch einmal.", arabic: "أحب هذا الفيلم، لذلك أشاهده مرة أخرى." },
      { id: 10, level: "A1", german: "Heute ist Freitag. Deswegen habe ich frei.", arabic: "اليوم الجمعة، لذلك أنا إجازة." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Nachfrage ist stark gestiegen. Deswegen erhöhen wir die Kapazität.", arabic: "ارتفع الطلب بشكل كبير، لذلك نزيد الطاقة الاستيعابية." },
      { id: 12, level: "B1", german: "Einige Unterlagen fehlten noch. Deswegen verzögert sich die Bearbeitung.", arabic: "كانت بعض المستندات لا تزال ناقصة، لذلك تتأخر المعالجة." },
      { id: 13, level: "B1", german: "Die Kosten überschreiten das Budget. Deswegen prüfen wir alternative Angebote.", arabic: "تتجاوز التكاليف الميزانية، لذلك نفحص عروضًا بديلة." },
      { id: 14, level: "B1", german: "Der Termin wurde verschoben. Deswegen informieren wir alle Teilnehmer rechtzeitig.", arabic: "تم تأجيل الموعد، لذلك نبلغ جميع المشاركين في الوقت المناسب." },
      { id: 15, level: "B1", german: "Die Verbindung war häufig instabil. Deswegen speichern wir die Daten lokal.", arabic: "كان الاتصال غير مستقر كثيرًا، لذلك نحفظ البيانات محليًا." },
      { id: 16, level: "B1", german: "Er verfügt über viel Erfahrung. Deswegen übernimmt er die Projektleitung.", arabic: "يمتلك خبرة واسعة، لذلك يتولى إدارة المشروع." },
      { id: 17, level: "B1", german: "Die Vorschriften haben sich geändert. Deswegen müssen wir den Vertrag anpassen.", arabic: "تغيرت اللوائح، لذلك يجب علينا تعديل العقد." },
      { id: 18, level: "B1", german: "Die Rückmeldungen waren positiv. Deswegen setzen wir das Projekt fort.", arabic: "كانت الردود إيجابية، لذلك نواصل المشروع." },
      { id: 19, level: "B1", german: "Auf der Strecke gab es eine Störung. Deswegen nutzen wir den Ersatzbus.", arabic: "كان هناك عطل على المسار، لذلك نستخدم الحافلة البديلة." },
      { id: 20, level: "B1", german: "Die Argumente waren überzeugend. Deswegen stimmte das Team dem Vorschlag zu.", arabic: "كانت الحجج مقنعة، لذلك وافق الفريق على الاقتراح." }
    ]
  }
];

export default function KonnektorenDeswegen() {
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

  // تمييز أداة الربط (deswegen) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'deswegen') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط deswegen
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
              textDecoration: cleanWord === 'deswegen' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (deswegen) في اللغة الألمانية</h1>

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