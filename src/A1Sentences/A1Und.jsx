import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'und-sentences',
    title: 'جمل أداة الربط (und) - المستوى A1',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Ich trinke Kaffee und esse ein Brot.", arabic: "أنا أشرب القهوة وآكل خبزًا." },
      { id: 2, german: "Ich spreche Deutsch und Englisch.", arabic: "أنا أتحدث الألمانية والإنجليزية." },
      { id: 3, german: "Sie ist nett und lustig.", arabic: "هي لطيفة ومضحكة." },
      { id: 4, german: "Ich heiße Anna und komme aus Polen.", arabic: "اسمي آنا وآتي من بولندا." },
      { id: 5, german: "Wir essen Brot und Käse.", arabic: "نحن نأكل الخبز والجبن." },
      { id: 6, german: "Er spielt Gitarre und singt.", arabic: "هو يعزف على الجيتار ويغني." },
      { id: 7, german: "Mein Vater und meine Mutter arbeiten.", arabic: "أبي وأمي يعملان." },
      { id: 8, german: "Ich lese ein Buch, und du siehst fern.", arabic: "أنا أقرأ كتابًا، وأنت تشاهد التلفاز." },
      { id: 9, german: "Sie hat einen Bruder und eine Schwester.", arabic: "هي لديها أخ وأخت." },
      { id: 10, german: "Das Zimmer ist hell und groß.", arabic: "الغرفة مضيئة وكبيرة." },
      { id: 11, german: "Wir gehen spazieren und trinken dann Kaffee.", arabic: "نحن نذهب للتنزه ثم نشرب القهوة." },
      { id: 12, german: "Ich wohne in Wien und arbeite in einem Hotel.", arabic: "أنا أسكن في فيينا وأعمل في فندق." },
      { id: 13, german: "Am Wochenende schlafe ich lange und koche.", arabic: "في عطلة نهاية الأسبوع أنام طويلاً وأطبخ." },
      { id: 14, german: "Tom ist 20 Jahre alt und studiert Musik.", arabic: "توم عمره 20 عامًا ويدرس الموسيقى." },
      { id: 15, german: "Ich brauche Milch, Eier und Butter.", arabic: "أحتاج إلى حليب وبيض وزبدة." },
      { id: 16, german: "Wir fahren nach Berlin und besuchen Freunde.", arabic: "نحن نسافر إلى برلين ونزور الأصدقاء." },
      { id: 17, german: "Der Kaffee ist heiß und stark.", arabic: "القهوة ساخنة وقوية." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 18, german: "Ich lerne Deutsch und mache Hausaufgaben.", arabic: "أنا أتعلم الألمانية وأقوم بواجباتي المنزلية." },
      { id: 19, german: "Das Wetter ist heute warm und sonnig.", arabic: "الطقس اليوم دافئ ومشمس." },
      { id: 20, german: "Wir kaufen Obst und Gemüse im Supermarkt.", arabic: "نحن نشتري الفاكهة والخضروات من السوبر ماركت." },
      { id: 21, german: "Mein Freund und ich spielen zusammen Fußball.", arabic: "صديقي وأنا نلعب كرة القدم معًا." },
      { id: 22, german: "Sie trinkt Wasser und isst einen Apfel.", arabic: "هي تشرب الماء وتأكل تفاحة." },
      { id: 23, german: "Der Film ist spannend und sehr interessant.", arabic: "الفيلم مشوق ومثير للاهتمام للغاية." },
      { id: 24, german: "Ich stehe früh auf und dusche kalt.", arabic: "أستيقظ مبكرًا وأستحم بماء بارد." },
      { id: 25, german: "Er hat ein Auto und ein Fahrrad.", arabic: "هو لديه سيارة ودراجة هوائية." },
      { id: 26, german: "Die Stadt ist modern und sauber.", arabic: "المدينة حديثة ونظيفة." },
      { id: 27, german: "Ich höre Musik und entspanne mich.", arabic: "أنا أستمع إلى الموسيقى وأسترخي." },
      { id: 28, german: "Morgen gehen wir ins Kino und essen Pizza.", arabic: "غدًا سنذهب إلى السينما ونأكل البيتزا." },
      { id: 29, german: "Mein Handy ist neu und funktioniert gut.", arabic: "هاتفي جديد ويعمل بشكل جيد." },
      { id: 30, german: "Sie schreibt eine E-Mail und telefoniert.", arabic: "هي تكتب بريدًا إلكترونيًا وتتحدث في الهاتف." },
      { id: 31, german: "Wir lernen neue Wörter und üben die Grammatik.", arabic: "نحن نتعلم كلمات جديدة ونتدرب على القواعد." },
      { id: 32, german: "Das Essen schmeckt lecker und ist gesund.", arabic: "الطعام مذاقه لذيذ وصحي." },
      { id: 33, german: "Ich mag Hunde und Katzen.", arabic: "أنا أحب الكلاب والقطط." },
      { id: 34, german: "Er arbeitet viel und ist oft müde.", arabic: "هو يعمل كثيرًا ويكون متعبًا في أغلب الأحيان." },
      { id: 35, german: "Die Jacke ist schön und nicht teuer.", arabic: "السترة جميلة وليست غالية." },
      { id: 36, german: "Wir sitzen im Garten und reden viel.", arabic: "نحن نجلس في الحديقة ونتحدث كثيرًا." },
      { id: 37, german: "Ich nehme einen Stift und ein Heft.", arabic: "أنا آخذ قلمًا ودفترًا." },
      { id: 38, german: "Mein Bruder kocht gut und backt gern Kuchen.", arabic: "أخي يطبخ جيدًا ويحب خبز الكعك." },
      { id: 39, german: "Die Kinder lachen und spielen im Park.", arabic: "الأطفال يضحكون ويلعبون في الحديقة." },
      { id: 40, german: "Ich bin gesund und sehr glücklich.", arabic: "أنا بصحة جيدة وسعيد جدًا." },
      { id: 41, german: "Ich kaufe ein Ticket und fahre mit dem Zug.", arabic: "أنا أشتري تذكرة وأسافر بالقطار." },
      { id: 42, german: "Er liest die Zeitung und trinkt einen Tee.", arabic: "هو يقرأ الجريدة ويشرب شايًا." },
      { id: 43, german: "Wir putzen das Zimmer und räumen auf.", arabic: "نحن ننظف الغرفة ونرتبها." },
      { id: 44, german: "Sie ist freundlich und hilft den Patienten gern.", arabic: "هي ودودة وتساعد المرضى بكل سرور." },
      { id: 45, german: "Ich packe meine Tasche und gehe zur Arbeit.", arabic: "أنا أرتب حقيبتي وأذهب إلى العمل." },
      { id: 46, german: "Das Buch ist kurz und leicht zu verstehen.", arabic: "الكتاب قصير وسهل الفهم." },
      { id: 47, german: "Wir machen eine Pause und essen etwas.", arabic: "نحن نأخذ استراحة ونأكل شيئًا." },
      { id: 48, german: "Mein Vater repariert das Auto und wäscht es.", arabic: "والدي يصلح السيارة ويغسلها." },
      { id: 49, german: "Ich schreibe neue Vokabeln und wiederhole sie.", arabic: "أنا أكتب كلمات جديدة وأراجعها." },
      { id: 50, german: "Heute ist Montag und die Woche beginnt.", arabic: "اليوم هو الاثنين والأسبوع يبدأ." }
    ]
  }
];

export default function KonnektorenUnd() {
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

  // تمييز أداة الربط (und) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'und') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط und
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
              textDecoration: cleanWord === 'und' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (und) في اللغة الألمانية</h1>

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