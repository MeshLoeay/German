import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'delivery-takeaway',
    sentences: [
      // 1. الطلب الإلكتروني ومواعيد التوصيل
      { id: 1, german: "Ich möchte eine Bestellung aufgeben.", arabic: "أريد تقديم طلب." },
      { id: 2, german: "Kann ich online bestellen?", arabic: "هل أستطيع الطلب عبر الإنترنت؟" },
      { id: 3, german: "Ich bestelle lieber im Internet.", arabic: "أفضل الطلب عبر الإنترنت." },
      { id: 4, german: "Liefern Sie auch nach Hause?", arabic: "هل توصلون إلى المنزل أيضًا؟" },
      { id: 5, german: "Das Restaurant liefert bis Mitternacht.", arabic: "المطعم يوصل حتى منتصف الليل." },
      { id: 6, german: "Die Küche ist bis elf geöffnet.", arabic: "المطبخ مفتوح حتى الحادية عشرة." },
      { id: 7, german: "Das Schnellrestaurant ist gleich um die Ecke.", arabic: "المطعم السريع قريب جدًا." },
      { id: 8, german: "Die Lieferung kostet drei Euro.", arabic: "التوصيل يكلف ثلاثة يوروهات." },
      { id: 9, german: "Das Menü kostet zehn Euro.", arabic: "الوجبة تكلف عشرة يوروهات." },

      // 2. اختيار الوجبات والبيتزا والبرجر والمشروبات
      { id: 10, german: "Ich habe Hunger auf Pizza.", arabic: "أشتهي بيتزا." },
      { id: 11, german: "Ich bestelle eine Pizza.", arabic: "سأطلب بيتزا." },
      { id: 12, german: "Eine Pizza mit Käse, bitte.", arabic: "بيتزا بالجبن من فضلك." },
      { id: 13, german: "Ich habe zwei Pizzen bestellt.", arabic: "طلبت بيتزتين." },
      { id: 14, german: "Ich hätte gern einen Burger.", arabic: "أريد برجرًا." },
      { id: 15, german: "Der Burger ist sehr groß.", arabic: "البرجر كبير جدًا." },
      { id: 16, german: "Ich nehme ein Menü mit Getränk.", arabic: "سآخذ وجبة مع مشروب." },
      { id: 17, german: "Ich möchte eine Cola dazu.", arabic: "أريد كولا معها." },
      { id: 18, german: "Ich möchte gern eine Suppe dazu.", arabic: "أريد شوربة معها." },
      { id: 19, german: "Ohne Eis, bitte.", arabic: "بدون ثلج من فضلك." },
      { id: 20, german: "Ich möchte keine Soße.", arabic: "لا أريد صلصة." },
      { id: 21, german: "Ich esse gern Pommes.", arabic: "أحب أكل البطاطس المقلية." },
      { id: 22, german: "Mit Pommes, bitte.", arabic: "مع بطاطس مقلية من فضلك." },
      { id: 23, german: "Die Pommes sind zu salzig.", arabic: "البطاطس المقلية مالحة جدًا." },
      { id: 24, german: "Der Salat ist frisch.", arabic: "السلطة طازجة." },
      { id: 25, german: "Die Suppe schmeckt sehr gut.", arabic: "الحساء طعمه جيد جدًا." },
      { id: 26, german: "Ich habe keinen Hunger auf Fast Food.", arabic: "لا أشتهي الوجبات السريعة." },
      { id: 27, german: "Ich esse gern mit Freunden.", arabic: "أحب الأكل مع الأصدقاء." },
      { id: 28, german: "Ich esse lieber zu Hause.", arabic: "أفضل الأكل في البيت." },

      // 3. متابعة التوصيل والانتظار واستلام الطلب
      { id: 29, german: "Wo ist meine Bestellung?", arabic: "أين طلبي؟" },
      { id: 30, german: "Wie lange dauert die Lieferung?", arabic: "كم تستغرق التوصيل؟" },
      { id: 31, german: "Ich warte seit einer halben Stunde.", arabic: "أنتظر منذ نصف ساعة." },
      { id: 32, german: "Die Lieferzeit ist zu lang.", arabic: "وقت التوصيل طويل جدًا." },
      { id: 33, german: "Ich rufe den Lieferdienst an.", arabic: "سأتصل بخدمة التوصيل." },
      { id: 34, german: "Die Bestellung ist unterwegs.", arabic: "الطلب في الطريق." },
      { id: 35, german: "Der Fahrer ruft mich an.", arabic: "السائق يتصل بي." },
      { id: 36, german: "Bitte klingeln Sie zweimal.", arabic: "من فضلكم ارنوا الجرس مرتين." },
      { id: 37, german: "Der Lieferant ist sehr freundlich.", arabic: "موصّل الطلبات ودود جدًا." },

      // 4. المشاكل والشكاوى ونواقص الطلب
      { id: 38, german: "Das Essen ist kalt angekommen.", arabic: "وصل الطعام باردًا." },
      { id: 39, german: "Das Essen schmeckt nach nichts.", arabic: "طعم الطعام بلا طعم." },
      { id: 40, german: "Ich habe eine falsche Bestellung bekommen.", arabic: "تلقيت طلبًا خاطئًا." },
      { id: 41, german: "Das ist nicht das, was ich bestellt habe.", arabic: "هذا ليس ما طلبته." },
      { id: 42, german: "Das Getränk fehlt.", arabic: "المشروب ناقص." },
      { id: 43, german: "Das Paket ist beschädigt.", arabic: "الطرد تالف." },
      { id: 44, german: "Ich brauche mehr Servietten.", arabic: "أحتاج مناديل أكثر." },

      // 5. الدفع والإيصال والبقشيش والرضا
      { id: 45, german: "Ich habe keine Karte dabei.", arabic: "ليس معي بطاقة." },
      { id: 46, german: "Ich bezahle den Rest morgen.", arabic: "سأدفع الباقي غدًا." },
      { id: 47, german: "Ich brauche eine Quittung.", arabic: "أحتاج إيصالًا." },
      { id: 48, german: "Ich gebe ein Trinkgeld.", arabic: "سأعطي بقشيشًا." },
      { id: 49, german: "Ich bin mit der Lieferung zufrieden.", arabic: "أنا راضٍ عن التوصيل." },
      { id: 50, german: "Ich bestelle morgen wieder.", arabic: "سأطلب غدًا مرة أخرى." }
    ]
  }
];

export default function SentencesDeliveryTakeaway() {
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
      <h1 className="page-title">الطلبات والتوصيل والوجبات السريعة (Bestellung und Lieferung)</h1>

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