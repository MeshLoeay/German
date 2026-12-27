import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'cooking-only',
    sentences: [
      // 1. من يطبخ والمساعدة والوصفات والكميات
      { id: 1, german: "Was kochst du?", arabic: "ماذا تطبخ؟" },
      { id: 2, german: "Ich koche heute Abend.", arabic: "سأطبخ هذا المساء." },
      { id: 3, german: "Ich koche morgen für Freunde.", arabic: "سأطبخ غدًا للأصدقاء." },
      { id: 4, german: "Ich koche gern Pasta.", arabic: "أحب طهي المعكرونة." },
      { id: 5, german: "Ich koche mit wenig Fett.", arabic: "أطبخ بقليل من الدهون." },
      { id: 6, german: "Wer kocht heute das Mittagessen?", arabic: "من سيطبخ الغداء اليوم؟" },
      { id: 7, german: "Mein Vater kocht heute.", arabic: "أبي سيطبخ اليوم." },
      { id: 8, german: "Ich helfe ihm in der Küche.", arabic: "أساعده في المطبخ." },
      { id: 9, german: "Meine Mutter macht einen frischen Salat.", arabic: "أمي تحضر سلطة طازجة." },
      { id: 10, german: "Meine Mutter kocht heute Gemüsesuppe.", arabic: "أمي تطبخ اليوم شوربة خضار." },
      { id: 11, german: "Das Rezept ist einfach.", arabic: "الوصفة بسيطة." },
      { id: 12, german: "Wie viel Mehl brauchst du?", arabic: "كم تحتاج من الطحين؟" },
      { id: 13, german: "Wie lange muss das kochen?", arabic: "كم يجب أن يُسلق؟" },
      { id: 14, german: "Ich habe genug gekocht.", arabic: "طبخت بما يكفي." },

      // 2. غسل وتقطيع وتقشير المكونات والسلامة
      { id: 15, german: "Zuerst wasche ich das Gemüse.", arabic: "أغسل الخضروات أولًا." },
      { id: 16, german: "Danach schneide ich die Tomaten.", arabic: "بعد ذلك أقطع الطماطم." },
      { id: 17, german: "Ich schneide die Zwiebeln.", arabic: "أقطع البصل." },
      { id: 18, german: "Ich schneide die Zwiebeln klein.", arabic: "أقطع البصل إلى قطع صغيرة." },
      { id: 19, german: "Ich schäle die Kartoffeln.", arabic: "أقشر البطاطس." },
      { id: 20, german: "Ich habe die Kartoffeln geschält.", arabic: "قشرت البطاطس." },
      { id: 21, german: "Ich habe mich geschnitten.", arabic: "جرحت نفسي." },

      // 3. الأدوات والأواني والموقد والفرن
      { id: 22, german: "Bitte gib mir das Messer.", arabic: "من فضلك أعطني السكين." },
      { id: 23, german: "Ich brauche eine große Schüssel.", arabic: "أحتاج إلى وعاء كبير." },
      { id: 24, german: "Ich brauche einen Topf.", arabic: "أحتاج قدرًا." },
      { id: 25, german: "Wo ist der große Topf?", arabic: "أين القدر الكبير؟" },
      { id: 26, german: "Das Wasser im Topf kocht schon.", arabic: "الماء في القدر يغلي بالفعل." },
      { id: 27, german: "Ich habe zu viel Wasser genommen.", arabic: "أخذت ماءً كثيرًا." },
      { id: 28, german: "Wo ist der Schneebesen?", arabic: "أين المضرب اليدوي؟" },
      { id: 29, german: "Die Pfanne ist heiß.", arabic: "المقلاة ساخنة." },
      { id: 30, german: "Die Pfanne steht auf dem Herd.", arabic: "المقلاة موجودة على الموقد." },
      { id: 31, german: "Der Herd ist kaputt.", arabic: "الموقد معطل." },
      { id: 32, german: "Der Ofen ist schon warm.", arabic: "الفرن دافئ بالفعل." },

      // 4. القلي والخبز والعجين والزيت
      { id: 33, german: "Wir brauchen etwas Öl zum Braten.", arabic: "نحتاج إلى بعض الزيت للقلي." },
      { id: 34, german: "Ich habe kein Öl mehr.", arabic: "لم يتبقَّ عندي زيت." },
      { id: 35, german: "Ich brate ein Ei in der Pfanne.", arabic: "أقلي بيضة في المقلاة." },
      { id: 36, german: "Ich brauche zwei Eier.", arabic: "أحتاج بيضتين." },
      { id: 37, german: "Das Fleisch muss noch braten.", arabic: "اللحم يحتاج شويًا." },
      { id: 38, german: "Der Fisch ist noch nicht gar.", arabic: "السمك لم ينضج بعد." },
      { id: 39, german: "Das Gemüse ist schon gar.", arabic: "الخضروات نضجت بالفعل." },
      { id: 40, german: "Der Reis kocht zu lange.", arabic: "الأرز يُسلق مدة طويلة." },
      { id: 41, german: "Wir brauchen Mehl, Eier und Milch.", arabic: "نحتاج إلى دقيق وبيض وحليب." },
      { id: 42, german: "Der Teig ist fertig.", arabic: "العجين جاهز." },
      { id: 43, german: "Ich backe einen Kuchen.", arabic: "سأخبز كعكة." },
      { id: 44, german: "Der Kuchen ist im Backofen.", arabic: "الكعكة في الفرن." },
      { id: 45, german: "Der Kuchen ist im Ofen.", arabic: "الكعكة في الفرن." },
      { id: 46, german: "Die Küche riecht nach frischem Brot.", arabic: "رائحة المطبخ تفوح بالخبز الطازج." },
      { id: 47, german: "Die Küche riecht nach Knoblauch.", arabic: "المطبخ رائحته ثوم." },

      // 5. التتبيل والصلصة والملح والفلفل والتذوق
      { id: 48, german: "Bitte gib mir den Pfeffer.", arabic: "من فضلك أعطني الفلفل الأسود." },
      { id: 49, german: "Das Essen braucht noch etwas Pfeffer.", arabic: "الطعام يحتاج إلى قليل من الفلفل الأسود." },
      { id: 50, german: "Ich habe das Salz vergessen.", arabic: "نسيت الملح." },
      { id: 51, german: "Die Suppe braucht noch Salz.", arabic: "الشوربة تحتاج ملحًا." },
      { id: 52, german: "Ich rühre die Soße um.", arabic: "أحرك الصلصة." },
      { id: 53, german: "Ich probiere die Soße.", arabic: "سأتذوق الصلصة." },
      { id: 54, german: "Es schmeckt zu salzig.", arabic: "طعمه مالح جدًا." },
      { id: 55, german: "Ich habe das Essen verbrannt.", arabic: "أحرقت الطعام." },
      { id: 56, german: "Das Essen riecht gut.", arabic: "رائحة الطعام طيبة." },
      { id: 57, german: "Das Essen ist lecker.", arabic: "الطعام لذيذ." },
      { id: 58, german: "Das Essen ist noch warm.", arabic: "الطعام لا يزال دافئًا." },

      // 6. الجاهزية وتجهيز الطاولة والأطباق والتنظيف
      { id: 59, german: "Das Essen ist gleich fertig.", arabic: "الطعام سيكون جاهزًا بعد قليل." },
      { id: 60, german: "Der Tisch ist schon gedeckt.", arabic: "الطاولة مجهزة بالفعل." },
      { id: 61, german: "Ich decke den Tisch.", arabic: "سأجهز المائدة." },
      { id: 62, german: "Wo sind die Teller?", arabic: "أين الأطباق؟" },
      { id: 63, german: "Ich brauche eine Gabel.", arabic: "أحتاج شوكة." },
      { id: 64, german: "Wir essen um sieben Uhr.", arabic: "نأكل في السابعة." },
      { id: 65, german: "Ich spüle danach das Geschirr.", arabic: "سأغسل الأطباق بعد ذلك." },
      { id: 66, german: "Ich muss die Küche aufräumen.", arabic: "يجب أن أرتب المطبخ." }
    ]
  }
];

export default function SentencesCookingOnly() {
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
      <h1 className="page-title">الطبخ والمطبخ (Kochen)</h1>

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