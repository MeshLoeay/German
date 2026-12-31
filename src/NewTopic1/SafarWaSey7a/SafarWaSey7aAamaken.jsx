import React, { useState } from 'react';

// قسم 6: السؤال عن الاتجاهات والطرق والأماكن (Nach dem Weg fragen, Richtungen & Orte) - 50 جملة
const sentencesData = [
  { id: 1, german: 'Entschuldigung, wo ist der Bahnhof?', arabic: 'عفوًا، أين محطة القطار؟' },
  { id: 2, german: 'Wie komme ich zum Zentrum?', arabic: 'كيف أصل إلى المركز؟' },
  { id: 3, german: 'Ich kenne mich hier nicht aus.', arabic: 'لا أعرف الطريق هنا.' },
  { id: 4, german: 'Gehen Sie geradeaus.', arabic: 'امشوا مستقيمًا.' },
  { id: 5, german: 'Dann biegen Sie rechts ab.', arabic: 'ثم انعطفوا يمينًا.' },
  { id: 6, german: 'Es ist gleich um die Ecke.', arabic: 'إنه قريب جدًا عند الزاوية.' },
  { id: 7, german: 'Wie komme ich zum Bahnhof?', arabic: 'كيف أصل إلى المحطة؟' },
  { id: 8, german: 'Zu Fuß sind es zehn Minuten.', arabic: 'على الأقدام عشر دقائق.' },
  { id: 9, german: 'Ist es weit weg?', arabic: 'هل هو بعيد؟' },
  { id: 10, german: 'Gibt es hier eine Apotheke in der Nähe?', arabic: 'هل توجد صيدلية قريبة هنا؟' },
  { id: 11, german: 'Wo ist die nächste Haltestelle?', arabic: 'أين أقرب محطة؟' },
  { id: 12, german: 'Können Sie mir das auf der Karte zeigen?', arabic: 'هل يمكنكم أن تروني ذلك على الخريطة؟' },
  { id: 13, german: 'Ich suche die Goethestraße.', arabic: 'أبحث عن شارع جوته.' },
  { id: 14, german: 'Die Straße ist links.', arabic: 'الشارع على اليسار.' },
  { id: 15, german: 'Folgen Sie der Straße.', arabic: 'اتبعوا الشارع.' },
  { id: 16, german: 'Es ist hinter dem Supermarkt.', arabic: 'إنه خلف السوبرماركت.' },
  { id: 17, german: 'Neben der Kirche ist ein Park.', arabic: 'بجوار الكنيسة توجد حديقة.' },
  { id: 18, german: 'Wo kann ich parken?', arabic: 'أين يمكنني ركن السيارة؟' },
  { id: 19, german: 'Ist das der richtige Weg?', arabic: 'هل هذا الطريق الصحيح؟' },
  { id: 20, german: 'Ich glaube, ich bin falsch.', arabic: 'أظن أنني في الطريق الخطأ.' },
  { id: 21, german: 'Können Sie mich mitnehmen?', arabic: 'هل يمكنكم أن تأخذوني معكم؟' },
  { id: 22, german: 'Wie heißt diese Straße?', arabic: 'ما اسم هذا الشارع؟' },
  { id: 23, german: 'Ich brauche ein Taxi.', arabic: 'أحتاج تاكسيًا.' },
  { id: 24, german: 'Der Weg ist sehr kompliziert.', arabic: 'الطريق معقد جدًا.' },
  { id: 25, german: 'Ich fahre mit dem Fahrrad.', arabic: 'سأذهب بالدراجة.' },
  { id: 26, german: 'Die Brücke ist gesperrt.', arabic: 'الجسر مغلق.' },
  { id: 27, german: 'Gibt es eine Abkürzung?', arabic: 'هل يوجد طريق مختصر؟' },
  { id: 28, german: 'Ich muss zurückgehen.', arabic: 'يجب أن أعود.' },
  { id: 29, german: 'Wo ist der Eingang?', arabic: 'أين المدخل؟' },
  { id: 30, german: 'Der Ausgang ist auf der anderen Seite.', arabic: 'المخرج على الجهة الأخرى.' },
  { id: 31, german: 'Ich stehe vor dem Museum.', arabic: 'أنا أمام المتحف.' },
  { id: 32, german: 'Das ist fünf Minuten von hier.', arabic: 'هذا يبعد خمس دقائق من هنا.' },
  { id: 33, german: 'Bitte wiederholen Sie das.', arabic: 'من فضلكم أعيدوا ذلك.' },
  { id: 34, german: 'Ich verstehe die Karte nicht.', arabic: 'لا أفهم الخريطة.' },
  { id: 35, german: 'Wo ist die Toilette in der Nähe?', arabic: 'أين مرحاض قريب؟' },
  { id: 36, german: 'Gehen Sie über die Kreuzung.', arabic: 'اعبروا التقاطع.' },
  { id: 37, german: 'Es ist auf der linken Seite.', arabic: 'إنه على الجانب الأيسر.' },
  { id: 38, german: 'Ich suche einen Geldautomaten.', arabic: 'أبحث عن ماكينة صراف آلي.' },
  { id: 39, german: 'Der Bus fährt in die Stadt.', arabic: 'الحافلة تتجه إلى المدينة.' },
  { id: 40, german: 'Wie lange dauert es zu Fuß?', arabic: 'كم يستغرق على الأقدام؟' },
  { id: 41, german: 'Ich habe kein Internet.', arabic: 'لا يوجد لدي إنترنت.' },
  { id: 42, german: 'Die Karte ist falsch.', arabic: 'الخريطة خاطئة.' },
  { id: 43, german: 'Ich frage lieber einen Einheimischen.', arabic: 'أفضل أن أسأل شخصًا محليًا.' },
  { id: 44, german: 'Danke für die Auskunft.', arabic: 'شكرًا على المعلومة.' },
  { id: 45, german: 'Ich gehe zu Fuß.', arabic: 'سأذهب على الأقدام.' },
  { id: 46, german: 'Wo ist der Marktplatz?', arabic: 'أين ساحة السوق؟' },
  { id: 47, german: 'Die Apotheke ist gleich dort.', arabic: 'الصيدلية هناك مباشرة.' },
  { id: 48, german: 'Ich brauche einen Stadtplan.', arabic: 'أحتاج خريطة للمدينة.' },
  { id: 49, german: 'Es ist nicht weit von hier.', arabic: 'إنه ليس بعيدًا من هنا.' },
  { id: 50, german: 'Ich bin fremd hier.', arabic: 'أنا غريب هنا.' }
];

export default function SentencesDirections() {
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
      <h1 className="page-title">السؤال عن الاتجاهات والطرق (Nach dem Weg fragen)</h1>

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