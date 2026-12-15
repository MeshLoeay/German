import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'waehrend-sentences',
    title: 'جمل أداة الربط (während) - بينما / في حين',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Während ich lerne, hört mein Bruder Musik.", arabic: "بينما أدرس، يستمع أخي إلى الموسيقى." },
      { id: 2, level: "A1", german: "Ich höre Musik, während ich arbeite.", arabic: "أستمع إلى الموسيقى بينما أعمل." },
      { id: 3, level: "A1", german: "Während sie kocht, telefoniert sie.", arabic: "بينما تطبخ، تتحدث في الهاتف." },
      { id: 4, level: "A1", german: "Er liest ein Buch, während seine Frau fernsieht.", arabic: "يقرأ كتابًا بينما تشاهد زوجته التلفاز." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Während es regnet, bleiben wir zu Hause.", arabic: "بينما تمطر، نبقى في المنزل." },
      { id: 6, level: "A1", german: "Ich trinke Kaffee, während ich die Zeitung lese.", arabic: "أشرب القهوة بينما أقرأ الجريدة." },
      { id: 7, level: "A1", german: "Während wir essen, sprechen wir über den Tag.", arabic: "بينما نأكل، نتحدث عن اليوم." },
      { id: 8, level: "A1", german: "Sie macht Sport, während ihr Mann schläft.", arabic: "هي تمارس الرياضة بينما ينام زوجها." },
      { id: 9, level: "A1", german: "Während ich auf den Bus warte, höre ich einen Podcast.", arabic: "بينما أنتظر الحافلة، أستمع إلى بودكاست." },
      { id: 10, level: "A1", german: "Wir lernen Vokabeln, während wir im Zug sitzen.", arabic: "نتعلم مفردات بينما نجلس في القطار." },
      { id: 11, level: "A1", german: "Während er duscht, läuft das Radio.", arabic: "بينما يستحم، يعمل الراديو." },
      { id: 12, level: "A1", german: "Ich schreibe Notizen, während der Lehrer erklärt.", arabic: "أكتب ملاحظات بينما يشرح المعلم." },
      { id: 13, level: "A1", german: "Während sie aufräumt, putzt er das Bad.", arabic: "بينما ترتب هي، ينظف هو الحمام." },
      { id: 14, level: "A1", german: "Wir trinken Tee, während es draußen schneit.", arabic: "نشرب الشاي بينما يتساقط الثلج في الخارج." },
      { id: 15, level: "A1", german: "Während ich den Kaffee mache, deckt sie den Tisch.", arabic: "بينما أعد القهوة، تجهز هي الطاولة." },
      { id: 16, level: "A1", german: "Er übt Deutsch, während er im Park spaziert.", arabic: "يتدرب على الألمانية بينما يتنزه في الحديقة." },
      { id: 17, level: "A1", german: "Während wir im Urlaub sind, gießt ein Freund die Blumen.", arabic: "بينما نحن في إجازة، يسقي صديق الأزهار." },
      { id: 18, level: "A1", german: "Ich lächle, während ich das Foto ansehe.", arabic: "أبتسم بينما أنظر إلى الصورة." },
      { id: 19, level: "A1", german: "Während sie einkaufen geht, warte ich im Café.", arabic: "بينما تذهب للتسوق، أنتظر في المقهى." },
      { id: 20, level: "A1", german: "Wir machen Hausaufgaben, während der Fernseher aus ist.", arabic: "نحل الواجبات المنزلية بينما التلفاز مطفأ." },
      { id: 21, level: "A1", german: "Während er fährt, singt er ein Lied.", arabic: "بينما يقود، يغني أغنية." },
      { id: 22, level: "A1", german: "Ich wiederhole die Wörter, während ich im Bett liege.", arabic: "أراجع الكلمات بينما أنا مستلقٍ في السرير." },
      { id: 23, level: "A1", german: "Während die Sonne scheint, arbeiten wir im Garten.", arabic: "بينما تشرق الشمس، نعمل في الحديقة." },
      { id: 24, level: "A1", german: "Sie schreibt eine Nachricht, während sie auf dich wartet.", arabic: "تكتب رسالة بينما تنتظرك." },
      { id: 25, level: "A1", german: "Während wir kochen, hören wir leise Musik.", arabic: "بينما نطبخ، نستمع إلى موسيقى هادئة." },
      { id: 26, level: "A1", german: "Er trinkt Wasser, während er läuft.", arabic: "يشرب ماءً بينما يركض." },
      { id: 27, level: "A1", german: "Während ich mein Zimmer aufräume, suche ich meinen Schlüssel.", arabic: "بينما أرتب غرفتي، أبحث عن مفتاحي." },
      { id: 28, level: "A1", german: "Sie liest ein Buch, während der Zug fährt.", arabic: "تقرأ كتابًا بينما يسير القطار." },
      { id: 29, level: "A1", german: "Während wir pausieren, essen wir ein Brot.", arabic: "بينما نأخذ استراحة، نأكل خبزًا." },
      { id: 30, level: "A1", german: "Er schläft ein, während er fernsieht.", arabic: "يغلبه النعاس بينما يشاهد التلفاز." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Während ich den Vertrag lese, prüft sie die Preise.", arabic: "بينما أقرأ العقد، تفحص هي الأسعار." },
      { id: 32, level: "A2", german: "Während der Termin verschoben wird, bereiten wir die Unterlagen vor.", arabic: "بينما يتم تأجيل الموعد، نجهز المستندات." },
      { id: 33, level: "A2", german: "Er macht sich Notizen, während er an dem Treffen teilnimmt.", arabic: "يدوّن ملاحظات بينما يشارك في الاجتماع." },
      { id: 34, level: "A2", german: "Während wir eine andere Strecke fahren, suchen wir einen Parkplatz.", arabic: "بينما نسلك طريقًا آخر، نبحث عن موقف سيارات." },
      { id: 35, level: "A2", german: "Sie erklärt die Regel, während die anderen die Übung lösen.", arabic: "تشرح القاعدة بينما يحل الآخرون التمرين." },
      { id: 36, level: "A2", german: "Während die Verbindung schlecht ist, warten wir mit dem Gespräch.", arabic: "بينما الاتصال سيئ، ننتظر بالمحادثة." },
      { id: 37, level: "A2", german: "Ich vergleiche verschiedene Angebote, während ich nach einer Wohnung suche.", arabic: "أقارن عروضًا مختلفة بينما أبحث عن شقة." },
      { id: 38, level: "A2", german: "Während er sich beschwert, bleibt der Mitarbeiter ruhig.", arabic: "بينما يشتكي هو، يبقى الموظف هادئًا." },
      { id: 39, level: "A2", german: "Sie trinkt heißen Tee, während sie sich von der Erkältung erholt.", arabic: "تشرب شايًا ساخنًا بينما تتعافى من نزلة البرد." },
      { id: 40, level: "A2", german: "Während wir gut zusammenarbeiten, geht das Projekt schnell voran.", arabic: "بينما نتعاون بشكل جيد، يتقدم المشروع بسرعة." },
      { id: 41, level: "A2", german: "Ich lade den Akku auf, während ich meine E-Mails checke.", arabic: "أشحن البطارية بينما أتفقد رسائلي الإلكترونية." },
      { id: 42, level: "A2", german: "Während sie die Präsentation hält, achten alle auf ihre Aussprache.", arabic: "بينما تقدم العرض التقديمي، ينتبه الجميع لنطقها." },
      { id: 43, level: "A2", german: "Er sucht nach einer Lösung, während die anderen diskutieren.", arabic: "يبحث عن حل بينما يتناقش الآخرون." },
      { id: 44, level: "A2", german: "Während wir am Gleis warten, informieren wir uns über den Anschlusszug.", arabic: "بينما ننتظر على الرصيف، نستعلم عن قطار المتابعة." },
      { id: 45, level: "A2", german: "Ich notiere die wichtigsten Punkte, während ich das Buch empfehle.", arabic: "أدوّن أهم النقاط بينما أوصي بالكتاب." },
      { id: 46, level: "A2", german: "Während sie sich auf das Gespräch vorbereitet, wiederholt sie die Fragen.", arabic: "بينما تستعد للمقابلة، تراجع الأسئلة." },
      { id: 47, level: "A2", german: "Wir räumen das Zimmer auf, während die Gäste schon unterwegs sind.", arabic: "نرتب الغرفة بينما الضيوف في الطريق بالفعل." },
      { id: 48, level: "A2", german: "Er korrigiert die Fehler, während ich den Text vorlese.", arabic: "يصحح الأخطاء بينما أقرأ النص بصوت عالٍ." },
      { id: 49, level: "A2", german: "Während wir auf die Ergebnisse warten, planen wir den nächsten Schritt.", arabic: "بينما ننتظر النتائج، نخطط للخطوة التالية." },
      { id: 50, level: "A2", german: "Ich bedanke mich bei ihm, während wir uns verabschieden.", arabic: "أشكره بينما نودع بعضنا." }
    ]
  }
];

export default function KonnektorenWaehrend() {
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

  // تمييز أداة الربط (während) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'während') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط während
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
              textDecoration: cleanWord === 'während' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (während) في اللغة الألمانية</h1>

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