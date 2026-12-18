import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'daily_care_communication',
    title: '1. الرعاية اليومية والتواصل مع المريض',
    sentences: [
      { id: 1, german: "Brauchen Sie Hilfe?", arabic: "هل تحتاج إلى مساعدة؟" },
      { id: 2, german: "Kann ich Ihnen helfen?", arabic: "هل يمكنني مساعدتك؟" },
      { id: 3, german: "Möchten Sie aufstehen?", arabic: "هل ترغب في النهوض؟" },
      { id: 4, german: "Ich helfe Ihnen beim Aufstehen.", arabic: "سأساعدك على النهوض." },
      { id: 5, german: "Bitte setzen Sie sich langsam hin.", arabic: "اجلس ببطء من فضلك." },
      { id: 6, german: "Bitte stehen Sie langsam auf.", arabic: "قف ببطء من فضلك." },
      { id: 7, german: "Geht es Ihnen schwindelig?", arabic: "هل تشعر بالدوخة؟" },
      { id: 8, german: "Möchten Sie etwas trinken?", arabic: "هل ترغب في شيء تشربه؟" },
      { id: 9, german: "Möchten Sie etwas essen?", arabic: "هل ترغب في تناول شيء؟" },
      { id: 10, german: "Haben Sie gut geschlafen?", arabic: "هل نمت جيدًا؟" },
      { id: 11, german: "Haben Sie Schmerzen?", arabic: "هل تشعر بألم؟" },
      { id: 12, german: "Wie stark sind die Schmerzen?", arabic: "مما شدة الألم؟" },
      { id: 13, german: "Bitte klingeln Sie, wenn Sie etwas brauchen.", arabic: "إضغط زر النداء إذا احتجت شيئًا." },
      { id: 14, german: "Ich komme sofort.", arabic: "سأتي فورًا." },
      { id: 15, german: "Ich bin gleich wieder da.", arabic: "سأعود حالًا." },
      { id: 16, german: "Ruhen Sie sich bitte aus.", arabic: "استرح من فضلك." },
      { id: 17, german: "Sie machen das sehr gut.", arabic: "أنت تقوم بعمل رائع." },
      { id: 18, german: "Machen Sie sich keine Sorgen.", arabic: "لا تقلق." },
      { id: 19, german: "Gute Besserung!", arabic: "أتمنى لك الشفاء العاجل." },
      { id: 20, german: "Ich wünsche Ihnen einen schönen Tag.", arabic: "أتمنى لك يومًا سعيدًا." }
    ]
  },
  {
    id: 'hygiene_clothing',
    title: '2. النظافة الشخصية والملابس والحركة',
    sentences: [
      { id: 21, german: "Möchten Sie sich waschen oder duschen?", arabic: "هل ترغب في الاغتسال أو الاستحمام؟" },
      { id: 22, german: "Ich bringe Ihnen frische Handtücher.", arabic: "سأحضر لك مناشف نظيفة." },
      { id: 23, german: "Sollen wir das Krankenhaushemd wechseln?", arabic: "هل نغيّر قميص المستشفى؟" },
      { id: 24, german: "Ich helfe Ihnen beim Anziehen.", arabic: "سأساعدك في ارتداء ملابسك." },
      { id: 25, german: "Bitte ziehen Sie die Rutschsocken an.", arabic: "من فضلك ارتدِ الجوارب المانعة للانزلاق." },
      { id: 26, german: "Können Sie auf die Toilette gehen?", arabic: "هل يمكنك الذهاب إلى المرحاض؟" },
      { id: 27, german: "Ich begleite Sie mit dem Rollstuhl.", arabic: "سأرافقك بالكرسي المتحرك." },
      { id: 28, german: "Wir machen heute einen kleinen Spaziergang auf dem Flur.", arabic: "سنقوم اليوم بجولة قصيرة في الممر." }
    ]
  },
  {
    id: 'comfort_sleep_nutrition',
    title: '3. الراحة والنوم والتغذية',
    sentences: [
      { id: 29, german: "Ist Ihnen zu warm oder zu kalt?", arabic: "هل تشعر بالحر أم بالبرد؟" },
      { id: 30, german: "Soll ich das Fenster öffnen oder schließen?", arabic: "هل أفتح النافذة أم أغلقها؟" },
      { id: 31, german: "Ich stelle das Kopfteil vom Bett etwas höher.", arabic: "سأرفع مسند الرأس في السرير قليلًا." },
      { id: 32, german: "Haben Sie Appetit auf das Mittagessen?", arabic: "هل لديك شهية لتناول الغداء؟" },
      { id: 33, german: "Sie dürfen heute nur Schonkost essen.", arabic: "يُسمح لك اليوم بتناول طعام خفيف فقط." },
      { id: 34, german: "Bitte denken Sie daran, genug zu trinken.", arabic: "من فضلك تذكّر أن تشرب كمية كافية من الماء." },
      { id: 35, german: "Ich mache jetzt das Licht aus, gute Nacht.", arabic: "سأطفئ النور الآن، تصبح على خير." }
    ]
  },
  {
    id: 'emergency_discharge',
    title: '4. الطوارئ والزيارة والوداع',
    sentences: [
      { id: 36, german: "Bitte atmen Sie ruhig, Hilfe ist schon unterwegs.", arabic: "من فضلك تنفّس بهدوء، المساعدة في طريقها." },
      { id: 37, german: "Ihre Angehörigen dürfen jetzt zu Besuch kommen.", arabic: "يُسمح لأقاربك بالحضور للزيارة الآن." },
      { id: 38, german: "Haben Sie alle Ihre persönlichen Sachen eingepackt?", arabic: "هل جمعت كل أغراضك الشخصية؟" },
      { id: 39, german: "Sie bekommen gleich Ihren Arztbrief und das Rezept.", arabic: "ستحصل بعد قليل على تقرير الطبيب والوصفة الطبية." },
      { id: 40, german: "Alles Gute für Ihre weitere Genesung!", arabic: "كل التمنيات لك باستكمال الشفاء!" }
    ]
  }
];

export default function SentencesDailyCare() {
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
      <h1 className="page-title">الرعاية اليومية والتواصل مع المريض باللغة الألمانية</h1>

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