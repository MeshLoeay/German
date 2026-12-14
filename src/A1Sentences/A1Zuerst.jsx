import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'zuerst-sentences',
    title: 'جمل أداة الربط (zuerst) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Zuerst frühstücke ich, dann gehe ich zur Arbeit.", arabic: "أولاً أتناول الفطور، ثم أذهب إلى العمل." },
      { id: 2, german: "Zuerst mache ich meine Hausaufgaben.", arabic: "أولاً أنجز واجباتي." },
      { id: 3, german: "Zuerst dusche ich, danach ziehe ich mich an.", arabic: "أولاً أستحم، وبعد ذلك أرتدي ملابسي." },
      { id: 4, german: "Zuerst lerne ich Deutsch.", arabic: "أولاً أتعلم الألمانية." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Zuerst putze ich meine Zähne, dann gehe ich schlafen.", arabic: "أولاً أنظف أسناني، ثم أذهب للنوم." },
      { id: 6, german: "Zuerst kaufen wir ein, dann kochen wir zusammen.", arabic: "أولاً نتسوق، ثم نطبخ معًا." },
      { id: 7, german: "Zuerst trinke ich einen Kaffee, dann lese ich die Zeitung.", arabic: "أولاً أشرب قهوة، ثم أقرأ الجريدة." },
      { id: 8, german: "Zuerst räume ich mein Zimmer auf, dann spiele ich.", arabic: "أولاً أرتب غرفتي، ثم ألعب." },
      { id: 9, german: "Zuerst wasche ich meine Hände, dann esse ich.", arabic: "أولاً أغسل يديّ، ثم آكل." },
      { id: 10, german: "Zuerst lesen wir den Text, dann beantworten wir die Fragen.", arabic: "أولاً نقرأ النص، ثم نجيب عن الأسئلة." },
      { id: 11, german: "Zuerst mache ich Sport, danach dusche ich warm.", arabic: "أولاً أمارس الرياضة، بعد ذلك أستحم بماء دافئ." },
      { id: 12, german: "Zuerst packe ich meinen Koffer, dann fahre ich zum Bahnhof.", arabic: "أولاً أرتب حقيبتي، ثم أذهب إلى محطة القطار." },
      { id: 13, german: "Zuerst kaufe ich ein Ticket, dann steige ich ein.", arabic: "أولاً أشتري تذكرة، ثم أركب." },
      { id: 14, german: "Zuerst lernen wir die neuen Wörter.", arabic: "أولاً نتعلم الكلمات الجديدة." },
      { id: 15, german: "Zuerst schreibt sie die E-Mail, dann ruft sie an.", arabic: "أولاً تكتب البريد الإلكتروني، ثم تتصل." },
      { id: 16, german: "Zuerst schneide ich das Gemüse, danach koche ich die Suppe.", arabic: "أولاً أقطع الخضروات، بعد ذلك أطبخ الحساء." },
      { id: 17, german: "Zuerst besuchen wir das Museum, dann gehen wir ins Café.", arabic: "أولاً نزور المتحف، ثم نذهب إلى المقهى." },
      { id: 18, german: "Zuerst öffnet er das Fenster, dann lüftet er das Zimmer.", arabic: "أولاً يفتح النافذة، ثم يهوّي الغرفة." },
      { id: 19, german: "Zuerst bezahle ich die Rechnung, danach gehen wir.", arabic: "أولاً أدفع الفاتورة، بعد ذلك نذهب." },
      { id: 20, german: "Zuerst höre ich Musik, dann mache ich meine Arbeit.", arabic: "أولاً أستمع إلى الموسيقى، ثم أقوم بعملي." },
      { id: 21, german: "Zuerst spülen wir das Geschirr, dann trinken wir Tee.", arabic: "أولاً نغسل الأطباق، ثم نشرب الشاي." },
      { id: 22, german: "Zuerst ziehe ich meine Schuhe an, dann gehe ich raus.", arabic: "أولاً أرتدي حذائي، ثم أخرج." },
      { id: 23, german: "Zuerst planen wir die Reise, danach buchen wir das Hotel.", arabic: "أولاً نخطط للرحلة، بعد ذلك نحجز الفندق." },
      { id: 24, german: "Zuerst liest er die Speisekarte, dann bestellt er das Essen.", arabic: "أولاً يقرأ قائمة الطعام، ثم يطلب الطعام." },
      { id: 25, german: "Zuerst mache ich eine Pause, dann lerne ich weiter.", arabic: "أولاً آخذ استراحة، ثم أواصل الدراسة." },
      { id: 26, german: "Zuerst wäscht sie das Obst, dann legt sie es auf den Teller.", arabic: "أولاً تغسل الفاكهة، ثم تضعها في الطبق." },
      { id: 27, german: "Zuerst repariert mein Vater das Fahrrad.", arabic: "أولاً يصلح والدي الدراجة الهوائية." },
      { id: 28, german: "Zuerst schaue ich auf die Uhr, dann beeile ich mich.", arabic: "أولاً أنظر إلى الساعة، ثم أسرع." },
      { id: 29, german: "Zuerst essen wir zu Mittag, danach machen wir einen Spaziergang.", arabic: "أولاً نتناول الغداء، بعد ذلك نذهب في نزهة." },
      { id: 30, german: "Zuerst sucht er seinen Schlüssel, dann schließt er die Tür ab.", arabic: "أولاً يبحث عن مفتاحه، ثم يقفل الباب." },
      { id: 31, german: "Zuerst üben wir die Aussprache, dann schreiben wir Sätze.", arabic: "أولاً نتدرب على النطق، ثم نكتب جملاً." },
      { id: 32, german: "Zuerst trinkt sie ein Glas Wasser, dann nimmt sie die Tablette.", arabic: "أولاً تشرب كوبًا من الماء، ثم تتناول قرص الدواء." },
      { id: 33, german: "Zuerst gehen wir ins Kino, danach essen wir Pizza.", arabic: "أولاً نذهب إلى السينما، بعد ذلك نأكل البيتزا." },
      { id: 34, german: "Zuerst backt meine Mutter einen Kuchen.", arabic: "أولاً تخبز والدتي كعكة." },
      { id: 35, german: "Zuerst tankt er das Auto, dann fährt er los.", arabic: "أولاً يزود السيارة بالوقود، ثم ينطلق." },
      { id: 36, german: "Zuerst schalte ich den Computer ein, dann prüfe ich meine Mails.", arabic: "أولاً أشغّل الحاسوب، ثم أتفقد بريدي الإلكتروني." },
      { id: 37, german: "Zuerst besuchen wir Oma und Opa.", arabic: "أولاً نزور الجدة والجد." },
      { id: 38, german: "Zuerst schreibt er eine Liste, dann geht er in den Supermarkt.", arabic: "أولاً يكتب قائمة، ثم يذهب إلى السوبر ماركت." },
      { id: 39, german: "Zuerst decken wir den Tisch, dann bringen wir das Essen.", arabic: "أولاً نجهز الطاولة، ثم نحضر الطعام." },
      { id: 40, german: "Zuerst lernt sie Grammatik, danach hört sie einen Podcast.", arabic: "أولاً تتعلم القواعد، بعد ذلك تستمع إلى بودكاست." },
      { id: 41, german: "Zuerst mache ich das Licht an, dann suche ich mein Buch.", arabic: "أولاً أشغّل الضوء، ثم أبحث عن كتابي." },
      { id: 42, german: "Zuerst kauft er Blumen, dann besucht er seine Freundin.", arabic: "أولاً يشتري الزهور، ثم يزور صديقته." },
      { id: 43, german: "Zuerst essen wir eine Suppe, dann kommt das Hauptgericht.", arabic: "أولاً نتناول حساءً، ثم يأتي الطبق الرئيسي." },
      { id: 44, german: "Zuerst ruht er sich aus, danach hilft er mir.", arabic: "أولاً يستريح، بعد ذلك يساعدني." },
      { id: 45, german: "Zuerst schneiden wir das Brot, dann machen wir Sandwiches.", arabic: "أولاً نقطع الخبز، ثم نصنع الشطائر." },
      { id: 46, german: "Zuerst fragen wir nach dem Weg, dann gehen wir weiter.", arabic: "أولاً نسأل عن الطريق، ثم نتابع السير." },
      { id: 47, german: "Zuerst wäscht er das Auto, dann poliert er es.", arabic: "أولاً يغسل السيارة، ثم يلمعها." },
      { id: 48, german: "Zuerst schließt sie das Fenster, dann geht sie ins Bett.", arabic: "أولاً تغلق النافذة، ثم تذهب إلى السرير." },
      { id: 49, german: "Zuerst hören wir gut zu, dann sprechen wir nach.", arabic: "أولاً نستمع جيدًا، ثم نردد." },
      { id: 50, german: "Zuerst beende ich meine Arbeit, danach mache ich Feierabend.", arabic: "أولاً أنهي عملي، بعد ذلك أستريح بعد الدوام." }
    ]
  }
];

export default function KonnektorenZuerst() {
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

  // تمييز أداة الربط (zuerst) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'zuerst') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط zuerst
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
              textDecoration: cleanWord === 'zuerst' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (zuerst) في اللغة الألمانية</h1>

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