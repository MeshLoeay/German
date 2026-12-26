import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'food-cooking',
    sentences: [
      // 1. الفواكه والطماطم والسلطة
      { id: 1, german: "Ich esse gern Obst.", arabic: "أحب أكل الفاكهة." },
      { id: 2, german: "Ich esse gern frisches Obst.", arabic: "أحب تناول الفاكهة الطازجة." },
      { id: 3, german: "Das Obst schmeckt herrlich.", arabic: "الفاكهة طعمها رائع." },
      { id: 4, german: "Zum Frühstück esse ich einen Apfel.", arabic: "آكل تفاحة على الإفطار." },
      { id: 5, german: "Ich esse gern Äpfel.", arabic: "أحب أكل التفاح." },
      { id: 6, german: "Die Äpfel sind sauer.", arabic: "التفاح حامض." },
      { id: 7, german: "Die Äpfel sind rot und süß.", arabic: "التفاح أحمر وحلو المذاق." },
      { id: 8, german: "Ich kaufe heute Äpfel und Orangen.", arabic: "سأشتري اليوم التفاح والبرتقال." },
      { id: 9, german: "Die Orangen sind süß.", arabic: "البرتقال حلو." },
      { id: 10, german: "Ich esse gern Erdbeeren.", arabic: "أحب تناول الفراولة." },
      { id: 11, german: "Die Erdbeeren sind sehr süß.", arabic: "الفراولة حلوة جدًا." },
      { id: 12, german: "Bananen sind sehr lecker.", arabic: "الموز لذيذ جدًا." },
      { id: 13, german: "Die Bananen sind noch grün.", arabic: "الموز لا يزال أخضر." },
      { id: 14, german: "Ich kaufe Trauben und Kirschen.", arabic: "أشتري عنبًا وكرزًا." },
      { id: 15, german: "Die Trauben schmecken sehr gut.", arabic: "العنب مذاقه جيد جدًا." },
      { id: 16, german: "Magst du Wassermelone?", arabic: "هل تحب البطيخ؟" },
      { id: 17, german: "Ja, im Sommer esse ich oft Melone.", arabic: "نعم، في الصيف آكل البطيخ كثيرًا." },
      { id: 18, german: "Die Zitrone ist sehr sauer.", arabic: "الليمونة حامضة جدًا." },
      { id: 19, german: "Ich brauche eine Zitrone.", arabic: "أحتاج ليمونة." },
      { id: 20, german: "Ich wasche die Äpfel mit Wasser.", arabic: "أغسل التفاح بالماء." },
      { id: 21, german: "Die Tomaten sind rot.", arabic: "الطماطم حمراء." },
      { id: 22, german: "Ich mag Tomaten und Gurken.", arabic: "أحب الطماطم والخيار." },
      { id: 23, german: "Ich mag keine Gurken.", arabic: "لا أحب الخيار." },
      { id: 24, german: "Der Salat ist sehr frisch.", arabic: "السلطة طازجة جدًا." },
      { id: 25, german: "Meine Mutter macht einen frischen Salat.", arabic: "أمي تحضر سلطة طازجة." },
      { id: 26, german: "Ich esse gern Salat mit Öl.", arabic: "أحب السلطة بالزيت." },
      { id: 27, german: "Salat mit Olivenöl schmeckt lecker.", arabic: "السلطة بزيت الزيتون مذاقها لذيذ." },

      // 2. الخضروات والبطاطس والبصل والتوابل
      { id: 28, german: "Gemüse ist sehr gesund.", arabic: "الخضروات صحية جدًا." },
      { id: 29, german: "Ich esse jeden Tag Gemüse.", arabic: "آكل الخضروات كل يوم." },
      { id: 30, german: "Das Gemüse ist billig heute.", arabic: "الخضروات رخيصة اليوم." },
      { id: 31, german: "Die Karotten sind noch frisch.", arabic: "الجزر ما زال طازجًا." },
      { id: 32, german: "Die Paprika ist frisch und knackig.", arabic: "الفلفل الرومي طازج ومقرمش." },
      { id: 33, german: "Ich brauche Kartoffeln.", arabic: "أحتاج بطاطس." },
      { id: 34, german: "Wir brauchen Kartoffeln für das Essen.", arabic: "نحتاج إلى البطاطس للطعام." },
      { id: 35, german: "Ich kaufe zwei Kilo Kartoffeln.", arabic: "أشتري كيلوين بطاطس." },
      { id: 36, german: "Ich schäle die Kartoffeln.", arabic: "أقشر البطاطس." },
      { id: 37, german: "Die Kartoffeln sind noch hart.", arabic: "البطاطس لا تزال صلبة." },
      { id: 38, german: "Wir brauchen Zwiebeln und Knoblauch.", arabic: "نحتاج إلى بصل وثوم." },
      { id: 39, german: "Ich schneide die Zwiebeln klein.", arabic: "أقطع البصل إلى قطع صغيرة." },
      { id: 40, german: "Die Zwiebeln sind scharf.", arabic: "البصل حريف." },
      { id: 41, german: "Ich mag keine Zwiebeln.", arabic: "لا أحب البصل." },
      { id: 42, german: "Ich brauche Salz und Pfeffer.", arabic: "أحتاج ملحًا وفلفلًا." },
      { id: 43, german: "Bitte gib mir den Pfeffer.", arabic: "من فضلك أعطني الفلفل الأسود." },
      { id: 44, german: "Das Essen braucht noch etwas Pfeffer.", arabic: "الطعام يحتاج إلى قليل من الفلفل الأسود." },
      { id: 45, german: "Ich brauche Öl und Essig.", arabic: "أحتاج زيتًا وخلًا." },
      { id: 46, german: "Wir brauchen etwas Öl zum Braten.", arabic: "نحتاج إلى بعض الزيت للقلي." },

      // 3. اللحوم والدجاج والسمك والبيض
      { id: 47, german: "Das Fleisch ist frisch.", arabic: "اللحم طازج." },
      { id: 48, german: "Ich esse kein Fleisch.", arabic: "أنا لا آكل اللحم." },
      { id: 49, german: "Ich kaufe Hühnerfleisch.", arabic: "أشتري لحم دجاج." },
      { id: 50, german: "Ich esse gern Hähnchen.", arabic: "أحب أكل الدجاج." },
      { id: 51, german: "Das Hähnchen ist noch roh.", arabic: "الدجاجة لا تزال نيئة." },
      { id: 52, german: "Der Fisch schmeckt gut.", arabic: "السمك لذيذ." },
      { id: 53, german: "Ich kaufe frische Eier.", arabic: "أشتري بيضًا طازجًا." },
      { id: 54, german: "Ich brate ein Ei in der Pfanne.", arabic: "أقلي بيضة في المقلاة." },

      // 4. الطبخ والمطبخ والأدوات والوجبات
      { id: 55, german: "Wer kocht heute das Mittagessen?", arabic: "من سيطبخ الغداء اليوم؟" },
      { id: 56, german: "Mein Vater kocht heute.", arabic: "أبي سيطبخ اليوم." },
      { id: 57, german: "Ich helfe ihm in der Küche.", arabic: "أساعده في المطبخ." },
      { id: 58, german: "Meine Mutter kocht heute Gemüsesuppe.", arabic: "أمي تطبخ اليوم شوربة خضار." },
      { id: 59, german: "Zuerst wasche ich das Gemüse.", arabic: "أغسل الخضروات أولًا." },
      { id: 60, german: "Danach schneide ich die Tomaten.", arabic: "بعد ذلك أقطع الطماطم." },
      { id: 61, german: "Bitte gib mir das Messer.", arabic: "من فضلك أعطني السكين." },
      { id: 62, german: "Ich brauche eine große Schüssel.", arabic: "أحتاج إلى وعاء كبير." },
      { id: 63, german: "Wo ist der große Topf?", arabic: "أين القدر الكبير؟" },
      { id: 64, german: "Das Wasser im Topf kocht schon.", arabic: "الماء في القدر يغلي بالفعل." },
      { id: 65, german: "Die Pfanne steht auf dem Herd.", arabic: "المقلاة موجودة على الموقد." },
      { id: 66, german: "Die Küche riecht nach frischem Brot.", arabic: "رائحة المطبخ تفوح بالخبز الطازج." },
      { id: 67, german: "Das Essen ist gleich fertig.", arabic: "الطعام سيكون جاهزًا بعد قليل." },
      { id: 68, german: "Der Tisch ist schon gedeckt.", arabic: "الطاولة مجهزة بالفعل." },
      { id: 69, german: "Wir essen heute Abend zusammen.", arabic: "سنتناول العشاء معًا اليوم." },
      { id: 70, german: "Ich habe genug Lebensmittel.", arabic: "لدي ما يكفي من الطعام." },

      // 5. الأرز والمعكرونة والدقيق والشوربة
      { id: 71, german: "Ich brauche Reis und Nudeln.", arabic: "أحتاج أرزًا ومعكرونة." },
      { id: 72, german: "Der Reis ist fertig.", arabic: "الأرز جاهز." },
      { id: 73, german: "Die Nudeln kochen schon.", arabic: "المعكرونة تُسلق بالفعل." },
      { id: 74, german: "Der Zucker ist im Schrank.", arabic: "السكر في الخزانة." },
      { id: 75, german: "Ich brauche Mehl für den Kuchen.", arabic: "أحتاج طحينًا للكعكة." },
      { id: 76, german: "Wir brauchen Mehl, Eier und Milch.", arabic: "نحتاج إلى دقيق وبيض وحليب." },
      { id: 77, german: "Ich backe am Wochenende einen Apfelkuchen.", arabic: "أخبز كعكة تفاح في عطلة نهاية الأسبوع." },
      { id: 78, german: "Der Kuchen ist im Backofen.", arabic: "الكعكة في الفرن." },
      { id: 79, german: "Möchtest du noch etwas Nachtisch?", arabic: "هل تريد المزيد من الحلوى؟" },
      { id: 80, german: "Ja, ich möchte ein Stück Kuchen.", arabic: "نعم، أريد قطعة من الكعك." },
      { id: 81, german: "Der Kuchen schmeckt sehr gut.", arabic: "الكعكة مذاقها لذيذ جدًا." },
      { id: 82, german: "Schokolade ist meine Lieblingssüßigkeit.", arabic: "الشوكولاتة هي الحلوى المفضلة لدي." },
      { id: 83, german: "Die Suppe ist heiß.", arabic: "الشوربة ساخنة." },
      { id: 84, german: "Ich esse gern Suppe im Winter.", arabic: "أحب الشوربة في الشتاء." },

      // 6. الخبز والألبان والجبن والعسل
      { id: 85, german: "Ich brauche frisches Brot.", arabic: "أحتاج خبزًا طازجًا." },
      { id: 86, german: "Das Brot ist schon alt.", arabic: "الخبز قديم بالفعل." },
      { id: 87, german: "Ich brauche Butter und Marmelade.", arabic: "أحتاج زبدة ومربى." },
      { id: 88, german: "Der Käse riecht stark.", arabic: "الجبن رائحته قوية." },
      { id: 89, german: "Die Wurst ist im Kühlschrank.", arabic: "النقانق في الثلاجة." },
      { id: 90, german: "Die Milch ist sauer geworden.", arabic: "الحليب فسد." },
      { id: 91, german: "Ich esse morgens nur Joghurt.", arabic: "آكل صباحًا زبادي فقط." },
      { id: 92, german: "Der Honig ist sehr süß.", arabic: "العسل حلو جدًا." },

      // 7. المشروبات والمثلجات
      { id: 93, german: "Ich trinke viel Wasser.", arabic: "أشرب ماءً كثيرًا." },
      { id: 94, german: "Das Wasser ist warm.", arabic: "الماء دافئ." },
      { id: 95, german: "Ich trinke jeden Morgen Tee.", arabic: "أشرب الشاي كل صباح." },
      { id: 96, german: "Nach dem Essen trinke ich einen Tee.", arabic: "أشرب كوبًا من الشاي بعد الطعام." },
      { id: 97, german: "Ich mag schwarzen Kaffee.", arabic: "أحب القهوة السادة." },
      { id: 98, german: "Der Saft ist kalt.", arabic: "العصير بارد." },
      { id: 99, german: "Ich esse gern Eis im Sommer.", arabic: "أحب تناول الآيس كريم في الصيف." },
      { id: 100, german: "Das Eis ist geschmolzen.", arabic: "المثلجات ذابت." }
    ]
  }
];

export default function SentencesFoodCooking() {
  const [searchTerm, setSearchTerm] = useState('');

  // حساب إجمالي عدد الجمل في كل المجموعات تلقائيًا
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

  const renderColoredGermanWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 1) {
      const article = parts[0].toLowerCase();
      const rest = parts.slice(1).join(' ');
      let articleColor = 'inherit';

      if (article === 'der') articleColor = '#00bfff';
      else if (article === 'das') articleColor = '#22c55e';
      else if (article === 'die') articleColor = '#ec4899';

      return (
        <span>
          <span style={{ color: articleColor, fontWeight: 'bold' }}>{parts[0]}</span> {rest}
        </span>
      );
    }
    return germanStr;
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
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 35px 0 15px 0;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          direction: rtl;
          scroll-margin-top: 20px;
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
      <h1 className="page-title">الطعام والطبخ (Kochen)</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* عرض المجموعات والمرشحات */}
      {categoriesData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm)
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            {/* كروت المجموعة */}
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
                    <div className="german-sentence">{renderColoredGermanWord(item.german)}</div>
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