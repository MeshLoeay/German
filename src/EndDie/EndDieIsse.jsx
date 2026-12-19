import React, { useState } from 'react';

const isseWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -isse) — مسرح ونبات وطبيعة', german: 'die Kulisse', arabic: 'الديكور المسرحي / الخلفية', sentences: [{ german: 'Die Kulisse wirkt echt.', arabic: 'الديكور يبدو حقيقيًا.' }, { german: 'Die Lichter fallen ein.', arabic: 'الأضواء تتسلل.' }, { german: 'Das Stück beginnt.', arabic: 'المسرحية تبدأ.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -isse) — مسرح ونبات وطبيعة', german: 'die Narzisse', arabic: 'زهرة النرجس', sentences: [{ german: 'Die Narzisse blüht früh.', arabic: 'النرجس يزهر مبكرًا.' }, { german: 'Die Blätter sind grün.', arabic: 'الأوراق خضراء.' }, { german: 'Das Beet leuchtet.', arabic: 'الحوض يضيء.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -isse) — مسرح ونبات وطبيعة', german: 'die Melisse', arabic: 'المليسة / بلسم الليمون', sentences: [{ german: 'Die Melisse duftet frisch.', arabic: 'المليسة تفوح برائحة منعشة.' }, { german: 'Die Tasse ist warm.', arabic: 'الكوب دافئ.' }, { german: 'Das Wasser zieht.', arabic: 'الماء يتشرب.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -isse) — مسرح ونبات وطبيعة', german: 'die Akribisse', arabic: 'الدقة المتناهية (تعبيري)', sentences: [{ german: 'Die Arbeit stimmt.', arabic: 'العمل مضبوط.' }, { german: 'Die Zahlen passen.', arabic: 'الأرقام متطابقة.' }, { german: 'Das Ergebnis steht.', arabic: 'النتيجة مؤكدة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -isse) — مسرح ونبات وطبيعة', german: 'die Clematisse', arabic: 'زهرة الكليمتيس', sentences: [{ german: 'Die Pflanze klettert.', arabic: 'النبتة تتسلق.' }, { german: 'Die Ranken halten.', arabic: 'الفروع متماسكة.' }, { german: 'Das Tor blüht.', arabic: 'البوابة تزهر.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -isse) — مسرح ونبات وطبيعة', german: 'die Passionsblume-isse', arabic: 'زهرة الآلام', sentences: [{ german: 'Die Blüte ist selten.', arabic: 'الزهرة نادرة.' }, { german: 'Die Farben wirken.', arabic: 'الألوان لافتة.' }, { german: 'Das Bild bleibt.', arabic: 'المشهد راسخ.' }] },

  { id: 7, categoryNum: 2, categoryTitle: 'نهاية (die -isse) — مفاهيم وأدب ومصطلحات', german: 'die Prämisse', arabic: 'الفرضية / المقدمة المنطقية', sentences: [{ german: 'Die Prämisse ist klar.', arabic: 'الفرضية واضحة.' }, { german: 'Die Beweise folgen.', arabic: 'الأدلة تتبعها.' }, { german: 'Das Urteil steht.', arabic: 'الحكم جاهز.' }] },
  { id: 8, categoryNum: 2, categoryTitle: 'نهاية (die -isse) — مفاهيم وأدب ومصطلحات', german: 'die Kompromisse', arabic: 'التسويات (جمع)', sentences: [{ german: 'Die Kompromisse helfen.', arabic: 'التسويات تساعد.' }, { german: 'Die Seiten einigen sich.', arabic: 'الطرفان يتفقان.' }, { german: 'Das Projekt läuft.', arabic: 'المشروع يستمر.' }] },
  { id: 9, categoryNum: 2, categoryTitle: 'نهاية (die -isse) — مفاهيم وأدب ومصطلحات', german: 'die Reminiszenz-isse', arabic: 'استدعاء الذكرى', sentences: [{ german: 'Die Szene berührt.', arabic: 'المشهد مؤثر.' }, { german: 'Die Musik klingt.', arabic: 'الموسيقى تعزف.' }, { german: 'Das Jahr kehrt zurück.', arabic: 'العام يعود.' }] },
  { id: 10, categoryNum: 2, categoryTitle: 'نهاية (die -isse) — مفاهيم وأدب ومصطلحات', german: 'die Prisse', arabic: 'الضغط / المأزق', sentences: [{ german: 'Die Lage ist eng.', arabic: 'الوضع ضيق.' }, { german: 'Die Zeit drängt.', arabic: 'الوقت يضغط.' }, { german: 'Das Team handelt.', arabic: 'الفريق يتحرك.' }] },
  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -isse) — مفاهيم وأدب ومصطلحات', german: 'die Skizze-isse', arabic: 'المخطط التمهيدي', sentences: [{ german: 'Die Linien sind grob.', arabic: 'الخطوط أولية.' }, { german: 'Die Ideen wachsen.', arabic: 'الأفكار تنمو.' }, { german: 'Das Blatt füllt sich.', arabic: 'الورقة تمتلئ.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -isse) — مفاهيم وأدب ومصطلحات', german: 'die Konzisse', arabic: 'الإيجاز / الاختصار', sentences: [{ german: 'Die Worte passen.', arabic: 'الكلمات دقيقة.' }, { german: 'Die Liste reicht.', arabic: 'القائمة كافية.' }, { german: 'Das Ziel steht.', arabic: 'الهدف واضح.' }] }
];

export default function DieIsseWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('isse') && noun.length > 4;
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
      if (lower.endsWith('isse') && core.length > 4) {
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

  const filteredData = isseWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -isse)</h1>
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