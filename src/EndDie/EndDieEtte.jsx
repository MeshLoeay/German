import React, { useState } from 'react';

const etteWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -ette) — حياة يومية وضيافة', german: 'die Toilette', arabic: 'دورة المياه / المرحاض', sentences: [{ german: 'Die Toilette ist sauber.', arabic: 'دورة المياه نظيفة.' }, { german: 'Die Tür liegt links.', arabic: 'الباب على اليسار.' }, { german: 'Das Licht brennt.', arabic: 'النور مضاء.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -ette) — حياة يومية وضيافة', german: 'die Serviette', arabic: 'المنديل الورقي / الفوطة', sentences: [{ german: 'Die Serviette liegt bereit.', arabic: 'المنديل جاهز.' }, { german: 'Die Teller stehen.', arabic: 'الأطباق مرتبة.' }, { german: 'Das Essen beginnt.', arabic: 'الطعام يبدأ.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -ette) — حياة يومية وضيافة', german: 'die Kassette', arabic: 'الكاسيت / الشريط', sentences: [{ german: 'Die Kassette spielt leise.', arabic: 'الشريط يعزف بهدوء.' }, { german: 'Die Musik klingt alt.', arabic: 'الموسيقى تبدو قديمة.' }, { german: 'Das Gerät läuft.', arabic: 'الجهاز يعمل.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -ette) — حياة يومية وضيافة', german: 'die Zigarette', arabic: 'السيجارة', sentences: [{ german: 'Die Zigarette ist aus.', arabic: 'السيجارة مطفأة.' }, { german: 'Die Luft wird klar.', arabic: 'الهواء يصبح نقيًا.' }, { german: 'Das Fenster öffnet sich.', arabic: 'النافذة تُفتح.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -ette) — حياة يومية وضيافة', german: 'die Pinzette', arabic: 'الملقاط', sentences: [{ german: 'Die Pinzette greift fein.', arabic: 'الملقاط يمسك بدقة.' }, { german: 'Die Spitze ist spitz.', arabic: 'الرأس مدبب.' }, { german: 'Das Etui schließt.', arabic: 'العلبة تُغلق.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -ette) — حياة يومية وضيافة', german: 'die Manschette', arabic: 'إسورة الكم / الطوق', sentences: [{ german: 'Die Manschette sitzt gut.', arabic: 'الإسورة مضبوطة.' }, { german: 'Die Knöpfe glänzen.', arabic: 'الأزرار تلمع.' }, { german: 'Das Hemd passt.', arabic: 'القميص مناسب.' }] },

  { id: 7, categoryNum: 2, categoryTitle: 'نهاية (die -ette) — فن وموسيقى وعروض', german: 'die Operette', arabic: 'الأوبريت / مسرحية غنائية خفيفة', sentences: [{ german: 'Die Operette ist heiter.', arabic: 'الأوبريت مرح.' }, { german: 'Die Sänger glänzen.', arabic: 'المغنون يتألقون.' }, { german: 'Das Haus applaudiert.', arabic: 'القاعة تصفق.' }] },
  { id: 8, categoryNum: 2, categoryTitle: 'نهاية (die -ette) — فن وموسيقى وعروض', german: 'die Silhouette', arabic: 'الظل / الشكل الخارجي', sentences: [{ german: 'Die Silhouette wirkt klar.', arabic: 'الظل يبدو واضحًا.' }, { german: 'Die Sonne sinkt.', arabic: 'الشمس تغرب.' }, { german: 'Das Bild bleibt.', arabic: 'المشهد راسخ.' }] },
  { id: 9, categoryNum: 2, categoryTitle: 'نهاية (die -ette) — فن وموسيقى وعروض', german: 'die Marionette', arabic: 'الدمية المتحركة بالخيوط', sentences: [{ german: 'Die Marionette tanzt.', arabic: 'الدمية ترقص.' }, { german: 'Die Fäden halten.', arabic: 'الخيوط مشدودة.' }, { german: 'Das Stück läuft.', arabic: 'العرض مستمر.' }] },
  { id: 10, categoryNum: 2, categoryTitle: 'نهاية (die -ette) — فن وموسيقى وعروض', german: 'die Vignette', arabic: 'ملصق المرور / زخرفة صغيرة', sentences: [{ german: 'Die Vignette klebt fest.', arabic: 'الملصق ثابت.' }, { german: 'Die Scheibe ist sauber.', arabic: 'الزجاج نظيف.' }, { german: 'Das Auto fährt.', arabic: 'السيارة تنطلق.' }] },
  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -ette) — فن وموسيقى وعروض', german: 'die Pirouette', arabic: 'الدوران السريع على طرف القدم', sentences: [{ german: 'Die Pirouette gelingt.', arabic: 'الدورة ناجحة.' }, { german: 'Die Musik trägt.', arabic: 'الموسيقى تقود.' }, { german: 'Das Publikum staunt.', arabic: 'الجمهور منبهر.' }] },

  { id: 12, categoryNum: 3, categoryTitle: 'نهاية (die -ette) — أدوات ومصطلحات', german: 'die Tablette', arabic: 'القرص الدوائي', sentences: [{ german: 'Die Tablette wirkt bald.', arabic: 'القرص يبدأ مفعوله قريبًا.' }, { german: 'Die Packung liegt da.', arabic: 'العلبة هناك.' }, { german: 'Das Wasser hilft.', arabic: 'الماء يساعد.' }] },
  { id: 13, categoryNum: 3, categoryTitle: 'نهاية (die -ette) — أدوات ومصطلحات', german: 'die Palette', arabic: 'لوحة الألوان / منصة الشحن', sentences: [{ german: 'Die Palette ist bunt.', arabic: 'اللوحة مليئة بالألوان.' }, { german: 'Die Pinsel liegen bereit.', arabic: 'الفرش جاهزة.' }, { german: 'Das Bild entsteht.', arabic: 'اللوحة تكتمل.' }] },
  { id: 14, categoryNum: 3, categoryTitle: 'نهاية (die -ette) — أدوات ومصطلحات', german: 'die Diskette', arabic: 'القرص المرن', sentences: [{ german: 'Die Diskette ist alt.', arabic: 'القرص قديم.' }, { german: 'Die Daten bleiben.', arabic: 'البيانات محفوظة.' }, { german: 'Das Archiv wächst.', arabic: 'الأرشيف ينمو.' }] },
  { id: 15, categoryNum: 3, categoryTitle: 'نهاية (die -ette) — أدوات ومصطلحات', german: 'die Etikette', arabic: 'آداب السلوك / الإتيكيت', sentences: [{ german: 'Die Etikette hilft.', arabic: 'الإتيكيت يفيد.' }, { german: 'Die Gäste achten.', arabic: 'الضيوف يراعون ذلك.' }, { german: 'Das Treffen gelingt.', arabic: 'اللقاء ينجح.' }] },
  { id: 16, categoryNum: 3, categoryTitle: 'نهاية (die -ette) — أدوات ومصطلحات', german: 'die Korvette', arabic: 'طراد خفيف / سفينة حربية', sentences: [{ german: 'Die Korvette patrouilliert.', arabic: 'السفينة تقوم بدورية.' }, { german: 'Die Wellen steigen.', arabic: 'الأمواج ترتفع.' }, { german: 'Das Radar prüft.', arabic: 'الرادار يراقب.' }] },
  { id: 17, categoryNum: 3, categoryTitle: 'نهاية (die -ette) — أدوات ومصطلحات', german: 'die Rakette', arabic: 'الصاروخ (صيغة نادرة)', sentences: [{ german: 'Die Rakette startet.', arabic: 'الصاروخ ينطلق.' }, { german: 'Die Bahn stimmt.', arabic: 'المسار مضبوط.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 18, categoryNum: 3, categoryTitle: 'نهاية (die -ette) — أدوات ومصطلحات', german: 'die Kroketten', arabic: 'الكروكيت (جمع/مصطلح)', sentences: [{ german: 'Die Kroketten sind knusprig.', arabic: 'الكروكيت مقرمش.' }, { german: 'Die Schale ist heiß.', arabic: 'الطبق ساخن.' }, { german: 'Das Essen schmeckt.', arabic: 'الطعام لذيذ.' }] }
];

export default function DieEtteWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('ette') && noun.length > 4;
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
      if (lower.endsWith('ette') && core.length > 4) {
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

  const filteredData = etteWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -ette)</h1>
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