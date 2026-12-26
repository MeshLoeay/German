import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'dagegen-sentences',
    title: 'جمل أداة الربط (dagegen) - في المقابل / على العكس',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Ich trinke gern Kaffee, mein Bruder trinkt dagegen Tee.", arabic: "أحب شرب القهوة، وفي المقابل يشرب أخي الشاي." },
      { id: 2, level: "A1", german: "Der Flug ist teuer. Dagegen ist der Zug billig.", arabic: "الطيران غالٍ، وعلى العكس القطار رخيص." },
      { id: 3, level: "A1", german: "Ich lerne gern morgens, mein Freund lernt dagegen abends.", arabic: "أحب المذاكرة صباحًا، وفي المقابل يذاكر صديقي مساءً." },
      { id: 4, level: "A1", german: "Die Stadt ist laut. Dagegen ist das Dorf ruhig.", arabic: "المدينة صاخبة، وعلى العكس القرية هادئة." },
      { id: 5, level: "A1", german: "Ich mag den Sommer, sie mag dagegen den Winter.", arabic: "أحب الصيف، وفي المقابل تحب هي الشتاء." },
      { id: 6, level: "A1", german: "Das Auto ist schnell. Dagegen ist das Fahrrad langsam.", arabic: "السيارة سريعة، وعلى العكس الدراجة بطيئة." },
      { id: 7, level: "A1", german: "Er kocht gern zu Hause, ich esse dagegen lieber draußen.", arabic: "هو يحب الطبخ في المنزل، وفي المقابل أفضل أنا الأكل بالخارج." },
      { id: 8, level: "A1", german: "Diese Aufgabe ist leicht. Dagegen ist die nächste schwer.", arabic: "هذا التمرين سهل، وعلى العكس التمرين التالي صعب." },
      { id: 9, level: "A1", german: "Ich gehe oft zu Fuß, mein Bruder fährt dagegen mit dem Bus.", arabic: "أذهب كثيرًا سيرًا على الأقدام، وفي المقابل يركب أخي الحافلة." },
      { id: 10, level: "A1", german: "Das Hotel ist groß. Dagegen ist das Zimmer klein.", arabic: "الفندق كبير، وعلى العكس الغرفة صغيرة." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Nachfrage nach Elektroautos steigt. Dagegen geht der Absatz von Verbrennern zurück.", arabic: "الطلب على السيارات الكهربائية يرتفع، وفي المقابل تتراجع مبيعات سيارات الاحتراق." },
      { id: 12, level: "B1", german: "Die schriftliche Prüfung fiel leicht aus, der mündliche Teil verlief dagegen anspruchsvoll.", arabic: "جاء الامتحان التحريري سهلًا، بينما سار الجزء الشفهي بشكل متطلب." },
      { id: 13, level: "B1", german: "Die Fixkosten bleiben konstant. Dagegen schwanken die Ausgaben für Rohstoffe erheblich.", arabic: "تبقى التكاليف الثابتة مستقرة، وعلى العكس تتقلب نفقات المواد الخام بشكل ملحوظ." },
      { id: 14, level: "B1", german: "In Großstädten ist Wohnraum knapp, auf dem Land stehen dagegen viele Häuser leer.", arabic: "في المدن الكبرى المساحات السكنية شحيحة، وفي المقابل تقف منازل كثيرة خالية في الريف." },
      { id: 15, level: "B1", german: "Der erste Entwurf wurde abgelehnt. Dagegen fand die überarbeitete Fassung Zustimmung.", arabic: "تم رفض المسودة الأولى، وفي المقابل حظيت النسخة المنقحة بالموافقة." },
      { id: 16, level: "B1", german: "Die digitale Anmeldung spart Zeit, die persönliche Beratung wirkt dagegen verbindlicher.", arabic: "التسجيل الرقمي يوفر الوقت، وعلى العكس تبدو الاستشارة الشخصية أكثر إلزامًا." },
      { id: 17, level: "B1", german: "Die Einnahmen sind gestiegen. Dagegen haben sich die Gewinne kaum verändert.", arabic: "ارتفعت الإيرادات، وفي المقابل بالكاد تغيرت الأرباح." },
      { id: 18, level: "B1", german: "Viele Kollegen bevorzugen Homeoffice, andere arbeiten dagegen lieber vor Ort.", arabic: "يفضل كثير من الزملاء العمل عن بُعد، وفي المقابل يفضل آخرون العمل في الموقع." },
      { id: 19, level: "B1", german: "Die Maßnahme sorgt kurzfristig für Entlastung. Dagegen bleiben langfristige Folgen offen.", arabic: "يوفر الإجراء تخفيفًا على المدى القصير، وعلى العكس تظل الآثار طويلة المدى غير محسومة." },
      { id: 20, level: "B1", german: "Die Theorie ist gut verständlich, die praktische Umsetzung erweist sich dagegen als komplex.", arabic: "النظرية مفهومة جيدًا، وفي المقابل يثبت التنفيذ العملي أنه معقد." }
    ]
  }
];

export default function KonnektorenDagegen() {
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

  // تمييز أداة الربط (dagegen) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'dagegen') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط dagegen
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
              textDecoration: cleanWord === 'dagegen' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (dagegen) في اللغة الألمانية</h1>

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