import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'supermarket-shopping',
    sentences: [
      // 1. الذهاب للتسوق ومواعيد الفتح والإغلاق
      { id: 1, german: "Ich gehe heute einkaufen.", arabic: "سأذهب للتسوق اليوم." },
      { id: 2, german: "Ich gehe lieber am Morgen einkaufen.", arabic: "أفضل الذهاب للتسوق في الصباح." },
      { id: 3, german: "Ich kaufe für die ganze Woche ein.", arabic: "أشتري لأسبوع كامل." },
      { id: 4, german: "Wir müssen heute viel kaufen.", arabic: "يجب أن نشتري الكثير اليوم." },
      { id: 5, german: "Ich gehe in den Supermarkt.", arabic: "سأذهب إلى السوبرماركت." },
      { id: 6, german: "Wo ist der nächste Supermarkt?", arabic: "أين أقرب متجر كبير؟" },
      { id: 7, german: "Der Supermarkt ist nicht weit von hier.", arabic: "المتجر ليس بعيدًا من هنا." },
      { id: 8, german: "Wann öffnet der Laden?", arabic: "متى يفتح المتجر؟" },
      { id: 9, german: "Wann öffnet der Supermarkt?", arabic: "متى يفتح السوبر ماركت؟" },
      { id: 10, german: "Der Supermarkt öffnet um sieben Uhr.", arabic: "يفتح السوبر ماركت الساعة السابعة." },
      { id: 11, german: "Der Supermarkt hat bis acht geöffnet.", arabic: "السوبرماركت مفتوح حتى الثامنة." },
      { id: 12, german: "Das Geschäft schließt um acht Uhr.", arabic: "المتجر يغلق الساعة الثامنة." },
      { id: 13, german: "Der Supermarkt ist heute geschlossen.", arabic: "السوبرماركت مغلق اليوم." },
      { id: 14, german: "Der Markt ist jeden Samstag geöffnet.", arabic: "السوق مفتوح كل يوم سبت." },
      { id: 15, german: "Der Laden ist sehr voll.", arabic: "المتجر مزدحم جدًا." },

      // 2. قائمة المشتريات وعربة التسوق والأقسام
      { id: 16, german: "Hast du eine Einkaufsliste?", arabic: "هل لديك قائمة مشتريات؟" },
      { id: 17, german: "Ja, ich habe eine Liste geschrieben.", arabic: "نعم، لقد كتبت قائمة." },
      { id: 18, german: "Ich habe die Liste vergessen.", arabic: "نسيت القائمة." },
      { id: 19, german: "Ich brauche einige Lebensmittel.", arabic: "أحتاج إلى بعض المواد الغذائية." },
      { id: 20, german: "Ich brauche nur wenige Sachen.", arabic: "أحتاج أشياء قليلة فقط." },
      { id: 21, german: "Ich brauche einen Einkaufswagen.", arabic: "أحتاج إلى عربة تسوق." },
      { id: 22, german: "Der Einkaufswagen ist hinten.", arabic: "عربة التسوق في الخلف." },
      { id: 23, german: "Wo ist die Gemüseabteilung?", arabic: "أين قسم الخضروات؟" },
      { id: 24, german: "Wo sind die Milchprodukte?", arabic: "أين منتجات الألبان؟" },
      { id: 25, german: "Wo finde ich den Reis?", arabic: "أين أجد الأرز؟" },
      { id: 26, german: "Der Reis steht im zweiten Gang.", arabic: "الأرز موجود في الممر الثاني." },
      { id: 27, german: "Wo finde ich das Öl?", arabic: "أين أجد الزيت؟" },
      { id: 28, german: "Wo ist der Ausgang?", arabic: "أين المخرج؟" },

      // 3. الخبز والمخبز والألبان والبيض والجبن
      { id: 29, german: "Wo ist die Bäckerei?", arabic: "أين المخبز؟" },
      { id: 30, german: "Ich kaufe frisches Brot beim Bäcker.", arabic: "أشتري خبزًا طازجًا من الخباز." },
      { id: 31, german: "Das Brot ist frisch.", arabic: "الخبز طازج." },
      { id: 32, german: "Ich brauche Brot und Butter.", arabic: "أحتاج خبزًا وزبدة." },
      { id: 33, german: "Ich brauche noch eine Packung Butter.", arabic: "أحتاج إلى عبوة زبدة أخرى." },
      { id: 34, german: "Wo ist die Milch?", arabic: "أين الحليب؟" },
      { id: 35, german: "Die Milch steht im Kühlregal.", arabic: "الحليب موجود في رف التبريد." },
      { id: 36, german: "Wie viel kostet ein Liter Milch?", arabic: "كم سعر لتر الحليب؟" },
      { id: 37, german: "Ein Liter Milch kostet einen Euro.", arabic: "سعر لتر الحليب يورو واحد." },
      { id: 38, german: "Der Joghurt ist abgelaufen.", arabic: "الزبادي انتهت صلاحيته." },
      { id: 39, german: "Haben Sie frische Eier?", arabic: "هل لديكم بيض طازج؟" },
      { id: 40, german: "Ich kaufe Eier und Käse.", arabic: "سأشتري بيضًا وجبنًا." },
      { id: 41, german: "Der Käse ist im Kühlregal.", arabic: "الجبن في الرف المبرد." },
      { id: 42, german: "Ich möchte ein halbes Kilo Käse.", arabic: "أريد نصف كيلو من الجبن." },

      // 4. الفواكه والخضروات والمشروبات والمنتجات الأساسية
      { id: 43, german: "Haben Sie frisches Gemüse?", arabic: "هل لديكم خضروات طازجة؟" },
      { id: 44, german: "Ich nehme zwei Kilo Tomaten.", arabic: "سآخذ كيلوين من الطماطم." },
      { id: 45, german: "Was kostet ein Kilo davon?", arabic: "كم يكلف كيلو منه؟" },
      { id: 46, german: "Wie viel kostet ein Kilo Äpfel?", arabic: "كم سعر كيلو التفاح؟" },
      { id: 47, german: "Ein Kilo kostet drei Euro.", arabic: "سعر الكيلو ثلاثة يورو." },
      { id: 48, german: "Ich möchte ein Kilo Äpfel.", arabic: "أريد كيلو تفاح." },
      { id: 49, german: "Ich kaufe auch Obst.", arabic: "أشتري فاكهة أيضًا." },
      { id: 50, german: "Auf dem Markt ist das Obst sehr frisch.", arabic: "الفاكهة في السوق طازجة جدًا." },
      { id: 51, german: "Das Obst ist sehr teuer hier.", arabic: "الفاكهة غالية جدًا هنا." },
      { id: 52, german: "Ich brauche eine Flasche Wasser.", arabic: "أحتاج زجاجة ماء." },
      { id: 53, german: "Ich habe zwei Flaschen Saft gekauft.", arabic: "اشتريت زجاجتين عصير." },
      { id: 54, german: "Ich suche Zucker und Salz.", arabic: "أبحث عن السكر والملح." },
      { id: 55, german: "Ich brauche etwas zum Frühstück.", arabic: "أحتاج شيئًا للفطور." },
      { id: 56, german: "Das ist nicht mehr frisch.", arabic: "هذا لم يعد طازجًا." },
      { id: 57, german: "Das Regal ist leer.", arabic: "الرف فارغ." },

      // 5. الأسعار والعروض والكميات
      { id: 58, german: "Das ist ein guter Preis.", arabic: "هذا سعر جيد." },
      { id: 59, german: "Der Preis ist sehr gut.", arabic: "السعر جيد جدًا." },
      { id: 60, german: "Die Preise sind gestiegen.", arabic: "الأسعار ارتفعت." },
      { id: 61, german: "Das ist mir zu teuer.", arabic: "هذا غالٍ جدًا بالنسبة لي." },
      { id: 62, german: "Haben Sie etwas Günstigeres?", arabic: "هل لديكم شيء أرخص؟" },
      { id: 63, german: "Ja, dieses Produkt ist billiger.", arabic: "نعم، هذا المنتج أرخص." },
      { id: 64, german: "Ich kaufe lieber im Discounter.", arabic: "أفضل الشراء من المتجر الرخيص." },
      { id: 65, german: "Die Bananen sind im Angebot.", arabic: "الموز في العرض." },
      { id: 66, german: "Der Kaffee ist im Angebot.", arabic: "القهوة في العرض." },
      { id: 67, german: "Gibt es eine Rabattkarte?", arabic: "هل توجد بطاقة خصم؟" },
      { id: 68, german: "Ich nehme zwei Packungen.", arabic: "سآخذ عبوتين." },
      { id: 69, german: "Wie viel kostet diese Tasche?", arabic: "كم سعر هذه الحقيبة؟" },
      { id: 70, german: "Die Tasche kostet fünfzig Euro.", arabic: "سعر الحقيبة خمسون يورو." },
      { id: 71, german: "Ich habe zu viel gekauft.", arabic: "اشتريت أكثر من اللازم." },

      // 6. الكاشير والدفع والفكة والفاتورة
      { id: 72, german: "Ich suche die Kasse.", arabic: "أبحث عن الكاشير." },
      { id: 73, german: "Die Kasse ist dort rechts.", arabic: "الكاشير هناك على اليمين." },
      { id: 74, german: "Die Kasse ist dort vorne.", arabic: "صندوق الدفع هناك في الأمام." },
      { id: 75, german: "Der Kassierer ist freundlich.", arabic: "أمين الصندوق ودود." },
      { id: 76, german: "Die Schlange ist lang.", arabic: "الطابور طويل." },
      { id: 77, german: "Darf es sonst noch etwas sein?", arabic: "هل تود شيئًا آخر؟" },
      { id: 78, german: "Nein danke, das ist alles.", arabic: "لا شكرًا، هذا كل شيء." },
      { id: 79, german: "Das macht zusammen fünfzehn Euro.", arabic: "المجموع خمسة عشر يورو." },
      { id: 80, german: "Kann ich mit Karte bezahlen?", arabic: "هل يمكنني الدفع بالبطاقة؟" },
      { id: 81, german: "Ja, Kartenzahlung ist möglich.", arabic: "نعم، الدفع بالبطاقة ممكن." },
      { id: 82, german: "Ich zahle mit Karte.", arabic: "سأدفع بالبطاقة." },
      { id: 83, german: "Ich bezahle lieber bar.", arabic: "أفضل الدفع نقدًا." },
      { id: 84, german: "Hier ist das Geld.", arabic: "ها هو المال." },
      { id: 85, german: "Ich habe kein Bargeld dabei.", arabic: "ليس معي نقود نقدية." },
      { id: 86, german: "Haben Sie Kleingeld?", arabic: "هل لديكم نقود صغيرة؟" },
      { id: 87, german: "Leider habe ich kein Kleingeld.", arabic: "للأسف ليس معي فكة." },
      { id: 88, german: "Hier ist Ihr Rückgeld.", arabic: "تفضل، هذا هو الباقي." },
      { id: 89, german: "Kann ich bitte den Kassenbon haben?", arabic: "هل يمكنني الحصول على الإيصال من فضلك؟" },
      { id: 90, german: "Ich habe die Rechnung verloren.", arabic: "أضعت الفاتورة." },

      // 7. الأكياس والحمل وإنهاء التسوق
      { id: 91, german: "Brauchen Sie eine Tüte?", arabic: "هل تحتاجون كيسًا؟" },
      { id: 92, german: "Ja, eine Plastiktüte bitte.", arabic: "نعم، كيسًا من فضلك." },
      { id: 93, german: "Ich brauche eine Einkaufstasche.", arabic: "أحتاج إلى حقيبة تسوق." },
      { id: 94, german: "Kannst du mir helfen zu tragen?", arabic: "هل يمكنك مساعدتي في الحمل؟" },
      { id: 95, german: "Der Einkauf ist erledigt.", arabic: "التسوق انتهى." }
    ]
  }
];

export default function SentencesSupermarketShopping() {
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
      <h1 className="page-title">التسوق والسوبرماركت (Einkaufen und Supermarkt)</h1>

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