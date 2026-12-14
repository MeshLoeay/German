import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'trotzdem-sentences',
    title: 'جمل أداة الربط (trotzdem) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich bin müde, trotzdem lerne ich Deutsch.", arabic: "أنا متعب، ومع ذلك أتعلم الألمانية." },
      { id: 2, german: "Es regnet, trotzdem gehen wir spazieren.", arabic: "إنها تمطر، ومع ذلك نذهب للتنزه." },
      { id: 3, german: "Er ist krank, trotzdem arbeitet er.", arabic: "هو مريض، ومع ذلك يعمل." },
      { id: 4, german: "Sie hat wenig Zeit, trotzdem hilft sie mir.", arabic: "ليس لديها وقت كافٍ، ومع ذلك تساعدني." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Ich habe Hunger, trotzdem esse ich nichts.", arabic: "أنا جائع، ومع ذلك لا آكل شيئًا." },
      { id: 6, german: "Das Wetter ist kalt, trotzdem tragen wir keine Jacke.", arabic: "الطقس بارد، ومع ذلك لا نرتدي سترة." },
      { id: 7, german: "Er hat wenig Geld, trotzdem kauft er ein teures Buch.", arabic: "لديه مال قليل، ومع ذلك يشتري كتابًا غاليًا." },
      { id: 8, german: "Sie ist müde, trotzdem kocht sie das Abendessen.", arabic: "هي متعبة، ومع ذلك تطبخ العشاء." },
      { id: 9, german: "Wir sind spät dran, trotzdem trinken wir noch einen Kaffee.", arabic: "نحن متأخرون، ومع ذلك نشرب قهوة أخرى." },
      { id: 10, german: "Der Film ist lang, trotzdem schauen wir ihn zu Ende.", arabic: "الفيلم طويل، ومع ذلك نشاهده حتى النهاية." },
      { id: 11, german: "Ich habe Kopfschmerzen, trotzdem mache ich meine Hausaufgaben.", arabic: "لدي صداع، ومع ذلك أنجز واجباتي المنزلية." },
      { id: 12, german: "Es schneit, trotzdem fährt er mit dem Fahrrad.", arabic: "إنها تثلج، ومع ذلك يذهب بالدراجة الهوائية." },
      { id: 13, german: "Sie spricht wenig Deutsch, trotzdem versteht sie viel.", arabic: "هي تتحدث القليل من الألمانية، ومع ذلك تفهم كثيرًا." },
      { id: 14, german: "Wir haben keine Zeit, trotzdem besuchen wir unsere Freunde.", arabic: "ليس لدينا وقت، ومع ذلك نزور أصدقاءنا." },
      { id: 15, german: "Der Kaffee ist heiß, trotzdem trinkt er ihn schnell.", arabic: "القهوة ساخنة، ومع ذلك يشربها بسرعة." },
      { id: 16, german: "Ich bin noch nicht fertig, trotzdem gehe ich jetzt.", arabic: "لم أنتهِ بعد، ومع ذلك أذهب الآن." },
      { id: 17, german: "Sie mag keinen Fisch, trotzdem isst sie ein Stück.", arabic: "هي لا تحب السمك، ومع ذلك تأكل قطعة." },
      { id: 18, german: "Das Auto ist alt, trotzdem fährt es gut.", arabic: "السيارة قديمة، ومع ذلك تسير بشكل جيد." },
      { id: 19, german: "Er hat Durst, trotzdem trinkt er keinen Saft.", arabic: "هو عطشان، ومع ذلك لا يشرب عصيرًا." },
      { id: 20, german: "Wir wohnen weit weg, trotzdem kommen wir oft.", arabic: "نحن نسكن بعيدًا، ومع ذلك نأتي كثيرًا." },
      { id: 21, german: "Die Prüfung war schwer, trotzdem hat sie bestanden.", arabic: "كان الامتحان صعبًا، ومع ذلك نجحت." },
      { id: 22, german: "Ich habe morgen früh Arbeit, trotzdem bleibe ich lange wach.", arabic: "لدي عمل غدًا صباحًا، ومع ذلك أبقى مستيقظًا لوقت متأخر." },
      { id: 23, german: "Es ist schon dunkel, trotzdem gehen wir im Park spazieren.", arabic: "أصبح الجو مظلمًا بالفعل، ومع ذلك نذهب للتنزه في الحديقة." },
      { id: 24, german: "Er ist nicht hungrig, trotzdem isst er einen Apfel.", arabic: "هو ليس جائعًا، ومع ذلك يأكل تفاحة." },
      { id: 25, german: "Sie hat kein Auto, trotzdem fährt sie nie mit dem Bus.", arabic: "ليس لديها سيارة، ومع ذلك لا تركب الحافلة أبدًا." },
      { id: 26, german: "Das Zimmer ist klein, trotzdem fühlen wir uns wohl.", arabic: "الغرفة صغيرة، ومع ذلك نشعر بالراحة." },
      { id: 27, german: "Ich kenne ihn nicht gut, trotzdem helfe ich ihm.", arabic: "لا أعرفه جيدًا، ومع ذلك أساعده." },
      { id: 28, german: "Wir haben schon gegessen, trotzdem bestellen wir Nachtisch.", arabic: "لقد أكلنا بالفعل، ومع ذلك نطلب حلوى." },
      { id: 29, german: "Der Zug hat Verspätung, trotzdem bleiben wir ruhig.", arabic: "القطار متأخر، ومع ذلك نبقى هادئين." },
      { id: 30, german: "Er hat heute frei, trotzdem arbeitet er zu Hause.", arabic: "هو في إجازة اليوم، ومع ذلك يعمل في المنزل." },
      { id: 31, german: "Sie ist sehr beschäftigt, trotzdem ruft sie ihre Mutter an.", arabic: "هي مشغولة جدًا، ومع ذلك تتصل بوالدتها." },
      { id: 32, german: "Ich habe das Buch schon gelesen, trotzdem lese ich es noch einmal.", arabic: "لقد قرأت الكتاب بالفعل، ومع ذلك أقرأه مرة أخرى." },
      { id: 33, german: "Es regnet stark, trotzdem spielt das Kind draußen.", arabic: "إنها تمطر بغزارة، ومع ذلك يلعب الطفل في الخارج." },
      { id: 34, german: "Wir sind müde, trotzdem lernen wir noch zwanzig Minuten.", arabic: "نحن متعبون، ومع ذلك ندرس عشرين دقيقة أخرى." },
      { id: 35, german: "Das Handy ist teuer, trotzdem möchte er es kaufen.", arabic: "الهاتف غالٍ، ومع ذلك يريد شراءه." },
      { id: 36, german: "Sie hat Halsschmerzen, trotzdem singt sie im Chor.", arabic: "لديها التهاب في الحلق، ومع ذلك تغني في الجوقة." },
      { id: 37, german: "Ich verstehe das Wort nicht, trotzdem rate ich die Bedeutung.", arabic: "لا أفهم الكلمة، ومع ذلك أخمن معناها." },
      { id: 38, german: "Er mag keinen Sport, trotzdem geht er jeden Tag laufen.", arabic: "هو لا يحب الرياضة، ومع ذلك يذهب للجري كل يوم." },
      { id: 39, german: "Wir haben wenig Platz, trotzdem kaufen wir noch ein Regal.", arabic: "لدينا مساحة قليلة، ومع ذلك نشتري رفًا آخر." },
      { id: 40, german: "Die Straße ist nass, trotzdem gehen wir schnell.", arabic: "الشارع مبلل، ومع ذلك نمشي بسرعة." },
      { id: 41, german: "Sie hat keine Lust, trotzdem räumt sie die Küche auf.", arabic: "ليس لديها رغبة، ومع ذلك ترتب المطبخ." },
      { id: 42, german: "Ich bin heute nicht fit, trotzdem gehe ich zum Unterricht.", arabic: "لست في كامل لياقتي اليوم، ومع ذلك أذهب إلى الدرس." },
      { id: 43, german: "Er spricht sehr leise, trotzdem verstehen ihn alle.", arabic: "هو يتحدث بصوت منخفض جدًا، ومع ذلك يفهمه الجميع." },
      { id: 44, german: "Wir haben das Ticket vergessen, trotzdem fahren wir los.", arabic: "لقد نسينا التذكرة، ومع ذلك ننطلق." },
      { id: 45, german: "Das Essen ist scharf, trotzdem schmeckt es mir.", arabic: "الطعام حار، ومع ذلك يعجبني مذاقه." },
      { id: 46, german: "Sie wohnt allein, trotzdem kocht sie jeden Tag.", arabic: "هي تسكن بمفردها، ومع ذلك تطبخ كل يوم." },
      { id: 47, german: "Ich habe wenig Schlaf bekommen, trotzdem bin ich gut gelaunt.", arabic: "حصلت على قسط قليل من النوم، ومع ذلك أنا في مزاج جيد." },
      { id: 48, german: "Er hat keinen Regenschirm, trotzdem geht er ohne Jacke raus.", arabic: "ليس لديه مظلة، ومع ذلك يخرج بدون سترة." },
      { id: 49, german: "Wir kennen den Weg nicht genau, trotzdem finden wir das Hotel.", arabic: "لا نعرف الطريق بدقة، ومع ذلك نجد الفندق." },
      { id: 50, german: "Sie ist noch jung, trotzdem spricht sie sehr reif.", arabic: "هي لا تزال شابة، ومع ذلك تتحدث بنضج كبير." }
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
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة trotzdem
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