import React, { useState } from 'react';

// قسم 5: السفر والطيران والفنادق والسياحة (Reisen, Flüge, Hotel-Service & Sightseeing) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Ich nehme nur das Nötigste mit.', arabic: 'سآخذ معي الأشياء الضرورية فقط.' },
  { id: 2, german: 'Mein Koffer ist schon sehr schwer.', arabic: 'حقيبتي ثقيلة جدًا بالفعل.' },
  { id: 3, german: 'Wo kann ich mein Gepäck abgeben?', arabic: 'أين يمكنني تسليم أمتعتي؟' },
  { id: 4, german: 'Der Check-in ist dort drüben.', arabic: 'تسجيل الوصول هناك في الجهة الأخرى.' },
  { id: 5, german: 'Mein Sitzplatz ist in der letzten Reihe.', arabic: 'مقعدي في الصف الأخير.' },
  { id: 6, german: 'Bitte zeigen Sie mir mein Gate.', arabic: 'من فضلك أرشدني إلى بوابة الصعود الخاصة بي.' },
  { id: 7, german: 'Das Flugzeug hat heute Verspätung.', arabic: 'الطائرة متأخرة اليوم.' },
  { id: 8, german: 'Wir müssen noch eine Stunde warten.', arabic: 'يجب أن ننتظر ساعة أخرى.' },
  { id: 9, german: 'Endlich können wir einsteigen.', arabic: 'أخيرًا يمكننا الصعود إلى الطائرة.' },
  { id: 10, german: 'Während des Fluges lese ich ein Buch.', arabic: 'أقرأ كتابًا أثناء الرحلة.' },
  { id: 11, german: 'Die Aussicht von oben ist wunderschön.', arabic: 'المنظر من الأعلى جميل جدًا.' },
  { id: 12, german: 'Wir sind sicher gelandet.', arabic: 'لقد هبطنا بسلام.' },
  { id: 13, german: 'Jetzt müssen wir unsere Koffer abholen.', arabic: 'الآن يجب أن نستلم حقائبنا.' },
  { id: 14, german: 'Leider funktioniert die Klimaanlage nicht.', arabic: 'للأسف، مكيف الهواء لا يعمل.' },
  { id: 15, german: 'Können Sie jemanden schicken?', arabic: 'هل يمكنكم إرسال شخص لإصلاحه؟' },
  { id: 16, german: 'Ich brauche noch ein zusätzliches Handtuch.', arabic: 'أحتاج إلى منشفة إضافية.' },
  { id: 17, german: 'Welche Sehenswürdigkeiten empfehlen Sie?', arabic: 'ما المعالم السياحية التي تنصحون بها؟' },
  { id: 18, german: 'Ich möchte das Stadtmuseum besuchen.', arabic: 'أريد زيارة متحف المدينة.' },
  { id: 19, german: 'Gibt es eine Stadtführung?', arabic: 'هل توجد جولة سياحية في المدينة؟' },
  { id: 20, german: 'Wann beginnt die Führung?', arabic: 'متى تبدأ الجولة؟' },
  { id: 21, german: 'Ich möchte meine Reise verlängern.', arabic: 'أريد تمديد رحلتي.' },
  { id: 22, german: 'Die Reise war schöner als erwartet.', arabic: 'كانت الرحلة أجمل مما توقعت.' },
  { id: 23, german: 'Ich möchte nächstes Jahr wiederkommen.', arabic: 'أريد العودة مرة أخرى في العام القادم.' },
  { id: 24, german: 'Nächstes Jahr möchte ich nach Deutschland reisen.', arabic: 'أريد السفر إلى ألمانيا في العام القادم.' },
  { id: 25, german: 'Wir planen, im Sommer Urlaub zu machen.', arabic: 'نخطط لقضاء العطلة في الصيف.' },
  { id: 26, german: 'Ich möchte mit meiner Familie ans Meer fahren.', arabic: 'أريد الذهاب إلى البحر مع عائلتي.' },
  { id: 27, german: 'Wir haben noch nicht entschieden, wohin wir reisen.', arabic: 'لم نقرر بعد إلى أين سنسافر.' },
  { id: 28, german: 'Vielleicht besuchen wir nächstes Jahr Italien.', arabic: 'ربما نزور إيطاليا العام القادم.' },
  { id: 29, german: 'Ich freue mich schon auf den Urlaub.', arabic: 'أنا متحمس بالفعل للعطلة.' },
  { id: 30, german: 'Vor der Reise muss ich meinen Koffer packen.', arabic: 'يجب أن أحزم حقيبتي قبل الرحلة.' },
  { id: 31, german: 'Ich werde die Flugtickets online buchen.', arabic: 'سأحجز تذاكر الطيران عبر الإنترنت.' },
  { id: 32, german: 'Bevor wir verreisen, vergleichen wir die Hotelpreise im Internet.', arabic: 'قبل أن نسافر، نقارن أسعار الفنادق على الإنترنت.' },
  { id: 33, german: 'Wir haben ein schönes Hotel mit Halbpension am Meer gebucht.', arabic: 'حجزنا فندقًا جميلًا يشمل الإفطار والعشاء عند البحر.' },
  { id: 34, german: 'Für die Einreise in dieses Land braucht man ein gültiges Visum.', arabic: 'للدخول إلى هذا البلد يحتاج المرء إلى تأشيرة سارية.' },
  { id: 35, german: 'Ich habe mein Visum rechtzeitig bei der Botschaft beantragt.', arabic: 'قدمت طلب تأشيرتي في الوقت المناسب لدى السفارة.' },
  { id: 36, german: 'Am Flughafen sollte man mindestens zwei Stunden vor Abflug sein.', arabic: 'يجب التواجد في المطار قبل الإقلاع بساعتين على الأقل.' },
  { id: 37, german: 'Man darf im Handgepäck keine großen Flaschen mit Flüssigkeiten mitnehmen.', arabic: 'لا يُسمح باصطحاب زجاجات سوائل كبيرة في حقيبة اليد.' },
  { id: 38, german: 'Nach der Sicherheitskontrolle warten wir am Gate auf das Boarding.', arabic: 'بعد التفتيش الأمني ننتظر عند البوابة للصعود إلى الطائرة.' },
  { id: 39, german: 'Bitte schnallen Sie sich während des Starts und der Landung an.', arabic: 'يرجى ربط حزام الأمان أثناء الإقلاع والهبوط.' },
  { id: 40, german: 'Die Flugbegleiterin serviert den Fluggästen Getränke und Snacks.', arabic: 'تقدم مضيفة الطيران المشروبات والوجبات الخفيفة للمسافرين.' },
  { id: 41, german: 'An der Rezeption im Hotel müssen wir ein Anmeldeformular ausfüllen.', arabic: 'في استقبال الفندق يجب أن نملأ استمارة تسجيل.' },
  { id: 42, german: 'Könnten Sie uns bitte morgen früh um sechs Uhr wecken?', arabic: 'هل يمكنك إيقاظنا غدًا في السادسة صباحًا من فضلك؟' },
  { id: 43, german: 'Wo können wir unser Gepäck bis zur Abreise abstellen?', arabic: 'أين يمكننا ترك أمتعتنا حتى موعد المغادرة؟' },
  { id: 44, german: 'Sie können Ihre Koffer kostenlos im Gepäckraum lassen.', arabic: 'يمكنكم ترك حقائبكم مجانًا في غرفة الأمتعة.' },
  { id: 45, german: 'Wir haben im Urlaub eine interessante Bootsfahrt auf dem Fluss gemacht.', arabic: 'قمنا في الإجازة برحلة قارب ممتعة في النهر.' },
  { id: 46, german: 'In der Touristeninformation bekommt man einen kostenlosen Stadtplan.', arabic: 'في مكتب الاستعلامات السياحية يحصل المرء على خريطة مجانية للمدينة.' },
  { id: 47, german: 'Von der alten Burg hat man einen tollen Blick über die ganze Stadt.', arabic: 'من القلعة القديمة يحظى المرء بإطلالة رائعة على المدينة كلها.' },
  { id: 48, german: 'Ich habe meinen Freunden schöne Postkarten aus dem Urlaub geschickt.', arabic: 'أرسلت لأصدقائي بطاقات بريدية جميلة من الإجازة.' },
  { id: 49, german: 'Am letzten Urlaubstag kaufen wir Geschenke für unsere Familie.', arabic: 'في آخر يوم من الإجازة نشتري هدايا لعائلتنا.' },
  { id: 50, german: 'Nach zwei Wochen Urlaub kehren wir erholt nach Hause zurück.', arabic: 'بعد أسبوعين من الإجازة نعود إلى المنزل مستريحين.' }
];

export default function SentencesTravelTourism() {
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
      <h1 className="page-title">السفر والطيران والفنادق والسياحة (Reisen & Tourismus)</h1>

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