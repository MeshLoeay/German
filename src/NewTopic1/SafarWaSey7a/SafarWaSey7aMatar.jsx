import React, { useState } from 'react';

// قسم 2: المطار والرحلات الجوية (Am Flughafen & Flüge) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Wo ist der Check-in-Schalter?', arabic: 'أين مكتب تسجيل الوصول؟' },
  { id: 2, german: 'Ich habe nur Handgepäck.', arabic: 'لدي حقيبة يد فقط.' },
  { id: 3, german: 'Mein Flug geht um acht.', arabic: 'رحلتي في الثامنة.' },
  { id: 4, german: 'Wann ist der Abflug?', arabic: 'متى الإقلاع؟' },
  { id: 5, german: 'Der Flug hat Verspätung.', arabic: 'الرحلة متأخرة.' },
  { id: 6, german: 'Wo ist das Gate?', arabic: 'أين البوابة؟' },
  { id: 7, german: 'Ich möchte einchecken.', arabic: 'أريد تسجيل الوصول.' },
  { id: 8, german: 'Wie viel Gepäck darf ich mitnehmen?', arabic: 'كم وزن الأمتعة المسموح؟' },
  { id: 9, german: 'Mein Koffer ist zu schwer.', arabic: 'حقيبتي ثقيلة جدًا.' },
  { id: 10, german: 'Ich möchte einen Fensterplatz.', arabic: 'أريد مقعدًا عند النافذة.' },
  { id: 11, german: 'Ich sitze gern am Gang.', arabic: 'أحب الجلوس عند الممر.' },
  { id: 12, german: 'Wo ist die Sicherheitskontrolle?', arabic: 'أين نقطة التفتيش الأمني؟' },
  { id: 13, german: 'Bitte legen Sie die Flüssigkeiten heraus.', arabic: 'من فضلكم أخرجوا السوائل.' },
  { id: 14, german: 'Der Flug wurde annulliert.', arabic: 'تم إلغاء الرحلة.' },
  { id: 15, german: 'Ich muss umbuchen.', arabic: 'يجب أن أغيّر الحجز.' },
  { id: 16, german: 'Wo ist die Gepäckausgabe?', arabic: 'أين استلام الأمتعة؟' },
  { id: 17, german: 'Mein Koffer ist nicht angekommen.', arabic: 'حقيبتي لم تصل.' },
  { id: 18, german: 'Ich habe meinen Anschlussflug verpasst.', arabic: 'فوّت رحلة الربط.' },
  { id: 19, german: 'Wo ist der Shuttlebus?', arabic: 'أين الحافلة المكوكية؟' },
  { id: 20, german: 'Wie lange dauert der Flug?', arabic: 'كم تستغرق الرحلة؟' },
  { id: 21, german: 'Ich fliege nach Berlin.', arabic: 'أسافر إلى برلين.' },
  { id: 22, german: 'Der Pilot hat sich entschuldigt.', arabic: 'الطيار اعتذر.' },
  { id: 23, german: 'Kann ich mein Gepäck aufgeben?', arabic: 'هل يمكنني تسليم أمتعتي؟' },
  { id: 24, german: 'Die Passkontrolle ist dort.', arabic: 'مراقبة الجوازات هناك.' },
  { id: 25, german: 'Ich habe keinen Sitzplatz reserviert.', arabic: 'لم أحجز مقعدًا.' },
  { id: 26, german: 'Der Flug ist pünktlich.', arabic: 'الرحلة في موعدها.' },
  { id: 27, german: 'Wo bekomme ich die Bordkarte?', arabic: 'أين أحصل على بطاقة الصعود؟' },
  { id: 28, german: 'Ich habe drei Stunden gewartet.', arabic: 'انتظرت ثلاث ساعات.' },
  { id: 29, german: 'Der Flughafen ist sehr groß.', arabic: 'المطار كبير جدًا.' },
  { id: 30, german: 'Gibt es hier ein Café?', arabic: 'هل يوجد مقهى هنا؟' },
  { id: 31, german: 'Ich muss mein Ticket zeigen.', arabic: 'يجب أن أعرض تذكرتي.' },
  { id: 32, german: 'Der Koffer wiegt zwanzig Kilo.', arabic: 'الحقيبة تزن عشرين كيلو.' },
  { id: 33, german: 'Ich habe das Gate nicht gefunden.', arabic: 'لم أجد البوابة.' },
  { id: 34, german: 'Der Flug geht über Frankfurt.', arabic: 'الرحلة عبر فرانكفورت.' },
  { id: 35, german: 'Ich habe meinen Koffer aufgegeben.', arabic: 'سلمت حقيبتي.' },
  { id: 36, german: 'Das Boarding beginnt um sieben.', arabic: 'الصعود يبدأ في السابعة.' },
  { id: 37, german: 'Ich habe mich am Schalter gemeldet.', arabic: 'سجلت نفسي عند المكتب.' },
  { id: 38, german: 'Meine Tasche ist zu groß für Handgepäck.', arabic: 'حقيبتي أكبر من مسموح حقيبة اليد.' },
  { id: 39, german: 'Wir müssen noch eine Stunde warten.', arabic: 'يجب أن ننتظر ساعة أخرى.' },
  { id: 40, german: 'Der Bus fährt alle zehn Minuten.', arabic: 'الحافلة كل عشر دقائق.' },
  { id: 41, german: 'Ich habe die Bordkarte verloren.', arabic: 'أضعت بطاقة الصعود.' },
  { id: 42, german: 'Gibt es einen Direktflug?', arabic: 'هل توجد رحلة مباشرة؟' },
  { id: 43, german: 'Ich brauche einen Platz für mein Kind.', arabic: 'أحتاج مقعدًا لطفلي.' },
  { id: 44, german: 'Der Flug ist voll.', arabic: 'الرحلة ممتلئة.' },
  { id: 45, german: 'Ich fahre mit dem Taxi zum Hotel.', arabic: 'سأذهب بالتاكسي إلى الفندق.' },
  { id: 46, german: 'Wo kann ich Geld wechseln?', arabic: 'أين يمكنني صرف النقود؟' },
  { id: 47, german: 'Ich habe den Flug verpasst.', arabic: 'فوّت الرحلة.' },
  { id: 48, german: 'Vielen Dank, das war hilfreich.', arabic: 'شكرًا جزيلًا، كان ذلك مفيدًا.' },
  { id: 49, german: 'Ich habe meinen Sitzplatz bestätigt.', arabic: 'أكدت مقعدي.' },
  { id: 50, german: 'Der Flug hat eine Stunde Verspätung.', arabic: 'الرحلة متأخرة ساعة.' }
];

export default function SentencesAirport() {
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
      <h1 className="page-title">المطار والرحلات الجوية (Am Flughafen & Flüge)</h1>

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