import React, { useState } from 'react';

// قسم 1: السفر والرحلات والحجز (Reisen, Flugtickets, Check-in & Hotel-Reservierung) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Ich möchte im Sommer nach Deutschland reisen.', arabic: 'أريد السفر إلى ألمانيا في الصيف.' },
  { id: 2, german: 'Ich plane eine Reise mit meiner Familie.', arabic: 'أخطط لرحلة مع عائلتي.' },
  { id: 3, german: 'Wir möchten zwei Wochen in Deutschland bleiben.', arabic: 'نريد البقاء في ألمانيا لمدة أسبوعين.' },
  { id: 4, german: 'Hast du schon eine Reise gebucht?', arabic: 'هل حجزت رحلة بالفعل؟' },
  { id: 5, german: 'Ich habe gestern ein Flugticket gekauft.', arabic: 'اشتريت تذكرة طيران أمس.' },
  { id: 6, german: 'Wann fliegt dein Flugzeug ab?', arabic: 'متى تقلع طائرتك؟' },
  { id: 7, german: 'Mein Flug geht morgen früh.', arabic: 'رحلتي غدًا في الصباح الباكر.' },
  { id: 8, german: 'Ich muss früh zum Flughafen fahren.', arabic: 'يجب أن أذهب إلى المطار مبكرًا.' },
  { id: 9, german: 'Der Flughafen liegt außerhalb der Stadt.', arabic: 'يقع المطار خارج المدينة.' },
  { id: 10, german: 'Wie lange dauert der Flug?', arabic: 'كم تستغرق الرحلة بالطائرة؟' },
  { id: 11, german: 'Der Flug dauert ungefähr vier Stunden.', arabic: 'تستغرق الرحلة حوالي أربع ساعات.' },
  { id: 12, german: 'Ich reise zum ersten Mal allein.', arabic: 'أسافر بمفردي لأول مرة.' },
  { id: 13, german: 'Ich bin ein bisschen aufgeregt.', arabic: 'أنا متحمس قليلًا.' },
  { id: 14, german: 'Hast du deinen Reisepass dabei?', arabic: 'هل جواز سفرك معك؟' },
  { id: 15, german: 'Ja, mein Reisepass ist in meiner Tasche.', arabic: 'نعم، جواز سفري في حقيبتي.' },
  { id: 16, german: 'Ich muss noch meinen Koffer packen.', arabic: 'ما زال عليّ تجهيز حقيبتي.' },
  { id: 17, german: 'Ich möchte einen Fensterplatz haben.', arabic: 'أريد مقعدًا بجانب النافذة.' },
  { id: 18, german: 'Ist dieser Platz noch frei?', arabic: 'هل هذا المقعد ما زال شاغرًا؟' },
  { id: 19, german: 'Ich sitze neben meiner Schwester.', arabic: 'أجلس بجانب أختي.' },
  { id: 20, german: 'Ich schaue aus dem Fenster.', arabic: 'أنظر من النافذة.' },
  { id: 21, german: 'Wo ist der Ausgang?', arabic: 'أين المخرج؟' },
  { id: 22, german: 'Das Hotel liegt direkt im Stadtzentrum.', arabic: 'يقع الفندق مباشرة في وسط المدينة.' },
  { id: 23, german: 'Ich habe ein Zimmer für zwei Personen reserviert.', arabic: 'حجزت غرفة لشخصين.' },
  { id: 24, german: 'Ich habe eine Reservierung auf meinen Namen.', arabic: 'لدي حجز باسمي.' },
  { id: 25, german: 'Hier ist mein Reisepass.', arabic: 'هذا جواز سفري.' },
  { id: 26, german: 'Wann kann ich mein Zimmer bekommen?', arabic: 'متى يمكنني استلام غرفتي؟' },
  { id: 27, german: 'Ihr Zimmer ist ab vierzehn Uhr verfügbar.', arabic: 'غرفتك متاحة ابتداءً من الساعة الثانية ظهرًا.' },
  { id: 28, german: 'Ist das Frühstück im Preis enthalten?', arabic: 'هل الإفطار مشمول في السعر؟' },
  { id: 29, german: 'Ja, das Frühstück ist inklusive.', arabic: 'نعم، الإفطار مشمول.' },
  { id: 30, german: 'Wo kann ich frühstücken?', arabic: 'أين يمكنني تناول الإفطار؟' },
  { id: 31, german: 'Das Restaurant befindet sich im Erdgeschoss.', arabic: 'يقع المطعم في الطابق الأرضي.' },
  { id: 32, german: 'Mein Zimmer hat einen schönen Balkon.', arabic: 'غرفتي تحتوي على شرفة جميلة.' },
  { id: 33, german: 'Das Zimmer ist sauber und gemütlich.', arabic: 'الغرفة نظيفة ومريحة.' },
  { id: 34, german: 'Gibt es WLAN im Hotel?', arabic: 'هل توجد خدمة واي فاي في الفندق؟' },
  { id: 35, german: 'Ist das WLAN im Zimmer kostenlos?', arabic: 'هل خدمة الواي فاي في الغرفة مجانية؟' },
  { id: 36, german: 'Ich möchte die Stadt besichtigen.', arabic: 'أريد زيارة معالم المدينة.' },
  { id: 37, german: 'Ich möchte ein paar Fotos machen.', arabic: 'أريد التقاط بعض الصور.' },
  { id: 38, german: 'Die Altstadt ist sehr schön.', arabic: 'المدينة القديمة جميلة جدًا.' },
  { id: 39, german: 'Wir gehen durch die kleinen Straßen.', arabic: 'نتجول عبر الشوارع الصغيرة.' },
  { id: 40, german: 'Ich möchte ein Souvenir kaufen.', arabic: 'أريد شراء تذكار.' },
  { id: 41, german: 'Ich brauche ein Einzelzimmer für drei Nächte.', arabic: 'أحتاج إلى غرفة فردية لثلاث ليالٍ.' },
  { id: 42, german: 'Wie viel kostet das Zimmer pro Nacht?', arabic: 'كم سعر الغرفة في الليلة الواحدة؟' },
  { id: 43, german: 'Das Zimmer kostet sechzig Euro pro Nacht.', arabic: 'سعر الغرفة ستون يورو في الليلة.' },
  { id: 44, german: 'Hier ist Ihr Zimmerschlüssel.', arabic: 'تفضل، هذا مفتاح غرفتك.' },
  { id: 45, german: 'Ihr Zimmer ist im ersten Stock, Nummer 12.', arabic: 'غرفتك في الطابق الأول، رقم 12.' },
  { id: 46, german: 'Gibt es im Hotel einen Aufzug?', arabic: 'هل يوجد مصعد في الفندق؟' },
  { id: 47, german: 'Ja, der Aufzug ist gleich links.', arabic: 'نعم، المصعد على اليسار مباشرة.' },
  { id: 48, german: 'Um wie viel Uhr gibt es Frühstück?', arabic: 'في أي ساعة يُقدّم الإفطار؟' },
  { id: 49, german: 'Das Frühstück gibt es von sieben bis zehn Uhr.', arabic: 'يُقدّم الإفطار من الساعة السابعة حتى العاشرة.' },
  { id: 50, german: 'Ich reise morgen früh ab.', arabic: 'سأغادر غدًا في الصباح الباكر.' }
];

export default function SentencesTravelBooking() {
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
      <h1 className="page-title">السفر والرحلات والحجز (Reisen & Buchung)</h1>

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