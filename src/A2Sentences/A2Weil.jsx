import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'weil-sentences',
    title: 'جمل أداة الربط (weil) - السبب والنتيجة',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich komme nicht, weil ich arbeiten muss.", arabic: "أنا لن آتي لأنني يجب أن أعمل." },
      { id: 2, german: "Er ist müde, weil er schlecht geschlafen hat.", arabic: "هو متعب لأنه نام بشكل سيئ." },
      { id: 3, german: "Weil es so heiß ist, gehen wir schwimmen.", arabic: "لأن الجو حار جدًا، نذهب للسباحة." },
      { id: 4, german: "Sie ruft an, weil sie eine Frage hat.", arabic: "هي تتصل لأن لديها سؤالًا." },
      { id: 5, german: "Ich trinke Tee, weil ich keinen Kaffee mag.", arabic: "أنا أشرب الشاي لأنني لا أحب القهوة." },
      { id: 6, german: "Wir sind spät, weil der Bus nicht kam.", arabic: "نحن متأخرون لأن الحافلة لم تأتِ." },
      { id: 7, german: "Er lernt viel, weil er bald eine Prüfung hat.", arabic: "هو يذاكر كثيرًا لأن لديه امتحانًا قريبًا." },
      { id: 8, german: "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", arabic: "أنا أتعلم الألمانية لأنني أود العمل في ألمانيا." },
      { id: 9, german: "Sie kommt später, weil sie noch einkaufen muss.", arabic: "هي ستأتي لاحقًا لأن عليها أن تتسوق بعد." },
      { id: 10, german: "Weil ich krank war, konnte ich nicht kommen.", arabic: "لأنني كنت مريضًا، لم أستطع أن آتي." },
      { id: 11, german: "Wir bleiben zu Hause, weil das Wetter schlecht ist.", arabic: "نحن نبقى في المنزل لأن الطقس سيئ." },
      { id: 12, german: "Er ist glücklich, weil er eine neue Stelle hat.", arabic: "هو سعيد لأن لديه وظيفة جديدة." },
      { id: 13, german: "Ich rufe dich an, weil ich eine Frage habe.", arabic: "أنا أتصل بك لأن لديّ سؤالًا." },
      { id: 14, german: "Sie hat das Kleid gekauft, weil es so schön war.", arabic: "هي اشترت الفستان لأنه كان جميلًا جدًا." },
      { id: 15, german: "Ich gehe früh schlafen, weil ich morgen früh aufstehen muss.", arabic: "أنا أذهب للنوم مبكرًا لأنني يجب أن أستيقظ مبكرًا غدًا." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط
      { id: 16, german: "Ich nehme einen Regenschirm, weil es regnet.", arabic: "أنا آخذ مظلة لأنها تمطر." },
      { id: 17, german: "Wir essen etwas, weil wir Hunger haben.", arabic: "نحن نأكل شيئًا لأننا جائعون." },
      { id: 18, german: "Er trinkt Wasser, weil er Durst hat.", arabic: "هو يشرب الماء لأنه عطشان." },
      { id: 19, german: "Ich bin froh, weil heute Freitag ist.", arabic: "أنا سعيد لأن اليوم هو الجمعة." },
      { id: 20, german: "Sie fährt mit dem Zug, weil ihr Auto kaputt ist.", arabic: "هي تسافر بالقطار لأن سيارتها معطلة." },
      { id: 21, german: "Weil ich keine Zeit habe, komme ich heute nicht.", arabic: "لأنني ليس لديّ وقت، لن آتي اليوم." },
      { id: 22, german: "Wir machen eine Pause, weil wir schon lange arbeiten.", arabic: "نحن نأخذ استراحة لأننا نعمل منذ وقت طويل." },
      { id: 23, german: "Er kauft das Buch, weil es sehr interessant ist.", arabic: "هو يشتري الكتاب لأنه ممتع جدًا." },
      { id: 24, german: "Ich gehe zu Fuß, weil das Büro nah ist.", arabic: "أنا أذهب سيرًا على الأقدام لأن المكتب قريب." },
      { id: 25, german: "Sie lacht, weil der Witz lustig ist.", arabic: "هي تضحك لأن النكتة مضحكة." },
      { id: 26, german: "Weil der Film lang ist, fangen wir früher an.", arabic: "لأن الفيلم طويل، سنبدأ مبكرًا." },
      { id: 27, german: "Ich wiederhole die Wörter, weil ich sie nicht vergessen möchte.", arabic: "أنا أراجع الكلمات لأنني لا أريد أن أنساها." },
      { id: 28, german: "Wir bleiben heute im Park, weil die Sonne scheint.", arabic: "نحن نبقى اليوم في الحديقة لأن الشمس ساطعة." },
      { id: 29, german: "Er spricht gut Deutsch, weil er viel übt.", arabic: "هو يتحدث الألمانية جيدًا لأنه يتدرب كثيرًا." },
      { id: 30, german: "Ich schließe das Fenster, weil es draußen kalt ist.", arabic: "أنا أغلق النافذة لأن الجو بارد في الخارج." },
      { id: 31, german: "Sie ist nervös, weil sie heute eine Prüfung macht.", arabic: "هي متوترة لأنها ستؤدي امتحانًا اليوم." },
      { id: 32, german: "Weil ich müde bin, gehe ich jetzt ins Bett.", arabic: "لأنني متعب، سأذهب إلى السرير الآن." },
      { id: 33, german: "Wir fahren in die Stadt, weil wir etwas kaufen müssen.", arabic: "نحن نذهب إلى المدينة لأننا يجب أن نشتري شيئًا." },
      { id: 34, german: "Er hilft mir gern, weil wir gute Freunde sind.", arabic: "هو يساعدني بكل سرور لأننا أصدقاء جيدون." },
      { id: 35, german: "Ich trinke keinen Kaffee, weil es schon spät ist.", arabic: "أنا لا أشرب قهوة لأن الوقت أصبح متأخرًا." },
      { id: 36, german: "Sie lernt Pflege, weil sie Menschen helfen möchte.", arabic: "هي تدرس التمريض لأنها تود مساعدة الناس." },
      { id: 37, german: "Weil der Zug Verspätung hat, warten wir am Bahnhof.", arabic: "لأن القطار متأخر، ننتظر في المحطة." },
      { id: 38, german: "Ich spare Geld, weil ich eine Reise machen möchte.", arabic: "أنا أوفر المال لأنني أود القيام برحلة." },
      { id: 39, german: "Wir kochen heute selbst, weil das Restaurant geschlossen ist.", arabic: "نحن نطبخ بأنفسنا اليوم لأن المطعم مغلق." },
      { id: 40, german: "Er trägt eine Jacke, weil es windig ist.", arabic: "هو يرتدي سترة لأن الجو عاصف." },
      { id: 41, german: "Ich schreibe mir Notizen, weil ich alles behalten will.", arabic: "أنا أكتب ملاحظات لأنني أريد أن أتذكر كل شيء." },
      { id: 42, german: "Sie geht früh nach Hause, weil sie morgen Dienst hat.", arabic: "هي تذهب للمنزل مبكرًا لأن لديها مناوبة غدًا." },
      { id: 43, german: "Weil das Zimmer klein ist, stellen wir nur einen Tisch hinein.", arabic: "لأن الغرفة صغيرة، نضع فيها طاولة واحدة فقط." },
      { id: 44, german: "Wir hören Musik, weil wir gute Laune haben.", arabic: "نحن نستمع للموسيقى لأن مزاجنا جيد." },
      { id: 45, german: "Er bestellt eine Pizza, weil er nicht kochen kann.", arabic: "هو يطلب بيتزا لأنه لا يستطيع الطبخ." },
      { id: 46, german: "Ich rufe den Arzt an, weil ich Kopfschmerzen habe.", arabic: "أنا أتصل بالطبيب لأن لديّ صداعًا." },
      { id: 47, german: "Sie freut sich, weil ihre Familie zu Besuch kommt.", arabic: "هي تفرح لأن عائلتها ستأتي للزيارة." },
      { id: 48, german: "Weil ich Deutsch verstehe, kann ich den Film schauen.", arabic: "لأنني أفهم الألمانية، أستطيع مشاهدة الفيلم." },
      { id: 49, german: "Wir nehmen den Bus, weil es zu weit zu Fuß ist.", arabic: "نحن نأخذ الحافلة لأن المسافة بعيدة جدًا سيرًا على الأقدام." },
      { id: 50, german: "Ich bin zufrieden, weil ich heute viel geschafft habe.", arabic: "أنا راضٍ لأنني أنجزت الكثير اليوم." }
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