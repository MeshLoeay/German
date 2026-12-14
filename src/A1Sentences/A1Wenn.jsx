import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'wenn-sentences',
    title: 'جمل أداة الربط (wenn) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Wenn ich Zeit habe, lerne ich Deutsch.", arabic: "عندما يكون لدي وقت، أتعلم الألمانية." },
      { id: 2, german: "Wenn es regnet, bleibe ich zu Hause.", arabic: "إذا أمطرت، أبقى في المنزل." },
      { id: 3, german: "Wenn ich müde bin, schlafe ich.", arabic: "عندما أكون متعبًا، أنام." },
      { id: 4, german: "Wenn du möchtest, helfe ich dir.", arabic: "إذا أردت، أساعدك." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Wenn die Sonne scheint, gehen wir spazieren.", arabic: "عندما تشرق الشمس، نذهب للتنزه." },
      { id: 6, german: "Ich trinke Kaffee, wenn ich morgens aufstehe.", arabic: "أشرب القهوة عندما أستيقظ في الصباح." },
      { id: 7, german: "Wenn du Hunger hast, kannst du etwas essen.", arabic: "إذا كنت جائعًا، يمكنك أن تأكل شيئًا." },
      { id: 8, german: "Wir freuen uns, wenn du uns besuchst.", arabic: "نحن نفرح عندما تزورنا." },
      { id: 9, german: "Wenn er krank ist, geht er zum Arzt.", arabic: "عندما يكون مريضًا، يذهب إلى الطبيب." },
      { id: 10, german: "Wenn ich Urlaub habe, fahre ich ans Meer.", arabic: "عندما يكون لدي إجازة، أسافر إلى البحر." },
      { id: 11, german: "Wenn es kalt ist, ziehe ich eine Jacke an.", arabic: "عندما يكون الجو باردًا، أرتدي سترة." },
      { id: 12, german: "Du kannst fernsehen, wenn du deine Hausaufgaben machst.", arabic: "يمكنك مشاهدة التلفاز عندما تنجز واجباتك المنزلية." },
      { id: 13, german: "Wenn wir in Berlin sind, besuchen wir das Museum.", arabic: "عندما نكون في برلين، نزور المتحف." },
      { id: 14, german: "Wenn ich Durst habe, trinke ich ein Glas Wasser.", arabic: "عندما أكون عطشانًا، أشرب كوبًا من الماء." },
      { id: 15, german: "Sie hört Musik, wenn sie mit dem Zug fährt.", arabic: "هي تستمع إلى الموسيقى عندما تسافر بالقطار." },
      { id: 16, german: "Wenn du Fragen hast, kannst du mich anrufen.", arabic: "إذا كانت لديك أسئلة، يمكنك الاتصال بي." },
      { id: 17, german: "Wenn heute Sonntag ist, schlafe ich lange.", arabic: "عندما يكون اليوم هو الأحد، أنام طويلاً." },
      { id: 18, german: "Er ist glücklich, wenn er Fußball spielt.", arabic: "هو يكون سعيدًا عندما يلعب كرة القدم." },
      { id: 19, german: "Wenn das Essen fertig ist, essen wir zusammen.", arabic: "عندما يصبح الطعام جاهزًا، نأكل معًا." },
      { id: 20, german: "Ich nehme ein Taxi, wenn ich spät dran bin.", arabic: "آخذ سيارة أجرة عندما أكون متأخرًا." },
      { id: 21, german: "Wenn du viel übst, sprichst du bald gut Deutsch.", arabic: "إذا تدربت كثيرًا، فستتحدث الألمانية جيدًا قريبًا." },
      { id: 22, german: "Wenn es schneit, bauen die Kinder einen Schneemann.", arabic: "عندما تتساقط الثلوج، يبني الأطفال رجل ثلج." },
      { id: 23, german: "Wir gehen ins Kino, wenn ein guter Film läuft.", arabic: "نذهب إلى السينما عندما يُعرض فيلم جيد." },
      { id: 24, german: "Wenn ich Kopfschmerzen habe, nehme ich eine Tablette.", arabic: "عندما يكون لدي صداع، أتناول قرص دواء." },
      { id: 25, german: "Sie kauft das Kleid, wenn es nicht zu teuer ist.", arabic: "هي تشتري الفستان إذا لم يكن غاليًا جدًا." },
      { id: 26, german: "Wenn mein Bruder kommt, kochen wir Pizza.", arabic: "عندما يأتي أخي، نطبخ البيتزا." },
      { id: 27, german: "Ich bin traurig, wenn das Wetter schlecht ist.", arabic: "أكون حزينًا عندما يكون الطقس سيئًا." },
      { id: 28, german: "Wenn du nach Hause gehst, kauf bitte Brot.", arabic: "عندما تذهب إلى المنزل، اشترِ خبزًا من فضلك." },
      { id: 29, german: "Wenn er frei hat, trifft er seine Freunde.", arabic: "عندما يكون في إجازة، يلتقي بأصدقائه." },
      { id: 30, german: "Wir öffnen das Fenster, wenn es im Zimmer warm ist.", arabic: "نفتح النافذة عندما يكون الجو دافئًا في الغرفة." },
      { id: 31, german: "Wenn ich das Buch lese, brauche ich meine Brille.", arabic: "عندما أقرأ الكتاب، أحتاج إلى نظارتي." },
      { id: 32, german: "Wenn sie Geburtstag hat, machen wir eine Party.", arabic: "عندما يحين عيد ميلادها، نقيم حفلة." },
      { id: 33, german: "Du wirst fit, wenn du oft Sport machst.", arabic: "تصبح رشيقًا عندما تمارس الرياضة كثيرًا." },
      { id: 34, german: "Wenn der Bus nicht kommt, gehe ich zu Fuß.", arabic: "إذا لم تأتِ الحافلة، أذهب سيرًا على الأقدام." },
      { id: 35, german: "Ich trinke Tee, wenn ich krank bin.", arabic: "أشرب الشاي عندما أكون مريضًا." },
      { id: 36, german: "Wenn wir Geld sparen, können wir im Sommer reisen.", arabic: "إذا ادخرنا المال، يمكننا السفر في الصيف." },
      { id: 37, german: "Wenn du müde bist, solltest du eine Pause machen.", arabic: "إذا كنت متعبًا، يجب أن تأخذ استراحة." },
      { id: 38, german: "Er lacht immer, wenn er diesen Witz hört.", arabic: "هو يضحك دائمًا عندما يسمع هذه النكتة." },
      { id: 39, german: "Wenn ich in Wien bin, trinke ich gern Kaffee.", arabic: "عندما أكون في فيينا، أحب شرب القهوة." },
      { id: 40, german: "Wenn die Prüfung leicht ist, freuen sich alle.", arabic: "عندما يكون الامتحان سهلاً، يفرح الجميع." },
      { id: 41, german: "Sie lernt Vokabeln, wenn sie abends im Bett liegt.", arabic: "هي تحفظ الكلمات عندما تستلقي في السرير مساءً." },
      { id: 42, german: "Wenn du Lust hast, können wir zusammen lernen.", arabic: "إذا كانت لديك رغبة، يمكننا الدراسة معًا." },
      { id: 43, german: "Wenn das Baby schläft, sind wir ganz leise.", arabic: "عندما ينام الطفل الرضيع، نكون هادئين تمامًا." },
      { id: 44, german: "Ich schreibe dir eine Nachricht, wenn ich ankomme.", arabic: "سأكتب لك رسالة عندما أصل." },
      { id: 45, german: "Wenn er viel arbeitet, hat er wenig Freizeit.", arabic: "عندما يعمل كثيرًا، يكون لديه وقت فراغ قليل." },
      { id: 46, german: "Wir essen im Garten, wenn es warm genug ist.", arabic: "نأكل في الحديقة عندما يكون الجو دافئًا بما يكفي." },
      { id: 47, german: "Wenn du das Auto brauchst, gebe ich dir den Schlüssel.", arabic: "إذا كنت بحاجة إلى السيارة، سأعطيك المفتاح." },
      { id: 48, german: "Sie trägt einen Regenschirm, wenn es draußen regnet.", arabic: "هي تحمل مظلة عندما تمطر في الخارج." },
      { id: 49, german: "Wenn ich morgen früh aufstehe, mache ich zuerst Sport.", arabic: "عندما أستيقظ مبكرًا غدًا، أمارس الرياضة أولاً." },
      { id: 50, german: "Wenn wir zusammenarbeiten, schaffen wir alles.", arabic: "عندما نعمل معًا، ننجز كل شيء." }
    ]
  }
];

export default function KonnektorenWenn() {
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

  // تمييز أداة الربط (wenn) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'wenn') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط wenn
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
              textDecoration: cleanWord === 'wenn' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (wenn) في اللغة الألمانية</h1>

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