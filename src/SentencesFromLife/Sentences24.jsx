import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'various_expressions_and_everyday_situations',
    sentences: [
      { id: 1, german: "Keine Ahnung!", arabic: "معنديش أي فكرة!" },
      { id: 2, german: "Ich habe genauso wenig Ahnung wie du.", arabic: "أنا معرفش أكثر منك." },
      { id: 3, german: "Das ist mir egal.", arabic: "مش فارقة معايا." },
      { id: 4, german: "Das ist mir völlig egal.", arabic: "مش فارقة معايا خالص." },
      { id: 5, german: "Das stört mich nicht.", arabic: "ده مش بيضايقني." },
      { id: 6, german: "Das macht mir nichts aus.", arabic: "ده مش بيمثل مشكلة بالنسبة لي." },
      { id: 7, german: "Ich habe nichts dagegen.", arabic: "معنديش مانع." },
      { id: 8, german: "Meinetwegen.", arabic: "من ناحيتي مفيش مانع." },
      { id: 9, german: "Mach das mir zuliebe.", arabic: "اعمل ده علشان خاطري." },
      { id: 10, german: "Mach das meinetwegen.", arabic: "اعمل ده من ناحيتي / مش عندي مانع." },
      { id: 11, german: "Auf jeden Fall.", arabic: "بالتأكيد / في كل الأحوال." },
      { id: 12, german: "Jedenfalls.", arabic: "على أي حال." },
      { id: 13, german: "Soweit ich weiß.", arabic: "على حد علمي." },
      { id: 14, german: "Tatsächlich.", arabic: "في الواقع / بالفعل." },
      { id: 15, german: "Eigentlich.", arabic: "في الحقيقة / في الأصل، حسب السياق." },
      { id: 16, german: "Quasi.", arabic: "تقريبا / كأنه." },
      { id: 17, german: "Das steht noch nicht fest.", arabic: "ده لسه متحددش." },
      { id: 18, german: "Das ist noch offen.", arabic: "الموضوع لسه مفتوح / غير محسوم." },
      { id: 19, german: "Das ist erledigt.", arabic: "الموضوع خلص." },
      { id: 20, german: "Das hat sich erledigt.", arabic: "الموضوع انتهى ومبقاش له داعي." },
      { id: 21, german: "Das kommt nicht infrage.", arabic: "ده غير وارد." },
      { id: 22, german: "Das ist mir neu.", arabic: "دي معلومة جديدة علي." },
      { id: 23, german: "Das habe ich nicht gewusst.", arabic: "مكنتش أعرف ده." },
      { id: 24, german: "So ist das Leben.", arabic: "دي طبيعة الحياة." },
      { id: 25, german: "Was soll's?", arabic: "تعمل إيه بقى؟" },
      { id: 26, german: "Na und?", arabic: "وبعدين يعني؟" },
      { id: 27, german: "Von mir aus.", arabic: "من ناحيتي / زي ما تحب." },
      { id: 28, german: "Das ist mir zu viel.", arabic: "ده كثير علي." },
      { id: 29, german: "Das ist nicht ohne.", arabic: "ده مش سهل / مش بسيط." },
      { id: 30, german: "Das kann sich sehen lassen.", arabic: "ده شيء يستحق الإعجاب." },
      { id: 31, german: "Nicht schlecht!", arabic: "مش بطال!" },
      { id: 32, german: "Das ist der Hammer!", arabic: "ده شيء مذهل!" },
      { id: 33, german: "Das ist der absolute Wahnsinn!", arabic: "ده جنون بكل معنى الكلمة!" },
      { id: 34, german: "Das hätte ich nicht gedacht.", arabic: "مكنتش أتخيل ده." },
      { id: 35, german: "Ich bin gespannt.", arabic: "أنا متشوق / عندي فضول." },
      { id: 36, german: "Mal sehen.", arabic: "نشوف." },
      { id: 37, german: "Wir werden sehen.", arabic: "هنشوف." },
      { id: 38, german: "Das bleibt abzuwarten.", arabic: "ده لسه هنشوفه." },
      { id: 39, german: "Das lässt sich nicht ändern.", arabic: "ده مينفعش يتغير." },
      { id: 40, german: "So sieht's aus.", arabic: "أيوه، الموضوع كده." },
      { id: 41, german: "Genau darum geht es.", arabic: "ده بالضبط المقصود." },
      { id: 42, german: "Darauf kommt es an.", arabic: "دي النقطة المهمة." },
      { id: 43, german: "Das ist der springende Punkt.", arabic: "دي النقطة الجوهرية." },
      { id: 44, german: "Das ist eine andere Geschichte.", arabic: "دي حكاية تانية." },
      { id: 45, german: "Das ist eine lange Geschichte.", arabic: "دي قصة طويلة." },
      { id: 46, german: "Um ehrlich zu sein ...", arabic: "بصراحة..." },
      { id: 47, german: "Ehrlich gesagt ...", arabic: "بصراحة..." },
      { id: 48, german: "Ganz ehrlich ...", arabic: "بصراحة تامة..." },
      { id: 49, german: "Wie dem auch sei ...", arabic: "على أي حال..." },
      { id: 50, german: "Auf keinen Fall!", arabic: "مستحيل!" },
      { id: 51, german: "Das versteht sich von selbst.", arabic: "ده مفهوم من غير ما ينقال." },
      { id: 52, german: "Das versteht sich.", arabic: "ده أمر بديهي." },
      { id: 53, german: "Ich kann mich nur wiederholen.", arabic: "مش هقدر غير إني أكرر كلامي." },
      { id: 54, german: "Und ich kann mich nur wiederholen.", arabic: "وأكرر كلامي مرة تانية." },
      { id: 55, german: "Das ist leichter gesagt als getan.", arabic: "الكلام أسهل من الفعل." },
      { id: 56, german: "Es kommt, wie es kommt.", arabic: "اللي هيحصل هيحصل." },
      { id: 57, german: "Hauptsache, alles geht gut.", arabic: "المهم إن كل حاجة تعدي على خير." }
    ]
  }
];

export default function Sentences24() {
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
      <h1 className="page-title">التعبيرات المتنوعة والمواقف العابرة (Verschiedene Ausdrücke und Alltagssituationen)</h1>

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
