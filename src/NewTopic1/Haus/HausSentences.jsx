import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'home',
    sentences: [
      // من الصورة 1 (بعد استبعاد المكرر مع العائلة: Ich wohne mit meiner Familie.)
      { id: 1, german: "Ich bin zu Hause.", arabic: "أنا في المنزل." },
      { id: 2, german: "Mein Zuhause ist sehr gemütlich.", arabic: "منزلي مريح جدًا." },
      { id: 3, german: "Ich wohne allein.", arabic: "أعيش بمفردي." },
      { id: 4, german: "Mein Zimmer ist groß.", arabic: "غرفتي كبيرة." },
      { id: 5, german: "Mein Zimmer ist sehr sauber.", arabic: "غرفتي نظيفة جدًا." },

      // من الصورة 2 (بعد استبعاد المكرر مع العائلة: Mein Bruder wohnt in Berlin., Meine Schwester studiert Medizin., Meine Mutter kocht sehr gut., Wir essen oft zusammen.)
      { id: 6, german: "Ich muss mein Zimmer aufräumen.", arabic: "يجب أن أرتب غرفتي." },
      { id: 7, german: "Die Küche ist neben dem Wohnzimmer.", arabic: "المطبخ بجوار غرفة المعيشة." },
      { id: 8, german: "Das Badezimmer ist im ersten Stock.", arabic: "الحمام في الطابق الأول." },
      { id: 9, german: "Wo sind meine Schlüssel?", arabic: "أين مفاتيحي؟" },
      { id: 10, german: "Ich habe meine Tasche vergessen.", arabic: "نسيت حقيبتي." },
      { id: 11, german: "Das Haus hat drei Schlafzimmer.", arabic: "يحتوي المنزل على ثلاث غرف نوم." },
      { id: 12, german: "Wir haben einen kleinen Garten.", arabic: "لدينا حديقة صغيرة." },
      { id: 13, german: "Ich koche heute das Abendessen.", arabic: "سأعد العشاء اليوم." },
      { id: 14, german: "Kannst du den Tisch decken?", arabic: "هل يمكنك تجهيز المائدة؟" },
      { id: 15, german: "Das Essen ist fertig.", arabic: "الطعام جاهز." },
      { id: 16, german: "Räum bitte deine Sachen auf.", arabic: "رتب أغراضك من فضلك." },
      { id: 17, german: "Ich muss die Wäsche waschen.", arabic: "يجب أن أغسل الملابس." },
      { id: 18, german: "Die Waschmaschine ist kaputt.", arabic: "الغسالة معطلة." },
      { id: 19, german: "Ich putze jeden Samstag das Haus.", arabic: "أنظف المنزل كل يوم سبت." },
      { id: 20, german: "Meine Familie ist mir wichtig.", arabic: "عائلتي مهمة بالنسبة لي." },
      { id: 21, german: "Ich besuche meine Eltern.", arabic: "أزور والدي." },
      { id: 22, german: "Mein Vater arbeitet viel.", arabic: "أبي يعمل كثيرًا." },
      { id: 23, german: "Heute bekommen wir Besuch.", arabic: "سيزورنا ضيوف اليوم." },
      { id: 24, german: "Meine Freunde kommen heute Abend.", arabic: "سيأتي أصدقائي مساء اليوم." },

      // من الصورة 3
      { id: 25, german: "Fühl dich wie zu Hause.", arabic: "اعتبر نفسك في بيتك." },
      { id: 26, german: "Ich habe einen Hund.", arabic: "لدي كلب." },
      { id: 27, german: "Unsere Katze schläft auf dem Sofa.", arabic: "قطتنا تنام على الأريكة." },
      { id: 28, german: "Ich mag Tiere sehr.", arabic: "أحب الحيوانات كثيرًا." },
      { id: 29, german: "Das Fenster ist offen.", arabic: "النافذة مفتوحة." },
      { id: 30, german: "Die Tür ist abgeschlossen.", arabic: "الباب مغلق بالمفتاح." },
      { id: 31, german: "Das Wohnzimmer ist hell.", arabic: "غرفة المعيشة مضيئة." },
      { id: 32, german: "Ich brauche neue Möbel.", arabic: "أحتاج إلى أثاث جديد." },
      { id: 33, german: "Der Kühlschrank ist fast leer.", arabic: "الثلاجة شبه فارغة." },
      { id: 34, german: "Wir müssen Lebensmittel kaufen.", arabic: "يجب أن نشتري المواد الغذائية." },
      { id: 35, german: "Ich gehe kurz zum Supermarkt.", arabic: "سأذهب سريعًا إلى السوبر ماركت." },
      { id: 36, german: "Kannst du die Blumen gießen?", arabic: "هل يمكنك ري الزهور؟" },
      { id: 37, german: "Ich mache das Bett.", arabic: "أرتب السرير." },
      { id: 38, german: "Bitte schalte den Fernseher aus.", arabic: "أطفئ التلفاز من فضلك." },
      { id: 39, german: "Das Internet funktioniert nicht.", arabic: "الإنترنت لا يعمل." },
      { id: 40, german: "Das Wasser ist zu kalt.", arabic: "الماء بارد جدًا." },
      { id: 41, german: "Die Heizung funktioniert wieder.", arabic: "التدفئة تعمل مجددًا." },
      { id: 42, german: "Ich fühle mich hier wohl.", arabic: "أشعر بالراحة هنا." },
      { id: 43, german: "Wir brauchen mehr Platz.", arabic: "نحتاج إلى مساحة أكبر." },
      { id: 44, german: "Ich möchte mein Haus renovieren.", arabic: "أريد تجديد منزلي." },
      { id: 45, german: "Hier ist es immer gemütlich.", arabic: "المكان هنا مريح دائمًا." },

      // من الصورة 4 (بعد استبعاد المكرر مع الصور 2 و3: Ich muss mein Zimmer aufräumen., Das Fenster ist offen.)
      { id: 46, german: "Das ist mein Haus.", arabic: "هذا منزلي." },
      { id: 47, german: "Ich wohne in einer kleinen Wohnung.", arabic: "أسكن في شقة صغيرة." },
      { id: 48, german: "Meine Wohnung ist sehr schön.", arabic: "شقتي جميلة جدًا." },
      { id: 49, german: "Meine Wohnung hat drei Zimmer.", arabic: "شقتي تحتوي على ثلاث غرف." },
      { id: 50, german: "Das Haus hat einen großen Garten.", arabic: "المنزل يحتوي على حديقة كبيرة." },
      { id: 51, german: "Ich wohne im zweiten Stock.", arabic: "أسكن في الطابق الثاني." },
      { id: 52, german: "Unsere Wohnung ist sehr hell.", arabic: "شقتنا مضيئة جدًا." },
      { id: 53, german: "Das Haus ist nicht weit vom Zentrum entfernt.", arabic: "المنزل ليس بعيدًا عن وسط المدينة." },
      { id: 54, german: "Wir haben einen Balkon.", arabic: "لدينا شرفة." },
      { id: 55, german: "Der Balkon ist sehr groß.", arabic: "الشرفة كبيرة جدًا." },
      { id: 56, german: "Ich sitze gern auf dem Balkon.", arabic: "أحب الجلوس في الشرفة." },
      { id: 57, german: "Mein Zimmer ist neben dem Wohnzimmer.", arabic: "غرقتي بجانب غرفة المعيشة." },
      { id: 58, german: "Mein Zimmer ist nicht sehr groß.", arabic: "غرقتي ليست كبيرة جدًا." },
      { id: 59, german: "Mein Zimmer hat ein großes Fenster.", arabic: "غرقتي تحتوي على نافذة كبيرة." },
      { id: 60, german: "Das Fenster ist heute offen.", arabic: "النافذة مفتوحة اليوم." },
      { id: 61, german: "Bitte mach die Tür zu.", arabic: "من فضلك أغلق الباب." },
      { id: 62, german: "Die Tür ist noch offen.", arabic: "الباب ما زال مفتوحًا." },
      { id: 63, german: "Das Badezimmer ist neben der Küche.", arabic: "الحمام بجانب المطبخ." },
      { id: 64, german: "Das Badezimmer ist sehr klein.", arabic: "الحمام صغير جدًا." },
      { id: 65, german: "Im Badezimmer gibt es eine Dusche.", arabic: "يوجد دش في الحمام." },
      { id: 66, german: "Das Wasser ist heute sehr kalt.", arabic: "الماء بارد جدًا اليوم." },
      { id: 67, german: "Im Flur stehen meine Schuhe.", arabic: "حذائي موجود في الممر." },
      { id: 68, german: "Ich ziehe meine Schuhe aus.", arabic: "أخلع حذائي." },
      { id: 69, german: "Meine Jacke hängt im Flur.", arabic: "سترتي معلقة في الممر." },
      { id: 70, german: "Ich räume mein Zimmer auf.", arabic: "أرتب غرفتي." },
      { id: 71, german: "Wir putzen am Samstag die Wohnung.", arabic: "ننظف الشقة يوم السبت." },
      { id: 72, german: "Das Haus ist jetzt sauber und ordentlich.", arabic: "المنزل الآن نظيف ومرتب." },
      { id: 73, german: "Ich fühle mich zu Hause sehr wohl.", arabic: "أشعر براحة كبيرة في المنزل." },
      { id: 74, german: "Hast du die Tür abgeschlossen?", arabic: "هل أغلقت الباب بالمفتاح؟" },
      { id: 75, german: "Ja, ich habe sie gerade abgeschlossen.", arabic: "نعم، لقد أغلقته بالمفتاح للتو." },
      { id: 76, german: "Kannst du bitte das Fenster öffnen?", arabic: "هل يمكنك فتح النافذة من فضلك؟" },
      { id: 77, german: "Es ist ziemlich warm hier drin.", arabic: "الجو دافئ إلى حد ما هنا بالداخل." },
      { id: 78, german: "Mach bitte das Licht an.", arabic: "من فضلك شغّل الضوء." },
      { id: 79, german: "Ich kann im Dunkeln nichts sehen.", arabic: "لا أستطيع رؤية أي شيء في الظلام." },
      { id: 80, german: "Wo hast du meine Brille gesehen?", arabic: "أين رأيت نظارتي؟" },
      { id: 81, german: "Sie liegt auf dem Tisch.", arabic: "إنها موجودة على الطاولة." },
      { id: 82, german: "Das Haus hat zwei Etagen.", arabic: "المنزل يتكون من طابقين." },

      // من الصورة 5
      { id: 83, german: "Wir haben ein großes Wohnzimmer.", arabic: "لدينا غرفة معيشة كبيرة." },
      { id: 84, german: "Das Schlafzimmer ist sehr ruhig.", arabic: "غرفة النوم هادئة جدًا." },
      { id: 85, german: "Wo ist das Kinderzimmer?", arabic: "أين غرفة الأطفال؟" },
      { id: 86, german: "Das Kinderzimmer ist oben.", arabic: "غرفة الأطفال في الأعلى." },
      { id: 87, german: "Die Küche ist neben dem Esszimmer.", arabic: "المطبخ بجانب غرفة الطعام." },
      { id: 88, german: "Wir haben auch einen Keller.", arabic: "لدينا أيضًا قبو في المنزل." },
      { id: 89, german: "Die Garage ist hinter dem Haus.", arabic: "الجراج خلف المنزل." },
      { id: 90, german: "Das Bad hat kein Fenster.", arabic: "الحمام ليس به نافذة." },
      { id: 91, german: "Der Flur ist lang und schmal.", arabic: "الممر طويل وضيق." },
      { id: 92, german: "Die Treppe ist aus Holz.", arabic: "السلم مصنوع من الخشب." },
      { id: 93, german: "Die Wand in meinem Zimmer ist weiß.", arabic: "الحائط في غرفتي لونه أبيض." },
      { id: 94, german: "Der Boden im Zimmer ist sauber.", arabic: "الأرضية في الغرفة نظيفة." },
      { id: 95, german: "Unsere Wohnung ist im Erdgeschoss.", arabic: "شقتنا في الطابق الأرضي." }
    ]
  }
];

export default function SentencesHome() {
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
      <h1 className="page-title">المنزل والسكن والغرف باللغة الألمانية</h1>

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