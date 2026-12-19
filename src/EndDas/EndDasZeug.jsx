import React, { useState } from 'react';

const zeugWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Flugzeug', arabic: 'الطائرة', sentences: [{ german: 'Das Flugzeug startet pünktlich.', arabic: 'الطائرة تقلع في موعدها.' }, { german: 'Das Flugzeug fliegt hoch.', arabic: 'الطائرة تطير عاليًا.' }, { german: 'Das Ticket liegt bereit.', arabic: 'التذكرة جاهزة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Fahrzeug', arabic: 'المركبة / العربة', sentences: [{ german: 'Das Fahrzeug parkt vor dem Tor.', arabic: 'المركبة متوقفة أمام البوابة.' }, { german: 'Das Fahrzeug ist neu.', arabic: 'المركبة جديدة.' }, { german: 'Das Licht brennt.', arabic: 'النور مشتعل.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Werkzeug', arabic: 'الأداة / العدة', sentences: [{ german: 'Das Werkzeug liegt im Keller.', arabic: 'العدة في القبو.' }, { german: 'Das Werkzeug ist scharf.', arabic: 'الأداة حادة.' }, { german: 'Das Heft hilft.', arabic: 'الدليل يساعد.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Spielzeug', arabic: 'اللعبة / ألعاب الأطفال', sentences: [{ german: 'Das Spielzeug liegt am Boden.', arabic: 'الألعاب على الأرض.' }, { german: 'Das Zimmer ist bunt.', arabic: 'الغرفة مبهجة.' }, { german: 'Das Kind lacht.', arabic: 'الطفل يضحك.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Feuerzeug', arabic: 'الولاعة', sentences: [{ german: 'Das Feuerzeug ist leer.', arabic: 'الولاعة فارغة.' }, { german: 'Das Licht flackert.', arabic: 'اللهب يومض.' }, { german: 'Das Tischchen ist klein.', arabic: 'المنضدة صغيرة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Zeug', arabic: 'الأغراض / الكلام (عامي)', sentences: [{ german: 'Das Zeug liegt im Karton.', arabic: 'الأغراض في الكرتون.' }, { german: 'Das Zimmer ist voll.', arabic: 'الغرفة ممتلئة.' }, { german: 'Das Ziel ist klar.', arabic: 'الهدف واضح.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Schuhzeug', arabic: 'أدوات الأحذية', sentences: [{ german: 'Das Schuhzeug steht im Flur.', arabic: 'أدوات الأحذية في المدخل.' }, { german: 'Das Leder glänzt.', arabic: 'الجلد يلمع.' }, { german: 'Das Regal ist ordnungsgemäß.', arabic: 'الرف مرتب.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Nähzeug', arabic: 'أدوات الخياطة', sentences: [{ german: 'Das Nähzeug ist klein.', arabic: 'أدوات الخياطة صغيرة.' }, { german: 'Das Garn liegt bereit.', arabic: 'الخيط جاهز.' }, { german: 'Das Kästchen schließt.', arabic: 'الصندوق يُغلق.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Schreibzeug', arabic: 'أدوات الكتابة', sentences: [{ german: 'Das Schreibzeug liegt am Pult.', arabic: 'أدوات الكتابة على المكتب.' }, { german: 'Das Blatt ist weiß.', arabic: 'الورقة بيضاء.' }, { german: 'Das Heft ist offen.', arabic: 'الدفتر مفتوح.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -zeug) — الأشهر واليومي', german: 'das Esszeug', arabic: 'أدوات الطعام', sentences: [{ german: 'Das Esszeug ist sauber.', arabic: 'أدوات الطعام نظيفة.' }, { german: 'Das Glas steht bereit.', arabic: 'الكوب جاهز.' }, { german: 'Das Essen beginnt.', arabic: 'الطعام يبدأ.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Rüstzeug', arabic: 'العتاد / التجهيز اللازم', sentences: [{ german: 'Das Rüstzeug ist komplett.', arabic: 'التجهيز مكتمل.' }, { german: 'Das Team startet.', arabic: 'الفريق يبدأ.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Flickzeug', arabic: 'عدة الترقيع / الإصلاح', sentences: [{ german: 'Das Flickzeug hilft unterwegs.', arabic: 'عدة الإصلاح تفيد في الطريق.' }, { german: 'Das Rad rollt wieder.', arabic: 'العجلة تدور مجددًا.' }, { german: 'Das Etui ist klein.', arabic: 'الحافظة صغيرة.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Putzzeug', arabic: 'أدوات التنظيف', sentences: [{ german: 'Das Putzzeug steht im Bad.', arabic: 'أدوات التنظيف في الحمام.' }, { german: 'Das Zimmer ist sauber.', arabic: 'الغرفة نظيفة.' }, { german: 'Das Fenster glänzt.', arabic: 'النافذة تلمع.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Strickzeug', arabic: 'أدوات الحياكة', sentences: [{ german: 'Das Strickzeug liegt im Korb.', arabic: 'أدوات الحياكة في السلة.' }, { german: 'Das Garn ist weich.', arabic: 'الخيط ناعم.' }, { german: 'Das Sofa ist gemütlich.', arabic: 'الأريكة مريحة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Zeichenzeug', arabic: 'أدوات الرسم', sentences: [{ german: 'Das Zeichenzeug ist neu.', arabic: 'أدوات الرسم جديدة.' }, { german: 'Das Blatt ist groß.', arabic: 'اللوحة كبيرة.' }, { german: 'Das Licht passt.', arabic: 'الإضاءة مناسبة.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Gartenzeug', arabic: 'أدوات الحديقة', sentences: [{ german: 'Das Gartenzeug hängt an der Wand.', arabic: 'أدوات الحديقة معلّقة.' }, { german: 'Das Beet ist gepflegt.', arabic: 'الحوض منسّق.' }, { german: 'Das Wetter ist mild.', arabic: 'الطقس معتدل.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Zauberzeug', arabic: 'أدوات السحر / الخدع', sentences: [{ german: 'Das Zauberzeug überrascht alle.', arabic: 'أدوات الخدع تدهش الجميع.' }, { german: 'Das Publikum staunt.', arabic: 'الجمهور يتعجب.' }, { german: 'Das Licht dimmt.', arabic: 'الإضاءة تخفت.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Schießzeug', arabic: 'أدوات الرماية (تعبيري)', sentences: [{ german: 'Das Material ist gesichert.', arabic: 'المعدات مؤمّنة.' }, { german: 'Das Training endet.', arabic: 'التدريب ينتهي.' }, { german: 'Das Protokoll gilt.', arabic: 'البروتوكول سارٍ.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Räucherzeug', arabic: 'البخور / مواد التدخين', sentences: [{ german: 'Das Räucherzeug duftet stark.', arabic: 'البخور رائحته قوية.' }, { german: 'Das Zimmer ist warm.', arabic: 'الغرفة دافئة.' }, { german: 'Das Schälchen ist klein.', arabic: 'المبخرة صغيرة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -zeug) — عمل وحرف ومعدات', german: 'das Badezeug', arabic: 'ملابس وأدوات السباحة', sentences: [{ german: 'Das Badezeug liegt in der Tasche.', arabic: 'أدوات السباحة في الحقيبة.' }, { german: 'Das Handtuch ist trocken.', arabic: 'المنشفة جافة.' }, { german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Luftfahrzeug', arabic: 'مركبة جوية', sentences: [{ german: 'Das Luftfahrzeug landet sicher.', arabic: 'المركبة تهبط بأمان.' }, { german: 'Das Radar prüft es.', arabic: 'الرادار يراقبها.' }, { german: 'Das Wetter ist gut.', arabic: 'الطقس جيد.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Raumfahrzeug', arabic: 'مركبة فضائية', sentences: [{ german: 'Das Raumfahrzeug sendet Daten.', arabic: 'المركبة ترسل بيانات.' }, { german: 'Das Labor wertet aus.', arabic: 'المختبر يحلّل.' }, { german: 'Das Ziel ist fern.', arabic: 'الهدف بعيد.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Wasserfahrzeug', arabic: 'مركبة مائية', sentences: [{ german: 'Das Wasserfahrzeug fährt ruhig.', arabic: 'المركبة تبحر بهدوء.' }, { german: 'Das Meer ist glatt.', arabic: 'البحر هادئ.' }, { german: 'Das Ufer ist nah.', arabic: 'الشاطئ قريب.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Schienenfahrzeug', arabic: 'مركبة سكك حديدية', sentences: [{ german: 'Das Schienenfahrzeug hält pünktlich.', arabic: 'المركبة تتوقف في موعدها.' }, { german: 'Das Gleis ist frei.', arabic: 'المسار خالٍ.' }, { german: 'Das Signal wechselt.', arabic: 'الإشارة تتغير.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Triebfahrzeug', arabic: 'قاطرة / وحدة جر', sentences: [{ german: 'Das Triebfahrzeug zieht den Zug.', arabic: 'القاطرة تجر القطار.' }, { german: 'Das System läuft.', arabic: 'النظام يعمل.' }, { german: 'Das Tempo steigt.', arabic: 'السرعة ترتفع.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Landfahrzeug', arabic: 'مركبة برية', sentences: [{ german: 'Das Landfahrzeug fährt auf der Straße.', arabic: 'المركبة تسير على الطريق.' }, { german: 'Das Licht ist an.', arabic: 'النور مضاء.' }, { german: 'Das Ziel steht.', arabic: 'الهدف واضح.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Elektrofahrzeug', arabic: 'مركبة كهربائية', sentences: [{ german: 'Das Elektrofahrzeug lädt schnell.', arabic: 'المركبة تشحن بسرعة.' }, { german: 'Das Kabel sitzt fest.', arabic: 'الكابل ثابت.' }, { german: 'Das Geräusch ist leise.', arabic: 'الصوت خافت.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Handwerkszeug', arabic: 'أدوات الحرفي', sentences: [{ german: 'Das Handwerkszeug ist gepflegt.', arabic: 'أدوات الحرفي محفوظة جيدًا.' }, { german: 'Das Holz liegt bereit.', arabic: 'الخشب جاهز.' }, { german: 'Das Projekt beginnt.', arabic: 'المشروع يبدأ.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Ruderzeug', arabic: 'معدات التجديف', sentences: [{ german: 'Das Ruderzeug liegt am Steg.', arabic: 'المعدات على الرصيف.' }, { german: 'Das Wasser ist ruhig.', arabic: 'الماء هادئ.' }, { german: 'Das Boot startet.', arabic: 'القارب ينطلق.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -zeug) — مركبات وتقنية ومصطلحات', german: 'das Angelzeug', arabic: 'عدة الصيد', sentences: [{ german: 'Das Angelzeug ist verpackt.', arabic: 'عدة الصيد موضّبة.' }, { german: 'Das Ufer ist still.', arabic: 'الضفة هادئة.' }, { german: 'Das Wetter passt.', arabic: 'الطقس مناسب.' }] }
];

const pureZeugWordsData = zeugWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('zeug')
);

export default function DasZeugWordsPage() {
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

  const renderColoredZeugWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts.length > 0 && parts[0].toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('zeug') && noun.length > 4;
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
      if (lowerCore.endsWith('zeug') && core.length > 4) {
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

  const filteredData = pureZeugWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -zeug)</h1>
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
                  <div className="german-word">{renderColoredZeugWord(item.german)}</div>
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