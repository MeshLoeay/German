import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'vital_signs',
    title: '1. الفحص الأولي والعلامات الحيوية',
    sentences: [
      { id: 1, german: "Ich messe jetzt Ihren Blutdruck.", arabic: "سأقيس ضغط دمك الآن." },
      { id: 2, german: "Bitte strecken Sie Ihren Arm aus.", arabic: "مد ذراعك من فضلك." },
      { id: 3, german: "Bitte bleiben Sie ruhig.", arabic: "ابقَ هادئًا من فضلك." },
      { id: 4, german: "Ich messe jetzt Ihren Puls.", arabic: "سأقيس نبضك الآن." },
      { id: 5, german: "Ich messe Ihre Temperatur.", arabic: "سأقيس درجة حرارتك." },
      { id: 6, german: "Bitte öffnen Sie den Mund.", arabic: "افتح فمك من فضلك." },
      { id: 7, german: "Bitte atmen Sie tief ein.", arabic: "خذ نفسًا عميقًا." },
      { id: 8, german: "Und langsam wieder aus.", arabic: "وأخرجه ببطء." },
      { id: 9, german: "Ich messe Ihren Sauerstoffgehalt.", arabic: "سأقيس نسبة الأكسجين لديك." },
      { id: 10, german: "Ich lege das Pulsoximeter an.", arabic: "سأضع جهاز قياس الأكسجين على إصبعك." },
      { id: 11, german: "Bitte bewegen Sie sich nicht.", arabic: "لا تتحرك من فضلك." },
      { id: 12, german: "Ich höre Ihre Lunge ab.", arabic: "سأستمع إلى رئتيك." },
      { id: 13, german: "Ich höre Ihr Herz ab.", arabic: "سأستمع إلى قلبك." },
      { id: 14, german: "Tut das weh?", arabic: "هل هذا يؤلم؟" },
      { id: 15, german: "Bitte sagen Sie Bescheid, wenn Sie Schmerzen haben.", arabic: "أخبرني إذا شعرت بألم." },
      { id: 16, german: "Alles sieht gut aus.", arabic: "كل شيء يبدو جيدًا." },
      { id: 17, german: "Ihre Werte sind normal.", arabic: "مؤشراتك طبيعية." },
      { id: 18, german: "Der Arzt kommt gleich.", arabic: "سيأتي الطبيب بعد قليل." },
      { id: 19, german: "Wir beginnen jetzt mit der Untersuchung.", arabic: "سنبدأ الفحص الآن." },
      { id: 20, german: "Vielen Dank für Ihre Mitarbeit.", arabic: "شكرًا لتعاونك." }
    ]
  },
  {
    id: 'vitals_extra',
    title: '2. قياس الضغط والنبض والحرارة والأكسجين (إضافات)',
    sentences: [
      { id: 21, german: "Ich lege jetzt die Manschette um Ihren Oberarm.", arabic: "سأضع الآن سوار قياس الضغط حول أعلى ذراعك." },
      { id: 22, german: "Bitte legen Sie den Arm locker auf den Tisch.", arabic: "من فضلك ضع ذراعك مرتخيًا على الطاولة." },
      { id: 23, german: "Ihr Blutdruck ist etwas zu hoch.", arabic: "ضغط دمك مرتفع قليلًا." },
      { id: 24, german: "Ihr Blutdruck ist zu niedrig.", arabic: "ضغط دمك منخفض." },
      { id: 25, german: "Ihr Puls schlägt etwas schnell.", arabic: "نبضك يضرب بسرعة بعض الشيء." },
      { id: 26, german: "Sie haben leichtes Fieber.", arabic: "لديك حمى خفيفة." },
      { id: 27, german: "Die Sättigung liegt bei achtundneunzig Prozent.", arabic: "نسبة التشبع بالأكسجين 98%." },
      { id: 28, german: "Ich messe noch einmal zur Sicherheit.", arabic: "سأقيس مرة أخرى للتأكد." }
    ]
  },
  {
    id: 'auscultation_extra',
    title: '3. التنفس والفحص السريري بالمنظار',
    sentences: [
      { id: 29, german: "Bitte machen Sie den Oberkörper frei.", arabic: "من فضلك اكشف الجزء العلوي من جسمك." },
      { id: 30, german: "Bitte halten Sie kurz die Luft an.", arabic: "من فضلك احبس نفسك قليلًا." },
      { id: 31, german: "Jetzt normal weiteratmen.", arabic: "الآن استمر في التنفس بشكل طبيعي." },
      { id: 32, german: "Ich höre jetzt den Rücken ab.", arabic: "سأستمع الآن إلى الظهر." },
      { id: 33, german: "Bitte husten Sie einmal kurz.", arabic: "من فضلك اسعل مرة قصيرة." },
      { id: 34, german: "Können Sie den Kopf etwas nach hinten neigen?", arabic: "هل يمكنك إمالة الرأس للخلف قليلًا؟" }
    ]
  },
  {
    id: 'pain_check',
    title: '4. تقييم الألم والراحة أثناء الفحص',
    sentences: [
      { id: 35, german: "Wie stark sind die Schmerzen von eins bis zehn?", arabic: "ما شدة الألم من واحد إلى عشرة؟" },
      { id: 36, german: "Ist der Schmerz stechend, drückend oder ziehend?", arabic: "هل الألم واخز أم ضاغط أم شادّ؟" },
      { id: 37, german: "Strahlt der Schmerz in den Arm oder Rücken aus?", arabic: "هل يمتد الألم إلى الذراع أو الظهر؟" },
      { id: 38, german: "Ist Ihnen schwindelig oder übel?", arabic: "هل تشعر بدوخة أو غثيان؟" },
      { id: 39, german: "Sie können sich jetzt wieder anziehen.", arabic: "يمكنك ارتداء ملابسك الآن." },
      { id: 40, german: "Ich dokumentiere die Werte sofort in Ihrer Akte.", arabic: "سأسجل القراءات فورًا في ملفك." }
    ]
  }
];

export default function SentencesVitalSigns() {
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
        .search-box-wrapper {
          width: 100%;
          max-width: 500px;
          margin: 0 auto 25px auto;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .search-input {
          width: 100%;
          padding: 10px 14px;
          border-radius: 12px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
          direction: rtl;
          outline: none;
        }
        .search-input:focus {
          border-color: #00bfff;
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
          padding: 0 10px;
          box-sizing: border-box;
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
      <h1 className="page-title">الفحص الأولي والعلامات الحيوية باللغة الألمانية</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* مربع البحث */}
      <div className="search-box-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="ابحث بالعربية أو الألمانية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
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
            <h2 className="category-title">{category.title}</h2>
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