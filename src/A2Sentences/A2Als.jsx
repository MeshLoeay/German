import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'als-sentences',
    title: 'جمل أداة الربط (als) - عندما / حينما (للماضي)',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Als ich ein Kind war, spielte ich viel.", arabic: "عندما كنت طفلًا، كنت ألعب كثيرًا." },
      { id: 2, level: "A1", german: "Als ich nach Deutschland kam, war ich glücklich.", arabic: "عندما وصلت إلى ألمانيا، كنت سعيدًا." },
      { id: 3, level: "A1", german: "Ich war müde, als ich nach Hause kam.", arabic: "كنت متعبًا عندما وصلت إلى المنزل." },
      { id: 4, level: "A1", german: "Als sie mich sah, lächelte sie.", arabic: "عندما رأتني، ابتسمت." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Als es regnete, blieben wir zu Hause.", arabic: "عندما أمطرت، بقينا في المنزل." },
      { id: 6, level: "A1", german: "Ich hatte Hunger, als ich aufwachte.", arabic: "كنت جائعًا عندما استيقظت." },
      { id: 7, level: "A1", german: "Als der Bus kam, gingen wir zur Haltestelle.", arabic: "عندما جاءت الحافلة، ذهبنا إلى الموقف." },
      { id: 8, level: "A1", german: "Sie war krank, als die Prüfung begann.", arabic: "كانت مريضة عندما بدأ الامتحان." },
      { id: 9, level: "A1", german: "Als wir jung waren, wohnten wir auf dem Land.", arabic: "عندما كنا صغارًا، كنا نسكن في الريف." },
      { id: 10, level: "A1", german: "Ich trank einen Kaffee, als ich das Buch las.", arabic: "شربت قهوة عندما كنت أقرأ الكتاب." },
      { id: 11, level: "A1", german: "Als er nach Hause ging, war es schon dunkel.", arabic: "عندما ذهب إلى المنزل، كان الجو مظلمًا بالفعل." },
      { id: 12, level: "A1", german: "Wir hatten wenig Geld, als wir Studenten waren.", arabic: "كان معنا مال قليل عندما كنا طلابًا." },
      { id: 13, level: "A1", german: "Als sie das Geschenk bekam, freute sie sich sehr.", arabic: "عندما حصلت على الهدية، فرحت كثيرًا." },
      { id: 14, level: "A1", german: "Ich rief meinen Freund an, als ich Zeit hatte.", arabic: "اتصلت بصديقي عندما كان لديّ وقت." },
      { id: 15, level: "A1", german: "Als der Film endete, gingen wir ins Restaurant.", arabic: "عندما انتهى الفيلم، ذهبنا إلى المطعم." },
      { id: 16, level: "A1", german: "Er machte Sport, als er in der Schule war.", arabic: "كان يمارس الرياضة عندما كان في المدرسة." },
      { id: 17, level: "A1", german: "Als ich gestern einkaufen ging, kaufte ich Brot.", arabic: "عندما ذهبت للتسوق أمس، اشتريت خبزًا." },
      { id: 18, level: "A1", german: "Sie lernte Deutsch, als sie in Berlin lebte.", arabic: "كانت تتعلم الألمانية عندما كانت تعيش في برلين." },
      { id: 19, level: "A1", german: "Als wir ankamen, schien die Sonne.", arabic: "عندما وصلنا، كانت الشمس ساطعة." },
      { id: 20, level: "A1", german: "Ich war sehr müde, als ich ins Bett ging.", arabic: "كنت متعبًا جدًا عندما ذهبت إلى السرير." },
      { id: 21, level: "A1", german: "Als er das Auto kaufte, hatte er noch keinen Führerschein.", arabic: "عندما اشترى السيارة، لم يكن لديه رخصة قيادة بعد." },
      { id: 22, level: "A1", german: "Wir hörten Musik, als wir zusammen kochten.", arabic: "كنا نستمع للموسيقى عندما كنا نطبخ معًا." },
      { id: 23, level: "A1", german: "Als sie anrief, arbeitete ich gerade.", arabic: "عندما اتصلت، كنت أعمل في تلك اللحظة." },
      { id: 24, level: "A1", german: "Ich verstand das Wort nicht, als ich es zum ersten Mal hörte.", arabic: "لم أفهم الكلمة عندما سمعتها لأول مرة." },
      { id: 25, level: "A1", german: "Als es schneite, fuhren wir vorsichtig.", arabic: "عندما تساقط الثلج، قدنا بحذر." },
      { id: 26, level: "A1", german: "Er hatte Durst, als er vom Sport kam.", arabic: "كان عطشانًا عندما عاد من الرياضة." },
      { id: 27, level: "A1", german: "Als wir im Park waren, sahen wir viele Hunde.", arabic: "عندما كنا في الحديقة، رأينا كلابًا كثيرة." },
      { id: 28, level: "A1", german: "Ich zog eine Jacke an, als es kalt wurde.", arabic: "ارتديت سترة عندما أصبح الجو باردًا." },
      { id: 29, level: "A1", german: "Als sie fertig war, räumte sie den Tisch ab.", arabic: "عندما انتهت، أزالت الأطباق من على الطاولة." },
      { id: 30, level: "A1", german: "Wir waren froh, als der Kurs gut lief.", arabic: "كنا سعداء عندما سار الكورس بشكل جيد." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Als ich den Vertrag unterschrieb, hatte ich ihn genau gelesen.", arabic: "عندما وقّعت العقد، كنت قد قرأته بدقة." },
      { id: 32, level: "A2", german: "Als der Termin verschoben wurde, informierte sie uns sofort.", arabic: "عندما تم تأجيل الموعد، أبلغتنا فورًا." },
      { id: 33, level: "A2", german: "Wir hatten eine schlechte Verbindung, als wir telefonierten.", arabic: "كان لدينا اتصال سيئ عندما تحدثنا بالهاتف." },
      { id: 34, level: "A2", german: "Als ich den Zug verpasste, nahm ich den nächsten.", arabic: "عندما فاتني القطار، استقللت القطار التالي." },
      { id: 35, level: "A2", german: "Sie entschied sich für die Wohnung, als sie die Miete sah.", arabic: "قررت اختيار الشقة عندما رأت الإيجار." },
      { id: 36, level: "A2", german: "Als die Straße gesperrt war, fuhren wir eine andere Strecke.", arabic: "عندما كان الشارع مغلقًا، سلكنا طريقًا آخر." },
      { id: 37, level: "A2", german: "Er beschwerte sich, als das Essen kalt ankam.", arabic: "اشتكى عندما وصل الطعام باردًا." },
      { id: 38, level: "A2", german: "Als ich in dem neuen Team arbeitete, halfen mir alle Kollegen.", arabic: "عندما عملت في الفريق الجديد، ساعدني جميع الزملاء." },
      { id: 39, level: "A2", german: "Sie bereitete sich gut vor, als sie das Gespräch hatte.", arabic: "استعدت جيدًا عندما أجرت المقابلة." },
      { id: 40, level: "A2", german: "Als wir uns zum ersten Mal trafen, kannten wir uns kaum.", arabic: "عندما التقينا لأول مرة، بالكاد كنا نعرف بعضنا." },
      { id: 41, level: "A2", german: "Ich konnte mir das Gerät nicht leisten, als es neu war.", arabic: "لم أستطع تحمل تكلفة الجهاز عندما كان جديدًا." },
      { id: 42, level: "A2", german: "Als er den Fehler bemerkte, entschuldigte er sich sofort.", arabic: "عندما لاحظ الخطأ، اعتذر فورًا." },
      { id: 43, level: "A2", german: "Wir fanden eine passende Lösung, als wir das Problem diskutierten.", arabic: "وجدنا حلًا مناسبًا عندما ناقشنا المشكلة." },
      { id: 44, level: "A2", german: "Als sie sich erkältet hatte, blieb sie drei Tage zu Hause.", arabic: "عندما أُصيبت بنزلة برد، بقيت ثلاثة أيام في المنزل." },
      { id: 45, level: "A2", german: "Ich war sehr enttäuscht, als das Konzert abgesagt wurde.", arabic: "كنت محبطًا جدًا عندما تم إلغاء الحفل." },
      { id: 46, level: "A2", german: "Als der Akku leer war, ging mein Handy aus.", arabic: "عندما فرغت البطارية، انطفأ هاتفي." },
      { id: 47, level: "A2", german: "Wir räumten das Zimmer auf, als die Gäste kamen.", arabic: "رتبنا الغرفة عندما أتى الضيوف." },
      { id: 48, level: "A2", german: "Als er die Aufgabe erklärte, verstanden sie alle.", arabic: "عندما شرح المهمة، فهمها الجميع." },
      { id: 49, level: "A2", german: "Ich bedankte mich herzlich, als sie mir geholfen hatte.", arabic: "شكرتها بحرارة عندما ساعدتني." },
      { id: 50, level: "A2", german: "Als wir das Projekt beendeten, waren wir sehr zufrieden.", arabic: "عندما أنهينا المشروع، كنا راضين جدًا." }
    ]
  }
];

export default function KonnektorenAls() {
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

  // تمييز أداة الربط (als) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'als') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط als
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
              textDecoration: cleanWord === 'als' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (als) في اللغة الألمانية</h1>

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