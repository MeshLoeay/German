import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'bevor-sentences',
    title: 'جمل أداة الربط (bevor) - قبل أن',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Bevor ich schlafe, putze ich meine Zähne.", arabic: "قبل أن أنام، أنظف أسناني." },
      { id: 2, level: "A1", german: "Ich frühstücke, bevor ich zur Arbeit gehe.", arabic: "أتناول الفطور قبل أن أذهب إلى العمل." },
      { id: 3, level: "A1", german: "Bevor sie kocht, kauft sie Lebensmittel.", arabic: "قبل أن تطبخ، تشتري المواد الغذائية." },
      { id: 4, level: "A1", german: "Er duscht, bevor er schlafen geht.", arabic: "يستحم قبل أن يذهب للنوم." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Bevor wir essen, waschen wir die Hände.", arabic: "قبل أن نأكل، نغسل أيدينا." },
      { id: 6, level: "A1", german: "Ich trinke einen Kaffee, bevor ich lerne.", arabic: "أشرب قهوة قبل أن أذاكر." },
      { id: 7, level: "A1", german: "Bevor er das Haus verlässt, schließt er das Fenster.", arabic: "قبل أن يغادر المنزل، يغلق النافذة." },
      { id: 8, level: "A1", german: "Wir rufen dich an, bevor wir kommen.", arabic: "نتصل بك قبل أن نأتي." },
      { id: 9, level: "A1", german: "Bevor ich ins Bett gehe, lese ich ein Buch.", arabic: "قبل أن أذهب إلى السرير، أقرأ كتابًا." },
      { id: 10, level: "A1", german: "Sie zieht eine Jacke an, bevor sie rausgeht.", arabic: "ترتدي سترة قبل أن تخرج." },
      { id: 11, level: "A1", german: "Bevor wir einkaufen gehen, schreiben wir eine Liste.", arabic: "قبل أن نذهب للتسوق، نكتب قائمة." },
      { id: 12, level: "A1", german: "Ich mache Hausaufgaben, bevor ich fernsehe.", arabic: "أقوم بالواجبات المنزلية قبل أن أشاهد التلفاز." },
      { id: 13, level: "A1", german: "Bevor er eine Prüfung macht, übt er viel.", arabic: "قبل أن يؤدي امتحانًا، يتدرب كثيرًا." },
      { id: 14, level: "A1", german: "Wir trinken Wasser, bevor wir Sport machen.", arabic: "نشرب ماءً قبل أن نمارس الرياضة." },
      { id: 15, level: "A1", german: "Bevor sie abreist, packt sie den Koffer.", arabic: "قبل أن تسافر، تحزم الحقيبة." },
      { id: 16, level: "A1", german: "Ich suche meinen Schlüssel, bevor ich losfahre.", arabic: "أبحث عن مفتاحي قبل أن أنطلق." },
      { id: 17, level: "A1", german: "Bevor es dunkel wird, kommen wir nach Hause.", arabic: "قبل أن يحل الظلام، نعود إلى المنزل." },
      { id: 18, level: "A1", german: "Er putzt die Schuhe, bevor er zur Party geht.", arabic: "ينظف الحذاء قبل أن يذهب إلى الحفلة." },
      { id: 19, level: "A1", german: "Bevor ich Deutsch lerne, wiederhole ich die Wörter.", arabic: "قبل أن أتعلم الألمانية، أراجع الكلمات." },
      { id: 20, level: "A1", german: "Sie macht das Licht aus, bevor sie schläft.", arabic: "تطفئ الضوء قبل أن تنام." },
      { id: 21, level: "A1", german: "Bevor der Film beginnt, kaufen wir Popcorn.", arabic: "قبل أن يبدأ الفيلم، نشتري فشارًا." },
      { id: 22, level: "A1", german: "Ich checke mein Handy, bevor ich aufstehe.", arabic: "أتفقد هاتفي قبل أن أستيقظ." },
      { id: 23, level: "A1", german: "Bevor wir den Zug nehmen, kaufen wir ein Ticket.", arabic: "قبل أن نركب القطار، نشتري تذكرة." },
      { id: 24, level: "A1", german: "Er wäscht sein Auto, bevor er eine Reise macht.", arabic: "يغسل سيارته قبل أن يقوم برحلة." },
      { id: 25, level: "A1", german: "Bevor ich ein Brot esse, schneide ich es.", arabic: "قبل أن آكل خبزًا، أقطعه." },
      { id: 26, level: "A1", german: "Sie hört Musik, bevor sie mit der Arbeit anfängt.", arabic: "تستمع للموسيقى قبل أن تبدأ العمل." },
      { id: 27, level: "A1", german: "Bevor wir den Arzt besuchen, rufen wir an.", arabic: "قبل أن نزور الطبيب، نتصل." },
      { id: 28, level: "A1", german: "Ich ziehe meine Schuhe aus, bevor ich reingehe.", arabic: "أخلع حذائي قبل أن أدخل." },
      { id: 29, level: "A1", german: "Bevor der Kurs endet, stellt er eine Frage.", arabic: "قبل أن ينتهي الكورس، يطرح سؤالًا." },
      { id: 30, level: "A1", german: "Wir machen eine Pause, bevor wir weiterarbeiten.", arabic: "نأخذ استراحة قبل أن نواصل العمل." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Bevor ich den Vertrag unterschreibe, lese ich ihn genau.", arabic: "قبل أن أوقع العقد، أقرأه بدقة." },
      { id: 32, level: "A2", german: "Sie bereitet sich gut vor, bevor sie den Termin wahrnimmt.", arabic: "تستعد جيدًا قبل أن تلتزم بالموعد." },
      { id: 33, level: "A2", german: "Bevor wir uns entscheiden, vergleichen wir die Preise.", arabic: "قبل أن نقرر، نقارن الأسعار." },
      { id: 34, level: "A2", german: "Er hat sich entschuldigt, bevor er das Zimmer verlassen hat.", arabic: "اعتذر قبل أن يغادر الغرفة." },
      { id: 35, level: "A2", german: "Bevor ich ein teures Gerät kaufe, spare ich Geld.", arabic: "قبل أن أشتري جهازًا غاليًا، أوفر المال." },
      { id: 36, level: "A2", german: "Wir informieren dich, bevor der Termin verschoben wird.", arabic: "نخبرك قبل أن يتم تأجيل الموعد." },
      { id: 37, level: "A2", german: "Bevor sie an dem Gespräch teilnimmt, übt sie Fragen.", arabic: "قبل أن تشارك في المقابلة، تتدرب على الأسئلة." },
      { id: 38, level: "A2", german: "Ich prüfe die Verbindung, bevor ich das Meeting starte.", arabic: "أفحص الاتصال قبل أن أبدأ الاجتماع." },
      { id: 39, level: "A2", german: "Bevor er eine Beschwerde schreibt, spricht er mit dem Leiter.", arabic: "قبل أن يكتب شكوى، يتحدث مع المسؤول." },
      { id: 40, level: "A2", german: "Wir räumen die Küche auf, bevor Gäste eintreffen.", arabic: "نرتب المطبخ قبل أن يصل الضيوف." },
      { id: 41, level: "A2", german: "Bevor ich den Anschlusszug verpasse, beeile ich mich.", arabic: "قبل أن يفوتني قطار المتابعة، أسرع." },
      { id: 42, level: "A2", german: "Sie erklärt die Regel, bevor wir mit der Übung beginnen.", arabic: "تشرح القاعدة قبل أن نبدأ التمرين." },
      { id: 43, level: "A2", german: "Bevor wir eine Wohnung mieten, prüfen wir die Miete.", arabic: "قبل أن نستأجر شقة، نتحقق من الإيجار." },
      { id: 44, level: "A2", german: "Er hat seinen Schlüssel eingesteckt, bevor er losgegangen ist.", arabic: "وضع مفتاحه في جيبه قبل أن ينطلق." },
      { id: 45, level: "A2", german: "Bevor ich mich erkälte, trinke ich heißen Tee.", arabic: "قبل أن أُصاب بنزلة برد، أشرب شايًا ساخنًا." },
      { id: 46, level: "A2", german: "Wir suchen eine andere Strecke, bevor die Straße gesperrt ist.", arabic: "نبحث عن طريق آخر قبل أن يُغلق الشارع." },
      { id: 47, level: "A2", german: "Bevor sie das Projekt beendet, kontrolliert sie alle Daten.", arabic: "قبل أن تنهي المشروع، تراجع كل البيانات." },
      { id: 48, level: "A2", german: "Ich empfehle dir das Buch, bevor du es kaufst.", arabic: "أنصحك بالكتاب قبل أن تشتريه." },
      { id: 49, level: "A2", german: "Bevor er eine Entscheidung trifft, denkt er lange nach.", arabic: "قبل أن يتخذ قرارًا، يفكر طويلًا." },
      { id: 50, level: "A2", german: "Wir bedanken uns herzlich, bevor wir uns verabschieden.", arabic: "نشكركم بحرارة قبل أن نودعكم." }
    ]
  }
];

export default function KonnektorenBevor() {
  const [searchTerm, setSearchTerm] = useState('');

  // حساب إجمالي عدد الجمل تلقائيًا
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

  // تمييز أداة الربط (bevor) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'bevor') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط bevor
        isBold = true;
      } else if (index === 0 && cleanWord === 'der') {
        wordColor = '#00bfff';
        isBold = true;
      } else if (index === 0 && cleanWord === 'das') {
        wordColor = '#22c55e';
        isBold = true;
      } else if (index === 0 && cleanWord === 'die') {
        wordColor = '#ec4899';
        isBold = true;
      }

      return (
        <React.Fragment key={index}>
          <span
            style={{
              color: wordColor,
              fontWeight: isBold ? '900' : 'inherit',
              textDecoration: cleanWord === 'bevor' ? 'underline' : 'none',
            }}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      );
    });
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
        .item-level {
          position: absolute;
          top: -11px;
          right: 20px;
          height: 22px;
          padding: 0 8px;
          border-radius: 12px;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
          direction: rtl;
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
      <h1 className="page-title">أدوات الربط: استخدام (bevor) في اللغة الألمانية</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* عرض الجمل */}
      {categoriesData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm)
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            <div className="cards-container">
              {filteredSentences.map((item) => (
                <div
                  key={item.id}
                  className="vocab-card"
                  onClick={() => speakGerman(item.german)}
                >
                  <div className="item-number">{item.id}</div>
                  <div className="audio-icon">🔊</div>
                  <div
                    className="item-level"
                    style={{
                      backgroundColor: item.level === 'A2' ? '#00bfff' : '#22c55e',
                    }}
                  >
                    كلمات {item.level}
                  </div>
                  <div className="sentence-row">
                    <div className="arabic-sentence">{item.arabic}</div>
                    <div className="german-sentence">{renderStyledGermanSentence(item.german)}</div>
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