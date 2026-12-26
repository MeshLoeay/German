import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'problems-feelings-home',
    sentences: [
      // 1. المشاكل المنزلية والمالية والعمل والالتزامات
      { id: 1, german: "Wir haben ein Problem zu Hause.", arabic: "لدينا مشكلة في البيت." },
      { id: 2, german: "Wir haben finanzielle Probleme.", arabic: "لدينا مشاكل مالية." },
      { id: 3, german: "Er hat die Rechnung nicht bezahlt.", arabic: "لم يدفع الفاتورة." },
      { id: 4, german: "Ich arbeite zu viel.", arabic: "أنا أعمل كثيرًا جدًا." },
      { id: 5, german: "Er ist oft nicht zu Hause.", arabic: "هو غالبًا ليس في البيت." },
      { id: 6, german: "Die Kinder sind heute schwierig.", arabic: "الأطفال صعبون اليوم." },
      { id: 7, german: "Wir müssen die Kinder abholen.", arabic: "يجب أن نأخذ الأطفال." },

      // 2. الحوار والمواجهة والعتاب والاعتذار
      { id: 8, german: "Wir müssen darüber reden.", arabic: "يجب أن نتحدث عن ذلك." },
      { id: 9, german: "Wir müssen offen darüber sprechen.", arabic: "يجب أن نتحدث في الأمر بصراحة." },
      { id: 10, german: "Ich habe Angst vor dem Gespräch.", arabic: "أخاف من هذه المحادثة." },
      { id: 11, german: "Wir können das klären.", arabic: "يمكننا توضيح ذلك." },
      { id: 12, german: "Er versteht mich nicht.", arabic: "هو لا يفهمني." },
      { id: 13, german: "Sie versteht meine Situation.", arabic: "هي تفهم موقفي." },
      { id: 14, german: "Ich habe dir nicht zugehört.", arabic: "لم أستمع إليك." },
      { id: 15, german: "Das war nicht meine Absicht.", arabic: "لم يكن ذلك قصدي." },
      { id: 16, german: "Ich habe die Blumen vergessen.", arabic: "نسيت الزهور." },

      // 3. الخلافات والصمت والغضب والخذلان
      { id: 17, german: "Wir streiten zu viel.", arabic: "نتشاجر كثيرًا." },
      { id: 18, german: "Wir haben uns gestritten.", arabic: "تخاصمنا." },
      { id: 19, german: "Die Stimmung ist schlecht.", arabic: "المزاج سيئ." },
      { id: 20, german: "Er schweigt den ganzen Abend.", arabic: "هو صامت طوال المساء." },
      { id: 21, german: "Ich habe mich geärgert.", arabic: "لقد غضبت." },
      { id: 22, german: "Sie ist wütend auf mich.", arabic: "هي غاضبة مني." },
      { id: 23, german: "Er hat mich enttäuscht.", arabic: "لقد خيّب أملي." },
      { id: 24, german: "Sie hat mir nicht die Wahrheit gesagt.", arabic: "لم تخبرني الحقيقة." },
      { id: 25, german: "Ich kann ihm nicht vertrauen.", arabic: "لا أستطيع أن أثق به." },
      { id: 26, german: "Wir haben uns auseinandergelebt.", arabic: "لقد تباعدنا عن بعضنا." },

      // 4. التهدئة والاعتذار والتصالح والمسامحة
      { id: 27, german: "Bitte bleib ruhig und hör zu.", arabic: "من فضلك اهدأ واستمع." },
      { id: 28, german: "Bitte beruhige dich!", arabic: "من فضلك اهدأ!" },
      { id: 29, german: "Ich bin dir nicht böse.", arabic: "أنا لست غاضبًا منك." },
      { id: 30, german: "Ich habe mich entschuldigt.", arabic: "لقد اعتذرت." },
      { id: 31, german: "Er hat mir verziehen.", arabic: "لقد سامحني." },
      { id: 32, german: "Wir haben uns versöhnt.", arabic: "تصالحنا." },

      // 5. المشاعر السلبية والتعب والوحدة والقلق
      { id: 33, german: "Ich fühle mich nicht gut.", arabic: "لا أشعر أنني بخير." },
      { id: 34, german: "Er ist heute sehr müde.", arabic: "هو متعب جدًا اليوم." },
      { id: 35, german: "Ich habe keine Kraft mehr.", arabic: "لم تعد لدي قوة." },
      { id: 36, german: "Sie ist traurig.", arabic: "هي حزينة." },
      { id: 37, german: "Sie hat geweint.", arabic: "هي بكت." },
      { id: 38, german: "Sie fühlt sich allein.", arabic: "هي تشعر بالوحدة." },
      { id: 39, german: "Sie macht sich Sorgen.", arabic: "هي قلقة." },

      // 6. الاحتياج للنصيحة والراحة والوقت
      { id: 40, german: "Ich brauche einen Rat von dir.", arabic: "أحتاج نصيحة منك." },
      { id: 41, german: "Ich brauche etwas Ruhe.", arabic: "أحتاج بعض الهدوء." },
      { id: 42, german: "Ich brauche Zeit für mich.", arabic: "أحتاج وقتًا لنفسي." },
      { id: 43, german: "Wir brauchen mehr Zeit zusammen.", arabic: "نحتاج وقتًا أكبر معًا." },

      // 7. الدعم والامتنان والدفء العائلي والأمل
      { id: 44, german: "Er hilft mir immer.", arabic: "هو يساعدني دائمًا." },
      { id: 45, german: "Ich bin sehr dankbar.", arabic: "أنا ممتن جدًا." },
      { id: 46, german: "Ich fühle mich zu Hause wohl.", arabic: "أشعر بالراحة في البيت." },
      { id: 47, german: "Wir machen heute einen ruhigen Abend.", arabic: "سنقضي مساءً هادئًا اليوم." },
      { id: 48, german: "Ich liebe meine Familie sehr.", arabic: "أحب عائلتي جدًا." },
      { id: 49, german: "Wir halten zusammen.", arabic: "نحن متماسكون." },
      { id: 50, german: "Alles wird wieder gut.", arabic: "كل شيء سيعود بخير." }
    ]
  }
];

export default function SentencesProblemsFeelingsHome() {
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
      <h1 className="page-title">المشاكل والمشاعر في المنزل (Probleme und Gefühle zu Hause)</h1>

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