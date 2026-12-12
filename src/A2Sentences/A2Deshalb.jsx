import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'deshalb-sentences',
    title: 'جمل أداة الربط (deshalb) - النتيجة والسبب',
    sentences: [
      // الجمل المستخرجة من الصورة
      { id: 1, german: "Es regnet, deshalb nehme ich einen Schirm.", arabic: "إنها تمطر، لذلك آخذ مظلة." },
      { id: 2, german: "Der Bus ist weg. Deshalb gehe ich zu Fuß.", arabic: "الحافلة رحلت. لذلك أذهب سيرًا على الأقدام." },
      { id: 3, german: "Ich spare, deshalb fahre ich nicht in Urlaub.", arabic: "أنا أوفر المال، لذلك لن أسافر في إجازة." },
      { id: 4, german: "Er hat verschlafen, deshalb kam er zu spät.", arabic: "لقد استيقظ متأخرًا، لذلك جاء متأخرًا." },

      // جمل إضافية بسيطة ومفيدة على نفس النمط
      { id: 5, german: "Ich bin müde, deshalb gehe ich früh schlafen.", arabic: "أنا متعب، لذلك أذهب للنوم مبكرًا." },
      { id: 6, german: "Wir haben Hunger, deshalb kochen wir jetzt.", arabic: "نحن جائعون، لذلك نطبخ الآن." },
      { id: 7, german: "Sie ist krank, deshalb bleibt sie im Bett.", arabic: "هي مريضة، لذلك تبقى في السرير." },
      { id: 8, german: "Ich lerne Deutsch, deshalb mache ich jeden Tag Übungen.", arabic: "أنا أتعلم الألمانية، لذلك أقوم بتمارين كل يوم." },
      { id: 9, german: "Das Wetter ist schön, deshalb gehen wir spazieren.", arabic: "الطقس جميل، لذلك نذهب للتنزه." },
      { id: 10, german: "Er hat keine Zeit, deshalb kommt er nicht mit.", arabic: "ليس لديه وقت، لذلك لن يأتي معنا." },
      { id: 11, german: "Der Kaffee ist zu heiß, deshalb warte ich kurz.", arabic: "القهوة ساخنة جدًا، لذلك أنتظر قليلًا." },
      { id: 12, german: "Morgen habe ich eine Prüfung, deshalb lerne ich heute viel.", arabic: "غدًا لديّ امتحان، لذلك أذاكر كثيرًا اليوم." },
      { id: 13, german: "Das Auto ist kaputt, deshalb fahre ich mit dem Zug.", arabic: "السيارة معطلة، لذلك أسافر بالقطار." },
      { id: 14, german: "Ich habe Durst, deshalb trinke ich ein Glas Wasser.", arabic: "أنا عطشان، لذلك أشرب كوبًا من الماء." },
      { id: 15, german: "Es ist kalt, deshalb ziehe ich eine Jacke an.", arabic: "الجو بارد، لذلك أرتدي سترة." },
      { id: 16, german: "Wir haben kein Brot mehr, deshalb gehe ich einkaufen.", arabic: "لم يعد لدينا خبز، لذلك أذهب للتسوق." },
      { id: 17, german: "Der Film ist langweilig, deshalb schalte ich den Fernseher aus.", arabic: "الفيلم ممل، لذلك أطفئ التلفاز." },
      { id: 18, german: "Sie hat Kopfschmerzen, deshalb nimmt sie eine Tablette.", arabic: "هي لديها صداع، لذلك تأخذ قرص دواء." },
      { id: 19, german: "Ich möchte in Deutschland arbeiten, deshalb lerne ich die Sprache.", arabic: "أود العمل في ألمانيا، لذلك أتعلم اللغة." },
      { id: 20, german: "Das Zimmer ist dunkel, deshalb mache ich das Licht an.", arabic: "الغرفة مظلمة، لذلك أشغل الضوء." },
      { id: 21, german: "Er spricht sehr schnell, deshalb verstehe ich ihn nicht gut.", arabic: "هو يتحدث بسرعة جدًا، لذلك لا أفهمه جيدًا." },
      { id: 22, german: "Heute ist Sonntag, deshalb sind die Geschäfte geschlossen.", arabic: "اليوم هو الأحد، لذلك المتاجر مغلقة." },
      { id: 23, german: "Ich habe mein Handy vergessen, deshalb konnte ich nicht anrufen.", arabic: "نسيت هاتفي، لذلك لم أستطع الاتصال." },
      { id: 24, german: "Das Essen ist sehr teuer, deshalb essen wir zu Hause.", arabic: "الطعام غالٍ جدًا، لذلك نأكل في المنزل." },
      { id: 25, german: "Wir sind spät dran, deshalb nehmen wir ein Taxi.", arabic: "نحن متأخرون، لذلك نأخذ سيارة أجرة." },
      { id: 26, german: "Er mag keine Milch, deshalb trinkt er seinen Kaffee schwarz.", arabic: "هو لا يحب الحليب، لذلك يشرب قهوته سادة." },
      { id: 27, german: "Die Musik ist zu laut, deshalb mache ich sie leiser.", arabic: "الموسيقى عالية جدًا، لذلك أخفض صوتها." },
      { id: 28, german: "Ich habe morgen frei, deshalb bleibe ich heute lange wach.", arabic: "لديّ إجازة غدًا، لذلك أسهر طويلًا اليوم." },
      { id: 29, german: "Das Buch ist sehr spannend, deshalb lese ich es schnell.", arabic: "الكتاب مشوق جدًا، لذلك أقرأه بسرعة." },
      { id: 30, german: "Sie hat Geburtstag, deshalb kaufen wir ein Geschenk.", arabic: "اليوم عيد ميلادها، لذلك نشتري هدية." },
      { id: 31, german: "Der Kühlschrank ist leer, deshalb müssen wir in den Supermarkt gehen.", arabic: "الثلاجة فارغة، لذلك يجب أن نذهب إلى السوبر ماركت." },
      { id: 32, german: "Ich kenne den Weg nicht, deshalb benutze ich Google Maps.", arabic: "لا أعرف الطريق، لذلك أستخدم خرائط جوجل." },
      { id: 33, german: "Er arbeitet im Krankenhaus, deshalb trägt er oft Dienstkleidung.", arabic: "هو يعمل في المستشفى، لذلك يرتدي ملابس العمل كثيرًا." },
      { id: 34, german: "Die Sonne scheint stark, deshalb trage ich eine Sonnenbrille.", arabic: "الشمس ساطعة بقوة، لذلك أرتدي نظارة شمسية." },
      { id: 35, german: "Wir haben viel Arbeit, deshalb machen wir nur eine kurze Pause.", arabic: "لدينا عمل كثير، لذلك نأخذ استراحة قصيرة فقط." },
      { id: 36, german: "Das Kleid ist zu groß, deshalb tausche ich es um.", arabic: "الفستان كبير جدًا، لذلك أستبدله." },
      { id: 37, german: "Ich brauche Ruhe, deshalb gehe ich in mein Zimmer.", arabic: "أحتاج إلى الهدوء، لذلك أذهب إلى غرفتي." },
      { id: 38, german: "Der Zug hat Verspätung, deshalb warte ich am Gleis.", arabic: "القطار متأخر، لذلك أنتظر على الرصيف." },
      { id: 39, german: "Sie möchte fit bleiben, deshalb treibt sie regelmäßig Sport.", arabic: "هي تود أن تبقى رشيقة، لذلك تمارس الرياضة بانتظام." },
      { id: 40, german: "Ich habe keine Lust zu kochen, deshalb bestelle ich Pizza.", arabic: "ليس لديّ مزاج للطبخ، لذلك أطلب بيتزا." },
      { id: 41, german: "Das Fenster ist offen, deshalb ist es hier kalt.", arabic: "النافذة مفتوحة، لذلك الجو بارد هنا." },
      { id: 42, german: "Er hat eine neue Wohnung, deshalb feiert er am Wochenende.", arabic: "لديه شقة جديدة، لذلك يحتفل في عطلة نهاية الأسبوع." },
      { id: 43, german: "Wir wollen pünktlich sein, deshalb fahren wir früh los.", arabic: "نريد أن نكون في الموعد، لذلك ننطلق مبكرًا." },
      { id: 44, german: "Die Aufgabe ist schwer, deshalb frage ich den Lehrer.", arabic: "المهمة صعبة، لذلك أسأل المعلم." },
      { id: 45, german: "Ich habe meine Schlüssel verloren, deshalb stehe ich vor der Tür.", arabic: "أضعت مفاتيحي، لذلك أقف أمام الباب." },
      { id: 46, german: "Der Akku ist leer, deshalb lade ich mein Handy auf.", arabic: "البطارية فارغة، لذلك أشحن هاتفي." },
      { id: 47, german: "Sie liebt Tiere, deshalb hat sie zwei Katzen.", arabic: "هي تحب الحيوانات، لذلك لديها قطتان." },
      { id: 48, german: "Es schneit draußen, deshalb fahren die Autos langsam.", arabic: "إنها تثلج في الخارج، لذلك تسير السيارات ببطء." },
      { id: 49, german: "Ich habe viele neue Wörter gelernt, deshalb bin ich stolz.", arabic: "تعلمت كلمات جديدة كثيرة، لذلك أنا فخور." },
      { id: 50, german: "Der Kurs ist zu Ende, deshalb gehen wir jetzt nach Hause.", arabic: "انتهت الحصة، لذلك نذهب الآن إلى المنزل." }
    ]
  }
];

export default function KonnektorenDeshalb() {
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

  // تمييز أداة الربط (deshalb) وأدوات التعريف بالألوان
  const renderStyledGermanSentence = (germanStr) => {
    const words = germanStr.split(' ');
    return words.map((word, index) => {
      const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
      let wordColor = 'inherit';
      let isBold = false;

      if (cleanWord === 'deshalb') {
        wordColor = '#f59e0b'; // لون ذهبي مميز لأداة الربط deshalb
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
              textDecoration: cleanWord === 'deshalb' ? 'underline' : 'none',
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
      <h1 className="page-title">أدوات الربط: استخدام (deshalb) في اللغة الألمانية</h1>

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