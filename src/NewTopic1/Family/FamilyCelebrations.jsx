import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'family-celebrations',
    sentences: [
      // 1. أعياد الميلاد والتهاني والعمر
      { id: 1, german: "Wir feiern heute Geburtstag.", arabic: "نحتفل اليوم بعيد ميلاد." },
      { id: 2, german: "Herzlichen Glückwunsch zum Geburtstag!", arabic: "أطيب التهاني بعيد ميلادك!" },
      { id: 3, german: "Ich gratuliere dir zum Geburtstag.", arabic: "أهنئك بعيد ميلادك." },
      { id: 4, german: "Wie alt wirst du?", arabic: "كم سيكون عمرك؟" },
      { id: 5, german: "Ich werde dreißig.", arabic: "سأصبح ثلاثين." },
      { id: 6, german: "Er hat viele Geschenke bekommen.", arabic: "حصل على هدايا كثيرة." },
      { id: 7, german: "Er hat den ersten Platz gewonnen.", arabic: "حصل على المركز الأول." },

      // 2. الأعياد والمناسبات السنوية والزفاف الذهبي
      { id: 8, german: "Feiertage sind die schönste Zeit.", arabic: "الأعياد أجمل وقت." },
      { id: 9, german: "Wir feiern Weihnachten zu Hause.", arabic: "نحتفل بعيد الميلاد في البيت." },
      { id: 10, german: "Wir feiern Ostern mit der Familie.", arabic: "نحتفل بعيد الفصح مع العائلة." },
      { id: 11, german: "Frohes neues Jahr!", arabic: "سنة جديدة سعيدة!" },
      { id: 12, german: "Alles Gute für das neue Jahr!", arabic: "كل التوفيق في العام الجديد." },
      { id: 13, german: "Wir feiern unsere Goldene Hochzeit.", arabic: "نحتفل بزفافنا الذهبي." },

      // 3. التجهيز والضيوف والهدايا والزهور
      { id: 14, german: "Wir müssen noch einkaufen.", arabic: "لا يزال علينا التسوق." },
      { id: 15, german: "Meine Mutter hat alles vorbereitet.", arabic: "أمي جهزت كل شيء." },
      { id: 16, german: "Wir haben die Wohnung geschmückt.", arabic: "زينا الشقة." },
      { id: 17, german: "Sie hat uns eingeladen.", arabic: "هي دعتنا." },
      { id: 18, german: "Es gibt viele Gäste.", arabic: "هناك ضيوف كثيرون." },
      { id: 19, german: "Alle sind gekommen.", arabic: "الجميع حضروا." },
      { id: 20, german: "Wir bringen ein Geschenk mit.", arabic: "سنحضر هدية." },
      { id: 21, german: "Das Geschenk ist wunderschön.", arabic: "الهدية رائعة الجمال." },
      { id: 22, german: "Ich habe Blumen mitgebracht.", arabic: "أحضرت زهورًا." },

      // 4. الأكل والتورتة والحديقة
      { id: 23, german: "Wir haben eine Torte gekauft.", arabic: "اشترينا تورتة." },
      { id: 24, german: "Die Torte schmeckt köstlich.", arabic: "التورتة لذيذة." },
      { id: 25, german: "Wir essen zusammen zu Abend.", arabic: "نتعشى معًا." },
      { id: 26, german: "Wir haben viel gegessen und getrunken.", arabic: "أكلنا وشربنا كثيرًا." },
      { id: 27, german: "Wir feiern im Garten.", arabic: "نحتفل في الحديقة." },
      { id: 28, german: "Wir feiern am Wochenende.", arabic: "نحتفل في نهاية الأسبوع." },

      // 5. أجواء الحفل والموسيقى والرقص والفقرات
      { id: 29, german: "Die Feier beginnt um sieben.", arabic: "الحفل يبدأ في السابعة." },
      { id: 30, german: "Das Fest war sehr schön.", arabic: "كان الحفل جميلًا جدًا." },
      { id: 31, german: "Wir machen Musik.", arabic: "نعزف الموسيقى." },
      { id: 32, german: "Sie singen ein Lied.", arabic: "هم يغنون أغنية." },
      { id: 33, german: "Wir haben zusammen getanzt.", arabic: "رقصنا معًا." },
      { id: 34, german: "Wir haben Karten gespielt.", arabic: "لعبنا بالكروت." },
      { id: 35, german: "Er hat eine Rede gehalten.", arabic: "ألقى كلمة." },
      { id: 36, german: "Sie hat ein Gedicht vorgelesen.", arabic: "قرأت قصيدة." },
      { id: 37, german: "Sie hat eine Kerze angezündet.", arabic: "أشعلت شمعة." },
      { id: 38, german: "Er hat uns überrascht.", arabic: "لقد فاجأنا." },
      { id: 39, german: "Wir machen ein Familienfoto.", arabic: "سنلتقط صورة عائلية." },

      // 6. مشاعر العائلة والختام والشكر
      { id: 40, german: "Die ganze Familie kommt zusammen.", arabic: "العائلة كلها تجتمع." },
      { id: 41, german: "Die Familie ist sehr glücklich.", arabic: "العائلة سعيدة جدًا." },
      { id: 42, german: "Die Kinder freuen sich sehr.", arabic: "الأطفال سعداء جدًا." },
      { id: 43, german: "Wir haben lange geredet und gelacht.", arabic: "تحدثنا وضحكنا طويلًا." },
      { id: 44, german: "Wir gratulieren dir herzlich.", arabic: "نهنئك من القلب." },
      { id: 45, german: "Danke für die schöne Feier.", arabic: "شكرًا على الحفل الجميل." },
      { id: 46, german: "Wir haben bis spät gefeiert.", arabic: "احتفلنا حتى وقت متأخر." },
      { id: 47, german: "Die Feier dauert bis Mitternacht.", arabic: "الحفل يستمر حتى منتصف الليل." },
      { id: 48, german: "Das Fest endet um zehn.", arabic: "الحفل ينتهي في العاشرة." },
      { id: 49, german: "Ich rufe dich nach der Feier an.", arabic: "سأتصل بك بعد الحفل." },
      { id: 50, german: "Bis später bei der Party!", arabic: "إلى لقاء لاحق في الحفلة!" }
    ]
  }
];

export default function SentencesFamilyCelebrations() {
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
      <h1 className="page-title">الاحتفالات العائلية والأعياد (Familienfeste)</h1>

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