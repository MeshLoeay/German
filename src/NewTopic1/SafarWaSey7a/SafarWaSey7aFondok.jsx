import React, { useState } from 'react';

// قسم 3: في الفندق (Im Hotel - Zimmer, Check-in, Service & Check-out) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Ich habe ein Zimmer reserviert.', arabic: 'حجزت غرفة.' },
  { id: 2, german: 'Ich möchte die Rechnung begleichen.', arabic: 'أريد تسوية الفاتورة.' },
  { id: 3, german: 'Haben Sie ein Zimmer frei?', arabic: 'هل لديكم غرفة فارغة؟' },
  { id: 4, german: 'Ein Einzelzimmer, bitte.', arabic: 'غرفة فردية من فضلك.' },
  { id: 5, german: 'Ich brauche ein Doppelzimmer.', arabic: 'أحتاج غرفة مزدوجة.' },
  { id: 6, german: 'Wie viel kostet die Nacht?', arabic: 'كم سعر الليلة؟' },
  { id: 7, german: 'Ist das Frühstück inklusive?', arabic: 'هل الفطور مشمول؟' },
  { id: 8, german: 'Gibt es WLAN im Zimmer?', arabic: 'هل يوجد واي فاي في الغرفة؟' },
  { id: 9, german: 'Das Zimmer ist im dritten Stock.', arabic: 'الغرفة في الطابق الثالث.' },
  { id: 10, german: 'Ich brauche die Zimmerkarte.', arabic: 'أحتاج بطاقة الغرفة.' },
  { id: 11, german: 'Das Zimmer ist sehr sauber.', arabic: 'الغرفة نظيفة جدًا.' },
  { id: 12, german: 'Die Klimaanlage funktioniert nicht.', arabic: 'التكييف لا يعمل.' },
  { id: 13, german: 'Ich möchte ein ruhiges Zimmer.', arabic: 'أريد غرفة هادئة.' },
  { id: 14, german: 'Wo ist der Frühstücksraum?', arabic: 'أين غرفة الفطور؟' },
  { id: 15, german: 'Das Frühstück beginnt um sieben.', arabic: 'الفطور يبدأ في السابعة.' },
  { id: 16, german: 'Ich möchte auschecken.', arabic: 'أريد تسجيل المغادرة.' },
  { id: 17, german: 'Kann ich später auschecken?', arabic: 'هل يمكنني تأخير المغادرة؟' },
  { id: 18, german: 'Ich brauche eine Rechnung für die Firma.', arabic: 'أحتاج فاتورة للشركة.' },
  { id: 19, german: 'Das Bad ist sehr klein.', arabic: 'الحمام صغير جدًا.' },
  { id: 20, german: 'Ich brauche mehr Handtücher.', arabic: 'أحتاج مناشف أكثر.' },
  { id: 21, german: 'Der Aufzug ist außer Betrieb.', arabic: 'المصعد خارج الخدمة.' },
  { id: 22, german: 'Kann ich mein Gepäck hier lassen?', arabic: 'هل يمكنني ترك أمتعتي هنا؟' },
  { id: 23, german: 'Das Hotel liegt im Zentrum.', arabic: 'الفندق في المركز.' },
  { id: 24, german: 'Ich habe ein Zimmer mit Balkon.', arabic: 'لدي غرفة بشرفة.' },
  { id: 25, german: 'Der Schlüssel funktioniert nicht.', arabic: 'المفتاح لا يعمل.' },
  { id: 26, german: 'Ich möchte das Zimmer wechseln.', arabic: 'أريد تغيير الغرفة.' },
  { id: 27, german: 'Es ist zu laut auf der Straße.', arabic: 'الضجيج من الشارع عالٍ جدًا.' },
  { id: 28, german: 'Ich habe ein Problem mit der Dusche.', arabic: 'لدي مشكلة في الدش.' },
  { id: 29, german: 'Das Wasser ist nicht warm.', arabic: 'الماء ليس دافئًا.' },
  { id: 30, german: 'Ich brauche noch eine Decke.', arabic: 'أحتاج بطانية أخرى.' },
  { id: 31, german: 'Der Fernseher geht nicht an.', arabic: 'التلفاز لا يعمل.' },
  { id: 32, german: 'Ich habe die Karte verloren.', arabic: 'أضعت البطاقة.' },
  { id: 33, german: 'Gibt es einen Parkplatz?', arabic: 'هل يوجد موقف سيارات؟' },
  { id: 34, german: 'Das Parken kostet zehn Euro.', arabic: 'الموقف يكلف عشرة يوروهات.' },
  { id: 35, german: 'Ich bleibe drei Nächte.', arabic: 'سأبقى ثلاث ليالٍ.' },
  { id: 36, german: 'Können Sie mir ein Restaurant empfehlen?', arabic: 'هل يمكنكم أن تنصحوا لي بمطعم؟' },
  { id: 37, german: 'Ich brauche ein Taxi um sechs Uhr.', arabic: 'أحتاج تاكسيًا في السادسة.' },
  { id: 38, german: 'Das Zimmer ist schon bezahlt.', arabic: 'الغرفة مدفوعة بالفعل.' },
  { id: 39, german: 'Ich habe eine Beschwerde.', arabic: 'لدي شكوى.' },
  { id: 40, german: 'Der Lärm hat mich geweckt.', arabic: 'الضجيج أيقظني.' },
  { id: 41, german: 'Die Rezeption ist rund um die Uhr besetzt.', arabic: 'الاستقبال مفتوح على مدار الساعة.' },
  { id: 42, german: 'Ich möchte ein anderes Zimmer.', arabic: 'أريد غرفة أخرى.' },
  { id: 43, german: 'Das Bett ist zu hart.', arabic: 'السرير صلب جدًا.' },
  { id: 44, german: 'Ich brauche einen Wecker.', arabic: 'أحتاج منبهًا.' },
  { id: 45, german: 'Der Blick aus dem Fenster ist schön.', arabic: 'المنظر من النافذة جميل.' },
  { id: 46, german: 'Ich habe das Frühstück verpasst.', arabic: 'فوّت الفطور.' },
  { id: 47, german: 'Gibt es hier ein Fitnessstudio?', arabic: 'هل توجد صالة رياضية هنا؟' },
  { id: 48, german: 'Ich brauche eine Bestätigung für das Hotel.', arabic: 'أحتاج تأكيدًا للفندق.' },
  { id: 49, german: 'Das Hotel ist ausgebucht.', arabic: 'الفندق محجوز بالكامل.' },
  { id: 50, german: 'Ich komme gern wieder.', arabic: 'سأعود بسرور.' }
];

export default function SentencesHotel() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalSentencesCount = sentencesData.length;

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

  const filteredSentences = sentencesData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm)
  );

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
      <h1 className="page-title">في الفندق (Im Hotel)</h1>

      {/* عرض إجمالي عدد الجمل في بداية الصفحة */}
      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      {/* كروت القسم */}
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
}