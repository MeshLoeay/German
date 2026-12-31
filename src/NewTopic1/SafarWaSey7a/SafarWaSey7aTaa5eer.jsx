import React, { useState } from 'react';

// قسم 8: مشاكل السفر والشكاوى والتأخيرات والاسترداد (Reiseprobleme, Verspätungen, Beschwerden & Erstattung) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Der Zug hat eine Stunde Verspätung.', arabic: 'القطار متأخر ساعة.' },
  { id: 2, german: 'Der Flug wurde gestrichen.', arabic: 'ألغيت الرحلة.' },
  { id: 3, german: 'Ich habe den Anschluss verpasst.', arabic: 'فوّت رحلة الربط.' },
  { id: 4, german: 'Was kann ich jetzt tun?', arabic: 'ماذا يمكنني أن أفعل الآن؟' },
  { id: 5, german: 'Ich brauche eine Ersatzverbindung.', arabic: 'أحتاج ربطًا بديلًا.' },
  { id: 6, german: 'Wo ist der Kundenservice?', arabic: 'أين خدمة العملاء؟' },
  { id: 7, german: 'Ich möchte eine Entschädigung.', arabic: 'أريد تعويضًا.' },
  { id: 8, german: 'Das ist eine Unannehmlichkeit.', arabic: 'هذا إزعاج.' },
  { id: 9, german: 'Ich habe mein Gepäck verloren.', arabic: 'فقدت أمتعتي.' },
  { id: 10, german: 'Meine Tasche ist beschädigt.', arabic: 'حقيبتي تالفة.' },
  { id: 11, german: 'Ich muss umsteigen, aber der Zug fällt aus.', arabic: 'يجب أن أغير الوسيلة لكن القطار ملغى.' },
  { id: 12, german: 'Der Bus kommt nicht.', arabic: 'الحافلة لا تأتي.' },
  { id: 13, german: 'Ich warte schon lange.', arabic: 'أنتظر منذ وقت طويل.' },
  { id: 14, german: 'Gibt es eine Alternative?', arabic: 'هل يوجد بديل؟' },
  { id: 15, german: 'Der Fahrplan hat sich geändert.', arabic: 'تغيرت الجدولة.' },
  { id: 16, german: 'Ich habe das Hotel storniert.', arabic: 'ألغيت الفندق.' },
  { id: 17, german: 'Das Zimmer war nicht wie beschrieben.', arabic: 'الغرفة لم تكن كما وُصفت.' },
  { id: 18, german: 'Der Lärm war unerträglich.', arabic: 'الضجيج كان لا يُحتمل.' },
  { id: 19, german: 'Ich habe mich beschwert.', arabic: 'قدمت شكوى.' },
  { id: 20, german: 'Niemand hat sich gemeldet.', arabic: 'لم يتواصل أحد.' },
  { id: 21, german: 'Ich habe die Nummer verloren.', arabic: 'أضعت الرقم.' },
  { id: 22, german: 'Das Taxi kam zu spät.', arabic: 'جاء التاكسي متأخرًا.' },
  { id: 23, german: 'Ich habe den letzten Bus verpasst.', arabic: 'فوّت آخر حافلة.' },
  { id: 24, german: 'Ich muss hier übernachten.', arabic: 'يجب أن أبيت هنا.' },
  { id: 25, german: 'Gibt es ein Hotel in der Nähe?', arabic: 'هل يوجد فندق قريب؟' },
  { id: 26, german: 'Der Weg war gesperrt.', arabic: 'كان الطريق مغلقًا.' },
  { id: 27, german: 'Ich bin zu spät angekommen.', arabic: 'وصلت متأخرًا.' },
  { id: 28, german: 'Das Wetter ist zu schlecht.', arabic: 'الطقس سيئ جدًا.' },
  { id: 29, german: 'Wir müssen die Reise verschieben.', arabic: 'يجب أن نؤجل الرحلة.' },
  { id: 30, german: 'Ich habe den Termin verpasst.', arabic: 'فوّت الموعد.' },
  { id: 31, german: 'Das Ticket ist ungültig.', arabic: 'التذكرة غير صالحة.' },
  { id: 32, german: 'Ich habe das falsche Ticket gekauft.', arabic: 'اشتريت التذكرة الخطأ.' },
  { id: 33, german: 'Der Automat funktioniert nicht.', arabic: 'الماكينة لا تعمل.' },
  { id: 34, german: 'Ich habe kein Bargeld.', arabic: 'ليس لدي نقود.' },
  { id: 35, german: 'Der Schalter ist geschlossen.', arabic: 'المكتب مغلق.' },
  { id: 36, german: 'Ich brauche eine Bestätigung für die Verspätung.', arabic: 'أحتاج تأكيدًا للتأخير.' },
  { id: 37, german: 'Die Information war falsch.', arabic: 'المعلومة كانت خاطئة.' },
  { id: 38, german: 'Ich habe lange in der Schlange gestanden.', arabic: 'وقفت طويلًا في الطابور.' },
  { id: 39, german: 'Der Anschlusszug wartet nicht.', arabic: 'قطار الربط لا ينتظر.' },
  { id: 40, german: 'Ich muss mein Gepäck abholen.', arabic: 'يجب أن أستلم أمتعتي.' },
  { id: 41, german: 'Die Klimaanlage war kaputt.', arabic: 'كان التكييف معطلًا.' },
  { id: 42, german: 'Der Sitz war unbequem.', arabic: 'كان المقعد غير مريح.' },
  { id: 43, german: 'Ich brauche ein neues Zimmer.', arabic: 'أحتاج غرفة جديدة.' },
  { id: 44, german: 'Das Frühstück war nicht inklusive.', arabic: 'لم يكن الفطور مشمولًا.' },
  { id: 45, german: 'Ich warte noch auf die Erstattung.', arabic: 'ما زلت أنتظر الاسترداد.' },
  { id: 46, german: 'Ich möchte eine Rückerstattung.', arabic: 'أريد استرداد المبلغ.' },
  { id: 47, german: 'Die Reise war eine Enttäuschung.', arabic: 'كانت الرحلة مخيبة.' },
  { id: 48, german: 'Ich werde eine Beschwerde schreiben.', arabic: 'سأكتب شكوى.' },
  { id: 49, german: 'Ich brauche die Adresse der Firma.', arabic: 'أحتاج عنوان الشركة.' },
  { id: 50, german: 'Danke, dass Sie mir geholfen haben.', arabic: 'شكرًا لأنكم ساعدتموني.' }
];

export default function SentencesTravelProblems() {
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
      <h1 className="page-title">مشاكل السفر والشكاوى (Reiseprobleme)</h1>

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