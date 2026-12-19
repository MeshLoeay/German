import React, { useState } from 'react';

const telWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Drittel', arabic: 'الثلث', sentences: [{ german: 'Das Drittel ist groß genug.', arabic: 'الثلث كافٍ.' }, { german: 'Das Drittel fehlt noch.', arabic: 'الثلث ما زال ناقصًا.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Viertel', arabic: 'الربع / الحي', sentences: [{ german: 'Das Viertel ist ruhig.', arabic: 'الحي هادئ.' }, { german: 'Das Viertel kostet wenig.', arabic: 'الربع تكلفته قليلة.' }, { german: 'Der Weg ist kurz.', arabic: 'الطريق قصير.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Fünftel', arabic: 'الخُمس', sentences: [{ german: 'Das Fünftel reicht aus.', arabic: 'الخُمس يكفي.' }, { german: 'Das Ergebnis steht fest.', arabic: 'النتيجة مؤكدة.' }, { german: 'Der Anteil steigt.', arabic: 'النسبة ترتفع.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Sechstel', arabic: 'السُدس', sentences: [{ german: 'Das Sechstel ist klein.', arabic: 'السُدس صغير.' }, { german: 'Das Blatt zeigt es.', arabic: 'الورقة توضحه.' }, { german: 'Der Wert sinkt.', arabic: 'القيمة تقل.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Siebtel', arabic: 'السُبع', sentences: [{ german: 'Das Siebtel bleibt übrig.', arabic: 'السُبع متبقٍ.' }, { german: 'Das Modell erklärt es.', arabic: 'النموذج يشرحه.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Achtel', arabic: 'الثُمن', sentences: [{ german: 'Das Achtel ist genau.', arabic: 'الثُمن دقيق.' }, { german: 'Das Maß stimmt.', arabic: 'المقياس صحيح.' }, { german: 'Der Rest bleibt.', arabic: 'الباقي محفوظ.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Neuntel', arabic: 'التُسع', sentences: [{ german: 'Das Neuntel ist gering.', arabic: 'التُسع ضئيل.' }, { german: 'Das Heft hilft.', arabic: 'الدفتر يساعد.' }, { german: 'Der Anteil ist klar.', arabic: 'الحصة واضحة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Zehntel', arabic: 'العُشر', sentences: [{ german: 'Das Zehntel zählt.', arabic: 'العُشر مهم.' }, { german: 'Das Ziel rückt näher.', arabic: 'الهدف يقترب.' }, { german: 'Der Wert passt.', arabic: 'القيمة مناسبة.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Zwanzigstel', arabic: 'جزء من عشرين', sentences: [{ german: 'Das Zwanzigstel ist winzig.', arabic: 'الجزء صغير جدًا.' }, { german: 'Das Diagramm zeigt es.', arabic: 'الرسم يوضحه.' }, { german: 'Der Test läuft.', arabic: 'الاختبار مستمر.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -tel) — كسور وأجزاء أساسية', german: 'das Hundertstel', arabic: 'جزء من مئة', sentences: [{ german: 'Das Hundertstel entscheidet.', arabic: 'الجزء يحسم النتيجة.' }, { german: 'Das Gerät misst es.', arabic: 'الجهاز يقيسه.' }, { german: 'Der Wert ist exakt.', arabic: 'القيمة دقيقة.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Tausendstel', arabic: 'جزء من ألف', sentences: [{ german: 'Das Tausendstel ist fein.', arabic: 'الجزء دقيق.' }, { german: 'Das Labor prüft es.', arabic: 'المختبر يفحصه.' }, { german: 'Der Takt stimmt.', arabic: 'النبض مضبوط.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Mittel', arabic: 'الوسيلة / الوسط', sentences: [{ german: 'Das Mittel wirkt schnell.', arabic: 'الوسيلة فعالة.' }, { german: 'Das Ziel ist klar.', arabic: 'الهدف واضح.' }, { german: 'Der Weg ist offen.', arabic: 'الطريق مفتوح.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Verkehrsmittel', arabic: 'وسيلة مواصلات', sentences: [{ german: 'Das Verkehrsmittel fährt pünktlich.', arabic: 'الوسيلة تعمل في موعدها.' }, { german: 'Das Ticket gilt.', arabic: 'التذكرة سارية.' }, { german: 'Der Bahnsteig ist voll.', arabic: 'الرصيف مزدحم.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Zahlungsmittel', arabic: 'وسيلة دفع', sentences: [{ german: 'Das Zahlungsmittel ist sicher.', arabic: 'وسيلة الدفع آمنة.' }, { german: 'Das Konto ist aktiv.', arabic: 'الحساب نشط.' }, { german: 'Der Beleg folgt.', arabic: 'الإيصال يصدر.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Lebensmittel', arabic: 'مادة غذائية', sentences: [{ german: 'Das Lebensmittel ist frisch.', arabic: 'المادة الغذائية طازجة.' }, { german: 'Das Regal ist voll.', arabic: 'الرف ممتلئ.' }, { german: 'Der Preis stimmt.', arabic: 'السعر مناسب.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Hilfsmittel', arabic: 'أداة مساعدة', sentences: [{ german: 'Das Hilfsmittel erleichtert es.', arabic: 'الأداة تسهّله.' }, { german: 'Das Team nutzt es.', arabic: 'الفريق يستخدمها.' }, { german: 'Der Erfolg wächst.', arabic: 'النجاح يزيد.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Heilmittel', arabic: 'دواء / علاج', sentences: [{ german: 'Das Heilmittel hilft bald.', arabic: 'العلاج يفيد قريبًا.' }, { german: 'Das Rezept liegt vor.', arabic: 'الوصفة متاحة.' }, { german: 'Der Arzt berät.', arabic: 'الطبيب ينصح.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Reinigungsmittel', arabic: 'منظف', sentences: [{ german: 'Das Reinigungsmittel riecht frisch.', arabic: 'المنظف رائحته منعشة.' }, { german: 'Das Bad glänzt.', arabic: 'الحمام يلمع.' }, { german: 'Der Boden ist sauber.', arabic: 'الأرض نظيفة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Druckmittel', arabic: 'وسيلة ضغط', sentences: [{ german: 'Das Druckmittel wirkt selten.', arabic: 'وسيلة الضغط نادرة النجاح.' }, { german: 'Das Gespräch hilft mehr.', arabic: 'الحوار أنفع.' }, { german: 'Der Konflikt endet.', arabic: 'الخلاف ينتهي.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -tel) — مفاهيم وقياس ووسائل', german: 'das Hauptmittel', arabic: 'الوسيلة الرئيسية', sentences: [{ german: 'Das Hauptmittel ist einfach.', arabic: 'الوسيلة الرئيسية بسيطة.' }, { german: 'Das Ergebnis passt.', arabic: 'النتيجة مناسبة.' }, { german: 'Der Kurs hilft.', arabic: 'الدورة تساعد.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Stadtviertel', arabic: 'حي سكني', sentences: [{ german: 'Das Stadtviertel ist lebendig.', arabic: 'الحي نابض بالحياة.' }, { german: 'Das Café ist voll.', arabic: 'المقهى ممتلئ.' }, { german: 'Der Park ist nah.', arabic: 'الحديقة قريبة.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Wohnviertel', arabic: 'حي سكني هادئ', sentences: [{ german: 'Das Wohnviertel liegt grün.', arabic: 'الحي محاط بالخضرة.' }, { german: 'Das Haus ist neu.', arabic: 'المنزل جديد.' }, { german: 'Der Abend ist still.', arabic: 'المساء هادئ.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Geschäftsviertel', arabic: 'حي تجاري', sentences: [{ german: 'Das Geschäftsviertel wächst.', arabic: 'الحي التجاري يتوسع.' }, { german: 'Das Büro ist offen.', arabic: 'المكتب مفتوح.' }, { german: 'Der Verkehr fließt.', arabic: 'المرور منساب.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Universitätsviertel', arabic: 'حي جامعي', sentences: [{ german: 'Das Universitätsviertel ist jung.', arabic: 'الحي الجامعي حيوي.' }, { german: 'Das Buch ist teuer.', arabic: 'الكتاب غالٍ.' }, { german: 'Der Campus lebt.', arabic: 'الحرم نشط.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Bankenviertel', arabic: 'حي المال والبنوك', sentences: [{ german: 'Das Bankenviertel ist hoch.', arabic: 'الحي عالي الأبراج.' }, { german: 'Das Gebäude glänzt.', arabic: 'المبنى يلمع.' }, { german: 'Der Morgen beginnt.', arabic: 'الصباح يبدأ.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Altersdrittel', arabic: 'ثلث العمر', sentences: [{ german: 'Das Thema ist ruhig.', arabic: 'الموضوع هادئ.' }, { german: 'Das Gespräch fließt.', arabic: 'الحديث منساب.' }, { german: 'Der Blick ist klar.', arabic: 'النظرة واضحة.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Dritteljahr', arabic: 'ثلث سنة', sentences: [{ german: 'Das Jahr vergeht.', arabic: 'السنة تمر.' }, { german: 'Das Ziel steht.', arabic: 'الهدف قائم.' }, { german: 'Der Plan hilft.', arabic: 'الخطة تساعد.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Mittelalter', arabic: 'العصور الوسطى', sentences: [{ german: 'Das Museum zeigt es.', arabic: 'المتحف يعرضه.' }, { german: 'Das Buch erklärt es.', arabic: 'الكتاب يشرحه.' }, { german: 'Der Turm steht noch.', arabic: 'البرج ما زال قائمًا.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Mittelfeld', arabic: 'خط الوسط', sentences: [{ german: 'Das Mittelfeld kämpft.', arabic: 'خط الوسط يجتهد.' }, { german: 'Das Spiel läuft.', arabic: 'المباراة مستمرة.' }, { german: 'Der Ball rollt.', arabic: 'الكرة تتحرك.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -tel) — أحياء ومناطق ومصطلحات', german: 'das Arbeitsmittel', arabic: 'أداة عمل', sentences: [{ german: 'Das Arbeitsmittel ist neu.', arabic: 'أداة العمل جديدة.' }, { german: 'Das Team nutzt es.', arabic: 'الفريق يستخدمها.' }, { german: 'Der Tag läuft.', arabic: 'اليوم يمشي.' }] }
];

export default function DasTelWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('tel') && noun.length > 3;
      const stem = hasEnding ? noun.slice(0, -3) : noun;
      const ending = hasEnding ? noun.slice(-3) : '';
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

  const filteredData = telWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -tel)</h1>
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