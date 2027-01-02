import React, { useState } from 'react';

// قسم 11: الوداع والشكر والاعتذار والتهاني (Abschied, Dank, Entschuldigung & Glückwünsche) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Auf Wiedersehen!', arabic: 'إلى اللقاء!' },
  { id: 2, german: 'Tschüss!', arabic: 'مع السلامة!' },
  { id: 3, german: 'Bis bald!', arabic: 'أراك قريبًا!' },
  { id: 4, german: 'Bis morgen!', arabic: 'أراك غدًا!' },
  { id: 5, german: 'Bis später!', arabic: 'أراك لاحقًا!' },
  { id: 6, german: 'Bis nächste Woche!', arabic: 'أراك الأسبوع القادم!' },
  { id: 7, german: 'Gute Reise!', arabic: 'رحلة سعيدة!' },
  { id: 8, german: 'Pass auf dich auf!', arabic: 'اعتن بنفسك!' },
  { id: 9, german: "Mach's gut!", arabic: 'أتمنى لك التوفيق!' },
  { id: 10, german: 'Wir sehen uns bald.', arabic: 'سنلتقي قريبًا.' },
  { id: 11, german: 'Danke schön!', arabic: 'شكرًا جزيلًا!' },
  { id: 12, german: 'Vielen Dank!', arabic: 'شكرًا كثيرًا!' },
  { id: 13, german: 'Danke für deine Hilfe.', arabic: 'شكرًا على مساعدتك.' },
  { id: 14, german: 'Das ist sehr nett von dir.', arabic: 'هذا لطف كبير منك.' },
  { id: 15, german: 'Kein Problem!', arabic: 'لا مشكلة!' },
  { id: 16, german: 'Gern geschehen!', arabic: 'على الرحب والسعة!' },
  { id: 17, german: 'Bitte schön!', arabic: 'تفضل!' },
  { id: 18, german: 'Entschuldigung!', arabic: 'عذرًا!' },
  { id: 19, german: 'Es tut mir leid.', arabic: 'أنا آسف.' },
  { id: 20, german: 'Entschuldige bitte.', arabic: 'أرجوك سامحني.' },
  { id: 21, german: 'Das war mein Fehler.', arabic: 'كان ذلك خطئي.' },
  { id: 22, german: 'Ich wollte dich nicht verletzen.', arabic: 'لم أقصد جرح مشاعرك.' },
  { id: 23, german: 'Bitte verzeih mir.', arabic: 'أرجوك سامحني.' },
  { id: 24, german: 'Keine Sorge!', arabic: 'لا تقلق!' },
  { id: 25, german: 'Macht nichts!', arabic: 'لا بأس!' },
  { id: 26, german: 'Schon gut.', arabic: 'لا بأس، الأمر بخير.' },
  { id: 27, german: 'Das macht nichts.', arabic: 'لا مشكلة في ذلك.' },
  { id: 28, german: 'Vielen Dank für alles.', arabic: 'شكرًا جزيلًا على كل شيء.' },
  { id: 29, german: 'Ich weiß das zu schätzen.', arabic: 'أنا أقدر ذلك.' },
  { id: 30, german: 'Du bist sehr freundlich.', arabic: 'أنت ودود جدًا.' },
  { id: 31, german: 'Das bedeutet mir viel.', arabic: 'هذا يعني لي الكثير.' },
  { id: 32, german: 'Ich bin dir sehr dankbar.', arabic: 'أنا ممتن لك جدًا.' },
  { id: 33, german: 'Es war schön, dich zu treffen.', arabic: 'كان من الجميل مقابلتك.' },
  { id: 34, german: 'Ich wünsche dir einen schönen Tag.', arabic: 'أتمنى لك يومًا جميلًا.' },
  { id: 35, german: 'Einen schönen Abend noch!', arabic: 'أتمنى لك بقية مساء جميلة!' },
  { id: 36, german: 'Schlaf gut!', arabic: 'نم جيدًا!' },
  { id: 37, german: 'Träum schön!', arabic: 'أحلام سعيدة!' },
  { id: 38, german: 'Grüß deine Familie von mir.', arabic: 'سلم لي على عائلتك.' },
  { id: 39, german: 'Wir telefonieren später.', arabic: 'سنتحدث هاتفيًا لاحقًا.' },
  { id: 40, german: 'Ich melde mich bei dir.', arabic: 'سأتواصل معك.' },
  { id: 41, german: 'Vergiss mich nicht!', arabic: 'لا تنسني!' },
  { id: 42, german: 'Ich werde dich vermissen.', arabic: 'سأشتاق إليك.' },
  { id: 43, german: 'Bis zum nächsten Mal!', arabic: 'إلى المرة القادمة!' },
  { id: 44, german: 'Es war mir eine Freude.', arabic: 'كان ذلك مصدر سعادة لي.' },
  { id: 45, german: 'Ich wünsche dir alles Gute.', arabic: 'أتمنى لك كل الخير.' },
  { id: 46, german: 'Viel Glück!', arabic: 'حظًا موفقًا!' },
  { id: 47, german: 'Alles Gute zum Geburtstag!', arabic: 'عيد ميلاد سعيد!' },
  { id: 48, german: 'Herzlichen Glückwunsch!', arabic: 'أحر التهاني!' },
  { id: 49, german: 'Gute Besserung!', arabic: 'أتمنى لك الشفاء العاجل!' },
  { id: 50, german: 'Bis dann!', arabic: 'أراك حينها!' }
];

export default function SentencesFarewellThanks() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalSentencesCount = sentencesData.length;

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
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    return germanStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
  };

  const filteredSentences = sentencesData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm)
  );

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
      <h1 className="page-title">الوداع والشكر والاعتذار (Abschied & Dank)</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* كروت القسم */}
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
}