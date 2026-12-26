import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'zwar-aber-sentences',
    title: 'جمل أداة الربط (zwar ... aber) - صحيح أن ... ولكن ...',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Das Handy ist zwar teuer, aber es ist sehr gut.", arabic: "صحيح أن الهاتف غالٍ، ولكن هو جيد جدًا." },
      { id: 2, level: "A1", german: "Ich bin zwar müde, aber ich lerne noch.", arabic: "صحيح أنني متعب، ولكن ما زلت أذاكر." },
      { id: 3, level: "A1", german: "Das Wetter ist zwar kalt, aber die Sonne scheint.", arabic: "صحيح أن الطقس بارد، ولكن الشمس تشرق." },
      { id: 4, level: "A1", german: "Er hat zwar wenig Zeit, aber er hilft gern.", arabic: "صحيح أن لديه وقتًا قليلًا، ولكن يساعد بكل سرور." },
      { id: 5, level: "A1", german: "Die Wohnung ist zwar klein, aber sie ist schön.", arabic: "صحيح أن الشقة صغيرة، ولكن هي جميلة." },
      { id: 6, level: "A1", german: "Deutsch ist zwar schwer, aber es macht Spaß.", arabic: "صحيح أن الألمانية صعبة، ولكن هي ممتعة." },
      { id: 7, level: "A1", german: "Ich habe zwar keinen Hunger, aber ich esse etwas.", arabic: "صحيح أنني لست جائعًا، ولكن آكل شيئًا." },
      { id: 8, level: "A1", german: "Der Film ist zwar lang, aber er ist spannend.", arabic: "صحيح أن الفيلم طويل، ولكن هو مشوق." },
      { id: 9, level: "A1", german: "Sie spricht zwar langsam, aber man versteht sie gut.", arabic: "صحيح أنها تتحدث ببطء، ولكن نفهمها جيدًا." },
      { id: 10, level: "A1", german: "Wir haben zwar wenig Geld, aber wir sind zufrieden.", arabic: "صحيح أن معنا مالًا قليلًا، ولكن نحن راضون." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Nachfrage ist zwar gestiegen, aber die Margen bleiben gering.", arabic: "صحيح أن الطلب ارتفع، ولكن الهوامش تظل منخفضة." },
      { id: 12, level: "B1", german: "Der Vorschlag klingt zwar überzeugend, aber es fehlen noch Nachweise.", arabic: "صحيح أن الاقتراح يبدو مقنعًا، ولكن لا تزال هناك إثباتات ناقصة." },
      { id: 13, level: "B1", german: "Die Kosten wurden zwar gesenkt, aber die Lieferzeiten sind länger.", arabic: "صحيح أنه تم خفض التكاليف، ولكن مدد التسليم أطول." },
      { id: 14, level: "B1", german: "Der Termin wurde zwar verschoben, aber alle Teilnehmer wurden informiert.", arabic: "صحيح أنه تم تأجيل الموعد، ولكن تم إبلاغ جميع المشاركين." },
      { id: 15, level: "B1", german: "Die Maßnahme entlastet zwar kurzfristig, aber sie löst das Problem nicht dauerhaft.", arabic: "صحيح أن الإجراء يخفف على المدى القصير، ولكن لا يحل المشكلة بشكل دائم." },
      { id: 16, level: "B1", german: "Die neue Software spart zwar Zeit, aber die Umstellung erfordert Aufwand.", arabic: "صحيح أن البرنامج الجديد يوفر الوقت، ولكن التحول يتطلب جهدًا." },
      { id: 17, level: "B1", german: "Viele Kollegen bevorzugen zwar Homeoffice, aber einige arbeiten lieber vor Ort.", arabic: "صحيح أن كثيرًا من الزملاء يفضلون العمل عن بُعد، ولكن البعض يفضل العمل في الموقع." },
      { id: 18, level: "B1", german: "Der Vertrag war zwar vorbereitet, aber die Unterzeichnung verzögerte sich.", arabic: "صحيح أن العقد كان جاهزًا، ولكن التوقيع تأخر." },
      { id: 19, level: "B1", german: "Die Prüfung fiel zwar anspruchsvoll aus, aber die meisten bestanden sie.", arabic: "صحيح أن الامتحان جاء متطلبًا، ولكن الأغلبية اجتازته." },
      { id: 20, level: "B1", german: "Die Unterlagen sind zwar vollständig, aber die Genehmigung steht noch aus.", arabic: "صحيح أن المستندات مكتملة، ولكن الموافقة لا تزال معلقة." }
    ]
  }
];

export default function KonnektorenZwarAber() {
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

  // تمييز أداة الربط (zwar ... aber) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'zwar' || cleanWord === 'aber') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط zwar ... aber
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
              textDecoration: cleanWord === 'zwar' || cleanWord === 'aber' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (zwar ... aber) في اللغة الألمانية</h1>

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