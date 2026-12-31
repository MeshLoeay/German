import React, { useState } from 'react';

// قسم 4: الرحلات والإجازات والمصايف (Ausflüge, Urlaub, Meer, Berge & Camping) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Wir machen einen Ausflug.', arabic: 'سنقوم برحلة قصيرة.' },
  { id: 2, german: 'Ich reise gern.', arabic: 'أحب السفر.' },
  { id: 3, german: 'Wir fahren ans Meer.', arabic: 'سنذهب إلى البحر.' },
  { id: 4, german: 'Ich brauche Urlaub.', arabic: 'أحتاج إجازة.' },
  { id: 5, german: 'Wohin fährst du im Sommer?', arabic: 'إلى أين تسافر في الصيف؟' },
  { id: 6, german: 'Ich fahre in die Berge.', arabic: 'سأذهب إلى الجبال.' },
  { id: 7, german: 'Wir übernachten in einer Pension.', arabic: 'سنبيت في نُزل صغير.' },
  { id: 8, german: 'Ich war noch nie in Deutschland.', arabic: 'لم أزر ألمانيا من قبل.' },
  { id: 9, german: 'Der Ausflug war schön.', arabic: 'كانت الرحلة جميلة.' },
  { id: 10, german: 'Wir fahren mit dem Zug.', arabic: 'نسافر بالقطار.' },
  { id: 11, german: 'Ich packe meinen Koffer.', arabic: 'أحزم حقيبتي.' },
  { id: 12, german: 'Ich brauche einen Rucksack.', arabic: 'أحتاج حقيبة ظهر.' },
  { id: 13, german: 'Wir bleiben eine Woche.', arabic: 'سنبقى أسبوعًا.' },
  { id: 14, german: 'Hast du die Tickets?', arabic: 'هل معك التذاكر؟' },
  { id: 15, german: 'Ich habe die Sonnencreme vergessen.', arabic: 'نسيت واقي الشمس.' },
  { id: 16, german: 'Das Wetter ist wunderschön.', arabic: 'الطقس رائع.' },
  { id: 17, german: 'Es regnet leider.', arabic: 'للأسف تمطر.' },
  { id: 18, german: 'Wir bleiben drei Nächte.', arabic: 'سنبقى ثلاث ليالٍ.' },
  { id: 19, german: 'Ich freue mich auf die Reise.', arabic: 'أنا متشوق للرحلة.' },
  { id: 20, german: 'Die Reise war anstrengend.', arabic: 'كانت الرحلة متعبة.' },
  { id: 21, german: 'Wir besuchen meine Verwandten.', arabic: 'سنزور أقاربي.' },
  { id: 22, german: 'Ich möchte im Hotel schlafen.', arabic: 'أريد النوم في فندق.' },
  { id: 23, german: 'Der Strand ist voll.', arabic: 'الشاطئ مزدحم.' },
  { id: 24, german: 'Ich schwimme gern im Meer.', arabic: 'أحب السباحة في البحر.' },
  { id: 25, german: 'Wir machen eine Wanderung.', arabic: 'سنقوم برحلة سير على الأقدام.' },
  { id: 26, german: 'Der Weg ist anstrengend.', arabic: 'الطريق مرهق.' },
  { id: 27, german: 'Ich habe keine Zeit für Urlaub.', arabic: 'ليس لدي وقت للإجازة.' },
  { id: 28, german: 'Wir fahren am Freitag los.', arabic: 'سننطلق يوم الجمعة.' },
  { id: 29, german: 'Ich brauche einen Reiseführer.', arabic: 'أحتاج مرشدًا سياحيًا.' },
  { id: 30, german: 'Die Fahrt war sehr lang.', arabic: 'كانت الرحلة طويلة جدًا.' },
  { id: 31, german: 'Ich habe viele Fotos gemacht.', arabic: 'التقطت صورًا كثيرة.' },
  { id: 32, german: 'Wir zelten am See.', arabic: 'سنقيم في خيمة عند البحيرة.' },
  { id: 33, german: 'Ich habe meinen Pass vergessen.', arabic: 'نسيت جواز سفري.' },
  { id: 34, german: 'Der Urlaub war zu kurz.', arabic: 'كانت الإجازة قصيرة جدًا.' },
  { id: 35, german: 'Ich fahre lieber ans Meer.', arabic: 'أفضل الذهاب إلى البحر.' },
  { id: 36, german: 'Wir planen die Reise zusammen.', arabic: 'نخطط للرحلة معًا.' },
  { id: 37, german: 'Ich brauche noch eine Landkarte.', arabic: 'أحتاج خريطة برية.' },
  { id: 38, german: 'Der See ist sehr ruhig.', arabic: 'البحيرة هادئة جدًا.' },
  { id: 39, german: 'Wir übernachten im Zelt.', arabic: 'نبيت في خيمة.' },
  { id: 40, german: 'Ich habe genug Zeit.', arabic: 'لدي وقت كافٍ.' },
  { id: 41, german: 'Die Kinder freuen sich auf den Strand.', arabic: 'الأطفال متشوقون للشاطئ.' },
  { id: 42, german: 'Wir essen unterwegs.', arabic: 'نأكل في الطريق.' },
  { id: 43, german: 'Ich brauche bequeme Schuhe.', arabic: 'أحتاج حذاءً مريحًا.' },
  { id: 44, german: 'Der Berg ist sehr hoch.', arabic: 'الجبل مرتفع جدًا.' },
  { id: 45, german: 'Wir bleiben bis Sonntag.', arabic: 'سنبقى حتى الأحد.' },
  { id: 46, german: 'Ich habe die Reise storniert.', arabic: 'ألغيت الرحلة.' },
  { id: 47, german: 'Der Ausblick war fantastisch.', arabic: 'كان المنظر رائعًا.' },
  { id: 48, german: 'Ich möchte im Sommer nach Wien.', arabic: 'أريد الذهاب إلى فيينا في الصيف.' },
  { id: 49, german: 'Wir fahren mit dem Auto.', arabic: 'نسافر بالسيارة.' },
  { id: 50, german: 'Die Reise hat viel Spaß gemacht.', arabic: 'كانت الرحلة ممتعة جدًا.' }
];

export default function SentencesTrips() {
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
      <h1 className="page-title">الرحلات والإجازات والمصايف (Ausflüge & Urlaub)</h1>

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