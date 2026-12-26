import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'housing-rooms',
    sentences: [
      // 1. السكن والموقع والطوابق والمصعد
      { id: 1, german: "Wir wohnen in einer Wohnung.", arabic: "نسكن في شقة." },
      { id: 2, german: "Wir wohnen zur Miete.", arabic: "نسكن بالإيجار." },
      { id: 3, german: "Ich wohne in der Nähe vom Zentrum.", arabic: "أسكن قريبًا من المركز." },
      { id: 4, german: "Die Wohnung ist im Erdgeschoss.", arabic: "الشقة في الطابق الأرضي." },
      { id: 5, german: "Wir wohnen im ersten Stock.", arabic: "نسكن في الطابق الأول." },
      { id: 6, german: "Ich wohne im dritten Stock.", arabic: "أسكن في الطابق الثالث." },
      { id: 7, german: "Das Haus hat einen Aufzug.", arabic: "البيت به مصعد." },
      { id: 8, german: "Der Aufzug ist neu.", arabic: "المصعد جديد." },
      { id: 9, german: "Wir ziehen nächsten Monat um.", arabic: "سننتقل الشهر القادم." },

      // 2. مساحة الشقة والبيت والإيجار وصاحب العقار
      { id: 10, german: "Das Haus ist groß.", arabic: "البيت كبير." },
      { id: 11, german: "Das Haus ist alt, aber schön.", arabic: "البيت قديم لكن جميل." },
      { id: 12, german: "Wie groß ist die Wohnung?", arabic: "كم مساحة الشقة؟" },
      { id: 13, german: "Meine Wohnung hat drei Zimmer.", arabic: "شقتي بها ثلاث غرف." },
      { id: 14, german: "Wir haben viel Platz.", arabic: "لدينا مساحة كبيرة." },
      { id: 15, german: "Die Miete ist hoch.", arabic: "الإيجار مرتفع." },
      { id: 16, german: "Die Wohnung kostet 800 Euro.", arabic: "الشقة تكلف 800 يورو." },
      { id: 17, german: "Die Miete ist am Monatsende fällig.", arabic: "الإيجار مستحق في نهاية الشهر." },
      { id: 18, german: "Der Vermieter kommt heute.", arabic: "صاحب العقار سيأتي اليوم." },

      // 3. الغرف والترتيب والهدوء والراحة
      { id: 19, german: "Meine Wohnung ist ruhig.", arabic: "شقتي هادئة." },
      { id: 20, german: "Es ist warm in der Wohnung.", arabic: "الجو دافئ في الشقة." },
      { id: 21, german: "Ich suche ein Zimmer.", arabic: "أبحث عن غرفة." },
      { id: 22, german: "Das Zimmer ist möbliert.", arabic: "الغرفة مفروشة." },
      { id: 23, german: "Die Wohnung ist unmöbliert.", arabic: "الشقة بدون أثاث." },
      { id: 24, german: "Ich teile die Wohnung mit einem Freund.", arabic: "أشارك الشقة مع صديق." },
      { id: 25, german: "Die Nachbarwohnung ist leer.", arabic: "الشقة المجاورة فارغة." },
      { id: 26, german: "Ich habe mein Zimmer aufgeräumt.", arabic: "رتبت غرفتي." },
      { id: 27, german: "Mein Schlafzimmer liegt oben.", arabic: "غرفتي للنوم في الأعلى." },
      { id: 28, german: "Wir renovieren gerade das Schlafzimmer.", arabic: "نرمم غرفة النوم الآن." },

      // 4. المطبخ والحمام
      { id: 29, german: "Die Küche ist klein.", arabic: "المطبخ صغير." },
      { id: 30, german: "Die Küche ist klein, aber gemütlich.", arabic: "المطبخ صغير لكنه مريح." },
      { id: 31, german: "Die Küche hat einen Kühlschrank.", arabic: "المطبخ به ثلاجة." },
      { id: 32, german: "Das Bad ist neben der Küche.", arabic: "الحمام بجوار المطبخ." },

      // 5. الشرفة والحديقة والفناء والقبو
      { id: 33, german: "Der Balkon ist im Sommer sehr schön.", arabic: "الشرفة جميلة جدًا في الصيف." },
      { id: 34, german: "Der Balkon ist sehr klein.", arabic: "الشرفة صغيرة جدًا." },
      { id: 35, german: "Der Garten ist hinten.", arabic: "الحديقة في الخلف." },
      { id: 36, german: "Im Hof stehen zwei Fahrräder.", arabic: "في الفناء دراجتان." },
      { id: 37, german: "Wir haben einen Keller.", arabic: "لدينا قبو." },
      { id: 38, german: "Der Keller ist voll.", arabic: "القبو ممتلئ." },

      // 6. الأثاث والأرضيات والحوائط والمفاتيح
      { id: 39, german: "Ich stelle die Möbel um.", arabic: "سأعيد ترتيب الأثاث." },
      { id: 40, german: "Das Sofa steht im Wohnzimmer.", arabic: "الأريكة في غرفة المعيشة." },
      { id: 41, german: "Der Tisch ist aus Holz.", arabic: "الطاولة من الخشب." },
      { id: 42, german: "Ich habe einen Schreibtisch.", arabic: "لدي مكتب." },
      { id: 43, german: "Ich brauche einen neuen Schrank.", arabic: "أحتاج خزانة جديدة." },
      { id: 44, german: "Das Bett ist sehr bequem.", arabic: "السرير مريح جدًا." },
      { id: 45, german: "Die Lampe ist kaputt.", arabic: "المصباح معطل." },
      { id: 46, german: "Die Wände sind weiß.", arabic: "الحوائط بيضاء." },
      { id: 47, german: "Der Boden ist sauber.", arabic: "الأرضية نظيفة." },
      { id: 48, german: "Wo ist der Schlüssel?", arabic: "أين المفتاح؟" }
    ]
  }
];

export default function SentencesHousingRooms() {
  const [searchTerm, setSearchTerm] = useState('');

  // حساب إجمالي عدد الجمل في كل المجموعات تلقائيًا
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

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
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
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 35px 0 15px 0;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          direction: rtl;
          scroll-margin-top: 20px;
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
      <h1 className="page-title">السكن والمنزل والغرف (Wohnen und Räume)</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* عرض المجموعات والمرشحات */}
      {categoriesData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm)
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            {/* كروت المجموعة */}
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
                    <div className="german-sentence">{renderColoredGermanWord(item.german)}</div>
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