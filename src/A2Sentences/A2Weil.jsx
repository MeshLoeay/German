import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'weil-sentences',
    title: 'جمل أداة الربط (weil) - السبب والنتيجة',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Ich komme nicht, weil ich arbeiten muss.", arabic: "أنا لن آتي لأنني يجب أن أعمل." },
      { id: 2, level: "A1", german: "Er ist müde, weil er schlecht geschlafen hat.", arabic: "هو متعب لأنه نام بشكل سيئ." },
      { id: 3, level: "A1", german: "Weil es so heiß ist, gehen wir schwimmen.", arabic: "لأن الجو حار جدًا، نذهب للسباحة." },
      { id: 4, level: "A1", german: "Sie ruft an, weil sie eine Frage hat.", arabic: "هي تتصل لأن لديها سؤالًا." },
      { id: 5, level: "A1", german: "Ich trinke Tee, weil ich keinen Kaffee mag.", arabic: "أنا أشرب الشاي لأنني لا أحب القهوة." },
      { id: 6, level: "A1", german: "Wir sind spät, weil der Bus nicht kam.", arabic: "نحن متأخرون لأن الحافلة لم تأتِ." },
      { id: 7, level: "A1", german: "Er lernt viel, weil er bald eine Prüfung hat.", arabic: "هو يذاكر كثيرًا لأن لديه امتحانًا قريبًا." },
      { id: 8, level: "A1", german: "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", arabic: "أنا أتعلم الألمانية لأنني أود العمل في ألمانيا." },
      { id: 9, level: "A1", german: "Sie kommt später, weil sie noch einkaufen muss.", arabic: "هي ستأتي لاحقًا لأن عليها أن تتسوق بعد." },
      { id: 10, level: "A1", german: "Weil ich krank war, konnte ich nicht kommen.", arabic: "لأنني كنت مريضًا، لم أستطع أن آتي." },
      { id: 11, level: "A1", german: "Wir bleiben zu Hause, weil das Wetter schlecht ist.", arabic: "نحن نبقى في المنزل لأن الطقس سيئ." },
      { id: 12, level: "A1", german: "Er ist glücklich, weil er eine neue Stelle hat.", arabic: "هو سعيد لأن لديه وظيفة جديدة." },
      { id: 13, level: "A1", german: "Ich rufe dich an, weil ich eine Frage habe.", arabic: "أنا أتصل بك لأن لديّ سؤالًا." },
      { id: 14, level: "A1", german: "Sie hat das Kleid gekauft, weil es so schön war.", arabic: "هي اشترت الفستان لأنه كان جميلًا جدًا." },
      { id: 15, level: "A1", german: "Ich gehe früh schlafen, weil ich morgen früh aufstehen muss.", arabic: "أنا أذهب للنوم مبكرًا لأنني يجب أن أستيقظ مبكرًا غدًا." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 16, level: "A1", german: "Ich nehme einen Regenschirm, weil es regnet.", arabic: "أنا آخذ مظلة لأنها تمطر." },
      { id: 17, level: "A1", german: "Wir essen etwas, weil wir Hunger haben.", arabic: "نحن نأكل شيئًا لأننا جائعون." },
      { id: 18, level: "A1", german: "Er trinkt Wasser, weil er Durst hat.", arabic: "هو يشرب الماء لأنه عطشان." },
      { id: 19, level: "A1", german: "Ich bin froh, weil heute Freitag ist.", arabic: "أنا سعيد لأن اليوم هو الجمعة." },
      { id: 20, level: "A1", german: "Sie fährt mit dem Zug, weil ihr Auto kaputt ist.", arabic: "هي تسافر بالقطار لأن سيارتها معطلة." },
      { id: 21, level: "A1", german: "Weil ich keine Zeit habe, komme ich heute nicht.", arabic: "لأنني ليس لديّ وقت، لن آتي اليوم." },
      { id: 22, level: "A1", german: "Wir machen eine Pause, weil wir schon lange arbeiten.", arabic: "نحن نأخذ استراحة لأننا نعمل منذ وقت طويل." },
      { id: 23, level: "A1", german: "Er kauft das Buch, weil es sehr interessant ist.", arabic: "هو يشتري الكتاب لأنه ممتع جدًا." },
      { id: 24, level: "A1", german: "Ich gehe zu Fuß, weil das Büro nah ist.", arabic: "أنا أذهب سيرًا على الأقدام لأن المكتب قريب." },
      { id: 25, level: "A1", german: "Sie lacht, weil der Witz lustig ist.", arabic: "هي تضحك لأن النكتة مضحكة." },
      { id: 26, level: "A1", german: "Weil der Film lang ist, fangen wir früher an.", arabic: "لأن الفيلم طويل، سنبدأ مبكرًا." },
      { id: 27, level: "A1", german: "Ich wiederhole die Wörter, weil ich sie nicht vergessen möchte.", arabic: "أنا أراجع الكلمات لأنني لا أريد أن أنساها." },
      { id: 28, level: "A1", german: "Wir bleiben heute im Park, weil die Sonne scheint.", arabic: "نحن نبقى اليوم في الحديقة لأن الشمس ساطعة." },
      { id: 29, level: "A1", german: "Er spricht gut Deutsch, weil er viel übt.", arabic: "هو يتحدث الألمانية جيدًا لأنه يتدرب كثيرًا." },
      { id: 30, level: "A1", german: "Ich schließe das Fenster, weil es draußen kalt ist.", arabic: "أنا أغلق النافذة لأن الجو بارد في الخارج." },
      { id: 31, level: "A1", german: "Sie ist nervös, weil sie heute eine Prüfung macht.", arabic: "هي متوترة لأنها ستؤدي امتحانًا اليوم." },
      { id: 32, level: "A1", german: "Weil ich müde bin, gehe ich jetzt ins Bett.", arabic: "لأنني متعب، سأذهب إلى السرير الآن." },
      { id: 33, level: "A1", german: "Wir fahren in die Stadt, weil wir etwas kaufen müssen.", arabic: "نحن نذهب إلى المدينة لأننا يجب أن نشتري شيئًا." },
      { id: 34, level: "A1", german: "Er hilft mir gern, weil wir gute Freunde sind.", arabic: "هو يساعدني بكل سرور لأننا أصدقاء جيدون." },
      { id: 35, level: "A1", german: "Ich trinke keinen Kaffee, weil es schon spät ist.", arabic: "أنا لا أشرب قهوة لأن الوقت أصبح متأخرًا." },
      { id: 36, level: "A1", german: "Sie lernt Pflege, weil sie Menschen helfen möchte.", arabic: "هي تدرس التمريض لأنها تود مساعدة الناس." },
      { id: 37, level: "A1", german: "Weil der Zug Verspätung hat, warten wir am Bahnhof.", arabic: "لأن القطار متأخر، ننتظر في المحطة." },
      { id: 38, level: "A1", german: "Ich spare Geld, weil ich eine Reise machen möchte.", arabic: "أنا أوفر المال لأنني أود القيام برحلة." },
      { id: 39, level: "A1", german: "Wir kochen heute selbst, weil das Restaurant geschlossen ist.", arabic: "نحن نطبخ بأنفسنا اليوم لأن المطعم مغلق." },
      { id: 40, level: "A1", german: "Er trägt eine Jacke, weil es windig ist.", arabic: "هو يرتدي سترة لأن الجو عاصف." },
      { id: 41, level: "A1", german: "Ich schreibe mir Notizen, weil ich alles behalten will.", arabic: "أنا أكتب ملاحظات لأنني أريد أن أتذكر كل شيء." },
      { id: 42, level: "A1", german: "Sie geht früh nach Hause, weil sie morgen Dienst hat.", arabic: "هي تذهب للمنزل مبكرًا لأن لديها مناوبة غدًا." },
      { id: 43, level: "A1", german: "Weil das Zimmer klein ist, stellen wir nur einen Tisch hinein.", arabic: "لأن الغرفة صغيرة، نضع فيها طاولة واحدة فقط." },
      { id: 44, level: "A1", german: "Wir hören Musik, weil wir gute Laune haben.", arabic: "نحن نستمع للموسيقى لأن مزاجنا جيد." },
      { id: 45, level: "A1", german: "Er bestellt eine Pizza, weil er nicht kochen kann.", arabic: "هو يطلب بيتزا لأنه لا يستطيع الطبخ." },
      { id: 46, level: "A1", german: "Ich rufe den Arzt an, weil ich Kopfschmerzen habe.", arabic: "أنا أتصل بالطبيب لأن لديّ صداعًا." },
      { id: 47, level: "A1", german: "Sie freut sich, weil ihre Familie zu Besuch kommt.", arabic: "هي تفرح لأن عائلتها ستأتي للزيارة." },
      { id: 48, level: "A1", german: "Weil ich Deutsch verstehe, kann ich den Film schauen.", arabic: "لأنني أفهم الألمانية، أستطيع مشاهدة الفيلم." },
      { id: 49, level: "A1", german: "Wir nehmen den Bus, weil es zu weit zu Fuß ist.", arabic: "نحن نأخذ الحافلة لأن المسافة بعيدة جدًا سيرًا على الأقدام." },
      { id: 50, level: "A1", german: "Ich bin zufrieden, weil ich heute viel geschafft habe.", arabic: "أنا راضٍ لأنني أنجزت الكثير اليوم." },

      // جمل إضافية بمفردات مستوى A2
      { id: 51, level: "A2", german: "Ich habe den Zug verpasst, weil ich zu spät aufgewacht bin.", arabic: "لقد فاتني القطار لأنني استيقظت متأخرًا." },
      { id: 52, level: "A2", german: "Weil wir einen Termin vereinbart haben, gehe ich pünktlich los.", arabic: "لأننا اتفقنا على موعد، أنطلق في الوقت المحدد." },
      { id: 53, level: "A2", german: "Sie bereitet sich gut vor, weil sie das Gespräch bestehen möchte.", arabic: "هي تستعد جيدًا لأنها تريد اجتياز المقابلة." },
      { id: 54, level: "A2", german: "Ich kann mir das teure Handy nicht leisten, weil ich sparen muss.", arabic: "لا أستطيع تحمل تكلفة الهاتف الغالي لأنني يجب أن أوفر." },
      { id: 55, level: "A2", german: "Weil der Termin verschoben wurde, habe ich heute Nachmittag frei.", arabic: "لأن الموعد تم تأجيله، لديّ وقت فراغ بعد الظهر اليوم." },
      { id: 56, level: "A2", german: "Er hat sich beschwert, weil das Essen kalt war.", arabic: "هو اشتكى لأن الطعام كان باردًا." },
      { id: 57, level: "A2", german: "Ich empfehle dir dieses Buch, weil es sehr hilfreich ist.", arabic: "أنصحك بهذا الكتاب لأنه مفيد جدًا." },
      { id: 58, level: "A2", german: "Weil ich die Regel nicht verstanden habe, frage ich den Lehrer.", arabic: "لأنني لم أفهم القاعدة، أسأل المعلم." },
      { id: 59, level: "A2", german: "Wir haben uns für den Zug entschieden, weil es schneller geht.", arabic: "لقد قررنا السفر بالقطار لأنه أسرع." },
      { id: 60, level: "A2", german: "Sie erklärt mir das Wort, weil ich es noch nicht kenne.", arabic: "هي تشرح لي الكلمة لأنني لا أعرفها بعد." },
      { id: 61, level: "A2", german: "Weil die Verbindung schlecht war, habe ich ihn kaum verstanden.", arabic: "لأن الاتصال كان سيئًا، بالكاد فهمته." },
      { id: 62, level: "A2", german: "Ich räume mein Zimmer auf, weil gleich Gäste kommen.", arabic: "أرتب غرفتي لأن الضيوف سيأتون بعد قليل." },
      { id: 63, level: "A2", german: "Er ist enttäuscht, weil das Konzert abgesagt wurde.", arabic: "هو محبط لأن الحفل تم إلغاؤه." },
      { id: 64, level: "A2", german: "Weil ich mich erkältet habe, bleibe ich heute im Bett.", arabic: "لأنني أُصبت بنزلة برد، أبقى في السرير اليوم." },
      { id: 65, level: "A2", german: "Wir suchen eine größere Wohnung, weil wir mehr Platz brauchen.", arabic: "نبحث عن شقة أكبر لأننا نحتاج مساحة أكبر." },
      { id: 66, level: "A2", german: "Sie hat sich bedankt, weil ich ihr geholfen habe.", arabic: "هي شكرتني لأنني ساعدتها." },
      { id: 67, level: "A2", german: "Weil die Straße gesperrt ist, fahren wir eine andere Strecke.", arabic: "لأن الشارع مغلق، نسلك طريقًا آخر." },
      { id: 68, level: "A2", german: "Ich lese den Vertrag genau, weil ich alles verstehen will.", arabic: "أقرأ العقد بدقة لأنني أريد أن أفهم كل شيء." },
      { id: 69, level: "A2", german: "Er hat den Schlüssel vergessen, weil er in Eile war.", arabic: "هو نسي المفتاح لأنه كان مستعجلًا." },
      { id: 70, level: "A2", german: "Weil wir gut zusammengearbeitet haben, sind wir fertig geworden.", arabic: "لأننا تعاونا معًا بشكل جيد، انتهينا من العمل." }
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