import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'dann-sentences',
    title: 'جمل أداة الربط (dann) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich frühstücke, dann gehe ich zur Arbeit.", arabic: "أتناول الفطور، ثم أذهب إلى العمل." },
      { id: 2, german: "Zuerst lerne ich, dann mache ich eine Pause.", arabic: "أدرس أولاً، ثم آخذ استراحة." },
      { id: 3, german: "Er duscht, dann zieht er sich an.", arabic: "يستحم، ثم يرتدي ملابسه." },
      { id: 4, german: "Wir essen, dann sehen wir fern.", arabic: "نأكل، ثم نشاهد التلفاز." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Ich putze meine Zähne, dann gehe ich ins Bett.", arabic: "أنظف أسناني، ثم أذهب إلى السرير." },
      { id: 6, german: "Wir kaufen ein, dann kochen wir das Mittagessen.", arabic: "نتسوق، ثم نطبخ الغداء." },
      { id: 7, german: "Sie liest das Buch, dann schreibt sie eine Zusammenfassung.", arabic: "هي تقرأ الكتاب، ثم تكتب ملخصًا." },
      { id: 8, german: "Ich trinke meinen Kaffee, dann lese ich die Zeitung.", arabic: "أشرب قهوتي، ثم أقرأ الجريدة." },
      { id: 9, german: "Er macht Sport, dann trinkt er viel Wasser.", arabic: "هو يمارس الرياضة، ثم يشرب الكثير من الماء." },
      { id: 10, german: "Wir besuchen Oma, dann fahren wir nach Hause.", arabic: "نزور الجدة، ثم نعود إلى المنزل." },
      { id: 11, german: "Ich stehe auf, dann mache ich das Fenster auf.", arabic: "أستيقظ، ثم أفتح النافذة." },
      { id: 12, german: "Sie packt ihre Tasche, dann geht sie zur Schule.", arabic: "هي ترتب حقيبتها، ثم تذهب إلى المدرسة." },
      { id: 13, german: "Wir gehen ins Kino, dann essen wir Pizza.", arabic: "نذهب إلى السينما، ثم نأكل البيتزا." },
      { id: 14, german: "Er räumt sein Zimmer auf, dann spielt er Fußball.", arabic: "هو يرتب غرفته، ثم يلعب كرة القدم." },
      { id: 15, german: "Ich schreibe die E-Mail, dann rufe ich dich an.", arabic: "أكتب البريد الإلكتروني، ثم أتصل بك." },
      { id: 16, german: "Sie wäscht das Obst, dann schneidet sie es klein.", arabic: "هي تغسل الفاكهة، ثم تقطعها إلى قطع صغيرة." },
      { id: 17, german: "Wir trinken Tee, dann reden wir über den Urlaub.", arabic: "نشرب الشاي، ثم نتحدث عن الإجازة." },
      { id: 18, german: "Ich kaufe ein Ticket, dann steige ich in den Zug ein.", arabic: "أشتري تذكرة، ثم أركب القطار." },
      { id: 19, german: "Er lernt neue Wörter, dann macht er die Übungen.", arabic: "هو يتعلم كلمات جديدة، ثم يقوم بالتمارين." },
      { id: 20, german: "Sie schminkt sich, dann geht sie zur Party.", arabic: "هي تضع المكياج، ثم تذهب إلى الحفلة." },
      { id: 21, german: "Wir spülen das Geschirr, dann trinken wir Kaffee.", arabic: "نغسل الأطباق، ثم نشرب القهوة." },
      { id: 22, german: "Ich bezahle an der Kasse, dann gehe ich nach Hause.", arabic: "أدفع عند الخزينة، ثم أذهب إلى المنزل." },
      { id: 23, german: "Er liest die Nachricht, dann antwortet er sofort.", arabic: "هو يقرأ الرسالة، ثم يرد فورًا." },
      { id: 24, german: "Sie kocht Suppe, dann deckt sie den Tisch.", arabic: "هي تطبخ الحساء، ثم تجهز الطاولة." },
      { id: 25, german: "Wir machen einen Spaziergang, dann kaufen wir Eis.", arabic: "نذهب في نزهة، ثم نشتري الآيس كريم." },
      { id: 26, german: "Ich höre Musik, dann schlafe ich ein.", arabic: "أستمع إلى الموسيقى، ثم أغط في النوم." },
      { id: 27, german: "Er wäscht das Auto, dann fährt er in die Stadt.", arabic: "هو يغسل السيارة، ثم يقود إلى المدينة." },
      { id: 28, german: "Sie beendet ihre Arbeit, dann trifft sie ihre Freundin.", arabic: "هي تنهي عملها، ثم تلتقي بصديقتها." },
      { id: 29, german: "Wir lernen Grammatik, dann sprechen wir Deutsch.", arabic: "نتعلم القواعد، ثم نتحدث الألمانية." },
      { id: 30, german: "Ich trinke ein Glas Milch, dann esse ich einen Apfel.", arabic: "أشرب كوبًا من الحليب، ثم آكل تفاحة." },
      { id: 31, german: "Er öffnet die Tür, dann geht er ins Haus.", arabic: "هو يفتح الباب، ثم يدخل إلى المنزل." },
      { id: 32, german: "Sie sucht ihren Schlüssel, dann schließt sie die Tür ab.", arabic: "هي تبحث عن مفتاحها، ثم تقفل الباب." },
      { id: 33, german: "Wir packen die Koffer, dann fahren wir zum Flughafen.", arabic: "نحزم الحقائب، ثم نذهب إلى المطار." },
      { id: 34, german: "Ich mache das Licht aus, dann schlafe ich.", arabic: "أطفئ الضوء، ثم أنام." },
      { id: 35, german: "Er kauft Blumen, dann besucht er seine Mutter.", arabic: "هو يشتري الزهور، ثم يزور والدته." },
      { id: 36, german: "Sie trinkt Wasser, dann läuft sie weiter.", arabic: "هي تشرب الماء، ثم تواصل الجري." },
      { id: 37, german: "Wir bestellen das Essen, dann warten wir zehn Minuten.", arabic: "نطلب الطعام، ثم ننتظر عشر دقائق." },
      { id: 38, german: "Ich schaue auf die Uhr, dann beeile ich mich.", arabic: "أنظر إلى الساعة، ثم أسرع." },
      { id: 39, german: "Er zieht seine Schuhe an, dann verlässt er die Wohnung.", arabic: "هو يرتدي حذاءه، ثم يغادر الشقة." },
      { id: 40, german: "Sie macht Yoga, dann fühlt sie sich gut.", arabic: "هي تمارس اليوغا، ثم تشعر بتحسن." },
      { id: 41, german: "Wir planen die Reise, dann buchen wir das Hotel.", arabic: "نخطط للرحلة، ثم نحجز الفندق." },
      { id: 42, german: "Ich lese die Speisekarte, dann bestelle ich Fisch.", arabic: "أقرأ قائمة الطعام، ثم أطلب السمك." },
      { id: 43, german: "Er repariert das Fahrrad, dann macht er eine Probefahrt.", arabic: "هو يصلح الدراجة، ثم يقوم بجولة تجريبية." },
      { id: 44, german: "Sie lernt für den Test, dann sieht sie einen Film.", arabic: "هي تدرس للاختبار، ثم تشاهد فيلمًا." },
      { id: 45, german: "Wir besuchen das Museum, dann gehen wir ins Café.", arabic: "نزور المتحف، ثم نذهب إلى المقهى." },
      { id: 46, german: "Ich wasche meine Hände, dann setze ich mich an den Tisch.", arabic: "أغسل يديّ، ثم أجلس إلى الطاولة." },
      { id: 47, german: "Er tankt das Auto, dann fährt er auf die Autobahn.", arabic: "هو يزود السيارة بالوقود، ثم يسلك الطريق السريع." },
      { id: 48, german: "Sie schneidet das Brot, dann macht sie Käsebrote.", arabic: "هي تقطع الخبز، ثم تعد شطائر الجبن." },
      { id: 49, german: "Wir hören dem Lehrer zu, dann stellen wir Fragen.", arabic: "نستمع إلى المعلم، ثم نطرح الأسئلة." },
      { id: 50, german: "Ich beende den Kurs, dann mache ich Urlaub.", arabic: "أنهي الدورة التدريبية، ثم آخذ إجازة." }
    ]
  }
];

export default function KonnektorenDann() {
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

  // تمييز أداة الربط (dann) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'dann') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط dann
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
              textDecoration: cleanWord === 'dann' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (dann) في اللغة الألمانية</h1>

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