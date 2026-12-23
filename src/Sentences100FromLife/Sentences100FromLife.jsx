import React, { useState } from 'react';

const categoriesData = [
  {
    id: 'greetings-farewells',
    title: 'التحيات والوداع',
    sentences: [
      { german: "Guten Morgen", arabic: "صباح الخير" },
      { german: "Guten Tag", arabic: "نهارك سعيد / مساء الخير" },
      { german: "Guten Abend", arabic: "مساء الخير" },
      { german: "Gute Nacht", arabic: "تصبح على خير / ليلة سعيدة" },
      { german: "Willkommen", arabic: "أهلًا وسهلًا" },
      { german: "Schönen Tag noch", arabic: "أتمنى لك يومًا سعيدًا" },
      { german: "Bis später", arabic: "أراك لاحقًا" },
      { german: "Bis morgen", arabic: "أراك غدًا" },
      { german: "Bis bald", arabic: "أراك قريبًا" },
      { german: "Auf Wiedersehen", arabic: "وداعًا" }
    ]
  },
  {
    id: 'introductions',
    title: 'التعارف والبيانات الشخصية',
    sentences: [
      { german: "Wie heißt du?", arabic: "ما اسمك؟" },
      { german: "Ich heiße ...", arabic: "اسمي ..." },
      { german: "Ich heiße Ahmed", arabic: "اسمي أحمد" },
      { german: "Freut mich", arabic: "سعدت بلقائك" },
      { german: "Woher kommst du?", arabic: "من أين أنت؟" },
      { german: "Ich komme aus Ägypten", arabic: "أنا من مصر" },
      { german: "Wo wohnst du?", arabic: "أين تعيش؟" },
      { german: "Ich wohne in Kairo", arabic: "أعيش في القاهرة" },
      { german: "Wie alt bist du?", arabic: "كم عمرك؟" },
      { german: "Ich bin 20 Jahre alt", arabic: "عمري 20 سنة" },
      { german: "Bist du verheiratet?", arabic: "هل أنت متزوج؟" },
      { german: "Ich bin verheiratet", arabic: "أنا متزوج" },
      { german: "Ich bin ledig", arabic: "أنا أعزب" },
      { german: "Hast du Kinder?", arabic: "هل لديك أطفال؟" },
      { german: "Was arbeitest du?", arabic: "ماذا تعمل؟" },
      { german: "Ich bin Lehrer", arabic: "أنا مدرس" },
      { german: "Ich bin Student", arabic: "أنا طالب" },
      { german: "Ich arbeite in einer Firma", arabic: "أعمل في شركة" },
      { german: "Was ist dein Hobby?", arabic: "ما هوايتك؟" },
      { german: "Ich mag Fußball", arabic: "أحب كرة القدم" }
    ]
  },
  {
    id: 'thanks-apologies',
    title: 'الشكر والاعتذار واللباقة',
    sentences: [
      { german: "Vielen Dank", arabic: "شكرًا جزيلًا لك" },
      { german: "Gern geschehen", arabic: "على الرحب والسعة" },
      { german: "Bitte", arabic: "من فضلك / عفوًا" },
      { german: "Bitte setzen Sie sich", arabic: "تفضل بالجلوس" },
      { german: "Entschuldigung", arabic: "عفوًا / عذرًا" },
      { german: "Es tut mir leid", arabic: "أنا آسف" },
      { german: "Kein Problem", arabic: "لا مشكلة" },
      { german: "Macht nichts", arabic: "لا تهتم" },
      { german: "Alles gut", arabic: "لا بأس / كل شيء بخير" },
      { german: "Es ist egal", arabic: "لا يهم" }
    ]
  },
  {
    id: 'feelings-states',
    title: 'الحال والمشاعر والآراء',
    sentences: [
      { german: "Wie geht es dir?", arabic: "كيف حالك؟" },
      { german: "Mir geht es gut, danke", arabic: "أنا بخير، شكرًا" },
      { german: "Wie war dein Tag?", arabic: "كيف كان يومك؟" },
      { german: "Ich bin heute glücklich", arabic: "أنا سعيد اليوم" },
      { german: "Ich bin sehr glücklich", arabic: "أنا سعيد جدًا" },
      { german: "Ich bin sehr traurig", arabic: "أنا حزين جدًا" },
      { german: "Ich bin müde", arabic: "أنا متعب" },
      { german: "Ich habe Hunger", arabic: "أنا جائع" },
      { german: "Ich habe Durst", arabic: "أنا عطشان" },
      { german: "Ich bin beschäftigt", arabic: "أنا مشغول" },
      { german: "Ich habe jetzt Zeit", arabic: "أنا متفرغ الآن" },
      { german: "Das gefällt mir", arabic: "يعجبني هذا" },
      { german: "Das gefällt mir nicht", arabic: "لا يعجبني هذا" },
      { german: "Ich mag das", arabic: "أحب ذلك" },
      { german: "Ich mag das nicht", arabic: "لا أحب ذلك" },
      { german: "Das ist toll", arabic: "هذا رائع" },
      { german: "Das ist eine gute Idee", arabic: "إنها فكرة جيدة" },
      { german: "Das ist zu teuer", arabic: "إنه غالٍ جدًا" }
    ]
  },
  {
    id: 'agreement-knowledge',
    title: 'الموافقة والرفض والمعرفة',
    sentences: [
      { german: "Natürlich", arabic: "بالطبع" },
      { german: "Das stimmt", arabic: "هذا صحيح" },
      { german: "Das ist falsch", arabic: "هذا خطأ" },
      { german: "Ich stimme dir zu", arabic: "أتفق معك" },
      { german: "Ich stimme nicht zu", arabic: "لا أتفق" },
      { german: "Ich glaube schon", arabic: "أعتقد ذلك" },
      { german: "Ich glaube nicht", arabic: "لا أعتقد ذلك" },
      { german: "Ich weiß", arabic: "أنا أعرف" },
      { german: "Ich weiß nicht", arabic: "أنا لا أعرف" },
      { german: "Bist du sicher?", arabic: "هل أنت متأكد؟" },
      { german: "Ich verstehe nicht", arabic: "أنا لا أفهم" },
      { german: "Verstehst du?", arabic: "هل تفهم؟" },
      { german: "Was meinst du?", arabic: "ماذا تقصد؟" }
    ]
  },
  {
    id: 'help-requests',
    title: 'المساعدة والتواصل والتسوق',
    sentences: [
      { german: "Kannst du mir helfen?", arabic: "هل يمكنك مساعدتي؟" },
      { german: "Ich brauche Hilfe", arabic: "أحتاج إلى مساعدة" },
      { german: "Hilf mir", arabic: "ساعدني" },
      { german: "Sprich bitte langsam", arabic: "تكلّم ببطء من فضلك" },
      { german: "Kannst du das wiederholen?", arabic: "هل يمكنك تكرار ذلك؟" },
      { german: "Wo ist die Toilette?", arabic: "أين الحمام؟" },
      { german: "Wie viel kostet das?", arabic: "بكم هذا؟" },
      { german: "Ich möchte das kaufen", arabic: "أريد شراء هذا" },
      { german: "Kannst du mir einen Rabatt geben?", arabic: "هل يمكنك عمل خصم؟" },
      { german: "Ruf mich an", arabic: "اتصل بي" },
      { german: "Ich rufe dich an", arabic: "سأتصل بك" }
    ]
  },
  {
    id: 'time-movement',
    title: 'الوقت والحركة والأوامر اليومية',
    sentences: [
      { german: "Wie spät ist es?", arabic: "كم الساعة الآن؟" },
      { german: "Es ist fünf Uhr", arabic: "الساعة الخامسة" },
      { german: "Ich komme zu spät", arabic: "لقد تأخرت" },
      { german: "Warte eine Minute", arabic: "انتظر دقيقة" },
      { german: "Lass dir Zeit", arabic: "خذ وقتك" },
      { german: "Beeil dich bitte", arabic: "أسرع من فضلك" },
      { german: "Gehen wir", arabic: "هيا بنا / لنذهب" },
      { german: "Lass uns gehen", arabic: "هيا بنا" },
      { german: "Ich muss gehen", arabic: "يجب أن أذهب" },
      { german: "Ich komme zurück", arabic: "سأعود" },
      { german: "Komm her", arabic: "تعال هنا" },
      { german: "Geh dorthin", arabic: "اذهب إلى هناك" },
      { german: "Setz dich", arabic: "اجلس" },
      { german: "Setz dich bitte", arabic: "اجلس من فضلك" },
      { german: "Steh auf", arabic: "قف" },
      { german: "Steh bitte auf", arabic: "قف من فضلك" },
      { german: "Öffne die Tür", arabic: "افتح الباب" },
      { german: "Schließ das Fenster", arabic: "أغلق النافذة" },
      { german: "Mach das Licht an", arabic: "شغّل النور / الضوء" },
      { german: "Mach das Licht aus", arabic: "أطفئ النور / الضوء" },
      { german: "Mach weiter", arabic: "استمر" }
    ]
  },
  {
    id: 'encouragement-care',
    title: 'التشجيع والتهاني والاهتمام',
    sentences: [
      { german: "Ich liebe dich", arabic: "أنا أحبك" },
      { german: "Ich vermisse dich", arabic: "أفتقدك" },
      { german: "Pass auf dich auf", arabic: "اعتنِ بنفسك" },
      { german: "Sei vorsichtig", arabic: "كن حذرًا" },
      { german: "Mach dir keine Sorgen", arabic: "لا تقلق" },
      { german: "Keine Sorge", arabic: "لا تقلق" },
      { german: "Ich schaffe das", arabic: "أستطيع فعل ذلك" },
      { german: "Du schaffst das", arabic: "يمكنك فعل ذلك" },
      { german: "Gut gemacht", arabic: "أحسنت" },
      { german: "Viel Glück", arabic: "حظًا سعيدًا" },
      { german: "Herzlichen Glückwunsch", arabic: "مبروك / تهانينا" },
      { german: "Alles Gute zum Geburtstag", arabic: "عيد ميلاد سعيد" },
      { german: "Gott segne dich", arabic: "بارك الله فيك" }
    ]
  },
  {
    id: 'weather',
    title: 'الطقس',
    sentences: [
      { german: "Das Wetter ist schön", arabic: "الطقس جميل" },
      { german: "Es ist heute heiß", arabic: "الجو حار اليوم" },
      { german: "Es ist sehr heiß", arabic: "الجو حار جدًا" },
      { german: "Es ist heute kalt", arabic: "الجو بارد اليوم" },
      { german: "Es ist sehr kalt", arabic: "الجو بارد جدًا" },
      { german: "Es regnet", arabic: "إنها تمطر" }
    ]
  }
];

export default function TopSentencesCombined() {
  const [searchTerm, setSearchTerm] = useState('');

  // ترقيم تسلسلي موحد بدون تكرار
  let runningId = 0;
  const numberedCategories = categoriesData.map((cat) => ({
    ...cat,
    sentences: cat.sentences.map((s) => ({
      ...s,
      id: ++runningId
    }))
  }));

  const totalSentencesCount = runningId;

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
        .search-wrapper {
          width: 100%;
          max-width: 500px;
          margin: 0 auto 20px auto;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .search-input {
          width: 100%;
          padding: 10px 14px;
          border-radius: 14px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 1rem;
          box-sizing: border-box;
          outline: none;
          direction: rtl;
        }
        .search-input:focus {
          border-color: #00bfff;
        }
        .category-title {
          text-align: right;
          font-size: 1.25rem;
          font-weight: bold;
          margin: 35px 0 15px 0;
          color: #22c55e;
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          direction: rtl;
          scroll-margin-top: 20px;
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

      <h1 className="page-title">أهم الجمل والعبارات الألمانية المرتبة</h1>

      <div className="total-count-badge">
        إجمالي عدد الجمل المتاحة: <span>{totalSentencesCount}</span> جملة
      </div>

      <div className="search-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="ابحث بالعربية أو الألمانية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {numberedCategories.map((category) => {
        const filteredSentences = category.sentences.filter(
          (item) =>
            item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.arabic.includes(searchTerm)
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