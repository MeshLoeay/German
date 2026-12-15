import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'solange-sentences',
    title: 'جمل أداة الربط (solange) - طالما / ما دام',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Solange ich Zeit habe, helfe ich dir.", arabic: "طالما لديّ وقت، أساعدك." },
      { id: 2, level: "A1", german: "Du kannst hier bleiben, solange du möchtest.", arabic: "يمكنك البقاء هنا طالما تريد." },
      { id: 3, level: "A1", german: "Solange es regnet, bleiben wir zu Hause.", arabic: "ما دام المطر يهطل، نبقى في المنزل." },
      { id: 4, level: "A1", german: "Ich lerne Deutsch, solange ich motiviert bin.", arabic: "أتعلم الألمانية ما دمت متحفزًا." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Solange du Hunger hast, kannst du essen.", arabic: "طالما كنت جائعًا، يمكنك أن تأكل." },
      { id: 6, level: "A1", german: "Wir gehen spazieren, solange die Sonne scheint.", arabic: "نذهب للتنزه ما دامت الشمس ساطعة." },
      { id: 7, level: "A1", german: "Solange ich fit bin, mache ich Sport.", arabic: "طالما كنت نشيطًا، أمارس الرياضة." },
      { id: 8, level: "A1", german: "Er arbeitet weiter, solange er nicht müde ist.", arabic: "يستمر في العمل ما دام غير متعب." },
      { id: 9, level: "A1", german: "Solange wir noch Wasser haben, müssen wir nicht kaufen.", arabic: "ما دام لا يزال لدينا ماء، لا يجب أن نشتري." },
      { id: 10, level: "A1", german: "Ich höre Musik, solange ich aufräume.", arabic: "أستمع للموسيقى طالما أنني أرتب." },
      { id: 11, level: "A1", german: "Solange es kalt ist, tragen wir eine Jacke.", arabic: "ما دام الجو باردًا، نرتدي سترة." },
      { id: 12, level: "A1", german: "Sie trinkt Tee, solange es draußen schneit.", arabic: "تشرب الشاي ما دام الثلج يتساقط في الخارج." },
      { id: 13, level: "A1", german: "Wir üben jeden Tag, solange der Kurs läuft.", arabic: "نتدرب كل يوم طالما الكورس مستمر." },
      { id: 14, level: "A1", german: "Solange du im Zimmer bist, sei bitte leise.", arabic: "طالما كنت في الغرفة، التزم الهدوء من فضلك." },
      { id: 15, level: "A1", german: "Ich warte hier, solange der Bus nicht da ist.", arabic: "أنتظر هنا ما دامت الحافلة لم تأتِ." },
      { id: 16, level: "A1", german: "Solange wir gesund sind, sind wir glücklich.", arabic: "طالما كنا بصحة جيدة، فنحن سعداء." },
      { id: 17, level: "A1", german: "Er liest das Buch, solange es hell ist.", arabic: "يقرأ الكتاب ما دام النور موجودًا." },
      { id: 18, level: "A1", german: "Solange ich keinen Kaffee trinke, bin ich schläfrig.", arabic: "ما دمت لا أشرب القهوة، أشعر بالنعاس." },
      { id: 19, level: "A1", german: "Wir bleiben im Park, solange das Wetter schön ist.", arabic: "نبقى في الحديقة ما دام الطقس جميلًا." },
      { id: 20, level: "A1", german: "Solange du eine Frage hast, kannst du fragen.", arabic: "طالما كان لديك سؤال، يمكنك أن تسأل." },
      { id: 21, level: "A1", german: "Ich lerne die Wörter, solange ich mich konzentrieren kann.", arabic: "أتعلم الكلمات طالما أستطيع التركيز." },
      { id: 22, level: "A1", german: "Solange sie frei hat, besucht sie ihre Familie.", arabic: "طالما كانت إجازة، تزور عائلتها." },
      { id: 23, level: "A1", german: "Wir sitzen draußen, solange es warm ist.", arabic: "نجلس في الخارج ما دام الجو دافئًا." },
      { id: 24, level: "A1", german: "Solange ich mein Handy habe, kann ich schreiben.", arabic: "طالما هاتفي معي، أستطيع الكتابة." },
      { id: 25, level: "A1", german: "Er fährt mit dem Rad, solange es nicht regnet.", arabic: "يركب الدراجة ما دامت لا تمطر." },
      { id: 26, level: "A1", german: "Solange wir Zeit haben, trinken wir noch einen Tee.", arabic: "طالما لدينا وقت، نشرب شايًا أيضًا." },
      { id: 27, level: "A1", german: "Ich bleibe zu Hause, solange ich krank bin.", arabic: "أبقى في المنزل ما دمت مريضًا." },
      { id: 28, level: "A1", german: "Solange die Tür offen ist, kommt frische Luft herein.", arabic: "ما دام الباب مفتوحًا، يدخل هواء نقي." },
      { id: 29, level: "A1", german: "Wir machen eine Pause, solange wir müde sind.", arabic: "نأخذ استراحة طالما كنا متعبين." },
      { id: 30, level: "A1", german: "Solange du übst, wirst du besser.", arabic: "طالما تتدرب، ستصبح أفضل." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Solange die Verbindung stabil bleibt, können wir weiter sprechen.", arabic: "ما دام الاتصال مستقرًا، يمكننا متابعة الحديث." },
      { id: 32, level: "A2", german: "Wir suchen nach einer Wohnung, solange die Miete zu hoch ist.", arabic: "نبحث عن شقة ما دام الإيجار مرتفعًا جدًا." },
      { id: 33, level: "A2", german: "Solange der Vertrag nicht unterschrieben ist, gilt er noch nicht.", arabic: "ما دام العقد لم يُوقَّع بعد، فهو غير سارٍ بعد." },
      { id: 34, level: "A2", german: "Ich spare Geld, solange ich mir teure Geräte nicht leisten kann.", arabic: "أوفر المال ما دمت لا أستطيع تحمل تكلفة الأجهزة الغالية." },
      { id: 35, level: "A2", german: "Solange die Straße gesperrt ist, fahren wir eine andere Strecke.", arabic: "ما دام الشارع مغلقًا، نسلك طريقًا آخر." },
      { id: 36, level: "A2", german: "Sie bereitet sich weiter vor, solange der Termin noch nicht stattfindet.", arabic: "تواصل الاستعداد ما دام الموعد لم يُعقد بعد." },
      { id: 37, level: "A2", german: "Wir prüfen die Unterlagen, solange noch Unklarheiten bestehen.", arabic: "نفحص المستندات ما دامت هناك نقاط غير واضحة." },
      { id: 38, level: "A2", german: "Solange du dich nicht richtig erholt hast, solltest du zu Hause bleiben.", arabic: "ما دمت لم تتعافَ بشكل كامل، يجب أن تبقى في المنزل." },
      { id: 39, level: "A2", german: "Er erklärt die Regel noch einmal, solange sie nicht verstanden wird.", arabic: "يشرح القاعدة مرة أخرى ما دامت غير مفهومة." },
      { id: 40, level: "A2", german: "Solange das Gerät nicht repariert ist, nutzen wir das alte.", arabic: "ما دام الجهاز لم يُصلح، نستخدم الجهاز القديم." },
      { id: 41, level: "A2", german: "Wir arbeiten gut zusammen, solange jeder seine Aufgabe kennt.", arabic: "نتعاون بشكل جيد ما دام كل شخص يعرف مهمته." },
      { id: 42, level: "A2", german: "Solange der Akku geladen wird, bleibt das Handy an der Steckdose.", arabic: "ما دامت البطارية تُشحن، يبقى الهاتف موصولًا بالكهرباء." },
      { id: 43, level: "A2", german: "Ich empfehle das Buch weiter, solange ich von dem Inhalt überzeugt bin.", arabic: "أستمر في التوصية بالكتاب ما دمت مقتنعًا بمحتواه." },
      { id: 44, level: "A2", german: "Solange die Gäste da sind, bleibt das Wohnzimmer ordentlich.", arabic: "ما دام الضيوف موجودين، تبقى غرفة المعيشة مرتبة." },
      { id: 45, level: "A2", german: "Er beschwert sich nicht, solange der Service stimmt.", arabic: "هو لا يشتكي ما دامت الخدمة جيدة." },
      { id: 46, level: "A2", german: "Solange wir keine bessere Lösung haben, behalten wir diesen Plan.", arabic: "ما دام ليس لدينا حل أفضل، نحتفظ بهذه الخطة." },
      { id: 47, level: "A2", german: "Sie nimmt an den Treffen teil, solange sie Zeit dafür hat.", arabic: "تشارك في الاجتماعات طالما لديها وقت لذلك." },
      { id: 48, level: "A2", german: "Solange ich den Anschlusszug nicht verpasse, komme ich pünktlich an.", arabic: "ما دام لم يفتني قطار المتابعة، أصل في الموعد." },
      { id: 49, level: "A2", german: "Wir verschieben das Gespräch, solange nicht alle bereit sind.", arabic: "نؤجل المحادثة ما دام لم يكن الجميع مستعدين." },
      { id: 50, level: "A2", german: "Solange du motiviert bleibst, erreichst du dein Ziel.", arabic: "طالما بقيت متحفزًا، ستصل إلى هدفك." }
    ]
  }
];

export default function KonnektorenSolange() {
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

  // تمييز أداة الربط (solange) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'solange') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط solange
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
              textDecoration: cleanWord === 'solange' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (solange) في اللغة الألمانية</h1>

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