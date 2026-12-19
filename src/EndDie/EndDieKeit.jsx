import React, { useState } from 'react';

const pureKeitOnlyData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -keit) — مشاعر وحالات', german: 'die Traurigkeit', arabic: 'الحزن', sentences: [{ german: 'Die Traurigkeit vergeht.', arabic: 'الحزن يزول.' }, { german: 'Die Freunde helfen.', arabic: 'الأصدقاء يساعدون.' }, { german: 'Das Gespräch tröstet.', arabic: 'الحديث يواسي.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -keit) — مشاعر وحالات', german: 'die Einsamkeit', arabic: 'الوحدة / العزلة', sentences: [{ german: 'Die Einsamkeit drückt manchmal.', arabic: 'الوحدة تثقل أحيانًا.' }, { german: 'Die Stadt ist laut.', arabic: 'المدينة صاخبة.' }, { german: 'Das Buch begleitet.', arabic: 'الكتاب يؤنس.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -keit) — مشاعر وحالات', german: 'die Dankbarkeit', arabic: 'الامتنان', sentences: [{ german: 'Die Dankbarkeit bleibt.', arabic: 'الامتنان يبقى.' }, { german: 'Die Hilfe war groß.', arabic: 'المساعدة كانت كبيرة.' }, { german: 'Das Wort zählt.', arabic: 'الكلمة لها قيمة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -keit) — مشاعر وحالات', german: 'die Fähigkeit', arabic: 'القدرة / الكفاءة', sentences: [{ german: 'Die Fähigkeit wächst.', arabic: 'القدرة تنمو.' }, { german: 'Die Übung hilft.', arabic: 'التدريب يفيد.' }, { german: 'Das Team lernt.', arabic: 'الفريق يتعلم.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -keit) — مشاعر وحالات', german: 'die Möglichkeit', arabic: 'الإمكانية / الفرصة', sentences: [{ german: 'Die Möglichkeit besteht.', arabic: 'الإمكانية قائمة.' }, { german: 'Die Lösung ist nah.', arabic: 'الحل قريب.' }, { german: 'Das Portal hilft.', arabic: 'البوابة تساعد.' }] },

  { id: 6, categoryNum: 2, categoryTitle: 'نهاية (die -keit) — مهارات وقياس', german: 'die Schnelligkeit', arabic: 'السرعة', sentences: [{ german: 'Die Schnelligkeit zählt.', arabic: 'السرعة مهمة.' }, { german: 'Die App lädt fix.', arabic: 'التطبيق يفتح بسرعة.' }, { german: 'Das Netz läuft.', arabic: 'الشبكة تعمل.' }] },
  { id: 7, categoryNum: 2, categoryTitle: 'نهاية (die -keit) — مهارات وقياس', german: 'die Genauigkeit', arabic: 'الدقة', sentences: [{ german: 'Die Genauigkeit ist hoch.', arabic: 'الدقة عالية.' }, { german: 'Die Daten stimmen.', arabic: 'البيانات صحيحة.' }, { german: 'Das Gerät misst.', arabic: 'الجهاز يقيس.' }] },
  { id: 8, categoryNum: 2, categoryTitle: 'نهاية (die -keit) — مهارات وقياس', german: 'die Pünktlichkeit', arabic: 'الالتزام بالموعد', sentences: [{ german: 'Die Pünktlichkeit ist wichtig.', arabic: 'الالتزام بالموعد مهم.' }, { german: 'Die Bahn fährt ab.', arabic: 'القطار ينطلق.' }, { german: 'Der Termin steht.', arabic: 'الموعد مؤكد.' }] },
  { id: 9, categoryNum: 2, categoryTitle: 'نهاية (die -keit) — مهارات وقياس', german: 'die Zuverlässigkeit', arabic: 'الموثوقية / الاعتمادية', sentences: [{ german: 'Die Zuverlässigkeit überzeugt.', arabic: 'الموثوقية مقنعة.' }, { german: 'Die Arbeit steht.', arabic: 'العمل مضبوط.' }, { german: 'Das System hält.', arabic: 'النظام صامد.' }] },
  { id: 10, categoryNum: 2, categoryTitle: 'نهاية (die -keit) — مهارات وقياس', german: 'die Wirksamkeit', arabic: 'الفاعلية', sentences: [{ german: 'Die Wirksamkeit ist belegt.', arabic: 'الفاعلية مثبتة.' }, { german: 'Die Methode hilft.', arabic: 'الطريقة تساعد.' }, { german: 'Das Ergebnis passt.', arabic: 'النتيجة مناسبة.' }] },
  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -keit) — مهارات وقياس', german: 'die Flüssigkeit', arabic: 'السائل / الطلاقة', sentences: [{ german: 'Die Flüssigkeit ist klar.', arabic: 'السائل صافٍ.' }, { german: 'Die Rede fließt.', arabic: 'الكلام منساب.' }, { german: 'Das Glas ist voll.', arabic: 'الكوب ممتلئ.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -keit) — مهارات وقياس', german: 'die Beweglichkeit', arabic: 'المرونة الحركية', sentences: [{ german: 'Die Beweglichkeit steigt.', arabic: 'المرونة تزيد.' }, { german: 'Die Übung dehnt.', arabic: 'التمرين يمدد.' }, { german: 'Das Training hilft.', arabic: 'التدريب مفيد.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -keit) — مهارات وقياس', german: 'die Selbstständigkeit', arabic: 'الاستقلالية', sentences: [{ german: 'Die Selbstständigkeit wächst.', arabic: 'الاستقلالية تكبر.' }, { german: 'Die Planung hilft.', arabic: 'التخطيط يساعد.' }, { german: 'Das Ziel steht.', arabic: 'الهدف واضح.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -keit) — مهارات وقياس', german: 'die Dauerhaftigkeit', arabic: 'الاستدامة / الديمومة', sentences: [{ german: 'Die Dauerhaftigkeit zählt.', arabic: 'الاستدامة مهمة.' }, { german: 'Die Qualität stimmt.', arabic: 'الجودة ممتازة.' }, { german: 'Das Material hält.', arabic: 'الخامة متينة.' }] },

  { id: 15, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Geschwindigkeit', arabic: 'السرعة (فيزياء وتقنية)', sentences: [{ german: 'Die Geschwindigkeit ist hoch.', arabic: 'السرعة عالية.' }, { german: 'Die Leitung läuft.', arabic: 'الخط شغال.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }] },
  { id: 16, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Häufigkeit', arabic: 'التكرار / المعدل', sentences: [{ german: 'Die Häufigkeit sinkt.', arabic: 'التكرار يقل.' }, { german: 'Die Daten zeigen es.', arabic: 'البيانات توضحه.' }, { german: 'Das Modell passt.', arabic: 'النموذج مناسب.' }] },
  { id: 17, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Wahrscheinlichkeit', arabic: 'الاحتمالية', sentences: [{ german: 'Die Wahrscheinlichkeit wächst.', arabic: 'الاحتمالية تزيد.' }, { german: 'Die Analyse läuft.', arabic: 'التحليل مستمر.' }, { german: 'Das Ergebnis steht.', arabic: 'النتيجة جاهزة.' }] },
  { id: 18, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Nachhaltigkeit', arabic: 'الاستدامة', sentences: [{ german: 'Die Nachhaltigkeit zählt.', arabic: 'الاستدامة مهمة.' }, { german: 'Die Planung hilft.', arabic: 'التخطيط يساعد.' }, { german: 'Das Konzept trägt.', arabic: 'المفهوم ناجح.' }] },
  { id: 19, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Zugänglichkeit', arabic: 'إمكانية الوصول', sentences: [{ german: 'Die Zugänglichkeit ist gut.', arabic: 'إمكانية الوصول جيدة.' }, { german: 'Die Seite lädt.', arabic: 'الصفحة تفتح.' }, { german: 'Das Menü ist klar.', arabic: 'القائمة واضحة.' }] },
  { id: 20, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Sichtbarkeit', arabic: 'الوضوح البصري / الظهور', sentences: [{ german: 'Die Sichtbarkeit steigt.', arabic: 'الظهور يزيد.' }, { german: 'Die Farbe hilft.', arabic: 'اللون يساعد.' }, { german: 'Das Schild leuchtet.', arabic: 'اللافتة مضاءة.' }] },
  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Lesbarkeit', arabic: 'سهولة القراءة', sentences: [{ german: 'Die Lesbarkeit ist hoch.', arabic: 'سهولة القراءة عالية.' }, { german: 'Die Schrift ist klar.', arabic: 'الخط واضح.' }, { german: 'Das Layout passt.', arabic: 'التنسيق مناسب.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Bedienbarkeit', arabic: 'سهولة الاستخدام', sentences: [{ german: 'Die Bedienbarkeit überzeugt.', arabic: 'سهولة الاستخدام مقنعة.' }, { german: 'Die Tasten reagieren.', arabic: 'الأزرار تستجيب.' }, { german: 'Das Tool hilft.', arabic: 'الأداة مفيدة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Ähnlichkeit', arabic: 'التشابه', sentences: [{ german: 'Die Ähnlichkeit fällt auf.', arabic: 'التشابه واضح.' }, { german: 'Die Form passt.', arabic: 'الشكل متقارب.' }, { german: 'Das Muster bleibt.', arabic: 'النمط ثابت.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Einmaligkeit', arabic: 'التفرد', sentences: [{ german: 'Die Einmaligkeit bleibt.', arabic: 'التفرد باقٍ.' }, { german: 'Die Idee ist neu.', arabic: 'الفكرة جديدة.' }, { german: 'Das Werk wirkt.', arabic: 'العمل مؤثر.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -keit) — علوم وتقنية ومفاهيم', german: 'die Verlässlichkeit', arabic: 'الموثوقية العملية', sentences: [{ german: 'Die Verlässlichkeit hilft.', arabic: 'الموثوقية تساعد.' }, { german: 'Die Daten stimmen.', arabic: 'البيانات دقيقة.' }, { german: 'Das System steht.', arabic: 'النظام ثابت.' }] }
];

export default function DiePureKeitPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('keit') && noun.length > 4;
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
      if (lower.endsWith('keit') && core.length > 4) {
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

  const filteredData = pureKeitOnlyData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -keit صافية)</h1>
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