import React, { useState } from 'react';

const chenWordsData = [
  { id: 1, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Mädchen', arabic: 'الفتاة', sentences: [{ german: 'Das Mädchen liest ein Buch.', arabic: 'الفتاة تقرأ كتابًا.' }, { german: 'Das Mädchen lacht gern.', arabic: 'الفتاة تضحك كثيرًا.' }, { german: 'Das Heft gehört dem Mädchen.', arabic: 'الدفتر يخص الفتاة.' }] },
  { id: 2, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Brötchen', arabic: 'لفة الخبز الصغيرة', sentences: [{ german: 'Das Brötchen ist noch warm.', arabic: 'لفة الخبز ما زالت دافئة.' }, { german: 'Das Brötchen liegt im Korb.', arabic: 'لفة الخبز في السلة.' }, { german: 'Das Frühstück schmeckt gut.', arabic: 'الإفطار لذيذ.' }] },
  { id: 3, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Kaninchen', arabic: 'الأرنب', sentences: [{ german: 'Das Kaninchen frisst Möhren.', arabic: 'الأرنب يأكل الجزر.' }, { german: 'Das Kaninchen hoppelt schnell.', arabic: 'الأرنب يقفز بسرعة.' }, { german: 'Das Gehege ist sauber.', arabic: 'القفص نظيف.' }] },
  { id: 4, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Kätzchen', arabic: 'القطة الصغيرة', sentences: [{ german: 'Das Kätzchen schläft auf dem Sofa.', arabic: 'القطة الصغيرة تنام على الأريكة.' }, { german: 'Das Kätzchen ist verspielt.', arabic: 'القطة الصغيرة مرحة.' }, { german: 'Das Körbchen ist weich.', arabic: 'السلة ناعمة.' }] },
  { id: 5, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Stübchen', arabic: 'الغرفة الصغيرة', sentences: [{ german: 'Das Stübchen ist gemütlich.', arabic: 'الغرفة الصغيرة مريحة.' }, { german: 'Das Fenster ist offen.', arabic: 'الشباك مفتوح.' }, { german: 'Das Licht ist warm.', arabic: 'الإضاءة دافئة.' }] },
  { id: 6, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Häuschen', arabic: 'المنزل الصغير', sentences: [{ german: 'Das Häuschen steht im Wald.', arabic: 'المنزل الصغير في الغابة.' }, { german: 'Das Dach ist rot.', arabic: 'السقف أحمر.' }, { german: 'Das Tor ist geschlossen.', arabic: 'البوابة مغلقة.' }] },
  { id: 7, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Gläschen', arabic: 'الكأس الصغير', sentences: [{ german: 'Das Gläschen steht am Tisch.', arabic: 'الكأس الصغير على الطاولة.' }, { german: 'Das Wasser ist klar.', arabic: 'الماء صافٍ.' }, { german: 'Das Gespräch beginnt.', arabic: 'الحديث يبدأ.' }] },
  { id: 8, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Türchen', arabic: 'الباب الصغير', sentences: [{ german: 'Das Türchen klemmt leicht.', arabic: 'الباب الصغير يعلق قليلًا.' }, { german: 'Das Schloss ist neu.', arabic: 'القفل جديد.' }, { german: 'Das Licht geht an.', arabic: 'النور يضيء.' }] },
  { id: 9, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Päckchen', arabic: 'الطرد الصغير', sentences: [{ german: 'Das Päckchen kam heute an.', arabic: 'الطرد الصغير وصل اليوم.' }, { german: 'Das Papier ist fest.', arabic: 'الورق متين.' }, { german: 'Das Band ist rot.', arabic: 'الشريط أحمر.' }] },
  { id: 10, categoryNum: 1, categoryTitle: 'نهاية (das -chen) — الأشهر واليومي', german: 'das Sträßchen', arabic: 'الشارع الصغير', sentences: [{ german: 'Das Sträßchen ist ruhig.', arabic: 'الشارع الصغير هادئ.' }, { german: 'Das Auto fährt langsam.', arabic: 'السيارة تسير ببطء.' }, { german: 'Das Ziel ist nah.', arabic: 'الهدف قريب.' }] },

  { id: 11, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Tischchen', arabic: 'الطاولة الصغيرة', sentences: [{ german: 'Das Tischchen steht neben dem Sofa.', arabic: 'الطاولة الصغيرة بجانب الأريكة.' }, { german: 'Das Buch liegt darauf.', arabic: 'الكتاب عليها.' }, { german: 'Das Licht ist weich.', arabic: 'الإضاءة هادئة.' }] },
  { id: 12, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Bäumchen', arabic: 'الشجيرة الصغيرة', sentences: [{ german: 'Das Bäumchen wächst im Hof.', arabic: 'الشجيرة تنمو في الفناء.' }, { german: 'Das Blatt ist grün.', arabic: 'الورقة خضراء.' }, { german: 'Das Wasser hilft.', arabic: 'الماء يساعد.' }] },
  { id: 13, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Blümchen', arabic: 'الزهرة الصغيرة', sentences: [{ german: 'Das Blümchen blüht im Topf.', arabic: 'الزهرة الصغيرة تتفتح في الأصيص.' }, { german: 'Das Fenster ist hell.', arabic: 'الشباك مضيء.' }, { german: 'Das Zimmer duftet.', arabic: 'الغرفة تفوح برائحة طيبة.' }] },
  { id: 14, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Hündchen', arabic: 'الجرو الصغير', sentences: [{ german: 'Das Hündchen läuft fröhlich.', arabic: 'الجرو يركض بسعادة.' }, { german: 'Das Halsband ist blau.', arabic: 'الطوق أزرق.' }, { german: 'Das Tor ist offen.', arabic: 'البوابة مفتوحة.' }] },
  { id: 15, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Vögelchen', arabic: 'العصفور الصغير', sentences: [{ german: 'Das Vögelchen sitzt am Ast.', arabic: 'العصفور على الغصن.' }, { german: 'Das Lied klingt klar.', arabic: 'التغريد واضح.' }, { german: 'Das Wetter ist mild.', arabic: 'الطقس معتدل.' }] },
  { id: 16, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Körbchen', arabic: 'السلة الصغيرة', sentences: [{ german: 'Das Körbchen steht im Flur.', arabic: 'السلة الصغيرة في المدخل.' }, { german: 'Das Obst liegt drin.', arabic: 'الفاكهة بداخلها.' }, { german: 'Das Band hält gut.', arabic: 'الشريط يثبت جيدًا.' }] },
  { id: 17, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Schäfchen', arabic: 'الحمل الصغير', sentences: [{ german: 'Das Schäfchen bleibt nah.', arabic: 'الحمل يبقى قريبًا.' }, { german: 'Das Gras ist weich.', arabic: 'العشب ناعم.' }, { german: 'Das Feld ist weit.', arabic: 'الحقل واسع.' }] },
  { id: 18, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Tässchen', arabic: 'الفنجان الصغير', sentences: [{ german: 'Das Tässchen ist noch heiß.', arabic: 'الفنجان ما زال ساخنًا.' }, { german: 'Das Aroma ist stark.', arabic: 'النكهة قوية.' }, { german: 'Das Tablett ist voll.', arabic: 'الصينية ممتلئة.' }] },
  { id: 19, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Säckchen', arabic: 'الكيس الصغير', sentences: [{ german: 'Das Säckchen liegt im Schrank.', arabic: 'الكيس الصغير في الخزانة.' }, { german: 'Das Gewicht ist gering.', arabic: 'الوزن خفيف.' }, { german: 'Das Band ist zu.', arabic: 'الرباط مغلق.' }] },
  { id: 20, categoryNum: 2, categoryTitle: 'نهاية (das -chen) — منزل وطبيعة وحياة', german: 'das Dörfchen', arabic: 'القرية الصغيرة', sentences: [{ german: 'Das Dörfchen liegt im Tal.', arabic: 'القرية الصغيرة في الوادي.' }, { german: 'Das Tempo ist ruhig.', arabic: 'الإيقاع هادئ.' }, { german: 'Das Licht geht an.', arabic: 'الأنوار تضاء.' }] },

  { id: 21, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Wölkchen', arabic: 'السحابة الصغيرة', sentences: [{ german: 'Das Wölkchen zieht vorbei.', arabic: 'السحابة الصغيرة تمر.' }, { german: 'Das Blau ist klar.', arabic: 'زرقة السماء صافية.' }, { german: 'Das Licht bleibt.', arabic: 'الضوء باقٍ.' }] },
  { id: 22, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Flämmchen', arabic: 'الشعلة الصغيرة', sentences: [{ german: 'Das Flämmchen flackert leicht.', arabic: 'الشعلة الصغيرة تومض.' }, { german: 'Das Zimmer ist still.', arabic: 'الغرفة هادئة.' }, { german: 'Das Fenster ist zu.', arabic: 'الشباك مغلق.' }] },
  { id: 23, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Räumchen', arabic: 'الغرفة الضيقة الصغيرة', sentences: [{ german: 'Das Räumchen dient als Lager.', arabic: 'تُستخدم كمخزن.' }, { german: 'Das Regal ist voll.', arabic: 'الرف ممتلئ.' }, { german: 'Das Licht ist hell.', arabic: 'الإضاءة ساطعة.' }] },
  { id: 24, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Bildchen', arabic: 'الصورة الصغيرة', sentences: [{ german: 'Das Bildchen steckt im Buch.', arabic: 'الصورة الصغيرة داخل الكتاب.' }, { german: 'Das Motiv ist alt.', arabic: 'المشهد قديم.' }, { german: 'Das Papier ist glatt.', arabic: 'الورق أملس.' }] },
  { id: 25, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Lichtchen', arabic: 'الضوء الخافت الصغير', sentences: [{ german: 'Das Lichtchen brennt nachts.', arabic: 'يضيء ليلًا.' }, { german: 'Das Flurlicht hilft.', arabic: 'إضاءة الممر تساعد.' }, { german: 'Das Haus schläft.', arabic: 'المنزل هادئ.' }] },
  { id: 26, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Sternchen', arabic: 'النجمة الصغيرة', sentences: [{ german: 'Das Sternchen markiert den Hinweis.', arabic: 'تشير إلى الملاحظة.' }, { german: 'Das Blatt ist klar.', arabic: 'الصفحة واضحة.' }, { german: 'Das Zeichen hilft.', arabic: 'العلامة تساعد.' }] },
  { id: 27, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Fähnchen', arabic: 'العلم الصغير', sentences: [{ german: 'Das Fähnchen weht im Wind.', arabic: 'العلم الصغير يرفرف.' }, { german: 'Das Stadion ist voll.', arabic: 'الملعب ممتلئ.' }, { german: 'Das Spiel beginnt.', arabic: 'المباراة تبدأ.' }] },
  { id: 28, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Süppchen', arabic: 'الشوربة الخفيفة', sentences: [{ german: 'Das Süppchen wärmt schnell.', arabic: 'تدفئ بسرعة.' }, { german: 'Das Brot liegt daneben.', arabic: 'الخبز بجانبها.' }, { german: 'Das Abendessen ist fertig.', arabic: 'العشاء جاهز.' }] },
  { id: 29, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Wörtchen', arabic: 'الكلمة الصغيرة', sentences: [{ german: 'Das Wörtchen ändert den Sinn.', arabic: 'تغيّر المعنى.' }, { german: 'Das Beispiel zeigt es.', arabic: 'المثال يوضح ذلك.' }, { german: 'Das Heft ist offen.', arabic: 'الدفتر مفتوح.' }] },
  { id: 30, categoryNum: 3, categoryTitle: 'نهاية (das -chen) — إضافات ومفردات متقدمة', german: 'das Stühlchen', arabic: 'الكرسي الصغير', sentences: [{ german: 'Das Stühlchen steht am Tisch.', arabic: 'الكرسي الصغير عند الطاولة.' }, { german: 'Das Holz ist glatt.', arabic: 'الخشب ناعم.' }, { german: 'Das Zimmer ist hell.', arabic: 'الغرفة مشرقة.' }] }
];

const pureChenWordsData = chenWordsData.filter((item) =>
  item.german.trim().split(/\s+/).pop().toLowerCase().endsWith('chen')
);

export default function DasChenWordsPage() {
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

  const renderColoredChenWord = (germanStr) => {
    const parts = germanStr.trim().split(/\s+/);
    if (parts.length > 0 && parts[0].toLowerCase() === 'das') {
      const noun = parts.slice(1).join(' ');
      const hasEnding = noun.toLowerCase().endsWith('chen') && noun.length > 4;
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
      if (lowerCore.endsWith('chen') && core.length > 4) {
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

  const filteredData = pureChenWordsData.filter(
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

      <h1 className="page-title">كلمات الأداة المحايدة (das -chen)</h1>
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
                  <div className="german-word">{renderColoredChenWord(item.german)}</div>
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