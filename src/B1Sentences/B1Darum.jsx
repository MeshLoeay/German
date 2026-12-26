import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'darum-sentences',
    title: 'جمل أداة الربط (darum) - لذلك / لهذا السبب',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Ich hatte wenig Zeit, darum habe ich nur kurz angerufen.", arabic: "كان لديّ وقت قليل، لذلك اتصلتُ لفترة قصيرة فقط." },
      { id: 2, level: "A1", german: "Es ist heute sehr warm. Darum trinken wir viel Wasser.", arabic: "الجو اليوم حار جدًا، لذلك نشرب ماءً كثيرًا." },
      { id: 3, level: "A1", german: "Ich bin müde. Darum mache ich jetzt eine Pause.", arabic: "أنا متعب، لذلك آخذ استراحة الآن." },
      { id: 4, level: "A1", german: "Der Kaffee ist kalt. Darum trinke ich Tee.", arabic: "القهوة باردة، لذلك أشرب شايًا." },
      { id: 5, level: "A1", german: "Er hat heute frei. Darum schläft er lange.", arabic: "هو إجازة اليوم، لذلك ينام طويلًا." },
      { id: 6, level: "A1", german: "Das Buch ist spannend. Darum lese ich weiter.", arabic: "الكتاب مشوق، لذلك أكمل القراءة." },
      { id: 7, level: "A1", german: "Wir haben keinen Zucker. Darum gehen wir einkaufen.", arabic: "ليس لدينا سكر، لذلك نذهب للتسوق." },
      { id: 8, level: "A1", german: "Sie spricht gut Deutsch. Darum hilft sie mir gern.", arabic: "هي تتحدث الألمانية جيدًا، لذلك تساعدني بكل سرور." },
      { id: 9, level: "A1", german: "Es regnet. Darum bleiben wir im Zimmer.", arabic: "تمطر، لذلك نبقى في الغرفة." },
      { id: 10, level: "A1", german: "Ich möchte früh aufstehen. Darum gehe ich zeitig ins Bett.", arabic: "أريد الاستيقاظ مبكرًا، لذلك أذهب إلى السرير باكرًا." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Nachfrage ist deutlich gestiegen. Darum erhöhen wir die Kapazität.", arabic: "ارتفع الطلب بشكل واضح، لذلك نزيد الطاقة الاستيعابية." },
      { id: 12, level: "B1", german: "Einige Unterlagen waren unvollständig. Darum verzögert sich die Bearbeitung.", arabic: "كانت بعض المستندات غير مكتملة، لذلك تتأخر المعالجة." },
      { id: 13, level: "B1", german: "Die Kosten überschreiten das Budget. Darum suchen wir nach Alternativen.", arabic: "تتجاوز التكاليف الميزانية، لذلك نبحث عن بدائل." },
      { id: 14, level: "B1", german: "Der Termin wurde kurzfristig verschoben. Darum informieren wir alle Beteiligten.", arabic: "تم تأجيل الموعد في اللحظة الأخيرة، لذلك نبلغ جميع المعنيين." },
      { id: 15, level: "B1", german: "Die Verbindung war häufig instabil. Darum speichern wir die Daten lokal.", arabic: "كان الاتصال غير مستقر كثيرًا، لذلك نحفظ البيانات محليًا." },
      { id: 16, level: "B1", german: "Er verfügt über viel Erfahrung. Darum wurde ihm die Leitung übertragen.", arabic: "يمتلك خبرة واسعة، لذلك أُسندت إليه الإدارة." },
      { id: 17, level: "B1", german: "Die Vorschriften haben sich geändert. Darum müssen wir den Vertrag anpassen.", arabic: "تغيرت اللوائح، لذلك يجب علينا تعديل العقد." },
      { id: 18, level: "B1", german: "Die Rückmeldungen waren überwiegend positiv. Darum führen wir das Projekt fort.", arabic: "كانت الردود إيجابية في الغالب، لذلك نواصل المشروع." },
      { id: 19, level: "B1", german: "Auf der Strecke gab es eine Störung. Darum nahmen wir den Ersatzbus.", arabic: "كان هناك عطل على المسار، لذلك استقللنا الحافلة البديلة." },
      { id: 20, level: "B1", german: "Die Argumente waren überzeugend. Darum stimmte das Team dem Vorschlag zu.", arabic: "كانت الحجج مقنعة، لذلك وافق الفريق على الاقتراح." }
    ]
  }
];

export default function KonnektorenDarum() {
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

  // تمييز أداة الربط (darum) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'darum') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط darum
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
              textDecoration: cleanWord === 'darum' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (darum) في اللغة الألمانية</h1>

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