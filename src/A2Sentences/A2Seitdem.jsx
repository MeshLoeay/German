import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'seitdem-sentences',
    title: 'جمل أداة الربط (seitdem) - منذ أن / منذ ذلك الوقت',
    sentences: [
      // الجمل المستخرجة من الصورة (A1)
      { id: 1, level: "A1", german: "Seitdem ich Deutsch lerne, verstehe ich mehr.", arabic: "منذ أن أتعلم الألمانية، أصبحت أفهم أكثر." },
      { id: 2, level: "A1", german: "Seitdem er in Deutschland wohnt, spricht er besser Deutsch.", arabic: "منذ أن يسكن في ألمانيا، أصبح يتحدث الألمانية بشكل أفضل." },
      { id: 3, level: "A1", german: "Ich bin glücklich, seitdem ich eine neue Arbeit habe.", arabic: "أنا سعيد منذ أن حصلت على عمل جديد." },
      { id: 4, level: "A1", german: "Seitdem sie Sport macht, fühlt sie sich besser.", arabic: "منذ أن تمارس الرياضة، أصبحت تشعر بتحسن." },

      // جمل إضافية مستوى أول (A1)
      { id: 5, level: "A1", german: "Seitdem ich früh schlafe, bin ich morgens fit.", arabic: "منذ أن أنام مبكرًا، أنا نشيط في الصباح." },
      { id: 6, level: "A1", german: "Seitdem wir hier wohnen, gehen wir oft in den Park.", arabic: "منذ أن نسكن هنا، نذهب كثيرًا إلى الحديقة." },
      { id: 7, level: "A1", german: "Er trinkt keinen Kaffee mehr, seitdem er Kopfschmerzen hatte.", arabic: "لم يعد يشرب القهوة منذ أن أصيب بالصداع." },
      { id: 8, level: "A1", german: "Seitdem sie ein Auto hat, fährt sie zur Arbeit.", arabic: "منذ أن أصبح لديها سيارة، تذهب للعمل." },
      { id: 9, level: "A1", german: "Ich übe jeden Tag, seitdem der Kurs begonnen hat.", arabic: "أتدرب كل يوم منذ أن بدأ الكورس." },
      { id: 10, level: "A1", german: "Seitdem das Wetter warm ist, essen wir draußen.", arabic: "منذ أن أصبح الطقس دافئًا، نأكل في الخارج." },
      { id: 11, level: "A1", german: "Wir kennen uns gut, seitdem wir zusammen lernen.", arabic: "نعرف بعضنا جيدًا منذ أن نذاكر معًا." },
      { id: 12, level: "A1", german: "Seitdem ich viel Wasser trinke, habe ich weniger Durst.", arabic: "منذ أن أشرب ماءً كثيرًا، أشعر بعطش أقل." },
      { id: 13, level: "A1", german: "Er ist viel ruhiger, seitdem er eine neue Stelle hat.", arabic: "هو أهدأ بكثير منذ أن حصل على وظيفة جديدة." },
      { id: 14, level: "A1", german: "Seitdem die Sonne scheint, ist es hell im Zimmer.", arabic: "منذ أن تشرق الشمس، الغرفة مضيئة." },
      { id: 15, level: "A1", german: "Ich mache weniger Fehler, seitdem ich die Wörter wiederhole.", arabic: "أرتكب أخطاءً أقل منذ أن أراجع الكلمات." },
      { id: 16, level: "A1", german: "Seitdem sie in der Stadt arbeitet, kommt sie später nach Hause.", arabic: "منذ أن تعمل في المدينة، تعود للمنزل متأخرة." },
      { id: 17, level: "A1", german: "Wir kochen öfter selbst, seitdem das Essen teuer ist.", arabic: "نطبخ بأنفسنا أكثر منذ أن أصبح الطعام غاليًا." },
      { id: 18, level: "A1", german: "Seitdem er das neue Handy hat, macht er viele Fotos.", arabic: "منذ أن حصل على الهاتف الجديد، يلتقط صورًا كثيرة." },
      { id: 19, level: "A1", german: "Ich gehe zu Fuß, seitdem der Bus oft spät kommt.", arabic: "أذهب سيرًا على الأقدام منذ أن تتأخر الحافلة كثيرًا." },
      { id: 20, level: "A1", german: "Seitdem wir Zeit haben, besuchen wir unsere Freunde.", arabic: "منذ أن أصبح لدينا وقت، نزور أصدقاءنا." },
      { id: 21, level: "A1", german: "Sie liest gern, seitdem sie dieses Buch gefunden hat.", arabic: "تحب القراءة منذ أن وجدت هذا الكتاب." },
      { id: 22, level: "A1", german: "Seitdem es regnet, bleiben wir zu Hause.", arabic: "منذ أن تمطر، نبقى في المنزل." },
      { id: 23, level: "A1", german: "Ich verstehe Filme besser, seitdem ich Deutsch lerne.", arabic: "أفهم الأفلام بشكل أفضل منذ أن أتعلم الألمانية." },
      { id: 24, level: "A1", german: "Seitdem er im Krankenhaus arbeitet, trägt er Dienstkleidung.", arabic: "منذ أن يعمل في المستشفى، يرتدي ملابس العمل." },
      { id: 25, level: "A1", german: "Wir sind froh, seitdem die Prüfung vorbei ist.", arabic: "نحن سعداء منذ أن انتهى الامتحان." },
      { id: 26, level: "A1", german: "Seitdem sie eine Katze hat, ist sie nicht mehr allein.", arabic: "منذ أن أصبح لديها قطة، لم تعد وحيدة." },
      { id: 27, level: "A1", german: "Ich schlafe besser, seitdem das Zimmer ruhig ist.", arabic: "أنام بشكل أفضل منذ أن أصبحت الغرفة هادئة." },
      { id: 28, level: "A1", german: "Seitdem wir den Plan haben, lernen wir regelmäßig.", arabic: "منذ أن وضعنا الخطة، نذاكر بانتظام." },
      { id: 29, level: "A1", german: "Er fährt vorsichtiger, seitdem es geschneit hat.", arabic: "يقود بحذر أكثر منذ أن تساقط الثلج." },
      { id: 30, level: "A1", german: "Seitdem ich die Brille trage, sehe ich klarer.", arabic: "منذ أن أرتدي النظارة، أرى بشكل أوضح." },

      // جمل مستوى ثاني (A2)
      { id: 31, level: "A2", german: "Seitdem der Termin verschoben wurde, habe ich mehr Zeit zur Vorbereitung.", arabic: "منذ أن تم تأجيل الموعد، أصبح لديّ وقت أطول للتحضير." },
      { id: 32, level: "A2", german: "Ich spare deutlich mehr Geld, seitdem ich mir teure Geräte nicht mehr leiste.", arabic: "أوفر مالًا أكثر بكثير منذ أن لم أعد أتحمل تكلفة الأجهزة الغالية." },
      { id: 33, level: "A2", german: "Seitdem wir uns für diese Wohnung entschieden haben, suchen wir nicht mehr.", arabic: "منذ أن قررنا اختيار هذه الشقة، لم نعد نبحث." },
      { id: 34, level: "A2", german: "Er macht viel weniger Fehler, seitdem er die Regeln genau versteht.", arabic: "يرتكب أخطاءً أقل بكثير منذ أن يفهم القواعد بدقة." },
      { id: 35, level: "A2", german: "Seitdem die Verbindung verbessert wurde, läuft das Gespräch ohne Probleme.", arabic: "منذ أن تم تحسين الاتصال، تسير المحادثة دون مشاكل." },
      { id: 36, level: "A2", german: "Sie ist viel sicherer geworden, seitdem sie an den Treffen teilnimmt.", arabic: "أصبحت أكثر ثقة بكثير منذ أن تشارك في الاجتماعات." },
      { id: 37, level: "A2", german: "Seitdem ich den Vertrag sorgfältig gelesen habe, kenne ich alle Bedingungen.", arabic: "منذ أن قرأت العقد بعناية، أعرف جميع الشروط." },
      { id: 38, level: "A2", german: "Wir nutzen eine andere Strecke, seitdem die Hauptstraße gesperrt ist.", arabic: "نستخدم طريقًا آخر منذ أن أصبح الشارع الرئيسي مغلقًا." },
      { id: 39, level: "A2", german: "Seitdem er sich regelmäßig beschwert hat, wird der Service besser.", arabic: "منذ أن اشتكى بانتظام، أصبحت الخدمة أفضل." },
      { id: 40, level: "A2", german: "Ich bereite mich gründlicher vor, seitdem ich die Tipps bekommen habe.", arabic: "أستعد بشكل أدق منذ أن حصلت على النصائح." },
      { id: 41, level: "A2", german: "Seitdem sie das Buch empfohlen hat, lesen es viele im Kurs.", arabic: "منذ أن أوصت بالكتاب، يقرأه كثيرون في الكورس." },
      { id: 42, level: "A2", german: "Er verpasst seltener den Zug, seitdem er den Wecker früher stellt.", arabic: "نادراً ما يفوته القطار منذ أن يضبط المنبه مبكرًا." },
      { id: 43, level: "A2", german: "Seitdem wir gut zusammenarbeiten, lösen wir Probleme schneller.", arabic: "منذ أن نتعاون معًا بشكل جيد، نحل المشاكل بشكل أسرع." },
      { id: 44, level: "A2", german: "Ich achte mehr auf meine Gesundheit, seitdem ich mich erkältet hatte.", arabic: "أنتبه لصحتي أكثر منذ أن أُصبت بنزلة برد." },
      { id: 45, level: "A2", german: "Seitdem der Lehrer die Aufgabe erklärt hat, fällt sie mir leichter.", arabic: "منذ أن شرح المعلم المهمة، أصبحت أسهل بالنسبة لي." },
      { id: 46, level: "A2", german: "Sie kommt pünktlicher an, seitdem sie einen Termin vereinbart.", arabic: "تصل في الموعد بدقة أكبر منذ أن تحدد موعدًا مسبقًا." },
      { id: 47, level: "A2", german: "Seitdem das Gerät repariert wurde, funktioniert es einwandfrei.", arabic: "منذ أن تم إصلاح الجهاز، يعمل دون أي مشكلة." },
      { id: 48, level: "A2", german: "Wir haben uns bedankt, seitdem er uns bei dem Umzug geholfen hat.", arabic: "شكرناه منذ أن ساعدنا في الانتقال." },
      { id: 49, level: "A2", german: "Seitdem ich meine Notizen ordne, finde ich alles sofort.", arabic: "منذ أن أنظم ملاحظاتي، أجد كل شيء فورًا." },
      { id: 50, level: "A2", german: "Er ist sehr motiviert, seitdem er den Kurs bestanden hat.", arabic: "هو متحفز جدًا منذ أن اجتاز الكورس." }
    ]
  }
];

export default function KonnektorenSeitdem() {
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

  // تمييز أداة الربط (seitdem) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'seitdem') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط seitdem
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
              textDecoration: cleanWord === 'seitdem' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (seitdem) في اللغة الألمانية</h1>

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