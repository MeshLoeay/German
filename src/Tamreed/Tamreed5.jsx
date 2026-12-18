import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'patient_reception',
    title: '1. استقبال المريض والتعارف الأساسي',
    sentences: [
      { id: 1, german: "Guten Morgen! Ich bin Ihr Krankenpfleger.", arabic: "صباح الخير، أنا ممرضك." },
      { id: 2, german: "Guten Tag! Ich bin Ihre Krankenschwester.", arabic: "مرحبًا، أنا ممرضتك." },
      { id: 3, german: "Wie heißen Sie?", arabic: "ما اسمك؟" },
      { id: 4, german: "Können Sie mir bitte Ihren Namen nennen?", arabic: "هل يمكن أن تخبرني باسمك؟" },
      { id: 5, german: "Wann sind Sie geboren?", arabic: "متى تاريخ ميلادك؟" },
      { id: 6, german: "Ich werde heute für Sie sorgen.", arabic: "سأعتني بك اليوم." },
      { id: 7, german: "Wie fühlen Sie sich heute?", arabic: "كيف تشعر اليوم؟" },
      { id: 8, german: "Haben Sie Schmerzen?", arabic: "هل تشعر بألم؟" },
      { id: 9, german: "Wo haben Sie Schmerzen?", arabic: "أين تشعر بالألم؟" },
      { id: 10, german: "Seit wann haben Sie die Schmerzen?", arabic: "منذ متى تشعر بالألم؟" },
      { id: 11, german: "Sind Sie allergisch gegen Medikamente?", arabic: "هل لديك حساسية من الأدوية؟" },
      { id: 12, german: "Nehmen Sie Medikamente ein?", arabic: "هل تتناول أدوية؟" },
      { id: 13, german: "Haben Sie Fragen?", arabic: "هل لديك أسئلة؟" },
      { id: 14, german: "Bitte entspannen Sie sich.", arabic: "استرخ من فضلك." },
      { id: 15, german: "Ich erkläre Ihnen alles.", arabic: "سأشرح لك كل شيء." },
      { id: 16, german: "Bitte folgen Sie mir.", arabic: "اتبعني من فضلك." },
      { id: 17, german: "Wir bringen Sie auf Ihr Zimmer.", arabic: "سنأخذك إلى غرفتك." },
      { id: 18, german: "Bitte setzen Sie sich.", arabic: "اجلس من فضلك." },
      { id: 19, german: "Bitte legen Sie sich auf das Bett.", arabic: "استلق على السرير من فضلك." },
      { id: 20, german: "Ich bin gleich wieder da.", arabic: "سأعود حالًا." }
    ]
  },
  {
    id: 'reception_extra',
    title: '2. إضافات استقبال المريض',
    sentences: [
      { id: 21, german: "Herzlich willkommen in unserer Klinik.", arabic: "أهلًا بك في عيادتنا." },
      { id: 22, german: "Haben Sie Ihren Termin vereinbart?", arabic: "هل قمت بحجز موعد؟" },
      { id: 23, german: "Bitte nehmen Sie im Wartezimmer Platz.", arabic: "من فضلك اجلس في غرفة الانتظار." },
      { id: 24, german: "Der Arzt wird Sie gleich rufen.", arabic: "سيناديك الطبيب بعد قليل." },
      { id: 25, german: "Haben Sie Ihre Versichertenkarte dabei?", arabic: "هل بطاقة التأمين الصحي معك؟" },
      { id: 26, german: "Bitte füllen Sie diesen Fragebogen aus.", arabic: "من فضلك املأ هذا الاستبيان." },
      { id: 27, german: "Können Sie mir Ihren Ausweis zeigen?", arabic: "هل يمكنك إظهار بطاقة هويتك؟" },
      { id: 28, german: "Darf ich Ihnen ein Glas Wasser bringen?", arabic: "هل يمكنني إحضار كوب ماء لك؟" },
      { id: 29, german: "Haben Sie heute schon etwas gegessen?", arabic: "هل تناولت شيئًا اليوم؟" },
      { id: 30, german: "Bitte warten Sie noch einen Moment.", arabic: "من فضلك انتظر لحظة أخرى." }
    ]
  },
  {
    id: 'patient_intro',
    title: '3. التعارف على المريض وأخذ البيانات الأساسية',
    sentences: [
      { id: 31, german: "Wie ist Ihr Nachname?", arabic: "ما اسم عائلتك؟" },
      { id: 32, german: "Wie ist Ihr Geburtsdatum?", arabic: "ما تاريخ ميلادك؟" },
      { id: 33, german: "Wo wohnen Sie?", arabic: "أين تسكن؟" },
      { id: 34, german: "Wie lautet Ihre Telefonnummer?", arabic: "ما رقم هاتفك؟" },
      { id: 35, german: "Haben Sie einen Notfallkontakt?", arabic: "هل لديك رقم للطوارئ؟" },
      { id: 36, german: "Sprechen Sie Deutsch oder brauchen Sie einen Dolmetscher?", arabic: "هل تتحدث الألمانية أم تحتاج إلى مترجم؟" },
      { id: 37, german: "Waren Sie schon einmal in diesem Krankenhaus?", arabic: "هل سبق لك أن كنت في هذا المستشفى؟" },
      { id: 38, german: "Was ist der Grund für Ihren Besuch?", arabic: "ما سبب زيارتك؟" },
      { id: 39, german: "Haben Sie bekannte Vorerkrankungen?", arabic: "هل لديك أمراض مزمنة معروفة؟" },
      { id: 40, german: "Wie darf ich Sie ansprechen?", arabic: "كيف تحب أن أناديك؟" }
    ]
  },
  {
    id: 'staff_intro',
    title: '4. التعارف على الدكتور والممرض وتوضيح الأدوار',
    sentences: [
      { id: 41, german: "Das ist Frau Doktor Weber, unsere Stationsärztin.", arabic: "هذه الدكتورة فيبر، طبيبة القسم." },
      { id: 42, german: "Herr Doktor Saleh wird Sie heute untersuchen.", arabic: "الدكتور صالح سيفحصك اليوم." },
      { id: 43, german: "Ich bin der zuständige Krankenpfleger auf dieser Station.", arabic: "أنا الممرض المسؤول في هذا القسم." },
      { id: 44, german: "Sie ist eine erfahrene Krankenschwester.", arabic: "هي ممرضة ذات خبرة." },
      { id: 45, german: "Der Arzt kommt gleich zur Visite.", arabic: "سيأتي الطبيب قريبًا للمرور (الفيزيت)." },
      { id: 46, german: "Wenn Sie etwas brauchen, rufen Sie uns bitte.", arabic: "إذا احتجت إلى أي شيء، فنادِنا من فضلك." },
      { id: 47, german: "Wir arbeiten eng mit Ihrem Arzt zusammen.", arabic: "نحن نعمل عن قرب مع طبيبك." },
      { id: 48, german: "Darf ich Ihnen den Oberarzt vorstellen?", arabic: "هل يمكنني تعريفك برئيس الأطباء؟" },
      { id: 49, german: "Ich habe heute Nachtschicht und bin für Sie da.", arabic: "لدي نوبة ليلية اليوم وأنا هنا لخدمتك." },
      { id: 50, german: "Haben Sie Vertrauen, Sie sind hier in guten Händen.", arabic: "اطمئن، أنت هنا في أيدٍ أمينة." }
    ]
  }
];

export default function SentencesPatientReception() {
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
      <h1 className="page-title">استقبال المريض والتعارف باللغة الألمانية</h1>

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