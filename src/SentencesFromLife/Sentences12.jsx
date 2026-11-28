import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'doubt_trust_and_lies',
    sentences: [
      { id: 1, german: "Ich vertraue dir.", arabic: "أنا بثق فيك." },
      { id: 2, german: "Du kannst mir vertrauen.", arabic: "تقدر تثق فيا." },
      { id: 3, german: "Ich vertraue dir blind.", arabic: "أنا بثق فيك ثقة عمياء." },
      { id: 4, german: "Ich habe mein Vertrauen verloren.", arabic: "فقدت ثقتي." },
      { id: 5, german: "Ich kann dir nicht mehr vertrauen.", arabic: "مبقيتش قادر أثق فيك." },
      { id: 6, german: "Ich zweifle daran.", arabic: "أنا شاكك في ده." },
      { id: 7, german: "Ich habe meine Zweifel.", arabic: "عندي شكوكي." },
      { id: 8, german: "Bist du dir sicher?", arabic: "هل أنت متأكد؟" },
      { id: 9, german: "Da bin ich mir nicht so sicher.", arabic: "أنا مش متأكد من النقطة دي." },
      { id: 10, german: "Das glaube ich dir nicht.", arabic: "أنا مش مصدقك." },
      { id: 11, german: "Das kauf ich dir nicht ab.", arabic: "مش مصدق كلامك (عامية)." },
      { id: 12, german: "Du lügst mich an.", arabic: "أنت بتكدب علي." },
      { id: 13, german: "Lüg mich nicht an!", arabic: "متكدبش علي!" },
      { id: 14, german: "Sei ehrlich zu mir!", arabic: "خليك صريح معايا!" },
      { id: 15, german: "Sag mir die Wahrheit!", arabic: "قولي الحقيقة!" },
      { id: 16, german: "Ich sage dir die Wahrheit.", arabic: "أنا بقولك الحقيقة." },
      { id: 17, german: "Die Wahrheit kommt immer ans Licht.", arabic: "الحقيقة دايما بتظهر للنور." },
      { id: 18, german: "Die Wahrheit wird ans Licht kommen.", arabic: "الحقيقة هتظهر للنور." },
      { id: 19, german: "Ich wurde betrogen.", arabic: "اتنصب علي / تعرضت للخداع." },
      { id: 20, german: "Du hast mich enttäuscht.", arabic: "أنت خيبت أملي." },
      { id: 21, german: "Ich hätte das nicht von dir erwartet.", arabic: "مكنتش أتوقع منك كده." },
      { id: 22, german: "Das hätte ich dir nicht zugetraut.", arabic: "مكنتش أتصور إنك ممكن تعمل كده." },
      { id: 23, german: "Ich habe mich in dir getäuscht.", arabic: "أنا كنت غلطان في حكمي عليك." },
      { id: 24, german: "Du hast mich hinters Licht geführt.", arabic: "أنت خدعتني." },
      { id: 25, german: "Ich lasse mich nicht täuschen.", arabic: "مش هسمح لحد يخدعني." },
      { id: 26, german: "Das ergibt keinen Sinn.", arabic: "الكلام ده مش منطقي." },
      { id: 27, german: "Irgendetwas stimmt hier nicht.", arabic: "في حاجة مش مضبوطة هنا." },
      { id: 28, german: "Ich habe ein komisches Gefühl dabei.", arabic: "عندي إحساس غريب تجاه الموضوع ده." },
      { id: 29, german: "Ich traue der Sache nicht.", arabic: "أنا مش مطمئن للموضوع ده." },
      { id: 30, german: "Man kann nie wissen.", arabic: "الواحد عمره ما يقدر يعرف." },
      { id: 31, german: "Wer weiß?", arabic: "مين عارف؟" }
    ]
  }
];

export default function Sentences12() {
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
          width: 22px;
          height: 22px;
          border-radius: 50%;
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
      <h1 className="page-title">الشك والثقة والكذب والخداع (Zweifel, Vertrauen, Lügen und Täuschung)</h1>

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
