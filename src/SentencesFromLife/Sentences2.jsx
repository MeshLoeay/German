import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'rejection_and_anger',
    sentences: [
      { id: 1, german: "Verpiss dich!", arabic: "غور في داهية!" },
      { id: 2, german: "Hau ab!", arabic: "غور من هنا!" },
      { id: 3, german: "Zieh Leine!", arabic: "امشي من هنا!" },
      { id: 4, german: "Halt die Klappe!", arabic: "اخرس!" },
      { id: 5, german: "Halt's Maul!", arabic: "اخرس! (فظ جداً)." },
      { id: 6, german: "Schrei mich nicht an!", arabic: "متعليش صوتك عليا!" },
      { id: 7, german: "Leg dich nicht mit mir an!", arabic: "متتحداشني!" },
      { id: 8, german: "Du bist widerlich.", arabic: "أنت مقزز." },
      { id: 9, german: "Das ist eklig.", arabic: "ده مقرف." },
      { id: 10, german: "Du bist dumm.", arabic: "أنت غبي." },
      { id: 11, german: "Wie blöd bist du?", arabic: "أنت غبي للدرجة دي؟" },
      { id: 12, german: "Wie blöd du bist!", arabic: "قد إيه أنت عبيط!" },
      { id: 13, german: "Bist du bescheuert?", arabic: "أنت مجنون؟" },
      { id: 14, german: "Hast du sie noch alle?", arabic: "أنت اتجننت؟" },
      { id: 15, german: "Schalt dein Gehirn ein!", arabic: "شغل مخك!" },
      { id: 16, german: "Was soll der Mist?", arabic: "إيه الهبل ده؟" },
      { id: 17, german: "Du hast keine Manieren.", arabic: "أنت قليل الأدب." },
      { id: 18, german: "Du hast keinen Anstand.", arabic: "أنت معندكش ذوق أو أدب." },
      { id: 19, german: "Du bist ein Mobber.", arabic: "أنت متنمر." },
      { id: 20, german: "Du bist leichtgläubig.", arabic: "أنت ساذج." },
      { id: 21, german: "Ich bin nicht leichtgläubig.", arabic: "أنا مش ساذج." },
      { id: 22, german: "Du machst viel Lärm um nichts.", arabic: "أنت عامل دوشة على الفاضي." },
      { id: 23, german: "Stell dich nicht dumm!", arabic: "متستهبلش!" },
      { id: 24, german: "Lach mich nicht wieder aus!", arabic: "مترخّش عليا تاني!" },
      { id: 25, german: "Mach keine Witze über mich!", arabic: "متهزرش عليا!" },
      { id: 26, german: "Mach keinen Ärger!", arabic: "متعملش مشاكل!" },
      { id: 27, german: "Reiz mich nicht!", arabic: "متستفزنيش!" },
      { id: 28, german: "Schämst du dich nicht?", arabic: "مش مكسوف من نفسك؟" },
      { id: 29, german: "Direkt vor deiner Nase, du Blindfisch!", arabic: "قدام عينك مباشرة يا أعمى! (ساخرة)." },
      { id: 30, german: "Du Geizhals!", arabic: "يا بخيل!" },
      { id: 31, german: "Du Geizkragen!", arabic: "يا بخيل!" },
      { id: 32, german: "Du bist unausstehlich.", arabic: "أنت لا تطاق / ثقيل الدم." },
      { id: 33, german: "Das lasse ich mir nicht gefallen.", arabic: "مش هقبل ده." },
      { id: 34, german: "So kann man nicht mit mir umgehen.", arabic: "مينفعش حد يعاملني بالطريقة دي." },
      { id: 35, german: "So möchte ich nicht behandelt werden.", arabic: "أنا مش قابل إني أتعامل بالطريقة دي." },
      { id: 36, german: "Du hast eine Grenze überschritten.", arabic: "أنت تجاوزت حدودك." },
      { id: 37, german: "Das geht zu weit.", arabic: "ده تجاوز الحد." },
      { id: 38, german: "Bis hierhin und nicht weiter!", arabic: "لحد هنا وبس!" },
      { id: 39, german: "Schluss mit lustig!", arabic: "كاية هزار!" },
      { id: 40, german: "Das ist lächerlich.", arabic: "ده سخيف." },
      { id: 41, german: "Das ist nicht akzeptabel.", arabic: "ده غير مقبول." },
      { id: 42, german: "Das kommt überhaupt nicht in Frage.", arabic: "ده مستحيل / مش مطروح." },
      { id: 43, german: "Nur über meine Leiche!", arabic: "على جثتي!" },
      { id: 44, german: "Nein, auf gar keinen Fall!", arabic: "لا، مستحيل تحت أي ظرف!" },
      { id: 45, german: "Es reicht!", arabic: "كفاية!" },
      { id: 46, german: "Das war das letzte Mal.", arabic: "دي آخر مرة." },
      { id: 47, german: "Bitte hören Sie damit auf.", arabic: "من فضلك توقف عن ذلك." }
    ]
  }
];

export default function Sentences2() {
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
      <h1 className="page-title">الطرد والرفض والغضب والإهانة (Ablehnung, Wut und Beleidigungen)</h1>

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