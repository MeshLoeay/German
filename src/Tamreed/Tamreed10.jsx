import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'emergency_handover',
    title: '1. الطوارئ، تسليم الحالة، وإنهاء الوردية',
    sentences: [
      { id: 1, german: "Rufen Sie bitte sofort den Arzt!", arabic: "اتصل بالطبيب فورًا من فضلك!" },
      { id: 2, german: "Der Patient ist bewusstlos.", arabic: "المريض فاقد الوعي." },
      { id: 3, german: "Der Patient atmet nicht.", arabic: "المريض لا يتنفس." },
      { id: 4, german: "Bitte bringen Sie den Notfallwagen.", arabic: "أحضر عربة الطوارئ من فضلك." },
      { id: 5, german: "Wir beginnen mit der Reanimation.", arabic: "سنبدأ الإنعاش القلبي الرئوي." },
      { id: 6, german: "Bitte holen Sie den Defibrillator.", arabic: "أحضر جهاز الصدمات من فضلك." },
      { id: 7, german: "Der Blutdruck fällt.", arabic: "ضغط الدم ينخفض." },
      { id: 8, german: "Der Puls ist sehr schwach.", arabic: "النبض ضعيف جدًا." },
      { id: 9, german: "Die Sauerstoffsättigung sinkt.", arabic: "تشبع الأكسجين ينخفض." },
      { id: 10, german: "Bitte geben Sie Sauerstoff.", arabic: "أعطِ أكسجين من فضلك." },
      { id: 11, german: "Bitte bereiten Sie die Medikamente vor.", arabic: "جهز الأدوية من فضلك." },
      { id: 12, german: "Der Patient ist jetzt stabil.", arabic: "المريض مستقر الآن." },
      { id: 13, german: "Ich übergebe den Patienten.", arabic: "سأسلم حالة المريض." },
      { id: 14, german: "Die Vitalzeichen sind stabil.", arabic: "العلامات الحيوية مستقرة." },
      { id: 15, german: "Alle Medikamente wurden gegeben.", arabic: "تم إعطاء جميع الأدوية." },
      { id: 16, german: "Die Infusion läuft problemlos.", arabic: "المحلول الوريدي يعمل بشكل طبيعي." },
      { id: 17, german: "Bitte beobachten Sie den Patienten weiter.", arabic: "يرجى متابعة المريض باستمرار." },
      { id: 18, german: "Die Übergabe ist abgeschlossen.", arabic: "تم تسليم الحالة." },
      { id: 19, german: "Meine Schicht ist beendet.", arabic: "انتهت ورديتي." },
      { id: 20, german: "Ich wünsche Ihnen eine ruhige Schicht.", arabic: "أتمنى لك وردية هادئة." }
    ]
  },
  {
    id: 'emergency_extra',
    title: '2. إضافات الطوارئ والإنعاش',
    sentences: [
      { id: 21, german: "Wir brauchen sofort einen Notarzt.", arabic: "نحتاج إلى طبيب طوارئ فورًا." },
      { id: 22, german: "Der Patient reagiert nicht auf Ansprache.", arabic: "المريض لا يستجيب للنداء." },
      { id: 23, german: "Bitte schalten Sie den Monitor auf Alarm.", arabic: "من فضلك فعّل التنبيه على شاشة المراقبة." },
      { id: 24, german: "Ich starte jetzt die Herzdruckmassage.", arabic: "سأبدأ الآن بالإنعاش القلبي اليدوي." },
      { id: 25, german: "Wir bereiten die Verlegung auf die Intensivstation vor.", arabic: "نجهز لنقل المريض إلى العناية المركزة." },
      { id: 26, german: "Bitte halten Sie die Atemwege frei.", arabic: "من فضلك أبقِ مجرى الهواء مفتوحًا." }
    ]
  },
  {
    id: 'handover_extra',
    title: '3. تفاصيل تسليم الحالة (Übergabe)',
    sentences: [
      { id: 27, german: "Das ist Herr Müller, Zimmer vierzehn.", arabic: "هذا السيد مولر، الغرفة 14." },
      { id: 28, german: "Er wurde heute wegen einer Lungenentzündung aufgenommen.", arabic: "تم إدخاله اليوم بسبب التهاب رئوي." },
      { id: 29, german: "Es gibt keine neuen Allergien oder Auffälligkeiten.", arabic: "لا توجد حساسيات جديدة أو ملاحظات غير طبيعية." },
      { id: 30, german: "Um achtzehn Uhr steht die nächste Blutentnahme an.", arabic: "في الساعة 18:00 يوجد سحب دم قادم." },
      { id: 31, german: "Die Angehörigen wurden bereits informiert.", arabic: "تم إبلاغ الأقارب بالفعل." },
      { id: 32, german: "Alle wichtigen Befunde liegen in der Kurve.", arabic: "جميع النتائج المهمة موجودة في ملف المتابعة." }
    ]
  },
  {
    id: 'shift_end_extra',
    title: '4. إنهاء الوردية والتنسيق بين الفرق',
    sentences: [
      { id: 33, german: "Haben Sie noch Fragen zu den Patienten?", arabic: "هل لديك أي أسئلة حول المرضى؟" },
      { id: 34, german: "Ich habe die Betäubungsmittel kontrolliert und gegengezeichnet.", arabic: "لقد راجعت الأدوية المخدرة ووقّعت عليها." },
      { id: 35, german: "Der Müll und die Wäsche wurden entsorgt.", arabic: "تم التخلص من النفايات وفرز الغسيل." },
      { id: 36, german: "Ich bin morgen wieder im Frühdienst.", arabic: "سأكون غدًا في وردية الصباح مرة أخرى." },
      { id: 37, german: "Vielen Dank für die gute Zusammenarbeit.", arabic: "شكرًا جزيلًا على التعاون الجيد." },
      { id: 38, german: "Kommen Sie gut nach Hause!", arabic: "توصل بالسلامة إلى المنزل!" }
    ]
  }
];

export default function SentencesEmergencyHandover() {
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
      <h1 className="page-title">الطوارئ، تسليم الحالة، وإنهاء الوردية باللغة الألمانية</h1>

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