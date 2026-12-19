import React, { useState } from 'react';

const elleWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -elle) — تنظيم وهندسة وبيانات', german: 'die Tabelle', arabic: 'الجدول', sentences: [{ german: 'Die Tabelle ist klar.', arabic: 'الجدول واضح.' }, { german: 'Die Spalten passen.', arabic: 'الأعمدة متناسقة.' }, { german: 'Das Ergebnis steht.', arabic: 'النتيجة جاهزة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -elle) — تنظيم وهندسة وبيانات', german: 'die Parallele', arabic: 'التوازي / النظير', sentences: [{ german: 'Die Parallele fällt auf.', arabic: 'التوازي واضح.' }, { german: 'Die Linien laufen.', arabic: 'الخطوط تمتد.' }, { german: 'Das Bild stimmt.', arabic: 'المشهد متطابق.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -elle) — تنظيم وهندسة وبيانات', german: 'die Zelle', arabic: 'الخلية / الحجرة', sentences: [{ german: 'Die Zelle ist klein.', arabic: 'الخلية صغيرة.' }, { german: 'Die Wand schützt.', arabic: 'الجدار يحمي.' }, { german: 'Das Licht brennt.', arabic: 'النور مضاء.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -elle) — تنظيم وهندسة وبيانات', german: 'die Quelle', arabic: 'المصدر / المنبع', sentences: [{ german: 'Die Quelle sprudelt.', arabic: 'المنبع يتدفق.' }, { german: 'Die Daten stimmen.', arabic: 'البيانات صحيحة.' }, { german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -elle) — تنظيم وهندسة وبيانات', german: 'die Welle', arabic: 'الموجة', sentences: [{ german: 'Die Welle rollt an.', arabic: 'الموجة تقترب.' }, { german: 'Die Gischt sprüht.', arabic: 'الزبد يتطاير.' }, { german: 'Das Ufer bleibt.', arabic: 'الشاطئ ثابت.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -elle) — تنظيم وهندسة وبيانات', german: 'die Stelle', arabic: 'المكان / الوظيفة', sentences: [{ german: 'Die Stelle ist frei.', arabic: 'الوظيفة شاغرة.' }, { german: 'Die Bewerbung läuft.', arabic: 'التقديم مستمر.' }, { german: 'Das Team wartet.', arabic: 'الفريق ينتظر.' }] },

  { id: 7, categoryNum: 2, categoryTitle: 'نهاية (die -elle) — عمارة ودين وثقافة', german: 'die Kapelle', arabic: 'المصلى / الكنيسة الصغيرة', sentences: [{ german: 'Die Kapelle ist ruhig.', arabic: 'المصلى هادئ.' }, { german: 'Die Glocken läuten.', arabic: 'الأجراس تقرع.' }, { german: 'Das Dorf lauscht.', arabic: 'القرية تنصت.' }] },
  { id: 8, categoryNum: 2, categoryTitle: 'نهاية (die -elle) — عمارة ودين وثقافة', german: 'die Fassade-elle', arabic: 'نموذج واجهة فرعي', sentences: [{ german: 'Die Linien sind fein.', arabic: 'الخطوط دقيقة.' }, { german: 'Die Bögen passen.', arabic: 'الأقواس متناسقة.' }, { german: 'Das Bauwerk steht.', arabic: 'البناء قائم.' }] },
  { id: 9, categoryNum: 2, categoryTitle: 'نهاية (die -elle) — عمارة ودين وثقافة', german: 'die Gazelle', arabic: 'الغزالة', sentences: [{ german: 'Die Gazelle läuft schnell.', arabic: 'الغزالة تعدو سريعًا.' }, { german: 'Die Steppe ist weit.', arabic: 'السهول واسعة.' }, { german: 'Das Gras raschelt.', arabic: 'العشب يتحرك.' }] },
  { id: 10, categoryNum: 2, categoryTitle: 'نهاية (die -elle) — عمارة ودين وثقافة', german: 'die Forelle', arabic: 'سمك التروتة', sentences: [{ german: 'Die Forelle schwimmt.', arabic: 'السمكة تسبح.' }, { german: 'Die Strömung zieht.', arabic: 'التيار يجرف.' }, { german: 'Das Wasser glänzt.', arabic: 'الماء يلمع.' }] },
  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -elle) — عمارة ودين وثقافة', german: 'die Libelle', arabic: 'اليعسوب', sentences: [{ german: 'Die Libelle fliegt.', arabic: 'اليعسوب يطير.' }, { german: 'Die Flügel glänzen.', arabic: 'الأجنحة تلمع.' }, { german: 'Das Schilf wiegt sich.', arabic: 'القصب يتمايل.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -elle) — عمارة ودين وثقافة', german: 'die Kamelle', arabic: 'حلوى الكرنفال', sentences: [{ german: 'Die Kinder rufen.', arabic: 'الأطفال ينادون.' }, { german: 'Die Wagen rollen.', arabic: 'العربات تمر.' }, { german: 'Das Fest lebt.', arabic: 'الاحتفال نابض.' }] },

  { id: 13, categoryNum: 3, categoryTitle: 'نهاية (die -elle) — تشريح وأدوات ومصطلحات', german: 'die Elle', arabic: 'الذراع / عظمة الزند', sentences: [{ german: 'Die Elle ist stabil.', arabic: 'العظمة ثابتة.' }, { german: 'Die Bewegung klappt.', arabic: 'الحركة سلسة.' }, { german: 'Das Gelenk ruht.', arabic: 'المفصل يرتاح.' }] },
  { id: 14, categoryNum: 3, categoryTitle: 'نهاية (die -elle) — تشريح وأدوات ومصطلحات', german: 'die Kelle', arabic: 'المغرفة / المالج', sentences: [{ german: 'Die Kelle liegt bereit.', arabic: 'المغرفة جاهزة.' }, { german: 'Die Suppe dampft.', arabic: 'الحساء يتصاعد بخاره.' }, { german: 'Das Essen startet.', arabic: 'الطعام يبدأ.' }] },
  { id: 15, categoryNum: 3, categoryTitle: 'نهاية (die -elle) — تشريح وأدوات ومصطلحات', german: 'die Schelle', arabic: 'الجرس الصغير / القيد', sentences: [{ german: 'Die Schelle klingelt.', arabic: 'الجرس يرن.' }, { german: 'Die Tür geht auf.', arabic: 'الباب يُفتح.' }, { german: 'Das Haus erwacht.', arabic: 'المنزل يستيقظ.' }] },
  { id: 16, categoryNum: 3, categoryTitle: 'نهاية (die -elle) — تشريح وأدوات ومصطلحات', german: 'die Delle', arabic: 'الانبعاج / الخدش الغائر', sentences: [{ german: 'Die Delle ist klein.', arabic: 'الانبعاج صغير.' }, { german: 'Die Tür glänzt.', arabic: 'الباب يلمع.' }, { german: 'Das Auto fährt.', arabic: 'السيارة تسير.' }] },
  { id: 17, categoryNum: 3, categoryTitle: 'نهاية (die -elle) — تشريح وأدوات ومصطلحات', german: 'die Querelle', arabic: 'النزاع / المشاحنة', sentences: [{ german: 'Die Worte enden.', arabic: 'الكلمات تتوقف.' }, { german: 'Die Ruhe kehrt ein.', arabic: 'الهدوء يعود.' }, { german: 'Das Gespräch bleibt.', arabic: 'الحوار مستمر.' }] },
  { id: 18, categoryNum: 3, categoryTitle: 'نهاية (die -elle) — تشريح وأدوات ومصطلحات', german: 'die Bagatelle', arabic: 'الأمر التافه / التفاهة', sentences: [{ german: 'Die Sache zählt kaum.', arabic: 'الأمر لا يذكر.' }, { german: 'Die Arbeit geht vor.', arabic: 'العمل أولًا.' }, { german: 'Das Team lacht.', arabic: 'الفريق يضحك.' }] }
];

export default function DieElleWordsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({});

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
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

  const renderColoredDieWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts[0]?.toLowerCase() === 'die') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('elle') && noun.length > 4;
      const stem = hasEnding ? noun.slice(0, -4) : noun;
      const ending = hasEnding ? noun.slice(-4) : '';
      return (
        <span>
          <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{stem}</span>
          {hasEnding && <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>}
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
      const lower = core.toLowerCase();

      if (lower === 'die') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      if (lower.endsWith('elle') && core.length > 4) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -4)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-4)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = elleWordsData.filter(
    (item) =>
      item.german.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      item.categoryTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  let lastCategoryNum = null;

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { text-align: center; font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 30px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .category-heading { text-align: center; font-size: 1.0rem; font-weight: 900; margin: 30px 0 15px 0; color: #f472b6; display: flex; justify-content: center; align-items: center; gap: 8px; width: 100%; padding: 0 10px; box-sizing: border-box; }
        .category-badge { background-color: #ff3333; color: #ffffff; border-radius: 50%; width: 22px; height: 22px; min-width: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; justify-content: center; align-items: center; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 15px; }
        .vocab-card:hover { border-color: #f472b6; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); font-size: 24px; line-height: 1; z-index: 2; pointer-events: none; }
        .vocab-main-row { display: flex; justify-content: space-between; align-items: center; width: 100%; margin-bottom: 6px; gap: 10px; }
        .item-number { position: absolute; top: -10px; left: 20px; width: 22px; height: 22px; border-radius: 50%; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; z-index: 2; }
        .arabic-word { font-size: 1.05rem; font-weight: 900; text-align: right; }
        .german-word { font-size: 1.0rem; font-weight: bold; direction: ltr; text-align: left; white-space: nowrap; }
        .sentences-box { width: 100%; margin-top: 16px; margin-bottom: 10px; padding-top: 12px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 20px; }
        .sentence-row { position: relative; width: 100%; padding: 16px 16px 12px 16px; border-radius: 25px 8px; border: 1.5px solid rgba(148, 163, 184, 0.7); background: rgba(15, 23, 42, 0.65); display: flex; flex-direction: column; align-items: stretch; gap: 6px; box-sizing: border-box; cursor: pointer; }
        .sentence-speaker { position: absolute; top: -13px; left: 50%; transform: translateX(-50%); width: 26px; height: 26px; border-radius: 50%; background: #1e293b; border: 1.5px solid rgba(148, 163, 184, 0.85); display: flex; align-items: center; justify-content: center; font-size: 0.78rem; line-height: 1; z-index: 2; }
        .sentence-arabic { direction: rtl; text-align: right; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .sentence-german { direction: ltr; text-align: left; font-size: 0.96rem; font-weight: 800; line-height: 1.5; color: #ffffff; width: 100%; }
        .toggle-sentences-btn { position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%); border: none; border-radius: 999px; padding: 5px 18px; font-size: 0.78rem; font-weight: 900; color: #ffffff; cursor: pointer; z-index: 3; white-space: nowrap; line-height: 1.25; }
        .toggle-sentences-btn.show-btn { background-color: #16a34a; border-radius: 30px 6px; }
        .toggle-sentences-btn.hide-btn { background-color: #ef4444; }
      `}</style>

      <h1 className="page-title">كلمات الأداة المؤنثة (die -elle)</h1>
      <div className="search-container">
        <input type="text" placeholder="ابحث عن كلمة ألمانية أو عربية..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const showHeading = item.categoryNum !== lastCategoryNum;
          lastCategoryNum = item.categoryNum;
          const isOpen = !!openCards[item.id];
          return (
            <React.Fragment key={item.id}>
              {showHeading && (
                <div className="category-heading">
                  <span className="category-badge">{item.categoryNum}</span>
                  <span>{item.categoryTitle}</span>
                </div>
              )}
              <div className="vocab-card" onClick={() => speakGerman(item.german)}>
                <div className="item-number">{item.id}</div>
                <div className="top-speaker-badge">🔊</div>
                <div className="vocab-main-row">
                  <div className="arabic-word">{item.arabic}</div>
                  <div className="german-word">{renderColoredDieWord(item.german)}</div>
                </div>
                {isOpen && (
                  <div className="sentences-box" onClick={(e) => e.stopPropagation()}>
                    {item.sentences.map((s, idx) => (
                      <div key={idx} className="sentence-row" onClick={() => speakGerman(s.german)}>
                        <div className="sentence-speaker">🔊</div>
                        <div className="sentence-arabic">{s.arabic}</div>
                        <div className="sentence-german">{renderColoredSentence(s.german)}</div>
                      </div>
                    ))}
                  </div>
                )}
                <button type="button" onClick={(e) => toggleCardSentences(item.id, e)} className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}>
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