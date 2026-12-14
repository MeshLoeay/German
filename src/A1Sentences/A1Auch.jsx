import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'auch-sentences',
    title: 'جمل أداة الربط والتعبير (auch) - المستوى A1',
    sentences: [
      // الجملة المطلوبة في البداية
      { id: 1, german: "Ich liebe dich und hasse dich auch.", arabic: "أنا أحبك وأيضًا أكرهك." },

      // الجمل المستخرجة من الصورة
      { id: 2, german: "Ich lerne Deutsch und Englisch. Ich lerne auch Französisch.", arabic: "أتعلم الألمانية والإنجليزية. وأتعلم الفرنسية أيضًا." },
      { id: 3, german: "Ali ist müde. Sara ist auch müde.", arabic: "علي متعب. سارة متعبة أيضًا." },
      { id: 4, german: "Ich trinke auch Kaffee.", arabic: "أنا أشرب القهوة أيضًا." },
      { id: 5, german: "Er spricht Deutsch und auch Englisch.", arabic: "هو يتحدث الألمانية والإنجليزية أيضًا." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط (A1)
      { id: 6, german: "Mein Bruder wohnt in Berlin und ich wohne auch dort.", arabic: "أخي يسكن في برلين وأنا أسكن هناك أيضًا." },
      { id: 7, german: "Das Buch ist gut und der Film ist auch spannend.", arabic: "الكتاب جيد والفيلم مشوق أيضًا." },
      { id: 8, german: "Wir kaufen Äpfel und auch Bananen.", arabic: "نحن نشتري التفاح والموز أيضًا." },
      { id: 9, german: "Sie spielt Klavier und singt auch sehr gut.", arabic: "هي تعزف البيانو وتغني جيدًا أيضًا." },
      { id: 10, german: "Ich habe morgen Zeit. Am Sonntag habe ich auch Zeit.", arabic: "لدي وقت غدًا. ويوم الأحد لدي وقت أيضًا." },
      { id: 11, german: "Er mag Fußball und spielt auch Tennis.", arabic: "هو يحب كرة القدم ويلعب التنس أيضًا." },
      { id: 12, german: "Ich esse gern Brot und auch Käse.", arabic: "أحب أكل الخبز والجبن أيضًا." },
      { id: 13, german: "Sie kommt aus Ägypten. Ich komme auch aus Ägypten.", arabic: "هي تأتي من مصر. وأنا آتي من مصر أيضًا." },
      { id: 14, german: "Der Kaffee ist heiß und der Tee ist auch heiß.", arabic: "القهوة ساخنة والشاي ساخن أيضًا." },
      { id: 15, german: "Wir gehen heute ins Kino. Kommst du auch mit?", arabic: "نحن نذهب إلى السينما اليوم. هل ستأتي معنا أيضًا؟" },
      { id: 16, german: "Er hat ein Auto und hat auch ein Fahrrad.", arabic: "هو لديه سيارة ولديه دراجة هوائية أيضًا." },
      { id: 17, german: "Ich lerne gern Grammatik und mache auch Übungen.", arabic: "أحب تعلم القواعد وأقوم بالتمارين أيضًا." },
      { id: 18, german: "Das Zimmer ist hell und auch sehr groß.", arabic: "الغرفة مضيئة وكبيرة جدًا أيضًا." },
      { id: 19, german: "Sie trinkt morgens Wasser und trinkt auch Saft.", arabic: "هي تشرب الماء صباحًا وتشرب العصير أيضًا." },
      { id: 20, german: "Wir arbeiten heute und arbeiten auch am Samstag.", arabic: "نحن نعمل اليوم ونعمل يوم السبت أيضًا." },
      { id: 21, german: "Mein Vater kocht gut und backt auch Kuchen.", arabic: "والدي يطبخ جيدًا ويخبز الكعك أيضًا." },
      { id: 22, german: "Ich habe Hunger. Hast du auch Hunger?", arabic: "أنا جائع. هل أنت جائع أيضًا؟" },
      { id: 23, german: "Er liest gern Romane und liest auch Zeitungen.", arabic: "هو يحب قراءة الروايات ويقرأ الصحف أيضًا." },
      { id: 24, german: "Die Stadt ist modern und ist auch sauber.", arabic: "المدينة حديثة ونظيفة أيضًا." },
      { id: 25, german: "Wir besuchen Freunde und besuchen auch die Großeltern.", arabic: "نحن نزور الأصدقاء ونزور الأجداد أيضًا." },
      { id: 26, german: "Sie ist freundlich und hilft auch gern.", arabic: "هي ودودة وتساعد بسرور أيضًا." },
      { id: 27, german: "Ich höre abends Musik und lese auch ein Buch.", arabic: "أستمع إلى الموسيقى مساءً وأقرأ كتابًا أيضًا." },
      { id: 28, german: "Tom ist 20 Jahre alt. Lena ist auch 20 Jahre alt.", arabic: "توم عمره 20 عامًا. لينا عمرها 20 عامًا أيضًا." },
      { id: 29, german: "Wir kaufen Milch, Eier und auch Butter.", arabic: "نحن نشتري الحليب والبيض والزبدة أيضًا." },
      { id: 30, german: "Er fährt mit dem Zug und fährt auch mit dem Bus.", arabic: "هو يسافر بالقطار ويسافر بالحافلة أيضًا." },
      { id: 31, german: "Das Wetter ist heute warm und auch sonnig.", arabic: "الطقس اليوم دافئ ومشمس أيضًا." },
      { id: 32, german: "Ich schreibe eine E-Mail und schreibe auch eine Notiz.", arabic: "أكتب بريدًا إلكترونيًا وأكتب ملاحظة أيضًا." },
      { id: 33, german: "Sie hat einen Bruder und hat auch eine Schwester.", arabic: "هي لديها أخ ولديها أخت أيضًا." },
      { id: 34, german: "Wir lernen Deutsch. Unser Freund lernt auch Deutsch.", arabic: "نحن نتعلم الألمانية. وصديقنا يتعلم الألمانية أيضًا." },
      { id: 35, german: "Der Apfel schmeckt süß und ist auch gesund.", arabic: "التفاحة مذاقها حلو وهي صحية أيضًا." },
      { id: 36, german: "Ich gehe am Morgen spazieren und gehe auch am Abend.", arabic: "أذهب للتنزه في الصباح وأذهب في المساء أيضًا." },
      { id: 37, german: "Er studiert Medizin und arbeitet auch im Krankenhaus.", arabic: "هو يدرس الطب ويعمل في المستشفى أيضًا." },
      { id: 38, german: "Die Jacke ist schön und ist auch nicht teuer.", arabic: "السترة جميلة وليست غالية أيضًا." },
      { id: 39, german: "Wir machen eine Pause und trinken auch etwas.", arabic: "نحن نأخذ استراحة ونشرب شيئًا أيضًا." },
      { id: 40, german: "Sie mag Katzen und mag auch Hunde.", arabic: "هي تحب القطط وتحب الكلاب أيضًا." },
      { id: 41, german: "Ich bin heute müde. Mein Kollege ist auch müde.", arabic: "أنا متعب اليوم. وزميلي متعب أيضًا." },
      { id: 42, german: "Er putzt das Zimmer und räumt auch auf.", arabic: "هو ينظف الغرفة ويرتبها أيضًا." },
      { id: 43, german: "Wir fahren nach Wien und besuchen auch Salzburg.", arabic: "نحن نسافر إلى فيينا ونزور سالزبورغ أيضًا." },
      { id: 44, german: "Mein Handy ist neu und funktioniert auch gut.", arabic: "هاتفي جديد ويعمل جيدًا أيضًا." },
      { id: 45, german: "Ich nehme einen Stift und nehme auch ein Heft.", arabic: "آخذ قلمًا وآخذ دفترًا أيضًا." },
      { id: 46, german: "Sie telefoniert mit ihrer Mutter und ruft auch den Vater an.", arabic: "هي تتحدث في الهاتف مع والدتها وتتصل بالوالد أيضًا." },
      { id: 47, german: "Wir essen gern Pizza und essen auch Pasta.", arabic: "نحن نحب أكل البيتزا ونأكل المعكرونة أيضًا." },
      { id: 48, german: "Er spricht Arabisch und spricht auch ein wenig Deutsch.", arabic: "هو يتحدث العربية ويتحدث القليل من الألمانية أيضًا." },
      { id: 49, german: "Das Essen schmeckt lecker und macht auch satt.", arabic: "الطعام مذاقه لذيذ ويشبع أيضًا." },
      { id: 50, german: "Ich wiederhole die Vokabeln und übe auch die Aussprache.", arabic: "أراجع الكلمات وأتدرب على النطق أيضًا." },
      { id: 51, german: "Heute ist Montag. Morgen ist auch ein Arbeitstag.", arabic: "اليوم هو الاثنين. وغدًا يوم عمل أيضًا." }
    ]
  }
];

export default function KonnektorenAuch() {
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

  // تمييز أداة الربط (auch) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'auch') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط auch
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
              textDecoration: cleanWord === 'auch' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (auch) في اللغة الألمانية</h1>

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