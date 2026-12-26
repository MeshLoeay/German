import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'children',
    sentences: [
      // 1. الأسرة والرضيع والحضانة والمدرسة
      { id: 1, german: "Wir haben zwei Kinder.", arabic: "لدينا طفلان." },
      { id: 2, german: "Wir erziehen unsere Kinder selbst.", arabic: "نحن نربي أطفالنا بأنفسنا." },
      { id: 3, german: "Wir sind stolz auf unsere Kinder.", arabic: "نحن فخورون بأطفالنا." },
      { id: 4, german: "Unser Sohn ist drei Jahre alt.", arabic: "ابننا عمره ثلاث سنوات." },
      { id: 5, german: "Unsere Tochter geht in den Kindergarten.", arabic: "ابنتنا تذهب إلى الحضانة." },
      { id: 6, german: "Wir haben einen Babysitter.", arabic: "لدينا جليسة أطفال." },
      { id: 7, german: "Wir haben einen Kinderwagen gekauft.", arabic: "اشترينا عربة أطفال." },
      { id: 8, german: "Das Baby schläft endlich.", arabic: "الطفل الرضيع نام أخيرًا." },
      { id: 9, german: "Das Baby hat Hunger.", arabic: "الطفل الرضيع جائع." },
      { id: 10, german: "Sie hat ihren ersten Schultag.", arabic: "لديها يومها الأول في المدرسة." },
      { id: 11, german: "Ich bringe die Kinder zur Schule.", arabic: "أوصل الأطفال إلى المدرسة." },
      { id: 12, german: "Ich hole ihn um zwei ab.", arabic: "سأذهب لأخذه في الثانية." },
      { id: 13, german: "Er lernt Deutsch in der Schule.", arabic: "هو يتعلم الألمانية في المدرسة." },

      // 2. الواجبات والقراءة والنوم والاستيقاظ
      { id: 14, german: "Die Kinder machen Hausaufgaben.", arabic: "الأطفال يعملون الواجبات المنزلية." },
      { id: 15, german: "Hast du die Hausaufgaben gemacht?", arabic: "هل عملت الواجبات؟" },
      { id: 16, german: "Er kann schon lesen.", arabic: "هو يستطيع القراءة بالفعل." },
      { id: 17, german: "Wir lesen ihm eine Geschichte vor.", arabic: "نقرأ له قصة." },
      { id: 18, german: "Er muss um acht ins Bett.", arabic: "يجب أن ينام في الثامنة." },
      { id: 19, german: "Das Kind schläft schon.", arabic: "الطفل نائم بالفعل." },
      { id: 20, german: "Wir müssen früh aufstehen.", arabic: "يجب أن نستيقظ مبكرًا." },
      { id: 21, german: "Die Kinder sind müde.", arabic: "الأطفال متعبون." },

      // 3. اللعب والحديقة والترفيه والمصروف
      { id: 22, german: "Er spielt mit dem Ball.", arabic: "هو يلعب بالكرة." },
      { id: 23, german: "Er spielt gern Fußball.", arabic: "يحب لعب كرة القدم." },
      { id: 24, german: "Er will noch spielen.", arabic: "هو يريد أن يلعب أكثر." },
      { id: 25, german: "Die Kinder spielen im Garten.", arabic: "الأطفال يلعبون في الحديقة." },
      { id: 26, german: "Wir gehen in den Park.", arabic: "نذهب إلى الحديقة." },
      { id: 27, german: "Sie möchte ein Fahrrad.", arabic: "تريد دراجة." },
      { id: 28, german: "Sie malt ein Bild.", arabic: "هي ترسم صورة." },
      { id: 29, german: "Wir schauen einen Zeichentrickfilm.", arabic: "سنشاهد فيلم كرتون." },
      { id: 30, german: "Wir geben ihm Taschengeld.", arabic: "نعطيه مصروفًا." },
      { id: 31, german: "Wir kaufen neue Kleidung für die Kinder.", arabic: "نشتري ملابس جديدة للأطفال." },

      // 4. السلوك والمشاعر والتفاعل
      { id: 32, german: "Er ist ein braves Kind.", arabic: "هو طفل مؤدب." },
      { id: 33, german: "Wir loben ihn oft.", arabic: "نمدحه كثيرًا." },
      { id: 34, german: "Sie ist sehr ruhig.", arabic: "هي هادئة جدًا." },
      { id: 35, german: "Sie ist sehr neugierig.", arabic: "هي فضولية جدًا." },
      { id: 36, german: "Er teilt gern mit anderen.", arabic: "يحب المشاركة مع الآخرين." },
      { id: 37, german: "Sie streiten um das Spielzeug.", arabic: "يتشاجران على اللعبة." },
      { id: 38, german: "Sie schreit zu laut.", arabic: "هي تصرخ بصوت عالٍ جدًا." },
      { id: 39, german: "Die Kinder lachen laut.", arabic: "الأطفال يضحكون بصوت عالٍ." },
      { id: 40, german: "Das Kind weint.", arabic: "الطفل يبكي." },
      { id: 41, german: "Er hat Angst im Dunkeln.", arabic: "هو يخاف في الظلام." },
      { id: 42, german: "Sie hilft ihrer Mutter.", arabic: "هي تساعد أمها." },

      // 5. الصحة والعناية والسلامة اليومية
      { id: 43, german: "Sie hat Hunger.", arabic: "هي جائعة." },
      { id: 44, german: "Das Kind hat Fieber.", arabic: "الطفل مصاب بحمى." },
      { id: 45, german: "Er hat einen Zahn verloren.", arabic: "لقد فقد سنًا." },
      { id: 46, german: "Er muss die Zähne putzen.", arabic: "يجب أن ينظف أسنانه." },
      { id: 47, german: "Sie lernt laufen.", arabic: "هي تتعلم المشي." },
      { id: 48, german: "Er hat sich wehgetan.", arabic: "لقد أصاب نفسه." },
      { id: 49, german: "Bitte sei vorsichtig!", arabic: "من فضلك كن حذرًا!" },
      { id: 50, german: "Er hat seine Jacke vergessen.", arabic: "نسي سترته." }
    ]
  }
];

export default function SentencesChildren() {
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
      <h1 className="page-title">الأطفال والتربية باللغة الألمانية</h1>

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