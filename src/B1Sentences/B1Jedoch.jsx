import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'jedoch-sentences',
    title: 'جمل أداة الربط (jedoch) - ولكن / ومع ذلك',
    sentences: [
      // 10 جمل مستوى A1
      { id: 1, level: "A1", german: "Das Wetter war schlecht. Jedoch blieben wir optimistisch.", arabic: "كان الطقس سيئًا، ومع ذلك بقينا متفائلين." },
      { id: 2, level: "A1", german: "Ich bin müde. Jedoch lerne ich heute noch.", arabic: "أنا متعب، ومع ذلك أذاكر اليوم أيضًا." },
      { id: 3, level: "A1", german: "Das Essen ist teuer. Jedoch schmeckt es sehr gut.", arabic: "الطعام غالٍ، ومع ذلك طعمه لذيذ جدًا." },
      { id: 4, level: "A1", german: "Er hat wenig Zeit. Jedoch hilft er seinen Freunden.", arabic: "لديه وقت قليل، ومع ذلك يساعد أصدقاءه." },
      { id: 5, level: "A1", german: "Die Wohnung ist klein. Jedoch gefällt sie uns gut.", arabic: "الشقة صغيرة، ومع ذلك تعجبنا كثيرًا." },
      { id: 6, level: "A1", german: "Es regnet draußen. Jedoch gehen wir spazieren.", arabic: "تمطر في الخارج، ومع ذلك نذهب للتنزه." },
      { id: 7, level: "A1", german: "Deutsch ist am Anfang schwer. Jedoch macht es Spaß.", arabic: "الألمانية صعبة في البداية، ومع ذلك هي ممتعة." },
      { id: 8, level: "A1", german: "Ich habe keinen Hunger. Jedoch esse ich ein Brot.", arabic: "لست جائعًا، ومع ذلك آكل خبزًا." },
      { id: 9, level: "A1", german: "Der Film ist lang. Jedoch ist er sehr spannend.", arabic: "الفيلم طويل، ومع ذلك هو مشوق جدًا." },
      { id: 10, level: "A1", german: "Sie ist noch jung. Jedoch arbeitet sie sehr fleißig.", arabic: "هي ما زالت صغيرة في السن، ومع ذلك تعمل بجد شديد." },

      // 10 جمل مستوى B1
      { id: 11, level: "B1", german: "Die Bewerbung enthielt viele Qualifikationen. Jedoch entschied sich das Unternehmen für eine andere Person.", arabic: "احتوى طلب التقديم على مؤهلات كثيرة، ومع ذلك اختارت الشركة شخصًا آخر." },
      { id: 12, level: "B1", german: "Wir hatten den Zeitplan sorgfältig erstellt. Jedoch kam es durch Lieferengpässe zu Verzögerungen.", arabic: "أعددنا الجدول الزمني بعناية، ومع ذلك حدثت تأخيرات بسبب نقص التوريد." },
      { id: 13, level: "B1", german: "Der Vorschlag klang zunächst überzeugend. Jedoch fehlten konkrete Nachweise für die Finanzierung.", arabic: "بدا الاقتراح مقنعًا في البداية، ومع ذلك افتقر إلى إثباتات واضحة للتمويل." },
      { id: 14, level: "B1", german: "Die Nachfrage nach dem Produkt stieg deutlich. Jedoch blieben die Margen aufgrund hoher Kosten gering.", arabic: "ارتفع الطلب على المنتج بشكل واضح، ومع ذلك بقيت الهوامش منخفضة بسبب التكاليف العالية." },
      { id: 15, level: "B1", german: "Die Bedingungen wurden mehrfach erläutert. Jedoch bestanden bei einigen Teilnehmern weiterhin Unklarheiten.", arabic: "تم توضيح الشروط عدة مرات، ومع ذلك استمرت بعض الغموض لدى المشاركين." },
      { id: 16, level: "B1", german: "Er hat die Prüfung knapp bestanden. Jedoch empfiehlt der Dozent eine Wiederholung der Grundlagen.", arabic: "اجتاز الامتحان بصعوبة، ومع ذلك يوصي المحاضر بإعادة مراجعة الأساسيات." },
      { id: 17, level: "B1", german: "Die neue Software spart im Alltag Zeit. Jedoch erfordert die Umstellung eine längere Einarbeitung.", arabic: "يوفر البرنامج الجديد الوقت في الحياة اليومية، ومع ذلك يتطلب التحول فترة تدريب أطول." },
      { id: 18, level: "B1", german: "Viele Kollegen bevorzugten den Online-Termin. Jedoch hielt die Leitung an einem Treffen vor Ort fest.", arabic: "فضل كثير من الزملاء الموعد الإلكتروني، ومع ذلك تمسكت الإدارة باجتماع حضوري." },
      { id: 19, level: "B1", german: "Die Maßnahme löst das kurzfristige Problem. Jedoch bietet sie keine dauerhafte Lösung.", arabic: "يحل الإجراء المشكلة قصيرة المدى، ومع ذلك لا يقدم حلًا دائمًا." },
      { id: 20, level: "B1", german: "Der Vertrag war bereits vorbereitet. Jedoch verzögerte sich die Unterzeichnung wegen offener Fragen.", arabic: "كان العقد جاهزًا بالفعل، ومع ذلك تأخر التوقيع بسبب أسئلة عالقة." }
    ]
  }
];

export default function KonnektorenJedoch() {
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

  // تمييز أداة الربط (jedoch) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'jedoch') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط jedoch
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
              textDecoration: cleanWord === 'jedoch' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (jedoch) في اللغة الألمانية</h1>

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