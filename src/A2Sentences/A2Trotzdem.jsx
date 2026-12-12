import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'trotzdem-sentences',
    title: 'جمل أداة الربط (trotzdem) - رغم ذلك',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Es regnet, trotzdem gehen wir spazieren.", arabic: "إنها تمطر، رغم ذلك نذهب للتنزه." },
      { id: 2, german: "Ich bin müde, trotzdem lerne ich weiter.", arabic: "أنا متعب، رغم ذلك أواصل المذاكرة." },
      { id: 3, german: "Das Wetter war schlecht. Trotzdem war der Urlaub schön.", arabic: "كان الطقس سيئًا. رغم ذلك كانت الإجازة جميلة." },
      { id: 4, german: "Er hat wenig Geld, trotzdem ist er glücklich.", arabic: "معه مال قليل، رغم ذلك هو سعيد." },
      { id: 5, german: "Der Film war lang, aber trotzdem spannend.", arabic: "كان الفيلم طويلًا، ولكن رغم ذلك كان مشوقًا." },
      { id: 6, german: "Sie war krank, trotzdem ging sie zur Arbeit.", arabic: "كانت مريضة، رغم ذلك ذهبت إلى العمل." },
      { id: 7, german: "Ich mag keinen Fisch, trotzdem probiere ich ihn.", arabic: "لا أحب السمك، رغم ذلك أجربه." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط
      { id: 8, german: "Es ist kalt, trotzdem trage ich keine Jacke.", arabic: "الجو بارد، رغم ذلك لا أرتدي سترة." },
      { id: 9, german: "Ich habe wenig Zeit, trotzdem helfe ich dir gern.", arabic: "لديّ وقت قليل، رغم ذلك أساعدك بكل سرور." },
      { id: 10, german: "Die Aufgabe ist schwer, trotzdem schaffe ich sie.", arabic: "المهمة صعبة، رغم ذلك أنجزها." },
      { id: 11, german: "Er hat Kopfschmerzen, trotzdem arbeitet er weiter.", arabic: "لديه صداع، رغم ذلك يواصل العمل." },
      { id: 12, german: "Das Essen ist teuer, trotzdem gehen wir oft dorthin.", arabic: "الطعام غالٍ، رغم ذلك نذهب إلى هناك كثيرًا." },
      { id: 13, german: "Ich bin spät aufgestanden, trotzdem bin ich pünktlich.", arabic: "استيقظت متأخرًا، رغم ذلك أنا في الموعد." },
      { id: 14, german: "Sie spricht noch nicht perfekt Deutsch, trotzdem versteht sie viel.", arabic: "هي لا تتحدث الألمانية بإتقان بعد، رغم ذلك تفهم كثيرًا." },
      { id: 15, german: "Der Zug hatte Verspätung, trotzdem sind wir gut angekommen.", arabic: "كان القطار متأخرًا، رغم ذلك وصلنا بشكل جيد." },
      { id: 16, german: "Ich habe keinen Hunger, trotzdem esse ich ein Brot.", arabic: "لست جائعًا، رغم ذلك آكل خبزًا." },
      { id: 17, german: "Das Zimmer ist klein, trotzdem gefällt es mir gut.", arabic: "الغرفة صغيرة، رغم ذلك تعجبني كثيرًا." },
      { id: 18, german: "Er mag keinen Kaffee, trotzdem trinkt er morgens einen.", arabic: "هو لا يحب القهوة، رغم ذلك يشرب واحدة في الصباح." },
      { id: 19, german: "Es schneit draußen, trotzdem fahren wir los.", arabic: "إنها تثلج في الخارج، رغم ذلك ننطلق." },
      { id: 20, german: "Ich habe heute viel Arbeit, trotzdem mache ich eine Pause.", arabic: "لديّ عمل كثير اليوم، رغم ذلك آخذ استراحة." },
      { id: 21, german: "Die Schuhe sind unbequem, trotzdem trägt sie sie.", arabic: "الحذاء غير مريح، رغم ذلك ترتديه." },
      { id: 22, german: "Wir haben wenig Schlaf bekommen, trotzdem sind wir fit.", arabic: "حصلنا على قليل من النوم، رغم ذلك نحن نشيطون." },
      { id: 23, german: "Der Weg ist weit, trotzdem gehen wir zu Fuß.", arabic: "الطريق بعيد، رغم ذلك نذهب سيرًا على الأقدام." },
      { id: 24, german: "Ich kenne das Wort nicht, trotzdem verstehe ich den Satz.", arabic: "لا أعرف الكلمة، رغم ذلك أفهم الجملة." },
      { id: 25, german: "Das Handy ist alt, trotzdem macht es gute Fotos.", arabic: "الهاتف قديم، رغم ذلك يلتقط صورًا جيدة." },
      { id: 26, german: "Sie hat Angst vor Prüfungen, trotzdem macht sie sie gut.", arabic: "هي تخاف من الامتحانات، رغم ذلك تؤديها بشكل جيد." },
      { id: 27, german: "Es ist schon spät, trotzdem rufe ich ihn noch an.", arabic: "الوقت متأخر بالفعل، رغم ذلك أتصل به الآن." },
      { id: 28, german: "Er hat keinen Regenschirm, trotzdem geht er raus.", arabic: "ليس لديه مظلة، رغم ذلك يخرج." },
      { id: 29, german: "Wir haben nicht viel geübt, trotzdem war der Test gut.", arabic: "لم نتدرب كثيرًا، رغم ذلك كان الاختبار جيدًا." },
      { id: 30, german: "Ich bin heute nicht gut drauf, trotzdem lächle ich.", arabic: "مزاجي ليس جيدًا اليوم، رغم ذلك أبتسم." },
      { id: 31, german: "Die Suppe ist ein bisschen salzig, trotzdem schmeckt sie.", arabic: "الشوربة مالحة قليلًا، رغم ذلك طعمها لذيذ." },
      { id: 32, german: "Er wohnt weit weg, trotzdem besucht er uns oft.", arabic: "هو يسكن بعيدًا، رغم ذلك يزورنا كثيرًا." },
      { id: 33, german: "Das Wetter ist windig, trotzdem gehen wir ans Meer.", arabic: "الطقس عاصف، رغم ذلك نذهب إلى البحر." },
      { id: 34, german: "Ich habe kein Auto, trotzdem komme ich schnell überall hin.", arabic: "ليس لديّ سيارة، رغم ذلك أصل بسرعة إلى كل مكان." },
      { id: 35, german: "Sie ist sehr müde, trotzdem kocht sie das Abendessen.", arabic: "هي متعبة جدًا، رغم ذلك تطبخ العشاء." },
      { id: 36, german: "Der Kurs ist anstrengend, trotzdem macht er mir Spaß.", arabic: "الكورس شاق، رغم ذلك هو ممتع بالنسبة لي." },
      { id: 37, german: "Wir haben wenig Zeit, trotzdem trinken wir noch einen Tee.", arabic: "لدينا وقت قليل، رغم ذلك نشرب شايًا أيضًا." },
      { id: 38, german: "Es ist dunkel draußen, trotzdem joggt er im Park.", arabic: "الظلام حلّ في الخارج، رغم ذلك يركض في الحديقة." },
      { id: 39, german: "Ich verstehe nicht alles, trotzdem spreche ich weiter.", arabic: "لا أفهم كل شيء، رغم ذلك أستمر في التحدث." },
      { id: 40, german: "Das Buch ist dick, trotzdem lese ich es in drei Tagen.", arabic: "الكتاب سميك، رغم ذلك أقرأه في ثلاثة أيام." },
      { id: 41, german: "Er hat wenig Erfahrung, trotzdem macht er seine Arbeit gut.", arabic: "لديه خبرة قليلة، رغم ذلك يؤدي عمله جيدًا." },
      { id: 42, german: "Heute ist Feiertag, trotzdem muss ich lernen.", arabic: "اليوم عطلة رسمية، رغم ذلك يجب أن أذاكر." },
      { id: 43, german: "Sie mag keinen Winter, trotzdem fährt sie in die Berge.", arabic: "هي لا تحب الشتاء، رغم ذلك تسافر إلى الجبال." },
      { id: 44, german: "Das Internet ist langsam, trotzdem lade ich die Datei herunter.", arabic: "الإنترنت بطيء، رغم ذلك أحمّل الملف." },
      { id: 45, german: "Ich habe keinen Durst, trotzdem trinke ich Wasser.", arabic: "لست عطشانًا، رغم ذلك أشرب ماءً." },
      { id: 46, german: "Die Wohnung ist laut, trotzdem kann ich gut schlafen.", arabic: "الشقة صاخبة، رغم ذلك أستطيع النوم جيدًا." },
      { id: 47, german: "Er hat wenig Freizeit, trotzdem treibt er Sport.", arabic: "لديه وقت فراغ قليل، رغم ذلك يمارس الرياضة." },
      { id: 48, german: "Es ist heiß im Zimmer, trotzdem schließen wir das Fenster.", arabic: "الجو حار في الغرفة، رغم ذلك نغلق النافذة." },
      { id: 49, german: "Wir haben nicht viel Geld, trotzdem helfen wir gern.", arabic: "ليس معنا مال كثير، رغم ذلك نساعد بكل سرور." },
      { id: 50, german: "Der Anfang ist schwer, trotzdem geben wir nicht auf.", arabic: "البداية صعبة، رغم ذلك لا نستسلم." }
    ]
  }
];

export default function KonnektorenTrotzdem() {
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

  // تمييز أداة الربط (trotzdem) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'trotzdem') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط trotzdem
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
              textDecoration: cleanWord === 'trotzdem' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (trotzdem) في اللغة الألمانية</h1>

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