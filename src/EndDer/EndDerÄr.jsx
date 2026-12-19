import React, { useState } from 'react';

const aerWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Sekretär', arabic: 'السكرتير / الأمين', sentences: [{ german: 'Der Sekretär organisiert die Termine.', arabic: 'السكرتير ينظم المواعيد.' }, { german: 'Der Sekretär schreibt das Protokoll.', arabic: 'يكتب المحضر.' }, { german: 'Der Sekretär ist erreichbar.', arabic: 'متاح للتواصل.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Millionär', arabic: 'المليونير', sentences: [{ german: 'Der Millionär gründet Stiftungen.', arabic: 'المليونير يؤسس مؤسسات.' }, { german: 'Der Millionär reist viel.', arabic: 'يسافر كثيرًا.' }, { german: 'Der Bericht nennt Zahlen.', arabic: 'التقرير يذكر أرقامًا.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Milliardär', arabic: 'الملياردير', sentences: [{ german: 'Der Milliardär investiert in Forschung.', arabic: 'يستثمر في البحث.' }, { german: 'Der Name fällt oft.', arabic: 'الاسم يتكرر كثيرًا.' }, { german: 'Der Markt reagiert.', arabic: 'السوق يتفاعل.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Aktionär', arabic: 'المساهم', sentences: [{ german: 'Der Aktionär stimmt auf der Hauptversammlung.', arabic: 'يصوّت في الجمعية العمومية.' }, { german: 'Der Bericht liegt vor.', arabic: 'التقرير متاح.' }, { german: 'Der Kurs steigt leicht.', arabic: 'السعر يرتفع قليلًا.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Militär', arabic: 'العسكري', sentences: [{ german: 'Der Militär trägt Uniform.', arabic: 'العسكري يرتدي زيه.' }, { german: 'Der Einsatz ist geplant.', arabic: 'المهمة مخططة.' }, { german: 'Der Befehl ist klar.', arabic: 'الأمر واضح.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Kommissar', arabic: 'المفوض (للمقارنة بدون -är)', sentences: [{ german: 'Der Fall wird geprüft.', arabic: 'القضية قيد الفحص.' }, { german: 'Der Zeuge spricht.', arabic: 'الشاهد يتكلم.' }, { german: 'Der Bericht folgt.', arabic: 'التقرير لاحقًا.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Funktionär', arabic: 'المسؤول الحزبي أو الإداري', sentences: [{ german: 'Der Funktionär leitet den Verband.', arabic: 'يدير الاتحاد.' }, { german: 'Der Termin ist fest.', arabic: 'الموعد مؤكد.' }, { german: 'Der Brief ist raus.', arabic: 'الخطاب أُرسل.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Parlamentarier', arabic: 'البرلماني (للمقارنة)', sentences: [{ german: 'Der Antrag liegt vor.', arabic: 'الاقتراح متاح.' }, { german: 'Der Saal ist voll.', arabic: 'القاعة ممتلئة.' }, { german: 'Der Redner beginnt.', arabic: 'المتحدث يبدأ.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Kommanditär', arabic: 'الشريك الموصي', sentences: [{ german: 'Der Vertrag regelt Anteile.', arabic: 'العقد ينظم الحصص.' }, { german: 'Der Eintrag steht fest.', arabic: 'القيد مثبت.' }, { german: 'Der Bericht ist klar.', arabic: 'التقرير واضح.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (der -är) — الأشهر واليومي', german: 'der Reservär', arabic: 'الاحتياطي (نادر)', sentences: [{ german: 'Der Begriff ist selten.', arabic: 'المصطلح نادر.' }, { german: 'Der Kontext ist fachlich.', arabic: 'السياق تخصصي.' }, { german: 'Der Text erklärt mehr.', arabic: 'النص يوضح أكثر.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Missionär', arabic: 'المبشّر', sentences: [{ german: 'Der Missionär arbeitet im Ausland.', arabic: 'يعمل في الخارج.' }, { german: 'Der Bericht ist alt.', arabic: 'التقرير قديم.' }, { german: 'Der Brief liegt vor.', arabic: 'الرسالة متاحة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Veterinär', arabic: 'الطبيب البيطري', sentences: [{ german: 'Der Veterinär impft das Tier.', arabic: 'البيطري يطعّم الحيوان.' }, { german: 'Der Termin ist früh.', arabic: 'الموعد مبكر.' }, { german: 'Der Befund ist gut.', arabic: 'النتيجة جيدة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Sanitär', arabic: 'السباكة / الصحي', sentences: [{ german: 'Der Bereich umfasst Leitungen.', arabic: 'المجال يشمل التمديدات.' }, { german: 'Der Techniker kommt.', arabic: 'الفني قادم.' }, { german: 'Der Druck stimmt.', arabic: 'الضغط مضبوط.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Corsär', arabic: 'قرصان (نادر)', sentences: [{ german: 'Der Begriff ist historisch.', arabic: 'المصطلح تاريخي.' }, { german: 'Der Text erwähnt Schiffe.', arabic: 'النص يذكر سفنًا.' }, { german: 'Der Band ist alt.', arabic: 'المجلد قديم.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Solitär', arabic: 'المنفرد / حجر كريم منفرد', sentences: [{ german: 'Der Stein glänzt stark.', arabic: 'الحجر يلمع بقوة.' }, { german: 'Der Ring ist schlicht.', arabic: 'الخاتم بسيط.' }, { german: 'Der Preis ist hoch.', arabic: 'السعر مرتفع.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Kommentär', arabic: 'تعليق (نادر)', sentences: [{ german: 'Der Hinweis ist kurz.', arabic: 'الملاحظة قصيرة.' }, { german: 'Der Text hilft.', arabic: 'النص يساعد.' }, { german: 'Der Rand ist frei.', arabic: 'الهامش خالٍ.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Publizitär', arabic: 'مختص دعاية (نادر)', sentences: [{ german: 'Der Begriff taucht selten auf.', arabic: 'المصطلح نادر.' }, { german: 'Der Fokus liegt auf Medien.', arabic: 'التركيز على الإعلام.' }, { german: 'Der Entwurf steht.', arabic: 'المسودة جاهزة.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Benefiziär', arabic: 'المستفيد (نادر)', sentences: [{ german: 'Der Vertrag nennt Namen.', arabic: 'العقد يذكر الأسماء.' }, { german: 'Der Ablauf ist klar.', arabic: 'الإجراء واضح.' }, { german: 'Der Termin steht.', arabic: 'الموعد مؤكد.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Konzessionär', arabic: 'صاحب الامتياز', sentences: [{ german: 'Der Betrieb läuft lokal.', arabic: 'النشاط يعمل محليًا.' }, { german: 'Der Vertrag gilt lang.', arabic: 'العقد سارٍ لفترة.' }, { german: 'Der Prüfbericht liegt vor.', arabic: 'تقرير الفحص متاح.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (der -är) — ألقاب ومهن ومصطلحات', german: 'der Refraktär', arabic: 'المقاوم للحرارة (نادر)', sentences: [{ german: 'Der Stoff hält Hitze aus.', arabic: 'المادة تتحمل الحرارة.' }, { german: 'Der Ofen läuft stabil.', arabic: 'الفرن مستقر.' }, { german: 'Der Test ist fertig.', arabic: 'الاختبار انتهى.' }] }
];

const pureAerWordsData = aerWordsData.filter((item) =>
  item.german.toLowerCase().endsWith('är')
);

function buildAerSentences(item) {
  if (Array.isArray(item.sentences) && item.sentences.length > 0) {
    return item.sentences;
  }
  return [
    { german: `${item.german} ist wichtig.`, arabic: `${item.arabic} مهم.` }
  ];
}

export default function AerWordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderColoredAerWord = (germanStr) => {
    const parts = germanStr.split(' ');
    if (parts.length > 0 && parts[0].toLowerCase() === 'der') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('är') && noun.length > 2;
      const stem = hasEnding ? noun.slice(0, -2) : noun;
      const ending = hasEnding ? noun.slice(-2) : '';

      return (
        <span>
          <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasEnding && (
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
          )}
        </span>
      );
    }
    return <span style={{ color: '#ffffff' }}>{germanStr}</span>;
  };

  const renderColoredSentence = (sentenceStr) => {
    const words = sentenceStr.trim().split(/\s+/);
    return words.map((word, idx) => {
      const match = word.match(/^([.,!?؟،؛()"]*)(.+?)([.,!?؟،؛()"]*)$/);
      const prefix = match ? match[1] : '';
      const core = match ? match[2] : word;
      const suffixPunct = match ? match[3] : '';
      const space = idx < words.length - 1 ? ' ' : '';

      const lowerCore = core.toLowerCase();
      if (lowerCore === 'der') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#00bfff', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      if (lowerCore.endsWith('är') && core.length > 2) {
        const stem = core.slice(0, -2);
        const ending = core.slice(-2);
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }

      return (
        <React.Fragment key={idx}>
          <span style={{ color: '#ffffff' }}>{word}</span>
          {space}
        </React.Fragment>
      );
    });
  };

  const filteredData = pureAerWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let lastCategoryNum = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 900;
          margin-bottom: 15px;
          color: inherit;
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 30px;
          width: 100%;
        }
        .search-input {
          width: 90%;
          max-width: 90%;
          padding: 8px 12px;
          border-radius: 20px;
          border: 1px solid currentColor;
          background: transparent;
          color: inherit;
          font-size: 0.88rem;
          font-weight: 700;
          outline: none;
          box-sizing: border-box;
          direction: rtl;
        }
        .category-heading {
          text-align: center;
          font-size: 1.0rem;
          font-weight: 900;
          margin: 30px 0 15px 0;
          color: #00bfff;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 0 10px;
          box-sizing: border-box;
        }
        .category-badge {
          background-color: #ff3333;
          color: #ffffff;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          min-width: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: bold;
        }
        .cards-container {
          display: flex;
          flex-direction: column;
          gap: 28px;
          align-items: center;
          width: 100%;
        }
        .vocab-card {
          position: relative;
          width: 90%;
          max-width: 90%;
          border: 2px solid currentColor;
          border-radius: 30px 6px;
          padding: 18px 16px 14px 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: inherit;
          background: transparent;
          box-sizing: border-box;
          cursor: pointer;
          user-select: none;
          transition: border-color 0.2s ease;
          margin-bottom: 15px;
        }
        .vocab-card:hover {
          border-color: #00bfff;
        }
        .top-speaker-badge {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          pointer-events: none;
          font-size: 24px;
          line-height: 1;
        }
        .speaker-flip-left {
          display: inline-block;
          transform: none;
        }
        .vocab-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          margin-bottom: 6px;
        }
        .item-number {
          position: absolute;
          top: -10px;
          left: 20px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background-color: #ff3333;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.65rem;
          font-weight: bold;
          z-index: 2;
        }
        .arabic-word {
          font-size: 1.05rem;
          font-weight: 900;
          text-align: right;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .german-word {
          font-size: 1.0rem;
          font-weight: bold;
          direction: ltr;
          text-align: left;
          display: flex;
          align-items: center;
        }
        .sentences-box {
          width: 100%;
          margin-top: 16px;
          margin-bottom: 10px;
          padding-top: 12px;
          border-top: 1px dashed rgba(148, 163, 184, 0.45);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .sentence-row {
          position: relative;
          width: 100%;
          padding: 16px 16px 12px 16px;
          border-radius: 25px 8px;
          border: 1.5px solid rgba(148, 163, 184, 0.7);
          background: rgba(15, 23, 42, 0.65);
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
          box-sizing: border-box;
          cursor: pointer;
        }
        .sentence-speaker {
          position: absolute;
          top: -13px;
          left: 50%;
          transform: translateX(-50%);
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #1e293b;
          border: 1.5px solid rgba(148, 163, 184, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.78rem;
          line-height: 1;
          z-index: 2;
        }
        .sentence-arabic {
          direction: rtl;
          text-align: right;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
        }
        .sentence-german {
          direction: ltr;
          text-align: left;
          font-size: 0.96rem;
          font-weight: 800;
          line-height: 1.5;
          color: #ffffff;
          width: 100%;
        }
        .toggle-sentences-btn {
          position: absolute;
          bottom: -14px;
          left: 50%;
          transform: translateX(-50%);
          border: none;
          border-radius: 999px;
          padding: 5px 18px;
          font-size: 0.78rem;
          font-weight: 900;
          color: #ffffff;
          cursor: pointer;
          z-index: 3;
          white-space: nowrap;
          line-height: 1.25;
        }
        .toggle-sentences-btn.show-btn {
          background-color: #16a34a;
          border-radius: 30px 6px;
        }
        .toggle-sentences-btn.hide-btn {
          background-color: #ef4444;
        }
      `}</style>

      <h1 className="page-title">كلمات الأداة المذكرة (der -är)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث عن كلمة ألمانية أو عربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          const sentences = buildAerSentences(item);

          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-heading">
                  <span className="category-badge">{item.categoryNum}</span>
                  <span>{item.categoryTitle}</span>
                </div>
              )}
              <div
                className="vocab-card"
                onClick={() => speakGerman(item.german)}
              >
                <div className="item-number">{item.id}</div>

                <div className="top-speaker-badge">
                  <span className="speaker-flip-left">🔊</span>
                </div>

                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredAerWord(item.german)}</div>
                </div>

                {isOpen && (
                  <div
                    className="sentences-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {sentences.map((s, idx) => (
                      <div
                        key={idx}
                        className="sentence-row"
                        onClick={() => speakGerman(s.german)}
                      >
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">
                          {renderColoredSentence(s.german)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={(e) => toggleCardSentences(item.id, e)}
                  className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                >
                  {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                </button>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}