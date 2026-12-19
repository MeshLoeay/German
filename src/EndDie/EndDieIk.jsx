import React, { useState } from 'react';

const ikWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Mathematik', arabic: 'الرياضيات', sentences: [{ german: 'Die Mathematik hilft beim Denken.', arabic: 'الرياضيات تساعد في التفكير.' }, { german: 'Die Zahlen stimmen.', arabic: 'الأرقام صحيحة.' }, { german: 'Das Modell steht.', arabic: 'النموذج جاهز.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Physik', arabic: 'الفيزياء', sentences: [{ german: 'Die Physik erklärt Kräfte.', arabic: 'الفيزياء تفسر القوى.' }, { german: 'Die Formel passt.', arabic: 'المعادلة مناسبة.' }, { german: 'Das Experiment läuft.', arabic: 'التجربة مستمرة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Informatik', arabic: 'المعلوماتية / علوم الحاسب', sentences: [{ german: 'Die Informatik wächst schnell.', arabic: 'المعلوماتية تتطور بسرعة.' }, { german: 'Die App läuft.', arabic: 'التطبيق يعمل.' }, { german: 'Das System steht.', arabic: 'النظام ثابت.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Mechanik', arabic: 'الميكانيكا', sentences: [{ german: 'Die Mechanik ist präzise.', arabic: 'الميكانيكا دقيقة.' }, { german: 'Die Teile greifen.', arabic: 'الأجزاء مترابطة.' }, { german: 'Das Rad dreht.', arabic: 'العجلة تدور.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Elektronik', arabic: 'الإلكترونيات', sentences: [{ german: 'Die Elektronik reagiert fix.', arabic: 'الإلكترونيات تستجيب بسرعة.' }, { german: 'Die Platine sitzt.', arabic: 'اللوحة مثبتة.' }, { german: 'Das Gerät startet.', arabic: 'الجهاز يبدأ.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Akustik', arabic: 'الصوتيات', sentences: [{ german: 'Die Akustik ist klar.', arabic: 'الصوتيات واضحة.' }, { german: 'Die Halle klingt gut.', arabic: 'القاعة صوتها ممتاز.' }, { german: 'Das Mikrofon steht.', arabic: 'الميكروفون جاهز.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Optik', arabic: 'البصريات', sentences: [{ german: 'Die Optik ist scharf.', arabic: 'البصريات حادة الوضوح.' }, { german: 'Die Linse passt.', arabic: 'العدسة مناسبة.' }, { german: 'Das Bild leuchtet.', arabic: 'الصورة مضاءة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Robotik', arabic: 'الروبوتات', sentences: [{ german: 'Die Robotik hilft im Werk.', arabic: 'الروبوتات تساعد في المصنع.' }, { german: 'Die Arme arbeiten.', arabic: 'الأذرع تعمل.' }, { german: 'Das Tempo stimmt.', arabic: 'السرعة مناسبة.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Genetik', arabic: 'علم الوراثة', sentences: [{ german: 'Die Genetik forscht tief.', arabic: 'علم الوراثة يبحث بعمق.' }, { german: 'Die Daten helfen.', arabic: 'البيانات تساعد.' }, { german: 'Das Labor prüft.', arabic: 'المختبر يفحص.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -ik) — علوم وتخصصات ومجالات', german: 'die Diagnostik', arabic: 'التشخيص الطبي', sentences: [{ german: 'Die Diagnostik ist genau.', arabic: 'التشخيص دقيق.' }, { german: 'Die Werte liegen vor.', arabic: 'القراءات متاحة.' }, { german: 'Das Team berät.', arabic: 'الفريق يناقش.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Musik', arabic: 'الموسيقى', sentences: [{ german: 'Die Musik beruhigt.', arabic: 'الموسيقى تهدئ الأعصاب.' }, { german: 'Die Töne passen.', arabic: 'النغمات متناسقة.' }, { german: 'Das Lied läuft.', arabic: 'الأغنية شغالة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Grafik', arabic: 'الجرافيك / التصميم البياني', sentences: [{ german: 'Die Grafik ist sauber.', arabic: 'الجرافيك نظيف.' }, { german: 'Die Farben wirken.', arabic: 'الألوان مؤثرة.' }, { german: 'Das Layout steht.', arabic: 'التنسيق جاهز.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Keramik', arabic: 'الخزف / السيراميك', sentences: [{ german: 'Die Keramik glänzt.', arabic: 'الخزف يلمع.' }, { german: 'Die Schale ist glatt.', arabic: 'الوعاء ناعم.' }, { german: 'Das Regal trägt.', arabic: 'الرف يتحمل.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Ästhetik', arabic: 'الجماليات', sentences: [{ german: 'Die Ästhetik fällt auf.', arabic: 'الجماليات واضحة.' }, { german: 'Die Kanten sind weich.', arabic: 'الحواف ناعمة.' }, { german: 'Das UI wirkt.', arabic: 'الواجهة جذابة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Rhetorik', arabic: 'البلاغة / الخطابة', sentences: [{ german: 'Die Rhetorik überzeugt.', arabic: 'البلاغة مقنعة.' }, { german: 'Die Worte sitzen.', arabic: 'الكلمات في محلها.' }, { german: 'Das Publikum hört.', arabic: 'الجمهور يستمع.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Dramatik', arabic: 'الدراما / الطابع الدرامي', sentences: [{ german: 'Die Dramatik steigt.', arabic: 'الدراما تتصاعد.' }, { german: 'Die Szene fesselt.', arabic: 'المشهد يشد الانتباه.' }, { german: 'Das Ende naht.', arabic: 'النهاية تقترب.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Didaktik', arabic: 'علم التدريس / الديداكتيك', sentences: [{ german: 'Die Didaktik hilft beim Lernen.', arabic: 'علم التدريس يسهل التعلم.' }, { german: 'Die Schritte sind klar.', arabic: 'الخطوات واضحة.' }, { german: 'Das Heft passt.', arabic: 'الدفتر مناسب.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Mimik', arabic: 'تعابير الوجه', sentences: [{ german: 'Die Mimik zeigt alles.', arabic: 'تعابير الوجه توضح كل شيء.' }, { german: 'Die Augen sprechen.', arabic: 'العيون تتحدث.' }, { german: 'Das Bild bleibt.', arabic: 'المشهد راسخ.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Akrobatik', arabic: 'الألعاب البهلوانية', sentences: [{ german: 'Die Akrobatik staunt.', arabic: 'الألعاب البهلوانية مذهلة.' }, { german: 'Die Sprünge klappen.', arabic: 'القفزات ناجحة.' }, { german: 'Das Zelt bebt.', arabic: 'الخيمة تشتعل حماسًا.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -ik) — فنون وثقافة وموسيقى', german: 'die Linguistik', arabic: 'علم اللغويات', sentences: [{ german: 'Die Linguistik prüft Sprache.', arabic: 'علم اللغويات يدرس اللغة.' }, { german: 'Die Regeln zeigen sich.', arabic: 'القواعد تظهر بوضوح.' }, { german: 'Das Wörterbuch hilft.', arabic: 'القاموس يساعد.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Logik', arabic: 'المنطق', sentences: [{ german: 'Die Logik ist klar.', arabic: 'المنطق واضح.' }, { german: 'Die Schritte folgen.', arabic: 'الخطوات متسلسلة.' }, { german: 'Das Ergebnis passt.', arabic: 'النتيجة صحيحة.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Taktik', arabic: 'التكتيك', sentences: [{ german: 'Die Taktik greift.', arabic: 'التكتيك ناجح.' }, { german: 'Die Spieler laufen.', arabic: 'اللاعبون يتحركون.' }, { german: 'Das Tor fällt.', arabic: 'الهدف يأتي.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Technik', arabic: 'التقنية / الأسلوب الفني', sentences: [{ german: 'Die Technik hilft.', arabic: 'التقنية تساعد.' }, { german: 'Die Tools laufen.', arabic: 'الأدوات تعمل.' }, { german: 'Das Setup steht.', arabic: 'الإعداد جاهز.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Kritik', arabic: 'النقد', sentences: [{ german: 'Die Kritik ist fair.', arabic: 'النقد منصف.' }, { german: 'Die Hinweise helfen.', arabic: 'الملاحظات تفيد.' }, { german: 'Das Team lernt.', arabic: 'الفريق يتعلم.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Politik', arabic: 'السياسة', sentences: [{ german: 'Die Politik diskutiert.', arabic: 'السياسة تناقش.' }, { german: 'Die Gesetze gelten.', arabic: 'القوانين سارية.' }, { german: 'Das Land plant.', arabic: 'البلد يخطط.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Ethik', arabic: 'الأخلاقيات', sentences: [{ german: 'Die Ethik leitet uns.', arabic: 'الأخلاقيات توجهنا.' }, { german: 'Die Regeln schützen.', arabic: 'القواعد تحمي.' }, { german: 'Das Vertrauen wächst.', arabic: 'الثقة تنمو.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Grammatik', arabic: 'القواعد النحوية', sentences: [{ german: 'Die Grammatik hilft sehr.', arabic: 'القواعد النحوية مفيدة جدًا.' }, { german: 'Die Fälle stimmen.', arabic: 'الحالات الإعرابية صحيحة.' }, { german: 'Das Beispiel klärt.', arabic: 'المثال يوضح.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Dynamik', arabic: 'الديناميكية', sentences: [{ german: 'Die Dynamik steigt.', arabic: 'الديناميكية ترتفع.' }, { german: 'Die Runde lebt.', arabic: 'الجلسة نشطة.' }, { german: 'Das Projekt zieht an.', arabic: 'المشروع يتسارع.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Statik', arabic: 'الاستاتيكا / الاتزان الإنشائي', sentences: [{ german: 'Die Statik hält.', arabic: 'الاتزان الإنشائي سليم.' }, { german: 'Die Säulen tragen.', arabic: 'الأعمدة تتحمل.' }, { german: 'Das Haus steht.', arabic: 'المبنى ثابت.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -ik) — تفكير وتخطيط وإدارة', german: 'die Metrik', arabic: 'العروض / الوزن الشعري', sentences: [{ german: 'Die Metrik klingt rund.', arabic: 'الوزن منضبط.' }, { german: 'Die Verse fließen.', arabic: 'الأبيات تنساب.' }, { german: 'Das Buch gefällt.', arabic: 'الكتاب يعجب القراء.' }] }
];

export default function DieIkWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('ik') && noun.length > 2;
      const stem = hasEnding ? noun.slice(0, -2) : noun;
      const ending = hasEnding ? noun.slice(-2) : '';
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
      if (lower.endsWith('ik') && core.length > 2) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -2)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-2)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = ikWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -ik)</h1>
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