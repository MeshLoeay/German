import React, { useState } from 'react';

const anzWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Toleranz', arabic: 'التسامح', sentences: [{ german: 'Die Toleranz hilft allen.', arabic: 'التسامح يساعد الجميع.' }, { german: 'Die Gespräche bleiben ruhig.', arabic: 'الحوارات هادئة.' }, { german: 'Das Miteinander wächst.', arabic: 'التعايش ينمو.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Distanz', arabic: 'المسافة', sentences: [{ german: 'Die Distanz ist kurz.', arabic: 'المسافة قصيرة.' }, { german: 'Die Straße führt gerade.', arabic: 'الطريق مستقيم.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Eleganz', arabic: 'الأناقة', sentences: [{ german: 'Die Eleganz fällt auf.', arabic: 'الأناقة لافتة.' }, { german: 'Die Linien sind klar.', arabic: 'الخطوط واضحة.' }, { german: 'Das Kleid passt.', arabic: 'الرداء مناسب.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Arroganz', arabic: 'الغطرسة / التعالي', sentences: [{ german: 'Die Arroganz stört.', arabic: 'التعالي مزعج.' }, { german: 'Die Worte klingen kalt.', arabic: 'الكلمات باردة.' }, { german: 'Das Gespräch endet.', arabic: 'الحوار ينتهي.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Akzeptanz', arabic: 'القبول', sentences: [{ german: 'Die Akzeptanz wächst.', arabic: 'القبول يزداد.' }, { german: 'Die Nutzer testen.', arabic: 'المستخدمون يجرّبون.' }, { german: 'Das Produkt bleibt.', arabic: 'المنتج مستمر.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Dominanz', arabic: 'الهيمنة / التفوق', sentences: [{ german: 'Die Dominanz ist deutlich.', arabic: 'التفوق واضح.' }, { german: 'Die Punkte steigen.', arabic: 'النقاط ترتفع.' }, { german: 'Das Spiel endet.', arabic: 'المباراة تنتهي.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Relevanz', arabic: 'الأهمية / الصلة', sentences: [{ german: 'Die Relevanz ist hoch.', arabic: 'الأهمية عالية.' }, { german: 'Die Fakten passen.', arabic: 'الحقائق مناسبة.' }, { german: 'Das Thema zählt.', arabic: 'الموضوع مهم.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Allianz', arabic: 'التحالف', sentences: [{ german: 'Die Allianz hält stark.', arabic: 'التحالف متماسك.' }, { german: 'Die Partner planen.', arabic: 'الشركاء يخططون.' }, { german: 'Das Ziel steht.', arabic: 'الهدف واضح.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Diskrepanz', arabic: 'التناقض / التباين', sentences: [{ german: 'Die Diskrepanz fällt auf.', arabic: 'التباين واضح.' }, { german: 'Die Zahlen weichen ab.', arabic: 'الأرقام تختلف.' }, { german: 'Das Team prüft.', arabic: 'الفريق يراجع.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -anz) — قيم وسلوك ومجتمع', german: 'die Abundanz', arabic: 'الوفرة', sentences: [{ german: 'Die Abundanz ist groß.', arabic: 'الوفرة كبيرة.' }, { german: 'Die Daten reichen.', arabic: 'البيانات كافية.' }, { german: 'Das Feld blüht.', arabic: 'الحقل مزدهر.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Bilanz', arabic: 'الميزانية / الحصيلة', sentences: [{ german: 'Die Bilanz ist positiv.', arabic: 'الحصيلة إيجابية.' }, { german: 'Die Kosten sinken.', arabic: 'التكاليف تنخفض.' }, { german: 'Das Jahr schließt.', arabic: 'السنة تُغلق.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Substanz', arabic: 'المادة / الجوهر', sentences: [{ german: 'Die Substanz ist rein.', arabic: 'المادة نقية.' }, { german: 'Die Probe stimmt.', arabic: 'العينة مطابقة.' }, { german: 'Das Labor prüft.', arabic: 'المختبر يفحص.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Provokanz', arabic: 'الاستفزازية', sentences: [{ german: 'Die Provokanz stört.', arabic: 'الاستفزاز يزعج.' }, { german: 'Die Worte fallen auf.', arabic: 'الكلمات لافتة.' }, { german: 'Das Gespräch kippt.', arabic: 'الحوار يختل.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Resonanz', arabic: 'الصدى / التفاعل', sentences: [{ german: 'Die Resonanz ist stark.', arabic: 'التفاعل قوي.' }, { german: 'Die Leser schreiben.', arabic: 'القراء يكتبون.' }, { german: 'Das Projekt wächst.', arabic: 'المشروع ينمو.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Konstanz', arabic: 'الثبات / الانتظام', sentences: [{ german: 'Die Konstanz zahlt sich aus.', arabic: 'الانتظام يؤتي ثماره.' }, { german: 'Die Übung bleibt.', arabic: 'التمرين مستمر.' }, { german: 'Das Niveau steigt.', arabic: 'المستوى يرتفع.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Varianz', arabic: 'التباين الإحصائي', sentences: [{ german: 'Die Varianz ist klein.', arabic: 'التباين صغير.' }, { german: 'Die Werte streuen.', arabic: 'القيم متقاربة.' }, { german: 'Das Modell passt.', arabic: 'النموذج مناسب.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Konformanz', arabic: 'التوافق / المطابقة', sentences: [{ german: 'Die Konformanz stimmt.', arabic: 'المطابقة صحيحة.' }, { german: 'Die Regeln greifen.', arabic: 'القواعد سارية.' }, { german: 'Das System prüft.', arabic: 'النظام يتحقق.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Extravaganz', arabic: 'الإسراف / التبهرج', sentences: [{ german: 'Die Extravaganz fällt auf.', arabic: 'التبهرج لافت.' }, { german: 'Die Farben knallen.', arabic: 'الألوان صارخة.' }, { german: 'Das Design polarisiert.', arabic: 'التصميم يثير الجدل.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Signifikanz', arabic: 'الدلالة الإحصائية', sentences: [{ german: 'Die Signifikanz ist hoch.', arabic: 'الدلالة عالية.' }, { german: 'Die Tests laufen.', arabic: 'الاختبارات مستمرة.' }, { german: 'Das Ergebnis steht.', arabic: 'النتيجة مؤكدة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -anz) — اقتصاد وأعمال وتقنية', german: 'die Performanz', arabic: 'الأداء', sentences: [{ german: 'Die Performanz ist schnell.', arabic: 'الأداء سريع.' }, { german: 'Die Seiten laden.', arabic: 'الصفحات تتحمل.' }, { german: 'Das System hält.', arabic: 'النظام مستقر.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Impedanz', arabic: 'المعاوقة', sentences: [{ german: 'Die Impedanz ist stabil.', arabic: 'المعاوقة مستقرة.' }, { german: 'Die Werte passen.', arabic: 'القيم مناسبة.' }, { german: 'Das Gerät misst.', arabic: 'الجهاز يقيس.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Dissonanz', arabic: 'التنافر / عدم التوافق', sentences: [{ german: 'Die Dissonanz ist hörbar.', arabic: 'التنافر مسموع.' }, { german: 'Die Stimmen weichen ab.', arabic: 'الأصوات تختلف.' }, { german: 'Das Bild kippt.', arabic: 'المشهد يختل.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Konsonanz', arabic: 'التوافق الصوتي', sentences: [{ german: 'Die Konsonanz klingt gut.', arabic: 'التوافق مريح للأذن.' }, { german: 'Die Akkorde passen.', arabic: 'الأوتار منسجمة.' }, { german: 'Das Stück fließt.', arabic: 'المقطوعة تنساب.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Induktanz', arabic: 'المحاثة', sentences: [{ german: 'Die Induktanz steigt.', arabic: 'المحاثة ترتفع.' }, { german: 'Die Spule arbeitet.', arabic: 'الملف يعمل.' }, { german: 'Das Netz hält.', arabic: 'الشبكة ثابتة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Resistanz', arabic: 'المقاومة / المناعة', sentences: [{ german: 'Die Resistanz hilft.', arabic: 'المقاومة تفيد.' }, { german: 'Die Zellen schützen.', arabic: 'الخلايا تحمي.' }, { german: 'Das System hält.', arabic: 'النظام صامد.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Observanz', arabic: 'الالتزام بالطقوس / المراعاة', sentences: [{ german: 'Die Regeln gelten.', arabic: 'القواعد سارية.' }, { german: 'Die Feier beginnt.', arabic: 'الاحتفال يبدأ.' }, { german: 'Das Jahr läuft.', arabic: 'العام مستمر.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Kapazitanz', arabic: 'السعة / الممانعة السعوية', sentences: [{ german: 'Die Werte stimmen.', arabic: 'القيم صحيحة.' }, { german: 'Die Leitung steht.', arabic: 'الدائرة جاهزة.' }, { german: 'Das Signal läuft.', arabic: 'الإشارة تسري.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Invarianz', arabic: 'الثبات / اللا تغير', sentences: [{ german: 'Die Invarianz ist wichtig.', arabic: 'الثبات مهم.' }, { german: 'Die Größe bleibt.', arabic: 'المقدار ثابت.' }, { german: 'Das Gesetz gilt.', arabic: 'القانون سارٍ.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Reaktanz', arabic: 'المفاعلة', sentences: [{ german: 'Die Reaktanz sinkt.', arabic: 'المفاعلة تنخفض.' }, { german: 'Die Werte ändern sich.', arabic: 'القيم تتغير.' }, { german: 'Das Labor prüft.', arabic: 'المختبر يفحص.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -anz) — مصطلحات إضافية', german: 'die Konkordanz', arabic: 'التطابق / التوافق', sentences: [{ german: 'Die Konkordanz ist klar.', arabic: 'التوافق واضح.' }, { german: 'Die Listen passen.', arabic: 'القوائم متطابقة.' }, { german: 'Das Ergebnis steht.', arabic: 'النتيجة مؤكدة.' }] }
];

export default function DieAnzWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('anz') && noun.length > 3;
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
      if (lower.endsWith('anz') && core.length > 3) {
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

  const filteredData = anzWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -anz)</h1>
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