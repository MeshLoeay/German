import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'medications_and_procedures',
    title: '1. الأدوية والعلاج والإجراءات التمريضية',
    sentences: [
      { id: 1, german: "Jetzt bekommen Sie Ihre Medikamente.", arabic: "ستحصل الآن على أدويتك." },
      { id: 2, german: "Bitte nehmen Sie diese Tablette ein.", arabic: "تناول هذا القرص من فضلك." },
      { id: 3, german: "Bitte trinken Sie etwas Wasser.", arabic: "اشرب قليلاً من الماء من فضلك." },
      { id: 4, german: "Ich gebe Ihnen jetzt eine Spritze.", arabic: "سأعطيك حقنة الآن." },
      { id: 5, german: "Sie bekommen jetzt eine Infusion.", arabic: "ستتلقى محلولاً وريدياً الآن." },
      { id: 6, german: "Ich lege Ihnen einen venösen Zugang.", arabic: "سأركب لك كانيولا وريدية." },
      { id: 7, german: "Bitte halten Sie den Arm ruhig.", arabic: "اثبت ذراعك من فضلك." },
      { id: 8, german: "Das kann kurz wehtun.", arabic: "قد يؤلم قليلاً للحظة." },
      { id: 9, german: "Ich wechsle jetzt den Verband.", arabic: "سأغير الضمادة الآن." },
      { id: 10, german: "Bitte sagen Sie Bescheid, wenn es wehtut.", arabic: "أخبرني إذا شعرت بألم." },
      { id: 11, german: "Ich kontrolliere Ihre Infusion.", arabic: "سأفحص المحلول الوريدي." },
      { id: 12, german: "Die Infusion ist fast fertig.", arabic: "المحلول أوشك على الانتهاء." },
      { id: 13, german: "Ich nehme Ihnen Blut ab.", arabic: "سأسحب منك عينة دم." },
      { id: 14, german: "Bitte machen Sie eine Faust.", arabic: "اقبض يدك من فضلك." },
      { id: 15, german: "Bitte entspannen Sie den Arm.", arabic: "أرخِ ذراعك من فضلك." },
      { id: 16, german: "Ich entferne jetzt die Kanüle.", arabic: "سأزيل الكانيولا الآن." },
      { id: 17, german: "Bitte drücken Sie hier.", arabic: "اضغط هنا من فضلك." },
      { id: 18, german: "Die Behandlung ist beendet.", arabic: "انتهى العلاج." },
      { id: 19, german: "Der Arzt kommt gleich zur Visite.", arabic: "سيأتي الطبيب بعد قليل للمرور." },
      { id: 20, german: "Alles ist in Ordnung.", arabic: "كل شيء على ما يرام." }
    ]
  },
  {
    id: 'meds_dosage',
    title: '2. الجرعات ومواعيد الأدوية',
    sentences: [
      { id: 21, german: "Sie müssen diese Tablette morgens nüchtern einnehmen.", arabic: "يجب أن تتناول هذا القرص صباحًا على معدة فارغة." },
      { id: 22, german: "Nehmen Sie das Medikament nach dem Essen ein.", arabic: "تناول الدواء بعد الأكل." },
      { id: 23, german: "Das ist ein Schmerzmittel gegen die Kopfschmerzen.", arabic: "هذا مسكن للألم ضد الصداع." },
      { id: 24, german: "Bitte schlucken Sie die Tablette mit viel Wasser.", arabic: "من فضلك ابلع القرص مع الكثير من الماء." },
      { id: 25, german: "Sie bekommen jetzt ein Antibiotikum.", arabic: "ستتلقى الآن مضادًا حيويًا." },
      { id: 26, german: "Haben Sie heute schon Ihre Morgenmedikamente genommen?", arabic: "هل تناولت أدوية الصباح اليوم؟" }
    ]
  },
  {
    id: 'infusion_blood_extra',
    title: '3. المحاليل والكانيولا وسحب الدم',
    sentences: [
      { id: 27, german: "Die Tropfgeschwindigkeit ist jetzt richtig eingestellt.", arabic: "سرعة التنقيط مضبوطة الآن بشكل صحيح." },
      { id: 28, german: "Ist die Einstichstelle gerötet oder geschwollen?", arabic: "هل مكان الوخز محمر أو متورم؟" },
      { id: 29, german: "Wir müssen die Kanüle heute leider wechseln.", arabic: "للأسف يجب أن نغير الكانيولا اليوم." },
      { id: 30, german: "Ich desinfiziere jetzt die Hautstelle.", arabic: "سأعقّم مكان الجلد الآن." },
      { id: 31, german: "Bitte lassen Sie den Tupfer noch zwei Minuten drauf.", arabic: "من فضلك اترك قطعة الشاش المعقمة دقيقتين إضافيتين." },
      { id: 32, german: "Wir schicken die Blutproben sofort ins Labor.", arabic: "سنرسل عينات الدم إلى المختبر فورًا." }
    ]
  },
  {
    id: 'wounds_side_effects',
    title: '4. الضمادات والجروح والآثار الجانبية',
    sentences: [
      { id: 33, german: "Die Wunde sieht sauber und trocken aus.", arabic: "الجرح يبدو نظيفًا وجافًا." },
      { id: 34, german: "Ich klebe jetzt ein neues Pflaster auf.", arabic: "سألصق الآن لاصقًا طبيًا جديدًا." },
      { id: 35, german: "Bitte halten Sie den Verband trocken beim Duschen.", arabic: "من فضلك حافظ على الضمادة جافة عند الاستحمام." },
      { id: 36, german: "Bemerken Sie Nebenwirkungen wie Übelkeit oder Ausschlag?", arabic: "هل تلاحظ آثارًا جانبية مثل الغثيان أو الطفح الجلدي؟" },
      { id: 37, german: "Haben Sie Juckreiz oder Atemnot bekommen?", arabic: "هل أصبت بحكة أو ضيق في التنفس؟" },
      { id: 38, german: "Ich rufe sofort die Ärztin dazu.", arabic: "سأتصل بالطبيبة فورًا بخصوص ذلك." },
      { id: 39, german: "Ich habe Ihnen die Medikamente im Plan abgehakt.", arabic: "لقد علّمت على الأدوية في الجدول بأنها أُعطيت." },
      { id: 40, german: "Ruhen Sie sich jetzt erst einmal aus.", arabic: "استرح الآن أولًا." }
    ]
  }
];

export default function SentencesMedications() {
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
      <h1 className="page-title">الأدوية والعلاج والإجراءات التمريضية باللغة الألمانية</h1>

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
