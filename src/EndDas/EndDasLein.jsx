import React, { useState } from 'react';

const leinWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Büchlein', arabic: 'الكتيب الصغير', sentences: [{ german: 'Das Büchlein passt in die Tasche.', arabic: 'الكتيب يتسع في الجيب.' }, { german: 'Das Büchlein hat wenig Seiten.', arabic: 'صفحاته قليلة.' }, { german: 'Das Cover ist schlicht.', arabic: 'الغلاف بسيط.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Tischlein', arabic: 'الطاولة الصغيرة', sentences: [{ german: 'Das Tischlein steht am Fenster.', arabic: 'الطاولة الصغيرة عند الشباك.' }, { german: 'Das Holz ist glatt.', arabic: 'الخشب ناعم.' }, { german: 'Das Licht fällt darauf.', arabic: 'الضوء يقع عليها.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Bächlein', arabic: 'الجدول الصغير', sentences: [{ german: 'Das Bächlein fließt leise.', arabic: 'الجدول يجري بهدوء.' }, { german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' }, { german: 'Das Tal ist grün.', arabic: 'الوادي أخضر.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Kirchlein', arabic: 'الكنيسة الصغيرة', sentences: [{ german: 'Das Kirchlein steht auf dem Hügel.', arabic: 'الكنيسة الصغيرة على التل.' }, { german: 'Das Tor ist alt.', arabic: 'البوابة قديمة.' }, { german: 'Das Dorf ist ruhig.', arabic: 'القرية هادئة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Kindlein', arabic: 'الطفل الصغير', sentences: [{ german: 'Das Kindlein schläft fest.', arabic: 'الطفل الصغير نائم بعمق.' }, { german: 'Das Zimmer ist warm.', arabic: 'الغرفة دافئة.' }, { german: 'Das Licht ist aus.', arabic: 'النور مطفأ.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Männlein', arabic: 'الرجل الصغير / التمثال الصغير', sentences: [{ german: 'Das Männlein steht im Regal.', arabic: 'التمثال الصغير على الرف.' }, { german: 'Das Holz ist bemalt.', arabic: 'الخشب ملوّن.' }, { german: 'Das Zimmer ist still.', arabic: 'الغرفة هادئة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Fräulein', arabic: 'الآنسة (تاريخي/أدبي)', sentences: [{ german: 'Das Fräulein trägt einen Hut.', arabic: 'الآنسة ترتدي قبعة.' }, { german: 'Das Buch erwähnt den Begriff.', arabic: 'الكتاب يذكر المصطلح.' }, { german: 'Das Kapitel ist kurz.', arabic: 'الفصل قصير.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Lämmlein', arabic: 'الحمل الصغير', sentences: [{ german: 'Das Lämmlein läuft zur Herde.', arabic: 'الحمل الصغير يركض للقطيع.' }, { german: 'Das Gras ist weich.', arabic: 'العشب ناعم.' }, { german: 'Das Feld ist weit.', arabic: 'الحقل واسع.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Blümlein', arabic: 'الزهرة الصغيرة', sentences: [{ german: 'Das Blümlein blüht am Weg.', arabic: 'الزهرة الصغيرة تتفتح على الطريق.' }, { german: 'Das Wetter ist mild.', arabic: 'الطقس معتدل.' }, { german: 'Das Bild ist schön.', arabic: 'الصورة جميلة.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -lein) — الأشهر واليومي', german: 'das Sternlein', arabic: 'النجمة الصغيرة', sentences: [{ german: 'Das Sternlein leuchtet schwach.', arabic: 'النجمة الصغيرة تلمع بخفوت.' }, { german: 'Das Dach ist klar.', arabic: 'السماء صافية.' }, { german: 'Das Nachtlicht hilft.', arabic: 'نور الليل يساعد.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Wässerlein', arabic: 'المياه القليلة / الجدول', sentences: [{ german: 'Das Wässerlein rauscht kaum.', arabic: 'المياه تكاد لا تُسمع.' }, { german: 'Das Ufer ist steinig.', arabic: 'الضفة صخرية.' }, { german: 'Das Tal ist eng.', arabic: 'الوادي ضيق.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Bäumlein', arabic: 'الشجيرة الصغيرة', sentences: [{ german: 'Das Bäumlein braucht Sonne.', arabic: 'الشجيرة تحتاج شمسًا.' }, { german: 'Das Blatt ist frisch.', arabic: 'الورقة طازجة.' }, { german: 'Das Beet ist gepflegt.', arabic: 'الحوض معتنى به.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Häuslein', arabic: 'البيت الصغير', sentences: [{ german: 'Das Häuslein liegt am Hang.', arabic: 'البيت الصغير على المنحدر.' }, { german: 'Das Fenster ist klein.', arabic: 'الشباك صغير.' }, { german: 'Das Dach ist steil.', arabic: 'السقف حاد.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Wörtlein', arabic: 'الكلمة الصغيرة', sentences: [{ german: 'Das Wörtlein ändert den Satz.', arabic: 'الكلمة الصغيرة تغيّر الجملة.' }, { german: 'Das Heft liegt offen.', arabic: 'الدفتر مفتوح.' }, { german: 'Das Beispiel hilft.', arabic: 'المثال يساعد.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Glöcklein', arabic: 'الجرس الصغير', sentences: [{ german: 'Das Glöcklein klingelt sanft.', arabic: 'الجرس الصغير يرن برفق.' }, { german: 'Das Tor öffnet sich.', arabic: 'البوابة تفتح.' }, { german: 'Das Hof ist ruhig.', arabic: 'الفناء هادئ.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Ringlein', arabic: 'الحلقة الصغيرة', sentences: [{ german: 'Das Ringlein glänzt leicht.', arabic: 'الحلقة الصغيرة تلمع.' }, { german: 'Das Etui ist klein.', arabic: 'العلبة صغيرة.' }, { german: 'Das Band hält es.', arabic: 'الشريط يمسكها.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Steinlein', arabic: 'الحصاة الصغيرة', sentences: [{ german: 'Das Steinlein fällt ins Wasser.', arabic: 'الحصاة تسقط في الماء.' }, { german: 'Das Ufer ist nah.', arabic: 'الشاطئ قريب.' }, { german: 'Das Bild ist klar.', arabic: 'المشهد واضح.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Pfadlein', arabic: 'الممر الصغير', sentences: [{ german: 'Das Pfadlein führt zum Wald.', arabic: 'الممر الصغير يؤدي للغابة.' }, { german: 'Das Gras ist hoch.', arabic: 'العشب مرتفع.' }, { german: 'Das Ziel ist nah.', arabic: 'الوجهة قريبة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Bröcklein', arabic: 'الفتات الصغير', sentences: [{ german: 'Das Bröcklein liegt am Teller.', arabic: 'الفتات على الطبق.' }, { german: 'Das Brot ist frisch.', arabic: 'الخبز طازج.' }, { german: 'Das Frühstück endet.', arabic: 'الإفطار ينتهي.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -lein) — طبيعة وأدوات', german: 'das Vöglein', arabic: 'الطائر الصغير', sentences: [{ german: 'Das Vöglein singt morgens.', arabic: 'الطائر الصغير يغرد صباحًا.' }, { german: 'Das Fenster ist offen.', arabic: 'الشباك مفتوح.' }, { german: 'Das Wetter ist schön.', arabic: 'الطقس جميل.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Büblein', arabic: 'الصبي الصغير (جنوبي)', sentences: [{ german: 'Das Büblein spielt im Hof.', arabic: 'الصبي الصغير يلعب في الفناء.' }, { german: 'Das Ball ist rot.', arabic: 'الكرة حمراء.' }, { german: 'Das Tor ist offen.', arabic: 'البوابة مفتوحة.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Mägdlein', arabic: 'الفتاة الصغيرة (أدبي)', sentences: [{ german: 'Das Mägdlein trägt Wasser.', arabic: 'الفتاة الصغيرة تحمل الماء.' }, { german: 'Das Lied ist alt.', arabic: 'الأغنية قديمة.' }, { german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحه.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Tuchlein', arabic: 'قطعة القماش الصغيرة', sentences: [{ german: 'Das Tuchlein liegt im Etui.', arabic: 'قطعة القماش في الحافظة.' }, { german: 'Das Glas wird sauber.', arabic: 'الزجاج يصبح نظيفًا.' }, { german: 'Das Fach ist zu.', arabic: 'الدرج مغلق.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Lichtlein', arabic: 'الشمعة/الضوء الصغير', sentences: [{ german: 'Das Lichtlein brennt ruhig.', arabic: 'الضوء الصغير يشتعل بهدوء.' }, { german: 'Das Zimmer ist still.', arabic: 'الغرفة هادئة.' }, { german: 'Das Fenster ist zu.', arabic: 'الشباك مغلق.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Schiflein', arabic: 'القارب الصغير (أدبي)', sentences: [{ german: 'Das Schiflein fährt über den See.', arabic: 'القارب الصغير يعبر البحيرة.' }, { german: 'Das Segel ist weiß.', arabic: 'الشراع أبيض.' }, { german: 'Das Ufer ist nah.', arabic: 'الشاطئ قريب.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Wölklein', arabic: 'السحابة الصغيرة', sentences: [{ german: 'Das Wölklein zieht vorbei.', arabic: 'السحابة الصغيرة تمر.' }, { german: 'Das Himmel ist blau.', arabic: 'السماء زرقاء.' }, { german: 'Das Licht bleibt.', arabic: 'الضوء باقٍ.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Stüblein', arabic: 'الغرفة الصغيرة', sentences: [{ german: 'Das Stüblein ist warm.', arabic: 'الغرفة الصغيرة دافئة.' }, { german: 'Das Buch liegt bereit.', arabic: 'الكتاب جاهز.' }, { german: 'Das Sofa ist weich.', arabic: 'الأريكة ناعمة.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Krümlein', arabic: 'الفتات الصغير جدًا', sentences: [{ german: 'Das Krümlein fällt vom Tisch.', arabic: 'الفتات يسقط من الطاولة.' }, { german: 'Das Tuch hilft.', arabic: 'قطعة القماش تساعد.' }, { german: 'Das Zimmer ist sauber.', arabic: 'الغرفة نظيفة.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Fünkchen', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Licht geht an.', arabic: 'الضوء يضيء.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Sträußlein', arabic: 'الباقة الصغيرة', sentences: [{ german: 'Das Sträußlein steht in der Vase.', arabic: 'الباقة الصغيرة في المزهرية.' }, { german: 'Das Wasser ist frisch.', arabic: 'الماء طازج.' }, { german: 'Das Zimmer duftet.', arabic: 'الغرفة تفوح برائحة طيبة.' }] },
  { id: 31, categoryNum: 3, categoryTitle: 'نهاية (das -lein) — أدبي ومفردات إضافية', german: 'das Söhnlein', arabic: 'الابن الصغير (أدبي)', sentences: [{ german: 'Das Söhnlein winkt am Tor.', arabic: 'الابن الصغير يلوّح عند البوابة.' }, { german: 'Das Haus ist nah.', arabic: 'المنزل قريب.' }, { german: 'Das Lächeln ist warm.', arabic: 'الابتسامة دافئة.' }] }
];

const pureLeinWordsData = leinWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('lein')
);

export default function DasLeinWordsPage() {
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

  const renderColoredLeinWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts.length > 0 && parts[0].toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('lein') && noun.length > 4;
      const stem = hasEnding ? noun.slice(0, -4) : noun;
      const ending = hasEnding ? noun.slice(-4) : '';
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
      if (lowerCore.endsWith('lein') && core.length > 4) {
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

  const filteredData = pureLeinWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -lein)</h1>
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
                  <div className="german-word">{renderColoredLeinWord(item.german)}</div>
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