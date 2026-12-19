import React, { useState } from 'react';

const oseWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Diagnose', arabic: 'التشخيص الطبي', sentences: [{ german: 'Die Diagnose ist klar.', arabic: 'التشخيص واضح.' }, { german: 'Die Werte helfen.', arabic: 'التحاليل تساعد.' }, { german: 'Das Gespräch folgt.', arabic: 'المتابعة تلي ذلك.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Psychose', arabic: 'الذهان', sentences: [{ german: 'Die Behandlung läuft.', arabic: 'العلاج مستمر.' }, { german: 'Die Ärzte beraten.', arabic: 'الأطباء يناقشون.' }, { german: 'Das Team betreut.', arabic: 'الفريق يتابع.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Neurose', arabic: 'العصاب / اضطراب عصابي', sentences: [{ german: 'Die Therapie hilft.', arabic: 'العلاج يفيد.' }, { german: 'Die Ruhe wirkt.', arabic: 'الراحة مؤثرة.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Thrombose', arabic: 'الجلطة الدموية', sentences: [{ german: 'Die Kontrolle ist wichtig.', arabic: 'المتابعة مهمة.' }, { german: 'Die Werte sinken.', arabic: 'القيم تنخفض.' }, { german: 'Das Bein ruht.', arabic: 'الساق ترتاح.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Sklerose', arabic: 'التصلب', sentences: [{ german: 'Die Klinik prüft.', arabic: 'العيادة تفحص.' }, { german: 'Die Übungen helfen.', arabic: 'التمارين تفيد.' }, { german: 'Das Bild zeigt es.', arabic: 'الفحص يوضحه.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Arthrose', arabic: 'خشونة المفاصل', sentences: [{ german: 'Die Arthrose schmerzt.', arabic: 'الخشونة تسبب ألمًا.' }, { german: 'Die Bewegung hilft.', arabic: 'الحركة تفيد.' }, { german: 'Das Gelenk ruht.', arabic: 'المفصل يرتاح.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Osteoporose', arabic: 'هشاشة العظام', sentences: [{ german: 'Die Werte liegen vor.', arabic: 'النتائج جاهزة.' }, { german: 'Die Kost hilft.', arabic: 'الغذاء يفيد.' }, { german: 'Das Training läuft.', arabic: 'التدريب مستمر.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Tuberkulose', arabic: 'السل', sentences: [{ german: 'Die Meldung liegt vor.', arabic: 'البلاغ متاح.' }, { german: 'Die Tests stimmen.', arabic: 'الفحوصات دقيقة.' }, { german: 'Das Team handelt.', arabic: 'الفريق يتحرك.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Narkose', arabic: 'التخدير', sentences: [{ german: 'Die Narkose wirkt schnell.', arabic: 'التخدير يبدأ سريعًا.' }, { german: 'Die Geräte laufen.', arabic: 'الأجهزة تعمل.' }, { german: 'Das Team wacht.', arabic: 'الفريق يراقب.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -ose) — طب ونفسية وتشخيص', german: 'die Hypnose', arabic: 'التنويم المغناطيسي', sentences: [{ german: 'Die Stimme ist ruhig.', arabic: 'الصوت هادئ.' }, { german: 'Die Sitzung endet.', arabic: 'الجلسة تنتهي.' }, { german: 'Das Zimmer dunkelt.', arabic: 'الغرفة تخفت.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Glukose', arabic: 'الجلوكوز / سكر العنب', sentences: [{ german: 'Die Glukose steigt.', arabic: 'الجلوكوز يرتفع.' }, { german: 'Die Messung läuft.', arabic: 'القياس مستمر.' }, { german: 'Das Labor meldet.', arabic: 'المختبر يبلغ.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Fruktose', arabic: 'الفركتوز / سكر الفاكهة', sentences: [{ german: 'Die Frucht ist süß.', arabic: 'الفاكهة حلوة.' }, { german: 'Die Tabelle zeigt es.', arabic: 'الجدول يوضحه.' }, { german: 'Das Etikett stimmt.', arabic: 'الملصق دقيق.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Laktose', arabic: 'اللاكتوز / سكر الحليب', sentences: [{ german: 'Die Milch steht bereit.', arabic: 'الحليب جاهز.' }, { german: 'Die Liste hilft.', arabic: 'القائمة تفيد.' }, { german: 'Das Glas ist voll.', arabic: 'الكوب ممتلئ.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Saccharose', arabic: 'السكروز / سكر المائدة', sentences: [{ german: 'Die Kristalle glänzen.', arabic: 'البلورات تلمع.' }, { german: 'Die Probe stimmt.', arabic: 'العينة مطابقة.' }, { german: 'Das Werk prüft.', arabic: 'المختبر يفحص.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Zellulose', arabic: 'السليلوز', sentences: [{ german: 'Die Fasern sind fest.', arabic: 'الألياف متماسكة.' }, { german: 'Die Papierrolle läuft.', arabic: 'لفة الورق تتحرك.' }, { german: 'Das Muster passt.', arabic: 'العينة مناسبة.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Osmose', arabic: 'التناضح / الأسموزية', sentences: [{ german: 'Die Lösung zieht.', arabic: 'المحلول يسحب.' }, { german: 'Die Membran hält.', arabic: 'الغشاء ثابت.' }, { german: 'Das Experiment läuft.', arabic: 'التجربة مستمرة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Metamorphose', arabic: 'التحول / الاستحالة', sentences: [{ german: 'Die Form ändert sich.', arabic: 'الشكل يتغير.' }, { german: 'Die Phasen folgen.', arabic: 'المراحل تتتابع.' }, { german: 'Das Bild fasziniert.', arabic: 'المشهد يبهر.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Symbiose', arabic: 'التعايش التكافلي', sentences: [{ german: 'Die Arten helfen sich.', arabic: 'الأنواع تتكامل.' }, { german: 'Die Natur zeigt es.', arabic: 'الطبيعة توضحه.' }, { german: 'Das Gleichgewicht hält.', arabic: 'التوازن مستمر.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Apoptose', arabic: 'الموت الخلوي المبرمج', sentences: [{ german: 'Die Zellen reagieren.', arabic: 'الخلايا تستجيب.' }, { german: 'Die Studie läuft.', arabic: 'الدراسة مستمرة.' }, { german: 'Das Ergebnis steht.', arabic: 'النتيجة جاهزة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -ose) — كيمياء وحيوية وغذاء', german: 'die Diarrhö-ose', arabic: 'صيغة وصفية نادرة', sentences: [{ german: 'Die Werte sinken.', arabic: 'القيم تنخفض.' }, { german: 'Die Ruhe hilft.', arabic: 'الراحة تفيد.' }, { german: 'Das Wasser stärkt.', arabic: 'الماء يعوّض.' }] }
];

export default function DieOseWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('ose') && noun.length > 3;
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
      if (lower.endsWith('ose') && core.length > 3) {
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

  const filteredData = oseWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -ose)</h1>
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