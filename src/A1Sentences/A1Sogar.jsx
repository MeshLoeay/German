import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'sogar-only-a1',
    title: 'جمل أداة الربط والتعبير (sogar - حتى) - المستوى A1',
    sentences: [
      { id: 1, german: "Ich lerne Deutsch, sogar am Wochenende übe ich ein bisschen.", arabic: "أتعلم الألمانية، حتى في عطلة نهاية الأسبوع أتدرب قليلاً." },
      { id: 2, german: "Wir haben die Prüfung bestanden, sogar heute feiern wir.", arabic: "لقد نجحنا في الامتحان، حتى نحتفل اليوم." },
      { id: 3, german: "Er arbeitet im Büro, sogar am Samstag geht er hin.", arabic: "هو يعمل في المكتب، حتى يوم السبت يذهب إلى هناك." },
      { id: 4, german: "Sie kocht gern, sogar ohne Rezept kocht sie.", arabic: "هي تحب الطبخ، حتى بدون وصفة تطبخ." },
      { id: 5, german: "Er spricht viele Sprachen, sogar Arabisch spricht er.", arabic: "هو يتحدث لغات كثيرة، حتى يتحدث العربية." },
      { id: 6, german: "Sie lernt jeden Tag, sogar am Sonntag lernt sie.", arabic: "هي تدرس كل يوم، حتى يوم الأحد تدرس." },
      { id: 7, german: "Ich lerne Deutsch, sogar sprechen kann ich schon ein bisschen.", arabic: "أتعلم الألمانية، حتى أستطيع التحدث الآن قليلاً." },
      { id: 8, german: "Das Kind ist noch klein, sogar lesen kann es schon.", arabic: "الطفل لا يزال صغيرًا، حتى يستطيع القراءة الآن." },
      { id: 9, german: "Ich trinke gern Tee, sogar morgens trinke ich Tee.", arabic: "أحب شرب الشاي، حتى في الصباح أشرب شايًا." },
      { id: 10, german: "Der Film ist gut, sogar auf Deutsch verstehe ich ihn.", arabic: "الفيلم جيد، حتى أفهمه بالألمانية." },
      { id: 11, german: "Wir gehen gern raus, sogar bei Regen gehen wir spazieren.", arabic: "نحب الخروج، حتى في المطر نذهب للتنزه." },
      { id: 12, german: "Er ist neu hier, sogar meinen Namen kennt er schon.", arabic: "هو جديد هنا، حتى يعرف اسمي الآن." },
      { id: 13, german: "Sie mag Kaffee, sogar kalten Kaffee trinkt sie im Sommer.", arabic: "هي تحب القهوة، حتى تشرب قهوة باردة في الصيف." },
      { id: 14, german: "Ich wohne allein, sogar kochen kann ich schon.", arabic: "أسكن بمفردي، حتى أستطيع الطبخ الآن." },
      { id: 15, german: "Das Buch ist gut, sogar nur fünf Euro kostet es.", arabic: "الكتاب جيد، حتى يكلف خمسة يورو فقط." },
      { id: 16, german: "Wir üben oft, sogar im Urlaub lernen wir ein bisschen.", arabic: "نتدرب كثيرًا، حتى في الإجازة ندرس قليلاً." },
      { id: 17, german: "Er lernt Lesen, sogar Bücher auf Deutsch liest er.", arabic: "هو يتعلم القراءة، حتى يقرأ كتبًا بالألمانية." },
      { id: 18, german: "Sie mag Eis, sogar im Winter isst sie Eis.", arabic: "هي تحب الآيس كريم، حتى في الشتاء تأكل آيس كريم." },
      { id: 19, german: "Mein Deutsch wird besser, sogar schnelle Leute verstehe ich.", arabic: "لغتي الألمانية تتحسن، حتى أفهم الأشخاص السريعين." },
      { id: 20, german: "Die Wohnung ist schön, sogar der Balkon ist groß.", arabic: "الشقة جميلة، حتى الشرفة كبيرة." },
      { id: 21, german: "Wir haben viel zu tun, sogar am Freitag arbeiten wir.", arabic: "لدينا الكثير لنفعله، حتى يوم الجمعة نعمل." },
      { id: 22, german: "Er macht oft Sport, sogar fünf Kilometer läuft er.", arabic: "هو يمارس الرياضة كثيرًا، حتى يركض خمسة كيلومترات." },
      { id: 23, german: "Sie lernt gern Sprachen, sogar drei Sprachen spricht sie.", arabic: "هي تحب تعلم اللغات، حتى تتحدث ثلاث لغات." },
      { id: 24, german: "Ich bin früh wach, sogar für dich mache ich Kaffee.", arabic: "أنا مستيقظ مبكرًا، حتى أعدّ القهوة من أجلك." },
      { id: 25, german: "Heute ist wenig Verkehr, sogar pünktlich kommt der Bus.", arabic: "اليوم المرور قليل، حتى تأتي الحافلة في الموعد." },
      { id: 26, german: "Wir reisen gern, sogar Freunde in Berlin besuchen wir.", arabic: "نحب السفر، حتى نزور أصدقاء في برلين." },
      { id: 27, german: "Er hat Musik gern, sogar Gitarre spielt er gern.", arabic: "هو يحب الموسيقى، حتى يعزف الجيتار بسرور." },
      { id: 28, german: "Sie trainiert gern, sogar am Abend macht sie Sport.", arabic: "هي تحب التدريب، حتى في المساء تمارس الرياضة." },
      { id: 29, german: "Ich gehe gern zum Bäcker, sogar am Sonntag kaufe ich Brot.", arabic: "أحب الذهاب إلى المخبز، حتى يوم الأحد أشتري خبزًا." },
      { id: 30, german: "Es ist schon Herbst, sogar warm ist es heute.", arabic: "أصبح الخريف بالفعل، حتى الجو دافئ اليوم." },
      { id: 31, german: "Die Aufgaben sind schwer, sogar alle Aufgaben lösen wir.", arabic: "المهام صعبة، حتى نحل كل المهام." },
      { id: 32, german: "Er ist hilfsbereit, sogar Nachbarn hilft er oft.", arabic: "هو متعاون، حتى يساعد الجيران كثيرًا." },
      { id: 33, german: "Sie übt jeden Tag, sogar auf Deutsch schreibt sie.", arabic: "هي تتدرب كل يوم، حتى تكتب بالألمانية." },
      { id: 34, german: "Ich gehe hier oft spazieren, sogar diesen Weg kenne ich.", arabic: "أتنزه هنا كثيرًا، حتى أعرف هذا الطريق." },
      { id: 35, german: "Wir fahren lange, sogar im Auto schläft das Kind.", arabic: "نسافر طويلاً، حتى ينام الطفل في السيارة." },
      { id: 36, german: "Wir haben Gäste, sogar heute Abend kochen wir.", arabic: "لدينا ضيوف، حتى نطبخ الليلة." },
      { id: 37, german: "Er fährt gern Rad, sogar bei Kälte fährt er mit dem Rad.", arabic: "هو يحب ركوب الدراجة، حتى في البرد يذهب بالدراجة." },
      { id: 38, german: "Sie liebt diese Stadt, sogar das Museum kennt sie gut.", arabic: "هي تحب هذه المدينة، حتى تعرف المتحف جيدًا." },
      { id: 39, german: "Ich habe heute Geburtstag, sogar ein Geschenk habe ich bekommen.", arabic: "عيد ميلادي اليوم، حتى حصلت على هدية." },
      { id: 40, german: "Der Kuchen ist lecker, sogar ohne Zucker schmeckt er gut.", arabic: "الكعكة لذيذة، حتى بدون سكر مذاقها جيد." },
      { id: 41, german: "Wir lernen zusammen, sogar laut üben wir die Wörter.", arabic: "نتعلم معًا، حتى نتدرب على الكلمات بصوت عالٍ." },
      { id: 42, german: "Er kann gut reparieren, sogar das Fahrrad repariert er.", arabic: "هو يجيد التصليح، حتى يصلح الدراجة." },
      { id: 43, german: "Sie hat heute Zeit, sogar heute besucht sie uns.", arabic: "لديها وقت اليوم، حتى تزورنا اليوم." },
      { id: 44, german: "Ich mag warmen Tee, sogar abends trinke ich Tee.", arabic: "أحب الشاي الدافئ، حتى في المساء أشرب شايًا." },
      { id: 45, german: "Es ist schon spät, sogar am Abend ist das Geschäft offen.", arabic: "الوقت متأخر بالفعل، حتى في المساء المحل مفتوح." },
      { id: 46, german: "Es ist nicht mehr heiß, sogar abends gehen wir raus.", arabic: "لم يعد الجو حارًا، حتى نخرج في المساء." },
      { id: 47, german: "Er liest seine Nachrichten oft, sogar schnell antwortet er.", arabic: "هو يقرأ رسائله كثيرًا، حتى يرد بسرعة." },
      { id: 48, german: "Sie kocht gern selbst, sogar Brot backt sie zu Hause.", arabic: "هي تحب الطبخ بنفسها، حتى تخبز الخبز في المنزل." },
      { id: 49, german: "Das Angebot ist gut, sogar der Preis ist sehr gut.", arabic: "العرض جيد، حتى السعر جيد جدًا." },
      { id: 50, german: "Er lernt schnell Deutsch, sogar ganze Sätze schreibt er schon.", arabic: "هو يتعلم الألمانية بسرعة، حتى يكتب جملاً كاملة الآن." }
    ]
  }
];

export default function KonnektorenSogarOnly() {
  const [searchTerm, setSearchTerm] = useState('');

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

  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'sogar') {
        wordColor = '#f59e0b';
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
              textDecoration: cleanWord === 'sogar' ? 'underline' : 'none',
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

      <h1 className="page-title">أدوات الربط: استخدام (sogar - حتى) في اللغة الألمانية</h1>

      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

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