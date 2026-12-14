import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'sogar-selected-a1',
    title: 'جمل أداة الربط والتعبير (sogar - حتى) - المستوى A1',
    sentences: [
      { id: 1, german: "Alle Aufgaben sind schwer, sogar anfangen müssen wir noch.", arabic: "جميع المهام صعبة، حتى نبدأ." },
      { id: 2, german: "Der Tag war schön, sogar meine Frau hat gesprochen.", arabic: "كان اليوم جميلاً، حتى تحدثت زوجتي." },
      { id: 3, german: "Sie sieht Kampffilme, sogar schlägt sie ihren Mann.", arabic: "هي تشاهد أفلام القتال، حتى تضرب زوجها." },
      { id: 4, german: "Sie sieht Dramaserien, sogar weint sie dabei.", arabic: "هي تشاهد المسلسلات الدرامية، حتى تبكي أثناء ذلك." },
      { id: 5, german: "Sie macht gern Fotos, sogar vom Essen macht sie Fotos.", arabic: "هي تحب التصوير، حتى للطعام تلتقط صورًا." },
      { id: 6, german: "Sie arbeitet viel, sogar bittet sie niemanden um Geld.", arabic: "هي تعمل، حتى لا تطلب المال من أحد." },
      { id: 7, german: "Der Kuchen ist lecker, sogar ohne Zucker schmeckt er gut.", arabic: "الكعكة لذيذة، حتى بدون سكر مذاقها جيد." },
      { id: 8, german: "Er geht zur Arbeit, sogar am Samstag arbeitet er.", arabic: "هو يذهب إلى عمله، حتى يوم السبت يعمل." },
      { id: 9, german: "Ich lerne Deutsch, sogar am Wochenende übe ich ein bisschen.", arabic: "أتعلم الألمانية، حتى في عطلة نهاية الأسبوع أتدرب قليلاً." },
      { id: 10, german: "Wir haben die Prüfung bestanden, sogar heute feiern wir.", arabic: "لقد نجحنا في الامتحان، حتى نحتفل اليوم." },
      { id: 11, german: "Er arbeitet im Büro, sogar am Samstag geht er hin.", arabic: "هو يعمل في المكتب، حتى يوم السبت يذهب إلى هناك." },
      { id: 12, german: "Sie kocht gern, sogar ohne Rezept kocht sie.", arabic: "هي تحب الطبخ، حتى بدون وصفة تطبخ." },
      { id: 13, german: "Er lernt viele Sprachen, sogar Arabisch spricht er.", arabic: "هو يتعلم لغات كثيرة، حتى يتحدث العربية." },
      { id: 14, german: "Wir gehen gern raus, sogar bei Regen gehen wir spazieren.", arabic: "نحب الخروج، حتى في المطر نذهب للتنزه." },
      { id: 15, german: "Er repariert alles selbst, sogar die Waschmaschine repariert er.", arabic: "هو يصلح كل شيء بنفسه، حتى الغسالة يصلحها." },
      { id: 16, german: "Sie hat Angst vor Spinnen, sogar ein kleines Bild erschreckt sie.", arabic: "هي تخاف من العناكب، حتى صورة صغيرة تخيفها." },
      { id: 17, german: "Der Bus ist voll, sogar stehen kann man kaum.", arabic: "الحافلة مزدحمة، حتى الوقوف بالكاد يمكن." },
      { id: 18, german: "Wir haben wenig Platz, sogar noch ein Sofa kaufen wir.", arabic: "لدينا مساحة قليلة، حتى نشتري أريكة أخرى." },
      { id: 19, german: "Er hat keinen Urlaub, sogar an Feiertagen arbeitet er.", arabic: "ليس لديه إجازة، حتى في العطل الرسمية يعمل." },
      { id: 20, german: "Er spricht sehr leise, sogar am Telefon flüstert er.", arabic: "هو يتحدث بصوت منخفض جدًا، حتى في الهاتف يهمس." },
      { id: 21, german: "Sie mag Schokolade, sogar zum Frühstück isst sie Schokolade.", arabic: "هي تحب الشوكولاتة، حتى على الفطور تأكل شوكولاتة." },
      { id: 22, german: "Ich habe keine Zeit, sogar kurz telefoniere ich nicht.", arabic: "ليس لدي وقت، حتى مكالمة قصيرة لا أجريها." },
      { id: 23, german: "Ich mag keinen Fisch, sogar den Geruch mag ich nicht.", arabic: "لا أحب السمك، حتى رائحته لا أحبها." },
      { id: 24, german: "Der Film ist lustig, sogar laut lacht mein Bruder.", arabic: "الفيلم مضحك، حتى يضحك أخي بصوت عالٍ." },
      { id: 25, german: "Ich habe gut geschlafen, sogar ohne Wecker wache ich auf.", arabic: "نمت جيدًا، حتى بدون منبه أستيقظ." },
      { id: 26, german: "Er ist neu hier, sogar meinen Namen kennt er schon.", arabic: "هو جديد هنا، حتى يعرف اسمي الآن." },
      { id: 27, german: "Ich wohne allein, sogar kochen kann ich.", arabic: "أسكن بمفردي، حتى أستطيع الطبخ." },
      { id: 28, german: "Er lernt Deutsch, sogar Bücher auf Deutsch liest er.", arabic: "هو يتعلم الألمانية، حتى يقرأ كتبًا بالألمانية." },
      { id: 29, german: "Er mag Musik, sogar Gitarre spielt er gern.", arabic: "هو يحب الموسيقى، حتى يعزف الجيتار بسرور." },
      { id: 30, german: "Sie trainiert gern, sogar am Abend macht sie Sport.", arabic: "هي تحب التدريب، حتى في المساء تمارس الرياضة." },
      { id: 31, german: "Er ist hilfsbereit, sogar den Nachbarn hilft er.", arabic: "هو متعاون، حتى يساعد الجيران." },
      { id: 32, german: "Er hat großen Hunger, sogar kaltes Essen isst er.", arabic: "هو جائع جدًا، حتى يأكل طعامًا باردًا." }
    ]
  }
];

export default function KonnektorenSogarSelected() {
  const [searchTerm, setSearchTerm] = useState('');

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

  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'sogar') {
        wordColor = '#f59e0b';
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
              textDecoration: cleanWord === 'sogar' ? 'underline' : 'none',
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

      <h1 className="page-title">أدوات الربط: استخدام (sogar - حتى) في اللغة الألمانية</h1>

      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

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