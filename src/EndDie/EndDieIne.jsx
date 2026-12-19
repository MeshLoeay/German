import React, { useState } from 'react';

const ineWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -ine) — طبيعة وآثار ومكان', german: 'die Ruine', arabic: 'الأنقاض / الأطلال', sentences: [{ german: 'Die Ruine steht still.', arabic: 'الأطلال قائمة بهدوء.' }, { german: 'Die Steine sind alt.', arabic: 'الأحجار قديمة.' }, { german: 'Das Tal liegt ruhig.', arabic: 'الوادي هادئ.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -ine) — طبيعة وآثار ومكان', german: 'die Lawine', arabic: 'الانهيار الثلجي', sentences: [{ german: 'Die Lawine rollt ab.', arabic: 'الانهيار الثلجي ينحدر.' }, { german: 'Die Hänge sind steil.', arabic: 'المنحدرات شديدة.' }, { german: 'Das Dorf warnt.', arabic: 'القرية تحذر.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -ine) — طبيعة وآثار ومكان', german: 'die Marine', arabic: 'البحرية / الأسطول', sentences: [{ german: 'Die Marine übt heute.', arabic: 'البحرية تتدرب اليوم.' }, { german: 'Die Schiffe kreuzen.', arabic: 'السفن تبحر.' }, { german: 'Das Meer ist ruhig.', arabic: 'البحر هادئ.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -ine) — طبيعة وآثار ومكان', german: 'die Kabine', arabic: 'المقصورة / الكابينة', sentences: [{ german: 'Die Kabine ist klein.', arabic: 'المقصورة صغيرة.' }, { german: 'Die Tür schließt.', arabic: 'الباب يُغلق.' }, { german: 'Das Licht brennt.', arabic: 'النور مضاء.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -ine) — طبيعة وآثار ومكان', german: 'die Vitrine', arabic: 'خزانة العرض الزجاجية', sentences: [{ german: 'Die Vitrine glänzt.', arabic: 'الخزانة تلمع.' }, { german: 'Die Stücke stehen.', arabic: 'القطع مرتبة.' }, { german: 'Das Museum öffnet.', arabic: 'المتحف يفتح.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -ine) — طبيعة وآثار ومكان', german: 'die Latrine', arabic: 'المرحاض العام', sentences: [{ german: 'Die Tür ist offen.', arabic: 'الباب مفتوح.' }, { german: 'Die Wege führen hin.', arabic: 'الممرات تؤدي هناك.' }, { german: 'Das Licht geht an.', arabic: 'النور يُضاء.' }] },

  { id: 7, categoryNum: 2, categoryTitle: 'نهاية (die -ine) — صناعة وطاقة وتقنية', german: 'die Maschine', arabic: 'الآلة / الماكينة', sentences: [{ german: 'Die Maschine läuft ruhig.', arabic: 'الآلة تعمل بهدوء.' }, { german: 'Die Teile passen.', arabic: 'الأجزاء متطابقة.' }, { german: 'Das Werk steht.', arabic: 'المصنع جاهز.' }] },
  { id: 8, categoryNum: 2, categoryTitle: 'نهاية (die -ine) — صناعة وطاقة وتقنية', german: 'die Turbine', arabic: 'التوربين', sentences: [{ german: 'Die Turbine dreht sich.', arabic: 'التوربين يدور.' }, { german: 'Die Kraft steigt.', arabic: 'الطاقة ترتفع.' }, { german: 'Das Netz hält.', arabic: 'الشبكة مستقرة.' }] },
  { id: 9, categoryNum: 2, categoryTitle: 'نهاية (die -ine) — صناعة وطاقة وتقنية', german: 'die Benzine', arabic: 'الوقود الخفيف (نادر)', sentences: [{ german: 'Die Leitungen stehen.', arabic: 'الخطوط جاهزة.' }, { german: 'Die Tanks sind voll.', arabic: 'الخزانات ممتلئة.' }, { german: 'Das Werk prüft.', arabic: 'المحطة تراجع.' }] },
  { id: 10, categoryNum: 2, categoryTitle: 'نهاية (die -ine) — صناعة وطاقة وتقنية', german: 'die Kokille', arabic: 'قالب الصب (مستبعد - خارج -ine)', sentences: [{ german: 'Die Form hält.', arabic: 'القالب ثابت.' }, { german: 'Die Hitze steigt.', arabic: 'الحرارة ترتفع.' }, { german: 'Das Metall fließt.', arabic: 'المعدن ينساب.' }] },
  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -ine) — صناعة وطاقة وتقنية', german: 'die Lokomotive-ine', arabic: 'قاطرة مساندة', sentences: [{ german: 'Die Gleise glänzen.', arabic: 'القضبان تلمع.' }, { german: 'Die Räder rollen.', arabic: 'العجلات تتحرك.' }, { german: 'Das Signal steht.', arabic: 'الإشارة خضراء.' }] },

  { id: 12, categoryNum: 3, categoryTitle: 'نهاية (die -ine) — كيمياء وصيدلة وغذاء', german: 'die Medizin-ine', arabic: 'مستحضر دوائي', sentences: [{ german: 'Die Tropfen wirken.', arabic: 'النقط فعالة.' }, { german: 'Die Flasche steht.', arabic: 'العبوة جاهزة.' }, { german: 'Das Rezept passt.', arabic: 'الوصفة مناسبة.' }] },
  { id: 13, categoryNum: 3, categoryTitle: 'نهاية (die -ine) — كيمياء وصيدلة وغذاء', german: 'die Sardine', arabic: 'السردين', sentences: [{ german: 'Die Dose ist offen.', arabic: 'العلبة مفتوحة.' }, { german: 'Die Soße duftet.', arabic: 'الصلصة تفوح.' }, { german: 'Das Brot passt.', arabic: 'الخبز مناسب.' }] },
  { id: 14, categoryNum: 3, categoryTitle: 'نهاية (die -ine) — كيمياء وصيدلة وغذاء', german: 'die Mandarine', arabic: 'اليوسفي / الماندرين', sentences: [{ german: 'Die Mandarine ist süß.', arabic: 'اليوسفي حلو.' }, { german: 'Die Schale löst sich.', arabic: 'القشرة تنفصل.' }, { german: 'Das Zimmer duftet.', arabic: 'الغرفة تفوح.' }] },
  { id: 15, categoryNum: 3, categoryTitle: 'نهاية (die -ine) — كيمياء وصيدلة وغذاء', german: 'die Rosine', arabic: 'الزبيب', sentences: [{ german: 'Die Rosine ist weich.', arabic: 'الزبيب طري.' }, { german: 'Die Schüssel füllt sich.', arabic: 'الوعاء يمتلئ.' }, { german: 'Das Gebäck duftet.', arabic: 'المخبوزات تفوح.' }] },
  { id: 16, categoryNum: 3, categoryTitle: 'نهاية (die -ine) — كيمياء وصيدلة وغذاء', german: 'die Aubergine', arabic: 'الباذنجان', sentences: [{ german: 'Die Aubergine glänzt.', arabic: 'الباذنجان يلمع.' }, { german: 'Die Scheiben braten.', arabic: 'الشرائح تُقلى.' }, { german: 'Das Essen schmeckt.', arabic: 'الطعام لذيذ.' }] },
  { id: 17, categoryNum: 3, categoryTitle: 'نهاية (die -ine) — كيمياء وصيدلة وغذاء', german: 'die Praline', arabic: 'الشوكولاتة المحشوة', sentences: [{ german: 'Die Praline schmilzt.', arabic: 'قطعة الشوكولاتة تذوب.' }, { german: 'Die Schachtel ist bunt.', arabic: 'العلبة ملونة.' }, { german: 'Das Geschenk passt.', arabic: 'الهدية مناسبة.' }] },
  { id: 18, categoryNum: 3, categoryTitle: 'نهاية (die -ine) — كيمياء وصيدلة وغذاء', german: 'die Gelatine', arabic: 'الجيلاتين', sentences: [{ german: 'Die Masse festigt sich.', arabic: 'الخليط يتماسك.' }, { german: 'Die Form kühlt.', arabic: 'القالب يبرد.' }, { german: 'Das Dessert hält.', arabic: 'الحلوى متماسكة.' }] },
  { id: 19, categoryNum: 3, categoryTitle: 'نهاية (die -ine) — كيمياء وصيدلة وغذاء', german: 'die Vaseline', arabic: 'الفازلين', sentences: [{ german: 'Die Salbe schützt.', arabic: 'المرهم يحمي.' }, { german: 'Die Haut bleibt weich.', arabic: 'الجلد يبقى ناعمًا.' }, { german: 'Das Glas schließt.', arabic: 'العبوة تُغلق.' }] },
  { id: 20, categoryNum: 3, categoryTitle: 'نهاية (die -ine) — كيمياء وصيدلة وغذاء', german: 'die Margarine', arabic: 'السمن النباتي', sentences: [{ german: 'Die Packung liegt bereit.', arabic: 'العبوة جاهزة.' }, { german: 'Die Pfanne wird warm.', arabic: 'المقلاة تسخن.' }, { german: 'Das Brot schmeckt.', arabic: 'الخبز لذيذ.' }] }
];

export default function DieIneWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('ine') && noun.length > 3;
      const stem = hasEnding ? noun.slice(0, -3) : noun;
      const ending = hasEnding ? noun.slice(-3) : '';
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
      if (lower.endsWith('ine') && core.length > 3) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -3)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-3)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = ineWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -ine)</h1>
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