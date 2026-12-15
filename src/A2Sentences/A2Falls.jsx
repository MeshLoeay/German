import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'falls-sentences',
    title: 'جمل أداة الربط (falls) - في حالة / إذا',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Falls du Zeit hast, besuch mich.", arabic: "إذا كان لديك وقت، قم بزيارتي." },
      { id: 2, level: "A1", german: "Ich rufe dich an, falls ich Hilfe brauche.", arabic: "سأتصل بك إذا احتجت إلى المساعدة." },
      { id: 3, level: "A1", german: "Falls es regnet, bleiben wir zu Hause.", arabic: "إذا أمطرت، سنبقى في المنزل." },
      { id: 4, level: "A1", german: "Falls du Fragen hast, kannst du mich fragen.", arabic: "إذا كانت لديك أسئلة، يمكنك أن تسألني." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Falls du müde bist, geh früh schlafen.", arabic: "إذا كنت متعبًا، اذهب للنوم مبكرًا." },
      { id: 6, level: "A1", german: "Ich trinke Tee, falls kein Kaffee da ist.", arabic: "أشرب شايًا إذا لم تكن هناك قهوة." },
      { id: 7, level: "A1", german: "Falls es kalt ist, zieh eine Jacke an.", arabic: "إذا كان الجو باردًا، ارتدِ سترة." },
      { id: 8, level: "A1", german: "Wir gehen zu Fuß, falls der Bus nicht kommt.", arabic: "نذهب سيرًا على الأقدام إذا لم تأتِ الحافلة." },
      { id: 9, level: "A1", german: "Falls du Hunger hast, gibt es Brot.", arabic: "إذا كنت جائعًا، يوجد خبز." },
      { id: 10, level: "A1", german: "Ich schreibe dir, falls ich später komme.", arabic: "أكتب لك إذا أتيت متأخرًا." },
      { id: 11, level: "A1", german: "Falls das Wetter schön ist, gehen wir spazieren.", arabic: "إذا كان الطقس جميلًا، نذهب للتنزه." },
      { id: 12, level: "A1", german: "Er hilft dir gern, falls du ein Problem hast.", arabic: "هو يساعدك بكل سرور إذا كانت لديك مشكلة." },
      { id: 13, level: "A1", german: "Falls ich den Schlüssel finde, rufe ich an.", arabic: "إذا وجدت المفتاح، أتصل." },
      { id: 14, level: "A1", german: "Wir bleiben heute hier, falls es schneit.", arabic: "نبقى هنا اليوم إذا تساقط الثلج." },
      { id: 15, level: "A1", german: "Falls du Durst hast, nimm Wasser.", arabic: "إذا كنت عطشانًا، خذ ماءً." },
      { id: 16, level: "A1", german: "Ich kaufe das Buch, falls es nicht teuer ist.", arabic: "أشتري الكتاب إذا لم يكن غاليًا." },
      { id: 17, level: "A1", german: "Falls sie heute kommt, kochen wir zusammen.", arabic: "إذا أتت اليوم، نطبخ معًا." },
      { id: 18, level: "A1", german: "Wir machen eine Pause, falls du müde bist.", arabic: "نأخذ استراحة إذا كنت متعبًا." },
      { id: 19, level: "A1", german: "Falls ich keine Zeit habe, sage ich Bescheid.", arabic: "إذا لم يكن لديّ وقت، أخبرك." },
      { id: 20, level: "A1", german: "Er nimmt einen Schirm, falls es regnet.", arabic: "هو يأخذ مظلة إذا أمطرت." },
      { id: 21, level: "A1", german: "Falls du das Wort nicht kennst, schlag es nach.", arabic: "إذا لم تكن تعرف الكلمة، ابحث عنها." },
      { id: 22, level: "A1", german: "Ich gehe mit, falls du einkaufen gehst.", arabic: "أذهب معك إذا ذهبت للتسوق." },
      { id: 23, level: "A1", german: "Falls das Zimmer dunkel ist, mach Licht an.", arabic: "إذا كانت الغرفة مظلمة، أشعل الضوء." },
      { id: 24, level: "A1", german: "Wir fahren mit dem Zug, falls das Auto kaputt ist.", arabic: "نسافر بالقطار إذا كانت السيارة معطلة." },
      { id: 25, level: "A1", german: "Falls du morgen frei hast, treffen wir uns.", arabic: "إذا كنت إجازة غدًا، نلتقي." },
      { id: 26, level: "A1", german: "Ich lerne heute noch, falls ich Zeit finde.", arabic: "أذاكر اليوم أيضًا إذا وجدت وقتًا." },
      { id: 27, level: "A1", german: "Falls es laut ist, schließen wir das Fenster.", arabic: "إذا كان المكان صاخبًا، نغلق النافذة." },
      { id: 28, level: "A1", german: "Sie ruft den Arzt, falls sie Fieber hat.", arabic: "هي تتصل بالطبيب إذا كانت تعاني من الحمى." },
      { id: 29, level: "A1", german: "Falls wir spät sind, nehmen wir ein Taxi.", arabic: "إذا تأخرنا، نأخذ سيارة أجرة." },
      { id: 30, level: "A1", german: "Ich helfe dir, falls etwas unklar ist.", arabic: "أساعدك إذا كان هناك شيء غير واضح." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Falls der Termin verschoben wird, informiere ich dich sofort.", arabic: "في حالة تأجيل الموعد، أبلغك فورًا." },
      { id: 32, level: "A2", german: "Falls du den Zug verpasst, nimm den nächsten.", arabic: "إذا فاتك القطار، خذ القطار التالي." },
      { id: 33, level: "A2", german: "Wir suchen eine andere Strecke, falls die Straße gesperrt ist.", arabic: "نبحث عن طريق آخر في حالة إغلاق الشارع." },
      { id: 34, level: "A2", german: "Falls du dich erkältest, bleib besser zu Hause.", arabic: "إذا أُصبت بنزلة برد، من الأفضل أن تبقى في المنزل." },
      { id: 35, level: "A2", german: "Ich kann dir das Gerät leihen, falls du es brauchst.", arabic: "يمكنني أن أعيرك الجهاز إذا كنت تحتاجه." },
      { id: 36, level: "A2", german: "Falls die Verbindung schlecht ist, schreiben wir eine Nachricht.", arabic: "إذا كان الاتصال سيئًا، نرسل رسالة." },
      { id: 37, level: "A2", german: "Er wird sich beschweren, falls das Essen kalt ist.", arabic: "سيشتكي إذا كان الطعام باردًا." },
      { id: 38, level: "A2", german: "Falls du den Vertrag nicht verstehst, lies ihn noch einmal.", arabic: "إذا لم تفهم العقد، اقرأه مرة أخرى." },
      { id: 39, level: "A2", german: "Wir entscheiden uns für diese Wohnung, falls die Miete passt.", arabic: "نقرر اختيار هذه الشقة إذا كان الإيجار مناسبًا." },
      { id: 40, level: "A2", german: "Falls du an dem Treffen teilnimmst, bereite dich gut vor.", arabic: "إذا كنت ستشارك في الاجتماع، استعد جيدًا." },
      { id: 41, level: "A2", german: "Ich empfehle dir dieses Buch, falls du Grammatik üben möchtest.", arabic: "أنصحك بهذا الكتاب إذا كنت تود التدرب على القواعد." },
      { id: 42, level: "A2", german: "Falls der Akku leer ist, lade das Handy auf.", arabic: "إذا كانت البطارية فارغة، اشحن الهاتف." },
      { id: 43, level: "A2", german: "Sie erklärt dir die Regel, falls sie nicht klar ist.", arabic: "هي تشرح لك القاعدة إذا لم تكن واضحة." },
      { id: 44, level: "A2", german: "Falls wir uns verspäten, rufen wir rechtzeitig an.", arabic: "إذا تأخرنا، نتصل في الوقت المناسب." },
      { id: 45, level: "A2", german: "Du kannst dich bei mir melden, falls du Unterstützung brauchst.", arabic: "يمكنك التواصل معي إذا كنت تحتاج إلى دعم." },
      { id: 46, level: "A2", german: "Falls das Konzert abgesagt wird, bekommen wir das Geld zurück.", arabic: "في حالة إلغاء الحفل، نسترد المال." },
      { id: 47, level: "A2", german: "Ich prüfe die Unterlagen, falls noch Fehler drin sind.", arabic: "أفحص المستندات إذا كانت لا تزال فيها أخطاء." },
      { id: 48, level: "A2", german: "Falls du die Prüfung bestehst, feiern wir zusammen.", arabic: "إذا اجتزت الامتحان، نحتفل معًا." },
      { id: 49, level: "A2", german: "Wir räumen das Zimmer auf, falls Gäste kommen.", arabic: "نرتب الغرفة إذا أتى ضيوف." },
      { id: 50, level: "A2", german: "Falls du eine andere Lösung findest, sag mir Bescheid.", arabic: "إذا وجدت حلًا آخر، أخبرني." }
    ]
  }
];

export default function KonnektorenFalls() {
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

  // تمييز أداة الربط (falls) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'falls') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط falls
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
              textDecoration: cleanWord === 'falls' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (falls) في اللغة الألمانية</h1>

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