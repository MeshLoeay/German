import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'danach-sentences',
    title: 'جمل أداة الربط (danach) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich frühstücke. Danach gehe ich zur Arbeit.", arabic: "أتناول الفطور. بعد ذلك أذهب إلى العمل." },
      { id: 2, german: "Ich mache meine Hausaufgaben. Danach spiele ich.", arabic: "أنجز واجباتي. بعد ذلك ألعب." },
      { id: 3, german: "Er duscht. Danach zieht er sich an.", arabic: "يستحم، بعد ذلك يرتدي ملابسه." },
      { id: 4, german: "Wir essen zu Mittag. Danach trinken wir Kaffee.", arabic: "نتناول الغداء. بعد ذلك نشرب القهوة." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 5, german: "Wir gehen ins Kino. Danach essen wir Pizza.", arabic: "نذهب إلى السينما. بعد ذلك نأكل البيتزا." },
      { id: 6, german: "Ich arbeite bis 17 Uhr. Danach gehe ich einkaufen.", arabic: "أعمل حتى الساعة الخامسة. بعد ذلك أذهب للتسوق." },
      { id: 7, german: "Sie lernt zwei Stunden. Danach hört sie Musik.", arabic: "هي تدرس لمدة ساعتين. بعد ذلك تستمع إلى الموسيقى." },
      { id: 8, german: "Wir räumen die Wohnung auf. Danach machen wir Tee.", arabic: "نرتب الشقة. بعد ذلك نعد الشاي." },
      { id: 9, german: "Er schläft ein bisschen. Danach lernt er weiter.", arabic: "هو ينام قليلاً. بعد ذلك يواصل الدراسة." },
      { id: 10, german: "Ich schreibe die E-Mail. Danach rufe ich dich an.", arabic: "أكتب البريد الإلكتروني. بعد ذلك أتصل بك." },
      { id: 11, german: "Ich putze meine Zähne. Danach gehe ich schlafen.", arabic: "أنظف أسناني. بعد ذلك أذهب للنوم." },
      { id: 12, german: "Sie kocht das Essen. Danach deckt sie den Tisch.", arabic: "هي تطبخ الطعام. بعد ذلك تجهز الطاولة." },
      { id: 13, german: "Wir besuchen das Museum. Danach gehen wir spazieren.", arabic: "نزور المتحف. بعد ذلك نذهب للتنزه." },
      { id: 14, german: "Er macht Sport. Danach trinkt er viel Wasser.", arabic: "هو يمارس الرياضة. بعد ذلك يشرب الكثير من الماء." },
      { id: 15, german: "Ich lese die Zeitung. Danach trinke ich meinen Kaffee.", arabic: "أقرأ الجريدة. بعد ذلك أشرب قهوتي." },
      { id: 16, german: "Sie wäscht die Kleidung. Danach hängt sie sie auf.", arabic: "هي تغسل الملابس. بعد ذلك تنشرها." },
      { id: 17, german: "Wir kaufen Obst und Gemüse. Danach fahren wir nach Hause.", arabic: "نشتري الفاكهة والخضروات. بعد ذلك نعود إلى المنزل." },
      { id: 18, german: "Ich lerne neue Vokabeln. Danach mache ich eine Pause.", arabic: "أتعلم كلمات جديدة. بعد ذلك آخذ استراحة." },
      { id: 19, german: "Er repariert das Auto. Danach wäscht er es.", arabic: "هو يصلح السيارة. بعد ذلك يغسلها." },
      { id: 20, german: "Sie liest ein Buch. Danach schläft sie ein.", arabic: "هي تقرأ كتابًا. بعد ذلك تغط في النوم." },
      { id: 21, german: "Wir spülen das Geschirr. Danach sehen wir fern.", arabic: "نغسل الأطباق. بعد ذلك نشاهد التلفاز." },
      { id: 22, german: "Ich stehe um 7 Uhr auf. Danach dusche ich kalt.", arabic: "أستيقظ في الساعة السابعة. بعد ذلك أستحم بماء بارد." },
      { id: 23, german: "Er bezahlt die Rechnung. Danach verlässt er das Restaurant.", arabic: "هو يدفع الفاتورة. بعد ذلك يغادر المطعم." },
      { id: 24, german: "Sie packt ihre Tasche. Danach geht sie zum Bahnhof.", arabic: "هي ترتب حقيبتها. بعد ذلك تذهب إلى محطة القطار." },
      { id: 25, german: "Wir machen einen Spaziergang. Danach essen wir Eis.", arabic: "نذهب في نزهة. بعد ذلك نأكل الآيس كريم." },
      { id: 26, german: "Ich telefoniere mit meiner Mutter. Danach koche ich.", arabic: "أتحدث في الهاتف مع والدتي. بعد ذلك أطبخ." },
      { id: 27, german: "Er schaut die Nachrichten. Danach liest er ein Buch.", arabic: "هو يشاهد الأخبار. بعد ذلك يقرأ كتابًا." },
      { id: 28, german: "Sie besucht ihre Oma. Danach trifft sie ihre Freunde.", arabic: "هي تزور جدتها. بعد ذلك تلتقي بأصدقائها." },
      { id: 29, german: "Wir planen den Urlaub. Danach buchen wir die Flüge.", arabic: "نخطط للإجازة. بعد ذلك نحجز رحلات الطيران." },
      { id: 30, german: "Ich schreibe einen Brief. Danach bringe ich ihn zur Post.", arabic: "أكتب رسالة. بعد ذلك آخذها إلى البريد." },
      { id: 31, german: "Er trainiert im Fitnessstudio. Danach geht er in die Sauna.", arabic: "هو يتدرب في النادي الرياضي. بعد ذلك يذهب إلى الساونا." },
      { id: 32, german: "Sie macht ihre Arbeit. Danach entspannt sie sich.", arabic: "هي تنجز عملها. بعد ذلك تسترخي." },
      { id: 33, german: "Wir trinken Orangensaft. Danach essen wir Brötchen.", arabic: "نشرب عصير البرتقال. بعد ذلك نأكل لفائف الخبز." },
      { id: 34, german: "Ich kaufe ein Ticket. Danach warte ich auf den Bus.", arabic: "أشتري تذكرة. بعد ذلك أنتظر الحافلة." },
      { id: 35, german: "Er schneidet das Gemüse. Danach brät er das Fleisch.", arabic: "هو يقطع الخضروات. بعد ذلك يقلي اللحم." },
      { id: 36, german: "Sie lernt Grammatik. Danach schreibt sie einen Text.", arabic: "هي تتعلم القواعد. بعد ذلك تكتب نصًا." },
      { id: 37, german: "Wir hören ein Lied. Danach tanzen wir zusammen.", arabic: "نستمع إلى أغنية. بعد ذلك نرقص معًا." },
      { id: 38, german: "Ich öffne das Fenster. Danach lüfte ich das Zimmer.", arabic: "أفتح النافذة. بعد ذلك أهوّي الغرفة." },
      { id: 39, german: "Er zieht seinen Mantel an. Danach geht er nach draußen.", arabic: "هو يرتدي معطفه. بعد ذلك يخرج." },
      { id: 40, german: "Sie backt einen Kuchen. Danach lädt sie ihre Nachbarn ein.", arabic: "هي تخبز كعكة. بعد ذلك تدعو جيرانها." },
      { id: 41, german: "Wir machen die Übungen. Danach kontrollieren wir die Lösungen.", arabic: "نقوم بالتمارين. بعد ذلك نراجع الحلول." },
      { id: 42, german: "Ich esse eine Suppe. Danach nehme ich das Hauptgericht.", arabic: "أتناول حساءً. بعد ذلك آخذ الطبق الرئيسي." },
      { id: 43, german: "Er sucht seine Brille. Danach liest er die Speisekarte.", arabic: "هو يبحث عن نظارته. بعد ذلك يقرأ قائمة الطعام." },
      { id: 44, german: "Sie trinkt eine Tasse Tee. Danach fühlt sie sich besser.", arabic: "هي تشرب كوبًا من الشاي. بعد ذلك تشعر بتحسن." },
      { id: 45, german: "Wir fahren nach München. Danach besuchen wir das Schloss.", arabic: "نسافر إلى ميونخ. بعد ذلك نزور القصر." },
      { id: 46, german: "Ich wasche das Auto. Danach fahre ich zu meinen Eltern.", arabic: "أغسل السيارة. بعد ذلك أذهب إلى والديّ." },
      { id: 47, german: "Er schließt das Büro ab. Danach fährt er mit der U-Bahn.", arabic: "هو يقفل المكتب. بعد ذلك يركب مترو الأنفاق." },
      { id: 48, german: "Sie kauft ein Geschenk. Danach geht sie zum Geburtstag.", arabic: "هي تشتري هدية. بعد ذلك تذهب إلى حفل عيد الميلاد." },
      { id: 49, german: "Wir essen Abendbrot. Danach spielen wir ein Kartenspiel.", arabic: "نتناول العشاء. بعد ذلك نلعب لعبة ورق." },
      { id: 50, german: "Ich beende das Projekt. Danach feiere ich mit dem Team.", arabic: "أنهي المشروع. بعد ذلك أحتفل مع الفريق." }
    ]
  }
];

export default function KonnektorenDanach() {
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

  // تمييز أداة الربط (danach) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'danach') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط danach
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
              textDecoration: cleanWord === 'danach' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (danach) في اللغة الألمانية</h1>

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