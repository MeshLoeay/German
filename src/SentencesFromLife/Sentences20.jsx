import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'logic_explanation_cause_and_effect',
    sentences: [
      { id: 1, german: "Das macht Sinn.", arabic: "ده منطقي." },
      { id: 2, german: "Das ergibt Sinn.", arabic: "ده له معنى / منطقي." },
      { id: 3, german: "Das ergibt keinen Sinn.", arabic: "ده مش منطقي." },
      { id: 4, german: "Das ist doch logisch.", arabic: "ده منطقي طبعا." },
      { id: 5, german: "Das ist nachvollziehbar.", arabic: "ده مفهوم ويمكن تفهم أسبابه." },
      { id: 6, german: "Das kann ich verstehen.", arabic: "أقدر أفهم ده." },
      { id: 7, german: "Das liegt daran, dass ...", arabic: "السبب في ده هو..." },
      { id: 8, german: "Das liegt an dir.", arabic: "ده بسببك / الأمر يعتمد عليك، حسب السياق." },
      { id: 9, german: "Es liegt nicht an dir.", arabic: "المشكلة مش منك." },
      { id: 10, german: "Das hat nichts damit zu tun.", arabic: "ده مالوش علاقة بالموضوع." },
      { id: 11, german: "Das hängt damit zusammen.", arabic: "ده مرتبط بالموضوع." },
      { id: 12, german: "Das ist der Grund dafür.", arabic: "ده هو السبب." },
      { id: 13, german: "Aus diesem Grund ...", arabic: "لهذا السبب..." },
      { id: 14, german: "Deswegen ...", arabic: "عشان كده..." },
      { id: 15, german: "Deshalb ...", arabic: "لذلك..." },
      { id: 16, german: "Daher ...", arabic: "ومن هنا / لذلك..." },
      { id: 17, german: "Infolgedessen ...", arabic: "ونتيجة لذلك..." },
      { id: 18, german: "Das führt dazu, dass ...", arabic: "ده بيؤدي إلى إن..." },
      { id: 19, german: "Das macht einen Unterschied.", arabic: "ده بيحدث فرقاً." },
      { id: 20, german: "Das spielt keine Rolle.", arabic: "ده مش بيفرق / مش مهم." },
      { id: 21, german: "Das ist völlig irrelevant.", arabic: "ده غير مهم تماما." },
      { id: 22, german: "Das kommt nicht von ungefähr.", arabic: "ده مش جاي من فراغ." },
      { id: 23, german: "Das hat seinen Grund.", arabic: "فيه سبب كده." },
      { id: 24, german: "Das ist kein Zufall.", arabic: "دي مش صدفة." },
      { id: 25, german: "Das ist quasi unmöglich.", arabic: "ده شبه مستحيل." },
      { id: 26, german: "Das ist leichter gesagt als getan.", arabic: "الكلام أسهل من الفعل." },
      { id: 27, german: "Unter diesen Umständen ...", arabic: "في ظل الظروف دي..." },
      { id: 28, german: "Im Gegensatz dazu ...", arabic: "على النقيض من ذلك..." },
      { id: 29, german: "Einerseits ... andererseits ...", arabic: "من ناحية... ومن ناحية تانية..." },
      { id: 30, german: "Das hängt von der Situation ab.", arabic: "ده بيعتمد على الموقف." },
      { id: 31, german: "Das kommt ganz auf die Umstände an.", arabic: "ده بيعتمد تماما على الظروف." },
      { id: 32, german: "Das ist nicht der Punkt.", arabic: "دي مش النقطة الأساسية." },
      { id: 33, german: "Das tut nichts zur Sache.", arabic: "ده مش له علاقة بالموضوع الأساسي." },
      { id: 34, german: "Darum geht es nicht.", arabic: "ده مش موضوعنا." },
      { id: 35, german: "Das ist nicht entscheidend.", arabic: "ده مش العامل الحاسم." }
    ]
  }
];

export default function Sentences20() {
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
      <h1 className="page-title">المنطق والتفسير والسبب والنتيجة (Logik, Erklärung, Ursache und Wirkung)</h1>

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
