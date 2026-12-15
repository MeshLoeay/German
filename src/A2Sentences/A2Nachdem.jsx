import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'nachdem-sentences',
    title: 'جمل أداة الربط (nachdem) - بعد أن',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Nachdem ich gegessen habe, gehe ich spazieren.", arabic: "بعد أن تناولت الطعام، أذهب للتنزه." },
      { id: 2, level: "A1", german: "Nachdem sie aufgestanden ist, trinkt sie Kaffee.", arabic: "بعد أن استيقظت، تشرب القهوة." },
      { id: 3, level: "A1", german: "Ich gehe schlafen, nachdem ich meine Hausaufgaben gemacht habe.", arabic: "أذهب للنوم بعد أن أنجزت واجباتي." },
      { id: 4, level: "A1", german: "Nachdem er die Arbeit beendet hat, fährt er nach Hause.", arabic: "بعد أن أنهى العمل، يعود إلى المنزل." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Nachdem ich geduscht habe, ziehe ich mich an.", arabic: "بعد أن استحممت، أرتدي ملابسي." },
      { id: 6, level: "A1", german: "Wir fahren los, nachdem wir gefrühstückt haben.", arabic: "ننطلق بعد أن تناولنا الفطور." },
      { id: 7, level: "A1", german: "Nachdem er gelernt hat, macht er eine Pause.", arabic: "بعد أن ذاكر، يأخذ استراحة." },
      { id: 8, level: "A1", german: "Ich rufe dich an, nachdem ich zu Hause angekommen bin.", arabic: "أتصل بك بعد أن وصلت إلى المنزل." },
      { id: 9, level: "A1", german: "Nachdem sie eingekauft hat, kocht sie das Essen.", arabic: "بعد أن تسوقت، تطبخ الطعام." },
      { id: 10, level: "A1", german: "Wir gehen ins Kino, nachdem wir gegessen haben.", arabic: "نذهب إلى السينما بعد أن أكلنا." },
      { id: 11, level: "A1", german: "Nachdem ich das Buch gelesen habe, lege ich es weg.", arabic: "بعد أن قرأت الكتاب، أضعه جانبًا." },
      { id: 12, level: "A1", german: "Er trinkt ein Glas Wasser, nachdem er Sport gemacht hat.", arabic: "يشرب كوب ماء بعد أن مارس الرياضة." },
      { id: 13, level: "A1", german: "Nachdem der Unterricht zu Ende ist, gehen wir nach Hause.", arabic: "بعد أن تنتهي الحصة، نذهب إلى المنزل." },
      { id: 14, level: "A1", german: "Ich schließe das Fenster, nachdem es aufgehört hat zu regnen.", arabic: "أغلق النافذة بعد أن توقفت عن المطر." },
      { id: 15, level: "A1", german: "Nachdem wir den Film gesehen haben, sprechen wir darüber.", arabic: "بعد أن شاهدنا الفيلم، نتحدث عنه." },
      { id: 16, level: "A1", german: "Sie macht das Licht aus, nachdem sie gelesen hat.", arabic: "تطفئ الضوء بعد أن قرأت." },
      { id: 17, level: "A1", german: "Nachdem ich mein Zimmer aufgeräumt habe, höre ich Musik.", arabic: "بعد أن رتبت غرفتي، أستمع للموسيقى." },
      { id: 18, level: "A1", german: "Er geht ins Bett, nachdem er ferngesehen hat.", arabic: "يذهب إلى السرير بعد أن شاهد التلفاز." },
      { id: 19, level: "A1", german: "Nachdem wir das Ticket gekauft haben, warten wir am Gleis.", arabic: "بعد أن اشترينا التذكرة، ننتظر على الرصيف." },
      { id: 20, level: "A1", german: "Ich wasche meine Hände, nachdem ich gegessen habe.", arabic: "أغسل يديّ بعد أن أكلت." },
      { id: 21, level: "A1", german: "Nachdem sie ihre Tasche gepackt hat, fährt sie zum Bahnhof.", arabic: "بعد أن حزمت حقيبتها، تذهب إلى المحطة." },
      { id: 22, level: "A1", german: "Wir trinken noch einen Tee, nachdem wir gearbeitet haben.", arabic: "نشرب شايًا آخر بعد أن عملنا." },
      { id: 23, level: "A1", german: "Nachdem er die Wörter wiederholt hat, macht er den Test.", arabic: "بعد أن راجع الكلمات، يؤدي الاختبار." },
      { id: 24, level: "A1", german: "Ich gehe einkaufen, nachdem ich eine Liste geschrieben habe.", arabic: "أذهب للتسوق بعد أن كتبت قائمة." },
      { id: 25, level: "A1", german: "Nachdem die Sonne untergegangen ist, wird es kalt.", arabic: "بعد أن غربت الشمس، يصبح الجو باردًا." },
      { id: 26, level: "A1", german: "Sie ruft ihre Mutter an, nachdem sie angekommen ist.", arabic: "تتصل بوالدتها بعد أن وصلت." },
      { id: 27, level: "A1", german: "Nachdem wir aufgeräumt haben, setzen wir uns.", arabic: "بعد أن رتبنا المكان، نجلس." },
      { id: 28, level: "A1", german: "Ich öffne das Fenster, nachdem ich aufgestanden bin.", arabic: "أفتح النافذة بعد أن استيقظت." },
      { id: 29, level: "A1", german: "Nachdem er den Kaffee getrunken hat, liest er die Zeitung.", arabic: "بعد أن شرب القهوة، يقرأ الجريدة." },
      { id: 30, level: "A1", german: "Wir gehen spazieren, nachdem es nicht mehr regnet.", arabic: "نذهب للتنزه بعد أن لم تعد تمطر." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Nachdem ich den Vertrag genau gelesen habe, habe ich ihn unterschrieben.", arabic: "بعد أن قرأت العقد بدقة، وقّعت عليه." },
      { id: 32, level: "A2", german: "Nachdem der Termin verschoben wurde, habe ich den Plan geändert.", arabic: "بعد أن تم تأجيل الموعد، غيّرت الخطة." },
      { id: 33, level: "A2", german: "Sie hat sich gut vorbereitet, nachdem sie die Tipps bekommen hat.", arabic: "استعدت جيدًا بعد أن حصلت على النصائح." },
      { id: 34, level: "A2", german: "Nachdem wir die Preise verglichen haben, haben wir uns entschieden.", arabic: "بعد أن قارنا الأسعار، اتخذنا القرار." },
      { id: 35, level: "A2", german: "Er hat sich beschwert, nachdem das Essen kalt geliefert wurde.", arabic: "اشتكى بعد أن تم توصيل الطعام باردًا." },
      { id: 36, level: "A2", german: "Nachdem ich den Zug verpasst hatte, nahm ich den nächsten.", arabic: "بعد أن فاتني القطار، استقللت القطار التالي." },
      { id: 37, level: "A2", german: "Wir haben eine andere Strecke gewählt, nachdem die Straße gesperrt war.", arabic: "اخترنا طريقًا آخر بعد أن كان الشارع مغلقًا." },
      { id: 38, level: "A2", german: "Nachdem sie die Regel erklärt hat, haben alle die Übung verstanden.", arabic: "بعد أن شرحت القاعدة، فهم الجميع التمرين." },
      { id: 39, level: "A2", german: "Ich habe mich erkältet, nachdem ich im Regen gegangen bin.", arabic: "أُصبت بنزلة برد بعد أن مشيت تحت المطر." },
      { id: 40, level: "A2", german: "Nachdem wir den Termin vereinbart haben, habe ich ihn notiert.", arabic: "بعد أن اتفقنا على الموعد، دوّنته." },
      { id: 41, level: "A2", german: "Er hat sich entschuldigt, nachdem er den Fehler bemerkt hat.", arabic: "اعتذر بعد أن لاحظ الخطأ." },
      { id: 42, level: "A2", german: "Nachdem die Verbindung wieder gut war, konnten wir weiter sprechen.", arabic: "بعد أن عاد الاتصال جيدًا، استطعنا متابعة الحديث." },
      { id: 43, level: "A2", german: "Sie hat das Buch empfohlen, nachdem sie es zu Ende gelesen hatte.", arabic: "أوصت بالكتاب بعد أن أنهت قراءته." },
      { id: 44, level: "A2", german: "Nachdem ich das Gerät aufgeladen habe, funktioniert es wieder.", arabic: "بعد أن شحنت الجهاز، يعمل من جديد." },
      { id: 45, level: "A2", german: "Wir haben uns für die Wohnung entschieden, nachdem wir sie besichtigt hatten.", arabic: "قررنا اختيار الشقة بعد أن عايناها." },
      { id: 46, level: "A2", german: "Nachdem er an dem Gespräch teilgenommen hat, war er erleichtert.", arabic: "بعد أن شارك في المقابلة، شعر بالارتياح." },
      { id: 47, level: "A2", german: "Ich habe den Schlüssel gesucht, nachdem ich nach Hause gekommen bin.", arabic: "بحثت عن المفتاح بعد أن عدت إلى المنزل." },
      { id: 48, level: "A2", german: "Nachdem die Gäste gegangen sind, haben wir die Küche aufgeräumt.", arabic: "بعد أن غادر الضيوف، رتبنا المطبخ." },
      { id: 49, level: "A2", german: "Sie hat sich herzlich bedankt, nachdem ich ihr geholfen habe.", arabic: "شكرت بحرارة بعد أن ساعدتها." },
      { id: 50, level: "A2", german: "Nachdem wir gut zusammengearbeitet haben, sind wir fertig geworden.", arabic: "بعد أن تعاونا معًا بشكل جيد، انتهينا." }
    ]
  }
];

export default function KonnektorenNachdem() {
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

  // تمييز أداة الربط (nachdem) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'nachdem') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط nachdem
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
              textDecoration: cleanWord === 'nachdem' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (nachdem) في اللغة الألمانية</h1>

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