import React, { useState } from 'react';

const eckWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Dreieck', arabic: 'المثلث', sentences: [{ german: 'Das Dreieck hat drei Seiten.', arabic: 'المثلث له ثلاثة أضلاع.' }, { german: 'Das Blatt zeigt es.', arabic: 'الورقة توضحه.' }, { german: 'Der Winkel stimmt.', arabic: 'الزاوية صحيحة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Viereck', arabic: 'الشكل الرباعي', sentences: [{ german: 'Das Viereck ist regelmäßig.', arabic: 'الشكل الرباعي منتظم.' }, { german: 'Das Modell hilft.', arabic: 'النموذج يساعد.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Rechteck', arabic: 'المستطيل', sentences: [{ german: 'Das Rechteck ist lang.', arabic: 'المستطيل طويل.' }, { german: 'Das Zimmer hat die Form.', arabic: 'الغرفة بهذا الشكل.' }, { german: 'Der Tisch passt.', arabic: 'الطاولة مناسبة.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Fünfeck', arabic: 'الخماسي', sentences: [{ german: 'Das Fünfeck hat fünf Ecken.', arabic: 'الخماسي له خمس زوايا.' }, { german: 'Das Bild ist klar.', arabic: 'الصورة واضحة.' }, { german: 'Der Stern glänzt.', arabic: 'النجم يلمع.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Sechseck', arabic: 'السداسي', sentences: [{ german: 'Das Sechseck wirkt stabil.', arabic: 'السداسي يبدو ثابتًا.' }, { german: 'Das Muster ist fein.', arabic: 'النمط دقيق.' }, { german: 'Der Rahmen hält.', arabic: 'الإطار متين.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Siebeneck', arabic: 'السباعي', sentences: [{ german: 'Das Siebeneck ist selten.', arabic: 'السباعي نادر.' }, { german: 'Das Buch zeigt es.', arabic: 'الكتاب يعرضه.' }, { german: 'Der Kurs erklärt es.', arabic: 'الدرس يشرحه.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Achteck', arabic: 'الثماني', sentences: [{ german: 'Das Achteck ist symmetrisch.', arabic: 'الثماني متماثل.' }, { german: 'Das Schild hat die Form.', arabic: 'اللافتة بهذا الشكل.' }, { german: 'Der Turm steht.', arabic: 'البرج قائم.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Neuneck', arabic: 'التساعي', sentences: [{ german: 'Das Neuneck ist komplex.', arabic: 'التساعي معقد.' }, { german: 'Das Blatt ist groß.', arabic: 'اللوحة كبيرة.' }, { german: 'Der Zirkel hilft.', arabic: 'الفرجار يساعد.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Zehneck', arabic: 'العشاري', sentences: [{ german: 'Das Zehneck hat zehn Seiten.', arabic: 'العشاري له عشرة أضلاع.' }, { german: 'Das Diagramm ist sauber.', arabic: 'الرسم نظيف.' }, { german: 'Der Wert stimmt.', arabic: 'القيمة صحيحة.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -eck) — أشكال هندسية أساسية', german: 'das Vieleck', arabic: 'المضلع', sentences: [{ german: 'Das Vieleck ist geschlossen.', arabic: 'المضلع مغلق.' }, { german: 'Das Skript erklärt es.', arabic: 'الملف يشرحه.' }, { german: 'Der Begriff passt.', arabic: 'المصطلح مناسب.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Zwölfeck', arabic: 'اثنا عشري الأضلاع', sentences: [{ german: 'Das Zwölfeck ist selten.', arabic: 'الشكل نادر.' }, { german: 'Das Modell ist genau.', arabic: 'النموذج دقيق.' }, { german: 'Der Plan steht.', arabic: 'الخطة جاهزة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Eck', arabic: 'الزاوية / الركن (إقليمي)', sentences: [{ german: 'Das Eck ist eng.', arabic: 'الركن ضيق.' }, { german: 'Das Licht fehlt.', arabic: 'الضوء ينقص.' }, { german: 'Der Tisch steht dort.', arabic: 'الطاولة هناك.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Dreieck-Modell', arabic: 'نموذج المثلث', sentences: [{ german: 'Das Modell ist klar.', arabic: 'النموذج واضح.' }, { german: 'Das Blatt liegt vor.', arabic: 'الورقة متاحة.' }, { german: 'Der Kurs läuft.', arabic: 'الدورة مستمرة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Viereck-Feld', arabic: 'حقل رباعي', sentences: [{ german: 'Das Feld ist eben.', arabic: 'الحقل مستوٍ.' }, { german: 'Das Gras wächst.', arabic: 'العشب ينمو.' }, { german: 'Der Weg führt hin.', arabic: 'الطريق يؤدي إليه.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Rechteck-Fenster', arabic: 'نافذة مستطيلة', sentences: [{ german: 'Das Fenster ist groß.', arabic: 'النافذة كبيرة.' }, { german: 'Das Licht fällt ein.', arabic: 'الضوء يدخل.' }, { german: 'Der Rahmen ist weiß.', arabic: 'الإطار أبيض.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Sechseck-Muster', arabic: 'نمط سداسي', sentences: [{ german: 'Das Muster ist modern.', arabic: 'النمط حديث.' }, { german: 'Das Glas glänzt.', arabic: 'الزجاج يلمع.' }, { german: 'Der Boden ist sauber.', arabic: 'الأرض نظيفة.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Achteck-Dach', arabic: 'سقف ثماني', sentences: [{ german: 'Das Dach schützt gut.', arabic: 'السقف يحمي جيدًا.' }, { german: 'Das Haus ist alt.', arabic: 'المنزل قديم.' }, { german: 'Der Regen fällt.', arabic: 'المطر يسقط.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Vieleck-Netz', arabic: 'شبكة مضلعات', sentences: [{ german: 'Das Netz ist dicht.', arabic: 'الشبكة كثيفة.' }, { german: 'Das System läuft.', arabic: 'النظام يعمل.' }, { german: 'Der Test endet.', arabic: 'الاختبار ينتهي.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Dreieck-Segel', arabic: 'شراع مثلث', sentences: [{ german: 'Das Segel fängt Wind.', arabic: 'الشراع يلتقط الريح.' }, { german: 'Das Boot fährt.', arabic: 'القارب يسير.' }, { german: 'Der See ist ruhig.', arabic: 'البحيرة هادئة.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -eck) — هندسة وتصاميم ومركبات', german: 'das Dreieck-Schild', arabic: 'لافتة مثلثة', sentences: [{ german: 'Das Schild warnt.', arabic: 'اللافتة تحذّر.' }, { german: 'Das Licht ist an.', arabic: 'النور مضاء.' }, { german: 'Der Weg ist frei.', arabic: 'الطريق سالك.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Viereck-Blatt', arabic: 'ورقة رباعية', sentences: [{ german: 'Das Blatt liegt dort.', arabic: 'الورقة هناك.' }, { german: 'Das Heft ist voll.', arabic: 'الدفتر ممتلئ.' }, { german: 'Der Stift ruht.', arabic: 'القلم متوقف.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Rechteck-Brett', arabic: 'لوح مستطيل', sentences: [{ german: 'Das Brett ist glatt.', arabic: 'اللوح ناعم.' }, { german: 'Das Holz ist trocken.', arabic: 'الخشب جاف.' }, { german: 'Der Tisch steht.', arabic: 'الطاولة قائمة.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Fünfeck-Haus', arabic: 'مبنى خماسي', sentences: [{ german: 'Das Haus fällt auf.', arabic: 'المبنى لافت للنظر.' }, { german: 'Das Glas glänzt.', arabic: 'الزجاج يلمع.' }, { german: 'Der Hof ist weit.', arabic: 'الفناء واسع.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Sechseck-Fenster', arabic: 'نافذة سداسية', sentences: [{ german: 'Das Fenster ist klein.', arabic: 'النافذة صغيرة.' }, { german: 'Das Licht kommt rein.', arabic: 'الضوء يدخل.' }, { german: 'Der Raum ist warm.', arabic: 'الغرفة دافئة.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Achteck-Becken', arabic: 'حوض ثماني', sentences: [{ german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' }, { german: 'Das Steinwerk hält.', arabic: 'الحجر متين.' }, { german: 'Der Garten ist still.', arabic: 'الحديقة هادئة.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Vieleck-Raster', arabic: 'شبكة هندسية', sentences: [{ german: 'Das Raster hilft.', arabic: 'الشبكة تساعد.' }, { german: 'Das Bild sitzt.', arabic: 'الصورة مضبوطة.' }, { german: 'Der Plan passt.', arabic: 'الخطة مناسبة.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Dreieck-Tuch', arabic: 'وشاح مثلث', sentences: [{ german: 'Das Tuch ist weich.', arabic: 'الوشاح ناعم.' }, { german: 'Das Wetter ist kühl.', arabic: 'الطقس بارد.' }, { german: 'Der Tag beginnt.', arabic: 'اليوم يبدأ.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Rechteck-Bild', arabic: 'لوحة مستطيلة', sentences: [{ german: 'Das Bild hängt gerade.', arabic: 'اللوحة معلّقة باستقامة.' }, { german: 'Das Licht passt.', arabic: 'الإضاءة مناسبة.' }, { german: 'Der Raum wirkt.', arabic: 'الغرفة مؤثرة.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Viereck-Zeichen', arabic: 'رمز رباعي', sentences: [{ german: 'Das Zeichen ist klar.', arabic: 'الرمز واضح.' }, { german: 'Das Signal läuft.', arabic: 'الإشارة تعمل.' }, { german: 'Der Text endet.', arabic: 'النص ينتهي.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -eck) — مصطلحات إضافية', german: 'das Sechseck-Tile', arabic: 'بلاطة سداسية', sentences: [{ german: 'Die Fliese ist glatt.', arabic: 'البلاطة ناعمة.' }, { german: 'Das Bad glänzt.', arabic: 'الحمام يلمع.' }, { german: 'Der Boden ist eben.', arabic: 'الأرض مستوية.' }] }
];

export default function DasEckWordsPage() {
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
      const hasEnding = lastToken.toLowerCase().endsWith('eck') && lastToken.length > 3;

      if (hasEnding) {
        const prefixTokens = tokens.slice(0, -1);
        const stem = lastToken.slice(0, -3);
        const ending = lastToken.slice(-3);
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

  const filteredData = eckWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -eck)</h1>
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