import React, { useState } from 'react';

const ieWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Biologie', arabic: 'علم الأحياء', sentences: [{ german: 'Die Biologie erklärt das Leben.', arabic: 'علم الأحياء يفسر الحياة.' }, { german: 'Die Zellen wachsen.', arabic: 'الخلايا تنمو.' }, { german: 'Das Labor prüft.', arabic: 'المختبر يفحص.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Chemie', arabic: 'الكيمياء', sentences: [{ german: 'Die Chemie untersucht Stoffe.', arabic: 'الكيمياء تدرس المواد.' }, { german: 'Die Reaktion läuft.', arabic: 'التفاعل يحدث.' }, { german: 'Das Glas ist sauber.', arabic: 'الكأس نظيف.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Geografie', arabic: 'الجغرافيا', sentences: [{ german: 'Die Geografie zeigt Länder.', arabic: 'الجغرافيا توضح البلدان.' }, { german: 'Die Karte ist klar.', arabic: 'الخريطة واضحة.' }, { german: 'Das Tal liegt tief.', arabic: 'الوادي منخفض.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Psychologie', arabic: 'علم النفس', sentences: [{ german: 'Die Psychologie hilft verstehen.', arabic: 'علم النفس يساعد على الفهم.' }, { german: 'Die Fragen sind tief.', arabic: 'الأسئلة عميقة.' }, { german: 'Das Gespräch wirkt.', arabic: 'الحوار مؤثر.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Soziologie', arabic: 'علم الاجتماع', sentences: [{ german: 'Die Soziologie prüft Gruppen.', arabic: 'علم الاجتماع يدرس الجماعات.' }, { german: 'Die Trends ändern sich.', arabic: 'الاتجاهات تتغير.' }, { german: 'Das Thema bleibt.', arabic: 'الموضوع مستمر.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Philosophie', arabic: 'الفلسفة', sentences: [{ german: 'Die Philosophie fragt nach Sinn.', arabic: 'الفلسفة تبحث عن المعنى.' }, { german: 'Die Ideen bleiben.', arabic: 'الأفكار تبقى.' }, { german: 'Das Buch inspiriert.', arabic: 'الكتاب يلهم.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Ökologie', arabic: 'علم البيئة', sentences: [{ german: 'Die Ökologie schützt Natur.', arabic: 'علم البيئة يحمي الطبيعة.' }, { german: 'Die Wälder atmen.', arabic: 'الغابات تتنفس.' }, { german: 'Das Klima zählt.', arabic: 'المناخ مهم.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Astronomie', arabic: 'علم الفلك', sentences: [{ german: 'Die Astronomie misst Sterne.', arabic: 'علم الفلك يقيس النجوم.' }, { german: 'Die Nacht ist klar.', arabic: 'الليل صافٍ.' }, { german: 'Das Teleskop zeigt.', arabic: 'التلسكوب يظهر.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Archäologie', arabic: 'علم الآثار', sentences: [{ german: 'Die Archäologie gräbt altes.', arabic: 'علم الآثار ينقب عن القديم.' }, { german: 'Die Funde helfen.', arabic: 'الاكتشافات تفيد.' }, { german: 'Das Museum zeigt.', arabic: 'المتحف يعرض.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -ie) — علوم وتخصصات ومعرفة', german: 'die Pathologie', arabic: 'علم الأمراض', sentences: [{ german: 'Die Pathologie prüft Gewebe.', arabic: 'علم الأمراض يفحص الأنسجة.' }, { german: 'Die Berichte stehen.', arabic: 'التقارير جاهزة.' }, { german: 'Das Team berät.', arabic: 'الفريق يناقش.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Therapie', arabic: 'العلاج', sentences: [{ german: 'Die Therapie hilft gut.', arabic: 'العلاج مفيد جدًا.' }, { german: 'Die Übungen laufen.', arabic: 'التمارين مستمرة.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Chirurgie', arabic: 'الجراحة', sentences: [{ german: 'Die Chirurgie braucht Ruhe.', arabic: 'الجراحة تحتاج هدوءًا.' }, { german: 'Die Ärzte planen.', arabic: 'الأطباء يخططون.' }, { german: 'Das Team steht.', arabic: 'الفريق جاهز.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Allergie', arabic: 'الحساسية', sentences: [{ german: 'Die Allergie nervt oft.', arabic: 'الحساسية تزعج كثيرًا.' }, { german: 'Die Luft ist trocken.', arabic: 'الهواء جاف.' }, { german: 'Das Spray hilft.', arabic: 'البخاخ يساعد.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Epilepsie', arabic: 'الصرع', sentences: [{ german: 'Die Epilepsie wird behandelt.', arabic: 'يتم علاج الصرع.' }, { german: 'Die Kontrolle läuft.', arabic: 'المتابعة مستمرة.' }, { german: 'Das Medikament wirkt.', arabic: 'الدواء فعال.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Anästhesie', arabic: 'التخدير', sentences: [{ german: 'Die Anästhesie wirkt schnell.', arabic: 'التخدير يبدأ بسرعة.' }, { german: 'Die Werte passen.', arabic: 'المؤشرات مناسبة.' }, { german: 'Das Gerät piept.', arabic: 'الجهاز يصدر صوتًا.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Hygiene', arabic: 'النظافة الصحية', sentences: [{ german: 'Die Hygiene schützt alle.', arabic: 'النظافة الصحية تحمي الجميع.' }, { german: 'Die Hände sind sauber.', arabic: 'الأيدي نظيفة.' }, { german: 'Das Wasser fließt.', arabic: 'الماء جارٍ.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Radiologie', arabic: 'الأشعة', sentences: [{ german: 'Die Radiologie liefert Bilder.', arabic: 'قسم الأشعة يخرج الصور.' }, { german: 'Die Aufnahme ist klar.', arabic: 'الصورة واضحة.' }, { german: 'Das Büro schickt.', arabic: 'المكتب يرسل.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Pharmazie', arabic: 'الصيدلة', sentences: [{ german: 'Die Pharmazie prüft Dosen.', arabic: 'الصيدلة تراجع الجرعات.' }, { german: 'Die Regale sind voll.', arabic: 'الأرفف ممتلئة.' }, { german: 'Das Rezept stimmt.', arabic: 'الوصفة صحيحة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Anatomie', arabic: 'التشريح', sentences: [{ german: 'Die Anatomie ist grundlegend.', arabic: 'التشريح أساسي.' }, { german: 'Die Modelle helfen.', arabic: 'المجسمات تساعد.' }, { german: 'Das Buch zeigt es.', arabic: 'الكتاب يوضحه.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -ie) — صحة وطب وعناية', german: 'die Physiotherapie', arabic: 'العلاج الطبيعي', sentences: [{ german: 'Die Physiotherapie stärkt.', arabic: 'العلاج الطبيعي يقوّي.' }, { german: 'Die Muskeln lockern.', arabic: 'العضلات تسترخي.' }, { german: 'Das Training hilft.', arabic: 'التدريب مفيد.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Energie', arabic: 'الطاقة', sentences: [{ german: 'Die Energie reicht heute.', arabic: 'الطاقة كافية اليوم.' }, { german: 'Die Sonne scheint.', arabic: 'الشمس ساطعة.' }, { german: 'Das Netz läuft.', arabic: 'الشبكة تعمل.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Fantasie', arabic: 'الخيال', sentences: [{ german: 'Die Fantasie hat Grenzen.', arabic: 'الخيال بلا حدود.' }, { german: 'Die Ideen fliegen.', arabic: 'الأفكار تنطلق.' }, { german: 'Das Bild entsteht.', arabic: 'المشهد يتكون.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Strategie', arabic: 'الاستراتيجية', sentences: [{ german: 'Die Strategie ist klar.', arabic: 'الاستراتيجية واضحة.' }, { german: 'Die Schritte passen.', arabic: 'الخطوات مناسبة.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Galerie', arabic: 'المعرض الفني', sentences: [{ german: 'Die Galerie öffnet früh.', arabic: 'المعرض يفتح مبكرًا.' }, { german: 'Die Bilder leuchten.', arabic: 'اللوحات مضاءة.' }, { german: 'Das Publikum kommt.', arabic: 'الجمهور يحضر.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Harmonie', arabic: 'الانسجام / التناغم', sentences: [{ german: 'Die Harmonie hilft uns.', arabic: 'الانسجام يساعدنا.' }, { german: 'Die Farben passen.', arabic: 'الألوان متناغمة.' }, { german: 'Das Team stimmt.', arabic: 'الفريق متوافق.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Kategorie', arabic: 'الفئة / التصنيف', sentences: [{ german: 'Die Kategorie passt gut.', arabic: 'الفئة مناسبة جدًا.' }, { german: 'Die Karten sortieren.', arabic: 'البطاقات تترتب.' }, { german: 'Das Menü zeigt.', arabic: 'القائمة تعرض.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Garantie', arabic: 'الضمان', sentences: [{ german: 'Die Garantie gilt zwei Jahre.', arabic: 'الضمان سارٍ لعامين.' }, { german: 'Die Rechnung liegt vor.', arabic: 'الفاتورة موجودة.' }, { german: 'Das Gerät läuft.', arabic: 'الجهاز يعمل.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Kopie', arabic: 'النسخة', sentences: [{ german: 'Die Kopie ist scharf.', arabic: 'النسخة واضحة.' }, { german: 'Die Seiten stimmen.', arabic: 'الصفحات مطابقة.' }, { german: 'Das Blatt liegt hier.', arabic: 'الورقة هنا.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Melodie', arabic: 'اللحن', sentences: [{ german: 'Die Melodie bleibt im Kopf.', arabic: 'اللحن يعلق في الذهن.' }, { german: 'Die Gitarre klingt.', arabic: 'الجيتار يعزف.' }, { german: 'Das Lied endet.', arabic: 'الأغنية تنتهي.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -ie) — حياة وإدارة وتقنية', german: 'die Theorie', arabic: 'النظرية', sentences: [{ german: 'Die Theorie ist einfach.', arabic: 'النظرية بسيطة.' }, { german: 'Die Praxis folgt.', arabic: 'التطبيق يأتي بعدها.' }, { german: 'Das Beispiel hilft.', arabic: 'المثال يوضح.' }] }
];

export default function DieIeWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('ie') && noun.length > 2;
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
      if (lower.endsWith('ie') && core.length > 2) {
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

  const filteredData = ieWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -ie)</h1>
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