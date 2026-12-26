import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'marriage-relationships',
    sentences: [
      // 1. التعارف والارتباط والخطوبة
      { id: 1, german: "Wir haben uns online kennengelernt.", arabic: "تعرّفنا على بعضنا عبر الإنترنت." },
      { id: 2, german: "Wir kennen uns seit der Schulzeit.", arabic: "نعرف بعضنا منذ أيام المدرسة." },
      { id: 3, german: "Wir sind ein Paar.", arabic: "نحن شريكان." },
      { id: 4, german: "Hast du eine Freundin?", arabic: "هل لديك حبيبة؟" },
      { id: 5, german: "Ich habe einen Freund.", arabic: "لدي حبيب." },
      { id: 6, german: "Er hat eine neue Freundin.", arabic: "لديه حبيبة جديدة." },
      { id: 7, german: "Wann heiratet ihr?", arabic: "متى ستتزوجان؟" },
      { id: 8, german: "Wir verloben uns im Sommer.", arabic: "سنخطب في الصيف." },
      { id: 9, german: "Sie ist meine Verlobte.", arabic: "هي خطيبتي." },
      { id: 10, german: "Er ist mein Verlobter.", arabic: "هو خطيبي." },

      // 2. الزواج وحفل الزفاف والذكرى
      { id: 11, german: "Ich bin verheiratet.", arabic: "أنا متزوج." },
      { id: 12, german: "Wir haben 2025 geheiratet.", arabic: "تزوجنا سنة 2025." },
      { id: 13, german: "Wir sind seit zehn Jahren zusammen.", arabic: "نحن معًا منذ عشر سنوات." },
      { id: 14, german: "Sie ist meine Frau.", arabic: "هي زوجتي." },
      { id: 15, german: "Er ist mein Mann.", arabic: "هو زوجي." },
      { id: 16, german: "Er ist ein guter Ehemann.", arabic: "هو زوج جيد." },
      { id: 17, german: "Sie ist eine liebe Ehefrau.", arabic: "هي زوجة حنونة." },
      { id: 18, german: "Wir planen die Hochzeit.", arabic: "نخطط لحفل الزفاف." },
      { id: 19, german: "Die Hochzeit ist im Juni.", arabic: "الزفاف في يونيو." },
      { id: 20, german: "Wir feiern unsere Hochzeit in Kairo.", arabic: "نحتفل بزفافنا في القاهرة." },
      { id: 21, german: "Wir feiern unseren Jahrestag.", arabic: "نحتفل بعيد زواجنا." },

      // 3. السكن المشترك والحياة اليومية والأطفال
      { id: 22, german: "Wir wollen zusammenziehen.", arabic: "نريد أن نسكن معًا." },
      { id: 23, german: "Meine Frau und ich wohnen zusammen.", arabic: "زوجتي وأنا نسكن معًا." },
      { id: 24, german: "Wir teilen uns die Hausarbeit.", arabic: "نتقاسم أعمال البيت." },
      { id: 25, german: "Mein Mann kocht heute.", arabic: "زوجي يطبخ اليوم." },
      { id: 26, german: "Meine Frau arbeitet bis sechs.", arabic: "زوجتي تعمل حتى السادسة." },
      { id: 27, german: "Wir machen heute einen Ausflug.", arabic: "سنقوم اليوم بنزهة." },
      { id: 28, german: "Wir möchten Kinder bekommen.", arabic: "نريد أن ننجب أطفالًا." },
      { id: 29, german: "Sie erwarten ein Baby.", arabic: "هي حامل بطفل." },
      { id: 30, german: "Sie haben einen gemeinsamen Sohn.", arabic: "لديهما ابن مشترك." },

      // 4. الحب والمودة والتواصل والاهتمام
      { id: 31, german: "Ich liebe dich.", arabic: "أنا أحبك." },
      { id: 32, german: "Ich habe mich verliebt.", arabic: "لقد وقعت في الحب." },
      { id: 33, german: "Sie ist in ihn verliebt.", arabic: "هي مغرمة به." },
      { id: 34, german: "Er ist mein bester Freund.", arabic: "هو أفضل أصدقائي." },
      { id: 35, german: "Er denkt viel an sie.", arabic: "هو يفكر فيها كثيرًا." },
      { id: 36, german: "Sie schreiben sich jeden Tag.", arabic: "يكتبان لبعضهما كل يوم." },
      { id: 37, german: "Ich habe ihr Blumen gekauft.", arabic: "اشتريت لها زهورًا." },
      { id: 38, german: "Vertrauen ist sehr wichtig.", arabic: "الثقة مهمة جدًا." },
      { id: 39, german: "Wir reden offen miteinander.", arabic: "نتحدث مع بعضنا بصراحة." },

      // 5. الخلافات والانفصال والطلاق والوحدة
      { id: 40, german: "Die Beziehung ist schwierig.", arabic: "العلاقة صعبة." },
      { id: 41, german: "Wir streiten uns manchmal.", arabic: "نتشاجر أحيانًا." },
      { id: 42, german: "Wir vertragen uns wieder.", arabic: "نتصالح من جديد." },
      { id: 43, german: "Er verlässt sie.", arabic: "هو يتركها." },
      { id: 44, german: "Wir leben getrennt.", arabic: "نحن نعيش منفصلين." },
      { id: 45, german: "Sie haben sich letztes Jahr getrennt.", arabic: "انفصلا في العام الماضي." },
      { id: 46, german: "Sie möchte sich scheiden lassen.", arabic: "تريد أن تنفصل بالطلاق." },
      { id: 47, german: "Er ist geschieden.", arabic: "هو مطلق." },
      { id: 48, german: "Sie sucht einen Partner.", arabic: "هي تبحث عن شريك." },
      { id: 49, german: "Ich bin seit einem Jahr allein.", arabic: "أنا وحدي منذ سنة." },
      { id: 50, german: "Ich wünsche dir viel Glück.", arabic: "أتمنى لك حظًا سعيدًا." }
    ]
  }
];

export default function SentencesMarriageRelationships() {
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
      <h1 className="page-title">الزواج والعلاقات باللغة الألمانية</h1>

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