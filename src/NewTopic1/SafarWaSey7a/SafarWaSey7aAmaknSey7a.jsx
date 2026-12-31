import React, { useState } from 'react';

// قسم 7: السياحة والمعالم والمتاحف والجولات (Sehenswürdigkeiten, Museen, Touren & Ausflüge) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Wo ist das Museum?', arabic: 'أين المتحف؟' },
  { id: 2, german: 'Wann öffnet die Ausstellung?', arabic: 'متى يفتح المعرض؟' },
  { id: 3, german: 'Ich möchte zwei Eintrittskarten.', arabic: 'أريد تذكرتي دخول.' },
  { id: 4, german: 'Gibt es eine Führung?', arabic: 'هل توجد جولة مرشدة؟' },
  { id: 5, german: 'Die Führung beginnt um zehn.', arabic: 'الجولة تبدأ في العاشرة.' },
  { id: 6, german: 'Darf ich hier fotografieren?', arabic: 'هل يجوز التصوير هنا؟' },
  { id: 7, german: 'Das Schloss ist sehr alt.', arabic: 'القصر قديم جدًا.' },
  { id: 8, german: 'Der Turm ist berühmt.', arabic: 'البرج شهير.' },
  { id: 9, german: 'Wir gehen auf den Turm.', arabic: 'سنصعد إلى البرج.' },
  { id: 10, german: 'Die Kirche ist wunderschön.', arabic: 'الكنيسة جميلة جدًا.' },
  { id: 11, german: 'Ich möchte den Dom besichtigen.', arabic: 'أريد زيارة الكاتدرائية.' },
  { id: 12, german: 'Der Eintritt ist frei.', arabic: 'الدخول مجاني.' },
  { id: 13, german: 'Das Denkmal steht im Park.', arabic: 'النصب التذكاري في الحديقة.' },
  { id: 14, german: 'Die Altstadt ist sehr schön.', arabic: 'البلدة القديمة جميلة جدًا.' },
  { id: 15, german: 'Ich brauche ein Ticket für das Museum.', arabic: 'أحتاج تذكرة للمتحف.' },
  { id: 16, german: 'Gibt es hier eine Touristeninformation?', arabic: 'هل يوجد مكتب معلومات سياحية هنا؟' },
  { id: 17, german: 'Was müssen wir sehen?', arabic: 'ما الذي يجب أن نراه؟' },
  { id: 18, german: 'Der Park ist sehr groß.', arabic: 'الحديقة كبيرة جدًا.' },
  { id: 19, german: 'Die Brücke ist bekannt.', arabic: 'الجسر مشهور.' },
  { id: 20, german: 'Wir machen eine Stadtrundfahrt.', arabic: 'سنقوم بجولة في المدينة.' },
  { id: 21, german: 'Der Fluss ist wunderschön.', arabic: 'النهر جميل جدًا.' },
  { id: 22, german: 'Ich habe das Museum besucht.', arabic: 'زرت المتحف.' },
  { id: 23, german: 'Die Ausstellung war interessant.', arabic: 'كان المعرض ممتعًا.' },
  { id: 24, german: 'Wo kann ich ein Souvenir kaufen?', arabic: 'أين يمكنني شراء تذكار؟' },
  { id: 25, german: 'Der Blick von hier ist fantastisch.', arabic: 'المنظر من هنا رائع.' },
  { id: 26, german: 'Das Museum ist heute geschlossen.', arabic: 'المتحف مغلق اليوم.' },
  { id: 27, german: 'Ich brauche ein Ticket für Studenten.', arabic: 'أحتاج تذكرة للطلبة.' },
  { id: 28, german: 'Der Dom ist sehr bekannt.', arabic: 'الكاتدرائية مشهورة جدًا.' },
  { id: 29, german: 'Wir warten auf den Bus.', arabic: 'ننتظر الحافلة.' },
  { id: 30, german: 'Die Straße ist sehr eng.', arabic: 'الشارع ضيق جدًا.' },
  { id: 31, german: 'Die Fotos sind sehr schön geworden.', arabic: 'الصور أصبحت جميلة جدًا.' },
  { id: 32, german: 'Der Turm ist über sechshundert Jahre alt.', arabic: 'البرج عمره أكثر من ستمائة سنة.' },
  { id: 33, german: 'Wir gehen zu Fuß durch die Altstadt.', arabic: 'نسير على الأقدام في البلدة القديمة.' },
  { id: 34, german: 'Das Konzert ist heute Abend.', arabic: 'الحفل الموسيقي هذا المساء.' },
  { id: 35, german: 'Ich brauche eine Eintrittskarte.', arabic: 'أحتاج تذكرة دخول.' },
  { id: 36, german: 'Der Zoo ist für Kinder ideal.', arabic: 'حديقة الحيوانات مثالية للأطفال.' },
  { id: 37, german: 'Die Führung dauert eine Stunde.', arabic: 'الجولة تستغرق ساعة.' },
  { id: 38, german: 'Ich interessiere mich für Geschichte.', arabic: 'أهتم بالتاريخ.' },
  { id: 39, german: 'Das Gebäude ist modern.', arabic: 'المبنى حديث.' },
  { id: 40, german: 'Der Markt ist am Samstag geöffnet.', arabic: 'السوق مفتوح يوم السبت.' },
  { id: 41, german: 'Wir besichtigen die Burg.', arabic: 'سنزور القلعة.' },
  { id: 42, german: 'Es gibt hier viele Touristen.', arabic: 'هناك سياح كثيرون هنا.' },
  { id: 43, german: 'Die Aussicht auf die Stadt ist schön.', arabic: 'المنظر على المدينة جميل.' },
  { id: 44, german: 'Ich möchte eine Postkarte kaufen.', arabic: 'أريد شراء بطاقة بريدية.' },
  { id: 45, german: 'Der Eingang ist auf der Rückseite.', arabic: 'المدخل من الخلف.' },
  { id: 46, german: 'Das Denkmal ist sehr berühmt.', arabic: 'النصب التذكاري شهير جدًا.' },
  { id: 47, german: 'Wir bleiben bis zum Abend.', arabic: 'سنبقى حتى المساء.' },
  { id: 48, german: 'Die Altstadt hat viele Cafés.', arabic: 'البلدة القديمة بها مقاهٍ كثيرة.' },
  { id: 49, german: 'Ich habe den Turm bestiegen.', arabic: 'صعدت البرج.' },
  { id: 50, german: 'Der Besuch hat sich gelohnt.', arabic: 'كانت الزيارة تستحق.' }
];

export default function SentencesSightseeing() {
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
    const articleColors = {
      der: '#00bfff',
      den: '#00bfff',
      dem: '#00bfff',
      das: '#22c55e',
      die: '#ec4899'
    };

    return germanStr.split(' ').map((word, idx) => {
      const clean = word.replace(/[.,!?؟،؛()–-→|"]/g, '').toLowerCase();
      if (articleColors[clean]) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: articleColors[clean], fontWeight: 'bold' }}>{word}</span>{' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{word} </React.Fragment>;
    });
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
      <h1 className="page-title">السياحة والمعالم والمتاحف (Sehenswürdigkeiten)</h1>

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