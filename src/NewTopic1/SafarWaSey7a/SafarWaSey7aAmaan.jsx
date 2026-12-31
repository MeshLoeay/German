import React, { useState } from 'react';

// قسم 9: الطوارئ والأمن والشرطة والإسعاف والسفارة (Notfälle, Polizei, Krankenwagen, Diebstahl & Botschaft) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Wo ist die Polizeiwache?', arabic: 'أين مركز الشرطة؟' },
  { id: 2, german: 'Rufen Sie einen Krankenwagen!', arabic: 'اتصلوا بالإسعاف!' },
  { id: 3, german: 'Mein Koffer steht noch in Kairo.', arabic: 'حقيبتي لا تزال في القاهرة.' },
  { id: 4, german: 'Ich habe meine Tasche verloren.', arabic: 'فقدت حقيبتي.' },
  { id: 5, german: 'Mein Pass wurde gestohlen.', arabic: 'سُرق جواز سفري.' },
  { id: 6, german: 'Ich möchte eine Anzeige machen.', arabic: 'أريد تقديم بلاغ.' },
  { id: 7, german: 'Wo ist das Krankenhaus?', arabic: 'أين المستشفى؟' },
  { id: 8, german: 'Ich bin bestohlen worden.', arabic: 'لقد سُرقت.' },
  { id: 9, german: 'Ich fühle mich nicht sicher.', arabic: 'لا أشعر بالأمان.' },
  { id: 10, german: 'Bitte helfen Sie mir!', arabic: 'من فضلكم ساعدوني!' },
  { id: 11, german: 'Ich habe die Orientierung verloren.', arabic: 'فقدت الاتجاه.' },
  { id: 12, german: 'Es ist schon dunkel.', arabic: 'قد أظلم الجو.' },
  { id: 13, german: 'Ich brauche ein Taxi zum Krankenhaus.', arabic: 'أحتاج تاكسيًا إلى المستشفى.' },
  { id: 14, german: 'Wo ist die nächste Polizeiwache?', arabic: 'أين أقرب مركز شرطة؟' },
  { id: 15, german: 'Ich habe Fieber.', arabic: 'لدي حمى.' },
  { id: 16, german: 'Ich brauche meine Medikamente.', arabic: 'أحتاج أدويتي.' },
  { id: 17, german: 'Mein Pass ist gestohlen worden.', arabic: 'جواز سفري سُرق.' },
  { id: 18, german: 'Ich brauche ein Telefon.', arabic: 'أحتاج هاتفًا.' },
  { id: 19, german: 'Der Strand ist gefährlich.', arabic: 'الشاطئ خطير.' },
  { id: 20, german: 'Schwimmen Sie nicht hier!', arabic: 'لا تسبحوا هنا!' },
  { id: 21, german: 'Der Weg ist zu steil.', arabic: 'الطريق شديد الانحدار.' },
  { id: 22, german: 'Ich habe mich verletzt.', arabic: 'لقد أصبت نفسي.' },
  { id: 23, german: 'Ich brauche ein Pflaster.', arabic: 'أحتاج لاصقًا طبيًا.' },
  { id: 24, german: 'Der Zeuge hat geholfen.', arabic: 'الشاهد ساعدني.' },
  { id: 25, german: 'Ich habe die Nummer des Hotels.', arabic: 'لدي رقم الفندق.' },
  { id: 26, german: 'Ich brauche die Botschaft.', arabic: 'أحتاج السفارة.' },
  { id: 27, german: 'Wo ist der Notausgang?', arabic: 'أين مخرج الطوارئ؟' },
  { id: 28, german: 'Ich habe Angst.', arabic: 'أنا خائف.' },
  { id: 29, german: 'Bitte rufen Sie die Feuerwehr!', arabic: 'من فضلكم اتصلوا بالمطافئ!' },
  { id: 30, german: 'Es gibt einen Notfall.', arabic: 'هناك حالة طارئة.' },
  { id: 31, german: 'Ich habe meine Dokumente verloren.', arabic: 'فقدت مستنداتي.' },
  { id: 32, german: 'Ich brauche eine Kopie des Passes.', arabic: 'أحتاج صورة من جواز السفر.' },
  { id: 33, german: 'Der Mann hat mich bedroht.', arabic: 'الرجل هددني.' },
  { id: 34, german: 'Ich habe den Unfall gesehen.', arabic: 'رأيت الحادث.' },
  { id: 35, german: 'Die Polizei war schnell da.', arabic: 'وصلت الشرطة بسرعة.' },
  { id: 36, german: 'Ich brauche einen Übersetzer.', arabic: 'أحتاج مترجمًا.' },
  { id: 37, german: 'Ich spreche nur ein wenig Deutsch.', arabic: 'أتحدث الألمانية قليلًا فقط.' },
  { id: 38, german: 'Können Sie einen Arzt rufen?', arabic: 'هل يمكنكم استدعاء طبيب؟' },
  { id: 39, german: 'Ich habe meine Brieftasche verloren.', arabic: 'فقدت محفظتي.' },
  { id: 40, german: 'Ich möchte eine schriftliche Bestätigung.', arabic: 'أريد تأكيدًا مكتوبًا.' },
  { id: 41, german: 'Wo ist der nächste Geldautomat?', arabic: 'أين أقرب صراف آلي؟' },
  { id: 42, german: 'Ich habe kein Geld mehr.', arabic: 'لم يتبقَّ معي مال.' },
  { id: 43, german: 'Ich brauche Hilfe bei der Übersetzung.', arabic: 'أحتاج مساعدة في الترجمة.' },
  { id: 44, german: 'Der Notruf ist die 112.', arabic: 'رقم الطوارئ هو 112.' },
  { id: 45, german: 'Ich bin allein hier.', arabic: 'أنا وحدي هنا.' },
  { id: 46, german: 'Ich brauche einen ruhigen Ort.', arabic: 'أحتاج مكانًا هادئًا.' },
  { id: 47, german: 'Die Reise war gefährlich.', arabic: 'كانت الرحلة خطيرة.' },
  { id: 48, german: 'Ich bin wieder zu Hause.', arabic: 'عدت إلى البيت.' },
  { id: 49, german: 'Ich bin Ihnen sehr dankbar.', arabic: 'أنا ممتن لكم جدًا.' },
  { id: 50, german: 'Alles ist gut gegangen.', arabic: 'كل شيء مر على خير.' }
];

export default function SentencesEmergencies() {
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
      <h1 className="page-title">الطوارئ والأمن والشرطة (Notfälle & Polizei)</h1>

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