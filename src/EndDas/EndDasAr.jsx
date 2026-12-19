import React, { useState } from 'react';

const arWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Seminar', arabic: 'الندوة / الحلقة الدراسية', sentences: [{ german: 'Das Seminar beginnt um neun.', arabic: 'الندوة تبدأ في التاسعة.' }, { german: 'Das Thema ist spannend.', arabic: 'الموضوع شيق.' }, { german: 'Der Raum ist voll.', arabic: 'القاعة ممتلئة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Formular', arabic: 'النموذج / الاستمارة', sentences: [{ german: 'Das Formular liegt bereit.', arabic: 'الاستمارة جاهزة.' }, { german: 'Das Feld ist leer.', arabic: 'الخانة فارغة.' }, { german: 'Der Antrag läuft.', arabic: 'الطلب قيد المعالجة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Honorar', arabic: 'الأتعاب / المكافأة المهنية', sentences: [{ german: 'Das Honorar ist fair.', arabic: 'الأتعاب مناسبة.' }, { german: 'Das Konto erhält es.', arabic: 'الحساب يستلمها.' }, { german: 'Der Vertrag steht.', arabic: 'العقد جاهز.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Exemplar', arabic: 'النسخة / العينة', sentences: [{ german: 'Das Exemplar ist neu.', arabic: 'النسخة جديدة.' }, { german: 'Das Buch liegt dort.', arabic: 'الكتاب هناك.' }, { german: 'Der Druck ist klar.', arabic: 'الطباعة واضحة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Inventar', arabic: 'الجرد / قائمة الموجودات', sentences: [{ german: 'Das Inventar ist komplett.', arabic: 'الجرد مكتمل.' }, { german: 'Das Lager ist offen.', arabic: 'المخزن مفتوح.' }, { german: 'Der Bericht folgt.', arabic: 'التقرير يصدر.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Mobiliar', arabic: 'الأثاث المكتبي أو المنزلي', sentences: [{ german: 'Das Mobiliar ist modern.', arabic: 'الأثاث حديث.' }, { german: 'Das Büro wirkt hell.', arabic: 'المكتب يبدو مشرقًا.' }, { german: 'Der Umzug endet.', arabic: 'النقل ينتهي.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Vokabular', arabic: 'المفردات اللغوية', sentences: [{ german: 'Das Vokabular wächst täglich.', arabic: 'المفردات تزيد يوميًا.' }, { german: 'Das Heft hilft.', arabic: 'الدفتر يساعد.' }, { german: 'Der Text ist klar.', arabic: 'النص واضح.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Archiv-Exemplar', arabic: 'نسخة الأرشيف', sentences: [{ german: 'Das Exemplar bleibt hier.', arabic: 'النسخة تبقى هنا.' }, { german: 'Das Regal schützt es.', arabic: 'الرف يحفظها.' }, { german: 'Der Code stimmt.', arabic: 'الرمز صحيح.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Glossar', arabic: 'مسرد المصطلحات', sentences: [{ german: 'Das Glossar ist kurz.', arabic: 'المسرد مختصر.' }, { german: 'Das Wort steht drin.', arabic: 'الكلمة موجودة فيه.' }, { german: 'Der Anhang hilft.', arabic: 'الملحق مفيد.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -ar) — أكاديمية وإدارية ومالية', german: 'das Kommissar-Referat', arabic: 'تقرير المفوضية', sentences: [{ german: 'Das Referat liegt vor.', arabic: 'التقرير متاح.' }, { german: 'Das Team prüft es.', arabic: 'الفريق يفحصه.' }, { german: 'Der Termin steht.', arabic: 'الموعد مؤكد.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Radar', arabic: 'الرادار', sentences: [{ german: 'Das Radar erkennt Ziele.', arabic: 'الرادار يلتقط الأهداف.' }, { german: 'Das Signal ist stark.', arabic: 'الإشارة قوية.' }, { german: 'Der Bildschirm läuft.', arabic: 'الشاشة تعمل.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Sonar', arabic: 'السونار', sentences: [{ german: 'Das Sonar misst Tiefe.', arabic: 'السونار يقيس العمق.' }, { german: 'Das Wasser ist ruhig.', arabic: 'الماء هادئ.' }, { german: 'Der Kurs hält.', arabic: 'المسار ثابت.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Kalenderjahr', arabic: 'السنة الميلادية', sentences: [{ german: 'Das Kalenderjahr endet bald.', arabic: 'السنة تنتهي قريبًا.' }, { german: 'Das Ziel steht.', arabic: 'الهدف قائم.' }, { german: 'Der Plan hilft.', arabic: 'الخطة تساعد.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Formular-Blatt', arabic: 'ورقة الاستمارة', sentences: [{ german: 'Das Blatt ist sauber.', arabic: 'الورقة نظيفة.' }, { german: 'Das Feld ist klar.', arabic: 'الخانة واضحة.' }, { german: 'Der Stift liegt da.', arabic: 'القلم هناك.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Seminar-Skript', arabic: 'مذكرة الندوة', sentences: [{ german: 'Das Skript ist aktuell.', arabic: 'المذكرة محدثة.' }, { german: 'Das Kapitel hilft.', arabic: 'الفصل يساعد.' }, { german: 'Der Druck läuft.', arabic: 'الطباعة مستمرة.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Paar', arabic: 'الزوج (شخصان أو شيئان)', sentences: [{ german: 'Das Paar passt gut.', arabic: 'الزوج متناسق.' }, { german: 'Das Schuhwerk ist neu.', arabic: 'الحذاء جديد.' }, { german: 'Der Weg beginnt.', arabic: 'الطريق يبدأ.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Haar', arabic: 'الشعر / شعرة', sentences: [{ german: 'Das Haar ist glatt.', arabic: 'الشعر ناعم.' }, { german: 'Das Licht glänzt.', arabic: 'الضوء يلمع.' }, { german: 'Der Tag ist warm.', arabic: 'اليوم دافئ.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Jahr', arabic: 'السنة', sentences: [{ german: 'Das Jahr vergeht schnell.', arabic: 'السنة تمر بسرعة.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }, { german: 'Der Winter kommt.', arabic: 'الشتاء قادم.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Bar', arabic: 'البار / كاش (إقليمي)', sentences: [{ german: 'Das Geld liegt bereit.', arabic: 'المال جاهز.' }, { german: 'Das Konto stimmt.', arabic: 'الحساب مضبوط.' }, { german: 'Der Beleg folgt.', arabic: 'الإيصال يصدر.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -ar) — علوم وتقنية ووثائق', german: 'das Katarakt-Glas', arabic: 'عدسة بصرية (تعبيري)', sentences: [{ german: 'Das Glas ist klar.', arabic: 'العدسة صافية.' }, { german: 'Das Bild passt.', arabic: 'الصورة مناسبة.' }, { german: 'Der Test endet.', arabic: 'الاختبار ينتهي.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Online-Seminar', arabic: 'ندوة أونلاين', sentences: [{ german: 'Das Seminar läuft live.', arabic: 'الندوة مباشرة.' }, { german: 'Das Netz ist stabil.', arabic: 'الشبكة مستقرة.' }, { german: 'Der Link geht.', arabic: 'الرابط يعمل.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Steuerformular', arabic: 'إقرار ضريبي', sentences: [{ german: 'Das Formular ist fertig.', arabic: 'الإقرار جاهز.' }, { german: 'Das Amt prüft es.', arabic: 'المكتب يفحصه.' }, { german: 'Der Termin naht.', arabic: 'الموعد يقترب.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Gast-Honorar', arabic: 'مكافأة ضيف', sentences: [{ german: 'Das Honorar steht fest.', arabic: 'المكافأة محددة.' }, { german: 'Das Team dankt.', arabic: 'الفريق يشكر.' }, { german: 'Der Beleg liegt vor.', arabic: 'الإيصال متاح.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Belegexemplar', arabic: 'نسخة إثبات', sentences: [{ german: 'Das Exemplar kam an.', arabic: 'النسخة وصلت.' }, { german: 'Das Archiv speichert es.', arabic: 'الأرشيف يحفظها.' }, { german: 'Der Verlag sendet es.', arabic: 'الدار ترسلها.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Lagerinventar', arabic: 'جرد المستودع', sentences: [{ german: 'Das Inventar stimmt.', arabic: 'الجرد مطابق.' }, { german: 'Das System zählt.', arabic: 'النظام يحسب.' }, { german: 'Der Tag endet.', arabic: 'اليوم ينتهي.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Schulmobiliar', arabic: 'أثاث مدرسي', sentences: [{ german: 'Das Mobiliar ist neu.', arabic: 'الأثاث جديد.' }, { german: 'Das Zimmer ist hell.', arabic: 'الفصل مشرق.' }, { german: 'Der Start naht.', arabic: 'البداية تقترب.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Grundvokabular', arabic: 'المفردات الأساسية', sentences: [{ german: 'Das Vokabular reicht.', arabic: 'المفردات تكفي.' }, { german: 'Das Buch hilft.', arabic: 'الكتاب يساعد.' }, { german: 'Der Kurs beginnt.', arabic: 'الدورة تبدأ.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Fachglossar', arabic: 'مسرد متخصص', sentences: [{ german: 'Das Glossar erklärt es.', arabic: 'المسرد يشرحه.' }, { german: 'Das Projekt wächst.', arabic: 'المشروع ينمو.' }, { german: 'Der Begriff passt.', arabic: 'المصطلح مناسب.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Wetterradar', arabic: 'رادار الطقس', sentences: [{ german: 'Das Radar zeigt Regen.', arabic: 'الرادار يظهر أمطارًا.' }, { german: 'Das Team warnt.', arabic: 'الفريق يحذّر.' }, { german: 'Der Himmel dunkelt.', arabic: 'السماء تظلم.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -ar) — مركبات ومصطلحات إضافية', german: 'das Schuljahr', arabic: 'السنة الدراسية', sentences: [{ german: 'Das Schuljahr beginnt.', arabic: 'السنة الدراسية تبدأ.' }, { german: 'Das Heft liegt bereit.', arabic: 'الدفتر جاهز.' }, { german: 'Der Plan steht.', arabic: 'الخطة قائمة.' }] }
];

export default function DasArWordsPage() {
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
      const hasEnding = lastToken.toLowerCase().endsWith('ar') && lastToken.length > 2;

      if (hasEnding) {
        const prefixTokens = tokens.slice(0, -1);
        const stem = lastToken.slice(0, -2);
        const ending = lastToken.slice(-2);
        return (
          <span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{parts[0]}</span>{' '}
            {prefixTokens.length > 0 && <span style={{ color: '#ffffff' }}>{prefixTokens.join('-')}-</span>}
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
      if (core.toLowerCase() === 'das') {
        return (
          <React.Fragment key={idx}>
            <span style={{ color: '#ffffff' }}>{prefix}</span>
            <span style={{ color: '#22c55e', fontWeight: 'bold' }}>{core}</span>
            <span style={{ color: '#ffffff' }}>{suffixPunct}</span>
            {space}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}><span style={{ color: '#ffffff' }}>{word}</span>{space}</React.Fragment>;
    });
  };

  const filteredData = arWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -ar)</h1>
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