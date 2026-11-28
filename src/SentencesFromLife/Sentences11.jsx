import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'mistakes_and_apologies',
    sentences: [
      { id: 1, german: "Das war mein Fehler.", arabic: "ده كان خطئي." },
      { id: 2, german: "Ich habe einen Fehler gemacht.", arabic: "أنا ارتكبت خطأً." },
      { id: 3, german: "Das tut mir leid.", arabic: "أنا آسف." },
      { id: 4, german: "Entschuldige bitte.", arabic: "سامحني من فضلك." },
      { id: 5, german: "Ich wollte dich nicht verletzen.", arabic: "مكنتش عايز أجرحك." },
      { id: 6, german: "Das war nicht meine Absicht.", arabic: "مكنش ده قصدي." },
      { id: 7, german: "Ich habe das nicht so gemeint.", arabic: "أنا مكنتش أقصد كده." },
      { id: 8, german: "So war das nicht gemeint.", arabic: "ده مكنش المقصود." },
      { id: 9, german: "Ich habe mich falsch ausgedrückt.", arabic: "أنا عبرت عن نفسي بطريقة غلط." },
      { id: 10, german: "Versteh mich bitte nicht falsch.", arabic: "من فضلك متفهمنيش غلط." },
      { id: 11, german: "Nimm es mir nicht übel.", arabic: "متزعلش مني." },
      { id: 12, german: "Das passiert nicht wieder.", arabic: "ده مش هيتكرر تاني." },
      { id: 13, german: "Ich werde mich darum kümmern.", arabic: "ههتم بالموضوع ده." },
      { id: 14, german: "Ich mache es wieder gut.", arabic: "هعوضك عن اللي حصل." },
      { id: 15, german: "Ich wollte nur helfen.", arabic: "أنا كنت عايز أساعد بس." },
      { id: 16, german: "Ich habe es nicht böse gemeint.", arabic: "مكنتش أقصد أي إساءة." },
      { id: 17, german: "Ich stehe zu meinem Fehler.", arabic: "أنا بتحمل مسؤولية خطئي." },
      { id: 18, german: "Jeder macht mal Fehler.", arabic: "كل واحد بيغلط أحيانا." },
      { id: 19, german: "Aus Fehlern lernt man.", arabic: "الإنسان بيتعلم من أخطائه." },
      { id: 20, german: "Ich habe mein Bestes gegeben.", arabic: "بذلت قصارى جهدي." },
      { id: 21, german: "Ich habe es nicht geschafft.", arabic: "مقدرتش أنجزه / لم أتمكن من ذلك." },
      { id: 22, german: "Es tut mir wirklich leid.", arabic: "أنا آسف فعلا." },
      { id: 23, german: "Ich wollte nur Bescheid sagen.", arabic: "كنت بس عايز أبلغك." }
    ]
  }
];

export default function Sentences11() {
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
      <h1 className="page-title">الأخطاء والاعتذار والنية (Fehler, Entschuldigung und Absicht)</h1>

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
