import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'restaurant',
    sentences: [
      // 1. الحجز والوصول والطاولة والانتظار
      { id: 1, german: "Ich möchte einen Tisch reservieren.", arabic: "أريد حجز طاولة." },
      { id: 2, german: "Ich möchte reservieren", arabic: "أريد إجراء حجز طاولة" },
      { id: 3, german: "Für zwei Personen, bitte.", arabic: "لشخصين من فضلك." },
      { id: 4, german: "Einen Tisch für zwei, bitte", arabic: "طاولة لشخصين لو سمحت" },
      { id: 5, german: "Haben Sie einen Tisch frei?", arabic: "هل لديكم طاولة فاضية؟" },
      { id: 6, german: "Wir haben nicht reserviert.", arabic: "لم نحجز." },
      { id: 7, german: "Wie lange müssen wir warten?", arabic: "كم يجب أن ننتظر؟" },
      { id: 8, german: "Ist dieser Platz frei?", arabic: "هل هذا المكان فارغ؟" },
      { id: 9, german: "Wir sind zu viert.", arabic: "نحن أربعة." },
      { id: 10, german: "Können wir draußen sitzen?", arabic: "هل يمكننا الجلوس في الخارج؟" },
      { id: 11, german: "Gibt es einen Tisch draußen?", arabic: "هل توجد طاولة بالخارج؟" },
      { id: 12, german: "Das Restaurant ist heute voll.", arabic: "المطعم مزدحم اليوم." },
      { id: 13, german: "Der Weg zum Restaurant war weit.", arabic: "الطريق إلى المطعم كان بعيدًا." },
      { id: 14, german: "Wir bleiben bis zehn Uhr.", arabic: "سنبقى حتى العاشرة." },

      // 2. مصطلحات المطعم والنداء والترشيحات والأنظمة الغذائية
      { id: 15, german: "der Kellner", arabic: "النادل / الجرسون" },
      { id: 16, german: "Entschuldigung, Kellner!", arabic: "معذرةً يا نادل!" },
      { id: 17, german: "die Speisekarte", arabic: "قائمة الطعام" },
      { id: 18, german: "Die Speisekarte, bitte.", arabic: "قائمة الطعام من فضلك." },
      { id: 19, german: "Ich möchte das Menü.", arabic: "أريد قائمة الطعام المحددة." },
      { id: 20, german: "Was ist die Spezialität des Hauses?", arabic: "ما تخصص المطعم؟" },
      { id: 21, german: "Was ist das Tagesgericht?", arabic: "ما هو طبق اليوم؟" },
      { id: 22, german: "Gibt es ein Tagesgericht?", arabic: "هل يوجد طبق اليوم؟" },
      { id: 23, german: "Können Sie mir das empfehlen?", arabic: "هل يمكنكم أن تنصحوني بهذا؟" },
      { id: 24, german: "Ich esse vegetarisch.", arabic: "أنا آكل نباتيًا." },
      { id: 25, german: "Ich bin Vegetarier", arabic: "أنا نباتي" },
      { id: 26, german: "Haben Sie vegetarische Gerichte?", arabic: "هل لديكم أطباق نباتية؟" },
      { id: 27, german: "Haben Sie auch vegetarische Gerichte?", arabic: "هل لديكم أطباق نباتية أيضًا؟" },
      { id: 28, german: "Ist das Halal?", arabic: "هل هذا حلال؟" },
      { id: 29, german: "Enthält das Schweinefleisch?", arabic: "هل يحتوي على لحم خنزير؟" },
      { id: 30, german: "Enthält das Alkohol?", arabic: "هل يحتوي على كحول؟" },
      { id: 31, german: "Enthält das Gluten?", arabic: "هل يحتوي على الجلوتين؟" },
      { id: 32, german: "Ich reagiere allergisch auf Fisch.", arabic: "لدي حساسية من السمك." },
      { id: 33, german: "Ich habe eine Allergie gegen...", arabic: "لدي حساسية من..." },
      { id: 34, german: "Ich bin allergisch gegen Nüsse", arabic: "لدي حساسية ضد المكسرات" },

      // 3. الطلب والاختيارات والمشروبات
      { id: 35, german: "Ich möchte bestellen", arabic: "أود أن أطلب" },
      { id: 36, german: "Wir möchten bestellen", arabic: "نريد أن نطلب الطعام" },
      { id: 37, german: "Ich hätte gern...", arabic: "أرغب بـ..." },
      { id: 38, german: "Ich möchte eine Vorspeise.", arabic: "أريد مقبلات." },
      { id: 39, german: "Ich nehme die Suppe.", arabic: "سآخذ الشوربة." },
      { id: 40, german: "Ich hätte gern die Suppe", arabic: "أود الحصول على الشوربة" },
      { id: 41, german: "Ich möchte ein Schnitzel.", arabic: "أريد شنيتزل." },
      { id: 42, german: "Ohne Zwiebeln, bitte.", arabic: "بدون بصل من فضلك." },
      { id: 43, german: "Als Hauptgericht nehme ich Fisch.", arabic: "كطبق رئيسي سآخذ سمكًا." },
      { id: 44, german: "Ich esse keinen Fisch.", arabic: "أنا لا آكل السمك." },
      { id: 45, german: "Das Kind möchte Nudeln.", arabic: "الطفل يريد معكرونة." },
      { id: 46, german: "Und als Nachtisch ein Eis.", arabic: "وكحلوى مثلجات." },
      { id: 47, german: "Ein Glas Wasser, bitte.", arabic: "كوب ماء من فضلك." },
      { id: 48, german: "Dazu bitte ein Wasser", arabic: "ومع ذلك كوب ماء" },
      { id: 49, german: "Stilles Wasser, bitte", arabic: "ماء بدون غازات" },
      { id: 50, german: "Wasser mit Kohlensäure", arabic: "ماء فوار غازي" },
      { id: 51, german: "Ohne Eis, bitte", arabic: "بدون ثلج لو سمحت" },
      { id: 52, german: "Wir möchten eine Flasche Wasser.", arabic: "نريد زجاجة ماء." },
      { id: 53, german: "Ich hätte gern noch einen Kaffee", arabic: "أرغب في قهوة إضافية لو سمحت" },
      { id: 54, german: "Ich möchte noch etwas trinken.", arabic: "أريد أن أشرب شيئًا آخر." },
      { id: 55, german: "Haben Sie zuckerfreie Getränke?", arabic: "هل لديكم مشروبات خالية من السكر؟" },
      { id: 56, german: "Zum Mitnehmen, bitte", arabic: "سفري للخارج" },
      { id: 57, german: "Hier essen, bitte", arabic: "للأكل هنا بالمطعم" },

      // 4. الجوع والعطش والشبع والتهاني
      { id: 58, german: "Ich habe Hunger", arabic: "أنا جائع" },
      { id: 59, german: "Ich habe Durst", arabic: "أنا عطشان" },
      { id: 60, german: "Ich bin satt.", arabic: "أنا شبعان." },
      { id: 61, german: "Ich bin satt und zufrieden", arabic: "أنا شبعان ومسرور" },
      { id: 62, german: "Guten Appetit!", arabic: "بالهناء والشفاء!" },
      { id: 63, german: "Guten Appetit wünsche ich Ihnen", arabic: "أتمنى لكم شهية طيبة" },
      { id: 64, german: "Guten Appetit beim Essen", arabic: "أتمنى لكم شهية طيبة أثناء تناول الطعام" },
      { id: 65, german: "Prost!", arabic: "في صحتك" },

      // 5. الخدمة والأدوات والنظافة والمرافق
      { id: 66, german: "Der Kellner ist sehr freundlich.", arabic: "النادل ودود جدًا." },
      { id: 67, german: "Vielen Dank für den Service", arabic: "شكراً على الخدمة الممتازة" },
      { id: 68, german: "Ich brauche noch ein Messer.", arabic: "أحتاج سكينًا آخر." },
      { id: 69, german: "Wo finde ich das Salz?", arabic: "أين أجد الملح؟" },
      { id: 70, german: "Der Tisch ist nicht sauber.", arabic: "الطاولة غير نظيفة." },
      { id: 71, german: "Das Glas ist schmutzig.", arabic: "الكوب متسخ." },
      { id: 72, german: "Wo sind die Toiletten?", arabic: "أين المراحيض؟" },
      { id: 73, german: "Wo ist die Toilette?", arabic: "أين يوجد الحمام؟" },

      // 6. التقييم والشكاوى والأخطاء
      { id: 74, german: "Schmeckt es Ihnen?", arabic: "هل يعجبك طعم الطعام؟" },
      { id: 75, german: "Das schmeckt gut", arabic: "هذا طعمه لذيذ" },
      { id: 76, german: "Das schmeckt sehr gut.", arabic: "هذا لذيذ جدًا." },
      { id: 77, german: "Das schmeckt hervorragend", arabic: "طعمه ممتاز ورائع للغاية" },
      { id: 78, german: "Sehr lecker, danke!", arabic: "لذيذ جداً، شكراً!" },
      { id: 79, german: "Es war sehr lecker.", arabic: "كان لذيذًا جدًا." },
      { id: 80, german: "Das hat sehr gut geschmeckt", arabic: "كان طعمه لذيذاً جداً" },
      { id: 81, german: "Der Nachtisch war köstlich.", arabic: "الحلوى كانت لذيذة." },
      { id: 82, german: "Das Essen ist kalt", arabic: "الطعام بارد" },
      { id: 83, german: "Das Essen kam zu spät.", arabic: "الطعام جاء متأخرًا." },
      { id: 84, german: "Ich habe das nicht bestellt.", arabic: "لم أطلب هذا." },
      { id: 85, german: "Das ist zu teuer", arabic: "هذا غالي الثمن" },
      { id: 86, german: "Das Essen ist zu teuer hier.", arabic: "الطعام غالٍ جدًا هنا." },

      // 7. الحساب والدفع والعودة
      { id: 87, german: "Die Rechnung, bitte.", arabic: "الحساب من فضلك." },
      { id: 88, german: "Ich möchte die Rechnung.", arabic: "أريد الفاتورة." },
      { id: 89, german: "Können wir bitte zahlen?", arabic: "هل يمكننا الحساب لو سمحت؟" },
      { id: 90, german: "Zusammen oder getrennt?", arabic: "معاً أم الحساب منفصل؟" },
      { id: 91, german: "Wir möchten getrennt zahlen.", arabic: "نريد الدفع منفصلين." },
      { id: 92, german: "Getrennt, bitte.", arabic: "منفصلًا من فضلك." },
      { id: 93, german: "Kann ich mit Karte zahlen?", arabic: "هل أستطيع الدفع بالبطاقة؟" },
      { id: 94, german: "Nur Barzahlung", arabic: "الدفع نقداً فقط" },
      { id: 95, german: "Stimmt so.", arabic: "احتفظ بالباقي." },
      { id: 96, german: "Das stimmt so", arabic: "احتفظ بالباقي كإكرامية" },
      { id: 97, german: "Wir kommen gern wieder.", arabic: "سنعود بسرور." },

      // 8. التسوق والمخبز والمنتجات
      { id: 98, german: "Wo ist die Bäckerei?", arabic: "أين المخبز؟" },
      { id: 99, german: "Haben Sie frisches Brot?", arabic: "هل لديكم خبز طازج؟" },
      { id: 100, german: "Fünf Brötchen, bitte", arabic: "خمس أرغفة خبز صغيرة لو سمحت" },
      { id: 101, german: "Ein Kilo Tomaten, bitte", arabic: "كيلو طماطم لو سمحت" },
      { id: 102, german: "Sind die Äpfel frisch?", arabic: "هل التفاح طازج؟" },
      { id: 103, german: "Ich suche Bio-Produkte", arabic: "أبحث عن منتجات عضوية" },
      { id: 104, german: "Ich möchte Fleisch kaufen", arabic: "أريد شراء لحم" },
      { id: 105, german: "Geflügel oder Rind?", arabic: "دواجن أم لحم بقري؟" },
      { id: 106, german: "Ich nehme das hier", arabic: "سآخذ هذا" },
      { id: 107, german: "Wie viel kostet das?", arabic: "كم يتكلف هذا؟" },
      { id: 108, german: "Wie viel kostet das Kilo?", arabic: "بكم الكيلو؟" },
      { id: 109, german: "Das ist im Angebot", arabic: "هذا عليه عرض (تخفيض)" },
      { id: 110, german: "Gibt es Rabatt darauf?", arabic: "هل يوجد خصم على هذا؟" },
      { id: 111, german: "Ist das noch haltbar?", arabic: "هل هذا ما زال صالحاً للاستخدام؟" },
      { id: 112, german: "Ich brauche eine Tüte", arabic: "أحتاج كيساً (للتسوق)" },
      { id: 113, german: "Wo ist die Kasse?", arabic: "أين خزينة الدفع (الكاشير)" },

      // 9. الطبخ والمائدة في المنزل
      { id: 114, german: "Ich koche gerne zu Hause", arabic: "أحب الطبخ في المنزل" },
      { id: 115, german: "Das Wasser kocht", arabic: "الماء يغلي" },
      { id: 116, german: "Ich schneide das Gemüse", arabic: "أنا أقطع الخضار" },
      { id: 117, german: "Den Ofen vorheizen", arabic: "تسخين الفرن مسبقاً" },
      { id: 118, german: "Das Fleisch anbraten", arabic: "تحمير اللحم" },
      { id: 119, german: "Die Suppe umrühren", arabic: "تقليب الشوربة" },
      { id: 120, german: "Bitte gut umrühren", arabic: "يرجى التقليب جيداً" },
      { id: 121, german: "Das Essen muss noch ziehen", arabic: "الأكل يحتاج أن يرتاح / يتشرب النكهة قليلاً" },
      { id: 122, german: "Mit Salz würzen", arabic: "التتبيل بالملح" },
      { id: 123, german: "Das Essen ist fertig", arabic: "الطعام جاهز" },
      { id: 124, german: "Den Tisch decken", arabic: "إعداد وترتيب المائدة" },
      { id: 125, german: "Das Geschirr abwaschen", arabic: "غسل الأطباق" }
    ]
  }
];

export default function SentencesRestaurant() {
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
      <h1 className="page-title">المطاعم (Im Restaurant)</h1>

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