import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'neighbors-hausordnung',
    sentences: [
      // 1. الجيران والتعارف والتواصل
      { id: 1, german: "Mein Nachbar ist freundlich.", arabic: "جاري ودود." },
      { id: 2, german: "Die Nachbarn sind neu hier.", arabic: "الجيران جدد هنا." },
      { id: 3, german: "Wir grüßen die Nachbarn.", arabic: "نحيي الجيران." },
      { id: 4, german: "Er grüßt mich jeden Morgen.", arabic: "هو يحييني كل صباح." },
      { id: 5, german: "Wir haben einen guten Kontakt.", arabic: "لدينا تواصل جيد." },
      { id: 6, german: "Die Nachbarn helfen einander.", arabic: "الجيران يساعدون بعضهم." },
      { id: 7, german: "Er ist sehr hilfsbereit.", arabic: "هو مستعد للمساعدة جدًا." },
      { id: 8, german: "Wir laden die Nachbarn ein.", arabic: "سندعو الجيران." },
      { id: 9, german: "Wir leben friedlich zusammen.", arabic: "نعيش معًا بسلام." },

      // 2. السكن والشقق والمواقف
      { id: 10, german: "Er wohnt neben mir.", arabic: "هو يسكن بجواري." },
      { id: 11, german: "Die Wohnung über uns ist leer.", arabic: "الشقة فوقنا فارغة." },
      { id: 12, german: "Er passt auf unsere Wohnung auf.", arabic: "هو يرعى شقتنا." },
      { id: 13, german: "Er parkt immer hier.", arabic: "هو يركن سيارته دائمًا هنا." },
      { id: 14, german: "Das ist mein Parkplatz.", arabic: "هذا مكان ركن سيارتي." },
      { id: 15, german: "Bitte stellen Sie das Fahrrad weg.", arabic: "من فضلكم أبعدوا الدراجة." },

      // 3. الضوضاء والهدوء ونظام المبنى
      { id: 16, german: "Die Nachbarn sind laut.", arabic: "الجيران صاخبون." },
      { id: 17, german: "Die Musik ist zu laut.", arabic: "الموسيقى عالية جدًا." },
      { id: 18, german: "Bitte seien Sie leiser.", arabic: "من فضلكم اخفضوا الصوت." },
      { id: 19, german: "Ruhe bitte!", arabic: "هدوء من فضلكم!" },
      { id: 20, german: "Bitte macht keinen Lärm.", arabic: "من فضلكم لا تحدثوا ضجيجًا." },
      { id: 21, german: "Wir feiern nicht laut.", arabic: "لا نحتفل بصوت عالٍ." },
      { id: 22, german: "Es ist nach zehn Uhr.", arabic: "الوقت بعد العاشرة." },
      { id: 23, german: "Wir haben eine Hausordnung.", arabic: "لدينا نظام للمبنى." },
      { id: 24, german: "Im Haus darf man nicht rauchen.", arabic: "التدخين ممنوع في المبنى." },

      // 4. الشكاوى وإدارة المبنى
      { id: 25, german: "Wir haben Probleme mit dem Nachbarn.", arabic: "لدينا مشاكل مع الجار." },
      { id: 26, german: "Ich habe mich beim Nachbarn beschwert.", arabic: "قدمت شكوى عند الجار." },
      { id: 27, german: "Ich habe eine Beschwerde geschrieben.", arabic: "كتبت شكوى." },
      { id: 28, german: "Er hat sich entschuldigt.", arabic: "لقد اعتذر." },
      { id: 29, german: "Der Hausmeister hilft uns.", arabic: "مدير المبنى يساعدنا." },
      { id: 30, german: "Ich habe die Hausverwaltung angerufen.", arabic: "اتصلت بإدارة المبنى." },

      // 5. الممر وبئر السلم والمصعد والباب والقبو
      { id: 31, german: "Wir treffen uns im Treppenhaus.", arabic: "نلتقي في بئر السلم." },
      { id: 32, german: "Das Treppenhaus ist dunkel.", arabic: "بئر السلم مظلم." },
      { id: 33, german: "Der Flur ist sauber.", arabic: "الممر نظيف." },
      { id: 34, german: "Ich habe einen Zettel im Flur gefunden.", arabic: "وجدت ورقة في الممر." },
      { id: 35, german: "Wir sehen uns oft im Aufzug.", arabic: "نلتقي كثيرًا في المصعد." },
      { id: 36, german: "Der Aufzug ist wieder kaputt.", arabic: "المصعد معطل مرة أخرى." },
      { id: 37, german: "Bitte schließen Sie die Haustür.", arabic: "من فضلكم أغلقوا باب المبنى." },
      { id: 38, german: "Der Müll steht vor der Tür.", arabic: "القمامة أمام الباب." },
      { id: 39, german: "Er repariert die Klingel.", arabic: "هو يصلح الجرس." },
      { id: 40, german: "Das Fenster zum Hof ist offen.", arabic: "نافذة الفناء مفتوحة." },
      { id: 41, german: "Ich habe einen Schlüssel für den Keller.", arabic: "لدي مفتاح للقبو." },
      { id: 42, german: "Er hat mir den Schlüssel gegeben.", arabic: "أعطاني المفتاح." },

      // 6. المساعدة والحيوانات والأطفال والحديقة
      { id: 43, german: "Kannst du mir Salz leihen?", arabic: "هل يمكنك إقراضي ملحًا؟" },
      { id: 44, german: "Ich habe ihn um Hilfe gebeten.", arabic: "طلبت منه المساعدة." },
      { id: 45, german: "Die Nachbarin hat einen Hund.", arabic: "الجارة لديها كلب." },
      { id: 46, german: "Der Hund bellt die ganze Nacht.", arabic: "الكلب ينبح طوال الليل." },
      { id: 47, german: "Die Nachbarn haben ein Baby.", arabic: "الجيران لديهم طفل." },
      { id: 48, german: "Sie schlafen früh.", arabic: "هم ينامون مبكرًا." },
      { id: 49, german: "Die Kinder spielen im Hof.", arabic: "الأطفال يلعبون في الفناء." },
      { id: 50, german: "Wir teilen den Garten.", arabic: "نتشارك الحديقة." }
    ]
  }
];

export default function SentencesNeighborsHausordnung() {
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
      <h1 className="page-title">الجيران ونظام المنزل (Nachbarn und Hausordnung)</h1>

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