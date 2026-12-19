import React, { useState } from 'react';

const maWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Thema', arabic: 'الموضوع', sentences: [{ german: 'Das Thema ist sehr aktuell.', arabic: 'الموضوع معاصر جدًا.' }, { german: 'Das Thema ist klar.', arabic: 'الموضوع واضح.' }, { german: 'Das Ziel bleibt fest.', arabic: 'الهدف ثابت.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Drama', arabic: 'الدراما', sentences: [{ german: 'Das Drama endet ruhig.', arabic: 'الدراما تنتهي بهدوء.' }, { german: 'Das Theater zeigt es.', arabic: 'المسرح يعرضها.' }, { german: 'Das Publikum applaudiert.', arabic: 'الجمهور يصفق.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Klima', arabic: 'المناخ', sentences: [{ german: 'Das Klima ändert sich.', arabic: 'المناخ يتغير.' }, { german: 'Das Wetter schwankt.', arabic: 'الطقس يتقلب.' }, { german: 'Das Thema wächst.', arabic: 'الموضوع يتسع.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Schema', arabic: 'المخطط / النموذج', sentences: [{ german: 'Das Schema ist einfach.', arabic: 'المخطط بسيط.' }, { german: 'Das Blatt zeigt es.', arabic: 'الورقة توضحه.' }, { german: 'Das System hilft.', arabic: 'النظام يساعد.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Komma', arabic: 'الفاصلة', sentences: [{ german: 'Das Komma fehlt hier.', arabic: 'الفاصلة ناقصة هنا.' }, { german: 'Das Wort steht davor.', arabic: 'الكلمة قبلها.' }, { german: 'Das Satzzeichen passt.', arabic: 'علامة الترقيم مناسبة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Aroma', arabic: 'الرائحة / النكهة', sentences: [{ german: 'Das Aroma ist stark.', arabic: 'النكهة قوية.' }, { german: 'Das Glas ist warm.', arabic: 'الكوب دافئ.' }, { german: 'Das Zimmer duftet.', arabic: 'الغرفة تفوح.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Dilemma', arabic: 'المأزق', sentences: [{ german: 'Das Dilemma ist schwer.', arabic: 'المأزق صعب.' }, { german: 'Das Gespräch hilft.', arabic: 'النقاش يساعد.' }, { german: 'Das Ziel ist nah.', arabic: 'الحل قريب.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Dogma', arabic: 'العقيدة / المبدأ الثابت', sentences: [{ german: 'Das Dogma ist alt.', arabic: 'المبدأ قديم.' }, { german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحه.' }, { german: 'Das Kapitel endet.', arabic: 'الفصل ينتهي.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Karma', arabic: 'الكارما / العاقبة', sentences: [{ german: 'Das Karma wirkt leise.', arabic: 'العاقبة تظهر بهدوء.' }, { german: 'Das Gespräch bleibt.', arabic: 'الحديث باقٍ.' }, { german: 'Das Gefühl ist klar.', arabic: 'الشعور واضح.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -ma) — الأشهر واليومي', german: 'das Panorama', arabic: 'المنظر البانورامي', sentences: [{ german: 'Das Panorama ist weit.', arabic: 'المنظر واسع.' }, { german: 'Das Foto zeigt es.', arabic: 'الصورة تُظهره.' }, { german: 'Das Licht ist schön.', arabic: 'الضوء جميل.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Trauma', arabic: 'الصدمة النفسية/الطبية', sentences: [{ german: 'Das Trauma braucht Zeit.', arabic: 'الصدمة تحتاج وقتًا.' }, { german: 'Das Team hilft.', arabic: 'الفريق يساعد.' }, { german: 'Das Gespräch lindert.', arabic: 'الحديث يخفف.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Asthma', arabic: 'الربو', sentences: [{ german: 'Das Asthma ist kontrolliert.', arabic: 'الربو تحت السيطرة.' }, { german: 'Das Spray liegt bereit.', arabic: 'البخاخ جاهز.' }, { german: 'Das Zimmer ist sauber.', arabic: 'الغرفة نظيفة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Ekzem', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Rezept hilft.', arabic: 'الوصفة تساعد.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Glaukoma', arabic: 'المياه الزرقاء (نادر)', sentences: [{ german: 'Das Auge wird geprüft.', arabic: 'العين تُفحص.' }, { german: 'Das Gerät misst es.', arabic: 'الجهاز يقيسه.' }, { german: 'Das Ergebnis liegt vor.', arabic: 'النتيجة متاحة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Rheuma', arabic: 'الروماتيزم', sentences: [{ german: 'Das Rheuma schmerzt oft.', arabic: 'الروماتيزم يؤلم أحيانًا.' }, { german: 'Das Bad wärmt gut.', arabic: 'الحمام الدافئ يريح.' }, { german: 'Das Wetter zählt.', arabic: 'الطقس مؤثر.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Magma', arabic: 'الصهارة', sentences: [{ german: 'Das Magma ist heiß.', arabic: 'الصهارة شديدة الحرارة.' }, { german: 'Das Modell zeigt es.', arabic: 'النموذج يوضحها.' }, { german: 'Das Gestein kühlt ab.', arabic: 'الصخر يبرد.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Plasma', arabic: 'البلازما', sentences: [{ german: 'Das Plasma leuchtet.', arabic: 'البلازما تضيء.' }, { german: 'Das Labor prüft es.', arabic: 'المختبر يفحصها.' }, { german: 'Das Feld ist aktiv.', arabic: 'المجال نشط.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Enigma', arabic: 'اللغز', sentences: [{ german: 'Das Enigma bleibt offen.', arabic: 'اللغز ما زال قائمًا.' }, { german: 'Das Buch sucht Antworten.', arabic: 'الكتاب يبحث عن إجابات.' }, { german: 'Das Rätsel ist alt.', arabic: 'اللغز قديم.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Stigma', arabic: 'الوصمة / العلامة', sentences: [{ german: 'Das Stigma sinkt langsam.', arabic: 'الوصمة تتراجع ببطء.' }, { german: 'Das Gespräch hilft.', arabic: 'الحديث يساعد.' }, { german: 'Das Bild ändert sich.', arabic: 'الصورة تتغير.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -ma) — علوم وتقنية وطب', german: 'das Soma', arabic: 'الجسم الخلوي', sentences: [{ german: 'Das Soma ist zentral.', arabic: 'الجسم الخلوي مركزي.' }, { german: 'Das Bild zeigt Zellen.', arabic: 'الصورة تُظهر الخلايا.' }, { german: 'Das Kapitel ist kurz.', arabic: 'الفصل قصير.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Axiom', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحه.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Lemma', arabic: 'المدخل المعجمي', sentences: [{ german: 'Das Lemma steht im Wörterbuch.', arabic: 'المدخل في القاموس.' }, { german: 'Das Beispiel folgt.', arabic: 'المثال يليه.' }, { german: 'Das Wort ist klar.', arabic: 'الكلمة واضحة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Charisma', arabic: 'الكاريزما / الجاذبية', sentences: [{ german: 'Das Charisma wirkt stark.', arabic: 'الكاريزما تأثيرها قوي.' }, { german: 'Das Auftreten ist ruhig.', arabic: 'الحضور هادئ.' }, { german: 'Das Publikum hört zu.', arabic: 'الجمهور يستمع.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Diploma', arabic: 'الشهادة (نادر/أجنبي)', sentences: [{ german: 'Das Dokument liegt vor.', arabic: 'الوثيقة متاحة.' }, { german: 'Das Siegel ist echt.', arabic: 'الختم أصلي.' }, { german: 'Das Ziel ist erreicht.', arabic: 'تم بلوغ الهدف.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Paradigma', arabic: 'النموذج الفكري', sentences: [{ german: 'Das Paradigma wechselt.', arabic: 'النموذج الفكري يتغير.' }, { german: 'Das Seminar diskutiert es.', arabic: 'الندوة تناقشه.' }, { german: 'Das Konzept ist neu.', arabic: 'المفهوم جديد.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Melodrama', arabic: 'الميلودراما', sentences: [{ german: 'Das Melodrama ist laut.', arabic: 'الميلودراما صاخبة.' }, { german: 'Das Stück endet spät.', arabic: 'المسرحية تنتهي متأخرة.' }, { german: 'Das Licht dimmt.', arabic: 'الإضاءة تخفت.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Cinema', arabic: 'السينما (أجنبي/نادر)', sentences: [{ german: 'Das Kino ist voll.', arabic: 'السينما ممتلئة.' }, { german: 'Das Ticket liegt bereit.', arabic: 'التذكرة جاهزة.' }, { german: 'Das Bild ist groß.', arabic: 'الشاشة كبيرة.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Comma', arabic: 'الفاصلة (إملاء أجنبي)', sentences: [{ german: 'Das Zeichen hilft.', arabic: 'العلامة تساعد.' }, { german: 'Das Wort folgt.', arabic: 'الكلمة التالية.' }, { german: 'Das Heft ist offen.', arabic: 'الدفتر مفتوح.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Anagramma', arabic: 'الجناس التصحيفى (نادر)', sentences: [{ german: 'Das Spiel macht Spaß.', arabic: 'اللعبة ممتعة.' }, { german: 'Das Wort passt.', arabic: 'الكلمة مناسبة.' }, { german: 'Das Blatt liegt dort.', arabic: 'الورقة هناك.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Diagramma', arabic: 'المخطط (نادر)', sentences: [{ german: 'Das Bild ist klar.', arabic: 'الرسم واضح.' }, { german: 'Das Ziel steht.', arabic: 'الهدف قائم.' }, { german: 'Das Heft ist voll.', arabic: 'الدفتر ممتلئ.' }] },
  { id: 31, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Panorama-Bild', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Foto ist breit.', arabic: 'الصورة عريضة.' }] },
  { id: 32, categoryNum: 3, categoryTitle: 'نهاية (das -ma) — أكاديمي ومصطلحات', german: 'das Prisma', arabic: 'المنشور (بصريات)', sentences: [{ german: 'Das Prisma bricht Licht.', arabic: 'المنشور يكسر الضوء.' }, { german: 'Das Glas ist klar.', arabic: 'الزجاج صافٍ.' }, { german: 'Das Spektrum erscheint.', arabic: 'الطيف يظهر.' }] }
];

const pureMaWordsData = maWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('ma')
);

export default function DasMaWordsPage() {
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

  const renderColoredMaWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts.length > 0 && parts[0].toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ma') && noun.length > 2;
      const stem = hasEnding ? noun.slice(0, -2) : noun;
      const ending = hasEnding ? noun.slice(-2) : '';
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
      if (lowerCore.endsWith('ma') && core.length > 2) {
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

  const filteredData = pureMaWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -ma)</h1>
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
                  <div className="german-word">{renderColoredMaWord(item.german)}</div>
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