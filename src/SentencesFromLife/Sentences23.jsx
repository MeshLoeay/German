import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'daily_life_shopping_services_and_housing',
    sentences: [
      { id: 1, german: "Was kostet das?", arabic: "ده بكام؟" },
      { id: 2, german: "Wie viel kostet das insgesamt?", arabic: "التكلفة الإجمالية كام؟" },
      { id: 3, german: "Das ist mir zu teuer.", arabic: "ده غالي علي." },
      { id: 4, german: "Gibt es das auch günstiger?", arabic: "هل فيه منه أرخص؟" },
      { id: 5, german: "Kann ich mit Karte bezahlen?", arabic: "ممكن أدفع بالكارت؟" },
      { id: 6, german: "Ich bezahle bar.", arabic: "هدفع كاش." },
      { id: 7, german: "Ich hätte gern ...", arabic: "أريد من فضلك..." },
      { id: 8, german: "Ich schaue mich nur um.", arabic: "أنا بتفرج بس." },
      { id: 9, german: "Haben Sie eine andere Größe?", arabic: "عندكم مقاس تاني؟" },
      { id: 10, german: "Kann ich das umtauschen?", arabic: "ممكن أستبدل ده؟" },
      { id: 11, german: "Ich möchte das zurückgeben.", arabic: "عايز أرجع ده." },
      { id: 12, german: "Das passt mir nicht.", arabic: "ده مش مناسب لي." },
      { id: 13, german: "Das steht dir gut.", arabic: "ده لايق عليك." },
      { id: 14, german: "Das gefällt mir.", arabic: "ده عاجبني." },
      { id: 15, german: "Das gefällt mir überhaupt nicht.", arabic: "ده مش عاجبني خالص." },
      { id: 16, german: "Ich brauche eine Einkaufstasche.", arabic: "محتاج شنطة مشتريات." },
      { id: 17, german: "Wo finde ich das?", arabic: "ألاقي ده فين؟" },
      { id: 18, german: "Ich suche nach einer bestimmten Sache.", arabic: "بدور على حاجة معينة." },
      { id: 19, german: "Ich habe meinen Ausweis verloren.", arabic: "ضيعت بطاقة هويتي." },
      { id: 20, german: "Ich wurde beklaut.", arabic: "اتسرقت." },
      { id: 21, german: "Ich wurde angegriffen.", arabic: "اتعرضت للاعتداء." },
      { id: 22, german: "Ich möchte einen Vorfall melden.", arabic: "عايز أبلغ عن واقعة." },
      { id: 23, german: "Ich möchte eine Anzeige erstatten.", arabic: "عايز أقدم بلاغ رسمي للشرطة." },
      { id: 24, german: "Könnten Sie das bitte überprüfen?", arabic: "ممكن حضرتك تتحقق من ده؟" },
      { id: 25, german: "Ich möchte den Schaden melden.", arabic: "عايز أبلغ عن الضرر." },
      { id: 26, german: "Wer ist für die Reparatur zuständig?", arabic: "مين المسؤول عن التصليح؟" },
      { id: 27, german: "Die Nebenkosten sind höher als erwartet.", arabic: "التكاليف الإضافية للسكن أعلى من المتوقع." },
      { id: 28, german: "Es ist zu eng.", arabic: "المكان ضيق جدا." },
      { id: 29, german: "Du kannst hier schlafen.", arabic: "ممكن تنام هنا." },
      { id: 30, german: "Komm rein!", arabic: "ادخل!" },
      { id: 31, german: "Hier ist dein Kaffee.", arabic: "أهو قهوتك." },
      { id: 32, german: "Ich möchte meine Haare schneiden lassen.", arabic: "عايز أقص شعري عند الحلاق." },
      { id: 33, german: "Ich hätte gern einen Fade im Bart.", arabic: "عايز تدريج في دقني." },
      { id: 34, german: "Mein Akku ist fast leer.", arabic: "بطارية موبايلي قربت تخلص." },
      { id: 35, german: "Mein Handy ist ausgegangen.", arabic: "موبايلي فصل." },
      { id: 36, german: "Ich muss mein Handy aufladen.", arabic: "لازم أشحن موبايلي." },
      { id: 37, german: "Ich habe keinen Empfang.", arabic: "مفيش شبكة عندي." },
      { id: 38, german: "Das Internet funktioniert nicht.", arabic: "الإنترنت مش شغال." },
      { id: 39, german: "Kannst du mir bitte helfen?", arabic: "ممكن تساعدني من فضلك؟" },
      { id: 40, german: "Wo ist die nächste Haltestelle?", arabic: "فين أقرب موقف؟" },
      { id: 41, german: "Wie komme ich dorthin?", arabic: "أروح هناك إزاي؟" },
      { id: 42, german: "Ich habe mich verlaufen.", arabic: "أنا تهت." },
      { id: 43, german: "Ich bin auf dem Weg.", arabic: "أنا في الطريق." },
      { id: 44, german: "Ich bin schon da.", arabic: "أنا وصلت بالفعل." },
      { id: 45, german: "Ich komme etwas später.", arabic: "هتأخر شوية." },
      { id: 46, german: "Ich habe mich verspätet.", arabic: "تأخرت." }
    ]
  }
];

export default function Sentences23() {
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
          width: 22px;
          height: 22px;
          border-radius: 50%;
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
      <h1 className="page-title">الحياة اليومية والتسوق والخدمات والسكن (Alltag, Einkaufen, Dienstleistungen und Wohnen)</h1>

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
