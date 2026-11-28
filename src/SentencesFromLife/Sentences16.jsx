import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'communication_and_calls',
    sentences: [
      { id: 1, german: "Wie kann ich Ihnen weiterhelfen?", arabic: "كيف يمكنني مساعدتك؟" },
      { id: 2, german: "Natürlich, ich helfe Ihnen gerne weiter.", arabic: "بالتأكيد، يسعدني مساعدتك." },
      { id: 3, german: "Könnten Sie mir bitte Ihren Namen nennen?", arabic: "هل يمكنك إخبارى باسمك؟" },
      { id: 4, german: "Könnten Sie mir bitte Ihre Kundennummer nennen?", arabic: "هل يمكنك إخبارى برقم العميل؟" },
      { id: 5, german: "Könnten Sie mir bitte Ihre E-Mail-Adresse nennen?", arabic: "هل يمكنك إخبارى بريدك الإلكتروني؟" },
      { id: 6, german: "Könnten Sie mir bitte Ihre Telefonnummer nennen?", arabic: "هل يمكنك إخبارى برقم هاتفك؟" },
      { id: 7, german: "Könnten Sie das bitte bestätigen?", arabic: "هل يمكنك تأكيد ذلك؟" },
      { id: 8, german: "Könnten Sie das bitte wiederholen?", arabic: "هل يمكنك تكرار ذلك؟" },
      { id: 9, german: "Einen Augenblick bitte.", arabic: "لحظة من فضلك." },
      { id: 10, german: "Vielen Dank für Ihre Geduld.", arabic: "شكرا جزيلا على صبرك." },
      { id: 11, german: "Entschuldigen Sie bitte die Unannehmlichkeiten.", arabic: "نعتذر عن الإزعاج." },
      { id: 12, german: "Ich kümmere mich darum.", arabic: "سأتولى الأمر." },
      { id: 13, german: "Keine Sorge, ich kümmere mich darum.", arabic: "لا تقلق، سأتولى الأمر." },
      { id: 14, german: "Ich leite Ihr Anliegen an die zuständige Abteilung weiter.", arabic: "سأحول طلبك إلى القسم المختص." },
      { id: 15, german: "Ich überprüfe das für Sie.", arabic: "سأتحقق من ذلك من أجلك." },
      { id: 16, german: "Ich werde mich darum kümmern.", arabic: "سأهتم بالموضوع." },
      { id: 17, german: "Ich melde mich später bei Ihnen.", arabic: "سأواصل معك لاحقا." },
      { id: 18, german: "Haben Sie noch weitere Fragen?", arabic: "هل لديك أي أسئلة أخرى؟" },
      { id: 19, german: "Kann ich sonst noch etwas für Sie tun?", arabic: "هل يمكنني مساعدتك في شيء آخر؟" },
      { id: 20, german: "Vielen Dank für Ihren Anruf.", arabic: "شكرا لاتصالك." },
      { id: 21, german: "Ich wünsche Ihnen einen schönen Tag.", arabic: "أتمنى لك يوما سعيداً." },
      { id: 22, german: "Wie bitte?", arabic: "عفواً؟" },
      { id: 23, german: "Ich habe Sie leider nicht verstanden.", arabic: "للأسف لم أفهم حضرتك." },
      { id: 24, german: "Die Verbindung ist gerade schlecht.", arabic: "الاتصال سيئ حاليا." },
      { id: 25, german: "Können Sie mich hören?", arabic: "هل يمكنك سماعي؟" },
      { id: 26, german: "Ich kann Sie leider nicht hören.", arabic: "للأسف لا أستطيع سماعك." },
      { id: 27, german: "Ich verbinde Sie mit der zuständigen Abteilung.", arabic: "سأوصلك بالقسم المختص." },
      { id: 28, german: "Bleiben Sie bitte in der Leitung.", arabic: "من فضلك ابق على الخط." },
      { id: 29, german: "Ich rufe Sie zurück.", arabic: "سأتصل بك مرة أخرى." },
      { id: 30, german: "Ich wollte nur mal Bescheid sagen.", arabic: "كنت بس عايز أبلغك." },
      { id: 31, german: "Er geht nicht ran.", arabic: "هو مش بيرد على التليفون." },
      { id: 32, german: "Sie geht nicht ans Telefon.", arabic: "هي مش بترد على التليفون." },
      { id: 33, german: "Ich habe dich nicht erreicht.", arabic: "مقدرتش أوصلك." },
      { id: 34, german: "Ich rufe dich später an.", arabic: "هكلمك بعدين." },
      { id: 35, german: "Melde dich mal!", arabic: "طمني عليك / كلمني." },
      { id: 36, german: "Gib mir Bescheid.", arabic: "بلغني / عرفني." }
    ]
  }
];

export default function Sentences16() {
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
      <h1 className="page-title">التواصل والمكالمات والطلبات (Kommunikation, Anrufe und Anliegen)</h1>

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
