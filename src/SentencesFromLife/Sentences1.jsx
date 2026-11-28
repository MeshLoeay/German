import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'boundaries',
    sentences: [
      { id: 1, german: "Lass mich in Ruhe!", arabic: "سيبني في حالي!" },
      { id: 2, german: "Bleib bei dir!", arabic: "خليك في حالك!" },
      { id: 3, german: "Kümmer dich um deinen eigenen Kram!", arabic: "اهتم بشؤونك وخليك في حالك!" },
      { id: 4, german: "Das geht dich nichts an.", arabic: "ملکِش دعوة." },
      { id: 5, german: "Das geht dich einen Scheißdreck an.", arabic: "ملکِش دعوة خالص (فظ جداً)." },
      { id: 6, german: "Was geht dich das an?", arabic: "إيه دخلك؟" },
      { id: 7, german: "Was juckt dich das?", arabic: "إيه اللي يهمك؟" },
      { id: 8, german: "Misch dich nicht ein!", arabic: "متدخلش!" },
      { id: 9, german: "Halt dich da raus!", arabic: "خليك بره الموضوع!" },
      { id: 10, german: "Ich halte mich da raus.", arabic: "أنا هخليني بره الموضوع." },
      { id: 11, german: "Bleib einfach bei dir und misch dich nicht ein.", arabic: "خليك في حالك ومتدخلش." },
      { id: 12, german: "Das ist nicht mein Bier.", arabic: "ده مش من شأني." },
      { id: 13, german: "Ich will damit nichts zu tun haben.", arabic: "مش عايز يكون لي علاقة بالموضوع ده." },
      { id: 14, german: "Ich brauche Abstand.", arabic: "أنا محتاج مساحة." },
      { id: 15, german: "Das bleibt unter uns.", arabic: "الكلام ده يفضل سر بينا." },
      { id: 16, german: "Das geht dich absolut gar nichts an.", arabic: "ده ما يخصكش نهائياً." },
      { id: 17, german: "Halt dich aus meinen Angelegenheiten heraus!", arabic: "ابعد عن أموري الشخصية!" },
      { id: 18, german: "Das ist meine Privatsphäre.", arabic: "هذه خصوصيتي." },
      { id: 19, german: "Lass mich bitte in Ruhe nachdenken.", arabic: "دعني أفكّر بهدوء من فضلك." },
      { id: 20, german: "Das hat dich nicht zu interessieren.", arabic: "لا المفروض ولا يهمك تعرف ده." },
      { id: 21, german: "Ich möchte darüber nicht sprechen.", arabic: "لا أريد التحدث عن ذلك." },
      { id: 22, german: "Jeder soll sich um seinen eigenen Kram kümmern.", arabic: "ليهتم كل شخص بشؤونه الخاصة." },
      { id: 23, german: "Das ist Privatsache.", arabic: "هذه مسألة شخصية." },
      { id: 24, german: "Stell mir bitte nicht so viele persönliche Fragen.", arabic: "من فضلك لا تطرح عليّ الكثير من الأسئلة الشخصية." }
    ]
  }
];

export default function Sentences1() {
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
      <h1 className="page-title">التعبير عن الحدود والخصوصية باللغة الألمانية</h1>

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