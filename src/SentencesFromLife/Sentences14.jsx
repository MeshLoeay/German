import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'study_work_and_exams',
    sentences: [
      { id: 1, german: "Ich studiere an der Universität.", arabic: "أنا بدرس في الجامعة." },
      { id: 2, german: "Ich studiere Medienwissenschaft.", arabic: "أنا بدرس علوم الإعلام." },
      { id: 3, german: "Ich habe viel zu lernen.", arabic: "عندي حاجات كتير أذاكرها." },
      { id: 4, german: "Ich muss mich auf die Prüfung vorbereiten.", arabic: "لازم أستعد للامتحان." },
      { id: 5, german: "Ich lerne für meine Prüfung.", arabic: "أنا بذاكر للامتحاني." },
      { id: 6, german: "Ich habe morgen eine Prüfung.", arabic: "عندي امتحان بكره." },
      { id: 7, german: "Ich habe die Prüfung bestanden.", arabic: "نجحت في الامتحان." },
      { id: 8, german: "Ich habe die Prüfung nicht bestanden.", arabic: "لم أنجح في الامتحان." },
      { id: 9, german: "Hauptsache, ich bestehe die Prüfung.", arabic: "المهم أنجح في الامتحان." },
      { id: 10, german: "Ich hoffe, dass ich gute Noten bekomme.", arabic: "أتمنى أجيب درجات كويسة." },
      { id: 11, german: "Ich habe eine gute Note bekommen.", arabic: "جبت درجة كويسة." },
      { id: 12, german: "Das Ergebnis ist gut ausgefallen.", arabic: "النتيجة طلعت كويسة." },
      { id: 13, german: "Das Ergebnis fällt gut aus.", arabic: "النتيجة بتطلع كويسة." },
      { id: 14, german: "Ich bin mit meinem Ergebnis zufrieden.", arabic: "أنا راضي عن نتيجتي." },
      { id: 15, german: "Ich bin mit meiner Leistung zufrieden.", arabic: "أنا راضي عن أَدائي." },
      { id: 16, german: "Ich habe mein Bestes gegeben.", arabic: "بذلت قصارى جهدي." },
      { id: 17, german: "Ich muss mich mehr anstrengen.", arabic: "لازم أبذل مجهود أكبر." },
      { id: 18, german: "Ich komme mit dem Lernen nicht hinterher.", arabic: "مش قادر أواكب المذاكرة." },
      { id: 19, german: "Ich habe den Anschluss verloren.", arabic: "فقدت القدرة على متابعة اللي بيحصل." },
      { id: 20, german: "Ich muss einiges nachholen.", arabic: "لازم أعوض حاجات فاتتني." },
      { id: 21, german: "Ich bin mit meinem Studium beschäftigt.", arabic: "أنا مشغول بدراستي." },
      { id: 22, german: "Ich habe momentan viel um die Ohren.", arabic: "عندي حاجات كتير على دماغي حاليا." },
      { id: 23, german: "Ich muss mich besser organisieren.", arabic: "لازم أنظم نفسي بشكل أفضل." },
      { id: 24, german: "Ich lerne jeden Tag ein bisschen Deutsch.", arabic: "بتعلم ألماني كل يوم شوية." },
      { id: 25, german: "Ich versuche, meinen Wortschatz zu erweitern.", arabic: "بمحاول أوسع حصيلتي اللغوية." },
      { id: 26, german: "Ich möchte fließend Deutsch sprechen.", arabic: "عايز أتكلم ألماني بطلاقة." },
      { id: 27, german: "Ich mache ständig Fortschritte.", arabic: "أنا بتتقدم باستمرار." },
      { id: 28, german: "Ich habe noch viel zu lernen.", arabic: "لسه قدامي حاجات كتير أتعلمها." },
      { id: 29, german: "Ich möchte meine Sprachkenntnisse verbessern.", arabic: "عايز أتحسن مهاراتي اللغوية." },
      { id: 30, german: "Ich lerne aus meinen Fehlern.", arabic: "بتعلم من أخطائي." },
      { id: 31, german: "Das fällt mir leicht.", arabic: "ده سهل علي." },
      { id: 32, german: "Das fällt mir schwer.", arabic: "ده صعب علي." },
      { id: 33, german: "Ich habe Schwierigkeiten damit.", arabic: "بواجه صعوبة في ده." },
      { id: 34, german: "Ich muss mich darauf konzentrieren.", arabic: "لازم أركز على ده." },
      { id: 35, german: "Ich bin gerade dabei, Deutsch zu lernen.", arabic: "أنا حاليا بتعلم ألماني." },
      { id: 36, german: "Ich möchte später im Kundenservice arbeiten.", arabic: "عايز أشتغل في خدمة العملاء مستقبلا." },
      { id: 37, german: "Ich interessiere mich für diesen Bereich.", arabic: "أنا مهتم بالمجال ده." },
      { id: 38, german: "Ich suche nach einer Möglichkeit, von zu Hause aus zu arbeiten.", arabic: "بدور على فرصة شغل من البيت." }
    ]
  }
];

export default function Sentences14() {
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
      <h1 className="page-title">الدراسة والعمل والامتحانات والتعلم (Studium, Arbeit, Prüfungen und Lernen)</h1>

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
