import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'oder-sentences',
    title: 'جمل أداة الربط (oder) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Möchtest du Tee oder Kaffee?", arabic: "هل تود شايًا أم قهوة؟" },
      { id: 2, german: "Wir gehen ins Kino oder ins Café.", arabic: "سنذهب إلى السينما أو إلى المقهى." },
      { id: 3, german: "Kommst du heute oder morgen?", arabic: "هل ستأتي اليوم أم غدًا؟" },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 4, german: "Fahren wir mit dem Bus oder mit dem Zug?", arabic: "هل نسافر بالحافلة أم بالقطار؟" },
      { id: 5, german: "Trinkst du Wasser oder Saft?", arabic: "هل تشرب ماءً أم عصيرًا؟" },
      { id: 6, german: "Isst du lieber Pizza oder Pasta?", arabic: "هل تفضل أكل البيتزا أم المعكرونة؟" },
      { id: 7, german: "Lernst du Deutsch oder Englisch?", arabic: "هل تتعلم الألمانية أم الإنجليزية؟" },
      { id: 8, german: "Bleibst du zu Hause oder gehst du aus?", arabic: "هل ستبقى في المنزل أم ستخرج؟" },
      { id: 9, german: "Kaufst du das blaue oder das rote Hemd?", arabic: "هل ستشتري القميص الأزرق أم الأحمر؟" },
      { id: 10, german: "Arbeitest du vormittags oder nachmittags?", arabic: "هل تعمل قبل الظهر أم بعد الظهر؟" },
      { id: 11, german: "Wohnst du in einer Wohnung oder in einem Haus?", arabic: "هل تسكن في شقة أم في منزل؟" },
      { id: 12, german: "Hörst du Musik oder siehst du fern?", arabic: "هل تستمع إلى الموسيقى أم تشاهد التلفاز؟" },
      { id: 13, german: "Bezahlen Sie bar oder mit Karte?", arabic: "هل تدفع نقدًا أم بالبطاقة؟" },
      { id: 14, german: "Nimmst du Zucker oder Milch in den Kaffee?", arabic: "هل تأخذ سكرًا أم حليبًا في القهوة؟" },
      { id: 15, german: "Gehen wir rechts oder links?", arabic: "هل نذهب يمينًا أم يسارًا؟" },
      { id: 16, german: "Hast du einen Bruder oder eine Schwester?", arabic: "هل لديك أخ أم أخت؟" },
      { id: 17, german: "Magst du Hunde oder Katzen lieber?", arabic: "هل تحب الكلاب أم القطط أكثر؟" },
      { id: 18, german: "Treffen wir uns um fünf oder um sechs Uhr?", arabic: "هل نلتقي في الساعة الخامسة أم السادسة؟" },
      { id: 19, german: "Liest du ein Buch oder eine Zeitung?", arabic: "هل تقرأ كتابًا أم جريدة؟" },
      { id: 20, german: "Spielst du Fußball oder Tennis?", arabic: "هل تلعب كرة القدم أم التنس؟" },
      { id: 21, german: "Machst du Urlaub am Meer oder in den Bergen?", arabic: "هل تقضي إجازتك على البحر أم في الجبال؟" },
      { id: 22, german: "Soll ich dich anrufen oder dir schreiben?", arabic: "هل أتصل بك أم أكتب لك؟" },
      { id: 23, german: "Ist dein Handy neu oder alt?", arabic: "هل هاتفك جديد أم قديم؟" },
      { id: 24, german: "Frühstückst du zu Hause oder im Büro?", arabic: "هل تتناول الإفطار في المنزل أم في المكتب؟" },
      { id: 25, german: "Fliegst du nach Berlin oder fährst du mit dem Auto?", arabic: "هل ستطير إلى برلين أم ستسافر بالسيارة؟" },
      { id: 26, german: "Möchten Sie eine Suppe oder einen Salat?", arabic: "هل تود شوربة أم سلطة؟" },
      { id: 27, german: "Ist die Tür offen oder geschlossen?", arabic: "هل الباب مفتوح أم مغلق؟" },
      { id: 28, german: "Lernst du allein oder mit Freunden?", arabic: "هل تذاكر بمفردك أم مع أصدقاء؟" },
      { id: 29, german: "Gehen wir heute Abend essen oder kochen wir?", arabic: "هل نذهب لتناول الطعام مساء اليوم أم نطبخ؟" },
      { id: 30, german: "Brauchst du einen Stift oder ein Heft?", arabic: "هل تحتاج إلى قلم أم دفتر؟" },
      { id: 31, german: "Schläfst du lange oder stehst du früh auf?", arabic: "هل تنام طويلًا أم تستيقظ مبكرًا؟" },
      { id: 32, german: "Ist der Test am Montag oder am Dienstag?", arabic: "هل الاختبار يوم الاثنين أم يوم الثلاثاء؟" },
      { id: 33, german: "Kommt er aus der Schweiz oder aus Österreich?", arabic: "هل هو من سويسرا أم من النمسا؟" },
      { id: 34, german: "Trägst du lieber Jeans oder eine Stoffhose?", arabic: "هل تفضل ارتداء الجينز أم بنطال قماش؟" },
      { id: 35, german: "Sprechen wir Deutsch oder Arabisch?", arabic: "هل نتحدث الألمانية أم العربية؟" },
      { id: 36, german: "Ist das Essen kalt oder warm?", arabic: "هل الطعام بارد أم دافئ؟" },
      { id: 37, german: "Kaufst du Äpfel oder Bananen?", arabic: "هل ستشتري تفاحًا أم موزًا؟" },
      { id: 38, german: "Wollen wir spazieren gehen oder im Park sitzen?", arabic: "هل نريد التنزه أم الجلوس في الحديقة؟" },
      { id: 39, german: "Hast du heute Zeit oder bist du beschäftigt?", arabic: "هل لديك وقت اليوم أم أنت مشغول؟" },
      { id: 40, german: "Schreibst du mit dem Kuli oder mit dem Bleistift?", arabic: "هل تكتب بالقلم الجاف أم بالقلم الرصاص؟" },
      { id: 41, german: "Ist dein Zimmer groß oder klein?", arabic: "هل غرفتك كبيرة أم صغيرة؟" },
      { id: 42, german: "Trinkst du den Tee heiß oder kalt?", arabic: "هل تشرب الشاي ساخنًا أم باردًا؟" },
      { id: 43, german: "Fährst du im Sommer oder im Winter nach Deutschland?", arabic: "هل ستسافر إلى ألمانيا في الصيف أم في الشتاء؟" },
      { id: 44, german: "Suchst du eine Arbeit oder einen Ausbildungsplatz?", arabic: "هل تبحث عن عمل أم عن مكان للتدريب المهني؟" },
      { id: 45, german: "Machen wir jetzt Pause oder arbeiten wir weiter?", arabic: "هل نأخذ استراحة الآن أم نواصل العمل؟" },
      { id: 46, german: "Isst du zum Frühstück Brot oder Müsli?", arabic: "هل تأكل على الإفطار خبزًا أم حبوب الإفطار؟" },
      { id: 47, german: "Gehst du zu Fuß oder nimmst du das Fahrrad?", arabic: "هل تذهب سيرًا على الأقدام أم تأخذ الدراجة؟" },
      { id: 48, german: "Ist das richtig oder falsch?", arabic: "هل هذا صحيح أم خطأ؟" },
      { id: 49, german: "Möchtest du Eis oder Kuchen zum Nachtisch?", arabic: "هل تود آيس كريم أم كعكة للتحلية؟" },
      { id: 50, german: "Sehen wir uns morgen oder nächste Woche?", arabic: "هل نرى بعضنا غدًا أم الأسبوع القادم؟" }
    ]
  }
];

export default function KonnektorenOder() {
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

  // تمييز أداة الربط (oder) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'oder') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط oder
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
              textDecoration: cleanWord === 'oder' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (oder) في اللغة الألمانية</h1>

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