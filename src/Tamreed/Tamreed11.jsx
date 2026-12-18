import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'patient_exam',
    title: '1. مع المريض والفحص',
    sentences: [
      { id: 1, german: "Was führt Sie heute zu uns?", arabic: "ما الذي جاء بك إلينا اليوم؟" },
      { id: 2, german: "Welche Beschwerden haben Sie?", arabic: "ما الأعراض التي تعاني منها؟" },
      { id: 3, german: "Seit wann haben Sie diese Beschwerden?", arabic: "منذ متى تعاني من هذه الأعراض؟" },
      { id: 4, german: "Wo genau haben Sie Schmerzen?", arabic: "أين تشعر بالألم تحديدًا؟" },
      { id: 5, german: "Wie stark sind die Schmerzen auf einer Skala von null bis zehn?", arabic: "ما شدة الألم على مقياس من صفر إلى عشرة؟" }
    ]
  },
  {
    id: 'medical_history_meds',
    title: '2. التاريخ المرضي والأدوية',
    sentences: [
      { id: 6, german: "Haben Sie Vorerkrankungen?", arabic: "هل لديك أمراض سابقة؟" },
      { id: 7, german: "Nehmen Sie regelmäßig Medikamente ein?", arabic: "هل تتناول أدوية بانتظام؟" },
      { id: 8, german: "Haben Sie Allergien gegen Medikamente?", arabic: "هل لديك حساسية تجاه أدوية معينة؟" },
      { id: 9, german: "Sind Sie schon einmal operiert worden?", arabic: "هل سبق أن خضعت لعملية جراحية؟" },
      { id: 10, german: "Rauchen Sie oder trinken Sie Alkohol?", arabic: "هل تدخن أو تتناول الكحول؟" }
    ]
  },
  {
    id: 'tests_diagnosis',
    title: '3. الفحوصات والتشخيص',
    sentences: [
      { id: 11, german: "Ich möchte Sie kurz untersuchen.", arabic: "أود أن أفحصك سريعًا!" },
      { id: 12, german: "Wir müssen eine Blutuntersuchung machen.", arabic: "نحتاج إلى إجراء تحليل دم." },
      { id: 13, german: "Ich möchte ein EKG machen lassen.", arabic: "أريد إجراء تخطيط للقلب." },
      { id: 14, german: "Wir brauchen noch weitere Untersuchungen.", arabic: "نحتاج إلى مزيد من الفحوصات." },
      { id: 15, german: "Die Untersuchungsergebnisse liegen noch nicht vor.", arabic: "نتائج الفحوصات لم تظهر بعد." }
    ]
  },
  {
    id: 16,
    title: '4. التشخيص والعلاج',
    sentences: [
      { id: 16, german: "Die Untersuchung zeigt keine Auffälligkeiten.", arabic: "الفحص لا يُظهر أي نتائج غير طبيعية." },
      { id: 17, german: "Wir haben den Verdacht auf eine Infektion.", arabic: "نشتبه في وجود عدوى." },
      { id: 18, german: "Ich werde Ihnen ein Medikament verschreiben.", arabic: "سأصف لك دواءً!" },
      { id: 19, german: "Sie sollten sich heute noch schonen.", arabic: "يجب أن ترتاح اليوم." },
      { id: 20, german: "Wenn sich Ihre Beschwerden verschlimmern, kommen Sie bitte sofort wieder.", arabic: "إذا ساءت أعراضك يُرجى العودة فورًا!" }
    ]
  },
  {
    id: 'anamnesis_extra_symptoms',
    title: '5. تفاصيل إضافية للأعراض والفحص',
    sentences: [
      { id: 21, german: "Treten die Beschwerden plötzlich oder allmählich auf?", arabic: "هل تظهر الأعراض فجأة أم تدريجيًا؟" },
      { id: 22, german: "Haben Sie Fieber gemessen, und wie hoch war es?", arabic: "هل قست الحرارة، وكم كانت؟" },
      { id: 23, german: "Haben Sie Übelkeit, Erbrechen oder Durchfall?", arabic: "هل تعاني من غثيان أو قيء أو إسهال؟" },
      { id: 24, german: "Haben Sie Schmerzen beim Wasserlassen?", arabic: "هل تشعر بألم عند التبول؟" },
      { id: 25, german: "Bitte machen Sie den Bauch weich und locker.", arabic: "من فضلك اجعل بطنك مسترخيًا ولينًا." },
      { id: 26, german: "Tut es beim Drücken hier weh?", arabic: "هل يؤلم عند الضغط هنا؟" }
    ]
  },
  {
    id: 'anamnesis_extra_history',
    title: '6. التاريخ العائلي ونمط الحياة والحساسية',
    sentences: [
      { id: 27, german: "Gibt es in Ihrer Familie Herz-Kreislauf-Erkrankungen?", arabic: "هل يوجد في عائلتك أمراض قلب أو أوعية دموية؟" },
      { id: 28, german: "Haben Sie einen Impfpass dabei?", arabic: "هل معك دفتر التطعيمات؟" },
      { id: 29, german: "Wie sieht die Reaktion bei Ihrer Allergie aus?", arabic: "كيف يظهر رد الفعل التحسسي لديك؟" },
      { id: 30, german: "Haben Sie in den letzten Wochen Antibiotika genommen?", arabic: "هل تناولت مضادات حيوية خلال الأسابيع الماضية؟" },
      { id: 31, german: "Wie ist Ihr Schlaf in letzter Zeit?", arabic: "كيف هو نومك في الفترة الأخيرة؟" },
      { id: 32, german: "Haben Sie ungewollt Gewicht verloren?", arabic: "هل فقدت وزنًا دون قصد؟" }
    ]
  },
  {
    id: 'anamnesis_extra_tests',
    title: '7. الفحوصات المتقدمة والنتائج',
    sentences: [
      { id: 33, german: "Wir nehmen Ihnen noch einen Abstrich ab.", arabic: "سنأخذ منك مسحة إضافية." },
      { id: 34, german: "Bitte geben Sie eine Urinprobe ab.", arabic: "من فضلك قدّم عينة بول." },
      { id: 35, german: "Der Ultraschall ist unauffällig.", arabic: "فحص الموجات فوق الصوتية طبيعي." },
      { id: 36, german: "Die Entzündungswerte sind erhöht.", arabic: "مؤشرات الالتهاب مرتفعة." },
      { id: 37, german: "Wir besprechen den Befund gleich gemeinsam.", arabic: "سنناقش التقرير معًا بعد قليل." }
    ]
  },
  {
    id: 'anamnesis_extra_plan',
    title: '8. خطة العلاج والمتابعة والتحذيرات',
    sentences: [
      { id: 38, german: "Bitte führen Sie die Therapie wie besprochen fort.", arabic: "من فضلك استمر في العلاج كما تم الاتفاق." },
      { id: 39, german: "Bei hohem Fieber oder Atemnot rufen Sie sofort den Notruf.", arabic: "عند ارتفاع الحرارة الشديد أو ضيق التنفس اتصل بالطوارئ فورًا." },
      { id: 40, german: "Haben Sie noch Fragen zu den Medikamenten?", arabic: "هل لديك أي أسئلة أخرى حول الأدوية؟" }
    ]
  }
];

export default function SentencesAnamnesisDiagnosis() {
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
      <h1 className="page-title">الفحص والتاريخ المرضي والتشخيص والعلاج</h1>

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
