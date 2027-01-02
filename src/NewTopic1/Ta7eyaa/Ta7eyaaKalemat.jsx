import React, { useState } from 'react';

// قسم 10: التحيات والتعارف والمعلومات الشخصية (Begrüßung, Kennenlernen, Herkunft, Beruf & Smalltalk) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Hallo!', arabic: 'مرحبًا!' },
  { id: 2, german: 'Guten Morgen!', arabic: 'صباح الخير!' },
  { id: 3, german: 'Guten Tag!', arabic: 'نهارك سعيد!' },
  { id: 4, german: 'Guten Abend!', arabic: 'مساء الخير!' },
  { id: 5, german: 'Gute Nacht!', arabic: 'تصبح على خير!' },
  { id: 6, german: 'Wie geht es dir?', arabic: 'كيف حالك؟' },
  { id: 7, german: 'Mir geht es gut.', arabic: 'أنا بخير.' },
  { id: 8, german: 'Danke, mir geht es gut.', arabic: 'شكرًا، أنا بخير.' },
  { id: 9, german: 'Und dir?', arabic: 'وأنت؟' },
  { id: 10, german: 'Wie heißt du?', arabic: 'ما اسمك؟' },
  { id: 11, german: 'Ich heiße Ahmed.', arabic: 'اسمي أحمد.' },
  { id: 12, german: 'Wie ist dein Name?', arabic: 'ما اسمك؟' },
  { id: 13, german: 'Freut mich, dich kennenzulernen.', arabic: 'سعيد بالتعرف عليك.' },
  { id: 14, german: 'Mein Name ist Ali.', arabic: 'اسمي علي.' },
  { id: 15, german: 'Woher kommst du?', arabic: 'من أين أنت؟' },
  { id: 16, german: 'Ich komme aus Ägypten.', arabic: 'أنا من مصر.' },
  { id: 17, german: 'Wo wohnst du?', arabic: 'أين تسكن؟' },
  { id: 18, german: 'Ich wohne in Kairo.', arabic: 'أسكن في القاهرة.' },
  { id: 19, german: 'Wie alt bist du?', arabic: 'كم عمرك؟' },
  { id: 20, german: 'Ich bin fünfundzwanzig Jahre alt.', arabic: 'عمري خمسة وعشرون عامًا.' },
  { id: 21, german: 'Was machst du beruflich?', arabic: 'ماذا تعمل؟' },
  { id: 22, german: 'Ich bin Student.', arabic: 'أنا طالب جامعي.' },
  { id: 23, german: 'Ich arbeite als Lehrer.', arabic: 'أعمل مدرسًا.' },
  { id: 24, german: 'Bist du verheiratet?', arabic: 'هل أنت متزوج؟' },
  { id: 25, german: 'Nein, ich bin ledig.', arabic: 'لا، أنا أعزب.' },
  { id: 26, german: 'Ja, ich bin verheiratet.', arabic: 'نعم، أنا متزوج.' },
  { id: 27, german: 'Hast du Kinder?', arabic: 'هل لديك أطفال؟' },
  { id: 28, german: 'Ich habe zwei Kinder.', arabic: 'لدي طفلان.' },
  { id: 29, german: 'Schön, dich zu sehen.', arabic: 'سعيد برؤيتك.' },
  { id: 30, german: 'Lange nicht gesehen!', arabic: 'لم أرك منذ وقت طويل!' },
  { id: 31, german: 'Wie war dein Tag?', arabic: 'كيف كان يومك؟' },
  { id: 32, german: 'Mein Tag war schön.', arabic: 'كان يومي جميلًا.' },
  { id: 33, german: 'Wo arbeitest du?', arabic: 'أين تعمل؟' },
  { id: 34, german: 'Ich arbeite in einer Firma.', arabic: 'أعمل في شركة.' },
  { id: 35, german: 'Was sind deine Hobbys?', arabic: 'ما هواياتك؟' },
  { id: 36, german: 'Ich lese gern Bücher.', arabic: 'أحب قراءة الكتب.' },
  { id: 37, german: 'Sprichst du Deutsch?', arabic: 'هل تتحدث الألمانية؟' },
  { id: 38, german: 'Ich lerne Deutsch.', arabic: 'أتعلم الألمانية.' },
  { id: 39, german: 'Ich spreche ein bisschen Deutsch.', arabic: 'أتحدث الألمانية قليلًا.' },
  { id: 40, german: 'Kannst du Englisch sprechen?', arabic: 'هل تستطيع التحدث بالإنجليزية؟' },
  { id: 41, german: 'Ich spreche Arabisch.', arabic: 'أتحدث العربية.' },
  { id: 42, german: 'Woher kennst du mich?', arabic: 'من أين تعرفني؟' },
  { id: 43, german: 'Wir haben uns schon einmal getroffen.', arabic: 'لقد التقينا من قبل.' },
  { id: 44, german: 'Darf ich mich vorstellen?', arabic: 'هل يمكنني تقديم نفسي؟' },
  { id: 45, german: 'Ich freue mich, hier zu sein.', arabic: 'أنا سعيد بوجودي هنا.' },
  { id: 46, german: 'Willkommen in Deutschland!', arabic: 'أهلًا بك في ألمانيا!' },
  { id: 47, german: 'Willkommen zurück!', arabic: 'أهلًا بعودتك!' },
  { id: 48, german: 'Schön, dass du da bist.', arabic: 'يسعدني أنك هنا.' },
  { id: 49, german: 'Wir sollten uns besser kennenlernen.', arabic: 'ينبغي أن نتعرف على بعضنا بشكل أفضل.' },
  { id: 50, german: 'Ich hoffe, wir bleiben in Kontakt.', arabic: 'أتمنى أن نبقى على تواصل.' }
];

export default function SentencesGreetingsIntro() {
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
      <h1 className="page-title">التحيات والتعارف والمعلومات الشخصية (Begrüßung & Kennenlernen)</h1>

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