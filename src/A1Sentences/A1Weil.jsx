import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'weil-sentences',
    title: 'جمل أداة الربط (weil) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich bleibe zu Hause, weil ich krank bin.", arabic: "أبقى في المنزل لأنني مريض." },
      { id: 2, german: "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", arabic: "أتعلم الألمانية لأنني أريد العمل في ألمانيا." },
      { id: 3, german: "Er ist müde, weil er viel arbeitet.", arabic: "هو متعب لأنه يعمل كثيرًا." },
      { id: 4, german: "Sie ist glücklich, weil sie eine gute Nachricht bekommen hat.", arabic: "هي سعيدة لأنها تلقت خبرًا جيدًا." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Ich trinke Wasser, weil ich Durst habe.", arabic: "أشرب الماء لأنني عطشان." },
      { id: 6, german: "Wir essen Pizza, weil wir Hunger haben.", arabic: "نحن نأكل البيتزا لأننا جائعون." },
      { id: 7, german: "Er geht schlafen, weil es spät ist.", arabic: "هو يذهب للنوم لأن الوقت متأخر." },
      { id: 8, german: "Sie lernt viel, weil sie morgen eine Prüfung hat.", arabic: "هي تدرس كثيرًا لأن لديها امتحانًا غدًا." },
      { id: 9, german: "Ich nehme eine Jacke, weil es kalt ist.", arabic: "آخذ سترة لأن الجو بارد." },
      { id: 10, german: "Wir fahren mit dem Bus, weil das Auto kaputt ist.", arabic: "نحن نذهب بالحافلة لأن السيارة معطلة." },
      { id: 11, german: "Er kauft das Buch, weil es interessant ist.", arabic: "هو يشتري الكتاب لأنه مثير للاهتمام." },
      { id: 12, german: "Ich gehe zum Arzt, weil ich Kopfschmerzen habe.", arabic: "أذهب إلى الطبيب لأن لدي صداعًا." },
      { id: 13, german: "Sie freut sich, weil ihre Freunde kommen.", arabic: "هي تفرح لأن أصدقاءها قادمون." },
      { id: 14, german: "Wir bleiben hier, weil das Wetter schön ist.", arabic: "نحن نبقى هنا لأن الطقس جميل." },
      { id: 15, german: "Ich trinke keinen Kaffee, weil ich ihn nicht mag.", arabic: "لا أشرب القهوة لأنني لا أحبها." },
      { id: 16, german: "Er spart Geld, weil er ein Auto kaufen möchte.", arabic: "هو يدخر المال لأنه يريد شراء سيارة." },
      { id: 17, german: "Sie trägt eine Sonnenbrille, weil die Sonne scheint.", arabic: "هي ترتدي نظارة شمسية لأن الشمس مشرقة." },
      { id: 18, german: "Ich lerne Englisch, weil ich oft reise.", arabic: "أتعلم الإنجليزية لأنني أسافر كثيرًا." },
      { id: 19, german: "Wir gehen ins Kino, weil der Film spannend ist.", arabic: "نحن نذهب إلى السينما لأن الفيلم مشوق." },
      { id: 20, german: "Er ist traurig, weil sein Hund krank ist.", arabic: "هو حزين لأن كلبه مريض." },
      { id: 21, german: "Ich öffne das Fenster, weil es im Zimmer warm ist.", arabic: "أفتح النافذة لأن الجو دافئ في الغرفة." },
      { id: 22, german: "Sie kocht heute nicht, weil sie keine Zeit hat.", arabic: "هي لا تطبخ اليوم لأنه ليس لديها وقت." },
      { id: 23, german: "Wir kaufen Obst, weil es gesund ist.", arabic: "نحن نشتري الفاكهة لأنها صحية." },
      { id: 24, german: "Er fährt nach Berlin, weil seine Familie dort wohnt.", arabic: "هو يسافر إلى برلين لأن عائلته تسكن هناك." },
      { id: 25, german: "Ich lese das Buch nicht, weil es langweilig ist.", arabic: "لا أقرأ الكتاب لأنه ممل." },
      { id: 26, german: "Sie macht Sport, weil sie fit bleiben möchte.", arabic: "هي تمارس الرياضة لأنها تريد أن تبقى رشيقة." },
      { id: 27, german: "Wir nehmen ein Taxi, weil wir spät dran sind.", arabic: "نحن نأخذ سيارة أجرة لأننا متأخرون." },
      { id: 28, german: "Er hilft mir, weil er ein guter Freund ist.", arabic: "هو يساعدني لأنه صديق جيد." },
      { id: 29, german: "Ich kaufe das Kleid nicht, weil es zu teuer ist.", arabic: "لا أشتري الفستان لأنه غالٍ جدًا." },
      { id: 30, german: "Sie schläft lange, weil heute Sonntag ist.", arabic: "هي تنام طويلاً لأن اليوم هو الأحد." },
      { id: 31, german: "Wir hören Musik, weil wir uns entspannen wollen.", arabic: "نحن نستمع إلى الموسيقى لأننا نريد الاسترخاء." },
      { id: 32, german: "Er trinkt Tee, weil er Halsschmerzen hat.", arabic: "هو يشرب الشاي لأن لديه التهابًا في الحلق." },
      { id: 33, german: "Ich putze die Wohnung, weil Gäste kommen.", arabic: "أنظف الشقة لأن هناك ضيوفًا قادمين." },
      { id: 34, german: "Sie lernt Vokabeln, weil sie gut sprechen möchte.", arabic: "هي تحفظ الكلمات لأنها تريد التحدث جيدًا." },
      { id: 35, german: "Wir gehen spazieren, weil wir frische Luft brauchen.", arabic: "نحن نذهب للتنزه لأننا نحتاج إلى هواء نقي." },
      { id: 36, german: "Er arbeitet am Wochenende, weil er viel zu tun hat.", arabic: "هو يعمل في عطلة نهاية الأسبوع لأن لديه الكثير ليفعله." },
      { id: 37, german: "Ich bin nervös, weil ich gleich einen Test schreibe.", arabic: "أنا متوتر لأنني سأؤدي اختبارًا بعد قليل." },
      { id: 38, german: "Sie zieht einen Pullover an, weil es friert.", arabic: "هي ترتدي كنزة لأن الجو قارس البرودة." },
      { id: 39, german: "Wir bestellen Essen, weil der Kühlschrank leer ist.", arabic: "نحن نطلب طعامًا لأن الثلاجة فارغة." },
      { id: 40, german: "Er lacht, weil der Witz lustig ist.", arabic: "هو يضحك لأن النكتة مضحكة." },
      { id: 41, german: "Ich gehe früh ins Bett, weil ich morgen früh aufstehe.", arabic: "أذهب إلى السرير مبكرًا لأنني سأستيقظ مبكرًا غدًا." },
      { id: 42, german: "Sie nimmt einen Regenschirm, weil es regnet.", arabic: "هي تأخذ مظلة لأنها تمطر." },
      { id: 43, german: "Wir fahren ans Meer, weil wir Urlaub haben.", arabic: "نحن نسافر إلى البحر لأن لدينا إجازة." },
      { id: 44, german: "Er kauft ein neues Handy, weil das alte kaputt ist.", arabic: "هو يشتري هاتفًا جديدًا لأن القديم معطل." },
      { id: 45, german: "Ich esse keinen Kuchen, weil ich Diät mache.", arabic: "لا آكل الكعك لأنني أتبع حمية غذائية." },
      { id: 46, german: "Sie wohnt in München, weil sie dort studiert.", arabic: "هي تسكن في ميونخ لأنها تدرس هناك." },
      { id: 47, german: "Wir sind leise, weil das Baby schläft.", arabic: "نحن هادئون لأن الطفل الرضيع نائم." },
      { id: 48, german: "Er kommt nicht mit, weil er arbeiten muss.", arabic: "هو لن يأتي معنا لأنه يجب أن يعمل." },
      { id: 49, german: "Ich mag den Sommer, weil die Tage lang sind.", arabic: "أحب الصيف لأن الأيام طويلة." },
      { id: 50, german: "Sie dankt ihm, weil er ihr geholfen hat.", arabic: "هي تشكره لأنه ساعدها." }
    ]
  }
];

export default function KonnektorenWeil() {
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

  // تمييز أداة الربط (weil) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'weil') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط weil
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
              textDecoration: cleanWord === 'weil' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (weil) في اللغة الألمانية</h1>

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