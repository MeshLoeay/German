import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'friends-visits',
    sentences: [
      // 1. الصداقة والتعارف والانطباعات
      { id: 1, german: "Ich habe viele Freunde.", arabic: "لدي أصدقاء كثيرون." },
      { id: 2, german: "Wir sind gute Freunde.", arabic: "نحن أصدقاء جيدون." },
      { id: 3, german: "Sie ist eine gute Freundin.", arabic: "هي صديقة جيدة." },
      { id: 4, german: "Wir sind seit der Schule befreundet.", arabic: "نحن أصدقاء منذ المدرسة." },
      { id: 5, german: "Er ist ein netter Mensch.", arabic: "هو شخص لطيف." },
      { id: 6, german: "Ich kenne ihn gut.", arabic: "أعرفه جيدًا." },
      { id: 7, german: "Wir haben viel Spaß zusammen.", arabic: "نستمتع كثيرًا معًا." },
      { id: 8, german: "Er hat mir geholfen.", arabic: "لقد ساعدني." },
      { id: 9, german: "Sie wohnt weit von hier.", arabic: "هي تسكن بعيدًا من هنا." },

      // 2. الدعوات والزيارات والترحيب والضيافة
      { id: 10, german: "Sie hat mich eingeladen.", arabic: "هي دعتني." },
      { id: 11, german: "Danke für die Einladung.", arabic: "شكرًا على الدعوة." },
      { id: 12, german: "Ich komme gern.", arabic: "سأجيء بسرور." },
      { id: 13, german: "Leider kann ich nicht kommen.", arabic: "للأسف لا أستطيع المجيء." },
      { id: 14, german: "Kommst du heute Abend vorbei?", arabic: "هل ستمر اليوم مساءً؟" },
      { id: 15, german: "Ich besuche dich morgen.", arabic: "سأزورك غدًا." },
      { id: 16, german: "Ich freue mich auf deinen Besuch.", arabic: "أنا سعيد بزيارتك." },
      { id: 17, german: "Wir besuchen sie nächste Woche.", arabic: "سنزورها الأسبوع القادم." },
      { id: 18, german: "Komm rein, bitte!", arabic: "تفضل بالدخول من فضلك!" },
      { id: 19, german: "Setz dich, bitte!", arabic: "اجلس من فضلك!" },
      { id: 20, german: "Möchtest du einen Kaffee?", arabic: "هل تريد قهوة؟" },
      { id: 21, german: "Ich habe Kuchen gebacken.", arabic: "خبزت كعكة." },
      { id: 22, german: "Bring bitte etwas zu trinken mit.", arabic: "أحضر معك شيئًا للشرب من فضلك." },

      // 3. المواعيد واللقاءات والتمشية
      { id: 23, german: "Wo treffen wir uns?", arabic: "أين نلتقي؟" },
      { id: 24, german: "Wir treffen uns um acht.", arabic: "نلتقي في الثامنة." },
      { id: 25, german: "Wir sehen uns am Wochenende.", arabic: "نلتقي في عطلة نهاية الأسبوع." },
      { id: 26, german: "Wir sehen uns später.", arabic: "نلتقي لاحقًا." },
      { id: 27, german: "Hast du am Samstag Zeit?", arabic: "هل لديك وقت يوم السبت؟" },
      { id: 28, german: "Ich habe leider keine Zeit.", arabic: "للأسف ليس لدي وقت." },
      { id: 29, german: "Ich habe einen Termin.", arabic: "لدي موعد." },
      { id: 30, german: "Lass uns spazieren gehen.", arabic: "لنتمشَ معًا." },
      { id: 31, german: "Kannst du mitkommen?", arabic: "هل يمكنك أن تأتي معي؟" },

      // 4. الحفلات والعشاء والسهرات والمناسبات
      { id: 32, german: "Wir machen eine Party.", arabic: "سنقيم حفلة." },
      { id: 33, german: "Kommst du zur Party?", arabic: "هل ستأتي للحفلة؟" },
      { id: 34, german: "Ich lade dich zum Essen ein.", arabic: "أدعوك للطعام." },
      { id: 35, german: "Er hat Geburtstag am Freitag.", arabic: "عيد ميلاده يوم الجمعة." },
      { id: 36, german: "Es war ein schöner Abend.", arabic: "كان مساءً جميلًا." },
      { id: 37, german: "Danke für den schönen Abend.", arabic: "شكرًا على المساء الجميل." },
      { id: 38, german: "Wir bleiben bis Mitternacht.", arabic: "سنبقى حتى منتصف الليل." },
      { id: 39, german: "Ich muss leider gehen.", arabic: "يجب أن أذهب للأسف." },
      { id: 40, german: "Er ist zu spät gekommen.", arabic: "لقد جاء متأخرًا." },
      { id: 41, german: "Er kommt immer zu spät.", arabic: "هو يأتي دائمًا متأخرًا." },

      // 5. التواصل والرسائل والمكالمات والحنين
      { id: 42, german: "Wir haben lange geredet.", arabic: "تحدثنا طويلًا." },
      { id: 43, german: "Wir telefonieren heute Abend.", arabic: "سنتكلم في الهاتف هذا المساء." },
      { id: 44, german: "Ich rufe dich später an.", arabic: "سأتصل بك لاحقًا." },
      { id: 45, german: "Ich habe eine Nachricht geschickt.", arabic: "أرسلت رسالة." },
      { id: 46, german: "Sie hat mir geschrieben.", arabic: "هي كتبت لي." },
      { id: 47, german: "Ich habe eine Frage an dich.", arabic: "لدي سؤال لك." },
      { id: 48, german: "Ich habe ihn lange nicht gesehen.", arabic: "لم أره منذ فترة طويلة." },
      { id: 49, german: "Wir haben uns lange nicht gesehen.", arabic: "لم نلتقِ منذ فترة طويلة." },
      { id: 50, german: "Er hat sich sehr gefreut.", arabic: "لقد فرح كثيرًا." }
    ]
  }
];

export default function SentencesFriendsVisits() {
  const [searchTerm, setSearchTerm] = useState('');

  // حساب إجمالي عدد الجمل في كل المجموعات تلقائيًا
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

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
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
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 35px 0 15px 0;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          direction: rtl;
          scroll-margin-top: 20px;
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
      <h1 className="page-title">الأصدقاء والزيارات والدعوات باللغة الألمانية</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* عرض المجموعات والمرشحات */}
      {categoriesData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm)
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            {/* كروت المجموعة */}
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
                    <div className="german-sentence">{renderColoredGermanWord(item.german)}</div>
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