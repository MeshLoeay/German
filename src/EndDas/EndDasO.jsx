import React, { useState } from 'react';

const oWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Auto', arabic: 'السيارة', sentences: [{ german: 'Das Auto parkt vor dem Haus.', arabic: 'السيارة متوقفة أمام المنزل.' }, { german: 'Das Auto fährt leise.', arabic: 'السيارة تسير بهدوء.' }, { german: 'Das Kennzeichen ist neu.', arabic: 'اللوحة جديدة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Kino', arabic: 'السينما', sentences: [{ german: 'Das Kino beginnt um acht.', arabic: 'السينما تبدأ الثامنة.' }, { german: 'Das Kino ist fast voll.', arabic: 'القاعة شبه ممتلئة.' }, { german: 'Das Ticket liegt bereit.', arabic: 'التذكرة جاهزة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Radio', arabic: 'الراديو', sentences: [{ german: 'Das Radio läuft morgens.', arabic: 'الراديو يعمل صباحًا.' }, { german: 'Das Signal ist klar.', arabic: 'الإشارة واضحة.' }, { german: 'Das Zimmer ist ruhig.', arabic: 'الغرفة هادئة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Foto', arabic: 'الصورة الفوتوغرافية', sentences: [{ german: 'Das Foto ist sehr scharf.', arabic: 'الصورة واضحة جدًا.' }, { german: 'Das Album liegt offen.', arabic: 'الألبوم مفتوح.' }, { german: 'Das Licht passt.', arabic: 'الإضاءة مناسبة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Konto', arabic: 'الحساب البنكي', sentences: [{ german: 'Das Konto ist aktiv.', arabic: 'الحساب نشط.' }, { german: 'Das Geld kommt pünktlich.', arabic: 'المال يصل في موعده.' }, { german: 'Das Passwort ist sicher.', arabic: 'كلمة المرور آمنة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Motto', arabic: 'الشعار / المبدأ', sentences: [{ german: 'Das Motto lautet: dranbleiben.', arabic: 'الشعار هو: الاستمرار.' }, { german: 'Das Plakat zeigt es.', arabic: 'الملصق يوضحه.' }, { german: 'Das Team stimmt zu.', arabic: 'الفريق يوافق.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Tempo', arabic: 'السرعة / الإيقاع', sentences: [{ german: 'Das Tempo ist hoch.', arabic: 'الإيقاع سريع.' }, { german: 'Das Ziel bleibt klar.', arabic: 'الهدف واضح.' }, { german: 'Das Training läuft.', arabic: 'التدريب مستمر.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Casino', arabic: 'الكازينو / صالة الألعاب', sentences: [{ german: 'Das Casino öffnet abends.', arabic: 'يفتح مساءً.' }, { german: 'Das Gebäude ist alt.', arabic: 'المبنى قديم.' }, { german: 'Das Licht ist hell.', arabic: 'الإضاءة ساطعة.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Studio', arabic: 'الاستوديو', sentences: [{ german: 'Das Studio ist modern.', arabic: 'الاستوديو حديث.' }, { german: 'Das Mikrofon steht bereit.', arabic: 'الميكروفون جاهز.' }, { german: 'Das Projekt startet.', arabic: 'المشروع يبدأ.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -o) — الأشهر واليومي', german: 'das Logo', arabic: 'الشعار البصري', sentences: [{ german: 'Das Logo ist schlicht.', arabic: 'الشعار بسيط.' }, { german: 'Das Design passt gut.', arabic: 'التصميم مناسب.' }, { german: 'Das Brand wächst.', arabic: 'العلامة تنمو.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Video', arabic: 'الفيديو', sentences: [{ german: 'Das Video lädt schnell.', arabic: 'الفيديو يُحمّل بسرعة.' }, { german: 'Das Bild ist klar.', arabic: 'الصورة واضحة.' }, { german: 'Das Thema passt.', arabic: 'الموضوع مناسب.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Audio', arabic: 'الصوت / المقطع الصوتي', sentences: [{ german: 'Das Audio klingt sauber.', arabic: 'الصوت نقي.' }, { german: 'Das File ist klein.', arabic: 'الملف صغير.' }, { german: 'Das Gerät spielt es.', arabic: 'الجهاز يشغّله.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Memo', arabic: 'المذكرة السريعة', sentences: [{ german: 'Das Memo liegt am Tisch.', arabic: 'المذكرة على الطاولة.' }, { german: 'Das Datum steht oben.', arabic: 'التاريخ في الأعلى.' }, { german: 'Das Team liest es.', arabic: 'الفريق يقرأها.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Porto', arabic: 'أجرة البريد', sentences: [{ german: 'Das Porto ist bezahlt.', arabic: 'الأجرة مدفوعة.' }, { german: 'Das Paket geht raus.', arabic: 'الطرد يخرج.' }, { german: 'Das Etikett klebt.', arabic: 'الملصق مثبت.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Risiko', arabic: 'المخاطرة', sentences: [{ german: 'Das Risiko ist klein.', arabic: 'المخاطرة قليلة.' }, { german: 'Das Team prüft es.', arabic: 'الفريق يفحصها.' }, { german: 'Das Ziel bleibt.', arabic: 'الهدف باقٍ.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Saldo', arabic: 'الرصيد', sentences: [{ german: 'Das Saldo ist positiv.', arabic: 'الرصيد موجب.' }, { german: 'Das Konto zeigt es.', arabic: 'الحساب يظهره.' }, { german: 'Das Jahr endet.', arabic: 'السنة تنتهي.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Dispo', arabic: 'السحب على المكشوف', sentences: [{ german: 'Das Dispo ist begrenzt.', arabic: 'الحد محدود.' }, { german: 'Das Konto warnt.', arabic: 'الحساب ينبّه.' }, { german: 'Das Gespräch hilft.', arabic: 'المراجعة تساعد.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Solo', arabic: 'عزف/أداء منفرد', sentences: [{ german: 'Das Solo dauert kurz.', arabic: 'الأداء قصير.' }, { german: 'Das Publikum hört zu.', arabic: 'الجمهور يستمع.' }, { german: 'Das Licht fokussiert.', arabic: 'الإضاءة تتركز.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Trio', arabic: 'الثلاثي', sentences: [{ german: 'Das Trio spielt live.', arabic: 'الثلاثي يعزف مباشرًا.' }, { german: 'Das Konzert beginnt.', arabic: 'الحفل يبدأ.' }, { german: 'Das Programm steht.', arabic: 'البرنامج جاهز.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -o) — تقنية وإعلام وتجارة', german: 'das Duo', arabic: 'الثنائي', sentences: [{ german: 'Das Duo harmoniert.', arabic: 'الثنائي متناغم.' }, { german: 'Das Stück ist neu.', arabic: 'المقطوعة جديدة.' }, { german: 'Das Applaus folgt.', arabic: 'التصفيق يتبع.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Piano', arabic: 'البيانو', sentences: [{ german: 'Das Piano steht im Saal.', arabic: 'البيانو في القاعة.' }, { german: 'Das Holz glänzt.', arabic: 'الخشب يلمع.' }, { german: 'Das Spiel beginnt.', arabic: 'العزف يبدأ.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Cello', arabic: 'التشيلو', sentences: [{ german: 'Das Cello klingt tief.', arabic: 'التشيلو صوته عميق.' }, { german: 'Das Orchester probt.', arabic: 'الأوركسترا تتدرب.' }, { german: 'Das Saal ist voll.', arabic: 'القاعة ممتلئة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Bistro', arabic: 'مقهى/مطعم صغير', sentences: [{ german: 'Das Bistro ist gemütlich.', arabic: 'المكان مريح.' }, { german: 'Das Essen schmeckt.', arabic: 'الطعام لذيذ.' }, { german: 'Das Licht ist warm.', arabic: 'الإضاءة دافئة.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Espresso', arabic: 'إسبريسو (عامي/نادر)', sentences: [{ german: 'Das Glas ist klein.', arabic: 'الكوب صغير.' }, { german: 'Das Aroma ist stark.', arabic: 'النكهة قوية.' }, { german: 'Das Frühstück läuft.', arabic: 'الإفطار جارٍ.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Ghetto', arabic: 'حي معزول', sentences: [{ german: 'Das Thema ist historisch.', arabic: 'الموضوع تاريخي.' }, { german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحه.' }, { german: 'Das Kapitel endet.', arabic: 'الفصل ينتهي.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Inferno', arabic: 'الجحيم / حريق هائل', sentences: [{ german: 'Das Feuer war groß.', arabic: 'الحريق كان كبيرًا.' }, { german: 'Das Team rettet.', arabic: 'الفريق ينقذ.' }, { german: 'Das Bild schockiert.', arabic: 'المشهد صادم.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Motto-Bild', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Plakat hilft.', arabic: 'الملصق يساعد.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Lasso', arabic: 'حبل الصيد (لاسو)', sentences: [{ german: 'Das Seil ist lang.', arabic: 'الحبل طويل.' }, { german: 'Das Feld ist weit.', arabic: 'الحقل واسع.' }, { german: 'Das Spiel beginnt.', arabic: 'اللعبة تبدأ.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Rodeo', arabic: 'الروديو', sentences: [{ german: 'Das Stadion ist voll.', arabic: 'الملعب ممتلئ.' }, { german: 'Das Publikum jubelt.', arabic: 'الجمهور يهتف.' }, { german: 'Das Event endet.', arabic: 'الحدث ينتهي.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Moto', arabic: 'دراجة نارية (مختصر/نادر)', sentences: [{ german: 'Das Fahrzeug ist schnell.', arabic: 'المركبة سريعة.' }, { german: 'Das Helm liegt bereit.', arabic: 'الخوذة جاهزة.' }, { german: 'Das Wetter passt.', arabic: 'الطقس مناسب.' }] },
  { id: 31, categoryNum: 3, categoryTitle: 'نهاية (das -o) — ثقافة ومصطلحات إضافية', german: 'das Echo', arabic: 'الصدى', sentences: [{ german: 'Das Echo hallt zurück.', arabic: 'الصدى يتردد.' }, { german: 'Das Tal ist tief.', arabic: 'الوادي عميق.' }, { german: 'Das Wort verhallt.', arabic: 'الكلمة تتلاشى.' }] }
];

const pureOWordsData = oWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('o')
);

export default function DasOWordsPage() {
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

  const renderColoredOWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts.length > 0 && parts[0].toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('o') && noun.length > 1;
      const stem = hasEnding ? noun.slice(0, -1) : noun;
      const ending = hasEnding ? noun.slice(-1) : '';
      return (
        <span>
          <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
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
      const lowerCore = core.toLowerCase();

      if (lowerCore === 'das') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      if (lowerCore.endsWith('o') && core.length > 1) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -1)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-1)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = pureOWordsData.filter(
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
        .category-heading { text-align: center; font-size: 1.0rem; font-weight: 900; margin: 30px 0 15px 0; color: #22c55e; display: flex; justify-content: center; align-items: center; gap: 8px; width: 100%; padding: 0 10px; box-sizing: border-box; }
        .category-badge { background-color: #ff3333; color: #ffffff; border-radius: 50%; width: 22px; height: 22px; min-width: 22px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.7rem; font-weight: bold; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; justify-content: center; align-items: center; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 15px; }
        .vocab-card:hover { border-color: #22c55e; }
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -o)</h1>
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
                  <div className="german-word">{renderColoredOWord(item.german)}</div>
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