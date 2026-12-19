import React, { useState } from 'react';

const mentWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Dokument', arabic: 'الوثيقة / المستند', sentences: [{ german: 'Das Dokument liegt bereit.', arabic: 'الوثيقة جاهزة.' }, { german: 'Das Dokument ist signiert.', arabic: 'المستند موقّع.' }, { german: 'Das Archiv speichert es.', arabic: 'الأرشيف يحفظه.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Apartment', arabic: 'الشقة الصغيرة', sentences: [{ german: 'Das Apartment ist hell.', arabic: 'الشقة مشرقة.' }, { german: 'Das Apartment liegt zentral.', arabic: 'الشقة في الوسط.' }, { german: 'Das Bad ist neu.', arabic: 'الحمام جديد.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Experiment', arabic: 'التجربة', sentences: [{ german: 'Das Experiment gelingt.', arabic: 'التجربة تنجح.' }, { german: 'Das Labor prüft alles.', arabic: 'المختبر يفحص كل شيء.' }, { german: 'Das Ergebnis ist klar.', arabic: 'النتيجة واضحة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Instrument', arabic: 'الأداة / الآلة', sentences: [{ german: 'Das Instrument klingt klar.', arabic: 'الآلة صوتها واضح.' }, { german: 'Das Etui schützt es.', arabic: 'الحافظة تحميها.' }, { german: 'Das Konzert beginnt.', arabic: 'الحفل يبدأ.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Fundament', arabic: 'الأساس / القاعدة', sentences: [{ german: 'Das Fundament ist fest.', arabic: 'الأساس متين.' }, { german: 'Das Haus steht stabil.', arabic: 'المنزل ثابت.' }, { german: 'Das Projekt wächst.', arabic: 'المشروع يكبر.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Parlament', arabic: 'البرلمان', sentences: [{ german: 'Das Parlament tagt heute.', arabic: 'البرلمان منعقد اليوم.' }, { german: 'Das Gesetz wird geprüft.', arabic: 'القانون قيد الفحص.' }, { german: 'Das Protokoll folgt.', arabic: 'المحضر لاحقًا.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Medikament', arabic: 'الدواء', sentences: [{ german: 'Das Medikament hilft gut.', arabic: 'الدواء مفيد.' }, { german: 'Das Rezept liegt vor.', arabic: 'الوصفة متاحة.' }, { german: 'Das Glas steht bereit.', arabic: 'الكوب جاهز.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Testament', arabic: 'الوصية', sentences: [{ german: 'Das Testament ist notariell.', arabic: 'الوصية موثقة.' }, { german: 'Das Blatt liegt sicher.', arabic: 'الورقة محفوظة.' }, { german: 'Das Verfahren läuft.', arabic: 'الإجراء مستمر.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Element', arabic: 'العنصر', sentences: [{ german: 'Das Element fehlt hier.', arabic: 'العنصر ناقص هنا.' }, { german: 'Das System ist stabil.', arabic: 'النظام مستقر.' }, { german: 'Das Bild zeigt es.', arabic: 'الصورة توضحه.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -ment) — الأشهر واليومي', german: 'das Moment', arabic: 'اللحظة / العامل', sentences: [{ german: 'Das Moment ist wichtig.', arabic: 'العامل مهم.' }, { german: 'Das Gespräch ändert sich.', arabic: 'الحديث يتغير.' }, { german: 'Das Ziel bleibt.', arabic: 'الهدف باقٍ.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Management', arabic: 'الإدارة', sentences: [{ german: 'Das Management plant neu.', arabic: 'الإدارة تخطط من جديد.' }, { german: 'Das Team folgt dem Plan.', arabic: 'الفريق يتبع الخطة.' }, { german: 'Das Ziel ist klar.', arabic: 'الهدف واضح.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Investment', arabic: 'الاستثمار', sentences: [{ german: 'Das Investment lohnt sich.', arabic: 'الاستثمار مجدٍ.' }, { german: 'Das Risiko ist geprüft.', arabic: 'المخاطرة مدروسة.' }, { german: 'Das Kapital wächst.', arabic: 'رأس المال ينمو.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Engagement', arabic: 'الالتزام / المشاركة', sentences: [{ german: 'Das Engagement ist groß.', arabic: 'الالتزام كبير.' }, { german: 'Das Projekt gewinnt.', arabic: 'المشروع يكسب.' }, { german: 'Das Lob kommt.', arabic: 'الثناء قادم.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Department', arabic: 'القسم / الإدارة', sentences: [{ german: 'Das Department wächst.', arabic: 'القسم ينمو.' }, { german: 'Das Büro liegt oben.', arabic: 'المكتب في الأعلى.' }, { german: 'Das Budget steht.', arabic: 'الميزانية جاهزة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Segment', arabic: 'القطاع / الجزء', sentences: [{ german: 'Das Segment ist stark.', arabic: 'القطاع قوي.' }, { german: 'Das Wachstum steigt.', arabic: 'النمو يرتفع.' }, { german: 'Das Ziel passt.', arabic: 'الهدف مناسب.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Arrangement', arabic: 'الترتيب / الاتفاق', sentences: [{ german: 'Das Arrangement passt.', arabic: 'الترتيب مناسب.' }, { german: 'Das Hotel bestätigt es.', arabic: 'الفندق يؤكده.' }, { german: 'Das Datum steht.', arabic: 'التاريخ مؤكد.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Sortiment', arabic: 'التشكيلة / المعروض', sentences: [{ german: 'Das Sortiment ist breit.', arabic: 'التشكيلة واسعة.' }, { german: 'Das Regal ist voll.', arabic: 'الرف ممتلئ.' }, { german: 'Das Angebot zieht.', arabic: 'العرض يجذب.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Supplement', arabic: 'المكمّل', sentences: [{ german: 'Das Supplement ergänzt gut.', arabic: 'المكمّل يضيف جيدًا.' }, { german: 'Das Etikett ist klar.', arabic: 'الملصق واضح.' }, { german: 'Das Glas steht bereit.', arabic: 'الكوب جاهز.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Fragment', arabic: 'الجزء / المقطع', sentences: [{ german: 'Das Fragment ist alt.', arabic: 'المقطع قديم.' }, { german: 'Das Archiv zeigt es.', arabic: 'الأرشيف يعرضه.' }, { german: 'Das Textstück fehlt.', arabic: 'الجزء ناقص.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -ment) — أعمال وتقنية واقتصاد', german: 'das Pigment', arabic: 'الصبغة', sentences: [{ german: 'Das Pigment ist kräftig.', arabic: 'الصبغة قوية.' }, { german: 'Das Bild leuchtet.', arabic: 'اللوحة تضيء.' }, { german: 'Das Muster passt.', arabic: 'العينة مناسبة.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Monument', arabic: 'النصب التذكاري', sentences: [{ german: 'Das Monument steht zentral.', arabic: 'النصب في الوسط.' }, { german: 'Das Bauwerk ist alt.', arabic: 'البناء قديم.' }, { german: 'Das Foto zeigt es.', arabic: 'الصورة تُظهره.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Ornament', arabic: 'الزخرفة', sentences: [{ german: 'Das Ornament ist fein.', arabic: 'الزخرفة دقيقة.' }, { german: 'Das Muster wiederholt sich.', arabic: 'النمط يتكرر.' }, { german: 'Das Holz glänzt.', arabic: 'الخشب يلمع.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Temperament', arabic: 'الطبع / المزاج', sentences: [{ german: 'Das Temperament ist lebhaft.', arabic: 'المزاج حيوي.' }, { german: 'Das Gespräch wirkt offen.', arabic: 'الحديث يبدو منفتحًا.' }, { german: 'Das Team passt.', arabic: 'الفريق متناغم.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Kompliment', arabic: 'المجاملة / الإطراء', sentences: [{ german: 'Das Kompliment freut mich.', arabic: 'الإطراء يسعدني.' }, { german: 'Das Lächeln zeigt es.', arabic: 'الابتسامة توضح ذلك.' }, { german: 'Das Wort passt.', arabic: 'الكلمة مناسبة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Dokumentieren', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Protokoll hilft.', arabic: 'المحضر يساعد.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Regiment', arabic: 'الفوج / النظام', sentences: [{ german: 'Das Regiment ist historisch.', arabic: 'الفوج تاريخي.' }, { german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحه.' }, { german: 'Das Kapitel endet.', arabic: 'الفصل ينتهي.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Sediment', arabic: 'الرسابة', sentences: [{ german: 'Das Sediment ist dicht.', arabic: 'الرسابة كثيفة.' }, { german: 'Das Labor misst es.', arabic: 'المختبر يقيسها.' }, { german: 'Das Becken ist tief.', arabic: 'الحوض عميق.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Sakrament', arabic: 'الطقس / السر المقدس', sentences: [{ german: 'Das Sakrament ist traditionell.', arabic: 'الطقس تقليدي.' }, { german: 'Das Gebäude ist alt.', arabic: 'المبنى قديم.' }, { german: 'Das Fest beginnt.', arabic: 'الاحتفال يبدأ.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Pergament', arabic: 'الرقّ / ورق المخطوطات', sentences: [{ german: 'Das Pergament ist dünn.', arabic: 'الرقّ رقيق.' }, { german: 'Das Museum schützt es.', arabic: 'المتحف يحميه.' }, { german: 'Das Licht ist schwach.', arabic: 'الإضاءة خافتة.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Kompendium', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Buch hilft.', arabic: 'الكتاب يساعد.' }] },
  { id: 31, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Sentiment', arabic: 'الشعور / النزعة', sentences: [{ german: 'Das Sentiment ist klar.', arabic: 'النزعة واضحة.' }, { german: 'Das Zitat bleibt.', arabic: 'الاقتباس باقٍ.' }, { german: 'Das Thema passt.', arabic: 'الموضوع مناسب.' }] },
  { id: 32, categoryNum: 3, categoryTitle: 'نهاية (das -ment) — ثقافة وعلوم ومصطلحات', german: 'das Fundamentum', arabic: 'للمقارنة تم استبعاده بالفلتر', sentences: [{ german: 'Das Ziel steht.', arabic: 'الهدف قائم.' }] }
];

const pureMentWordsData = mentWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('ment')
);

export default function DasMentWordsPage() {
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

  const renderColoredMentWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts.length > 0 && parts[0].toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('ment') && noun.length > 4;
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
      if (lowerCore.endsWith('ment') && core.length > 4) {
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

  const filteredData = pureMentWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -ment)</h1>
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
                  <div className="german-word">{renderColoredMentWord(item.german)}</div>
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