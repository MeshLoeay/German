import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'nutrition-allergies',
    sentences: [
      // 1. التغذية الصحية والأنظمة الغذائية والخطط
      { id: 1, german: "Gesunde Ernährung ist wichtig.", arabic: "التغذية الصحية مهمة." },
      { id: 2, german: "Ich esse gesund.", arabic: "أكل بشكل صحي." },
      { id: 3, german: "Ich muss meine Ernährung ändern.", arabic: "يجب أن أغير نظامي الغذائي." },
      { id: 4, german: "Ich brauche einen Ernährungsplan.", arabic: "أحتاج خطة غذائية." },
      { id: 5, german: "Ich mache eine Diät.", arabic: "أتبع حمية." },
      { id: 6, german: "Ich fühle mich fitter seit der Diät.", arabic: "أشعر أنني أكثر لياقة منذ الحمية." },
      { id: 7, german: "Ich habe zugenommen.", arabic: "لقد زاد وزني." },
      { id: 8, german: "Ich möchte abnehmen.", arabic: "أريد أن أفقد الوزن." },
      { id: 9, german: "Mein Arzt hat mir Sport empfohlen.", arabic: "طبيبي نصحني بالرياضة." },
      { id: 10, german: "Der Arzt hat mir Obst empfohlen.", arabic: "الطبيب نصحني بالفاكهة." },

      // 2. النباتية والحساسية وعدم التحمل والمكونات
      { id: 11, german: "Ist das vegetarisch?", arabic: "هل هذا نباتي؟" },
      { id: 12, german: "Ich ernähre mich vegetarisch.", arabic: "أتغذى تغذية نباتية." },
      { id: 13, german: "Kann ich die Zutaten erfahren?", arabic: "هل يمكنني معرفة المكونات؟" },
      { id: 14, german: "Ich habe eine Laktoseintoleranz.", arabic: "لدي عدم تحمل اللاكتوز." },
      { id: 15, german: "Ich vertrage keine Milch.", arabic: "لا أتحمل الحليب." },
      { id: 16, german: "Ich brauche etwas ohne Milch.", arabic: "أحتاج شيئًا بدون حليب." },
      { id: 17, german: "Ich vertrage kein Gluten.", arabic: "لا أتحمل الغلوتين." },
      { id: 18, german: "Haben Sie glutenfreie Produkte?", arabic: "هل لديكم منتجات خالية من الجلوتين؟" },
      { id: 19, german: "Ich bin allergisch gegen Nüsse.", arabic: "لدي حساسية من المكسرات." },
      { id: 20, german: "Ich esse keine Nüsse.", arabic: "أنا لا آكل المكسرات." },
      { id: 21, german: "Ich habe eine Erdnussallergie.", arabic: "لدي حساسية من الفول السوداني." },
      { id: 22, german: "Ich habe eine Sojaallergie.", arabic: "لدي حساسية من الصويا." },

      // 3. السكر والدهون والملح وصلاحية المنتجات
      { id: 23, german: "Ist das Produkt ohne Zucker?", arabic: "هل المنتج بدون سكر؟" },
      { id: 24, german: "Ich esse kein Zucker mehr.", arabic: "لم أعد آكل السكر." },
      { id: 25, german: "Ich habe Heißhunger auf Schokolade.", arabic: "أشتهي الشوكولاتة بشدة." },
      { id: 26, german: "Das Essen enthält viel Fett.", arabic: "الطعام يحتوي على دهون كثيرة." },
      { id: 27, german: "Das Essen ist zu fettig.", arabic: "الطعام دهني جدًا." },
      { id: 28, german: "Ich brauche weniger Salz.", arabic: "أحتاج ملحًا أقل." },
      { id: 29, german: "Das Produkt ist abgelaufen.", arabic: "انتهت صلاحية المنتج." },

      // 4. الوجبات والكميات والشهية
      { id: 30, german: "Frühstück ist wichtig.", arabic: "الفطور مهم." },
      { id: 31, german: "Ich brauche ein gesundes Frühstück.", arabic: "أحتاج فطورًا صحيًا." },
      { id: 32, german: "Ich esse dreimal am Tag.", arabic: "أكل ثلاث مرات يوميًا." },
      { id: 33, german: "Ich esse langsam.", arabic: "أكل ببطء." },
      { id: 34, german: "Ich habe keinen Appetit.", arabic: "ليست لدي شهية." },
      { id: 35, german: "Ich habe mich überessen.", arabic: "لقد أكلت أكثر من اللازم." },
      { id: 36, german: "Ich habe heute wenig gegessen.", arabic: "أكلت قليلًا اليوم." },
      { id: 37, german: "Ich habe seit gestern nichts gegessen.", arabic: "لم آكل شيئًا منذ أمس." },
      { id: 38, german: "Ich esse nur zu Hause.", arabic: "أكل في البيت فقط." },

      // 5. أنواع الأطعمة والخبز والمشروبات
      { id: 39, german: "Ich esse mehr Gemüse.", arabic: "أكل خضروات أكثر." },
      { id: 40, german: "Ich esse gern Nudeln mit Gemüse.", arabic: "أحب المعكرونة بالخضروات." },
      { id: 41, german: "Ich esse jeden Tag Obst.", arabic: "أكل فاكهة كل يوم." },
      { id: 42, german: "Ich esse wenig Fleisch.", arabic: "أكل لحمًا قليلًا." },
      { id: 43, german: "Ich brauche mehr Eiweiß.", arabic: "أحتاج بروتينًا أكثر." },
      { id: 44, german: "Ich esse gern Fisch.", arabic: "أحب أكل السمك." },
      { id: 45, german: "Ich esse keine Eier.", arabic: "أنا لا آكل البيض." },
      { id: 46, german: "Ich esse lieber Vollkornbrot.", arabic: "أفضل خبز الحبة الكاملة." },
      { id: 47, german: "Ich trinke viel Wasser täglich.", arabic: "أشرب ماءً كثيرًا يوميًا." },
      { id: 48, german: "Ich trinke nur Wasser.", arabic: "أشرب الماء فقط." },
      { id: 49, german: "Ich trinke keinen Kaffee mehr.", arabic: "لم أعد أشرب القهوة." },
      { id: 50, german: "Ich habe zu viel Kaffee getrunken.", arabic: "شربت قهوة كثيرة جدًا." }
    ]
  }
];

export default function SentencesNutritionAllergies() {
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
      <h1 className="page-title">التغذية والحساسية الغذائية (Ernährung und Allergien)</h1>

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