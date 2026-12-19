import React, { useState } from 'react';

const grammWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Programm', arabic: 'البرنامج', sentences: [{ german: 'Das Programm startet bald.', arabic: 'البرنامج يبدأ قريبًا.' }, { german: 'Das Programm ist klar.', arabic: 'البرنامج واضح.' }, { german: 'Der Ton läuft.', arabic: 'الصوت شغال.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Diagramm', arabic: 'الرسم البياني', sentences: [{ german: 'Das Diagramm zeigt den Trend.', arabic: 'الرسم البياني يوضح الاتجاه.' }, { german: 'Das Blatt ist sauber.', arabic: 'الورقة نظيفة.' }, { german: 'Der Wert steigt.', arabic: 'القيمة ترتفع.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Telegramm', arabic: 'البرقية', sentences: [{ german: 'Das Telegramm kam früh.', arabic: 'البرقية وصلت مبكرًا.' }, { german: 'Das Papier ist alt.', arabic: 'الورق قديم.' }, { german: 'Der Text ist kurz.', arabic: 'النص قصير.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Gramm', arabic: 'الجرام', sentences: [{ german: 'Das Gramm zählt hier.', arabic: 'الجرام مهم هنا.' }, { german: 'Das Paket ist leicht.', arabic: 'الطرد خفيف.' }, { german: 'Die Waage zeigt es.', arabic: 'الميزان يعرضه.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Kilogramm', arabic: 'الكيلوجرام', sentences: [{ german: 'Das Kilogramm reicht aus.', arabic: 'الكيلوجرام يكفي.' }, { german: 'Das Mehl liegt dort.', arabic: 'الدقيق هناك.' }, { german: 'Der Preis stimmt.', arabic: 'السعر مناسب.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Milligramm', arabic: 'الملليجرام', sentences: [{ german: 'Das Milligramm ist winzig.', arabic: 'الملليجرام صغير جدًا.' }, { german: 'Das Labor misst es.', arabic: 'المختبر يقيسه.' }, { german: 'Der Wert passt.', arabic: 'القيمة مناسبة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Anagramm', arabic: 'جناس / إعادة ترتيب حروف', sentences: [{ german: 'Das Anagramm ist clever.', arabic: 'الجناس ذكي.' }, { german: 'Das Wort passt.', arabic: 'الكلمة مناسبة.' }, { german: 'Der Rätselspaß beginnt.', arabic: 'متعة اللغز تبدأ.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Epigramm', arabic: 'مقطوعة شعرية قصيرة', sentences: [{ german: 'Das Epigramm ist scharf.', arabic: 'المقطوعة حادة المعنى.' }, { german: 'Das Buch enthält es.', arabic: 'الكتاب يضمها.' }, { german: 'Der Vers bleibt.', arabic: 'البيت باقٍ.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Monogramm', arabic: 'مونوجرام / الأحرف الأولى', sentences: [{ german: 'Das Monogramm ist fein.', arabic: 'المونوجرام دقيق.' }, { german: 'Das Hemd ist neu.', arabic: 'القميص جديد.' }, { german: 'Der Faden glänzt.', arabic: 'الخيط يلمع.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -gramm) — الأشهر واليومي', german: 'das Hologramm', arabic: 'هولوجرام / صورة ثلاثية', sentences: [{ german: 'Das Hologramm schwebt.', arabic: 'الهولوجرام يبدو عائمًا.' }, { german: 'Das Licht ist blau.', arabic: 'الضوء أزرق.' }, { german: 'Der Saal staunt.', arabic: 'القاعة مندهشة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Kardiogramm', arabic: 'تخطيط القلب', sentences: [{ german: 'Das Kardiogramm ist ruhig.', arabic: 'التخطيط مطمئن.' }, { german: 'Das Gerät druckt es.', arabic: 'الجهاز يطبعه.' }, { german: 'Der Arzt prüft es.', arabic: 'الطبيب يفحصه.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Elektrokardiogramm', arabic: 'تخطيط كهربائية القلب', sentences: [{ german: 'Das Elektrokardiogramm liegt vor.', arabic: 'التخطيط متاح.' }, { german: 'Das Blatt ist klar.', arabic: 'الورقة واضحة.' }, { german: 'Der Befund steht.', arabic: 'التقرير جاهز.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Sonogramm', arabic: 'صورة سونار', sentences: [{ german: 'Das Sonogramm ist scharf.', arabic: 'صورة السونار واضحة.' }, { german: 'Das Team erklärt es.', arabic: 'الفريق يشرحها.' }, { german: 'Der Termin endet.', arabic: 'الموعد ينتهي.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Mammogramm', arabic: 'تصوير الثدي الشعاعي', sentences: [{ german: 'Das Mammogramm ist unauffällig.', arabic: 'الفحص طبيعي.' }, { german: 'Das Archiv speichert es.', arabic: 'الأرشيف يحفظه.' }, { german: 'Der Bericht folgt.', arabic: 'التقرير يصدر.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Spektrogramm', arabic: 'مخطط طيفي', sentences: [{ german: 'Das Spektrogramm zeigt Farben.', arabic: 'المخطط يعرض الألوان.' }, { german: 'Das Labor misst es.', arabic: 'المختبر يقيسه.' }, { german: 'Der Wert passt.', arabic: 'القيمة مناسبة.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Seismogramm', arabic: 'تسجيل زلزالي', sentences: [{ german: 'Das Seismogramm bebt kurz.', arabic: 'التسجيل يُظهر اهتزازًا.' }, { german: 'Das Zentrum prüft es.', arabic: 'المركز يراجعه.' }, { german: 'Der Sensor läuft.', arabic: 'المستشعر يعمل.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Oszillogramm', arabic: 'مخطط ذبذبات', sentences: [{ german: 'Das Oszillogramm ist stabil.', arabic: 'المخطط مستقر.' }, { german: 'Das Signal ist sauber.', arabic: 'الإشارة نظيفة.' }, { german: 'Der Test läuft.', arabic: 'الاختبار شغال.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Chromatogramm', arabic: 'مخطط كروماتوجرافي', sentences: [{ german: 'Das Chromatogramm hilft.', arabic: 'المخطط يساعد.' }, { german: 'Das Labor prüft es.', arabic: 'المختبر يفحصه.' }, { german: 'Der Peak ist klar.', arabic: 'القمة واضحة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Enzephalogramm', arabic: 'تخطيط الدماغ', sentences: [{ german: 'Das Enzephalogramm ist ruhig.', arabic: 'تخطيط الدماغ هادئ.' }, { german: 'Das Gerät läuft leise.', arabic: 'الجهاز يعمل بهدوء.' }, { german: 'Der Arzt liest es.', arabic: 'الطبيب يقرأه.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -gramm) — علوم وتقنية وطب', german: 'das Röntgenogramm', arabic: 'صورة أشعة', sentences: [{ german: 'Das Bild ist deutlich.', arabic: 'الصورة واضحة.' }, { german: 'Das Archiv zeigt es.', arabic: 'الأرشيف يعرضها.' }, { german: 'Der Befund steht.', arabic: 'التقرير جاهز.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — برمجة ومركبات', german: 'das Programm-Update', arabic: 'تحديث البرنامج', sentences: [{ german: 'Das Update läuft schnell.', arabic: 'التحديث سريع.' }, { german: 'Das System startet neu.', arabic: 'النظام يعيد التشغيل.' }, { german: 'Der Fehler ist weg.', arabic: 'الخطأ انتهى.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — برمجة ومركبات', german: 'das Fernsehprogramm', arabic: 'برنامج تلفزيوني', sentences: [{ german: 'Das Fernsehprogramm beginnt.', arabic: 'البرنامج يبدأ.' }, { german: 'Das Bild ist scharf.', arabic: 'الصورة واضحة.' }, { german: 'Der Abend ist frei.', arabic: 'المساء متاح.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — برمجة ومركبات', german: 'das Radio-Programm', arabic: 'برنامج إذاعي', sentences: [{ german: 'Das Programm läuft live.', arabic: 'البرنامج مباشر.' }, { german: 'Das Mikrofon ist an.', arabic: 'الميكروفون مفتوح.' }, { german: 'Der Ton passt.', arabic: 'الصوت مناسب.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — برمجة ومركبات', german: 'das Balkendiagramm', arabic: 'رسم بياني بالأعمدة', sentences: [{ german: 'Das Balkendiagramm ist klar.', arabic: 'الرسم واضح.' }, { german: 'Das Blatt liegt vor.', arabic: 'الورقة متاحة.' }, { german: 'Der Vergleich hilft.', arabic: 'المقارنة تساعد.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — بركبات', german: 'das Liniendiagramm', arabic: 'رسم بياني خطي', sentences: [{ german: 'Das Liniendiagramm steigt.', arabic: 'المنحنى يرتفع.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }, { german: 'Der Bericht steht.', arabic: 'التقرير جاهز.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — برمجة ومركبات', german: 'das Kreisdiagramm', arabic: 'رسم بياني دائري', sentences: [{ german: 'Das Kreisdiagramm teilt es.', arabic: 'الرسم يقسّم النسب.' }, { german: 'Das Prozent stimmt.', arabic: 'النسبة صحيحة.' }, { german: 'Der Blick reicht.', arabic: 'النظرة تكفي.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — برمجة ومركبات', german: 'das Flussdiagramm', arabic: 'مخطط انسيابي', sentences: [{ german: 'Das Flussdiagramm hilft.', arabic: 'المخطط يساعد.' }, { german: 'Das System folgt ihm.', arabic: 'النظام يتبعه.' }, { german: 'Der Schritt ist klar.', arabic: 'الخطوة واضحة.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — برمجة ومركبات', german: 'das Textprogramm', arabic: 'برنامج نصوص', sentences: [{ german: 'Das Textprogramm speichert.', arabic: 'البرنامج يحفظ.' }, { german: 'Das Dokument ist offen.', arabic: 'المستند مفتوح.' }, { german: 'Der Cursor blinkt.', arabic: 'المؤشر يومض.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — برمجة ومركبات', german: 'das Lernprogramm', arabic: 'برنامج تعليمي', sentences: [{ german: 'Das Lernprogramm motiviert.', arabic: 'البرنامج يحفّز.' }, { german: 'Das Tempo passt.', arabic: 'السرعة مناسبة.' }, { german: 'Der Fortschritt wächst.', arabic: 'التقدم يزيد.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -gramm) — برمجة ومركبات', german: 'das Hauptprogramm', arabic: 'البرنامج الرئيسي', sentences: [{ german: 'Das Hauptprogramm läuft.', arabic: 'البرنامج الرئيسي شغال.' }, { german: 'Das Team wartet.', arabic: 'الفريق ينتظر.' }, { german: 'Der Start naht.', arabic: 'البداية تقترب.' }] }
];

export default function DasGrammWordsPage() {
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

  const renderColoredWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts[0]?.toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const tokens = noun.split('-');
      const lastToken = tokens[tokens.length - 1] || '';
      const hasEnding = lastToken.toLowerCase().endsWith('gramm') && lastToken.length > 5;

      if (hasEnding) {
        const prefixTokens = tokens.slice(0, -1);
        const stem = lastToken.slice(0, -5);
        const ending = lastToken.slice(-5);
        return (
          <span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
            {prefixTokens.length > 0 && (
              <span style={{ color: '#ffffff' }}>{prefixTokens.join('-')}-</span>
            )}
            <span style={{ color: '#ffffff' }}>{stem}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{ending}</span>
          </span>
        );
      }

      return (
        <span>
          <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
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

      if (lower === 'das') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      if (lower.endsWith('gramm') && core.length > 5) {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}{core.slice(0, -5)}</span>
            <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{core.slice(-5)}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = grammWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -gramm)</h1>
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
                  <div className="german-word">{renderColoredWord(item.german)}</div>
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