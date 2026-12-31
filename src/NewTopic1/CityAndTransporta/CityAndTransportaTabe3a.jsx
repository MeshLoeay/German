import React, { useState } from 'react';

const naturUndGeografieData = [
  { id: 1, article: 'die', word: 'Welt', arabic: 'العالم', sentences: [{ german: 'Die Welt ist groß.', arabic: 'العالم كبير.' }, { german: 'Wir reisen um die Welt.', arabic: 'نسافر حول العالم.' }] },
  { id: 2, article: 'die', word: 'Erde', arabic: 'الأرض', sentences: [{ german: 'Die Erde dreht sich.', arabic: 'الأرض تدور.' }, { german: 'Wir schützen die Erde.', arabic: 'نحن نحمي الأرض.' }] },
  { id: 3, article: 'der', word: 'Kontinent', arabic: 'القارة', sentences: [{ german: 'Europa ist ein Kontinent.', arabic: 'أوروبا قارة.' }, { german: 'Es gibt mehrere Kontinente.', arabic: 'توجد عدة قارات.' }] },
  { id: 4, article: 'das', word: 'Land', arabic: 'البلد / الريف', sentences: [{ german: 'Dieses Land ist schön.', arabic: 'هذا البلد جميل.' }, { german: 'Am Wochenende fahren wir aufs Land.', arabic: 'في عطلة نهاية الأسبوع نذهب إلى الريف.' }] },
  { id: 5, article: 'der', word: 'Staat', arabic: 'الدولة', sentences: [{ german: 'Der Staat hilft den Bürgern.', arabic: 'الدولة تساعد المواطنين.' }, { german: 'Jeder Staat hat Grenzen.', arabic: 'لكل دولة حدود.' }] },
  { id: 6, article: 'das', word: 'Bundesland', arabic: 'الولاية', sentences: [{ german: 'Bayern ist ein Bundesland.', arabic: 'بافاريا ولاية.' }, { german: 'Jedes Bundesland hat eine Hauptstadt.', arabic: 'لكل ولاية عاصمة.' }] },
  { id: 7, article: 'die', word: 'Region', arabic: 'المنطقة', sentences: [{ german: 'Diese Region ist bekannt.', arabic: 'هذه المنطقة معروفة.' }, { german: 'Wir besuchen eine neue Region.', arabic: 'نزور منطقة جديدة.' }] },
  { id: 8, article: 'die', word: 'Grenze', arabic: 'الحدود', sentences: [{ german: 'Die Grenze ist offen.', arabic: 'الحدود مفتوحة.' }, { german: 'Wir überqueren die Grenze.', arabic: 'نعبر الحدود.' }] },
  { id: 9, article: 'das', word: 'Inland', arabic: 'الداخل', sentences: [{ german: 'Wir reisen im Inland.', arabic: 'نسافر في الداخل.' }, { german: 'Der Versand gilt fürs Inland.', arabic: 'الشحن يشمل الداخل.' }] },
  { id: 10, article: 'das', word: 'Ausland', arabic: 'الخارج', sentences: [{ german: 'Er arbeitet im Ausland.', arabic: 'هو يعمل في الخارج.' }, { german: 'Ich möchte ins Ausland reisen.', arabic: 'أريد السفر إلى الخارج.' }] },
  { id: 11, article: 'der', word: 'Berg', arabic: 'الجبل', sentences: [{ german: 'Der Berg ist sehr hoch.', arabic: 'الجبل عالٍ جدًا.' }, { german: 'Wir wandern auf den Berg.', arabic: 'نتنزه صعودًا إلى الجبل.' }] },
  { id: 12, article: 'das', word: 'Tal', arabic: 'الوادي', sentences: [{ german: 'Das Dorf liegt im Tal.', arabic: 'القرية تقع في الوادي.' }, { german: 'Im Tal ist es ruhig.', arabic: 'في الوادي الجو هادئ.' }] },
  { id: 13, article: 'der', word: 'Wald', arabic: 'الغابة', sentences: [{ german: 'Der Wald ist grün.', arabic: 'الغابة خضراء.' }, { german: 'Wir gehen im Wald spazieren.', arabic: 'نتمشى في الغابة.' }] },
  { id: 14, article: 'der', word: 'Fluss', arabic: 'النهر', sentences: [{ german: 'Der Fluss ist lang.', arabic: 'النهر طويل.' }, { german: 'Die Brücke führt über den Fluss.', arabic: 'الجسر يمر فوق النهر.' }] },
  { id: 15, article: 'der', word: 'See', arabic: 'البحيرة', sentences: [{ german: 'Der See ist ruhig.', arabic: 'البحيرة هادئة.' }, { german: 'Wir schwimmen im See.', arabic: 'نسبح في البحيرة.' }] },
  { id: 16, article: 'das', word: 'Meer', arabic: 'البحر', sentences: [{ german: 'Das Meer ist blau.', arabic: 'البحر أزرق.' }, { german: 'Wir fahren ans Meer.', arabic: 'نذهب إلى البحر.' }] },
  { id: 17, article: 'der', word: 'Strand', arabic: 'الشاطئ', sentences: [{ german: 'Der Strand ist sauber.', arabic: 'الشاطئ نظيف.' }, { german: 'Wir liegen am Strand.', arabic: 'نستلقي على الشاطئ.' }] },
  { id: 18, article: 'die', word: 'Insel', arabic: 'الجزيرة', sentences: [{ german: 'Die Insel ist klein.', arabic: 'الجزيرة صغيرة.' }, { german: 'Die Fähre fährt zur Insel.', arabic: 'العبارة تذهب إلى الجزيرة.' }] },
  { id: 19, article: 'die', word: 'Wüste', arabic: 'الصحراء', sentences: [{ german: 'Die Wüste ist trocken.', arabic: 'الصحراء جافة.' }, { german: 'In der Wüste ist es heiß.', arabic: 'في الصحراء الجو حار.' }] },
  { id: 20, article: 'das', word: 'Zelt', arabic: 'الخيمة', sentences: [{ german: 'Das Zelt ist groß.', arabic: 'الخيمة كبيرة.' }, { german: 'Wir bauen das Zelt auf.', arabic: 'ننصب الخيمة.' }] },
  { id: 21, article: 'der', word: 'Schlafsack', arabic: 'كيس النوم', sentences: [{ german: 'Der Schlafsack ist warm.', arabic: 'كيس النوم دافئ.' }, { german: 'Ich nehme den Schlafsack mit.', arabic: 'آخذ كيس النوم معي.' }] }
];

export default function NaturUndGeografiePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openCards, setOpenCards] = useState({ 1: true });

  const toggleCardSentences = (id, e) => {
    e.stopPropagation();
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const speakGerman = (text) => {
    if ('speechSynthesis' in window) {
      const cleanText = text.replace(/[()]/g, '').replace(/[|/–—]+/g, ', ').trim();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'de-DE';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const renderArticle = (article) => {
    const colorMap = { der: '#00bfff', das: '#22c55e', die: '#ec4899' };
    if (!article || !colorMap[article]) return null;
    return <span style={{ color: colorMap[article], fontWeight: 'bold', marginRight: 6 }}>{article}</span>;
  };

  const filteredData = naturUndGeografieData.filter(
    (item) =>
      item.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.article.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.arabic.includes(searchTerm) ||
      String(item.id).includes(searchTerm)
  );

  return (
    <div style={{ width: '100%', padding: '15px 0 40px 0', color: 'inherit', background: 'transparent', boxSizing: 'border-box' }}>
      <style>{`
        .page-title { text-align: center; font-size: 1.5rem; font-weight: 900; margin-bottom: 15px; color: inherit; }
        .search-container { display: flex; justify-content: center; margin-bottom: 24px; width: 100%; }
        .search-input { width: 90%; max-width: 90%; padding: 8px 12px; border-radius: 20px; border: 1px solid currentColor; background: transparent; color: inherit; font-size: 0.88rem; font-weight: 700; outline: none; box-sizing: border-box; direction: rtl; }
        .cards-container { display: flex; flex-direction: column; gap: 28px; align-items: center; width: 100%; }
        .vocab-card { position: relative; width: 90%; max-width: 90%; border: 2px solid currentColor; border-radius: 30px 6px; padding: 18px 16px 14px 16px; display: flex; flex-direction: column; color: inherit; background: transparent; box-sizing: border-box; cursor: pointer; user-select: none; margin-bottom: 12px; }
        .vocab-card:hover { border-color: #00bfff; }
        .top-speaker-badge { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); font-size: 22px; line-height: 1; }
        .item-number { position: absolute; top: -10px; left: 20px; min-width: 28px; height: 22px; padding: 0 6px; border-radius: 999px; background-color: #ff3333; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: bold; }
        .vocab-main-row { display: flex; justify-content: space-between; align-items: center; width: 100%; gap: 10px; }
        .arabic-word { font-size: 1.05rem; font-weight: 900; text-align: right; }
        .german-word { font-size: 1.0rem; font-weight: bold; direction: ltr; text-align: left; }
        .sentences-box { width: 100%; margin-top: 12px; padding-top: 10px; border-top: 1px dashed rgba(148, 163, 184, 0.45); display: flex; flex-direction: column; gap: 8px; }
        .sentence-row { width: 100%; padding: 8px 12px; border-radius: 30px 6px; border: 1px solid rgba(0, 191, 255, 0.45); display: flex; flex-direction: column; gap: 3px; box-sizing: border-box; }
        .sentence-arabic { direction: rtl; text-align: right; font-size: 0.88rem; font-weight: 800; }
        .sentence-german { direction: ltr; text-align: left; font-size: 0.88rem; font-weight: 700; }
        .toggle-sentences-btn { position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%); border: none; border-radius: 30px 6px; padding: 4px 16px; font-size: 0.75rem; font-weight: 900; color: #fff; cursor: pointer; }
        .toggle-sentences-btn.show-btn { background-color: #16a34a; }
        .toggle-sentences-btn.hide-btn { background-color: #ef4444; }
      `}</style>

      <h1 className="page-title">الطبيعة والجغرافيا — Natur & Geografie (21 عنصرًا)</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="ابحث بالرقم أو الكلمة الألمانية أو العربية..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="cards-container">
        {filteredData.map((item) => {
          const isOpen = !!openCards[item.id];
          return (
            <div key={item.id} className="vocab-card" onClick={() => speakGerman(`${item.article} ${item.word}`)}>
              <div className="item-number">{item.id}</div>
              <div className="top-speaker-badge">🔊</div>

              <div className="vocab-main-row">
                <div className="arabic-word">{item.arabic}</div>
                <div className="german-word">
                  {renderArticle(item.article)}
                  <span>{item.word}</span>
                </div>
              </div>

              {isOpen && item.sentences?.length > 0 && (
                <div className="sentences-box" onClick={(e) => e.stopPropagation()}>
                  {item.sentences.map((s, idx) => (
                    <div key={idx} className="sentence-row" onClick={() => speakGerman(s.german)}>
                      <div className="sentence-arabic">{s.arabic}</div>
                      <div className="sentence-german">{s.german}</div>
                    </div>
                  ))}
                </div>
              )}

              {item.sentences?.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => toggleCardSentences(item.id, e)}
                  className={`toggle-sentences-btn ${isOpen ? 'hide-btn' : 'show-btn'}`}
                >
                  {isOpen ? 'إخفاء الجمل' : 'إظهار الجمل'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}