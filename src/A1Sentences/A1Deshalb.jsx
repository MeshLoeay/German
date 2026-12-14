import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'deshalb-sentences',
    title: 'جمل أداة الربط (deshalb) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich bin krank, deshalb bleibe ich zu Hause.", arabic: "أنا مريض، لذلك أبقى في المنزل." },
      { id: 2, german: "Es regnet, deshalb nehme ich einen Regenschirm.", arabic: "إنها تمطر، لذلك آخذ مظلة." },
      { id: 3, german: "Ich lerne viel, deshalb bekomme ich gute Noten.", arabic: "أدرس كثيرًا، لذلك أحصل على علامات جيدة." },
      { id: 4, german: "Er ist müde, deshalb geht er schlafen.", arabic: "هو متعب، لذلك يذهب للنوم." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Ich habe Hunger, deshalb esse ich ein Brot.", arabic: "أنا جائع، لذلك آكل خبزًا." },
      { id: 6, german: "Sie hat Durst, deshalb trinkt sie Wasser.", arabic: "هي عطشى، لذلك تشرب الماء." },
      { id: 7, german: "Das Wetter ist schön, deshalb gehen wir spazieren.", arabic: "الطقس جميل، لذلك نذهب للتنزه." },
      { id: 8, german: "Wir haben wenig Zeit, deshalb nehmen wir ein Taxi.", arabic: "لدينا وقت قليل، لذلك نأخذ سيارة أجرة." },
      { id: 9, german: "Der Film ist spannend, deshalb schauen wir ihn an.", arabic: "الفيلم مشوق، لذلك نشاهده." },
      { id: 10, german: "Ich möchte in Deutschland arbeiten, deshalb lerne ich Deutsch.", arabic: "أريد العمل في ألمانيا، لذلك أتعلم الألمانية." },
      { id: 11, german: "Es ist kalt, deshalb ziehe ich eine Jacke an.", arabic: "الجو بارد، لذلك أرتدي سترة." },
      { id: 12, german: "Er hat kein Auto, deshalb fährt er mit dem Fahrrad.", arabic: "ليس لديه سيارة، لذلك يذهب بالدراجة الهوائية." },
      { id: 13, german: "Sie hat Kopfschmerzen, deshalb geht sie ins Bett.", arabic: "لديها صداع، لذلك تذهب إلى السرير." },
      { id: 14, german: "Wir sind spät dran, deshalb beeilen wir uns.", arabic: "نحن متأخرون، لذلك نسرع." },
      { id: 15, german: "Ich habe morgen frei, deshalb schlafe ich lange.", arabic: "لدي إجازة غدًا، لذلك أنام طويلاً." },
      { id: 16, german: "Der Kaffee ist heiß, deshalb warte ich kurz.", arabic: "القهوة ساخنة، لذلك أنتظر قليلاً." },
      { id: 17, german: "Er hat keinen Hunger, deshalb isst er nichts.", arabic: "ليس لديه جوع، لذلك لا يأكل شيئًا." },
      { id: 18, german: "Sie mag Musik, deshalb hört sie oft Radio.", arabic: "هي تحب الموسيقى، لذلك تستمع إلى الراديو كثيرًا." },
      { id: 19, german: "Wir haben kein Brot mehr, deshalb gehen wir einkaufen.", arabic: "لم يعد لدينا خبز، لذلك نذهب للتسوق." },
      { id: 20, german: "Ich bin neu hier, deshalb kenne ich niemanden.", arabic: "أنا جديد هنا، لذلك لا أعرف أحدًا." },
      { id: 21, german: "Das Buch ist teuer, deshalb kaufe ich es nicht.", arabic: "الكتاب غالٍ، لذلك لا أشتريه." },
      { id: 22, german: "Er spricht gut Englisch, deshalb hilft er uns.", arabic: "هو يتحدث الإنجليزية جيدًا، لذلك يساعدنا." },
      { id: 23, german: "Sie ist heute glücklich, deshalb lächelt sie.", arabic: "هي سعيدة اليوم، لذلك تبتسم." },
      { id: 24, german: "Es ist schon spät, deshalb gehen wir jetzt nach Hause.", arabic: "الوقت متأخر بالفعل، لذلك نذهب الآن إلى المنزل." },
      { id: 25, german: "Ich habe viel Arbeit, deshalb bleibe ich im Büro.", arabic: "لدي عمل كثير، لذلك أبقى في المكتب." },
      { id: 26, german: "Die Wohnung ist klein, deshalb haben wir wenig Möbel.", arabic: "الشقة صغيرة، لذلك لدينا أثاث قليل." },
      { id: 27, german: "Er hat Halsschmerzen, deshalb trinkt er warmen Tee.", arabic: "لديه التهاب في الحلق، لذلك يشرب شايًا دافئًا." },
      { id: 28, german: "Sie hat morgen Geburtstag, deshalb backen wir einen Kuchen.", arabic: "عيد ميلادها غدًا، لذلك نخبز كعكة." },
      { id: 29, german: "Wir sind müde, deshalb machen wir eine Pause.", arabic: "نحن متعبون، لذلك نأخذ استراحة." },
      { id: 30, german: "Ich verstehe das Wort nicht, deshalb frage ich den Lehrer.", arabic: "لا أفهم الكلمة، لذلك أسأل المعلم." },
      { id: 31, german: "Das Handy ist kaputt, deshalb brauche ich ein neues.", arabic: "الهاتف معطل، لذلك أحتاج إلى هاتف جديد." },
      { id: 32, german: "Er fährt nach Berlin, deshalb packt er seinen Koffer.", arabic: "هو يسافر إلى برلين، لذلك يرتب حقيبته." },
      { id: 33, german: "Sie hat Zeit, deshalb besucht sie ihre Großeltern.", arabic: "لديها وقت، لذلك تزور جديها." },
      { id: 34, german: "Es ist sehr warm, deshalb öffnen wir das Fenster.", arabic: "الجو دافئ جدًا، لذلك نفتح النافذة." },
      { id: 35, german: "Ich habe kein Geld dabei, deshalb zahle ich mit Karte.", arabic: "ليس معي نقود، لذلك أدفع بالبطاقة." },
      { id: 36, german: "Wir wollen fit bleiben, deshalb machen wir Sport.", arabic: "نريد أن نبقى رشيقين، لذلك نمارس الرياضة." },
      { id: 37, german: "Der Zug hat Verspätung, deshalb warten wir am Bahnhof.", arabic: "القطار متأخر، لذلك ننتظر في المحطة." },
      { id: 38, german: "Er liebt Tiere, deshalb hat er zwei Katzen.", arabic: "هو يحب الحيوانات، لذلك لديه قطتان." },
      { id: 39, german: "Sie lernt fleißig, deshalb besteht sie die Prüfung.", arabic: "هي تدرس بجد، لذلك تنجح في الامتحان." },
      { id: 40, german: "Ich habe heute keine Lust, deshalb koche ich nicht.", arabic: "ليس لدي رغبة اليوم، لذلك لا أطبخ." },
      { id: 41, german: "Wir haben Urlaub, deshalb fahren wir ans Meer.", arabic: "لدينا إجازة، لذلك نسافر إلى البحر." },
      { id: 42, german: "Das Zimmer ist dunkel, deshalb mache ich das Licht an.", arabic: "الغرفة مظلمة، لذلك أشغل الضوء." },
      { id: 43, german: "Er ist hungrig, deshalb bestellt er eine Pizza.", arabic: "هو جائع، لذلك يطلب بيتزا." },
      { id: 44, german: "Sie wohnt weit weg, deshalb kommt sie selten.", arabic: "هي تسكن بعيدًا، لذلك تأتي نادرًا." },
      { id: 45, german: "Ich möchte gut schlafen, deshalb trinke ich abends keinen Kaffee.", arabic: "أريد أن أنام جيدًا، لذلك لا أشرب القهوة مساءً." },
      { id: 46, german: "Die Straße ist nass, deshalb fahren wir langsam.", arabic: "الشارع مبلل، لذلك نقود ببطء." },
      { id: 47, german: "Wir haben Gäste, deshalb räumen wir auf.", arabic: "لدينا ضيوف، لذلك نرتب المكان." },
      { id: 48, german: "Er vergisst oft Dinge, deshalb schreibt er Notizen.", arabic: "هو ينسى الأشياء كثيرًا، لذلك يكتب ملاحظات." },
      { id: 49, german: "Sie hat eine gute Idee, deshalb helfen wir ihr.", arabic: "لديها فكرة جيدة، لذلك نساعدها." },
      { id: 50, german: "Ich habe die Aufgabe gelöst, deshalb bin ich zufrieden.", arabic: "لقد حللت المهمة، لذلك أنا راضٍ." }
    ]
  }
];

export default function KonnektorenDeshalb() {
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

  // تمييز أداة الربط (deshalb) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'deshalb') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط deshalb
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
              textDecoration: cleanWord === 'deshalb' ? 'underline' : 'none',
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

      {/* عنوان الصفحة الرئيسي */}
      <h1 className="page-title">أدوات الربط: استخدام (deshalb) في اللغة الألمانية</h1>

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