import React, { useState } from 'react';

const eWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Lampe', arabic: 'المصباح', sentences: [{ german: 'Die Lampe leuchtet hell.', arabic: 'المصباح يضيء بقوة.' }, { german: 'Die Decke ist weiß.', arabic: 'السقف أبيض.' }, { german: 'Das Zimmer wirkt warm.', arabic: 'الغرفة تبدو دافئة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Tasse', arabic: 'الفنجان / الكوب', sentences: [{ german: 'Die Tasse ist heiß.', arabic: 'الكوب ساخن.' }, { german: 'Die Milch fehlt.', arabic: 'الحليب ناقص.' }, { german: 'Das Frühstück beginnt.', arabic: 'الإفطار يبدأ.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Flasche', arabic: 'الزجاجة', sentences: [{ german: 'Die Flasche steht dort.', arabic: 'الزجاجة هناك.' }, { german: 'Die Kappe sitzt fest.', arabic: 'الغطاء محكم.' }, { german: 'Das Wasser ist kalt.', arabic: 'الماء بارد.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Decke', arabic: 'البطانية / الغطاء', sentences: [{ german: 'Die Decke hält warm.', arabic: 'البطانية تدفئ.' }, { german: 'Die Nacht ist kühl.', arabic: 'الليل بارد.' }, { german: 'Das Bett ist bequem.', arabic: 'السرير مريح.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Küche', arabic: 'المطبخ', sentences: [{ german: 'Die Küche ist sauber.', arabic: 'المطبخ نظيف.' }, { german: 'Die Pfanne brät.', arabic: 'المقلاة تقلي.' }, { german: 'Das Essen duftet.', arabic: 'الطعام تفوح رائحته.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Pfanne', arabic: 'المقلاة', sentences: [{ german: 'Die Pfanne ist heiß.', arabic: 'المقلاة ساخنة.' }, { german: 'Die Zwiebeln braten.', arabic: 'البصل يُقلى.' }, { german: 'Das Öl glänzt.', arabic: 'الزيت يلمع.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Schale', arabic: 'الوعاء / السلطانية', sentences: [{ german: 'Die Schale ist tief.', arabic: 'الوعاء عميق.' }, { german: 'Die Früchte liegen drin.', arabic: 'الفاكهة بداخله.' }, { german: 'Das Obst ist frisch.', arabic: 'الفاكهة طازجة.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Kerze', arabic: 'الشمعة', sentences: [{ german: 'Die Kerze brennt ruhig.', arabic: 'الشمعة مشتعلة بهدوء.' }, { german: 'Die Flamme flackert.', arabic: 'اللهب يرتعش.' }, { german: 'Das Licht reicht.', arabic: 'الضوء يكفي.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Seife', arabic: 'الصابون', sentences: [{ german: 'Die Seife riecht gut.', arabic: 'الصابون رائحته جميلة.' }, { german: 'Die Hände sind sauber.', arabic: 'الأيدي نظيفة.' }, { german: 'Das Wasser läuft.', arabic: 'الماء جارٍ.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (die -e) — منزل وأدوات يومية', german: 'die Bürste', arabic: 'الفرشاة', sentences: [{ german: 'Die Bürste liegt hier.', arabic: 'الفرشاة هنا.' }, { german: 'Die Borsten sind weich.', arabic: 'الشعيرات ناعمة.' }, { german: 'Das Haar glänzt.', arabic: 'الشعر يلمع.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Schule', arabic: 'المدرسة', sentences: [{ german: 'Die Schule beginnt früh.', arabic: 'المدرسة تبدأ مبكرًا.' }, { german: 'Die Klasse ist ruhig.', arabic: 'الفصل هادئ.' }, { german: 'Das Heft liegt bereit.', arabic: 'الدفتر جاهز.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Straße', arabic: 'الشارع', sentences: [{ german: 'Die Straße ist breit.', arabic: 'الشارع واسع.' }, { german: 'Die Autos fahren.', arabic: 'السيارات تسير.' }, { german: 'Das Licht wechselt.', arabic: 'الإشارة تتغير.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Brücke', arabic: 'الجسر', sentences: [{ german: 'Die Brücke verbindet Ufer.', arabic: 'الجسر يربط الضفتين.' }, { german: 'Die Lampen leuchten.', arabic: 'الأضواء مضاءة.' }, { german: 'Das Wasser fließt.', arabic: 'الماء يجري.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Halle', arabic: 'القاعة / الصالة', sentences: [{ german: 'Die Halle ist groß.', arabic: 'القاعة كبيرة.' }, { german: 'Die Stühle stehen.', arabic: 'الكراسي مرتبة.' }, { german: 'Das Event startet.', arabic: 'الفعالية تبدأ.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Bühne', arabic: 'خشبة المسرح', sentences: [{ german: 'Die Bühne ist hell.', arabic: 'المسرح مضاء.' }, { german: 'Die Gäste klatschen.', arabic: 'الجمهور يصفق.' }, { german: 'Das Stück beginnt.', arabic: 'العرض يبدأ.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Kasse', arabic: 'الصندوق / الكاشير', sentences: [{ german: 'Die Kasse ist offen.', arabic: 'الصندوق مفتوح.' }, { german: 'Die Schlange ist kurz.', arabic: 'الطابور قصير.' }, { german: 'Das Geld stimmt.', arabic: 'المبلغ مضبوط.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Tasche', arabic: 'الحقيبة', sentences: [{ german: 'Die Tasche ist leicht.', arabic: 'الحقيبة خفيفة.' }, { german: 'Die Bücher passen.', arabic: 'الكتب تسع فيها.' }, { german: 'Das Fach schließt.', arabic: 'الجيب يُغلق.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Wiese', arabic: 'المرج / العشب', sentences: [{ german: 'Die Wiese ist grün.', arabic: 'المرج أخضر.' }, { german: 'Die Blumen blühen.', arabic: 'الأزهار تتفتح.' }, { german: 'Das Gras duftet.', arabic: 'العشب يفوح.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Höhle', arabic: 'الكهف', sentences: [{ german: 'Die Höhle ist kühl.', arabic: 'الكهف بارد.' }, { german: 'Die Steine sind nass.', arabic: 'الصخور رطبة.' }, { german: 'Das Echo hallt.', arabic: 'الصدى يتردد.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (die -e) — أماكن ومدارس وطرق', german: 'die Oase', arabic: 'الواحة', sentences: [{ german: 'Die Oase bietet Schatten.', arabic: 'الواحة توفر الظل.' }, { german: 'Die Palmen rauschen.', arabic: 'النخيل يهمس.' }, { german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Blume', arabic: 'الزهرة', sentences: [{ german: 'Die Blume duftet fein.', arabic: 'الزهرة تفوح برقة.' }, { german: 'Die Blätter sind grün.', arabic: 'الأوراق خضراء.' }, { german: 'Das Glas hält sie.', arabic: 'الإناء يحملها.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Wolke', arabic: 'السحابة', sentences: [{ german: 'Die Wolke zieht vorbei.', arabic: 'السحابة تمر.' }, { german: 'Die Luft wird kühler.', arabic: 'الهواء يصبح أبرد.' }, { german: 'Das Licht wechselt.', arabic: 'الضوء يتغير.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Sonne', arabic: 'الشمس', sentences: [{ german: 'Die Sonne scheint klar.', arabic: 'الشمس تشرق بوضوح.' }, { german: 'Die Wärme steigt.', arabic: 'الدفء يرتفع.' }, { german: 'Das Feld leuchtet.', arabic: 'الحقل يضيء.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Welle', arabic: 'الموجة', sentences: [{ german: 'Die Welle bricht sanft.', arabic: 'الموجة تنكسر بهدوء.' }, { german: 'Die Gischt schäumt.', arabic: 'الزبد يثور.' }, { german: 'Das Ufer bleibt.', arabic: 'الشاطئ ثابت.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Frage', arabic: 'السؤال', sentences: [{ german: 'Die Frage ist wichtig.', arabic: 'السؤال مهم.' }, { german: 'Die Antwort folgt.', arabic: 'الإجابة تأتي.' }, { german: 'Das Thema bleibt.', arabic: 'الموضوع مستمر.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Sprache', arabic: 'اللغة', sentences: [{ german: 'Die Sprache verbindet.', arabic: 'اللغة تربط الناس.' }, { german: 'Die Wörter wachsen.', arabic: 'الكلمات تزيد.' }, { german: 'Das Üben hilft.', arabic: 'التدريب يفيد.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Farbe', arabic: 'اللون', sentences: [{ german: 'Die Farbe passt gut.', arabic: 'اللون مناسب جدًا.' }, { german: 'Die Kante leuchtet.', arabic: 'الحافة تلمع.' }, { german: 'Das Bild wirkt.', arabic: 'الصورة مؤثرة.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Reise', arabic: 'الرحلة', sentences: [{ german: 'Die Reise beginnt bald.', arabic: 'الرحلة تبدأ قريبًا.' }, { german: 'Die Taschen stehen.', arabic: 'الحقائب جاهزة.' }, { german: 'Das Ticket gilt.', arabic: 'التذكرة سارية.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Woche', arabic: 'الأسبوع', sentences: [{ german: 'Die Woche vergeht fix.', arabic: 'الأسبوع يمر بسرعة.' }, { german: 'Die Pläne stehen.', arabic: 'الخطط جاهزة.' }, { german: 'Das Ziel naht.', arabic: 'الهدف يقترب.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (die -e) — مفاهيم وطبيعة وحياة', german: 'die Ruhe', arabic: 'الهدوء', sentences: [{ german: 'Die Ruhe tut gut.', arabic: 'الهدوء مريح.' }, { german: 'Die Nacht ist still.', arabic: 'الليل هادئ.' }, { german: 'Das Herz entspannt.', arabic: 'القلب يرتاح.' }] }
];

export default function DieEWordsPage() {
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
      const hasEnding = noun.toLowerCase().endsWith('e') && noun.length > 1;
      const stem = hasEnding ? noun.slice(0, -1) : noun;
      const ending = hasEnding ? noun.slice(-1) : '';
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
      if (lower.endsWith('e') && core.length > 1 && lower !== 'die') {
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

  const filteredData = eWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المؤنثة (die -e)</h1>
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