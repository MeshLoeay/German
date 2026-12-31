import React, { useState } from 'react';

const bookingData = [
  {
    id: 'booking-cancellation',
    title: 'الحجز والتأكيد والإلغاء (Buchung & Stornierung)',
    sentences: [
      { id: 1, german: 'Ich möchte eine Reise buchen.', arabic: 'أريد حجز رحلة.' },
      { id: 2, german: 'Wie viel kostet die Fahrt?', arabic: 'كم تكلفة الرحلة؟' },
      { id: 3, german: 'Gibt es einen Rabatt für Kinder?', arabic: 'هل يوجد خصم للأطفال؟' },
      { id: 4, german: 'Ich buche online.', arabic: 'أحجز عبر الإنترنت.' },
      { id: 5, german: 'Die Buchung ist bestätigt.', arabic: 'الحجز مؤكد.' },
      { id: 6, german: 'Ich brauche eine Bestätigung per E-Mail.', arabic: 'أحتاج تأكيدًا بالبريد الإلكتروني.' },
      { id: 7, german: 'Kann ich die Buchung ändern?', arabic: 'هل يمكنني تغيير الحجز؟' },
      { id: 8, german: 'Die Stornierung kostet Geld.', arabic: 'الإلغاء يكلف مالًا.' },
      { id: 9, german: 'Ich möchte den Flug stornieren.', arabic: 'أريد إلغاء الرحلة.' },
      { id: 10, german: 'Der Preis ist pro Person.', arabic: 'السعر للشخص الواحد.' },
      { id: 11, german: 'Ist das der Endpreis?', arabic: 'هل هذا السعر النهائي؟' },
      { id: 12, german: 'Sind die Steuern inbegriffen?', arabic: 'هل الضرائب مشمولة؟' }
    ]
  },
  {
    id: 'payment-fares-insurance',
    title: 'الدفع والتعريفات والتأمين (Zahlung, Tarife & Versicherung)',
    sentences: [
      { id: 13, german: 'Ich zahle mit Kreditkarte.', arabic: 'سأدفع ببطاقة الائتمان.' },
      { id: 14, german: 'Ich brauche eine Rechnung.', arabic: 'أحتاج فاتورة.' },
      { id: 15, german: 'Die Preise ändern sich täglich.', arabic: 'الأسعار تتغير يوميًا.' },
      { id: 16, german: 'Ich habe den günstigsten Tarif gewählt.', arabic: 'اخترت أرخص تعريفة.' },
      { id: 17, german: 'Gibt es eine Familienkarte?', arabic: 'هل توجد تذكرة عائلية؟' },
      { id: 18, german: 'Ich reise mit drei Personen.', arabic: 'أسافر مع ثلاثة أشخاص.' },
      { id: 19, german: 'Der Rückflug ist billiger.', arabic: 'رحلة العودة أرخص.' },
      { id: 20, german: 'Ich möchte einen Hin- und Rückflug.', arabic: 'أريد رحلة ذهاب وعودة.' },
      { id: 21, german: 'Wann muss ich bezahlen?', arabic: 'متى يجب أن أدفع؟' },
      { id: 22, german: 'Ich habe schon bezahlt.', arabic: 'لقد دفعت بالفعل.' },
      { id: 23, german: 'Die Anzahlung ist dreißig Prozent.', arabic: 'الدفعة المقدمة ثلاثون بالمائة.' },
      { id: 24, german: 'Kann ich in Raten zahlen?', arabic: 'هل يمكنني الدفع بالتقسيط؟' },
      { id: 25, german: 'Ich brauche eine Versicherung für die Reise.', arabic: 'أحتاج تأمينًا للسفر.' },
      { id: 26, german: 'Die Versicherung kostet extra.', arabic: 'التأمين يكلف إضافيًا.' },
      { id: 27, german: 'Ich habe einen Gutschein für die Buchung.', arabic: 'لدي قسيمة للحجز.' },
      { id: 28, german: 'Der Gutschein gilt nur einmal.', arabic: 'القسيمة تُستخدم مرة واحدة فقط.' },
      { id: 29, german: 'Ich möchte den Termin verschieben.', arabic: 'أريد تأجيل الموعد.' },
      { id: 30, german: 'Ist noch Platz frei?', arabic: 'هل ما زال هناك مكان؟' },
      { id: 31, german: 'Ich buche zwei Plätze.', arabic: 'أحجز مقعدين.' },
      { id: 32, german: 'Die Buchungsnummer ist auf dem Ticket.', arabic: 'رقم الحجز على التذكرة.' },
      { id: 33, german: 'Ich habe keine Bestätigung bekommen.', arabic: 'لم أتلقَّ تأكيدًا.' }
    ]
  },
  {
    id: 'tickets-discounts-refunds',
    title: 'التذاكر والخصومات والاسترداد (Tickets, Rabatte & Rückerstattung)',
    sentences: [
      { id: 34, german: 'Der Preis ist gestiegen.', arabic: 'السعر ارتفع.' },
      { id: 35, german: 'Gibt es einen Frühbucherrabatt?', arabic: 'هل يوجد خصم الحجز المبكر؟' },
      { id: 36, german: 'Ich brauche Plätze nebeneinander.', arabic: 'أحتاج مقاعد متجاورة.' },
      { id: 37, german: 'Ich zahle lieber bar.', arabic: 'أفضل الدفع نقدًا.' },
      { id: 38, german: 'Wo ist der Ticketschalter?', arabic: 'أين مكتب التذاكر؟' },
      { id: 39, german: 'Der Schalter schließt um sechs.', arabic: 'المكتب يغلق في السادسة.' },
      { id: 40, german: 'Ich habe das Ticket ausgedruckt.', arabic: 'طبعت التذكرة.' },
      { id: 41, german: 'Kann ich das Ticket am Automaten kaufen?', arabic: 'هل يمكنني شراء التذكرة من الماكينة؟' },
      { id: 42, german: 'Ich habe die Gebühr nicht gesehen.', arabic: 'لم أرَ الرسوم.' },
      { id: 43, german: 'Ich habe die Buchung storniert.', arabic: 'ألغيت الحجز.' },
      { id: 44, german: 'Die Rückerstattung dauert eine Woche.', arabic: 'استرداد المبلغ يستغرق أسبوعًا.' },
      { id: 45, german: 'Ich brauche eine andere Verbindung.', arabic: 'أحتاج ربطًا آخر.' },
      { id: 46, german: 'Ist der Preis pro Nacht?', arabic: 'هل السعر لليلة؟' },
      { id: 47, german: 'Ich habe den Preis falsch verstanden.', arabic: 'فهمت السعر خطأً.' },
      { id: 48, german: 'Der Rabatt gilt nur heute.', arabic: 'الخصم ساري اليوم فقط.' },
      { id: 49, german: 'Ich buche lieber direkt beim Anbieter.', arabic: 'أفضل الحجز مباشرة من المزود.' },
      { id: 50, german: 'Vielen Dank für die Beratung.', arabic: 'شكرًا على الاستشارة.' }
    ]
  }
];

export default function SentencesBooking() {
  const [searchTerm, setSearchTerm] = useState('');

  const totalSentencesCount = bookingData.reduce(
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

      <h1 className="page-title">جمل الحجز والتذاكر (Buchung & Tickets)</h1>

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

      {bookingData.map((category) => {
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