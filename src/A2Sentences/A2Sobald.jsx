import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'sobald-sentences',
    title: 'جمل أداة الربط (sobald) - بمجرد أن / حالما',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Sobald ich Zeit habe, rufe ich dich an.", arabic: "بمجرد أن أجد وقتًا، أتصل بك." },
      { id: 2, level: "A1", german: "Ich gehe schlafen, sobald ich müde bin.", arabic: "أذهب للنوم بمجرد أن أشعر بالتعب." },
      { id: 3, level: "A1", german: "Sobald der Unterricht beginnt, müssen alle ruhig sein.", arabic: "بمجرد أن يبدأ الدرس، يجب على الجميع الهدوء." },
      { id: 4, level: "A1", german: "Sobald er nach Hause kommt, isst er etwas.", arabic: "بمجرد أن يصل إلى المنزل، يأكل شيئًا." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Sobald es regnet, gehen wir ins Haus.", arabic: "بمجرد أن تمطر، ندخل إلى المنزل." },
      { id: 6, level: "A1", german: "Ich trinke Wasser, sobald ich Durst habe.", arabic: "أشرب ماءً بمجرد أن أشعر بالعطش." },
      { id: 7, level: "A1", german: "Sobald wir fertig sind, machen wir eine Pause.", arabic: "بمجرد أن ننتهي، نأخذ استراحة." },
      { id: 8, level: "A1", german: "Sie zieht die Jacke an, sobald es kalt wird.", arabic: "ترتدي السترة بمجرد أن يصبح الجو باردًا." },
      { id: 9, level: "A1", german: "Sobald ich aufwache, trinke ich einen Kaffee.", arabic: "بمجرد أن أستيقظ، أشرب قهوة." },
      { id: 10, level: "A1", german: "Wir fahren los, sobald der Bus kommt.", arabic: "ننطلق بمجرد أن تأتي الحافلة." },
      { id: 11, level: "A1", german: "Sobald er seine Arbeit beendet, ruft er an.", arabic: "بمجرد أن ينهي عمله، يتصل." },
      { id: 12, level: "A1", german: "Ich mache das Licht an, sobald es dunkel ist.", arabic: "أشغل الضوء بمجرد أن يحل الظلام." },
      { id: 13, level: "A1", german: "Sobald die Sonne scheint, gehen wir spazieren.", arabic: "بمجرد أن تشرق الشمس، نذهب للتنزه." },
      { id: 14, level: "A1", german: "Er liest das Buch, sobald er Zeit hat.", arabic: "يقرأ الكتاب بمجرد أن يكون لديه وقت." },
      { id: 15, level: "A1", german: "Sobald wir Hunger haben, kochen wir etwas.", arabic: "بمجرد أن نجوع، نطبخ شيئًا." },
      { id: 16, level: "A1", german: "Ich schreibe dir, sobald ich ankomme.", arabic: "أكتب لك بمجرد أن أصل." },
      { id: 17, level: "A1", german: "Sobald sie die Hausaufgaben macht, darf sie fernsehen.", arabic: "بمجرد أن تنجز الواجب المنزلي، يُسمح لها بمشاهدة التلفاز." },
      { id: 18, level: "A1", german: "Wir kaufen das Ticket, sobald wir am Bahnhof sind.", arabic: "نشتري التذكرة بمجرد أن نكون في المحطة." },
      { id: 19, level: "A1", german: "Sobald ich das Wort höre, wiederhole ich es.", arabic: "بمجرد أن أسمع الكلمة، أكررها." },
      { id: 20, level: "A1", german: "Er wäscht die Hände, sobald er nach Hause kommt.", arabic: "يغسل يديه بمجرد أن يعود إلى المنزل." },
      { id: 21, level: "A1", german: "Sobald es aufhört zu regnen, gehen wir raus.", arabic: "بمجرد أن تتوقف عن المطر، نخرج." },
      { id: 22, level: "A1", german: "Ich öffne das Fenster, sobald es warm ist.", arabic: "أفتح النافذة بمجرد أن يصبح الجو دافئًا." },
      { id: 23, level: "A1", german: "Sobald wir die Wörter lernen, machen wir Übungen.", arabic: "بمجرد أن نتعلم الكلمات، نقوم بتمارين." },
      { id: 24, level: "A1", german: "Sie geht ins Bett, sobald sie müde ist.", arabic: "تذهب إلى السرير بمجرد أن تشعر بالتعب." },
      { id: 25, level: "A1", german: "Sobald ich meinen Schlüssel finde, gehe ich los.", arabic: "بمجرد أن أجد مفتاحي، أنطلق." },
      { id: 26, level: "A1", german: "Wir setzen uns, sobald der Zug hält.", arabic: "نجلس بمجرد أن يتوقف القطار." },
      { id: 27, level: "A1", german: "Sobald er eine Frage hat, fragt er den Lehrer.", arabic: "بمجرد أن يكون لديه سؤال، يسأل المعلم." },
      { id: 28, level: "A1", german: "Ich schalte den Fernseher aus, sobald der Film zu Ende ist.", arabic: "أطفئ التلفاز بمجرد أن ينتهي الفيلم." },
      { id: 29, level: "A1", german: "Sobald die Gäste kommen, begrüßen wir sie.", arabic: "بمجرد أن يأتي الضيوف، نرحب بهم." },
      { id: 30, level: "A1", german: "Wir machen Sport, sobald wir frei haben.", arabic: "نمارس الرياضة بمجرد أن يكون لدينا وقت فراغ." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Sobald der Termin verschoben wird, informiere ich dich sofort.", arabic: "بمجرد أن يتم تأجيل الموعد، أبلغك فورًا." },
      { id: 32, level: "A2", german: "Ich unterschreibe den Vertrag, sobald ich ihn genau gelesen habe.", arabic: "أوقع العقد بمجرد أن أقرأه بدقة." },
      { id: 33, level: "A2", german: "Sobald die Verbindung wieder stabil ist, rufe ich dich an.", arabic: "بمجرد أن يعود الاتصال مستقرًا، أتصل بك." },
      { id: 34, level: "A2", german: "Wir entscheiden uns für die Wohnung, sobald die Miete geklärt ist.", arabic: "نقرر اختيار الشقة بمجرد أن يتم توضيح الإيجار." },
      { id: 35, level: "A2", german: "Sobald ich den Zug verpasse, nehme ich eine andere Verbindung.", arabic: "بمجرد أن يفوتني القطار، أختار وسيلة مواصلات أخرى." },
      { id: 36, level: "A2", german: "Er bereitet sich vor, sobald er den Termin vereinbart hat.", arabic: "يستعد بمجرد أن يتفق على الموعد." },
      { id: 37, level: "A2", german: "Sobald die Straße gesperrt ist, fahren wir eine andere Strecke.", arabic: "بمجرد أن يُغلق الشارع، نسلك طريقًا آخر." },
      { id: 38, level: "A2", german: "Sie beschwert sich, sobald das Essen kalt ankommt.", arabic: "تشتكي بمجرد أن يصل الطعام باردًا." },
      { id: 39, level: "A2", german: "Sobald ich genug Geld gespart habe, leiste ich mir das Gerät.", arabic: "بمجرد أن أوفر مالًا كافيًا، أتحمل تكلفة الجهاز." },
      { id: 40, level: "A2", german: "Wir beginnen mit der Übung, sobald die Regel erklärt wurde.", arabic: "نبدأ التمرين بمجرد أن يتم شرح القاعدة." },
      { id: 41, level: "A2", german: "Sobald er den Fehler bemerkt, entschuldigt er sich.", arabic: "بمجرد أن يلاحظ الخطأ، يعتذر." },
      { id: 42, level: "A2", german: "Ich empfehle dir das Buch, sobald ich es beendet habe.", arabic: "أنصحك بالكتاب بمجرد أن أنهيه." },
      { id: 43, level: "A2", german: "Sobald sie sich erkältet, nimmt sie heißen Tee.", arabic: "بمجرد أن تُصاب بنزلة برد، تتناول شايًا ساخنًا." },
      { id: 44, level: "A2", german: "Wir räumen das Zimmer auf, sobald wir wissen, dass Gäste kommen.", arabic: "نرتب الغرفة بمجرد أن نعرف أن الضيوف قادمون." },
      { id: 45, level: "A2", german: "Sobald der Akku leer ist, schließe ich das Ladegerät an.", arabic: "بمجرد أن تفرغ البطارية، أوصل الشاحن." },
      { id: 46, level: "A2", german: "Er meldet sich bei uns, sobald er eine Lösung gefunden hat.", arabic: "يتواصل معنا بمجرد أن يجد حلًا." },
      { id: 47, level: "A2", german: "Sobald ich die Unterlagen geprüft habe, schicke ich sie ab.", arabic: "بمجرد أن أفحص المستندات، أرسلها." },
      { id: 48, level: "A2", german: "Wir bedanken uns herzlich, sobald wir die Hilfe bekommen haben.", arabic: "نشكر بحرارة بمجرد أن نحصل على المساعدة." },
      { id: 49, level: "A2", german: "Sobald das Gespräch zu Ende ist, notiere ich die wichtigsten Punkte.", arabic: "بمجرد أن تنتهي المقابلة، أدوّن أهم النقاط." },
      { id: 50, level: "A2", german: "Sie ist sehr zufrieden, sobald die Aufgabe gut gelöst ist.", arabic: "هي راضية جدًا بمجرد أن تُحل المهمة بشكل جيد." }
    ]
  }
];

export default function KonnektorenSobald() {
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

  // تمييز أداة الربط (sobald) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'sobald') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط sobald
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
              textDecoration: cleanWord === 'sobald' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (sobald) في اللغة الألمانية</h1>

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
                      backgroundColor: item.level === 'A2' ? '#00bfff' : '#22c55e',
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