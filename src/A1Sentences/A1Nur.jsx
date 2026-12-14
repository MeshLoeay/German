import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'nur-sentences',
    title: 'جمل أداة التحديد والحصر (nur) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich trinke nur Wasser.", arabic: "أنا أشرب الماء فقط." },
      { id: 2, german: "Er lernt nur Deutsch.", arabic: "هو يتعلم الألمانية فقط." },
      { id: 3, german: "Sie arbeitet nur am Wochenende.", arabic: "هي تعمل فقط في عطلة نهاية الأسبوع." },
      { id: 4, german: "Ich habe nur zehn Euro.", arabic: "لدي عشرة يورو فقط." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Ich esse nur ein Brot.", arabic: "أنا آكل خبزًا واحدًا فقط." },
      { id: 6, german: "Wir sprechen hier nur Deutsch.", arabic: "نحن نتحدث هنا الألمانية فقط." },
      { id: 7, german: "Er schläft nur fünf Stunden.", arabic: "هو ينام خمس ساعات فقط." },
      { id: 8, german: "Sie trinkt morgens nur Kaffee.", arabic: "هي تشرب في الصباح القهوة فقط." },
      { id: 9, german: "Ich habe heute nur wenig Zeit.", arabic: "لدي اليوم وقت قليل فقط." },
      { id: 10, german: "Das Ticket kostet nur acht Euro.", arabic: "التذكرة تكلف ثمانية يورو فقط." },
      { id: 11, german: "Wir kaufen heute nur Obst.", arabic: "نحن نشتري اليوم الفاكهة فقط." },
      { id: 12, german: "Er wohnt nur ein Jahr in Berlin.", arabic: "هو يسكن سنة واحدة فقط في برلين." },
      { id: 13, german: "Sie liest nur kurze Bücher.", arabic: "هي تقرأ كتبًا قصيرة فقط." },
      { id: 14, german: "Ich verstehe nur ein bisschen Deutsch.", arabic: "أنا أفهم القليل من الألمانية فقط." },
      { id: 15, german: "Der Zug fährt nur am Montag.", arabic: "القطار يسير يوم الاثنين فقط." },
      { id: 16, german: "Wir machen nur eine kurze Pause.", arabic: "نحن نأخذ استراحة قصيرة فقط." },
      { id: 17, german: "Er isst keinen Fisch, sondern nur Fleisch.", arabic: "هو لا يأكل السمك، بل يأكل اللحم فقط." },
      { id: 18, german: "Sie hat nur einen Bruder.", arabic: "هي لديها أخ واحد فقط." },
      { id: 19, german: "Ich brauche nur einen Stift und ein Heft.", arabic: "أحتاج إلى قلم واحد ودفتر واحد فقط." },
      { id: 20, german: "Das Zimmer ist nur klein, aber hell.", arabic: "الغرفة صغيرة فقط، ولكنها مضيئة." },
      { id: 21, german: "Wir fahren nur mit dem Bus.", arabic: "نحن نسافر بالحافلة فقط." },
      { id: 22, german: "Er arbeitet nur halbtags.", arabic: "هو يعمل بدوام جزئي فقط." },
      { id: 23, german: "Sie hört nur klassische Musik.", arabic: "هي تستمع إلى الموسيقى الكلاسيكية فقط." },
      { id: 24, german: "Ich habe nur eine Frage.", arabic: "لدي سؤال واحد فقط." },
      { id: 25, german: "Heute ist nur ein Wort neu.", arabic: "اليوم كلمة واحدة فقط جديدة." },
      { id: 26, german: "Wir bleiben nur zwei Tage in Wien.", arabic: "نحن نبقى يومين فقط في فيينا." },
      { id: 27, german: "Er trinkt keinen Alkohol, nur Saft.", arabic: "هو لا يشرب الكحول، بل العصير فقط." },
      { id: 28, german: "Sie kauft nur günstige Kleidung.", arabic: "هي تشتري ملابس رخيصة فقط." },
      { id: 29, german: "Ich lerne abends nur dreißig Minuten.", arabic: "أدرس في المساء ثلاثين دقيقة فقط." },
      { id: 30, german: "Der Film dauert nur eine Stunde.", arabic: "الفيلم يستغرق ساعة واحدة فقط." },
      { id: 31, german: "Wir haben nur noch ein Brot.", arabic: "لم يعد لدينا سوى رغيف خبز واحد فقط." },
      { id: 32, german: "Er spricht nur Englisch mit uns.", arabic: "هو يتحدث الإنجليزية معنا فقط." },
      { id: 33, german: "Sie besucht uns nur im Sommer.", arabic: "هي تزورنا في الصيف فقط." },
      { id: 34, german: "Ich nehme nur ein Stück Kuchen.", arabic: "آخذ قطعة كعك واحدة فقط." },
      { id: 35, german: "Das Handy hat nur einen kleinen Fehler.", arabic: "الهاتف به خطأ صغير واحد فقط." },
      { id: 36, german: "Wir lernen heute nur Grammatik.", arabic: "نحن نتعلم اليوم القواعد فقط." },
      { id: 37, german: "Er kommt nur kurz vorbei.", arabic: "هو يمر بسرعة لوقت قصير فقط." },
      { id: 38, german: "Sie isst zum Frühstück nur Müsli.", arabic: "هي تأكل على الفطور رقائق الحبوب فقط." },
      { id: 39, german: "Ich habe nur Bargeld dabei.", arabic: "معي نقود ورقية فقط." },
      { id: 40, german: "Die Kinder spielen nur im Garten.", arabic: "الأطفال يلعبون في الحديقة فقط." },
      { id: 41, german: "Wir sehen uns nur am Freitag.", arabic: "نلتقي يوم الجمعة فقط." },
      { id: 42, german: "Er schreibt nur kurze Nachrichten.", arabic: "هو يكتب رسائل قصيرة فقط." },
      { id: 43, german: "Sie trinkt warmes Wasser nur am Morgen.", arabic: "هي تشرب الماء الدافئ في الصباح فقط." },
      { id: 44, german: "Ich brauche nur noch fünf Minuten.", arabic: "أحتاج إلى خمس دقائق إضافية فقط." },
      { id: 45, german: "Das Buch kostet nur fünf Euro.", arabic: "الكتاب يكلف خمسة يورو فقط." },
      { id: 46, german: "Wir üben heute nur das Hören.", arabic: "نتدرب اليوم على الاستماع فقط." },
      { id: 47, german: "Er arbeitet im Homeoffice nur am Dienstag.", arabic: "هو يعمل من المنزل يوم الثلاثاء فقط." },
      { id: 48, german: "Sie mag nur grünen Tee.", arabic: "هي تحب الشاي الأخضر فقط." },
      { id: 49, german: "Ich habe nur einen freien Tag.", arabic: "لدي يوم إجازة واحد فقط." },
      { id: 50, german: "Wir essen heute nur eine Suppe.", arabic: "نحن نأكل اليوم حساءً فقط." }
    ]
  }
];

export default function KonnektorenNur() {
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

  // تمييز أداة الربط (nur) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'nur') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة nur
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
              textDecoration: cleanWord === 'nur' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (nur) في اللغة الألمانية</h1>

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