import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'bis-sentences',
    title: 'جمل أداة الربط (bis) - حتى / إلى أن',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Ich warte, bis du kommst.", arabic: "أنتظر حتى تأتي." },
      { id: 2, level: "A1", german: "Bleib hier, bis ich zurückkomme.", arabic: "ابقَ هنا حتى أعود." },
      { id: 3, level: "A1", german: "Wir bleiben zu Hause, bis der Regen aufhört.", arabic: "نبقى في المنزل حتى يتوقف المطر." },
      { id: 4, level: "A1", german: "Er lernt, bis er alles versteht.", arabic: "يدرس حتى يفهم كل شيء." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Ich arbeite, bis ich müde bin.", arabic: "أعمل حتى أشعر بالتعب." },
      { id: 6, level: "A1", german: "Wir warten hier, bis der Bus kommt.", arabic: "ننتظر هنا حتى تأتي الحافلة." },
      { id: 7, level: "A1", german: "Sie liest das Buch, bis es dunkel wird.", arabic: "تقرأ الكتاب حتى يحل الظلام." },
      { id: 8, level: "A1", german: "Ich bleibe im Bett, bis ich gesund bin.", arabic: "أبقى في السرير حتى أتعافى." },
      { id: 9, level: "A1", german: "Wir üben weiter, bis wir die Wörter kennen.", arabic: "نستمر في التدرب حتى نعرف الكلمات." },
      { id: 10, level: "A1", german: "Er wartet vor der Tür, bis du öffnest.", arabic: "ينتظر أمام الباب حتى تفتح." },
      { id: 11, level: "A1", german: "Ich trinke Tee, bis der Kaffee fertig ist.", arabic: "أشرب شايًا حتى تصبح القهوة جاهزة." },
      { id: 12, level: "A1", german: "Sie spielt Klavier, bis ihre Mutter ruft.", arabic: "تعزف البيانو حتى تنادي والدتها." },
      { id: 13, level: "A1", german: "Wir sitzen im Park, bis die Sonne untergeht.", arabic: "نجلس في الحديقة حتى تغرب الشمس." },
      { id: 14, level: "A1", german: "Ich schreibe Notizen, bis der Unterricht endet.", arabic: "أكتب ملاحظات حتى تنتهي الحصة." },
      { id: 15, level: "A1", german: "Er bleibt in der Küche, bis das Essen fertig ist.", arabic: "يبقى في المطبخ حتى يصبح الطعام جاهزًا." },
      { id: 16, level: "A1", german: "Wir fahren nicht los, bis alle da sind.", arabic: "لا ننطلق حتى يكون الجميع هنا." },
      { id: 17, level: "A1", german: "Ich höre Musik, bis ich einschlafe.", arabic: "أستمع للموسيقى حتى أنام." },
      { id: 18, level: "A1", german: "Sie wartet am Bahnhof, bis der Zug einfährt.", arabic: "تنتظر في المحطة حتى يدخل القطار." },
      { id: 19, level: "A1", german: "Wir lernen heute, bis wir fertig sind.", arabic: "نذاكر اليوم حتى ننتهي." },
      { id: 20, level: "A1", german: "Er schaut fern, bis sein Bruder kommt.", arabic: "يشاهد التلفاز حتى يأتي أخوه." },
      { id: 21, level: "A1", german: "Ich gehe nicht raus, bis es warm ist.", arabic: "لا أخرج حتى يصبح الجو دافئًا." },
      { id: 22, level: "A1", german: "Sie putzt das Zimmer, bis es sauber ist.", arabic: "تنظف الغرفة حتى تصبح نظيفة." },
      { id: 23, level: "A1", german: "Wir warten im Café, bis es nicht mehr schneit.", arabic: "ننتظر في المقهى حتى يتوقف تساقط الثلج." },
      { id: 24, level: "A1", german: "Ich wiederhole den Satz, bis ich ihn richtig spreche.", arabic: "أكرر الجملة حتى أنطقها بشكل صحيح." },
      { id: 25, level: "A1", german: "Er bleibt hier, bis du Zeit hast.", arabic: "يبقى هنا حتى يكون لديك وقت." },
      { id: 26, level: "A1", german: "Sie übt Deutsch, bis sie gut sprechen kann.", arabic: "تتدرب على الألمانية حتى تستطيع التحدث جيدًا." },
      { id: 27, level: "A1", german: "Wir warten auf dich, bis du fertig bist.", arabic: "ننتظرك حتى تنتهي." },
      { id: 28, level: "A1", german: "Ich lade mein Handy auf, bis der Akku voll ist.", arabic: "أشحن هاتفي حتى تمتلئ البطارية." },
      { id: 29, level: "A1", german: "Er arbeitet im Büro, bis es spät wird.", arabic: "يعمل في المكتب حتى يصبح الوقت متأخرًا." },
      { id: 30, level: "A1", german: "Wir bleiben zu Hause, bis die Gäste kommen.", arabic: "نبقى في المنزل حتى يأتي الضيوف." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Wir warten mit der Entscheidung, bis wir alle Preise verglichen haben.", arabic: "ننتظر بالقرار حتى نقارن جميع الأسعار." },
      { id: 32, level: "A2", german: "Ich lese den Vertrag weiter, bis ich jede Bedingung verstehe.", arabic: "أواصل قراءة العقد حتى أفهم كل شرط." },
      { id: 33, level: "A2", german: "Sie bleibt im Kurs, bis sie die Prüfung besteht.", arabic: "تبقى في الكورس حتى تجتاز الامتحان." },
      { id: 34, level: "A2", german: "Wir fahren eine andere Strecke, bis die Straße wieder frei ist.", arabic: "نسلك طريقًا آخر حتى يصبح الشارع سالكًا مجددًا." },
      { id: 35, level: "A2", german: "Er spart Geld, bis er sich das Gerät leisten kann.", arabic: "يوفر المال حتى يستطيع تحمل تكلفة الجهاز." },
      { id: 36, level: "A2", german: "Ich warte mit dem Anruf, bis die Verbindung stabil ist.", arabic: "أنتظر بالاتصال حتى يصبح الاتصال مستقرًا." },
      { id: 37, level: "A2", german: "Sie bereitet sich vor, bis der Termin vereinbart wird.", arabic: "تستعد حتى يتم الاتفاق على الموعد." },
      { id: 38, level: "A2", german: "Wir prüfen die Unterlagen, bis kein Fehler mehr drin ist.", arabic: "نفحص المستندات حتى لا يبقى فيها أي خطأ." },
      { id: 39, level: "A2", german: "Er bleibt zu Hause, bis er sich von der Erkältung erholt hat.", arabic: "يبقى في المنزل حتى يتعافى من نزلة البرد." },
      { id: 40, level: "A2", german: "Ich suche nach einer Wohnung, bis wir eine passende finden.", arabic: "أبحث عن شقة حتى نجد شقة مناسبة." },
      { id: 41, level: "A2", german: "Sie erklärt die Regel noch einmal, bis alle sie verstanden haben.", arabic: "تشرح القاعدة مرة أخرى حتى يفهمها الجميع." },
      { id: 42, level: "A2", german: "Wir warten am Gleis, bis der nächste Zug kommt.", arabic: "ننتظر على الرصيف حتى يأتي القطار التالي." },
      { id: 43, level: "A2", german: "Er übt die Präsentation, bis er sie ruhig halten kann.", arabic: "يتدرب على العرض التقديمي حتى يستطيع تقديمه بهدوء." },
      { id: 44, level: "A2", german: "Ich schiebe den Termin auf, bis wir eine bessere Lösung haben.", arabic: "أؤجل الموعد حتى يكون لدينا حل أفضل." },
      { id: 45, level: "A2", german: "Sie liest das Buch, bis sie es zu Ende gelesen hat.", arabic: "تقرأ الكتاب حتى تنهي قراءته." },
      { id: 46, level: "A2", german: "Wir arbeiten zusammen, bis das Projekt fertig ist.", arabic: "نعمل معًا حتى ينتهي المشروع." },
      { id: 47, level: "A2", german: "Er wartet mit der Beschwerde, bis er mit dem Leiter gesprochen hat.", arabic: "ينتظر بالشكوى حتى يتحدث مع المسؤول." },
      { id: 48, level: "A2", german: "Ich helfe dir weiter, bis du alles genau verstehst.", arabic: "أستمر في مساعدتك حتى تفهم كل شيء بدقة." },
      { id: 49, level: "A2", german: "Sie bleibt im Zimmer, bis die Gäste gegangen sind.", arabic: "تبقى في الغرفة حتى يغادر الضيوف." },
      { id: 50, level: "A2", german: "Wir warten mit dem Feiern, bis alle Ergebnisse da sind.", arabic: "ننتظر بالاحتفال حتى تظهر جميع النتائج." }
    ]
  }
];

export default function KonnektorenBis() {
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

  // تمييز أداة الربط (bis) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'bis') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط bis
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
              textDecoration: cleanWord === 'bis' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (bis) في اللغة الألمانية</h1>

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