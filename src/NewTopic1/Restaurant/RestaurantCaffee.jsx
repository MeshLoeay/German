import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'cafe',
    sentences: [
      // 1. المقهى والموقع والمواعيد والجلوس
      { id: 1, german: "Wir treffen uns im Café.", arabic: "نلتقي في المقهى." },
      { id: 2, german: "Das Café liegt im Zentrum.", arabic: "المقهى في المركز." },
      { id: 3, german: "Das Café ist gemütlich.", arabic: "المقهى مريح." },
      { id: 4, german: "Das Café hat eine Terrasse.", arabic: "المقهى به تراس." },
      { id: 5, german: "Wir sitzen draußen.", arabic: "نجلس في الخارج." },
      { id: 6, german: "Das Café schließt um sechs.", arabic: "المقهى يغلق في السادسة." },
      { id: 7, german: "Das Café ist heute geschlossen.", arabic: "المقهى مغلق اليوم." },
      { id: 8, german: "Wir haben einen Tisch reserviert.", arabic: "حجزنا طاولة." },
      { id: 9, german: "Der Tisch am Fenster ist frei.", arabic: "الطاولة عند النافذة فارغة." },
      { id: 10, german: "Die Tische sind alle besetzt.", arabic: "كل الطاولات مشغولة." },
      { id: 11, german: "Ich habe keinen Platz gefunden.", arabic: "لم أجد مكانًا." },
      { id: 12, german: "Ich habe zwei Stunden gewartet.", arabic: "انتظرت ساعتين." },
      { id: 13, german: "Wir bleiben eine Stunde.", arabic: "سنبقى ساعة." },
      { id: 14, german: "Wir haben lange im Café gesessen.", arabic: "جلسنا طويلًا في المقهى." },

      // 2. القهوة والشاي والمشروبات
      { id: 15, german: "Ich möchte einen Kaffee.", arabic: "أريد قهوة." },
      { id: 16, german: "Ich bestelle einen Cappuccino.", arabic: "سأطلب كابتشينو." },
      { id: 17, german: "Ich nehme einen Kaffee mit Milch.", arabic: "سآخذ قهوة بالحليب." },
      { id: 18, german: "Mit Milch und Zucker, bitte.", arabic: "بالحليب والسكر من فضلك." },
      { id: 19, german: "Der Zucker steht auf dem Tisch.", arabic: "السكر على الطاولة." },
      { id: 20, german: "Ich möchte etwas ohne Zucker.", arabic: "أريد شيئًا بدون سكر." },
      { id: 21, german: "Der Kaffee ist zu heiß.", arabic: "القهوة ساخنة جدًا." },
      { id: 22, german: "Der Kaffee ist lauwarm.", arabic: "القهوة فاترة." },
      { id: 23, german: "Der Kaffee schmeckt bitter.", arabic: "طعم القهوة مُر." },
      { id: 24, german: "Ich bestelle noch einen Kaffee.", arabic: "سأطلب قهوة أخرى." },
      { id: 25, german: "Ich möchte noch einen Tee.", arabic: "أريد شايًا آخر." },
      { id: 26, german: "Ein Glas Orangensaft, bitte.", arabic: "كوب عصير برتقال من فضلك." },
      { id: 27, german: "Der Saft ist frisch gepresst.", arabic: "العصير معصور طازجًا." },
      { id: 28, german: "Das Wasser ist ohne Kohlensäure.", arabic: "الماء بدون غاز." },
      { id: 29, german: "Ich trinke keinen Alkohol.", arabic: "أنا لا أشرب الكحول." },
      { id: 30, german: "Ich habe genug getrunken.", arabic: "شربت بما يكفي." },

      // 3. الكعك والحلويات والمثلجات
      { id: 31, german: "Ich habe keinen Hunger.", arabic: "لست جائعًا." },
      { id: 32, german: "Möchtest du etwas Süßes?", arabic: "هل تريد شيئًا حلوًا؟" },
      { id: 33, german: "Ein Stück Kuchen, bitte.", arabic: "قطعة كعكة من فضلك." },
      { id: 34, german: "Der Kuchen ist frisch gebacken.", arabic: "الكعكة خُبزت طازجة." },
      { id: 35, german: "Der Kuchen ist schon ausverkauft.", arabic: "الكعكة نفدت بالفعل." },
      { id: 36, german: "Der Kuchen ist zu süß für mich.", arabic: "الكعكة حلوة جدًا بالنسبة لي." },
      { id: 37, german: "Ich möchte ein Stück Torte.", arabic: "أريد قطعة تورتة." },
      { id: 38, german: "Ich nehme die Schokoladentorte.", arabic: "سآخذ تورتة الشوكولاتة." },
      { id: 39, german: "Die Schokolade ist sehr süß.", arabic: "الشوكولاتة حلوة جدًا." },
      { id: 40, german: "Ich nehme ein Eis mit Schokolade.", arabic: "سآخذ مثلجات بالشوكولاتة." },
      { id: 41, german: "Das Eis gibt es in vielen Sorten.", arabic: "المثلجات متوفرة بأنواع كثيرة." },
      { id: 42, german: "Das Eis schmilzt schnell.", arabic: "المثلجات تذوب بسرعة." },
      { id: 43, german: "Der Nachtisch ist lecker.", arabic: "الحلوى لذيذة." },

      // 4. الخدمة والأدوات والدفع والعودة
      { id: 44, german: "Die Bedienung ist sehr nett.", arabic: "الخدمة لطيفة جدًا." },
      { id: 45, german: "Der Kellner hat sich entschuldigt.", arabic: "النادل اعتذر." },
      { id: 46, german: "Ich brauche einen Löffel.", arabic: "أحتاج ملعقة." },
      { id: 47, german: "Möchten Sie noch etwas?", arabic: "هل تريدون شيئًا آخر؟" },
      { id: 48, german: "Wir zahlen zusammen.", arabic: "سندفع معًا." },
      { id: 49, german: "Ich möchte mit Karte bezahlen.", arabic: "أريد الدفع بالبطاقة." },
      { id: 50, german: "Ich komme morgen wieder.", arabic: "سأعود غدًا." }
    ]
  }
];

export default function SentencesCafe() {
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
      <h1 className="page-title">المقهى (Im Café)</h1>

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