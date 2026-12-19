import React, { useState } from 'react';

const tionWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Information', arabic: 'المعلومة', sentences: [{ german: 'Die Information ist neu.', arabic: 'المعلومة جديدة.' }, { german: 'Die Quelle stimmt.', arabic: 'المصدر صحيح.' }, { german: 'Das Team prüft sie.', arabic: 'الفريق يراجعها.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Kommunikation', arabic: 'التواصل', sentences: [{ german: 'Die Kommunikation klappt gut.', arabic: 'التواصل يسير جيدًا.' }, { german: 'Die Antwort kam schnell.', arabic: 'الرد وصل بسرعة.' }, { german: 'Das Gespräch hilft.', arabic: 'الحوار يفيد.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Redaktion', arabic: 'هيئة التحرير', sentences: [{ german: 'Die Redaktion arbeitet spät.', arabic: 'هيئة التحرير تعمل متأخرة.' }, { german: 'Die Texte sind fertig.', arabic: 'النصوص جاهزة.' }, { german: 'Das Blatt erscheint.', arabic: 'العدد يصدر.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Publikation', arabic: 'النشر / مطبوعة', sentences: [{ german: 'Die Publikation ist offen.', arabic: 'المنشور متاح للجميع.' }, { german: 'Die Daten stimmen.', arabic: 'البيانات دقيقة.' }, { german: 'Das Archiv speichert.', arabic: 'الأرشيف يحفظ.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Diskussion', arabic: 'النقاش', sentences: [{ german: 'Die Diskussion bleibt sachlich.', arabic: 'النقاش يظل موضوعيًا.' }, { german: 'Die Punkte sind klar.', arabic: 'النقاط واضحة.' }, { german: 'Das Ergebnis steht.', arabic: 'الخلاصة جاهزة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Situation', arabic: 'الوضع / الموقف', sentences: [{ german: 'Die Situation ist ruhig.', arabic: 'الوضع هادئ.' }, { german: 'Die Lage ändert sich.', arabic: 'الأحوال تتغير.' }, { german: 'Das Team reagiert.', arabic: 'الفريق يتصرف.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Generation', arabic: 'الجيل', sentences: [{ german: 'Die Generation lernt schnell.', arabic: 'الجيل يتعلم بسرعة.' }, { german: 'Die Tools sind neu.', arabic: 'الأدوات حديثة.' }, { german: 'Das Tempo steigt.', arabic: 'الإيقاع يرتفع.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Nation', arabic: 'الأمة', sentences: [{ german: 'Die Nation feiert heute.', arabic: 'الأمة تحتفل اليوم.' }, { german: 'Die Straßen sind voll.', arabic: 'الشوارع ممتلئة.' }, { german: 'Das Fest beginnt.', arabic: 'الاحتفال يبدأ.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Tradition', arabic: 'التقليد / الموروث', sentences: [{ german: 'Die Tradition bleibt stark.', arabic: 'التقليد ما زال قويًا.' }, { german: 'Die Familie pflegt sie.', arabic: 'العائلة تحافظ عليه.' }, { german: 'Das Essen schmeckt.', arabic: 'الطعام لذيذ.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -tion) — تواصل وإعلام ومجتمع', german: 'die Reaktion', arabic: 'رد الفعل', sentences: [{ german: 'Die Reaktion kam sofort.', arabic: 'رد الفعل جاء فورًا.' }, { german: 'Die Gruppe lacht.', arabic: 'المجموعة تضحك.' }, { german: 'Das Bild passt.', arabic: 'المشهد مناسب.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Organisation', arabic: 'المنظمة / التنظيم', sentences: [{ german: 'Die Organisation ist stark.', arabic: 'التنظيم قوي.' }, { german: 'Die Pläne stehen.', arabic: 'الخطط جاهزة.' }, { german: 'Das Event läuft.', arabic: 'الحدث مستمر.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Funktion', arabic: 'الوظيفة / الدالة', sentences: [{ german: 'Die Funktion hilft sehr.', arabic: 'الوظيفة مفيدة جدًا.' }, { german: 'Die Taste reagiert.', arabic: 'الزر يستجيب.' }, { german: 'Das Modul läuft.', arabic: 'الوحدة تعمل.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Aktion', arabic: 'الحملة / الإجراء', sentences: [{ german: 'Die Aktion startet morgen.', arabic: 'الحملة تبدأ غدًا.' }, { german: 'Die Preise sinken.', arabic: 'الأسعار تنخفض.' }, { german: 'Das Team wirbt.', arabic: 'الفريق يروّج.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Produktion', arabic: 'الإنتاج', sentences: [{ german: 'Die Produktion läuft rund.', arabic: 'الإنتاج يسير بسلاسة.' }, { german: 'Die Qualität stimmt.', arabic: 'الجودة ممتازة.' }, { german: 'Das Werk liefert.', arabic: 'المصنع يورّد.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Konstruktion', arabic: 'البناء / التركيب', sentences: [{ german: 'Die Konstruktion hält stark.', arabic: 'البناء متين.' }, { german: 'Die Pläne sind klar.', arabic: 'المخططات واضحة.' }, { german: 'Das Dach sitzt.', arabic: 'السقف ثابت.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Inspektion', arabic: 'الفحص / التفتيش', sentences: [{ german: 'Die Inspektion dauert kurz.', arabic: 'الفحص يستغرق وقتًا قصيرًا.' }, { german: 'Die Werte passen.', arabic: 'القراءات مناسبة.' }, { german: 'Das Auto fährt.', arabic: 'السيارة تنطلق.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Korrektion', arabic: 'التصحيح / التنقيح', sentences: [{ german: 'Die Korrektion hilft.', arabic: 'التنقيح يساعد.' }, { german: 'Die Zeilen stimmen.', arabic: 'الأسطر صحيحة.' }, { german: 'Das Skript ist sauber.', arabic: 'الملف نظيف.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Koordination', arabic: 'التنسيق', sentences: [{ german: 'Die Koordination klappt.', arabic: 'التنسيق ناجح.' }, { german: 'Die Teams reden.', arabic: 'الفرق تتواصل.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Integration', arabic: 'الاندماج / الدمج', sentences: [{ german: 'Die Integration braucht Zeit.', arabic: 'الاندماج يحتاج وقتًا.' }, { german: 'Die Kurse helfen.', arabic: 'الدورات تساعد.' }, { german: 'Das Leben läuft.', arabic: 'الحياة تمضي.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -tion) — عمل وتنظيم ومشاريع', german: 'die Kombination', arabic: 'الدمج / التركيبة', sentences: [{ german: 'Die Kombination passt.', arabic: 'التركيبة مناسبة.' }, { german: 'Die Farben wirken.', arabic: 'الألوان متناغمة.' }, { german: 'Das Bild steht.', arabic: 'المشهد مكتمل.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Lektion', arabic: 'الدرس', sentences: [{ german: 'Die Lektion ist kurz.', arabic: 'الدرس قصير.' }, { german: 'Die Wörter bleiben.', arabic: 'الكلمات تثبت.' }, { german: 'Das Audio hilft.', arabic: 'الصوت يساعد.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Definition', arabic: 'التعريف', sentences: [{ german: 'Die Definition ist klar.', arabic: 'التعريف واضح.' }, { german: 'Die Beispiele helfen.', arabic: 'الأمثلة توضح.' }, { german: 'Das Buch nennt sie.', arabic: 'الكتاب يذكره.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Position', arabic: 'الموقع / الموقف', sentences: [{ german: 'Die Position ist fest.', arabic: 'الموقف ثابت.' }, { german: 'Die Karte zeigt sie.', arabic: 'الخريطة تحدده.' }, { german: 'Das Team hält.', arabic: 'الفريق صامد.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Station', arabic: 'المحطة', sentences: [{ german: 'Die Station ist nah.', arabic: 'المحطة قريبة.' }, { german: 'Die Bahn hält.', arabic: 'القطار يتوقف.' }, { german: 'Das Schild leuchtet.', arabic: 'اللافتة مضاءة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Aktion-Option', arabic: 'الاختيار (تعبير سريع)', sentences: [{ german: 'Die Option ist offen.', arabic: 'الخيار متاح.' }, { german: 'Die Wahl fällt leicht.', arabic: 'الاختيار سهل.' }, { german: 'Das Menü zeigt sie.', arabic: 'القائمة تعرضه.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Sanktion', arabic: 'العقوبة / الجزاء', sentences: [{ german: 'Die Sanktion gilt sofort.', arabic: 'العقوبة تسري فورًا.' }, { german: 'Die Regeln sind hart.', arabic: 'القواعد صارمة.' }, { german: 'Das Amt prüft.', arabic: 'الجهة تراجع.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Auktion', arabic: 'المزاد', sentences: [{ german: 'Die Auktion endet bald.', arabic: 'المزاد ينتهي قريبًا.' }, { german: 'Die Gebote steigen.', arabic: 'العروض ترتفع.' }, { german: 'Das Bild wechselt.', arabic: 'اللوحة تُباع.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Operation', arabic: 'العملية الجراحية', sentences: [{ german: 'Die Operation verlief gut.', arabic: 'العملية نجحت.' }, { german: 'Die Ärzte ruhen.', arabic: 'الأطباء يرتاحون.' }, { german: 'Das Zimmer ist still.', arabic: 'الغرفة هادئة.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Konvention', arabic: 'الاتفاقية / العرف', sentences: [{ german: 'Die Konvention gilt hier.', arabic: 'الاتفاقية سارية هنا.' }, { german: 'Die Staaten stimmen.', arabic: 'الدول توافق.' }, { german: 'Das Blatt liegt vor.', arabic: 'النص متاح.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -tion) — تعليم وقانون وتقنية', german: 'die Motivation', arabic: 'الدافعية / الحافز', sentences: [{ german: 'Die Motivation wächst.', arabic: 'الحافز يزداد.' }, { german: 'Die Ziele sind nah.', arabic: 'الأهداف قريبة.' }, { german: 'Das Lernen läuft.', arabic: 'التعلم مستمر.' }] }
];

export default function DieTionWordsPage() {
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
      const tokens = noun.split('-');
      const lastToken = tokens[tokens.length - 1] || '';
      const hasEnding = lastToken.toLowerCase().endsWith('tion') && lastToken.length > 4;

      if (hasEnding) {
        const prefixTokens = tokens.slice(0, -1);
        const stem = lastToken.slice(0, -4);
        const ending = lastToken.slice(-4);
        return (
          <span>
            <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
            {prefixTokens.length > 0 && <span style={{ color: '#ffffff' }}>{prefixTokens.join('-')}-</span>}
            <span style={{ color: '#ffffff' }}>{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
          </span>
        );
      }

      return (
        <span>
          <span style={{ color: '#f472b6', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
          <span style={{ color: '#ffffff' }}>{noun}</span>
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
      if (lower.endsWith('tion') && core.length > 4) {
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

  const filteredData = tionWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -tion)</h1>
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