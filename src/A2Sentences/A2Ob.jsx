import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'ob-sentences',
    title: 'جمل أداة الربط (ob) - ما إذا / هل',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Ich weiß nicht, ob er heute kommt.", arabic: "لا أعرف ما إذا كان سيأتي اليوم." },
      { id: 2, level: "A1", german: "Sie fragt, ob du Zeit hast.", arabic: "هي تسأل إن كان لديك وقت." },
      { id: 3, level: "A1", german: "Ich möchte wissen, ob du Deutsch sprichst.", arabic: "أريد أن أعرف هل تتحدث الألمانية." },
      { id: 4, level: "A1", german: "Er fragt mich, ob ich müde bin.", arabic: "يسألني إن كنت متعبًا." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Ich weiß nicht, ob es heute regnet.", arabic: "لا أعرف ما إذا كانت ستمطر اليوم." },
      { id: 6, level: "A1", german: "Kannst du mir sagen, ob der Bus schon da ist?", arabic: "هل يمكنك أن تخبرني ما إذا كانت الحافلة هنا بالفعل؟" },
      { id: 7, level: "A1", german: "Er fragt, ob wir Hunger haben.", arabic: "يسأل ما إذا كنا جائعين." },
      { id: 8, level: "A1", german: "Ich bin nicht sicher, ob das Geschäft geöffnet ist.", arabic: "لست متأكدًا ما إذا كان المتجر مفتوحًا." },
      { id: 9, level: "A1", german: "Sie möchte wissen, ob du Kaffee trinkst.", arabic: "تود أن تعرف هل تشرب القهوة." },
      { id: 10, level: "A1", german: "Ich frage ihn, ob er morgen arbeitet.", arabic: "أسأله ما إذا كان سيعمل غدًا." },
      { id: 11, level: "A1", german: "Weißt du, ob der Zug pünktlich fährt?", arabic: "هل تعرف ما إذا كان القطار ينطلق في الموعد؟" },
      { id: 12, level: "A1", german: "Er weiß nicht, ob sie zu Hause ist.", arabic: "هو لا يعرف ما إذا كانت في المنزل." },
      { id: 13, level: "A1", german: "Ich möchte wissen, ob das Essen schmeckt.", arabic: "أريد أن أعرف ما إذا كان الطعام لذيذًا." },
      { id: 14, level: "A1", german: "Sie fragt, ob ich ein Auto habe.", arabic: "تسأل ما إذا كان لديّ سيارة." },
      { id: 15, level: "A1", german: "Ich bin unsicher, ob ich den Schlüssel dabei habe.", arabic: "لست متأكدًا ما إذا كان المفتاح معي." },
      { id: 16, level: "A1", german: "Wir wissen nicht, ob der Film heute läuft.", arabic: "نحن لا نعرف ما إذا كان الفيلم يُعرض اليوم." },
      { id: 17, level: "A1", german: "Er fragt seine Mutter, ob es Suppe gibt.", arabic: "يسأل والدته ما إذا كان هناك حساء." },
      { id: 18, level: "A1", german: "Kannst du prüfen, ob die Tür geschlossen ist?", arabic: "هل يمكنك التحقق ما إذا كان الباب مغلقًا؟" },
      { id: 19, level: "A1", german: "Ich weiß nicht, ob er gerne Musik hört.", arabic: "لا أعرف ما إذا كان يحب الاستماع للموسيقى." },
      { id: 20, level: "A1", german: "Sie fragt mich, ob ich morgen frei habe.", arabic: "تسألني ما إذا كنت إجازة غدًا." },
      { id: 21, level: "A1", german: "Ich möchte wissen, ob das Zimmer frei ist.", arabic: "أريد أن أعرف ما إذا كانت الغرفة متاحة." },
      { id: 22, level: "A1", german: "Er weiß nicht, ob er mitkommen kann.", arabic: "هو لا يعرف ما إذا كان يستطيع المجيء معنا." },
      { id: 23, level: "A1", german: "Weißt du, ob hier ein Arzt wohnt?", arabic: "هل تعرف ما إذا كان يسكن طبيب هنا؟" },
      { id: 24, level: "A1", german: "Sie fragt, ob wir noch Brot brauchen.", arabic: "تسأل ما إذا كنا لا نزال نحتاج إلى خبز." },
      { id: 25, level: "A1", german: "Ich bin nicht sicher, ob er meine Nummer hat.", arabic: "لست متأكدًا ما إذا كان لديه رقمي." },
      { id: 26, level: "A1", german: "Wir fragen den Lehrer, ob wir eine Pause machen.", arabic: "نسأل المعلم ما إذا كنا سنأخذ استراحة." },
      { id: 27, level: "A1", german: "Er möchte wissen, ob die Aufgabe schwer ist.", arabic: "يود أن يعرف ما إذا كانت المهمة صعبة." },
      { id: 28, level: "A1", german: "Ich weiß nicht, ob sie gern tanzt.", arabic: "لا أعرف ما إذا كانت تحب الرقص." },
      { id: 29, level: "A1", german: "Sie fragt, ob du schon gefrühstückt hast.", arabic: "تسأل ما إذا كنت قد تناولت الفطور بالفعل." },
      { id: 30, level: "A1", german: "Ich schaue nach, ob noch Wasser im Kühlschrank ist.", arabic: "أتفقد ما إذا كان لا يزال هناك ماء في الثلاجة." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Ich weiß noch nicht, ob der Termin verschoben wird.", arabic: "لا أعرف بعد ما إذا كان سيتم تأجيل الموعد." },
      { id: 32, level: "A2", german: "Sie fragt mich, ob ich mich für die Stelle entschieden habe.", arabic: "تسألني ما إذا كنت قد قررت اختيار الوظيفة." },
      { id: 33, level: "A2", german: "Wir möchten wissen, ob wir an dem Treffen teilnehmen können.", arabic: "نود أن نعرف ما إذا كان بإمكاننا المشاركة في الاجتماع." },
      { id: 34, level: "A2", german: "Er ist nicht sicher, ob er sich das neue Gerät leisten kann.", arabic: "هو غير متأكد ما إذا كان يستطيع تحمل تكلفة الجهاز الجديد." },
      { id: 35, level: "A2", german: "Kannst du mir sagen, ob die Straße immer noch gesperrt ist?", arabic: "هل يمكنك إخباري ما إذا كان الشارع لا يزال مغلقًا؟" },
      { id: 36, level: "A2", german: "Ich frage mich, ob er die Regel wirklich verstanden hat.", arabic: "أتساءل ما إذا كان قد فهم القاعدة حقًا." },
      { id: 37, level: "A2", german: "Sie möchte wissen, ob du den Vertrag schon unterschrieben hast.", arabic: "تود أن تعرف ما إذا كنت قد وقّعت العقد بالفعل." },
      { id: 38, level: "A2", german: "Wir prüfen gerade, ob die Verbindung stabil genug ist.", arabic: "نتحقق حاليًا ما إذا كان الاتصال مستقرًا بما يكفي." },
      { id: 39, level: "A2", german: "Er fragt, ob sich jemand über das Essen beschwert hat.", arabic: "يسأل ما إذا كان أحد قد اشتكى من الطعام." },
      { id: 40, level: "A2", german: "Ich bin unsicher, ob ich den Anschlusszug noch erreiche.", arabic: "لست متأكدًا ما إذا كنت سألحق بقطار المتابعة." },
      { id: 41, level: "A2", german: "Weißt du, ob das Konzert wegen des Regens abgesagt wurde?", arabic: "هل تعرف ما إذا كان الحفل قد أُلغي بسبب المطر؟" },
      { id: 42, level: "A2", german: "Sie hat gefragt, ob wir uns gut auf das Gespräch vorbereitet haben.", arabic: "سألت ما إذا كنا قد استعددنا جيدًا للمقابلة." },
      { id: 43, level: "A2", german: "Ich möchte klären, ob die Miete alle Nebenkosten enthält.", arabic: "أود أن أوضح ما إذا كان الإيجار يشمل جميع المصاريف الإضافية." },
      { id: 44, level: "A2", german: "Er weiß nicht, ob er die Prüfung beim ersten Mal besteht.", arabic: "لا يعرف ما إذا كان سيجتاز الامتحان من المرة الأولى." },
      { id: 45, level: "A2", german: "Wir überlegen, ob wir eine größere Wohnung mieten sollten.", arabic: "نفكر ما إذا كان ينبغي لنا استئجار شقة أكبر." },
      { id: 46, level: "A2", german: "Kannst du nachsehen, ob der Akku vollständig geladen ist?", arabic: "هل يمكنك التحقق ما إذا كانت البطارية مشحونة بالكامل؟" },
      { id: 47, level: "A2", german: "Sie fragt ihren Kollegen, ob er ihr das Programm erklären kann.", arabic: "تسأل زميلها ما إذا كان يستطيع شرح البرنامج لها." },
      { id: 48, level: "A2", german: "Ich bin gespannt, ob unsere Lösung am Ende funktioniert.", arabic: "أنا متشوق لمعرفة ما إذا كان حلّنا سينجح في النهاية." },
      { id: 49, level: "A2", german: "Er hat sich erkundigt, ob noch ein Platz im Kurs frei ist.", arabic: "استفسر ما إذا كان لا يزال هناك مقعد شاغر في الكورس." },
      { id: 50, level: "A2", german: "Wir wissen nicht, ob die Gäste pünktlich eintreffen werden.", arabic: "لا نعرف ما إذا كان الضيوف سيصلون في الموعد المحدد." }
    ]
  }
];

export default function KonnektorenOb() {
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

  // تمييز أداة الربط (ob) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'ob') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط ob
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
              textDecoration: cleanWord === 'ob' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (ob) في اللغة الألمانية</h1>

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