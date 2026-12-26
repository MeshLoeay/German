import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'food-drinks',
    sentences: [
      // 1. الجوع والعطش وطلب الطعام والشراب
      { id: 1, german: "Ich habe großen Hunger.", arabic: "أنا جائع جدًا." },
      { id: 2, german: "Ich habe großen Durst.", arabic: "أنا عطشان جدًا." },
      { id: 3, german: "Was möchtest du essen?", arabic: "ماذا تريد أن تأكل؟" },
      { id: 4, german: "Ich möchte etwas essen.", arabic: "أريد أن أكل شيئًا." },
      { id: 5, german: "Was möchtest du trinken?", arabic: "ماذا تريد أن تشرب؟" },

      // 2. الماء والعصير والحليب
      { id: 6, german: "Ich möchte ein Glas Wasser.", arabic: "أريد كوبًا من الماء." },
      { id: 7, german: "Das Wasser ist sehr kalt.", arabic: "الماء بارد جدًا." },
      { id: 8, german: "Ich möchte eine Flasche Wasser kaufen.", arabic: "أريد شراء زجاجة ماء." },
      { id: 9, german: "Hast du Orangensaft?", arabic: "هل لديك عصير برتقال؟" },
      { id: 10, german: "Ja, der Saft ist frisch.", arabic: "نعم، العصير طازج." },
      { id: 11, german: "Die Milch steht im Kühlschrank.", arabic: "الحليب موجود في الثلاجة." },
      { id: 12, german: "Ich trinke jeden Tag Milch.", arabic: "أشرب الحليب كل يوم." },
      { id: 13, german: "Ich trinke abends gern warme Milch.", arabic: "أحب شرب الحليب الدافئ في المساء." },

      // 3. القهوة والشاي والسكر
      { id: 14, german: "Trinkst du gern Kaffee?", arabic: "هل تحب شرب القهوة؟" },
      { id: 15, german: "Ja, ich trinke jeden Morgen Kaffee.", arabic: "نعم، أشرب القهوة كل صباح." },
      { id: 16, german: "Der Kaffee ist noch heiß.", arabic: "القهوة ما زالت ساخنة." },
      { id: 17, german: "Ich trinke lieber Tee.", arabic: "أفضل شرب الشاي." },
      { id: 18, german: "Der Tee ist sehr lecker.", arabic: "الشاي لذيذ جدًا." },
      { id: 19, german: "Möchtest du Zucker im Tee?", arabic: "هل تريد سكرًا في الشاي؟" },
      { id: 20, german: "Nein, bitte ohne Zucker.", arabic: "لا، من فضلك بدون سكر." },
      { id: 21, german: "Ich nehme einen Löffel Zucker.", arabic: "سآخذ ملعقة من السكر." },

      // 4. الإفطار والخبز والبيض والجبن والزبدة والمربى
      { id: 22, german: "Zum Frühstück esse ich gern Eier.", arabic: "أحب تناول البيض على الإفطار." },
      { id: 23, german: "Ich esse jeden Morgen Brot.", arabic: "آكل الخبز كل صباح." },
      { id: 24, german: "Das Brot ist frisch.", arabic: "الخبز طازج." },
      { id: 25, german: "Isst du gern Käse?", arabic: "هل تحب أكل الجبن؟" },
      { id: 26, german: "Ich möchte ein Stück Käse.", arabic: "أريد قطعة من الجبن." },
      { id: 27, german: "Magst du Butter?", arabic: "هل تحب الزبدة؟" },
      { id: 28, german: "Ja, ich esse gern Butter.", arabic: "نعم، أحب تناول الزبدة." },
      { id: 29, german: "Ich esse gern Marmelade.", arabic: "أحب تناول المربى." },
      { id: 30, german: "Die Marmelade ist sehr süß.", arabic: "المربى حلوة جدًا." },

      // 5. الغداء والأرز واللحوم والبيتزا والمعكرونة والشوربة
      { id: 31, german: "Das Mittagessen steht auf dem Tisch.", arabic: "الغداء موجود على الطاولة." },
      { id: 32, german: "Heute gibt es Reis mit Gemüse.", arabic: "اليوم لدينا أرز بالخضروات." },
      { id: 33, german: "Ich esse gern Reis mit Fleisch.", arabic: "أحب تناول الأرز مع اللحم." },
      { id: 34, german: "Ich möchte noch etwas Reis.", arabic: "أريد المزيد من الأرز." },
      { id: 35, german: "Das Hähnchen schmeckt sehr gut.", arabic: "الدجاج مذاقه جيد جدًا." },
      { id: 36, german: "Ich esse nicht gern Fisch.", arabic: "لا أحب تناول السمك." },
      { id: 37, german: "Mein Bruder liebt Pizza.", arabic: "أخي يحب البيتزا." },
      { id: 38, german: "Heute bestellen wir eine Pizza.", arabic: "سنطلب بيتزا اليوم." },
      { id: 39, german: "Möchtest du eine große oder kleine Pizza?", arabic: "هل تريد بيتزا كبيرة أم صغيرة؟" },
      { id: 40, german: "Ich möchte eine große Pizza.", arabic: "أريد بيتزا كبيرة." },
      { id: 41, german: "Ich esse gern Nudeln.", arabic: "أحب تناول المعكرونة." },
      { id: 42, german: "Die Suppe ist noch warm.", arabic: "الحساء ما زال دافئًا." },
      { id: 43, german: "Ich möchte eine Schüssel Suppe.", arabic: "أريد طبقًا من الحساء." },

      // 6. التوابل والمذاق وآداب المائدة والشبع
      { id: 44, german: "Das Essen riecht sehr gut.", arabic: "رائحة الطعام جميلة جدًا." },
      { id: 45, german: "Das Essen schmeckt wunderbar.", arabic: "الطعام مذاقه رائع." },
      { id: 46, german: "Kannst du mir bitte das Salz geben?", arabic: "هل يمكنك إعطائي الملح من فضلك؟" },
      { id: 47, german: "Der Salat braucht noch etwas Salz.", arabic: "تحتاج السلطة إلى قليل من الملح." },
      { id: 48, german: "Guten Appetit!", arabic: "بالهناء والشفاء!" },
      { id: 49, german: "Danke, gleichfalls!", arabic: "شكرًا، وأنت أيضًا!" },
      { id: 50, german: "Ich bin schon satt.", arabic: "لقد شبعت بالفعل." }
    ]
  }
];

export default function SentencesFoodDrinks() {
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
      <h1 className="page-title">الطعام والشراب (Essen und Trinken)</h1>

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