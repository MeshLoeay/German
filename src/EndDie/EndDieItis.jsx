import React, { useState } from 'react';

const itisWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Bronchitis', arabic: 'التهاب الشعب الهوائية', sentences: [{ german: 'Die Bronchitis dauert oft.', arabic: 'التهاب الشعب يستمر أحيانًا.' }, { german: 'Die Ruhe hilft.', arabic: 'الراحة تفيد.' }, { german: 'Das Atmen fällt schwer.', arabic: 'التنفس يصبح صعبًا.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Sinusitis', arabic: 'التهاب الجيوب الأنفية', sentences: [{ german: 'Die Sinusitis drückt.', arabic: 'التهاب الجيوب يسبب ضغطًا.' }, { german: 'Die Luft ist trocken.', arabic: 'الهواء جاف.' }, { german: 'Das Spray lindert.', arabic: 'البخاخ يخفف.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Laryngitis', arabic: 'التهاب الحنجرة', sentences: [{ german: 'Die Laryngitis schont.', arabic: 'التهاب الحنجرة يستدعي الراحة.' }, { german: 'Die Stimme fehlt.', arabic: 'الصوت يختفي.' }, { german: 'Das Sprechen pausiert.', arabic: 'الكلام يتوقف.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Pharyngitis', arabic: 'التهاب البلعوم', sentences: [{ german: 'Die Pharyngitis kratzt.', arabic: 'التهاب البلعوم يسبب خشونة.' }, { german: 'Die Tasse ist warm.', arabic: 'الكوب دافئ.' }, { german: 'Das Schlucken schmerzt.', arabic: 'البلع مؤلم.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Tonsillitis', arabic: 'التهاب اللوزتين', sentences: [{ german: 'Die Tonsillitis heilt aus.', arabic: 'التهاب اللوزتين يشفى.' }, { german: 'Die Fieberwerte sinken.', arabic: 'الحرارة تنخفض.' }, { german: 'Das Essen fällt leicht.', arabic: 'الأكل يصبح أسهل.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Tracheitis', arabic: 'التهاب القصبة الهوائية', sentences: [{ german: 'Die Tracheitis reizt.', arabic: 'التهاب القصبة يهيّج.' }, { german: 'Die Luft bleibt feucht.', arabic: 'الهواء يبقى رطبًا.' }, { german: 'Das Husten sinkt.', arabic: 'السعال يقل.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Rhinitis', arabic: 'التهاب الأنف', sentences: [{ german: 'Die Rhinitis beginnt oft.', arabic: 'التهاب الأنف يبدأ غالبًا.' }, { german: 'Die Nase läuft.', arabic: 'الأنف يسيل.' }, { german: 'Das Taschentuch hilft.', arabic: 'المنديل يساعد.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Pleuritis', arabic: 'التهاب غشاء الجنب', sentences: [{ german: 'Die Pleuritis braucht Ruhe.', arabic: 'التهاب الجنب يحتاج راحة.' }, { german: 'Die Atmung ist flach.', arabic: 'التنفس سطحي.' }, { german: 'Das Röntgen klärt.', arabic: 'الأشعة توضح.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Epiglottitis', arabic: 'التهاب لسان المزمار', sentences: [{ german: 'Die Epiglottitis eilt.', arabic: 'الحالة تستدعي سرعة.' }, { german: 'Die Ärzte handeln.', arabic: 'الأطباء يتصرفون.' }, { german: 'Das Team hilft.', arabic: 'الفريق يساعد.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -itis) — تنفس وحنجرة وأنف', german: 'die Alveolitis', arabic: 'التهاب الحويصلات', sentences: [{ german: 'Die Alveolitis wird geprüft.', arabic: 'يتم فحص الحالة.' }, { german: 'Die Werte steigen.', arabic: 'القيم ترتفع.' }, { german: 'Das Labor meldet.', arabic: 'المختبر يبلغ.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Gastritis', arabic: 'التهاب المعدة', sentences: [{ german: 'Die Gastritis brennt.', arabic: 'التهاب المعدة يسبب حرقة.' }, { german: 'Die Kost ist mild.', arabic: 'الطعام خفيف.' }, { german: 'Das Wasser hilft.', arabic: 'الماء يفيد.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Hepatitis', arabic: 'التهاب الكبد', sentences: [{ german: 'Die Hepatitis wird getestet.', arabic: 'يتم فحص التهاب الكبد.' }, { german: 'Die Werte liegen vor.', arabic: 'التحاليل متاحة.' }, { german: 'Das Gespräch folgt.', arabic: 'المتابعة تلي ذلك.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Appendizitis', arabic: 'التهاب الزائدة الدودية', sentences: [{ german: 'Die Appendizitis schmerzt.', arabic: 'التهاب الزائدة مؤلم.' }, { german: 'Die Klinik nimmt auf.', arabic: 'المستشفى يستقبل.' }, { german: 'Das Team prüft.', arabic: 'الفريق يفحص.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Kolitis', arabic: 'التهاب القولون', sentences: [{ german: 'Die Kolitis reizt.', arabic: 'التهاب القولون يهيّج.' }, { german: 'Die Diät hilft.', arabic: 'الحمية تفيد.' }, { german: 'Das Befinden steigt.', arabic: 'الحالة تتحسن.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Pankreatitis', arabic: 'التهاب البنكرياس', sentences: [{ german: 'Die Pankreatitis ist ernst.', arabic: 'التهاب البنكرياس جدي.' }, { german: 'Die Station betreut.', arabic: 'القسم يتابع.' }, { german: 'Das Labor kontrolliert.', arabic: 'المختبر يراقب.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Cholezystitis', arabic: 'التهاب المرارة', sentences: [{ german: 'Die Cholezystitis zieht.', arabic: 'الألم يمتد.' }, { german: 'Die Ärzte beraten.', arabic: 'الأطباء يناقشون.' }, { german: 'Das Ultraschall zeigt.', arabic: 'السونار يوضح.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Enteritis', arabic: 'التهاب الأمعاء', sentences: [{ german: 'Die Enteritis schwächt.', arabic: 'التهاب الأمعاء يضعف.' }, { german: 'Die Flüssigkeiten helfen.', arabic: 'السوائل تساعد.' }, { german: 'Das Bett ruht.', arabic: 'الراحة ضرورية.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Ösophagitis', arabic: 'التهاب المريء', sentences: [{ german: 'Die Ösophagitis stört.', arabic: 'التهاب المريء مزعج.' }, { german: 'Die Mahlzeiten sind klein.', arabic: 'الوجبات صغيرة.' }, { german: 'Das Gefühl bessert sich.', arabic: 'الإحساس يتحسن.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Divertikulitis', arabic: 'التهاب الرتوج', sentences: [{ german: 'Die Divertikulitis heilt.', arabic: 'الحالة تلتئم.' }, { german: 'Die Kontrolle läuft.', arabic: 'المتابعة مستمرة.' }, { german: 'Das Ergebnis passt.', arabic: 'النتيجة مطمئنة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -itis) — هضم وكبد وأمعاء', german: 'die Stomatitis', arabic: 'التهاب الفم', sentences: [{ german: 'Die Stomatitis brennt.', arabic: 'التهاب الفم مؤلم.' }, { german: 'Die Spülung hilft.', arabic: 'المضمضة تفيد.' }, { german: 'Das Essen kühlt.', arabic: 'الطعام البارد أسهل.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Arthritis', arabic: 'التهاب المفاصل', sentences: [{ german: 'Die Arthritis steift.', arabic: 'التهاب المفاصل يسبب تيبسًا.' }, { german: 'Die Wärme hilft.', arabic: 'الدفء يفيد.' }, { german: 'Das Gehen fällt schwer.', arabic: 'المشي يصعب.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Dermatitis', arabic: 'التهاب الجلد', sentences: [{ german: 'Die Dermatitis juckt.', arabic: 'التهاب الجلد يسبب حكة.' }, { german: 'Die Creme schützt.', arabic: 'الكريم يحمي.' }, { german: 'Das Rot klingt ab.', arabic: 'الاحمرار يخف.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Meningitis', arabic: 'التهاب السحايا', sentences: [{ german: 'Die Meningitis ist akut.', arabic: 'الحالة حادة.' }, { german: 'Die Klinik handelt.', arabic: 'المستشفى يتصرف.' }, { german: 'Das Team wacht.', arabic: 'الفريق يراقب.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Otitis', arabic: 'التهاب الأذن', sentences: [{ german: 'Die Otitis pocht.', arabic: 'التهاب الأذن ينبض.' }, { german: 'Die Tropfen wirken.', arabic: 'النقط تعمل.' }, { german: 'Das Hören kehrt.', arabic: 'السمع يعود.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Konjunktivitis', arabic: 'التهاب الملتحمة', sentences: [{ german: 'Die Konjunktivitis rötet.', arabic: 'التهاب الملتحمة يحمّر.' }, { german: 'Die Augen tränen.', arabic: 'العينان تدمعان.' }, { german: 'Das Licht blendet.', arabic: 'الضوء يزعج.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Nephritis', arabic: 'التهاب الكلى', sentences: [{ german: 'Die Nephritis wird überwacht.', arabic: 'يتم متابعة الكلى.' }, { german: 'Die Werte sinken.', arabic: 'القيم تنخفض.' }, { german: 'Das Labor prüft.', arabic: 'المختبر يفحص.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Zystitis', arabic: 'التهاب المثانة', sentences: [{ german: 'Die Zystitis brennt.', arabic: 'التهاب المثانة يسبب حرقة.' }, { german: 'Die Wärme tut gut.', arabic: 'الدفء مريح.' }, { german: 'Das Trinken hilft.', arabic: 'شرب الماء يفيد.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Tendinitis', arabic: 'التهاب الأوتار', sentences: [{ german: 'Die Tendinitis zieht.', arabic: 'التهاب الأوتار يشد.' }, { german: 'Die Pause hilft.', arabic: 'التوقف يفيد.' }, { german: 'Das Gelenk ruht.', arabic: 'المفصل يرتاح.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Neuritis', arabic: 'التهاب الأعصاب', sentences: [{ german: 'Die Neuritis kribbelt.', arabic: 'التهاب الأعصاب يسبب تنميلًا.' }, { german: 'Die Therapie läuft.', arabic: 'العلاج مستمر.' }, { german: 'Das Gefühl kehrt.', arabic: 'الإحساس يعود.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -itis) — مفاصل وأعصاب وجلد وأعضاء', german: 'die Bursitis', arabic: 'التهاب الجراب المفصلي', sentences: [{ german: 'Die Bursitis schwillt an.', arabic: 'الجراب يتورم.' }, { german: 'Die Kühlung hilft.', arabic: 'التبريد يفيد.' }, { german: 'Das Armheben schmerzt.', arabic: 'رفع الذراع يؤلم.' }] }
];

export default function DieItisWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('itis') && noun.length > 4;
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
      if (lower.endsWith('itis') && core.length > 4) {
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

  const filteredData = itisWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -itis)</h1>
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