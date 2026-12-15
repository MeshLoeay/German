import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'damit-sentences',
    title: 'جمل أداة الربط (damit) - لكي / حتى',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Ich lerne Deutsch, damit ich in Deutschland arbeiten kann.", arabic: "أتعلم الألمانية لكي أستطيع العمل في ألمانيا." },
      { id: 2, level: "A1", german: "Ich spreche langsam, damit du mich verstehst.", arabic: "أتحدث ببطء لكي تفهمني." },
      { id: 3, level: "A1", german: "Sie spart Geld, damit sie ein Auto kaufen kann.", arabic: "تدّخر المال لكي تستطيع شراء سيارة." },
      { id: 4, level: "A1", german: "Er macht Sport, damit er gesund bleibt.", arabic: "يمارس الرياضة لكي يحافظ على صحته." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Ich gehe früh schlafen, damit ich morgen fit bin.", arabic: "أذهب للنوم مبكرًا لكي أكون نشيطًا غدًا." },
      { id: 6, level: "A1", german: "Wir machen das Licht an, damit wir gut sehen können.", arabic: "نشغل الضوء لكي نتمكن من الرؤية جيدًا." },
      { id: 7, level: "A1", german: "Er schreibt sich Notizen, damit er nichts vergisst.", arabic: "يكتب ملاحظات لكي لا ينسى شيئًا." },
      { id: 8, level: "A1", german: "Ich nehme einen Schirm mit, damit ich nicht nass werde.", arabic: "آخذ مظلة معي لكي لا أبتل." },
      { id: 9, level: "A1", german: "Sie übt jeden Tag, damit sie gut Deutsch spricht.", arabic: "تتدرب كل يوم لكي تتحدث الألمانية جيدًا." },
      { id: 10, level: "A1", german: "Wir fahren früh los, damit wir pünktlich ankommen.", arabic: "ننطلق مبكرًا لكي نصل في الموعد." },
      { id: 11, level: "A1", german: "Ich wiederhole die Wörter, damit ich sie lerne.", arabic: "أراجع الكلمات لكي أتعلمها." },
      { id: 12, level: "A1", german: "Er öffnet das Fenster, damit frische Luft hereinkommt.", arabic: "يفتح النافذة لكي يدخل هواء نقي." },
      { id: 13, level: "A1", german: "Wir kaufen Brot ein, damit wir Frühstück haben.", arabic: "نشتري خبزًا لكي يكون لدينا فطور." },
      { id: 14, level: "A1", german: "Ich trinke Wasser, damit ich keinen Durst habe.", arabic: "أشرب ماءً لكي لا أشعر بالعطش." },
      { id: 15, level: "A1", german: "Sie zieht eine Jacke an, damit ihr nicht kalt ist.", arabic: "ترتدي سترة لكي لا تشعر بالبرد." },
      { id: 16, level: "A1", german: "Wir lernen zusammen, damit es mehr Spaß macht.", arabic: "نذاكر معًا لكي يكون الأمر أكثر متعة." },
      { id: 17, level: "A1", german: "Ich stelle den Wecker, damit ich rechtzeitig aufstehe.", arabic: "أضبط المنبه لكي أستيقظ في الوقت المناسب." },
      { id: 18, level: "A1", german: "Er spricht laut, damit ihn alle hören können.", arabic: "يتحدث بصوت عالٍ لكي يتمكن الجميع من سماعه." },
      { id: 19, level: "A1", german: "Sie räumt das Zimmer auf, damit es sauber ist.", arabic: "ترتب الغرفة لكي تكون نظيفة." },
      { id: 20, level: "A1", german: "Wir nehmen den Bus, damit wir schnell dort sind.", arabic: "نأخذ الحافلة لكي نصل إلى هناك بسرعة." },
      { id: 21, level: "A1", german: "Ich mache eine Pause, damit ich mich erholen kann.", arabic: "أخذ استراحة لكي أتمكن من الراحة." },
      { id: 22, level: "A1", german: "Er liest den Text noch einmal, damit er ihn versteht.", arabic: "يقرأ النص مرة أخرى لكي يفهمه." },
      { id: 23, level: "A1", german: "Wir schreiben eine Liste, damit wir nichts vergessen.", arabic: "نكتب قائمة لكي لا ننسى شيئًا." },
      { id: 24, level: "A1", german: "Sie schaltet den Fernseher aus, damit sie schlafen kann.", arabic: "تطفئ التلفاز لكي تستطيع النوم." },
      { id: 25, level: "A1", german: "Ich lade mein Handy auf, damit der Akku voll ist.", arabic: "أشحن هاتفي لكي تمتلئ البطارية." },
      { id: 26, level: "A1", german: "Er kocht selbst, damit er Geld spart.", arabic: "يطبخ بنفسه لكي يوفر المال." },
      { id: 27, level: "A1", german: "Wir fragen den Lehrer, damit wir die Aufgabe lösen.", arabic: "نسأل المعلم لكي نحل المهمة." },
      { id: 28, level: "A1", german: "Sie packt ihre Tasche, damit sie morgen bereit ist.", arabic: "تحزم حقيبتها لكي تكون جاهزة غدًا." },
      { id: 29, level: "A1", german: "Ich gehe zu Fuß, damit ich Bewegung bekomme.", arabic: "أذهب سيرًا على الأقدام لكي أحصل على حركة." },
      { id: 30, level: "A1", german: "Wir schließen die Tür, damit es leise bleibt.", arabic: "نغلق الباب لكي يبقى المكان هادئًا." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Ich lese den Vertrag genau, damit ich keine Fehler mache.", arabic: "أقرأ العقد بدقة لكي لا أرتكب أخطاء." },
      { id: 32, level: "A2", german: "Sie bereitet sich gut vor, damit sie das Gespräch besteht.", arabic: "تستعد جيدًا لكي تجتاز المقابلة." },
      { id: 33, level: "A2", german: "Wir vereinbaren einen Termin, damit wir genug Zeit haben.", arabic: "نتفق على موعد لكي يكون لدينا وقت كافٍ." },
      { id: 34, level: "A2", german: "Er erklärt die Regel klar, damit alle sie verstehen.", arabic: "يشرح القاعدة بوضوح لكي يفهمها الجميع." },
      { id: 35, level: "A2", german: "Ich spare Geld, damit ich mir das Gerät leisten kann.", arabic: "أوفر المال لكي أستطيع تحمل تكلفة الجهاز." },
      { id: 36, level: "A2", german: "Wir fahren eine andere Strecke, damit wir nicht im Stau stehen.", arabic: "نسلك طريقًا آخر لكي لا نقف في الازدحام." },
      { id: 37, level: "A2", german: "Sie informiert uns frühzeitig, damit wir den Plan ändern können.", arabic: "تخبرنا مبكرًا لكي نتمكن من تعديل الخطة." },
      { id: 38, level: "A2", german: "Ich prüfe die Verbindung, damit das Gespräch nicht abbricht.", arabic: "أفحص الاتصال لكي لا تنقطع المحادثة." },
      { id: 39, level: "A2", german: "Wir vergleichen die Preise, damit wir uns gut entscheiden.", arabic: "نقارن الأسعار لكي نتخذ قرارًا جيدًا." },
      { id: 40, level: "A2", german: "Er notiert die Adresse, damit er den Weg leicht findet.", arabic: "يدوّن العنوان لكي يجد الطريق بسهولة." },
      { id: 41, level: "A2", german: "Sie bleibt zu Hause, damit sie sich richtig erholt.", arabic: "تبقى في المنزل لكي تتعافى بشكل جيد." },
      { id: 42, level: "A2", german: "Ich empfehle dir dieses Buch, damit du besser üben kannst.", arabic: "أنصحك بهذا الكتاب لكي تتمكن من التدرب بشكل أفضل." },
      { id: 43, level: "A2", german: "Wir arbeiten eng zusammen, damit das Projekt pünktlich fertig wird.", arabic: "نعمل معًا عن قرب لكي ينتهي المشروع في الموعد." },
      { id: 44, level: "A2", german: "Er spricht deutlich, damit man ihn auch bei schlechtem Ton versteht.", arabic: "يتحدث بوضوح لكي يُفهم حتى مع ضعف الصوت." },
      { id: 45, level: "A2", german: "Ich kontrolliere die Unterlagen, damit keine Lücken bleiben.", arabic: "أراجع المستندات لكي لا تبقى أي ثغرات." },
      { id: 46, level: "A2", german: "Sie stellt den Wecker früher, damit sie den Zug nicht verpasst.", arabic: "تضبط المنبه أبكر لكي لا يفوتها القطار." },
      { id: 47, level: "A2", german: "Wir suchen eine ruhige Wohnung, damit wir gut lernen können.", arabic: "نبحث عن شقة هادئة لكي نتمكن من المذاكرة جيدًا." },
      { id: 48, level: "A2", german: "Er schickt die Nachricht ab, damit alle rechtzeitig Bescheid wissen.", arabic: "يرسل الرسالة لكي يعرف الجميع في الوقت المناسب." },
      { id: 49, level: "A2", german: "Ich verschiebe den Termin, damit wir eine bessere Lösung finden.", arabic: "أؤجل الموعد لكي نجد حلًا أفضل." },
      { id: 50, level: "A2", german: "Wir bedanken uns herzlich, damit sie unsere Wertschätzung spürt.", arabic: "نشكرها بحرارة لكي تشعر بتقديرنا." }
    ]
  }
];

export default function KonnektorenDamit() {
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

  // تمييز أداة الربط (damit) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'damit') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط damit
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
              textDecoration: cleanWord === 'damit' ? 'underline' : 'none',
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
          boxSizing: 'border-box';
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
      <h1 className="page-title">أدوات الربط: استخدام (damit) في اللغة الألمانية</h1>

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