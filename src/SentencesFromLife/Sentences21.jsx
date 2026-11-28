import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'idioms_and_proverbs',
    sentences: [
      { id: 1, german: "Ich verstehe nur Bahnhof.", arabic: "مش فاهم أي حاجة خالص." },
      { id: 2, german: "Alles für die Katz.", arabic: "كل ده راح هدر." },
      { id: 3, german: "Vom Regen in die Traufe.", arabic: "من سيئ إلى أسوأ." },
      { id: 4, german: "Den Nagel auf den Kopf treffen.", arabic: "يحط إيده على الجرح / يصيب كبد الحقيقة." },
      { id: 5, german: "Die Nase voll haben.", arabic: "يكون جاب آخره." },
      { id: 6, german: "Jemandem die Daumen drücken.", arabic: "يتمنى لشخص التوفيق." },
      { id: 7, german: "Ins kalte Wasser springen.", arabic: "يخوض تجربة جديدة من غير استعداد كامل." },
      { id: 8, german: "Aus einer Mücke einen Elefanten machen.", arabic: "يعمل من الحبة قبة." },
      { id: 9, german: "Zwei Fliegen mit einer Klappe schlagen.", arabic: "يضرب عصفورين بحجر واحد." },
      { id: 10, german: "Tomaten auf den Augen haben.", arabic: "مش واخد باله من حاجة واضحة قدامه." },
      { id: 11, german: "Um den heißen Brei herumreden.", arabic: "يلف ويدور بدل ما يدخل في الموضوع." },
      { id: 12, german: "Die Katze aus dem Sack lassen.", arabic: "يكشف السر." },
      { id: 13, german: "Den Kopf in den Sand stecken.", arabic: "يهرب من مواجهة المشكلة." },
      { id: 14, german: "Über seinen Schatten springen.", arabic: "يتغلب على تردده أو طبعه." },
      { id: 15, german: "Auf Wolke sieben sein.", arabic: "يكون في قمة السعادة." },
      { id: 16, german: "Auf dem Schlauch stehen.", arabic: "يكون مش فاهم أو مش مستوعب." },
      { id: 17, german: "Einen Stein im Brett haben.", arabic: "يكون له مكانة أو حظوة عند شخص." },
      { id: 18, german: "Das ist nicht mein Bier.", arabic: "ده مش شأني." },
      { id: 19, german: "Das ist Schnee von gestern.", arabic: "ده موضوع قديم وانتهى." },
      { id: 20, german: "Das ist mir Wurst.", arabic: "مش فارقة معايا." },
      { id: 21, german: "Das ist Jacke wie Hose.", arabic: "الاتنين زي بعض ومش فارقة." },
      { id: 22, german: "Das ist gang und gäbe.", arabic: "ده شائع ومتعارف عليه." },
      { id: 23, german: "Alles hat seinen Preis.", arabic: "كل حاجة ليها تمن." },
      { id: 24, german: "Aller Anfang ist schwer.", arabic: "كل بداية صعبة." },
      { id: 25, german: "Besser spät als nie.", arabic: "أن تأتي متأخرا خير من ألا تأتي أبدا." },
      { id: 26, german: "Geduld bringt Rosen.", arabic: "الصبر يجلب الخير." },
      { id: 27, german: "Probieren geht über Studieren.", arabic: "التجربة خير برهان." },
      { id: 28, german: "Das Auge isst mit.", arabic: "العين تأكل قبل الفم." },
      { id: 29, german: "Klopf auf Holz!", arabic: "دق على الخشب!" },
      { id: 30, german: "Gier frisst Hirn.", arabic: "الطمع يعمي العقل." },
      { id: 31, german: "Hopfen und Malz verloren.", arabic: "مفيش منه أمل / الحالة ميؤوس منها." },
      { id: 32, german: "Bei ihm ist Hopfen und Malz verloren.", arabic: "مفيش منه أمل." },
      { id: 33, german: "Hätte, hätte, Fahrradkette.", arabic: "يا ريت ويا ريت مش هتغير حاجة." },
      { id: 34, german: "Dein Wort in Gottes Ohr!", arabic: "من بقك لباب السما!" },
      { id: 35, german: "Am Arsch der Welt.", arabic: "في آخر الدنيا / مكان بعيد جدا (فظ)." },
      { id: 36, german: "Die Zeit heilt alle Wunden.", arabic: "الوقت كفيل بشفاء الجروح." },
      { id: 37, german: "Morgenstund hat Gold im Mund.", arabic: "البكور فيه بركة." },
      { id: 38, german: "Übung macht den Meister.", arabic: "الممارسة تصنع الإتقان." },
      { id: 39, german: "Was du heute kannst besorgen, das verschiebe nicht auf morgen.", arabic: "متأجلش لبكرة شغل تقدر تعمله النهارده." },
      { id: 40, german: "Wer zuletzt lacht, lacht am besten.", arabic: "من يضحك أخيرا يضحك كثيرا." },
      { id: 41, german: "Reden ist Silber, Schweigen ist Gold.", arabic: "الكلام من فضة والسكوت من ذهب." },
      { id: 42, german: "Ohne Fleiß kein Preis.", arabic: "من غير تعب مفيش نجاح." },
      { id: 43, german: "Kleine Geschenke erhalten die Freundschaft.", arabic: "الهدايا البسيطة بتحافظ على الصداقة." },
      { id: 44, german: "Wie man in den Wald hineinruft, so schallt es heraus.", arabic: "عامل الناس زي ما تحب يعاملوك." },
      { id: 45, german: "Man soll den Tag nicht vor dem Abend loben.", arabic: "متحكمش على النتيجة قبل ما تكتمل." },
      { id: 46, german: "Viele Köche verderben den Brei.", arabic: "كثرة الطباخين تفسد الطبخة." },
      { id: 47, german: "Lügen haben kurze Beine.", arabic: "الكذب عمره قصير." },
      { id: 48, german: "Wer nicht wagt, der nicht gewinnt.", arabic: "اللي ميخاطرش مش هيكسب." }
    ]
  }
];

export default function Sentences21() {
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
      <h1 className="page-title">التعبيرات الاصطلاحية والأمثال الألمانية (Idiomatische Ausdrücke und deutsche Sprichwörter)</h1>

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
