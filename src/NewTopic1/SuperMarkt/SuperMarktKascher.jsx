import React, { useState } from 'react';

const cashierData = [
  {
    id: 'customer-service',
    title: 'التعامل مع الزبون',
    sentences: [
      { id: 1, german: 'Guten Tag!', arabic: 'يوم سعيد / أهلاً!' },
      { id: 2, german: 'Kann ich Ihnen helfen?', arabic: 'هل يمكنني مساعدتك؟' },
      { id: 3, german: 'Haben Sie alles gefunden?', arabic: 'هل وجدت كل ما تحتاجه؟' },
      { id: 4, german: 'Haben Sie eine Kundenkarte?', arabic: 'هل لديك بطاقة عميل؟' },
      { id: 5, german: 'Möchten Sie eine Kundenkarte?', arabic: 'هل ترغب في بطاقة عميل؟' },
      { id: 6, german: 'Haben Sie eine Payback-Karte?', arabic: 'هل لديك بطاقة Payback؟' },
      { id: 7, german: 'Möchten Sie eine Tüte?', arabic: 'هل تريد كيسًا؟' },
      { id: 8, german: 'Brauchen Sie eine größere Tüte?', arabic: 'هل تحتاج إلى كيس أكبر؟' },
      { id: 9, german: 'Möchten Sie den Kassenbon?', arabic: 'هل تريد إيصال الشراء؟' },
      { id: 10, german: 'Möchten Sie den Bon ausgedruckt oder digital?', arabic: 'هل تريد الإيصال مطبوعًا أم رقميًا؟' }
    ]
  },
  {
    id: 'payment',
    title: 'الدفع',
    sentences: [
      { id: 11, german: 'Das macht 15,50 Euro.', arabic: 'الحساب 15.50 يورو.' },
      { id: 12, german: 'Sie können jetzt bezahlen.', arabic: 'يمكنك الدفع الآن.' },
      { id: 13, german: 'Bar oder mit Karte?', arabic: 'نقدًا أم بالبطاقة؟' },
      { id: 14, german: 'Möchten Sie mit Karte bezahlen?', arabic: 'هل تريد الدفع بالبطاقة؟' },
      { id: 15, german: 'Bitte stecken Sie Ihre Karte ein.', arabic: 'من فضلك أدخل البطاقة.' },
      { id: 16, german: 'Bitte halten Sie Ihre Karte an das Gerät.', arabic: 'من فضلك قرّب بطاقتك من الجهاز.' },
      { id: 17, german: 'Bitte geben Sie Ihre PIN ein.', arabic: 'من فضلك أدخل الرقم السري.' },
      { id: 18, german: 'Die Zahlung wurde akzeptiert.', arabic: 'تم قبول عملية الدفع.' },
      { id: 19, german: 'Die Zahlung wurde abgelehnt.', arabic: 'تم رفض عملية الدفع.' },
      { id: 20, german: 'Ihre Karte funktioniert leider nicht.', arabic: 'للأسف بطاقتك لا تعمل.' }
    ]
  },
  {
    id: 'cash-change',
    title: 'النقود والباقي',
    sentences: [
      { id: 21, german: 'Sie geben mir 20 Euro.', arabic: 'أعطيتني 20 يورو.' },
      { id: 22, german: 'Hier ist Ihr Wechselgeld.', arabic: 'هذا هو الباقي.' },
      { id: 23, german: 'Hier sind 4,50 Euro zurück.', arabic: 'إليك 4.50 يورو باقيًا.' },
      { id: 24, german: 'Haben Sie es passend?', arabic: 'هل لديك المبلغ بالضبط؟' },
      { id: 25, german: 'Haben Sie vielleicht Kleingeld?', arabic: 'هل لديك فكة؟' },
      { id: 26, german: 'Leider kann ich nicht wechseln.', arabic: 'للأسف لا أستطيع صرف النقود.' },
      { id: 27, german: 'Einen Moment, bitte.', arabic: 'لحظة من فضلك.' },
      { id: 28, german: 'Ich brauche etwas Kleingeld.', arabic: 'أحتاج إلى بعض الفكة.' }
    ]
  },
  {
    id: 'products-issues',
    title: 'المنتجات والمشاكل',
    sentences: [
      { id: 29, german: 'Der Preis stimmt nicht.', arabic: 'السعر غير صحيح.' },
      { id: 30, german: 'Ich überprüfe den Preis kurz.', arabic: 'سأتحقق من السعر سريعًا.' },
      { id: 31, german: 'Dieser Artikel ist im Angebot.', arabic: 'هذا المنتج عليه عرض.' },
      { id: 32, german: 'Dieser Artikel ist leider nicht mehr verfügbar.', arabic: 'للأسف هذا المنتج لم يعد متوفرًا.' },
      { id: 33, german: 'Der Barcode lässt sich nicht scannen.', arabic: 'لا يمكن مسح الباركود.' },
      { id: 34, german: 'Ich muss den Artikel manuell eingeben.', arabic: 'يجب أن أدخل المنتج يدويًا.' },
      { id: 35, german: 'Möchten Sie diesen Artikel zurückgeben?', arabic: 'هل تريد إرجاع هذا المنتج؟' },
      { id: 36, german: 'Dafür brauchen wir den Kassenbon.', arabic: 'نحتاج إلى إيصال الشراء لهذا الأمر.' }
    ]
  },
  {
    id: 'checkout-end',
    title: 'إنهاء التعامل',
    sentences: [
      { id: 37, german: "Das war's.", arabic: 'هذا كل شيء.' },
      { id: 38, german: 'Vielen Dank für Ihren Einkauf.', arabic: 'شكرًا جزيلًا على شرائك.' },
      { id: 39, german: 'Einen schönen Tag noch!', arabic: 'أتمنى لك يومًا سعيدًا!' },
      { id: 40, german: 'Auf Wiedersehen!', arabic: 'إلى اللقاء!' }
    ]
  },
  {
    id: 'extra-cashier-phrases',
    title: 'مواقف إضافية عند الكاشير',
    sentences: [
      { id: 41, german: 'Haben Sie einen Pfandbon?', arabic: 'هل لديك إيصال استرجاع الزجاجات/العبوات؟' },
      { id: 42, german: 'Das Pfand wird abgezogen.', arabic: 'سيتم خصم مبلغ التأمين (الـ Pfand).' },
      { id: 43, german: 'Bitte legen Sie alles aufs Band.', arabic: 'من فضلك ضع كل شيء على السير المتحرك.' },
      { id: 44, german: 'Bitte den Warentrenner dahinter legen.', arabic: 'من فضلك ضع الفاصل خلف أغراضك.' },
      { id: 45, german: 'Kontaktlos bezahlen geht auch.', arabic: 'الدفع اللاتلامسي متاح أيضًا.' },
      { id: 46, german: 'Unterschreiben Sie bitte hier.', arabic: 'من فضلك وقّع هنا.' },
      { id: 47, german: 'Der Schein ist leider beschädigt.', arabic: 'للأسف الورقة النقدية تالفة.' },
      { id: 48, german: 'Ich nehme nur Scheine bis 50 Euro.', arabic: 'أقبل الأوراق النقدية حتى 50 يورو فقط.' },
      { id: 49, german: 'Ist das Obst schon gewogen?', arabic: 'هل تم وزن الفاكهة بالفعل؟' },
      { id: 50, german: 'Bitte wiegen Sie das Gemüse zuerst.', arabic: 'من فضلك زن الخضروات أولًا.' },
      { id: 51, german: 'Dieser Artikel hat keinen Preis.', arabic: 'هذا المنتج ليس عليه سعر.' },
      { id: 52, german: 'Haben Sie den Umtauschbeleg dabei?', arabic: 'هل معك إيصال الاستبدال؟' },
      { id: 53, german: 'Umtausch ist nur mit Kassenbon möglich.', arabic: 'الاستبدال ممكن فقط مع إيصال الشراء.' },
      { id: 54, german: 'Die Kasse schließt gleich.', arabic: 'الكاشير سيغلق بعد قليل.' },
      { id: 55, german: 'Schönes Wochenende!', arabic: 'عطلة نهاية أسبوع سعيدة!' }
    ]
  }
];

export default function SentencesCashier() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalSentencesCount = cashierData.reduce(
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

  const normalizedSearch = searchTerm.trim().toLowerCase();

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
          margin-bottom: 16px;
          color: #22c55e;
          direction: rtl;
        }
        .search-box {
          display: block;
          width: 100%;
          max-width: 500px;
          margin: 0 auto 22px auto;
          padding: 10px 14px;
          border-radius: 12px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
          direction: rtl;
        }
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 32px auto 14px auto;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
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

      <h1 className="page-title">جمل الكاشير (An der Kasse)</h1>

      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      <input
        type="text"
        className="search-box"
        placeholder="ابحث بالألماني أو العربي..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {cashierData.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            !normalizedSearch ||
            item.german.toLowerCase().includes(normalizedSearch) ||
            item.arabic.includes(searchTerm.trim())
        );

        if (filteredSentences.length === 0) return null;

        return (
          <div key={category.id} style={{ width: '100%' }}>
            <h2 className="category-title">{category.title}</h2>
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