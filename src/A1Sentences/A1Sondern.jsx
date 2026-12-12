import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'sondern-sentences',
    title: 'جمل أداة الربط (sondern) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Er ist nicht mein Bruder, sondern mein Cousin.", arabic: "هو ليس أخي، بل ابن عمي." },
      { id: 2, german: "Ich wohne nicht in Berlin, sondern in Hamburg.", arabic: "أنا لا أسكن في برلين، بل في هامبورغ." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 3, german: "Ich trinke keinen Kaffee, sondern Tee.", arabic: "أنا لا أشرب قهوة، بل شايًا." },
      { id: 4, german: "Das ist kein Apfel, sondern eine Orange.", arabic: "هذا ليس تفاحة، بل برتقالة." },
      { id: 5, german: "Heute ist nicht Montag, sondern Dienstag.", arabic: "اليوم ليس الاثنين، بل الثلاثاء." },
      { id: 6, german: "Er kommt nicht aus Österreich, sondern aus der Schweiz.", arabic: "هو لا يأتي من النمسا، بل من سويسرا." },
      { id: 7, german: "Wir essen heute nicht zu Hause, sondern im Restaurant.", arabic: "نحن لا نأكل اليوم في المنزل، بل في المطعم." },
      { id: 8, german: "Sie lernt nicht Englisch, sondern Deutsch.", arabic: "هي لا تتعلم الإنجليزية، بل الألمانية." },
      { id: 9, german: "Das Handy ist nicht neu, sondern alt.", arabic: "الهاتف ليس جديدًا، بل قديم." },
      { id: 10, german: "Ich habe keinen Hund, sondern eine Katze.", arabic: "ليس لديّ كلب، بل قطة." },
      { id: 11, german: "Wir fahren nicht mit dem Bus, sondern mit dem Zug.", arabic: "نحن لا نسافر بالحافلة، بل بالقطار." },
      { id: 12, german: "Der Kaffee ist nicht kalt, sondern heiß.", arabic: "القهوة ليست باردة، بل ساخنة." },
      { id: 13, german: "Er arbeitet heute nicht, sondern hat frei.", arabic: "هو لا يعمل اليوم، بل لديه إجازة." },
      { id: 14, german: "Ich kaufe kein Brot, sondern Brötchen.", arabic: "أنا لا أشتري خبزًا، بل خبزًا صغيرًا (فينو/كايزر)." },
      { id: 15, german: "Das ist kein Problem, sondern eine gute Idee.", arabic: "هذه ليست مشكلة، بل فكرة جيدة." },
      { id: 16, german: "Sie ist nicht müde, sondern nur hungrig.", arabic: "هي ليست متعبة، بل جائعة فقط." },
      { id: 17, german: "Wir gehen heute nicht spazieren, sondern lernen.", arabic: "نحن لا نذهب للتنزه اليوم، بل نذاكر." },
      { id: 18, german: "Mein Vater ist kein Arzt, sondern Lehrer.", arabic: "والدي ليس طبيبًا، بل معلم." },
      { id: 19, german: "Das Wasser ist nicht still, sondern mit Kohlensäure.", arabic: "الماء ليس عاديًا، بل غازي." },
      { id: 20, german: "Ich schreibe nicht mit dem Bleistift, sondern mit dem Kuli.", arabic: "أنا لا أكتب بالقلم الرصاص، بل بالقلم الجاف." },
      { id: 21, german: "Die Jacke ist nicht blau, sondern schwarz.", arabic: "السترة ليست زرقاء، بل سوداء." },
      { id: 22, german: "Er spielt nicht Fußball, sondern Basketball.", arabic: "هو لا يلعب كرة القدم، بل كرة السلة." },
      { id: 23, german: "Wir treffen uns nicht um vier, sondern um fünf Uhr.", arabic: "نحن لا نلتقي في الرابعة، بل في الخامسة." },
      { id: 24, german: "Ich brauche kein Geld, sondern ein bisschen Zeit.", arabic: "أنا لا أحتاج إلى مال، بل إلى القليل من الوقت." },
      { id: 25, german: "Das Zimmer ist nicht klein, sondern sehr groß.", arabic: "الغرفة ليست صغيرة، بل كبيرة جدًا." },
      { id: 26, german: "Sie trinkt keine Milch, sondern Saft.", arabic: "هي لا تشرب حليبًا، بل عصيرًا." },
      { id: 27, german: "Wir fliegen nicht, sondern fahren mit dem Auto.", arabic: "نحن لا نسافر بالطائرة، بل نسافر بالسيارة." },
      { id: 28, german: "Der Film ist nicht langweilig, sondern spannend.", arabic: "الفيلم ليس مملًا، بل مشوق." },
      { id: 29, german: "Ich lese kein Buch, sondern einen Artikel.", arabic: "أنا لا أقرأ كتابًا، بل مقالًا." },
      { id: 30, german: "Das ist keine Frage, sondern eine Antwort.", arabic: "هذا ليس سؤالًا، بل إجابة." },
      { id: 31, german: "Er wohnt nicht allein, sondern mit einem Freund.", arabic: "هو لا يسكن بمفرده، بل مع صديق." },
      { id: 32, german: "Wir machen heute keine Pause, sondern arbeiten weiter.", arabic: "نحن لا نأخذ استراحة اليوم، بل نواصل العمل." },
      { id: 33, german: "Die Tasche ist nicht teuer, sondern billig.", arabic: "الحقيبة ليست غالية، بل رخيصة." },
      { id: 34, german: "Ich möchte keinen Kuchen, sondern ein Eis.", arabic: "لا أود كعكة، بل آيس كريم." },
      { id: 35, german: "Sie heißt nicht Sara, sondern Mona.", arabic: "اسمها ليس سارة، بل منى." },
      { id: 36, german: "Das Essen ist nicht scharf, sondern mild.", arabic: "الطعام ليس حارًا، بل معتدل." },
      { id: 37, german: "Wir gehen nicht zu Fuß, sondern nehmen das Fahrrad.", arabic: "نحن لا نذهب سيرًا على الأقدام، بل نأخذ الدراجة." },
      { id: 38, german: "Ich habe heute keinen Kurs, sondern Prüfung.", arabic: "ليس لديّ حصة اليوم، بل امتحان." },
      { id: 39, german: "Der Zug ist nicht zu spät, sondern pünktlich.", arabic: "القطار ليس متأخرًا، بل في موعده." },
      { id: 40, german: "Er kauft kein Fleisch, sondern Gemüse.", arabic: "هو لا يشتري لحمًا، بل خضروات." },
      { id: 41, german: "Die Tür ist nicht offen, sondern zu.", arabic: "الباب ليس مفتوحًا، بل مغلق." },
      { id: 42, german: "Ich höre kein Radio, sondern Musik auf dem Handy.", arabic: "أنا لا أستمع للراديو، بل لموسيقى على الهاتف." },
      { id: 43, german: "Wir bleiben nicht lange, sondern gehen bald.", arabic: "نحن لا نبقى طويلًا، بل سنذهب قريبًا." },
      { id: 44, german: "Das ist kein Fehler, sondern Absicht.", arabic: "هذا ليس خطأ، بل مقصود." },
      { id: 45, german: "Sie arbeitet nicht im Büro, sondern im Krankenhaus.", arabic: "هي لا تعمل في المكتب، بل في المستشفى." },
      { id: 46, german: "Ich trinke nicht gern Cola, sondern Wasser.", arabic: "لا أحب شرب الكولا، بل الماء." },
      { id: 47, german: "Der Tisch ist nicht rund, sondern eckig.", arabic: "الطاولة ليست دائرية، بل مربعة/مستطيلة." },
      { id: 48, german: "Wir lernen nicht für uns allein, sondern für die Zukunft.", arabic: "نحن لا نتعلم لأنفسنا فقط، بل للمستقبل." },
      { id: 49, german: "Er ist nicht krank, sondern nur erschöpft.", arabic: "هو ليس مريضًا، بل مرهق فقط." },
      { id: 50, german: "Das ist nicht schwer, sondern ganz einfach.", arabic: "هذا ليس صعبًا، بل سهل جدًا." }
    ]
  }
];

export default function KonnektorenSondern() {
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

  // تمييز أداة الربط (sondern) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'sondern') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط sondern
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
              textDecoration: cleanWord === 'sondern' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (sondern) في اللغة الألمانية</h1>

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