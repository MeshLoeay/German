import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'housework-cleaning',
    sentences: [
      // 1. الملابس والغسيل والتنشيف والكوي
      { id: 1, german: "Ich wasche die Wäsche.", arabic: "سأغسل الملابس." },
      { id: 2, german: "Die Wäsche ist schmutzig.", arabic: "الملابس متسخة." },
      { id: 3, german: "Die Wäsche ist trocken.", arabic: "الملابس جفت." },
      { id: 4, german: "Ich hänge die Wäsche auf.", arabic: "سأعلق الملابس." },
      { id: 5, german: "Ich bügele meine Hemden.", arabic: "أكوي قمصاني." },
      { id: 6, german: "Ich muss noch bügeln.", arabic: "لا يزال عليّ الكوي." },
      { id: 7, german: "Die Kleidung liegt im Schrank.", arabic: "الملابس في الخزانة." },
      { id: 8, german: "Ich wechsle die Bettwäsche.", arabic: "سأغير ملاءات السرير." },
      { id: 9, german: "Das Handtuch ist nass.", arabic: "المنشفة مبللة." },

      // 2. الأطباق والمطبخ والثلاجة
      { id: 10, german: "Ich spüle das Geschirr.", arabic: "سأغسل الأطباق." },
      { id: 11, german: "Das Geschirr ist noch schmutzig.", arabic: "الأطباق لا تزال متسخة." },
      { id: 12, german: "Der Abwasch ist erledigt.", arabic: "غسيل الأطباق انتهى." },
      { id: 13, german: "Der Geschirrspüler ist voll.", arabic: "غسالة الأطباق ممتلئة." },
      { id: 14, german: "Die Spülmaschine läuft.", arabic: "غسالة الأطباق تعمل." },
      { id: 15, german: "Ich räume die Küche auf.", arabic: "سأرتب المطبخ." },
      { id: 16, german: "Ich mache die Küche sauber.", arabic: "سأنظف المطبخ." },
      { id: 17, german: "Die Küche riecht gut.", arabic: "المطبخ رائحته طيبة." },
      { id: 18, german: "Der Kühlschrank ist leer.", arabic: "الثلاجة فارغة." },

      // 3. القمامة وإخراجها
      { id: 19, german: "Kannst du den Müll rausbringen?", arabic: "هل يمكنك إخراج القمامة؟" },
      { id: 20, german: "Ich muss den Müll rausbringen.", arabic: "يجب أن أخرج القمامة." },
      { id: 21, german: "Der Müll muss raus.", arabic: "القمامة يجب أن تخرج." },
      { id: 22, german: "Wo steht die Mülltonne?", arabic: "أين حاوية القمامة؟" },
      { id: 23, german: "Wir trennen den Müll.", arabic: "نفصل القمامة." },

      // 4. النوافذ والأرضيات والكنس
      { id: 24, german: "Ich putze die Fenster am Samstag.", arabic: "أنظف النوافذ يوم السبت." },
      { id: 25, german: "Ich habe die Fenster geputzt.", arabic: "نظفت النوافذ." },
      { id: 26, german: "Das Fenster ist schmutzig.", arabic: "النافذة متسخة." },
      { id: 27, german: "Der Boden muss gewischt werden.", arabic: "يجب مسح الأرضية." },
      { id: 28, german: "Ich sauge den Teppich.", arabic: "سأكنس السجادة بالمكنسة الكهربائية." },
      { id: 29, german: "Wo ist der Staubsauger?", arabic: "أين المكنسة الكهربائية؟" },
      { id: 30, german: "Kannst du bitte saugen?", arabic: "هل يمكنك الكنس من فضلك؟" },
      { id: 31, german: "Ich brauche einen neuen Besen.", arabic: "أحتاج مكنسة يد جديدة." },
      { id: 32, german: "Ich habe Staub gewischt.", arabic: "مسحت الغبار." },

      // 5. الحمام والبالوعة
      { id: 33, german: "Das Bad muss gereinigt werden.", arabic: "يجب تنظيف الحمام." },
      { id: 34, german: "Das Bad riecht schlecht.", arabic: "الحمام رائحته سيئة." },
      { id: 35, german: "Der Abfluss ist verstopft.", arabic: "البالوعة مسدودة." },
      { id: 36, german: "Der Eimer ist im Bad.", arabic: "الدلو في الحمام." },

      // 6. التنظيف العام والوقت والأدوات
      { id: 37, german: "Ich muss heute putzen.", arabic: "يجب أن أنظف اليوم." },
      { id: 38, german: "Wir putzen samstags.", arabic: "ننظف أيام السبت." },
      { id: 39, german: "Ich habe keine Zeit zum Putzen.", arabic: "ليس لدي وقت للتنظيف." },
      { id: 40, german: "Ich habe vergessen zu putzen.", arabic: "نسيت أن أنظف." },
      { id: 41, german: "Ich habe genug geputzt.", arabic: "نظفت بما يكفي." },
      { id: 42, german: "Ich kaufe Putzmittel.", arabic: "سأشتري مواد التنظيف." },
      { id: 43, german: "Ich brauche einen Lappen.", arabic: "أحتاج قطعة قماش." },

      // 7. الغرف والأثاث والترتيب النهائي
      { id: 44, german: "Das Zimmer ist unordentlich.", arabic: "الغرفة غير مرتبة." },
      { id: 45, german: "Wir müssen aufräumen.", arabic: "يجب أن نرتب." },
      { id: 46, german: "Ich habe das Sofa gereinigt.", arabic: "نظفت الأريكة." },
      { id: 47, german: "Ich hänge die Bilder auf.", arabic: "سأعلق الصور." },
      { id: 48, german: "Ich wasche die Hände.", arabic: "أغسل يدي." },
      { id: 49, german: "Die Kinder helfen mir.", arabic: "الأطفال يساعدونني." },
      { id: 50, german: "Alles ist sauber und ordentlich.", arabic: "كل شيء نظيف ومرتب." }
    ]
  }
];

export default function SentencesHouseworkCleaning() {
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
      <h1 className="page-title">الأعمال المنزلية والتنظيف باللغة الألمانية</h1>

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