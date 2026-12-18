import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'doctor_visit_basics',
    title: '1. التحية والمواعيد والشكوى الأساسية',
    sentences: [
      { id: 1, german: "Guten Tag.", arabic: "مرحبًا." },
      { id: 2, german: "Ich habe einen Termin.", arabic: "لدي موعد." },
      { id: 3, german: "Ich brauche einen Arzt.", arabic: "أحتاج إلى طبيب." },
      { id: 4, german: "Mir geht es nicht gut.", arabic: "لست بخير." },
      { id: 5, german: "Ich habe Schmerzen.", arabic: "أشعر بألم." },
      { id: 6, german: "Wo tut es weh?", arabic: "أين يؤلمك؟" },
      { id: 7, german: "Mein Kopf tut weh.", arabic: "رأسي يؤلمني." },
      { id: 8, german: "Mein Bauch tut weh.", arabic: "بطني تؤلمني." },
      { id: 9, german: "Ich habe Fieber.", arabic: "لدي حمى." },
      { id: 10, german: "Ich habe Husten.", arabic: "لدي سعال." }
    ]
  },
  {
    id: 'symptoms_allergies_meds',
    title: '2. الأعراض والحساسية والأدوية',
    sentences: [
      { id: 11, german: "Ich habe Halsschmerzen.", arabic: "أعاني من التهاب/ألم في الحلق." },
      { id: 12, german: "Ich habe Atemnot.", arabic: "أعاني من ضيق في التنفس." },
      { id: 13, german: "Ich bin allergisch gegen...", arabic: "لدي حساسية من..." },
      { id: 14, german: "Ich nehme Medikamente.", arabic: "أتناول أدوية." },
      { id: 15, german: "Welche Medikamente nehmen Sie?", arabic: "ما الأدوية التي تتناولها؟" },
      { id: 16, german: "Haben Sie Allergien?", arabic: "هل لديك حساسية؟" }
    ]
  },
  {
    id: 'clinical_exam',
    title: '3. التوجيهات والفحص السريري',
    sentences: [
      { id: 17, german: "Bitte warten Sie.", arabic: "من فضلك انتظر." },
      { id: 18, german: "Folgen Sie mir.", arabic: "اتبعني من فضلك." },
      { id: 19, german: "Bitte setzen Sie sich.", arabic: "تفضل بالجلوس." },
      { id: 20, german: "Bitte legen Sie sich hin.", arabic: "استلقِ من فضلك." },
      { id: 21, german: "Atmen Sie tief ein.", arabic: "خذ نفسًا عميقًا." },
      { id: 22, german: "Atmen Sie langsam aus.", arabic: "أخرج النفس ببطء." },
      { id: 23, german: "Öffnen Sie den Mund.", arabic: "افتح فمك." },
      { id: 24, german: "Zeigen Sie mir bitte Ihren Arm.", arabic: "أرني ذراعك من فضلك." },
      { id: 25, german: "Ich messe Ihren Blutdruck.", arabic: "سأقيس ضغط دمك." },
      { id: 26, german: "Ich messe Ihre Temperatur.", arabic: "سأقيس درجة حرارتك." }
    ]
  },
  {
    id: 'tests_decision_farewell',
    title: '4. التحاليل والقرار الطبي والجرعات والوداع',
    sentences: [
      { id: 27, german: "Sie brauchen eine Blutuntersuchung.", arabic: "تحتاج إلى تحليل دم." },
      { id: 28, german: "Sie brauchen eine Röntgenaufnahme.", arabic: "تحتاج إلى أشعة سينية." },
      { id: 29, german: "Sie brauchen ein EKG.", arabic: "تحتاج إلى رسم قلب." },
      { id: 30, german: "Sie müssen im Krankenhaus bleiben.", arabic: "يجب أن تبقى في المستشفى." },
      { id: 31, german: "Sie können nach Hause gehen.", arabic: "يمكنك العودة إلى المنزل." },
      { id: 32, german: "Nehmen Sie diese Medikamente.", arabic: "تناول هذه الأدوية." },
      { id: 33, german: "Dreimal täglich.", arabic: "ثلاث مرات يوميًا." },
      { id: 34, german: "Vor dem Essen.", arabic: "قبل الطعام." },
      { id: 35, german: "Nach dem Essen.", arabic: "بعد الطعام." },
      { id: 36, german: "Trinken Sie viel Wasser.", arabic: "اشرب الكثير من الماء." },
      { id: 37, german: "Ruhen Sie sich aus.", arabic: "خذ قسطًا من الراحة." },
      { id: 38, german: "Gute Besserung!", arabic: "أتمنى لك الشفاء العاجل." },
      { id: 39, german: "Vielen Dank.", arabic: "شكرًا جزيلًا." },
      { id: 40, german: "Auf Wiedersehen.", arabic: "إلى اللقاء." }
    ]
  },
  {
    id: 'appointments_extra',
    title: '5. حجز المواعيد وتأجيلها والاستفسار عنها',
    sentences: [
      { id: 41, german: "Ich möchte einen Termin vereinbaren.", arabic: "أود حجز موعد." },
      { id: 42, german: "Kann ich den Termin verschieben?", arabic: "هل يمكنني تأجيل الموعد؟" },
      { id: 43, german: "Wie lange muss ich ungefähr warten?", arabic: "كم سأنتظر تقريبًا؟" },
      { id: 44, german: "Ich bin nüchtern gekommen.", arabic: "جئت صائمًا (دون أكل أو شرب)." },
      { id: 45, german: "Darf ich eine Begleitperson mitbringen?", arabic: "هل يُسمح لي بإحضار مرافق؟" },
      { id: 46, german: "Haben Sie die Überweisung vom Hausarzt dabei?", arabic: "هل معك خطاب التحويل من طبيب الأسرة؟" }
    ]
  },
  {
    id: 'symptoms_history_extra',
    title: '6. وصف الأعراض بدقة والتاريخ المرضي',
    sentences: [
      { id: 47, german: "Seit wann haben Sie diese Beschwerden?", arabic: "منذ متى تعاني من هذه الأعراض؟" },
      { id: 48, german: "Mir ist schwindelig und übel.", arabic: "أشعر بدوخة وغثيان." },
      { id: 49, german: "Ich habe Schmerzen im Brustkorb.", arabic: "أشعر بألم في الصدر." },
      { id: 50, german: "Ich habe Rückenschmerzen.", arabic: "أعاني من آلام في الظهر." },
      { id: 51, german: "Haben Sie Vorerkrankungen wie Diabetes oder Bluthochdruck?", arabic: "هل لديك أمراض مزمنة مثل السكري أو ارتفاع الضغط؟" },
      { id: 52, german: "Sind Sie schwanger oder könnten Sie schwanger sein?", arabic: "هل أنتِ حامل أو قد تكونين حاملًا؟" },
      { id: 53, german: "Haben Sie eine Allergie gegen Penicillin?", arabic: "هل لديك حساسية من البنسلين؟" }
    ]
  },
  {
    id: 'results_followup_extra',
    title: '7. الفحوصات والنتائج والمتابعة',
    sentences: [
      { id: 54, german: "Wann bekomme ich die Ergebnisse?", arabic: "متى سأحصل على النتائج؟" },
      { id: 55, german: "Wir müssen noch einen Ultraschall machen.", arabic: "نحتاج إلى إجراء فحص بالموجات فوق الصوتية." },
      { id: 56, german: "Die Blutwerte sind unauffällig.", arabic: "نتائج الدم طبيعية ولا تشير لشيء مقلق." },
      { id: 57, german: "Bitte kommen Sie in einer Woche zur Kontrolle.", arabic: "من فضلك تعال بعد أسبوع للمتابعة." },
      { id: 58, german: "Können Sie mir bitte eine Krankschreibung ausstellen?", arabic: "هل يمكنك إعطائي إجازة مرضية من فضلك؟" },
      { id: 59, german: "Haben Sie noch Fragen zur Diagnose?", arabic: "هل لديك أي أسئلة أخرى حول التشخيص؟" },
      { id: 60, german: "Bei Verschlechterung kommen Sie sofort wieder.", arabic: "إذا ساءت الحالة، عد فورًا." }
    ]
  }
];

export default function SentencesClinicVisit() {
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
      <h1 className="page-title">جمل العيادة والطبيب والمريض باللغة الألمانية</h1>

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