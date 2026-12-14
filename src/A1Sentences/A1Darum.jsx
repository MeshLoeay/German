import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'darum-sentences',
    title: 'جمل أداة الربط (darum) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich bin müde, darum gehe ich schlafen.", arabic: "أنا متعب، لذلك أذهب للنوم." },
      { id: 2, german: "Er hat Hunger, darum isst er etwas.", arabic: "هو جائع، لذلك يأكل شيئًا." },
      { id: 3, german: "Das Wetter ist schön, darum gehen wir spazieren.", arabic: "الطقس جميل، لذلك نذهب للتنزه." },
      { id: 4, german: "Ich habe morgen eine Prüfung, darum lerne ich heute.", arabic: "لدي امتحان غدًا، لذلك أدرس اليوم." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Es regnet stark, darum nehme ich einen Regenschirm.", arabic: "إنها تمطر بغزارة، لذلك آخذ مظلة." },
      { id: 6, german: "Ich habe Durst, darum trinke ich Wasser.", arabic: "أنا عطشان، لذلك أشرب الماء." },
      { id: 7, german: "Das Auto ist kaputt, darum fahre ich mit dem Bus.", arabic: "السيارة معطلة، لذلك أذهب بالحافلة." },
      { id: 8, german: "Sie hat kein Geld, darum kauft sie nichts.", arabic: "ليس لديها مال، لذلك لا تشتري شيئًا." },
      { id: 9, german: "Wir sind spät dran, darum nehmen wir ein Taxi.", arabic: "نحن متأخرون، لذلك نأخذ سيارة أجرة." },
      { id: 10, german: "Er möchte in Deutschland arbeiten, darum lernt er Deutsch.", arabic: "هو يريد العمل في ألمانيا، لذلك يتعلم الألمانية." },
      { id: 11, german: "Es ist kalt, darum ziehe ich eine Jacke an.", arabic: "الجو بارد، لذلك أرتدي سترة." },
      { id: 12, german: "Ich habe wenig Zeit, darum beeile ich mich.", arabic: "لدي وقت قليل، لذلك أسرع." },
      { id: 13, german: "Sie hat Kopfschmerzen, darum geht sie ins Bett.", arabic: "لديها صداع، لذلك تذهب إلى السرير." },
      { id: 14, german: "Wir haben Hunger, darum bestellen wir Pizza.", arabic: "نحن جائعون، لذلك نطلب بيتزا." },
      { id: 15, german: "Ich habe morgen frei, darum schlafe ich lange.", arabic: "لدي إجازة غدًا، لذلك أنام طويلاً." },
      { id: 16, german: "Der Kaffee ist heiß, darum warte ich ein bisschen.", arabic: "القهوة ساخنة، لذلك أنتظر قليلاً." },
      { id: 17, german: "Er hat keinen Hunger, darum isst er nichts.", arabic: "ليس لديه جوع، لذلك لا يأكل شيئًا." },
      { id: 18, german: "Sie mag Musik, darum hört sie oft Lieder.", arabic: "هي تحب الموسيقى، لذلك تستمع إلى الأغاني كثيرًا." },
      { id: 19, german: "Wir brauchen Brot, darum gehen wir in den Supermarkt.", arabic: "نحن نحتاج إلى خبز، لذلك نذهب إلى السوبر ماركت." },
      { id: 20, german: "Ich bin neu in der Stadt, darum frage ich nach dem Weg.", arabic: "أنا جديد في المدينة، لذلك أسأل عن الطريق." },
      { id: 21, german: "Das Buch ist zu teuer, darum kaufe ich es nicht.", arabic: "الكتاب غالٍ جدًا، لذلك لا أشتريه." },
      { id: 22, german: "Er spricht gut Englisch, darum hilft er den Touristen.", arabic: "هو يتحدث الإنجليزية جيدًا، لذلك يساعد السياح." },
      { id: 23, german: "Sie hat gute Laune, darum lacht sie viel.", arabic: "هي في مزاج جيد، لذلك تضحك كثيرًا." },
      { id: 24, german: "Es ist schon spät, darum fahren wir nach Hause.", arabic: "الوقت متأخر بالفعل، لذلك نعود إلى المنزل." },
      { id: 25, german: "Ich habe viel Arbeit, darum bleibe ich heute länger.", arabic: "لدي عمل كثير، لذلك أبقى اليوم لفترة أطول." },
      { id: 26, german: "Das Zimmer ist klein, darum steht hier nur ein Bett.", arabic: "الغرفة صغيرة، لذلك يوجد هنا سرير واحد فقط." },
      { id: 27, german: "Er hat Halsschmerzen, darum trinkt er heißen Tee.", arabic: "لديه التهاب في الحلق، لذلك يشرب شايًا ساخنًا." },
      { id: 28, german: "Sie hat heute Geburtstag, darum kaufen wir ein Geschenk.", arabic: "عيد ميلادها اليوم، لذلك نشتري هدية." },
      { id: 29, german: "Wir sind müde, darum machen wir jetzt eine Pause.", arabic: "نحن متعبون، لذلك نأخذ استراحة الآن." },
      { id: 30, german: "Ich verstehe die Aufgabe nicht, darum bitte ich um Hilfe.", arabic: "لا أفهم المهمة، لذلك أطلب المساعدة." },
      { id: 31, german: "Mein Handy ist kaputt, darum rufe ich mit dem Festnetz an.", arabic: "هاتفي معطل، لذلك أتصل بالهاتف الأرضي." },
      { id: 32, german: "Er fährt in den Urlaub, darum packt er seinen Koffer.", arabic: "هو يسافر في إجازة، لذلك يرتب حقيبته." },
      { id: 33, german: "Sie hat heute Zeit, darum besucht sie ihre Schwester.", arabic: "لديها وقت اليوم، لذلك تزور أختها." },
      { id: 34, german: "Es ist sehr warm, darum öffnen wir die Fenster.", arabic: "الجو دافئ جدًا، لذلك نفتح النوافذ." },
      { id: 35, german: "Ich habe kein Bargeld, darum bezahle ich mit Karte.", arabic: "ليس معي نقود ورقية، لذلك أدفع بالبطاقة." },
      { id: 36, german: "Wir wollen gesund bleiben, darum essen wir Obst und Gemüse.", arabic: "نريد أن نبقى بصحة جيدة، لذلك نأكل الفاكهة والخضروات." },
      { id: 37, german: "Der Zug kommt später, darum trinken wir noch einen Kaffee.", arabic: "القطار سيصل متأخرًا، لذلك نشرب قهوة أخرى." },
      { id: 38, german: "Er mag Hunde, darum geht er oft im Park spazieren.", arabic: "هو يحب الكلاب، لذلك يتنزه في الحديقة كثيرًا." },
      { id: 39, german: "Sie lernt jeden Tag, darum macht sie schnelle Fortschritte.", arabic: "هي تدرس كل يوم، لذلك تحقق تقدمًا سريعًا." },
      { id: 40, german: "Ich bin heute nicht hungrig, darum frühstücke ich nicht.", arabic: "لست جائعًا اليوم، لذلك لا أتناول الفطور." },
      { id: 41, german: "Wir haben Sommerferien, darum fahren wir an den Strand.", arabic: "لدينا عطلة صيفية، لذلك نذهب إلى الشاطئ." },
      { id: 42, german: "Es ist dunkel, darum mache ich die Lampe an.", arabic: "الجو مظلم، لذلك أشغل المصباح." },
      { id: 43, german: "Er hat großen Durst, darum trinkt er eine Flasche Wasser.", arabic: "هو عطشان جدًا، لذلك يشرب زجاجة ماء." },
      { id: 44, german: "Sie wohnt in München, darum spricht sie ein bisschen Bayrisch.", arabic: "هي تسكن في ميونخ، لذلك تتحدث البافارية قليلاً." },
      { id: 45, german: "Ich muss früh aufstehen, darum gehe ich zeitig ins Bett.", arabic: "يجب أن أستيقظ مبكرًا، لذلك أذهب إلى السرير مبكرًا." },
      { id: 46, german: "Die Straße ist glatt, darum gehen wir vorsichtig.", arabic: "الطريق زلق، لذلك نمشي بحذر." },
      { id: 47, german: "Wir bekommen Besuch, darum kochen wir viel Essen.", arabic: "سيأتينا ضيوف، لذلك نطبخ طعامًا كثيرًا." },
      { id: 48, german: "Er hat oft Termine, darum benutzt er einen Kalender.", arabic: "لديه مواعيد كثيرًا، لذلك يستخدم تقويمًا." },
      { id: 49, german: "Sie hat die Prüfung bestanden, darum feiern wir heute.", arabic: "هي نجحت في الامتحان، لذلك نحتفل اليوم." },
      { id: 50, german: "Ich bin fertig mit der Arbeit, darum entspanne ich mich jetzt.", arabic: "لقد انتهيت من العمل، لذلك أسترخي الآن." }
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