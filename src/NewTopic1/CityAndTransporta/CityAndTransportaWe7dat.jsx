import React, { useState } from 'react';

const entfernungUndStandortData = [
  { id: 1, article: 'der', word: 'Kilometer', arabic: 'الكيلومتر', sentences: [{ german: 'Der Bahnhof ist zwei Kilometer entfernt.', arabic: 'المحطة تبعد كيلومترين.' }, { german: 'Wir fahren zehn Kilometer.', arabic: 'نحن نقود عشرة كيلومترات.' }] },
  { id: 2, article: 'der', word: 'Meter', arabic: 'المتر', sentences: [{ german: 'Die Haltestelle ist hundert Meter entfernt.', arabic: 'المحطة تبعد مئة متر.' }, { german: 'Geh noch fünfzig Meter geradeaus.', arabic: 'امشِ خمسين مترًا للأمام أيضًا.' }] },
  { id: 3, article: 'der', word: 'Ort', arabic: 'المكان / البلدة', sentences: [{ german: 'Das ist ein schöner Ort.', arabic: 'هذا مكان جميل.' }, { german: 'Wir treffen uns an diesem Ort.', arabic: 'نلتقي في هذا المكان.' }] },
  { id: 4, article: 'der', word: 'Standort', arabic: 'الموقع', sentences: [{ german: 'Teile mir deinen Standort.', arabic: 'شاركني موقعك.' }, { german: 'Der Standort ist gut erreichbar.', arabic: 'الموقع سهل الوصول.' }] },
  { id: 5, article: 'die', word: 'Lage', arabic: 'الموقع', sentences: [{ german: 'Die Lage des Hotels ist ruhig.', arabic: 'موقع الفندق هادئ.' }, { german: 'Die Lage ist zentral.', arabic: 'الموقع مركزي.' }] },
  { id: 6, article: 'die', word: 'Gegend', arabic: 'المنطقة', sentences: [{ german: 'Ich kenne diese Gegend gut.', arabic: 'أعرف هذه المنطقة جيدًا.' }, { german: 'Die Gegend ist sicher.', arabic: 'المنطقة آمنة.' }] },
  { id: 7, article: 'die', word: 'Umgebung', arabic: 'المنطقة المحيطة', sentences: [{ german: 'Wir erkunden die Umgebung.', arabic: 'نستكشف المنطقة المحيطة.' }, { german: 'In der Umgebung gibt es Parks.', arabic: 'في المنطقة المحيطة توجد حدائق.' }] }
];

export default function EntfernungUndStandortPage() {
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

  const filteredData = entfernungUndStandortData.filter(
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

      <h1 className="page-title">وحدات المسافة والموقع (7 عناصر)</h1>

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